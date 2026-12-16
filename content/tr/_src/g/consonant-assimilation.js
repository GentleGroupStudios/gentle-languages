const { C, Z, K } = require('../h');
module.exports = {
  id: 'tr-g-consonant-assimilation', cat: 'phonology',
  t: 'd → t, c → ç after hard consonants // d → t, c → ç nach harten Konsonanten // d → t, c → ç iza bezvučnih suglasnika', tr: 'Ünsüz benzeşmesi (sertleşme)',
  e: {
    en: `## Hard consonants make the suffix hard

The voiceless ("hard") consonants of Turkish are **f s t k ç ş h p**. Turks remember them with the phrase **FıSTıKÇı ŞaHaP** ("Şahap the pistachio seller").

When a word ends in one of them, a suffix starting with **d** starts with **t**, and a suffix starting with **c** starts with **ç**:

| suffix | after other sounds | after f s t k ç ş h p |
|---|---|---|
| locative -DA | ev**de**, okul**da** | iş**te**, park**ta** |
| ablative -DAn | ev**den** | iş**ten**, park**tan** |
| past -DI | gel**di** | git**ti**, iç**ti** |
| -CI (job) | gazete**ci**, yol**cu** | kitap**çı**, balık**çı** |

### Names
The rule also applies after an apostrophe: *Paris'**te**, Mehmet'**ten**, Zürih'**te***.

### Don't confuse with softening
Assimilation changes the **suffix** (park-**t**a). Softening (chapter 11) changes the **word** (kitap → kita**b**ı).`,
    de: `## Harte Konsonanten machen die Endung hart

Die stimmlosen („harten“) Konsonanten: **f s t k ç ş h p** – Merksatz **FıSTıKÇı ŞaHaP** („Şahap, der Pistazienverkäufer“).

Endet ein Wort auf einen davon, wird **d** am Anfang einer Endung zu **t** und **c** zu **ç**:

| Endung | sonst | nach f s t k ç ş h p |
|---|---|---|
| Lokativ -DA | ev**de**, okul**da** | iş**te**, park**ta** |
| Ablativ -DAn | ev**den** | iş**ten** |
| Vergangenheit -DI | gel**di** | git**ti** |
| -CI (Beruf) | gazete**ci**, yol**cu** | kitap**çı**, balık**çı** |

### Namen
Auch nach Apostroph: *Paris'te, Mehmet'ten.*

### Nicht verwechseln mit Erweichung
Angleichung ändert die **Endung** (park-**t**a), Erweichung (Kapitel 11) das **Wort** (kitap → kita**b**ı).`,
    bs: `## Bezvučni suglasnici čine nastavak bezvučnim

Bezvučni („tvrdi“) suglasnici turskog: **f s t k ç ş h p** – pravilo **FıSTıKÇı ŞaHaP** („Šahap, prodavač pistacija“). Slično bosanskom jednačenju po zvučnosti (sladak – slatka).

Kad riječ završava jednim od njih, **d** na početku nastavka postaje **t**, a **c** postaje **ç**:

| nastavak | inače | iza f s t k ç ş h p |
|---|---|---|
| lokativ -DA | ev**de**, okul**da** | iş**te**, park**ta** |
| ablativ -DAn | ev**den** | iş**ten** |
| prošlo vrijeme -DI | gel**di** | git**ti** |
| -CI (zanimanje) | gazete**ci**, yol**cu** | kitap**çı**, balık**çı** |

### Imena
I iza apostrofa: *Paris'te, Mehmet'ten.*

### Ne miješati s omekšavanjem
Jednačenje mijenja **nastavak** (park-**t**a), omekšavanje (11. poglavlje) mijenja **riječ** (kitap → kita**b**ı).`,
  },
  rules: [
    ['The FıSTıKÇı ŞaHaP rule // Die Regel FıSTıKÇı ŞaHaP // Pravilo FıSTıKÇı ŞaHaP', 'After f s t k ç ş h p: d → t, c → ç. // Nach f s t k ç ş h p: d → t, c → ç. // Iza f s t k ç ş h p: d → t, c → ç.', [
      ['sokakta, ofiste, Paris\'te', 'in the street, in the office, in Paris // auf der Straße, im Büro, in Paris // na ulici, u kancelariji, u Parizu'],
    ]],
  ],
  mist: [
    ['işde', 'işte', 'ş is hard → -te. // ş ist hart → -te. // ş je bezvučan → -te.'],
    ['mutfakda', 'mutfakta', 'k is hard → -ta. // k ist hart → -ta. // k je bezvučan → -ta.'],
  ],
  x: [
    K('word_categorization', [['hard (f s t k ç ş h p) // hart // bezvučni', ['park', 'ofis', 'iş', 'sokak']], ['not hard // nicht hart // nisu bezvučni', ['ev', 'okul', 'oda', 'şehir']]], { i: 'Sort by the last sound. // Ordne nach dem letzten Laut. // Razvrstaj po zadnjem glasu.' }),
    Z('affix_exercise', 'Mehmet\'___ · şehir___ · sınıf___', ['te :: de,te', 'de :: de,te', 'ta :: da,ta']),
    C('correct_sentence_selection', 'Which is correct? // Was ist richtig? // Šta je tačno?', ['Kitap sepette.', 'Kitap sepetde.', 'Kitap sepetda.'], 0),
  ],
  rel: 'locative-case ablative-case past-tense-di derivational-ci consonant-softening',
};
