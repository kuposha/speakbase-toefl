'use strict';
// Exact reviewed artifact -> isolated source candidate. No deployment.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),kit=process.env.QA_INDEPENDENT_REVIEW_DIR;assert.ok(kit);
const read=n=>fs.readFileSync(path.join(root,n),'utf8'),json=n=>JSON.parse(fs.readFileSync(path.join(kit,n),'utf8')),sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const data=json('review-data.json'),manifest=json('manifest.json');
assert.equal(data.kitId,'19bd100167be8ec4d61af989ee5133d3cfdfe07b160e70e8a954d0495fca54de');assert.equal(data.kitId,manifest.kitId);assert.equal(data.activationAllowed,false);
assert.equal(data.sourceHash,'ac7cbe311bfa506065465f230f5bb85edb38a9f4fd2aa74eeef29852d8610bcd');
const copy={...data};delete copy.kitId;assert.equal(sha(JSON.stringify(copy)),data.kitId);
const seen=new Set();for(const f of manifest.files){assert.ok(!seen.has(f.path)&&/^[\w./-]+$/.test(f.path)&&!f.path.split('/').includes('..'));seen.add(f.path);const b=fs.readFileSync(path.join(kit,f.path));assert.equal(b.length,f.bytes);assert.equal(sha(b),f.sha256);}
assert.equal(data.items.length,2880);assert.equal(data.audio.length,960);
const runner=read('exam-studio.js'),c=vm.createContext({});
const files=['exam-reading-academic','exam-reading-data','exam-listening-data','exam-listening-extra','exam-listening-init','exam-writing-data','exam-speaking-data','exam-history-data'];
for(const f of files)vm.runInContext(read(f+'.js'),c);
vm.runInContext(runner.slice(0,runner.indexOf('function examCounts')),c);
const ev=x=>JSON.parse(vm.runInContext('JSON.stringify('+x+')',c));
const old=ev("Array.from({length:24},(_,f)=>Array.from({length:4},(_,s)=>examVersionedItems('20261128-speaking29',f,s)))");
const fullWS=ev("Array.from({length:24},(_,f)=>[2,3].map(s=>examVersionedItems('20261201-phrase240-ws-v1',f,s)))");
const expected=old.map((a,f)=>[a[0].slice(),a[1].slice(),...fullWS[f]]);
const patches={},counts=[0,0,0,0],ids=new Set(),sections=['Reading','Listening','Writing','Speaking'];
for(const row of data.items){
 const f=row.form-1,s=sections.indexOf(row.section),p=row.position-1;assert.ok(f>=0&&f<24&&s>=0&&p>=0&&p<old[f][s].length);
 const id=sections[s][0]+String(f+1).padStart(2,'0')+'-'+String(p+1).padStart(2,'0');
 assert.equal(id,row.id);assert.ok(!ids.has(id));ids.add(id);assert.equal(sha(JSON.stringify(row.item)),row.itemHash);
 assert.equal(row.item.type,old[f][s][p].type);
 if(row.changed)assert.deepEqual(row.previous,old[f][s][p]);else assert.deepEqual(row.item,old[f][s][p]);
 if(s>1)continue;
 expected[f][s][p]=row.item;
 if(row.changed){
  const before=old[f][s][p],after=row.item,delta=Object.fromEntries(Object.entries(after).filter(([k,v])=>JSON.stringify(v)!==JSON.stringify(before[k])));
  const removed=Object.keys(before).filter(k=>!Object.hasOwn(after,k));
  const check={...before,...delta};for(const k of removed)delete check[k];assert.deepEqual(check,after);
  patches[f+':'+s+':'+p]=[delta,removed];counts[s]++;
 }
}
assert.deepEqual(counts,[225,650,0,0]);
const audioManifest={};
const {checkedFile}=require('./public-assets.cjs');
for(const a of data.audio){
 assert.equal(sha(a.source),a.sourceHash);
 const bytes=fs.readFileSync(checkedFile(root,a.path));assert.equal(sha(bytes),a.audioHash);assert.equal(bytes.length,a.bytes);
 if(a.path.startsWith('audio/exam-listening-topic-20261201/'))audioManifest[a.path]={sourceHash:a.sourceHash,audioHash:a.audioHash,bytes:a.bytes};
}
assert.equal(Object.keys(audioManifest).length,17);
const map=data.adaptive.mapping;
for(const s of [0,1])for(const band of ['lower','upper'])assert.equal(map[s][band].length,24);
const version='20261201-combined-exam-v1';
const generated=[
'// Exact reviewed kit '+data.kitId+'; reviewed source '+data.sourceHash,
"const examCombinedBankVersion='"+version+"';",
'const examCombinedRLPatches='+JSON.stringify(patches)+';',
'const examCombinedAdaptiveMap='+JSON.stringify(map)+';',
'const examCombinedNewAudio='+JSON.stringify(audioManifest)+';',
'function examCombinedItems(form,section){',
' if(!Number.isInteger(form)||form<0||form>=24||!Number.isInteger(section)||section<0||section>3)throw examBankUnavailable(examCombinedBankVersion,section);',
' if(section>1)return examPhraseFullItems(form,section);',
" return examSpeaking29Items(form,section).map((item,p)=>{const patch=examCombinedRLPatches[form+':'+section+':'+p];if(!patch)return item;const out={...item,...patch[0]};for(const key of patch[1])delete out[key];return out;});",
'}',
'function examCombinedRunner(a){return a.bankVersion===examCombinedBankVersion&&[35,36].includes(a.runnerVersion)}'
].join('\n');
let src=runner;
function replace(old,neu){assert.ok(src.includes(old)&&src.indexOf(old)===src.lastIndexOf(old),'anchor '+old.slice(0,100));src=src.replace(old,neu);}
replace('function examPhraseItem(a,item){return ((a.runnerVersion===33&&a.bankVersion===examPhrasePilotBankVersion)||(a.runnerVersion===34&&a.bankVersion===examPhraseFullBankVersion))&&!!item?.phraseLayout}',generated+'\nfunction examPhraseItem(a,item){return (examCombinedRunner(a)||(a.runnerVersion===33&&a.bankVersion===examPhrasePilotBankVersion)||(a.runnerVersion===34&&a.bankVersion===examPhraseFullBankVersion))&&!!item?.phraseLayout}');
replace('[examPhraseFullBankVersion]:examPhraseFullItems','[examPhraseFullBankVersion]:examPhraseFullItems,\n [examCombinedBankVersion]:examCombinedItems');
replace("return a.runnerVersion===32&&(s===0||s===1)","return (a.runnerVersion===32||a.runnerVersion===36&&examCombinedRunner(a))&&(s===0||s===1)");
replace(" const router=examVersionedItems(a.bankVersion,a.form,s).slice(0,size);"," const router=examVersionedItems(a.bankVersion,a.form,s).slice(0,size);\n if(examCombinedRunner(a)){const pick=examCombinedAdaptiveMap[s]?.[band]?.[a.form];if(!pick)throw examBankUnavailable(a.bankVersion,s);const route={version:'speakbase-adaptive-2',band,form:pick.form,load:pick.load,right,total:size};(a.adaptiveRoutes??={})[s]=route;try{examAdaptiveItems(a,s,examCombinedItems(a.form,s))}catch(e){delete a.adaptiveRoutes[s];throw e}return route;}");
replace("if(route.version!==examAdaptiveVersion||","if(route.version!==(examCombinedRunner(a)?'speakbase-adaptive-2':examAdaptiveVersion)||");
replace(" const tail=examAdaptiveTail(route.form,s,a.bankVersion);"," if(examCombinedRunner(a)){const pick=examCombinedAdaptiveMap[s]?.[route.band]?.[a.form];if(!pick||pick.form!==route.form||pick.load!==route.load)throw examBankUnavailable('adaptive assignment changed',s);}\n const tail=examAdaptiveTail(route.form,s,a.bankVersion);");
replace("  const version=attempt.bankVersion;","  const version=attempt.bankVersion;\n  if(version===examCombinedBankVersion||[35,36].includes(attempt.runnerVersion)){const sections=attempt.sections;if(!examCombinedRunner(attempt)||!Array.isArray(sections)||!(sections.length===1&&[0,1,2,3].includes(sections[0])||JSON.stringify(sections)==='[0,1,2,3]')||!sections.includes(section))throw examBankUnavailable(version,section);const base=examCombinedItems(attempt.form,section);return examAdaptiveEnabled(attempt,section)?examAdaptiveItems(attempt,section,base):base;}");
replace("a.runnerVersion===33||a.runnerVersion===34}","a.runnerVersion===33||a.runnerVersion===34||a.runnerVersion===35||a.runnerVersion===36}");
src=src.replaceAll('[31,32,34].includes(a.runnerVersion)','[31,32,34,35,36].includes(a.runnerVersion)');
replace('bankVersion:examBankVersion,runnerVersion:adaptive?32:31,','bankVersion:examCombinedBankVersion,runnerVersion:adaptive?36:35,');
new vm.Script(src);
const next=vm.createContext({});for(const f of files)vm.runInContext(read(f+'.js'),next);vm.runInContext(src.slice(0,src.indexOf('function examCounts')),next);
const nextEv=x=>JSON.parse(vm.runInContext('JSON.stringify('+x+')',next));
assert.deepEqual(nextEv("Array.from({length:24},(_,f)=>Array.from({length:4},(_,s)=>examVersionedItems(examCombinedBankVersion,f,s)))"),expected);
assert.deepEqual(nextEv("Array.from({length:24},(_,f)=>Array.from({length:4},(_,s)=>examVersionedItems(examBankVersion,f,s)))"),old);
assert.deepEqual(nextEv("Array.from({length:24},(_,f)=>[2,3].map(s=>examVersionedItems(examPhraseFullBankVersion,f,s)))"),fullWS);
fs.writeFileSync(path.join(root,'exam-studio.js'),src);
const blob=crypto.createHash('sha1').update('blob '+Buffer.byteLength(src)+'\0').update(src).digest('hex');
const pin=read('scripts/package42-entry.sha1').replace(/^exam-studio\.js [a-f0-9]{40}$/m,'exam-studio.js '+blob);fs.writeFileSync(path.join(root,'scripts/package42-entry.sha1'),pin);
const proof={version,kitId:data.kitId,reviewedSourceHash:data.sourceHash,entrySha256:sha(src),items:2880,changedRL:counts.slice(0,2),newAudio:Object.keys(audioManifest).length,activationAllowed:false};
fs.writeFileSync(path.join(root,'qa/combined-exam-materialization.json'),JSON.stringify(proof,null,2)+'\n');console.log(JSON.stringify(proof));
