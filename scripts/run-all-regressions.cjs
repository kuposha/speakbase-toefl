'use strict';
// Run every repository regression except the explicitly external acceptance scenarios.
// Intended for an isolated CI network namespace with loopback only.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const root=path.resolve(__dirname,'..');
const files=fs.readdirSync(root).filter(n=>/^test-.*\.cjs$/.test(n)).sort();
const results=[];
for(const name of files){
  if(name==='test-public.cjs'){results.push({name,status:'manual',reason:'Checks the published website, not this offline candidate; run only after release approval'});continue;}
  if(name==='test-cloud-browser.cjs'){results.push({name,status:'manual',reason:'Requires two disposable real accounts; never use personal accounts in CI'});continue;}
  console.log('\n=== '+name+' ===');
  const start=Date.now();
  // This real-browser suite now finishes all 46 legacy units plus both
  // profiles' multi-item practices. The per-step and transition limits in
  // the test itself remain unchanged; budget enough wall time for all work.
  const timeout=name==='test-browser.cjs'?420000:180000;
  const r=cp.spawnSync(process.execPath,[name],{cwd:root,env:{...process.env,QA_ACCOUNTS:'[]'},stdio:'inherit',timeout});
  results.push({name,status:r.status===0?'passed':'failed',exitCode:r.status,signal:r.signal,error:r.error?.message,ms:Date.now()-start});
}
const summary={total:files.length,passed:results.filter(x=>x.status==='passed').length,failed:results.filter(x=>x.status==='failed').length,manual:results.filter(x=>x.status==='manual').length,results};
fs.writeFileSync(process.env.QA_REPORT||path.join(root,'qa-full-regression.json'),JSON.stringify(summary,null,2)+'\n');
console.log(JSON.stringify(summary,null,2));
if(summary.failed||summary.total<88||summary.manual!==2)process.exitCode=1;
