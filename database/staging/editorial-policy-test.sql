begin;
insert into public.speakbase_admin_memberships(user_id) values ('00000000-0000-4000-8000-000000000001'),('00000000-0000-4000-8000-000000000003');
insert into public.speakbase_lifetime_grants(user_id,granted_by) values ('00000000-0000-4000-8000-000000000001','00000000-0000-4000-8000-000000000001'),('00000000-0000-4000-8000-000000000002','00000000-0000-4000-8000-000000000001');
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000001',true);
insert into public.speakbase_editorial_drafts(kind,target_key,base_revision,field,original_text,proposed_text,reason) values ('grammar','A1-01',repeat('a',64),'title','Old','New','Correction'),('exam','form-24-speaking-1',repeat('b',64),'prompt','Old prompt','New prompt','Correction');
do $$begin
 if (select count(*) from public.speakbase_editorial_drafts where author_id=auth.uid())<>2 then raise exception 'draft audit wrong';end if;
 begin
  update public.speakbase_editorial_drafts set proposed_text='overwrite';raise exception 'immutable draft overwritten';
 exception when insufficient_privilege then null;end;
 begin
  delete from public.speakbase_editorial_drafts;raise exception 'draft removed';
 exception when insufficient_privilege then null;end;
 begin
  insert into public.speakbase_editorial_drafts(author_id,kind,target_key,base_revision,field,original_text,proposed_text,reason) values ('00000000-0000-4000-8000-000000000002','grammar','A1-01',repeat('a',64),'title','Old','New','Correction');raise exception 'forged author accepted';
 exception when insufficient_privilege then null;end;
 if (select count(*) from public.learning_progress)<>1 then raise exception 'admin private progress leak';end if;
end$$;
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000002',true);
select set_config('request.jwt.claims','{"user_metadata":{"role":"admin"},"is_anonymous":false}',true);
do $$begin
 if exists(select from public.speakbase_editorial_drafts) then raise exception 'student can read drafts';end if;
 begin
  insert into public.speakbase_editorial_drafts(kind,target_key,base_revision,field,original_text,proposed_text,reason) values ('grammar','A1-01',repeat('a',64),'title','Old','New','Correction');raise exception 'student can write drafts';
 exception when insufficient_privilege then null;end;
end$$;
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000003',true);
do $$begin
 if exists(select from public.speakbase_editorial_drafts) then raise exception 'unentitled admin can read drafts';end if;
end$$;
reset role;
set local role anon;
do $$begin
 begin
  perform 1 from public.speakbase_editorial_drafts;raise exception 'anon reads drafts';
 exception when insufficient_privilege then null;end;
end$$;
reset role;
rollback;
select 'PASS editorial RLS: entitled admin only, immutable proposals, server author, private progress unchanged' as result;
