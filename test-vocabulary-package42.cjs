'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const app=fs.readFileSync('app.js','utf8'),rows=JSON.parse(require('node:child_process').execFileSync('node',['scripts/export-vocab38.cjs'])),bank=JSON.parse(fs.readFileSync('qa/package42-vocabulary-ipa.json','utf8'));
const c=vm.createContext({esc:String,vocabularyExample:()=>'',vocabularyMeaningNote:()=>'',vocabularyDue:()=>false,db:{vocabulary:[]}});
vm.runInContext(app.slice(app.indexOf('function vocabularyPronunciation'),app.indexOf('function filterVocabulary')),c);
assert.equal(Object.keys(bank).length,1840);for(const w of rows){const ipa=c.vocabularyPronunciation(w);assert.match(ipa,/^\/[\s\S]+\/$/,w.en);assert.equal(ipa,bank[w.id][2]);assert.equal(c.vocabularyPronunciation({...w,ipa:'/custom/'}),'/custom/');assert.equal(c.vocabularyPronunciation({...w,category:'custom category'}),'');const h=c.vocabularyCard({...w,status:'new'});assert.match(h,/<tr class="vocab-word">/);assert.equal((h.match(/<td /g)||[]).length,3);assert.match(h,/>Знаю<\/button>/);assert.match(h,/>Нужно повторить<\/button>/);assert.doesNotMatch(h,/>Редактировать<\/button>|>Сложно<\/button>|Вспомнил\(а\)/)}
for(const [word,expected] of [['close','/kloʊz/'],['live','/lɪv/'],['read','/ɹid/'],['use','/juz/']])assert.equal(c.vocabularyPronunciation(rows.find(x=>x.en===word)),expected);
assert.equal(c.vocabularyPronunciation({id:900000,en:'unlisted',category:'custom'}),'');assert.equal(c.vocabularyPronunciation({id:900000,ipa:'/u/'}),'/u/');
assert.match(app,/table class="vocab-table"/);assert.match(app,/Слово и пример<\/th><th scope="col">Транскрипция<\/th><th scope="col">Перевод/);
console.log('PASS 1840 IPA entries, three-column rows, user override, identifier/category guard, selected heteronyms, action labels');
