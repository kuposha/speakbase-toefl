'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const c=vm.createContext({});
for(const n of ['exam-reading-academic','exam-reading-data','exam-listening-data','exam-listening-extra','exam-listening-init','exam-writing-data','exam-speaking-data','exam-history-data'])vm.runInContext(fs.readFileSync(n+'.js','utf8'),c);
const runner=fs.readFileSync('exam-studio.js','utf8');
vm.runInContext(runner.slice(0,runner.indexOf('function examCounts')),c);
vm.runInContext(runner.slice(runner.indexOf('function examWritingStage('),runner.indexOf('function examInput(')),c);
vm.runInContext(runner.slice(runner.indexOf('function examKey('),runner.indexOf('async function examAdvance(')),c);
const read=path=>JSON.parse(fs.readFileSync(path,'utf8'));
const actual=JSON.parse(vm.runInContext('JSON.stringify(examPhraseFullRows)',c));
assert.deepEqual(actual,read('qa/sentence-phrase-final/candidate.json'));
const rows=fs.readFileSync('qa/writing-speaking-final/items.jsonl','utf8').trim().split('\n').map(JSON.parse);
assert.deepEqual(JSON.parse(vm.runInContext('JSON.stringify(examPhraseFullPatches)',c)),Object.fromEntries(rows.filter(x=>Object.keys(x.changes).length).map(x=>[x.id,x.changes])));
const result=JSON.parse(vm.runInContext(`(()=>{
 const ok=(v,m)=>{if(!v)throw Error(m)};
 const make=(f,p)=>({bankVersion:examPhraseFullBankVersion,runnerVersion:34,form:f,sections:[2],section:0,pos:p,answers:{},draft:'',audioId:null,phraseDraft:null});
 let strings=0,distinct=0,wrong=0,partial=0,restore=0,open=0,unchangedRL=0,speaking=0;
 for(let f=0;f<24;f++){
  const items=examAttemptItems(make(f,0),2);
  ok(items.length===12,'writing length');
  for(let p=0;p<10;p++){
   const item=items[p],l=item.phraseLayout,keys=examPhraseKeys(item);
   strings+=keys.length;
   for(const key of new Set(keys.map(examPhraseLayout.norm))){
    const a=make(f,p);a.phraseDraft=examPhraseLayout.solve(l,key);ok(a.phraseDraft,'constructible '+l.id);a.draft='injected wrong text';
    examSaveDraft(a);const r=a.answers['2-'+p];ok(r.correct&&r.text!=='injected wrong text','trusted state only');
    const copy=JSON.parse(JSON.stringify(a));examSaveDraft(copy);ok(JSON.stringify(copy.answers)===JSON.stringify(a.answers),'restore');restore++;
    const extra=l.tiles.find(t=>!r.phraseState.slots.includes(t.id));ok(extra,'surplus');
    for(let i=0;i<r.phraseState.slots.length;i++){
     a.phraseDraft=examPhraseLayout.remove(l,r.phraseState,i);examSaveDraft(a);ok(!a.answers['2-'+p].correct,'partial');partial++;
     a.phraseDraft=examPhraseLayout.place(l,a.phraseDraft,extra.id,i);examSaveDraft(a);ok(!a.answers['2-'+p].correct,'surplus');wrong++;
    }
    a.phraseDraft=examPhraseLayout.state(l);examSaveDraft(a);ok(!a.answers['2-'+p],'clear');distinct++;
   }
  }
  for(const p of [10,11]){const a=make(f,p);a.draft='Synthetic open answer.';examSaveDraft(a);ok(a.answers['2-'+p].correct===null,'open writing');open++;}
  const full={...make(f,0),sections:[0,1,2,3]};
  for(const section of [0,1]){ok(JSON.stringify(examAttemptItems(full,section))===JSON.stringify(examVersionedItems(examBankVersion,f,section)),'RL unchanged');unchangedRL++;}
  const a={...make(f,0),sections:[3]},sp=examAttemptItems(a,3);ok(sp.length===11,'Speaking length');for(let p=0;p<11;p++){a.pos=p;a.draft='Synthetic answer.';examSaveDraft(a);ok(a.answers['3-'+p].correct===null,'open speaking');speaking++;}
  for(const change of [{runnerVersion:33},{runnerVersion:31},{bankVersion:examBankVersion},{sections:[0]},{form:24}]){let bad=false;try{examAttemptItems({...make(f,0),...change},2)}catch(e){bad=e.code==='EXAM_BANK_UNAVAILABLE'}ok(bad,'unsupported');}
 }
 // Original pilot stays byte-identical and has its original 18 key strings.
 const pilot=examVersionedItems(examPhrasePilotBankVersion,0,2);ok(pilot.slice(0,10).reduce((n,x)=>n+examPhraseKeys(x).length,0)===18,'pilot preserved');
 const a={...make(0,0),sections:[0,1,2,3]};ok(examClozeGroup(a,examAttemptItems(a,0)).items.length===10,'full cloze');a.section=3;ok(examResponseSeconds(a)===8,'full speaking timer');
 ok(examBankVersion==='20261128-speaking29','active bank unchanged');
 return JSON.stringify({forms:24,items:240,strings,distinct,wrong,partial,restore,openWriting:open,openSpeaking:speaking,unchangedRL,activationAllowed:false});
})()`,c));
assert.equal(result.strings,514);assert.equal(result.distinct,409);assert.equal(result.openWriting,48);assert.equal(result.openSpeaking,264);console.log(JSON.stringify(result,null,2));
