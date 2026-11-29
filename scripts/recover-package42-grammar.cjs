'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),names=['01-00','01-01','01-02','01-03','01-04','01-05','01-06','01-07','02-00','02-01','03-00','03-01'];
const html=Buffer.concat(names.map(n=>fs.readFileSync(path.join(root,'review','parts',n+'.part'))));
if(html.length!==9165404||crypto.createHash('sha256').update(html).digest('hex')!=='f933eb5e0055362c8acd192c291568a125ed3709838f2423b29bc96fcb4beb18')throw Error('Review checksum mismatch');
const scripts=[...html.toString('utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).filter(s=>s.startsWith('window.grammarBulkLessons = '));
if(scripts.length!==1)throw Error('Unexpected grammar script count');
const content=Buffer.from(scripts[0].replaceAll('<\\/script','</script'),'utf8');
const sha=crypto.createHash('sha1').update('blob '+content.length+'\0').update(content).digest('hex');
if(content.length!==4136863||sha!=='08156e33fd5298d4b93ac8a45c0168740b098c6a')throw Error('Archive grammar source checksum mismatch');
const dest=path.join(root,'grammar-curriculum-bulk-data.js');
if(process.argv.includes('--write')){fs.writeFileSync(dest,content);console.log('Recovered exact grammar source:',sha);}
else console.log('Verified recovery bytes (no files changed):',sha);
