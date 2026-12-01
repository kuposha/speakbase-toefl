'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{chromium}=require('playwright-core'),{start}=require('../../scripts/qa-preview.cjs');
(async()=>{
 const server=start(0);await new Promise(ok=>server.once('listening',ok));const origin='http://127.0.0.1:'+server.address().port,browser=await chromium.launch();
 const errors=[];
 try{
  const page=await browser.newPage({viewport:{width:390,height:900}});page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
  await page.goto(origin);await page.locator('main:not([inert])').waitFor({state:'attached'});
  for(const name of ['reviewed-content.cjs','admin-studio.cjs'])await page.addScriptTag({content:fs.readFileSync(path.join(__dirname,name),'utf8')});
  await page.addStyleTag({content:fs.readFileSync(path.join(__dirname,'first-run.css'),'utf8')});
  const old=await page.evaluate(async()=>{
   const catalog=SpeakBaseAdminStudio.actualCatalog({ids:grammarBulkCurriculumIds,grammar:dailyGrammarConfig,exam:examItems});
   const base=await catalog.read('exam','form-1-reading-1'),original=base.fields.explanation;
   const d={id:'synthetic-draft-1',kind:'exam',target_key:'form-1-reading-1',field:'explanation',base_revision:base.base_revision,original_text:original,proposed_text:'Synthetic reviewed explanation only',reason:'Synthetic explanation review'};
   window.qaEditorial={catalog,d};
   const root=document.createElement('div');root.id='editorial-fixture';document.body.append(root);document.querySelector('main').hidden=true;
   const access={status:async()=>({id:'synthetic-admin',role:'admin',access:'lifetime'}),listEditorialDrafts:async()=>[d]};
   window.editorialStudio=SpeakBaseAdminStudio.mount(root,{access,catalog,onExit:()=>{}});editorialStudio.open('release');
   return original;
  });
  const button=page.getByRole('button',{name:'Собрать проверенный кандидат'});await button.waitFor();
  await page.getByText('Сравнить исходный и предлагаемый текст',{exact:true}).click();
  assert.equal(await page.getByLabel('Исходное значение form-1-reading-1').inputValue(),old);
  assert.equal(await page.getByLabel('Предлагаемое значение form-1-reading-1').inputValue(),'Synthetic reviewed explanation only');
  assert.ok(await page.getByLabel('Задание form-1-reading-1',{exact:true}).inputValue());
  await button.click();await page.getByText('Выбери от 1 до 100 проверенных пояснений.').waitFor();
  await page.getByLabel('Методически проверено: form-1-reading-1').check();
  await page.getByLabel('Обоснование проверки form-1-reading-1').fill('Synthetic check of source and answer');
  const pending=page.waitForEvent('download');await button.click();const artifact=await pending;
  assert.equal(artifact.suggestedFilename(),'speakbase-reviewed-explanations.json');
  const bundle=JSON.parse(fs.readFileSync(await artifact.path(),'utf8'));assert.equal(bundle.publicationAuthorized,false);
  const evidence=await page.evaluate(async bundle=>{
   editorialStudio.dispose();document.querySelector('#editorial-fixture').remove();document.querySelector('main').hidden=false;
   const before=JSON.parse(JSON.stringify(examItems(0,0)[0]));
   const historical={form:0,bankVersion:examBankVersion,runnerVersion:31,sections:[0],answers:{'0-0':{correct:true}}};
   const frozen=JSON.stringify(historical);
   const engine={start:examStart,read:examAttemptItems,begin:examBeginSection,setStart:f=>examStart=f,setRead:f=>examAttemptItems=f,setBegin:f=>examBeginSection=f,active:()=>examStudioState().active,route:(a,s)=>({adaptive:examAdaptiveEnabled(a,s),routerSize:examRouterSize(s),route:examAdaptiveRoute(a,s)}),notice:m=>{throw Error(m)}};
   await SpeakBaseReviewedContent.install({catalog:qaEditorial.catalog,bundle,engine});
   examStart(0,0,false);
   const a=examStudioState().active;
   const revised=examAttemptItems(a,0)[0];
   const persisted=JSON.parse(JSON.stringify(a));
   return {before,revised,originalStill:examItems(0,0)[0],historic:examAttemptItems(historical,0)[0],historicUnchanged:JSON.stringify(historical)===frozen,restored:examAttemptItems(persisted,0)[0],release:a.editorialSnapshot.releaseId};
  },bundle);
  assert.equal(evidence.before.why,old);assert.equal(evidence.revised.why,'Synthetic reviewed explanation only');
  assert.deepEqual(evidence.revised,{...evidence.before,why:'Synthetic reviewed explanation only'});
  assert.deepEqual(evidence.originalStill,evidence.before);assert.deepEqual(evidence.historic,evidence.before);
  assert.equal(evidence.historicUnchanged,true);assert.deepEqual(evidence.restored,evidence.revised);assert.equal(evidence.release,bundle.releaseId);
  assert.deepEqual(errors,[]);
 }finally{await browser.close();await new Promise(ok=>server.close(ok))}
 console.log('PASS actual bank: review UI export, new attempt explanation applied, original items/answers/audio unchanged, historical attempt unchanged, serialized snapshot preserved');
})().catch(e=>{console.error(e);process.exitCode=1});
