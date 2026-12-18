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
- `validate.ts --lang en`: 0 errors. The only warnings are 13 B2 grammar topics that the existing B2 curriculum references but that aren't authored yet.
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
| c09 | Work and careers | 8/8 | for-since (grammar file PENDING) | 44 | draft, validates |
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

- 25 chapters, 200 lessons, 1,083 new vocabulary items (unique ids, none redefining A1), ~1,190 exercises using 59 exercise types.
- Grammar: 26 of 27 A2 registry topics authored. **Open:** `en-g-for-since` (c09) is not written yet. Its worker was still running when this run stopped; c09 lessons already reference it.
- `validate.ts --lang en`: 0 errors. Warnings are en-g-for-since (pending) plus B1/B2 topics that are not authored.
- Not used: flashcards (the schema has no flashcard exercise), image_to_word/word_to_image (no image assets), essay/argument (B1+).
- Everything is `status: "draft"` and needs native/teacher review.
