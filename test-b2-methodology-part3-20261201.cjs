'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const context=vm.createContext({window:{}});
vm.runInContext(fs.readFileSync('grammar-curriculum-bulk-data.js','utf8'),context);
const checks={
  "B2-15": {
    "D1": {
      "why": "It was the final experiment that revealed the pattern — it-cleft с фокусом на подлежащем. Основное сообщение: The final experiment revealed the pattern. That связывает выделенную часть с остатком предложения.",
      "prompt": "It was the final experiment ___ revealed the unexpected pattern.",
      "answer": "that"
    },
    "D3": {
      "why": "It was Maria who identified the error выделяет Maria и противопоставляет её Daniel. Для человека в it-cleft возможны who и that, но среди данных вариантов правильным является who.",
      "prompt": "It was Maria ___ identified the error, not Daniel.",
      "answer": "who"
    }
  },
  "B2-16": {
    "D3": {
      "why": "Did so заменяет действие check the figures, не повторяя его. В данном контексте оно сохраняет прошедшее время: she did so before the meeting. Did без so также возможно в некоторых контекстах, но такого варианта здесь нет.",
      "prompt": "She promised to check the figures and ___ before the meeting.",
      "answer": "did so"
    },
    "I5": {
      "why": "После promised сохраняется маркер to, а инфинитив call опускается, потому что восстанавливается из предыдущей части. Это ellipsis, не замена конкретного предмета словом one.",
      "prompt": "Jo didn't call, although she had promised to. Как устроен конец?",
      "answer": "Остаток инфинитива"
    }
  },
  "B2-17": {
    "D2": {
      "why": "Начальное Only after the second trial ограничивает время события, поэтому главная часть получает инверсию: did they identify. После did используется V1. В обычной позиции The team identified the error only after the second trial инверсия не нужна.",
      "prompt": "Only after the second trial ___ the error.",
      "answer": "did they identify"
    },
    "I2": {
      "why": "Only Jo — подлежащее, а не вынесенное ограничивающее обстоятельство. Поэтому прямой порядок Jo spoke. Сравни Only then did Jo speak: в этом случае ограничивающее обстоятельство only then вызывает инверсию.",
      "prompt": "Only Jo spoke at the hearing. Каков порядок после начального only Jo?",
      "answer": "Прямой порядок"
    }
  },
  "B2-18": {
    "G6": {
      "why": "Consistent with означает, что наблюдения совместимы с гипотезой задержки, но не исключают другие объяснения. Proof of заявляет более сильную доказанность, unrelated to — отсутствие связи.",
      "prompt": "These observations are ___ a delay, but other explanations remain. Укажи совместимость.",
      "answer": "consistent with"
    },
    "I3": {
      "why": "Proof of payment передаёт именно характеристику квитанции, которую дал автор. Конструкция The author called ... не подтверждает от лица рассказчика, что доказательство независимо проверено.",
      "prompt": "The author called the signed receipt ___ payment. Передай именно заявленное доказательство.",
      "answer": "proof of"
    }
  },
  "B2-19": {
    "D4": {
      "why": "In terms of вводит аспект рассмотрения. On behalf of обозначает представительство, by means of — способ. Для анализа ограничений часто естественна и модель considered in light of their limitations, но её нет среди вариантов.",
      "prompt": "The findings should be considered ___ their limitations.",
      "answer": "in terms of"
    },
    "G3": {
      "why": "By means of вводит способ или средство достижения результата. В примере средство измерения — калиброванный датчик; with regard to обозначает тему, in spite of — уступку.",
      "prompt": "The temperature was measured ___ a calibrated sensor. Choose the phrase explicitly expressing the means.",
      "answer": "by means of"
    }
  },
  "B2-20": {
    "I1": {
      "why": "The rejection of the team by the board сохраняет роли: board отвергла team, поэтому team стоит после of как объект действия, а board после by как исполнитель. The team's rejection of the bid описывает другой состав участников.",
      "prompt": "Сверни The board rejected the team, сохрани исполнителя после by.",
      "answer": "the rejection of the team by the board"
    },
    "I3": {
      "why": "Rose by ten students обозначает величину прироста: 30 − 20 = 10. Rose to thirty students обозначает конечное значение. В существительном an increase in attendance предлог in обозначает изменившийся показатель.",
      "prompt": "Attendance rose ___ ten students, from 20 to 30. Назови прирост.",
      "answer": "by"
    }
  },
  "B2-21": {
    "D4": {
      "why": "All 120 participants уже определяет всю группу, each of whom добавляет факт обо всех участниках. Non-defining relative clause обособляется двумя запятыми: All 120 participants, each of whom had completed the second survey, received a follow-up email.",
      "prompt": "All 120 ___ each of whom had completed the second ___ received a follow-up email. Select both words with their punctuation.",
      "answer": "participants, / survey,"
    },
    "I9": {
      "why": "Двоеточие допустимо после завершённой вводной части One detail mattered: the key was missing. Оно вводит пояснение. В некоторых стилях возможны тире или точка, но здесь требуется знак, вводящий объяснение из предложенных вариантов.",
      "prompt": "Choose the mark before the explanation in “One detail mattered [ ] the key was missing.”",
      "answer": "colon"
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
console.log('PASS final 7 B2 lessons, 14 revised rationales; draft status retained.');
