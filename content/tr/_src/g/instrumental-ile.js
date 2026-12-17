const { C, Z, I } = require('../h');
module.exports = {
  id: 'tr-g-instrumental-ile', cat: 'cases',
  t: 'With: ile and -(y)lA // Mit: ile und -(y)lA // S, sa: ile i -(y)lA', tr: 'Vasıta eki -(y)lA / ile',
  e: {
    en: `## ile → -(y)lA

**ile** can be written separately or attached as a suffix. As a suffix it follows **two-way harmony**:

| | after a consonant | after a vowel |
|---|---|---|
| e i ö ü | otobüs**le**, tren**le** | anne**yle** |
| a ı o u | uçak**la**, vapur**la** | araba**yla**, metro**yla** |

### Three meanings
1. **Means / instrument** – by, with: *otobüsle* (by bus), *kalemle yazmak* (to write with a pen), *kartla ödemek* (to pay by card).
2. **Company** – together with: *annemle* (with my mother), *arkadaşlarımla*.
3. **And** between two nouns: *Ali ile Ayşe*, *çay ile simit*.

### Pronouns take the genitive
**benimle, seninle, onunla, bizimle, sizinle**, but **onlarla**. *Kiminle?* (with whom?)

### Without -sIz
The opposite "without" is the suffix -sIz: *şekersiz çay* (tea without sugar) – and -lI "with" as an adjective: *şekerli çay* (A2).

### On foot
Not *ayakla* but **yürüyerek** (walking) or *yaya*.`,
    de: `## ile → -(y)lA

**ile** kann getrennt oder als Endung stehen (zweifache Harmonie):

| | nach Konsonant | nach Vokal |
|---|---|---|
| e i ö ü | otobüs**le** | anne**yle** |
| a ı o u | uçak**la** | araba**yla**, metro**yla** |

### Drei Bedeutungen
1. **Mittel** – mit: *otobüsle* (mit dem Bus), *kalemle yazmak*, *kartla ödemek*.
2. **Begleitung**: *annemle* (mit meiner Mutter).
3. **Und** zwischen zwei Nomen: *Ali ile Ayşe*.

### Pronomen im Genitiv
**benimle, seninle, onunla, bizimle, sizinle**, aber **onlarla**. *Kiminle?* (mit wem?)

### Zu Fuß
**yürüyerek**, nicht *ayakla*.`,
    bs: `## ile → -(y)lA

**ile** se piše odvojeno ili kao nastavak (dvostruka harmonija):

| | iza suglasnika | iza vokala |
|---|---|---|
| e i ö ü | otobüs**le** | anne**yle** |
| a ı o u | uçak**la** | araba**yla**, metro**yla** |

### Tri značenja
1. **Sredstvo** – odgovara bosanskom instrumentalu bez prijedloga: *otobüsle* (autobusom), *kalemle yazmak* (pisati olovkom), *kartla ödemek* (platiti karticom).
2. **Društvo** – „s, sa“: *annemle* (s majkom).
3. **I** između dvije imenice: *Ali ile Ayşe* (Ali i Ayşe).

### Zamjenice u genitivu
**benimle, seninle, onunla, bizimle, sizinle**, ali **onlarla**. *Kiminle?* (s kim?)

### Pješice
**yürüyerek**, ne *ayakla*.`,
  },
  rules: [
    ['Means // Mittel // Sredstvo', 'Transport, tools: -(y)lA. // Verkehrsmittel, Werkzeuge. // Prevoz, alat.', [
      ['Bursa\'ya otobüsle gidiyoruz.', 'We\'re going to Bursa by bus. // Wir fahren mit dem Bus nach Bursa. // U Bursu idemo autobusom.'],
    ]],
    ['Company // Begleitung // Društvo', 'With a person: -(y)lA. // Mit einer Person. // S osobom.', [
      ['Arkadaşımla sinemaya gidiyorum.', 'I\'m going to the cinema with my friend. // Ich gehe mit meinem Freund ins Kino. // S prijateljem idem u kino.'],
    ]],
  ],
  mist: [
    ['benle', 'benimle', 'Pronouns in the genitive (colloquial benle exists). // Pronomen im Genitiv. // Zamjenice u genitivu.'],
    ['arabala', 'arabayla', 'After a vowel: -yla. // Nach Vokal: -yla. // Iza vokala: -yla.'],
    ['ayakla gidiyorum', 'yürüyerek gidiyorum', '"On foot" = yürüyerek. // „Zu Fuß“ = yürüyerek. // „Pješice“ = yürüyerek.'],
  ],
  x: [
    Z('affix_exercise', 'taksi___ · bisiklet___ · kardeşim___', ['yle :: yle,le,yla', 'le :: le,la,yle', 'le :: le,la,yle']),
    C('correct_sentence_selection', 'Which is correct? // Was ist richtig? // Šta je tačno?', ['Onunla konuşuyorum.', 'Oyla konuşuyorum.', 'Onla konuşuyorum ile.'], 0),
    I('translate_sentence', 'Translate: I pay by card. // Übersetze: Ich zahle mit Karte. // Prevedi: Plaćam karticom.', 'Kartla ödüyorum.|Kredi kartıyla ödüyorum.|Kart ile ödüyorum.'),
  ],
  rel: 'question-words postpositions-basic dative-case',
};
