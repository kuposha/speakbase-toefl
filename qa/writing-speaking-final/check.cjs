'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '../..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const context = vm.createContext({});
for (const name of ['exam-reading-academic', 'exam-reading-data', 'exam-listening-data', 'exam-listening-extra', 'exam-listening-init', 'exam-writing-data', 'exam-speaking-data', 'exam-history-data']) {
  vm.runInContext(read(name + '.js'), context);
}
const runner = read('exam-studio.js');
vm.runInContext(runner.slice(0, runner.indexOf('function examCounts')), context);
const forms = vm.runInContext("Array.from({length:24}, (_, f) => [2,3].map(s => examVersionedItems('20261128-speaking29', f, s)))", context);
const rows = fs.readFileSync(path.join(__dirname, 'items.jsonl'), 'utf8').trimEnd().split('\n').map(line => JSON.parse(line));
assert.equal(rows.length, 552);
const words = text => text.toLowerCase().match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu);
const ids = new Set();
const candidate = forms.map((sections, f) => sections.map((items, s) => items.map((old, p) => {
  const id = (s ? 'S' : 'W') + String(f+1).padStart(2,'0') + '-' + String(p+1).padStart(2,'0');
  const row = rows[ids.size];
  assert.equal(row.id, id);
  ids.add(id);
  assert.equal(crypto.createHash('sha256').update(JSON.stringify(old)).digest('hex'), row.beforeHash, id);
  const item = {...old, ...row.changes};
  assert.equal(item.type, old.type);
  if (item.tokens) {
    for (const key of [].concat(item.acceptedAnswers || item.answer)) assert.deepEqual(words(key).sort(), words(item.tokens.join(' ')).sort(), id);
  } else if (item.model) {
    assert.ok(item.why.includes(item.model), id);
    if (p === 11) assert.ok(words(item.model).length >= 100, id);
    else assert.equal(item.source.split('\n').filter(line => line.startsWith('•')).length, 3, id);
  } else {
    assert.ok(fs.statSync(path.join(root,item.audio)).size > 44, id);
    if (id === 'S06-11') {
      const archived = vm.runInContext("examSpeaking29Items(5,3,'package28')[9]", context);
      assert.equal(item.source, archived.source);
      assert.equal(item.audio, archived.audio);
    }
    const count = words(item.sampleAnswer || item.source).length;
    assert.equal(count, row.words, id);
    assert.ok(count * 60 / row.seconds <= 100, id);
  }
  return item;
})));
assert.equal(ids.size, 552);
if (process.argv.includes('--export')) process.stdout.write(JSON.stringify(candidate,null,2));
else console.log('Verified 552 source fingerprints, positions, candidate keys, models, audio references and text timing estimates.');
