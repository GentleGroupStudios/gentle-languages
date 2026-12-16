# Brief for everyone authoring German (de) content

Repository root: `c:\Users\TurkesMedin\repos\GentleGroup\gentle-languages` (Windows; Bash = Git Bash;
Node 22; no Python). Learners study German with **English, Turkish or Bosnian** as instruction
language. You are an expert German teacher, fluent in English, Turkish and standard Bosnian.

## Read first
1. `CONTENT_GUIDELINES.md` — authoring standard (follow exactly).
2. `scripts/content/schema.ts` — zod schema, source of truth for JSON shape.
3. `packages/shared-types/src/exercise-types.ts` — valid exercise `type` → archetype pairs.
4. `docs/examples/de/` — a valid split curriculum + lesson.
5. `content/de/PROGRESS.md` — conventions (section 1) and the master syllabus (section 2).

## Hard rules
- Write ONLY inside `content/de/` and only the files your task assigns. Other agents are writing
  other German files in parallel, and other languages/app code are owned by other teams. Never edit
  schema/validator/app code. If you hit a schema/validator limitation, describe it in your final
  report (the coordinator records it in PROGRESS.md) — do not edit PROGRESS.md yourself.
- Write files with the Write tool (UTF-8, no BOM). JSON must be valid (escape `"` inside strings).
  For bulky structured data you may write a Node generator script in YOUR scratchpad (never in the
  repo) that emits JSON from compact tables you author — but every piece of text must be your own
  deliberate authoring, never templated filler ("Lesson 3 about X").
- Every L10n object (`title`, `objectives[]`, `description`, `intro`, `explanation`, `task`, …) must
  contain **en, tr, bs** (de optional). Translation arrays (`translations` in vocab/sentences) are
  `{ "en": [...], "tr": [...], "bs": [...] }`: primary first, then every common accepted rendering
  with the same meaning (contractions "I'm", Mr/Mr., British variants, Turkish with/without
  copula suffix, Bosnian kafa/kahva, veče/večer…). Never list a wrong one.
- All four languages correct, natural, idiomatic. Turkish: correct İ/ı, ğ, ş, ç, ö, ü; suffix
  notation `-ler/-lar`. Bosnian: standard ijekavian (mlijeko, hljeb, historija, vrijeme, dijete),
  Latin script, correct č/ć/dž/đ/š/ž. German: Standard German (Germany), correct ß, gender+plural for
  all nouns.
- Personal names identical in all translations; mark register (du = informal, Sie = formal).
- `"status": "draft"` on every lesson / grammar topic / reading / dialogue. Never anything else.
- Original content only (never copy textbooks/apps/websites). No thin filler. If you cannot finish
  with quality, stop at a clean boundary and report exactly what is done.
- Exercise `type` must match its archetype (e.g. `article_selection`/`case_selection`/
  `appropriate_response`/`scenario_decision`/`correct_sentence_selection`/`tense_selection` →
  choice; `verb_conjugation`/`fill_blank`/`multiple_blanks`/`affix_exercise` → cloze;
  `sentence_transformation`/`grammar_correction`/`translate_sentence`/`complete_sentence`/
  `write_word` → input; `word_ordering`/`sentence_ordering` → order; `word_matching` → match;
  `word_categorization` → categorize; `short_message`/`open_question`/`description`/`informal_email`/
  `formal_email`/`essay`/`argument`/`story`/`summarization`/`text_correction` → open;
  `read_aloud`/`repeat_sentence`/`answer_spoken_question`/`pronunciation`/`describe_image`/
  `presentation` → speak; `roleplay`/`guided_conversation` → roleplay).
- Cloze: number of `___` in `text` must equal `blanks.length`; if a blank has `options`, at least one
  answer must be among them. Choice: no duplicate options, `correct` in range.
- `Text` fields: plain string = German text; object = localized instruction text (en/tr/bs).

## Validate
`cd /c/Users/TurkesMedin/repos/GentleGroup/gentle-languages/scripts && npx tsx content/validate.ts --lang de --quiet`
(shows errors only). Fix every ERROR in YOUR files. Errors in files you did not write belong to
parallel agents — ignore them. Warnings "Grammar topic … referenced but not authored" are expected.
To see warnings for your files, run without `--quiet` and grep for your paths.

## Final report
Return: list of files written, exact counts, validator status for your files, any open problems or
schema issues. Be precise and honest.
