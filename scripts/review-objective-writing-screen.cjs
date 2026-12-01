'use strict';
// A separate reproducible mechanical screen, never a semantic signoff.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const dir=process.env.QA_INDEPENDENT_REVIEW_DIR,out=process.env.QA_CONTENT_SCREEN_DIR;
const data=JSON.parse(fs.readFileSync(path.join(dir,'review-data.json'),'utf8'));
const wordTokens=s=>String(s).match(/[A-Za-z]+(?:[-'][A-Za-z]+)*/g)||[];
const clean=s=>String(s).normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[.!?,]+$/,'').trim().replace(/\s+/g,' ');
const bag=s=>wordTokens(s).map(x=>x.toLowerCase()).sort().join(' ');
const issues=[],rows=[],clozeGroups=new Map();let totalTokens=0,totalModels=0,totalCloze=0,totalDaily=0;
const flag=(row,code,detail)=>issues.push({id:row.id,itemHash:row.itemHash,code,detail,independentReview:'pending'});
for(const x of data.items){
 const i=x.item;
 if(i.type==='Complete the Words'){
  totalCloze++;const k=x.form+':'+Math.floor((x.position-1)/10),a=clozeGroups.get(k)||[];a.push(x);clozeGroups.set(k,a);
 }else if(i.type==='Read in Daily Life'){
  totalDaily++;const counts=i.options.map(o=>wordTokens(o).length),a=i.options.indexOf(i.answer);
  const max=Math.max(...counts),min=Math.min(...counts);
  if(counts[a]===max&&counts.filter(n=>n===max).length===1&&max>=min*2+2)flag(x,'longest_key_cue',{counts,answerIndex:a});
  if(new Set(i.options.map(clean)).size!==4)flag(x,'normalized_duplicate_option',{options:i.options});
  rows.push({id:x.id,type:i.type,optionWordCounts:counts,answerIndex:a,sourceWords:wordTokens(i.source).length});
 }else if(i.type==='Build a Sentence'){
  totalTokens++;const keys=[].concat(i.acceptedAnswers||i.answer);assert.ok(keys.length&&i.tokens.length);
  for(const a of keys)assert.equal(bag(a),bag(i.tokens.join(' ')),x.id);
  const normalized=keys.map(clean);if(new Set(normalized).size<normalized.length)flag(x,'duplicate_normalized_key',{keys});
  // Heuristic: frontable time/condition adjuncts deserve independent alternate-answer screening.
  if(keys.length===1&&/\b(?:yesterday|tomorrow|today|last (?:week|year|night)|next (?:week|year)|this (?:morning|evening)|in the morning|after|before|although|because|if|when|while)\b/i.test(keys[0]))flag(x,'alternate_word_order_review',{accepted:keys});
  rows.push({id:x.id,type:i.type,tiles:i.tokens.length,accepted:keys,normalizedUnique:new Set(normalized).size});
 }else if(['Write an Email','Write for an Academic Discussion'].includes(i.type)){
  totalModels++;assert.ok(i.model&&i.why.includes(i.model),x.id);
  const words=wordTokens(i.model).length,points=i.source.split('\n').filter(l=>l.trim().startsWith('•'));
  if(i.type==='Write for an Academic Discussion'&&words<100)flag(x,'sample_below_stated_100_words',{words});
  if(i.type==='Write an Email'&&points.length!==3)flag(x,'email_points_not_three',{points});
  rows.push({id:x.id,type:i.type,modelWords:words,points,source:i.source,model:i.model,independentReview:'pending'});
 }
}
for(const [k,g] of clozeGroups){
 assert.equal(g.length,10);assert.ok(g.every(x=>x.item.source===g[0].item.source));
 let text=g[0].item.source;
 for(let p=0;p<10;p++){const x=g[p],i=x.item,pattern=new RegExp('\\('+(p+1)+'\\) ([A-Za-z]+)(_+)');const match=text.match(pattern);assert.ok(match,x.id);assert.equal(i.answer.length,match[2].length);const full=match[1]+i.answer;assert.ok(i.why.includes('Complete word: '+full+'.'),x.id);text=text.replace(pattern,full);if(match[1].length<2)flag(x,'short_visible_prefix',{visible:match[1],answerLength:i.answer.length});}
 assert.ok(!/\(\d+\) [A-Za-z]+_+/.test(text));
 rows.push({group:k,type:'Complete the Words',reconstructedWords:wordTokens(text).length,text,ids:g.map(x=>x.id),independentReview:'pending'});
}
assert.equal(totalCloze,720);assert.equal(clozeGroups.size,72);assert.equal(totalDaily,120);assert.equal(totalTokens,240);assert.equal(totalModels,48);
const byCode={};for(const x of issues)byCode[x.code]=(byCode[x.code]||0)+1;
const summary={kitId:data.kitId,sourceHash:data.sourceHash,cloze:720,clozePassages:72,daily:120,sentence:240,writingModels:48,totalItems:1128,flagCount:issues.length,byCode,independentReview:'pending',activationAllowed:false};
fs.mkdirSync(out,{recursive:false});for(const [n,v] of Object.entries({summary,issues,rows}))fs.writeFileSync(path.join(out,n+'.json'),JSON.stringify(v,null,2)+'\n');
console.log(JSON.stringify(summary,null,2));
