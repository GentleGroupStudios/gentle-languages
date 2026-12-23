# English (en) C1 — chapter plan

Internal planning file. Sources: `content/en/_src/c1/outline-a…d.js` (compact outline → `curriculum/C1/c01–c40.json`),
`_src/c1/meta.js` (→ `curriculum/C1.json`), `_src/c1/cNN.js` (lesson content, one module per chapter) and
`_src/g/c1-*.js` (C1 grammar topics). Helpers: `_src/h.js` (unchanged).

Build (from `content/en/_src`):
- `node build.js c1 outline` → curriculum/C1.json + curriculum/C1/c01–c40.json
- `node build.js c1 cNN` / `node build.js c1 all` → lessons/c1/en-c1-cNN-lMM.json (the outline is read from curriculum/C1/cNN.json)
- `node build.js grammar <id> ...` → grammar/en-g-<id>.json (always pass ids, so A1–B2 grammar files are not rewritten)

Validate: `cd scripts && npx tsx content/validate.ts --lang en`.

C1 assumes all A1–B2 grammar and vocabulary. 40 chapters × 10 lessons (two units of five). Vocabulary ids must not
repeat A1–B2 ids; the build moves accidental repeats into `reviewVocabulary` and logs them. A2–B2 output is never
touched by the C1 mode.

## Cast and setting
The B1/B2 cast is now a little older and more senior: **Emir** (from Bosnia, now a charge nurse doing a part-time
master's degree), **Selin** (from Türkiye, QA lead), **Jonas** (from Germany, project engineer), plus **Dr. Grace Allen**
(lecturer at the fictional Westbrook University), **Rachel** (journalist), **Carlos** (negotiator at a logistics firm),
**Ms. Ortiz** (lawyer) and new characters per chapter. Every company, study, publication, survey, court case and
person in texts is fictional unless the text says otherwise; fictional texts say so in the English text itself
("This is a fictional example.") and in the de/tr/bs intro. No invented statistics, prices, dates, laws or
quotations are presented as real. Real facts used are listed in REVIEW_NOTES.md (C1 section).

## C1-specific conventions
- **Readings:** 450–700 words, abstract or specialist topics, implicit meaning; glossary (≥6 items, de/tr/bs) and
  ≥5 English comprehension questions (inference questions included); no full parallel translation.
- **Listening:** longer lectures, interviews, debates and meetings in `audioText` (250–450 words), with
  extended_listening, speaker_intention, listen_complete, dictation, listen_match, listen_type tasks.
- **Dialogues:** 10–14 lines with de/tr/bs translations per line, often negotiation, mediation, seminar or meeting talk.
- **Production:** every chapter has at least one demanding open task (argumentative essay, report, proposal,
  summary, review, formal letter, mediation text) of 220–320 words with `modelAnswer` and checklist, plus speaking tasks
  (presentation, debate, interactive conversation) with model answers.
- **Mediation (CEFR):** summarising for a third party, relaying a text in a different register, explaining data,
  and acting as a go-between in conflict (c04, c34, c35, c39, c40 especially).
- **Density** (as in B2): about 3 new words per lesson (≈27–30 per chapter, ≥1,000 over the level), 4–8 explicit
  exercises per lesson, ≥55 distinct exercise types over the level.
- **Registers:** formal/neutral/informal/colloquial/literary/technical marked on vocabulary; Latinate vs phrasal
  verbs taught explicitly.
- AmE is primary; BrE variants in `alt`, vocabulary `notes` and `region` (e.g. summarize/summarise, program/programme).

## Grammar (registry ids en-g-…)
Registry C1 topics (16): inversion, cleft-sentences, advanced-conditionals, subjunctive, unreal-past, nominalization,
ellipsis-substitution, fronting-emphasis, discourse-markers-advanced, register-style, advanced-idioms, modal-nuance,
collocations-advanced, irony-understatement, academic-style, advanced-participle-clauses;
**new for C1 (4):** hedging-boosting, phrasal-verb-nuance, relative-clauses-advanced, advanced-passive-structures.

## Chapters

| Ch | Title | Theme | Main grammar |
|---|---|---|---|
| c01 | The Academic Voice | academic writing, structure | academic-style, nominalization |
| c02 | Stance and Certainty | hedging and boosting claims | hedging-boosting, modal-nuance |
| c03 | Working with Sources | citing, reporting research, plagiarism | relative-clauses-advanced, advanced-passive-structures |
| c04 | Summarizing and Paraphrasing | condensing texts, mediation | nominalization, ellipsis-substitution |
| c05 | Reports and Proposals | formal reports, recommendations | subjunctive, academic-style |
| c06 | Lectures and Seminars | note-taking, seminar discussion | discourse-markers-advanced, cleft-sentences |
| c07 | Putting Things in Focus | emphasis in speech and writing | cleft-sentences, fronting-emphasis |
| c08 | Rarely Have We Seen … | inversion, formal rhetoric | inversion, fronting-emphasis |
| c09 | Holding a Text Together | cohesion and coherence | discourse-markers-advanced, ellipsis-substitution |
| c10 | Choosing Your Register | formal vs informal, tone | register-style, phrasal-verb-nuance |
| c11 | Figures of Speech | idioms, metaphor, imagery | advanced-idioms, collocations-advanced |
| c12 | Phrasal Verbs Unpacked | particles and meaning | phrasal-verb-nuance, register-style |
| c13 | The Right Word | collocation and precision | collocations-advanced, nominalization |
| c14 | Not Bad at All | irony, understatement, humor | irony-understatement, unreal-past |
| c15 | Law: Principles and Rights | rule of law, rights, legislation | subjunctive, advanced-passive-structures |
| c16 | Law: In Court | trials, evidence, judgments | advanced-conditionals, relative-clauses-advanced |
| c17 | Science: How We Know | method, evidence, uncertainty | hedging-boosting, advanced-participle-clauses |
| c18 | Science in Public | science communication, controversy | academic-style, modal-nuance |
| c19 | Economics: Markets and Incentives | supply, demand, behavior | advanced-conditionals, nominalization |
| c20 | Economics: Growth and Inequality | policy debates (neutral) | discourse-markers-advanced, inversion |
| c21 | Politics: How Democracies Work | institutions, elections (neutral) | relative-clauses-advanced, register-style |
| c22 | Politics: The Language of Persuasion | speeches, rhetoric | inversion, fronting-emphasis |
| c23 | Media: News and Newsrooms | journalism, sourcing | advanced-passive-structures, advanced-idioms |
| c24 | Media: Opinion, Bias and Framing | framing, editorials | hedging-boosting, irony-understatement |
| c25 | Literature: Prose Fiction | narrative technique | advanced-participle-clauses, unreal-past |
| c26 | Literature: Poetry and Drama | imagery, sound, staging | fronting-emphasis, advanced-idioms |
| c27 | Philosophy: Thought Experiments | ethics, logic | advanced-conditionals, unreal-past |
| c28 | Mind and Behavior | psychology, biases | modal-nuance, cleft-sentences |
| c29 | Technology and Society | AI, data, automation | advanced-passive-structures, hedging-boosting |
| c30 | Global Challenges | migration, health, climate policy | subjunctive, discourse-markers-advanced |
| c31 | High-Stakes Emails | sensitive professional writing | register-style, subjunctive |
| c32 | Leading Meetings | facilitation, decisions | ellipsis-substitution, modal-nuance |
| c33 | Negotiation: Positions and Interests | complex negotiation | advanced-conditionals, hedging-boosting |
| c34 | Conflict and Mediation | workplace conflict, mediation | unreal-past, discourse-markers-advanced |
| c35 | Mediating Texts and Ideas | relaying, explaining, translating gist | nominalization, ellipsis-substitution |
| c36 | Presentations and Public Speaking | talks, Q&A | cleft-sentences, inversion |
| c37 | The Debate Chamber | formal debate | discourse-markers-advanced, irony-understatement |
| c38 | Senior Careers | applications, interviews, appraisal | fronting-emphasis, collocations-advanced |
| c39 | Data, Trends and Reports | describing data, executive summaries | nominalization, advanced-participle-clauses |
| c40 | C1 Exam Practice | exam-style tasks across all skills | all C1 topics |

## Lesson pattern
Two units of five lessons; kinds vary per chapter (see curriculum files). Typical:
vocabulary, reading, grammar, listening, grammar / dialogue or speaking, vocabulary, culture, writing, review.

| kind | content |
|---|---|
| vocabulary | 4–5 new words, 2–3 sentences, 5–6 exercises |
| grammar | grammarNote with examples, 2–3 words, 2–3 sentences, 5–6 exercises |
| reading | 450–700-word text, glossary, 5–7 English questions, 3–4 exercises |
| listening | long audioText tasks (lecture, interview, panel) |
| dialogue | 10–14 lines with translations, comprehension, completion, roleplay |
| culture | culturalNote (de/tr/bs), 2–3 sentences, 4 exercises incl. a spoken or open answer |
| writing | analysis of a model + one open C1 task (220–320 words) with modelAnswer and checklist |
| speaking | read_aloud / presentation / interactive_conversation / free_conversation |
| review | ≥10 reviewVocabulary ids, long_reading or listening, mixed grammar, translation, summary |

c20 l10 and c40 l10 are `checkpoint` lessons.
