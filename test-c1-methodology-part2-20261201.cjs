'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const context=vm.createContext({window:{}});
vm.runInContext(fs.readFileSync('grammar-curriculum-bulk-data.js','utf8'),context);
const checks={
  "C1-08": {
    "I3": {
      "why": "Mandative subjunctive использует bare form attend для всех лиц: They recommend that she attend. В некоторых разновидностях английского возможны should attend и indicative attends; вопрос явно требует subjunctive, а не утверждает, что все альтернативные конструкции всегда неверны.",
      "prompt": "Choose the present subjunctive specifically (not indicative).",
      "answer": "They recommend that she attend the seminar."
    },
    "I5": {
      "why": "В отрицательном mandative subjunctive используется not + bare V1: they insisted that he not disclose. Не нужны do, to или окончание -s. Insist может также означать настойчиво утверждать факт; тогда возможен обычный indicative, например He insisted that he was innocent.",
      "prompt": "Choose the negative mandative subjunctive.",
      "answer": "They insisted that he not disclose the details."
    }
  },
  "C1-09": {
    "G6": {
      "why": "Needn't have printed означает, что отчёт был напечатан, хотя необходимость отсутствовала. Didn't need to print не устанавливает факт печати само по себе; mustn't print выражает запрет, а не отсутствие прошлой необходимости.",
      "prompt": "Choose the statement meaning a report was printed unnecessarily.",
      "answer": "You needn't have printed the report."
    },
    "E4": {
      "why": "Could have left earlier без контекста может быть предположением о прошлом или указанием на доступную, но неиспользованную возможность. Само предложение не доказывает ни фактический уход, ни его отсутствие.",
      "prompt": "Choose the accurate interpretation of 'She could have left earlier' without additional context.",
      "answer": "It can express possibility or an unrealised opportunity, depending on context."
    }
  },
  "C1-10": {
    "I1": {
      "why": "В not only ... but also с двумя singular noun phrases форма has согласуется с ближайшим singular assistant. Если части имеют разное число, в таких конструкциях часто действует proximity agreement, но ясное перефразирование может быть предпочтительнее.",
      "prompt": "Not only the librarian but also her assistant ___ a key. Вырази настоящее обладание ключом, используя Present Simple.",
      "answer": "has"
    },
    "I8": {
      "why": "Nor начинает вторую отрицательную самостоятельную часть, поэтому используется did she propose. После вспомогательного did нужен bare infinitive propose. При простом соединении слов neither ... nor инверсия не требуется.",
      "prompt": "Neither did Lena object, nor ___ an amendment.",
      "answer": "did she propose"
    }
  },
  "C1-11": {
    "I4": {
      "why": "Do so восстанавливает ранее явно названное действие issue a refund, не повторяя его. Failed to do so означает, что обещанный возврат не был осуществлён. Для однозначной замены сначала назови глагольную группу, а не только существительное refund.",
      "prompt": "The bursar promised to issue a refund but failed to ___. Замени явно названное действие через do.",
      "answer": "do so"
    },
    "E4": {
      "why": "After Bea resigned, Ana called her прямо называет Bea в событии resign и Ana в событии call. В исходной Ana called Bea after she resigned местоимение she допускает два референта, поэтому повторение имени повышает ясность.",
      "prompt": "Which edits avoid ambiguity in “Ana called Bea after she resigned” if Bea resigned?",
      "answer": "After Bea resigned, Ana called her."
    }
  },
  "C1-12": {
    "D4": {
      "why": "Notice + object + V-ing представляет наблюдение процесса в момент его протекания: I noticed Noor scanning. Bare infinitive может представлять воспринимаемое действие как целое. Здесь контекст midway и from start to finish явно противопоставляет два способа представления.",
      "prompt": "I caught sight of Noor midway through a scan. Which form explicitly presents the action in progress?",
      "answer": "I noticed Noor scanning the slides."
    },
    "E4": {
      "why": "Deny принимает -ing complement: denied having altered the log. Perfect -ing подчёркивает предшествование предполагаемого действия; denied altering the log также грамматически возможно, но вопрос требует perfect -ing.",
      "prompt": "The technician denied ___ the log before the audit. Choose the perfect -ing complement explicitly marking prior action.",
      "answer": "having altered"
    }
  },
  "C1-13": {
    "I7": {
      "why": "Apparently маркирует вывод по доступной информации или впечатлению, а не гарантированное личное наблюдение. Фраза сообщает о предполагаемом перезапуске; она не указывает, кто его вызвал и насколько надёжны сведения.",
      "prompt": "Apparently, the server restarted. Насколько уверен автор?",
      "answer": "Судя по признакам, перезапуск произошёл."
    },
    "E5": {
      "why": "Quietly enough to avoid waking Jo обозначает достаточную степень тихой речи относительно критерия не разбудить Джо. Enough описывает соответствие этому порогу; в других конструкциях возможность или цель не следует автоматически превращать в доказанный результат.",
      "prompt": "She spoke quietly enough to avoid waking Jo. Где проходит граница enough?",
      "answer": "Громкость была достаточно низкой для этой цели."
    }
  },
  "C1-14": {
    "D3": {
      "why": "Had improved — Past Perfect active: улучшение посещаемости рассматривается как более раннее событие относительно момента, когда исследователи установили результат. В косвенном сообщении после found не всегда обязателен Past Perfect, но здесь вопрос прямо задаёт предшествование. Has been improved меняет залог и структуру.",
      "prompt": "The researchers found that the intervention ___ improved attendance before their final review. Choose the active Past Perfect form.",
      "answer": "had"
    },
    "E2": {
      "why": "The aim of the revision was to reduce errors сохраняет цель исходного to reduce errors. Она не устанавливает, что количество ошибок реально сократилось или ошибки полностью исчезли. Для вывода о результате нужны дополнительные данные.",
      "prompt": "The team revised its code to reduce errors. Как сохранить цель без утверждения результата?",
      "answer": "The aim of the revision was to reduce errors."
    }
  }
};
for(const [id,items] of Object.entries(checks)){
 const j=JSON.parse(fs.readFileSync('materials/grammar-reviewed/'+id+'.json','utf8'));
 const live=context.window.grammarBulkLessons.find(x=>x.id===id);
 assert.equal(JSON.stringify(live),JSON.stringify(j),id);
 assert.equal(j.markdown,fs.readFileSync('materials/grammar-lessons/'+id+'.md','utf8'),id);
 assert.equal(j.items.length,25);assert.equal(j.status,'drafted');
 assert(j.markdown.includes('Дополнительное уточнение.'));
 for(const [key,expected] of Object.entries(items)){const item=j.items.find(x=>x.id===key);assert.equal(item.why,expected.why,id+'/'+key);assert.equal(item.prompt,expected.prompt);assert.equal(item.answer,expected.answer);assert(item.options.includes(item.answer));assert.deepEqual(item.accepted,[item.answer]);}
}
console.log('PASS final 7 C1 lessons, 14 revised rationales, clarified prompts; draft status retained.');
