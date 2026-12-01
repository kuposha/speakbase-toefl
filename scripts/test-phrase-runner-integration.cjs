'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c=vm.createContext({});
for(const n of ['exam-reading-academic','exam-reading-data','exam-listening-data','exam-listening-extra','exam-listening-init','exam-writing-data','exam-speaking-data','exam-history-data'])vm.runInContext(fs.readFileSync(n+'.js','utf8'),c);
const runner=fs.readFileSync('exam-studio.js','utf8');
vm.runInContext(runner.slice(0,runner.indexOf('function examCounts')),c);
vm.runInContext(runner.slice(runner.indexOf('function examWritingStage('),runner.indexOf('function examInput(')),c);
vm.runInContext(runner.slice(runner.indexOf('function examKey('),runner.indexOf('async function examAdvance(')),c);
const result=vm.runInContext(`(()=>{
 const ok=(v,m)=>{if(!v)throw Error(m)};
 const make=pos=>({bankVersion:examPhrasePilotBankVersion,runnerVersion:33,form:0,sections:[2],section:0,pos,answers:{},draft:'',audioId:null,phraseDraft:null});
 const items=examAttemptItems(make(0),2);ok(items.length===12,'section count');let variants=0,partial=0,wrong=0;
 for(let p=0;p<10;p++){
  const item=items[p],l=item.phraseLayout,keys=examPhraseKeys(item);
  for(const key of keys){
   const a=make(p);a.phraseDraft=examPhraseLayout.solve(l,key);ok(a.phraseDraft,'constructible '+p);a.draft='injected wrong text';
   examSaveDraft(a);const r=a.answers['2-'+p];ok(r.correct&&r.text!=='injected wrong text','trusted tile state only');
   const copy=JSON.parse(JSON.stringify(a));examSaveDraft(copy);ok(JSON.stringify(copy.answers)===JSON.stringify(a.answers),'restore');
   const st=examPhraseLayout.remove(l,a.phraseDraft,0);a.phraseDraft=st;examSaveDraft(a);ok(a.answers['2-'+p].correct===false,'partial cannot pass');partial++;
   const extra=l.tiles.find(t=>!st.slots.includes(t.id)&&!r.phraseState.slots.includes(t.id));ok(extra,'extra tile');
   a.phraseDraft=examPhraseLayout.place(l,st,extra.id,0);examSaveDraft(a);ok(!a.answers['2-'+p].correct,'wrong tile');wrong++;
   a.phraseDraft=examPhraseLayout.state(l);examSaveDraft(a);ok(!a.answers['2-'+p],'clear answer');
   variants++;
  }
  const a=make(p);a.phraseDraft={layoutVersion:examPhraseLayout.VERSION,itemId:'other',slots:[]};let bad=false;try{examSaveDraft(a)}catch(e){bad=e.code==='EXAM_BANK_UNAVAILABLE'}ok(bad&&!Object.keys(a.answers).length,'invalid state is preserved not graded');
 }
 for(const change of [{form:1},{sections:[0,1,2,3]},{runnerVersion:31},{bankVersion:examBankVersion}]){
  let bad=false;try{examAttemptItems({...make(0),...change},2)}catch(e){bad=e.code==='EXAM_BANK_UNAVAILABLE'}ok(bad,'unsupported pilot');
 }
 for(const p of [10,11]){const a=make(p);a.draft='A synthetic open answer.';examSaveDraft(a);ok(a.answers['2-'+p].correct===null,'open answers not graded');}
 const a=make(0);examSetDeadline(a,0);ok(a.deadline===360000,'sentence timer');a.pos=10;examSetDeadline(a,0);ok(a.deadline===420000,'email timer');a.pos=11;examSetDeadline(a,0);ok(a.deadline===600000,'discussion timer');
 ok(examBankVersion==='20261128-speaking29','active bank unchanged');
 return JSON.stringify({variants,partial,wrong,items:items.length,activeBank:examBankVersion,activationAllowed:false});
})()`,c);
// The runtime retains the full original acceptedAnswers list, whereas the
// independent text register sometimes stores only the preferred model.
// Verify the precise original+reviewed count without dropping any alternate.
const expected=vm.runInContext("examPhrasePilotItems(0,2).slice(0,10).reduce((n,item)=>n+examPhraseKeys(item).length,0)",c);
assert.equal(expected,18);console.log(result);assert.equal(JSON.parse(result).variants,expected);
