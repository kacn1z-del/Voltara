-- Voltara: diseños en la nube. Se pega una sola vez en Supabase → SQL Editor → Run.
-- Se puede ejecutar de nuevo sin perder datos.

create table if not exists public.designs (
  user_id    uuid        not null default auth.uid() references auth.users (id) on delete cascade,
  id         text        not null check (id ~ '^[A-Za-z0-9_-]{4,40}$'),
  name       text        not null default 'Mi diseño' check (char_length(name) <= 200),
  category   text        not null default 'instagram' check (char_length(category) <= 40),
  page_count integer     not null default 1 check (page_count between 0 and 1000),
  data       jsonb,
  deleted    boolean     not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, id),
  -- Las fotos van aparte, en Storage; aquí solo el contenido del diseño.
  constraint designs_size check (data is null or octet_length(data::text) <= 3000000)
);

-- La hora la pone el servidor, para que el reloj de cada aparato no cause conflictos.
create or replace function public.designs_before_write() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := clock_timestamp();
  if new.deleted then new.data := null; end if;
  if tg_op = 'INSERT' and (select count(*) from public.designs d where d.user_id = new.user_id and not d.deleted) >= 300 then
    raise exception 'LIMITE_DISENOS';
  end if;
  return new;
end $$;
drop trigger if exists designs_before_write on public.designs;
create trigger designs_before_write before insert or update on public.designs
  for each row execute function public.designs_before_write();

-- Cada persona ve y cambia solo lo suyo.
alter table public.designs enable row level security;
drop policy if exists "ver los propios" on public.designs;
drop policy if exists "crear los propios" on public.designs;
drop policy if exists "cambiar los propios" on public.designs;
create policy "ver los propios" on public.designs for select to authenticated using ((select auth.uid()) = user_id);
create policy "crear los propios" on public.designs for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "cambiar los propios" on public.designs for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
revoke all on public.designs from anon, authenticated;
grant select, insert, update on public.designs to authenticated;

-- Fotos: carpeta privada por persona, solo imágenes de hasta 10 MB.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('fotos', 'fotos', false, 10485760, array['image/png','image/jpeg','image/webp','image/gif','image/svg+xml','image/bmp'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
drop policy if exists "fotos ver" on storage.objects;
drop policy if exists "fotos subir" on storage.objects;
drop policy if exists "fotos borrar" on storage.objects;
create policy "fotos ver" on storage.objects for select to authenticated using (bucket_id = 'fotos' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "fotos subir" on storage.objects for insert to authenticated with check (bucket_id = 'fotos' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "fotos borrar" on storage.objects for delete to authenticated using (bucket_id = 'fotos' and (storage.foldername(name))[1] = (select auth.uid())::text);

-- Permite que cada persona elimine su propia cuenta, con todos sus diseños.
create or replace function public.delete_my_account() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'SIN_SESION'; end if;
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
revoke all on function public.designs_before_write() from public, anon, authenticated;

select 'Voltara lista ✓' as resultado;
