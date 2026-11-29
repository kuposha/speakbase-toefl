'use strict';
const {chromium}=require('playwright-core');
const http=require('node:http'),fs=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict');
(async()=>{
 const root=__dirname,mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml'};
 const server=http.createServer(async(req,res)=>{
  const pathname=new URL(req.url,'http://localhost').pathname;
  const file=path.join(root,pathname==='/'?'index.html':pathname);
  try{res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'}).end(await fs.readFile(file))}
  catch{res.writeHead(404).end()}
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const browser=await chromium.launch({executablePath:process.env.EDGE_PATH||'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',headless:true});
 try{
  for(const profile of ['marina','vladlen']) for(const width of [320,360,375,390,414,430]){
   const page=await browser.newPage({viewport:{width,height:844}});
   await page.route('**/cloud.js*',route=>route.fulfill({contentType:'text/javascript',body:require('./scripts/browser-cloud-fixture.cjs').cloudFixture}));
   await page.addInitScript(p=>localStorage.setItem('sb.active',p),profile);
   await page.goto('http://127.0.0.1:'+server.address().port);
   assert.deepEqual(await page.locator('#nav .navlabel').allTextContents(),['Старт','Изучение','Подготовка к TOEFL','Аналитика'],'navigation keeps learning and TOEFL areas distinct '+profile+' '+width);
   const geometry=()=>page.evaluate(()=>{
    const rect=s=>{const r=document.querySelector(s).getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height,right:r.right,bottom:r.bottom}};
    return {viewport:innerWidth,document:document.documentElement.scrollWidth,aside:rect('aside'),brand:rect('.brand'),nav:rect('#nav'),header:rect('header'),breadcrumb:rect('header>span'),profile:rect('#profileSelect'),theme:rect('#themeToggle'),navWidth:document.querySelector('#nav').scrollWidth};
   });
   let g=await geometry();
   assert.ok(g.document<=width,'document horizontal overflow '+profile+' '+width);
   assert.ok(g.header.height<=65,'header height '+profile+' '+width+': '+g.header.height);
   assert.ok(g.profile.width>=width*.42,'profile control too narrow '+profile+' '+width);
   assert.ok(g.breadcrumb.right<=g.profile.x+1,'breadcrumb/profile overlap '+profile+' '+width);
   assert.ok(g.theme.right<=width+1&&g.theme.y<50,'theme control not aligned with brand '+profile+' '+width);
   const menu=page.locator('#mobileMenuToggle');
   assert.equal(await menu.getAttribute('aria-expanded'),'false','mobile menu starts closed '+profile+' '+width);
   await menu.click();
   assert.equal(await menu.getAttribute('aria-expanded'),'true','hamburger opens navigation '+profile+' '+width);
   assert.ok(await page.locator('#nav').isVisible(),'navigation drawer is visible '+profile+' '+width);
   await page.locator('#nav').getByRole('button',{name:'Изучение',exact:true}).click();
   assert.equal(await menu.getAttribute('aria-expanded'),'false','navigation closes after selecting a section '+profile+' '+width);
   assert.equal(await page.locator('#nav button[aria-current="page"]').count(),1,'one active navigation item '+profile+' '+width);
   assert.equal(await page.locator('#nav button').count(),11,'dictionary is available in both profiles '+profile+' '+width);
   await menu.click();
   await page.locator('#nav').getByRole('button',{name:'Мой словарь',exact:true}).click();
   const counts=await page.evaluate(()=>({total:db.vocabulary.length,fresh:db.vocabulary.filter(w=>w.status==='new').length,due:db.vocabulary.filter(w=>vocabularyDue(w)).length,learned:db.vocabulary.filter(w=>w.status==='learned'&&!vocabularyDue(w)).length}));
   assert.deepEqual(counts,{total:1840,fresh:1840,due:0,learned:0},'clean profile starter bank '+profile+' '+width);
   assert.deepEqual(await page.locator('.vocab-summary small').allTextContents(),['слов и выражений','новые','к повторению','выучено']);
   assert.deepEqual((await page.locator('.vocab-summary b').allTextContents()).map(Number),[counts.total,counts.fresh,counts.due,counts.learned],'actual labeled vocabulary metrics '+profile+' '+width);
   await page.getByRole('button',{name:'+ Добавить слово'}).click();
   await page.locator('#newVocabEn').fill('test expression '+profile);
   await page.locator('#newVocabRu').fill('тестовый перевод');
   await page.locator('#newVocabExample').fill('This is a test expression.');
   await page.getByRole('button',{name:'Сохранить в мой словарь'}).click();
   assert.equal(await page.locator('.vocab-word h3').filter({hasText:'test expression '+profile}).count(),1,'new word is saved to the active profile '+profile+' '+width);
   await page.evaluate(profile=>{
    const word=db.vocabulary.find(w=>w.en==='test expression '+profile);
    word.status='learned';word.interval=30;word.nextReview=today;
    persist();render();
   },profile);
   await page.locator('#vocabSearch').fill('test expression '+profile);
   await page.locator('.vocab-filters button').nth(1).click();
   assert.equal(await page.locator('#vocabList .vocab-word').count(),1,'mastered scheduled word is due');
   const reviewDate=await page.evaluate(()=>db.vocabulary.find(w=>w.en.startsWith('test expression ')).nextReview);
   assert.ok(reviewDate);assert.ok((await page.locator('#vocabList .vocab-meta').innerText()).includes('Повторить: '+reviewDate),'mastered card displays actual next review date');
   await page.locator('#vocabList').getByRole('button',{name:'Знаю',exact:true}).click();
   assert.equal(await page.locator('#vocabSearch').inputValue(),'test expression '+profile,'review preserves search');
   assert.equal(await page.locator('.vocab-filters button.selected').count(),1,'review preserves active filter');
   assert.equal(await page.locator('#vocabList .vocab-word').count(),0,'future mastered review disappears from due list');
   assert.equal(await page.evaluate(profile=>db.vocabulary.find(w=>w.en==='test expression '+profile).interval,profile),60,'mastered word advances to 60 days');
   await page.evaluate(()=>{localStorage.setItem('sb.theme','dark');applyTheme('dark')});
   await page.locator('#themeToggle').click();
   assert.equal(await page.locator('html').getAttribute('data-theme'),'light','light theme toggle '+profile+' '+width);
   g=await geometry();
   assert.ok(g.document<=width,'light theme overflow '+profile+' '+width);
   assert.ok(g.theme.right<=width+1,'light theme button overflow '+profile+' '+width);
   console.log('PASS',profile,width,'header='+Math.round(g.header.height)+'px','profile='+Math.round(g.profile.width)+'px','menu=hamburger');
   await page.close();
  }
 }finally{await browser.close();await new Promise(resolve=>server.close(resolve))}
})().catch(error=>{console.error(error);process.exit(1)});
