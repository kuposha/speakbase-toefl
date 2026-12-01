'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const L=require('../qa/sentence-phrase-pilot/layout.js'),layouts=require('../qa/sentence-phrase-pilot/layouts.json');
const rows=fs.readFileSync('qa/writing-speaking-final/items.jsonl','utf8').trim().split('\n').map(JSON.parse);
assert.equal(layouts.length,10);
let keys=0,interior=0,surplus=0,phrases=0;
for(const l of layouts){
 const r=rows.find(x=>x.id===l.id);assert.equal(r.type,'Build a Sentence');
 const answers=[].concat(r.changes.acceptedAnswers||r.response);
 const n=L.validate(l);assert.ok(l.tiles.length>n);surplus++;
 if(l.parts.some(p=>p.fixed))interior++;
 if(l.tiles.some(t=>t.text.includes(' ')))phrases++;
 for(const key of answers){
  const solved=L.solve(l,key);assert.ok(solved,l.id+' '+key);assert.equal(L.assess(l,solved,answers).correct,true);
  assert.equal(L.assess(l,L.remove(l,solved,0),answers).correct,false);
  assert.deepEqual(L.state(l,JSON.parse(JSON.stringify(solved))),solved);
  const duplicate={...solved,slots:[...solved.slots]};duplicate.slots[1]=duplicate.slots[0];assert.throws(()=>L.state(l,duplicate),/Invalid saved tile/);
  const unused=l.tiles.find(t=>!solved.slots.includes(t.id));let wrong=L.remove(l,solved,0);wrong=L.place(l,wrong,unused.id,0);
  assert.equal(L.assess(l,wrong,answers).correct,false,l.id+' surplus');
  keys++;
 }
 assert.equal(L.response(l,L.state(l)).text,'');
 assert.throws(()=>L.state(l,{layoutVersion:'legacy',itemId:l.id,slots:Array(n).fill(null)}));
}
assert.equal(surplus,10);assert.ok(interior>=4);assert.equal(phrases,10);
const dup={id:'synthetic-duplicate',layoutVersion:L.VERSION,parts:[{slot:true},{fixed:'and'},{slot:true}],tiles:[{id:'t1',text:'go'},{id:'t2',text:'go'},{id:'t3',text:'goes'}],end:'.'};
assert.ok(L.assess(dup,L.solve(dup,'Go and go.'),['Go and go.']).correct);
console.log(JSON.stringify({pilot:10,acceptedKeys:keys,interiorFixed:interior,multiword:phrases,surplus,activationAllowed:false},null,2));