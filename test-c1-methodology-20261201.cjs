'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const context=vm.createContext({window:{}});
vm.runInContext(fs.readFileSync('grammar-curriculum-bulk-data.js','utf8'),context);
const checks={
  "C1-01": {
    "G2": {
      "why": "Never has the device been tested outdoors содержит два вспомогательных глагола: has и been. При отрицательной инверсии перед подлежащим перемещается только первый finite auxiliary has; been tested остаётся после подлежащего.",
      "prompt": "Choose the inversion when two auxiliaries are present.",
      "answer": "Never has the device been tested outdoors."
    },
    "G3": {
      "why": "Only the reviewer — само подлежащее, поэтому обычный порядок reviewer noticed. Сравни Only after the review did we notice the omission: вынесенное ограничивающее обстоятельство требует инверсии в главной части.",
      "prompt": "Choose the restriction that does not trigger inversion because it modifies the subject.",
      "answer": "Only the reviewer noticed the omission."
    }
  },
  "C1-02": {
    "I5": {
      "why": "Had I saved the notes = If I had saved the notes — альтернативное прошлое. I would have them now описывает результат сейчас: have здесь смысловой глагол обладания, а не часть would have + V3.",
      "prompt": "Choose a mixed conditional: past cause, present consequence.",
      "answer": "Had I saved the notes, I would have them now."
    },
    "E4": {
      "why": "Should the room be free — формальная условная возможность, близкая к if the room is free, но с оттенком возможного обстоятельства. После should используется bare infinitive be; use it остаётся императивом.",
      "prompt": "Choose the correct conversion of 'If the room is free, use it' into a formal contingency.",
      "answer": "Should the room be free, use it."
    }
  },
  "C1-03": {
    "G1": {
      "why": "It was the students who raised the concern: формальное it согласуется с was, несмотря на plural focus students. Внутри relative clause глагол согласуется с выделенными students. Сравни It is the students who are responsible.",
      "prompt": "Choose the correct cleft with plural focus.",
      "answer": "It was the students who raised the concern."
    },
    "G6": {
      "why": "What the analyst did was recheck the figures — action wh-cleft: после did в первой части возможен bare infinitive recheck. To recheck тоже допустим в этой конструкции, но задание прямо требует bare infinitive.",
      "prompt": "Choose the action cleft with a bare infinitive.",
      "answer": "What the analyst did was recheck the figures."
    }
  },
  "C1-04": {
    "G6": {
      "why": "The meeting having ended — absolute construction с собственным субъектом the meeting. Главное подлежащее the staff не является исполнителем ended. Это допустимо, потому что отдельный субъект оборота выражен явно.",
      "prompt": "Choose the absolute construction with its own subject.",
      "answer": "The meeting having ended, the staff returned to work."
    },
    "E5": {
      "why": "Finite clause предпочтительна, когда сокращение скрывает исполнителя, временную связь, условие или причину. Например, When I read the report, the conclusion seemed doubtful сохраняет отдельного читателя, а Reading the report, the conclusion seemed doubtful создаёт dangling modifier.",
      "prompt": "Choose the accurate editorial rule for non-finite compression.",
      "answer": "Use a finite clause when the subject or logical relation is unclear."
    }
  },
  "C1-05": {
    "G4": {
      "why": "The possibility that the method is ineffective сохраняет модальность may: неэффективность возможна, но не утверждается как установленный факт. The ineffectiveness of the method в этом контексте рискует представить гипотезу как данность.",
      "prompt": "Choose the phrase preserving uncertainty in 'The method may be ineffective.'",
      "answer": "the possibility that the method is ineffective"
    },
    "E2": {
      "why": "При свёртывании цепочки существительных в глагольную конструкцию нельзя добавлять исполнителя без основания. В выбранном варианте team допустима только при подтверждённой роли команды, что явно оговорено. Без такого контекста нейтральная формулировка: Yesterday, the plan to evaluate the revision was put into practice.",
      "prompt": "Choose the clearest verbal rewrite preserving the meaning of 'The implementation of the evaluation of the revision took place yesterday.'",
      "answer": "Yesterday, the team put its plan to evaluate the revision into practice (if the team was responsible)."
    }
  },
  "C1-06": {
    "G3": {
      "why": "An explanation for the delay обычно запрашивает причину задержки. An explanation of the delay также может быть грамматически допустимым и описывать объяснение самого события. Здесь требуется традиционная модель reason/explanation for с акцентом на причине.",
      "prompt": "Choose the complement that explicitly identifies the cause to be explained: 'an explanation ___ the delay' (use the conventional reason pattern).",
      "answer": "for"
    },
    "I6": {
      "why": "The chance of winning обычно означает вероятность выигрыша. Chance to win чаще выделяет предоставленную возможность выиграть. Границы значений могут пересекаться; в задании требуется именно значение probability.",
      "prompt": "Choose the phrase explicitly meaning probability of winning.",
      "answer": "the chance of winning"
    }
  },
  "C1-07": {
    "E2": {
      "why": "Was believed to have been destroyed: was believed задаёт прошлую точку сообщения, perfect passive infinitive to have been destroyed относит уничтожение к более раннему времени. Субъект document получает действие; исполнителя предложение не называет.",
      "prompt": "Choose the reporting form marking a completed action before a past belief.",
      "answer": "The document was believed to have been destroyed before the inquiry."
    },
    "E5": {
      "why": "Reporting passive сообщает, что утверждение кому-то приписывается: The system is believed to be stable. Он не подтверждает стабильность независимо и может скрывать источник оценки. Если источник известен и важен, его полезно назвать.",
      "prompt": "Choose the accurate principle for reporting passive.",
      "answer": "It reports an attributed claim; it does not establish that the claim is true."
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
console.log('PASS 7 C1 lessons, 14 revised rationales; draft status retained.');
