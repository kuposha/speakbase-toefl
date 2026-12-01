'use strict';
// Content-level regression: structural consistency and preservation of the prior bank.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c=vm.createContext({});
for(const f of ['exam-reading-academic.js','exam-reading-data.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c,{filename:f});
const get=s=>JSON.parse(vm.runInContext('JSON.stringify('+s+')',c));
const cards=get('reviewedDailyPackage18'),old=get('readingPracticeFormsAcademic16'),current=get('readingPracticeForms');
const sources=new Set(),asks=new Set(),explanations=new Set(),positions=[0,0,0,0],kinds={};let min=Infinity,max=0,changed=0,unchanged=0;
assert.equal(cards.length,48);
for(let f=0;f<24;f++)for(let g=0;g<2;g++){
 const card=cards[f*2+g],start=g?33:30,expected=g?2:3;
 assert.equal(card.id,String(f+1).padStart(2,'0')+(g?'B':'A'));assert.equal(card.questions.length,expected);
 const count=(card.source.match(/\b[A-Za-z]+(?:[-'][A-Za-z]+)*\b/g)||[]).length;
 min=Math.min(min,count);max=Math.max(max,count);assert.ok(count>=15&&count<=150,card.id);
 assert.ok(!sources.has(card.source));sources.add(card.source);
 assert.ok(card.questions.some(q=>['purpose','inference','vocab'].includes(q.kind))||card.questions.some(q=>q.kind==='scan'));
 for(const [i,q] of card.questions.entries()){
  const item=current[f][start+i];assert.notDeepEqual(item,old[f][start+i]);assert.equal(item.type,'Read in Daily Life');assert.equal(item.source,card.source);
  assert.equal(item.ask,q.ask);assert.equal(item.answer,q.answer);assert.equal(item.why,q.why);assert.equal(new Set(item.options).size,4);assert.deepEqual(new Set(item.options),new Set([q.answer,...q.distractors]));
  assert.ok(q.why.length>=45);assert.ok(!explanations.has(q.why));explanations.add(q.why);
  const key=card.source+'\n'+q.ask;assert.ok(!asks.has(key));asks.add(key);positions[item.options.indexOf(item.answer)]++;
  kinds[q.kind]=(kinds[q.kind]||0)+1;
  if(q.kind==='vocab'){const term=q.ask.match(/"([^"]+)"/);assert.ok(term&&card.source.toLowerCase().includes(term[1].toLowerCase()));}
 }
}
for(let f=0;f<24;f++)for(let p=0;p<50;p++){
 if(p>=30&&p<35){assert.notDeepEqual(current[f][p],old[f][p]);changed++;}else{assert.deepEqual(current[f][p],old[f][p]);unchanged++;}
}
assert.equal(changed,120);assert.equal(unchanged,1080);assert.deepEqual(positions,[30,30,30,30]);assert.deepEqual(kinds,{purpose:21,inference:39,detail:42,scan:12,vocab:6});
console.log(`PASS: 48 distinct daily-life texts (${min}–${max} English word tokens), 120 original questions / explanations, choices evenly distributed; 1080 other Reading slots preserved. Difficulty and independent editorial review not certified.`);
