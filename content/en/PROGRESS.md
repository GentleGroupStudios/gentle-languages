# English (en) A1 authoring progress

All content status: `draft` (needs native/teacher review). Instruction languages: de, tr, bs.

Files are generated from a compact authoring source (one module per chapter) and then validated with
`cd scripts && npx tsx content/validate.ts --lang en`.

| Chapter | Topic | Lessons | Grammar topics authored | Status |
|---|---|---|---|---|
| c01 | Hello! | 8/8 | en-g-verb-be, en-g-alphabet-spelling | done, validates |
| c02 | Who are you? | 8/8 | en-g-personal-pronouns, en-g-basic-word-order | done, validates |
| c03 | Where are you from? | 8/8 | en-g-be-negatives-questions, en-g-wh-questions | done, validates |
| c04 | Numbers and personal details | 8/8 | en-g-cardinal-ordinal-numbers, en-g-possessive-adjectives | done, validates |
| c05 | Things around me | 8/8 | en-g-articles-a-an, en-g-plural-nouns, en-g-demonstratives | done, validates |
| c06 | My family | 8/8 | en-g-possessive-s, en-g-have-has | done, validates |
| c07 | Friends and people | 8/8 | en-g-adjectives-position, en-g-definite-article-the | done, validates |
| c08 | Work | 8/8 | en-g-present-simple | done, validates |
| c09 | Food and drinks | 8/8 | en-g-countable-uncountable, en-g-present-simple-negatives-questions | done, validates |
| c10 | At the café | 8/8 | en-g-would-like, en-g-how-much-how-many | done, validates |
| c11 | Shopping and money | 8/8 | (uses en-g-how-much-how-many, en-g-demonstratives) | done, validates |
| c12 | Days, months and dates | 8/8 | en-g-prepositions-of-time | done, validates |
| c13 | What time is it? | 8/8 | en-g-telling-time-dates | done, validates |
| c14 | My day | 8/8 | en-g-adverbs-of-frequency | done, validates |
| c15 | Free time | 8/8 | en-g-like-ing, en-g-can-ability | done, validates |
| c16 | My home | 8/8 | en-g-there-is-there-are, en-g-prepositions-of-place | done, validates |
| c17 | Around town | 8/8 | en-g-imperatives, en-g-object-pronouns | done, validates |
| c18 | Weather and seasons | 8/8 | en-g-present-continuous | done, validates |
| c19 | Health and the body | 8/8 | (uses en-g-have-has, en-g-imperatives) | done, validates |
| c20 | Now and yesterday | 8/8 | en-g-past-was-were | done, validates |

## Summary (A1 complete, draft)

- 20 chapters, 160 lessons, 793 vocabulary items, 31 grammar topics (all A1 topics in `_plan/grammar-registry.json`).
- 719 exercises across 47 exercise types.
- `validate.ts --lang en`: 0 errors (at the time of A1; since B2 was completed there are 0 warnings for en).
- Everything is `status: "draft"` and needs review by a native speaker or teacher, especially the Bosnian and Turkish translations and the L1-specific notes.

---

# English (en) A2 authoring progress

All content status: `draft`. Sources: `content/en/_src` (`h.js` helpers, `build.js`, one `cNN.js` per chapter, `g/*.js` grammar topics, `a2meta.js`).
Build: `cd content/en/_src && node build.js all` (or `node build.js cNN`, `node build.js grammar`). The build refuses Cyrillic characters and non-draft status.
Plan: `_plan/A2-PLAN.md`.

| Chapter | Topic | Lessons | Grammar (en-g-…) | New vocab | Status |
|---|---|---|---|---|---|
| c01 | People in my life | 8/8 | linking-words-basic | 45 | draft, validates |
| c02 | Last weekend | 8/8 | past-simple-regular | 45 | draft, validates |
| c03 | A trip to remember | 8/8 | past-simple-irregular | 44 | draft, validates |
| c04 | Life stories | 8/8 | past-simple-negatives-questions | 41 | draft, validates |
| c05 | When I was young | 8/8 | used-to | 42 | draft, validates |
| c06 | What happened? | 8/8 | past-continuous | 46 | draft, validates |
| c07 | Have you ever…? | 8/8 | present-perfect-experience | 43 | draft, validates |
| c08 | Home sweet home | 8/8 | present-perfect-just-already-yet | 45 | draft, validates |
| c09 | Work and careers | 8/8 | for-since | 44 | draft, validates |
| c10 | Plans and dreams | 8/8 | future-going-to | 42 | draft, validates |
| c11 | Making arrangements | 8/8 | present-continuous-future, verb-patterns-basic | 41 | draft, validates |
| c12 | The future | 8/8 | future-will | 40 | draft, validates |
| c13 | Comparing things | 8/8 | comparatives | 41 | draft, validates |
| c14 | The best and the worst | 8/8 | superlatives | 42 | draft, validates |
| c15 | Health and fitness | 8/8 | should-advice | 42 | draft, validates |
| c16 | Rules and obligations | 8/8 | must-have-to | 42 | draft, validates |
| c17 | Shopping and services | 8/8 | requests-could-may, too-enough | 41 | draft, validates |
| c18 | Food and cooking | 8/8 | quantifiers | 46 | draft, validates |
| c19 | Getting around | 8/8 | prepositions-of-movement | 46 | draft, validates |
| c20 | Media and technology | 8/8 | phrasal-verbs-basic | 45 | draft, validates |
| c21 | Celebrations | 8/8 | time-clauses | 44 | draft, validates |
| c22 | Friends and favors | 8/8 | object-infinitive-want | 45 | draft, validates |
| c23 | Sports and free time | 8/8 | adverbs-of-manner | 45 | draft, validates |
| c24 | Lost and found | 8/8 | possessive-pronouns, indefinite-pronouns | 47 | draft, validates |
| c25 | Looking back, looking ahead | 8/8 | (A2 review) | 39 | draft, validates |

## Summary (A2, draft)

- 25 chapters, 200 lessons, 1,083 new vocabulary items (unique ids, none redefining A1), 1,007 sentences, 25 dialogues, 25 readings, 1,175 exercises using 59 exercise types.
- Grammar: all 27 A2 registry topics authored (`_src/g/*.js` → `grammar/en-g-*.json`).
- `validate.ts --lang en`: 0 errors (at the time of A2; since B2 was completed there are 0 warnings for en).
- Not used: flashcards (the schema has no flashcard exercise), image_to_word/word_to_image (no image assets), essay/argument (B1+).
- Everything is `status: "draft"` and needs native/teacher review.

---

# English (en) B1 authoring progress

All content status: `draft`. Sources: `content/en/_src/b1/cNN.js` (one module per chapter), `_src/b1/meta.js`, grammar topics in `_src/g/*.js`.
Build: `cd content/en/_src && node build.js b1 cNN` (or `node build.js b1 all`; grammar: `node build.js grammar`). Plan: `_plan/B1-PLAN.md`.
The build stops on Cyrillic characters, on any status other than `draft`, on a vocabulary id defined twice in one chapter,
on duplicate reading ids, on cloze blank/answer mismatches and on exercise type/archetype mismatches (read from
`packages/shared-types/src/exercise-types.ts`). Vocabulary ids already defined in A1/A2 are moved to `reviewVocabulary`.

<!-- B1-STATUS-START -->
**B1 complete (draft):** all 30 chapters (c01–c30) written, built and validating (0 errors; the remaining warnings only concern unauthored B2 grammar topics referenced from `curriculum/B2/`).

- Curriculum: `curriculum/B1.json` + `curriculum/B1/c01–c30.json` (30 chapters × 10 lessons)
- Lessons: 300 files in `lessons/b1/` (sources: `_src/b1/c01–c30.js`, build: `node build.js b1 cNN`)
- Grammar: all 25 B1 topics from `_plan/grammar-registry.json` (sources: `_src/g/*.js`, build: `node build.js grammar <id>`)
- Vocabulary: ≈1,210 new items with unique ids; ≈1,735 exercises in 60 exercise types
- Every chapter has a long reading with glossary, questions and full de/tr/bs translation, a dialogue, audioText-based listening tasks, speaking tasks and an open writing task with modelAnswer + checklist
- Review chapters: c10 (c01–c09), c20 (c11–c19), c30 (c21–c29 + B1 final check)
- Status of everything: `draft` – needs native review (see REVIEW_NOTES.md, B1 section)

| Chapters | Topics | Grammar |
|---|---|---|
| c01–c09 | see _plan/B1-PLAN.md | tenses, reflexives, relative clauses, question tags, indirect questions, conditionals 0/1, gerunds/infinitives, subject/object questions |
| c10 | Settling in (review 1) | review c01–c09 |
| c11–c19 | see _plan/B1-PLAN.md | reported speech, modals, articles, phrasal verbs, dependent prepositions, passive |
| c20 | Making sense of the world (review 2) | review c11–c19 |
| c21–c27 | environment, what if, complaints, mysteries, cultural differences, travel plans, learning | purpose/result connectors, 2nd conditional, so/such, deduction modals, contrast connectors, future forms, make/do |
| c28 | Opinions and debates | connectors review |
| c29 | Books and films | relative clauses, passive, so/such review |
| c30 | Looking back (review 3) | review c21–c29, B1 final check |
<!-- B1-STATUS-END -->

<!-- B2-STATUS-START -->
# English (en) B2 authoring progress

All content status: `draft`. Plan: `_plan/B2-PLAN.md`. Outlines c08–c35: `_src/b2/outline-a…d.js` → `node build.js b2 outline` (c01–c07 outlines were kept as they were).
Lesson sources: `_src/b2/cNN.js` → `cd content/en/_src && node build.js b2 cNN`. Grammar: `_src/g/b2-*.js` → `node build.js grammar <id> <id> …` (always pass ids so A1–B1 files are not rewritten).
B2 readings have a glossary and English comprehension questions instead of a full translation.

**Status:** 35 of 35 chapters built (350 lessons); 25 of 25 B2 grammar topics authored.
Totals so far: 1054 new vocabulary items, 441 example sentences, 1761 exercises, 63 distinct exercise types.
Grammar still open: none.

| Chapter | Title | Grammar | Status |
|---|---|---|---|
| c01 | New Beginnings | be-get-used-to, present-perfect-continuous | done (10 lessons, 31 new words, 51 exercises, 37 types) |
| c02 | Then and Now | past-habits-would, be-get-used-to | done (10 lessons, 28 new words, 49 exercises, 30 types) |
| c03 | Running a Meeting | indirect-questions, hedging | done (10 lessons, 31 new words, 49 exercises, 31 types) |
| c04 | Negotiating a Deal | advanced-connectors, zero-first-conditional | done (10 lessons, 29 new words, 48 exercises, 31 types) |
| c05 | Giving a Presentation | noun-clauses, future-continuous-perfect | done (10 lessons, 35 new words, 52 exercises, 38 types) |
| c06 | Writing Professional Emails | passive-advanced, relative-clauses-non-defining | done (10 lessons, 29 new words, 47 exercises, 30 types) |
| c07 | Turning Points | third-conditional, wish-if-only | done (10 lessons, 27 new words, 51 exercises, 34 types) |
| c08 | Breaking News | reporting-verbs, impersonal-passive | done (10 lessons, 34 new words, 51 exercises, 28 types) |
| c09 | Fact or Fake? | modals-past, impersonal-passive | done (10 lessons, 30 new words, 48 exercises, 32 types) |
| c10 | The Changing Workplace | gerund-infinitive-meaning-change, phrasal-verbs-advanced | done (10 lessons, 35 new words, 48 exercises, 27 types) |
| c11 | Career Moves | future-in-the-past, word-formation | done (10 lessons, 29 new words, 49 exercises, 29 types) |
| c12 | Money Talks | quantifiers-advanced, comparatives-advanced | done (10 lessons, 37 new words, 48 exercises, 27 types) |
| c13 | Buy Now, Think Later | gradable-adjectives, causative-have-get | done (10 lessons, 30 new words, 50 exercises, 34 types) |
| c14 | Science and Discovery | passive-advanced, participle-clauses | done (10 lessons, 33 new words, 51 exercises, 31 types) |
| c15 | Health Matters | modals-past, quantifiers-advanced | done (10 lessons, 34 new words, 50 exercises, 28 types) |
| c16 | Living Online | mixed-conditionals, future-continuous-perfect | done (10 lessons, 30 new words, 50 exercises, 30 types) |
| c17 | Artificial Intelligence | hedging, mixed-conditionals | done (10 lessons, 27 new words, 49 exercises, 28 types) |
| c18 | Halfway There | reporting-verbs, modals-past, mixed-conditionals, passive-advanced | done (10 lessons, 17 new words, 58 exercises, 29 types) |
| c19 | A Planet Under Pressure | articles-advanced, advanced-connectors | done (10 lessons, 35 new words, 50 exercises, 27 types) |
| c20 | Sustainable Living | causative-have-get, participle-clauses | done (10 lessons, 33 new words, 50 exercises, 32 types) |
| c21 | Cities of Tomorrow | future-continuous-perfect, comparatives-advanced | done (10 lessons, 32 new words, 50 exercises, 29 types) |
| c22 | Lifelong Learning | articles-advanced, gerund-infinitive-meaning-change | done (10 lessons, 30 new words, 50 exercises, 30 types) |
| c23 | Society Today | noun-clauses, quantifiers-advanced | done (10 lessons, 27 new words, 51 exercises, 33 types) |
| c24 | Language and Identity | relative-clauses-non-defining, be-get-used-to | done (10 lessons, 25 new words, 51 exercises, 32 types) |
| c25 | Generations | past-habits-would, wish-if-only | done (10 lessons, 25 new words, 49 exercises, 33 types) |
| c26 | Art and Culture | gradable-adjectives, participle-clauses | done (10 lessons, 38 new words, 50 exercises, 29 types) |
| c27 | The Power of Stories | future-in-the-past, narrative-tenses | done (10 lessons, 24 new words, 50 exercises, 32 types) |
| c28 | Say It Like a Native | idiomatic-expressions, phrasal-verbs-advanced | done (10 lessons, 40 new words, 51 exercises, 27 types) |
| c29 | Know Your Rights | passive-advanced, impersonal-passive | done (10 lessons, 30 new words, 51 exercises, 27 types) |
| c30 | Crime and Justice | modals-past, reporting-verbs | done (10 lessons, 31 new words, 49 exercises, 28 types) |
| c31 | Ethical Dilemmas | mixed-conditionals, third-conditional | done (10 lessons, 24 new words, 49 exercises, 29 types) |
| c32 | The Art of Argument | advanced-connectors, hedging | done (10 lessons, 31 new words, 49 exercises, 29 types) |
| c33 | Academic Writing | word-formation, noun-clauses | done (10 lessons, 34 new words, 52 exercises, 31 types) |
| c34 | A Global World | comparatives-advanced, relative-clauses-non-defining | done (10 lessons, 28 new words, 49 exercises, 30 types) |
| c35 | Final Review and Exam Practice | third-conditional, mixed-conditionals, wish-if-only, passive-advanced, impersonal-passive, causative-have-get, reporting-verbs, modals-past, participle-clauses, noun-clauses | done (10 lessons, 21 new words, 61 exercises, 34 types) |
<!-- B2-STATUS-END -->

<!-- C1-STATUS-START -->
# English (en) C1 authoring progress

All content status: `draft`. Plan: `_plan/C1-PLAN.md`. Outlines c01–c40: `_src/c1/outline-a…d.js` + `_src/c1/meta.js` → `node build.js c1 outline`
(writes `curriculum/C1.json` and `curriculum/C1/c01–c40.json`). Lesson sources: `_src/c1/cNN.js` → `cd content/en/_src && node build.js c1 cNN`.
Grammar: `_src/g/c1-1…4.js` → `node build.js grammar <id> …` (always pass ids). This table: `node c1/progress.js`.
C1 readings have a glossary and English comprehension questions, no full translation.

**Status:** 40 of 40 chapters built (400 of 400 lessons); 20 of 20 C1 grammar topics authored (16 registry topics + 4 new: hedging-boosting, phrasal-verb-nuance, relative-clauses-advanced, advanced-passive-structures).
Totals so far: 1072 new vocabulary items, 322 example sentences, 1907 exercises, 63 distinct exercise types.

| Chapter | Title | Grammar | Status |
|---|---|---|---|
| c01 | The Academic Voice | academic-style, nominalization | done (10 lessons, 35 new words, 50 exercises, 36 types) |
| c02 | Stance and Certainty | hedging-boosting, modal-nuance | done (10 lessons, 32 new words, 51 exercises, 31 types) |
| c03 | Working with Sources | relative-clauses-advanced, advanced-passive-structures | done (10 lessons, 31 new words, 50 exercises, 34 types) |
| c04 | Summarizing and Paraphrasing | nominalization, ellipsis-substitution | done (10 lessons, 28 new words, 49 exercises, 30 types) |
| c05 | Reports and Proposals | subjunctive, academic-style | done (10 lessons, 29 new words, 48 exercises, 35 types) |
| c06 | Lectures and Seminars | discourse-markers-advanced, cleft-sentences | done (10 lessons, 32 new words, 48 exercises, 30 types) |
| c07 | Putting Things in Focus | cleft-sentences, fronting-emphasis | done (10 lessons, 26 new words, 50 exercises, 30 types) |
| c08 | Rarely Have We Seen … | inversion, fronting-emphasis | done (10 lessons, 29 new words, 49 exercises, 28 types) |
| c09 | Holding a Text Together | discourse-markers-advanced, ellipsis-substitution | done (10 lessons, 32 new words, 47 exercises, 26 types) |
| c10 | Choosing Your Register | register-style, phrasal-verb-nuance | done (10 lessons, 28 new words, 46 exercises, 25 types) |
| c11 | Figures of Speech | advanced-idioms, collocations-advanced | done (10 lessons, 30 new words, 46 exercises, 26 types) |
| c12 | Phrasal Verbs Unpacked | phrasal-verb-nuance, register-style | done (10 lessons, 28 new words, 47 exercises, 36 types) |
| c13 | The Right Word | collocations-advanced, nominalization | done (10 lessons, 36 new words, 47 exercises, 26 types) |
| c14 | Not Bad at All | irony-understatement, unreal-past | done (10 lessons, 30 new words, 46 exercises, 29 types) |
| c15 | Law: Principles and Rights | subjunctive, advanced-passive-structures | done (10 lessons, 36 new words, 46 exercises, 32 types) |
| c16 | Law: In Court | advanced-conditionals, relative-clauses-advanced | done (10 lessons, 28 new words, 46 exercises, 27 types) |
| c17 | Science: How We Know | hedging-boosting, advanced-participle-clauses | done (10 lessons, 25 new words, 46 exercises, 31 types) |
| c18 | Science in Public | academic-style, modal-nuance | done (10 lessons, 26 new words, 46 exercises, 28 types) |
| c19 | Economics: Markets and Incentives | advanced-conditionals, nominalization | done (10 lessons, 35 new words, 46 exercises, 27 types) |
| c20 | Economics: Growth and Inequality | discourse-markers-advanced, inversion | done (10 lessons, 25 new words, 51 exercises, 30 types) |
| c21 | Politics: How Democracies Work | relative-clauses-advanced, register-style | done (10 lessons, 36 new words, 47 exercises, 28 types) |
| c22 | Politics: The Language of Persuasion | inversion, fronting-emphasis | done (10 lessons, 23 new words, 47 exercises, 31 types) |
| c23 | Media: News and Newsrooms | advanced-passive-structures, advanced-idioms | done (10 lessons, 28 new words, 47 exercises, 27 types) |
| c24 | Media: Opinion, Bias and Framing | hedging-boosting, irony-understatement | done (10 lessons, 19 new words, 47 exercises, 28 types) |
| c25 | Literature: Prose Fiction | advanced-participle-clauses, unreal-past | done (10 lessons, 26 new words, 47 exercises, 29 types) |
| c26 | Literature: Poetry and Drama | fronting-emphasis, advanced-idioms | done (10 lessons, 25 new words, 49 exercises, 27 types) |
| c27 | Philosophy: Thought Experiments | advanced-conditionals, unreal-past | done (10 lessons, 25 new words, 47 exercises, 31 types) |
| c28 | Mind and Behavior | modal-nuance, cleft-sentences | done (10 lessons, 27 new words, 47 exercises, 27 types) |
| c29 | Technology and Society | advanced-passive-structures, hedging-boosting | done (10 lessons, 25 new words, 47 exercises, 27 types) |
| c30 | Global Challenges | subjunctive, discourse-markers-advanced | done (10 lessons, 28 new words, 47 exercises, 28 types) |
| c31 | High-Stakes Emails | register-style, subjunctive | done (10 lessons, 20 new words, 47 exercises, 28 types) |
| c32 | Leading Meetings | ellipsis-substitution, modal-nuance | done (10 lessons, 25 new words, 48 exercises, 29 types) |
| c33 | Negotiation: Positions and Interests | advanced-conditionals, hedging-boosting | done (10 lessons, 23 new words, 47 exercises, 26 types) |
| c34 | Conflict and Mediation | unreal-past, discourse-markers-advanced | done (10 lessons, 26 new words, 47 exercises, 26 types) |
| c35 | Mediating Texts and Ideas | nominalization, ellipsis-substitution | done (10 lessons, 20 new words, 47 exercises, 25 types) |
| c36 | Presentations and Public Speaking | cleft-sentences, inversion | done (10 lessons, 21 new words, 47 exercises, 24 types) |
| c37 | The Debate Chamber | discourse-markers-advanced, irony-understatement | done (10 lessons, 20 new words, 47 exercises, 27 types) |
| c38 | Senior Careers | fronting-emphasis, collocations-advanced | done (10 lessons, 22 new words, 47 exercises, 26 types) |
| c39 | Data, Trends and Reports | nominalization, advanced-participle-clauses | done (10 lessons, 21 new words, 47 exercises, 27 types) |
| c40 | C1 Exam Practice | all C1 topics | done (10 lessons, 11 new words, 56 exercises, 25 types) |
<!-- C1-STATUS-END -->

## Spanish/French translations of this course (es, fr)

`es`/`fr` in this course come from the translation memory in `i18n/<lang>/` (see `content/i18n/README.md`), not from
the generators. After regenerating anything run `cd scripts && npx tsx content/apply-translations.ts en` and
then validate/build. Never edit `es`/`fr` directly in the lesson JSON or in `_src`.
Status: es done 2026-12-25 (35,500 of 35,500 maps; see "es translations" below), fr done 2026-12-26 (35,500 of
35,500 maps; see "fr translations" below).

## es translations (Spanish explanations for this course)

`es` comes from the translation memory `content/en/i18n/es/<part>.json` (see `content/i18n/README.md`), applied with
`cd scripts && npx tsx content/apply-translations.ts en` after every generator run (generate → apply-translations →
validate → build). Never write `es` into `_src` or directly into the lesson JSON.
The memory key is the **German** text of each map (this course has no `en` field in most maps).
Resume: `npx tsx content/extract-translations.ts en es` (counts + batches in `scratch/i18n/en/es/`), translate a batch
into `{"<key>": "<Spanish>"}`, `npx tsx content/merge-translations.ts en es <file>`, apply, validate.
The English material (words, sentences, quoted forms, English grammar labels) stays English; only the German/Turkish/
Bosnian explanations, instructions, translations and glosses are translated (European Spanish, *tú* in instructions).

<!-- ES-STATUS-START -->
Status 2026-12-25 (unique source strings):

| part | unique | done | missing |
|---|---|---|---|
| a1 | 4397 | 4397 | 0 |
| a2 | 6975 | 6975 | 0 |
| b1 | 5659 | 5659 | 0 |
| b2 | 5025 | 5025 | 0 |
| c1 | 5197 | 5197 | 0 |
| grammar | 2328 | 2328 | 0 |
| curriculum | 3693 | 3693 | 0 |
| total | 33274 | 33274 | 0 |
<!-- ES-STATUS-END -->

## fr translations (French explanations for this course)

`fr` comes from the translation memory `content/en/i18n/fr/<part>.json` (same workflow as `es`, see
`content/i18n/README.md`), applied with `cd scripts && npx tsx content/apply-translations.ts en` after every
generator run (generate → apply-translations → validate → build). Never write `fr` into `_src` or directly into the
lesson JSON. Status: draft (machine-assisted, not reviewed by a native speaker).
The memory key is the **German** text of each map (this course has no `en` field in most maps).
Resume: `npx tsx content/extract-translations.ts en fr` (counts + batches in `scratch/i18n/en/fr/`), translate a batch
into `{"<key>": "<French>"}`, `npx tsx content/merge-translations.ts en fr <file>`, apply, validate.
The English material (words, sentences, quoted forms, English grammar labels) stays English; only the German/Turkish/
Bosnian explanations, instructions, translations and glosses are translated (standard French, *vous* in instructions;
German comparisons adapted to French where natural). No strings were reused from other memories.

<!-- FR-STATUS-START -->
Status 2026-12-26 (unique source strings; 35,500 of 35,500 maps filled):

| part | unique | done | missing |
|---|---|---|---|
| a1 | 4397 | 4397 | 0 |
| a2 | 6975 | 6975 | 0 |
| b1 | 5659 | 5659 | 0 |
| b2 | 5025 | 5025 | 0 |
| c1 | 5197 | 5197 | 0 |
| grammar | 2328 | 2328 | 0 |
| curriculum | 3693 | 3693 | 0 |
| total | 33274 | 33274 | 0 |
<!-- FR-STATUS-END -->
