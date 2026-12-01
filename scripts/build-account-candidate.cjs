'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),out=path.join(root,'candidate-bundle');
const preflight=require('./release-preflight.cjs').preflight(root);
assert.equal(preflight.staticPackagingReady,true,JSON.stringify(preflight.blockers));
assert.equal(preflight.releaseApproved,false);
assert.ok(fs.existsSync(path.join(root,'INTEGRATION-PACKAGE42.md')),'Only an unapproved integration candidate may use this command');
const count=require('./package-pages.cjs').build(root);
assert.ok(!fs.existsSync(out),'Use a fresh disposable checkout');
fs.mkdirSync(out);fs.renameSync(path.join(root,'_site'),path.join(out,'site'));
const files=[];
function walk(dir,base=''){for(const name of fs.readdirSync(dir).sort()){const abs=path.join(dir,name),rel=base+name,stat=fs.lstatSync(abs);assert.ok(!stat.isSymbolicLink());if(stat.isDirectory())walk(abs,rel+'/');else{assert.ok(stat.isFile());const b=fs.readFileSync(abs);files.push({path:rel,bytes:b.length,sha256:crypto.createHash('sha256').update(b).digest('hex')});}}}
walk(path.join(out,'site'));assert.equal(files.length,count);
// Keep original entry bytes, but bundle the exact generated candidate's
// modules and server dependencies. Only the server allowlist is HTTP-visible.
const {modules}=require('./staging-cloud-entry.cjs');
const stagingSources=[
 ...modules.map(n=>'database/staging/'+n),'database/staging/cloud-host.cjs',
 'database/staging/first-run.css','database/staging/v5-finish.css',
 ...['staging-cloud-entry.cjs','staging-cloud-preview.cjs','account-preview.cjs','public-assets.cjs','exam-audio-inventory.cjs'].map(n=>'scripts/'+n)
];
const {checkedFile}=require('./public-assets.cjs');
for(const name of stagingSources){
 const dest=path.join(out,'site',name);fs.mkdirSync(path.dirname(dest),{recursive:true});
 fs.copyFileSync(checkedFile(root,name),dest,fs.constants.COPYFILE_EXCL);
}
const sqlNames=['live-baseline.sql','access-contract.sql','initial-setup.sql','editorial-contract.sql','learning-entitlement-contract.sql','product-metrics-contract.sql','release-v2-contract.sql','release-v2-metrics.sql'];
fs.mkdirSync(path.join(out,'staging-schema'));
for(const n of sqlNames)fs.copyFileSync(checkedFile(root,'database/staging/'+n),path.join(out,'staging-schema',n));
fs.copyFileSync(checkedFile(root,'database/staging/README.md'),path.join(out,'staging-schema','README.md'));
fs.copyFileSync(checkedFile(root,'database/staging/LIVE-ACCEPTANCE-RUNBOOK.md'),path.join(out,'staging-schema','LIVE-ACCEPTANCE-RUNBOOK.md'));
fs.copyFileSync(checkedFile(root,'database/staging/EXISTING-ACCOUNT-CUTOVER.md'),path.join(out,'staging-schema','EXISTING-ACCOUNT-CUTOVER.md'));
fs.copyFileSync(checkedFile(root,'database/staging/live-rest-smoke.cjs'),path.join(out,'site/database/staging/live-rest-smoke.cjs'));
fs.copyFileSync(checkedFile(root,'database/staging/live-operator-qa.cjs'),path.join(out,'site/database/staging/live-operator-qa.cjs'));
fs.copyFileSync(checkedFile(root,'scripts/RUN-STAGING-QA.ps1'),path.join(out,'RUN-STAGING-QA.ps1'));
files.length=0;walk(path.join(out,'site'));assert.equal(files.length,count+stagingSources.length+2);
const generated=require(path.join(out,'site','scripts','staging-cloud-entry.cjs')).generate({url:'https://example-staging.supabase.co',key:'sb_publishable_synthetic_only'});
new (require('node:vm').Script)(generated.cloud);
new (require('node:vm').Script)(generated.grammarEngine);
assert.ok(generated.html.includes('database/staging/v5-finish.css')&&generated.html.includes('database/staging/admin-studio.cjs'));
assert.ok(!generated.cloud.includes('arkxkmeqrmtgzkbomdmd.supabase.co'));
assert.ok(files.some(x=>x.path==='cloud.js')&&files.filter(x=>x.path.startsWith('audio/exam-speaking-29/')).length===96);
assert.ok(!files.some(x=>/(?:^|\/)(?:\.env|\.git|generation-log\.json|qa|materials)(?:\/|$)/.test(x.path)));
fs.writeFileSync(path.join(out,'asset-manifest.json'),JSON.stringify({commit:process.env.GITHUB_SHA||'local',releaseApproved:false,staticPackagingReady:true,mode:'isolated-staging',originalPublicAssetCount:count,stagingSourceCount:stagingSources.length+2,files},null,2)+'\n');
fs.copyFileSync(path.join(root,'scripts','serve-account-candidate.cjs'),path.join(out,'serve.cjs'));
fs.copyFileSync(path.join(root,'RELEASE-ACCEPTANCE.md'),path.join(out,'README.md'));
// Include the complete local AI service, never private configuration or model/cache files.
const aiNames=['.env.example','.gitignore','.dockerignore','Dockerfile','LICENSE','README.md','THIRD_PARTY_NOTICES.md','app.py','docker-compose.gpu.yml','docker-compose.preview.yml','docker-compose.yml','grammar-catalog.json','grammar_compact_feedback.py','grammar_acceptance.py','requirements.txt','run-acceptance.ps1','run_acceptance.py','screen_real_text.py','screen_real_speech.py','scoring.py','setup-ai.ps1','speaking29-acceptance-cases.json','speaking_acceptance.py','check-ai-hardware.ps1','test_local_limits.py','test_acceptance33.py','test_assessment.py','test_grammar_curriculum.py','test_grammar_compact_feedback.py','test_grammar_reconstructed_feedback.py','test_grammar_contextual_quote.py','test_grammar_evidence_index.py','test_grammar_false_corrections.py','test_grammar_clause_grounding.py','test_grammar_semantic_preservation.py','test_grammar_pilot.py','test_open_response.py','qa-qwen35-audit.py','test_qwen35_audit.py','test_scoring.py','test_speaking_audio29.py','test_speaking_practice29.py','writing-model-cases.json','writing_acceptance.py'];
fs.mkdirSync(path.join(out,'ai-engine'));
for(const name of aiNames){
 const from=path.join(root,'ai-engine',name);const stat=fs.lstatSync(from);assert.ok(stat.isFile()&&!stat.isSymbolicLink(),name);
 fs.copyFileSync(from,path.join(out,'ai-engine',name));
}
// Supply the two exact local fixtures required by the bundled audio test.
// Keep generator and manifest outside the served site and never run synthesis here.
fs.mkdirSync(path.join(out,'scripts'));
for(const name of ['scripts/generate-speaking29-audio.py','speaking29-audio-manifest.json']){
 fs.copyFileSync(checkedFile(root,name),path.join(out,name),fs.constants.COPYFILE_EXCL);
}
assert.ok(!fs.existsSync(path.join(out,'ai-engine','.env')));
fs.writeFileSync(path.join(out,'CHECK-AI-HARDWARE.cmd'),'@echo off\r\ncd /d "%~dp0ai-engine"\r\npowershell -NoProfile -File check-ai-hardware.ps1\r\npause\r\n');
fs.writeFileSync(path.join(out,'STOP-AI.cmd'),'@echo off\r\ncd /d "%~dp0ai-engine"\r\ndocker compose --profile phone stop ai-engine ollama cloudflared\r\npause\r\n');
fs.writeFileSync(path.join(out,'START-AI.cmd'),'@echo off\r\ncd /d "%~dp0ai-engine"\r\npowershell -NoProfile -File setup-ai.ps1\r\npause\r\n');
console.log('Bundled '+aiNames.length+' explicitly allowlisted AI source/setup files; no tokens or model weights.');

fs.writeFileSync(path.join(out,'RUN-STAGING-QA.cmd'),'@echo off\r\ncd /d "%~dp0"\r\npowershell -NoProfile -File RUN-STAGING-QA.ps1\r\npause\r\n');
fs.writeFileSync(path.join(out,'START.cmd'),'@echo off\r\ncd /d "%~dp0"\r\nnode serve.cjs --isolated-staging\r\npause\r\n');
console.log(JSON.stringify({assets:files.length,audio:files.filter(x=>x.path.startsWith('audio/')).length,bytes:files.reduce((n,x)=>n+x.bytes,0),releaseApproved:false}));
