'use strict';
// No build changes to the normal app or Pages. A candidate is explicitly
// generated in memory from the real cloud client and served on loopback.
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const modules=['account-access.cjs','account-identity.cjs','onboarding.cjs','personal-plan.cjs','personal-course-bridge.cjs','first-run.cjs','reviewed-content.cjs','admin-studio.cjs','cloud-entry.cjs'];
const production='https://arkxkmeqrmtgzkbomdmd.supabase.co';
function replaceOnce(s,from,to){if(!s.includes(from)||s.indexOf(from)!==s.lastIndexOf(from))throw Error('Candidate source anchor drift: '+from.slice(0,100));return s.replace(from,to)}
function config(url,key){
 const u=new URL(url);
 if(u.origin===production||u.username||u.password||u.pathname!=='/'||u.search||u.hash||u.protocol!=='https:'||!u.hostname.endsWith('.supabase.co'))throw Error('Separate HTTPS Supabase staging project required.');
 if(typeof key!=='string'||!/^sb_publishable_[A-Za-z0-9_-]+$/.test(key))throw Error('Only a staging publishable key is accepted.');
 return {url:u.origin,key};
}
function generateGrammarEngine(base=root){
 const source=fs.readFileSync(path.join(base,'grammar-lesson-engine.js'),'utf8');
 let generated=replaceOnce(source,'theory(id,daily){const config=lessons.get(id);return theoryHtml({...config,markdown:config.markdown||window[config.markdownGlobal]},!daily);}', 'theory(id,daily){const config=lessons.get(id);return theoryHtml({...config,markdown:config.markdown||window[config.markdownGlobal]},!daily);}, renderReviewedTheory(id,markdown,daily){if(!lessons.has(id)||typeof markdown!=="string")throw Error("Unknown reviewed theory");return htmlFromMarkdown(markdown)+(window.GrammarToefl?window.GrammarToefl.panelHtml(id,!daily):"")}');
 generated=replaceOnce(generated,'const state=getState(id);state.mode=mode;','const state=getState(id);if(mode!=="catalog"&&window.SpeakBaseLibraryEditorial?.pin(id,state,lessons.get(id)))save();state.mode=mode;');
 generated=replaceOnce(generated,'+theoryHtml({...config,markdown})+','+(window.SpeakBaseLibraryEditorial?.html(id,state,config)??theoryHtml({...config,markdown}))+');
 return generated;
}
function generate({url,key},base=root){
 return generateFromConfig(config(url,key),base);
}
// Pure generation, no network/DB/publish. Only the separately guarded
// release exporter may supply the exact production origin.
function generateFromConfig(c,base){
 let cloud=fs.readFileSync(path.join(base,'cloud.js'),'utf8'),html=fs.readFileSync(path.join(base,'index.html'),'utf8');
 // Neutral startup: no legacy identity, no pre-authentication dashboard rendering.
 let app=fs.readFileSync(path.join(base,'app.js'),'utf8');
 app=replaceOnce(app,"let activeProfile=localStorage.getItem('sb.active')==='vladlen'?'vladlen':'marina';","let activeProfile='guest';");
 app=replaceOnce(app,'function render(){refreshStudyDate();','function render(){if(!window.SpeakBaseBoundAccount)return;refreshStudyDate();');
 cloud=replaceOnce(cloud,"const gate=document.createElement('div');","const gate=document.getElementById('sb-auth-gate')||document.createElement('div');");
 html=replaceOnce(html,'<div class="profile"><b>МГ</b><div>Марина Гурина<small>Личный профиль</small></div></div>','<div class="profile"><b>?</b><div>Личный профиль</div></div>');
 html=replaceOnce(html,'<body>','<style>body>aside[inert],body>main[inert]{display:none!important}#sb-auth-gate{position:fixed;inset:0;z-index:99999;background:var(--page,#f3f7fd);color:var(--ink,#15263e);display:grid;place-items:center}</style><body><div id="sb-auth-gate" class="auth-gate"><div class="panel stack" role="status">Загрузка SpeakBase…</div></div>');
 const client=cloud.split('\n').find(l=>l.startsWith('const cloud = supabase.createClient('));
 if(!client)throw Error('Client anchor missing');
 cloud=replaceOnce(cloud,client,'const cloud = supabase.createClient('+JSON.stringify(c.url)+','+JSON.stringify(c.key)+');');
 // Never import a dirty pre-release cache for the same Auth UUID. Old bytes
 // remain untouched for explicit recovery; separate projects cannot collide.
 const namespace='speakbase.release-v2.'+new URL(c.url).hostname.split('.')[0]+'.';
 cloud=replaceOnce(cloud,"const accountKey=id=>'speakbase.account.'+id;","const releaseNamespace="+JSON.stringify(namespace)+";\\nconst accountKey=id=>releaseNamespace+'account.'+id;".replace('\\n','\n'));
 cloud=replaceOnce(cloud,"const recoveryMarker='speakbase.password-recovery-owner';","const recoveryMarker=releaseNamespace+'password-recovery-owner';");
 cloud=replaceOnce(cloud,'const saveLocalBlob=blobPut,loadLocalBlob=blobGet;', "const localReleaseBlobPut=blobPut,localReleaseBlobGet=blobGet; const saveLocalBlob=(path,blob)=>localReleaseBlobPut(releaseNamespace+path,blob),loadLocalBlob=path=>localReleaseBlobGet(releaseNamespace+path);");
 cloud=replaceOnce(cloud,".select('state,updated_at').eq('user_id',id).maybeSingle()",".select('user_id,state,updated_at').eq('user_id',id).maybeSingle()");
 cloud=replaceOnce(cloud,' if(error)throw error;\n return data;\n}\nfunction rememberBase',' if(error)throw error;\n if(data&&data.user_id!==id)throw Error("Wrong progress owner");\n return data;\n}\nfunction rememberBase');
 cloud=replaceOnce(cloud,'data.user.app_metadata?.speakbase_profile!==profile','profile!==id');
 cloud=replaceOnce(cloud,"for(const field of ['draft','exam','course','examStudio','reviewSchedule'])","for(const field of ['draft','exam','course','examStudio','reviewSchedule','personalPlan'])");
 // All progress/media operations in the release candidate use the new
 // server endpoints. The untouched legacy client can never write to these.
 cloud=cloud.replaceAll("cloud.from('learning_progress')","cloud.from('learning_progress_v2')").replaceAll("cloud.storage.from('user-files')","cloud.storage.from('user-files-v2')");
 if(cloud.includes("cloud.from('learning_progress')")||cloud.includes("cloud.storage.from('user-files')"))throw Error('Legacy endpoint remained');
 const hook=fs.readFileSync(path.join(base,'database/staging/cloud-host.cjs'),'utf8');
 cloud=replaceOnce(cloud,'// Keep the app locked while restoring the existing session;',hook+'\n// Keep the app locked while restoring the existing session;');
 cloud=replaceOnce(cloud,"cloud.auth.onAuthStateChange((event,session)=>{","cloud.auth.onAuthStateChange((event,session)=>{\n const stagedChanged=!(event==='PASSWORD_RECOVERY'&&cloudUser?.id===session?.user?.id)&&stageEntry.authEvent(event,session);\n if(stagedChanged&&!cloudUser&&event==='SIGNED_IN'){++authGeneration;location.reload();return}");
 // Keep all engine modules available before the asynchronous cloud boot.
 const cloudTag=html.match(/<script src="cloud\.js\?[^"]+"><\/script>/)?.[0];
 if(!cloudTag)throw Error('Missing cloud entry');
 html=replaceOnce(html,cloudTag,'');
 html=replaceOnce(html,'</body>',modules.map(n=>'<script src="database/staging/'+n+'"></script>').join('')+'<script src="editorial-candidate.js"></script><script src="cloud.js"></script></body>');
 // HTML5 permits an implicit head; insert the styles before the unique body opening.
 html=replaceOnce(html,'<body>','<link rel="stylesheet" href="database/staging/v5-finish.css"><link rel="stylesheet" href="database/staging/first-run.css"><body>');
 return {html,cloud,app,grammarEngine:generateGrammarEngine(base),config:c};
}
function generateRelease({url,key,approval,sourceSha},base=root){
 // Staging callers remain unable to use production. This creates only static
 // bytes, not a publication; the operator must separately authorize deployment.
 const {validateApproval}=require('./release-approval.cjs');
 validateApproval(approval,sourceSha);
 if(url!==production||typeof key!=='string'||!/^sb_publishable_[A-Za-z0-9_-]+$/.test(key))throw Error('Release requires exact working project and public publishable key');
 return generateFromConfig({url,key},base);
}
function generateDesktopRelease({url,key,approval,sourceSha},base=root){
 require('./release-approval.cjs').validateDesktopApproval(approval,sourceSha);
 if(url!==production||typeof key!=='string'||!/^sb_publishable_[A-Za-z0-9_-]+$/.test(key))throw Error('Desktop study requires exact working project and public publishable key');
 return generateFromConfig({url,key},base);
}
module.exports={generate,generateRelease,generateDesktopRelease,config,modules,generateGrammarEngine};
