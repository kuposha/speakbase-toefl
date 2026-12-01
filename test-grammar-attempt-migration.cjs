'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const report=JSON.parse(fs.readFileSync(process.argv[2]||'grammar-contract-audit.json','utf8'));
let active={grammarLessons:{}},saves=0;
const ctx=vm.createContext({window:{},courseState:()=>active,persist:()=>saves++});
for(const f of ['grammar-lesson-engine.js','grammar-a1-02-ui.js','grammar-a1-05-ui.js','grammar-curriculum-bulk-data.js','grammar-curriculum-bulk-ui.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx);
const w=ctx.window,e=w.GrammarLessonEngine;
const actual=w.grammarBulkCurriculumIds.flatMap(id=>Array.from(e.assessmentChangedItems(id),item=>id+'/'+item));
assert.equal(actual.length,29);assert.deepEqual(Array.from(actual).sort(),report.changed.map(x=>x.lesson+'/'+x.item).sort());
const affected=new Set(report.changed.map(x=>x.lesson));
function config(id){return w.grammarPilotLessons[id]||e.config(id)}
function state(id){return id==='A1-01'?w.grammarPilotState(id):e.getState(id)}
for(const id of affected){
 const cfg=config(id),changed=Array.from(e.assessmentChangedItems(id)),answers={},drafts={};
 for(const item of cfg.items){answers[item.id]={value:'old '+item.id,ok:item.open?null:true,open:!!item.open};drafts[item.id]='draft '+item.id;}
 active.grammarLessons[id]={mode:'results',pos:cfg.items.length-1,contentVersion:cfg.contentVersion||'1.0-draft',answers,drafts};
 const before=saves,migrated=state(id);
 assert.equal(saves,before+1,id);
 assert.equal(migrated.mode,'theory',id);
 assert.equal(migrated.pos,cfg.items.findIndex(x=>changed.includes(x.id)),id);
 assert.deepEqual(Object.keys(migrated.answers).sort(),Array.from(cfg.items.filter(x=>!changed.includes(x.id)),x=>x.id).sort(),id);
 assert.deepEqual(Object.keys(migrated.drafts).sort(),Object.keys(migrated.answers).sort());
 const archive=migrated.previousAssessmentRevisions;
 assert.equal(archive.length,1);assert.deepEqual(Object.keys(archive[0].answers).sort(),changed.slice().sort());
 assert.deepEqual(Object.keys(archive[0].drafts).sort(),changed.slice().sort());
 for(const key of changed){assert.equal(archive[0].answers[key].value,'old '+key);assert.equal(archive[0].drafts[key],'draft '+key);}
 for(const item of cfg.items.filter(x=>x.open)){assert.equal(migrated.answers[item.id].value,'old '+item.id);assert.equal(migrated.answers[item.id].ok,null);}
 state(id);assert.equal(saves,before+1);assert.equal(archive.length,1);
}
const savedProfile=JSON.parse(JSON.stringify(active));
active={grammarLessons:{}};
const cfg=config('B2-04'),item=cfg.items.find(x=>x.id==='E3');
assert(e.record(cfg.id,item.id,item.answer,true,'daily',item.prompt));
assert.equal(state(cfg.id).answers.E3.value,'are expected to');
assert.equal(state(cfg.id).previousAssessmentRevisions,undefined);
assert.equal(state(cfg.id).assessmentRevision,'2026-12-01-contract-v1');
const fresh=JSON.parse(JSON.stringify(active));active=savedProfile;
assert.equal(state(cfg.id).answers.E3,undefined);assert.equal(state(cfg.id).previousAssessmentRevisions.length,1);
assert(e.record(cfg.id,item.id,item.answer,true,'daily',item.prompt));assert.equal(state(cfg.id).answers.E3.ok,true);
active=fresh;assert.equal(state(cfg.id).answers.E3.value,'are expected to');assert.equal(state(cfg.id).previousAssessmentRevisions,undefined);
const unmodified=config('B2-02');active.grammarLessons['B2-02']={contentVersion:unmodified.contentVersion,mode:'results',pos:24,answers:{D1:{value:'old unchanged',ok:true}},drafts:{}};
assert.equal(state('B2-02').answers.D1.value,'old unchanged');assert.equal(state('B2-02').mode,'results');
console.log('PASS 29 changed items across '+affected.size+' lessons: exact audit mapping, preserved open/unchanged answers, archive once, reload, two isolated profiles, new answer retained.');
// Run actual learning/retry and daily submission functions with an old same-prompt key.
let mirrors=0,retries=0,modals=0;
const now={id:'B2-04',items:[{id:'E3',prompt:'The new figures ___ show a modest rise.',answer:'are expected to',accepted:['are expected to'],options:['is expected that','are expected to','expect to']}]};
const c=vm.createContext({db:{h:[],reviewSchedule:{},examStudio:{history:[]}},window:{},document:{addEventListener(){}},submitAnswer(){},checkLesson(){},review(){},retry(){retries++},examReview(){},progress(){return ''},persist(){},resume(){},modal(){modals++},btn:String,esc:String,practiceBooks:{},grammarPractice:[],units:[],skills:['Speaking','Listening','Writing','Reading','Grammar'],crypto:{randomUUID:()=> 'synthetic'},dayKey:()=> '2026-12-01',lessonScreen(){},lessonNorm:String});
c.window=c;c.GrammarLessonEngine={config:id=>id===now.id?now:null,record(){mirrors++}};
vm.runInContext(fs.readFileSync('learning.js','utf8'),c);
const stale={stage:1,title:'old',grammarId:'B2-04',grammarItemId:'E3',ask:now.items[0].prompt,model:'is expected to',accepted:['is expected to'],choices:['is expected that','is expected to','expect to'],exact:true,tip:'old explanation'};
const current={...stale,model:now.items[0].answer,accepted:now.items[0].accepted,choices:now.items[0].options};
const daily={weak:[],session:{items:[stale],pos:0,draft:stale.model,answers:[]}};
c.courseState=()=>daily;
const course=fs.readFileSync('course.js','utf8');vm.runInContext(course.slice(course.indexOf('function checkLesson(){'),course.indexOf('function advanceLesson(){')),c);
c.checkLesson();assert.equal(c.db.h.length,1);assert.equal(c.db.h[0].assessmentObsolete,true);assert.equal(c.db.h[0].correct,true);assert.match(c.db.h[0].advice,/Задание изменилось/);assert.equal(mirrors,0);assert.equal(daily.weak.length,0);assert.equal(c.learningInsights().skills[4].objectiveCount,0);
c.retry(0);assert.equal(modals,1);assert.equal(retries,0);
daily.session={items:[current],pos:0,draft:current.model,answers:[]};c.checkLesson();assert.equal(c.db.h.length,2);assert.equal(c.db.h[1].assessmentObsolete,undefined);assert.equal(mirrors,1);c.retry(1);assert.equal(retries,1);
console.log('PASS saved daily legacy item remains historical, no current mirror, no stale retry, new contract still accepted.');
