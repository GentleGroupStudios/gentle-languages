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
