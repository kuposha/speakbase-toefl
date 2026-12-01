'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto'),os=require('node:os'),path=require('node:path');
const {checkSpeakingAudio}=require('./scripts/check-speaking29-audio.cjs');
const c=vm.createContext({});
for(const f of ['exam-reading-academic.js','exam-reading-data.js','exam-listening-data.js','exam-listening-extra.js','exam-listening-init.js','exam-writing-data.js','exam-speaking-data.js','exam-history-data.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const runner=fs.readFileSync('exam-studio.js','utf8');vm.runInContext(runner.slice(0,runner.indexOf('function examCounts')),c);
vm.runInContext(runner.slice(runner.indexOf('function examKey('),runner.indexOf('async function examAdvance(')),c);
vm.runInContext(runner.slice(runner.indexOf('function examReview(i)'),runner.indexOf('async function examReviewAudio(')),c);
const get=s=>JSON.parse(vm.runInContext('JSON.stringify('+s+')',c));
const manifest=JSON.parse(fs.readFileSync('speaking29-audio-manifest.json','utf8'));
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const sources=new Set(),samples=new Set(),functions=new Set(),paths=new Set(),patterns=new Set();
const bands=[0,0,0,0];let repeat=0,interview=0;
c.esc=v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');c.btn=()=>'';c.modal=s=>c.html=s;c.examStudioState=()=>({history:[c.attempt]});
c.selfReviewMarkup=(source,record,key,item,result)=>{assert.equal(source,'exam');assert.equal(item.skill,0);assert.ok(result);return `<review key="${key}"></review>`};
for(let f=0;f<24;f++){
 const old=get(`examAttemptItems({form:${f},bankVersion:'20261128-speaking28'},3)`),current=get(`examItems(${f},3)`);
 assert.equal(current.length,11);
 for(let s=0;s<3;s++)assert.deepEqual(get(`examItems(${f},${s})`),get(`examAttemptItems({form:${f},bankVersion:'20261128-speaking28'},${s})`));
 const funcs=[];
 for(let p=0;p<11;p++){
  const a=old[p],b=current[p];assert.equal(a.ask,b.ask);assert.equal(a.type,b.type);assert.equal(b.answer,undefined);assert.equal(b.acceptedAnswers,undefined);
  assert.equal(b.speakingRubricVersion,'speaking-practice-2');assert.ok([1,2,3].includes(b.difficulty.band));bands[b.difficulty.band]++;assert.ok(!paths.has(b.audio));paths.add(b.audio);
  if(p<7){const {difficulty,speakingRubricVersion,...oldFields}=b;assert.deepEqual(oldFields,a);assert.equal(difficulty.wordCount,b.source.trim().split(/\s+/).length);repeat++;}
  else{
   assert.notEqual(a.source,b.source);assert.notEqual(a.audio,b.audio);assert.notEqual(a.sampleAnswer,b.sampleAnswer);assert.ok(b.source.endsWith('?')||b.source.endsWith('.'));assert.ok(b.sampleAnswer.split(/\s+/).length>=30&&b.sampleAnswer.split(/\s+/).length<=65);assert.ok(b.assessmentFocus.length>25);assert.ok(!sources.has(b.source));sources.add(b.source);assert.ok(!samples.has(b.sampleAnswer));samples.add(b.sampleAnswer);functions.add(b.interviewFunction);funcs.push(b.interviewFunction);
   const entry=manifest.items.find(x=>x.form===f+1&&x.position===p);assert.equal(entry.audio,b.audio);assert.equal(entry.source,b.source);assert.equal(entry.sourceSha256,sha(b.source));assert.equal(b.audio,`audio/exam-speaking-29/${f+1}-${p+1}.wav`);interview++;
  }
  c.attempt={form:f,bankVersion:'20261128-speaking29',sections:[3],section:0,pos:p,draft:b.sampleAnswer||b.source,audioId:null,answers:{}};vm.runInContext('examSaveDraft(attempt)',c);assert.equal(c.attempt.answers['3-'+p].correct,null);
 }
 patterns.add(funcs.join('|'));
 c.attempt={form:f,title:'Synthetic review',bankVersion:'20261128-speaking29',sections:[3],answers:Object.fromEntries(current.map((b,p)=>['3-'+p,{text:'Synthetic response',correct:null}]))};vm.runInContext('examReview(0)',c);
 assert.equal((c.html.match(/<review key=/g)||[]).length,11);assert.ok(c.html.includes('runExamSpeakingReviews(this,0)'));for(const q of current.slice(7))assert.ok(c.html.includes(c.esc(q.sampleAnswer)));
 c.attempt.answers={};vm.runInContext('examReview(0)',c);assert.ok(!c.html.includes('<review key='));assert.ok(!c.html.includes('runExamSpeakingReviews(this,0)'));
}
assert.equal(repeat,168);assert.equal(interview,96);assert.equal(paths.size,264);assert.equal(functions.size,7);assert.ok(patterns.size>=9);assert.equal(manifest.items.length,96);
assert.ok(!runner.slice(runner.indexOf('function examShow('),runner.indexOf('function examSpeak(')).includes('sampleAnswer'));
// Test publication guard with deliberately synthetic fixture bytes in a temporary directory, never released as audio.
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'sb29-audio-'));
try{
 fs.copyFileSync('speaking29-audio-manifest.json',path.join(dir,'speaking29-audio-manifest.json'));fs.copyFileSync('exam-speaking-data.js',path.join(dir,'exam-speaking-data.js'));
 assert.throws(()=>checkSpeakingAudio(dir),/audio missing/);
 fs.mkdirSync(path.join(dir,'audio','exam-speaking-29'),{recursive:true});
 const fake=Buffer.alloc(32044);fake.write('RIFF',0);fake.writeUInt32LE(fake.length-8,4);fake.write('WAVEfmt ',8);fake.writeUInt32LE(16,16);fake.writeUInt16LE(1,20);fake.writeUInt16LE(1,22);fake.writeUInt32LE(16000,24);fake.writeUInt32LE(32000,28);fake.writeUInt16LE(2,32);fake.writeUInt16LE(16,34);fake.write('data',36);fake.writeUInt32LE(32000,40);for(let n=0;n<16000;n++)fake.writeInt16LE(Math.round(1000*Math.sin(n/8)),44+n*2);
 const ledger={bankVersion:manifest.bankVersion,modelSha256:'a'.repeat(64),items:[]};
 for(const row of manifest.items){fs.writeFileSync(path.join(dir,row.audio),fake);ledger.items.push({audio:row.audio,sourceSha256:row.sourceSha256,audioSha256:sha(fake),seconds:1});}
 fs.writeFileSync(path.join(dir,'audio','exam-speaking-29','generation-log.json'),JSON.stringify(ledger));assert.equal(checkSpeakingAudio(dir),96);
 fs.appendFileSync(path.join(dir,manifest.items[0].audio),'stale');assert.throws(()=>checkSpeakingAudio(dir),/stale/);
}finally{fs.rmSync(dir,{recursive:true,force:true});}
console.log(`PASS ${repeat} preserved repetition texts, ${interview} new interviews, ${functions.size} functions, ${patterns.size} patterns, editorial bands ${bands.slice(1).join('/')}; 96 manifest identities, 264 ungraded saved answers, 24 actual review renders, 72 non-Speaking sections unchanged, missing/stale audio release preflight. Synthetic WAV fixture is not real speech.`);
