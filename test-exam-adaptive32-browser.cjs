'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright-core'),{start}=require('./scripts/qa-preview.cjs');
(async()=>{
 const server=start(0);await new Promise((ok,fail)=>{server.once('listening',ok);server.once('error',fail)});
 const origin='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({executablePath:process.env.EDGE_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});
 const results=[];
 try{
 for(const section of [0,1])for(const strong of [false,true]){
  const page=await browser.newPage({viewport:{width:strong?1440:390,height:900}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
  await page.addInitScript(p=>localStorage.setItem('sb.active',p),strong?'marina':'vladlen');
  try{
   await page.goto(origin);await page.waitForFunction(()=>!document.querySelector('main').inert);
   await page.evaluate(()=>go(3));await page.selectOption('#examMode','adaptive');
   await page.locator('#examChoices button').filter({hasText:section===0?'Reading':'Listening'}).click();
   assert.equal(await page.evaluate(()=>examStudioState().active.runnerVersion),36);
   assert.equal(await page.evaluate(()=>examStudioState().active.bankVersion),'20261201-combined-exam-v1');
   const target=section===0?35:27;
   // Traverse the router using actual answer controls. For Listening the audio
   // control is tested separately; use the answer key only for synthetic responses.
   for(let j=0;j<target;j++){
    const current=await page.evaluate(()=>{const a=examStudioState().active;const items=examAttemptItems(a,a.sections[a.section]);const group=examClozeGroup(a,items);return {pos:a.pos,group:group?.items.map(x=>x.answer)||null,options:items[a.pos].options||null,answer:items[a.pos].answer,route:!!a.adaptiveRoutes?.[a.sections[a.section]]}});
    if(current.route)break;
    if(current.group){if(strong)for(let k=0;k<10;k++)await page.locator('[data-exam-gap="'+k+'"]').fill(current.group[k]);}
    else if(strong){const ix=current.options.indexOf(current.answer);assert.ok(ix>=0);await page.locator('[name=examAnswer]').nth(ix).check();}
    await page.getByRole('button',{name:strong?'Сохранить и продолжить':'Пропустить',exact:true}).click();
    await page.waitForFunction(p=>{const a=examStudioState().active;return a&&a.pos>p},current.pos);
   }
   const first=await page.evaluate(s=>{const a=examStudioState().active;return {route:a.adaptiveRoutes[s],pos:a.pos,deadline:a.deadline,answerCount:Object.keys(a.answers).length,source:examAttemptItems(a,s)[a.pos].source}},section);
   assert.equal(first.pos,target);assert.equal(first.route.version,'speakbase-adaptive-2');assert.equal(first.route.band,strong?'upper':'lower');
   assert.deepEqual(await page.evaluate(s=>{const a=examStudioState().active,m=examCombinedAdaptiveMap[s][a.adaptiveRoutes[s].band][a.form];return {form:m.form,load:m.load}},section),{form:first.route.form,load:first.route.load});assert.equal(first.answerCount,strong?target:0);
   if(section===0)assert.equal(await page.getByRole('button',{name:'Назад',exact:true}).count(),0,'cannot return to completed router');
   if(section===1){assert.equal(await page.locator('#examPlayOnce').count(),1);assert.equal(await page.locator('#examPromptAudio').getAttribute('controls'),null);}
   await page.reload();await page.waitForFunction(()=>!document.querySelector('main').inert);
   await page.evaluate(()=>go(3));await page.getByRole('button',{name:'Продолжить сохранённую попытку'}).click();
   const second=await page.evaluate(s=>{const a=examStudioState().active;return {route:a.adaptiveRoutes[s],pos:a.pos,deadline:a.deadline,answerCount:Object.keys(a.answers).length,source:examAttemptItems(a,s)[a.pos].source}},section);
   assert.deepEqual(second,first);
   await page.getByRole('button',{name:'Завершить попытку досрочно'}).click();await page.getByRole('button',{name:'Завершить и показать разбор'}).click();
   const review=await page.evaluate(s=>{const a=examStudioState().history.at(-1);return {route:a.adaptiveRoutes[s],source:examAttemptItems(a,s)[a.pos].source,active:examStudioState().active}},section);
   assert.deepEqual(review.route,first.route);assert.equal(review.source,first.source);assert.equal(review.active,null);
   assert.match(await page.locator('#box').innerText(),/Модуль 1:/);
   assert.deepEqual(errors,[]);results.push({section,strong,band:first.route.band,form:first.route.form,answers:first.answerCount});
  }finally{await page.close()}
 }
 }finally{await browser.close();await new Promise(ok=>server.close(ok))}
 console.log('PASS adaptive browser acceptance: '+JSON.stringify(results));
})().catch(e=>{console.error(e);process.exitCode=1});
