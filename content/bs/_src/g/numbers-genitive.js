const { C, Z, K } = require('../h');
module.exports = {
  id: 'bs-g-numbers-genitive', cat: 'numbers',
  t: 'Nouns after numbers: 1 / 2–4 / 5+ // Nomen nach Zahlen: 1 / 2–4 / 5+ // Sayılardan sonra isimler: 1 / 2–4 / 5+',
  e: [
    'The form of the noun depends on the **last word of the number**:\n\n| number | form | marka (f) | grad (m) | selo (n) |\n|---|---|---|---|---|\n| 1, 21, 31 … | nominative sg. | jedna marka | jedan grad | jedno selo |\n| 2, 3, 4, 22–24 … | genitive sg. (“paucal”) | dvije marke | dva grada | dva sela |\n| 5–20, 25–30 … | genitive pl. | pet maraka | pet gradova | pet sela |\n\n**Teens are always 5+**: *jedanaest maraka, dvanaest godina, četrnaest studenata*.\n\n**Agreement**: *jedan/jedna/jedno* agrees with the noun; *dva* for m/n, *dvije* for f.\n\nThe same applies to **godina** (age), **sat** (time) and **puno, malo, koliko** (+ genitive plural): *Imam dvadeset dvije godine. Sad je pet sati. Koliko ljudi?*\n\nIn the accusative, *jedan* also changes: *Imam jednu sestru, jednog brata.*',
    'Die Form des Nomens hängt vom **letzten Wort der Zahl** ab:\n\n| Zahl | Form | marka (f) | grad (m) | selo (n) |\n|---|---|---|---|---|\n| 1, 21, 31 … | Nominativ Sg. | jedna marka | jedan grad | jedno selo |\n| 2, 3, 4, 22–24 … | Genitiv Sg. | dvije marke | dva grada | dva sela |\n| 5–20, 25–30 … | Genitiv Pl. | pet maraka | pet gradova | pet sela |\n\n**11–19 sind immer 5+**: *jedanaest maraka, dvanaest godina*.\n\nDasselbe gilt für **godina** (Alter), **sat** (Uhrzeit) und **puno, malo, koliko** (+ Genitiv Plural): *Imam dvadeset dvije godine. Sad je pet sati.*\n\nIm Akkusativ ändert sich auch *jedan*: *Imam jednu sestru, jednog brata.*',
    'Türkçede sayıdan sonra isim tekil kalır (*beş mark*). Boşnakçada ismin biçimi **sayının son sözcüğüne** bağlıdır:\n\n| sayı | biçim | marka (d) | grad (e) | selo (n) |\n|---|---|---|---|---|\n| 1, 21, 31 … | tekil yalın | jedna marka | jedan grad | jedno selo |\n| 2, 3, 4, 22–24 … | tekil tamlayan | dvije marke | dva grada | dva sela |\n| 5–20, 25–30 … | çoğul tamlayan | pet maraka | pet gradova | pet sela |\n\n**11–19 her zaman 5+ gibidir**: *jedanaest maraka, dvanaest godina*.\n\nAynısı **godina** (yaş), **sat** (saat) ve **puno, malo, koliko** (+ çoğul tamlayan) için geçerlidir: *Imam dvadeset dvije godine. Sad je pet sati.*\n\nBelirtme hâlinde *jedan* da değişir: *Imam jednu sestru, jednog brata.*',
  ],
  rules: [
    ['1 → nominative // 1 → Nominativ // 1 → yalın', 'jedna kuća, dvadeset jedan grad. // jedna kuća. // jedna kuća.', [['Imam dvadeset jednu godinu.', 'I’m twenty-one. // Ich bin einundzwanzig. // Yirmi bir yaşındayım.']]],
    ['2–4 → genitive singular // 2–4 → Genitiv Singular // 2–4 → tekil tamlayan', 'dvije kuće, tri grada. // dvije kuće. // dvije kuće.', [['Imam dva brata i tri sestre.', 'I have two brothers and three sisters. // Ich habe zwei Brüder und drei Schwestern. // İki erkek ve üç kız kardeşim var.']]],
    ['5+ → genitive plural // 5+ → Genitiv Plural // 5+ → çoğul tamlayan', 'pet kuća, deset gradova. // pet kuća. // pet kuća.', [['To košta petnaest maraka.', 'That costs fifteen marks. // Das kostet fünfzehn Mark. // Bu on beş mark.']]],
  ],
  mist: [
    ['pet marke', 'pet maraka', '5+ takes the genitive plural. // 5+ mit Genitiv Plural. // 5+ çoğul tamlayan alır.'],
    ['dvanaest godine', 'dvanaest godina', '12 counts as 5+. // 12 zählt wie 5+. // 12, 5+ gibi sayılır.'],
    ['dva marke', 'dvije marke', 'Feminine nouns take dvije. // Feminin: dvije. // Dişil isimler dvije alır.'],
  ],
  x: [
    K('word_categorization', [['godina', ['1', '21', '41']], ['godine', ['2', '23', '34']], ['godina (pl.)', ['5', '12', '30']]]),
    Z('fill_blank', 'tri ___, dvadeset pet ___', ['grada :: grad,grada,gradova', 'gradova :: grad,grada,gradova'], 'three towns, twenty-five towns // drei Städte, fünfundzwanzig Städte // üç şehir, yirmi beş şehir'),
    C('correct_sentence_selection', 'Which is correct? // Was ist richtig? // Hangisi doğru?', ['Imam četrnaest godina.', 'Imam četrnaest godine.', 'Imam četrnaest godinu.'], 0),
  ],
  rel: ['bs-g-numbers', 'bs-g-genitive', 'bs-g-telling-time'],
};
