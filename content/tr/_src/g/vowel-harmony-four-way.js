const { C, Z, I, K } = require('../h');
module.exports = {
  id: 'tr-g-vowel-harmony-four-way', cat: 'phonology',
  t: 'Four-way vowel harmony (ı/i/u/ü) // Vierfache Vokalharmonie (ı/i/u/ü) // Četverostruka vokalna harmonija (ı/i/u/ü)', tr: 'Küçük ünlü uyumu (dört yönlü)',
  e: {
    en: `## Four forms: ı, i, u, ü

Many suffixes have a high vowel that can be **ı, i, u or ü**. Grammar books write it as capital **I**: -(y)Im (I am), -sIn (you are), mI (question), -(n)In (of), -(y)I (accusative).

Two questions about the **last vowel** of the word:
1. Front or back?
2. Rounded (o, ö, u, ü) or unrounded (a, e, ı, i)?

| last vowel | suffix vowel | example (-(y)Im "I am") |
|---|---|---|
| a, ı | **ı** | hazır**ım**, hasta**yım** |
| e, i | **i** | öğretmen**im**, öğrenci**yim** |
| o, u | **u** | doktor**um**, yorgun**um** |
| ö, ü | **ü** | üzgün**üm**, kötü**yüm** |

### A memory trick
Draw a square: back vowels on the left, front on the right, unrounded on top, rounded below.

|  | back | front |
|---|---|---|
| unrounded | a, ı → **ı** | e, i → **i** |
| rounded | o, u → **u** | ö, ü → **ü** |

### Two-way vs. four-way
- **A** suffixes (-lAr, -DA): only e/a.
- **I** suffixes (-Im, -sIn, mI): ı/i/u/ü.

Note: *o* and *ö* never appear in suffixes (except -Iyor, which you'll meet later).`,
    de: `## Vier Formen: ı, i, u, ü

Viele Endungen haben einen hohen Vokal, der **ı, i, u oder ü** sein kann. In der Grammatik schreibt man ihn als großes **I**: -(y)Im (ich bin), -sIn (du bist), mI (Frage), -(n)In (Genitiv), -(y)I (Akkusativ).

Zwei Fragen zum **letzten Vokal** des Wortes:
1. Vorn oder hinten?
2. Gerundet (o, ö, u, ü) oder ungerundet (a, e, ı, i)?

| letzter Vokal | Vokal der Endung | Beispiel (-(y)Im „ich bin“) |
|---|---|---|
| a, ı | **ı** | hazır**ım**, hasta**yım** |
| e, i | **i** | öğretmen**im**, öğrenci**yim** |
| o, u | **u** | doktor**um**, yorgun**um** |
| ö, ü | **ü** | üzgün**üm**, kötü**yüm** |

### Eselsbrücke
Deutschsprachige kennen ö und ü schon und hören den Unterschied „gerundet/ungerundet“ leicht: Bei o, ö, u, ü sind die Lippen rund – also auch in der Endung (u/ü).

### Zweifach oder vierfach?
- **A**-Endungen (-lAr, -DA): nur e/a.
- **I**-Endungen (-Im, -sIn, mI): ı/i/u/ü.`,
    bs: `## Četiri oblika: ı, i, u, ü

Mnogi nastavci imaju visoki vokal koji može biti **ı, i, u ili ü**. U gramatikama se piše kao veliko **I**: -(y)Im (ja sam), -sIn (ti si), mI (pitanje), -(n)In (genitiv), -(y)I (akuzativ).

Dva pitanja o **posljednjem vokalu** riječi:
1. Prednji ili zadnji?
2. Zaobljen (o, ö, u, ü) ili nezaobljen (a, e, ı, i)?

| posljednji vokal | vokal nastavka | primjer (-(y)Im „ja sam“) |
|---|---|---|
| a, ı | **ı** | hazır**ım**, hasta**yım** |
| e, i | **i** | öğretmen**im**, öğrenci**yim** |
| o, u | **u** | doktor**um**, yorgun**um** |
| ö, ü | **ü** | üzgün**üm**, kötü**yüm** |

### Pomoć za pamćenje
Kvadrat: zadnji vokali lijevo, prednji desno, nezaobljeni gore, zaobljeni dolje.

|  | zadnji | prednji |
|---|---|---|
| nezaobljeni | a, ı → **ı** | e, i → **i** |
| zaobljeni | o, u → **u** | ö, ü → **ü** |

Glasovi ı, ö i ü ne postoje u bosanskom, pa ih vježbajte naglas: usne zaobljene kao za „u“, a jezik naprijed kao za „i“ – to je ü.

### Dvostruka ili četverostruka?
- Nastavci s **A** (-lAr, -DA): samo e/a.
- Nastavci s **I** (-Im, -sIn, mI): ı/i/u/ü.`,
  },
  rules: [
    ['a/ı → ı, e/i → i // a/ı → ı, e/i → i // a/ı → ı, e/i → i', 'Unrounded last vowel: back → ı, front → i. // Ungerundeter letzter Vokal: hinten → ı, vorn → i. // Nezaobljen posljednji vokal: zadnji → ı, prednji → i.', [
      ['aç-ım, iyi-y-im', 'I am hungry, I am fine // ich habe Hunger, mir geht\'s gut // gladan sam, dobro sam'],
    ]],
    ['o/u → u, ö/ü → ü // o/u → u, ö/ü → ü // o/u → u, ö/ü → ü', 'Rounded last vowel: back → u, front → ü. // Gerundeter letzter Vokal: hinten → u, vorn → ü. // Zaobljen posljednji vokal: zadnji → u, prednji → ü.', [
      ['doktor-um, kötü-y-üm', 'I am a doctor, I feel bad // ich bin Arzt, mir geht\'s schlecht // doktor sam, loše mi je'],
    ]],
  ],
  mist: [
    ['doktorım', 'doktorum', 'Last vowel o is rounded and back → u. // Letzter Vokal o ist gerundet und hinten → u. // Posljednji vokal o je zaobljen i zadnji → u.'],
    ['Türk misin?', 'Türk müsün?', 'Last vowel ü → mü + sün. // Letzter Vokal ü → mü + sün. // Posljednji vokal ü → mü + sün.'],
    ['öğretmenım', 'öğretmenim', 'Last vowel e (front, unrounded) → i. // Letzter Vokal e → i. // Posljednji vokal e → i.'],
  ],
  x: [
    K('word_categorization', [['ı', ['hazır', 'hasta']], ['i', ['öğrenci', 'evli']], ['u', ['doktor', 'mutlu']], ['ü', ['üzgün', 'kötü']]], { i: 'Which vowel does the suffix take? // Welchen Vokal bekommt die Endung? // Koji vokal dobija nastavak?' }),
    Z('affix_exercise', 'garson___ (I am) · mühendis___ (I am) · mutlu___ (we are)', ['um :: ım,im,um', 'im :: ım,im,üm', 'yuz :: yız,yiz,yuz']),
    C('correct_sentence_selection', 'Which form is correct? // Welche Form ist richtig? // Koji oblik je tačan?', ['üzgünsünüz', 'üzgünsunuz', 'üzgünsiniz'], 0),
  ],
  rel: 'vowel-harmony-two-way copula-personal-suffixes question-particle-mi accusative-case genitive-case',
};
