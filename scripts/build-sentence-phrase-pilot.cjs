'use strict';const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const out=process.argv[2];assert.ok(out);fs.mkdirSync(out,{recursive:true});
const rows=fs.readFileSync('qa/writing-speaking-final/items.jsonl','utf8').trim().split('\n').map(JSON.parse),layouts=require('../qa/sentence-phrase-pilot/layouts.json');
for(const f of ['index.html','layout.js','pilot.js','pilot.css'])fs.copyFileSync(path.join('qa/sentence-phrase-pilot',f),path.join(out,f));
fs.writeFileSync(path.join(out,'data.js'),'globalThis.SB_PHRASE_PILOT='+JSON.stringify(layouts.map(layout=>{const r=rows.find(r=>r.id===layout.id);return {layout,source:r.changes.source||r.source,keys:[].concat(r.changes.acceptedAnswers||r.response)}})).replace(/</g,'\\u003c')+';\n');