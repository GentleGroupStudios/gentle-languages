const { C, Z, I } = require('../h');
module.exports = {
  id: 'bs-g-impersonal-sentences', cat: 'syntax',
  t: 'Impersonal sentences: Hladno je. Pada kiša. // Unpersönliche Sätze: Hladno je. Pada kiša. // Öznesiz cümleler: Hladno je. Pada kiša.',
  e: [
    'Bosnian has **no dummy subject** like English “it” or German “es”. Sentences about weather, time and general states simply have no subject:\n\n| English | Bosnian |\n|---|---|\n| It’s cold. | Hladno je. |\n| It’s late. | Kasno je. |\n| It’s raining. | Pada kiša. |\n| It’s snowing. | Pada snijeg. |\n| The wind is blowing. | Puše vjetar. |\n| It’s nice here. | Lijepo je ovdje. |\n\nThe predicate is the **neuter form -o** (hladno, toplo, sunčano, oblačno) and the verb is **3rd person singular**. In the past and future the neuter form is used too: *Bilo je hladno. Bit će toplo.*\n\n**With the dative** the same structure describes how someone feels: *Hladno mi je* (I’m cold), *Dosadno joj je* (she’s bored) – see the dative topic.\n\nOther impersonal phrases: *Treba …* (it’s necessary), *Može.* (OK / it’s possible), *Nema …* (there isn’t), *Vidi se.* (it’s obvious).',
    'Das Bosnische hat **kein Scheinsubjekt** wie „es“:\n\n| Deutsch | Bosnisch |\n|---|---|\n| Es ist kalt. | Hladno je. |\n| Es ist spät. | Kasno je. |\n| Es regnet. | Pada kiša. (wörtlich „es fällt Regen“) |\n| Es schneit. | Pada snijeg. |\n| Der Wind weht. | Puše vjetar. |\n\nPrädikat in der **neutralen Form -o**, Verb in der **3. Person Singular**. Auch in Vergangenheit und Zukunft: *Bilo je hladno. Bit će toplo.*\n\n**Mit Dativ**: *Hladno mi je* – genau wie „mir ist kalt“.\n\nWeitere: *Treba …, Može., Nema …*',
    'Boşnakçada İngilizcedeki “it” gibi **sahte özne yoktur** – tıpkı Türkçede olduğu gibi! Hava durumu ve genel durumlar öznesiz söylenir:\n\n| Türkçe | Boşnakça |\n|---|---|\n| Hava soğuk. | Hladno je. |\n| Geç oldu. | Kasno je. |\n| Yağmur yağıyor. | Pada kiša. |\n| Kar yağıyor. | Pada snijeg. |\n| Rüzgâr esiyor. | Puše vjetar. |\n\nYüklem **nötr -o biçimindedir** (hladno, toplo, sunčano), fiil **3. tekil şahıstır**. Geçmiş ve gelecekte de: *Bilo je hladno. Bit će toplo.*\n\n**Yönelme hâliyle** kişinin hissini anlatır: *Hladno mi je* (Üşüyorum).\n\nDiğerleri: *Treba …* (gerekiyor), *Može.* (Olur.), *Nema …* (yok).',
  ],
  rules: [
    ['No subject // Kein Subjekt // Öznesiz', 'Hladno je, kasno je. // Hladno je. // Hladno je.', [['Već je kasno.', 'It’s already late. // Es ist schon spät. // Artık geç oldu.']]],
    ['Precipitation: padati // Niederschlag: padati // Yağış: padati', 'Pada kiša / snijeg. // … // …', [['Cijeli dan pada kiša.', 'It’s been raining all day. // Es regnet den ganzen Tag. // Bütün gün yağmur yağıyor.']]],
  ],
  mist: [
    ['To je hladno. (about weather)', 'Hladno je.', 'No “it” subject. // Kein „es“. // “O” öznesi yok.'],
    ['Hladan je. (about weather)', 'Hladno je.', 'Neuter -o. // Neutrum -o. // Nötr -o.'],
    ['Kiši.', 'Pada kiša.', 'Use padati. // padati verwenden. // padati kullanın.'],
  ],
  x: [
    C('correct_sentence_selection', '“It’s warm today.” // „Heute ist es warm.“ // “Bugün hava ılık.”', ['Danas je toplo.', 'Danas to je toplo.', 'Danas je topao.'], 0),
    Z('fill_blank', 'Ljeti je ___ (hot), a zimi ___ snijeg.', ['vruće', 'pada'], 'In summer it’s hot and in winter it snows. // Im Sommer ist es heiß und im Winter schneit es. // Yazın sıcak, kışın kar yağar.'),
    I('translate_sentence', 'Translate: “It’s late.” // Übersetze: „Es ist spät.“ // Çevirin: “Geç oldu.”', 'Kasno je.|Kasno je|Već je kasno.'),
  ],
  rel: ['bs-g-dative', 'bs-g-adjective-agreement'],
};
