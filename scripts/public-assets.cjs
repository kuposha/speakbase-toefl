'use strict';
const fs=require('node:fs'),path=require('node:path');
const studyLibraryFiles=Object.freeze(["public-materials/verb-patterns.pdf","public-materials/prepositions.pdf","public-materials/linking-ideas.pdf","public-materials/writing-workbook.pdf","public-materials/speaking-workbook.pdf","public-materials/reading-workbook.pdf","public-materials/listening-workbook.pdf","public-materials/self-study-planner.pdf","public-materials/grammar-a1.pdf","public-materials/grammar-a2.pdf","public-materials/grammar-b1.pdf","public-materials/grammar-b2.pdf","public-materials/grammar-c1.pdf","public-materials/vocabulary-full.pdf","public-materials/vocabulary-full.csv","public-materials/irregular-verbs-extended.pdf","public-materials/irregular-verbs-extended.csv","public-materials/tense-map.pdf","public-materials/articles-guide.pdf","public-materials/conditionals-guide.pdf","public-materials/word-formation.pdf","public-materials/false-friends.pdf","public-materials/practice-a1.pdf","public-materials/practice-a2.pdf","public-materials/practice-b1.pdf","public-materials/practice-b2.pdf","public-materials/practice-c1.pdf","public-materials/extension-a1.pdf","public-materials/extension-a2.pdf","public-materials/extension-b1.pdf","public-materials/extension-b2.pdf","public-materials/extension-c1.pdf","public-materials/pronunciation-ipa.pdf","public-materials/paraphrase-collocations.pdf","public-materials/russian-speaker-errors.pdf"]);
const practiceAudio=Array.from({length:4},(_,i)=>[0,1].map(j=>`audio/${i}-${j}.mp3`)).flat();
function entryAssets(root){
 const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
 const names=Array.from(html.matchAll(/(?:src|href)="([^"?#]+)(?:[?#][^"]*)?"/g),m=>m[1]);
 for(const name of names)if(!/^[\w./-]+$/.test(name)||path.isAbsolute(name)||name.split('/').some(x=>x==='.'||x==='..'||!x))throw Error('Unexpected public entry asset: '+name);
 return [...new Set(['index.html',...names,'vendor/LICENSE-supabase','public-materials/irregular-verbs.pdf','public-materials/irregular-verbs.csv',...studyLibraryFiles])];
}
function checkedFile(root,name){
 if(!/^[\w./-]+$/.test(name)||path.isAbsolute(name)||name.split('/').some(x=>x==='.'||x==='..'||!x))throw Error('Unsafe public path: '+name);
 let file=root;for(const component of name.split('/')){file=path.join(file,component);const stat=fs.lstatSync(file);if(stat.isSymbolicLink())throw Error('Refusing symlink: '+name);}
 if(!fs.statSync(file).isFile())throw Error('Expected file: '+name);return file;
}
function checkPracticeAudio(root){return practiceAudio.map(name=>{try{const file=checkedFile(root,name),b=fs.readFileSync(file);return {name,ok:b.length>1024&&(b.toString('ascii',0,3)==='ID3'||b[0]===255&&(b[1]&224)===224)};}catch(error){return {name,ok:false,error:error.message};}});}
module.exports={entryAssets,checkedFile,practiceAudio,checkPracticeAudio,studyLibraryFiles};
