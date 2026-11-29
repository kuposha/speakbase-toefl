'use strict';
// Explicit real-account local preview. Does not publish or expose files over the network.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const {entryAssets,checkedFile,practiceAudio}=require('./public-assets.cjs');
const {inventory}=require('./exam-audio-inventory.cjs');
const defaultRoot=path.resolve(__dirname,'..');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.mp3':'audio/mpeg','.wav':'audio/wav','.pdf':'application/pdf','.csv':'text/csv; charset=utf-8'};
const csp="default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob: data:; font-src 'self'; connect-src https://arkxkmeqrmtgzkbomdmd.supabase.co http://127.0.0.1:8765 http://localhost:8765; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
function handler(root,names,{policy=csp,mimeTypes=mime}={}){const allowed=new Set(names);return (req,res)=>{
 res.setHeader('Content-Security-Policy',policy);res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');
 if(req.headers.host!==`127.0.0.1:${req.socket.localPort}`){res.writeHead(403).end();return;}
 if(!['GET','HEAD'].includes(req.method)){res.writeHead(405).end();return;}
 let name;try{name=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname).replace(/^\//,'')||'index.html';}catch{res.writeHead(400).end();return;}
 if(!allowed.has(name)){res.writeHead(404).end();return;}
 let file,size;try{file=checkedFile(root,name);size=fs.statSync(file).size;}catch{res.writeHead(404).end();return;}
 res.setHeader('Content-Type',mimeTypes[path.extname(file)]||'application/octet-stream');res.setHeader('Accept-Ranges','bytes');
 let start=0,end=size-1,status=200;
 if(req.headers.range){const m=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range);if(!m||(!m[1]&&!m[2])){res.writeHead(416,{'Content-Range':`bytes */${size}`}).end();return;}if(!m[1]){const n=Number(m[2]);start=Math.max(0,size-n);}else{start=Number(m[1]);if(m[2])end=Math.min(end,Number(m[2]));}if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<0||start>end||start>=size){res.writeHead(416,{'Content-Range':`bytes */${size}`}).end();return;}status=206;res.setHeader('Content-Range',`bytes ${start}-${end}/${size}`);}
 res.writeHead(status,{'Content-Length':Math.max(0,end-start+1)});if(req.method==='HEAD'||!size){res.end();return;}const stream=fs.createReadStream(file,{start,end});stream.on('error',()=>res.destroy());stream.pipe(res);
};}
function start(port=4174,root=defaultRoot){const names=[...entryAssets(root),...practiceAudio,...inventory(root).map(r=>r.path)];return http.createServer(handler(root,names)).listen(port,'127.0.0.1');}
if(require.main===module){if(!process.argv.includes('--real-accounts')){console.error('Explicit --real-accounts required. For synthetic testing use START-PREVIEW.cmd.');process.exitCode=2;}else{const server=start();server.on('listening',()=>console.log('REAL ACCOUNT PREVIEW: http://127.0.0.1:4174 — real cloud writes possible. Audio may be incomplete. Never use public tunnel or share credentials. Ctrl+C to stop.'));}}
module.exports={handler,start,csp};
