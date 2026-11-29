-- Disposable fixture only, not for live Auth or Storage. All changes rolled back.
begin;
-- auth-fixture contains four identities; prior tests roll back.
insert into public.speakbase_admin_memberships(user_id) values ('00000000-0000-4000-8000-000000000001');
insert into public.speakbase_access_requests(user_id,display_name) values ('00000000-0000-4000-8000-000000000001','QA admin'),('00000000-0000-4000-8000-000000000002','QA student');
insert into public.speakbase_lifetime_grants(user_id,granted_by) values ('00000000-0000-4000-8000-000000000001','00000000-0000-4000-8000-000000000001'),('00000000-0000-4000-8000-000000000002','00000000-0000-4000-8000-000000000001');
insert into public.speakbase_legacy_access(user_id) values ('00000000-0000-4000-8000-000000000003');
insert into public.learning_progress(user_id,state) values ('00000000-0000-4000-8000-000000000003','{"h":[{"legacy":true}]}');
-- Marker only for the two explicit accounts. Do not copy their old progress.
insert into public.speakbase_release_cutover(user_id) values ('00000000-0000-4000-8000-000000000001'),('00000000-0000-4000-8000-000000000002');
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000002',true);
select set_config('request.jwt.claims','{"is_anonymous":false}',true);
do $$begin
 if exists(select from public.learning_progress) or exists(select from public.learning_progress_v2) or exists(select from storage.objects) then raise exception 'Old progress or media leaked into clean start';end if;
 update public.learning_progress set state='{"h":[]}';if found then raise exception 'Old client updated archived progress';end if;
 begin insert into public.learning_progress(user_id,state) values(auth.uid(),'{"h":[]}');raise exception 'Old client insert accepted';exception when insufficient_privilege then null;end;
 begin insert into storage.objects(bucket_id,name) values('user-files',auth.uid()::text||'/stale.wav');raise exception 'Old upload accepted';exception when insufficient_privilege then null;end;
 begin insert into public.speakbase_release_cutover(user_id) values('00000000-0000-4000-8000-000000000003');raise exception 'Client changed cutover';exception when insufficient_privilege then null;end;
end$$;
insert into public.learning_progress_v2(user_id,state,updated_at) values(auth.uid(),'{"h":[]}','2026-11-29T01:00:00Z');
insert into storage.objects(bucket_id,name) values('user-files-v2',auth.uid()::text||'/new.wav');
do $$begin
 update public.learning_progress_v2 set state='{"h":[1]}',updated_at='2026-11-29T01:01:00Z' where updated_at='2026-11-29T01:00:00Z';if not found then raise exception 'New CAS update failed';end if;
 update public.learning_progress_v2 set state='{"h":[2]}' where updated_at='2026-11-29T01:00:00Z';if found then raise exception 'Stale new CAS accepted';end if;
 if (select count(*) from storage.objects)<>1 then raise exception 'New private media not visible';end if;
 begin insert into storage.objects(bucket_id,name) values('user-files-v2','00000000-0000-4000-8000-000000000001/foreign.wav');raise exception 'Foreign upload accepted';exception when insufficient_privilege then null;end;
end$$;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000001',true);
do $$begin
 if exists(select from public.learning_progress_v2) or exists(select from storage.objects) then raise exception 'Admin can read foreign release data';end if;
end$$;
insert into public.learning_progress_v2(user_id,state) values(auth.uid(),'{"h":[]}');
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000003',true);
do $$begin
 if (select count(*) from public.learning_progress)<>1 or (select count(*) from storage.objects)<>1 then raise exception 'Unselected legacy account locked';end if;
 if public.speakbase_release_access() or exists(select from public.learning_progress_v2) then raise exception 'Legacy-only user entered v2';end if;
 begin insert into public.learning_progress_v2(user_id,state) values(auth.uid(),'{"h":[]}');raise exception 'Legacy-only insert accepted';exception when insufficient_privilege then null;end;
end$$;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000004',true);
do $$begin
 begin insert into public.learning_progress_v2(user_id,state) values(auth.uid(),'{"h":[]}');raise exception 'Pending insert accepted';exception when insufficient_privilege then null;end;
end$$;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000002',true);
select set_config('request.jwt.claims','{"is_anonymous":true}',true);
do $$begin if public.speakbase_release_access() or exists(select from public.learning_progress_v2) or exists(select from storage.objects) then raise exception 'Anonymous release bypass';end if;end$$;
reset role;
-- Owner subsequently approved resetting all existing accounts at release.
-- A separate rehearsal marks the remaining existing identities without
-- granting Premium or admin access to them. It must not delete archived rows.
insert into public.speakbase_release_cutover(user_id) values ('00000000-0000-4000-8000-000000000003'),('00000000-0000-4000-8000-000000000004');
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000003',true);
select set_config('request.jwt.claims','{"is_anonymous":false}',true);
do $$begin
 if exists(select from public.learning_progress) or exists(select from storage.objects) then raise exception 'Reset legacy account still sees old data';end if;
 if public.speakbase_release_access() or exists(select from public.speakbase_admin_memberships) then raise exception 'Reset unexpectedly promoted account';end if;
 begin insert into public.learning_progress(user_id,state) values(auth.uid(),'{"h":[]}');raise exception 'Reset legacy account can recreate old state';exception when insufficient_privilege then null;end;
end$$;
reset role;
do $$begin
 if (select count(*) from public.speakbase_release_cutover)<>4 then raise exception 'Not all fixture accounts fenced';end if;
 if (select count(*) from public.learning_progress where user_id in ('00000000-0000-4000-8000-000000000001','00000000-0000-4000-8000-000000000002'))<>2 then raise exception 'Old progress lost';end if;
 if (select count(*) from storage.objects where bucket_id='user-files')<>3 then raise exception 'Old files lost';end if;
end$$;
rollback;
select 'PASS release v2 clean start, old client denial, existing UUIDs, CAS, unrelated legacy account, archive preserved' as result;
