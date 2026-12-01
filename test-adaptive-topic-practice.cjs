'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const c=vm.createContext({db:{h:[],reviewSchedule:{},examStudio:{history:[]}},window:{},document:{addEventListener(){}},submitAnswer(){},checkLesson(){},review(){},examReview(){},progress(){return ''},persist(){},resume(){},modal(html){c.html=html},btn:(label,action)=>'<button>'+label+'</button>',esc:String,crypto:{randomUUID:()=>crypto.randomUUID()},practiceBooks:{},grammarPractice:[],units:[],skills:['Speaking','Listening','Writing','Reading','Grammar']});
c.window=c;
for(const f of ['exam-reading-academic.js','exam-reading-data.js','exam-listening-data.js','exam-listening-extra.js','exam-listening-init.js','exam-writing-data.js','exam-speaking-data.js','exam-history-data.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const runner=fs.readFileSync('exam-studio.js','utf8');vm.runInContext(runner.slice(0,runner.indexOf('function examCounts')),c);
vm.runInContext(fs.readFileSync('learning.js','utf8'),c);
let cases=0;
for(const [skill,types] of [[3,['Complete the Words','Read in Daily Life','Read an Academic Passage']],[1,['Listen and Choose a Response','Listen to a Conversation','Listen to an Announcement','Listen to an Academic Talk']],[2,['Build a Sentence']]])for(const type of types){
 const key='exam:'+skill+':'+type;
 const candidates=c.adaptivePracticeCandidates(key);
 assert.ok(candidates.length>=20,key);
 const distinct=[];for(const q of candidates)if(!distinct.some(x=>x.source===q.source)){distinct.push(q);if(distinct.length===3)break}
 assert.equal(distinct.length,3,key);
 const rows=correct=>distinct.map(item=>({item,skill,result:{correct}}));
 const low=c.adaptivePracticePlan(key,rows(false)),high=c.adaptivePracticePlan(key,rows(true)),unknown=c.adaptivePracticePlan(key,rows(null));
 assert.equal(low.evidence.band,'foundation');assert.equal(high.evidence.band,'challenge');assert.equal(unknown.evidence.band,'mixed');
 for(const plan of [low,high,unknown]){
  assert.equal(plan.items.length,5);assert.equal(new Set(plan.items.map(x=>x.source)).size,5);
  assert.ok(plan.items.every(x=>x.skill===skill&&x.examReviewType===type&&x.model&&!distinct.some(y=>y.source===x.source)));
 }
 assert.ok(high.items.reduce((n,x)=>n+x.adaptiveLoad,0)>low.items.reduce((n,x)=>n+x.adaptiveLoad,0),key);
 assert.equal(c.adaptivePracticeEvidence(key,Array.from({length:50},()=>rows(false)[0])).band,'mixed');
 assert.equal(c.adaptivePracticeEvidence(key,rows(false).concat(rows(true))).band,'challenge');
 cases++;
}
const key='exam:3:Read in Daily Life',items=c.adaptivePracticeCandidates(key),used=items.slice(0,3);
c.db.h=used.map(q=>({q,correct:false,issues:[]}));
const plan=c.adaptivePracticePlan(key);assert.ok(plan.items.length);
c.startAdaptiveTopic(key);assert.equal(c.db.draft.adaptivePractice.topicKey,key);assert.equal(c.db.draft.items.length,5);assert.match(c.html,/Новые задания/);
const draft=c.db.draft;c.startAdaptiveTopic('exam:3:Complete the Words');assert.equal(c.db.draft,draft);
c.db.draft=null;c.db.examStudio.active={id:'active'};c.startAdaptiveTopic(key);assert.equal(c.db.draft,null);
assert.deepEqual(JSON.parse(JSON.stringify(c.adaptivePracticePlan('invalid').items)),[]);
c.GrammarLessonEngine={config:id=>({id,title:'Synthetic grammar',level:'A2',items:['D','G','I','E'].flatMap(prefix=>Array.from({length:6},(_,i)=>({id:prefix+(i+1),prompt:'Question '+prefix+i,answer:'answer '+i})))})};
const gkey='grammar:A2-01',g=c.adaptivePracticeCandidates(gkey);
assert.equal(g.length,24);
const gr=g.slice(0,3).map(item=>({item,skill:4,result:{correct:false}}));
const lowg=c.adaptivePracticePlan(gkey,gr),highg=c.adaptivePracticePlan(gkey,gr.map(x=>({...x,result:{correct:true}})));
assert.equal(lowg.evidence.band,'foundation');assert.equal(highg.evidence.band,'challenge');assert.ok(highg.items.every(x=>x.grammarItemId.startsWith('E')));
assert.equal(c.adaptivePracticeEvidence(gkey,gr.map(x=>({...x,skill:3}))).band,'mixed');
console.log('PASS grammar stage selection and separation of cross-skill evidence');
console.log('PASS '+cases+' task types; distinct objective evidence; lower/higher load; unseen source selection; no forced repeat; protected drafts.');
