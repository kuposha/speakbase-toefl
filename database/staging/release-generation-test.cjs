'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {generate,generateRelease}=require('../../scripts/staging-cloud-entry.cjs'),{validateApproval,gates}=require('../../scripts/release-approval.cjs');
const url='https://arkxkmeqrmtgzkbomdmd.supabase.co',key='sb_publishable_synthetic_only',sourceSha='1'.repeat(40);
// Synthetic test record explicitly does NOT authorize any actual release.
const fixture={sourceSha,releaseApproved:true,ownerAcceptance:'SYNTHETIC TEST ONLY',qualifiedModel:'fixture-model',aiOrigin:'https://ai.example.test',modelDigest:'2'.repeat(64),gates:Object.fromEntries(gates.map(g=>[g,{status:'pass',evidence:'Synthetic fixture only'}]))};
assert.throws(()=>generate({url,key}),/Separate/);
assert.throws(()=>generateRelease({url,key,sourceSha}),/approval/);
assert.throws(()=>generateRelease({url,key,sourceSha:'3'.repeat(40),approval:fixture}),/approval/);
assert.throws(()=>generateRelease({url:'https://example-staging.supabase.co',key,sourceSha,approval:fixture}),/exact working project/);
assert.throws(()=>generateRelease({url,key:'sb_secret_fake',sourceSha,approval:fixture}),/publishable/);
for(const gate of gates){const invalid=structuredClone(fixture);invalid.gates[gate].status='pending';assert.throws(()=>validateApproval(invalid,sourceSha),/Missing release evidence/);}
const {staticPolicy}=require('../../scripts/build-static-staging.cjs');
assert.match(staticPolicy(url,fixture.aiOrigin),/connect-src https:\/\/arkxkmeqrmtgzkbomdmd\.supabase\.co http:\/\/127\.0\.0\.1:8765 https:\/\/ai\.example\.test;/);
assert.doesNotMatch(staticPolicy(url),/ai\.example\.test/);
for(const origin of [undefined,'http://ai.example.test','https://*.example.test','https://ai.example.test/path','https://ai.example.test; connect-src *','https://user@ai.example.test','https://ai.example.test?x=1','https://localhost']){
 assert.throws(()=>validateApproval({...fixture,aiOrigin:origin},sourceSha),/HTTPS AI origin/);
}
const output=generateRelease({url,key,sourceSha,approval:fixture});
new vm.Script(output.cloud);
assert.ok(output.cloud.includes(url)&&output.cloud.includes("cloud.from('learning_progress_v2')")&&output.cloud.includes("cloud.storage.from('user-files-v2')")&&output.html.includes('database/staging/cloud-entry.cjs'));
assert.ok(!output.cloud.includes("cloud.from('learning_progress')"));
console.log('PASS pure release generation with synthetic key and fake approval record; all eight release gates required; no network, no actual approval or deployment');
