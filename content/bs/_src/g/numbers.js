const { C, Z, I } = require('../h');
module.exports = {
  id: 'bs-g-numbers', cat: 'numbers',
  t: 'Cardinal numbers // Grundzahlen // Asıl sayılar',
  e: [
    '**0–10**: nula, jedan, dva, tri, četiri, pet, šest, sedam, osam, devet, deset.\n\n**11–19** add *-naest*: jedanaest, dvanaest, trinaest, četrnaest, petnaest, šesnaest, sedamnaest, osamnaest, devetnaest.\n\n**Tens** add *-deset*: dvadeset, trideset, četrdeset, pedeset, šezdeset, sedamdeset, osamdeset, devedeset.\n\n**Compounds** go tens first, as in English: *dvadeset jedan* (21), *četrdeset sedam* (47). An optional *i* is possible: *dvadeset i jedan*.\n\n**Hundreds**: sto, dvjesto, tristo, četiristo, petsto, šeststo, sedamsto, osamsto, devetsto.\n\n**Thousands**: *hiljada* is a feminine noun: hiljadu (1000), dvije hiljade, pet hiljada. Years: *dvije hiljade dvadeset šest* (2026), *hiljadu devetsto osamdeset četiri* (1984).\n\n**Gender**: *jedan / jedna / jedno* agrees like an adjective; *dva* (m, n) vs *dvije* (f): *dva grada, dvije kuće*. What happens to the noun after numbers is covered in Chapter 10.',
    '**0–10**: nula, jedan, dva, tri, četiri, pet, šest, sedam, osam, devet, deset.\n\n**11–19** mit *-naest*: jedanaest, dvanaest, trinaest, četrnaest, petnaest, šesnaest, sedamnaest, osamnaest, devetnaest.\n\n**Zehner** mit *-deset*: dvadeset, trideset, četrdeset, pedeset, šezdeset, sedamdeset, osamdeset, devedeset.\n\n**Achtung, Deutschsprachige:** Zusammengesetzte Zahlen beginnen mit dem Zehner: *dvadeset jedan* (21, wörtlich „zwanzig eins“), nicht „eins und zwanzig“. Ein *i* ist möglich: *dvadeset i jedan*.\n\n**Hunderter**: sto, dvjesto, tristo, četiristo, petsto, šeststo, sedamsto, osamsto, devetsto.\n\n**Tausender**: *hiljada* ist ein feminines Nomen: hiljadu (1000), dvije hiljade, pet hiljada. Jahreszahlen: *dvije hiljade dvadeset šest* (2026), *hiljadu devetsto osamdeset četiri* (1984) – nicht „neunzehnhundert“.\n\n**Genus**: *jedan / jedna / jedno* wie ein Adjektiv; *dva* (m, n) und *dvije* (f): *dva grada, dvije kuće*. Die Form des Nomens nach Zahlen folgt in Kapitel 10.',
    '**0–10**: nula, jedan, dva, tri, četiri, pet, šest, sedam, osam, devet, deset.\n\n**11–19** *-naest* ile: jedanaest, dvanaest, trinaest, četrnaest, petnaest, šesnaest, sedamnaest, osamnaest, devetnaest.\n\n**Onlar** *-deset* ile: dvadeset, trideset, četrdeset, pedeset, šezdeset, sedamdeset, osamdeset, devedeset.\n\n**Bileşik sayılar** Türkçedeki gibi önce onlarla başlar: *dvadeset jedan* (yirmi bir), *četrdeset sedam* (kırk yedi). İsteğe bağlı *i* eklenebilir: *dvadeset i jedan*.\n\n**Yüzler**: sto, dvjesto, tristo, četiristo, petsto, šeststo, sedamsto, osamsto, devetsto.\n\n**Binler**: *hiljada* dişil bir isimdir: hiljadu (bin), dvije hiljade, pet hiljada. Yıllar: *dvije hiljade dvadeset šest* (2026).\n\n**Cinsiyet**: Türkçeden farklı olarak *jedan / jedna / jedno* sıfat gibi isme uyar; *dva* (eril, nötr) ve *dvije* (dişil): *dva grada, dvije kuće*. Sayılardan sonra ismin biçimi 10. bölümde.',
  ],
  rules: [
    ['jedan / jedna / jedno // jedan / jedna / jedno // jedan / jedna / jedno', 'One agrees with the noun. // „Eins“ passt sich dem Nomen an. // “Bir” isme uyar.', [['jedan prozor, jedna olovka, jedno pismo', 'one window, one pencil, one letter // ein Fenster, ein Stift, ein Brief // bir pencere, bir kalem, bir mektup']]],
    ['dva / dvije // dva / dvije // dva / dvije', 'dva for masculine and neuter, dvije for feminine. // dva für m/n, dvije für f. // Eril ve nötr için dva, dişil için dvije.', [['dva telefona, dvije torbe', 'two phones, two bags // zwei Handys, zwei Taschen // iki telefon, iki çanta']]],
    ['Tens first // Zehner zuerst // Önce onlar', 'Compound numbers: tens + units. // Zehner + Einer. // Onlar + birler.', [['trideset pet', '35 // 35 // 35']]],
  ],
  mist: [
    ['pet i dvadeset (25)', 'dvadeset pet', 'Tens come first. // Der Zehner kommt zuerst. // Önce onlar gelir.'],
    ['dva kuće', 'dvije kuće', 'Kuća is feminine: dvije. // kuća ist feminin: dvije. // kuća dişildir: dvije.'],
    ['tisuća', 'hiljada', 'Tisuća is Croatian; Bosnian standard prefers hiljada. // tisuća ist kroatisch. // tisuća Hırvatçadır.'],
  ],
  x: [
    Z('fill_blank', '___ olovka i ___ telefona', ['jedna :: jedan,jedna,jedno', 'dva :: dva,dvije'], 'one pencil and two phones // ein Stift und zwei Handys // bir kalem ve iki telefon'),
    I('write_word', 'Write 64 in words. // Schreib 64 in Worten. // 64’ü yazıyla yazın.', 'šezdeset četiri|šezdeset i četiri'),
    C('correct_sentence_selection', 'How do you say 2026? // Wie sagt man 2026? // 2026 nasıl söylenir?', ['dvije hiljade dvadeset šest', 'dvadeset šest i dvije hiljade', 'dva hiljade dvadeset šest'], 0),
  ],
  rel: ['bs-g-numbers-genitive', 'bs-g-noun-gender'],
};
