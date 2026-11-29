'use strict';
// Operator terminal only. Creates exactly two synthetic Auth users in an empty
// staging project through official Auth Admin API, no email sent. Secrets are
// inherited only from the operator's process, never written to disk or child.
const crypto=require('node:crypto'),path=require('node:path'),{spawnSync}=require('node:child_process');
const {configuration,makeClient,jwtRole}=require('./live-rest-smoke.cjs');
const local=process.argv.includes('--local-disposable');
const prefix='sb-qa-';
function check(ok,label){if(!ok)throw Error(label);}
function checked(result,label){check(result&&!result.error,label);return result.data;}
const email=()=>prefix+crypto.randomUUID()+'@example.invalid';
const password=()=>crypto.randomBytes(32).toString('base64url')+'aA1!';
function validAdminKey(key){
 return typeof key==='string'&&(/^sb_secret_[A-Za-z0-9_-]+$/.test(key)||jwtRole(key)==='service_role');
}
async function main(){
 if(process.argv.includes('--self-test')){
  check(!validAdminKey('sb_publishable_fake'),'Public key accepted as admin');
  check(validAdminKey('sb_secret_fake'),'Secret key format refused');
  try{configuration('https://arkxkmeqrmtgzkbomdmd.supabase.co','sb_publishable_fake');throw Error('Production allowed');}catch(e){if(e.message==='Production allowed')throw e;}
  check(configuration('http://127.0.0.1:54321','sb_publishable_fake',true).url==='http://127.0.0.1:54321','Local guard');
  console.log('PASS operator guard self-test; no network');return;
 }
 check(process.argv.includes('--empty-staging-qa'),'Explicit --empty-staging-qa required');
 const c=configuration(process.env.SB_STAGING_URL,process.env.SB_STAGING_PUBLISHABLE_KEY,local);
 const secret=process.env.SB_QA_SERVICE_KEY;
 check(validAdminKey(secret),'Require staging server key in local environment');
 delete process.env.SB_QA_SERVICE_KEY;
 const service=makeClient({url:c.url,key:secret});
 const users=checked(await service.auth.admin.listUsers({page:1,perPage:1}),'Auth Admin list failed');
 check(Array.isArray(users.users)&&users.users.length===0,'Refuse any staging project containing users');
 for(const table of ['learning_progress','learning_progress_v2','speakbase_admin_memberships','speakbase_lifetime_grants','speakbase_access_requests','speakbase_initial_setup','speakbase_release_cutover','speakbase_legacy_access','speakbase_editorial_drafts']){
  const rows=checked(await service.from(table).select(table==='speakbase_editorial_drafts'?'id':'user_id').limit(1),'Empty-state verification failed: '+table);
  check(Array.isArray(rows)&&rows.length===0,'Refuse staging containing data: '+table);
 }
 const created=[];
 let failure=null,cleanupFailed=false;
 async function fixture(){
  const address=email(),pass=password();
  const data=checked(await service.auth.admin.createUser({email:address,password:pass,email_confirm:true}),'Auth Admin create failed');
  check(data.user?.id&&data.user.email===address&&data.user.email_confirmed_at,'Fixture identity not confirmed');
  const user={id:data.user.id,email:address,password:pass};created.push(user);return user;
 }
 try{
  const a=await fixture(),b=await fixture();
  checked(await service.from('speakbase_admin_memberships').insert({user_id:a.id}),'Admin seed failed');
  checked(await service.from('speakbase_access_requests').insert({user_id:a.id,display_name:'SB QA Admin'}),'Admin request seed failed');
  checked(await service.from('speakbase_lifetime_grants').insert({user_id:a.id,granted_by:a.id}),'Admin lifetime seed failed');
  const childEnv={...process.env,SB_QA_ADMIN_EMAIL:a.email,SB_QA_ADMIN_PASSWORD:a.password,SB_QA_STUDENT_EMAIL:b.email,SB_QA_STUDENT_PASSWORD:b.password};
  // Explicitly remove common privileged env names; child uses public key only.
  for(const name of ['SB_QA_SERVICE_KEY','SERVICE_ROLE_KEY','SECRET_KEY','SUPABASE_SERVICE_ROLE_KEY','SUPABASE_SECRET_KEY','SUPABASE_ACCESS_TOKEN'])delete childEnv[name];
  const result=spawnSync(process.execPath,[path.join(__dirname,'live-rest-smoke.cjs'),'--fixture-accounts',...(local?['--local-disposable']:[])],{stdio:'inherit',env:childEnv,timeout:480000});
  check(result.status===0&&!result.error,'Real API fixture test failed');
  // Exercise an actual Auth recovery token without sending mail to any address.
  // This is the token/credential flow only, not SMTP delivery or UI.
  const link=checked(await service.auth.admin.generateLink({type:'recovery',email:b.email,options:{redirectTo:'http://127.0.0.1:4174/'}}),'Recovery link generation failed');
  check(typeof link.properties?.hashed_token==='string'&&link.properties.hashed_token.length>10,'Recovery token unavailable');
  const recovering=makeClient(c),newPassword=password();
  try{
   const verified=checked(await recovering.auth.verifyOtp({token_hash:link.properties.hashed_token,type:'recovery'}),'Recovery token verification failed');
   check(verified.user?.id===b.id&&verified.session,'Recovery user mismatch');
   const updated=checked(await recovering.auth.updateUser({password:newPassword}),'Recovery password update failed');
   check(updated.user?.id===b.id,'Recovery updated wrong identity');
  }finally{await recovering.auth.signOut({scope:'global'});}
  const fresh=makeClient(c);
  try{
   const old=await fresh.auth.signInWithPassword({email:b.email,password:b.password});
   check(old.error&&old.error.code==='invalid_credentials','Old password was not refused');
   const signed=checked(await fresh.auth.signInWithPassword({email:b.email,password:newPassword}),'Recovered password login failed');
   check(signed.user?.id===b.id,'Recovered account mismatch');
  }finally{await fresh.auth.signOut({scope:'global'});}
  console.log('PASS real Auth recovery token, changed password, old credential refused; SMTP delivery not tested');
 }catch(e){failure=e;}
 finally{
  // Only remove objects from exact freshly-created fixture UUID paths, using
  // Storage API, never SQL metadata deletion or broad bucket deletion.
  for(const u of created){
   try{
    const bucket=service.storage.from('user-files-v2');
    const objects=checked(await bucket.list(u.id,{limit:100}),'Fixture media cleanup list failed');
    check(objects.length<100&&objects.every(o=>/^qa-[0-9a-f-]+\.wav$/.test(o.name)),'Unexpected fixture object; do not delete');
    if(objects.length)checked(await bucket.remove(objects.map(o=>u.id+'/'+o.name)),'Fixture media cleanup failed');
   }catch{cleanupFailed=true;}
  }
  // Foreign keys granted_by may reference the admin, so remove both grants
  // before deleting either Auth user. Never target by email/profile or wildcard.
  for(const table of ['learning_progress_v2','speakbase_initial_setup','speakbase_lifetime_grants','speakbase_access_requests','speakbase_admin_memberships']){
   for(const u of created){try{checked(await service.from(table).delete().eq('user_id',u.id),'Fixture row cleanup failed');}catch{cleanupFailed=true;}}
  }
  if(!cleanupFailed)for(const u of created){try{checked(await service.auth.admin.deleteUser(u.id),'Fixture Auth cleanup failed');}catch{cleanupFailed=true;}}
  if(!cleanupFailed){
   try{const remaining=checked(await service.auth.admin.listUsers({page:1,perPage:1}),'Cleanup verification failed');check(remaining.users.length===0,'Fixture users remain');}catch{cleanupFailed=true;}
  }
 }
 check(!cleanupFailed,'Fixture cleanup incomplete; operator must inspect staging; do not rerun');
 if(failure)throw failure;
 console.log('PASS empty staging restored; temporary test identities and files removed');
}
main().catch(e=>{const message=e instanceof Error?e.message:'Unknown';const safe=/^(Explicit |Require staging|Refuse |Auth Admin|Empty-state|Fixture |Admin |Real API|Recovery |Old password|Recovered |Production |Public key|Secret key|Local guard|Unexpected fixture)/.test(message)?message:'Operator test failed; raw diagnostics suppressed';console.error(safe);process.exitCode=1;});
