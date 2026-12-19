const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-quantities-measure', level: 'A2', cat: 'nouns',
  t: 'Quantities and measures: iki kilo elma, bir şişe su // Mengen und Maße: iki kilo elma, bir şişe su // Količine i mjere: iki kilo elma, bir şişe su', tr: 'Ölçü ve miktar',
  e: {
    en: `## Number + measure + noun – no plural!

After a number (or *kaç, birkaç, çok, az*) the noun stays **singular**:

- *iki elma* (two apples), *üç kilo domates*, *beş tane yumurta*
- ✗ *iki elmalar*

### Measure words come between number and noun
| measure | example |
|---|---|
| **kilo / gram** | *yarım kilo peynir, iki yüz gram zeytin* |
| **litre** | *bir litre süt* |
| **şişe / kutu / paket / kavanoz** | *bir şişe su, iki kutu süt, bir paket çay, bir kavanoz bal* |
| **dilim / demet / tane** | *iki dilim ekmek, bir demet maydanoz, altı tane yumurta* |
| **bardak / fincan / tabak** | *bir bardak çay, bir fincan kahve* |

- **yarım** = half (before a noun): *yarım kilo*; **buçuk** = and a half (after a number): *bir buçuk kilo*.
- **tane** = "piece" – very common when counting things: *Kaç tane? – Üç tane.*

### Asking about amounts and prices
- *Kaç kilo? Kaç tane?* – How many (kilos / pieces)?
- *Ne kadar?* – How much?
- *Domatesin kilosu kaç lira?* – How much is a kilo of tomatoes? (genitive + *kilosu*)

### Vague amounts
*biraz* (a little), *birkaç* (a few – + singular!), *çok* (a lot), *az* (little), *fazla* (too much / more), *yeterli / yeter* (enough).`,
    de: `## Zahl + Maß + Nomen – kein Plural!

Nach einer Zahl (oder *kaç, birkaç, çok, az*) bleibt das Nomen im **Singular**:

- *iki elma* (zwei Äpfel), *üç kilo domates*, *beş tane yumurta*
- ✗ *iki elmalar*

### Maßwörter stehen zwischen Zahl und Nomen
| Maß | Beispiel |
|---|---|
| **kilo / gram** | *yarım kilo peynir, iki yüz gram zeytin* |
| **litre** | *bir litre süt* |
| **şişe / kutu / paket / kavanoz** | *bir şişe su, bir paket çay, bir kavanoz bal* |
| **dilim / demet / tane** | *iki dilim ekmek, bir demet maydanoz, altı tane yumurta* |

Wie im Deutschen ohne „von“: *ein Kilo Äpfel* = *bir kilo elma*.

- **yarım** = halb (vor dem Nomen), **buçuk** = einhalb (nach der Zahl): *bir buçuk kilo*.
- **tane** = Stück: *Kaç tane? – Üç tane.*

### Preise
*Domatesin kilosu kaç lira?* – Was kostet das Kilo Tomaten?

### Unbestimmte Mengen
*biraz, birkaç* (+ Singular!), *çok, az, fazla, yeter*.`,
    bs: `## Broj + mjera + imenica – bez množine!

Iza broja (ili *kaç, birkaç, çok, az*) imenica ostaje u **jednini**:

- *iki elma* (dvije jabuke), *üç kilo domates*, *beş tane yumurta*
- ✗ *iki elmalar*

Za razliku od bosanskog, nema padeža iza broja: *pet jaja* (genitiv množine) = *beş yumurta*.

### Mjere stoje između broja i imenice
| mjera | primjer |
|---|---|
| **kilo / gram** | *yarım kilo peynir, iki yüz gram zeytin* |
| **litre** | *bir litre süt* |
| **şişe / kutu / paket / kavanoz** | *bir şişe su, bir paket çay, bir kavanoz bal* |
| **dilim / demet / tane** | *iki dilim ekmek, bir demet maydanoz, altı tane yumurta* |

- **yarım** = pola (ispred imenice), **buçuk** = i po (iza broja): *bir buçuk kilo*.
- **tane** = komad: *Kaç tane? – Üç tane.*

### Cijene
*Domatesin kilosu kaç lira?* – Koliko košta kilogram paradajza?

### Neodređene količine
*biraz, birkaç* (+ jednina!), *çok, az, fazla, yeter*.`,
  },
  rules: [
    ['No plural after numbers // Kein Plural nach Zahlen // Bez množine iza brojeva', 'Number/measure + singular noun. // Zahl/Maß + Nomen im Singular. // Broj/mjera + imenica u jednini.', [
      ['İki kilo domates ve altı tane yumurta, lütfen.', 'Two kilos of tomatoes and six eggs, please. // Zwei Kilo Tomaten und sechs Eier, bitte. // Dva kilograma paradajza i šest jaja, molim.'],
      ['Birkaç arkadaşım geldi.', 'A few of my friends came. // Ein paar Freunde von mir kamen. // Došlo je nekoliko mojih prijatelja.'],
    ]],
    ['Price per unit // Preis pro Einheit // Cijena po jedinici', 'Genitive + kilosu/tanesi/paketi. // Genitiv + kilosu/tanesi. // Genitiv + kilosu/tanesi.', [
      ['Peynirin kilosu kaç lira?', 'How much is a kilo of cheese? // Was kostet das Kilo Käse? // Koliko košta kilogram sira?'],
      ['Simidin tanesi on beş lira.', 'One simit costs fifteen lira. // Ein Simit kostet fünfzehn Lira. // Jedan simit košta petnaest lira.'],
    ]],
  ],
  mist: [
    ['iki elmalar', 'iki elma', 'No plural after numbers. // Kein Plural nach Zahlen. // Bez množine iza brojeva.'],
    ['bir kilo elmalar', 'bir kilo elma', 'Measure + singular. // Maß + Singular. // Mjera + jednina.'],
    ['bir yarım kilo', 'yarım kilo', 'yarım already means "half (a)". // yarım heißt schon „ein halbes“. // yarım već znači „pola“.'],
    ['iki yarım kilo', 'iki buçuk kilo', 'buçuk after a number. // buçuk nach einer Zahl. // buçuk iza broja.'],
  ],
  x: [
    C('correct_sentence_selection', 'Which is correct? // Was ist richtig? // Šta je tačno?', ['Üç kilo patates aldım.', 'Üç kilo patatesler aldım.', 'Üç kilolar patates aldım.'], 0),
    M('word_matching', [['bir şişe', 'su'], ['bir paket', 'çay'], ['bir demet', 'maydanoz'], ['bir kavanoz', 'bal'], ['iki dilim', 'ekmek']], { i: 'Match measure and product. // Ordne Maß und Produkt zu. // Spoji mjeru i proizvod.' }),
    I('translate_sentence', 'Translate: One and a half kilos of cheese, please. // Übersetze: Anderthalb Kilo Käse, bitte. // Prevedi: Kilogram i po sira, molim.', 'Bir buçuk kilo peynir, lütfen.|Bir buçuk kilo peynir lütfen.'),
  ],
  rel: 'numbers plural-suffix genitive-case derivational-lik',
};
