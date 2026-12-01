'use strict';
// Run with playwright-core installed and EDGE_PATH pointing to Edge or Chromium.
// Data is synthetic. Account-level tests run separately on the deployed application.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const http = require('node:http');
const root = __dirname;
const resources = new Set([' /design-v5.css'.trim(),'/', '/index.html', '/style.css', '/mobile.css', '/grammar-a1-05.css', '/vendor/supabase.js', '/favicon.ico', '/favicon.svg', '/project-audio.mp3', '/project-image.png', '/toefl-structure.pdf']);
async function run() {
  for (const name of await fs.readdir(root)) if (/^[\w.-]+\.js$/.test(name)) resources.add('/' + name);
  for (const name of await fs.readdir(path.join(root, 'audio'))) if (/^[\w.-]+\.mp3$/.test(name)) resources.add('/audio/' + name);
  const mime = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8', '.mp3':'audio/mpeg', '.png':'image/png', '.svg':'image/svg+xml', '.pdf':'application/pdf' };
  const server = http.createServer(async (req,res) => {
    const pathname = new URL(req.url, 'http://localhost').pathname;
    if (!resources.has(pathname)) { res.writeHead(404).end(); return; }
    if (pathname === '/favicon.ico') { res.writeHead(204).end(); return; }
    const file = path.join(root, pathname === '/' ? 'index.html' : pathname);
    try { res.writeHead(200, {'Content-Type':mime[path.extname(file)]}).end(await fs.readFile(file)); }
    catch { res.destroy(); }
  });
  await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
  const origin = 'http://127.0.0.1:' + server.address().port;
  const browser = await chromium.launch({executablePath:process.env.EDGE_PATH || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--autoplay-policy=no-user-gesture-required'],headless:true});
  try {
    for (const profile of ['marina','vladlen']) {
      const context = await browser.newContext({permissions:['microphone'], viewport:profile === 'marina'?{width:1440,height:900}:{width:390,height:844}});
      try {
        const page = await context.newPage();
        page.setDefaultTimeout(9000);
        const errors = [];
        page.on('pageerror',e=>errors.push(e.message));
        page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
        page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
        // A local-only fixture permits cumulative course tests without modifying a student's data.
        await page.route(origin+'/cloud.js*',r=>r.fulfill({contentType:'text/javascript',body:require('./scripts/browser-cloud-fixture.cjs').cloudFixture}));
        await page.route('https://cdn.jsdelivr.net/**',r=>r.fulfill({contentType:'text/javascript',body:''}));
        await page.addInitScript(p=>{localStorage.setItem('sb.active',p);if(!localStorage.getItem('sb.theme'))localStorage.setItem('sb.theme','dark')}, profile);
        await page.goto(origin);
        const nav = async i=>{const menu=page.locator('#mobileMenuToggle');if(await menu.isVisible())await menu.click();await page.evaluate(i=>document.querySelector('#nav button[onclick="go('+i+')"]').click(),i);};
        const click = sel=>page.locator(sel).click();
        await click('#themeToggle');
        assert.equal(await page.locator('html').getAttribute('data-theme'),'light','theme button should enable light mode');
        assert.equal(await page.locator('html').evaluate(el=>getComputedStyle(el).getPropertyValue('--page').trim()),'#f3f7fd','light theme should apply its light surface token');
        await page.waitForFunction(()=>getComputedStyle(document.body).backgroundColor==='rgb(243, 247, 253)');
        await page.reload();
        assert.equal(await page.locator('html').getAttribute('data-theme'),'light','theme choice should survive reload');
        for(let i=0; i<11; i++) {
          await nav(i);
          assert.ok(await page.locator('#app h1,#app h2').count());
          assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'light theme overflow on page '+i+' '+profile);
        }
        await click('#themeToggle');
        assert.equal(await page.locator('html').getAttribute('data-theme'),'dark','theme button should restore dark mode');
        for(let i=0; i<11; i++) {
          await nav(i);
          assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'dark theme overflow on page '+i+' '+profile);
        }
        await nav(9);
        await page.waitForSelector('#vocabList .vocab-word');
        assert.equal(await page.locator('#vocabList .vocab-word').count(),30,'dictionary should render only the first 30 cards');
        assert.ok(await page.locator('#vocabList .vocab-more').isVisible(),'large dictionary should offer pagination');
        await click('#vocabList .vocab-more');
        assert.equal(await page.locator('#vocabList .vocab-word').count(),60,'show more should reveal the next 30 cards');
        assert.ok(await page.locator('#vocabCategory option').count()>=20,'thematic bank categories should be available');
        await page.locator('#vocabSearch').fill('organism');
        assert.ok(await page.locator('#vocabList .vocab-word').count()>=1,'search should find starter vocabulary');
        assert.match((await page.locator('#vocabList').innerText()).toLowerCase(),/organism/);
        const vocabularyKey=profile==='marina'?'speakbase.v1':'speakbase.v1.vladlen';
        const storedVocabularyCount=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)).vocabulary.length,vocabularyKey);
        assert.equal(storedVocabularyCount,1840,'each profile should receive the complete vocabulary bank');
        await page.locator('#vocabSearch').fill('');
        await nav(0);
        await page.evaluate(()=>{
          const cs=courseState();
          const lessonDate='2026-11-24';
          cs.calendarSessions={resume:{id:'resume-fixture',unit:3,lessonDate,diag:false,last:'Reading',pos:0,answers:[],draft:'',heard:false,started:Date.now(),minutes:90,items:buildLesson({unit:3,lessonDate,last:'Reading'})}};
          persist();render();
        });
        const shortcut=page.locator('[onclick="openDrafts()"]');assert.ok(await shortcut.isVisible(),'dashboard should expose saved drafts');
        assert.match(await shortcut.innerText(),/1 сохранено/);
        await shortcut.click();await page.getByRole('heading',{name:'Мои черновики'}).waitFor();
        const saved=page.locator('#box .panel').filter({hasText:'2026-11-24'});assert.equal(await saved.count(),1);
        await saved.getByRole('button',{name:'Продолжить',exact:true}).click();
        assert.match(await page.locator('#box .eyebrow').first().innerText(),/[0-9]+.*[\u0400-\u04FFa-z]+/i);
        assert.equal(await page.evaluate(()=>courseState().session.pos),0,'interrupted practice should restore the exact step');
        await page.evaluate(()=>{courseState().session=null;persist()});
        await click('#close');
        await nav(1);
        assert.ok(await page.locator('.calendar-collapsed').isVisible(),'plan calendar should start collapsed');
        await click('.calendar-toggle');
        const calendarUi=await page.evaluate(()=>{
          const before=calendarMonth;
          const expected=dayKey(new Date(dateObj(calendarMonth).getFullYear(),dateObj(calendarMonth).getMonth()+1,1));
          document.querySelectorAll('.calendar-nav')[1].click();
          const target=Array.from(document.querySelectorAll('.calendar-day')).find(button=>button.textContent.trim()==='5'&&!button.classList.contains('outside')&&!button.disabled);
          if(!target)throw Error('next month day 5 is not selectable');
          target.click();
          return {before,month:calendarMonth,day,active:document.querySelector('.calendar-day.active')?.textContent.trim(),expected};
        });
        assert.equal(calendarUi.month,calendarUi.expected,'calendar next arrow should change the month');
        assert.equal(calendarUi.day,calendarUi.month.slice(0,7)+'-05','clicking a calendar date should select it');
        assert.equal(calendarUi.active,'5','selected date should be highlighted');
        await nav(0);
        assert.ok(await page.getByRole('button',{name:'Открыть календарь',exact:true}).isVisible(),'dashboard exposes calendar shortcut');
        assert.match(await page.locator('.plan-teaser-copy').innerText(),/5/);
        await page.getByRole('button',{name:'Открыть календарь',exact:true}).click();
        assert.equal(await page.evaluate(()=>calendarMonth),calendarUi.month,'dashboard shortcut preserves the calendar month');
        assert.equal(await page.locator('.calendar-day.active').innerText(),'5','dashboard should reflect the same selected date');
        await nav(1);
        if(await page.locator('.calendar-collapsed').isVisible())await click('.calendar-toggle');
        const calendar = await page.evaluate(async()=>{
          const seen = new Set();
          let dates=0;
          for(let t=Date.UTC(2026,10,23);t<=Date.UTC(2027,11,31);t+=86400000) {
            const key=new Date(t).toISOString().slice(0,10);
            pick(key);
            const heading=document.querySelector('#app h3').textContent;
            document.querySelector('[onclick="startScheduledLesson()"]').click();
            const session=courseState().session;
            const title=dayProgram(key).grammarTitle||units[session.unit][0];
            if(session.lessonDate!==key||!heading.includes(title)||!document.querySelector('#box .eyebrow').textContent.includes(title))throw Error(key+' / '+title);
            seen.add(title);dates++;
            document.querySelector('#close').click();
            // Discard only this fixture's pending session so each date starts independently.
            courseState().session=null;
            await new Promise(r=>setTimeout(r,0));
          }
          return {dates,topics:seen.size};
        });
        assert.equal(calendar.dates,404);
        const expectedTopics=await page.evaluate(()=>new Set(Array.from({length:404},(_,i)=>dayProgram(shift('2026-11-23',i)).grammarTitle||units[scheduledUnit(shift('2026-11-23',i))][0])).size);
        assert.equal(calendar.topics,expectedTopics,'calendar opens every scheduled topic from the active plan');assert.ok(expectedTopics>=46);
        console.log(profile,JSON.stringify(calendar));
        // Verify daily lesson label, four-option MCQ, red/green feedback, and grammar lecture.
        await nav(1);
        const lessonDate=await page.evaluate(()=>Array.from({length:404},(_,i)=>shift('2026-11-23',i)).find(d=>dayProgram(d).grammarId==='A2-01'));
        assert.ok(lessonDate,'Past Simple exists on the calendar');
        await page.evaluate(date=>pick(date),lessonDate);
        await click('[onclick="startScheduledLesson()"]');
        assert.match(await page.locator('#box .eyebrow').first().innerText(),/[0-9]+.*[\u0400-\u04FFa-z]+/i);
        const theory=page.locator('#modal.lesson-fullscreen .lesson-theory-body');assert.ok(await theory.isVisible(),'daily lesson must begin with the full grammar lecture');
        assert.match(await theory.innerText(),/Past Simple/);assert.ok((await theory.innerText()).length>1000);assert.ok(await page.locator('#lessonTocItems button').count()>0);
        assert.equal(await page.locator('#lessonForm').count(),0,'practice remains gated by theory');
        await page.locator('.lesson-theory-footer').getByRole('button',{name:'К упражнениям',exact:true}).click();
        const lessonStep=await page.evaluate(()=>courseState().session.pos);
        await click('[onclick="addVocabularyWord(\'lesson\')"]');
        await page.locator('#newVocabEn').fill('lesson vocabulary '+profile);
        await page.locator('#newVocabRu').fill('\u0441\u043b\u043e\u0432\u043e \u0438\u0437 \u0443\u0440\u043e\u043a\u0430');
        await page.locator('#newVocabCategory').selectOption('__custom__');await page.locator('#newVocabCustomCategory').fill('Synthetic lesson category');
        await click('#vocabAddForm button.primary');
        await page.locator('#lessonForm').waitFor();
        assert.ok(await page.evaluate(p=>db.vocabulary.some(w=>w.en==='lesson vocabulary '+p&&w.category==='Synthetic lesson category'),profile),'add vocabulary and custom category during lesson');
        assert.equal(await page.evaluate(()=>courseState().session.pos),lessonStep,'adding vocabulary must return to the same daily lesson step');
        // Exercise real mixed input types; ensure both typed and choice
        // answers use the item's key, not an obsolete fixed choice count.
        let testedChoices=0,testedTyped=0,testedOpen=0;
        for(let n=0;n<40&&!testedTyped;n++){
          const item=await page.evaluate(()=>courseState().session.items[courseState().session.pos]);
          const field=page.locator('#lessonAnswer');
          assert.ok(item&&item.stage<=1,'expected grammar practice or Build a Sentence');
          const correct=n%2===1;
          let expected;
          if(item.choices){
            assert.equal(await field.locator('option').count(),item.choices.length+1);
            await field.selectOption(correct?item.model:item.choices.find(x=>x!==item.model));testedChoices++;expected=correct;
          }else if(item.exact&&item.model){
            assert.match(item.title,/Build a Sentence/);
            await field.fill(item.model);testedTyped++;expected=true;
          }else{
            assert.equal(item.grammarItemId,'W1');
            await field.fill('Yesterday I went to college. I studied English and finished my homework.');testedOpen++;expected=null;
          }
          await page.getByRole('button',{name:'Проверить',exact:true}).click();
          if(expected===null){
            assert.ok(await page.locator('#box .self-review.ai-only-review').isVisible());
            assert.ok(await page.getByRole('button',{name:'Получить AI-разбор',exact:true}).isVisible());
            assert.equal(await page.locator('#box .correct-answer,#box .wrong-answer').count(),0);
          }else{
            assert.ok(await page.locator('#box '+(expected?'.correct-answer':'.wrong-answer')).isVisible());
            if(!expected)assert.match(await page.locator('#box .correct-model').innerText(),/Правильный ответ/);
          }
          assert.equal(await page.evaluate(()=>courseState().session.feedback.ok),expected);
          await page.getByRole('button',{name:'Дальше',exact:true}).click();
        }
        assert.equal(testedChoices,24,'all closed Past Simple bank items');
        assert.equal(testedOpen,1,'open grammar response remains pending AI');
        assert.equal(testedTyped,1,'typed Build a Sentence transfer');
        // The full lecture is asserted before the exercises above.

        assert.match(await page.locator('#box').innerText(),/\u0421\u0435\u0433\u043e\u0434\u043d\u044f \u0438\u0437\u0443\u0447\u0430\u0435\u043c:|\u0442\u0440\u0435\u043d\u0438\u0440\u0443\u0435\u043c:/);
        await finishLessonUI(page);
        const dailyReport=await page.evaluate(()=>courseState().reports.at(-1));
        assert.equal(dailyReport.grammarId,'A2-01');
        assert.equal(dailyReport.lessonDate,lessonDate);
        assert.ok(dailyReport.snapshotId,'completed scheduled lesson retains its snapshot');
        await click('#close');
        await click('[onclick="editPlan()"]');
        await page.locator('#p0mn').fill('32');
        await click('#form button.primary');
        assert.match(await page.locator('#app .task').first().innerText(),/32/);
        await nav(7);await click('[onclick="addMaterial()"]');
        await page.locator('#name').fill('Regression fixture');await page.locator('#note').fill('Listening practice');
        await click('#form button.primary');
        await page.reload();await nav(7);assert.match(await page.locator('#app').innerText(),/Regression fixture/);
        await nav(2);await click('[onclick="config(0)"]');await click('#form button.primary');
        await page.locator('#answer').fill('I follow a weekly schedule because it helps me focus.');
        await click('#micBtn');
        await page.waitForFunction(()=>document.querySelector('#micBtn').textContent.includes('\u041e\u0441\u0442\u0430\u043d\u043e\u0432\u0438\u0442\u044c'));
        await page.waitForTimeout(600);await click('#micBtn');
        await page.waitForFunction(()=>document.querySelector('#listenback')?.src.startsWith('blob:'));
        await page.locator('#listenback').evaluate(a=>a.play());
        await page.waitForFunction(()=>document.querySelector('#listenback').currentTime>0);
        await page.reload();await nav(0);
        await click('[onclick="openDrafts()"]');
        const pendingSpeaking=page.locator('#box .panel').filter({hasText:'Текущая тренировка'});
        assert.equal(await pendingSpeaking.count(),1,'saved recording belongs to one active practice');
        await pendingSpeaking.getByRole('button',{name:'Продолжить',exact:true}).click();
        await page.locator('#listenback').waitFor({state:'visible'});
        await page.waitForFunction(()=>document.querySelector('#listenback')?.src.startsWith('blob:'));
        assert.ok(await page.evaluate(()=>!!db.draft?.q?.audioId),'recording id restored with draft');
        assert.match(await page.locator('#answer').inputValue(),/weekly schedule/);
        await click('#answerForm .primary');await page.waitForFunction(()=>document.querySelector('#savedAudio')?.src.startsWith('blob:'));
        assert.match(await page.locator('#box').innerText(),/\u0420\u0430\u0437\u0431\u043e\u0440 \u043e\u0442\u0432\u0435\u0442\u0430/);
        await click('#close');await nav(6);
        const speakingHistory=await page.evaluate(()=>db.h.map((x,index)=>({x,index})).filter(({x})=>x.q.skill===0&&x.q.audioId&&x.a==='I follow a weekly schedule because it helps me focus.').map(({index})=>index));
        assert.equal(speakingHistory.length,1,'specific recorded answer preserved once in history');
        const recordedRow=page.locator('#app button[onclick="review('+speakingHistory[0]+')"]');
        assert.equal(await recordedRow.count(),1);
        await recordedRow.click();
        await page.waitForFunction(()=>document.querySelector('#savedAudio')?.src.startsWith('blob:'));
        assert.ok(await page.locator('#savedAudio').isVisible(),'recording playable from answer history');
        assert.match(await page.locator('#box').innerText(),/weekly schedule/);
        await click('#close');
        // Speaking is a multi-item practice set. Resume the saved review,
        // finish every remaining exercise, and preserve its recorded answer.
        await nav(0);await click('[onclick="openDrafts()"]');
        await page.locator('#box .panel').filter({hasText:'Текущая тренировка'}).getByRole('button',{name:'Продолжить',exact:true}).click();
        await finishPracticeUI(page,0);
        await click('#close');
        await nav(2);
        for(let skill=1;skill<5;skill++){
          await click('[onclick="config('+skill+')"]');await click('#form button.primary');
          await finishPracticeUI(page,skill);
          await click('#close');
        }
        if(profile==='marina') await testLessons(page,nav);
        assert.deepEqual(errors,[]);
        console.log(profile,'OK: ten screens, 1,840-word dictionary pagination/search, themes, session resume, schedule edit, materials, reload, Speaking, audio, answer history');
      } finally { await context.close(); }
    }
  } finally { await browser.close(); await new Promise(resolve=>server.close(resolve)); }
}
// Complete a real multi-item practice via visible controls. Do not clear
// drafts or bypass feedback, timers, or choice validation to make tests pass.
async function finishPracticeUI(page,skill){
  let transitions=0;
  while(await page.evaluate(()=>!!db.draft)){
    assert.ok(++transitions<200,'practice did not terminate for skill '+skill);
    assert.equal(await page.evaluate(()=>db.draft.q.skill),skill);
    const notice=page.getByRole('button',{name:'Начать тренировку',exact:true});
    if(await notice.isVisible()){await notice.click();continue;}
    const advance=page.locator('#box button[onclick="advancePractice()"]');
    if(await advance.isVisible()){
      assert.ok(await page.locator('#box h2').filter({hasText:'Разбор ответа'}).isVisible());
      await advance.click();continue;
    }
    const unlock=page.locator('#unlock');
    if(await unlock.isVisible()){
      await page.getByRole('button',{name:'Прослушать',exact:true}).click();await unlock.click();
    }
    const answer=page.locator('#answer');
    await answer.waitFor({state:'visible'});
    if(await answer.evaluate(el=>el.tagName==='SELECT'))await answer.selectOption({index:1});
    else await answer.fill('A community garden can attract visitors. For example, people can grow vegetables together.');
    await page.locator('#answerForm button.primary').click();
    await page.getByRole('heading',{level:2,name:'Разбор ответа',exact:true}).waitFor();
  }
  assert.ok(await page.getByRole('heading',{name:'Тренировка завершена',exact:true}).isVisible());
  assert.equal(await page.evaluate(()=>db.draft),null);
  console.log('Practice set completed',skill,'transitions',transitions);
}
async function finishLessonUI(page){
  return page.evaluate(async()=>{
      let steps=0;
      const initial=courseState().session;if(!initial)throw Error('Missing lesson');const before=courseState().reports.length;
      const check=(ok,label)=>{if(!ok)throw Error(label);};
      const until=async f=>{
        const deadline=Date.now()+12000;
        while(!f()){if(Date.now()>deadline){const ss=courseState().session,ii=ss?.items[ss.pos],el=document.querySelector('#lessonAnswer');throw Error('Timeout '+ss?.unit+'/'+ss?.pos+' '+JSON.stringify({title:ii?.title,ask:ii?.ask,choices:ii?.choices,model:ii?.model,submitted:el?.value,valid:el?.checkValidity(),feedback:!!ss.feedback}));}await new Promise(r=>setTimeout(r,30));}
      };
      while(courseState().session){
        const s=courseState().session,i=s.items[s.pos];
        check(++steps<220,'Loop');
        if(s.feedback||i.info){document.querySelector('[onclick="advanceLesson()"]').click();continue;}
        if(i.audio&&!s.heard){
          document.querySelector('[onclick="listenLesson()"]').click();
          const audio=document.querySelector('#courseAudio');
          if(!audio.hidden){audio.playbackRate=16;audio.dispatchEvent(new Event('ended'));}else{s.played=true;document.querySelector('#heard').disabled=false;}
          document.querySelector('#heard').click();continue;
        }
        const el=document.querySelector('#lessonAnswer');
        check(!!el,'Missing form');
        const mistake=i.choices&&s.pos%7===0;
        el.value=mistake?i.choices.find(x=>x!==i.model):i.model||'The community needs a reliable bus service because it helps people get to work. For example, a morning route could serve the station.';
        el.dispatchEvent(new Event('input',{bubbles:true}));
        document.querySelector('#lessonForm button').click();
        await until(()=>!!s.feedback);
        if(mistake)check(s.feedback.ok===false,'Wrong answer accepted: '+JSON.stringify({unit:s.unit,position:s.pos,ask:i.ask,key:i.model,submitted:el.value,ok:s.feedback.ok,choices:i.choices}));
        else if(i.choices||i.exact)check(s.feedback.ok===true,'Correct answer rejected');
      }
      check(document.querySelector('#box .lesson-result-celebrate h2')?.textContent==='Урок завершён!','Missing completion screen');
      const reports=courseState().reports;check(reports.length===before+1,'Missing saved report');
      const report=reports.at(-1);check(report.sessionId===initial.id&&report.metrics.answered===initial.answers.length,'Saved report does not match completed lesson');
      if(initial.lessonDate&&initial.grammarId)check(!!report.snapshotId&&report.lessonDate===initial.lessonDate&&report.grammarId===initial.grammarId,'Missing scheduled snapshot');
      return steps;
    });
}
async function testLessons(page,nav) {
  await nav(0);
  const count=await page.evaluate(()=>units.length);
  assert.equal(count,46);
  let items=0;
  for(let unit=0;unit<count;unit++){
    // Legacy 46-unit catalog is no longer a top-level user route. Exercise
    // its retained compatibility function separately from current calendar UI.
    await page.evaluate(()=>catalog());
    await page.locator('#unitSelect').selectOption(String(unit));
    await page.locator('[onclick="catalogStart()"]').click();
    items+=await finishLessonUI(page);
    await page.locator('#close').click();
    // History accumulation is tested above; cap the synthetic data between lessons.
    await page.evaluate(()=>{db.h=[];courseState().weak=[];persist();});
    if((unit+1)%10===0)console.log('Grammar units completed',unit+1);
  }
  console.log(count,'complete lessons,',items,'UI transitions');
}
run().catch(e=>{console.error(e);process.exitCode=1;});
