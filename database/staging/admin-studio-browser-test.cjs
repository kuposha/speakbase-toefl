'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{chromium}=require('playwright-core'),{start}=require('../../scripts/qa-preview.cjs');
(async()=>{
 const server=start(0);await new Promise((ok,fail)=>{server.once('listening',ok);server.once('error',fail)});const origin='http://127.0.0.1:'+server.address().port,browser=await chromium.launch({headless:true});
 try{
  const page=await browser.newPage({viewport:{width:390,height:900}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
  await page.goto(origin);await page.waitForFunction(()=>!document.querySelector('main').inert);
  await page.addStyleTag({content:fs.readFileSync(path.join(__dirname,'first-run.css'),'utf8')});
  await page.addScriptTag({content:fs.readFileSync(path.join(__dirname,'admin-studio.cjs'),'utf8')});
  const counts=await page.evaluate(()=>{
   const root=document.createElement('div');document.body.append(root);document.querySelector('main').hidden=true;
   window.qaAdmin={role:'admin',drafts:[],requests:[{user_id:'B',display_name:'Student fixture',access:'pending'}]};
   const s=qaAdmin,access={productMetrics:async()=>({requests:1,lifetime:s.large?3:2,pending:0,configured:1,editorialDrafts:s.drafts.length,learningSuppressed:!s.large,learning:s.large?{answers:12,lessons:2,examAttempts:1,active7d:2}:null}),status:async()=>({id:'A',role:s.role,access:'lifetime'}),listRequests:async()=>s.requests,grantLifetime:async id=>{s.requests.find(r=>r.user_id===id).access='lifetime'},listEditorialDrafts:async()=>s.drafts,saveEditorialDraft:async d=>{const saved={...d,id:'draft-'+(s.drafts.length+1),author_id:'A'};s.drafts.push(saved);return saved}};
   const catalog=SpeakBaseAdminStudio.actualCatalog({ids:grammarBulkCurriculumIds,grammar:dailyGrammarConfig,exam:examItems});
   window.studio=SpeakBaseAdminStudio.mount(root,{access,catalog,onExit:()=>{}});studio.home();
   return {grammar:catalog.grammar().length,sections:Array.from({length:24},(_,i)=>['reading','listening','writing','speaking'].every(k=>catalog.exam(i+1,k).length>0)).filter(Boolean).length};
  });
  assert.deepEqual(counts,{grammar:94,sections:24});
  await page.locator('.sb-fr-admin-card').last().waitFor();
  assert.equal(await page.locator('.sb-fr-admin-card').count(),6);
  for(const width of [320,360,390,430,768,1024,1280,1440])for(const theme of ['light','dark']){
   await page.setViewportSize({width,height:900});await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
   const layout=await page.locator('.sb-fr-admin-grid').evaluate(el=>({columns:getComputedStyle(el).gridTemplateColumns.split(' ').length,overflow:document.documentElement.scrollWidth>innerWidth+1,buttons:[...el.querySelectorAll('button')].map(b=>b.getBoundingClientRect().height)}));
   assert.equal(layout.columns,width<=560?1:width<=800?2:3);assert.equal(layout.overflow,false,'admin overflow '+width+' '+theme);assert.ok(layout.buttons.every(h=>h>=44));
  }
  await page.setViewportSize({width:390,height:900});
  await page.getByRole('button',{name:/Учебные материалы/}).click();
  await page.getByLabel('Материал',{exact:true}).selectOption('A1-01');
  await page.getByLabel('Предлагаемый текст').fill('Proposed title for editorial review');
  await page.getByLabel('Причина правки').fill('Synthetic test correction');
  await page.getByRole('button',{name:'Сохранить редакторский черновик'}).click();await page.getByText('Черновик сохранён: draft-1').waitFor();
  assert.equal(await page.evaluate(()=>dailyGrammarConfig('A1-01').title===qaAdmin.drafts[0].original_text),true);
  await page.getByRole('button',{name:'В админ-панель'}).click();await page.getByRole('button',{name:/Банк пробников/}).click();
  await page.getByLabel('Вариант').selectOption('24');await page.getByLabel('Раздел',{exact:true}).selectOption('speaking');
  await page.getByLabel('Материал',{exact:true}).selectOption('form-24-speaking-1');await page.getByLabel('Предлагаемый текст').fill('Proposed speaking instruction');await page.getByLabel('Причина правки').fill('Synthetic review');
  await page.getByRole('button',{name:'Сохранить редакторский черновик'}).click();await page.getByText('Черновик сохранён: draft-2').waitFor();
  await page.getByRole('button',{name:'В админ-панель'}).click();await page.getByRole('button',{name:/Пользователи/}).click();
  page.once('dialog',d=>d.accept());await page.getByRole('button',{name:'Выдать бессрочный доступ'}).click();await page.getByText('Бессрочный доступ',{exact:true}).waitFor();
  await page.getByRole('button',{name:'В админ-панель'}).click();await page.getByRole('button',{name:/Аналитика продукта/}).click();await page.getByText('Учебные агрегаты скрыты для группы менее 3 аккаунтов с бессрочным доступом.').waitFor();
  await page.evaluate(()=>{qaAdmin.large=true;studio.open('stats')});await page.getByText('Активны за 7 дней',{exact:true}).waitFor();assert.equal(await page.getByText('12',{exact:true}).count(),1);
  await page.getByRole('button',{name:'В админ-панель'}).click();await page.getByRole('button',{name:/Публикация/}).click();await page.getByRole('button',{name:'Скачать черновики JSON'}).waitFor();
  assert.equal(await page.getByText('Исходный текст совпадает; нужна методическая проверка',{exact:true}).count(),2);
  await page.evaluate(()=>qaAdmin.drafts[0].base_revision='0'.repeat(64));
  await page.evaluate(()=>studio.open('release'));await page.getByText('Конфликт версий: требуется новая правка').waitFor();
  const download=page.waitForEvent('download');await page.getByRole('button',{name:'Скачать черновики JSON'}).click();const artifact=await download;assert.equal(artifact.suggestedFilename(),'speakbase-editorial-proposals.json');const json=JSON.parse(fs.readFileSync(await artifact.path(),'utf8'));assert.equal(json.publicationAuthorized,false);assert.equal(json.sourceChecks[0].status,'stale');assert.equal(json.sourceChecks[1].status,'source_matches');
  await page.evaluate(()=>{qaAdmin.role='student';studio.open('grammar')});await page.getByRole('heading',{name:'Нет доступа'}).waitFor();
  assert.deepEqual(errors,[]);await page.close();
 }finally{await browser.close();await new Promise(ok=>server.close(ok))}
 console.log('PASS admin studio: actual 94 grammar lessons and 24 x 4 exam sections, two editable proposals, access grant, real administrative counts, export, denied student route; mock SDK only');
})().catch(e=>{console.error(e);process.exitCode=1});
