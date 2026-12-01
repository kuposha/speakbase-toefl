'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),cp=require('node:child_process');
const {inputRows,verify}=require('./balance-listening-proposals.cjs');
const ledger=JSON.parse(fs.readFileSync('qa/listening-transcript-screen-07-09.json','utf8'));
const rows=inputRows(),review=JSON.parse(fs.readFileSync(process.env.QA_LISTENING_BALANCED_REPORT,'utf8'));
assert.equal(ledger.activationAllowed,false);assert.equal(ledger.items.length,90);assert.equal(rows.length,720);
assert.equal(new Set(ledger.items.map(x=>x.form+'/'+x.pos)).size,90);
assert.equal(ledger.forms.length,3);
for(const source of ledger.forms){
 assert.equal(cp.execFileSync('git',['hash-object',source.path],{encoding:'utf8'}).trim(),source.blob);
}
verify(rows,review.selection);
const edited=JSON.parse(fs.readFileSync('qa/listening-semantic-overrides.json','utf8'));
let n=0;
for(const item of ledger.items){
 const row=rows.find(x=>x.form+1===item.form&&x.pos===item.pos);
 assert(row&&row.ask===item.ask&&row.answer===item.answer&&row.source.includes(item.evidence));
 assert(item.reason.trim());assert.deepEqual(row.distractors,item.reviewedDistractors);
 const override=edited.items.find(x=>x.form===item.form&&x.pos===item.pos);
 assert.equal(item.decision,item.form===9&&item.pos===31?'hold-question-redesign':override?'screened-with-overlay':'screened-no-new-edit');
 if(override)n++;
}
assert.equal(n,25); // 24 new rows plus pre-existing Form 8 override.
assert.equal(review.activationAllowed,false);
console.log('PASS 90 transcript-evidence rows, 25 overlay-linked items, exact source blobs, unchanged keys; full 720-item selection verified. No human/audio acceptance.');
