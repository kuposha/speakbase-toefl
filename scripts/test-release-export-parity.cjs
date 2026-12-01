'use strict';
// Rehearse exact approved-export byte generation only, using synthetic evidence
// and key. Never persist an approval or connect to a real endpoint.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),crypto=require('node:crypto'),cp=require('node:child_process');
const root=path.resolve(__dirname,'..');
const {build,buildApprovedRelease,buildDesktopRelease,staticPolicy}=require('./build-static-staging.cjs');
const {gates,validateApproval,validateDesktopApproval}=require('./release-approval.cjs');
const sha=x=>crypto.createHash('sha256').update(x).digest('hex');
const prod='https://arkxkmeqrmtgzkbomdmd.supabase.co',stage='https://example-staging.supabase.co',ai='https://ai.example.test',key='sb_publishable_synthetic_only';
const commit=cp.execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim();
const fixture={sourceSha:commit,releaseApproved:true,ownerAcceptance:'SYNTHETIC TEST ONLY',qualifiedModel:'fixture-model',aiOrigin:ai,modelDigest:'2'.repeat(64),gates:Object.fromEntries(gates.map(g=>[g,{status:'pass',evidence:'SYNTHETIC TEST ONLY'}]))};
const desktop={sourceSha:commit,desktopStudyApproved:true,scope:'personal-desktop-study',ownerAcceptance:'SYNTHETIC TEST ONLY',aiMode:'optional-local-unqualified',mobileAI:false,publicReleaseApproved:false,gates:Object.fromEntries(['hostedAuthStorage','backupPreserved','cutoverApproved'].map(g=>[g,{status:'pass',evidence:'SYNTHETIC TEST ONLY'}]))};
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'sb-release-export-parity-'));
const paths=['stage','release','release-repeat'].map(x=>path.join(temp,x));
function read(dir,name){return fs.readFileSync(path.join(dir,name));}
function actualFiles(dir,rel=''){const files=[];for(const ent of fs.readdirSync(dir,{withFileTypes:true})){assert.ok(!ent.isSymbolicLink());const name=rel+ent.name;if(ent.isDirectory())files.push(...actualFiles(path.join(dir,ent.name),name+'/'));else{assert.ok(ent.isFile());files.push(name);}}return files.sort();}
function digest(dir,files){return Object.fromEntries(files.map(n=>[n,sha(read(dir,n))]));}
function normalizeCloud(s){
 return s.replaceAll(stage,'<PROJECT_ORIGIN>').replaceAll(prod,'<PROJECT_ORIGIN>').replaceAll('speakbase.release-v2.example-staging.','<RELEASE_NAMESPACE>').replaceAll('speakbase.release-v2.arkxkmeqrmtgzkbomdmd.','<RELEASE_NAMESPACE>');
}
function normalizeHtml(s){return s.replace(/cloud\.js\?v=[a-f0-9]{16}/g,'cloud.js?v=<HASH>').replaceAll(staticPolicy(stage),'<CSP>').replaceAll(staticPolicy(prod,ai),'<CSP>');}
try{
 assert.throws(()=>buildApprovedRelease({url:prod,key,output:paths[1],sourceSha:commit,approval:{...fixture,sourceSha:'0'.repeat(40)}}),/approval/);
 assert.equal(fs.existsSync(paths[1]),false);
 for(const gate of gates){const invalid=structuredClone(fixture);delete invalid.gates[gate];assert.throws(()=>validateApproval(invalid,commit),/Missing release evidence/);}
 const a=build({url:stage,key,output:paths[0]}),b=buildApprovedRelease({url:prod,key,output:paths[1],sourceSha:commit,approval:fixture}),c=buildApprovedRelease({url:prod,key,output:paths[2],sourceSha:commit,approval:fixture});
 assert.equal(a.releaseApproved,false);assert.equal(b.releaseApproved,true);assert.equal(c.releaseApproved,true);
 assert.deepEqual(a.files,b.files);assert.deepEqual(b.files,c.files);
 for(let i=0;i<paths.length;i++)assert.deepEqual(actualFiles(paths[i]),a.files);
 const newAudio=b.files.filter(n=>n.startsWith('audio/exam-listening-topic-20261201/'));assert.equal(newAudio.length,fs.existsSync(path.join(root,'qa/combined-exam-materialization.json'))?17:0);
 const stageHashes=digest(paths[0],a.files),releaseHashes=digest(paths[1],b.files),repeatedHashes=digest(paths[2],c.files);
 assert.deepEqual(releaseHashes,repeatedHashes,'Reproducible output');
 const changed=b.files.filter(n=>stageHashes[n]!==releaseHashes[n]);
 assert.deepEqual(changed,['cloud.js','index.html']);
 const sc=read(paths[0],'cloud.js').toString('utf8'),pc=read(paths[1],'cloud.js').toString('utf8');
 const sh=read(paths[0],'index.html').toString('utf8'),ph=read(paths[1],'index.html').toString('utf8');
 assert.equal(normalizeCloud(sc),normalizeCloud(pc),'Unreviewed production-only code difference');
 assert.equal(normalizeHtml(sh),normalizeHtml(ph),'Unreviewed production-only HTML difference');
 assert.ok(pc.includes(prod)&&!pc.includes(stage)&&pc.includes('speakbase.release-v2.arkxkmeqrmtgzkbomdmd.'));
 assert.ok(pc.includes("cloud.from('learning_progress_v2')")&&!pc.includes("cloud.from('learning_progress')"));
 assert.ok(pc.includes("cloud.storage.from('user-files-v2')")&&!pc.includes("cloud.storage.from('user-files')"));
 assert.ok(ph.includes(staticPolicy(prod,ai))&&!ph.includes(stage));
 assert.ok(!sh.includes(ai));
 for(const n of b.files){
  assert.ok(!/(^|\/)(?:\.env|\.git|qa|scripts|ai-engine|staging-schema|generation-log\.json)(\/|$)/.test(n),n);
  assert.ok(!/\.(?:sql|cjs|py|ps1|age)$/i.test(n),n);
  if(n.startsWith('audio/exam-listening-topic-20261201/'))assert.match(n,/^audio\/exam-listening-topic-20261201\/24-(?:[1-9]|1[0-7])\.wav$/);
 }
 for(const [html,hashes] of [[sh,stageHashes],[ph,releaseHashes]]){
  const hrefs=[...html.matchAll(/(?:src|href)="([^"?#]+)(?:\?v=([a-f0-9]+))?"/g)];
  const cloud=hrefs.filter(m=>m[1]==='cloud.js');assert.equal(cloud.length,1);assert.equal(cloud[0][2],hashes['cloud.js'].slice(0,16));
  for(const name of ['exam-studio.js','grammar-lesson-engine.js','editorial-candidate.js','ai-review.js','database/staging/cloud-entry.js','database/staging/v5-finish.css','database/staging/first-run.css']){
   const m=hrefs.find(x=>x[1]===name);assert.ok(m,name);assert.equal(m[2],hashes[name].slice(0,16),name+' cache bust');
  }
 }
 const desktopPath=path.join(temp,'desktop');
 for(const bad of [{...desktop,desktopStudyApproved:false},{...desktop,sourceSha:'0'.repeat(40)},{...desktop,mobileAI:true},{...desktop,publicReleaseApproved:true},{...desktop,gates:{...desktop.gates,backupPreserved:null}}]){
  assert.throws(()=>buildDesktopRelease({url:prod,key,output:desktopPath,sourceSha:commit,approval:bad}));assert.equal(fs.existsSync(desktopPath),false);
 }
 assert.throws(()=>validateApproval(desktop,commit));
 assert.throws(()=>validateDesktopApproval(fixture,commit));
 const d=buildDesktopRelease({url:prod,key,output:desktopPath,sourceSha:commit,approval:desktop});
 assert.equal(d.releaseApproved,false);assert.deepEqual(d.files,b.files);
 const dh=digest(desktopPath,d.files);assert.deepEqual(d.files.filter(n=>dh[n]!==releaseHashes[n]),['index.html']);
 const desktopHtml=read(desktopPath,'index.html').toString('utf8');
 assert.ok(desktopHtml.includes(staticPolicy(prod))&&!desktopHtml.includes(ai));
 assert.throws(()=>buildApprovedRelease({url:prod,key,output:paths[1],sourceSha:commit,approval:fixture}),/Refuse existing/);
 assert.deepEqual(digest(paths[1],b.files),releaseHashes,'Existing output must stay intact');
 const report={sourceSha:commit,sourceApplicationSha:'9535dbb757e2b98e6373636d9f0e2fa2e5ef8a75',syntheticOnly:true,releaseApproved:false,deployed:false,files:b.files.length,unchangedBetweenModes:b.files.length-2,changed,repeatHashesMatch:b.files.length,exactCloudNormalization:true,exactHtmlNormalization:true,externalNetwork:false,releaseHashes,manualAcceptanceRequired:true};
 const out=process.env.QA_RELEASE_PARITY_REPORT;assert.ok(out);fs.writeFileSync(out,JSON.stringify(report,null,2)+'\n',{flag:'wx'});
 console.log(JSON.stringify({...report,releaseHashes:undefined},null,2));
}finally{fs.rmSync(temp,{recursive:true,force:true});}
