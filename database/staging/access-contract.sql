-- R16 / R49: proposed staging contract. Do NOT execute against production
-- before explicit owner acceptance and a separately verified schema migration.
-- No changes to learning_progress, Storage, auth.users, or existing policies.
begin;

create table public.speakbase_admin_memberships (
 user_id uuid primary key references auth.users(id) on delete restrict,
 created_at timestamptz not null default now()
);
alter table public.speakbase_admin_memberships enable row level security;
revoke all on public.speakbase_admin_memberships from public, anon, authenticated;
grant select on public.speakbase_admin_memberships to authenticated;
grant select,insert,delete on public.speakbase_admin_memberships to service_role;
create policy own_admin_membership on public.speakbase_admin_memberships
 for select to authenticated using ((select auth.uid()) = user_id);

create table public.speakbase_access_requests (
 user_id uuid primary key references auth.users(id) on delete restrict,
 display_name text not null check (char_length(btrim(display_name)) between 1 and 80),
 requested_at timestamptz not null default now()
);
alter table public.speakbase_access_requests enable row level security;
revoke all on public.speakbase_access_requests from public, anon, authenticated;
grant select,insert(user_id,display_name) on public.speakbase_access_requests to authenticated;
grant select,insert,update,delete on public.speakbase_access_requests to service_role;
create policy request_read on public.speakbase_access_requests
 for select to authenticated using (
  (select auth.uid()) = user_id or
  exists(select 1 from public.speakbase_admin_memberships m where m.user_id=(select auth.uid()))
 );
create policy request_self on public.speakbase_access_requests
 for insert to authenticated with check (
  (select auth.uid()) = user_id and
  coalesce((select auth.jwt())->>'is_anonymous','false') = 'false'
 );

-- The presence of a grant is the entitlement. Lifetime has no expiry,
-- payment, trial timer, mutable client plan or user-controlled metadata.
create table public.speakbase_lifetime_grants (
 user_id uuid primary key references auth.users(id) on delete restrict,
 access_kind text not null default 'lifetime' check (access_kind='lifetime'),
 granted_by uuid not null default auth.uid() references auth.users(id) on delete restrict,
 granted_at timestamptz not null default now()
);
alter table public.speakbase_lifetime_grants enable row level security;
revoke all on public.speakbase_lifetime_grants from public, anon, authenticated;
grant select,insert(user_id) on public.speakbase_lifetime_grants to authenticated;
grant select,insert,delete on public.speakbase_lifetime_grants to service_role;
create policy grant_read on public.speakbase_lifetime_grants
 for select to authenticated using (
  (select auth.uid())=user_id or
  exists(select 1 from public.speakbase_admin_memberships m where m.user_id=(select auth.uid()))
 );
create policy grant_by_admin on public.speakbase_lifetime_grants
 for insert to authenticated with check (
  granted_by=(select auth.uid()) and
  exists(select 1 from public.speakbase_admin_memberships m where m.user_id=(select auth.uid())) and
  exists(select 1 from public.speakbase_access_requests r where r.user_id=speakbase_lifetime_grants.user_id)
 );
commit;
