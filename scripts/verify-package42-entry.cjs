'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict'),cp=require('node:child_process');
const root=path.resolve(__dirname,'..');
const entries=fs.readFileSync(path.join(root,'scripts','package42-entry.sha1'),'utf8').trim().split(/\r?\n/).map(s=>s.split(' '));
assert.equal(entries.length,41);assert.equal(new Set(entries.map(r=>r[0])).size,41);
const expected=new Map(entries);
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const actual=new Set(['index.html',...Array.from(html.matchAll(/(?:src|href)="([^"?#]+)(?:[?#][^"]*)?"/g),m=>m[1])]);
assert.deepEqual([...actual].sort(),[...expected.keys()].sort());
const failed=[];let passed=0;
for(const [name,sha] of entries){
 assert.match(name,/^[\w./-]+$/);assert(!name.split('/').some(s=>s==='.'||s==='..'||!s));
 const file=path.join(root,name);
 let hash='missing';
 if(fs.existsSync(file)){
  const b=fs.readFileSync(file);
  hash=crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');
 }
 if(hash!==sha){failed.push(name);console.error('MISMATCH',name,hash);continue;}
 if(name.endsWith('.js'))cp.execFileSync(process.execPath,['--check',file],{stdio:'inherit'});
 passed++;
}
console.log(passed+'/'+entries.length+' exact entry assets; '+failed.length+' mismatches');
if(failed.length)process.exitCode=1;
