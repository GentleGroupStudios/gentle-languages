const { C, Z, I, K } = require('../h');
module.exports = {
  id: 'tr-g-var-yok', cat: 'existence',
  t: 'There is / there isn\'t: var and yok // Es gibt / es gibt nicht: var und yok // Ima / nema: var i yok', tr: 'Var ve yok',
  e: {
    en: `## var = there is, yok = there isn't

| | |
|---|---|
| Çay **var**. | There is tea. |
| Çay **yok**. | There is no tea. |
| Çay **var mı**? | Is there any tea? |
| Çay **yok mu**? | Isn't there any tea? |

**var** and **yok** stand at the end of the sentence. The noun is usually singular and has no article.

### With a place
Combine with the locative -DA (chapter 9): *Masa**da** kitap var.* (There is a book on the table.) Word order: place – thing – var/yok.

### To have
Turkish has no verb "to have". It uses possessive + var/yok (chapter 7): *Araba**m** var.* (I have a car, literally "my car exists".) *Zaman**ım** yok.* (I have no time.)

### Short answers
*Su var mı? – **Var.** / **Yok.*** (Yes, there is. / No, there isn't.)

### Not değil!
"There is not" is always **yok**, never *değil*. değil negates nouns and adjectives: *Bu su değil* (This is not water) vs. *Su yok* (There is no water).`,
    de: `## var = es gibt, yok = es gibt nicht

| | |
|---|---|
| Çay **var**. | Es gibt Tee. |
| Çay **yok**. | Es gibt keinen Tee. |
| Çay **var mı**? | Gibt es Tee? |
| Çay **yok mu**? | Gibt es keinen Tee? |

**var** und **yok** stehen am Satzende; das Nomen meist im Singular ohne Artikel. Das deutsche „kein“ steckt in yok.

### Mit Ort
Mit dem Lokativ -DA (Kapitel 9): *Masa**da** kitap var.* (Auf dem Tisch liegt ein Buch.)

### „Haben“
Ein Verb „haben“ gibt es nicht. Man sagt Possessiv + var/yok (Kapitel 7): *Araba**m** var.* (Ich habe ein Auto, wörtlich „mein Auto ist vorhanden“.)

### Kurzantworten
*Su var mı? – **Var.** / **Yok.***

### Nicht değil!
„Es gibt nicht“ = **yok**. değil verneint Nomen und Adjektive: *Bu su değil* (Das ist kein Wasser) – *Su yok* (Es gibt kein Wasser).`,
    bs: `## var = ima, yok = nema

| | |
|---|---|
| Çay **var**. | Ima čaja. |
| Çay **yok**. | Nema čaja. |
| Çay **var mı**? | Ima li čaja? |
| Çay **yok mu**? | Zar nema čaja? |

**var** i **yok** odgovaraju bosanskom bezličnom *ima/nema*, ali stoje na kraju rečenice, a imenica ostaje u osnovnom obliku (nema genitiva): *Su yok* = Nema vode.

### S mjestom
S lokativom -DA (9. poglavlje): *Masa**da** kitap var.* (Na stolu je knjiga.)

### „Imati“
Turski nema glagol „imati“. Kaže se posvojni nastavak + var/yok (7. poglavlje): *Araba**m** var.* (Imam auto, doslovno „moj auto postoji“.)

### Kratki odgovori
*Su var mı? – **Var.** / **Yok.*** (Ima. / Nema.)

### Ne değil!
„Nema“ je uvijek **yok**. değil negira imenice i pridjeve: *Bu su değil* (Ovo nije voda) – *Su yok* (Nema vode).`,
  },
  rules: [
    ['var/yok at the end // var/yok am Ende // var/yok na kraju', 'Thing (+ place before it) + var/yok. // Sache (+ Ort davor) + var/yok. // Stvar (+ mjesto ispred) + var/yok.', [
      ['Kahve var. – Kahve yok.', 'There is coffee. – There is no coffee. // Es gibt Kaffee. – Es gibt keinen Kaffee. // Ima kafe. – Nema kafe.'],
    ]],
    ['Questions with mı / mu // Fragen mit mı / mu // Pitanja s mı / mu', 'var mı? yok mu? – harmony with var (a) and yok (o). // var mı? yok mu? // var mı? yok mu?', [
      ['Silgi var mı? – Yok.', 'Is there an eraser? – No. // Gibt es einen Radiergummi? – Nein. // Ima li gumice? – Nema.'],
    ]],
  ],
  mist: [
    ['Su değil.', 'Su yok.', '"There is no water" = Su yok. Su değil = "It is not water". // „Es gibt kein Wasser“ = Su yok. // „Nema vode“ = Su yok.'],
    ['Var çay.', 'Çay var.', 'var comes at the end (verb-final language). // var steht am Ende. // var ide na kraj.'],
    ['Çay var mi?', 'Çay var mı?', 'var has a → mı. // var hat a → mı. // var ima a → mı.'],
  ],
  x: [
    Z('fill_blank', 'Kalem ___ mı? – Hayır, ___.', ['var :: var,yok,değil', 'yok :: yok,var,değil']),
    I('translate_sentence', 'Translate: Is there water? // Übersetze: Gibt es Wasser? // Prevedi: Ima li vode?', 'Su var mı?'),
    C('correct_sentence_selection', 'Which means "There are no keys"? // Was heißt „Es gibt keine Schlüssel“? // Šta znači „Nema ključeva“?', ['Anahtar yok.', 'Anahtar değil.', 'Yok anahtarlar değil.'], 0),
  ],
  rel: 'negation-degil possessive-suffixes locative-case question-particle-mi',
};
