'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const dir=process.env.QA_INDEPENDENT_REVIEW_DIR;assert.ok(dir);
const read=p=>JSON.parse(fs.readFileSync(path.join(dir,p),'utf8')),sha=x=>crypto.createHash('sha256').update(x).digest('hex');
const data=read('review-data.json'),m=read('manifest.json'),L=require(path.join(dir,'review-ledger.js'));
assert.equal(data.kitId,m.kitId);const copy={...data};delete copy.kitId;assert.equal(sha(JSON.stringify(copy)),data.kitId);
const seen=new Set();for(const f of m.files){assert.ok(!seen.has(f.path)&&!f.path.split('/').includes('..'));seen.add(f.path);const b=fs.readFileSync(path.join(dir,f.path));assert.equal(b.length,f.bytes);assert.equal(sha(b),f.sha256);}
assert.equal(data.items.length,2880);assert.equal(data.audio.filter(a=>a.priority).length,113);
const empty=L.empty(data,'Synthetic QA');assert.equal(L.validate(data,empty).coverageComplete,false);
const item=data.items.find(x=>x.item.options),open=data.items.find(x=>L.mode(x)==='open'),a=data.audio[0];
const good={id:item.id,itemHash:item.itemHash,choice:item.item.options.indexOf(item.item.answer),response:null,status:'pass',note:'Synthetic test only'};
const aud={id:a.id,audioHash:a.audioHash,sourceHash:a.sourceHash,transcript:'pass',naturalness:'issue',listened:true,note:'Synthetic test only'};
const log={...empty,items:[good,{id:open.id,itemHash:open.itemHash,choice:null,response:null,status:'issue',note:'Synthetic test only'}],audio:[aud]};
assert.deepEqual(L.validate(data,log),{itemReviewed:2,itemIssues:1,audioReviewed:1,audioIssues:1,coverageComplete:false,activationAllowed:false});
for(const bad of [{...log,kitId:'other'},{...log,sourceHash:'bad'},{...log,activationAllowed:true},{...log,items:[good,good]},{...log,items:[{...good,choice:(good.choice+1)%4}]},{...log,items:[{...good,itemHash:'bad'}]},{...log,items:[{...good,note:''}]},{...log,audio:[{...aud,listened:false}]},{...log,audio:[{...aud,audioHash:'bad'}]}])assert.throws(()=>L.validate(data,bad));
for(const kind of ['gap','sentence']){
 const x=data.items.find(x=>L.mode(x)===kind),response=[].concat(x.item.acceptedAnswers||x.item.answer)[0];
 const row={id:x.id,itemHash:x.itemHash,choice:null,response,status:'pass',note:'Synthetic QA'};
 assert.equal(L.validate(data,{...empty,items:[row]}).itemReviewed,1);
 assert.throws(()=>L.validate(data,{...empty,items:[{...row,response:''}]}));
 assert.throws(()=>L.validate(data,{...empty,items:[{...row,response:'wrong answer'}]}));
 assert.equal(L.validate(data,{...empty,items:[{...row,response:'wrong answer',status:'issue'}]}).itemIssues,1);
}
assert.throws(()=>L.validate(data,{...empty,schema:1}));
console.log('PASS exact offline review manifest, 2880 task IDs, all audio, partial ledger, rejection of mismatched/duplicate/tampered/incorrect pass records');
