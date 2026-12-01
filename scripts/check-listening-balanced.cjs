'use strict';
// A separate verification of selected options; never writes the live bank.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {normalize,overlap,lengthRanks}=require('./audit-exam-editorial.cjs');
const root=path.resolve(__dirname,'..'),read=name=>JSON.parse(fs.readFileSync(path.join(root,'qa',name),'utf8'));
const p=read('listening-balanced-selection.json');
assert.equal(p.baseBankVersion,'20261128-speaking29');
const originals=[read('listening-distractor-pilot.json'),...Array.from({length:5},(_,i)=>read('listening-distractor-form-0'+(i+2)+'.json'))].flatMap(p=>p.items);
assert.equal(p.items.length,180);assert.equal(originals.length,180);
const count=s=>normalize(s).split(/\s+/).filter(Boolean).length;
const groups=new Map();
for(const [i,row] of p.items.entries()){
 const old=originals[i];
 for(const k of ['pos','answer','ask','source','originalDistractors'])assert.deepEqual(row[k],old[k],k+' '+i);
 assert.equal(row.form,old.form+1);
 assert.deepEqual(row.reviewedDistractors,old.distractors);
 assert.ok(Number.isInteger(row.mask)&&row.mask>=0&&row.mask<=7);
 assert.deepEqual(row.selectedDistractors,old.originalDistractors.map((s,k)=>row.mask&(1<<k)?old.distractors[k]:s));
 const all=[row.answer,...row.selectedDistractors];
 assert.equal(new Set(all.map(normalize)).size,4);
 assert.ok(!all.some((s,i)=>all.slice(i+1).some(t=>overlap(s,t)>=.8)));
 const type=row.pos<27?'Conversation':row.pos<35?'Announcement':'Academic Talk';
 for(const key of [type,'Form '+row.form]){
  const bucket=groups.get(key)||{total:0,before:[0,0,0,0],after:[0,0,0,0]};
  bucket.total++;
  for(const [field,ds] of [['before',row.originalDistractors],['after',row.selectedDistractors]])lengthRanks([row.answer,...ds].map(count),0).forEach((v,j)=>bucket[field][j]+=v);
  groups.set(key,bucket);
 }
}
const report=Object.fromEntries([...groups].map(([key,b])=>{
 const pct=a=>a.map(v=>Math.round(v*1000/b.total)/10);
 assert.ok(Math.max(...b.after)/b.total<=.4,'Length rank concentration: '+key);
 return [key,{total:b.total,before:pct(b.before),after:pct(b.after)}];
}));
console.log(JSON.stringify({items:p.items.length,active:false,semanticAcceptance:'pending',groups:report},null,2));
