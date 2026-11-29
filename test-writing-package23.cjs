'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c=vm.createContext({});
for(const f of ['exam-reading-academic.js','exam-reading-data.js','exam-listening-data.js','exam-listening-extra.js','exam-listening-init.js','exam-writing-data.js','exam-speaking-data.js','exam-history-data.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const runner=fs.readFileSync('exam-studio.js','utf8');vm.runInContext(runner.slice(0,runner.indexOf('function examCounts')),c);vm.runInContext(runner.slice(runner.indexOf('function examKey('),runner.indexOf('async function examAdvance(')),c);
const get=s=>JSON.parse(vm.runInContext('JSON.stringify('+s+')',c));const old=get('writingPracticeFormsResponse22'),current=get('writingPracticeForms'),cards=get('reviewedWritingPackage23');
const changed=new Set(cards.map(x=>`${x.form}/${x.pos}`));assert.equal(changed.size,194);let keys=0,unchanged=0;
const norm=s=>s.toLowerCase().replace(/[’‘]/g,"'").replace(/[.!?,;:]+/g,'').trim().split(/\s+/).sort().join(' ');
function grade(f,p,text,bankVersion='20261128-writing23'){c.attempt={form:f,bankVersion,sections:[2],section:0,pos:p,draft:text,audioId:null,answers:{}};vm.runInContext('examSaveDraft(attempt)',c);return c.attempt.answers['2-'+p].correct;}
for(let f=0;f<24;f++)for(let p=0;p<12;p++){
 const a=old[f][p],b=current[f][p];assert.deepEqual(get(`examAttemptItems({form:${f},bankVersion:'20261128-response22'},2)[${p}]`),a);
 if(!changed.has(`${f}/${p}`)){assert.deepEqual(a,b);unchanged++;}else assert.notDeepEqual(a,b);
 assert.equal(a.type,b.type);assert.ok(b.why.length>=20);
 if(p<10){for(const answer of [].concat(b.acceptedAnswers||b.answer)){assert.equal(norm(answer),norm(b.tokens.join(' ')));assert.equal(grade(f,p,answer),true);keys++;}assert.equal(grade(f,p,'This is not a valid answer.'),false);assert.equal(grade(f,p,[].concat(a.answer)[0],'20261128-response22'),true);}
 else {assert.ok(b.model&&b.why.includes(b.model));assert.equal(grade(f,p,b.model),null);if(p===10)assert.equal(b.source.split('\n').filter(l=>l.startsWith('• ')).length,3);else assert.ok(b.ask.includes('100 words')&&b.source.includes('\n\n'));}
}
assert.equal(unchanged,94);assert.equal(cards.filter(x=>x.pos<10).length,146);assert.equal(grade(17,5,'There are fewer students in the morning group than in the evening group.'),false);assert.equal(grade(4,8,'Never have I seen an interface that is so easy to use.'),true);
console.log(`PASS 194 revised / 94 untouched Writing slots; ${keys} accepted answer variants graded by real examSaveDraft, 240 incorrect and 240 historical answer checks, 48 open answers not falsely graded; format and historical content preserved.`);
