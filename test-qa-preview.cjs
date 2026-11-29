'use strict';
const assert=require('node:assert/strict');const {start,allowed}=require('./scripts/qa-preview.cjs');
(async()=>{const server=start(0);try{await new Promise((ok,fail)=>{server.once('listening',ok);server.once('error',fail)});assert.equal(server.address().address,'127.0.0.1');const url='http://127.0.0.1:'+server.address().port;
const home=await fetch(url);assert.equal(home.status,200);assert.match(home.headers.get('content-security-policy'),/connect-src 'none'/);assert.match(await home.text(),/SpeakBase/);
for(const file of allowed){const r=await fetch(url+'/'+file);assert.equal(r.status,200,file);await r.arrayBuffer()}
const cloud=await(await fetch(url+'/cloud.js')).text();assert.match(cloud,/synthetic/);assert.doesNotMatch(cloud,/supabase\.co|createClient\(/);assert.match(cloud,/Тестовый профиль А/);
assert.match(await(await fetch(url+'/vendor/supabase.js')).text(),/intentionally disabled/);
for(const p of ['/REAL-ACCOUNT-QA.md','/.git/config','/.env','/materials/source/foo.pdf','/scripts/qa-preview.cjs'])assert.equal((await fetch(url+p)).status,404,p);
assert.equal((await fetch(url,{method:'POST'})).status,405);console.log('PASS local QA HTTP harness: loopback only, all '+allowed.size+' entry assets, offline CSP, synthetic adapter, no private paths, no writes. Browser not tested.');
}finally{server.close()}})().catch(e=>{console.error(e);process.exitCode=1});
