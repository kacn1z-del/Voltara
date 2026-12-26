-- Voltara: buscador de fotos de Pixabay o Pexels. Se pega en Supabase → SQL Editor → Run.
-- La clave NO va aquí: se guarda en Vault como pixabay_api_key o pexels_api_key.
-- Se puede ejecutar de nuevo sin problema.
create extension if not exists http with schema extensions;

-- Las búsquedas repetidas se responden de la caché durante un día, sin gastar el cupo (Pixabay lo exige).
create table if not exists public.photo_cache (
  q text not null, page integer not null, data jsonb not null, saved_at timestamptz not null default now(), primary key (q, page)
);
create table if not exists public.photo_usage (
  user_id uuid not null references auth.users (id) on delete cascade, hour timestamptz not null, used integer not null default 1, primary key (user_id, hour)
);
-- Sin reglas ni permisos: solo las usa la función de abajo.
truncate public.photo_cache;
alter table public.photo_cache enable row level security;
alter table public.photo_usage enable row level security;
revoke all on public.photo_cache, public.photo_usage from anon, authenticated;

create or replace function public.search_photos(search text, page_number integer default 1) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  term text := left(lower(regexp_replace(btrim(coalesce(search, '')), '\s+', ' ', 'g')), 80);
  pg integer := least(greatest(coalesce(page_number, 1), 1), 20);
  api_key text; source text; address text; body jsonb; answer extensions.http_response; result jsonb; n integer;
begin
  if auth.uid() is null then raise exception 'SIN_SESION'; end if;
  if term = '' then return '{"photos":[],"more":false}'; end if;
  select c.data into result from public.photo_cache c where c.q = term and c.page = pg and c.saved_at > now() - interval '1 day';
  if found then return result; end if;

  -- 40 búsquedas nuevas por hora y persona, para cuidar el cupo de toda la app.
  insert into public.photo_usage as u (user_id, hour) values (auth.uid(), date_trunc('hour', now()))
    on conflict (user_id, hour) do update set used = u.used + 1 returning used into n;
  if n > 40 then raise exception 'LIMITE_FOTOS'; end if;

  select btrim(s.decrypted_secret), case s.name when 'pixabay_api_key' then 'Pixabay' else 'Pexels' end into api_key, source
    from vault.decrypted_secrets s where s.name in ('pixabay_api_key', 'pexels_api_key') order by s.name desc limit 1;
  if api_key is null then raise exception 'FALTA_CLAVE'; end if;
  address := case source
    when 'Pixabay' then 'https://pixabay.com/api/?lang=es&image_type=photo&safesearch=true&per_page=24&page=' || pg || '&q=' || extensions.urlencode(term) || '&key=' || extensions.urlencode(api_key)
    else 'https://api.pexels.com/v1/search?locale=es-ES&per_page=24&page=' || pg || '&query=' || extensions.urlencode(term) end;
  perform extensions.http_set_curlopt('CURLOPT_TIMEOUT_MS', '6000');
  -- El detalle del error no se muestra: en Pixabay la clave va en la dirección.
  begin
    answer := extensions.http(('GET', address,
      case when source = 'Pexels' then array[('Authorization', api_key)::extensions.http_header] end, null, null)::extensions.http_request);
  exception when others then raise exception 'FOTOS_SIN_RESPUESTA';
  end;
  if answer.status = 400 and answer.content ilike '%page%range%' then return jsonb_build_object('photos', '[]'::jsonb, 'more', false, 'source', source); end if;
  if answer.status in (400, 401, 403) then raise exception 'CLAVE_INVALIDA'; end if;
  if answer.status = 429 then raise exception 'LIMITE_FOTOS'; end if;
  if answer.status <> 200 then raise exception 'FOTOS_SIN_RESPUESTA'; end if;
  body := answer.content::jsonb;

  if source = 'Pixabay' then
    select jsonb_build_object('source', source, 'more', coalesce((body ->> 'totalHits')::integer, 0) > pg * 24, 'photos', coalesce(jsonb_agg(jsonb_build_object(
        'id', p -> 'id', 'w', p -> 'imageWidth', 'h', p -> 'imageHeight', 'alt', p -> 'tags', 'by', p -> 'user',
        'url', p -> 'pageURL', 'thumb', p -> 'webformatURL', 'src', p -> 'largeImageURL') order by i), '[]'::jsonb))
      into result from jsonb_array_elements(body -> 'hits') with ordinality as x (p, i);
  else
    select jsonb_build_object('source', source, 'more', body ? 'next_page', 'photos', coalesce(jsonb_agg(jsonb_build_object(
        'id', p -> 'id', 'w', p -> 'width', 'h', p -> 'height', 'alt', p -> 'alt', 'by', p -> 'photographer',
        'url', p -> 'url', 'thumb', p #> '{src,medium}', 'src', p #> '{src,large2x}') order by i), '[]'::jsonb))
      into result from jsonb_array_elements(body -> 'photos') with ordinality as x (p, i);
  end if;
  insert into public.photo_cache as c (q, page, data) values (term, pg, result)
    on conflict (q, page) do update set data = excluded.data, saved_at = now();
  delete from public.photo_cache c where c.saved_at < now() - interval '2 days';
  delete from public.photo_usage u where u.hour < now() - interval '2 days';
  return result;
end $$;
revoke all on function public.search_photos(text, integer) from public, anon;
grant execute on function public.search_photos(text, integer) to authenticated;

-- Plan B: trae una foto a través del servidor si el navegador no puede descargarla directamente.
create or replace function public.fetch_photo(photo_url text) returns text
language plpgsql security definer set search_path = '' as $$
declare answer extensions.http_response; n integer;
begin
  if auth.uid() is null then raise exception 'SIN_SESION'; end if;
  if photo_url is null or length(photo_url) > 500 or photo_url !~ '^https://(pixabay\.com/get/|cdn\.pixabay\.com/|images\.pexels\.com/)[A-Za-z0-9_./?=&%-]+$' then raise exception 'FOTO_NO_PERMITIDA'; end if;
  insert into public.photo_usage as u (user_id, hour) values (auth.uid(), date_trunc('hour', now()))
    on conflict (user_id, hour) do update set used = u.used + 1 returning used into n;
  if n > 40 then raise exception 'LIMITE_FOTOS'; end if;
  perform extensions.http_set_curlopt('CURLOPT_TIMEOUT_MS', '7000');
  begin
    answer := extensions.http(('GET', photo_url, null, null, null)::extensions.http_request);
  exception when others then raise exception 'FOTOS_SIN_RESPUESTA';
  end;
  if answer.status <> 200 or answer.content_type !~ '^image/(jpeg|png|webp)' then raise exception 'FOTOS_SIN_RESPUESTA'; end if;
  return 'data:' || split_part(answer.content_type, ';', 1) || ';base64,' || translate(encode(extensions.text_to_bytea(answer.content), 'base64'), E'\n', '');
end $$;
revoke all on function public.fetch_photo(text) from public, anon;
grant execute on function public.fetch_photo(text) to authenticated;

select 'Fotos listas ✓' as resultado;
