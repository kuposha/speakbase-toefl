\set ON_ERROR_STOP on
begin;
-- Only a trusted operator can bootstrap the first admin. Synthetic UUIDs.
insert into public.speakbase_admin_memberships(user_id) values ('00000000-0000-4000-8000-000000000001');
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000002',true);
select set_config('request.jwt.claims','{"user_metadata":{"role":"admin","plan":"lifetime"},"is_anonymous":false}',true);
insert into public.speakbase_access_requests(user_id,display_name) values ('00000000-0000-4000-8000-000000000002','Student fixture');
do $$begin
 if exists(select from public.speakbase_admin_memberships) then raise exception 'student sees admin membership';end if;
 if exists(select from public.speakbase_lifetime_grants) then raise exception 'student already entitled';end if;
 begin
  insert into public.speakbase_admin_memberships(user_id) values (auth.uid());
  raise exception 'student promoted self';
 exception when insufficient_privilege then null;end;
 begin
  insert into public.speakbase_lifetime_grants(user_id) values (auth.uid());
  raise exception 'student granted own access';
 exception when insufficient_privilege then null;end;
 begin
  insert into public.speakbase_access_requests(user_id,display_name) values ('00000000-0000-4000-8000-000000000003','Fake');
  raise exception 'student created another request';
 exception when insufficient_privilege then null;end;
 if (select count(*) from public.learning_progress)<>1 then raise exception 'foreign progress visible';end if;
end$$;
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000001',true);
select set_config('request.jwt.claims','{"is_anonymous":false}',true);
insert into public.speakbase_access_requests(user_id,display_name) values (auth.uid(),'Admin fixture');
insert into public.speakbase_lifetime_grants(user_id) values (auth.uid()),('00000000-0000-4000-8000-000000000002');
do $$begin
 if (select count(*) from public.speakbase_admin_memberships)<>1 then raise exception 'admin membership invisible';end if;
 if (select count(*) from public.speakbase_access_requests)<>2 then raise exception 'admin requests invisible';end if;
 if (select count(*) from public.speakbase_lifetime_grants where access_kind='lifetime' and granted_by=auth.uid())<>2 then raise exception 'grant audit wrong';end if;
 if (select count(*) from public.learning_progress)<>1 then raise exception 'admin bypassed private progress';end if;
 begin
  insert into public.speakbase_lifetime_grants(user_id) values ('00000000-0000-4000-8000-000000000003');
  raise exception 'unrequested grant accepted';
 exception when insufficient_privilege then null;end;
 begin
  insert into public.speakbase_admin_memberships(user_id) values ('00000000-0000-4000-8000-000000000002');
  raise exception 'browser admin can promote accounts';
 exception when insufficient_privilege then null;end;
end$$;
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000002',true);
do $$begin
 if (select count(*) from public.speakbase_lifetime_grants where access_kind='lifetime')<>1 then raise exception 'student grant missing or another visible';end if;
 if (select count(*) from public.speakbase_access_requests)<>1 then raise exception 'foreign request visible';end if;
 begin
  update public.speakbase_lifetime_grants set granted_by=auth.uid();
  raise exception 'student modified grant';
 exception when insufficient_privilege then null;end;
 begin
  delete from public.speakbase_lifetime_grants;
  raise exception 'student deleted grant';
 exception when insufficient_privilege then null;end;
end$$;
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000004',true);
select set_config('request.jwt.claims','{"is_anonymous":true}',true);
do $$begin
 begin
  insert into public.speakbase_access_requests(user_id,display_name) values(auth.uid(),'Anonymous');
  raise exception 'anonymous user requested access';
 exception when insufficient_privilege then null;end;
end$$;
reset role;
set local role anon;
select set_config('request.jwt.claim.sub','',true);
do $$begin
 begin
  perform 1 from public.speakbase_lifetime_grants;
  raise exception 'anonymous API can read access grants';
 exception when insufficient_privilege then null;end;
 begin
  perform 1 from public.speakbase_access_requests;
  raise exception 'anonymous API can read requests';
 exception when insufficient_privilege then null;end;
end$$;
reset role;
rollback;
select 'PASS: actual Postgres RLS; student cannot elevate or grant, admin can grant approved requests, private progress remains owner-only, anonymous denied' as result;
