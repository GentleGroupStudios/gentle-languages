const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-verbal-noun-is', level: 'B1', cat: 'verbal-nouns',
  t: 'The verbal noun -(y)Iş: geliş, gidiş, bakış, konuşuş // Das Verbalnomen -(y)Iş: Art und Weise // Glagolska imenica -(y)Iş: način radnje', tr: '-(y)ış ad-fiili',
  e: {
    en: `## -(y)Iş: the action itself, or the way it is done

**-(y)Iş** (*-ış, -iş, -uş, -üş*; after a vowel *-yış …*) turns a verb into a noun. Compared with -mA and -mAk it focuses on **the action as an event** or **the manner** in which it is done.

### 1. Many everyday nouns
Many -Iş words are ordinary vocabulary – learn them as words:
| verb | noun |
|---|---|
| gel- / git- | **geliş** (arrival), **gidiş** (departure, one way) – *gidiş-dönüş bilet* |
| bak- | **bakış** (look, view) – *bakış açısı* (point of view) |
| giriş / çıkış | entrance / exit |
| al- / sat- | **alışveriş** (shopping) |
| yağ- | **yağış** (precipitation) |
| anla- | **anlayış** (understanding) |

### 2. The way someone does something (+ possessive)
*Onun konuş**uş**u çok komik.* – The way he talks is very funny. *Yürüy**üş**ünden tanıdım.* – I recognised her by her walk. *Bu yazı yaz**ış**ı resmî değil.* – This way of writing isn't formal.

### 3. A single occurrence (often with time words)
*Türkiye'ye ilk gel**iş**im 2015'teydi.* – My first visit to Türkiye was in 2015. *Son görüş**ü**müz* – the last time we saw each other.

### -(y)Iş vs -mA
- *Gelmesi önemli.* – It's important **that** he comes. (fact)
- *Gelişi herkesi şaşırttı.* – His arrival surprised everyone. (event)
- *Konuşması uzun sürdü.* – His speech lasted long. / *Konuşuşu ilginç.* – His way of speaking is interesting.

-(y)Iş is less productive than -mA; when in doubt, use -mA for "that…" clauses and learn -Iş nouns as vocabulary.`,
    de: `## -(y)Iş: die Handlung selbst oder die Art und Weise

**-(y)Iş** (-ış, -iş, -uş, -üş; nach Vokal -yış) macht aus einem Verb ein Nomen und betont **das Ereignis** oder **die Art und Weise**.

**1. Viele Alltagswörter:** geliş (Ankunft), gidiş (Hinfahrt; *gidiş-dönüş*), bakış (Blick; *bakış açısı* – Sichtweise), giriş/çıkış (Ein-/Ausgang), alışveriş (Einkauf), yağış (Niederschlag), anlayış (Verständnis).

**2. Art und Weise (+ Possessiv):** *Onun konuşuşu çok komik.* – Wie er spricht, ist sehr lustig. *Yürüyüşünden tanıdım.* – Ich erkannte sie an ihrem Gang.

**3. Einmaliges Ereignis:** *Türkiye'ye ilk gelişim …* – Mein erster Besuch in der Türkei …

**-(y)Iş vs. -mA:** *Gelmesi önemli.* (dass er kommt) – *Gelişi herkesi şaşırttı.* (seine Ankunft). Im Zweifel -mA verwenden und -Iş-Wörter als Vokabeln lernen.`,
    bs: `## -(y)Iş: sama radnja ili način na koji se radi

**-(y)Iş** (-ış, -iş, -uş, -üş; iza vokala -yış) pravi imenicu od glagola i naglašava **događaj** ili **način**.

**1. Mnoge svakodnevne riječi:** geliş (dolazak), gidiş (odlazak; *gidiş-dönüş* – povratna), bakış (pogled; *bakış açısı* – stanovište), giriş/çıkış (ulaz/izlaz), alışveriş (kupovina), yağış (padavine), anlayış (razumijevanje).

**2. Način (+ posvojni nastavak):** *Onun konuşuşu çok komik.* – Način na koji govori je jako smiješan. *Yürüyüşünden tanıdım.* – Prepoznao sam je po hodu.

**3. Jednokratni događaj:** *Türkiye'ye ilk gelişim …* – Moj prvi dolazak u Tursku …

**-(y)Iş ili -mA:** *Gelmesi önemli.* (da dođe) – *Gelişi herkesi şaşırttı.* (njegov dolazak). Kad niste sigurni, koristite -mA, a -Iş riječi učite kao vokabular.`,
  },
  rules: [
    ['Lexical -Iş nouns // Lexikalische -Iş-Nomen // Leksičke -Iş imenice', 'giriş, çıkış, gidiş, geliş, bakış, alışveriş', [
      ['Gidiş-dönüş bilet aldım.', 'I bought a return ticket. // Ich habe ein Hin- und Rückfahrticket gekauft. // Kupio sam povratnu kartu.'],
      ['Bu konuda bakış açımız farklı.', 'Our points of view on this differ. // Unsere Sichtweisen dazu sind verschieden. // Naša stanovišta o tome su različita.'],
    ]],
    ['Manner: -Iş + possessive // Art und Weise // Način', 'konuşuşu, yürüyüşü, gülüşü', [
      ['Gülüşün annene çok benziyor.', 'Your laugh is very like your mother\'s. // Dein Lachen ähnelt sehr dem deiner Mutter. // Tvoj osmijeh je jako sličan mamin.'],
    ]],
  ],
  mist: [
    ['Gelişi önemli ki gelsin.', 'Gelmesi önemli.', 'For "that …" use -mA. // Für „dass …“ -mA. // Za „da …“ koristi -mA.'],
    ['okuş', 'okuyuş', 'Buffer -y- after a vowel. // -y- nach Vokal. // -y- iza vokala.'],
  ],
  x: [
    M('word_matching', [['giriş', 'entrance // Eingang // ulaz'], ['çıkış', 'exit // Ausgang // izlaz'], ['bakış açısı', 'point of view // Sichtweise // stanovište'], ['alışveriş', 'shopping // Einkauf // kupovina'], ['yağış', 'precipitation // Niederschlag // padavine']]),
    Z('affix_exercise', 'Onun konuş___ çok komik. · Türkiye\'ye ilk gel___ 2019\'daydı (benim).', ['uşu :: uşu,ması,mak', 'işim :: işim,mem,iş']),
    C('correct_sentence_selection', 'I recognised him by his walk. // Ich erkannte ihn an seinem Gang. // Prepoznao sam ga po hodu.', ['Onu yürüyüşünden tanıdım.', 'Onu yürümekten tanıdım.', 'Onu yürüyüşten tanıdı.'], 0),
  ],
  rel: 'verbal-noun-me nominal-clauses-mesi infinitive-mek',
};
