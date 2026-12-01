'use strict';
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict'),{chromium}=require('playwright-core');
const root=__dirname,allow=new Set(['onboarding.cjs','first-run.cjs','first-run.css','personal-plan.cjs','grammar-curriculum-bulk-data.js']);
const html='<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="/first-run.css"><main id="root"></main><script src="/onboarding.cjs"></script><script src="/personal-plan.cjs"></script><script src="/grammar-curriculum-bulk-data.js"></script><script src="/first-run.cjs"></script>';
(async()=>{
 const server=http.createServer((req,res)=>{if(req.url==='/'){res.setHeader('content-type','text/html');return res.end(html)}const file=req.url.slice(1);if(!allow.has(file)){res.statusCode=404;return res.end()}res.setHeader('content-type',file.endsWith('.css')?'text/css':'text/javascript');res.end(fs.readFileSync(file==='grammar-curriculum-bulk-data.js'?path.join(root,'../../',file):path.join(root,file)))});
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));const origin='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({headless:true});try{
  for(const [width,theme] of [320,360,390,430,768,1024,1280,1440].flatMap(w=>[[w,'light'],[w,'dark']])){
   const page=await browser.newPage({viewport:{width,height:900}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
   try{
    await page.goto(origin);await page.evaluate(theme=>{
     document.documentElement.dataset.theme=theme;
     window.testState={access:'request_required',settings:null,ready:null,registered:false};
     const s=window.testState;
     const access={register:async data=>{s.registered=!!data.email&&!!data.password;return {state:'check_email'}},status:async()=>({id:'student',role:'student',access:s.access}),requestAccess:async()=>{s.access='pending';return {id:'student',access:'pending'}},readSetup:async()=>s.settings,saveSetup:async v=>s.settings??=v};
     window.flow=SpeakBaseFirstRun.mount(document.querySelector('#root'),{access,curriculumIds:window.grammarBulkCurriculumIds,onReady:x=>s.ready=x,onLogin:()=>flow.start(),onSignOut:()=>{}});
     flow.registration();
    },theme);
    const checkGeometry=async()=>{
      const g=await page.evaluate(()=>{const root=document.querySelector('#root'),visible=[...root.querySelectorAll('button,input,textarea,select')].filter(e=>e.getClientRects().length&&e.type!=='hidden'&&e.type!=='checkbox');return {width:innerWidth,scroll:document.documentElement.scrollWidth,overflow:visible.filter(e=>{const r=e.getBoundingClientRect();return r.left<-.5||r.right>innerWidth+.5||r.height<43}).map(e=>e.textContent||e.name||e.tagName)}});
      assert.ok(g.scroll<=width+1,JSON.stringify(g));assert.deepEqual(g.overflow,[],JSON.stringify(g));
    };
    await checkGeometry();const themeToggle=page.locator('.sb-fr-theme');await themeToggle.click();
    assert.equal(await page.locator('html').getAttribute('data-theme'),theme==='dark'?'light':'dark');
    await themeToggle.click();assert.equal(await page.locator('html').getAttribute('data-theme'),theme);
    await page.getByLabel('Имя',{exact:true}).fill('Test student');
    await page.getByLabel('Электронная почта').fill('student@example.test');await page.getByLabel('Пароль').fill('not-real-123');
    await page.getByRole('button',{name:'Создать аккаунт'}).click();await page.getByRole('heading',{name:'Проверь почту'}).waitFor();
    await page.getByRole('button',{name:'Вернуться ко входу'}).click();await page.getByLabel('Как тебя называть?').fill('Test student');
    await page.getByRole('button',{name:'Запросить доступ'}).click();await page.getByRole('heading',{name:'Заявка на рассмотрении'}).waitFor();
    await page.evaluate(()=>testState.access='lifetime');await page.getByRole('button',{name:'Проверить доступ'}).click();
    await checkGeometry();assert.equal(await page.locator('[data-fr-screen=onboard] .sb-fr-step.filled').count(),1);
    await page.getByRole('button',{name:/Подготовка к TOEFL/}).click();await page.getByRole('button',{name:'Продолжить'}).click();
    await checkGeometry();assert.equal(await page.locator('.sb-fr-step.filled').count(),2);
    await page.getByRole('button',{name:/Не знаю/}).click();await page.getByRole('button',{name:'Продолжить'}).click();
    const qs=await page.evaluate(()=>SpeakBaseOnboarding.questions);
    for(let i=0;i<qs.length;i++){await page.getByRole('button',{name:qs[i].options[(qs[i].answer+1)%3],exact:true}).click();await page.getByRole('button',{name:i===qs.length-1?'Получить результат':'Далее',exact:true}).click()}
    await page.getByRole('heading',{name:'Рекомендуемый старт: A1'}).waitFor();await page.getByRole('button',{name:'Настроить темп'}).click();
    await checkGeometry();assert.equal(await page.locator('.sb-fr-step.filled').count(),3);
    await page.getByRole('button',{name:'B2',exact:true}).click();await page.getByRole('button',{name:'90 мин',exact:true}).click();await page.getByRole('button',{name:'6 дн.',exact:true}).click();
    await page.getByLabel('Часовой пояс').fill('UTC');await page.getByLabel('Планируемая дата TOEFL').fill('2028-01-01');await page.getByRole('button',{name:'Сохранить настройки'}).click();
    await page.getByRole('heading',{name:'Настройки сохранены'}).waitFor();
    assert.equal(await page.getByRole('button',{name:'Управление доступом'}).count(),0);
    const geometry=await page.evaluate(()=>({w:innerWidth,scroll:document.documentElement.scrollWidth,touch:[...document.querySelectorAll('button')].every(b=>b.getBoundingClientRect().height>=44)}));
    assert.ok(geometry.scroll<=geometry.w+1);assert.ok(geometry.touch);
    await page.getByRole('button',{name:'Перейти к обучению'}).click();const s=await page.evaluate(()=>testState);assert.equal(s.ready.settings.level,'A1');assert.equal(s.ready.plan.summary.targetTopics,80);assert.equal(s.ready.plan.entries[0].grammarId,'A1-01');assert.equal(s.ready.settings.diagnostic.total,0);assert.ok(!('h' in s.settings));
    await page.evaluate(()=>flow.start());await page.getByRole('heading',{name:'Настройки сохранены'}).waitFor();assert.deepEqual(errors,[]);
   }finally{await page.close()}
  }
 }finally{await browser.close();await new Promise(ok=>server.close(ok))}
 console.log('PASS first-run UI: 4 viewport/theme combinations, registration, pending access, diagnostic, setup, role visibility and resume; synthetic SDK only');
})().catch(e=>{console.error(e);process.exitCode=1});
