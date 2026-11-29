\set ON_ERROR_STOP on
begin;
insert into public.speakbase_admin_memberships(user_id) values ('00000000-0000-4000-8000-000000000001');
insert into public.speakbase_access_requests(user_id,display_name) values ('00000000-0000-4000-8000-000000000001','Admin fixture'),('00000000-0000-4000-8000-000000000002','Student fixture'),('00000000-0000-4000-8000-000000000003','Other fixture'),('00000000-0000-4000-8000-000000000004','Pending fixture');
insert into public.speakbase_lifetime_grants(user_id,granted_by) values ('00000000-0000-4000-8000-000000000001','00000000-0000-4000-8000-000000000001'),('00000000-0000-4000-8000-000000000002','00000000-0000-4000-8000-000000000001');
insert into public.learning_progress_v2(user_id,state) values
 ('00000000-0000-4000-8000-000000000001','{"h":[]}'),
 ('00000000-0000-4000-8000-000000000002','{"h":[]}');
-- These old answers must not count in release analytics.
update public.learning_progress set state='{"h":[{"legacy":true},{"legacy":true},{"legacy":true}]}' where user_id in ('00000000-0000-4000-8000-000000000001','00000000-0000-4000-8000-000000000002');
update public.learning_progress_v2 set state=jsonb_build_object('h',jsonb_build_array(jsonb_build_object('day',current_date::text,'a','PRIVATE_ANSWER')),'course',jsonb_build_object('reports',jsonb_build_array(jsonb_build_object('date',current_date::text,'name','PRIVATE_LESSON'),jsonb_build_object('diag',true),jsonb_build_object('practice',true))),'examStudio',jsonb_build_object('history',jsonb_build_array(jsonb_build_object('finishedAt',current_date::text||'T12:00:00Z','text','PRIVATE_EXAM')))) where user_id='00000000-0000-4000-8000-000000000002';
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000002',true);
select set_config('request.jwt.claims','{"is_anonymous":false,"user_metadata":{"role":"admin"}}',true);
do $$begin
 begin perform public.speakbase_product_metrics();raise exception 'student read metrics';exception when insufficient_privilege then null;end;
 begin perform speakbase_private.product_metrics();raise exception 'student invoked helper';exception when insufficient_privilege then null;end;
end$$;
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000001',true);
do $$declare m jsonb;begin
 m:=public.speakbase_product_metrics();
 if m->>'learningSuppressed'<>'true' or m->'learning'<>'null'::jsonb or (m->>'lifetime')::int<>2 then raise exception 'small cohort protection failed: %',m;end if;
 if (m->>'requests')::int<>4 or (m->>'pending')::int<>2 then raise exception 'administrative counts wrong';end if;
end$$;
reset role;
insert into public.speakbase_lifetime_grants(user_id,granted_by) values ('00000000-0000-4000-8000-000000000003','00000000-0000-4000-8000-000000000001');
insert into public.learning_progress_v2(user_id,state) values ('00000000-0000-4000-8000-000000000003','{"h":{},"course":{"reports":null},"examStudio":{"history":"malformed"}}');
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000001',true);
do $$declare m jsonb;begin
 m:=public.speakbase_product_metrics();
 if m->>'learningSuppressed'<>'false' or m->'learning'<> '{"answers":1,"lessons":1,"examAttempts":1,"active7d":1}'::jsonb then raise exception 'wrong learning counts: %',m;end if;
 if m::text like '%PRIVATE_%' or m::text like '%00000000-%' then raise exception 'private data exposed';end if;
 if (select count(*) from public.learning_progress_v2)<>1 then raise exception 'raw progress exposed';end if;
end$$;
select set_config('request.jwt.claims','{"is_anonymous":true}',true);
do $$begin
 begin perform public.speakbase_product_metrics();raise exception 'anonymous admin metrics';exception when insufficient_privilege then null;end;
end$$;
reset role;
set local role anon;
do $$begin
 begin perform public.speakbase_product_metrics();raise exception 'anonymous API metrics';exception when insufficient_privilege then null;end;
end$$;
reset role;
rollback;
select 'PASS: exact administrative aggregates, learning counts, small cohort suppression, no private text or IDs, denied student/anonymous' as result;
