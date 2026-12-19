const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-numbers-statistics', level: 'B2', cat: 'numbers',
  t: 'Numbers and statistics: percentages, fractions, decimals, increase and decrease // Zahlen und Statistik // Brojevi i statistika', tr: 'sayılar ve istatistik',
  e: {
    en: `## Talking about data in Turkish

### Percentages
- **yüzde** comes **before** the number: *%25* = **yüzde yirmi beş**. Written: *%25* or *yüzde 25*.
- "25% of X": **X'in yüzde 25'i** (genitive + possessive): *öğrencilerin yüzde 40'ı*.
- as an adjective: **yüzde 25'lik bir artış** (a 25% increase).
- per mille: **binde** – *binde beş* (0.5%).

### Fractions
Denominator in the **locative** + numerator: **üçte bir** (1/3), **dörtte üç** (3/4), **beşte iki** (2/5).
- "a third of X": *gelirin üçte biri* (possessive on the numerator: *biri, ikisi, üçü*).
- half: **yarım** (adj., *yarım ekmek*), **yarı** (*yarı fiyatına*), **yarısı** (*nüfusun yarısı*), **buçuk** after a whole number (*iki buçuk*).

### Decimals and large numbers
- decimal **comma**: *2,5* = **iki virgül beş**; thousands **point**: *60.000* = altmış bin.
- *1,5 milyon* = bir buçuk milyon; *3,2 milyar*.
- Suffixes go after an apostrophe: *%3,2'lik*, *1990'larda*, *60.000'den fazla*.

### Increase and decrease
| up | down | no change |
|---|---|---|
| artmak, yükselmek, çıkmak | azalmak, düşmek, gerilemek, inmek | sabit kalmak, değişmemek |
| artış, yükseliş | azalış, düşüş, gerileme | |

- from → to: *yüzde 10**'dan** yüzde 15**'e** çıktı*.
- by: *yüzde 5 (oranında) arttı*; percentage **points**: *5 puan arttı*.
- multiples: **iki katına çıktı** (doubled), *üç katı* (three times as much), **yarı yarıya azaldı / yarıya indi** (halved).
- intensity: *hafif bir düşüş, keskin / sert bir artış, istikrarlı bir büyüme, zirveye ulaştı, dibe vurdu*.
- comparison: *geçen yıla göre*, *bir önceki çeyreğe kıyasla*, *ortalamanın üstünde / altında*.

### Majority and approximation
*çoğunluk / büyük çoğunluk*, *azınlık*, *yarıdan fazlası*, *neredeyse üçte biri*, *yaklaşık / aşağı yukarı / civarında*: *yüzde 3 civarında*.`,
    de: `## Über Daten sprechen

- **Prozent**: *yüzde* steht VOR der Zahl: *yüzde 25*. „25 % von X“: *X'in yüzde 25'i*. Adjektivisch: *yüzde 25'lik bir artış*. Promille: *binde beş*.
- **Brüche**: Nenner im Lokativ + Zähler: *üçte bir* (1/3), *dörtte üç* (3/4); „ein Drittel von X“: *gelirin üçte biri*. Hälfte: *yarım, yarı, yarısı, buçuk*.
- **Dezimalkomma**: *2,5 = iki virgül beş*; Tausenderpunkt: *60.000*. Suffixe nach Apostroph: *%3,2'lik*.
- **Anstieg/Rückgang**: *artmak, yükselmek / azalmak, düşmek, gerilemek / sabit kalmak*. Von–bis: *yüzde 10'dan yüzde 15'e*. Um: *yüzde 5 arttı*; Prozentpunkte: *5 puan*. Vielfache: *iki katına çıktı, yarı yarıya azaldı*.
- Intensität: *hafif bir düşüş, keskin bir artış, zirveye ulaştı*. Vergleich: *geçen yıla göre*.
- Mehrheit: *çoğunluk, azınlık, yarıdan fazlası*; ungefähr: *yaklaşık, civarında*.`,
    bs: `## Govor o podacima

- **Postotak**: *yüzde* ide ISPRED broja: *yüzde 25*. „25% od X“: *X'in yüzde 25'i*. Kao pridjev: *yüzde 25'lik bir artış*. Promil: *binde beş*.
- **Razlomci**: nazivnik u lokativu + brojnik: *üçte bir* (1/3), *dörtte üç* (3/4); „trećina od X“: *gelirin üçte biri*. Pola: *yarım, yarı, yarısı, buçuk*.
- **Decimalni zarez**: *2,5 = iki virgül beş*; tačka za hiljade: *60.000*. Nastavci iza apostrofa: *%3,2'lik*.
- **Rast/pad**: *artmak, yükselmek / azalmak, düşmek, gerilemek / sabit kalmak*. Od–do: *yüzde 10'dan yüzde 15'e*. Za: *yüzde 5 arttı*; procentni poeni: *5 puan*. Višestruko: *iki katına çıktı, yarı yarıya azaldı*.
- Intenzitet: *hafif bir düşüş, keskin bir artış, zirveye ulaştı*. Poređenje: *geçen yıla göre*.
- Većina: *çoğunluk, azınlık, yarıdan fazlası*; otprilike: *yaklaşık, civarında*.`,
  },
  rules: [
    ['Percent and fractions of something // Prozent und Brüche von etwas // Postotak i razlomak nečega', 'X\'in yüzde 30\'u · X\'in dörtte biri', [
      ['Gençlerin yüzde 30\'u haberleri sosyal medyadan takip ediyor.', '30% of young people follow the news on social media. // 30 % der Jugendlichen verfolgen Nachrichten über soziale Medien. // 30% mladih prati vijesti na društvenim mrežama.'],
      ['Bütçenin dörtte biri eğitime ayrıldı.', 'A quarter of the budget was allocated to education. // Ein Viertel des Budgets ging an Bildung. // Četvrtina budžeta izdvojena je za obrazovanje.'],
    ]],
    ['Change from … to … // Veränderung von … auf … // Promjena s … na …', '-DAn … -A çıktı / geriledi', [
      ['Oran yüzde 12\'den yüzde 9\'a geriledi.', 'The rate fell from 12% to 9%. // Die Quote sank von 12 % auf 9 %. // Stopa je pala s 12% na 9%.'],
    ]],
    ['Multiples // Vielfache // Višekratnici', 'iki katına çıkmak · yarı yarıya azalmak', [
      ['Bisiklet kullananların sayısı üç katına çıktı.', 'The number of cyclists tripled. // Die Zahl der Radfahrer hat sich verdreifacht. // Broj biciklista se utrostručio.'],
    ]],
  ],
  mist: [
    ['25 yüzde', 'yüzde 25', '"yüzde" comes before the number. // „yüzde“ steht vor der Zahl. // „yüzde“ ide ispred broja.'],
    ['birde üç (1/3)', 'üçte bir', 'Denominator first, in the locative. // Nenner zuerst, im Lokativ. // Prvo nazivnik, u lokativu.'],
    ['iki nokta beş (2.5)', 'iki virgül beş (2,5)', 'Turkish uses a decimal comma. // Dezimalkomma. // Decimalni zarez.'],
    ['Oran yüzde 4\'ten yüzde 6\'ya, yani yüzde 2 arttı.', '… yani 2 puan arttı.', '4 → 6 is +2 points (= +50%). // +2 Punkte. // +2 poena.'],
  ],
  x: [
    I('write_word', 'Write in words: 3/4 // Schreib in Worten. // Napiši riječima.', 'dörtte üç'),
    Z('affix_exercise', 'Katılımcıların yüzde 70\'___ olumlu yanıt verdi. · Oran yüzde 5\'___ yüzde 8\'___ yükseldi.', ['i :: i,e,den', 'ten :: ten,te,e', 'e :: e,den,de']),
    C('correct_sentence_selection', 'Which means "Prices doubled"? // „Die Preise haben sich verdoppelt“? // „Cijene su se udvostručile“?', ['Fiyatlar iki katına çıktı.', 'Fiyatlar ikiye bölündü.', 'Fiyatlar yarı yarıya azaldı.'], 0),
    M('word_matching', [['%12', 'yüzde on iki'], ['2/5', 'beşte iki'], ['0,75', 'sıfır virgül yetmiş beş'], ['1,5 milyon', 'bir buçuk milyon']]),
  ],
  rel: 'numbers ordinal-numbers quantities-measure comparative-superlative ablative-case',
};
