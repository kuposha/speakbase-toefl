'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{chromium}=require('playwright-core'),{start}=require('../../scripts/qa-preview.cjs');
const files=['account-identity.cjs','onboarding.cjs','personal-plan.cjs','personal-course-bridge.cjs','first-run.cjs','admin-studio.cjs','staging-host.cjs'].map(x=>fs.readFileSync(path.join(__dirname,x),'utf8'));
(async()=>{
 const server=start(0);await new Promise(ok=>server.once('listening',ok));const origin='http://127.0.0.1:'+server.address().port,browser=await chromium.launch();
 const A='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',B='bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';
 const users={[A]:{id:A,role:'admin',access:'lifetime',displayName:'Admin fixture'},[B]:{id:B,role:'student',access:'request_required',displayName:'<b id="injected-name">Student fixture</b>'}},settings={},drafts=[];
 const errors=[];
 async function pageFor(id,profile,width){
  const page=await browser.newPage({viewport:{width,height:900}});page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
  await page.addInitScript(p=>localStorage.setItem('sb.active',p),profile);
  await page.exposeFunction('fixtureCall',async(method,arg)=>{
   const u=users[id],admin=()=>{assert.equal(u.role,'admin');assert.equal(u.access,'lifetime')};
   switch(method){
    case 'status':return {...u};
    case 'register':assert.equal(id,B);return {state:'check_email'};
    case 'requestAccess':assert.equal(id,B);u.access='pending';return {...u};
    case 'readSetup':assert.equal(u.access,'lifetime');return settings[id]||null;
    case 'saveSetup':assert.equal(u.access,'lifetime');return settings[id]??=arg;
    case 'listRequests':admin();return [{user_id:B,display_name:users[B].displayName,access:users[B].access}];
    case 'grantLifetime':admin();assert.equal(arg,B);users[B].access='lifetime';return {id:B,access:'lifetime'};
    case 'listEditorialDrafts':admin();return drafts;
    case 'saveEditorialDraft':admin();const d={...arg,id:'draft-1',author_id:id};drafts.push(d);return d;
    default:throw Error('Unexpected method '+method);
   }
  });
  async function load(register=false){
   await page.goto(origin);await page.locator('main:not([inert])').waitFor({state:'attached'});
   await page.addStyleTag({content:fs.readFileSync(path.join(__dirname,'first-run.css'),'utf8')});
   for(const content of files)await page.addScriptTag({content});
   await page.evaluate(({id,profile,register})=>{
    const access=Object.fromEntries(['status','register','requestAccess','readSetup','saveSetup','listRequests','grantLifetime','listEditorialDrafts','saveEditorialDraft'].map(k=>[k,arg=>fixtureCall(k,arg)]));
    return access.status().then(info=>{
     const key='speakbase.qa.uuid.'+id,raw=localStorage.getItem(key);
     SpeakBaseIdentity.bindEngine(info,raw===null?null:JSON.parse(raw),{write:(owner,state)=>localStorage.setItem('speakbase.qa.uuid.'+owner,JSON.stringify({owner,state}))});
     installSpeakBasePersonalCourse();
     const host=mountSpeakBaseStagingHost({access,ownerId:id,engineOwner:()=>activeProfile,onLogin:()=>host.setup(),onSignOut:()=>host.setup()});
     host.setup(register);
    });
   },{id,profile,register});
  }
  await load(id===B);return {page,load};
 }
 async function configure(p,level){
  await p.getByRole('button',{name:/Общий английский/}).click();await p.getByRole('button',{name:'Продолжить'}).click();
  await p.getByRole('button',{name:level,exact:true}).click();await p.getByRole('button',{name:'Продолжить'}).click();
  await p.getByRole('button',{name:'C1',exact:true}).click();await p.getByRole('button',{name:'90 мин',exact:true}).click();await p.getByRole('button',{name:'6 дн.',exact:true}).click();
  await p.getByLabel('Часовой пояс').fill('UTC');await p.getByRole('button',{name:'Сохранить настройки'}).click();
  await p.getByRole('heading',{name:'Настройки сохранены'}).waitFor();
  await p.getByRole('button',{name:'Перейти к обучению'}).click();await p.locator('main:not([inert])').waitFor({state:'attached'});
 }
 try{
  const a=await pageFor(A,'marina',1440),b=await pageFor(B,'marina',390);
  await b.page.getByLabel('Имя',{exact:true}).fill('Student fixture');await b.page.getByLabel('Электронная почта').fill('student@example.test');await b.page.getByLabel('Пароль').fill('fixture-password');
  await b.page.getByRole('button',{name:'Создать аккаунт'}).click();await b.page.getByRole('button',{name:'Вернуться ко входу'}).click();
  await b.page.getByLabel('Как тебя называть?').fill('Student fixture');await b.page.getByRole('button',{name:'Запросить доступ'}).click();await b.page.getByRole('heading',{name:'Заявка на рассмотрении'}).waitFor();
  assert.equal(await b.page.evaluate(()=>document.querySelector('main').inert),true);
  await configure(a.page,'A1');
  await a.page.locator('#profileSelect').click();await a.page.getByRole('button',{name:'Админ-панель',exact:true}).click();
  await a.page.getByRole('button',{name:/Пользователи/}).click();a.page.once('dialog',d=>d.accept());await a.page.getByRole('button',{name:'Выдать бессрочный доступ'}).click();await a.page.getByText('Бессрочный доступ',{exact:true}).waitFor();
  await a.page.getByRole('button',{name:'В админ-панель'}).click();await a.page.getByRole('button',{name:'В учебный кабинет'}).click();await a.page.locator('main:not([inert])').waitFor({state:'attached'});
  await b.page.getByRole('button',{name:'Проверить доступ'}).click();await configure(b.page,'B1');
  assert.equal(await b.page.locator('#injected-name').count(),0);
  assert.equal(await b.page.locator('#profileSelect .profile-label41').textContent(),users[B].displayName);
  assert.equal(await a.page.evaluate(()=>activeProfile),A);assert.equal(await b.page.evaluate(()=>activeProfile),B);
  for(const [p,level] of [[a.page,'A1'],[b.page,'B1']]){
   const state=await p.evaluate(()=>({id:db.personalPlan.entries[0].grammarId,h:db.h.length,lessons:goalProgress().lessons}));
   assert.deepEqual(state,{id:level+'-01',h:0,lessons:0});
  }
  await b.page.locator('#profileSelect').click();assert.equal(await b.page.getByRole('button',{name:'Админ-панель',exact:true}).count(),0);
  await b.page.evaluate(()=>SpeakBaseStagingHost.admin());await b.page.getByRole('heading',{name:'Не удалось открыть кабинет'}).waitFor();
  await b.page.getByRole('button',{name:'Повторить'}).click();await b.page.getByRole('button',{name:'Перейти к обучению'}).click();await b.page.locator('main:not([inert])').waitFor({state:'attached'});
  await a.page.getByRole('button',{name:'Начать урок',exact:true}).click();await a.page.locator('.lesson-theory-footer').getByRole('button',{name:'К упражнениям',exact:true}).click();
  const attempt=await a.page.evaluate(()=>{const s=courseState().session;return s.id});
  assert.equal(await b.page.evaluate(()=>courseState().session),null);
  await a.load();await a.page.getByRole('button',{name:'Перейти к обучению'}).click();await a.page.locator('main:not([inert])').waitFor({state:'attached'});
  assert.equal(await a.page.evaluate(()=>courseState().session.id),attempt);
  assert.deepEqual(errors,[]);
 }finally{await browser.close();await new Promise(ok=>server.close(ok))}
 console.log('PASS integrated staging flow: separate synthetic identities, enrollment, lifetime grant, initial plan, profile admin gate, lesson isolation and reload.');
})().catch(e=>{console.error(e);process.exitCode=1});
