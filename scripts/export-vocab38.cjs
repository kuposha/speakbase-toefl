'use strict';
const fs=require('node:fs'),vm=require('node:vm');
const root=require('node:path').resolve(__dirname,'..'),read=name=>fs.readFileSync(require('node:path').join(root,name),'utf8'),app=read('app.js'),c=vm.createContext({});
vm.runInContext(read('course-data.js'),c);vm.runInContext(app.slice(app.indexOf('const vocabularySeed='),app.indexOf('function ensureVocabulary')),c);vm.runInContext(app.slice(app.indexOf('function vocabularyExample(word)'),app.indexOf('/* Multi-question practice sessions')),c);
process.stdout.write(JSON.stringify(vm.runInContext('fullVocabularySeed.map(w=>({...w,example:vocabularyExample(w.en,w.category),note:vocabularyMeaningNote(w)}))',c)));
