'use strict';
// Build final static files only. Does not publish or execute SQL.
// Requires the separately reviewed owner acceptance record stored outside git.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const root=path.resolve(__dirname,'..');
const {buildApprovedRelease}=require('./build-static-staging.cjs');
const {validateApproval}=require('./release-approval.cjs');
if(!process.argv.includes('--approved-release'))throw Error('Explicit approved-release mode required');
const filename=process.env.SB_APPROVAL_FILE;
if(!filename)throw Error('Specify private approval record outside checkout');
const real=fs.realpathSync(filename),repo=fs.realpathSync(root);
if(real===repo||real.startsWith(repo+path.sep))throw Error('Approval file must not be in checkout');
const status=cp.execFileSync('git',['status','--porcelain','--untracked-files=normal'],{cwd:root,encoding:'utf8'}).trim();
if(status)throw Error('Build exact clean accepted checkout only');
const sourceSha=cp.execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim();
const approval=JSON.parse(fs.readFileSync(real,'utf8'));
validateApproval(approval,sourceSha);
const b=buildApprovedRelease({url:process.env.SB_RELEASE_URL,key:process.env.SB_RELEASE_PUBLISHABLE_KEY,output:path.join(root,'_release-site'),approval,sourceSha});
console.log('Built '+b.files.length+' static release files from reviewed commit '+sourceSha+'. No deployment performed.');
