# English (en) course — authoring conventions

Internal planning file for the `en` target-language course. Read together with
`CONTENT_GUIDELINES.md`, `scripts/content/schema.ts` and `docs/examples/de/`.

## Languages
- Target: English. **American spelling primary** (color, center, apartment, check, mom, cell phone).
  British variants go into `alt` (sentences) or vocabulary `notes`, plus `region` where an item is regional.
- Instruction languages (required in every localized object): **de, tr, bs**. `en` is optional in
  localized objects; we add it to curriculum titles and objectives (recommended), not to lesson-level `translations`.
- German: correct ä/ö/ü/ß, noun capitalization. English "you" → give **both du and Sie** renderings in
  sentence `translations.de` where the context allows both (first entry = most natural one).
- Turkish: standard Istanbul Turkish, correct İ/ı, ğ, ş, ç, ö, ü. Give **sen and siz** variants where "you" allows both.
- Bosnian: standard Bosnian ijekavian, Latin script (mlijeko, hljeb, historija, uvijek, vrijeme, sedmica, kahva/kafa).
  Give **ti and Vi** variants where "you" allows both. Never use ekavian forms.
- Names identical in all languages. Main cast: Anna, Tom, Sara, Ben, Emma, David, Mia, Adam, Nina, Mark,
  Lisa, Sam, Lucy, Jack, Mr. Brown, Ms. Clark, Dr. Lee. Settings: mostly a US city, occasionally London.

## IDs
- Chapter `en-a1-c01`, unit `en-a1-c01-u1`, lesson `en-a1-c01-l01` (two-digit lesson number across chapter).
- Vocabulary `en-v-{ascii-slug}` (unique across the whole course; disambiguate homonyms: `en-v-right-correct`, `en-v-right-direction`).
- Grammar topics: ONLY ids from `content/en/_plan/grammar-registry.json`.
- Reading `en-{level}-r-{slug}`, dialogue `en-{level}-d-{slug}` (level lower case).

## Answer acceptance (English target)
- Sentence `alt` must contain contraction/expansion variants (I'm / I am, don't / do not, it's / it is,
  what's / what is) and British variants where relevant (on the weekend / at the weekend, apartment / flat).
- `translations` arrays: every common accepted rendering with the same meaning; never a wrong one.
- `focus` must occur verbatim in `t`.
- Explicit exercise answers (cloze `answers`, input `answers`) must also list contraction variants.

## Vocabulary items
- `t` = display form; nouns: `plural` when not just +s or when useful (always for irregulars);
  verbs: `forms` like {"3sg":"goes","past":"went","pp":"gone","ing":"going"} when useful.
- `ipa` = General American, broad transcription between slashes, no length marks, only where confident.
  Style: `/ˈwɑtɚ/` (water), `/ˈhæpi/`, `/ˈkɑfi/`, `/bɝd/` (bird), `/ɡoʊ/`, `/θɔt/`. Symbols: ɚ (unstressed
  r-colored), ɝ (stressed), ɑ (hot), ɔ (thought, where GA keeps it), oʊ, eɪ, aɪ, aʊ, ɔɪ, ʊ, u, i, ɪ, ɛ, æ, ʌ, ə;
  flapped t is written t. Multi-word phrases: IPA optional.
- `notes` (de/tr/bs) for L1-specific pitfalls (false friends: DE "become"≠bekommen, "chef"≠Chef; BS "magazine"≠magacin; TR no articles, etc.).
- `example` with de/tr/bs translations.
- `register` and `topic` set.

## Lessons
- `"status": "draft"`, `"version": 1`.
- A1: ~5 new vocabulary items (4–7), 5–8 short sentences, ≥2 explicit exercises (aim 3–4), plus
  dialogue (dialogue/listening/speaking lessons), reading (reading lessons), grammarNote (grammar lessons,
  `topicId` from the registry), writing (`open`) tasks in writing lessons, `speak` tasks in speaking lessons.
- Review lessons (last lesson of each chapter): 0–3 new words, `reviewVocabulary` with ≥10 ids from the chapter,
  5–8 sentences recombining the chapter's material, ≥4 mixed explicit exercises.
- Exercises must be hand-authored and meaningful (not derivable from vocab/sentences automatically):
  article_selection, verb_conjugation (cloze), sentence_transformation, appropriate_response,
  scenario_decision, word_categorization, correct_sentence_selection, grammar_correction, roleplay, read_aloud,
  short_message/open_question, dialogue_completion, etc. `type` must match `archetype`
  (see packages/shared-types/src/exercise-types.ts).
- Exercise `explanation`/`question` (instruction text) as localized objects {de,tr,bs}; English text as plain string.

## Validation
`cd scripts && npx tsx content/validate.ts --lang en --quiet` — 0 errors required.
