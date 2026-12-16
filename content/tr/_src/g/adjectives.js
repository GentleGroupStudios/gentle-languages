const { C, Z, I, O, K } = require('../h');
module.exports = {
  id: 'tr-g-adjectives', cat: 'adjectives',
  t: 'Adjectives // Adjektive // Pridjevi', tr: 'Sıfatlar',
  e: {
    en: `## Before the noun, never changing

Turkish adjectives are easy: they stand **before the noun** and **never change**.

| | |
|---|---|
| büyük ev | the big house / a big house |
| büyük **bir** ev | a big house |
| büyük ev**ler** | big houses |

- No agreement: only the noun takes the plural (*kırmızı arabalar*, not *kırmızılar arabalar*).
- **bir** ("a") goes **between** adjective and noun: *güzel bir gün* (a beautiful day). *Bir güzel gün* sounds like "one fine day" in a story.
- As a predicate (with "to be"), the adjective comes after: *Ev büyük.* (The house is big.) *Evler büyük.* (The houses are big.) With personal endings: *Yorgunum.* (I'm tired.)
- Intensify with **çok** (very): *çok güzel*.
- Several adjectives: *büyük beyaz bir ev* (a big white house).

### Adjectives as nouns
Turkish can use an adjective alone as a noun: *Büyük mü, küçük mü?* (The big one or the small one?)`,
    de: `## Vor dem Nomen, unveränderlich

Für Deutschsprachige eine Erleichterung: türkische Adjektive haben **keine Endungen**. Sie stehen **vor dem Nomen** und ändern sich nie – kein Geschlecht, keine Fälle, kein Plural.

| | |
|---|---|
| büyük ev | das große Haus |
| büyük **bir** ev | ein großes Haus |
| büyük ev**ler** | große Häuser |

- **bir** steht **zwischen** Adjektiv und Nomen: *güzel bir gün* (ein schöner Tag). *Bir güzel gün* klingt wie „eines schönen Tages“.
- Prädikativ: *Ev büyük.* (Das Haus ist groß.)
- Verstärkung mit **çok** (sehr): *çok güzel*.
- Mehrere Adjektive: *büyük beyaz bir ev*.
- Adjektive können allein stehen: *Büyük mü, küçük mü?* (Das Große oder das Kleine?)`,
    bs: `## Ispred imenice, nepromjenjivi

Za Bosance veliko olakšanje: turski pridjevi **nemaju nastavaka** za rod, broj i padež. Stoje **ispred imenice** i nikad se ne mijenjaju.

| | |
|---|---|
| büyük ev | velika kuća |
| büyük **bir** ev | (jedna) velika kuća |
| büyük ev**ler** | velike kuće |

- Nema slaganja: *kırmızı araba, kırmızı arabalar* (crveni auto, crveni auti).
- **bir** stoji **između** pridjeva i imenice: *güzel bir gün* (lijep dan).
- Kao predikat: *Ev büyük.* (Kuća je velika.)
- Pojačavanje sa **çok** (vrlo): *çok güzel*.
- Više pridjeva: *büyük beyaz bir ev* (velika bijela kuća).
- Pridjev može stajati sam kao imenica: *Büyük mü, küçük mü?* (Veliku ili malu?)`,
  },
  rules: [
    ['Adjective + (bir) + noun // Adjektiv + (bir) + Nomen // Pridjev + (bir) + imenica', 'bir comes after the adjective. // bir steht nach dem Adjektiv. // bir dolazi iza pridjeva.', [
      ['eski bir şehir', 'an old city // eine alte Stadt // star grad'],
      ['çok güzel bir gün', 'a very beautiful day // ein sehr schöner Tag // jako lijep dan'],
    ]],
    ['No agreement // Keine Angleichung // Nema slaganja', 'The adjective stays the same with plural nouns and any case. // Das Adjektiv bleibt gleich. // Pridjev ostaje isti.', [
      ['yeşil ağaçlar', 'green trees // grüne Bäume // zeleno drveće'],
    ]],
    ['Predicate adjectives // Prädikative Adjektive // Predikatni pridjevi', 'Subject + adjective (+ personal ending). // Subjekt + Adjektiv (+ Personalendung). // Subjekt + pridjev (+ lični nastavak).', [
      ['Kitap ağır. – Ben yorgunum.', 'The book is heavy. – I am tired. // Das Buch ist schwer. – Ich bin müde. // Knjiga je teška. – Umoran sam.'],
    ]],
  ],
  mist: [
    ['bir büyük ev', 'büyük bir ev', 'bir goes between adjective and noun. // bir steht zwischen Adjektiv und Nomen. // bir ide između pridjeva i imenice.'],
    ['kırmızılar arabalar', 'kırmızı arabalar', 'Only the noun takes -lAr. // Nur das Nomen bekommt -lAr. // Samo imenica dobija -lAr.'],
    ['ev büyük (for "the big house")', 'büyük ev', 'Ev büyük is a sentence ("The house is big"); büyük ev is a phrase. // Ev büyük ist ein Satz, büyük ev eine Wortgruppe. // Ev büyük je rečenica, büyük ev je sintagma.'],
  ],
  x: [
    O('word_ordering', 'a beautiful new car // ein schönes neues Auto // lijep nov auto', 'güzel yeni bir araba', { alts: ['yeni güzel bir araba'] }),
    C('correct_sentence_selection', 'Which means "The flowers are yellow"? // Was heißt „Die Blumen sind gelb“? // Šta znači „Cvijeće je žuto“?', ['Çiçekler sarı.', 'Sarı çiçekler.', 'Sarılar çiçekler.'], 0),
    I('translate_sentence', 'Translate: a very small house // Übersetze: ein sehr kleines Haus // Prevedi: jako mala kuća', 'çok küçük bir ev'),
  ],
  rel: 'demonstratives var-yok plural-suffix copula-personal-suffixes',
};
