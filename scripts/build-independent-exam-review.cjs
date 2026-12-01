'use strict';
// Reproducible, offline review kit. No deployment, no production data.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),dir=process.env.QA_LISTENING_REHEARSAL_DIR,out=process.env.QA_INDEPENDENT_REVIEW_DIR;
assert.ok(dir&&out&&path.isAbsolute(out),'Require an absolute isolated output directory');
assert.ok(!path.resolve(out).startsWith(root+path.sep)&&path.resolve(out)!==root,'Do not emit into app tree');
const sha=x=>crypto.createHash('sha256').update(x).digest('hex'),json=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const source=fs.readFileSync(path.join(dir,'qa-academic-360-source-fix.js'),'utf8'),report=json(path.join(dir,'academic-360-source-fix-review.json'));
const proof=report.proof,version=proof.version,active='20261128-speaking29';
assert.equal(sha(source),proof.sourceHash);assert.equal(proof.activationAllowed,false);assert.equal(report.reviewRows.length,360);
const mapping=json(path.join(dir,'adaptive-balanced-review.json'));
assert.equal(mapping.sourceHash,proof.sourceHash);assert.equal(mapping.activationAllowed,false);
const c=vm.createContext({});
for(const file of ['exam-reading-academic.js','exam-reading-data.js','exam-listening-data.js','exam-listening-extra.js','exam-listening-init.js','exam-writing-data.js','exam-speaking-data.js','exam-history-data.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),c);
vm.runInContext(source,c);
const runner=fs.readFileSync(path.join(root,'exam-studio.js'),'utf8'),prefix=runner.slice(0,runner.indexOf('function examCounts'));
const versions={'qa-listening-editorial-next':'examListeningEditorialItems','qa-listening-question-redesign':'examListeningRedesignItems','qa-listening-appointment-redesign':'examListeningAppointmentItems','qa-listening-form18-redesign':'examListeningForm18Items','qa-listening-combined-20261201':'examListeningCombinedItems','qa-listening-form24-topics-20261201':'examListeningForm24TopicItems','qa-reading-listening-combined-20261201':'examReadingListeningCombinedItems','qa-academic-245-20261201':'examAcademic245Items','qa-academic-360-20261201':'examAcademic360Items',[version]:'examAcademic360SourceFixItems'};
assert.ok(prefix.includes('[examSpeaking29BankVersion]:examSpeaking29Items'));
vm.runInContext(prefix.replace('[examSpeaking29BankVersion]:examSpeaking29Items','[examSpeaking29BankVersion]:examSpeaking29Items,\n '+Object.entries(versions).map(([v,fn])=>JSON.stringify(v)+':'+fn).join(',\n ')),c);
const bank=v=>JSON.parse(vm.runInContext('JSON.stringify(Array.from({length:24},(_,f)=>Array.from({length:4},(_,s)=>examVersionedItems('+JSON.stringify(v)+',f,s))))',c));
const original=bank(active),candidate=bank(version),sections=['Reading','Listening','Writing','Speaking'],counts=[50,47,12,11];
const academic=new Map(report.reviewRows.map(x=>[x.form+':'+x.pos,x]));
assert.equal(academic.size,360);
const items=[],audios=new Map(),types={},changedBySection={};
const {checkedFile}=require('./public-assets.cjs');
for(let f=0;f<24;f++)for(let s=0;s<4;s++){
 assert.equal(candidate[f][s].length,counts[s]);assert.equal(original[f][s].length,counts[s]);
 for(let p=0;p<counts[s];p++){
  const item=candidate[f][s][p],old=original[f][s][p],section=sections[s],id=section[0]+String(f+1).padStart(2,'0')+'-'+String(p+1).padStart(2,'0');
  assert.equal(item.type,old.type);assert.ok(typeof item.source==='string'&&typeof item.ask==='string');
  if(item.options){assert.equal(item.options.length,4);assert.equal(item.options.filter(x=>x===item.answer).length,1);}
  const changed=JSON.stringify(item)!==JSON.stringify(old);if(changed)changedBySection[section]=(changedBySection[section]||0)+1;
  const ev=s===0?academic.get((f+1)+':'+p):undefined;
  if(ev){assert.equal(ev.source,item.source);assert.deepEqual(ev.options,item.options);assert.equal(ev.answer,item.answer);}
  const row={id,section,form:f+1,position:p+1,type:item.type,changed,item,previous:changed?old:null,evidence:ev?.evidence||null,itemHash:sha(JSON.stringify(item)),audioId:item.audio||null};
  items.push(row);types[item.type]=(types[item.type]||0)+1;
  if(item.audio){
   assert.match(item.audio,/^audio\/[a-z0-9-]+\/[a-z0-9.-]+\.(wav|mp3)$/i);
   let a=audios.get(item.audio);
   if(!a){const bytes=fs.readFileSync(checkedFile(root,item.audio));a={id:item.audio,path:item.audio,source:item.source,sourceHash:sha(item.source),audioHash:sha(bytes),bytes:bytes.length,priority:/^audio\/(exam-speaking-29|exam-listening-topic-20261201)\//.test(item.audio),uses:[]};audios.set(a.id,a);}
   assert.equal(a.source,item.source,'Audio must have one exact transcript');a.uses.push(id);
  }
 }
}
assert.equal(items.length,2880);assert.equal(new Set(items.map(x=>x.id)).size,2880);
assert.deepEqual(sections.map(s=>items.filter(x=>x.section===s).length),[1200,1128,288,264]);
const audio=[...audios.values()].sort((a,b)=>Number(b.priority)-Number(a.priority)||a.id.localeCompare(b.id,'en'));
assert.equal(audio.filter(a=>a.priority).length,113);assert.equal(audio.filter(a=>a.id.startsWith('audio/exam-speaking-29/')).length,96);assert.equal(audio.filter(a=>a.id.startsWith('audio/exam-listening-topic-20261201/')).length,17);
const commit=require('node:child_process').execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim();
const data={schema:1,commit,bankVersion:version,sourceHash:proof.sourceHash,activationAllowed:false,items,audio,types,changedBySection,adaptive:{version:mapping.version,stats:mapping.stats,mapping:mapping.mapping},summary:{items:items.length,forms:24,audio:audio.length,priorityAudio:113,sections:Object.fromEntries(sections.map(s=>[s,items.filter(x=>x.section===s).length]))}};
data.kitId=sha(JSON.stringify(data));
fs.mkdirSync(out,{recursive:false});
function write(name,bytes){const target=path.join(out,name);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,bytes,{flag:'wx'});}
write('review-data.json',JSON.stringify(data,null,2)+'\n');
write('review-data.js','globalThis.SPEAKBASE_REVIEW_DATA='+JSON.stringify(data).replace(/</g,'\\u003c')+';\n');
for(const a of audio){const bytes=fs.readFileSync(checkedFile(root,a.path));assert.equal(sha(bytes),a.audioHash);write(a.path,bytes);}
for(const name of ['index.html','review.js','review-ledger.js','review.css','README.md'])write(name,fs.readFileSync(path.join(root,'qa/independent-exam-review',name)));
const manifest={kitId:data.kitId,bankVersion:version,sourceHash:proof.sourceHash,commit,files:[]};
function walk(d,rel=''){for(const name of fs.readdirSync(d).sort()){const abs=path.join(d,name),p=rel+name,st=fs.lstatSync(abs);assert.ok(!st.isSymbolicLink());if(st.isDirectory())walk(abs,p+'/');else{assert.ok(st.isFile());const b=fs.readFileSync(abs);manifest.files.push({path:p,bytes:b.length,sha256:sha(b)});}}}
walk(out);write('manifest.json',JSON.stringify(manifest,null,2)+'\n');
console.log(JSON.stringify({kitId:data.kitId,...data.summary,types,changedBySection,manifestFiles:manifest.files.length,activationAllowed:false},null,2));
