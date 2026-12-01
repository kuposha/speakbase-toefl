\set ON_ERROR_STOP on
begin;
-- Seed only synthetic verified legacy UUID and admin grant using operator.
insert into public.speakbase_legacy_access(user_id) values ('00000000-0000-4000-8000-000000000003');
insert into public.speakbase_admin_memberships(user_id) values ('00000000-0000-4000-8000-000000000001');
insert into public.speakbase_access_requests(user_id,display_name) values ('00000000-0000-4000-8000-000000000001','Admin fixture'),('00000000-0000-4000-8000-000000000002','Pending fixture');
insert into public.speakbase_lifetime_grants(user_id,granted_by) values ('00000000-0000-4000-8000-000000000001','00000000-0000-4000-8000-000000000001');
insert into public.learning_progress(user_id,state) values ('00000000-0000-4000-8000-000000000003','{"h":[]}');
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000002',true);
select set_config('request.jwt.claims','{"is_anonymous":false,"user_metadata":{"role":"admin","plan":"lifetime"},"app_metadata":{"speakbase_profile":"marina"}}',true);
do $$begin
 if public.speakbase_learning_access() then raise exception 'pending entitlement bypass';end if;
 if exists(select from public.learning_progress) or exists(select from storage.objects) then raise exception 'pending can read own stored rows';end if;
 update public.learning_progress set state='{"h":[1]}';
 if found then raise exception 'pending can update progress';end if;
 delete from storage.objects;
 if found then raise exception 'pending can delete recordings';end if;
 begin
  insert into storage.objects(bucket_id,name) values('user-files',auth.uid()::text||'/new.webm');
  raise exception 'pending can upload';
 exception when insufficient_privilege then null;end;
 begin
  insert into public.speakbase_legacy_access(user_id) values(auth.uid());
  raise exception 'pending can self-allowlist';
 exception when insufficient_privilege then null;end;
end$$;
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000004',true);
select set_config('request.jwt.claims','{"is_anonymous":false}',true);
do $$begin
 begin
  insert into public.learning_progress(user_id,state) values(auth.uid(),'{"h":[]}');
  raise exception 'new unentitled account can create progress';
 exception when insufficient_privilege then null;end;
end$$;
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000001',true);
do $$begin
 if not public.speakbase_learning_access() then raise exception 'entitled admin locked';end if;
 if (select count(*) from public.learning_progress)<>1 or (select count(*) from storage.objects)<>1 then raise exception 'admin crossed ownership boundary';end if;
 begin
  insert into public.speakbase_legacy_access(user_id) values('00000000-0000-4000-8000-000000000004');
  raise exception 'browser admin can grandfather accounts';
 exception when insufficient_privilege then null;end;
end$$;
insert into public.speakbase_lifetime_grants(user_id) values ('00000000-0000-4000-8000-000000000002');
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000002',true);
do $$begin
 if not public.speakbase_learning_access() then raise exception 'new lifetime grant not effective';end if;
 if (select count(*) from public.learning_progress)<>1 or (select count(*) from storage.objects)<>1 then raise exception 'student crossed ownership boundary';end if;
 update public.learning_progress set state='{"h":[1]}';
 if not found then raise exception 'entitled student cannot write own progress';end if;
 insert into storage.objects(bucket_id,name) values('user-files',auth.uid()::text||'/new.webm');
 begin
  insert into storage.objects(bucket_id,name) values('user-files','00000000-0000-4000-8000-000000000001/foreign.webm');
  raise exception 'foreign upload accepted';
 exception when insufficient_privilege then null;end;
end$$;
select set_config('request.jwt.claims','{"is_anonymous":true}',true);
do $$begin
 if public.speakbase_learning_access() then raise exception 'anonymous access despite grant';end if;
 if exists(select from public.learning_progress) or exists(select from storage.objects) then raise exception 'anonymous entitlement bypass';end if;
end$$;
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000003',true);
select set_config('request.jwt.claims','{"is_anonymous":false}',true);
do $$begin
 if not public.speakbase_learning_access() then raise exception 'approved legacy access lost';end if;
 if (select count(*) from public.learning_progress)<>1 or (select count(*) from storage.objects)<>1 then raise exception 'legacy crossed ownership boundary';end if;
end$$;
reset role;
rollback;
select 'PASS: restrictive entitlement, pending denied, lifetime grants, anonymous denied, legacy preserved, owner boundaries remain' as result;
