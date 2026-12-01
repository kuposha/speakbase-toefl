'use strict';
// Compute Git SHA-1 blob/tree IDs over the exact approved original audio paths.
// This compares bytes against the pinned GitHub audio tree without a Git client or network.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {checkedFile,practiceAudio}=require('./public-assets.cjs');
const {inventory}=require('./exam-audio-inventory.cjs');
const ORIGINAL_TREE='e9c3806dcd07d6734f5e0f07eb2e2a00b5e018c5';
const ORIGINAL_GROUPS={'exam-listening':'1b45255ee3283f2d7cf0c54f4dd980097b1b89e3','exam-speaking':'152b3ecada79d258ccabbcd0455f705434e79398'};
const gitHash=(kind,data)=>crypto.createHash('sha1').update(`${kind} ${data.length}\0`).update(data).digest('hex');
function treeHash(entries){
 // Git sorts directories as though their names ended with a slash.
 const sorted=[...entries].sort((a,b)=>Buffer.compare(Buffer.from(a.name+(a.mode==='40000'?'/':'')),Buffer.from(b.name+(b.mode==='40000'?'/':''))));
 return gitHash('tree',Buffer.concat(sorted.map(({mode,name,sha})=>Buffer.concat([Buffer.from(`${mode} ${name}\0`),Buffer.from(sha,'hex')]))));
}
function hashAudioPaths(root,paths){
 const groups=new Map(),top=[],missing=[];
 for(const name of paths){
  if(!/^audio\/(?:exam-(?:listening|speaking)\/)?\d+-\d+\.(?:mp3|wav)$/.test(name))throw Error('Unexpected original audio path: '+name);
  let data;try{data=fs.readFileSync(checkedFile(root,name))}catch(e){missing.push(name);continue;}
  const parts=name.split('/'),entry={mode:'100644',name:parts.at(-1),sha:gitHash('blob',data)};
  if(parts.length===2)top.push(entry);else{if(!groups.has(parts[1]))groups.set(parts[1],[]);groups.get(parts[1]).push(entry);}
 }
 if(missing.length)return {sha:null,groups:{},missing};
 const hashes={};for(const [name,entries] of groups){const sha=treeHash(entries);hashes[name]=sha;top.push({mode:'40000',name,sha});}
 return {sha:treeHash(top),groups:hashes,missing};
}
function checkOriginalAudio(root,rows=inventory(root,{manifestOnly:true})){
 const paths=[...practiceAudio,...rows.filter(r=>!r.path.startsWith('audio/exam-speaking-29/')&&!r.path.startsWith('audio/exam-listening-topic-20261201/')).map(r=>r.path)];
 if(paths.length!==968||new Set(paths).size!==968)throw Error('Unexpected original audio inventory');
 const actual=hashAudioPaths(root,paths);
 return {ok:actual.sha===ORIGINAL_TREE&&Object.entries(ORIGINAL_GROUPS).every(([name,sha])=>actual.groups[name]===sha),expected:ORIGINAL_TREE,actual:actual.sha,groups:actual.groups,total:paths.length,missing:actual.missing};
}
if(require.main===module){const result=checkOriginalAudio(path.resolve(__dirname,'..'));console.log(JSON.stringify(result,null,2));if(!result.ok)process.exitCode=1;}
module.exports={gitHash,treeHash,hashAudioPaths,checkOriginalAudio,ORIGINAL_TREE};
