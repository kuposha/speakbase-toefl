'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c=vm.createContext({});
for(const n of ['exam-reading-academic','exam-reading-data','exam-listening-data','exam-listening-extra','exam-listening-init','exam-writing-data','exam-speaking-data','exam-history-data'])vm.runInContext(fs.readFileSync(n+'.js','utf8'),c);
const runner=fs.readFileSync('exam-studio.js','utf8');vm.runInContext(runner.slice(0,runner.indexOf('function examCounts')),c);
vm.runInContext(runner.slice(runner.indexOf('function examWritingStage('),runner.indexOf('function examInput(')),c);
vm.runInContext(runner.slice(runner.indexOf('function examKey('),runner.indexOf('async function examAdvance(')),c);
const summary=JSON.parse(vm.runInContext(`(()=>{
const ok=(b,m)=>{if(!b)throw Error(m)};
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
let routes=0,restores=0,wrongRoutes=0,history=0,fixed=0,keys=0,open=0;
const usage=[Array(24).fill(0),Array(24).fill(0)];
for(let f=0;f<24;f++)for(const s of [0,1,2,3]){
 const version=examCombinedBankVersion,make=()=>({bankVersion:version,runnerVersion:35,form:f,sections:[s],section:0,pos:0,answers:{},draft:'',audioId:null,phraseDraft:null});
 const base=examCombinedItems(f,s);ok(base.length===examSections[s].size,'fixed counts');ok(same(examAttemptItems(make(),s),base),'fixed bank');fixed++;
 if(s<2){
  const n=examRouterSize(s);
  for(const band of ['lower','upper']){
   const a={...make(),runnerVersion:36};const right=Math.ceil(n*.7)-(band==='lower'?1:0);
   for(let p=0;p<right;p++)a.answers[examKey(s,p)]={correct:true};
   ok(examAttemptItems(a,s).length===n,'router length');const route=examAdaptiveSelect(a,s),m=examCombinedAdaptiveMap[s][band][f];
   ok(route.version==='speakbase-adaptive-2'&&route.band===band&&route.form===m.form&&route.load===m.load&&route.right===right,'route mapping');
   usage[s][route.form]++;
   const expected=base.slice(0,n).concat(examCombinedItems(route.form,s).slice(n));
   ok(same(examAttemptItems(a,s),expected),'route items');routes++;
   const saved=JSON.parse(JSON.stringify(a));ok(same(examAdaptiveSelect(saved,s),route)&&same(examAttemptItems(saved,s),expected),'restore');restores++;
   const bad={...saved,adaptiveRoutes:{[s]:{...route,version:'speakbase-adaptive-1'}}};let refused=false;try{examAttemptItems(bad,s)}catch(e){refused=e.code==='EXAM_BANK_UNAVAILABLE'}ok(refused,'wrong version');wrongRoutes++;
   const legacy={...make(),bankVersion:examBankVersion,runnerVersion:32};for(let p=0;p<right;p++)legacy.answers[examKey(s,p)]={correct:true};const prev=examAdaptiveSelect(legacy,s);ok(prev.version==='speakbase-adaptive-1','historical algorithm');ok(same(examAttemptItems(JSON.parse(JSON.stringify(legacy)),s),examAttemptItems(legacy,s)),'historical route');history++;
  }
 }else for(let p=0;p<base.length;p++){
  const a=make();a.pos=p;const item=base[p];
  if(item.phraseLayout){for(const key of new Set(examPhraseKeys(item).map(examPhraseLayout.norm))){a.phraseDraft=examPhraseLayout.solve(item.phraseLayout,key);examSaveDraft(a);ok(a.answers[examKey(s,p)].correct,'phrase scoring');keys++;}}
  else {a.draft='Synthetic open response';examSaveDraft(a);ok(a.answers[examKey(s,p)].correct===null,'open');open++;}
 }
}
ok(usage.every(u=>u.every(x=>x===2)),'all 24 tails exactly twice');
return JSON.stringify({fixed,routes,restores,wrongRoutes,history,keys,open,usage,releaseApproved:false});
})()`,c));
assert.equal(summary.fixed,96);assert.equal(summary.routes,96);assert.equal(summary.keys,409);assert.equal(summary.open,312);console.log(JSON.stringify(summary,null,2));
