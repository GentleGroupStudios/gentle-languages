const { C, I } = require('../h');
module.exports = {
  id: 'bs-g-questions-da-li-li', cat: 'questions',
  t: 'Yes/no questions with da li and li // Ja/Nein-Fragen mit da li und li // da li ve li ile evet/hayır soruları',
  e: [
    'There are two equally correct ways to make a yes/no question in Bosnian:\n\n1. **Da li + statement**: *Da li govoriš turski?* *Da li je Amra ovdje?*\n2. **Verb + li**: *Govoriš li turski?* *Je li Amra ovdje?*\n\n*Li* is a clitic: it always comes **immediately after the first word**. When there are other clitics, *li* comes first: *Da li **si** umoran?* / *Jesi **li** umoran?*\n\n**With biti**, the verb + li pattern uses the **long form**: *Jesi li …? Jeste li …? Jesu li …?* (3rd sg.: *Je li …?*). Never *Si li*.\n\nNo do-support and no rising word order change as in English: *Govorite li engleski?* = Do you speak English?\n\n**Answers**: *Da* / *Ne*, or (very natural) repeat the verb: *Govoriš li turski? — Govorim.* / *Ne govorim.* *Jesi li umoran? — Jesam.* / *Nisam.*\n\n*Da li* is especially common in Bosnia; *verb + li* is slightly more formal and is preferred in Croatian.',
    'Es gibt zwei gleichwertige Arten, Ja/Nein-Fragen zu bilden:\n\n1. **Da li + Aussagesatz**: *Da li govoriš turski?*\n2. **Verb + li**: *Govoriš li turski?* — ähnlich wie im Deutschen steht das Verb vorn.\n\n*Li* ist ein Klitikon und steht **direkt nach dem ersten Wort**. Mit *biti* verwendet man die **Langform**: *Jesi li umoran?* (nie *Si li*); 3. Person: *Je li Amra ovdje?*\n\n**Antworten**: *Da* / *Ne*, oder man wiederholt das Verb (sehr natürlich): *Govoriš li turski? — Govorim.* / *Ne govorim.* *Jesi li umoran? — Jesam.* / *Nisam.* Ein „doch“ gibt es nicht; man widerspricht mit der Langform: *Nisi umoran? — Jesam!*\n\n*Da li* ist in Bosnien sehr verbreitet; *Verb + li* klingt etwas formeller.',
    'Boşnakçada evet/hayır sorusu kurmanın iki eşit derecede doğru yolu vardır:\n\n1. **Da li + cümle**: *Da li govoriš turski?*\n2. **Fiil + li**: *Govoriš li turski?*\n\n*Li*, Türkçedeki **mi** soru ekine çok benzer — ama Türkçede *mi* sorgulanan kelimenin arkasına gelirken, Boşnakçada *li* her zaman **cümlenin ilk kelimesinden hemen sonra** gelir.\n\n**biti** ile uzun biçim kullanılır: *Jesi li umoran?* (Yorgun musun?) — asla *Si li* değil; 3. tekil: *Je li Amra ovdje?* (Amra burada mı?)\n\n**Cevaplar**: *Da* / *Ne* ya da fiili tekrarlamak (çok doğaldır): *Govoriš li turski? — Govorim.* (Konuşuyorum.) *Jesi li umoran? — Nisam.* (Değilim.)',
  ],
  rules: [
    ['Da li + statement // Da li + Aussage // Da li + cümle', 'Put da li in front of a normal sentence; clitics follow li. // da li vor einen normalen Satz; Klitika folgen li. // Normal cümlenin başına da li koyun; klitikler li’den sonra gelir.', [['Da li ste Vi gospođa Hodžić?', 'Are you Mrs Hodžić? // Sind Sie Frau Hodžić? // Hodžić Hanım siz misiniz?']]],
    ['Verb + li // Verb + li // Fiil + li', 'Start with the verb, then li. Biti: jesam, jesi, je, jesmo, jeste, jesu + li. // Mit dem Verb beginnen, dann li. // Fiille başlayın, ardından li.', [['Razumiješ li me?', 'Do you understand me? // Verstehst du mich? // Beni anlıyor musun?'], ['Je li to istina?', 'Is that true? // Ist das wahr? // Bu doğru mu?']]],
  ],
  mist: [
    ['Si li ti Tom?', 'Jesi li ti Tom? / Da li si ti Tom?', 'Biti + li needs the long form. // biti + li braucht die Langform. // biti + li uzun biçim ister.'],
    ['Ti govoriš li turski?', 'Govoriš li turski? / Da li govoriš turski?', 'Li must come right after the first word. // li steht direkt nach dem ersten Wort. // li ilk kelimeden hemen sonra gelir.'],
  ],
  x: [
    I('sentence_transformation', 'Make a li-question: “Ona je iz Mostara.” // Bilde eine li-Frage: „Ona je iz Mostara.“ // li sorusu yapın: “Ona je iz Mostara.”', 'Je li ona iz Mostara?|Je li ona iz Mostara|Da li je ona iz Mostara?'),
    C('appropriate_response', 'Jesi li umorna?', ['Nisam, hvala.', 'Ne sam.', 'Si.'], 0),
  ],
  rel: ['bs-g-question-words', 'bs-g-biti-present', 'bs-g-clitic-word-order'],
};
