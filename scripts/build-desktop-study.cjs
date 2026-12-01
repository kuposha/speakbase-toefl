'use strict';
// Build-only; no database or deployment calls.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const root=path.resolve(__dirname,'..');
const {buildDesktopRelease}=require('./build-static-staging.cjs');
if(!process.argv.includes('--personal-desktop-study'))throw Error('Explicit personal desktop study mode required');
const filename=process.env.SB_APPROVAL_FILE;
if(!filename)throw Error('Specify private approval record outside checkout');
const real=fs.realpathSync(filename),repo=fs.realpathSync(root);
if(real===repo||real.startsWith(repo+path.sep))throw Error('Approval file must not be in checkout');
if(cp.execFileSync('git',['status','--porcelain','--untracked-files=normal'],{cwd:root,encoding:'utf8'}).trim())throw Error('Build exact clean accepted checkout only');
const sourceSha=cp.execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim();
const approval=JSON.parse(fs.readFileSync(real,'utf8'));
const b=buildDesktopRelease({url:process.env.SB_RELEASE_URL,key:process.env.SB_RELEASE_PUBLISHABLE_KEY,output:path.join(root,'_desktop-study-site'),approval,sourceSha});
console.log('Prepared '+b.files.length+' desktop study assets; AI optional and unqualified. No deployment performed.');
