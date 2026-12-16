const { C, Z, K } = require('../h');
module.exports = {
  id: 'bs-g-time-expressions', cat: 'syntax',
  t: 'Time expressions: u ponedjeljak, u maju, ljeti // Zeitangaben: u ponedjeljak, u maju, ljeti // Zaman ifadeleri: u ponedjeljak, u maju, ljeti',
  e: [
    '| when? | construction | examples |\n|---|---|---|\n| day of the week | **u + accusative** | u ponedjeljak, u srijedu, u subotu, u nedjelju |\n| regularly on a day | **instrumental** | ponedjeljkom, subotom, nedjeljom (on Mondays …) |\n| month | **u + locative** | u januaru, u maju, u julu, u decembru |\n| season | adverb / u, na | ljeti, zimi, u proljeće, na jesen |\n| part of the day | adverb | ujutro, popodne, navečer, noću |\n| every / next / last | **genitive** | svake subote, sljedeće sedmice, prošle godine, ove godine |\n| relative days | adverb | danas, sutra, jučer, prekosutra |\n\nFeminine days change in the accusative: *srijeda → u srijedu, subota → u subotu, nedjelja → u nedjelju*; masculine days stay the same: *u petak, u utorak*.\n\nYou can also use the genitive without a preposition for “every”: *svakog petka* / *svaki petak*.',
    '| wann? | Konstruktion | Beispiele |\n|---|---|---|\n| Wochentag | **u + Akkusativ** | u ponedjeljak, u srijedu, u subotu |\n| regelmäßig | **Instrumental** | ponedjeljkom, subotom (montags, samstags) |\n| Monat | **u + Lokativ** | u januaru, u maju, u decembru |\n| Jahreszeit | Adverb / u, na | ljeti, zimi, u proljeće, na jesen |\n| Tageszeit | Adverb | ujutro, popodne, navečer, noću |\n| jeden / nächste / letzte | **Genitiv** | svake subote, sljedeće sedmice, prošle godine |\n| relative Tage | Adverb | danas, sutra, jučer, prekosutra |\n\nFeminine Tage ändern sich im Akkusativ: *u srijedu, u subotu, u nedjelju*; maskuline bleiben: *u petak*.\n\nWie im Deutschen „nächste Woche“ ohne Präposition steht der Genitiv allein: *sljedeće sedmice*.',
    '| ne zaman? | yapı | örnekler |\n|---|---|---|\n| haftanın günü | **u + belirtme** | u ponedjeljak, u srijedu, u subotu |\n| düzenli olarak | **araç hâli** | ponedjeljkom, subotom (pazartesileri, cumartesileri) |\n| ay | **u + bulunma** | u januaru, u maju, u decembru |\n| mevsim | zarf / u, na | ljeti, zimi, u proljeće, na jesen |\n| günün bölümü | zarf | ujutro, popodne, navečer, noću |\n| her / gelecek / geçen | **tamlayan** | svake subote, sljedeće sedmice, prošle godine |\n| göreli günler | zarf | danas, sutra, jučer, prekosutra |\n\nDişil günler belirtme hâlinde değişir: *u srijedu, u subotu, u nedjelju*; eril günler değişmez: *u petak*.\n\nTürkçedeki *gelecek hafta* gibi edatsız: *sljedeće sedmice* (tamlayan).',
  ],
  rules: [
    ['Days: u + accusative // Tage: u + Akkusativ // Günler: u + belirtme', 'u subotu, u petak. // u subotu, u petak. // u subotu, u petak.', [['U subotu idem na pijacu.', 'On Saturday I’m going to the market. // Am Samstag gehe ich auf den Markt. // Cumartesi pazara gidiyorum.']]],
    ['Months: u + locative // Monate: u + Lokativ // Aylar: u + bulunma', 'u maju, u oktobru. // u maju. // u maju.', [['U julu je jako toplo.', 'In July it’s very hot. // Im Juli ist es sehr warm. // Temmuzda çok sıcak.']]],
  ],
  mist: [
    ['u subota', 'u subotu', 'Days after u take the accusative. // Tage nach u im Akkusativ. // u’dan sonra günler belirtme hâlinde.'],
    ['u maj', 'u maju', 'Months after u take the locative. // Monate nach u im Lokativ. // u’dan sonra aylar bulunma hâlinde.'],
    ['u zima', 'zimi', 'Seasons use special adverbs. // Jahreszeiten mit Adverbien. // Mevsimler özel zarflarla.'],
  ],
  x: [
    K('word_categorization', [['u + Acc.', ['u nedjelju', 'u utorak']], ['u + Loc.', ['u martu', 'u novembru']], ['genitive // Genitiv // tamlayan', ['sljedeće sedmice', 'svake subote']]]),
    Z('fill_blank', 'Ispit je u ___ (nedjelja), a odmor je u ___ (august).', ['nedjelju', 'augustu|avgustu'], 'The exam is on Sunday and the holiday is in August. // Die Prüfung ist am Sonntag und der Urlaub im August. // Sınav pazar günü, tatil ağustosta.'),
    C('correct_sentence_selection', '“on Fridays” // „freitags“ // “cumaları”', ['petkom', 'u petku', 'na petak'], 0),
  ],
  rel: ['bs-g-accusative', 'bs-g-locative', 'bs-g-ordinal-numbers-dates', 'bs-g-telling-time'],
};
