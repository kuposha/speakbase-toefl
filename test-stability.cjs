'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=f=>fs.readFileSync(f,'utf8');
const section=(s,a,b)=>{const start=s.indexOf(a),end=s.indexOf(b,start+1);assert.ok(start>=0&&end>start,a);return s.slice(start,end)};
const clone=x=>JSON.parse(JSON.stringify(x));
const app=source('app.js'),course=source('course.js'),cloud=source('cloud.js');
let count=0;
function test(name,fn){fn();count++;console.log('PASS '+name)}
const ctx=vm.createContext({});
vm.runInContext(section(cloud,'function mergeProgress(','function mergeCandidate('),ctx);
const merge=(base,l,r)=>clone(ctx.mergeProgress(base,l,r));
const base={h:[{a:'old'}],draft:null,plans:{d1:[1],d2:[2]},vocabulary:[{id:'one',seen:0},{id:'two',seen:0}]};
test('different words and plan dates merge without discarding history',()=>{let l=clone(base),r=clone(base);l.plans.d1=[3];r.plans.d2=[4];l.vocabulary[0].seen=1;r.vocabulary[1].seen=2;const m=merge(base,l,r);assert.deepEqual(m.conflicts,[]);assert.deepEqual(m.state.plans,{d1:[3],d2:[4]});assert.deepEqual(m.state.vocabulary.map(w=>w.seen),[1,2]);assert.deepEqual(m.state.h,base.h)});
test('same word conflict is not silently resolved',()=>{let l=clone(base),r=clone(base);l.vocabulary[0].seen=1;r.vocabulary[0].seen=2;assert.deepEqual(merge(base,l,r).conflicts,['Словарь.one'])});
test('same plan date conflict is not silently resolved',()=>{let l=clone(base),r=clone(base);l.plans.d1=[3];r.plans.d1=[4];assert.deepEqual(merge(base,l,r).conflicts,['План.d1'])});
test('attempt references and history are atomic, never reindexed',()=>{let l=clone(base),r=clone(base);l.h.push({a:'new'});r.draft={answers:[0]};assert.deepEqual(merge(base,l,r).conflicts,['История, уроки и черновики'])});
test('history from one side plus word change on other side is safe',()=>{let l=clone(base),r=clone(base);l.h.push({a:'new'});r.vocabulary[0].seen=2;const m=merge(base,l,r);assert.deepEqual(m.conflicts,[]);assert.equal(m.state.h.length,2);assert.equal(m.state.vocabulary[0].seen,2)});
test('deletion on one side and independent addition on another',()=>{let l=clone(base),r=clone(base);delete l.plans.d1;r.plans.d3=[5];const m=merge(base,l,r);assert.deepEqual(m.conflicts,[]);assert.deepEqual(m.state.plans,{d2:[2],d3:[5]})});
test('identical edits do not conflict',()=>{let l=clone(base),r=clone(base);l.vocabulary[0].seen=r.vocabulary[0].seen=2;assert.deepEqual(merge(base,l,r).conflicts,[])});
test('invalid vocabulary identities fall back to atomic conflict',()=>{let l=clone(base),r=clone(base);l.vocabulary.push({id:'one',seen:3});r.vocabulary[0].seen=4;assert.deepEqual(merge(base,l,r).conflicts,['Словарь'])});
test('preserve vocabulary order when ids are numeric',()=>{const b={...base,vocabulary:[{id:20},{id:10}]};let l=clone(b),r=clone(b);r.vocabulary.push({id:5});assert.deepEqual(merge(b,l,r).state.vocabulary.map(w=>w.id),[20,10,5])});
test('independent material additions and edits merge with existing file IDs',()=>{const b={...base,materials:[{id:'one',title:'old',file:'private-file'}]};const l=clone(b),r=clone(b);l.materials[0].title='updated';r.materials.push({id:'two',title:'new',note:'my note'});const m=merge(b,l,r);assert.deepEqual(m.conflicts,[]);assert.deepEqual(m.state.materials,[{id:'one',title:'updated',file:'private-file'},{id:'two',title:'new',note:'my note'}]);});
test('material vs history can merge but same material edits require explicit choice',()=>{const b={...base,materials:[{id:'one',title:'old'}]};const l=clone(b),r=clone(b);l.materials[0].title='left';r.h.push({a:'new'});assert.deepEqual(merge(b,l,r).conflicts,[]);r.materials[0].title='right';assert.deepEqual(merge(b,l,r).conflicts,['Материалы.one']);});
test('legacy material metadata is atomic when ID is missing or duplicate',()=>{for(const rows of [[{title:'old'}],[{id:'one',title:'old'},{id:'one',title:'duplicate'}]]){const b={...base,materials:rows};const l=clone(b),r=clone(b);l.materials[0].title='left';r.materials[0].title='right';assert.deepEqual(merge(b,l,r).conflicts,['Материалы']);}});
// Actual final (not shadowed) practice entry points.
const lastSubmit=app.lastIndexOf('function submitAnswer(answer)');
const pctx=vm.createContext({db:{h:[]},q:null,clock:null,clearInterval(){},evaluate:()=>({correct:true,issues:[]}),crypto:require('node:crypto').webcrypto,dayKey:()=> '2026-11-28',persist(){},review(i){pctx.reviewed=i},showTask(d){pctx.shown=d},mockNext(){pctx.mockNextCalled=true},finishPracticeSet(){pctx.finished=true}});
vm.runInContext(section(app,'function practiceReviewIndex(','function speak(').split('function speak(')[0],pctx);
vm.runInContext(app.slice(lastSubmit,app.indexOf('\nfunction review(index)',lastSubmit)),pctx);
vm.runInContext(section(app,'function advancePractice()','function finishPracticeSet()'),pctx);
function setup(){pctx.db={h:[],draft:{multi:true,items:[{ask:'Q1'},{ask:'Q2'}],index:0,answers:[]}};pctx.db.draft.q=pctx.db.draft.items[0];pctx.q=pctx.db.draft.q;pctx.reviewed=null;pctx.shown=null;}
test('two submissions at same practice step create one history row',()=>{setup();pctx.submitAnswer('a');pctx.submitAnswer('b');assert.equal(pctx.db.h.length,1);assert.equal(pctx.db.h[0].a,'a');assert.ok(pctx.db.h[0].attemptId);assert.equal(pctx.reviewed,0)});
test('reload restores review, not input, and keeps next step correct',()=>{setup();pctx.submitAnswer('a');pctx.db=clone(pctx.db);pctx.resume();assert.equal(pctx.reviewed,0);assert.equal(pctx.shown,null);pctx.advancePractice();assert.equal(pctx.db.draft.index,1);assert.equal(pctx.shown.q.ask,'Q2');assert.equal(pctx.db.draft.lastAnswer,undefined);pctx.advancePractice();assert.equal(pctx.db.draft.index,1)});
test('single exercise cannot be submitted twice',()=>{setup();pctx.db.draft.multi=false;pctx.submitAnswer('a');pctx.submitAnswer('b');assert.equal(pctx.db.h.length,1);assert.equal(pctx.db.draft,null)});
test('stale question cannot write to another draft',()=>{setup();pctx.q={ask:'Stale'};pctx.submitAnswer('a');assert.equal(pctx.db.h.length,0)});
// Actual lesson guard; full evaluation requires the course runtime, guard returns before it.
const cctx=vm.createContext({courseState:()=>cctx.cs});vm.runInContext(section(course,'function checkLesson()','function advanceLesson()'),cctx);
test('already checked daily lesson cannot be resubmitted',()=>{cctx.cs={session:{pos:0,items:[{}],feedback:{ok:true},draft:'old'}};cctx.checkLesson();assert.equal(cctx.cs.session.feedback.ok,true)});
test('missing or completed daily lesson is harmless',()=>{cctx.cs={session:null};cctx.checkLesson();cctx.cs={session:{pos:1,items:[{}]}};cctx.checkLesson()});
console.log('PASS '+count+' stability scenarios (pure merge and actual guarded functions; no browser/network).');
