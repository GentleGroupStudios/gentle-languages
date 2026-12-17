const { C, Z, I } = require('../h');
module.exports = {
  id: 'tr-g-postpositions-basic', cat: 'postpositions',
  t: 'Basic postpositions: için, gibi, kadar, önce, sonra // Grundlegende Postpositionen // Osnovne postpozicije', tr: 'Temel edatlar',
  e: {
    en: `## Turkish has postpositions, not prepositions

English *for you* = Turkish *senin **için*** – the little word comes **after** the noun.

| postposition | case of the noun | example |
|---|---|---|
| **için** (for) | basic form | *annem için* (for my mother) |
| **gibi** (like) | basic form | *kedi gibi* (like a cat) |
| **kadar** (as … as) | basic form | *Ali kadar uzun* (as tall as Ali) |
| **kadar** (until) | dative | *akşam**a** kadar* (until the evening) |
| **ile** (with) | basic form | *arkadaşım ile / arkadaşımla* (ch. 17) |
| **sonra** (after) | ablative | *ders**ten** sonra* (after class) |
| **önce** (before) | ablative | *yemek**ten** önce* (before the meal) |

### Personal pronouns take the genitive
With için, gibi, kadar, ile: **benim** için, **senin** gibi, **onun** kadar, **bizim** için, **sizin** gibi – but usually **onlar** için.

### önce / sonra alone
Without a noun they are adverbs: *Önce duş alıyorum, sonra kahvaltı yapıyorum.* With a time span they mean "ago / later": *iki gün önce* (two days ago), *bir saat sonra* (an hour later / in an hour).

### Before/after doing something
*yatmadan önce* (before going to bed: verb stem + -mAdAn önce), *yemek yedikten sonra* (after eating: A2).`,
    de: `## Postpositionen statt Präpositionen

*für dich* = *senin **için*** – das kleine Wort steht **nach** dem Nomen.

| Postposition | Kasus | Beispiel |
|---|---|---|
| **için** (für) | Grundform | *annem için* |
| **gibi** (wie) | Grundform | *kedi gibi* |
| **kadar** (so … wie) | Grundform | *Ali kadar uzun* |
| **kadar** (bis) | Dativ | *akşama kadar* |
| **sonra** (nach) | Ablativ | *dersten sonra* |
| **önce** (vor) | Ablativ | *yemekten önce* |

### Personalpronomen im Genitiv
**benim** için, **senin** gibi, **onun** kadar – aber meist **onlar** için.

### önce / sonra allein
*Önce duş alıyorum, sonra …* Mit Zeitraum: *iki gün önce* (vor zwei Tagen), *bir saat sonra* (in einer Stunde).

### Vor dem …
*yatmadan önce* (vor dem Schlafengehen).`,
    bs: `## Postpozicije umjesto prijedloga

*za tebe* = *senin **için*** – riječ stoji **iza** imenice.

| postpozicija | padež | primjer |
|---|---|---|
| **için** (za) | osnovni oblik | *annem için* (za majku) |
| **gibi** (kao) | osnovni oblik | *kedi gibi* (kao mačka) |
| **kadar** (kao, koliko) | osnovni oblik | *Ali kadar uzun* (visok kao Ali) |
| **kadar** (do) | dativ | *akşama kadar* (do večeri) |
| **sonra** (poslije) | ablativ | *dersten sonra* (poslije časa) |
| **önce** (prije) | ablativ | *yemekten önce* (prije jela) |

### Lične zamjenice u genitivu
**benim** için, **senin** gibi, **onun** kadar – ali obično **onlar** için.

### önce / sonra samostalno
*Önce duş alıyorum, sonra …* (Prvo …, onda …). S vremenom: *iki gün önce* (prije dva dana), *bir saat sonra* (za sat).

### Prije nego …
*yatmadan önce* (prije spavanja).`,
  },
  rules: [
    ['için, gibi, kadar', 'Noun in basic form, pronoun in genitive. // Nomen in Grundform, Pronomen im Genitiv. // Imenica u osnovnom obliku, zamjenica u genitivu.', [
      ['Ayşe için – onun için', 'for Ayşe – for her // für Ayşe – für sie // za Ayşe – za nju'],
    ]],
    ['sonra, önce', 'Noun in the ablative. // Nomen im Ablativ. // Imenica u ablativu.', [
      ['Kahvaltıdan sonra çıkıyorum.', 'I leave after breakfast. // Nach dem Frühstück gehe ich los. // Poslije doručka izlazim.'],
    ]],
  ],
  mist: [
    ['için sen', 'senin için', 'Postposition after the word; pronoun in genitive. // Postposition nach dem Wort; Pronomen im Genitiv. // Postpozicija iza riječi; zamjenica u genitivu.'],
    ['dersten kadar', 'derse kadar', 'kadar (until) takes the dative. // kadar (bis) + Dativ. // kadar (do) + dativ.'],
    ['ders sonra', 'dersten sonra', 'sonra takes the ablative. // sonra + Ablativ. // sonra + ablativ.'],
  ],
  x: [
    Z('affix_exercise', 'Ben___ gibi · iş___ sonra · saat üç___ kadar', ['im :: im,i,de', 'ten :: ten,e,te', 'e :: e,ten,te']),
    C('correct_sentence_selection', 'Which is correct? // Was ist richtig? // Šta je tačno?', ['Bu çay onun için.', 'Bu çay o için.', 'Bu çay için onun.'], 0),
    I('translate_sentence', 'Translate: before the lesson // Übersetze: vor dem Unterricht // Prevedi: prije časa', 'dersten önce'),
  ],
  rel: 'ablative-case dative-case genitive-case instrumental-ile purpose-mek-icin',
};
