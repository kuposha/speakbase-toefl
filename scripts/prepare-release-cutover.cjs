'use strict';
// Generates reviewed SQL only. Never contacts a database or publishes a site.
// No real UUIDs or credentials belong in source control.
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const names=['access-contract.sql','initial-setup.sql','editorial-contract.sql','learning-entitlement-contract.sql','product-metrics-contract.sql','release-v2-contract.sql','release-v2-metrics.sql'];
const uuid=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
function validate(input){
 if(!input||!Array.isArray(input.accounts)||input.accounts.length!==4)throw Error('Exactly four reviewed existing accounts required; stop on inventory change');
 const seen=new Set(),roles={admin:0,student:0,reset_only:0};
 for(const a of input.accounts){
  if(!a||typeof a.id!=='string'||!uuid.test(a.id)||seen.has(a.id.toLowerCase())||!Object.hasOwn(roles,a.role))throw Error('Invalid or duplicate account selection');
  if(a.role==='reset_only'){if(a.name!==undefined)throw Error('No display-name change for reset-only accounts')}
  else if(typeof a.name!=='string'||!a.name.trim()||a.name.length>80||/[\u0000-\u001f\u007f]/.test(a.name))throw Error('Confirmed display name required');
  seen.add(a.id.toLowerCase());roles[a.role]++;
 }
 if(roles.admin!==1||roles.student!==1||roles.reset_only!==2)throw Error('Exactly one admin, one Premium student, two reset-only');
 return input.accounts.map(a=>({id:a.id.toLowerCase(),role:a.role,name:a.name?.trim()}));
}
function literal(s){return "'"+s.replaceAll("'","''")+"'";}
function build(input,{commit=false,base=root}={}){
 const accounts=validate(input);
 if(commit&&input.approval!=='OWNER_APPROVED_RELEASE_CUTOVER')throw Error('Explicit release approval absent');
 const rows=accounts.map(a=>'('+literal(a.id)+'::uuid,'+literal(a.role)+','+(a.name===undefined?'null':literal(a.name))+')').join(',\n');
 const contracts=names.map(n=>{
  const source=fs.readFileSync(path.join(base,'database/staging',n),'utf8');
  if((source.match(/^begin;$/gm)||[]).length!==1||(source.match(/^commit;$/gm)||[]).length!==1)throw Error('Unexpected contract transaction boundary: '+n);
  return source.replace(/^begin;$/m,'').replace(/^commit;$/m,'');
 });
 return [
 'begin;',
 "set local lock_timeout='8s'; set local statement_timeout='90s'; set local standard_conforming_strings=on;",
 'create temp table sb_release_selection(user_id uuid primary key, role text not null, display_name text) on commit drop;',
 'insert into sb_release_selection values\n'+rows+';',
 `-- Refuse schema drift or unreviewed account inventory. Legacy tables
-- themselves serve as the fenced archive, not copied into public files.
do $$begin
 if (select count(*) from auth.users)<>4
    or exists(select id from auth.users except select user_id from sb_release_selection)
    or exists(select user_id from sb_release_selection except select id from auth.users)
 then raise exception 'Reviewed account inventory changed';end if;
 if not exists(select 1 from pg_class where oid='public.learning_progress'::regclass and relrowsecurity) then raise exception 'Legacy RLS missing';end if;
 if not exists(select 1 from pg_class where oid='storage.objects'::regclass and relrowsecurity) then raise exception 'Storage RLS missing';end if;
 if not exists(select from storage.buckets where id='user-files' and not public) then raise exception 'Legacy bucket absent or not private';end if;
 if exists(select from storage.buckets where id='user-files-v2') then raise exception 'Release bucket already present';end if;
 if to_regclass('public.learning_progress_v2') is not null or to_regclass('public.speakbase_admin_memberships') is not null then raise exception 'Release schema already present';end if;
end$$;
create temp table sb_old_counts on commit drop as select
 (select count(*) from public.learning_progress) as progress,
 (select count(*) from storage.objects where bucket_id='user-files') as objects;`,
 ...contracts,
 `-- No destructive reset: the old state is fenced off, v2 starts empty.
-- Only the reviewed two accounts receive roles; all four get a fence.
insert into public.speakbase_release_cutover(user_id) select user_id from sb_release_selection;
insert into public.speakbase_admin_memberships(user_id) select user_id from sb_release_selection where role='admin';
insert into public.speakbase_access_requests(user_id,display_name) select user_id,display_name from sb_release_selection where role in ('admin','student');
insert into public.speakbase_lifetime_grants(user_id,granted_by) select user_id,(select user_id from sb_release_selection where role='admin') from sb_release_selection where role in ('admin','student');
do $$begin
 if (select count(*) from public.speakbase_release_cutover)<>4
 or (select count(*) from public.speakbase_admin_memberships)<>1
 or (select count(*) from public.speakbase_lifetime_grants)<>2
 or (select count(*) from public.speakbase_access_requests)<>2
 or exists(select from public.learning_progress_v2)
 or exists(select from public.speakbase_initial_setup)
 or exists(select from storage.objects where bucket_id='user-files-v2')
 then raise exception 'Unexpected clean-start state';end if;
 if exists(select id from auth.users except select user_id from sb_release_selection)
 or exists(select user_id from sb_release_selection except select id from auth.users)
 then raise exception 'Reviewed account inventory changed during cutover';end if;
 if (select count(*) from public.learning_progress)<>(select progress from sb_old_counts)
 or (select count(*) from storage.objects where bucket_id='user-files')<>(select objects from sb_old_counts)
 then raise exception 'Legacy archive changed during cutover';end if;
end$$;
select 'PASS: four Auth IDs preserved, one admin, two lifetime, new progress and files empty, legacy archive intact' as release_check;`,
 commit?'commit;':'rollback;'
 ].join('\n\n')+'\n';
}
if(require.main===module){
 if(!process.argv.includes('--fixture-rehearsal'))throw Error('Only --fixture-rehearsal CLI is enabled. Reviewed production SQL is generated separately after authorization; no live invocation.');
 const fixture={accounts:[
  {id:'00000000-0000-4000-8000-000000000001',role:'admin',name:'QA Admin'},
  {id:'00000000-0000-4000-8000-000000000002',role:'student',name:'QA Student'},
  {id:'00000000-0000-4000-8000-000000000003',role:'reset_only'},
  {id:'00000000-0000-4000-8000-000000000004',role:'reset_only'}
 ]};
 process.stdout.write(build(fixture));
}
module.exports={build,validate};
