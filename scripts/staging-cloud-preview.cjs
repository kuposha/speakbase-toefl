'use strict';
// Separate, explicit loopback preview. Never publish this server or run it
// against the existing production project. No service-role credentials.
const http=require('node:http'),path=require('node:path'),fs=require('node:fs');
const {entryAssets,practiceAudio}=require('./public-assets.cjs');
const {inventory}=require('./exam-audio-inventory.cjs');
const {handler:staticHandler}=require('./account-preview.cjs');
const {generate,modules}=require('./staging-cloud-entry.cjs');
const root=path.resolve(__dirname,'..');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.cjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.mp3':'audio/mpeg','.wav':'audio/wav','.pdf':'application/pdf','.csv':'text/csv; charset=utf-8'};
function start({url,key,port=4175,editorialCandidate=null}){
 const candidate=generate({url,key});
 const editorial=editorialCandidate===null?'null':JSON.stringify(editorialCandidate);
 if(Buffer.byteLength(editorial)>1024*1024)throw Error('Editorial candidate too large');
 const editorialScript='window.SpeakBaseEditorialCandidate=JSON.parse('+JSON.stringify(editorial)+');';
 const policy="default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob: data:; font-src 'self'; connect-src "+candidate.config.url+" http://127.0.0.1:8765; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
 const names=[...entryAssets(root),...practiceAudio,...inventory(root).map(r=>r.path),...modules.map(n=>'database/staging/'+n),'database/staging/first-run.css','database/staging/v5-finish.css'];
 const serve=staticHandler(root,names,{policy,mimeTypes:mime});
 return http.createServer((req,res)=>{
  let name;try{name=new URL(req.url,'http://127.0.0.1').pathname}catch{res.writeHead(400).end();return}
  if(!['/','/index.html','/cloud.js','/app.js','/editorial-candidate.js','/grammar-lesson-engine.js'].includes(name))return serve(req,res);
  if(req.headers.host!==`127.0.0.1:${req.socket.localPort}`){res.writeHead(403).end();return}
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405).end();return}
  const isScript=name.endsWith('.js'),data=name==='/editorial-candidate.js'?editorialScript:name==='/grammar-lesson-engine.js'?candidate.grammarEngine:name==='/app.js'?candidate.app:isScript?candidate.cloud:candidate.html;
  res.writeHead(200,{'Content-Type':isScript?mime['.js']:mime['.html'],'Content-Security-Policy':policy,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'});
  res.end(req.method==='HEAD'?'':data);
 }).listen(port,'127.0.0.1');
}
if(require.main===module){
 if(!process.argv.includes('--isolated-staging'))throw Error('Explicit --isolated-staging required.');
 const filename=process.env.SB_EDITORIAL_CANDIDATE;
 if(filename&&fs.statSync(filename).size>1024*1024)throw Error('Editorial candidate too large');
 const s=start({url:process.env.SB_STAGING_URL,key:process.env.SB_STAGING_PUBLISHABLE_KEY,editorialCandidate:filename?JSON.parse(fs.readFileSync(filename,'utf8')):null});
 s.on('listening',()=>console.log('Separate staging only: http://127.0.0.1:4175 (no production access, no public tunnel).'));
}
module.exports={start};
