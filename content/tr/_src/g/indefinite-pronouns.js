const { C, Z, I } = require('../h');
module.exports = {
  id: 'tr-g-indefinite-pronouns', level: 'A2', cat: 'pronouns',
  t: 'Indefinite pronouns: biri, bir şey, hiçbir şey, herkes, hiç kimse // Indefinitpronomen: biri, bir şey, hiçbir şey, herkes, hiç kimse // Neodređene zamjenice: biri, bir şey, hiçbir şey, herkes, hiç kimse', tr: 'Belgisiz zamirler',
  e: {
    en: `## Someone, something, nobody, nothing

| positive | negative (with a negative verb!) | all |
|---|---|---|
| **biri / birisi** – someone | **hiç kimse / kimse** – nobody | **herkes** – everyone |
| **bir şey** – something | **hiçbir şey** – nothing | **her şey** – everything |
| **bir yer(e/de)** – somewhere | **hiçbir yer(e/de)** – nowhere | **her yer(e/de)** – everywhere |
| **bazıları** – some (people) | **hiçbiri** – none of them | **hepsi** – all of them |

### Double negative is required
Unlike English, Turkish uses **hiç kimse / hiçbir şey + negative verb**:
> **Kimse** gel**me**di. – Nobody came.
> **Hiçbir şey** anla**ma**dım. – I understood nothing.

### Cases
They take case endings like nouns: *birine* (to someone), *birinden* (from someone), *kimseyi* (anybody, acc.), *bir şeyi*, *herkese*.
> **Birine** sormak istiyorum. – I want to ask someone.
> **Herkese** teşekkürler! – Thanks to everyone!

### Questions: anyone / anything
> **Biri** aradı mı? – Did anyone call?
> **Bir şey** ister misin? – Do you want anything?
> **Kimse** var mı? – Is anybody there?

Note: **hiçbir** is written as one word, **her şey** and **bir şey** as two.`,
    de: `## Jemand, etwas, niemand, nichts

| positiv | negativ (mit verneintem Verb!) | alle |
|---|---|---|
| **biri** – jemand | **hiç kimse / kimse** – niemand | **herkes** – alle |
| **bir şey** – etwas | **hiçbir şey** – nichts | **her şey** – alles |
| **bir yer** – irgendwo | **hiçbir yer** – nirgendwo | **her yer** – überall |
| **bazıları** – manche | **hiçbiri** – keiner davon | **hepsi** – alle davon |

### Doppelte Verneinung ist Pflicht
> **Kimse** gel**me**di. – Niemand kam.
> **Hiçbir şey** anla**ma**dım. – Ich habe nichts verstanden.

### Fälle
*birine* (jemandem), *birinden* (von jemandem), *kimseyi*, *herkese*.
**Fragen:** *Biri aradı mı?* – Hat jemand angerufen? *Bir şey ister misin?* – Möchtest du etwas?

**hiçbir** schreibt man zusammen, **her şey** und **bir şey** getrennt.`,
    bs: `## Neko, nešto, niko, ništa

| potvrdno | odrično (s odričnim glagolom!) | svi |
|---|---|---|
| **biri** – neko | **hiç kimse / kimse** – niko | **herkes** – svi |
| **bir şey** – nešto | **hiçbir şey** – ništa | **her şey** – sve |
| **bir yer** – negdje | **hiçbir yer** – nigdje | **her yer** – svugdje |
| **bazıları** – neki | **hiçbiri** – nijedan od njih | **hepsi** – svi oni |

### Dvostruka negacija – kao u bosanskom!
> **Kimse** gel**me**di. – Niko nije došao.
> **Hiçbir şey** anla**ma**dım. – Ništa nisam razumio.

### Padeži
*birine* (nekome), *birinden* (od nekoga), *kimseyi*, *herkese*.
**Pitanja:** *Biri aradı mı?* – Je li neko zvao? *Bir şey ister misin?* – Hoćeš li nešto?

**hiçbir** se piše zajedno, **her şey** i **bir şey** odvojeno.`,
  },
  rules: [
    ['Negative + negative // doppelte Verneinung // dvostruka negacija', 'hiç kimse / hiçbir şey always with a negative verb. // immer mit verneintem Verb. // uvijek s odričnim glagolom.', [
      ['Partide kimseyi tanımıyordum.', 'I didn\'t know anybody at the party. // Ich kannte auf der Party niemanden. // Na zabavi nisam nikoga poznavao.'],
      ['Hiçbir yere gitmedik.', 'We didn\'t go anywhere. // Wir sind nirgendwohin gefahren. // Nigdje nismo išli.'],
    ]],
    ['Case endings // Fälle // Padeži', 'biri → birine, birinden, birini; herkes → herkese. // wie Nomen. // kao imenice.', [
      ['Birinden yardım istedim.', 'I asked someone for help. // Ich bat jemanden um Hilfe. // Zamolio sam nekoga za pomoć.'],
      ['Her şeyi anlattım.', 'I told everything. // Ich habe alles erzählt. // Sve sam ispričao.'],
    ]],
  ],
  mist: [
    ['Hiç kimse geldi.', 'Hiç kimse gelmedi.', 'Negative verb needed. // Verb verneinen. // Glagol mora biti odričan.'],
    ['Herşey güzel.', 'Her şey güzel.', 'Written as two words. // getrennt. // odvojeno.'],
    ['Hiç bir şey yok.', 'Hiçbir şey yok.', 'hiçbir is one word. // zusammen. // zajedno.'],
  ],
  x: [
    C('correct_sentence_selection', 'Nobody called. // Niemand hat angerufen. // Niko nije zvao.', ['Kimse aramadı.', 'Kimse aradı.', 'Biri aramadı.'], 0),
    Z('fill_blank', 'Buzdolabında ___ yok, markete gitmeliyiz.', ['hiçbir şey :: hiçbir şey,her şey,bir şey'], 'There\'s nothing in the fridge; we must go to the market. // Im Kühlschrank ist nichts. // U frižideru nema ništa.'),
    I('translate_sentence', 'Translate: Everyone was there. // Übersetze: Alle waren da. // Prevedi: Svi su bili tamo.', 'Herkes oradaydı.|Herkes vardı.|Herkes oradaydı'),
  ],
  rel: 'evidential-past-mis question-words',
};
