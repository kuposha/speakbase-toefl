'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),cp=require('node:child_process'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..');
const expected=[
  {
    "path": "audio/exam-listening-topic-20261201/24-1.wav",
    "sha": "0a9a82132afdb74b4687fd77e7d18581e0525d32",
    "size": 160300
  },
  {
    "path": "audio/exam-listening-topic-20261201/24-10.wav",
    "sha": "30d8d90f5430ea3e22f6af64df9ea7498da3c56b",
    "size": 136748
  },
  {
    "path": "audio/exam-listening-topic-20261201/24-11.wav",
    "sha": "2ed75bc16b297a3c6cedbff280faa6465814da09",
    "size": 125996
  },
  {
    "path": "audio/exam-listening-topic-20261201/24-12.wav",
    "sha": "36dda8a788ee9eaf0d91be2d2d7dd9b786392328",
    "size": 134700
  },
  {
    "path": "audio/exam-listening-topic-20261201/24-13.wav",
    "sha": "79768298910fbce387593529dba29b7a532ff866",
    "size": 97324
  },
  {
    "path": "audio/exam-listening-topic-20261201/24-14.wav",
    "sha": "80ca24211e8232af3e8b0f2f4efcdc6555fd37bf",
    "size": 131116
  },
  {
    "path": "audio/exam-listening-topic-20261201/24-15.wav",
    "sha": "9006256834be5c6a667800f1b726b665dcd54d6d",
    "size": 137260
  },
  {
    "path": "audio/exam-listening-topic-20261201/24-16.wav",
    "sha": "e9031971a818ae786274fb682bf060baff5d65f7",
    "size": 118828
  },
  {
    "path": "audio/exam-listening-topic-20261201/24-17.wav",
    "sha": "f3339001fe843e4a233a5770c1fb7d4119c3fc31",
    "size": 145452
  },
  {
    "path": "audio/exam-listening-topic-20261201/24-2.wav",
    "sha": "c004a7cf7c4463b8a21bba7b23d1de68254a108e",
    "size": 146476
  },
  {
    "path": "audio/exam-listening-topic-20261201/24-3.wav",
    "sha": "5351f012ce3e2951ea7ea7de99c01de0018ddac2",
    "size": 161324
  },
  {
    "path": "audio/exam-listening-topic-20261201/24-4.wav",
    "sha": "23bc7dc4d2c2a36011420897823b83f69f354760",
    "size": 93228
  },
  {
    "path": "audio/exam-listening-topic-20261201/24-5.wav",
    "sha": "7a199e9084dbb9ff7f8bc57bd93f538349e4f254",
    "size": 88108
  },
  {
    "path": "audio/exam-listening-topic-20261201/24-6.wav",
    "sha": "90391066a56720c744ccd3cb42feed2679acaa26",
    "size": 116268
  },
  {
    "path": "audio/exam-listening-topic-20261201/24-7.wav",
    "sha": "5b0038d41d0a813cc7f711af9d4d452552d00b21",
    "size": 110636
  },
  {
    "path": "audio/exam-listening-topic-20261201/24-8.wav",
    "sha": "f3cb25ad6f0da5b6921428b1bf6911bb4bcf4123",
    "size": 101420
  },
  {
    "path": "audio/exam-listening-topic-20261201/24-9.wav",
    "sha": "f05923214ff3ddfc2127ff3693ac1a97ba790e49",
    "size": 124972
  },
  {
    "path": "audio/exam-listening-topic-20261201/LJSPEECH-MODEL-CARD",
    "sha": "a7c9acc1d9f1f58484f82b7ee58de2e192048a58",
    "size": 515
  },
  {
    "path": "audio/exam-listening-topic-20261201/generation-log.json",
    "sha": "2b54cf95e5424215a1928b7438df8fbba9d96aed",
    "size": 7483
  }
];
const tree=cp.execFileSync('git',['ls-tree','-r','HEAD','--','audio/exam-listening-topic-20261201'],{cwd:root,encoding:'utf8'}).trim().split('\n');
assert.equal(tree.length,expected.length);
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
for(const item of expected){
 assert(tree.includes('100644 blob '+item.sha+'\t'+item.path));
 assert.equal(fs.statSync(path.join(root,item.path)).size,item.size);
 assert.equal(cp.execFileSync('git',['hash-object',item.path],{cwd:root,encoding:'utf8'}).trim(),item.sha);
}
const p=JSON.parse(fs.readFileSync(path.join(root,'qa/listening-form24-topic-rewrite.json'),'utf8')),log=JSON.parse(fs.readFileSync(path.join(root,'audio/exam-listening-topic-20261201/generation-log.json'),'utf8'));
assert.equal(p.active,false);assert.equal(log.active,false);assert.equal(p.activationAllowed,false);assert.equal(log.activationAllowed,false);assert.equal(log.humanListeningReview,'pending');
assert.equal(p.items.length,17);assert.equal(log.items.length,17);
for(const [i,row] of p.items.entries()){const l=log.items[i];assert.equal(row.source,l.source);assert.equal(row.audio,l.audio);assert.equal(sha(row.source),l.sourceSha256);assert.equal(sha(fs.readFileSync(path.join(root,row.audio))),l.audioSha256);}
const historical=cp.execFileSync('git',['diff','--name-only','5c8e5379cce6038feb1375fa6d7b8a744027caff','HEAD','--','audio'],{cwd:root,encoding:'utf8'}).trim().split('\n').sort();
assert.deepEqual(historical,expected.map(x=>x.path).sort());
console.log('PASS 19 exact preserved Git blobs, all 17 source/audio hashes, no historical audio modified.');
