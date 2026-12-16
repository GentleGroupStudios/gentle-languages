const { C, Z } = require('../h');
module.exports = {
  id: 'bs-g-demonstratives', cat: 'pronouns',
  t: 'Demonstratives: ovaj, taj, onaj // Demonstrativa: ovaj, taj, onaj // İşaret sözcükleri: ovaj, taj, onaj',
  e: [
    'Bosnian distinguishes **three distances**:\n\n| | m | f | n | meaning |\n|---|---|---|---|---|\n| near the speaker | ovaj | ova | ovo | this (here) |\n| near the listener / just mentioned | taj | ta | to | that (by you) |\n| far from both | onaj | ona | ono | that (over there) |\n\nThey agree with the noun: *ovaj grad, ova kuća, ovo selo*. Plural forms come later (*ovi, ove, ova*).\n\n**“This is / that is”**: use neuter *ovo / to / ono* regardless of the noun: *Ovo je Amra. To je moj auto. Šta je ono?*\n\nRelated words follow the same pattern: *evo / eto / eno* (here is / there is), *ovdje / tu / tamo* (here / there / over there).',
    'Das Bosnische unterscheidet **drei Entfernungen**:\n\n| | m | f | n | Bedeutung |\n|---|---|---|---|---|\n| beim Sprecher | ovaj | ova | ovo | dieser hier |\n| beim Hörer / gerade erwähnt | taj | ta | to | der da |\n| weit weg | onaj | ona | ono | jener dort |\n\nSie richten sich nach dem Nomen: *ovaj grad, ova kuća, ovo selo*.\n\n**„Das ist …“**: immer neutral *ovo / to*: *Ovo je Amra. To je moj auto.* — wie im Deutschen „das ist“ unabhängig vom Genus.\n\nEbenso: *evo / eto / eno* (hier ist / da ist / dort ist), *ovdje / tu / tamo* (hier / da / dort).',
    'Boşnakça, Türkçedeki gibi **üç uzaklık** ayırt eder: **bu / şu / o**.\n\n| | eril | dişil | nötr | anlam |\n|---|---|---|---|---|\n| konuşana yakın | ovaj | ova | ovo | bu |\n| dinleyene yakın / az önce sözü edilen | taj | ta | to | şu |\n| ikisinden de uzak | onaj | ona | ono | o |\n\nTürkçeden farkı: Boşnakçada bu sözcükler ismin **cinsiyetine uyar**: *ovaj grad, ova kuća, ovo selo*.\n\n**“Bu …dır”** cümlelerinde, Türkçedeki *bu* gibi, her zaman nötr *ovo / to* kullanılır: *Ovo je Amra.* (Bu Amra.) *To je moj auto.* (O benim arabam.)\n\nAynı sistem: *evo / eto / eno* (işte burada / işte orada / işte şurada), *ovdje / tu / tamo* (burada / şurada / orada).',
  ],
  rules: [
    ['Agreement // Angleichung // Uyum', 'ovaj (m), ova (f), ovo (n) before a noun. // ovaj, ova, ovo vor dem Nomen. // İsimden önce ovaj, ova, ovo.', [['Ovaj čaj je dobar, ova kahva je bolja.', 'This tea is good, this coffee is better. // Dieser Tee ist gut, dieser Kaffee ist besser. // Bu çay iyi, bu kahve daha iyi.']]],
    ['Ovo je … // Ovo je … // Ovo je …', 'Neuter ovo/to introduces anything. // Neutrales ovo/to stellt alles vor. // Nötr ovo/to her şeyi tanıtır.', [['Ovo je moj prijatelj Haris.', 'This is my friend Haris. // Das ist mein Freund Haris. // Bu arkadaşım Haris.']]],
  ],
  mist: [
    ['Ovaj je Haris.', 'Ovo je Haris.', 'Introducing someone: ovo je. // Beim Vorstellen: ovo je. // Tanıtırken: ovo je.'],
    ['Ovo knjiga', 'Ova knjiga', 'Before a noun the demonstrative agrees. // Vor einem Nomen passt es sich an. // İsimden önce cinsiyete uyar.'],
  ],
  x: [
    Z('fill_blank', '___ grad je lijep.', ['Ovaj :: Ovaj,Ova,Ovo'], 'This town is beautiful. // Diese Stadt ist schön. // Bu şehir güzel.'),
    C('correct_sentence_selection', 'Which is correct? // Was ist richtig? // Hangisi doğru?', ['To je moja sestra.', 'Ta je moja sestra.', 'Taj je moja sestra.'], 0),
  ],
  rel: ['bs-g-noun-gender', 'bs-g-adjective-agreement'],
};
