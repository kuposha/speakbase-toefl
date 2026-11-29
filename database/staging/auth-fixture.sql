-- Disposable Postgres only. Auth schema and auth.uid()/jwt() are synthetic
-- stand-ins for Supabase claims; actual SQL privileges and RLS are real.
create role anon nologin;
create role authenticated nologin;
create role service_role nologin bypassrls;
create schema auth;
create table auth.users(id uuid primary key);
create function auth.uid() returns uuid language sql stable as $$
 select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid
$$;
create function auth.jwt() returns jsonb language sql stable as $$
 select coalesce(nullif(current_setting('request.jwt.claims',true),''),'{}')::jsonb
$$;
grant usage on schema auth to anon,authenticated,service_role;
grant execute on function auth.uid(),auth.jwt() to anon,authenticated,service_role;
insert into auth.users values
 ('00000000-0000-4000-8000-000000000001'),
 ('00000000-0000-4000-8000-000000000002'),
 ('00000000-0000-4000-8000-000000000003'),
 ('00000000-0000-4000-8000-000000000004');
create table public.learning_progress(user_id uuid primary key references auth.users(id),state jsonb not null,updated_at timestamptz not null default now());
alter table public.learning_progress enable row level security;
grant select,insert,update,delete on public.learning_progress to authenticated;
create policy fixture_progress_owner on public.learning_progress for all to authenticated
 using (auth.uid()=user_id) with check (auth.uid()=user_id);
insert into public.learning_progress(user_id,state) values
 ('00000000-0000-4000-8000-000000000001','{"h":[]}'),
 ('00000000-0000-4000-8000-000000000002','{"h":[{"synthetic":true}]}');
