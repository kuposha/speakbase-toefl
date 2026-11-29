'use strict';
// Content-only audit: never treats missing or unplayed audio as verified.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c=vm.createContext({});
for(const f of ['exam-reading-academic.js','exam-reading-data.js','exam-listening-data.js','exam-listening-extra.js','exam-listening-init.js','exam-writing-data.js','exam-speaking-data.js','exam-history-data.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c,{filename:f});
const runner=fs.readFileSync('exam-studio.js','utf8');vm.runInContext(runner.slice(0,runner.indexOf('function examCounts')),c);
const get=expression=>JSON.parse(vm.runInContext('JSON.stringify('+expression+')',c));
const forms=get('Array.from({length:24},(_,f)=>Array.from({length:4},(_,s)=>examItems(f,s)))');
const old=get('readingPracticeFormsAcademic8'), previous=get('readingPracticeFormsCloze13');const texts=get('readingClozePackage13Texts');
const counts=[{'Complete the Words':30,'Read in Daily Life':5,'Read an Academic Passage':15},{'Listen and Choose a Response':17,'Listen to a Conversation':10,'Listen to an Announcement':8,'Listen to an Academic Talk':12},{'Build a Sentence':10,'Write an Email':1,'Write for an Academic Discussion':1},{'Listen and Repeat':7,'Take an Interview':4}];
const groupCounts=[{'Complete the Words':3,'Read in Daily Life':2,'Read an Academic Passage':3},{'Listen and Choose a Response':17,'Listen to a Conversation':5,'Listen to an Announcement':4,'Listen to an Academic Talk':3}];
const seen=Array.from({length:4},()=>new Set());
const words=s=>[...s.matchAll(/[A-Za-z]+(?:'[A-Za-z]+)?/g)];
const tokenize=s=>s.toLowerCase().replace(/[’‘]/g,"'").replace(/[.!?,;:]+/g,'').split(/\s+/).sort().join(' ');
let itemCount=0,clozeCount=0,choiceCount=0,tokenCount=0,modelCount=0;
for(const [f,sections] of forms.entries()){
 for(const [s,items] of sections.entries()){
  assert.deepEqual(get(`examAttemptItems({form:${f},bankVersion:'20261128-speaking29'},${s})`),items);
  assert.deepEqual(get(`examAttemptItems({form:${f},bankVersion:'20261128-academic16'},${s})`),s===0?get('readingPracticeFormsAcademic16['+f+']'):s===1?get('listeningPracticeFormsDaily18['+f+']'):s===2?get('writingPracticeFormsResponse22['+f+']'):get(`examItems(${f},${s},true)`));
  assert.deepEqual(get(`examAttemptItems({form:${f},bankVersion:'20261128-academic15'},${s})`),s===0?get('readingPracticeFormsAcademic15['+f+']'):s===1?get('listeningPracticeFormsDaily18['+f+']'):s===2?get('writingPracticeFormsResponse22['+f+']'):get(`examItems(${f},${s},true)`));
  assert.deepEqual(get(`examAttemptItems({form:${f},bankVersion:'20261128-cloze13'},${s})`),s===0?previous[f]:s===1?get('listeningPracticeFormsDaily18['+f+']'):s===2?get('writingPracticeFormsResponse22['+f+']'):get(`examItems(${f},${s},true)`));
  const actual={};for(const item of items){actual[item.type]=(actual[item.type]||0)+1;assert.ok(item.source.trim()&&item.ask.trim()&&item.why.trim());const key=JSON.stringify([item.source,item.ask]);assert.ok(!seen[s].has(key),`Repeated prompt ${f+1}/${s}/${item.ask}`);seen[s].add(key);itemCount++;
   if(item.options){assert.equal(item.options.length,4);assert.equal(new Set(item.options).size,4);assert.ok(item.options.includes(item.answer));choiceCount++;}
   if(item.tokens){for(const answer of [].concat(item.answer)){assert.equal(tokenize(answer),tokenize(item.tokens.join(' ')),`Token mismatch ${f+1}/${item.ask}/${answer}`);tokenCount++;}}
   if(item.model){assert.ok(item.model.trim());assert.ok(item.why.includes(item.model));modelCount++;}
  }assert.deepEqual(actual,counts[s]);
  if(s<2)for(const [type,n] of Object.entries(groupCounts[s]))assert.equal(new Set(items.filter(i=>i.type===type).map(i=>i.source)).size,n);
 }
 for(let j=0;j<3;j++){
  const text=texts[f*3+j],items=sections[0].slice(j*10,j*10+10),firstEnd=text.indexOf('.')+1,wordList=words(text),targets=wordList.filter(w=>w.index>=firstEnd).filter((w,i)=>i%2===1).slice(0,10);
  assert.ok(wordList.length>=70&&wordList.length<=100);assert.equal(targets.length,10);assert.ok(items.every(i=>i.source===items[0].source));assert.ok(items[0].source.startsWith(text.slice(0,firstEnd)));let source=items[0].source;
  for(const [i,target] of targets.entries()){
   const word=target[0],split=Math.floor(word.length/2),prefix=word.slice(0,split),suffix=word.slice(split),mask=prefix+'_'.repeat(suffix.length);const item=items[i];assert.equal(item.answer,suffix);assert.ok(item.ask.includes(mask));assert.ok(item.why.includes('Complete word: '+word+'.'));const placeholder='('+(i+1)+') '+mask;assert.ok(source.includes(placeholder));source=source.replace(placeholder,prefix+item.answer);clozeCount++;
  }assert.equal(source,text);
 }
 assert.deepEqual(previous[f].slice(30),old[f].slice(30));
 assert.deepEqual(get(`readingPracticeFormsAcademic16[${f}].slice(30,35)`),old[f].slice(30,35));
 if(f===0)assert.deepEqual(sections[0].slice(45),old[f].slice(45));
 if(f===0)assert.deepEqual(sections[0].slice(40,45),old[f].slice(40,45));
 if(f<22)assert.deepEqual(sections[0].slice(35,40),old[f].slice(35,40));
 assert.deepEqual(get(`examAttemptItems({form:${f},bankVersion:'20261126-academic8'},0)`),old[f]);
}
assert.equal(itemCount,2880);assert.equal(clozeCount,720);assert.equal(modelCount,48);
console.log(`PASS: 24 forms / 96 sections / ${itemCount} items; ${clozeCount} C-test gaps in 72 distinct passages; ${choiceCount} multiple-choice keys; ${tokenCount} accepted sentence token multisets; ${modelCount} writing model links; unchanged non-target Reading and both historical versions. Audio and semantic uniqueness not verified.`);
