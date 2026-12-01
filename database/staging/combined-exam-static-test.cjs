'use strict';
// Poll via Playwright's direct page.evaluate callback. Its waitForFunction
// implementation can internally use eval, which production CSP forbids.
// Preserve the real CSP and all original predicates.
async function pollPage(page,predicate,arg,label){
 const deadline=Date.now()+15000;
 while(Date.now()<deadline){
  if(await page.evaluate(predicate,arg))return;
  await new Promise(resolve=>setTimeout(resolve,50));
 }
 throw Error('Timed out waiting for '+label);
}

const assert=require('node:assert/strict'),{chromium}=require('playwright-core'),{start}=require('../../scripts/staging-cloud-preview.cjs');
const A='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',B='bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';
const users={[A]:{id:A,email:'admin@example.test',email_confirmed_at:'2026-11-29T00:00:00Z'},[B]:{id:B,email:'student@example.test',email_confirmed_at:'2026-11-29T00:00:00Z'}};
const tables={speakbase_admin_memberships:[{user_id:A}],speakbase_access_requests:[{user_id:A,display_name:'Admin fixture'},{user_id:B,display_name:'Student fixture'}],speakbase_lifetime_grants:[{user_id:A,access_kind:'lifetime'}],speakbase_initial_setup:[{user_id:A,settings:{version:1,goal:'general',level:'A1',targetLevel:'C1',minutes:90,days:6,timezone:'UTC',startDate:'2026-11-29',examDate:null}},{user_id:B,settings:{version:1,goal:'general',level:'B1',targetLevel:'C1',minutes:90,days:6,timezone:'UTC',startDate:'2026-11-29',examDate:null}}],learning_progress_v2:[],speakbase_editorial_drafts:[]};
const calls=[];
function rpc({method,id,table,op,filters,payload,single}){
 if(method==='signin')return {data:{user:users[id]},error:null};
 if(method==='user')return {data:{user:users[id]||null},error:null};
 assert.equal(method,'query');assert.ok(users[id]);const rows=tables[table];assert.ok(rows,table);
 calls.push({id,table,op});
 const admin=tables.speakbase_admin_memberships.some(x=>x.user_id===id),entitled=tables.speakbase_lifetime_grants.some(x=>x.user_id===id);
 if(table==='learning_progress_v2')assert.ok(entitled,'Progress read/write before entitlement');
 const own=row=>row.user_id===id;
 const allowed=row=>table==='speakbase_admin_memberships'||table==='speakbase_initial_setup'||table==='learning_progress_v2'?own(row):table==='speakbase_editorial_drafts'?admin:admin||own(row);
 const match=row=>allowed(row)&&filters.every(([k,v])=>row[k]===v);
 let data;
 if(op==='insert'){
  assert.ok(payload&&typeof payload==='object');
  if(table==='speakbase_lifetime_grants'){assert.ok(admin);data={...payload,access_kind:'lifetime'};}
  else if(table==='learning_progress_v2'){assert.equal(payload.user_id,id);data={...payload};}
  else throw Error('Unexpected insert '+table);
  if(rows.some(r=>r.user_id===data.user_id))return {data:null,error:{code:'23505',message:'Duplicate fixture row'}};
  rows.push(data);data=[data];
 }else if(op==='update'){
  assert.equal(table,'learning_progress_v2');data=rows.filter(match);for(const row of data)Object.assign(row,payload);
 }else data=rows.filter(match);
 return {data:single?data[0]||null:data,error:null};
}
// Fake the SDK boundary, not the cloud client or UI. All requests are
// intercepted by Playwright and no external network is permitted.
const sdk=`window.supabase={createClient(){
 let callback=()=>{};const current=()=>sessionStorage.getItem('fixture.uuid');
 const call=(method,extra={})=>fixtureRpc({method,id:current(),...extra});
 const auth={getUser:()=>call('user'),getSession:async()=>({data:{session:current()?{user:(await call('user')).data.user}:null}}),onAuthStateChange:fn=>{callback=fn;return {data:{subscription:{unsubscribe(){}}}}},signInWithPassword:async ({email})=>{const id=email.startsWith('admin')?'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa':'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';sessionStorage.setItem('fixture.uuid',id);const r=await call('signin');callback('SIGNED_IN',{user:r.data.user});return r},signOut:async()=>{sessionStorage.removeItem('fixture.uuid');callback('SIGNED_OUT',null);return {error:null}}};
 function from(table){let op='select',filters=[],payload;
 const execute=single=>call('query',{table,op,filters,payload,single});
 const q={select(){return q},eq(k,v){filters.push([k,v]);return q},order(){return q},limit(){return q},insert(v){op='insert';payload=v;return q},update(v){op='update';payload=v;return q},maybeSingle(){return execute(true)},single(){return execute(true)},then(resolve,reject){return execute(false).then(resolve,reject)}};return q}
 return {auth,from,storage:{from(){throw Error('Unexpected Storage operation in fixture')}}};
}};`;
(async()=>{
 const desktopMode=process.argv.includes('--synthetic-desktop'),releaseMode=process.argv.includes('--synthetic-release'),staticMode=desktopMode||releaseMode||process.argv.includes('--static-rehearsal'),prefix=staticMode?'/speakbase-toefl':'';
 const project=(releaseMode||desktopMode)?'arkxkmeqrmtgzkbomdmd':'example-staging';
 let tmp=null,server;
 if(staticMode){
  const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),http=require('node:http');
  const {build,buildApprovedRelease,buildDesktopRelease,staticPolicy}=require('../../scripts/build-static-staging.cjs'),{handler}=require('../../scripts/account-preview.cjs');
  const {gates}=require('../../scripts/release-approval.cjs');
  tmp=fs.mkdtempSync(path.join(os.tmpdir(),'sb-static-test-'));
  const cloudUrl='https://'+project+'.supabase.co',key='sb_publishable_synthetic_only',output=path.join(tmp,'site');
  const sourceSha='1'.repeat(40),aiOrigin='https://ai.example.test';
  const fixture={sourceSha,releaseApproved:true,ownerAcceptance:'SYNTHETIC TEST ONLY',qualifiedModel:'fixture-model',aiOrigin,modelDigest:'2'.repeat(64),gates:Object.fromEntries(gates.map(g=>[g,{status:'pass',evidence:'Synthetic fixture only'}]))};
  const desktopFixture={sourceSha,desktopStudyApproved:true,scope:'personal-desktop-study',ownerAcceptance:'SYNTHETIC TEST ONLY',aiMode:'optional-local-unqualified',mobileAI:false,publicReleaseApproved:false,gates:Object.fromEntries(['hostedAuthStorage','backupPreserved','cutoverApproved'].map(g=>[g,{status:'pass',evidence:'Synthetic fixture only'}]))};
  const b=desktopMode?buildDesktopRelease({url:cloudUrl,key,output,sourceSha,approval:desktopFixture}):releaseMode?buildApprovedRelease({url:cloudUrl,key,output,sourceSha,approval:fixture}):build({url:cloudUrl,key,output});
  assert.equal(b.releaseApproved,releaseMode);assert.ok(b.files.includes('database/staging/cloud-entry.js')&&!b.files.includes('database/staging/cloud-entry.cjs'));
  const forbidden=new Set(['scripts','ai-engine','.env','.git','staging-schema','generation-log.json']);
  assert.ok(b.files.every(n=>!n.split('/').some(part=>forbidden.has(part))&&!n.endsWith('.sql')&&!n.endsWith('.cjs')));
  const serve=handler(b.output,b.files,{policy:staticPolicy(cloudUrl,releaseMode?aiOrigin:undefined)});
  server=http.createServer((req,res)=>{if(!req.url.startsWith(prefix+'/')){res.writeHead(404).end();return}req.url=req.url.slice(prefix.length);return serve(req,res)}).listen(0,'127.0.0.1');
 }else server=start({url:'https://example-staging.supabase.co',key:'sb_publishable_synthetic_only',port:0});
 await new Promise(ok=>server.once('listening',ok));
 const origin='http://127.0.0.1:'+server.address().port+prefix,browser=await chromium.launch(),errors=[],pages=[],external=[];
 async function login(email,width){
  const page=await browser.newPage({viewport:{width,height:900}});pages.push(page);page.on('pageerror',e=>errors.push(e.message));await page.exposeFunction('fixtureRpc',rpc);
  await page.route('**/*',route=>{const url=route.request().url();if(!url.startsWith(origin+'/')){external.push(url);return route.abort();}if(new URL(url).pathname===prefix+'/vendor/supabase.js')return route.fulfill({contentType:'text/javascript',body:sdk});return route.continue()});
  // Deliberately pause cloud.js: verify the shell is hidden even before Auth boot.
  let resumeCloud;const delayed=new Promise(ok=>resumeCloud=ok);
  await page.route('**/cloud.js*',async route=>{await delayed;await route.continue()});
  try{
   await page.goto(origin+'/',{waitUntil:'commit'});
   await page.locator('#sb-auth-gate').waitFor({state:'visible'});
   await page.locator('main').waitFor({state:'hidden'});
   await page.locator('aside').waitFor({state:'hidden'});
   assert.equal(await page.locator('body').innerText().then(s=>/Марина Гурина|Владлен/.test(s)),false);
  }finally{resumeCloud()}
  await page.locator('input[name=email]').waitFor({state:'visible'});
  assert.equal(await page.evaluate(()=>activeProfile),'guest');
  assert.equal(await page.locator('#app').innerHTML(),'');
  assert.equal(await page.locator('main').isVisible(),false);
  assert.equal(await page.locator('aside').isVisible(),false);
  const oldId=email.startsWith('admin')?A:B;
  // A pre-release dirty cache and upload queue must remain preserved but never
  // be adopted or retried under the existing UUID in the new release.
  await page.evaluate(async id=>{
   const old='speakbase.account.'+id;
   localStorage.setItem(old,JSON.stringify({h:[{synthetic:'old progress'}],plans:{},topics:['old progress must never return'],materials:[],tests:[],draft:null,exam:null}));
   localStorage.setItem(old+'.pending','1');localStorage.setItem(old+'.uploads',JSON.stringify(['old-audio.wav']));
   const store=await blobStore();try{await new Promise((ok,no)=>{const tx=store.transaction('files','readwrite');tx.objectStore('files').put(new Blob(['old synthetic recording']),id+'/old-audio.wav');tx.oncomplete=ok;tx.onerror=no;})}finally{store.close()}
  },oldId);
  await page.locator('input[name=email]').fill(email);await page.locator('input[name=password]').fill('fixture-only-password');await page.getByRole('button',{name:'Войти',exact:true}).click();
  return page;
 }
 async function enter(page){
  await page.getByRole('button',{name:'Перейти к обучению'}).click();
  await page.locator('main:not([inert])').waitFor({state:'visible'});
  assert.ok(await page.locator('#profileSelect .profile-label41').textContent()===((await page.evaluate(()=>activeProfile))===A?'Admin fixture':'Student fixture'));
 }
 try{
  const a=await login(users[A].email,1440);let b=await login(users[B].email,390);
  await b.getByRole('heading',{name:'Заявка на рассмотрении'}).waitFor();
  assert.ok(!calls.some(c=>c.id===B&&c.table==='learning_progress_v2'));
  await enter(a);
  await a.locator('#profileSelect').click();await a.getByRole('button',{name:'Админ-панель',exact:true}).click();
  await a.getByRole('button',{name:/Пользователи/}).click();a.once('dialog',d=>d.accept());await a.getByRole('button',{name:'Выдать бессрочный доступ'}).click();await a.getByText('Бессрочный доступ',{exact:true}).last().waitFor();
  await a.getByRole('button',{name:'В админ-панель'}).click();await a.getByRole('button',{name:'В учебный кабинет'}).click();await a.locator('main:not([inert])').waitFor({state:'attached'});
  // A new student's onboarding must permit logout before writing settings.
  const setupIndex=tables.speakbase_initial_setup.findIndex(r=>r.user_id===B);
  const [savedSetup]=tables.speakbase_initial_setup.splice(setupIndex,1);
  await b.getByRole('button',{name:'Проверить доступ'}).click();
  await b.getByRole('heading',{name:'Зачем ты учишь английский?'}).waitFor();
  const exit=()=>b.getByRole('button',{name:'Выйти из аккаунта',exact:true});
  assert.equal(await exit().isVisible(),true);
  await b.getByRole('button',{name:/Общий английский/}).click();
  await b.getByRole('button',{name:'Продолжить',exact:true}).click();
  await b.getByRole('heading',{name:'Какой у тебя уровень английского?'}).waitFor();
  assert.equal(await exit().isVisible(),true);
  await b.getByRole('button',{name:/Не знаю/}).click();
  await b.getByRole('button',{name:'Продолжить',exact:true}).click();
  await b.getByRole('heading',{name:'Диагностика'}).waitFor();
  assert.equal(await exit().isVisible(),true);
  await b.getByRole('button',{name:'Назад',exact:true}).click();
  await b.getByRole('button',{name:'B1',exact:true}).click();
  await b.getByRole('button',{name:'Продолжить',exact:true}).click();
  await b.getByRole('heading',{name:'Твой темп обучения'}).waitFor();
  assert.equal(await exit().isVisible(),true);
  await exit().click();
  await b.locator('input[name=email]').waitFor({state:'visible'});
  assert.equal(tables.speakbase_initial_setup.some(r=>r.user_id===B),false);
  assert.equal(tables.learning_progress_v2.some(r=>r.user_id===B),false);
  tables.speakbase_initial_setup.push(savedSetup);
  b=await login(users[B].email,390);await enter(b);
  console.log('PASS onboarding logout before saving settings and progress');
  for(const [p,id,level] of [[a,A,'A1'],[b,B,'B1']])assert.deepEqual(await p.evaluate(()=>({id:activeProfile,topic:db.personalPlan.entries[0].grammarId,h:db.h.length})),{id,topic:level+'-01',h:0});
  for(const [p,id] of [[a,A],[b,B]])assert.deepEqual(await p.evaluate(async ({id,project})=>{
   const old='speakbase.account.'+id;
   const preserved=JSON.parse(localStorage.getItem(old));
   const previousBlob=await localReleaseBlobGet(id+'/old-audio.wav');
   return {oldPreserved:preserved.h[0].synthetic==='old progress'&&localStorage.getItem(old+'.pending')==='1',
    oldQueuePreserved:JSON.parse(localStorage.getItem(old+'.uploads')).length===1,
    newQueue:uploads(id).length,oldBlobPreserved:!!previousBlob,newBlob:!!await loadLocalBlob(id+'/old-audio.wav'),
    oldTopicInNew:db.topics.includes('old progress must never return'),namespace:accountKey(id).startsWith('speakbase.release-v2.'+project+'.account.')};
  },{id,project}),{oldPreserved:true,oldQueuePreserved:true,newQueue:0,oldBlobPreserved:true,newBlob:false,oldTopicInNew:false,namespace:true});
  console.log('PASS old dirty progress and queued audio retained locally, new generation starts clean under same UUID');

  // Focused static delivery test: leave visual acceptance to the separate
  // interface review. Both identities and all progress below are synthetic.
    async function gotoExam(p){await p.evaluate(()=>go(3));}
  await gotoExam(a);
  await a.selectOption('#examVariant','0');
  await a.selectOption('#examMode','fixed');
  await a.locator('#examChoices button').filter({hasText:'Writing'}).click();
  assert.equal(await a.evaluate(()=>examStudioState().active.bankVersion),'20261201-combined-exam-v1');
  assert.equal(await a.evaluate(()=>examStudioState().active.runnerVersion),35);
  const sol=await a.evaluate(()=>{const t=examStudioState().active,item=examAttemptItems(t,2)[t.pos];return examPhraseLayout.solve(item.phraseLayout,examPhraseKeys(item)[0]).slots});
  await a.locator('[data-exam-phrase-token="'+sol[0]+'"]').click();
  await a.evaluate(async()=>{persist();await syncNow()});
  const saved=await a.evaluate(()=>JSON.parse(JSON.stringify(examStudioState().active)));
  assert.deepEqual(tables.learning_progress_v2.find(r=>r.user_id===A).state.examStudio.active,saved);
  assert.equal(tables.learning_progress_v2.find(r=>r.user_id===B)?.state.examStudio?.active??null,null);
  const second=await login(users[A].email,390);await enter(second);await gotoExam(second);
  await second.getByRole('button',{name:'Продолжить сохранённую попытку'}).click();
  assert.deepEqual(await second.evaluate(()=>JSON.parse(JSON.stringify(examStudioState().active))),saved);
  assert.ok(await second.locator('[data-exam-phrase-token="'+sol[0]+'"]').isDisabled());
  assert.equal(await second.locator('[data-exam-phrase-slot="0"]').innerText(),await a.locator('[data-exam-phrase-slot="0"]').innerText());
  await second.close();
  for(const id of sol.slice(1))await a.locator('[data-exam-phrase-token="'+id+'"]').click();
  await a.getByRole('button',{name:'Сохранить и продолжить',exact:true}).click();
  assert.equal(await a.evaluate(()=>examStudioState().active.answers['2-0'].correct),true);
  await a.getByRole('button',{name:'Завершить попытку досрочно'}).click();
  await a.getByRole('button',{name:'Завершить и показать разбор'}).click();
  const writingHistory=await a.evaluate(()=>JSON.stringify(examStudioState().history[0]));
  await a.locator('#close').click();
  await a.evaluate(async()=>{persist();await syncNow()});
  console.log('PASS production-shaped static Writing: exact phrase draft and deadline synced to second synthetic device, owner isolated, correct score');
  const results=[];
  for(const section of [0,1])for(const strong of [false,true]){
   await a.setViewportSize({width:strong?1440:390,height:900});
   await gotoExam(a);await a.selectOption('#examVariant',section===1?'23':'0');await a.selectOption('#examMode','adaptive');
   await a.locator('#examChoices button').filter({hasText:section===0?'Reading':'Listening'}).click();
   assert.equal(await a.evaluate(()=>examStudioState().active.runnerVersion),36);
   const target=section===0?35:27;
   if(section===1){
    const src=await a.locator('#examPromptAudio').getAttribute('src');assert.match(src,/^audio\/exam-listening-topic-20261201\/24-1\.wav$/);
    await a.locator('#examPlayOnce').click();
    await pollPage(a,()=>{const e=document.querySelector('#examPromptAudio');return e&&Number.isFinite(e.duration)&&e.duration>0&&document.querySelector('#examPlayOnce').disabled},null,'decoded audio and disabled playback');
    await a.locator('#examPromptAudio').evaluate(e=>e.pause());
   }
   for(let j=0;j<target;j++){
    const current=await a.evaluate(()=>{const x=examStudioState().active,ss=x.sections[x.section],items=examAttemptItems(x,ss),group=examClozeGroup(x,items);return {pos:x.pos,group:group?.items.map(y=>y.answer)||null,options:items[x.pos].options||null,answer:items[x.pos].answer,route:!!x.adaptiveRoutes?.[ss]};});
    if(current.route)break;
    if(current.group){if(strong)for(let k=0;k<10;k++)await a.locator('[data-exam-gap="'+k+'"]').fill(current.group[k]);}
    else if(strong){const ix=current.options.indexOf(current.answer);assert.ok(ix>=0);await a.locator('[name=examAnswer]').nth(ix).check();}
    await a.getByRole('button',{name:strong?'Сохранить и продолжить':'Пропустить',exact:true}).click();
    await pollPage(a,p=>{const x=examStudioState().active;return x&&x.pos>p},current.pos,'next question');
   }
   const first=await a.evaluate(s=>{const x=examStudioState().active;return {route:x.adaptiveRoutes[s],pos:x.pos,deadline:x.deadline,answerCount:Object.keys(x.answers).length,source:examAttemptItems(x,s)[x.pos].source}},section);
   assert.equal(first.pos,target);assert.equal(first.route.version,'speakbase-adaptive-2');assert.equal(first.route.band,strong?'upper':'lower');assert.equal(first.answerCount,strong?target:0);
   if(section===0)assert.equal(await a.getByRole('button',{name:'Назад',exact:true}).count(),0);
   if(section===1){assert.equal(await a.locator('#examPlayOnce').count(),1);assert.equal(await a.locator('#examPromptAudio').getAttribute('controls'),null);}
   await a.evaluate(async()=>{persist();await syncNow()});
   await a.reload();await a.getByRole('button',{name:'Перейти к обучению'}).click();await a.locator('main:not([inert])').waitFor({state:'attached'});await gotoExam(a);await a.getByRole('button',{name:'Продолжить сохранённую попытку'}).click();
   const restored=await a.evaluate(s=>{const x=examStudioState().active;return {route:x.adaptiveRoutes[s],pos:x.pos,deadline:x.deadline,answerCount:Object.keys(x.answers).length,source:examAttemptItems(x,s)[x.pos].source}},section);
   assert.deepEqual(restored,first);
   await a.getByRole('button',{name:'Завершить попытку досрочно'}).click();await a.getByRole('button',{name:'Завершить и показать разбор'}).click();
   const h=await a.evaluate(s=>{const x=examStudioState().history.at(-1);return {route:x.adaptiveRoutes[s],source:examAttemptItems(x,s)[x.pos].source,active:examStudioState().active}},section);
   assert.deepEqual(h.route,first.route);assert.equal(h.source,first.source);assert.equal(h.active,null);
   assert.equal(await a.evaluate(()=>JSON.stringify(examStudioState().history[0])),writingHistory);
   await a.locator('#close').click();await a.evaluate(async()=>{persist();await syncNow()});
   results.push({section,strong,band:first.route.band,form:first.route.form,answers:first.answerCount});
  }
  console.log('PASS production-shaped static adaptive routes, real controls, both bands, new audio decode, persisted frozen route: '+JSON.stringify(results));
  await b.locator('#profileSelect').click();assert.equal(await b.getByRole('button',{name:'Админ-панель',exact:true}).count(),0);
  assert.equal(await b.getByRole('button',{name:'Скачать именную копию прогресса (JSON)'}).count(),1);
  await b.getByRole('button',{name:'Выйти / сменить аккаунт'}).click();await b.locator('input[name=email]').waitFor();
  assert.deepEqual(errors,[]);assert.deepEqual(external,[],'No external request attempted');
  if(releaseMode)console.log('PASS production-shaped static bytes with synthetic SDK/key, correct production namespace, zero external requests; not release approval');
 }catch(e){for(const p of pages.filter(p=>!p.isClosed()))console.error('Synthetic UI:',(await p.locator('body').innerText()).slice(-1800));console.error('Synthetic page errors:',errors);throw e}finally{await browser.close();await new Promise(ok=>server.close(ok));if(tmp)require('node:fs').rmSync(tmp,{recursive:true,force:true})}
 console.log('PASS combined exam static functional candidate: synthetic accounts, exact new bank, adaptive transition, cross-device draft, permissions and logout');
})().catch(e=>{console.error(e);process.exitCode=1});
