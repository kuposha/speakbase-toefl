'use strict';
const fs=require('node:fs'),path=require('node:path');
const {entryAssets,checkedFile,checkPracticeAudio}=require('./public-assets.cjs');
const {inventory}=require('./exam-audio-inventory.cjs');
const {checkSpeakingAudio}=require('./check-speaking29-audio.cjs');
const {checkOriginalAudio}=require('./check-original-audio.cjs');
function preflight(root=path.resolve(__dirname,'..')){
 const assets=entryAssets(root),missingAssets=[];for(const name of assets)try{checkedFile(root,name)}catch(error){missingAssets.push({name,error:error.message});}
 const exam=inventory(root),practice=checkPracticeAudio(root),counts={},originalAudio=checkOriginalAudio(root,exam);
 for(const row of exam)if(row.status==='header-ok')try{checkedFile(root,row.path)}catch{row.status='invalid';}
 for(const r of exam){const group=r.path.split('/')[1];counts[group]??={total:0,missing:0,invalid:0,'header-ok':0};counts[group].total++;counts[group][r.status]++;}
 let speaking29={ok:false};try{speaking29={ok:true,verified:checkSpeakingAudio(root)}}catch(error){speaking29.error=error.message;}
 const blockers=[];if(missingAssets.length)blockers.push('Missing/unsafe public assets: '+missingAssets.length);if(exam.some(r=>r.status!=='header-ok'))blockers.push('Missing/invalid exam audio: '+exam.filter(r=>r.status!=='header-ok').length);if(practice.some(r=>!r.ok))blockers.push('Missing/invalid legacy practice audio: '+practice.filter(r=>!r.ok).length);if(!speaking29.ok)blockers.push('Speaking29 provenance check not passed');if(!originalAudio.ok)blockers.push('Original Git audio tree check not passed');
 return {version:33,staticPackagingReady:blockers.length===0,releaseApproved:false,publicAssets:{total:assets.length,missing:missingAssets},examAudio:counts,practiceAudio:practice,speaking29,originalAudio,localAIConfigPresent:fs.existsSync(path.join(root,'ai-engine','.env')),blockers,manualAcceptance:['Listen to original and new audio against scripts','Two real accounts, recovery, cross-device sync and isolation','Real microphone recording, cross-device playback and storage ownership','Real grammar and Speaking AI acceptance and Writing feedback','User visual acceptance and difficulty calibration','Approve publication separately']};
}
if(require.main===module){try{const result=preflight();console.log(JSON.stringify(result,null,2));if(!result.staticPackagingReady)process.exitCode=1;}catch(error){console.error(error.message);process.exitCode=1;}}
module.exports={preflight};
