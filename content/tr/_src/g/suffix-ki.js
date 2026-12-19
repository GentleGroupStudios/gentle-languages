const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-suffix-ki', level: 'A2', cat: 'suffixes',
  t: 'The suffix -ki: vitrindeki ceket, benimki, bugünkü // Die Endung -ki: vitrindeki ceket, benimki, bugünkü // Nastavak -ki: vitrindeki ceket, benimki, bugünkü', tr: '-ki eki',
  e: {
    en: `## -ki: "the one (in / of / from)"

-ki turns a place, a possessor or a time into an **adjective** or a **pronoun**. It does **not** follow vowel harmony (exceptions: *bugünkü, dünkü, öbürkü*).

### 1. Locative + -ki = "the … in/at …"
| | |
|---|---|
| vitrin**de** + ki → **vitrindeki** ceket | the jacket in the window |
| masa**da**ki kitap | the book on the table |
| İstanbul'**da**ki arkadaşım | my friend in Istanbul |
| yan**da**ki ev | the house next door |

English uses a relative clause or a preposition; Turkish puts the place **before** the noun.

### 2. Genitive + -ki = "mine, yours, Ali's"
| | |
|---|---|
| benim**ki** | mine |
| senin**ki** | yours |
| Ali'nin**ki** | Ali's |
| bizim**ki** | ours |

*Bu ceket benim, seninki şurada.* – This jacket is mine, yours is over there.

### 3. Time + -ki = "today's, yesterday's"
**bugünkü** gazete (today's paper), **dünkü** maç (yesterday's match), **yarınki** toplantı, **akşamki** film, **geçen yılki** tatil.

### Endings after -ki
-ki words take case endings with **n**: *vitrindekini istiyorum* (I want the one in the window), *seninkine bak*.`,
    de: `## -ki: „der/die/das … (in / von)“

-ki macht aus einem Ort, Besitzer oder Zeitpunkt ein **Adjektiv** oder **Pronomen**. Es folgt **keiner** Vokalharmonie (Ausnahmen: *bugünkü, dünkü, öbürkü*).

### 1. Lokativ + -ki
**vitrindeki** ceket – die Jacke im Schaufenster; *masadaki kitap* – das Buch auf dem Tisch; *İstanbul'daki arkadaşım* – mein Freund in Istanbul; *yandaki ev* – das Haus nebenan.

Der Ort steht im Türkischen **vor** dem Nomen – wie im Deutschen *das im Schaufenster liegende Kleid*.

### 2. Genitiv + -ki = Possessivpronomen
*benimki* (meiner/meine/meins), *seninki*, *Ali'ninki*, *bizimki*.
*Bu ceket benim, seninki şurada.*

### 3. Zeit + -ki
*bugünkü gazete* (die heutige Zeitung), *dünkü maç* (das gestrige Spiel), *yarınki toplantı*, *akşamki film*.

### Endungen nach -ki
Mit **n**: *vitrindekini istiyorum* (ich möchte die aus dem Schaufenster).`,
    bs: `## -ki: „onaj (u / od / iz)“

-ki od mjesta, posjednika ili vremena pravi **pridjev** ili **zamjenicu**. **Ne** slijedi vokalnu harmoniju (izuzeci: *bugünkü, dünkü, öbürkü*).

### 1. Lokativ + -ki
**vitrindeki** ceket – jakna (koja je) u izlogu; *masadaki kitap* – knjiga na stolu; *İstanbul'daki arkadaşım* – moj prijatelj u Istanbulu; *yandaki ev* – susjedna kuća.

Bosanski koristi „koji je …“; turski stavlja mjesto **ispred** imenice.

### 2. Genitiv + -ki = posvojna zamjenica
*benimki* (moj/moja/moje), *seninki* (tvoj), *Ali'ninki* (Alijin), *bizimki* (naš).
*Bu ceket benim, seninki şurada.*

### 3. Vrijeme + -ki
*bugünkü gazete* (današnje novine), *dünkü maç* (jučerašnja utakmica), *yarınki toplantı* (sutrašnji sastanak), *akşamki film* (večerašnji film).

### Nastavci iza -ki
Sa **n**: *vitrindekini istiyorum* (želim onu iz izloga).`,
  },
  rules: [
    ['Place + -ki // Ort + -ki // Mjesto + -ki', 'Locative + ki → adjective before the noun. // Lokativ + ki → Adjektiv vor dem Nomen. // Lokativ + ki → pridjev ispred imenice.', [
      ['Vitrindeki elbiseyi deneyebilir miyim?', 'Can I try on the dress in the window? // Kann ich das Kleid im Schaufenster anprobieren? // Mogu li probati haljinu iz izloga?'],
      ['Sağdaki kırmızı ceket çok güzel.', 'The red jacket on the right is very nice. // Die rote Jacke rechts ist sehr schön. // Crvena jakna desno je jako lijepa.'],
    ]],
    ['Possessive pronouns // Possessivpronomen // Posvojne zamjenice', 'benimki, seninki, onunki, bizimki, sizinki, onlarınki. // benimki … // benimki …', [
      ['Benim ayakkabılarım siyah, seninkiler kahverengi.', 'My shoes are black, yours are brown. // Meine Schuhe sind schwarz, deine braun. // Moje cipele su crne, tvoje smeđe.'],
    ]],
    ['Time + -ki // Zeit + -ki // Vrijeme + -ki', 'bugünkü, dünkü, yarınki. // bugünkü, dünkü, yarınki. // bugünkü, dünkü, yarınki.', [
      ['Dünkü maçı izledin mi?', 'Did you watch yesterday\'s match? // Hast du das gestrige Spiel gesehen? // Jesi li gledao jučerašnju utakmicu?'],
    ]],
  ],
  mist: [
    ['vitrindakı ceket', 'vitrindeki ceket', '-ki does not harmonise. // -ki hat keine Harmonie. // -ki nema harmonije.'],
    ['bugünki gazete', 'bugünkü gazete', 'Exception: bugünkü, dünkü. // Ausnahme: bugünkü, dünkü. // Izuzetak: bugünkü, dünkü.'],
    ['ceket vitrindeki', 'vitrindeki ceket', 'The -ki word comes first. // Das -ki-Wort steht vorne. // Riječ s -ki ide prva.'],
  ],
  x: [
    Z('affix_exercise', 'masada___ kitap · bugün___ gazete · senin___', ['ki :: ki,kı,kü', 'kü :: kü,ki,ku', 'ki :: ki,kü,kı']),
    C('correct_sentence_selection', 'the shoes in the box // die Schuhe im Karton // cipele u kutiji', ['kutudaki ayakkabılar', 'ayakkabılar kutudaki', 'kutudakı ayakkabılar'], 0),
    I('translate_sentence', 'Translate: This bag is mine. // Übersetze: Diese Tasche ist meine. // Prevedi: Ova torba je moja.', 'Bu çanta benimki.|Bu çanta benim.'),
  ],
  rel: 'locative-case genitive-case possessive-suffixes spatial-nouns',
};
