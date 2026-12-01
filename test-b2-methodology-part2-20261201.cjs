'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const context=vm.createContext({window:{}});
vm.runInContext(fs.readFileSync('grammar-curriculum-bulk-data.js','utf8'),context);
const checks={
  "B2-08": {
    "I5": {
      "why": "В Walking into class, the ceiling seemed low грамматическое подлежащее ceiling оказалось предполагаемым исполнителем walking, что не соответствует смыслу. Исправление: As I walked into class, the ceiling seemed low.",
      "prompt": "Walking into class, the ceiling seemed low. Какая проблема возникает с логическим исполнителем?",
      "answer": "Ошибка исполнителя"
    },
    "I6": {
      "why": "After having avoided явно маркирует завершённость более раннего действия. After avoiding тоже грамматически правильно и естественно, поскольку after уже задаёт порядок; здесь проверяется именно perfect participle.",
      "prompt": "Choose the form explicitly marking prior completion: After ___ the first two delays, we finally got stuck.",
      "answer": "having avoided"
    }
  },
  "B2-09": {
    "I1": {
      "why": "A student's adviser означает консультанта одного студента, личность которого не указана. A student adviser называет тип должности, а students' advisers обозначает консультантов нескольких студентов.",
      "prompt": "Нужен консультант одного не названного студента; используй неопределённое притяжательное сочетание в единственном числе.",
      "answer": "a student's adviser"
    },
    "I6": {
      "why": "Two weeks' notice — притяжательная конструкция с апострофом после plural weeks. Вариант two-week обычно используется как дефисное определение (например, a two-week course); задание требует именно притяжательную модель.",
      "prompt": "They gave us ___ notice. Выбери притяжательную форму.",
      "answer": "two weeks'"
    }
  },
  "B2-10": {
    "I2": {
      "why": "Neither of the two routes is marked — формальное согласование в единственном числе. В разговорной речи с neither of + plural noun встречается и plural agreement. С neither ... nor часто согласуют с ближайшей частью, но при смешанном числе можно переформулировать предложение.",
      "prompt": "Neither of the two routes is marked. Как устроено формальное согласование?",
      "answer": "Грамматическое единственное"
    },
    "I6": {
      "why": "Ядро подлежащего the only bus — singular bus; along with its passengers не превращает его в составное подлежащее. Поэтому Present Perfect — has arrived.",
      "prompt": "The only bus, along with its passengers, ___ arrived. Choose the correct Present Perfect auxiliary.",
      "answer": "has"
    }
  },
  "B2-11": {
    "I1": {
      "why": "An hour начинается с гласного звука, поскольку h не произносится. A/an определяется звуком, а не буквой: a university начинается с /j/, an umbrella — с гласного.",
      "prompt": "We need ___ hour to check this. Назови одну единицу времени.",
      "answer": "an"
    },
    "I3": {
      "why": "The school we had discussed — конкретная школа, идентифицируемая по определительному придаточному. Go to school без артикля обычно обозначает посещение занятий как обычную деятельность, не просто поездку к зданию.",
      "prompt": "The plumber went to ___ we had discussed to fix a tap.",
      "answer": "the school"
    }
  },
  "B2-12": {
    "D4": {
      "why": "Neither of the two proposals означает, что ни одно из двух предложений не подошло. Was — стандартное формальное согласование; в разговорной речи встречается were. Both требует plural verb и обозначает противоположный смысл.",
      "prompt": "___ of the two proposals was acceptable to the review panel.",
      "answer": "Neither"
    },
    "I7": {
      "why": "A few reviewers replied представляет небольшое число ответов положительно: их достаточно, чтобы начать. Few подчёркивает нехватку; little употребляется с неисчисляемыми существительными.",
      "prompt": "Luckily, ___ reviewers replied, enough to start.",
      "answer": "a few"
    }
  },
  "B2-13": {
    "D3": {
      "why": "Merely ограничивает содержание согласия: команда согласилась только пересмотреть протокол, не отказаться от него. Mere — прилагательное, mereness — существительное. Положение наречия влияет на область действия, но контекст тоже важен.",
      "prompt": "The team agreed ___ to revise the protocol, not to abandon it.",
      "answer": "merely"
    },
    "E1": {
      "why": "Speak highly of something — устойчивое сочетание, означающее положительно отзываться. High может описывать буквальную высоту (fly high), higher — сравнительную степень. Highly не всегда взаимозаменяемо с high.",
      "prompt": "The mentor spoke ___ of the design. Вырази одобрение.",
      "answer": "highly"
    }
  },
  "B2-14": {
    "D3": {
      "why": "Even though вводит фактическую уступку: известно, что Matt не говорит по-испански. Even if вводит гипотетическое условие: неизвестно, говорит ли он по-французски. В обоих случаях основной совет остаётся в силе.",
      "prompt": "We know Matt does not speak Spanish. ___ Matt does not speak Spanish, he should still visit Madrid. We do not know whether he speaks French. ___ he does not speak French, he should still visit Paris.",
      "answer": "Even though; Even if"
    },
    "G2": {
      "why": "More expensive than образует сравнительную степень длинного прилагательного. While здесь вводит сокращённую уступительную конструкцию: while it is more expensive. Much могло бы усиливать готовую сравнительную форму much more expensive, но не заменять more.",
      "prompt": "The diesel model of the car, while ___ expensive than the petrol model, is better value for money.",
      "answer": "more"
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
const x=context.window.grammarBulkLessons.find(x=>x.id==='B2-08').items.find(x=>x.id==='I6');assert(x.distractorRationales.avoiding.includes('грамматически правильно'));
console.log('PASS 7 further B2 lessons, 14 revised rationales, agreement-focused item; draft status retained.');
