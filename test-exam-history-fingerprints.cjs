'use strict';
const fs=require('fs'),vm=require('vm'),crypto=require('crypto'),assert=require('node:assert/strict');
const c=vm.createContext({});
for(const f of ['exam-reading-academic.js','exam-reading-data.js','exam-listening-data.js','exam-listening-extra.js','exam-listening-init.js','exam-writing-data.js','exam-speaking-data.js','exam-history-data.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const runner=fs.readFileSync('exam-studio.js','utf8');vm.runInContext(runner.slice(0,runner.indexOf('function examCounts')),c);
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
const hash=v=>crypto.createHash('sha256').update(JSON.stringify(canonical(v))).digest('hex');
const refs=JSON.parse(fs.readFileSync('exam-history-fingerprints.json','utf8')).checks;
for(const [key,version] of [['legacy',null],['academic1','20261126-academic1'],['current','20261126-academic8']])for(let s=0;s<3;s++){
 const all=JSON.parse(vm.runInContext(`JSON.stringify(Array.from({length:24},(_,form)=>examAttemptItems({form,bankVersion:${JSON.stringify(version)}},${s})))`,c));
 assert.equal(hash(all),refs[key][s],key+' / section '+s);
}
for(const [key,version] of [['cloze13','20261128-cloze13'],['academic14','20261128-academic14'],['academic15','20261128-academic15'],['academic16','20261128-academic16'],['daily18','20261128-daily18'],['response19','20261128-response19'],['response20','20261128-response20'],['response21','20261128-response21'],['response22','20261128-response22'],['writing23','20261128-writing23'],['response24','20261128-response24'],['conversation25','20261128-conversation25'],['listening26','20261128-listening26'],['speaking28','20261128-speaking28'],['speaking29','20261128-speaking29']])for(let s=0;s<4;s++){
 const all=JSON.parse(vm.runInContext(`JSON.stringify(Array.from({length:24},(_,form)=>examAttemptItems({form,bankVersion:${JSON.stringify(version)}},${s})))`,c));
 assert.equal(hash(all),refs[key][s],key+' / section '+s);
}
for(let v=2;v<=7;v++)assert.throws(()=>vm.runInContext(`examAttemptItems({form:0,bankVersion:'20261126-academic${v}'},2)`,c),/Unsupported exam bank/);
for(let s=0;s<4;s++)assert.throws(()=>vm.runInContext(`examAttemptItems({form:0,bankVersion:'unknown'},${s})`,c),/Unsupported exam bank/);
assert.ok(runner.includes('examUnavailableReview(a,i)')&&runner.includes('examArchiveUnavailable()'));
console.log('PASS 69 whole-bank SHA-256 fingerprints (51048 item slots), 6 ambiguous intermediate Writing versions and 4 unknown sections rejected; preservation UI static check.');
