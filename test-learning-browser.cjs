const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const http=require('node:http');
const root=__dirname;
const resources=new Set(['/','/index.html','/style.css','/mobile.css','/design-v5.css','/grammar-a1-05.css','/vendor/supabase.js']);
(async()=>{
  for(const name of await fs.readdir(root))if(/^[\w.-]+\.js$/.test(name))resources.add('/'+name);
  const server=http.createServer(async(req,res)=>{
    const pathname=new URL(req.url,'http://localhost').pathname;
    if(!resources.has(pathname)){res.writeHead(404).end();return}
    const file=path.join(root,pathname==='/'?'index.html':pathname);
    try{const ext=path.extname(file);res.writeHead(200,{'Content-Type':ext==='.js'?'text/javascript':ext==='.css'?'text/css':'text/html'}).end(await fs.readFile(file))}
    catch{res.writeHead(404).end()}
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const browser=await chromium.launch({executablePath:process.env.EDGE_PATH||'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',headless:true});
  try{
    const page=await browser.newPage();
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    const origin='http://127.0.0.1:'+server.address().port;
    await page.route(origin+'/cloud.js*',route=>route.fulfill({contentType:'text/javascript',body:require('./scripts/browser-cloud-fixture.cjs').cloudFixture}));
    await page.goto(origin);
    await page.waitForFunction(()=>typeof learningInsights==='function'&&typeof examItems==='function');
    const practiceIndex=await page.evaluate(()=>{
      db.h.push({q:{skill:2,title:'Write an Email',topic:'QA',ask:'Write an email',model:'Dear team, thank you.'},a:'Dear team',correct:null,issues:[],day:'2026-11-24'});
      const i=db.h.length-1;review(i);return i;
    });
    assert.equal(await page.locator('.self-review-form').count(),1);
    assert.equal(await page.locator('.self-review-form select,.self-review-form textarea,.self-review-form button[type=submit]').count(),0,'AI-only review must not ask the learner to self-grade');
    assert.match(await page.locator('.ai-only-review').innerText(),/AI-разбор ответа/);
    const initial=await page.evaluate(i=>({correct:db.h[i].correct,score:validAiScore(db.h[i]),self:db.h[i].selfReview??null}),practiceIndex);
    assert.deepEqual(initial,{correct:null,score:null,self:null});
    await page.evaluate(i=>{db.h[i].aiReview={practice_estimate:4,reliable:true};persist()},practiceIndex);
    const examSetup=await page.evaluate(()=>{
      examStudioState();
      const writing=examItems(0,2),writePos=writing.findIndex(item=>item.answer==null&&!item.tokens&&!item.options);
      const speaking=examItems(0,3),speakPos=speaking.findIndex(item=>item.type==='Take an Interview');
      if(writePos<0||speakPos<0)throw Error('Open writing/speaking tasks not found');
      const attempt={title:'QA rubric',date:'2026-11-24',form:0,sections:[2,3],answers:{}};
      attempt.answers['2-'+writePos]={text:'My writing response.',correct:null};
      attempt.answers['3-'+speakPos]={text:'My speaking response.',correct:null};
      db.examStudio.history.push(attempt);
      examReview(db.examStudio.history.length-1);
      return {writePos,speakPos};
    });
    assert.equal(await page.locator('.self-review-form').count(),2);
    assert.equal(await page.locator('.self-review-form select,.self-review-form textarea,.self-review-form button[type=submit]').count(),0,'exam open responses must not be self-graded');
    await page.evaluate(({writePos,speakPos})=>{
      const a=db.examStudio.history[0].answers;
      a['2-'+writePos].aiReview={practice_estimate:5,reliable:true};
      a['3-'+speakPos].aiReview={practice_estimate:5,reliable:false};
      persist();
    },examSetup);
    await page.reload();
    const saved=await page.evaluate(({writePos,speakPos})=>{
      const a=db.examStudio.history[0].answers,insights=learningInsights();
      return {practice:validAiScore(db.h[0]),writing:validAiScore(a['2-'+writePos]),speaking:validAiScore(a['3-'+speakPos]),correct:[a['2-'+writePos].correct,a['3-'+speakPos].correct],writingCount:insights.skills[2].aiReviewCount,speakingCount:insights.skills[0].aiReviewCount};
    },examSetup);
    assert.deepEqual(saved,{practice:4,writing:5,speaking:null,correct:[null,null],writingCount:2,speakingCount:0});
    await page.evaluate(()=>{page=4;render()});
    assert.ok(await page.locator('.learning-plan').isVisible());
    assert.equal(errors.length,0,errors.join('; '));
    console.log('Learning browser QA passed: AI-only open-response UI, synthetic reliable scores persist, unreliable scores excluded, analytics render, zero page errors. No real inference.');
  }finally{await browser.close();server.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
