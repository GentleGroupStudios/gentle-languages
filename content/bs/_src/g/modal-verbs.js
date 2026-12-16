const { C, Z, I } = require('../h');
module.exports = {
  id: 'bs-g-modal-verbs', cat: 'verbs',
  t: 'Modal verbs: moći, morati, htjeti, trebati // Modalverben: moći, morati, htjeti, trebati // Kip fiilleri: moći, morati, htjeti, trebati',
  e: [
    '| | moći (can) | morati (must) | htjeti (want) | trebati (need, should) |\n|---|---|---|---|---|\n| ja | mogu | moram | hoću | trebam |\n| ti | možeš | moraš | hoćeš | trebaš |\n| on/ona | može | mora | hoće | treba |\n| mi | možemo | moramo | hoćemo | trebamo |\n| vi | možete | morate | hoćete | trebate |\n| oni | mogu | moraju | hoće | trebaju |\n| negative | ne mogu | ne moram | **neću** | ne trebam |\n\nModal verbs are followed by **an infinitive** or by **da + present**. Both are standard in Bosnian:\n- *Moram ići.* = *Moram da idem.*\n- *Hoćeš li doći?* = *Hoćeš li da dođeš?*\n\nThe infinitive is more common in writing and in the west, *da + present* in everyday speech in the east; the course accepts both.\n\n**ne moram** = I don’t have to (not “I mustn’t”). “Mustn’t” = *ne smijem* (from *smjeti*, A2).\n\n**trebati** is also used impersonally: *Treba mi pomoć.* (I need help.) *Treba kupiti hljeb.* (Bread needs to be bought.)\n\n**Polite requests**: *Možete li …?* (Could you …?) *Mogu li …?* (May I …?)',
    '| | moći (können) | morati (müssen) | htjeti (wollen) | trebati (brauchen, sollen) |\n|---|---|---|---|---|\n| ja | mogu | moram | hoću | trebam |\n| ti | možeš | moraš | hoćeš | trebaš |\n| on/ona | može | mora | hoće | treba |\n| mi | možemo | moramo | hoćemo | trebamo |\n| vi | možete | morate | hoćete | trebate |\n| oni | mogu | moraju | hoće | trebaju |\n| Verneinung | ne mogu | ne moram | **neću** | ne trebam |\n\nDanach **Infinitiv** oder **da + Präsens** (beides Standard): *Moram ići.* = *Moram da idem.*\n\nAnders als im Deutschen steht der Infinitiv **direkt nach dem Modalverb**, nicht am Satzende: *Moram danas ići u grad.* (Ich muss heute in die Stadt gehen.)\n\n**ne moram** = ich muss nicht. „Ich darf nicht“ = *ne smijem*.\n\nHöflich: *Možete li …? Mogu li …?*',
    '| | moći (-ebilmek) | morati (zorunda olmak) | htjeti (istemek) | trebati (gerekmek) |\n|---|---|---|---|---|\n| ja | mogu | moram | hoću | trebam |\n| ti | možeš | moraš | hoćeš | trebaš |\n| on/ona | može | mora | hoće | treba |\n| mi | možemo | moramo | hoćemo | trebamo |\n| vi | možete | morate | hoćete | trebate |\n| oni | mogu | moraju | hoće | trebaju |\n| olumsuz | ne mogu | ne moram | **neću** | ne trebam |\n\nTürkçede bu anlamlar ek ile verilir (*gidebilirim, gitmeliyim*); Boşnakçada ayrı bir fiil + **mastar** ya da **da + şimdiki zaman** kullanılır: *Moram ići.* = *Moram da idem.* (Gitmem lazım.)\n\n**ne moram** = zorunda değilim. “-memeliyim” = *ne smijem*.\n\n**trebati** kişisiz de kullanılır: *Treba mi pomoć.* (Yardıma ihtiyacım var.)\n\nKibar rica: *Možete li …?* (… yapabilir misiniz?) *Mogu li …?* (… yapabilir miyim?)',
  ],
  rules: [
    ['Infinitive or da + present // Infinitiv oder da + Präsens // Mastar ya da da + şimdiki zaman', 'Moram raditi. / Moram da radim. // … // …', [['Hoću ići kući. / Hoću da idem kući.', 'I want to go home. // Ich will nach Hause gehen. // Eve gitmek istiyorum.']]],
    ['Polite questions // Höfliche Fragen // Kibar sorular', 'Možete li …? Mogu li …? // … // …', [['Možete li mi pomoći?', 'Could you help me? // Können Sie mir helfen? // Bana yardım edebilir misiniz?']]],
  ],
  mist: [
    ['Moram idem.', 'Moram ići. / Moram da idem.', 'Use the infinitive or da. // Infinitiv oder da. // Mastar ya da da kullanın.'],
    ['Ne hoću.', 'Neću.', 'One word. // Ein Wort. // Tek kelime.'],
    ['Mogu li pomoći mi?', 'Možete li mi pomoći?', 'Clitic mi after li. // Klitikon mi nach li. // mi klitiği li’den sonra.'],
  ],
  x: [
    Z('verb_conjugation', 'Mi ___ (morati) ići. Vi ___ (moći) doći sutra.', ['moramo', 'možete'], 'We have to go. You can come tomorrow. // Wir müssen gehen. Ihr könnt morgen kommen. // Gitmemiz lazım. Yarın gelebilirsiniz.'),
    C('correct_sentence_selection', '“I don’t have to work today.” // „Ich muss heute nicht arbeiten.“ // “Bugün çalışmak zorunda değilim.”', ['Danas ne moram raditi.', 'Danas moram ne raditi.', 'Danas neću moram raditi.'], 0),
    I('translate_sentence', 'Translate: “Can I pay by card?” // Übersetze: „Kann ich mit Karte zahlen?“ // Çevirin: “Kartla ödeyebilir miyim?”', 'Mogu li platiti karticom?|Da li mogu platiti karticom?|Mogu li da platim karticom?'),
  ],
  rel: ['bs-g-present-tense', 'bs-g-future-tense', 'bs-g-imperative'],
};
