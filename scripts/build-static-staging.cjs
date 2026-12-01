'use strict';
// Delivery rehearsal only: materialize the generated app as ordinary static
// files, not the legacy index/cloud.js or a Node preview server. No deployment.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm');
const {generate,generateRelease,generateDesktopRelease,modules}=require('./staging-cloud-entry.cjs');
const {entryAssets,checkedFile,practiceAudio}=require('./public-assets.cjs');
const {inventory}=require('./exam-audio-inventory.cjs');
const {preflight}=require('./release-preflight.cjs');
const root=path.resolve(__dirname,'..');
function build({url,key,output},base=root){
 return materialize(generate({url,key},base),output,base,'static-staging-rehearsal');
}
function buildApprovedRelease({url,key,output,approval,sourceSha},base=root){
 return materialize(generateRelease({url,key,approval,sourceSha},base),output,base,'static-approved-release',approval.aiOrigin);
}
function buildDesktopRelease({url,key,output,approval,sourceSha},base=root){
 return materialize(generateDesktopRelease({url,key,approval,sourceSha},base),output,base,'static-personal-desktop-study');
}
function staticPolicy(url,aiOrigin){
 const mobile=aiOrigin?' '+require('./release-approval.cjs').validateAIOrigin(aiOrigin):'';
 return "default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' data: blob:; font-src 'self'; connect-src "+url+" http://127.0.0.1:8765"+mobile+"; object-src 'none'; base-uri 'none'; form-action 'none'";
}
function materialize(candidate,output,base,mode,aiOrigin){
 const proof=preflight(base);
 if(!proof.staticPackagingReady||proof.releaseApproved!==false)throw Error('Static rehearsal preflight failed');
 const target=path.resolve(output);
 if(fs.existsSync(target)||fs.lstatSync(target,{throwIfNoEntry:false}))throw Error('Refuse existing static output');
 // Only original allowlisted public files + explicit browser modules. The
 // source server, SQL, test accounts, scripts, AI backend and private files
 // are never copied. Rename browser-only CJS to JS for static-host MIME.
 const entries=new Map();
 for(const name of [...entryAssets(base),...practiceAudio,...inventory(base).map(x=>x.path)])entries.set(name,{file:checkedFile(base,name)});
 for(const n of modules)entries.set('database/staging/'+n.replace(/\.cjs$/,'.js'),{file:checkedFile(base,'database/staging/'+n)});
 for(const name of ['database/staging/first-run.css','database/staging/v5-finish.css'])entries.set(name,{file:checkedFile(base,name)});
 const assets=['app.js','exam-studio.js','cloud.js','grammar-lesson-engine.js','editorial-candidate.js','ai-review.js',...modules.map(n=>'database/staging/'+n.replace(/\.cjs$/,'.js')),'database/staging/first-run.css','database/staging/v5-finish.css'];
 entries.set('cloud.js',{text:candidate.cloud});
 entries.set('app.js',{text:candidate.app});
 entries.set('grammar-lesson-engine.js',{text:candidate.grammarEngine});
 entries.set('editorial-candidate.js',{text:'window.SpeakBaseEditorialCandidate=null;\n'});
 for(const n of ['app.js','cloud.js','grammar-lesson-engine.js','editorial-candidate.js'])new vm.Script(entries.get(n).text);
 let html=candidate.html;
 for(const n of modules)html=html.replaceAll('database/staging/'+n,'database/staging/'+n.replace(/\.cjs$/,'.js'));
 for(const name of assets){
  const item=entries.get(name);
  if(!item)throw Error('Missing generated asset '+name);
  const bytes=item.file?fs.readFileSync(item.file):Buffer.from(item.text);
  const revision=crypto.createHash('sha256').update(bytes).digest('hex').slice(0,16);
  // All generated overlays receive content-addressed cache busts; existing
  // pinned assets keep their versioned source URLs.
  html=html.replace(/((?:src|href)=")([^"?]+)(?:\?[^"]*)?(")/g,(full,start,asset,end)=>asset===name?start+asset+'?v='+revision+end:full);
 }
 const policy=staticPolicy(candidate.config.url,aiOrigin);
 html=html.replace('<meta charset="utf-8">','<meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="'+policy+'"><meta name="referrer" content="no-referrer">');
 if(!html.includes('Content-Security-Policy')||html.includes('src="database/staging/cloud-entry.cjs'))throw Error('Static HTML invalid');
 for(const m of html.matchAll(/(?:src|href)="([^"?#]+)(?:[?#][^"]*)?"/g))if(!entries.has(m[1]))throw Error('Missing static HTML reference '+m[1]);
 entries.set('index.html',{text:html});entries.set('.nojekyll',{text:''});
 const parent=path.dirname(target);fs.mkdirSync(parent,{recursive:true});
 const tmp=fs.mkdtempSync(path.join(parent,'.static-rehearsal-'));
 try{
  for(const [name,item] of entries){
   const dest=path.join(tmp,name);fs.mkdirSync(path.dirname(dest),{recursive:true});
   if(item.file)fs.copyFileSync(item.file,dest,fs.constants.COPYFILE_EXCL);else fs.writeFileSync(dest,item.text,{flag:'wx'});
  }
  fs.renameSync(tmp,target);
 }finally{if(fs.existsSync(tmp))fs.rmSync(tmp,{recursive:true,force:true});}
 return {output:target,files:[...entries.keys()].sort(),mode,releaseApproved:mode==='static-approved-release'};
}
if(require.main===module){
 if(!process.argv.includes('--rehearsal'))throw Error('Explicit --rehearsal required; production publication unavailable');
 const b=build({url:process.env.SB_STAGING_URL,key:process.env.SB_STAGING_PUBLISHABLE_KEY,output:path.join(root,'_static-staging')});
 console.log('Prepared '+b.files.length+' ordinary static files; no deployment. No production authorization.');
}
module.exports={build,buildApprovedRelease,buildDesktopRelease,staticPolicy};
