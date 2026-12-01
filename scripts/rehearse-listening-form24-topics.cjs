'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const {normalize,analyze}=require('./audit-exam-editorial.cjs');
const root=path.resolve(__dirname,'..'),dir=process.env.QA_LISTENING_REHEARSAL_DIR;
const json=f=>JSON.parse(fs.readFileSync(f,'utf8')),sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const p=json(path.join(root,'qa/listening-form24-topic-rewrite.json'));
assert.equal(p.active,false);assert.equal(p.activationAllowed,false);assert.equal(p.items.length,17);
const prior=fs.readFileSync(path.join(dir,'qa-listening-combined.js'),'utf8');
assert.equal(sha(prior),json(path.join(dir,'combined-listening-proof.json')).sourceHash);
const versions={'qa-listening-editorial-next':'examListeningEditorialItems','qa-listening-question-redesign':'examListeningRedesignItems','qa-listening-appointment-redesign':'examListeningAppointmentItems','qa-listening-form18-redesign':'examListeningForm18Items',[p.overlayBase]:'examListeningCombinedItems'};
const runner=fs.readFileSync(path.join(root,'exam-studio.js'),'utf8'),prefix=runner.slice(0,runner.indexOf('function examCounts'));
const files=['exam-reading-academic.js','exam-reading-data.js','exam-listening-data.js','exam-listening-extra.js','exam-listening-init.js','exam-writing-data.js','exam-speaking-data.js','exam-history-data.js'];
function revision(active,additional){return prefix.replace('const examBankVersion=examSpeaking29BankVersion;', 'const examBankVersion='+JSON.stringify(active)+';').replace('[examSpeaking29BankVersion]:examSpeaking29Items','[examSpeaking29BankVersion]:examSpeaking29Items,\n '+Object.entries(additional).map(([v,fn])=>JSON.stringify(v)+':'+fn).join(',\n '));}
function context(extra,rev){const c=vm.createContext({});for(const file of files)vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),c);if(extra)vm.runInContext(extra,c);vm.runInContext(rev,c);return c;}
const ev=(c,x)=>JSON.parse(vm.runInContext('JSON.stringify('+x+')',c));
const all=(c,v)=>ev(c,'Array.from({length:24},(_,f)=>Array.from({length:4},(_,s)=>examVersionedItems('+JSON.stringify(v)+',f,s)))');
const base=context(prior,revision(p.overlayBase,versions)),historic=all(base,p.baseBankVersion),before=all(base,p.overlayBase);
const oldSources=new Set(historic.flat(2).filter(x=>x.source).map(x=>normalize(x.source))),topics=new Set(),paths=new Set(),patch={};
const manifest={candidateVersion:p.candidateVersion,active:false,activationAllowed:false,humanListeningReview:'pending',items:[]};
const persistedDir=path.join(root,'audio/exam-listening-topic-20261201');
const preserved=fs.existsSync(persistedDir)?json(path.join(persistedDir,'generation-log.json')):null;
if(preserved){assert.equal(preserved.candidateVersion,p.candidateVersion);assert.equal(preserved.active,false);assert.equal(preserved.activationAllowed,false);assert.equal(preserved.humanListeningReview,'pending');assert.equal(preserved.items.length,17);assert.equal(preserved.modelSha256,'5d4f08ba6a2a48c44592eed3ce56bf85e9de3dd4e20df90541ae68a8310c029a');assert.equal(preserved.configSha256,'7e1f4634af596d83cca997fb7a931ba80b70f8a316a2655ee69c55365e0ace14');assert.deepEqual(fs.readdirSync(persistedDir).sort(),[...Array.from({length:17},(_,i)=>'24-'+(i+1)+'.wav'),'generation-log.json','LJSPEECH-MODEL-CARD'].sort());}
for(const [i,row] of p.items.entries()){
 assert.equal(row.form,24);assert.equal(row.pos,i);assert.equal(row.status,'draft');
 const old=before[23][1][i];assert.equal(old.type,'Listen and Choose a Response');assert.equal(old.source,row.original.source);assert.equal(old.answer,row.original.answer);
 assert(!oldSources.has(normalize(row.source)));oldSources.add(normalize(row.source));
 assert(!topics.has(row.topic));topics.add(row.topic);
 assert.equal(row.audio,'audio/exam-listening-topic-20261201/24-'+(i+1)+'.wav');assert(!paths.has(row.audio));paths.add(row.audio);if(preserved){const record=preserved.items[i];assert.equal(record.form,24);assert.equal(record.pos,i);assert.equal(record.audio,row.audio);assert.equal(record.source,row.source);assert.equal(record.sourceSha256,sha(row.source));assert.equal(record.audioSha256,sha(fs.readFileSync(path.join(root,row.audio))));}else assert(!fs.existsSync(path.join(root,row.audio)));
 assert.equal(row.distractors.length,3);assert.equal(new Set([row.answer,...row.distractors].map(normalize)).size,4);
 assert(row.why.trim());const options=row.distractors.slice(),key=old.options.indexOf(old.answer);options.splice(key,0,row.answer);
 patch[i]={source:row.source,audio:row.audio,answer:row.answer,options,why:row.why};
 manifest.items.push({form:24,pos:i,audio:row.audio,topic:row.topic,source:row.source,sourceSha256:sha(row.source)});
}
const source=prior+'\nconst examListeningForm24TopicPatch='+JSON.stringify(patch)+';\nfunction examListeningForm24TopicItems(form,section){const base=examListeningCombinedItems(form,section);return form===23&&section===1?base.map((item,pos)=>Object.hasOwn(examListeningForm24TopicPatch,pos)?{...item,...examListeningForm24TopicPatch[pos],options:examListeningForm24TopicPatch[pos].options.slice()}:item):base;}\n';
const next=context(source,revision(p.candidateVersion,{...versions,[p.candidateVersion]:'examListeningForm24TopicItems'})),after=all(next,p.candidateVersion);
for(const v of [p.baseBankVersion,...Object.keys(versions)])assert.deepEqual(all(next,v),all(base,v));
const expected=JSON.parse(JSON.stringify(before));for(let i=0;i<17;i++)expected[23][1][i]={...expected[23][1][i],...patch[i]};
assert.deepEqual(after,expected);
const run=(c,a,s)=>ev(c,'(()=>{const a='+JSON.stringify(a)+';return {route:examAdaptiveSelect(a,'+s+'),items:examAttemptItems(a,'+s+'),attempt:a}})()');
let routes=0;
for(let f=0;f<24;f++)for(const s of [0,1])for(const upper of [false,true]){
 const a={form:f,bankVersion:p.overlayBase,runnerVersion:32,answers:{},sections:[s],section:0,pos:0};
 if(upper)for(let i=0;i<(s===0?35:27);i++)a.answers[s+'-'+i]={correct:true};
 const b=run(base,a,s);assert.deepEqual(run(next,a,s),b);
 const n=run(next,{...a,bankVersion:p.candidateVersion},s);assert.deepEqual(n.route,b.route);
 const exp=JSON.parse(JSON.stringify(b.items));if(f===23&&s===1)for(let i=0;i<17;i++)exp[i]={...exp[i],...patch[i]};
 assert.deepEqual(n.items,exp);assert.deepEqual(ev(next,'examAttemptItems('+JSON.stringify(n.attempt)+','+s+')'),n.items);routes++;
}
const metrics=analyze(after),prev=analyze(before),type='Listen and Choose a Response';
assert(!metrics.queue.some(x=>x.kind==='normalized_duplicate_option'));
for(const [t,b] of Object.entries(prev.byType)){assert.equal(metrics.byType[t].total,b.total);assert.deepEqual(metrics.byType[t].positions,b.positions);}
const proof={version:p.candidateVersion,sourceHash:sha(source),replacementItems:17,distinctTopics:topics.size,fixedSections:96,adaptiveRoutes:routes,previousBankVersions:1+Object.keys(versions).length,previousAudioPreserved:true,newAudioRequired:17,semanticAcceptance:'pending',audioAcceptance:'pending',active:false,activationAllowed:false,responseLengthRankPercent:metrics.byType[type].lengthRankGuess};
fs.writeFileSync(path.join(dir,'qa-listening-form24-topic-rewrite.js'),source,{flag:'wx'});
fs.writeFileSync(path.join(dir,'form24-topic-proof.json'),JSON.stringify(proof,null,2)+'\n',{flag:'wx'});
fs.writeFileSync(path.join(dir,'form24-topic-audio-manifest.json'),JSON.stringify(manifest,null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify(proof,null,2));
