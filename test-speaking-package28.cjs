'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c=vm.createContext({});
for(const f of ['exam-reading-academic.js','exam-reading-data.js','exam-listening-data.js','exam-listening-extra.js','exam-listening-init.js','exam-writing-data.js','exam-speaking-data.js','exam-history-data.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const runner=fs.readFileSync('exam-studio.js','utf8');vm.runInContext(runner.slice(0,runner.indexOf('function examCounts')),c);
vm.runInContext(runner.slice(runner.indexOf('function examKey('),runner.indexOf('async function examAdvance(')),c);
vm.runInContext(runner.slice(runner.indexOf('function examReview(i)'),runner.indexOf('async function examReviewAudio(')),c);
const get=s=>JSON.parse(vm.runInContext('JSON.stringify('+s+')',c));
const samples=new Set(),focus=new Set(),audio=new Set();let repeats=0,interviews=0;
c.esc=v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');c.btn=()=>'';c.modal=s=>c.html=s;c.examStudioState=()=>({history:[c.attempt]});
for(let f=0;f<24;f++){
 const old=get(`examAttemptItems({form:${f},bankVersion:'20261128-listening26'},3)`),current=get(`examAttemptItems({form:${f},bankVersion:'20261128-speaking28'},3)`);
 assert.equal(current.length,11);
 for(let s=0;s<3;s++)assert.deepEqual(get(`examItems(${f},${s})`),get(`examAttemptItems({form:${f},bankVersion:'20261128-listening26'},${s})`));
 for(let p=0;p<11;p++){
  const a=old[p],b=current[p];assert.equal(a.source,b.source);assert.equal(a.audio,b.audio);assert.equal(a.ask,b.ask);assert.equal(a.type,b.type);assert.notEqual(a.why,b.why);assert.equal(b.answer,undefined);assert.equal(b.acceptedAnswers,undefined);assert.ok(b.why.includes('ETS'));audio.add(b.audio);
  if(p<7){assert.equal(b.sampleAnswer,undefined);assert.ok(b.why.includes(b.source.trim().split(/\s+/).slice(-4).join(' ')));repeats++;}
  else{assert.ok(b.sampleAnswer.split(/\s+/).length>=25&&b.sampleAnswer.split(/\s+/).length<=65);assert.ok(!samples.has(b.sampleAnswer));samples.add(b.sampleAnswer);assert.ok(!focus.has(b.why));focus.add(b.why);interviews++;}
  c.attempt={form:f,bankVersion:'20261128-speaking28',sections:[3],section:0,pos:p,draft:b.sampleAnswer||b.source,audioId:null,answers:{}};vm.runInContext('examSaveDraft(attempt)',c);assert.equal(c.attempt.answers['3-'+p].correct,null);
 }
 c.attempt={form:f,title:'Synthetic review',bankVersion:'20261128-speaking28',sections:[3],answers:{}};vm.runInContext('examReview(0)',c);assert.equal((c.html.match(/Пример ответа \(один из возможных\)/g)||[]).length,4);for(const q of current.slice(7))assert.ok(c.html.includes(c.esc(q.sampleAnswer)));
 c.attempt.bankVersion='20261128-listening26';vm.runInContext('examReview(0)',c);assert.ok(!c.html.includes('Пример ответа (один из возможных)'));
}
assert.equal(audio.size,264);assert.equal(repeats,168);assert.equal(interviews,96);
assert.ok(!runner.slice(runner.indexOf('function examShow('),runner.indexOf('function examSpeak(')).includes('sampleAnswer'));
console.log('PASS 168 repeat review cues, 96 unique interview samples and task-specific guidance, 264 ungraded open answers and unchanged audio paths/text, 24 new and 24 historical review renders (VM), 72 untouched non-Speaking sections. Real audio/model accuracy not tested.');
