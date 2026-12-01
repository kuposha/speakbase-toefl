'use strict';
// Operator-only live acceptance. Never serve this file over HTTP. Node 22+.
// No secret/service-role key, no passwords or response bodies in logs.
const crypto=require('node:crypto');
const {config}=require('../../scripts/staging-cloud-entry.cjs');
const {create:accessClient}=require('./account-access.cjs');
const fixtureName='SB QA Admin',studentName='SB QA Student';
const pinnedOrigin='https://gzjxvcrfrglhuwggyvlu.supabase.co';
function check(ok,label){if(!ok)throw Error(label);}
function checked(result,label){check(result&&!result.error,label);return result.data;}
function denied(result,label){check(result&&result.error&&String(result.error.code)==='42501',label);}
function empty(result,label){const rows=checked(result,label);check(Array.isArray(rows)&&rows.length===0,label);}
function jwtRole(key){
 try{return JSON.parse(Buffer.from(key.split('.')[1],'base64url').toString('utf8')).role;}catch{return null;}
}
function configuration(url,key,local=false){
 if(local){
  check(url==='http://127.0.0.1:54321'&&typeof key==='string'&&(/^sb_publishable_[A-Za-z0-9_-]+$/.test(key)||jwtRole(key)==='anon'),'Local disposable API only');
  return {url,key};
 }
 const c=config(url,key);check(c.url===pinnedOrigin,'Only the provisioned staging project is allowed');return c;
}
function sdk(){
 // The browser UMD bundle's webpack runtime needs its script URL even in
 // CommonJS. Supply it only during module initialization; no fake window,
 // SDK responses, dynamic downloads, or changes to the pinned vendor bytes.
 globalThis.self??=globalThis;
 const previous=globalThis.document;
 if(previous===undefined)globalThis.document={currentScript:{tagName:'SCRIPT',src:pinnedOrigin+'/vendor/supabase.js'}};
 try{
  const lib=require('../../vendor/supabase.js');check(typeof lib.createClient==='function','Vendored SDK unavailable');return lib;
 }catch(error){throw Error('Vendored SDK initialization failed ('+String(error?.name||'Error').replace(/[^A-Za-z]/g,'').slice(0,40)+')');}
 finally{if(previous===undefined)delete globalThis.document;}

}
function makeClient(c,fetcher=globalThis.fetch){
 return sdk().createClient(c.url,c.key,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false},global:{fetch:async(url,options)=>{
  check(new URL(url).origin===c.url,'Unexpected destination');
  return fetcher(url,{...options,signal:AbortSignal.timeout(20000),redirect:'error'});
 }}});
}
function env(name){const value=process.env[name];check(typeof value==='string'&&value.length>0,'Missing '+name);return value;}
async function identity(client,prefix){
 const email=env(prefix+'_EMAIL'),password=env(prefix+'_PASSWORD');
 checked(await client.auth.signInWithPassword({email,password}),'Fixture login failed');
 const data=checked(await client.auth.getUser(),'Verified Auth identity failed');
 check(data.user?.id&&data.user.email_confirmed_at&&data.user.is_anonymous!==true,'Fixture identity not confirmed');
 return data.user.id;
}
async function guest(c){
 const client=makeClient(c);
 for(const table of ['learning_progress','learning_progress_v2','speakbase_release_cutover','speakbase_admin_memberships','speakbase_access_requests','speakbase_lifetime_grants','speakbase_initial_setup','speakbase_editorial_drafts','speakbase_legacy_access']){
  denied(await client.from(table).select(table==='speakbase_editorial_drafts'?'id':'user_id').limit(1), 'Guest access must be denied: '+table);
 }
 denied(await client.rpc('speakbase_product_metrics'),'Guest admin RPC must be denied');
 console.log('PASS guest API denies private tables and admin RPC');
}
function wave(sample){
 const samples=1600,b=Buffer.alloc(44+samples*2);
 b.write('RIFF',0);b.writeUInt32LE(b.length-8,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);
 b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(16000,24);b.writeUInt32LE(32000,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(samples*2,40);
 for(let i=0;i<samples;i++)b.writeInt16LE(Math.round(1000*Math.sin(2*Math.PI*sample*i/16000)),44+i*2);
 return new Blob([b],{type:'audio/wav'});
}
async function equalBlob(result,expected,label){
 const actual=checked(result,label);check(actual&&typeof actual.arrayBuffer==='function',label);
 check(Buffer.from(await actual.arrayBuffer()).equals(Buffer.from(await expected.arrayBuffer())),label);
}
function storageDenied(result,label){
 const e=result?.error;
 // storage-js 2.7.1 download(noResolveJson) wraps non-OK Response
 // in StorageUnknownError; it does not expose a top-level status.
 const status=e?.originalError instanceof Response?e.originalError.status:Number(e?.statusCode??e?.status);
 check(e&&!result.data&&[400,401,403,404].includes(status),label+' (HTTP '+(Number.isFinite(status)?status:'unknown')+', data '+Boolean(result?.data)+')');
 console.log('PASS '+label+' (HTTP '+status+')');
}
async function fixtures(c){
 const a=makeClient(c),b=makeClient(c),redirect='http://127.0.0.1:4174/';
 const aa=accessClient(a,redirect),bb=accessClient(b,redirect);
 let path=null,ownBucket=null;
 try{
  const A=await identity(a,'SB_QA_ADMIN'),B=await identity(b,'SB_QA_STUDENT');
  check(A!==B,'Two independent fixture accounts required');
  const admin=await aa.status(),student=await bb.status();
  check(admin.id===A&&admin.displayName===fixtureName&&admin.role==='admin'&&admin.access==='lifetime','Require designated QA administrator');
  check(student.id===B&&student.role==='student'&&['pending','request_required'].includes(student.access)&&(!student.displayName||student.displayName===studentName),'Require designated pending QA student');
  check(await aa.readSetup()===null,'Admin fixture must be unused');
  empty(await a.from('learning_progress_v2').select('user_id').eq('user_id',A),'Admin fixture already has progress');
  empty(await b.from('learning_progress_v2').select('user_id').eq('user_id',B),'Pending progress visible');
  const requested=await bb.requestAccess(studentName);check(requested.access==='pending','Pending request not saved');
  denied(await b.from('speakbase_lifetime_grants').insert({user_id:B}),'Pending self grant must be rejected');
  denied(await b.from('learning_progress_v2').insert({user_id:B,state:{h:[]}}),'Pending progress insert must be rejected');
  denied(await b.rpc('speakbase_product_metrics'),'Pending metrics must be rejected');
  const audio=wave(440),replacement=wave(550),suffix=crypto.randomUUID()+'.wav';
  storageDenied(await b.storage.from('user-files-v2').upload(B+'/qa-'+suffix,audio),'Pending upload must be rejected');
  console.log('PASS verified Auth sessions and pending restrictions');
  const requests=await aa.listRequests();check(requests.some(x=>x.user_id===B&&x.access==='pending'),'Admin cannot see pending request');
  check((await aa.grantLifetime(B)).access==='lifetime','Grant failed');
  check((await bb.status()).access==='lifetime','Grant not effective in student session');
  check(await bb.readSetup()===null,'Student fixture already configured');
  const setup={version:1,goal:'exam',level:'A1',targetLevel:'B2',minutes:90,days:6,timezone:'UTC',startDate:new Date().toISOString().slice(0,10),examDate:null};
  check((await bb.saveSetup(setup)).level==='A1','Setup not persisted');
  const first=new Date(Date.now()-10000).toISOString(),next=new Date().toISOString();
  checked(await a.from('learning_progress_v2').insert({user_id:A,state:{h:[],qaOnly:'admin'},updated_at:first}),'Admin progress insert failed');
  checked(await b.from('learning_progress_v2').insert({user_id:B,state:{h:[],qaOnly:'student'},updated_at:first}),'Student progress insert failed');
  empty(await a.from('learning_progress_v2').select('user_id').eq('user_id',B),'Admin read crossed owner boundary');
  empty(await b.from('learning_progress_v2').select('user_id').eq('user_id',A),'Student read crossed owner boundary');
  empty(await b.from('learning_progress_v2').update({state:{h:[]}}).eq('user_id',A).select('user_id'),'Student update crossed owner boundary');
  const stamp=checked(await b.from('learning_progress_v2').update({state:{h:[],qaOnly:'student-updated'},updated_at:next}).eq('user_id',B).eq('updated_at',first).select('updated_at').maybeSingle(),'CAS update failed');
  check(stamp&&Date.parse(stamp.updated_at)===Date.parse(next),'CAS update did not persist');
  empty(await b.from('learning_progress_v2').update({state:{h:[]}}).eq('user_id',B).eq('updated_at',first).select('user_id'),'Stale CAS update accepted');
  const second=makeClient(c);
  try{
   check(await identity(second,'SB_QA_STUDENT')===B,'Independent login mismatch');
   const row=checked(await second.from('learning_progress_v2').select('state').eq('user_id',B).single(),'Independent device read failed');
   check(row.state.qaOnly==='student-updated','Saved state not restored');
  }finally{await second.auth.signOut({scope:'local'});}
  denied(await b.rpc('speakbase_product_metrics'),'Student metrics must be rejected');
  const metrics=await aa.productMetrics();check(metrics.lifetime===2&&metrics.learningSuppressed===true,'Two-user privacy gate not satisfied');
  console.log('PASS real Data API grants, owner isolation, setup, CAS and second-session read');
  ownBucket=a.storage.from('user-files-v2');path=A+'/qa-'+suffix;
  checked(await ownBucket.upload(path,audio,{contentType:'audio/wav',upsert:false}),'Private owner upload failed');
  await equalBlob(await ownBucket.download(path),audio,'Private owner download failed');
  storageDenied(await b.storage.from('user-files-v2').download(path),'Foreign download must be rejected');
  storageDenied(await b.storage.from('user-files-v2').upload(path,replacement,{contentType:'audio/wav',upsert:true}),'Foreign replacement must be rejected');
  await b.storage.from('user-files-v2').remove([path]);
  await equalBlob(await ownBucket.download(path),audio,'Foreign deletion or replacement altered owner file');
  checked(await ownBucket.upload(path,replacement,{contentType:'audio/wav',upsert:true}),'Owner upsert failed');
  await equalBlob(await ownBucket.download(path),replacement,'Upsert bytes did not match');
  checked(await ownBucket.remove([path]),'Owner delete failed');
  storageDenied(await ownBucket.download(path),'Deleted object remains available');path=null;
  console.log('PASS real private Storage upload, download, foreign isolation, upsert and deletion (synthetic tone only)');
  console.log('PASS live API fixture test; temporary account rows retained. Email delivery and browser acceptance remain manual.');
 }finally{
  if(path&&ownBucket){try{await ownBucket.remove([path]);}catch{}}
  await Promise.allSettled([a.auth.signOut({scope:'local'}),b.auth.signOut({scope:'local'})]);
 }
}
async function main(){
 if(process.argv.includes('--self-test')){
  sdk();check(wave(440).size===3244,'Synthetic WAV size');
  let rejected=false;try{configuration('https://arkxkmeqrmtgzkbomdmd.supabase.co','sb_publishable_fake');}catch{rejected=true;}check(rejected,'Production guard');
  const c=configuration(pinnedOrigin,'sb_publishable_fake');makeClient(c,()=>{throw Error('Network forbidden in self-test');});
  const missing=makeClient(c,async()=>new Response(JSON.stringify({message:'Not found'}),{status:404}));
  storageDenied(await missing.storage.from('user-files-v2').download('fixture/qa.wav'),'Foreign SDK refusal self-test');
  const success=makeClient(c,async()=>new Response(new Uint8Array([1,2,3]),{status:200}));
  let accepted=false;
  try{storageDenied(await success.storage.from('user-files-v2').download('fixture/qa.wav'),'Foreign successful download');accepted=true;}catch{}
  check(!accepted,'Synthetic successful download must fail denial assertion');
  console.log('PASS vendored SDK, pinned project and synthetic WAV fixture; no network');return;
 }
 check(process.argv.includes('--preflight')||process.argv.includes('--fixture-accounts'),'Explicit --preflight or --fixture-accounts required');
 const c=configuration(env('SB_STAGING_URL'),env('SB_STAGING_PUBLISHABLE_KEY'),process.argv.includes('--local-disposable'));
 await guest(c);
 if(process.argv.includes('--fixture-accounts'))await fixtures(c);
}
// Deliberately omit raw errors: SDK errors may include response payloads or addresses.
if(require.main===module)main().catch(e=>{console.error('Live acceptance failed: '+(e instanceof Error&&/^(Missing SB_|Only the provisioned|Explicit |Require designated|Two independent|Unexpected destination|Fixture |Verified Auth|Guest |Pending |Admin |Student |Grant |Setup |CAS |Stale |Foreign |Private |Owner |Independent |Saved |Two-user |Deleted |Vendored |Production |Synthetic |Network forbidden)/.test(e.message)?e.message:'Check configuration and local network; raw diagnostics suppressed'));process.exitCode=1;});

module.exports={configuration,makeClient,guest,jwtRole};
