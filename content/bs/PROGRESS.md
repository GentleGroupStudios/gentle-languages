# Bosnian (bs) course — progress

All content here is `"status": "draft"` (AI-authored, awaiting native-speaker review).
Instruction languages: en, de, tr (courses bs-en, bs-de, bs-tr).

## How the files are produced

The JSON under `curriculum/`, `lessons/` and `grammar/` is generated from compact authoring sources in
`_src/` (not loaded by the validator):

- `_src/h.js` helpers (`"en // de // tr"` → L10n, `a|b` → alternatives, auto English contractions,
  German nouns accepted with and without article), `_src/gen.js` writer (also rejects any Cyrillic
  character U+0400–U+04FF and duplicate vocabulary ids).
- `_src/levels.js` level metadata; `_src/outline-a1.js` … `outline-c1.js` chapter blueprints.
- `_src/cNN.js` A1 lesson content per chapter; `_src/g/*.js` grammar topics.

Regenerate and validate:

```bash
cd content/bs/_src && node gen.js
cd ../../../scripts && npx tsx content/validate.ts --lang bs --quiet
```

Edit the `_src` files, not the generated JSON (or keep both in sync).

## Conventions

- Standard Bosnian, ijekavian, Latin script. Primary forms: kahva (kafa accepted), hljeb (kruh
  accepted), sedmica, hiljada, historija, porodica, voz, općina, ko/šta, months januar … decembar
  (juni, juli, august).
- Future: `radit ću` (Bosnian orthography; `radiću` accepted only as an alternative).
- Infinitive and `da` + present are both accepted after modal verbs (`Želim raditi / Želim da radim`).
- Ids: lessons `bs-a1-cNN-lMM`, vocabulary `bs-v-{ascii}` (č,ć→c, dž→dz, đ→dj, š→s, ž→z).
- Recurring characters: Amra (nurse, Sarajevo), Emir (engineer, Tuzla), Lejla (student, Mostar),
  Selma, Haris, Tarik, gospođa Hodžić, gospodin Kovačević; learners Anna (Berlin), Tom (London),
  Mehmet and Elif (Istanbul).
- German instructions use du; Turkish instructions use the polite -in/-ın form.

## Status

| Level | Blueprint | Lessons authored |
|---|---|---|
| A1 | 20 chapters × 8 lessons, authored objectives | 160/160 (818 words, 38 grammar topics) — complete, all draft |
| A2 | 25 × 8 (titles authored, objectives templated by lesson kind) | 0 |
| B1 | 30 × 10 | 0 |
| B2 | 35 × 10 | 0 |
| C1 | 40 × 10 | 0 |

### A1 chapters

| Ch | Title | Lessons | Grammar topics authored | Validator |
|---|---|---|---|---|
| c01 | Zdravo! | 8/8 | alphabet-pronunciation, personal-pronouns, biti-present | 0 errors |
| c02 | Ko si ti? | 8/8 | ti-vi, question-words, vocative | 0 errors |
| c03 | Zemlje i jezici | 8/8 | present-tense, questions-da-li-li, negation | 0 errors |
| c04 | Šta je ovo? | 8/8 | noun-gender, demonstratives | 0 errors |
| c05 | Brojevi i podaci | 8/8 | numbers, imati-nemati | 0 errors |
| c06 | Posao | 8/8 | locative, clitic-word-order | 0 errors |
| c07 | Moja porodica | 8/8 | possessives, plural-nouns | 0 errors |
| c08 | Ljudi i boje | 8/8 | adjective-agreement (clitic-word-order extended) | 0 errors |
| c09 | Hrana i piće | 8/8 | accusative, voljeti-svidjeti | 0 errors |
| c10 | Kupovina | 8/8 | genitive, numbers-genitive | 0 errors |
| c11 | Dani i mjeseci | 8/8 | time-expressions, ordinal-numbers-dates | 0 errors |
| c12 | Koliko je sati? | 8/8 | telling-time (clitic-word-order: clitic clusters) | 0 errors |
| c13 | Moj dan | 8/8 | reflexive-verbs (present-tense, negation extended) | 0 errors |
| c14 | Moj stan | 8/8 | ima-nema (locative extended: place prepositions) | 0 errors |
| c15 | U gradu | 8/8 | direction-location, imperative, prepositions-place | 0 errors |
| c16 | Putovanje i prevoz | 8/8 | instrumental, modal-verbs | 0 errors |
| c17 | Vrijeme i godišnja doba | 8/8 | impersonal-sentences, dative | 0 errors |
| c18 | Zdravlje | 8/8 | pronoun-clitics (imperative, modal-verbs extended) | 0 errors |
| c19 | Šta si radio? | 8/8 | perfekat, aspect-intro | 0 errors |
| c20 | Planovi | 8/8 | future-tense | 0 errors |

**A1 complete**: 160/160 lessons, 818 vocabulary items, 640 sentences, 680 explicit exercises,
19 dialogues, 20 readings, 38 grammar topics. Validator: 0 errors; the remaining warnings are all
references from the A2–C1 blueprints to grammar topics that are not authored yet.
Next step: A2 lessons (outline in `_src/outline-a2.js`), starting with A2 grammar topics.
