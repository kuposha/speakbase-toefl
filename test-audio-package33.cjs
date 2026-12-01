'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),cp=require('node:child_process');
const {hashAudioPaths,checkOriginalAudio}=require('./scripts/check-original-audio.cjs');
const root=fs.mkdtempSync(path.join(os.tmpdir(),'sb-audio33-'));
try{
 const paths=['audio/0-0.mp3','audio/exam-listening/1-1.mp3','audio/exam-speaking/1-1.wav'];
 for(const name of paths){const file=path.join(root,name);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,'original '+name);}
 // Compare our independent implementation against Git's real object tree hash.
 const git=(...args)=>cp.execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();git('init','-q');git('add','audio');const full=git('write-tree');const expected=git('rev-parse',full+':audio');
 const first=hashAudioPaths(root,paths);assert.equal(first.sha,expected);assert.equal(first.groups['exam-listening'],git('rev-parse',full+':audio/exam-listening'));assert.equal(first.groups['exam-speaking'],git('rev-parse',full+':audio/exam-speaking'));
 fs.writeFileSync(path.join(root,paths[0]),'different recording with same file name');assert.notEqual(hashAudioPaths(root,paths).sha,expected);
 fs.writeFileSync(path.join(root,'audio/private.wav'),'private');assert.notEqual(hashAudioPaths(root,paths).sha,expected);assert.throws(()=>hashAudioPaths(root,['audio/private.wav']),/Unexpected/);
 fs.unlinkSync(path.join(root,paths[0]));assert.deepEqual(hashAudioPaths(root,paths).missing,[paths[0]]);assert.equal(hashAudioPaths(root,paths).sha,null);
 const real=checkOriginalAudio(__dirname);assert.equal(real.total,968);if(real.missing.length)assert.equal(real.ok,false);
 cp.execFileSync(process.execPath,['scripts/writing-acceptance-catalog.cjs','--check'],{cwd:__dirname,stdio:'inherit'});
 console.log('PASS pinned Git tree reconstruction, changed/missing bytes rejection, private file exclusion, 48 current writing model fixtures');
}finally{fs.rmSync(root,{recursive:true,force:true});}
