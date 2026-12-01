'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),rows=JSON.parse(fs.readFileSync(path.join(root,'qa/writing-model-evidence-20261201.json'),'utf8'));
const c=vm.createContext({});vm.runInContext(fs.readFileSync(path.join(root,'exam-writing-data.js'),'utf8'),c);const bank=JSON.parse(vm.runInContext('JSON.stringify(writingPracticeForms)',c));
assert.equal(rows.length,48);const seen=new Set(),words=t=>(t.match(/[A-Za-z]+(?:[-'][A-Za-z]+)*/g)||[]).length;
let counts={email:0,discussion:0},min=Infinity,max=0,flags=0;
for(const r of rows){const key=r.form+':'+r.position;assert.ok(!seen.has(key));seen.add(key);const x=bank[r.form-1][r.position-1];
 assert.equal(r.source,x.source);assert.equal(r.model,x.model);assert.equal(r.type,x.type);assert.equal(r.evidence.length,3);assert.ok(r.evidence.every(e=>r.model.includes(e)&&e.length>10));assert.equal(r.independentAcceptance,'pending');
 if(r.position===11){assert.equal(r.source.split('\n').filter(l=>l.startsWith('• ')).length,3);counts.email++;}
 else {assert.equal(r.position,12);const n=words(r.model);assert.ok(n>=100);min=Math.min(n,min);max=Math.max(n,max);counts.discussion++;}
 if(r.decision==='minor-clarity-suggestion')flags++;
 else assert.equal(r.decision,'no-new-change-proposed');assert.ok(r.note.length>25);
}
assert.deepEqual(counts,{email:24,discussion:24});assert.equal(flags,1);
console.log(JSON.stringify({modelResponses:48,exactEvidenceSpans:144,counts,discussionWordRange:[min,max],minorClaritySuggestions:flags,independentAcceptance:'pending',activationAllowed:false,ledgerSha256:crypto.createHash('sha256').update(JSON.stringify(rows)).digest('hex')},null,2));
