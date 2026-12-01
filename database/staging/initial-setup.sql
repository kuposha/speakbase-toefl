-- Isolated staging only. One initial plan configuration per entitled account.
-- Learning progress is not initialized or overwritten by this table.
begin;
create table public.speakbase_initial_setup (
 user_id uuid primary key references auth.users(id) on delete restrict,
 settings jsonb not null check (jsonb_typeof(settings)='object' and settings @> '{"version":1}'),
 created_at timestamptz not null default now(),
 check (octet_length(settings::text)<=8192),
 check ((settings->>'goal') is not null and settings->>'goal' in ('exam','general','study','work')),
 check ((settings->>'level') is not null and settings->>'level' in ('A1','A2','B1','B2','C1')),
 check ((settings->>'targetLevel') is not null and settings->>'targetLevel' in ('A1','A2','B1','B2','C1')),
 check ((settings->>'minutes') is not null and settings->>'minutes' in ('15','30','45','60','90','120')),
 check ((settings->>'days') is not null and settings->>'days' in ('3','4','5','6','7'))
);
alter table public.speakbase_initial_setup enable row level security;
revoke all on public.speakbase_initial_setup from public,anon,authenticated;
grant select,insert(user_id,settings) on public.speakbase_initial_setup to authenticated;
grant select,insert,delete on public.speakbase_initial_setup to service_role;
create policy setup_own_read on public.speakbase_initial_setup for select to authenticated
 using (user_id=(select auth.uid()));
create policy setup_own_insert on public.speakbase_initial_setup for insert to authenticated
 with check (user_id=(select auth.uid()) and exists(select from public.speakbase_lifetime_grants g where g.user_id=(select auth.uid())) and coalesce((select auth.jwt())->>'is_anonymous','false')='false');
commit;
