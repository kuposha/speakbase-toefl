-- Disposable Storage metadata fixture: no actual objects, network or service.
create schema storage;
create table storage.buckets(id text primary key,name text not null,public boolean not null default false);
insert into storage.buckets(id,name,public) values('user-files','user-files',false);
create function storage.foldername(name text) returns text[] language sql immutable as $$select (string_to_array(name,'/'))[1:greatest(cardinality(string_to_array(name,'/'))-1,0)]$$;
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
