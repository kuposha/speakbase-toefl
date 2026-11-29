'use strict';
// Candidate account acceptance, never expose to LAN, tunnel, or public hosting.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'site'),host='127.0.0.1',port=4174;
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.pdf':'application/pdf','.csv':'text/csv; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.mp3':'audio/mpeg','.wav':'audio/wav','.ico':'image/x-icon'};
const allowed=new Set(JSON.parse(fs.readFileSync(path.join(__dirname,'asset-manifest.json'),'utf8')).files.map(x=>x.path));
const server=http.createServer((req,res)=>{
 res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');res.setHeader('Cache-Control','no-store');res.setHeader('X-Frame-Options','DENY');
 if(req.headers.host!==host+':'+port||req.headers['sec-fetch-site']==='cross-site'){res.writeHead(403).end();return}
 if(!['GET','HEAD'].includes(req.method)){res.writeHead(405).end();return}
 let name;try{name=decodeURIComponent(new URL(req.url,'http://'+host+':'+port).pathname).slice(1)||'index.html'}catch{res.writeHead(400).end();return}
 if(!allowed.has(name)){res.writeHead(404).end();return}
 let f=root;try{for(const part of name.split('/')){if(!part||part==='.'||part==='..')throw Error('Unsafe');f=path.join(f,part);if(fs.lstatSync(f).isSymbolicLink())throw Error('Unsafe');}if(!fs.statSync(f).isFile())throw Error('Not file');}catch{res.writeHead(404).end();return}
 res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});if(req.method==='HEAD'){res.end();return}
 fs.createReadStream(f).on('error',()=>res.destroy()).pipe(res);
});
server.on('error',e=>{console.error(e.message);process.exitCode=1});
server.listen(port,host,()=>console.log('SpeakBase RELEASE CANDIDATE — http://'+host+':'+port+' — real cloud client, no demo adapter. Ctrl+C to stop.'));
