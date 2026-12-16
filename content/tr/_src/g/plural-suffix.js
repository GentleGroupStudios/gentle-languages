const { C, Z, I } = require('../h');
module.exports = {
  id: 'tr-g-plural-suffix', cat: 'nouns',
  t: 'The plural -ler / -lar // Der Plural -ler / -lar // Množina -ler / -lar', tr: 'Çoğul eki -lAr',
  e: {
    en: `## -ler / -lar (two-way harmony)

| last vowel | ending | example |
|---|---|---|
| e i ö ü | **-ler** | ev**ler**, kişi**ler**, göz**ler** |
| a ı o u | **-lar** | araba**lar**, kız**lar**, okul**lar** |

A few words with Arabic or French origin break the rule: saat**ler**, harf**ler**, adres**ler**, kalp**ler**.

### No plural after numbers and quantity words
*iki kitap* (two books), *kaç kişi?* (how many people?), *çok insan* (many people), *birkaç gün* (a few days). The number already shows the plural.

### Generic singular
For things in general Turkish often uses the singular: *Kedi severim.* (I like cats.) *Evde kitap var.* (There are books at home.)

### Order of suffixes
noun + **plural** + possessive + case: *ev-ler-imiz-de* (in our houses).

### Plural of respect and with verbs
With people as subject, the verb can take -lAr: *Onlar geliyor(lar).* With a non-human plural subject the verb stays singular: *Kitaplar masada.*`,
    de: `## -ler / -lar (zweifache Harmonie)

| letzter Vokal | Endung | Beispiel |
|---|---|---|
| e i ö ü | **-ler** | ev**ler**, kişi**ler** |
| a ı o u | **-lar** | araba**lar**, kız**lar** |

Ausnahmen (Lehnwörter): saat**ler**, harf**ler**, adres**ler**.

### Kein Plural nach Zahlen und Mengenwörtern
*iki kitap* (zwei Bücher), *kaç kişi?*, *çok insan* (viele Menschen). Das ist für Deutschsprachige ungewohnt!

### Allgemeiner Singular
*Evde kitap var.* (Zu Hause gibt es Bücher.)

### Reihenfolge
Nomen + **Plural** + Possessiv + Kasus: *ev-ler-imiz-de* (in unseren Häusern).

### Verb
Bei nicht-menschlichen Subjekten bleibt das Verb im Singular: *Kitaplar masada.*`,
    bs: `## -ler / -lar (dvostruka harmonija)

| zadnji vokal | nastavak | primjer |
|---|---|---|
| e i ö ü | **-ler** | ev**ler**, kişi**ler** |
| a ı o u | **-lar** | araba**lar**, kız**lar** |

Izuzeci (posuđenice): saat**ler**, harf**ler**, adres**ler**.

### Nema množine iza brojeva i riječi za količinu
*iki kitap* (dvije knjige), *beş kitap* (pet knjiga), *çok insan* (mnogo ljudi). U bosanskom se iza brojeva mijenja oblik imenice – u turskom ostaje osnovni oblik jednine.

### Opća jednina
*Evde kitap var.* (Kod kuće ima knjiga.)

### Redoslijed
imenica + **množina** + posvojni + padež: *ev-ler-imiz-de* (u našim kućama).

### Glagol
Uz neljudski subjekt glagol ostaje u jednini: *Kitaplar masada.*`,
  },
  rules: [
    ['-ler or -lar // -ler oder -lar // -ler ili -lar', 'Two-way vowel harmony. // Zweifache Vokalharmonie. // Dvostruka vokalna harmonija.', [
      ['öğretmenler, öğrenciler, kadınlar', 'teachers, students, women // Lehrer, Schüler, Frauen // nastavnici, učenici, žene'],
    ]],
    ['No plural after numbers // Kein Plural nach Zahlen // Bez množine iza brojeva', 'Numbers, kaç, çok, birkaç + singular. // Zahlen, kaç, çok, birkaç + Singular. // Brojevi, kaç, çok, birkaç + jednina.', [
      ['üç kardeş, çok insan', 'three siblings, many people // drei Geschwister, viele Menschen // troje braće i sestara, mnogo ljudi'],
    ]],
  ],
  mist: [
    ['iki kitaplar', 'iki kitap', 'No plural after numbers. // Kein Plural nach Zahlen. // Bez množine iza brojeva.'],
    ['arabaler', 'arabalar', 'Last vowel a → -lar. // Letzter Vokal a → -lar. // Zadnji vokal a → -lar.'],
    ['kardeşimler', 'kardeşlerim', 'Plural before possessive. // Plural vor Possessiv. // Množina prije posvojnog.'],
  ],
  x: [
    Z('affix_exercise', 'okul___ · göz___ · kız___ · saat___', ['lar :: ler,lar', 'ler :: ler,lar', 'lar :: ler,lar', 'ler :: ler,lar']),
    C('correct_sentence_selection', 'Which is correct? // Was ist richtig? // Šta je tačno?', ['Beş öğrenci var.', 'Beş öğrenciler var.', 'Beşler öğrenci var.'], 0),
    I('translate_sentence', 'Translate: The children are at home. // Übersetze: Die Kinder sind zu Hause. // Prevedi: Djeca su kod kuće.', 'Çocuklar evde.'),
  ],
  rel: 'vowel-harmony-two-way possessive-suffixes numbers',
};
