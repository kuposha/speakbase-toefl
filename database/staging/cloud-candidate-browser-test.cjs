'use strict';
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
 const releaseMode=process.argv.includes('--synthetic-release'),staticMode=releaseMode||process.argv.includes('--static-rehearsal'),prefix=staticMode?'/speakbase-toefl':'';
 const project=releaseMode?'arkxkmeqrmtgzkbomdmd':'example-staging';
 let tmp=null,server;
 if(staticMode){
  const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),http=require('node:http');
  const {build,buildApprovedRelease,staticPolicy}=require('../../scripts/build-static-staging.cjs'),{handler}=require('../../scripts/account-preview.cjs');
  const {gates}=require('../../scripts/release-approval.cjs');
  tmp=fs.mkdtempSync(path.join(os.tmpdir(),'sb-static-test-'));
  const cloudUrl='https://'+project+'.supabase.co',key='sb_publishable_synthetic_only',output=path.join(tmp,'site');
  const sourceSha='1'.repeat(40),aiOrigin='https://ai.example.test';
  const fixture={sourceSha,releaseApproved:true,ownerAcceptance:'SYNTHETIC TEST ONLY',qualifiedModel:'fixture-model',aiOrigin,modelDigest:'2'.repeat(64),gates:Object.fromEntries(gates.map(g=>[g,{status:'pass',evidence:'Synthetic fixture only'}]))};
  const b=releaseMode?buildApprovedRelease({url:cloudUrl,key,output,sourceSha,approval:fixture}):build({url:cloudUrl,key,output});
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
  await page.goto(origin+'/');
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
  await page.locator('main:not([inert])').waitFor({state:'attached'});
 }
 try{
  const a=await login(users[A].email,1440),b=await login(users[B].email,390);
  await b.getByRole('heading',{name:'Заявка на рассмотрении'}).waitFor();
  assert.ok(!calls.some(c=>c.id===B&&c.table==='learning_progress_v2'));
  await enter(a);
  await a.locator('#profileSelect').click();await a.getByRole('button',{name:'Админ-панель',exact:true}).click();
  await a.getByRole('button',{name:/Пользователи/}).click();a.once('dialog',d=>d.accept());await a.getByRole('button',{name:'Выдать бессрочный доступ'}).click();await a.getByText('Бессрочный доступ',{exact:true}).last().waitFor();
  await a.getByRole('button',{name:'В админ-панель'}).click();await a.getByRole('button',{name:'В учебный кабинет'}).click();await a.locator('main:not([inert])').waitFor({state:'attached'});
  await b.getByRole('button',{name:'Проверить доступ'}).click();await enter(b);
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
  // Run the actual generated candidate after verified enrollment. Both
  // identities are synthetic; use the real navigation for all 11 routes.
  const visual=[],fs=require('node:fs'),path=require('node:path'),artifactDir=process.env.QA_CANDIDATE_VISUAL_DIR;
  if(artifactDir)fs.mkdirSync(artifactDir,{recursive:true});
  for(const [p,owner] of [[a,A],[b,B]])for(const width of [320,360,390,430,768,1024,1280,1440])for(const theme of ['light','dark']){
   await p.setViewportSize({width,height:900});
   // Explicitly exercise the real toggle even for the default light theme,
   // so a missing preference cannot masquerade as persisted light mode.
   if(await p.locator('html').getAttribute('data-theme')===theme&&await p.evaluate(()=>localStorage.getItem('sb.theme'))!==theme)await p.locator('#themeToggle').click();
   if(await p.locator('html').getAttribute('data-theme')!==theme)await p.locator('#themeToggle').click();
   assert.equal(await p.evaluate(()=>localStorage.getItem('sb.theme')),theme,'theme preference persisted');
   assert.equal(await p.locator('html').getAttribute('data-theme'),theme);
   for(let route=0;route<11;route++){
    const menu=p.locator('#mobileMenuToggle');if(await menu.isVisible()&&await menu.getAttribute('aria-expanded')!=='true')await menu.click();
    const nav=p.locator('#nav button[onclick="go('+route+')"]');await nav.click();
    assert.equal(await nav.getAttribute('aria-current'),'page');
    await p.waitForFunction(()=>window.scrollY<=1);
    const g=await p.evaluate(()=>{
     const root=document.documentElement,app=document.querySelector('#app');
     const clipped=[...app.querySelectorAll('h1,h2,h3')].filter(e=>e.clientWidth>0&&e.scrollWidth>e.clientWidth+2).map(e=>e.textContent.slice(0,80));
     const heading=app.querySelector('h1,h2');
     const bars=[document.querySelector('main>header'),document.querySelector('body>aside .brand')].filter(e=>e&&['fixed','sticky'].includes(getComputedStyle(e).position)&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().top<=1);
     const headerBottom=Math.max(0,...bars.map(e=>e.getBoundingClientRect().bottom));
     return {scroll:root.scrollWidth,width:innerWidth,heading:heading?.textContent||'',headingTop:heading?.getBoundingClientRect().top??-1,headerBottom,scrollY:window.scrollY,clipped,pageColor:getComputedStyle(root).getPropertyValue('--page').trim(),hero:app.querySelector('.study-hero')?.getBoundingClientRect().height||null};
    });
    assert.equal(g.pageColor,theme==='light'?'#f3f7fd':'#101a2b');
    assert.ok(g.scroll<=width+1&&g.heading&&!g.clipped.length,JSON.stringify({owner,width,theme,route,...g}));
    assert.ok(g.scrollY<=1&&g.headingTop>=g.headerBottom-1,'Heading hidden by navigation: '+JSON.stringify({owner,width,theme,route,...g}));
    if(route===0){
     assert.ok(g.hero>=288,'V5 hero geometry');
     if(width<=810){
      const controls=await p.evaluate(()=>{
       const rect=selector=>{const e=document.querySelector(selector),r=e.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height}};
       const status=document.querySelector('header .sync-status'),old=status.textContent;
       const probe='Изменения на двух устройствах · открой меню профиля';
       status.textContent=probe;
       const sync={clientWidth:status.clientWidth,scrollWidth:status.scrollWidth,clientHeight:status.clientHeight,scrollHeight:status.scrollHeight};
       status.textContent=old;
       return {menu:rect('#mobileMenuToggle'),theme:rect('#themeToggle'),profile:rect('#profileSelect'),sync};
      });
      const {menu,theme,profile,sync}=controls;
      for(const r of [menu,theme,profile])assert.ok(r.width>=43.5&&r.height>=43.5&&r.left>=-1&&r.right<=width+1,'Mobile touch target '+JSON.stringify({width,theme,controls}));
      assert.ok(menu.right<=theme.left||theme.right<=menu.left||menu.bottom<=theme.top||theme.bottom<=menu.top,'Header controls overlap '+JSON.stringify(controls));
      assert.ok(sync.clientWidth>0&&sync.scrollWidth<=sync.clientWidth+1&&sync.scrollHeight<=sync.clientHeight+1,'Sync status clipped '+JSON.stringify({width,sync}));
     }
    }
    if(route===0||route===1)assert.equal(await p.locator('#app .study-hero .hero-art').count(),1,'Original V5 hero illustration');
    if(route===1){
     const cal=await p.evaluate(()=>{const grid=document.querySelector('.personal-calendar-layout'),a=grid.querySelector('.personal-calendar-month').getBoundingClientRect(),b=grid.querySelector('.personal-calendar-detail').getBoundingClientRect();return {month:{left:a.left,right:a.right,top:a.top,bottom:a.bottom,width:a.width},detail:{left:b.left,right:b.right,top:b.top,bottom:b.bottom,width:b.width},today:!!grid.querySelector('.calendar-today'),columns:getComputedStyle(grid).gridTemplateColumns}});
     assert.ok(cal.today&&cal.month.width>0&&cal.detail.width>0);
     if(width>=1051){assert.ok(Math.abs(cal.month.top-cal.detail.top)<=2&&cal.month.right<=cal.detail.left,JSON.stringify({width,theme,cal}));}
     else assert.ok(cal.month.bottom<=cal.detail.top+1,JSON.stringify({width,theme,cal}));
     const oldDay=await p.evaluate(()=>day);const oldState=await p.evaluate(()=>JSON.stringify(db));
     const next=p.getByRole('button',{name:'Следующий месяц',exact:true});if(await next.isEnabled())await next.click();
     await p.getByRole('button',{name:'Сегодня',exact:true}).click();
     const current=await p.evaluate(()=>({day,today,month:calendarMonth,active:document.querySelector('.personal-calendar-month [aria-pressed="true"]')?.getAttribute('aria-label'),db:JSON.stringify(db)}));
     assert.equal(current.day,current.today);assert.equal(current.month,current.today.slice(0,7)+'-01');assert.ok(current.active.startsWith(current.today));assert.equal(current.db,oldState,'Calendar navigation cannot change the learning state');
     assert.equal(await p.locator('#app .calendar-weekdays span').count(),7,'Full week labels');
     const dates=await p.locator('#app .calendar-grid .calendar-day').count();
     assert.ok([35,42].includes(dates),'Complete month grid');
    }
    visual.push({width,theme,route,...g});
    if(artifactDir&&owner===A&&[390,1440].includes(width)&&[0,1,2,3,8,9].includes(route))await p.screenshot({path:path.join(artifactDir,theme+'-'+width+'-route'+route+'.png'),animations:'disabled'});
   }
  }
  if(artifactDir)fs.writeFileSync(path.join(artifactDir,'report.json'),JSON.stringify(visual,null,2));
  assert.equal(visual.length,352);console.log('PASS 352 generated-candidate visual states, two roles, eight widths, both themes, eleven routes');
  await a.setViewportSize({width:1440,height:900});await b.setViewportSize({width:390,height:900});
  await a.evaluate(()=>go(0));await b.evaluate(()=>go(0));
  await a.evaluate(async()=>{db.topics.push('Synthetic owner-only topic');persist();await syncNow()});
  assert.ok(tables.learning_progress_v2.find(r=>r.user_id===A).state.topics.includes('Synthetic owner-only topic'));
  assert.ok(!tables.learning_progress_v2.find(r=>r.user_id===B)?.state.topics.includes('Synthetic owner-only topic'));
  const second=await login(users[A].email,390);await enter(second);
  assert.ok(await second.evaluate(()=>db.topics.includes('Synthetic owner-only topic')));
  await b.locator('#profileSelect').click();assert.equal(await b.getByRole('button',{name:'Админ-панель',exact:true}).count(),0);
  assert.equal(await b.getByRole('button',{name:'Скачать именную копию прогресса (JSON)'}).count(),1);
  await b.getByRole('button',{name:'Выйти / сменить аккаунт'}).click();await b.locator('input[name=email]').waitFor();
  assert.deepEqual(errors,[]);assert.deepEqual(external,[],'No external request attempted');
  if(releaseMode)console.log('PASS production-shaped static bytes with synthetic SDK/key, correct production namespace, zero external requests; not release approval');
 }catch(e){for(const p of pages)console.error('Synthetic UI:',(await p.locator('body').innerText()).slice(-1800));console.error('Synthetic page errors:',errors);throw e}finally{await browser.close();await new Promise(ok=>server.close(ok));if(tmp)require('node:fs').rmSync(tmp,{recursive:true,force:true})}
 console.log('PASS generated cloud candidate with synthetic SDK: entitlement gate, admin grant, UUID onboarding, actual sync code, second device, role menu, logout');
})().catch(e=>{console.error(e);process.exitCode=1});
