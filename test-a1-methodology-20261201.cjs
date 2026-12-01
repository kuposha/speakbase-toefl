'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const context=vm.createContext({window:{}});
vm.runInContext(fs.readFileSync('grammar-curriculum-bulk-data.js','utf8'),context);
const checks={"A1-03":["E5","I9"],"A1-04":["I3","I4"],"A1-06":["I7","E1"],"A1-07":["I8","I4"],"A1-08":["G2","I9"],"A1-10":["I5","I6"],"A1-09":["I4","E3"],"A1-11":["G5","I5"],"A1-12":["G4","E2"],"A1-13":["I5","E3"],"A1-14":["I7","I8"],"A1-15":["I3","I9"],"A1-16":["I3","E2"],"A1-17":["G6","E2"],"A1-18":["E2","E3"],"A1-19":["I8","I9"]};
for(const [id,items] of Object.entries(checks)){
 const j=JSON.parse(fs.readFileSync('materials/grammar-reviewed/'+id+'.json','utf8'));
 const live=context.window.grammarBulkLessons.find(x=>x.id===id);
 assert.equal(JSON.stringify(live),JSON.stringify(j),id);
 assert.equal(j.markdown,fs.readFileSync('materials/grammar-lessons/'+id+'.md','utf8'),id);
 assert.equal(j.items.length,25);
 assert.equal(j.status,'drafted');
 for(const item of items){const x=j.items.find(x=>x.id===item);assert.ok(x&&x.why.length>45&&x.options.includes(x.answer),id+'/'+item)}
}
console.log('PASS 16 updated A1 runtime lessons, 32 revised closed tasks and matching source snapshots; draft status retained.');
