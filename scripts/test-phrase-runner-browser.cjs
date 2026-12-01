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
 assert.deepEqual(errors,[]);assert.deepEqual(outside,[]);
 console.log('PASS actual exam modal: 10 phrase tasks, 9 correct/1 surplus wrong, open Writing, partial reload, 10 viewport/theme checks, old history unchanged, corrupt draft preserved, zero external requests');
 }finally{await browser.close();await new Promise(ok=>server.close(ok));}
})().catch(e=>{console.error(e);process.exitCode=1;server.close();});
