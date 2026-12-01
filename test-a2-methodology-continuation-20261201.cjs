'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const context=vm.createContext({window:{}});
vm.runInContext(fs.readFileSync('grammar-curriculum-bulk-data.js','utf8'),context);
const checks={
  "A2-07": {
    "G5": "Had to обозначает обязанность во вторник; форма одинакова для всех лиц. Musted не существует. Had to stay не означает, что люди обязательно остались: это отдельный факт.",
    "I6": "Managed to + V1 сообщает, что попытка завершилась успехом. Tried to сообщает о попытке, но не гарантирует успеха. Для единичного успешного действия в прошлом также часто подходит was/were able to."
  },
  "A2-08": {
    "D1": "Short — односложное прилагательное: short + -er = shorter. Shortest выделяет объект из группы, а more shorter ошибочно дублирует сравнительную степень.",
    "E5": "Quiet допускает quieter и more quiet; quieter очень распространено. Не все двусложные прилагательные имеют одинаковую модель: useful обычно more useful, happy — happier. Не добавляй more к уже образованной форме -er."
  },
  "A2-09": {
    "I4": "Oldest применимо к возрасту людей и предметов. Eldest употребляется прежде всего для членов семьи, а не для здания. Older — сравнительная степень, не форма для самого старого здания в группе.",
    "I5": "Best выделяет лучший обед из опыта говорящего. I've ever had = have + V3 had; выражение up to now задаёт период до настоящего. Better than yesterday's сравнивает только два обеда."
  },
  "A2-10": {
    "G4": "Didn't buy any pens — стандартная письменная модель: отрицательный вспомогательный глагол и any. В некоторых диалектах отрицательное согласование встречается, но в этом задании требуется стандартный письменный английский. Альтернатива I bought no pens также стандартна.",
    "E4": "После none of + plural noun встречаются оба типа согласования: None of the students is ready / are ready. При выборе учитывай регистр и смысл; нельзя объявлять одну из форм всегда ошибочной."
  },
  "A2-11": {
    "D3": "She explained the rule clearly — нейтральная конечная позиция наречия после дополнения. She clearly explained the rule также грамматически правильно, но не выполняет требование о конечной позиции. Наречие между коротким глаголом и дополнением обычно не нейтрально.",
    "I2": "We met at the library yesterday ставит место перед временем в конце. Yesterday we met at the library тоже правильный порядок, когда время вынесено в начало. Здесь проверяется конкретная конечная модель."
  },
  "A2-12": {
    "G3": "Suggest + V-ing: suggested taking a break. Suggest that we take a break тоже стандартная модель, но вопрос требует -ing непосредственно после suggest. Suggested to take a break в этом значении не подходит.",
    "I4": "После help + object допустимы help me carry it и help me to carry it. To в этой конструкции необязательно. Не нужно считать одну из этих форм ошибкой."
  },
  "A2-13": {
    "G3": "Who заменяет подлежащее, поэтому обычный вопрос строится без do/did: Who moved the chair? Усилительное Who did move the chair? возможно при особом акценте, но после did нужен V1 move.",
    "I5": "Внутри I wonder why he left early порядок утвердительного предложения: subject + V2. Прямой вопрос Why did he leave early? имеет did и V1, но эта инверсия не переносится в косвенный вопрос."
  },
  "A2-14": {
    "G1": "The film we watched — относительная часть с подлежащим we и пропущенным объектным местоимением that/which. It после watched дублировало бы уже подразумеваемый объект.",
    "E5": "В определительном придаточном объектное who/which/that часто можно опустить: the book (that) I read. Подлежащее нельзя убрать: the book that explains the rule. При вынесенном предлоге относительное местоимение также сохраняется: the person to whom I spoke."
  },
  "A2-15": {
    "I8": "If здесь означает whether и вводит косвенный вопрос, не условие. Поэтому will допустим: I don't know if the bus will arrive on time. Сравни условие If the bus arrives on time, we'll catch the train.",
    "E5": "Zero Conditional обычно описывает повторяемую связь или общее правило; First Conditional — открытое будущее условие. Результат не обязан содержать will: возможны can, might и imperative в зависимости от смысла."
  },
  "A2-16": {
    "G5": "After I've checked the figures подчёркивает завершённость проверки до отправки. After I check the figures тоже естественно, но задание требует Present Perfect. В обычной будущей временной части will не нужен.",
    "E2": "So that she could open it later передаёт цель сохранения файла. Это не утверждение, что она действительно открыла его. So a backup was created, напротив, сообщает о результате в данном предложении."
  },
  "A2-17": {
    "G2": "In time to catch the train означает достаточно рано, чтобы успеть на поезд. On time означает согласно расписанию. Можно прибыть on time и при этом успеть in time; это разные значения, а не взаимоисключающие события.",
    "I5": "By train — способ передвижения без артикля. On the train описывает нахождение в конкретном поезде. By the train может означать рядом с поездом, но не целевое обозначение транспорта."
  },
  "A2-18": {
    "D3": "Для separable turn on существительное может стоять до или после частицы: turn the computer on / turn on the computer. Личное местоимение в этой конструкции ставится между глаголом и частицей: turn it on.",
    "E5": "Позиция объекта зависит от конкретного сочетания: turn it off, но look after it. Некоторые сочетания вообще не требуют объекта: The plane took off. Нельзя переносить правило turn off на все многословные глаголы."
  }
};
for(const [id,items] of Object.entries(checks)){
 const j=JSON.parse(fs.readFileSync('materials/grammar-reviewed/'+id+'.json','utf8'));
 const live=context.window.grammarBulkLessons.find(x=>x.id===id);
 assert.equal(JSON.stringify(live),JSON.stringify(j),id);
 assert.equal(j.markdown,fs.readFileSync('materials/grammar-lessons/'+id+'.md','utf8'),id);
 assert.equal(j.items.length,25);assert.equal(j.status,'drafted');
 assert(j.markdown.includes('Дополнительное уточнение.'));
 for(const [key,why] of Object.entries(items)){const item=j.items.find(x=>x.id===key);assert.equal(item.why,why,id+'/'+key);assert(item.options.includes(item.answer));assert.deepEqual(item.accepted,[item.answer]);}
}
console.log('PASS 12 A2 lessons, 24 revised rationales, matching snapshots; draft status retained.');
