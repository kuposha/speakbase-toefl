'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const cloud=fs.readFileSync('cloud.js','utf8');const defer=()=>{let resolve;const promise=new Promise(r=>resolve=r);return {promise,resolve}};
function fixture(){const storage=new Map(),files=new Map(),requests=[],upload=defer(),download=defer();
const ctx=vm.createContext({cloudUser:{id:'A'},local:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},uploadKey:id=>id+'.queue',blobPut:async(k,b)=>files.set(k,b),blobGet:async k=>files.get(k),syncFailure(){},status(){},cloud:{storage:{from:()=>({upload(path){requests.push(path);return upload.promise},download:()=>download.promise})}}});
vm.runInContext(cloud.slice(cloud.indexOf('const saveLocalBlob=blobPut')),ctx);return {ctx,storage,files,requests,upload,download};}
(async()=>{let f=fixture();await f.ctx.blobPut('audio',new Blob(['voice']));assert.ok(f.files.has('A/audio'));assert.equal(f.storage.get('A.queue'),'["audio"]');await Promise.resolve();assert.deepEqual(f.requests,['A/audio']);f.upload.resolve({error:null});await f.ctx.retryUploads();assert.equal(f.storage.get('A.queue'),'[]');console.log('PASS local audio commit does not wait for remote upload; queue persists and is cleared after success');
f=fixture();const p=f.ctx.blobGet('audio');await Promise.resolve();f.ctx.cloudUser={id:'B'};f.download.resolve({data:new Blob(['private A']),error:null});assert.equal(await p,undefined);assert.equal(f.files.size,0);console.log('PASS late cloud download cannot be returned to a different account');
f=fixture();f.files.set('A/audio',new Blob(['private A']));const q=f.ctx.blobGet('audio');f.ctx.cloudUser={id:'B'};assert.equal(await q,undefined);console.log('PASS late local cache read cannot be returned to another account');
})().catch(e=>{console.error(e);process.exitCode=1});
