const { C, Z, I } = require('../h');
module.exports = {
  id: 'bs-g-ordinal-numbers-dates', cat: 'numbers',
  t: 'Ordinal numbers and dates // Ordnungszahlen und Datum // Sıra sayıları ve tarihler',
  e: [
    '**Ordinals** are adjectives and agree with the noun:\n\n| | m | f | n |\n|---|---|---|---|\n| 1st | prvi | prva | prvo |\n| 2nd | drugi | druga | drugo |\n| 3rd | treći | treća | treće |\n| 4th | četvrti | četvrta | četvrto |\n| 5th | peti | peta | peto |\n\nThen: šesti, sedmi, osmi, deveti, deseti, jedanaesti, dvanaesti … dvadeseti, dvadeset prvi … trideseti, trideset prvi. In compounds only the last word is ordinal: *dvadeset prvi*.\n\n**Writing**: a full stop after the number = ordinal: *1. maj, 3. sprat, 21. 6. 2026*.\n\n**Dates**\n- What is the date? – nominative: *Danas je prvi maj. Danas je dvadeset treći oktobar.*\n- When? – genitive: *petog juna, prvog januara, dvadeset osmog marta*.\n- Year: *dvije hiljade dvadeset šeste (godine)* = in 2026.\n\nFloors use the locative: *na drugom spratu, na trećem spratu*.',
    '**Ordnungszahlen** sind Adjektive und gleichen sich an:\n\n| | m | f | n |\n|---|---|---|---|\n| 1. | prvi | prva | prvo |\n| 2. | drugi | druga | drugo |\n| 3. | treći | treća | treće |\n| 4. | četvrti | četvrta | četvrto |\n| 5. | peti | peta | peto |\n\nDann: šesti, sedmi, osmi, deveti, deseti … dvadeseti, dvadeset prvi. Nur das letzte Wort ist Ordnungszahl.\n\n**Schreibweise**: Punkt wie im Deutschen: *1. maj, 21. 6. 2026*.\n\n**Datum**\n- Welches Datum? – Nominativ: *Danas je prvi maj.*\n- Wann? – Genitiv (wie „am ersten Mai“): *prvog maja, petog juna*.\n\nStockwerke mit Lokativ: *na drugom spratu*.',
    '**Sıra sayıları** sıfattır ve isme uyar:\n\n| | eril | dişil | nötr |\n|---|---|---|---|\n| 1. | prvi | prva | prvo |\n| 2. | drugi | druga | drugo |\n| 3. | treći | treća | treće |\n| 4. | četvrti | četvrta | četvrto |\n| 5. | peti | peta | peto |\n\nSonra: šesti, sedmi, osmi, deveti, deseti … dvadeseti, dvadeset prvi. Bileşiklerde yalnızca son sözcük sıra sayısıdır.\n\n**Yazım**: Türkçedeki gibi sayıdan sonra nokta: *1. maj, 21. 6. 2026*.\n\n**Tarihler**\n- Ayın kaçı? – yalın: *Danas je prvi maj.* (Bugün bir mayıs.)\n- Ne zaman? – tamlayan: *prvog maja* (bir mayısta), *petog juna*.\n\nKatlar bulunma hâliyle: *na drugom spratu* (ikinci katta).',
  ],
  rules: [
    ['Today is … // Heute ist … // Bugün …', 'Nominative ordinal + month. // Nominativ. // Yalın.', [['Danas je četvrti juli.', 'Today is the fourth of July. // Heute ist der vierte Juli. // Bugün dört temmuz.']]],
    ['On … // Am … // …-de', 'Genitive ordinal + genitive month. // Genitiv. // Tamlayan.', [['Vjenčanje je dvadesetog augusta.', 'The wedding is on the twentieth of August. // Die Hochzeit ist am zwanzigsten August. // Düğün yirmi ağustosta.']]],
  ],
  mist: [
    ['Danas je pet juni.', 'Danas je peti juni.', 'Dates use ordinals. // Daten mit Ordnungszahlen. // Tarihler sıra sayısıyla.'],
    ['Rođendan mi je peti juni u.', 'Rođendan mi je petog juna.', '“On” a date: genitive. // „Am“: Genitiv. // “-de”: tamlayan.'],
  ],
  x: [
    Z('fill_blank', 'Danas je ___ (3.) mart. Moj ispit je ___ (10.) marta.', ['treći', 'desetog'], 'Today is the 3rd of March. My exam is on the 10th of March. // Heute ist der 3. März. Meine Prüfung ist am 10. März. // Bugün 3 mart. Sınavım 10 martta.'),
    C('correct_sentence_selection', '“on the first floor” // „im ersten Stock“ // “birinci katta”', ['na prvom spratu', 'na prvi sprat', 'na jedan sprat'], 0),
    I('write_word', 'Write “twentieth” (masculine). // Schreib „zwanzigster“. // “yirminci” (eril) yazın.', 'dvadeseti'),
  ],
  rel: ['bs-g-numbers', 'bs-g-time-expressions', 'bs-g-genitive'],
};
