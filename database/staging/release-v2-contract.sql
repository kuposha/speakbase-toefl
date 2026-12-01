-- Release-v2 clean-start contract. Staging/disposable DB only until reviewed.
-- This creates new endpoints; does not copy, reset or delete any user data.
begin;
create table public.speakbase_release_cutover (
 user_id uuid primary key references auth.users(id) on delete restrict,
 created_at timestamptz not null default now()
);
alter table public.speakbase_release_cutover enable row level security;
revoke all on public.speakbase_release_cutover from public,anon,authenticated;
grant select on public.speakbase_release_cutover to authenticated;
grant select,insert,delete on public.speakbase_release_cutover to service_role;
create policy cutover_self_read on public.speakbase_release_cutover for select to authenticated using ((select auth.uid())=user_id);
-- Cutover marker is written only by operator, not by browser admin.
-- Existing permissive owner rules remain; fence is scoped to marked UUIDs.
create policy legacy_progress_cutover_fence on public.learning_progress as restrictive for all to authenticated
 using (not exists(select 1 from public.speakbase_release_cutover c where c.user_id=(select auth.uid())))
 with check (not exists(select 1 from public.speakbase_release_cutover c where c.user_id=(select auth.uid())));
create policy legacy_files_cutover_fence on storage.objects as restrictive for all to authenticated
 using (bucket_id<>'user-files' or not exists(select 1 from public.speakbase_release_cutover c where c.user_id=(select auth.uid())))
 with check (bucket_id<>'user-files' or not exists(select 1 from public.speakbase_release_cutover c where c.user_id=(select auth.uid())));

create table public.learning_progress_v2 (
 user_id uuid primary key references auth.users(id) on delete restrict,
 state jsonb not null check (jsonb_typeof(state)='object'),
 updated_at timestamptz not null default now()
);
alter table public.learning_progress_v2 enable row level security;
revoke all on public.learning_progress_v2 from public,anon,authenticated;
grant select,insert,update on public.learning_progress_v2 to authenticated;
grant select,insert,update,delete on public.learning_progress_v2 to service_role;
-- V2 access needs a lifetime grant, not the legacy compatibility allowlist.
create function public.speakbase_release_access() returns boolean language sql stable security invoker set search_path='' as $$
 select (select auth.uid()) is not null
 and coalesce((select auth.jwt())->>'is_anonymous','false')='false'
 and exists(select 1 from public.speakbase_lifetime_grants g where g.user_id=(select auth.uid()) and g.access_kind='lifetime')
$$;
revoke all on function public.speakbase_release_access() from public,anon,authenticated;
grant execute on function public.speakbase_release_access() to authenticated;
create policy v2_progress_read on public.learning_progress_v2 for select to authenticated using (user_id=(select auth.uid()) and (select public.speakbase_release_access()));
create policy v2_progress_insert on public.learning_progress_v2 for insert to authenticated with check (user_id=(select auth.uid()) and (select public.speakbase_release_access()));
create policy v2_progress_update on public.learning_progress_v2 for update to authenticated using (user_id=(select auth.uid()) and (select public.speakbase_release_access())) with check (user_id=(select auth.uid()) and (select public.speakbase_release_access()));
-- Only bucket metadata is created, never storage.objects rows in live DB.
insert into storage.buckets(id,name,public) values ('user-files-v2','user-files-v2',false);
create policy v2_files_read on storage.objects for select to authenticated using (bucket_id='user-files-v2' and (storage.foldername(name))[1]=(select auth.uid())::text and (select public.speakbase_release_access()));
create policy v2_files_insert on storage.objects for insert to authenticated with check (bucket_id='user-files-v2' and (storage.foldername(name))[1]=(select auth.uid())::text and (select public.speakbase_release_access()));
create policy v2_files_update on storage.objects for update to authenticated using (bucket_id='user-files-v2' and (storage.foldername(name))[1]=(select auth.uid())::text and (select public.speakbase_release_access())) with check (bucket_id='user-files-v2' and (storage.foldername(name))[1]=(select auth.uid())::text and (select public.speakbase_release_access()));
create policy v2_files_delete on storage.objects for delete to authenticated using (bucket_id='user-files-v2' and (storage.foldername(name))[1]=(select auth.uid())::text and (select public.speakbase_release_access()));
commit;
