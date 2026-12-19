# English (en) B2 — chapter plan

Internal planning file. Sources: `content/en/_src/b2/cNN.js` (lesson content, one module per chapter) and
`_src/b2/outline-*.js` (compact outline for c08–c35 → `curriculum/B2/c08–c35.json`). The outlines of c01–c07
(`curriculum/B2/c01–c07.json`) existed before and are kept unchanged; the build reads every B2 outline from
`curriculum/B2/cNN.json` and only adds lesson content. Grammar topics: `_src/g/*.js` (shared with A2/B1).
Helpers: `_src/h.js`.

Build (from `content/en/_src`):
- `node build.js b2 outline` → curriculum/B2/c08–c35.json (never touches c01–c07)
- `node build.js b2 cNN` / `node build.js b2 all` → lessons/b2/en-b2-cNN-lMM.json
- `node build.js grammar <id> ...` → grammar/en-g-<id>.json (always pass ids, so A1–B1 grammar files are not rewritten)

Validate: `cd scripts && npx tsx content/validate.ts --lang en`.

B2 assumes all A1–B1 grammar. 35 chapters × 10 lessons (two units of five). Vocabulary ids must not repeat
A1–B1 ids; the build moves accidental repeats into `reviewVocabulary` and logs them.

## Cast and setting
The B1 cast continues: **Emir** (from Bosnia, nurse), **Selin** (from Türkiye, software tester), **Jonas** (from
Germany, engineer), their colleagues and friends **Rachel**, **Carlos**, **Mr. Patel**, **Ms. Ortiz**, plus the A1/A2
cast (Anna, Tom, Lisa, Mark, Dr. Lee …). Mostly a mid-sized US city, sometimes London. Every company, study,
publication, survey and person in texts is fictional unless the text says otherwise; fictional texts say so in the
English text itself ("This is a fictional example." / "…is a fictional company.") and in the de/tr/bs intro.
No invented statistics, prices, dates, laws or quotations are presented as real. The few real facts used are
listed in REVIEW_NOTES.md (B2 section).

## B2-specific conventions
- **Readings:** 300–500 words, glossary (≥5 items, de/tr/bs) and ≥5 English comprehension questions;
  no full parallel translation (the build rejects `translation` in B2 readings).
- **Dialogues:** 9–14 lines with de/tr/bs translations per line.
- **Production:** every chapter has at least one demanding open task (essay, argument, formal email, report,
  summary, review, story) with `modelAnswer` and checklist, plus speaking tasks (presentation, debate,
  spoken answers) with model answers.
- **Registers:** formal vs informal alternatives are taught explicitly (emails, hedging, phrasal vs Latinate verbs).
- **Density** (as in B1): about 3 new words per lesson (≈30 per chapter), 4–8 explicit exercises per lesson,
  ≥50 distinct exercise types over the level.
- AmE is primary; BrE variants in `alt`, vocabulary `notes` and `region`.

## Grammar (registry ids en-g-…; five topics were added to the registry for B2)
Registry B2 topics: third-conditional, mixed-conditionals, wish-if-only, passive-advanced, impersonal-passive,
causative-have-get, reporting-verbs, relative-clauses-non-defining, participle-clauses, modals-past,
future-continuous-perfect, be-get-used-to, gerund-infinitive-meaning-change, phrasal-verbs-advanced,
advanced-connectors, idiomatic-expressions, hedging, past-habits-would, articles-advanced, noun-clauses;
**new:** word-formation, comparatives-advanced, quantifiers-advanced, future-in-the-past, gradable-adjectives.

## Chapters

| Ch | Title | Theme | Main grammar |
|---|---|---|---|
| c01 | New Beginnings | adapting to change | be-get-used-to, present-perfect-continuous |
| c02 | Then and Now | memories, past habits | past-habits-would, be-get-used-to |
| c03 | Running a Meeting | meetings | indirect-questions, hedging |
| c04 | Negotiating a Deal | negotiation | advanced-connectors, zero-first-conditional |
| c05 | Giving a Presentation | presentations, charts | noun-clauses, future-continuous-perfect |
| c06 | Writing Professional Emails | formal emails | passive-advanced, relative-clauses-non-defining |
| c07 | Turning Points | decisions, regrets | third-conditional, wish-if-only |
| c08 | Breaking News | news media, headlines | reporting-verbs, impersonal-passive |
| c09 | Fact or Fake? | misinformation, checking sources | modals-past, impersonal-passive |
| c10 | The Changing Workplace | remote/hybrid work, workload | gerund-infinitive-meaning-change, phrasal-verbs-advanced |
| c11 | Career Moves | career change, interviews, cover letters | future-in-the-past, word-formation |
| c12 | Money Talks | personal finance, the economy | quantifiers-advanced, comparatives-advanced |
| c13 | Buy Now, Think Later | advertising, consumer rights | gradable-adjectives, causative-have-get |
| c14 | Science and Discovery | the scientific method, research | passive-advanced, participle-clauses |
| c15 | Health Matters | wellbeing, health systems | modals-past, quantifiers-advanced |
| c16 | Living Online | privacy, digital life | mixed-conditionals, future-continuous-perfect |
| c17 | Artificial Intelligence | AI, automation, ethics | hedging, mixed-conditionals |
| c18 | Halfway There | review c08–c17 + checkpoint | reporting-verbs, modals-past, mixed-conditionals, passive |
| c19 | A Planet Under Pressure | climate change | articles-advanced, advanced-connectors |
| c20 | Sustainable Living | repair, energy, fashion | causative-have-get, participle-clauses |
| c21 | Cities of Tomorrow | urban life, housing | future-continuous-perfect, comparatives-advanced |
| c22 | Lifelong Learning | education systems | articles-advanced, gerund-infinitive-meaning-change |
| c23 | Society Today | social issues, volunteering | noun-clauses, quantifiers-advanced |
| c24 | Language and Identity | bilingualism, accents, belonging | relative-clauses-non-defining, be-get-used-to |
| c25 | Generations | generation gap, family roles | past-habits-would, wish-if-only |
| c26 | Art and Culture | exhibitions, performance | gradable-adjectives, participle-clauses |
| c27 | The Power of Stories | literature, storytelling | future-in-the-past, narrative-tenses (B1 review) |
| c28 | Say It Like a Native | idioms, figurative language | idiomatic-expressions, phrasal-verbs-advanced |
| c29 | Know Your Rights | law in everyday life | passive-advanced, impersonal-passive |
| c30 | Crime and Justice | crime, courts, punishment | modals-past, reporting-verbs |
| c31 | Ethical Dilemmas | ethics, whistleblowing, honesty | mixed-conditionals, third-conditional |
| c32 | The Art of Argument | claims, evidence, fallacies, debate | advanced-connectors, hedging |
| c33 | Academic Writing | essays, lectures, sources | word-formation, noun-clauses |
| c34 | A Global World | globalization, tourism, trade | comparatives-advanced, relative-clauses-non-defining |
| c35 | Final Review and Exam Practice | B2 exam-style tasks | all B2 topics |

## Lesson pattern
Two units of five lessons. Typical kinds: vocabulary, reading, grammar, listening, grammar / dialogue,
vocabulary or speaking, culture, writing, review (varied per chapter, see curriculum files).

| kind | content |
|---|---|
| vocabulary | 5–6 new words, 3 sentences, 5–6 exercises |
| grammar | grammarNote with examples, 2–4 words, 3 sentences, 5–6 exercises |
| reading | 300–500-word text, glossary, 5–6 English questions, 3–4 exercises |
| listening | audioText tasks (extended_listening, listen_select, listen_complete, dictation, speaker_intention, listen_match …) |
| dialogue | 9–14 lines with translations, comprehension, completion, roleplay |
| culture | culturalNote (de/tr/bs), 3 sentences, 4 exercises incl. an open question |
| writing | model text and structure tasks + one open B2 task (150–250 words) with modelAnswer and checklist |
| speaking | read_aloud / repeat / answer_spoken_question / presentation / interactive_conversation |
| review | ≥10 reviewVocabulary ids, long_reading or listening, mixed grammar, translation, summary |

c18 l09 and c35 l10 are `checkpoint` lessons.
