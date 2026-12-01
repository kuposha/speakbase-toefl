'use strict';
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict'),{chromium}=require('playwright-core');
const root=path.resolve(__dirname,'..'),{handler}=require('./account-preview.cjs'),{entryAssets}=require('./public-assets.cjs');
const server=http.createServer(handler(root,entryAssets(root)));
(async()=>{
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));const origin='http://127.0.0.1:'+server.address().port,browser=await chromium.launch();
 try{
 const errors=[],outside=[],page=await browser.newPage({viewport:{width:390,height:844}});
 page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/*',route=>{const url=route.request().url();if(!url.startsWith(origin+'/')){outside.push(url);return route.abort();}if(new URL(url).pathname==='/cloud.js')return route.fulfill({contentType:'application/javascript',body:require('./browser-cloud-fixture.cjs').cloudFixture});return route.continue()});
 const navigate=async()=>{const menu=page.locator('#mobileMenuToggle');if(await menu.isVisible()&&await menu.getAttribute('aria-expanded')!=='true')await menu.click();await page.locator('#nav button[onclick="go(3)"]').click();};
 await page.goto(origin+'/');await navigate();
 // Existing entry still creates old format. Preserve its partial draft.
 await page.locator('#examChoices button').filter({hasText:'Writing'}).click();await page.locator('[data-exam-token]').first().click();
 const legacy=await page.evaluate(()=>JSON.stringify(examStudioState().active));
 assert.equal(JSON.parse(legacy).runnerVersion,31);assert.equal(await page.locator('[data-exam-phrase-token]').count(),0);
 await page.reload();await navigate();await page.getByRole('button',{name:'Продолжить сохранённую попытку'}).click();
 assert.equal(await page.evaluate(()=>JSON.stringify(examStudioState().active)),legacy);
 await page.getByRole('button',{name:'Завершить попытку досрочно'}).click();await page.getByRole('button',{name:'Завершить и показать разбор'}).click();await page.locator('#close').click();
 const old=await page.evaluate(()=>JSON.stringify(examStudioState().history[0]));
 assert.equal(await page.evaluate(()=>examStartPhrasePilot()),true);
 assert.equal(await page.locator('[data-exam-phrase-slot]').count(),4);assert.equal(await page.locator('[data-exam-phrase-token]').count(),5);
 assert.equal(await page.locator('.exam-sentence-target .exam-fixed-word').first().innerText(),'where');
 const solution=()=>page.evaluate(()=>{const a=examStudioState().active,item=examAttemptItems(a,2)[a.pos];return examPhraseLayout.solve(item.phraseLayout,examPhraseKeys(item)[0]).slots});
 let slots=await solution();await page.locator('[data-exam-phrase-token="'+slots[0]+'"]').click();
 const saved=await page.evaluate(()=>({state:examStudioState().active.phraseDraft,deadline:examStudioState().active.deadline}));
 await page.getByRole('button',{name:'Сохранить и продолжить'}).click();assert.match(await page.locator('#examMessage').innerText(),/Заполни все/);
 await page.reload();await navigate();await page.getByRole('button',{name:'Продолжить сохранённую попытку'}).click();
 assert.deepEqual(await page.evaluate(()=>({state:examStudioState().active.phraseDraft,deadline:examStudioState().active.deadline})),saved);
 await page.locator('[data-exam-phrase-slot="0"]').click();assert.equal(await page.locator('#examAnswer').inputValue(),'');
 for(const width of [360,390,768,1024,1440]){await page.setViewportSize({width,height:844});for(const theme of ['light','dark']){
 if(await page.locator('html').getAttribute('data-theme')!==theme){await page.locator('#close').click();if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('#themeToggle').click();await page.getByRole('button',{name:'Продолжить сохранённую попытку'}).click();}
 assert.equal(await page.locator('html').getAttribute('data-theme'),theme);
 const g=await page.evaluate(()=>{const b=document.querySelector('#box'),r=b.getBoundingClientRect();return {w:innerWidth,scroll:document.documentElement.scrollWidth,box:b.scrollWidth,client:b.clientWidth,controls:[...b.querySelectorAll('[data-exam-phrase-token],[data-exam-phrase-slot]')].map(e=>{const r=e.getBoundingClientRect();return [r.width,r.height]})}});
 assert.ok(g.scroll<=width+1&&g.box<=g.client+2,JSON.stringify(g));assert.ok(g.controls.every(([w,h])=>w>0&&h>0));
 }}
 for(let p=0;p<10;p++){
 slots=await solution();
 if(p===1){const extra=await page.evaluate(()=>{const a=examStudioState().active,item=examAttemptItems(a,2)[a.pos],st=examPhraseLayout.solve(item.phraseLayout,examPhraseKeys(item)[0]);return item.phraseLayout.tiles.find(t=>!st.slots.includes(t.id)).id});slots[0]=extra;}
 for(const id of slots)await page.locator('[data-exam-phrase-token="'+id+'"]').click();
 assert.equal(await page.locator('[data-exam-phrase-token]:not(:disabled)').count(),0);
 await page.getByRole('button',{name:'Сохранить и продолжить'}).click();
 }
 assert.equal(await page.evaluate(()=>examStudioState().active.pos),10);
 assert.equal(await page.evaluate(()=>Object.values(examStudioState().active.answers).filter(r=>r.correct===true).length),9);
 assert.equal(await page.evaluate(()=>examStudioState().active.answers['2-1'].correct),false);
 await page.locator('#examAnswer').fill('Dear coordinator, this is a synthetic test.');await page.getByRole('button',{name:'Сохранить и продолжить'}).click();
 await page.locator('#examAnswer').fill('This is a synthetic discussion response.');await page.getByRole('button',{name:'Сохранить и продолжить'}).click();
 const h=await page.evaluate(()=>examStudioState().history.at(-1));assert.equal(h.runnerVersion,33);assert.equal(h.answers['2-10'].correct,null);assert.equal(h.answers['2-11'].correct,null);assert.equal(await page.locator('#box details').count(),12);
 assert.equal(await page.evaluate(()=>JSON.stringify(examStudioState().history[0])),old);
 await page.locator('#close').click();await page.evaluate(()=>examStartPhrasePilot());await page.locator('[data-exam-phrase-token]').first().click();
 await page.evaluate(()=>{const a=examStudioState().active;a.phraseDraft.itemId='invalid';persist();});
 await page.locator('#close').click();await page.getByRole('button',{name:'Продолжить сохранённую попытку'}).click();
 assert.match(await page.locator('#box').innerText(),/Версия задания недоступна/);
 assert.equal(await page.evaluate(()=>examStudioState().active.phraseDraft.itemId),'invalid');
 // Clear only the synthetic corrupt pilot before exercising the full bank.
 await page.evaluate(()=>{examStudioState().active=null;persist();render();});await page.locator('#close').click();
 let completed=0,layoutChecks=0,correct=0,incorrect=0,open=0;
 // Each form runs through the actual exam modal and real event handlers.
 // Alternate themes and five viewport sizes, retain per-form history.
 for(let f=0;f<24;f++){
  const width=[360,390,768,1024,1440][f%5];await page.setViewportSize({width,height:844});
  const theme=f%2?'dark':'light';
  if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('#themeToggle').click();
  assert.equal(await page.evaluate(f=>examStartPhraseFull(f),f),true);
  const result=await page.evaluate(async()=>{
   let correct=0,wrong=0,open=0,checks=0;
   for(let p=0;p<12;p++){
    const a=examStudioState().active;if(a.pos!==p)throw Error('wrong position '+p);
    const item=examAttemptItems(a,2)[p],box=document.querySelector('#box');
    if(p<10){
     const l=item.phraseLayout,keys=examPhraseKeys(item),slots=examPhraseLayout.solve(l,keys[0]).slots;
     if(p===0){const extra=l.tiles.find(t=>!slots.includes(t.id));slots[0]=extra.id;wrong++;}else correct++;
     if(document.documentElement.scrollWidth>innerWidth+1||box.scrollWidth>box.clientWidth+2)throw Error('overflow '+l.id);
     const cards=[...box.querySelectorAll('[data-exam-phrase-token]')],gaps=[...box.querySelectorAll('[data-exam-phrase-slot]')];
     if(cards.length!==l.tiles.length||gaps.length!==slots.length||cards.length!==gaps.length+1)throw Error('card/slot count '+l.id);
     if([...cards,...gaps].some(b=>{const r=b.getBoundingClientRect();return r.width<=0||r.height<=0;}))throw Error('hidden controls '+l.id);
     checks++;
     for(const id of slots){const b=box.querySelector('[data-exam-phrase-token="'+id+'"]');if(b.disabled)throw Error('unexpected disabled '+id);b.click();}
     if([...cards].some(b=>!b.disabled))throw Error('surplus enabled after completion');
    }else{
     const input=box.querySelector('#examAnswer');input.value='Synthetic open response only.';input.dispatchEvent(new Event('input',{bubbles:true}));open++;
    }
    const b=[...box.querySelectorAll('button')].find(x=>x.textContent==='Сохранить и продолжить');if(!b)throw Error('advance button');b.click();
    for(let n=0;n<100&&examStudioState().active===a&&a.pos===p;n++)await new Promise(r=>setTimeout(r,10));
    if(examStudioState().active===a&&a.pos===p)throw Error('did not advance '+p);
   }
   const h=examStudioState().history.at(-1),v=Object.values(h.answers);
   if(h.runnerVersion!==34||v.length!==12||v.filter(x=>x.correct===true).length!==correct||v.filter(x=>x.correct===false).length!==wrong||v.filter(x=>x.correct===null).length!==open)throw Error('scoring mismatch');
   if(document.querySelectorAll('#box details').length!==12)throw Error('review count');
   return {correct,wrong,open,checks};
  });
  completed+=12;correct+=result.correct;incorrect+=result.wrong;open+=result.open;layoutChecks+=result.checks;
  await page.locator('#close').click();
 }
 assert.deepEqual({completed,correct,incorrect,open,layoutChecks},{completed:288,correct:216,incorrect:24,open:48,layoutChecks:240});
 assert.equal(await page.evaluate(()=>JSON.stringify(examStudioState().history[0])),old);
 assert.equal(await page.evaluate(()=>examBankVersion),'20261128-speaking29');
 assert.deepEqual(errors,[]);assert.deepEqual(outside,[]);
 console.log(JSON.stringify({fullForms:24,completed,correct,incorrect,open,layoutChecks,activationAllowed:false}));

 console.log('PASS actual exam modal: 10 phrase tasks, 9 correct/1 surplus wrong, open Writing, partial reload, 10 viewport/theme checks, old history unchanged, corrupt draft preserved, zero external requests');
 }finally{await browser.close();await new Promise(ok=>server.close(ok));}
})().catch(e=>{console.error(e);process.exitCode=1;server.close();});
