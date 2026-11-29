'use strict';
// Integrated candidate, loopback only. No fallback to the legacy production client.
const fs=require('node:fs');
const {start}=require('./site/scripts/staging-cloud-preview.cjs');
try{
 if(!process.argv.includes('--isolated-staging'))throw Error('Explicit --isolated-staging required.');
 const url=process.env.SB_STAGING_URL,key=process.env.SB_STAGING_PUBLISHABLE_KEY;
 if(!url||!key)throw Error('Configure SB_STAGING_URL and SB_STAGING_PUBLISHABLE_KEY for a separate, provisioned test project. Production is refused.');
 const filename=process.env.SB_EDITORIAL_CANDIDATE;
 if(filename&&fs.statSync(filename).size>1024*1024)throw Error('Editorial candidate too large');
 const server=start({url,key,port:4174,editorialCandidate:filename?JSON.parse(fs.readFileSync(filename,'utf8')):null});
 server.on('error',e=>{console.error(e.message);process.exitCode=1});
 server.on('listening',()=>console.log('SpeakBase integrated staging: http://127.0.0.1:4174. Separate test accounts only. No public tunnel. Ctrl+C to stop.'));
}catch(e){console.error(e.message);process.exitCode=1}
