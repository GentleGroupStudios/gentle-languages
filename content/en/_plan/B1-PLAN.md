# English (en) B1 — chapter plan

Internal planning file. Sources: `content/en/_src/b1/cNN.js` (one module per chapter), `_src/b1/meta.js`
(level metadata), grammar topics in `_src/g/*.js` (shared with A2). Helpers: `_src/h.js`.
Build: `cd content/en/_src && node build.js b1 cNN` (one chapter), `node build.js b1 all`, `node build.js grammar`.
Validate: `cd scripts && npx tsx content/validate.ts --lang en --quiet`.

B1 assumes all A1 and A2 grammar. 30 chapters × 10 lessons (two units of five). Vocabulary ids must not repeat
A1/A2 ids; the build moves accidental repeats into `reviewVocabulary` and logs them.

Recurring cast (names identical in all languages): the A1/A2 cast plus three newcomers to the US who share the
learners' backgrounds — **Emir** (from Bosnia, nurse), **Selin** (from Türkiye, software tester), **Jonas** (from
Germany, engineer) — and their American friends/colleagues **Rachel**, **Carlos**, **Mr. Patel**, **Ms. Ortiz**.
Setting: a mid-sized US city (not named), occasionally London. All people, companies and numbers in stories are
fictional; no real statistics are quoted.

## Chapters and grammar

| Ch | Title | Theme | Main grammar (registry id, en-g-…) |
|---|---|---|---|
| c01 | Life paths | life stages, decisions, moving abroad | present-perfect-vs-past-simple |
| c02 | Busy lives | stress, routines, what you've been doing | present-perfect-continuous |
| c03 | Memories | childhood, school, firsts, nostalgia | past-perfect |
| c04 | Stories and incidents | accidents, surprises, anecdotes | narrative-tenses |
| c05 | Relationships | friendship, family, conflict, apologies | reflexive-pronouns |
| c06 | Finding a home | apartment hunting, ads, viewings, leases | relative-clauses-defining |
| c07 | Neighbors and community | building life, noise, small talk | question-tags |
| c08 | Offices and paperwork | forms, DMV, appointments, documents | indirect-questions |
| c09 | Money matters | bank, budget, bills, saving | zero-first-conditional |
| c10 | Settling in (review 1) | first year abroad; checkpoint c01–c09 | (review) |
| c11 | Looking for work | job search, skills, applications | gerunds-infinitives |
| c12 | The job interview | interviews, questions, first impressions | subject-object-questions |
| c13 | Communication at work | meetings, messages, passing on information | reported-statements |
| c14 | Problems at work | conflicts, requests, complaints at work | reported-questions-requests |
| c15 | Health care | doctor, insurance, pharmacy, advice | modals-advice-obligation |
| c16 | Healthy living | food, sleep, exercise, habits | articles-generalizations |
| c17 | Technology in everyday life | devices, apps, troubleshooting | phrasal-verbs-separable |
| c18 | Social media | online life, privacy, habits | dependent-prepositions |
| c19 | News and media | headlines, reports, how things are made | passive-present-past |
| c20 | Making sense of the world (review 2) | checkpoint c11–c19 | (review) |
| c21 | The environment | climate, waste, local action | connectors-purpose-result |
| c22 | What if? | dreams, hypothetical situations, advice | second-conditional |
| c23 | Complaints | services, refunds, polite complaints | so-such |
| c24 | Mysteries and guesses | speculation, puzzles, lost things | modals-deduction-present |
| c25 | Cultural differences | customs, politeness, stereotypes | connectors-contrast |
| c26 | Travel plans and problems | booking, delays, timetables | future-forms-review |
| c27 | Learning and education | courses, studying, lifelong learning | make-do-collocations |
| c28 | Opinions and debates | discussing, agreeing, arguing | (connectors review, argument writing) |
| c29 | Books, films and entertainment | reviews, recommendations | (relative clauses, passive, so/such review) |
| c30 | Looking back, moving on (review 3) | B1 final checkpoint | (review) |

## Lesson pattern per chapter (vary where the theme suggests it)

| L | kind | content |
|---|---|---|
| l01 | vocabulary | 7–8 new words, sentences, 4–5 exercises |
| l02 | grammar | grammarNote (main topic), 5–6 exercises |
| l03 | reading | 220–350 words, glossary, 5–6 questions, full de/tr/bs translation |
| l04 | dialogue | 10–14 lines with translations, comprehension, roleplay |
| l05 | listening | audioText-based tasks (listen_select, dictation, listen_complete, extended_listening …) |
| l06 | vocabulary / culture | word families, collocations, cultural note |
| l07 | grammar | second look at the topic (contrast, mistakes, transformation) |
| l08 | speaking | read_aloud, answer_spoken_question, guided/free conversation, presentation |
| l09 | writing | open task (email, essay, argument, story …) with modelAnswer + checklist |
| l10 | review | 0–2 new words, ≥10 reviewVocabulary ids, mixed exercises, exam-style tasks |

Vocabulary target: ~40 new items per chapter (≈1,200 for B1).

## Status

All 30 chapters (300 lessons) and all 25 B1 grammar topics are written and built (draft). Validator: 0 errors. c28–c30 introduce no new grammar module (review chapters). Image and flashcard exercise types are deliberately unused. Next step: native review of de/tr/bs strings (see REVIEW_NOTES.md).
