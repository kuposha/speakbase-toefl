const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const c=vm.createContext({});
for(const f of ['exam-reading-academic.js','exam-reading-data.js','exam-listening-data.js','exam-listening-extra.js','exam-listening-init.js','exam-writing-data.js','exam-speaking-data.js','exam-history-data.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const runner=fs.readFileSync('exam-studio.js','utf8');vm.runInContext(runner.slice(0,runner.indexOf('function examCounts')),c);
vm.runInContext(runner.slice(runner.indexOf('function examWritingStage('),runner.indexOf('function examInput(')),c);
vm.runInContext(runner.slice(runner.indexOf('function examKey('),runner.indexOf('async function examAdvance(')),c);
let variants=0,anchored=0;
for(let f=0;f<24;f++)for(let p=0;p<10;p++){
 c.f=f;c.p=p;
 const result=vm.runInContext(`(()=>{const item=examItems(f,2)[p],plan=examSentencePlan(item);const keys=[].concat(item.acceptedAnswers||item.answer);let count=0;
 for(const key of keys){let words=key.trim().split(/\\s+/);if(plan.first)words.shift();if(plan.last)words.pop();const free=plan.available.slice(),slots=[];
 for(const word of words){const idx=free.findIndex(t=>examTileWord(t.word)===examTileWord(word));if(idx<0)throw Error('Missing tile '+word+' in '+f+'/'+p);slots.push(free.splice(idx,1)[0].id)}
 if(free.length)throw Error('Unused tile '+f+'/'+p);const draft=examSentenceText(plan,slots);const a={form:f,bankVersion:examBankVersion,sections:[2],section:0,pos:p,draft,audioId:null,answers:{}};examSaveDraft(a);if(!a.answers['2-'+p]?.correct)throw Error('Rejected tile answer: '+draft+' / '+key);count++}
 const blank=examSentenceState({sentenceTiles:[999,999]},plan);if(blank.some(x=>x!==null))throw Error('Invalid tile state');return {count,anchored:!!(plan.first||plan.last)}})()`,c);
 variants+=result.count;anchored+=Number(result.anchored);
}
assert.equal(vm.runInContext(`(()=>{const a={runnerVersion:30,sections:[2],section:0,pos:0};examSetDeadline(a,0);if(a.deadline!==360000)return false;a.pos=9;if(examWritingStage(a).end!==10)return false;a.pos=10;examSetDeadline(a,0);if(a.deadline!==420000)return false;a.pos=11;examSetDeadline(a,0);if(a.deadline!==600000)return false;delete a.runnerVersion;examSetDeadline(a,0);return a.deadline===1380000})()`,c),true);
assert.equal(vm.runInContext(`examWordCount("I'm using a well-known tool. 2026!")`,c),6);
assert.equal(vm.runInContext(`examWordCount('   ')`,c),0);
assert.equal(vm.runInContext(`(()=>{const a={runnerVersion:30,sections:[0,1,2,3],section:3,pos:0};const windows=Array.from({length:11},(_,pos)=>examResponseSeconds({...a,pos}));return JSON.stringify(windows)})()`,c),'[8,8,10,10,10,12,12,45,45,45,45]');
assert.equal(vm.runInContext(`examResponseSeconds({runnerVersion:30,sections:[3],section:0,pos:7})`,c),0);
console.log('PASS 240 tile layouts, '+variants+' accepted answers constructible and scored, '+anchored+' with fixed anchors; writing timers, legacy deadline and word count.');
