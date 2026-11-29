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
