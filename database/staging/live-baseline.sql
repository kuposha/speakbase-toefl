-- Empty isolated staging project only. Never apply this baseline to the existing production schema.
begin;
create table public.learning_progress (
 user_id uuid primary key references auth.users(id) on delete restrict,
 state jsonb not null check (jsonb_typeof(state)='object'),
 updated_at timestamptz not null default now()
);
alter table public.learning_progress enable row level security;
revoke all on public.learning_progress from public,anon,authenticated;
grant select,insert,update on public.learning_progress to authenticated;
grant select,insert,update,delete on public.learning_progress to service_role;
create policy own_read on public.learning_progress for select to authenticated using ((select auth.uid())=user_id);
create policy own_insert on public.learning_progress for insert to authenticated with check ((select auth.uid())=user_id);
create policy own_update on public.learning_progress for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
-- Bucket creation via documented SQL; no object metadata is inserted or altered.
insert into storage.buckets(id,name,public) values ('user-files','user-files',false);
create policy user_files_select_own on storage.objects for select to authenticated using (bucket_id='user-files' and (storage.foldername(name))[1]=(select auth.uid())::text);
create policy user_files_insert_own on storage.objects for insert to authenticated with check (bucket_id='user-files' and (storage.foldername(name))[1]=(select auth.uid())::text);
create policy user_files_update_own on storage.objects for update to authenticated using (bucket_id='user-files' and (storage.foldername(name))[1]=(select auth.uid())::text) with check (bucket_id='user-files' and (storage.foldername(name))[1]=(select auth.uid())::text);
create policy user_files_delete_own on storage.objects for delete to authenticated using (bucket_id='user-files' and (storage.foldername(name))[1]=(select auth.uid())::text);
commit;
