'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright-core'),{start}=require('./scripts/qa-preview.cjs');
(async()=>{
 const server=start(0);await new Promise((ok,fail)=>{server.once('listening',ok);server.once('error',fail)});
 const origin='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({executablePath:process.env.EDGE_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});
 try{
  for(const [profile,width,strong] of [['marina',390,false],['vladlen',1440,true]]){
   const page=await browser.newPage({viewport:{width,height:900}}),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
   await page.addInitScript(p=>localStorage.setItem('sb.active',p),profile);
   try{
    await page.goto(origin);await page.waitForFunction(()=>!document.querySelector('main').inert);
    await page.evaluate(strong=>{
      const key='exam:3:Read in Daily Life',sources=new Set();
      const items=adaptivePracticeCandidates(key).filter(x=>{if(sources.has(x.source))return false;sources.add(x.source);return true}).slice(0,3);
      db.h=items.map(q=>({q,a:strong?q.model:'wrong',correct:strong,issues:[],day:today}));persist();go(4);
    },strong);
    await page.getByRole('button',{name:'Новые задания',exact:true}).first().click();
    const before=await page.evaluate(()=>({band:db.draft.adaptivePractice.band,ids:db.draft.items.map(learningQuestionKey),sources:db.draft.items.map(x=>x.source),first:db.draft.q.model}));
    assert.equal(before.band,strong?'challenge':'foundation');assert.equal(before.ids.length,5);assert.equal(new Set(before.sources).size,5);
    await page.getByRole('button',{name:'Начать тренировку',exact:true}).click();
    await page.locator('#answer').selectOption({label:before.first});
    await page.getByRole('button',{name:'Сохранить и проверить',exact:true}).click();
    assert.equal(await page.evaluate(()=>db.h.at(-1).correct),true);
    await page.reload();await page.waitForFunction(()=>!document.querySelector('main').inert);
    const after=await page.evaluate(()=>({band:db.draft.adaptivePractice.band,ids:db.draft.items.map(learningQuestionKey),correct:db.h.at(-1).correct}));
    assert.deepEqual(after,{band:before.band,ids:before.ids,correct:true});
    assert.deepEqual(errors,[]);
   }finally{await page.close()}
  }
 }finally{await browser.close();await new Promise(ok=>server.close(ok))}
 console.log('PASS new adaptive task selection through DOM; both profiles, mobile and desktop, actual key, saved draft and result');
})().catch(e=>{console.error(e);process.exitCode=1});
