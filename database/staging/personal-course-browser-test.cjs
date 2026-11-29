'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{chromium}=require('playwright-core'),{start}=require('../../scripts/qa-preview.cjs');
const files=['onboarding.cjs','personal-plan.cjs','personal-course-bridge.cjs'].map(x=>fs.readFileSync(path.join(__dirname,x),'utf8'));
(async()=>{
 const server=start(0);await new Promise((ok,fail)=>{server.once('listening',ok);server.once('error',fail)});
 const origin='http://127.0.0.1:'+server.address().port,browser=await chromium.launch({headless:true});
 try{
  for(const [profile,level,width] of [['marina','A1',390],['vladlen','B1',1440]]){
   const page=await browser.newPage({viewport:{width,height:900}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
   await page.addInitScript(p=>localStorage.setItem('sb.active',p),profile);
   async function load(){await page.goto(origin);await page.waitForFunction(()=>!document.querySelector('main').inert);for(const content of files)await page.addScriptTag({content});await page.evaluate(()=>installSpeakBasePersonalCourse({now:()=>new Date('2026-12-01T12:00:00Z')}))}
   try{
    await load();
    const settings={version:1,goal:'general',level,targetLevel:'C1',minutes:15,days:6,timezone:'UTC',startDate:'2026-12-01',examDate:null};
    const initial=await page.evaluate(s=>{const p=SpeakBasePersonalCourse.initialize(s);return {first:p.entries[0],next:p.entries[1],stats:goalProgress(),h:db.h.length}},settings);
    assert.equal(initial.first.grammarId,level+'-01');assert.equal(initial.next.kind,'continuation');assert.equal(initial.stats.lessons,0);assert.equal(initial.h,0);
    await page.getByRole('button',{name:'Начать урок',exact:true}).click();
    await page.locator('.lesson-theory-footer').getByRole('button',{name:'К упражнениям',exact:true}).click();
    const item=await page.evaluate(()=>{const s=courseState().session;return {id:s.id,anchor:s.lessonDate,pos:s.pos,model:s.items[s.pos].model,choices:s.items[s.pos].choices}});
    const input=page.locator('#lessonAnswer');
    if(item.choices)await input.selectOption({label:item.model});else await input.fill(item.model);
    await page.getByRole('button',{name:'Проверить',exact:true}).click();await page.getByText('✓ Правильно',{exact:true}).waitFor();
    await page.getByRole('button',{name:'Дальше',exact:true}).click();
    const draft=await page.evaluate(()=>{const s=courseState().session;s.draft=s.items[s.pos].model||'My saved draft';persist();return {id:s.id,pos:s.pos,draft:s.draft,answers:s.answers.length}});
    await page.evaluate(date=>{closeModal();pick(date)},initial.next.date);
    await page.getByRole('button',{name:'Продолжить урок',exact:true}).click();
    const resumed=await page.evaluate(()=>{const s=courseState().session;return {id:s.id,pos:s.pos,draft:s.draft,answers:s.answers.length}});
    assert.deepEqual(resumed,draft);
    await load();await page.evaluate(date=>pick(date),initial.next.date);
    await page.getByRole('button',{name:'Продолжить урок',exact:true}).click();
    assert.deepEqual(await page.evaluate(()=>{const s=courseState().session;return {id:s.id,pos:s.pos,draft:s.draft,answers:s.answers.length}}),draft);
    assert.equal(await page.evaluate(()=>goalProgress().lessons),0);
    const timing=await page.evaluate(()=>{const s=courseState().session;return {minutes:lessonResultMetrics(s).minutes,slot:s.personalSlotDate,protected:[...protectedPlanDates(db)],visited:s.personalVisitedDates}});
    assert.ok(timing.minutes<=1);assert.equal(timing.slot,initial.next.date);assert.ok(timing.protected.includes(initial.next.date));assert.ok(timing.visited.includes(initial.first.date));
    const frozen=await page.evaluate(()=>JSON.stringify(db.personalPlan.entries.slice(0,2)));
    await page.evaluate(()=>{closeModal();go(1)});
    await page.getByRole('button',{name:'Изменить будущую нагрузку',exact:true}).click();
    await page.getByLabel('Минут на занятие').selectOption('30');
    await page.getByLabel('Дней в неделю').selectOption('4');
    await page.getByRole('button',{name:'Предпросмотр',exact:true}).click();
    await page.getByRole('button',{name:'Применить изменения',exact:true}).click();
    const revised=await page.evaluate(()=>({minutes:db.personalPlan.settings.minutes,days:db.personalPlan.settings.days,prefix:JSON.stringify(db.personalPlan.entries.slice(0,2)),id:courseState().session.id}));
    assert.deepEqual(revised,{minutes:30,days:4,prefix:frozen,id:item.id});
    await page.evaluate(()=>go(0));
    const rest=await page.evaluate(()=>db.personalPlan.entries.find(e=>e.kind==='rest').date);
    await page.evaluate(date=>{closeModal();pick(date)},rest);
    await page.getByRole('button',{name:'Свободная практика'}).click();await page.getByRole('heading',{name:'День отдыха'}).last().waitFor();
    assert.equal(await page.evaluate(()=>courseState().session.id),item.id);assert.deepEqual(errors,[]);
   }finally{await page.close()}
  }
 }finally{await browser.close();await new Promise(ok=>server.close(ok))}
 console.log('PASS actual lesson engine: A1 and B1, independent clean starts, real keyed answer, continuation and reload preserve same draft/session, rest never opens a new lesson');
})().catch(e=>{console.error(e);process.exitCode=1});
