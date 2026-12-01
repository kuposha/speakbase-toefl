'use strict';
// Candidate mapping only: no change to production runner or active bank.
// Match each of 24 router forms to a tail in each of two disjoint difficulty
// bands; every tail receives exactly two assignments per section.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),dir=process.env.QA_LISTENING_REHEARSAL_DIR;
assert.ok(dir,'Review-only output directory required');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const source=fs.readFileSync(path.join(dir,'qa-academic-360-source-fix.js'),'utf8'),proof=JSON.parse(fs.readFileSync(path.join(dir,'academic-360-source-fix-proof.json'),'utf8'));
assert.equal(sha(source),proof.sourceHash);assert.equal(proof.activationAllowed,false);
const priorVersion=proof.version,version='qa-adaptive-balanced-20261201';
const versions={'qa-listening-editorial-next':'examListeningEditorialItems','qa-listening-question-redesign':'examListeningRedesignItems','qa-listening-appointment-redesign':'examListeningAppointmentItems','qa-listening-form18-redesign':'examListeningForm18Items','qa-listening-combined-20261201':'examListeningCombinedItems','qa-listening-form24-topics-20261201':'examListeningForm24TopicItems','qa-reading-listening-combined-20261201':'examReadingListeningCombinedItems','qa-academic-245-20261201':'examAcademic245Items','qa-academic-360-20261201':'examAcademic360Items',[priorVersion]:'examAcademic360SourceFixItems',[version]:'examAcademic360SourceFixItems'};
const runner=fs.readFileSync(path.join(root,'exam-studio.js'),'utf8'),prefix=runner.slice(0,runner.indexOf('function examCounts'));
const c=vm.createContext({});for(const file of ['exam-reading-academic.js','exam-reading-data.js','exam-listening-data.js','exam-listening-extra.js','exam-listening-init.js','exam-writing-data.js','exam-speaking-data.js','exam-history-data.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),c);vm.runInContext(source,c);
vm.runInContext(prefix.replace('[examSpeaking29BankVersion]:examSpeaking29Items','[examSpeaking29BankVersion]:examSpeaking29Items,\n '+Object.entries(versions).map(([v,fn])=>JSON.stringify(v)+':'+fn).join(',\n ')),c);
const ev=x=>JSON.parse(vm.runInContext('JSON.stringify('+x+')',c));
const bank=ev('Array.from({length:24},(_,f)=>Array.from({length:4},(_,s)=>examVersionedItems('+JSON.stringify(version)+',f,s)))');
assert.deepEqual(bank,ev('Array.from({length:24},(_,f)=>Array.from({length:4},(_,s)=>examVersionedItems('+JSON.stringify(priorVersion)+',f,s)))'));
const compatible=(router,tail)=>!tail.some(x=>router.some(y=>y.source===x.source||(y.audio&&y.audio===x.audio)));
function match(band,routers){
 const slots=band.flatMap(t=>[{...t,slot:0},{...t,slot:1}]),owners=Array(slots.length).fill(-1);
 const choices=routers.map((router,f)=>slots.map((t,i)=>({t,i})).filter(({t})=>t.form!==f&&compatible(router,t.items)).sort((a,b)=>((a.t.form-f+24)%24)-((b.t.form-f+24)%24)||a.t.slot-b.t.slot).map(x=>x.i));
 function place(f,seen){for(const i of choices[f]){if(seen.has(i))continue;seen.add(i);if(owners[i]===-1||place(owners[i],seen)){owners[i]=f;return true;}}return false;}
 for(const f of choices.map((_,f)=>f).sort((a,b)=>choices[a].length-choices[b].length||a-b))assert.ok(place(f,new Set()),'No full compatible matching: router '+f);
 const out=Array(24);for(const [i,f] of owners.entries()){assert.ok(f>=0&&!out[f]);out[f]={form:slots[i].form,load:slots[i].load};}
 assert.equal(out.filter(Boolean).length,24);return out;
}
const mapping={},stats={};let routes=0,restores=0,thresholdChecks=0;
for(const s of [0,1]){
 const size=s===0?35:27,routers=bank.map(x=>x[s].slice(0,size));
 const tails=bank.map((x,form)=>({form,items:x[s].slice(size),load:ev('examAdaptiveLoad('+JSON.stringify(x[s].slice(size))+')')})).sort((a,b)=>a.load-b.load||a.form-b.form);
 assert.equal(tails.length,24);const lower=tails.slice(0,12),upper=tails.slice(12);
 assert.ok(lower.at(-1).load<=upper[0].load,'Rank bands overlap');
 const lowerMap=match(lower,routers),upperMap=match(upper,routers);
 assert.deepEqual(lowerMap,match(lower,routers));assert.deepEqual(upperMap,match(upper,routers));
 mapping[s]={lower:lowerMap,upper:upperMap};
 const usage=Array(24).fill(0);
 for(let f=0;f<24;f++){
  assert.ok(lowerMap[f].load<=upperMap[f].load);
  for(const band of ['lower','upper']){
   const pick=mapping[s][band][f];usage[pick.form]++;
   assert.notEqual(f,pick.form);assert.ok(compatible(routers[f],bank[pick.form][s].slice(size)));
   const right=band==='upper'?Math.ceil(size*.7):Math.ceil(size*.7)-1;
   assert.equal(right*100>=size*70,band==='upper');thresholdChecks++;
   const route={version:'speakbase-adaptive-1',band,form:pick.form,load:pick.load,right,total:size};
   const a={form:f,bankVersion:version,runnerVersion:32,answers:{},sections:[s],section:0,pos:0,adaptiveRoutes:{[s]:route}};
   for(let i=0;i<right;i++)a.answers[s+'-'+i]={correct:true};
   const expected=routers[f].concat(bank[pick.form][s].slice(size));
   assert.deepEqual(ev('examAttemptItems('+JSON.stringify(a)+','+s+')'),expected);routes++;
   const serialized=JSON.parse(JSON.stringify(a));
   assert.deepEqual(ev('examAdaptiveSelect('+JSON.stringify(serialized)+','+s+')'),route);
   assert.deepEqual(ev('examAttemptItems('+JSON.stringify(serialized)+','+s+')'),expected);restores++;
  }
 }
 assert.deepEqual(usage,Array(24).fill(2));
 stats[s]={section:s===0?'Reading':'Listening',lowerForms:lower.map(x=>x.form+1),upperForms:upper.map(x=>x.form+1),lowerLoadRange:[lower[0].load,lower.at(-1).load],upperLoadRange:[upper[0].load,upper.at(-1).load],boundaryTie:lower.at(-1).load===upper[0].load,usage,all24Reachable:true};
}
assert.equal(routes,96);assert.equal(restores,96);assert.equal(thresholdChecks,96);
const report={version,bankVersion:priorVersion,sourceHash:proof.sourceHash,mapping,stats,routes,restores,thresholdChecks,active:false,activationAllowed:false,difficultyCalibration:'not established',semanticAcceptance:'pending',productionRouterChanged:false};
fs.writeFileSync(path.join(dir,'adaptive-balanced-review.json'),JSON.stringify(report,null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify({...report,mapping:undefined},null,2));
