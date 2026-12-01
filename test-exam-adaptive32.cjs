'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c=vm.createContext({});
for(const f of ['exam-reading-academic.js','exam-reading-data.js','exam-listening-data.js','exam-listening-extra.js','exam-listening-init.js','exam-writing-data.js','exam-speaking-data.js','exam-history-data.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const runner=fs.readFileSync('exam-studio.js','utf8');vm.runInContext(runner.slice(0,runner.indexOf('function examCounts')),c);
vm.runInContext(runner.slice(runner.indexOf('function examWritingStage('),runner.indexOf('function examInput(')),c);
vm.runInContext(runner.slice(runner.indexOf('function examKey('),runner.indexOf('async function examAdvance(')),c);
const get=expression=>JSON.parse(vm.runInContext('JSON.stringify('+expression+')',c));
let checks=0;
for(let f=0;f<24;f++)for(const s of [0,1]){
 c.f=f;c.s=s;
 const r=get(`(()=>{const base=examItems(f,s),size=examRouterSize(s);
 const make=()=>({form:f,bankVersion:examBankVersion,runnerVersion:32,sections:[s],section:0,pos:0,answers:{},draft:''});
 const low=make(),high=make();for(let i=0;i<size;i++)high.answers[s+'-'+i]={correct:true};
 const start=examAttemptItems(low,s),lo=examAdaptiveSelect(low,s),hi=examAdaptiveSelect(high,s);
 const li=examAttemptItems(low,s),hiItems=examAttemptItems(high,s),copy=JSON.parse(JSON.stringify(high));
 const frozen=JSON.stringify(hiItems)===JSON.stringify(examAttemptItems(copy,s));high.answers={};const locked=examAdaptiveSelect(high,s).form===hi.form;
 const identity=(x,y)=>JSON.stringify(x)===JSON.stringify(y);
 const groups=items=>Object.fromEntries([...new Set(items.map(x=>x.type))].map(t=>[t,items.filter(x=>x.type===t).length]));
 const noOverlap=items=>!items.slice(size).some(x=>items.slice(0,size).some(y=>x.source===y.source||(x.audio&&x.audio===y.audio)));
 const before=make();examSetDeadline(before,0);examSetDeadline(low,0);examSetDeadline(high,0);
 return {start:start.length,low:lo.band,high:hi.band,lowLoad:lo.load,highLoad:hi.load,different:lo.form!==hi.form,frozen,locked,groups:identity(groups(li),groups(base))&&identity(groups(hiItems),groups(base)),prefix:identity(start,base.slice(0,size)),noOverlap:noOverlap(li)&&noOverlap(hiItems),fixed:identity(examAttemptItems({form:f,bankVersion:examBankVersion,runnerVersion:31},s),base),times:[before.deadline,low.deadline,high.deadline],corrupt:(()=>{try{examAttemptItems({...copy,adaptiveRoutes:{[s]:{...hi,version:'unknown'}}},s);return false}catch(e){return e.code==='EXAM_BANK_UNAVAILABLE'}})()};
 })()`);
 assert.equal(r.start,s===0?35:27);assert.equal(r.low,'lower');assert.equal(r.high,'upper');assert.ok(r.highLoad>r.lowLoad,JSON.stringify({f,s,r}));for(const k of ['different','frozen','locked','groups','prefix','noOverlap','fixed','corrupt'])assert.ok(r[k],JSON.stringify({f,s,k,r}));
 assert.deepEqual(r.times,(s===0?[21,9,9]:[18,7,11]).map(x=>x*60000));checks++;
}
console.log('PASS '+checks+' adaptive sections / 96 branches: distinct modules, frozen route, unchanged fixed bank, type balance, no reused sources, independent timers, corrupt routes rejected.');


// Simulate an actual future editorial bank switch in a separate VM. The
// active runtime still contains only the approved speaking29 content.
// Changed option wording leaves the editorial load metric unchanged:
// preserving the route load alone is NOT sufficient to preserve a history.
const next=vm.createContext({});
for(const f of ['exam-reading-academic.js','exam-reading-data.js','exam-listening-data.js','exam-listening-extra.js','exam-listening-init.js','exam-writing-data.js','exam-speaking-data.js','exam-history-data.js'])vm.runInContext(fs.readFileSync(f,'utf8'),next);
const prefix=runner.slice(0,runner.indexOf('function examCounts'));
const switched=prefix
 .replace('const examBankVersion=examSpeaking29BankVersion;', "const examBankVersion='qa-editorial-next';")
 .replace('[examSpeaking29BankVersion]:examSpeaking29Items', "[examSpeaking29BankVersion]:examSpeaking29Items,\n 'qa-editorial-next':(form,s)=>examSpeaking29Items(form,s).map(item=>item.options?{...item,options:item.options.map(x=>x===item.answer?x:'QA revised: '+x)}:item)");
assert.notEqual(switched,prefix);
vm.runInContext(switched,next);
const evalNext=expression=>JSON.parse(vm.runInContext('JSON.stringify('+expression+')',next));
let historyChecks=0,adaptiveChecks=0;
for(let f=0;f<24;f++){
 for(let s=0;s<4;s++){
  const original=get('examAttemptItems({form:'+f+',bankVersion:"20261128-speaking29"},'+s+')');
  assert.deepEqual(evalNext('examAttemptItems({form:'+f+',bankVersion:"20261128-speaking29",runnerVersion:31},'+s+')'),original);
  const updated=evalNext('examAttemptItems({form:'+f+',bankVersion:examBankVersion,runnerVersion:31},'+s+')');
  assert.equal(updated.length,original.length);
  for(let i=0;i<original.length;i++){const old=original[i];if(old.options){assert.deepEqual(updated[i],{...old,options:old.options.map(x=>x===old.answer?x:'QA revised: '+x)});}else assert.deepEqual(updated[i],old);}
  historyChecks++;
 }
 for(const s of [0,1])for(const upper of [false,true]){
  const oldAttempt={form:f,bankVersion:'20261128-speaking29',runnerVersion:32,answers:{},sections:[s],section:0,pos:0};
  if(upper)for(let i=0;i<(s===0?35:27);i++)oldAttempt.answers[s+'-'+i]={correct:true};
  const json=JSON.stringify(oldAttempt),oldRoute=get('(()=>{const a='+json+';return {route:examAdaptiveSelect(a,'+s+'),items:examAttemptItems(a,'+s+'),attempt:a}})()');
  // Resume before module selection using the old bank, and resume after
  // selection with a serialized frozen route and original answer strings.
  assert.deepEqual(evalNext('examAttemptItems('+json+','+s+')'),get('examAttemptItems('+json+','+s+')'));
  const selected=evalNext('(()=>{const a='+json+';return {route:examAdaptiveSelect(a,'+s+'),items:examAttemptItems(a,'+s+')}})()');
  assert.deepEqual(selected.route,oldRoute.route);assert.deepEqual(selected.items,oldRoute.items);
  const saved=JSON.stringify(oldRoute.attempt);
  assert.deepEqual(evalNext('examAttemptItems('+saved+','+s+')'),oldRoute.items);
  const newAttempt={...oldAttempt,bankVersion:'qa-editorial-next'};
  const newSelected=evalNext('(()=>{const a='+JSON.stringify(newAttempt)+';return {route:examAdaptiveSelect(a,'+s+'),items:examAttemptItems(a,'+s+')}})()');
  assert.deepEqual(newSelected.route,oldRoute.route);
  assert.ok(newSelected.items.some((x,i)=>x.options&&JSON.stringify(x.options)!==JSON.stringify(oldRoute.items[i].options)));
  for(const [i,x] of newSelected.items.entries())assert.equal(x.answer,oldRoute.items[i].answer);
  adaptiveChecks++;
 }
}
for(const bad of ['unknown','__proto__','constructor','20261128-listening26']){
 const a={form:0,bankVersion:bad,runnerVersion:32,answers:{}};
 assert.throws(()=>vm.runInContext('examAttemptItems('+JSON.stringify(a)+',0)',next),e=>e.code==='EXAM_BANK_UNAVAILABLE');
 assert.throws(()=>vm.runInContext('examAdaptiveSelect('+JSON.stringify(a)+',0)',next),e=>e.code==='EXAM_BANK_UNAVAILABLE');
}
console.log('PASS '+historyChecks+' fixed sections and '+adaptiveChecks+' old adaptive branches before/after a synthetic bank switch; new bank uses distinct options, prior routes retain original items; unknown/unsupported bank rejected.');
