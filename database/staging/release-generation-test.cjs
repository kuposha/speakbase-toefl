'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {generate,generateRelease}=require('../../scripts/staging-cloud-entry.cjs'),{validateApproval,gates}=require('../../scripts/release-approval.cjs');
const url='https://arkxkmeqrmtgzkbomdmd.supabase.co',key='sb_publishable_synthetic_only',sourceSha='1'.repeat(40);
// Synthetic test record explicitly does NOT authorize any actual release.
const fixture={sourceSha,releaseApproved:true,ownerAcceptance:'SYNTHETIC TEST ONLY',qualifiedModel:'fixture-model',modelDigest:'2'.repeat(64),gates:Object.fromEntries(gates.map(g=>[g,{status:'pass',evidence:'Synthetic fixture only'}]))};
assert.throws(()=>generate({url,key}),/Separate/);
assert.throws(()=>generateRelease({url,key,sourceSha}),/approval/);
assert.throws(()=>generateRelease({url,key,sourceSha:'3'.repeat(40),approval:fixture}),/approval/);
assert.throws(()=>generateRelease({url:'https://example-staging.supabase.co',key,sourceSha,approval:fixture}),/exact working project/);
assert.throws(()=>generateRelease({url,key:'sb_secret_fake',sourceSha,approval:fixture}),/publishable/);
for(const gate of gates){const invalid=structuredClone(fixture);invalid.gates[gate].status='pending';assert.throws(()=>validateApproval(invalid,sourceSha),/Missing release evidence/);}
const output=generateRelease({url,key,sourceSha,approval:fixture});
new vm.Script(output.cloud);
assert.ok(output.cloud.includes(url)&&output.cloud.includes("cloud.from('learning_progress_v2')")&&output.cloud.includes("cloud.storage.from('user-files-v2')")&&output.html.includes('database/staging/cloud-entry.cjs'));
assert.ok(!output.cloud.includes("cloud.from('learning_progress')"));
console.log('PASS pure release generation with synthetic key and fake approval record; all eight release gates required; no network, no actual approval or deployment');
