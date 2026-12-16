const { C, Z, I, K } = require('../h');
module.exports = {
  id: 'tr-g-apostrophe-proper-nouns', cat: 'spelling',
  t: 'The apostrophe with proper nouns // Der Apostroph bei Eigennamen // Apostrof uz vlastita imena', tr: 'Özel adlar ve kesme işareti',
  e: {
    en: `## Ayşe'yim, Ankara'da, Türk'üm

When an **inflectional suffix** (personal ending, case ending, possessive) is added to a **proper noun**, it is separated by an apostrophe:

| proper noun | + suffix |
|---|---|
| Ayşe | Ayşe**'**yim (I am Ayşe) |
| Ankara | Ankara**'**da (in Ankara) |
| Türkiye | Türkiye**'**nin (of Türkiye) |
| Türk | Türk**'**üm (I am Turkish) |

Proper nouns are names of people, cities, countries, nationalities, rivers, mountains, etc.

### Only the first suffix
The apostrophe comes once, before the first suffix; further suffixes follow without it: *Ankara'dayım* (I am in Ankara), *Ayşe'nin* (Ayşe's).

### No apostrophe for derived words and the plural
Suffixes that form a **new word** are attached directly:
- **-lI** "from": İstanbul**lu**, Bosna**lı**, Berlin**li**
- **-cA** language: Türk**çe**, Alman**ca**
- plural **-lAr**: Türk**ler**, Ayşe**ler** (Ayşe and her family)
- and endings after them: *Türkçede, İstanbulluyum*

### Common nouns: never
*ev'de* is wrong – *evde*. The apostrophe is only for names.

### Pronunciation
The apostrophe is not pronounced; harmony works across it: *Mehmet'in, Ali'nin, Can'ın*.`,
    de: `## Ayşe'yim, Ankara'da, Türk'üm

Wird an einen **Eigennamen** eine **Flexionsendung** (Personalendung, Kasus, Possessiv) gehängt, trennt man sie mit einem Apostroph ab:

| Eigenname | + Endung |
|---|---|
| Ayşe | Ayşe**'**yim (ich bin Ayşe) |
| Ankara | Ankara**'**da (in Ankara) |
| Türkiye | Türkiye**'**nin (der Türkei) |
| Türk | Türk**'**üm (ich bin Türke) |

### Nur vor der ersten Endung
*Ankara'dayım* (ich bin in Ankara) – nur ein Apostroph.

### Kein Apostroph bei Ableitungen und Plural
- **-lI** „aus“: İstanbul**lu**, Bosna**lı**, Berlin**li** (vgl. „Berliner“)
- **-cA** Sprache: Türk**çe**, Alman**ca**
- Plural **-lAr**: Türk**ler**
- und Endungen dahinter: *Türkçede, İstanbulluyum*

Achtung, Deutschsprachige: Der deutsche Genitiv-Apostroph (*Anna's*) ist falsch – im Türkischen ist der Apostroph dagegen Pflicht: *Anna'nın*.

### Bei normalen Nomen nie
*ev'de* ist falsch – richtig *evde*.`,
    bs: `## Ayşe'yim, Ankara'da, Türk'üm

Kad se **vlastitom imenu** doda **gramatički nastavak** (lični, padežni, posvojni), odvaja se apostrofom:

| vlastito ime | + nastavak |
|---|---|
| Ayşe | Ayşe**'**yim (ja sam Ayşe) |
| Ankara | Ankara**'**da (u Ankari) |
| Türkiye | Türkiye**'**nin (Turske) |
| Türk | Türk**'**üm (ja sam Turčin) |

U bosanskom samo mijenjamo nastavak (*u Ankari, Ayšin*), a turski ga vidljivo odvaja.

### Samo ispred prvog nastavka
*Ankara'dayım* (u Ankari sam) – samo jedan apostrof.

### Bez apostrofa: izvedenice i množina
- **-lI** „iz“: İstanbul**lu**, Bosna**lı**, Mostar**lı**
- **-cA** jezik: Türk**çe**, Boşnak**ça**
- množina **-lAr**: Türk**ler**
- i nastavci iza njih: *Türkçede, Bosnalıyım*

### Kod općih imenica nikad
*ev'de* je pogrešno – pravilno je *evde*.`,
  },
  rules: [
    ['Apostrophe before inflectional suffixes on names // Apostroph vor Flexionsendungen an Namen // Apostrof ispred gramatičkih nastavaka na imenima', 'People, places, countries, nationalities. // Personen, Orte, Länder, Nationalitäten. // Osobe, mjesta, države, nacionalnosti.', [
      ['Selim\'im. – Türk\'üz.', 'I am Selim. – We are Turkish. // Ich bin Selim. – Wir sind Türken. // Ja sam Selim. – Mi smo Turci.'],
      ['İstanbul\'dayım.', 'I am in Istanbul. // Ich bin in Istanbul. // U Istanbulu sam.'],
    ]],
    ['No apostrophe with -lI, -cA and -lAr // Kein Apostroph bei -lI, -cA und -lAr // Bez apostrofa uz -lI, -cA i -lAr', 'These suffixes create new words (or the plural) and attach directly. // Diese Suffixe bilden neue Wörter (oder den Plural). // Ovi nastavci grade nove riječi (ili množinu).', [
      ['İzmirliyim. – Türkçe. – Türkler', 'I am from İzmir. – Turkish. – the Turks // Ich bin aus İzmir. – Türkisch. – die Türken // Iz İzmira sam. – turski. – Turci'],
    ]],
  ],
  mist: [
    ['Ayşeyim', 'Ayşe\'yim', 'Personal endings on names need an apostrophe. // Personalendungen an Namen brauchen einen Apostroph. // Lični nastavci na imenima traže apostrof.'],
    ['İstanbul\'luyum', 'İstanbulluyum', '-lI forms a new word: no apostrophe. // -lI bildet ein neues Wort: kein Apostroph. // -lI gradi novu riječ: bez apostrofa.'],
    ['Türkçe\'de', 'Türkçede', 'Language names in -cA get no apostrophe. // Sprachnamen auf -cA ohne Apostroph. // Nazivi jezika na -cA bez apostrofa.'],
    ['ev\'de', 'evde', 'Common nouns never take an apostrophe. // Normale Nomen nie mit Apostroph. // Opće imenice nikad nemaju apostrof.'],
  ],
  x: [
    K('word_categorization', [['correct // richtig // tačno', ['Lena\'yım', 'Bosnalıyım', 'Türkçede']], ['wrong // falsch // pogrešno', ['Lenayım', 'Bosna\'lıyım', 'Türkçe\'de']]]),
    I('grammar_correction', 'Correct: Ben Berlin\'liyim. // Korrigiere: Ben Berlin\'liyim. // Ispravi: Ben Berlin\'liyim.', 'Ben Berlinliyim.|Berlinliyim.'),
    C('correct_sentence_selection', 'Which is correct? // Was ist richtig? // Šta je tačno?', ['Ankara\'dayım.', 'Ankara\'da\'yım.', 'Ankaradayım.'], 0),
  ],
  rel: 'buffer-consonants copula-personal-suffixes locative-case genitive-case',
};
