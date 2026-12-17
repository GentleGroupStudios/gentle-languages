const { C, Z, I } = require('../h');
module.exports = {
  id: 'tr-g-ordinal-numbers', cat: 'numbers',
  t: 'Ordinal numbers: birinci, ikinci … // Ordnungszahlen: birinci, ikinci … // Redni brojevi: birinci, ikinci …', tr: 'Sıra sayıları -(I)ncI',
  e: {
    en: `## Number + -(I)ncI

| | | |
|---|---|---|
| 1. bir**inci** | 5. beş**inci** | 9. dokuz**uncu** |
| 2. iki**nci** | 6. altı**ncı** | 10. on**uncu** |
| 3. üç**üncü** | 7. yedi**nci** | 20. yirmi**nci** |
| 4. dörd**üncü** | 8. sekiz**inci** | 100. yüz**üncü** |

- Four-way harmony; after a vowel only **-ncI** (iki-nci, altı-ncı).
- **dört → dördüncü** (t → d softening).
- Compound numbers: only the last word: *yirmi beş**inci***, *bin dokuz yüz doksan**ıncı***.
- Written with a full stop: *3. kat* (third floor), *21. yüzyıl* (21st century).

### ilk and son
**ilk** = first (in time, the first of a series): *ilk gün, ilk ders*. **son** = last: *son gün*. birinci is "number one, in first place": *birinci kat, yarışmada birinci*.

### Dates use cardinal numbers!
*15 Mayıs* is read **on beş mayıs**, not *on beşinci. Bugün ayın kaçı? – On beşi.*

### Fractions and distributives (preview)
*yarım* (half), *buçuk* (and a half), *birer birer* (one by one) – later.`,
    de: `## Zahl + -(I)ncI

| | | |
|---|---|---|
| 1. bir**inci** | 5. beş**inci** | 9. dokuz**uncu** |
| 2. iki**nci** | 6. altı**ncı** | 10. on**uncu** |
| 3. üç**üncü** | 7. yedi**nci** | 20. yirmi**nci** |
| 4. dörd**üncü** | 8. sekiz**inci** | 100. yüz**üncü** |

- Vierfache Harmonie; nach Vokal nur **-ncI**.
- **dört → dördüncü**.
- Zusammengesetzte Zahlen: nur das letzte Wort: *yirmi beşinci*.
- Mit Punkt geschrieben – wie im Deutschen: *3. kat*.

### ilk und son
**ilk** = erste (zeitlich): *ilk gün*. **son** = letzte. **birinci** = Nummer eins, erster Platz.

### Datum mit Grundzahlen!
*15 Mayıs* = **on beş mayıs** (nicht „fünfzehnter“).`,
    bs: `## Broj + -(I)ncI

| | | |
|---|---|---|
| 1. bir**inci** | 5. beş**inci** | 9. dokuz**uncu** |
| 2. iki**nci** | 6. altı**ncı** | 10. on**uncu** |
| 3. üç**üncü** | 7. yedi**nci** | 20. yirmi**nci** |
| 4. dörd**üncü** | 8. sekiz**inci** | 100. yüz**üncü** |

- Četverostruka harmonija; iza vokala samo **-ncI**.
- **dört → dördüncü**.
- Složeni brojevi: samo zadnja riječ: *yirmi beşinci*.
- Piše se s tačkom – kao u bosanskom: *3. kat* (treći sprat).
- Redni broj se ne mijenja po rodu i padežu (prvi/prva/prvom = birinci).

### ilk i son
**ilk** = prvi (vremenski): *ilk gün*. **son** = zadnji. **birinci** = broj jedan, prvo mjesto.

### Datumi glavnim brojevima!
*15 Mayıs* = **on beş mayıs** (ne „petnaesti“).`,
  },
  rules: [
    ['-(I)ncI', 'After a consonant -IncI, after a vowel -ncI. // Nach Konsonant -IncI, nach Vokal -ncI. // Iza suglasnika -IncI, iza vokala -ncI.', [
      ['üçüncü, dördüncü, altıncı', '3rd, 4th, 6th // 3., 4., 6. // 3., 4., 6.'],
    ]],
  ],
  mist: [
    ['dörtüncü', 'dördüncü', 't → d before a vowel. // t → d vor Vokal. // t → d ispred vokala.'],
    ['yirmininci', 'yirminci', 'After a vowel only -ncI. // Nach Vokal nur -ncI. // Iza vokala samo -ncI.'],
    ['on beşinci mayıs (date)', 'on beş mayıs', 'Dates use cardinal numbers. // Datum mit Grundzahl. // Datum glavnim brojem.'],
  ],
  x: [
    Z('affix_exercise', 'sekiz___ · on___ · yedi___', ['inci :: inci,ıncı,nci', 'uncu :: uncu,inci,ncu', 'nci :: nci,inci,ncı']),
    C('correct_sentence_selection', 'Which is correct? // Was ist richtig? // Šta je tačno?', ['Ofis dördüncü katta.', 'Ofis dörtüncü katta.', 'Ofis dört katta.'], 0),
    I('translate_sentence', 'Translate: the first day // Übersetze: der erste Tag // Prevedi: prvi dan', 'ilk gün|birinci gün'),
  ],
  rel: 'numbers time-expressions consonant-softening',
};
