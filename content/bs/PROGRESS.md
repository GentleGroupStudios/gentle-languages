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
| A2 | 25 × 8 (titles authored, objectives templated by lesson kind) | 200/200 (966 words, 46 grammar topics) — complete, all draft |
| B1 | 30 × 10 | done, draft (see B1 section) |
| B2 | 35 × 10 | complete, draft (see B2 section) |
| C1 | 40 × 10 | complete (400/400), all draft, not reviewed (see C1 section) |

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

## A2 (complete, all draft)

Sources: `_src/a2/cNN.js` (lessons, written to `lessons/a2/`), `_src/a2/g/g01.js`–`g06.js` (A2 grammar topics,
several per file, written to `grammar/`), `_src/a2/x.js` (A2 authoring helper module required by every A2 source file:
re-exports `h.js` and adds instruction templates such as `tr()`, `ord()`, `CASE`, `FORM`, `TF`, `LISTEN`). It is not a scratch file.
Generator additions: `r: '*'` = all vocabulary of the chapter so far (review lessons), `r2` = extra review ids, `xm: n` = automatic
word_matching from the chapter vocabulary, a status guard (anything other than `draft` aborts the build),
a duplicate-grammar-id guard, and all unknown review ids are reported together. Cyrillic and duplicate-vocabulary guards unchanged.

| Ch | Title | Lessons | Grammar topics authored | Validator |
|---|---|---|---|---|
| c01 | Small talk | 8/8 | cases-overview, conjunctions-jer-ali | 0 errors |
| c02 | Hobbies | 8/8 | verb-baviti-se, instrumental-plural | 0 errors |
| c03 | Sport and exercise | 8/8 | perfekat-review, aspect-pairs | 0 errors |
| c04 | Experiences | 8/8 | perfekat-word-order, time-conjunctions | 0 errors |
| c05 | At the restaurant | 8/8 | conditional-polite, genitive-partitive | 0 errors |
| c06 | Groceries | 8/8 | genitive-plural, demonstratives-cases | 0 errors |
| c07 | Clothes | 8/8 | adjective-declension, definite-indefinite-adjectives | 0 errors |
| c08 | Comparing | 8/8 | comparative, superlative | 0 errors |
| c09 | Housing | 8/8 | locative-plural, verbs-of-position | 0 errors |
| c10 | Directions | 8/8 | motion-verbs-prefixes, prepositions-direction | 0 errors |
| c11 | Public transport | 8/8 | time-prepositions (instrumental-plural extended) | 0 errors |
| c12 | Travel and holidays | 8/8 | future-review, purpose-clauses-da | 0 errors |
| c13 | At the hotel | 8/8 | indirect-questions (conditional-polite extended) | 0 errors |
| c14 | On the phone | 8/8 | dative-plural, pronoun-clitics-full | 0 errors |
| c15 | At the doctor’s | 8/8 | reflexive-verbs-advanced, trebati | 0 errors |
| c16 | At the pharmacy | 8/8 | conditional-clauses-ako, imperative-negative | 0 errors |
| c17 | School and education | 8/8 | modal-verbs-past, relative-koji-intro | 0 errors |
| c18 | At work | 8/8 | possessive-adjectives, svoj | 0 errors |
| c19 | Future plans | 8/8 | future-exact-intro, aspect-future | 0 errors |
| c20 | Invitations | 8/8 | conditional-wishes, connectors | 0 errors |
| c21 | Celebrations | 8/8 | dative-accusative-order, verbal-nouns-intro | 0 errors |
| c22 | Media and technology | 8/8 | verbal-nouns, relative-koji | 0 errors |
| c23 | Nature and environment | 8/8 | impersonal-se, should-treba | 0 errors |
| c24 | Feelings and relationships | 8/8 | reflexive-verbs-emotions, dative-experiencer | 0 errors |
| c25 | Review and outlook | 8/8 | (review of cases-overview, aspect-pairs, conditional-polite) | 0 errors |

**A2 complete**: 200/200 lessons, 966 new vocabulary items (1,784 in total with A1), 497 sentences, 842 explicit exercises
(57 exercise types), 31 dialogues, 26 readings, 46 new A2 grammar topics (84 in total). Validator: 0 errors; the remaining
warnings are references from the B1–C1 blueprints to grammar topics that are not authored yet.

Known limitations / open points:
- Readings have a glossary and comprehension questions but no full parallel translation (token budget).
- The `flashcards` type is not in the `ExplicitExercise` union of the schema, so it is not used.
- Everything needs native review (see the reviewer checklist in the A2 hand-off report).

## B1 (complete, all draft)

Sources: `_src/b1/cNN.js` (lessons → `lessons/b1/`), `_src/b1/g/gNN.js` (B1 grammar topics → `grammar/`),
`_src/b1/x.js` (B1 helper module: re-exports `a2/x.js`, adds `GIST`, checklist snippets `CK`/`ck()`).
Generator additions for B1: `genLevel('b1')`, grammar dir `b1/g`, and `xa: 'o0 t1 d2 r3 a0'` = exercises built
automatically from the lesson's sentences (o = word_ordering incl. permutation alternatives, t = translate_sentence
with all `alt` forms accepted, d = dictation with audioText, r = repeat_sentence, a = read_aloud).
All earlier guards (Cyrillic, duplicate vocab/grammar ids, draft-only status, unknown review ids) are unchanged.
Readings in B1 carry a full en/de/tr translation. Invented people, firms, notices and numbers are marked as fictional in the text.

| Ch | Title | Lessons | New grammar topics | Validator |
|---|---|---|---|---|
| c01 | Upoznavanje | 10/10 | conditional-present (g01) | 0 errors |
| c02 | Želje i mogućnosti | 10/10 | conditional-clauses-kad-bi | 0 errors |
| c03 | Život u BiH | 10/10 | passive-se (formal-register referenced) | 0 errors |
| c04 | Posao i karijera | 10/10 | aspect-advanced | 0 errors |
| c05 | Pričanje priča | 10/10 | verbal-prefixes | 0 errors |
| c06 | Mišljenja | 10/10 | subordinate-da-clauses, conjunctions-advanced (g02) | 0 errors |
| c07 | Zdrav život | 10/10 | trebati-advanced, conditional-advice, comparative-advanced (g02) | 0 errors |
| c08 | Putopisi | 10/10 | pluperfect-intro (g03) | 0 errors |
| c09 | Potrošač | 10/10 | passive-participle, indirect-speech-intro (g03) | 0 errors |
| c10 | Kultura hrane | 10/10 | instructions-imperative-infinitive, verbal-adverb-present (g03) | 0 errors |
| c11 | Obrazovanje | 10/10 | purpose-clauses, kako-bi (g04) | 0 errors |
| c12 | Grad i selo | 10/10 | comparative-advanced, relative-ciji (g04) | 0 errors |
| c13 | Mediji i vijesti | 10/10 | passive-participle, reported-speech (g04) | 0 errors |
| c14 | Okoliš | 10/10 | passive-se, conditional-past-intro (g04) | 0 errors |
| c15 | Kultura i zabava | 10/10 | relative-sto (g04), verbal-adjectives-intro (g05) | 0 errors |
| c16 | Generacije | 10/10 | collective-numbers, habitual-past (g05) | 0 errors |
| c17 | Tehnologija | 10/10 | verbal-nouns (A2), instrumental-advanced (g05) | 0 errors |
| c18 | Novac i banka | 10/10 | numbers-large, genitive-advanced (g05) | 0 errors |
| c19 | Odnosi | 10/10 | reciprocal-se (g05), conditional-present | 0 errors |
| c20 | Sport i takmičenje | 10/10 | time-clauses (g06), verbal-adverb-present (g03) | 0 errors |
| c21 | Historija BiH | 10/10 | aorist-recognition (g06), pluperfect-intro (g03) | 0 errors |
| c22 | Jezik i identitet | 10/10 | standard-variants, word-formation-intro (g06) | 0 errors |
| c23 | Radni odnosi | 10/10 | formal-register, conditional-polite | 0 errors |
| c24 | Komšiluk i stanovanje | 10/10 | indirect-questions, relative-koji | 0 errors |
| c25 | Običaji i praznici | 10/10 | impersonal-se, habitual-present | 0 errors |
| c26 | Nauka i otkrića | 10/10 | passive-participle, verbal-nouns | 0 errors |
| c27 | Društvo danas | 10/10 | conjunctions-advanced, subordinate-clauses | 0 errors |
| c28 | Knjige i čitanje | 10/10 | aorist-recognition, verbal-adverb-past | 0 errors |
| c29 | Prava i obaveze | 10/10 | modal-verbs-advanced, passive-participle | 0 errors |
| c30 | Ponavljanje B1 | 10/10 | conditional-present, relative-koji, aspect-advanced (review) | 0 errors |
<!-- B1-ROWS -->

**B1 complete**: 300/300 lessons (c01–c30 × 10), 1,222 new vocabulary ids (no id clashes with A1/A2,
3,006 in total), 513 sentences, 1,425 exercises (52 exercise types), 28 dialogues, 50 readings (each with glossary,
comprehension questions and a full en/de/tr translation), 37 B1 grammar topics (121 grammar files in total).
Every grammar id used by a B1 lesson resolves. Validator: 0 errors, 54 warnings — all of them are grammar topics
referenced by the B2/C1 blueprints that are not authored yet.

Notes on B1:
- Vocabulary clean-up: 42 B1 entries that only repeated an A1/A2 lemma with the same meaning (e.g. iako, čim,
  na vrijeme, s poštovanjem) were turned into review references (`r:`). About 20 B1 entries keep a lemma from
  A1/A2 on purpose under their own id because they teach a different sense or use (san-sleep, izvor-spring,
  punjenje-filling, ugao-b1 = corner kick, nedostaje-mi-b1 = to lack, mnogo-comp, radi-purpose, preporuciti-b1 pf.,
  slati-b1 ipf. …) — a reviewer may merge some of them.
- 122 words from reading glossaries were promoted to lesson vocabulary (translation taken from the glossary).
- Schema workarounds: `affix_exercise` and `verb_conjugation` are cloze exercises; `specific_information` is used only
  as a reading-question type (the exercise variant must be choice); rubric uses `formality` (no `register` value);
  `flashcards` is not in the ExplicitExercise union and is not used; grammar rule titles may be target-language only
  (generator copies them to en/de/tr).
- Facts that need checking by a native reviewer are listed in the B1 hand-off report; readings with real facts
  carry a line "(Podatke treba provjeriti …)" where appropriate. Invented people, firms and events are marked as fictional.

## B2 (complete, all draft)

Sources: `_src/b2/cNN.js` (lessons → `lessons/b2/`), `_src/b2/g/gNN.js` (B2 grammar topics → `grammar/`),
`_src/b2/x.js` (B2 helper module: re-exports `b1/x.js`; adds Bosnian-language reading-question helpers
`qt/qm/qi/qs/qv`, `rd2()` = reading with glossary + questions and no parallel translation, `FIC` = the
fictional-text marker "(Ovo je izmišljen primjer.)", instruction templates `I2`, extra checklist items `ck2()`).
Generator change: `genLevel('b2', …)` and grammar dir `b2/g` added to `gen.js`; A1–B1 output is byte-identical.
All guards unchanged (Cyrillic, draft-only status, duplicate vocabulary/grammar ids, unknown review ids).

B2 conventions: readings carry a glossary and comprehension questions in Bosnian (no full translation);
invented people, firms, studies and figures are marked as invented in the Bosnian text and in the intro;
real facts are listed in REVIEW_NOTES.md (## B2). New vocabulary that already existed in A1–B1 was turned
into review references (`r:`).

| Ch | Title | Lessons | New grammar topics | Validator |
|---|---|---|---|---|
| c01 | Stilovi komunikacije | 10/10 | register-styles, discourse-markers (g01) | 0 errors |
| c02 | Ekonomija | 10/10 | nominal-style, passive-biti (g01) | 0 errors |
| c03 | Obrazovanje u fokusu | 10/10 | argument-structure, concessive-clauses (g02) | 0 errors |
| c04 | Zdravstvo | 10/10 | verbal-adjectives (g02); passive-biti | 0 errors |
| c05 | Migracije | 10/10 | reported-speech-advanced (g02); verbal-adverb-past (B1) | 0 errors |
| c06 | Medijski prostor | 10/10 | word-order-emphasis (g03); nominal-style | 0 errors |
| c07 | Klima | 10/10 | conditional-past, cause-effect (g03) | 0 errors |
| c08 | Tehnologija i društvo | 10/10 | verbal-nouns-advanced (g03); conditional-past | 0 errors |
| c09 | Umjetnost i arhitektura | 10/10 | adjective-derivation, descriptive-style (g04) | 0 errors |
| c10 | Muzika | 10/10 | poetic-word-order, aorist (g04); aorist-recognition (B1) | 0 errors |
| c11 | Književnost I | 10/10 | aorist, imperfect-recognition (g04) | 0 errors |
| c12 | Pravo | 10/10 | passive-biti (g01); formal-register (B1) | 0 errors |
| c13 | Politika i građani | 10/10 | nominal-style (g01), argument-structure (g02) | 0 errors |
| c14 | Sjećanje | 10/10 | pluperfect (g05, new), reported-speech-advanced (g02) | 0 errors |
| c15 | Suživot | 10/10 | conjunctions-advanced, impersonal-se (B1) | 0 errors |
| c16 | Turizam | 10/10 | persuasive-language (g05, new), verbal-adjectives (g02) | 0 errors |
| c17 | Poljoprivreda | 10/10 | numbers-statistics (g05, new), passive-participle (B1) | 0 errors |
| c18 | Psihologija | 10/10 | reflexive-verbs-advanced (B1), conditional-past (g03) | 0 errors |
| c19 | Sport i društvo | 10/10 | verbal-adverb-present (B1), argument-structure (g02) | 0 errors |
| c20 | Urbanizam | 10/10 | nominal-style (g01), conditional-past (g03) | 0 errors |
| c21 | Ravnopravnost | 10/10 | gender-sensitive-language (g05, new), concessive-clauses (g02) | 0 errors |
| c22 | Potrošačko društvo | 10/10 | comparative-advanced (B1), persuasive-language (g05) | 0 errors |
| c23 | Istraživanje | 10/10 | academic-style-intro, passive-biti | 0 errors |
| c24 | Film | 10/10 | narrative-tenses, reported-speech-advanced | 0 errors |
| c25 | Posao i život | 10/10 | verbal-nouns-advanced, conditional-past | 0 errors |
| c26 | Civilno društvo | 10/10 | purpose-clauses-advanced, formal-register | 0 errors |
| c27 | Govori BiH | 10/10 | word-formation, standard-variants | 0 errors |
| c28 | Etika | 10/10 | argument-structure, conditional-past | 0 errors |
| c29 | Poslovna komunikacija | 10/10 | formal-register, conditional-polite | 0 errors |
| c30 | Humor | 10/10 | idioms-intro, wordplay | 0 errors |
| c31 | Globalizacija | 10/10 | nominal-style, concessive-clauses | 0 errors |
| c32 | Književnost II | 10/10 | aorist, imperfect-recognition | 0 errors |
| c33 | Budućnost | 10/10 | future-exact, conditional-past | 0 errors |
| c34 | Hrana i identitet | 10/10 | word-formation, descriptive-style | 0 errors |
| c35 | Ponavljanje B2 | 10/10 | passive-biti, verbal-adverb-past, aorist-recognition | 0 errors |
<!-- B2-ROWS -->

**B2 complete**: 350/350 lessons (c01–c35 × 10), 1,102 new vocabulary ids (no id clashes with A1–B1; 4,108 in total),
486 sentences (no duplicates across levels), 1,696 exercises (64 distinct exercise types), 28 new B2 grammar topics
(149 grammar files in total). Every grammar id used by a B2 lesson resolves. Validator (`validate.ts --lang bs`):
0 errors, 30 warnings — all of them are C1-level grammar topics referenced by the blueprints that are not authored yet.
`build.ts` succeeds (bs: 1,010 lessons).

Notes on B2:
- Schema workarounds: `case_selection`, `reverse_translation` must be choice; `listen_match` must be match;
  `grammar_correction`, `complete_sentence`, `dictation`, `sentence_transformation` must be input; types that are
  not in the schema (error_identification, speaker_attitude, opinion_monologue, review_writing, register_choice)
  were replaced by existing ones; reading genre must be one of the schema values (no `review`); rubric values are
  task/structure/coherence/vocabulary/grammar/formality/spelling/clarity; `speaker_intention` needs audio or a dialogue.
- Copyright: no texts by Mak Dizdar or Ivo Andrić are quoted (c32); all poems and literary excerpts are original course texts.
- Lemma overlaps kept on purpose under their own id (different sense): e.g. izvor (source), poruka-ad-b2, kora-pastry-b2,
  mjera-cooking-b2, kuharica-cook-b2, kadar-film-b2, snimiti-film-b2, literatura-sources-b2.

## C1 (complete: 400/400 lessons, all draft, not reviewed)

Sources: `_src/c1/cNN.js` (lessons → `lessons/c1/`), `_src/c1/g/gNN.js` (C1 grammar topics → `grammar/`),
`_src/c1/x.js` (C1 helper module: re-exports `b2/x.js`; adds instruction templates `I3`, checklist items `ck3()`
and the rubric `R4`). Generator change: `genLevel('c1', …)` and grammar dir `c1/g` added to `gen.js`; A1–B2 output
is unchanged (git shows no diff under `lessons/{a1,a2,b1,b2}`, `grammar/`, `curriculum/`).
All guards unchanged (Cyrillic, draft-only status, duplicate vocabulary/grammar ids, unknown review ids).

C1 conventions: as B2 (Bosnian-only reading questions with glossary, invented content marked
"(Ovo je izmišljen primjer.)" or "izmišljen/izmišljena …" in the Bosnian text and in the intro, real facts listed in
REVIEW_NOTES.md ## C1). Literary works are discussed in original course essays; no quotations from copyrighted texts.
Words already taught in A1–B2 are review references (`r:`), not new entries.

| Ch | Title | Lessons | Grammar topics | Validator |
|---|---|---|---|---|
| c01 | Akademski jezik | 10/10 | nominalisation, academic-style | 0 errors |
| c02 | Argumentacija | 10/10 | reported-speech-academic, hedging | 0 errors |
| c03 | Administrativni stil | 10/10 | administrative-style, passive-se-formal | 0 errors |
| c04 | Publicistika | 10/10 | stylistic-devices, word-order-emphasis (B2) | 0 errors |
| c05 | Klasici | 10/10 | imperfect, literary-style, aorist (B2) | 0 errors |
| c06 | Savremena književnost | 10/10 | narrative-perspective, colloquial-style | 0 errors |
| c07 | Usmena tradicija | 10/10 | poetic-language, aorist (B2) | 0 errors |
| c08 | Lingvistika | 10/10 | accent-system, word-formation-advanced | 0 errors |
| c09 | Filozofija | 10/10 | abstract-nouns, complex-subordination | 0 errors |
| c10 | Država i pravo | 10/10 | legal-style, nominalisation | 0 errors |
| c11 | Finansije | 10/10 | statistics-language (g03), nominalisation | 0 errors |
| c12 | Liderstvo | 10/10 | formal-register, persuasive-language | 0 errors |
| c13 | Medicina | 10/10 | academic-style, passive-biti | 0 errors |
| c14 | Ekološka politika | 10/10 | conditional-past, argument-structure | 0 errors |
| c15 | Identitet | 10/10 | abstract-nouns, concessive-advanced (g03) | 0 errors |
| c16 | Pomirenje | 10/10 | pluperfect, complex-subordination | 0 errors |
| c17 | Likovna kritika | 10/10 | descriptive-style, stylistic-devices | 0 errors |
| c18 | Pozorište | 10/10 | dramatic-dialogue (g03), register-styles | 0 errors |
| c19 | Analiza medija | 10/10 | stylistic-devices, reported-speech-academic | 0 errors |
| c20 | Prevođenje | 10/10 | false-friends (g03), register-styles | 0 errors |
| c21 | Retorika | 10/10 | stylistic-devices, persuasive-language, rhetoric (g03) | 0 errors |
| c22 | Urbana kultura | 10/10 | colloquial-style, slang (g03) | 0 errors |
| c23 | Religija i društvo | 10/10 | abstract-nouns, argument-structure | 0 errors |
| c24 | Naučna fantastika | 10/10 | future-exact, conditional-past | 0 errors |
| c25 | Pedagogija | 10/10 | academic-style, hedging | 0 errors |
| c26 | Porodično pravo | 10/10 | legal-style, gender-sensitive-language | 0 errors |
| c27 | Putopis | 10/10 | descriptive-style, narrative-perspective | 0 errors |
| c28 | Digitalna kultura | 10/10 | neologisms, colloquial-style | 0 errors |
| c29 | Društvena psihologija | 10/10 | hedging, cause-effect | 0 errors |
| c30 | Kulturno naslijeđe | 10/10 | passive-biti, descriptive-style | 0 errors |
| c31 | Ironija | 10/10 | wordplay, idioms | 0 errors |
| c32 | Međunarodni odnosi | 10/10 | diplomatic-language, nominalisation | 0 errors |
| c33 | Jezik i misao | 10/10 | complex-subordination, abstract-nouns | 0 errors |
| c34 | Budućnost rada | 10/10 | hedging, future-exact | 0 errors |
| c35 | Održivi život | 10/10 | argument-structure, conditional-past | 0 errors |
| c36 | Film i društvo | 10/10 | narrative-perspective, stylistic-devices | 0 errors |
| c37 | Zdravstvena politika | 10/10 | nominalisation, argument-structure | 0 errors |
| c38 | Bosanski kroz registre | 10/10 | register-styles, stylistic-devices | 0 errors |
| c39 | Završni projekat | 10/10 | academic-style, rhetoric | 0 errors |
| c40 | Ponavljanje C1 | 10/10 | register-styles, complex-subordination, stylistic-devices | 0 errors |
<!-- C1-ROWS -->

C1 totals (2026-12-23): 400 lessons, 1,918 exercises (≈4.8 per lesson), 66 distinct exercise types, 44 readings,
1,024 new C1 vocabulary items (5,132 total minus 4,108 from A1–B2), 26 new C1 grammar topics (175 grammar files in total).
Validator: `npx tsx content/validate.ts --lang bs` → 0 errors, 0 warnings; `npx tsx content/build.ts` succeeds.
Open: native-speaker review of all C1 content (see REVIEW_NOTES.md → C1).

## Spanish/French translations of this course (es, fr)

`es`/`fr` in this course come from the translation memory in `i18n/<lang>/` (see `content/i18n/README.md`), not from
the generators. After regenerating anything run `cd scripts && npx tsx content/apply-translations.ts bs` and
then validate/build. Never edit `es`/`fr` directly in the lesson JSON or in `_src`.
Status: es done 2026-12-25 (34,005 of 34,005 maps, see "es translations" below), fr done 2026-12-26 (34,005 of
34,005 maps, see "fr translations" below).

## es translations (Spanish explanations for this course)

`es` comes from the translation memory `content/bs/i18n/es/<part>.json` (see `content/i18n/README.md`), applied with
`cd scripts && npx tsx content/apply-translations.ts bs` after every generator run (generate → apply-translations →
validate → build). Never write `es` into `_src` or directly into the lesson JSON.
Resume: `npx tsx content/extract-translations.ts bs es` (counts + batches in `scratch/i18n/bs/es/`), translate a batch
into `{"<key>": "<Spanish>"}`, `npx tsx content/merge-translations.ts bs es <file>`, apply, validate.
The Bosnian material (words, sentences, forms, quoted examples) stays Bosnian; only the English/German/Turkish
explanations and glosses are translated (European Spanish, *tú* in instructions).

<!-- ES-STATUS-START -->
Status 2026-12-25 (unique source strings):

| part | unique | done | missing |
|---|---|---|---|
| a1 | 3888 | 3888 | 0 |
| a2 | 4421 | 4421 | 0 |
| b1 | 5857 | 5857 | 0 |
| b2 | 4838 | 4838 | 0 |
| c1 | 5143 | 5143 | 0 |
| grammar | 2295 | 2295 | 0 |
| curriculum | 3356 | 3356 | 0 |
| total | 29798 | 29798 | 0 |
<!-- ES-STATUS-END -->

## fr translations (French explanations for this course)

`fr` comes from the translation memory `content/bs/i18n/fr/<part>.json` (same workflow as `es`, see
`content/i18n/README.md`), applied with `cd scripts && npx tsx content/apply-translations.ts bs fr` after every
generator run (generate → apply-translations bs es / bs fr → validate → build). Never write `fr` into `_src` or
directly into the lesson JSON. Status: draft (machine-assisted, not reviewed by a native speaker).
Resume: `npx tsx content/extract-translations.ts bs fr` (counts + batches in `scratch/i18n/bs/fr/`), translate a batch
into `{"<key>": "<French>"}`, `npx tsx content/merge-translations.ts bs fr <file>`, apply, validate.
The Bosnian material (words, sentences, forms, quoted examples) stays Bosnian; only the English/German/Turkish
explanations and glosses are translated (standard French, *vous* in instructions; English comparisons adapted to
French where natural). 1,849 strings were reused (identical Bosnian-only strings and identical English strings from
`content/de/i18n/fr`).

<!-- FR-STATUS-START -->
Status 2026-12-26 (unique source strings; 34,005 of 34,005 maps filled):

| part | unique | done | missing |
|---|---|---|---|
| a1 | 3888 | 3888 | 0 |
| a2 | 4421 | 4421 | 0 |
| b1 | 5857 | 5857 | 0 |
| b2 | 4838 | 4838 | 0 |
| c1 | 5143 | 5143 | 0 |
| grammar | 2295 | 2295 | 0 |
| curriculum | 3356 | 3356 | 0 |
| total | 29798 | 29798 | 0 |
<!-- FR-STATUS-END -->
