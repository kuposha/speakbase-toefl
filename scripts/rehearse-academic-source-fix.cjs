'use strict';
// A separate source-only correction. Never activate in the application.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),dir=process.env.QA_LISTENING_REHEARSAL_DIR;
assert.ok(dir,'Review-only output directory required');
const json=f=>JSON.parse(fs.readFileSync(path.join(dir,f),'utf8')),sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const originalVersion='20261128-speaking29',priorVersion='qa-academic-360-20261201',version='qa-academic-360-source-fix-20261201';
const prior=fs.readFileSync(path.join(dir,'qa-academic-360.js'),'utf8'),priorReport=json('academic-360-review.json');
assert.equal(priorReport.proof.sourceHash,sha(prior));assert.equal(priorReport.proof.reviewedAcademicItems,360);assert.equal(priorReport.proof.activationAllowed,false);
const versions={'qa-listening-editorial-next':'examListeningEditorialItems','qa-listening-question-redesign':'examListeningRedesignItems','qa-listening-appointment-redesign':'examListeningAppointmentItems','qa-listening-form18-redesign':'examListeningForm18Items','qa-listening-combined-20261201':'examListeningCombinedItems','qa-listening-form24-topics-20261201':'examListeningForm24TopicItems','qa-reading-listening-combined-20261201':'examReadingListeningCombinedItems','qa-academic-245-20261201':'examAcademic245Items',[priorVersion]:'examAcademic360Items'};
const runner=fs.readFileSync(path.join(root,'exam-studio.js'),'utf8'),prefix=runner.slice(0,runner.indexOf('function examCounts'));
const files=['exam-reading-academic.js','exam-reading-data.js','exam-listening-data.js','exam-listening-extra.js','exam-listening-init.js','exam-writing-data.js','exam-speaking-data.js','exam-history-data.js'];
function revision(active,additional){
 assert.ok(prefix.includes('const examBankVersion=examSpeaking29BankVersion;'));
 assert.ok(prefix.includes('[examSpeaking29BankVersion]:examSpeaking29Items'));
 return prefix.replace('const examBankVersion=examSpeaking29BankVersion;','const examBankVersion='+JSON.stringify(active)+';').replace('[examSpeaking29BankVersion]:examSpeaking29Items','[examSpeaking29BankVersion]:examSpeaking29Items,\n '+Object.entries(additional).map(([v,fn])=>JSON.stringify(v)+':'+fn).join(',\n '));
}
function context(extra,rev){const c=vm.createContext({});for(const file of files)vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),c);vm.runInContext(extra,c);vm.runInContext(rev,c);return c;}
const ev=(c,x)=>JSON.parse(vm.runInContext('JSON.stringify('+x+')',c));
const all=(c,v)=>ev(c,'Array.from({length:24},(_,f)=>Array.from({length:4},(_,s)=>examVersionedItems('+JSON.stringify(v)+',f,s)))');
const base=context(prior,revision(priorVersion,versions)),before=all(base,priorVersion);
const form=11,positions=[45,46,47,48,49],oldSentence='Soil erosion occurs when particles are detached and transported by water, wind.',newSentence='Soil erosion occurs when particles are detached and transported by water or wind.';
const originalSource=before[form][0][positions[0]].source;
assert.equal(originalSource.split(oldSentence).length,2);assert.ok(originalSource.startsWith(oldSentence));
const correctedSource=originalSource.replace(oldSentence,newSentence);
for(const p of positions){assert.equal(before[form][0][p].type,'Read an Academic Passage');assert.equal(before[form][0][p].source,originalSource);}
const generated=prior+'\nconst examAcademicErosionSource='+JSON.stringify(correctedSource)+';\nfunction examAcademic360SourceFixItems(form,section){const base=examAcademic360Items(form,section);if(form!==11||section!==0)return base;return base.map((item,pos)=>pos>=45&&pos<=49?{...item,source:examAcademicErosionSource}:item);}\n';
const next=context(generated,revision(version,{...versions,[version]:'examAcademic360SourceFixItems'})),after=all(next,version);
for(const v of [originalVersion,...Object.keys(versions)])assert.deepEqual(all(next,v),all(base,v));
const expected=JSON.parse(JSON.stringify(before));for(const p of positions)expected[form][0][p].source=correctedSource;
assert.deepEqual(after,expected);assert.equal(after.flat(2).length,2880);
const run=(c,a,s)=>ev(c,'(()=>{const a='+JSON.stringify(a)+';return {route:examAdaptiveSelect(a,'+s+'),items:examAttemptItems(a,'+s+'),attempt:a}})()');
let routes=0,historicRoutes=0,affectedRoutes=0,changedRoutes=0;
const rankChanges=[],coverage={prior:{0:{lower:new Set(),upper:new Set()},1:{lower:new Set(),upper:new Set()}},corrected:{0:{lower:new Set(),upper:new Set()},1:{lower:new Set(),upper:new Set()}}};
// A source correction changes lexical load; new attempts must route using the corrected bank.
// Historical versions must keep their exact previous routes and items.
for(let f=0;f<24;f++)for(const s of [0,1])for(const upper of [false,true]){
 const a={form:f,bankVersion:priorVersion,runnerVersion:32,answers:{},sections:[s],section:0,pos:0};
 if(upper)for(let i=0;i<(s===0?35:27);i++)a.answers[s+'-'+i]={correct:true};
 const b=run(base,a,s);
 for(const v of [originalVersion,...Object.keys(versions)]){const old={...a,bankVersion:v};assert.deepEqual(run(next,old,s),run(base,old,s));historicRoutes++;}
 const n=run(next,{...a,bankVersion:version},s);
 coverage.prior[s][b.route.band].add(b.route.form+1);coverage.corrected[s][n.route.band].add(n.route.form+1);
 const size=s===0?35:27,router=expected[f][s].slice(0,size);
 const pool=expected.map((sections,form)=>({form,items:sections[s].slice(size)})).filter(x=>x.form!==f&&x.items.length===expected[f][s].length-size&&!x.items.some(y=>router.some(z=>z.source===y.source||(z.audio&&z.audio===y.audio)))).map(x=>({form:x.form,load:ev(next,'examAdaptiveLoad('+JSON.stringify(x.items)+')')})).sort((x,y)=>x.load-y.load||x.form-y.form);
 const count=Math.min(4,Math.floor(pool.length/2)),chosen=(upper?pool.slice(-count).reverse():pool.slice(0,count))[f%count];
 assert.deepEqual(n.route,{...b.route,form:chosen.form,load:chosen.load});
 if(JSON.stringify(n.route)!==JSON.stringify(b.route)){assert.equal(s,0);assert.ok(b.route.form===form||n.route.form===form||pool.some(x=>x.form===form));changedRoutes++;rankChanges.push({routerForm:f+1,band:n.route.band,before:b.route,after:n.route});}
 const exp=router.concat(expected[n.route.form][s].slice(size));if(s===0&&n.route.form===form)affectedRoutes++;
 assert.deepEqual(n.items,exp);assert.deepEqual(ev(next,'examAttemptItems('+JSON.stringify(n.attempt)+','+s+')'),n.items);routes++;
}
// The existing extreme-pool router does not select every fixed module. Never
// disguise a missing route as coverage. Exercise the corrected form via the
// supported fixed-mode runner and a structurally valid synthetic stored route.
const fixedAttempt={form,bankVersion:version,runnerVersion:31,answers:{},sections:[0],section:0,pos:0};
assert.deepEqual(ev(next,'examAttemptItems('+JSON.stringify(fixedAttempt)+',0)'),expected[form][0]);
const load=ev(next,'examAdaptiveLoad('+JSON.stringify(expected[form][0].slice(35))+')');
const routerForm=expected.findIndex((sections,f)=>f!==form&&!expected[form][0].slice(35).some(x=>sections[0].slice(0,35).some(y=>y.source===x.source||(y.audio&&y.audio===x.audio))));
assert.ok(routerForm>=0);
const syntheticRoute={version:'speakbase-adaptive-1',band:'lower',form,load,right:0,total:35};
const stored={form:routerForm,bankVersion:version,runnerVersion:32,answers:{},sections:[0],section:0,pos:0,adaptiveRoutes:{0:syntheticRoute}};
assert.deepEqual(ev(next,'examAttemptItems('+JSON.stringify(stored)+',0)'),expected[routerForm][0].slice(0,35).concat(expected[form][0].slice(35)));
const reachability=Object.fromEntries(Object.entries(coverage).map(([v,sections])=>[v,Object.fromEntries(Object.entries(sections).map(([s,bands])=>[s,Object.fromEntries(Object.entries(bands).map(([b,set])=>[b,[...set].sort((a,b)=>a-b)]))]))]));
assert.equal(routes,96);assert.equal(historicRoutes,960);
const affected=priorReport.reviewRows.filter(row=>row.form===form+1&&positions.includes(row.pos));
assert.equal(affected.length,5);
const reviewRows=priorReport.reviewRows.map(row=>{
 if(row.form!==form+1||!positions.includes(row.pos))return row;
 assert.equal(row.source,originalSource);
 const evidence=row.evidence?.replace(oldSentence,newSentence);
 if(evidence)assert.ok(correctedSource.includes(evidence));
 return {...row,source:correctedSource,evidence,priorSourceHash:sha(originalSource),sourceCorrection:'grammar-only coordination; independent semantic acceptance pending',independentSemanticAcceptance:'pending'};
});
const proof={...priorReport.proof,version,sourceHash:sha(generated),priorSourceHash:sha(prior),sourceCorrections:1,sourceChangedItems:5,sourceForm:12,adaptiveRoutes:routes,precedingVersionRoutes:historicRoutes,affectedRoutes,changedRoutes,rankChanges,reachability,fixedModeCorrectionVerified:true,syntheticStoredRouteVerified:true,active:false,activationAllowed:false,semanticAcceptance:'pending'};
for(const [name,value] of [['qa-academic-360-source-fix.js',generated],['academic-360-source-fix-proof.json',JSON.stringify(proof,null,2)+'\n'],['academic-360-source-fix-review.json',JSON.stringify({proof,reviewRows},null,2)+'\n']])fs.writeFileSync(path.join(dir,name),value,{flag:'wx'});
console.log(JSON.stringify(proof,null,2));
