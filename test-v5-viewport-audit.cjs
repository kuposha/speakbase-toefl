'use strict';
// Independent V5 viewport audit, not a visual comparison to the unavailable original prototype.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require('playwright-core'),{start}=require('./scripts/qa-preview.cjs');
(async()=>{
 const server=start(0);await new Promise((ok,fail)=>{server.once('listening',ok);server.once('error',fail)});
 const origin='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({executablePath:process.env.EDGE_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});
 const dir=process.env.QA_VISUAL_DIR||path.join(__dirname,'qa-visual-local');fs.mkdirSync(dir,{recursive:true});
 const findings=[],errors=[],states=[];
 try{
  for(const profile of ['marina','vladlen'])for(const width of [320,360,390,430,768,1024,1280,1440]){
   const page=await browser.newPage({viewport:{width,height:900}});
   page.on('pageerror',e=>errors.push({profile,width,error:e.message}));
   await page.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
   await page.addInitScript(p=>localStorage.setItem('sb.active',p),profile);
   try{
    await page.goto(origin);await page.waitForFunction(()=>document.querySelector('#nav button')&&!document.querySelector('main').inert);
    const routes=await page.locator('#nav button').count();assert.equal(routes,11);
    for(const theme of ['light','dark']){
     if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('#themeToggle').click();
     assert.equal(await page.locator('html').getAttribute('data-theme'),theme);
     for(let i=0;i<routes;i++){
      const toggle=page.locator('#mobileMenuToggle');if(await toggle.isVisible()&&await toggle.getAttribute('aria-expanded')!=='true')await toggle.click();
      const target=page.locator('#nav button[onclick="go('+i+')"]');await target.click();assert.equal(await target.getAttribute('aria-current'),'page');
      await page.evaluate(()=>document.fonts.ready);
      const g=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,heading:document.querySelector('#app h1,#app h2')?.textContent||'',theme:getComputedStyle(document.documentElement).getPropertyValue('--page').trim(),header:Math.round(document.querySelector('header').getBoundingClientRect().height),clipped:[...document.querySelectorAll('#app h1,#app h2,#app h3')].filter(e=>e.clientWidth>0&&e.scrollWidth>e.clientWidth+2).map(e=>e.textContent.slice(0,100))}));
      states.push({profile,width,theme,route:i,...g});if(g.scroll>width+1||!g.heading||g.clipped.length)findings.push({profile,width,theme,route:i,...g});
      if(profile==='marina'&&[390,1440].includes(width)&&[0,1,3,8,9].includes(i))await page.screenshot({path:path.join(dir,theme+'-'+width+'-route'+i+'.png'),fullPage:false});
     }
    }
   }catch(error){errors.push({profile,width,error:error.message})}finally{await page.close()}
  }
 }finally{await browser.close();await new Promise(ok=>server.close(ok));const report={states:states.length,expected:352,findings,errors,measurements:states};fs.writeFileSync(path.join(dir,'report.json'),JSON.stringify(report,null,2));console.log(JSON.stringify({states:states.length,findings,errors},null,2));if(findings.length||errors.length||states.length!==352)process.exitCode=1;}
})().catch(e=>{console.error(e);process.exitCode=1});
