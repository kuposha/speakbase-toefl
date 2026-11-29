-- PROPOSAL ONLY: disposable Postgres. Never run on production until approved
-- existing account UUIDs are allowlisted in the same migration transaction,
-- actual Storage/API behavior is tested, and rollback is reviewed.
-- Restrictive policies narrow existing owner-only rules; no new permissive rule.
begin;
create table public.speakbase_legacy_access (
 user_id uuid primary key references auth.users(id) on delete restrict,
 recorded_at timestamptz not null default now()
);
alter table public.speakbase_legacy_access enable row level security;
revoke all on public.speakbase_legacy_access from public,anon,authenticated;
grant select on public.speakbase_legacy_access to authenticated;
grant select,insert,delete on public.speakbase_legacy_access to service_role;
create policy legacy_access_owner on public.speakbase_legacy_access
 for select to authenticated using ((select auth.uid())=user_id);

-- SECURITY INVOKER: normal table policies remain in force. This evaluates
-- only the current account, even for an administrator who can list grants.
create function public.speakbase_learning_access() returns boolean
 language sql stable security invoker set search_path='' as $$
 select (select auth.uid()) is not null
 and coalesce((select auth.jwt())->>'is_anonymous','false')='false'
 and (
  exists(select 1 from public.speakbase_lifetime_grants g where g.user_id=(select auth.uid()) and g.access_kind='lifetime')
  or exists(select 1 from public.speakbase_legacy_access l where l.user_id=(select auth.uid()))
 )
$$;
revoke all on function public.speakbase_learning_access() from public,anon,authenticated;
grant execute on function public.speakbase_learning_access() to authenticated;

create policy progress_entitlement on public.learning_progress
 as restrictive for all to authenticated
 using ((select public.speakbase_learning_access()))
 with check ((select public.speakbase_learning_access()));

-- The existing per-owner bucket policies continue to require the UUID prefix.
-- Unrelated buckets are not changed by this additional restrictive policy.
create policy user_files_entitlement on storage.objects
 as restrictive for all to authenticated
 using (bucket_id<>'user-files' or (select public.speakbase_learning_access()))
 with check (bucket_id<>'user-files' or (select public.speakbase_learning_access()));
commit;
