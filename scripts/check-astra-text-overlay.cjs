'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm'),crypto=require('node:crypto');
const rows=fs.readFileSync('qa/writing-speaking-final/items.jsonl','utf8').trim().split('\n').map(JSON.parse);
const candidate=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const c=vm.createContext({});
for(const n of ['exam-reading-academic','exam-reading-data','exam-listening-data','exam-listening-extra','exam-listening-init','exam-writing-data','exam-speaking-data','exam-history-data'])vm.runInContext(fs.readFileSync(n+'.js','utf8'),c);
const runner=fs.readFileSync('exam-studio.js','utf8');vm.runInContext(runner.slice(0,runner.indexOf('function examCounts')),c);
const old=JSON.parse(vm.runInContext("JSON.stringify(Array.from({length:24},(_,f)=>[2,3].map(s=>examVersionedItems('20261128-speaking29',f,s))))",c));
let changed=[],audio=[];
for(let f=0;f<24;f++)for(let s=0;s<2;s++){
 assert.equal(candidate[f][s].length,s?11:12);
 for(let p=0;p<old[f][s].length;p++){
 const id=(s?'S':'W')+String(f+1).padStart(2,'0')+'-'+String(p+1).padStart(2,'0'),row=rows.find(x=>x.id===id),a=old[f][s][p],b=candidate[f][s][p];
 assert.equal(row.beforeHash,crypto.createHash('sha256').update(JSON.stringify(a)).digest('hex'));
 assert.deepEqual(b,{...a,...row.changes});assert.equal(b.type,a.type);
 if(JSON.stringify(a)!==JSON.stringify(b))changed.push(id);
 if(s&&(a.source!==b.source||a.audio!==b.audio))audio.push({id,oldAudio:a.audio,newAudio:b.audio,newText:b.source});
 }
}
assert.equal(changed.length,46);assert.deepEqual(audio.map(x=>x.id),['S06-11']);
assert.equal(audio[0].newAudio,'audio/exam-speaking/6-10.wav');
console.log(JSON.stringify({tasks:552,changed:changed.length,unchanged:552-changed.length,audioChanged:audio,activationAllowed:false},null,2));
