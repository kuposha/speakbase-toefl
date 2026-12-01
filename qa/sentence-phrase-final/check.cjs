'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const L = require('../sentence-phrase-pilot/layout.js');
const candidate = require('./candidate.json');
const ledger = require('./review.json');
const root = path.resolve(__dirname, '../..');
const source = JSON.parse(execFileSync(process.execPath, ['qa/writing-speaking-final/check.cjs', '--export'], {cwd:root, maxBuffer:4e6}));
const evidence = new Map(fs.readFileSync(path.join(root,'qa/writing-speaking-final/items.jsonl'),'utf8').trim().split('\n').map(line => {
  const item = JSON.parse(line);
  return [item.id,item.beforeHash];
}));
const tally = {items:0,sourceKeyStrings:0,extraKeys:0,distinctKeys:0,pilotSourceKeys:0,interiorFixed:0,multiword:0,surplus:0,repeatedVisibleCards:0,placements:0,acceptedPlacements:0};
assert.equal(candidate.length,240);
assert.equal(ledger.length,240);
for(const [index,{layout,source:prompt,keys}] of candidate.entries()){
  const form = Math.floor(index / 10), pos = index % 10, item = source[form][0][pos];
  const id = 'W'+String(form+1).padStart(2,'0')+'-'+String(pos+1).padStart(2,'0');
  const row = ledger[index];
  assert.equal(layout.id,id); assert.equal(row.id,id);
  assert.equal(row.historicalItemSha256,evidence.get(id));
  assert.equal(item.source,prompt);
  const oldKeys = [].concat(item.acceptedAnswers || item.answer);
  assert.deepEqual(keys,[...oldKeys,...row.additionalAnswers]);
  assert.equal(row.sourceKeyStrings,oldKeys.length);
  const known = new Set(keys.map(L.norm)), n = L.validate(layout);
  const foil = layout.tiles.find(t=>t.text===row.contrast.surplusCard);
  assert.ok(foil && layout.tiles.some(t=>L.norm(t.text)===L.norm(row.contrast.correctCard)),id);
  assert.equal(layout.tiles.length,n+1);
  assert.ok(layout.tiles.some(t=>t.id!==foil.id && t.text.includes(' ')),id);
  assert.equal(layout.end,oldKeys[0].slice(-1));
  assert.equal(row.distinctSolutions,known.size);
  assert.deepEqual(row.fixedFragments,layout.parts.filter(p=>p.fixed).map(p=>p.fixed));
  if(layout.parts.some((p,i)=>p.fixed && layout.parts.slice(0,i).some(x=>x.slot) && layout.parts.slice(i+1).some(x=>x.slot)))tally.interiorFixed++;
  if(new Set(layout.tiles.map(t=>L.norm(t.text))).size<layout.tiles.length)tally.repeatedVisibleCards++;
  for(const key of known){
    const solved = L.solve(layout,key);
    assert.ok(solved,id+' '+key);
    assert.ok(L.assess(layout,solved,keys).correct,id);
    assert.deepEqual(L.state(layout,JSON.parse(JSON.stringify(solved))),solved);
    for(const [i,tile] of solved.slots.entries()){
      assert.notEqual(tile,foil.id);
      const empty = L.remove(layout,solved,i);
      assert.equal(L.assess(layout,empty,keys).correct,false);
      assert.equal(L.assess(layout,L.place(layout,empty,foil.id,i),keys).correct,false);
    }
    assert.throws(()=>L.state(layout,{...solved,itemId:'other'}));
    assert.throws(()=>L.state(layout,{...solved,slots:solved.slots.map(()=>solved.slots[0])}));
  }
  // Enumerate by card identity, including identical visible cards. Test against the
  // reviewed inventory; enumeration alone cannot judge grammatical acceptability.
  const reached = new Set();
  const tokens = layout.parts.map(p=>p.fixed || '');
  const slots = layout.parts.flatMap((p,i)=>p.slot?[i]:[]);
  function walk(depth,mask){
    if(depth===n){
      tally.placements++;
      const text=L.norm(tokens.join(' '));
      if(known.has(text)){
        reached.add(text);tally.acceptedPlacements++;
        assert.equal(mask & (1<<layout.tiles.indexOf(foil)),0,id);
      }
      return;
    }
    for(const [j,t] of layout.tiles.entries()){
      if(mask & (1<<j))continue;
      tokens[slots[depth]]=t.text;
      walk(depth+1, mask | (1<<j));
    }
  }
  walk(0,0);
  assert.deepEqual(reached,known,id);
  tally.items++;tally.multiword++;tally.surplus++;tally.extraKeys+=row.additionalAnswers.length;
  tally.sourceKeyStrings+=oldKeys.length;tally.distinctKeys+=known.size;
  if(form===0)tally.pilotSourceKeys+=new Set(oldKeys.map(L.norm)).size;
}
console.log(JSON.stringify(tally,null,2));
