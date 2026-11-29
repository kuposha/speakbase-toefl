-- Disposable Storage metadata fixture: no actual objects, network or service.
create schema storage;
grant usage on schema storage to authenticated;
create table storage.objects(id bigint generated always as identity primary key,bucket_id text not null,name text not null, unique(bucket_id,name));
alter table storage.objects enable row level security;
grant select,insert,update,delete on storage.objects to authenticated;
-- Mirrors the current production owner prefix rule for synthetic paths.
create policy fixture_files_owner on storage.objects for all to authenticated
 using (bucket_id='user-files' and split_part(name,'/',1)=auth.uid()::text)
 with check (bucket_id='user-files' and split_part(name,'/',1)=auth.uid()::text);
insert into storage.objects(bucket_id,name) values
 ('user-files','00000000-0000-4000-8000-000000000001/test.webm'),
 ('user-files','00000000-0000-4000-8000-000000000002/test.webm'),
 ('user-files','00000000-0000-4000-8000-000000000003/test.webm');
