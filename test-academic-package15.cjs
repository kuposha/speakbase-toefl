'use strict';
// Regression tests for authored cards and isolation of the package 14 snapshot.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c=vm.createContext({});
for(const f of ['exam-reading-academic.js','exam-reading-data.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c,{filename:f});
const get=s=>JSON.parse(vm.runInContext('JSON.stringify('+s+')',c));
const cards=get('reviewedAcademicPackage15'), old=get('readingPracticeFormsAcademic14'),current=get('readingPracticeFormsAcademic15');
const first=get('academicReadingCards.map(x=>x[0])'),second=get('academicReadingCards2.map(x=>x[0])');
const expected=[...first.slice(22),...second.slice(13)];assert.deepEqual(Object.keys(cards),expected);
const words=s=>s.match(/\b[A-Za-z]+(?:[-'][A-Za-z]+)*\b/g)||[];
const changed=new Set(),positions=[0,0,0,0],asks=new Set(),explanations=new Set(),sources=new Set();let min=Infinity,max=0;
for(const [title,card] of Object.entries(cards)){
 const p=first.includes(title)?35:40,form=(p===35?first:second).indexOf(title);assert.ok(form>=0);
 const count=words(card.source).length;min=Math.min(min,count);max=Math.max(max,count);assert.ok(count>=180&&count<=220,title+': '+count);assert.equal(card.source.split('\n\n').length,3);assert.ok(!sources.has(card.source));sources.add(card.source);
 assert.deepEqual(card.questions.map(q=>q.kind),['detail','vocab','inference','purpose','main']);
 for(const [i,q] of card.questions.entries()){
  const item=current[form][p+i];changed.add(`${form}/${p+i}`);assert.notDeepEqual(item,old[form][p+i]);assert.equal(item.type,'Read an Academic Passage');assert.equal(item.source,card.source);assert.equal(item.ask,q.ask);assert.equal(item.answer,q.answer);assert.equal(item.why,q.why);assert.equal(new Set(item.options).size,4);assert.deepEqual(new Set(item.options),new Set([q.answer,...q.distractors]));
  positions[item.options.indexOf(item.answer)]++;assert.ok(!explanations.has(q.why));explanations.add(q.why);assert.ok(q.why.length>=65);
  if(q.kind==='vocab'){const target=q.ask.match(/"([^"]+)"/);assert.ok(target&&card.source.toLowerCase().includes(target[1].toLowerCase()));}
  const key=card.source+'\n'+q.ask;assert.ok(!asks.has(key));asks.add(key);
 }
}
let unchanged=0,modified=0;
for(let f=0;f<24;f++)for(let p=0;p<50;p++){
 if(changed.has(`${f}/${p}`)){assert.notDeepEqual(current[f][p],old[f][p]);modified++;}
 else {assert.deepEqual(current[f][p],old[f][p]);unchanged++;}
}
assert.equal(modified,65);assert.equal(unchanged,1135);assert.ok(positions.every(n=>n>=10&&n<=23));
console.log(`PASS: 13 original academic passages (${min}–${max} words), 65 questions / 65 distinct explanations, answer positions ${positions.join('/')}; 1135 other Reading slots unchanged. Semantic uniqueness and difficulty not certified.`);
