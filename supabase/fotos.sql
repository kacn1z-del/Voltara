-- Voltara: buscador de fotos de Pexels. Se pega una vez en Supabase → SQL Editor → Run.
-- La clave de Pexels NO va aquí: se guarda en Vault con el nombre pexels_api_key.
create extension if not exists http with schema extensions;

-- Las búsquedas repetidas se responden de la caché durante un día, sin gastar el cupo de Pexels.
create table if not exists public.photo_cache (
  q text not null, page integer not null, data jsonb not null, saved_at timestamptz not null default now(), primary key (q, page)
);
create table if not exists public.photo_usage (
  user_id uuid not null references auth.users (id) on delete cascade, hour timestamptz not null, used integer not null default 1, primary key (user_id, hour)
);
-- Sin reglas ni permisos: solo las usa la función de abajo.
alter table public.photo_cache enable row level security;
alter table public.photo_usage enable row level security;
revoke all on public.photo_cache, public.photo_usage from anon, authenticated;

create or replace function public.search_photos(search text, page_number integer default 1) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  term text := left(lower(regexp_replace(btrim(coalesce(search, '')), '\s+', ' ', 'g')), 80);
  pg integer := least(greatest(coalesce(page_number, 1), 1), 20);
  api_key text; answer extensions.http_response; result jsonb; n integer;
begin
  if auth.uid() is null then raise exception 'SIN_SESION'; end if;
  if term = '' then return '{"photos":[],"more":false}'; end if;
  select c.data into result from public.photo_cache c where c.q = term and c.page = pg and c.saved_at > now() - interval '1 day';
  if found then return result; end if;

  -- 40 búsquedas nuevas por hora y persona; Pexels da 200 por hora para toda la app.
  insert into public.photo_usage as u (user_id, hour) values (auth.uid(), date_trunc('hour', now()))
    on conflict (user_id, hour) do update set used = u.used + 1 returning used into n;
  if n > 40 then raise exception 'LIMITE_FOTOS'; end if;

  select s.decrypted_secret into api_key from vault.decrypted_secrets s where s.name = 'pexels_api_key' limit 1;
  if api_key is null then raise exception 'FALTA_CLAVE'; end if;
  perform extensions.http_set_curlopt('CURLOPT_TIMEOUT_MS', '6000');
  begin
    answer := extensions.http(('GET',
      'https://api.pexels.com/v1/search?locale=es-ES&per_page=24&page=' || pg || '&query=' || extensions.urlencode(term),
      array[('Authorization', btrim(api_key))::extensions.http_header], null, null)::extensions.http_request);
  exception when others then raise exception 'PEXELS_SIN_RESPUESTA';
  end;
  if answer.status in (401, 403) then raise exception 'CLAVE_INVALIDA'; end if;
  if answer.status = 429 then raise exception 'LIMITE_FOTOS'; end if;
  if answer.status <> 200 then raise exception 'PEXELS_SIN_RESPUESTA'; end if;

  select jsonb_build_object('more', (answer.content::jsonb) ? 'next_page', 'photos', coalesce(jsonb_agg(jsonb_build_object(
      'id', p -> 'id', 'w', p -> 'width', 'h', p -> 'height', 'alt', p -> 'alt', 'by', p -> 'photographer', 'by_url', p -> 'photographer_url',
      'url', p -> 'url', 'thumb', p #> '{src,medium}', 'src', p #> '{src,large2x}') order by i), '[]'::jsonb))
    into result from jsonb_array_elements(answer.content::jsonb -> 'photos') with ordinality as x (p, i);
  insert into public.photo_cache as c (q, page, data) values (term, pg, result)
    on conflict (q, page) do update set data = excluded.data, saved_at = now();
  delete from public.photo_cache c where c.saved_at < now() - interval '2 days';
  delete from public.photo_usage u where u.hour < now() - interval '2 days';
  return result;
end $$;
revoke all on function public.search_photos(text, integer) from public, anon;
grant execute on function public.search_photos(text, integer) to authenticated;

select 'Fotos listas ✓' as resultado;
