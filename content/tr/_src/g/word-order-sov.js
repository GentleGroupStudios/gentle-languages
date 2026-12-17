const { C, I, O } = require('../h');
module.exports = {
  id: 'tr-g-word-order-sov', cat: 'syntax',
  t: 'Word order: the verb comes last (SOV) // Wortstellung: Das Verb steht am Ende (SOV) // Red riječi: glagol ide na kraj (SOV)', tr: 'Cümlede sıra: özne – nesne – yüklem',
  e: {
    en: `## Subject – Object – Verb

| subject | time | place | object | verb |
|---|---|---|---|---|
| Ben | her sabah | evde | çay | içiyorum. |
| Annem | bugün | markette | ekmek | alıyor. |

The **predicate is always last** – a verb, var/yok, or a noun/adjective with its ending (*Ali öğretmen.*).

### Focus position
The word **directly before the verb** carries the emphasis:
*Ben çay**ı** **annemle** içiyorum.* (I drink the tea WITH MY MOTHER.)
*Annemle **çay** içiyorum.* (With my mother I drink TEA.)

### Question words
Question words usually go in the focus position: *Sen **ne** içiyorsun? Ali **nerede** çalışıyor?*

### Modifiers before what they modify
Adjectives before nouns (*büyük ev*), owners before things (*Ali'nin evi*), postpositions after nouns (*ev için*) – Turkish is consistently "head-last".

### Flexible, but…
In speech the order can change for effect (*Geliyorum ben!*), but as a learner keep SOV.`,
    de: `## Subjekt – Objekt – Verb

| Subjekt | Zeit | Ort | Objekt | Verb |
|---|---|---|---|---|
| Ben | her sabah | evde | çay | içiyorum. |
| Annem | bugün | markette | ekmek | alıyor. |

Das **Prädikat steht immer am Ende** – wie im deutschen Nebensatz („…, dass ich jeden Morgen Tee trinke“).

### Fokusposition
Das Wort **direkt vor dem Verb** ist betont: *Annemle **çay** içiyorum.* (Mit meiner Mutter trinke ich TEE.)

### Fragewörter
Meist vor dem Verb: *Sen **ne** içiyorsun?*

### Bestimmendes vor Bestimmtem
Adjektiv vor Nomen, Besitzer vor Sache, Postposition nach dem Nomen (*ev için*).

### Flexibel, aber …
In der gesprochenen Sprache ist die Stellung freier – als Lernender bleib bei SOV.`,
    bs: `## Subjekat – objekat – glagol

| subjekat | vrijeme | mjesto | objekat | glagol |
|---|---|---|---|---|
| Ben | her sabah | evde | çay | içiyorum. |
| Annem | bugün | markette | ekmek | alıyor. |

**Predikat je uvijek na kraju.** Bosanski red riječi je slobodan, turski je mnogo stroži.

### Mjesto naglaska
Riječ **neposredno ispred glagola** je naglašena: *Annemle **çay** içiyorum.* (S majkom pijem ČAJ.)

### Upitne riječi
Obično ispred glagola: *Sen **ne** içiyorsun?*

### Odredba ispred onoga što određuje
Pridjev ispred imenice, vlasnik ispred stvari, postpozicija iza imenice (*ev için* = za kuću).

### Fleksibilno, ali …
U govoru je red slobodniji – kao učenik drži se SOV.`,
  },
  rules: [
    ['Predicate last // Prädikat zuletzt // Predikat na kraju', 'Subject – time – place – object – verb. // Subjekt – Zeit – Ort – Objekt – Verb. // Subjekat – vrijeme – mjesto – objekat – glagol.', [
      ['Kardeşim her gün okulda futbol oynuyor.', 'My brother plays football at school every day. // Mein Bruder spielt jeden Tag in der Schule Fußball. // Moj brat svaki dan igra fudbal u školi.'],
    ]],
  ],
  mist: [
    ['Ben içiyorum çay.', 'Ben çay içiyorum.', 'Object before the verb. // Objekt vor dem Verb. // Objekat ispred glagola.'],
    ['Ne sen içiyorsun?', 'Sen ne içiyorsun?', 'Question word before the verb. // Fragewort vor dem Verb. // Upitna riječ ispred glagola.'],
  ],
  x: [
    O('word_ordering', 'Ayşe is reading a book in the library. // Ayşe liest in der Bibliothek ein Buch. // Ayşe čita knjigu u biblioteci.', 'Ayşe kütüphanede kitap okuyor'),
    C('correct_sentence_selection', 'Which is correct? // Was ist richtig? // Šta je tačno?', ['Biz akşam film izliyoruz.', 'Biz izliyoruz akşam film.', 'İzliyoruz biz film akşam.'], 0),
    I('translate_sentence', 'Translate: What are you eating? // Übersetze: Was isst du? // Prevedi: Šta jedeš?', 'Ne yiyorsun?|Sen ne yiyorsun?'),
  ],
  rel: 'accusative-case question-words present-continuous',
};
