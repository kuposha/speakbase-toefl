'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{chromium}=require('playwright-core'),{start}=require('../../scripts/qa-preview.cjs'),{generateGrammarEngine}=require('../../scripts/staging-cloud-entry.cjs');
(async()=>{
 const server=start(0);await new Promise(ok=>server.once('listening',ok));const origin='http://127.0.0.1:'+server.address().port,browser=await chromium.launch();
 const errors=[];
 try{
  const page=await browser.newPage({viewport:{width:390,height:900}});page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',r=>{if(!r.request().url().startsWith(origin+'/'))return r.abort();if(new URL(r.request().url()).pathname==='/grammar-lesson-engine.js')return r.fulfill({contentType:'text/javascript',body:generateGrammarEngine()});return r.continue()});
  await page.goto(origin);await page.locator('main:not([inert])').waitFor({state:'attached'});
  for(const name of ['reviewed-content.cjs','admin-studio.cjs'])await page.addScriptTag({content:fs.readFileSync(path.join(__dirname,name),'utf8')});
  const evidence=await page.evaluate(async()=>{
   const ids=grammarBulkCurriculumIds.filter(id=>SpeakBaseReviewedContent.grammarTheory(dailyGrammarConfig(id)));
   if(!ids.length)throw Error('No editable Markdown grammar lessons');
   const id=ids[0],config=dailyGrammarConfig(id),items=JSON.stringify(config.items),originalMarkdown=config.markdown;
   const catalog=SpeakBaseAdminStudio.actualCatalog({ids:grammarBulkCurriculumIds,grammar:dailyGrammarConfig,exam:examItems});
   const base=await catalog.read('grammar',id),original=base.fields.theory;
   const old={grammarId:id,answers:[]};captureLessonTheory(old);const originalHTML=old.theorySnapshot;
   const proposal=original+'\n\n### Synthetic review marker\nThis isolated fixture preserves exercises.\n';
   const draft={id:'synthetic-grammar-draft',kind:'grammar',target_key:id,field:'theory',base_revision:base.base_revision,original_text:original,proposed_text:proposal,reason:'Synthetic isolated theory test'};
   const bundle=await SpeakBaseReviewedContent.compile(catalog,[{draft,reviewed:true,reviewNote:'Verified source and unchanged keys'}]);
   const verified=await SpeakBaseReviewedContent.verify(catalog,bundle);
   SpeakBaseReviewedContent.installDaily({bundle:verified,engine:{capture:captureLessonTheory,setCapture:f=>captureLessonTheory=f,config:dailyGrammarConfig,getTheory:()=>GrammarLessonEngine.theory,setTheory:f=>GrammarLessonEngine.theory=f,render:(id,text,daily)=>GrammarLessonEngine.renderReviewedTheory(id,text,daily)}});
   const fresh={grammarId:id,answers:[]};captureLessonTheory(fresh);
   captureLessonTheory(old);
   const archive={lessonSnapshots:{}};fresh.id='synthetic-revised-lesson';fresh.lessonDate='2026-11-29';fresh.items=config.items;const archived=archiveCompletedLesson(archive,fresh);
   const restored=JSON.parse(JSON.stringify(fresh));
   window.SpeakBaseLibraryEditorial=SpeakBaseReviewedContent.library({bundle:verified,render:(id,text,daily)=>GrammarLessonEngine.renderReviewedTheory(id,text,daily)});
   const legacy={mode:'practice',answers:{synthetic:{ok:true}},drafts:{},pos:0,contentVersion:config.contentVersion||'1.0-draft'};
   courseState().grammarLessons??={};courseState().grammarLessons[id]=legacy;
   grammarLessonEngineTheory(id);const legacyProtected=!GrammarLessonEngine.view(id).includes('Synthetic review marker')&&legacy.answers.synthetic.ok;
   delete courseState().grammarLessons[id];
   grammarLessonEngineOpen(id);const libState=GrammarLessonEngine.getState(id),libMarker=GrammarLessonEngine.view(id).includes('Synthetic review marker');
   courseState().grammarLessons[id]=JSON.parse(JSON.stringify(libState));
   window.SpeakBaseLibraryEditorial=SpeakBaseReviewedContent.library({bundle:null,render:(id,text,daily)=>GrammarLessonEngine.renderReviewedTheory(id,text,daily)});
   const libRestored=GrammarLessonEngine.view(id).includes('Synthetic review marker');
   return {legacyProtected,libMarker,libRestored,count:ids.length,version:bundle.version,originalUnchanged:old.theorySnapshot===originalHTML,originalNoMarker:!originalHTML.includes('Synthetic review marker'),newMarker:fresh.theorySnapshot.includes('Synthetic review marker'),archivedMarker:archive.lessonSnapshots[archived].theory.includes('Synthetic review marker'),restoredMarker:sessionTheory(restored).includes('Synthetic review marker'),originalBank:config.markdown===originalMarkdown&&JSON.stringify(config.items)===items,originalRenderer:!dailyTheory(id).includes('Synthetic review marker'),release:fresh.editorialTheory.releaseId===bundle.releaseId};
  });
  assert.ok(evidence.count>0);
  assert.deepEqual({...evidence,count:0},{legacyProtected:true,libMarker:true,libRestored:true,count:0,version:2,originalUnchanged:true,originalNoMarker:true,newMarker:true,archivedMarker:true,restoredMarker:true,originalBank:true,originalRenderer:true,release:true});
  assert.deepEqual(errors,[]);
  console.log('PASS actual Markdown theory: '+evidence.count+' editable lessons; new snapshot, archived and restored HTML, old snapshot and original bank unchanged.');
 }finally{await browser.close();await new Promise(ok=>server.close(ok))}
})().catch(e=>{console.error(e);process.exitCode=1});
