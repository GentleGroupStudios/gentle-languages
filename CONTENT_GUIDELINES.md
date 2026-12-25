# Content Guidelines

This document is the authoring standard for all educational content in Gentle Languages.
Machine-readable rules live in [scripts/content/schema.ts](scripts/content/schema.ts) and are
enforced by `npm run content:validate` (run inside `scripts/`).

## 1. Principles

1. **Original material only.** Never copy sentences, dialogues, stories or exercise sequences from
   other apps, textbooks or websites.
2. **Natural, idiomatic, correct.** Every target-language sentence must be something a native speaker
   would actually say or write in that context.
3. **CEFR-appropriate.** Vocabulary and grammar of a lesson must not exceed its level, except for
   explicitly glossed items.
4. **Progressive and consistent.** Lessons build on previous lessons; recycle earlier vocabulary
   (`reviewVocabulary`) and avoid introducing the same word twice.
5. **Honest status.** All machine- or AI-assisted content is created with `"status": "draft"`.
   Only a human reviewer may raise it to `reviewed`, `approved` or `published` (via the admin panel,
   which records a `ContentReviewRecord`).
6. **Not a blind translation.** Each target-language curriculum is designed for that language
   (e.g. Turkish starts vowel harmony early; German introduces gender with the first nouns).
   Grammar explanations are written per instruction language and may use the learner's native
   grammar as a bridge (a Turkish speaker learning German cases can relate the dative to *-e/-a*;
   a Bosnian speaker already knows seven cases; an English speaker needs cases introduced from zero).

## 2. Languages and conventions

| Code | Language | Standard used | Notes |
|---|---|---|---|
| `en` | English | American spelling as primary | Add British spellings/wording as accepted alternatives (`colour`, `flat`). Mark regional items with `region`. |
| `de` | German | Standard German (Germany) | Note Austrian/Swiss variants with `region`. Always give gender + plural for nouns. Use `ß` correctly; never substitute `ss` in source text. |
| `tr` | Turkish | Standard Istanbul Turkish | Correct `İ/i` and `I/ı` always. Use suffix hyphen notation in grammar (`-ler/-lar`). |
| `bs` | Bosnian | Standard Bosnian, Latin script, ijekavian | `mlijeko`, `historija`, `kahva/kafa` (both accepted), `hljeb`. Note Croatian/Serbian variants as accepted alternatives only where natural. |
| `es` | Spanish | European Spanish (Castilian, es-ES) | Use *vosotros* and Spain-standard vocabulary (`ordenador`, `móvil`, `coche`, `zumo`). Latin American variants may be mentioned in `notes`/`region` or accepted as alternatives where natural. Always write accents, `ñ` and opening `¿ ¡`. Give gender + plural for nouns. |
| `fr` | French | Standard French of France (fr-FR) | Belgian, Swiss and Canadian variants (`septante/nonante`, `déjeuner/dîner/souper`, `courriel`) may be mentioned in `notes`/`region` or accepted as alternatives where natural; the taught form is the France standard. Always write accents, `ç` and `œ`; use the apostrophe for elision (`l'école`, `j'ai`). Give gender + plural for nouns (irregular plurals such as `journal → journaux`). Invented entities are labelled `(fictif/fictive)`. See `content/fr/PROGRESS.md`. |

**Spanish and French translations are optional (for now).** Every localized map must contain `en`, `de`, `tr` and
`bs` (minus the target language) — see `REQUIRED_TRANSLATION_LANGS` in `scripts/content/schema.ts`.
`es` and `fr` may be added to any map and are used when present; when missing, apps and API fall back to English.
The validator prints one summary line per course and optional language (`optional "es" translations: X of Y`,
`optional "fr" translations: X of Y`). Spanish and French course content (`content/es`, `content/fr`) must carry
en, de, tr and bs. Once the retrofit of existing content into a language is done, add it to
`REQUIRED_TRANSLATION_LANGS` (and to `Languages.RequiredTranslations` in the backend and `REQUIRED_LANGS` in the admin app).

**Retrofitting es/fr into the en/de/tr/bs courses** uses a translation memory per course
(`content/<course>/i18n/<lang>/<part>.json`, see [content/i18n/README.md](content/i18n/README.md)), never the lesson
JSON or the generator sources: generators rewrite whole files without `es`/`fr`, and
`scripts/content/apply-translations.ts` writes them back. Always run **generate → apply-translations → validate →
build**.

**Names**: keep personal names identical in all translations (Lena stays Lena) so answers stay
comparable. Prefer names that are pronounceable in all six languages.

**Formal/informal**: German *Sie/du*, Turkish *siz/sen*, Bosnian *Vi/ti*, Spanish *usted/tú* (plural *ustedes/vosotros*), French *vous/tu*. Mark `register` on sentences
and vocabulary. When the instruction language has no T/V distinction (English), mention it in
`notes` or the exercise `hint`.

## 3. File layout

```text
content/{lang}/
  curriculum/
    A1.json                 # LevelMeta: level, title, description, objectives
    A1/c01.json … c20.json  # ChapterOutline: units → lessons (titles, objectives, kind, grammarTopics)
    A2.json, A2/… B1 … C1
  lessons/a1/{lessonId}.json # LessonSource — full lesson content
  grammar/{topicId}.json     # GrammarTopic
  reading/{level}/{id}.json  # LibraryReading (reading library)
  dialogues/{level}/{id}.json# LibraryDialogue (listening library)
```

See the complete working example in [docs/examples/de](docs/examples/de).

## 4. Identifiers (stable — never rename after publishing)

| Entity | Pattern | Example |
|---|---|---|
| Chapter | `{lang}-{level}-c{NN}` | `de-a1-c01` |
| Unit | `{chapter}-u{N}` | `de-a1-c01-u1` |
| Lesson | `{chapter}-l{NN}` | `de-a1-c01-l03` |
| Vocabulary | `{lang}-v-{ascii-slug}` | `de-v-guten-morgen`, `de-v-bank-bench`, `de-v-bank-finance` |
| Grammar topic | `{lang}-g-{ascii-slug}` | `tr-g-vowel-harmony` |
| Reading | `{lang}-{level}-r-{slug}` | `bs-b1-r-pismo-prijatelju` |
| Dialogue | `{lang}-{level}-d-{slug}` | `en-a2-d-at-the-pharmacy` |

Levels in IDs are lower case. Lesson numbers run across the chapter (units do not restart numbering).

## 5. Curriculum size (planning targets per target language)

| Level | Chapters | Units/chapter | Lessons/chapter | New vocabulary per lesson |
|---|---:|---:|---:|---:|
| A1 | 20 | 2 | 8 (4 + 4) | ~5 |
| A2 | 25 | 2 | 8 (4 + 4) | ~5 |
| B1 | 30 | 2 | 10 (5 + 5) | ~5 |
| B2 | 35 | 2 | 10 (5 + 5) | ~6 |
| C1 | 40 | 2 | 10 (5 + 5) | ~6 |

**Lesson kinds** per chapter should mix: `vocabulary`, `grammar`, `dialogue`, `reading`,
`listening`, `writing`, `speaking`, `culture`, and end with a `review` lesson (the last lesson of every
chapter). Chapter tests and level assessments are generated automatically from chapter content
(see `scripts/content/build.ts`), so do not hand-author them.

## 6. Lesson source rules

Each lesson contains a meaningful mix of:

- `intro` — 1–3 sentences in each instruction language: what and why.
- `vocabulary` — new words: `t`, `pos`, translations (array: primary first, then accepted
  alternatives), `gender`/`plural` for nouns where grammatically relevant, `example`, `register`,
  `notes` for pitfalls. B1+: add `definition` (monolingual), `synonyms`, `antonyms` where useful.
- `sentences` — 5–10 example sentences using the lesson's vocabulary/grammar.
  - `translations[lang]` lists all accepted translations that keep the meaning.
  - `alt` lists other accepted target-language renderings (used when the learner translates *into*
    the target language).
  - `focus` = a word/phrase inside `t` (verbatim) that is the grammatical or lexical focus; it becomes a
    cloze gap.
  - Set `noOrder: true` if words can be reordered in many valid ways (word-order tiles would be unfair).
- `dialogue` (dialogue/listening/speaking lessons) — 4–12 lines.
- `reading` (reading lessons) — level-appropriate text with comprehension `questions`.
- `grammarNote` (grammar lessons) — short summary in each instruction language + examples; points to a
  full `GrammarTopic`.
- `exercises` — **at least 2 hand-authored exercises per lesson** that cannot be derived automatically:
  article/case selection, conjugation cloze, sentence transformation, appropriate response, scenario
  decisions, categorization, writing tasks (`open`), speaking tasks (`speak`), scripted `roleplay`.

Automatically derived (do not hand-author these): multiple-choice translation, reverse translation,
matching, flashcards, listen-and-select, listen-and-type, dictation, word ordering, typed translation,
fill-in-the-blank from `focus`, repeat-the-sentence. Quality of `vocabulary` and `sentences` therefore
directly determines exercise quality.

### Minimums by level

| Level | Sentences | Explicit exercises | Writing | Speaking |
|---|---|---|---|---|
| A1 | 5–8 short | ≥ 2 | single words/sentences | repeat / read aloud |
| A2 | 6–8 | ≥ 2 | short messages | short answers |
| B1 | 6–10 | ≥ 3 | emails, short texts (80–150 words) | describe, answer |
| B2 | 6–10 | ≥ 3 | essays/arguments (150–250 words) | discuss, present |
| C1 | 6–10 | ≥ 3 | reports, academic (250–400 words) | presentations, debate |

## 7. Exercise archetypes

All 70 exercise types (see [packages/shared-types/src/exercise-types.ts](packages/shared-types/src/exercise-types.ts))
use one of these archetypes: `choice`, `cloze`, `input`, `order`, `match`, `categorize`, `open`, `speak`,
`roleplay` (`flashcard` is generated only). The `type` must match its archetype.

`Text` fields accept either a plain string (= target-language text) or a localized object
(`{"en":…, "tr":…, "bs":…}` = instruction-language text; `"es"` and `"fr"` are optional until their retrofit).

```json
{ "archetype": "choice", "type": "article_selection",
  "question": "___ Tisch ist neu.", "options": ["Der", "Die", "Das"], "correct": 0,
  "explanation": {"en": "Tisch is masculine → der.", "tr": "Tisch eril → der.", "bs": "Tisch je muškog roda → der."} }

{ "archetype": "cloze", "type": "verb_conjugation",
  "text": "Du ___ aus Berlin.", "blanks": [{"answers": ["kommst"]}],
  "translation": {"en": "You come from Berlin.", "tr": "Sen Berlin'densin.", "bs": "Ti si iz Berlina."} }

{ "archetype": "input", "type": "sentence_transformation",
  "question": {"en": "Make it negative: Ich habe Zeit.", "tr": "Olumsuz yapın: Ich habe Zeit.", "bs": "Napravite odričnu rečenicu: Ich habe Zeit."},
  "answers": ["Ich habe keine Zeit."] }

{ "archetype": "open", "type": "short_message",
  "task": {"en": "Write a short message to a friend inviting them for coffee on Saturday.", "tr": "…", "bs": "…"},
  "minWords": 20, "maxWords": 50, "rubric": ["grammar", "vocabulary", "task"],
  "modelAnswer": "Hallo Tom, hast du am Samstag Zeit? …",
  "checklist": [{"en": "I named a day and time", "tr": "…", "bs": "…"}] }

{ "archetype": "speak", "type": "read_aloud", "text": "Ich wohne in München." }

{ "archetype": "roleplay", "type": "roleplay",
  "setup": {"en": "You order a coffee in a café.", "tr": "…", "bs": "…"},
  "turns": [
    {"speaker": "Kellner", "t": "Was möchten Sie trinken?"},
    {"speaker": "Sie", "learner": true, "t": "Einen Kaffee, bitte.", "options": ["Einen Kaffee, bitte.", "Tschüss!", "Ich bin müde."], "correct": 0}
  ] }
```

## 8. Answer acceptance

The evaluator (shared TS + C# implementation, test vectors in
`content/tests/answer-normalization.json`) normalizes Unicode (NFC), whitespace, surrounding
punctuation and case (language-aware: Turkish `İ/ı`), tolerates one typo in words of ≥ 5 letters
(reported as "almost correct"), and optionally accepts missing diacritics as "almost correct" — but
**never** when the diacritic changes the word (`schon`/`schön`, `kiz`/`kız`, `sto`/`što` are
different words, so they are rejected). Authors must therefore list *all* valid answers explicitly
rather than relying on tolerance.

## 9. Review workflow

`draft` → (content reviewer checks language, level, translation, answers) → `reviewed` →
(language lead) → `approved` → (publishing job) → `published`. Only `published` content is served to
learners in production; `draft` content is served when `Content:ServeDraft=true` (default in
development and in the current pre-release build — see DEVELOPMENT_PROGRESS.md). Every status change
is stored in `ContentReviewRecords` with reviewer and timestamp.

## 10. Workflow commands

```bash
cd scripts
npm run content:validate              # all languages, writes content/coverage.json
npm run content:validate -- --lang tr # one language
npm run content:build                 # validate + expand exercises → content/dist/*.json
npm run content:coverage              # regenerate CONTENT_COVERAGE.md
npx tsx content/apply-translations.ts  # after any generator run: write es/fr from content/<course>/i18n into the JSON
npx tsx content/extract-translations.ts de es [part]    # es/fr translation status + translator batches (scratch/, gitignored)
npx tsx content/merge-translations.ts de es <file.json> # add translated batches to the memory
npm run content:generate -- --lang de --level A2 --chapter 5   # optional AI-assisted drafting (needs ANTHROPIC_API_KEY)
```

The backend imports `content/dist` idempotently (`POST /api/admin/content/import` or
`dotnet run -- import-content`).
