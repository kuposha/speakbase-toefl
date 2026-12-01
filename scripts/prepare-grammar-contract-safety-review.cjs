'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict'),cp=require('node:child_process');
const root=path.resolve(__dirname,'..');process.chdir(root);
const git=(...args)=>cp.execFileSync('git',args,{encoding:'utf8'}).trim();
const hash=name=>{const b=fs.readFileSync(name);return crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');};
const run=(file,...args)=>cp.execFileSync(process.execPath,[file,...args],{stdio:'inherit'});
const pinnedSource='4d07436f4741f3dcef0422c6f0bd72b4a5e932a7';
const expectedReviewFiles=['.github/workflows/grammar-contract-safety-review.yml','database/staging/GRAMMAR-CONTRACT-SAFETY-20261201.md','scripts/prepare-grammar-contract-safety-review.cjs','scripts/audit-grammar-contracts.cjs','test-grammar-contract-safety.cjs','learning.js','daily-grammar.js'];
assert.equal(git('rev-parse','HEAD~2'),pinnedSource,'review must descend from the exact audited source parent');
assert.deepEqual(git('diff','--name-only',pinnedSource,'HEAD').split('\n').sort(),expectedReviewFiles.sort());
assert.equal(git('status','--porcelain'),'','use a fresh checkout before installing browser dependencies');
const manifest='scripts/package42-entry.sha1',runtime='grammar-curriculum-bulk-data.js';
assert.equal(hash(manifest),'ffb5d4628cb70d5f6c19fc4758e6bcabb07f87ff','original manifest must be exact');
assert.equal(hash('scripts/verify-package42-entry.cjs'),'4593b830428a57bf371eaeff21fca5a7223586b0','original verifier must remain exact');
const entries=fs.readFileSync(manifest,'utf8').trim().split(/\r?\n/).map(x=>x.split(' '));
assert.equal(entries.length,41);assert.equal(new Set(entries.map(x=>x[0])).size,41);
const pinnedChanges=new Map([
 ['app.js','7cafb676a81a0476be87af8c81f5f9a46667f299'],
 ['cloud.js','2b6654fc1be49b44deeab71da95c31d00beeaf35'],
 ['grammar-a1-02.js','2349c34fe4d77b420cb54b599cac72237f6319a8'],
 ['grammar-a1-02-ui.js','20cec27182d9a6643d6cd81d445aff01abd5ab6a'],
 ['grammar-a1-05.js','0e8da74ac7cf62c6d2bd1066769197d71f0031be'],
 ['grammar-a1-05-ui.js','debd9efe27916a1929fafd0a128d6e3f7723707a'],
 ['learning.js',git('rev-parse','HEAD:learning.js')],
 ['daily-grammar.js',git('rev-parse','HEAD:daily-grammar.js')],
]);
assert.equal([...pinnedChanges.keys()].filter(x=>entries.some(e=>e[0]===x)).length,8);
for(const [name,old] of entries){
 assert.match(name,/^[\w./-]+$/);assert(!name.split('/').some(s=>s==='.'||s==='..'||!s));
 assert.match(old,/^[0-9a-f]{40}$/);assert.equal(hash(name),pinnedChanges.get(name)||old,name+' pre-generation hash');
}
assert(entries.some(e=>e[0]===runtime));
const originalRuntime=hash(runtime);
run('build-grammar-curriculum.cjs');const first=hash(runtime);
assert.notEqual(first,originalRuntime,'reviewed snapshots must produce a changed runtime');
assert.equal(first,'67e0ba0023a5ebec93b1fd17a1d5f13f5169bdaa','previous independently verified runtime hash');
run('build-grammar-curriculum.cjs');assert.equal(hash(runtime),first,'runtime must be deterministic');
cp.execFileSync('git',['diff','--ignore-cr-at-eol','--exit-code','--','materials/grammar-lessons','ai-engine/grammar-catalog.json'],{stdio:'inherit'});
assert.deepEqual(git('diff','--name-only').split('\n'),[runtime],'unexpected generated change');
const changed=new Map(pinnedChanges);changed.set(runtime,first);
const revised=entries.map(([name,old])=>[name,changed.get(name)||old]);
assert.equal(revised.filter(([name,sha],i)=>entries[i][1]!==sha).length,9);
fs.writeFileSync(manifest,revised.map(x=>x.join(' ')).join('\n')+'\n');
run('scripts/verify-package42-entry.cjs');
assert.deepEqual(git('diff','--name-only').split('\n').sort(),[manifest,runtime].sort());
console.log(JSON.stringify({source:pinnedSource,unchangedEntryHashes:32,pinnedChangedEntryHashes:8,reproducibleRuntimeHash:first,verifiedEntryAssets:41,releaseApproved:false}));
