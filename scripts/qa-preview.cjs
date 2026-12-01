'use strict';
// Local-only UI harness. Never deploy this server or its synthetic cloud adapter.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const allowed=new Set(require('./public-assets.cjs').entryAssets(root));
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.mp3':'audio/mpeg','.wav':'audio/wav','.pdf':'application/pdf','.csv':'text/csv; charset=utf-8'};
const csp="default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob: data:; font-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
const adapter=`'use strict';
// Synthetic QA-only state. No Supabase, no API or auth tokens.
const qaKey=()=> 'speakbase.qa.synthetic.'+activeProfile;
profileNames.marina='Тестовый профиль А';profileNames.vladlen='Тестовый профиль Б';
switcher=function(){modal('<h2>Тестовый профиль</h2>'+profileStudySummary()+'<p class="note">Локальная тестовая среда. Реальный аккаунт и синхронизация отключены.</p>'+Object.entries(profileNames).map(([k,v])=>'<button class="btn" data-qa-profile="'+k+'">'+esc(v)+'</button>').join(''));document.querySelectorAll('[data-qa-profile]').forEach(el=>{el.onclick=()=>switchProfile(el.dataset.qaProfile)});};
try{const raw=localStorage.getItem(qaKey());if(raw)db=JSON.parse(raw)}catch{console.warn('Тестовая копия недоступна');}
persist=function(){try{localStorage.setItem(qaKey(),JSON.stringify(db))}catch{console.warn('Не удалось сохранить тестовый профиль')}};
const qaBlobPut=blobPut,qaBlobGet=blobGet;
blobPut=(key,blob)=>qaBlobPut(qaKey()+'/'+key,blob);
blobGet=key=>qaBlobGet(qaKey()+'/'+key);
document.addEventListener('DOMContentLoaded',()=>{
 const banner=document.createElement('p');banner.setAttribute('role','status');banner.textContent='Локальный QA · только вымышленные профили · облако и AI отключены · аудиобанк может отсутствовать';banner.style.cssText='padding:10px 14px;background:#dbeafe;color:#172554;margin:0;font:14px system-ui';
 document.querySelector('main').prepend(banner);document.querySelectorAll('[inert]').forEach(x=>x.inert=false);render();persist();
});
`;
function handler(req,res){
 res.setHeader('Content-Security-Policy',csp);res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');
 if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405).end();return}
 let file;try{file=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname).replace(/^\//,'')||'index.html'}catch{res.writeHead(400).end();return}
 if(file==='cloud.js'||file==='vendor/supabase.js'){
  res.writeHead(200,{'Content-Type':mime['.js']});res.end(req.method==='HEAD'?'':file==='cloud.js'?adapter:'/* Supabase intentionally disabled in QA */');return;
 }
 // Public application assets only; no reports, source PDFs, .git, or environment files.
 if(!allowed.has(file)&&!/^audio\/(?:[\w-]+\/)*[\w.-]+\.(?:mp3|wav)$/.test(file)){res.writeHead(404).end();return}
 const target=path.resolve(root,file);if(!target.startsWith(root+path.sep)||!fs.existsSync(target)||!fs.statSync(target).isFile()){res.writeHead(404).end();return}
 res.writeHead(200,{'Content-Type':mime[path.extname(target)]||'application/octet-stream'});
 if(req.method==='HEAD'){res.end();return}fs.createReadStream(target).pipe(res);
}
function start(port=4173){return http.createServer(handler).listen(port,'127.0.0.1')}
if(require.main===module){const port=Number(process.argv[2]||4173);if(!Number.isInteger(port)||port<1||port>65535)throw Error('Invalid port');const server=start(port);server.on('listening',()=>console.log('Local synthetic QA: http://127.0.0.1:'+port+' — no real accounts or cloud access'));}
module.exports={start,allowed,csp};
