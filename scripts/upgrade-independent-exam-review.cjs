'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),dir=process.env.QA_INDEPENDENT_REVIEW_DIR;
const sha=x=>crypto.createHash('sha256').update(x).digest('hex');
const read=p=>JSON.parse(fs.readFileSync(path.join(dir,p),'utf8'));
const data=read('review-data.json'),oldManifest=read('manifest.json');
assert.equal(data.kitId,'19bd100167be8ec4d61af989ee5133d3cfdfe07b160e70e8a954d0495fca54de');
assert.equal(data.schema,1);assert.equal(data.activationAllowed,false);
for(const f of oldManifest.files){const b=fs.readFileSync(path.join(dir,f.path));assert.equal(sha(b),f.sha256);assert.equal(b.length,f.bytes);}
const priorKitId=data.kitId;delete data.kitId;data.schema=2;data.priorKitId=priorKitId;data.reviewerProtocol='objective-response-v2';data.kitId=sha(JSON.stringify(data));
fs.writeFileSync(path.join(dir,'review-data.json'),JSON.stringify(data,null,2)+'\n');
fs.writeFileSync(path.join(dir,'review-data.js'),'globalThis.SPEAKBASE_REVIEW_DATA='+JSON.stringify(data).replace(/</g,'\\u003c')+';\n');
for(const f of ['index.html','review.js','review-ledger.js','review.css','README.md'])fs.copyFileSync(path.join(root,'qa/independent-exam-review',f),path.join(dir,f));
const manifest={kitId:data.kitId,bankVersion:data.bankVersion,sourceHash:data.sourceHash,commit:data.commit,priorKitId,reviewerProtocol:data.reviewerProtocol,files:[]};
function walk(d,rel=''){for(const name of fs.readdirSync(d).sort()){const abs=path.join(d,name),p=rel+name,st=fs.lstatSync(abs);assert.ok(!st.isSymbolicLink());if(st.isDirectory())walk(abs,p+'/');else if(p!=='manifest.json'){const b=fs.readFileSync(abs);manifest.files.push({path:p,bytes:b.length,sha256:sha(b)});}}}
walk(dir);fs.writeFileSync(path.join(dir,'manifest.json'),JSON.stringify(manifest,null,2)+'\n');
assert.equal(manifest.files.length,oldManifest.files.length);
const priorFiles=new Map(oldManifest.files.map(f=>[f.path,f]));
for(const f of manifest.files.filter(f=>f.path.startsWith('audio/')))assert.deepEqual(f,priorFiles.get(f.path));
console.log(JSON.stringify({kitId:data.kitId,priorKitId,unchangedAudio:data.audio.length,unchangedItems:data.items.length,protocol:data.reviewerProtocol}));
