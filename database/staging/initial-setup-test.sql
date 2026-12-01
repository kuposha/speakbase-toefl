begin;
insert into public.speakbase_admin_memberships(user_id) values ('00000000-0000-4000-8000-000000000001');
insert into public.speakbase_lifetime_grants(user_id,granted_by) values ('00000000-0000-4000-8000-000000000002','00000000-0000-4000-8000-000000000001');
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000002',true);
insert into public.speakbase_initial_setup(user_id,settings) values(auth.uid(),'{"version":1,"goal":"exam","level":"A1","targetLevel":"B2","minutes":90,"days":6}');
do $$begin
 if (select count(*) from public.speakbase_initial_setup)<>1 then raise exception 'setup missing';end if;
 begin
  insert into public.speakbase_initial_setup(user_id,settings) values(auth.uid(),'{"version":1,"goal":"exam","level":"A1","targetLevel":"B2","minutes":90,"days":6}');
  raise exception 'duplicate setup accepted';
 exception when unique_violation then null;end;
 begin
  update public.speakbase_initial_setup set settings='{}';
  raise exception 'initial setup overwritten';
 exception when insufficient_privilege then null;end;
end$$;
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000001',true);
do $$begin
 if exists(select from public.speakbase_initial_setup) then raise exception 'admin sees private setup';end if;
 begin
  insert into public.speakbase_initial_setup(user_id,settings) values(auth.uid(),'{"version":1,"goal":"exam","level":"A1","targetLevel":"B2","minutes":90,"days":6}');
  raise exception 'unentitled setup accepted';
 exception when insufficient_privilege then null;end;
end$$;
reset role;
rollback;
select 'PASS setup: owner-only, entitlement required, duplicate and overwrite denied' as result;
