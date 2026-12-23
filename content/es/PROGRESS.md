# Spanish (es) course — progress

Status: **skeleton only.** The tooling, backend, apps and UI support Spanish (`es`) as a target and instruction
language, but no Spanish course content has been authored yet. The build writes an empty `content/dist/es.json`
(0 lessons) until lessons are added.

## Conventions (binding for all es content)

- Same layout as `content/de`: `curriculum/{LEVEL}.json` + `curriculum/{LEVEL}/cNN.json`, `lessons/{level}/`,
  `grammar/`, `reading/{LEVEL}/`, `dialogues/{LEVEL}/`; generator sources under `_src/` (keep a Cyrillic guard
  in the generator, as the other languages do).
- Ids: lessons `es-{level}-cNN-lNN`, units `es-{level}-cNN-u1|u2`, chapters `es-{level}-cNN`, vocabulary `es-v-{slug}`
  (lowercase ASCII: á→a, é→e, í→i, ó→o, ú→u, ü→u, ñ→n, spaces→`-`, no article).
- Standard: **European Spanish (Castilian, es-ES)**, including *vosotros* and the Spain-standard vocabulary
  (ordenador, móvil, coche, zumo). Latin American variants may be mentioned in notes or accepted as extra answers
  where they are correct and common (e.g. *ustedes* for *vosotros* in accepted answers only if the exercise does not
  test *vosotros*).
- Spelling: always write accents and ñ, and the opening ¿ ¡ in questions and exclamations. The answer evaluator
  accepts missing accents as "almost" except for minimal pairs (año/ano, sí/si, tú/tu, él/el, más/mas, papá/papa …),
  see `packages/shared-types/src/evaluation.ts`.
- Nouns: `gender` m/f and `plural`; verbs: `forms` with at least `1sg`, `3sg` and `preterite`/`perfect` where useful.
- Every L10n map in `content/es` must contain **en, de, tr and bs** (required by the validator).
- Audio/TTS: Azure voice `es-ES-ElviraNeural`, locale `es-ES`.
