# French (fr) course — progress

Status: **A1 complete as draft** (160 lessons, 889 vocabulary items, 37 grammar topics, 67 exercise types; awaiting native review, see REVIEW_NOTES.md). A2–C1 not started. Target: 1,410 lessons (A1 160 · A2 200 · B1 300 · B2 350 · C1 400), the
same structure as the other five languages.

## Conventions (binding for all fr content)

- Same layout as `content/de` and `content/es`: `curriculum/{LEVEL}.json` + `curriculum/{LEVEL}/cNN.json`,
  `lessons/{level}/`, `grammar/`, `reading/{LEVEL}/`, `dialogues/{LEVEL}/`; generator sources under `_src/`
  (plain Node, fs/path only, run with `node gen.js`), modelled on `content/es/_src`.
- Ids: lessons `fr-{level}-cNN-lNN`, units `fr-{level}-cNN-u1|u2`, chapters `fr-{level}-cNN`, grammar `fr-g-{slug}`,
  vocabulary `fr-v-{slug}` (lowercase ASCII: à/â→a, ç→c, é/è/ê/ë→e, î/ï→i, ô→o, ù/û/ü→u, ÿ→y, œ→oe, æ→ae,
  apostrophes and spaces→`-`, no article; e.g. `fr-v-ecole`, `fr-v-oeuf`, `fr-v-aujourd-hui`).
- Standard: **standard French of France (fr-FR)**. Belgian, Swiss and Canadian (Québec) variants may be mentioned
  in `notes`/`region` where useful (e.g. *septante/nonante* in Belgium and Switzerland, *huitante* in parts of
  Switzerland, *déjeuner/dîner/souper* for the meals, *courriel*, *char*, *magasiner* in Québec) or accepted as extra
  answers where they are correct and common, but the taught form is always the France standard.
- Spelling: always write accents (é è ê ë à â î ï ô ù û ü ÿ), ç and the ligature œ (*œuf, sœur, cœur*). Use the
  apostrophe for elision (*l'école, j'ai, c'est, qu'il, aujourd'hui*); straight `'` and typographic `’` are both
  fine in sources and are treated as equal by the answer evaluator. Use the 1990 spelling reform only as an
  accepted alternative (*ognon* next to *oignon*), never as the taught form.
- Punctuation: French typography puts a (narrow) no-break space before `; : ! ?` and inside `« »`. Sources may use
  it; the answer evaluator ignores these spaces, punctuation, `’`/`'` and `l' école`/`l'école`, and accepts `oe`/`ae`
  for `œ`/`æ` as correct. Missing accents count as "almost" except for minimal pairs (a/à, ou/où, la/là, du/dû,
  sur/sûr, mur/mûr, des/dès, parle/parlé …), see `packages/shared-types/src/evaluation.ts`.
- Nouns: `gender` m/f and `plural` (irregular plurals such as *journal → journaux*, *œil → yeux* must be given);
  verbs: `forms` (free keys) with at least `1sg`, `3sg` and `perfect` (*passé composé* with its auxiliary, e.g. `"perfect": "il est allé"`) where useful.
- Register: *vous/tu*. Mark `register` on sentences and vocabulary. UI-style instructions in French translations use
  *vous*; dialogues may use *tu* between friends.
- Every L10n map in `content/fr` must contain **en, de, tr and bs** (required by the validator). In this course `es` is also
  written in every localized field (enforced by the generator for A1), so French is usable for Spanish speakers. French translations in the other courses are optional too and
  fall back to English (see `REQUIRED_TRANSLATION_LANGS` in `scripts/content/schema.ts`).
- Audio/TTS: Azure voice `fr-FR-DeniseNeural`, locale `fr-FR`. Device fallbacks: fr-CA, fr-BE, fr-CH.

## Content rules (owner rules, apply to every language in a French file)

- **Draft only:** every curriculum, lesson, grammar, reading and dialogue file has `"status": "draft"` until a
  native reviewer approves it. Never set `reviewed`, `approved` or `published` from a generator.
- **No invented facts:** no prices, statistics, opening hours, dates or superlatives stated as facts unless they are
  certain. Where unsure, leave them out or hedge (*l'un des …*). Chart and survey numbers are marked
  *données fictives*.
- **Fictional entities are labelled:** every invented person in readings/audio, company, shop, café, school, town,
  medium, study or event carries "(fictif)" / "(fictive)" / "(fictifs)" / "(fictives)" in the French text, and the
  equivalent label in every translation. Dialogue contexts carry "(Fictional characters.)" in all languages.
  Labels inside audio scripts are spoken by TTS, so keep them natural.
- **No vulgar or crude words in any language** (French, English, German, Turkish, Bosnian, Spanish). Colloquial
  French (C1 recognition) uses mild forms only. The generator must contain a crude-word guard list (as in
  `content/es/_src/gen.js`) and fail on a hit.
- **No Cyrillic:** the generator must contain a Cyrillic guard and fail on any Cyrillic character.
- Original material only; never copy from other courses, textbooks or apps.
- Keep personal names identical in all translations.

## Authoring status

| Level | Chapters | Lessons | Status |
|---|---:|---:|---|
| A1 | 20 / 20 | 160 / 160 | draft, awaiting native review |
| A2 | 0 / 25 | 0 / 200 | not started |
| B1 | 0 / 30 | 0 / 300 | not started |
| B2 | 0 / 35 | 0 / 350 | not started |
| C1 | 0 / 40 | 0 / 400 | not started |

## A1 authoring status (generator: `content/fr/_src`, run `node gen.js`)

Sources: `h.js` (helpers; every localized string is `en // de // tr // bs // es`, five parts, enforced: French is
usable for Spanish speakers from the start), `gen.js` (writer + guards: Cyrillic, draft-only status, duplicate vocab
ids, repeated sentences, crude-word list incl. French, 5-language L10n check, focus substring, unknown review ids,
allowed reading question types/genres), `levels.js`, `outline-a1.js` (20 chapters x 8 lessons, done),
`c01.js` … `c20.js` (one file per chapter, same compact format as `content/es/_src`), `g/g1.js` … `g/g4.js`
(37 A1 grammar topics: g1 = topics of c01–c05, g2 = c06–c10, g3 = c11–c15, g4 = c16–c20).
`node gen.js` prints which lessons and grammar topics are still missing. Typography: write `" ?"`, `" !"`, `" :"`
with a normal space in sources; `fx()` turns it into a no-break space (word tiles keep the sign on the word).
Dialogue contexts get "(Fictional characters.)" in all five languages automatically (`dl()`).

Chapters written (update after each): c01–c20 ✔ (160 lessons, 889 vocab, 630 sentences). A1 done.
Grammar sources: g1 ✔ (16 topics) g2 ✔ (9 topics) g3 ✔ (7 topics) g4 ✔ (5 topics) = 37 · REVIEW_NOTES.md (A1 section) ✔.
Checks (last run): node gen.js ok · scripts validate.ts 0 errors (only the 2 old tr warnings) · build.ts fr 160 lessons · no Cyrillic in content/fr.

Reviewer questions go into `content/fr/REVIEW_NOTES.md`.

## A2 authoring status (in progress)

Sources: `outline-a2.js` (25 chapters x 8 lessons, done), `a2/c01.js` … `a2/c25.js` (same compact format as A1, `require('../h')`),
grammar in `g/g5.js` … (A2 topics, `level: 'A2'`). `gen.js` runs `genLevel('a2', _src/a2)`; `levels.js` has the A2 entry.
A1 output must stay byte-identical (md5 of lessons/a1 + the 37 A1 grammar files + curriculum/A1 checked).
Planned A2 grammar ids (39): passe-compose-avoir irregular-participles deja-pas-encore passe-compose-etre venir-de
pronominal-passe-compose narrative-connectors imparfait imparfait-passe-compose indirect-object-pronouns pronoun-en
direct-object-pronouns demonstrative-pronouns comparatives superlatives quantity-expressions imperative-pronouns pronoun-y
possessive-pronouns negation-advanced indefinite-words depuis-il-y-a-pendant conditional-politeness etre-en-train-de il-faut
advice-devrais relative-qui-que relative-ou verbs-prepositions-infinitive futur-simple futur-irregular stressed-pronouns
si-present-futur tout adverbs-ment impersonal-expressions reciprocal-verbs opinion-expressions past-tenses-review.

A2 chapters written (update after each): none yet.
A2 grammar written: none yet.
