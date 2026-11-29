'use strict';
const fs=require('node:fs'),path=require('node:path');
const {entryAssets,checkedFile,checkPracticeAudio,practiceAudio}=require('./public-assets.cjs');
const {inventory,assertExamAudio}=require('./exam-audio-inventory.cjs');
const {checkSpeakingAudio}=require('./check-speaking29-audio.cjs');
const {checkOriginalAudio}=require('./check-original-audio.cjs');
// Stage allowlisted assets only. Reports, personal files, extra audio and generation logs must not enter Pages.
function stageSite(root,names){
 root=path.resolve(root);names=[...new Set(names)];
 const files=names.map(name=>[name,checkedFile(root,name)]);
 const output=path.join(root,'_site');
 if(fs.existsSync(output)||fs.lstatSync(output,{throwIfNoEntry:false})){const stat=fs.lstatSync(output);if(stat.isSymbolicLink()||!stat.isDirectory())throw Error('Unsafe _site destination');}
 const stage=fs.mkdtempSync(path.join(root,'.site-stage-')),fresh=path.join(stage,'site'),old=path.join(stage,'previous');fs.mkdirSync(fresh);
 let backedUp=false;
 try{
  for(const [name,file] of files){const target=path.join(fresh,name);fs.mkdirSync(path.dirname(target),{recursive:true});fs.copyFileSync(file,target,fs.constants.COPYFILE_EXCL);}
  if(fs.existsSync(output)){fs.renameSync(output,old);backedUp=true;}
  try{fs.renameSync(fresh,output);}catch(error){if(backedUp){fs.renameSync(old,output);backedUp=false;}throw error;}
  if(backedUp){fs.rmSync(old,{recursive:true});backedUp=false;}
 }finally{if(!backedUp)fs.rmSync(stage,{recursive:true,force:true});}
 return names.length;
}
function build(root=path.resolve(__dirname,'..')){
 // Do not deploy the revised interview bank with missing or stale recordings.
 assertExamAudio(root);checkSpeakingAudio(root);
 const bad=checkPracticeAudio(root).filter(r=>!r.ok);if(bad.length)throw Error('Missing/invalid original practice audio: '+bad.map(r=>r.name).join(', '));
 const rows=inventory(root);if(!checkOriginalAudio(root,rows).ok)throw Error('Original audio does not match pinned Git tree');
 return stageSite(root,[...entryAssets(root),...practiceAudio,...rows.map(r=>r.path)]);
}
if(require.main===module)console.log('Packaged '+build()+' allowlisted public files. No deployment performed.');
module.exports={stageSite,build};
