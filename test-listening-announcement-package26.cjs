'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c=vm.createContext({});
for(const f of ['exam-listening-data.js','exam-listening-extra.js','exam-listening-init.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c,{filename:f});
const get=s=>JSON.parse(vm.runInContext('JSON.stringify('+s+')',c));
const cards=get('reviewedAnnouncementsPackage26'),old=get('listeningPracticeFormsConversation25'),current=get('listeningPracticeFormsAnnouncement26Only'),manifest=get('listeningExamAudio');
assert.equal(cards.length,96);let changed=0,unchanged=0;const explains=new Set();const positions=[0,0,0,0];
for(let f=0;f<24;f++)for(let p=0;p<47;p++){
 const a=old[f][p],b=current[f][p];
 if(f>=12&&p>=27&&p<35){const card=cards[(f-12)*8+p-27];assert.equal(card.form,f);assert.equal(card.pos,p);assert.notDeepEqual(a,b);assert.equal(b.type,'Listen to an Announcement');assert.equal(b.source,a.source);assert.equal(b.audio,a.audio);assert.equal(b.answer,a.answer);assert.equal(b.ask,a.ask);assert.equal(a.options.indexOf(a.answer),b.options.indexOf(b.answer));assert.equal(b.why,card.why);assert.equal(new Set(b.options).size,4);assert.deepEqual(new Set(b.options),new Set([b.answer,...card.distractors]));assert.ok(b.why.length>=70&&!explains.has(b.why));explains.add(b.why);positions[b.options.indexOf(b.answer)]++;changed++;}else{assert.deepEqual(a,b);unchanged++;}
 const entry=manifest.find(x=>x.audio===b.audio);assert.ok(entry);assert.equal(entry.source,b.source);
}
assert.equal(changed,96);assert.equal(unchanged,1032);console.log(`PASS ${changed} revised announcement items, ${unchanged} unchanged items, 1128 unchanged spoken prompts and audio paths; key positions ${positions.join('/')}. Semantic uniqueness and real audio not certified.`);
