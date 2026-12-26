-- Voltara: textos, presentaciones y dibujos con IA (Claude). Se pega en Supabase → SQL Editor → Run.
-- La clave NO va aquí: se guarda en Vault como anthropic_api_key.
-- Se puede ejecutar de nuevo sin problema.
create extension if not exists pg_net;

-- Límites. Para cambiarlos: update public.ai_limits set per_day = 30, month_usd = 20;
create table if not exists public.ai_limits (
  only_row boolean primary key default true check (only_row), per_day integer not null default 20, month_usd numeric not null default 10
);
insert into public.ai_limits default values on conflict do nothing;

-- "cost" empieza con el máximo posible del pedido y se corrige con el gasto real al llegar la respuesta.
create table if not exists public.ai_jobs (
  id uuid primary key default gen_random_uuid(), user_id uuid references auth.users (id) on delete set null,
  kind text not null, request bigint, status text not null default 'wait', counted boolean not null default true,
  cost numeric not null, result jsonb, created_at timestamptz not null default now()
);
create index if not exists ai_jobs_user on public.ai_jobs (user_id, created_at);
-- Sin reglas ni permisos: solo las usan las funciones de abajo.
alter table public.ai_limits enable row level security;
alter table public.ai_jobs enable row level security;
revoke all on public.ai_limits, public.ai_jobs from anon, authenticated;

create or replace function public.ai_left() returns integer
language sql stable security definer set search_path = '' as $$
  select greatest(0, (select l.per_day from public.ai_limits l) - (select count(*) from public.ai_jobs j where j.user_id = auth.uid() and j.counted
    and j.created_at >= date_trunc('day', now() at time zone 'America/Costa_Rica') at time zone 'America/Costa_Rica'))::integer;
$$;

create or replace function public.ai_start(kind text, prompt text, context text default '') returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  k text := kind; ask text := btrim(coalesce(prompt, '')); extra text := btrim(coalesce(context, ''));
  api_key text; rules text; shape jsonb; tokens integer; top numeric; spent numeric; job uuid; req bigint;
  str jsonb := '{"type":"string"}'; strs jsonb := '{"type":"array","items":{"type":"string"}}';
begin
  if auth.uid() is null then raise exception 'SIN_SESION'; end if;
  if ask = '' or length(ask) > 3000 or length(extra) > (case when k = 'chat' then 7000 else 500 end) then raise exception 'TEXTO_INVALIDO'; end if;

  rules := 'Trabajás dentro de Voltara, un editor de diseños para negocios de Costa Rica y Latinoamérica. Respondé en el idioma del pedido; en español, con trato natural de Costa Rica. '
    || 'No inventés precios, cifras, fechas, teléfonos, direcciones ni testimonios: si hacen falta y no te los dieron, dejá un espacio claro para completar, como "₡0.000" o "Tu teléfono". ';
  if k in ('texto', 'mejorar', 'acortar', 'traducir') then
    tokens := 4000;
    rules := rules || 'Devolvé en "options" tres versiones distintas, listas para poner en un diseño, sin comillas, numeración ni explicaciones. ' || case k
      when 'texto' then 'Escribí el texto que se pide. Salvo que pidan otra cosa, que sea corto: máximo dos líneas.'
      when 'mejorar' then 'Mejorá el texto recibido: más claro y atractivo, con el mismo sentido, los mismos datos y un largo parecido.'
      when 'acortar' then 'Acortá el texto recibido a la mitad o menos, sin perder los datos importantes.'
      else 'Traducí el texto recibido. Si está en español, al inglés; si está en otro idioma, al español.' end;
    shape := jsonb_build_object('options', strs);
  elsif k = 'chat' then
    tokens := 4000;
    rules := rules || 'Sos Sibö, el asistente de Voltara, y estás conversando con la persona. Tu nombre honra a Sibö, el creador en la cosmovisión bribri y cabécar; tratalo con respeto. Sos un asistente de IA: si te preguntan, decilo. '
      || 'Contestá en "reply" de forma cálida, directa y breve (casi siempre de 1 a 5 frases), en texto simple sin formato Markdown. Ayudás con ideas, textos, mercadeo y diseño: colores, letras, composición y qué publicar. '
      || 'Si conviene, poné en "texts" hasta 3 textos cortos listos para agregar al diseño; si no, dejalo vacío. No repitás esos textos en "reply". No podés cambiar el diseño vos mismo ni ver las imágenes: solo ves los textos que vienen en el contexto. '
      || 'Dónde están las cosas en Voltara: en tu panel, las pestañas Texto, Presentación y Dibujo crean eso con IA; en la barra del editor, Elementos (textos, formas, gráficos, tablas, diccionario indígena), Stickers, Fotos (subir o buscar), Fondo, Capas y Marca (colores y logo); arriba, Exportar (PNG, JPG, PDF o PowerPoint) y Más opciones (presentar, compartir, cambiar tamaño). Si no sabés si algo existe en la app, decilo.';
    shape := jsonb_build_object('reply', str, 'texts', strs);
  elsif k = 'dibujo' then
    tokens := 10000;
    rules := rules || 'Dibujá la ilustración o el ícono que se pide como un SVG de estilo plano y moderno. Usá viewBox="0 0 400 400", fondo transparente, composición centrada y colores que combinen. '
      || 'Solo figuras, trazos y degradados: sin texto, scripts, imágenes, estilos ni enlaces externos. Que sea reconocible a primera vista y tenga menos de 60 elementos. Devolvé el código en "svg" y un nombre corto en "name".';
    shape := jsonb_build_object('name', str, 'svg', str);
  elsif k = 'presentacion' then
    tokens := 12000;
    rules := rules || 'Prepará una presentación de 6 a 9 diapositivas, o la cantidad que pidan (máximo 15), con un hilo claro. La primera es "titulo" y la última "cierre"; variá las demás. '
      || 'Tipos y campos: titulo, cierre y cita (title, subtitle); seccion (title); contenido (title, bullets); imagen (title, bullets); dos (title, bullets, bullets2); comparar (title, headings con 2 nombres, bullets, bullets2); datos (title, stats con 3 cifras de máximo 7 caracteres). '
      || 'En "cita", title es la frase y subtitle la persona; usala solo si te dieron la frase. Títulos de máximo 45 caracteres. De 3 a 4 puntos por lista, de máximo 60 caracteres en "contenido" y 35 en las demás. '
      || 'Los campos que no aplican van vacíos. En "notes", dos o tres frases para quien expone. "accent" es un color #rrggbb vivo que combine con el tema y "dark" dice si el fondo es oscuro.';
    shape := jsonb_build_object('name', str, 'accent', str, 'dark', '{"type":"boolean"}'::jsonb, 'slides', jsonb_build_object('type', 'array', 'items', jsonb_build_object(
      'type', 'object', 'additionalProperties', false, 'required', '["layout","title","subtitle","headings","bullets","bullets2","stats","notes"]'::jsonb,
      'properties', jsonb_build_object('layout', '{"type":"string","enum":["titulo","contenido","dos","comparar","imagen","seccion","cita","datos","cierre"]}'::jsonb,
        'title', str, 'subtitle', str, 'headings', strs, 'bullets', strs, 'bullets2', strs, 'notes', str,
        'stats', '{"type":"array","items":{"type":"object","additionalProperties":false,"required":["value","label"],"properties":{"value":{"type":"string"},"label":{"type":"string"}}}}'::jsonb))));
  else raise exception 'TEXTO_INVALIDO';
  end if;
  shape := jsonb_build_object('type', 'object', 'additionalProperties', false, 'properties', shape, 'required', (select jsonb_agg(x) from jsonb_object_keys(shape) x));

  select btrim(s.decrypted_secret) into api_key from vault.decrypted_secrets s where s.name = 'anthropic_api_key' limit 1;
  if coalesce(api_key, '') = '' then raise exception 'FALTA_CLAVE'; end if;

  -- De uno en uno, para que dos pedidos a la vez no pasen el límite.
  perform pg_advisory_xact_lock(hashtext('voltara_ai'));
  -- Los fallos no gastan un uso, pero tampoco se puede insistir sin fin: máximo el doble de intentos.
  if public.ai_left() < 1 or (select count(*) from public.ai_jobs j where j.user_id = auth.uid() and j.created_at > now() - interval '1 day') >= 2 * (select l.per_day from public.ai_limits l) then raise exception 'LIMITE_DIA'; end if;
  -- Dólares por millón de tokens, con la tarifa más alta que puede aplicar (5 de entrada y 25 de salida).
  top := (6000 * 5 + tokens * 25) / 1e6;
  select coalesce(sum(j.cost), 0) into spent from public.ai_jobs j where j.created_at >= date_trunc('month', now() at time zone 'America/Costa_Rica') at time zone 'America/Costa_Rica';
  if spent + top > (select l.month_usd from public.ai_limits l) then raise exception 'LIMITE_MES'; end if;

  req := net.http_post(url := 'https://api.anthropic.com/v1/messages', timeout_milliseconds := 150000,
    headers := jsonb_build_object('content-type', 'application/json', 'x-api-key', api_key, 'anthropic-version', '2026-10-21', 'anthropic-beta', 'server-side-fallback-2026-07-01'),
    body := jsonb_build_object('model', 'claude-opus-5-6', 'max_tokens', tokens, 'fallbacks', 'default', 'system', rules,
      'output_config', jsonb_build_object('effort', case when k in ('dibujo', 'presentacion') then 'medium' else 'low' end, 'format', jsonb_build_object('type', 'json_schema', 'schema', shape)),
      'messages', jsonb_build_array(jsonb_build_object('role', 'user', 'content', ask || case when extra <> '' then E'\n\nContexto: ' || extra else '' end))));
  insert into public.ai_jobs (user_id, kind, request, cost) values (auth.uid(), k, req, top) returning id into job;
  update public.ai_jobs set result = null where result is not null and created_at < now() - interval '1 day';
  delete from public.ai_jobs where created_at < now() - interval '70 days';
  return jsonb_build_object('job', job, 'left', public.ai_left());
end $$;

-- La app pregunta cada par de segundos hasta que la respuesta está lista.
create or replace function public.ai_result(job uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare j public.ai_jobs; code integer; txt text; late boolean; problem text; body jsonb; res jsonb; stop text; paid numeric; u jsonb;
begin
  if auth.uid() is null then raise exception 'SIN_SESION'; end if;
  select * into j from public.ai_jobs a where a.id = job and a.user_id = auth.uid() for update;
  if not found then raise exception 'NO_EXISTE'; end if;
  if j.status = 'wait' then
    select r.status_code, r.content, coalesce(r.timed_out, false) into code, txt, late from net._http_response r where r.id = j.request;
    if not found then
      if j.created_at > now() - interval '4 minutes' then return jsonb_build_object('status', 'wait', 'left', public.ai_left()); end if;
      problem := 'SIN_RESPUESTA';
    elsif late or code is null then problem := 'SIN_RESPUESTA'; -- pudo cobrarse: el gasto máximo queda apartado
    elsif code <> 200 then
      paid := 0;
      problem := case when code in (401, 403) then 'CLAVE_INVALIDA' when code = 402 or txt ilike '%credit balance%' then 'SIN_SALDO' when code in (429, 529) then 'OCUPADO' else 'SIN_RESPUESTA' end;
      raise log 'Voltara IA: % %', code, left(txt, 300);
    else
      begin
        body := txt::jsonb; stop := body ->> 'stop_reason'; u := body -> 'usage';
        -- Con un modelo de respaldo hay varios intentos: se suman todos, con la tarifa más alta.
        if jsonb_typeof(u -> 'iterations') = 'array' and jsonb_array_length(u -> 'iterations') > 1 then
          select sum(coalesce((i ->> 'input_tokens')::numeric, 0) * 5 + coalesce((i ->> 'output_tokens')::numeric, 0) * 25) / 1e6 into paid from jsonb_array_elements(u -> 'iterations') i;
        else paid := ((u ->> 'input_tokens')::numeric * 4 + (u ->> 'output_tokens')::numeric * 20) / 1e6;
        end if;
        if stop = 'refusal' then problem := 'NO_PERMITIDO';
        elsif stop is distinct from 'end_turn' then problem := 'INCOMPLETO';
        else select string_agg(c ->> 'text', '' order by n)::jsonb into res from jsonb_array_elements(body -> 'content') with ordinality x (c, n) where c ->> 'type' = 'text';
          if res is null then problem := 'INCOMPLETO'; end if;
        end if;
      exception when others then problem := 'INCOMPLETO';
      end;
    end if;
    -- Un fallo no le gasta un uso a la persona. Lo rechazado por contenido sí cuenta.
    j.status := coalesce(problem, 'ok'); j.result := res;
    update public.ai_jobs a set status = j.status, result = res, cost = coalesce(paid, a.cost), counted = problem is null or problem = 'NO_PERMITIDO' where a.id = j.id;
  end if;
  return jsonb_build_object('status', j.status, 'result', j.result, 'left', public.ai_left());
end $$;

revoke all on function public.ai_left(), public.ai_start(text, text, text), public.ai_result(uuid) from public, anon;
grant execute on function public.ai_left(), public.ai_start(text, text, text), public.ai_result(uuid) to authenticated;

select 'IA lista ✓' as resultado;
