const { C, Z, I, K, M } = require('../h');
module.exports = {
  id: 'tr-g-personal-pronouns', cat: 'pronouns',
  t: 'Personal pronouns; sen and siz // Personalpronomen; sen und siz // Lične zamjenice; sen i siz', tr: 'Kişi zamirleri',
  e: {
    en: `## Six pronouns

| | singular | plural |
|---|---|---|
| 1st | **ben** – I | **biz** – we |
| 2nd | **sen** – you (informal) | **siz** – you (polite / plural) |
| 3rd | **o** – he, she, it | **onlar** – they |

### No gender
Turkish has no grammatical gender at all. **o** means *he*, *she* and *it*; context tells you which. *O öğretmen* = He is a teacher / She is a teacher.

### sen or siz?
English has only *you*. Turkish distinguishes:
- **sen** – friends, family, children, people your age in casual settings.
- **siz** – strangers, older people, customers, officials, your boss – and any group of people.

When in doubt, use **siz**. The verb or the ending changes too: *Nasılsın?* (sen) – *Nasılsınız?* (siz).

### Pronouns are usually dropped
The ending already shows the person, so *Ben iyiyim* and *İyiyim* both mean "I'm fine". Use the pronoun for emphasis or contrast: *Ben iyiyim, sen nasılsın?* – "I'm fine, how are **you**?"

### o = "that"
**o** is also a demonstrative: *o ev* = that house. You will meet bu/şu/o later.`,
    de: `## Sechs Pronomen

| | Singular | Plural |
|---|---|---|
| 1. | **ben** – ich | **biz** – wir |
| 2. | **sen** – du | **siz** – ihr / Sie |
| 3. | **o** – er, sie, es | **onlar** – sie |

### Kein Geschlecht
Das Türkische kennt kein grammatisches Geschlecht. **o** bedeutet *er*, *sie* und *es*. *O öğretmen* = Er ist Lehrer / Sie ist Lehrerin.

### sen oder siz?
Fast wie im Deutschen:
- **sen** ≈ *du*: Freunde, Familie, Kinder, Gleichaltrige.
- **siz** ≈ *Sie* (eine Person, höflich) **und** *ihr* (mehrere Personen).

Anders als im Deutschen steht das höfliche siz grammatisch in der 2. Person Plural (nicht in der 3.): *Nasılsınız?* – Wie geht es Ihnen?

### Pronomen fallen meist weg
Im Deutschen ist das Pronomen Pflicht („Mir geht's gut“), im Türkischen zeigt die Endung die Person: *İyiyim* reicht. *Ben iyiyim, sen nasılsın?* betont den Gegensatz: „**Mir** geht's gut, wie geht's **dir**?“`,
    bs: `## Šest zamjenica

| | jednina | množina |
|---|---|---|
| 1. | **ben** – ja | **biz** – mi |
| 2. | **sen** – ti | **siz** – vi / Vi |
| 3. | **o** – on, ona, ono | **onlar** – oni, one, ona |

### Nema roda
Bosanski ima tri roda, turski nijedan. **o** znači *on*, *ona* i *ono*, a **onlar** *oni*, *one* i *ona*. *O öğretmen* = On je nastavnik / Ona je nastavnica.

### sen ili siz?
Isto kao ti/Vi u bosanskom:
- **sen** = *ti*: prijatelji, porodica, djeca.
- **siz** = *Vi* (ljubazno, jedna osoba) i *vi* (više osoba).

*Nasılsın?* – Kako si? · *Nasılsınız?* – Kako ste?

### Zamjenice se izostavljaju
Kao u bosanskom („Dobro sam“, a ne uvijek „Ja sam dobro“), i u turskom nastavak pokazuje lice: *İyiyim* je dovoljno. Zamjenica se koristi za naglasak: *Ben iyiyim, sen nasılsın?* – „**Ja** sam dobro, a kako si **ti**?“`,
  },
  rules: [
    ['o covers he, she and it // o steht für er, sie und es // o znači on, ona i ono', 'There is no gender in Turkish pronouns or nouns. // Weder Pronomen noch Nomen haben ein Geschlecht. // Ni zamjenice ni imenice nemaju rod.', [
      ['O Emre. – O Ayşe.', 'He is Emre. – She is Ayşe. // Er ist Emre. – Sie ist Ayşe. // On je Emre. – Ona je Ayşe.'],
    ]],
    ['siz for politeness and plural // siz für Höflichkeit und Plural // siz za ljubaznost i množinu', 'Use siz with strangers, older people and in formal situations, and whenever you speak to more than one person. // siz bei Fremden, Älteren und formell sowie bei mehreren Personen. // siz s nepoznatima, starijima i formalno, te kad se obraćaš više osoba.', [
      ['Siz nasılsınız, Selim Bey?', 'How are you, Mr Selim? // Wie geht es Ihnen, Herr Selim? // Kako ste, gospodine Selim?'],
      ['Ayşe, Can, siz nasılsınız?', 'Ayşe, Can, how are you (both)? // Ayşe, Can, wie geht es euch? // Ayşe, Can, kako ste vi?'],
    ]],
    ['Drop the pronoun unless you stress it // Pronomen weglassen, außer zur Betonung // Zamjenica se izostavlja osim radi naglaska', 'The personal ending is enough; the pronoun adds emphasis or contrast. // Die Personalendung genügt; das Pronomen betont. // Lični nastavak je dovoljan; zamjenica naglašava.', [
      ['İyiyim. – Ben iyiyim, sen?', 'I\'m fine. – I\'m fine, and you? // Mir geht\'s gut. – Mir geht\'s gut, und dir? // Dobro sam. – Ja sam dobro, a ti?'],
    ]],
  ],
  mist: [
    ['Siz nasılsın?', 'Siz nasılsınız?', 'With siz, the ending must also be the siz form (-sınız). // Bei siz muss auch die Endung -sınız lauten. // Uz siz i nastavak mora biti -sınız.'],
    ['Onlar Ayşe ve Can. (for "she" = onlar)', 'O Ayşe.', 'onlar is plural "they"; for one woman use o. English speakers sometimes confuse o (singular) and onlar. // onlar ist Plural. Für eine Person: o. // onlar je množina; za jednu osobu: o.'],
    ['Nasılsın, hocam? (to your professor)', 'Nasılsınız, hocam?', 'Teachers, bosses and older people get siz. // Lehrer, Chefs und Ältere spricht man mit siz an. // Nastavnicima, šefovima i starijima obraća se sa siz.'],
  ],
  x: [
    M('word_matching', [['ben', 'I // ich // ja'], ['sen', 'you (friend) // du // ti'], ['o', 'he / she / it // er / sie / es // on / ona / ono'], ['biz', 'we // wir // mi'], ['siz', 'you (polite / plural) // Sie / ihr // Vi / vi'], ['onlar', 'they // sie // oni']]),
    C('scenario_decision', 'You speak to two friends at once. // Du sprichst zwei Freunde gleichzeitig an. // Obraćaš se dvojici prijatelja odjednom.', ['siz', 'sen', 'onlar'], 0, { x: 'More than one person → siz, even if they are friends. // Mehr als eine Person → siz, auch bei Freunden. // Više osoba → siz, čak i ako su prijatelji.' }),
    Z('fill_blank', '___ nasılsınız, Elif Hanım?', ['Siz :: Siz,Sen,Onlar']),
  ],
  rel: 'copula-personal-suffixes demonstratives possessive-suffixes',
};
