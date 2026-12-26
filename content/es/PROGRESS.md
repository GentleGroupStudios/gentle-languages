# Spanish (es) course — progress

Status: **A1–C1 drafted** (1,410 lessons, all `"status": "draft"`, awaiting native review).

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

## A1 authoring status (generator: `content/es/_src`, run `node gen.js`)

All files are `"status": "draft"` (AI-authored, awaiting native review). Chapters done:

| Chapter | Topic | Lessons | Status |
|---|---|---:|---|
| c01 | ¡Hola! | 8 | draft written |
| c02 | ¿Quién eres? | 8 | draft written |
| c03 | Países e idiomas | 8 | draft written |
| c04 | ¿Qué es esto? | 8 | draft written |
| c05 | Números y datos | 8 | draft written |
| c06 | Trabajo y estudios | 8 | draft written |
| c07 | Mi familia | 8 | draft written |
| c08 | Personas y colores | 8 | draft written |
| c09 | Comer y beber | 8 | draft written |
| c10 | De compras | 8 | draft written |
| c11 | Días y meses | 8 | draft written |
| c12 | ¿Qué hora es? | 8 | draft written |
| c13 | Mi día | 8 | draft written |
| c14 | Mi casa | 8 | draft written |
| c15 | En la ciudad | 8 | draft written |
| c16 | Viajar | 8 | draft written |
| c17 | El tiempo | 8 | draft written |
| c18 | La salud | 8 | draft written |
| c19 | Tiempo libre | 8 | draft written |
| c20 | Planes | 8 | draft written |

**A1 totals:** 160 lessons, 832 vocabulary items, 811 sentences, 36 grammar topics (`content/es/grammar`, sources in `_src/g/g1–g4.js`), 62 distinct authored exercise types (plus the types `build.ts` derives automatically). `validate.ts --lang es`: 0 errors, 0 warnings. Native review: see `REVIEW_NOTES.md`.

## A2 authoring status (generator: `content/es/_src`, chapters in `_src/a2/cNN.js`, outline in `_src/outline-a2.js`)

All files are `"status": "draft"`. Structure as in the other languages' A2: 25 chapters × 8 lessons (2 units × 4, lesson 8 = chapter review).

| Chapter | Topic | Lessons | Status |
|---|---|---:|---|
| c01 | Mi pasado reciente | 8 | draft written |
| c02 | ¿Qué hiciste ayer? | 8 | draft written |
| c03 | Viajes pasados | 8 | draft written |
| c04 | Cuando era niño | 8 | draft written |
| c05 | Contar una historia | 8 | draft written |
| c06 | En el restaurante | 8 | draft written |
| c07 | Ropa y regalos | 8 | draft written |
| c08 | Comparar | 8 | draft written |
| c09 | Cocina y recetas | 8 | draft written |
| c10 | Vivienda | 8 | draft written |
| c11 | Transporte público | 8 | draft written |
| c12 | Viajes y vacaciones | 8 | draft written |
| c13 | En el hotel | 8 | draft written |
| c14 | Al teléfono | 8 | draft written |
| c15 | En el médico | 8 | draft written |
| c16 | Consejos y bienestar | 8 | draft written |
| c17 | Estudios y formación | 8 | draft written |
| c18 | En el trabajo | 8 | draft written |
| c19 | Planes de futuro | 8 | draft written |
| c20 | Invitaciones y citas | 8 | draft written |
| c21 | Fiestas de España y América Latina | 8 | draft written |
| c22 | Medios y tecnología | 8 | draft written |
| c23 | Naturaleza y medio ambiente | 8 | draft written |
| c24 | Sentimientos y relaciones | 8 | draft written |
| c25 | Servicios y repaso | 8 | draft written |

**A2 totals:** 200 lessons, 1,004 new vocabulary items (no id clashes with A1), 1,144 new sentences, 36 A2 grammar topics (sources in `_src/g/g5–g8.js`), 66 distinct exercise types in A2 lessons. A2 lessons link 8 A1 grammar topics for review (perfect-intro, direct-object-pronouns, gustar, doler, muy-mucho, present-progressive, ir-a-infinitive, tu-usted), and A2 grammar topics cross-reference A1 topics in their related links.

**Course totals (A1 + A2):** 360 lessons, 1,836 vocabulary items, 1,955 sentences, 72 grammar topics. `validate.ts --lang es`: 0 errors, 0 warnings. Native review: see `REVIEW_NOTES.md` (sections 1–6 for A1, "## A2" for A2).

**Course totals were updated below (B1 section).**

## B1 authoring status (generator: `content/es/_src`, chapters in `_src/b1/cNN.js`, outline in `_src/outline-b1.js`)

All files are `"status": "draft"`. Structure as in the other languages' B1: 30 chapters × 10 lessons (2 units × 5, lesson 10 = chapter review). Chapter 30 is a B1 review with practice in the style of the DELE B1 (clearly marked as not an official exam paper and not endorsed by the Instituto Cervantes).

| Chapter | Topic | Lessons | Status |
|---|---|---:|---|
| c01 | Experiencias de vida | 10 | draft written |
| c02 | Biografías | 10 | draft written |
| c03 | Anécdotas y recuerdos | 10 | draft written |
| c04 | Deseos y esperanzas | 10 | draft written |
| c05 | Emociones | 10 | draft written |
| c06 | Consejos y recomendaciones | 10 | draft written |
| c07 | Opinión y duda | 10 | draft written |
| c08 | Planes y proyectos | 10 | draft written |
| c09 | Misterios y suposiciones | 10 | draft written |
| c10 | Si llueve, … | 10 | draft written |
| c11 | Si yo fuera … | 10 | draft written |
| c12 | ¿Qué te ha dicho? | 10 | draft written |
| c13 | Recados y peticiones | 10 | draft written |
| c14 | Buscar piso | 10 | draft written |
| c15 | Ciudad y campo | 10 | draft written |
| c16 | Buscar trabajo | 10 | draft written |
| c17 | La entrevista de trabajo | 10 | draft written |
| c18 | La vida en el trabajo | 10 | draft written |
| c19 | Educación y formación | 10 | draft written |
| c20 | Consumo | 10 | draft written |
| c21 | Viajes con problemas | 10 | draft written |
| c22 | Salud y bienestar | 10 | draft written |
| c23 | Cultura y ocio | 10 | draft written |
| c24 | Arte, cine y literatura | 10 | draft written |
| c25 | Medios de comunicación | 10 | draft written |
| c26 | Sociedad y convivencia | 10 | draft written |
| c27 | Historia de España y América Latina | 10 | draft written |
| c28 | Medio ambiente y ciencia | 10 | draft written |
| c29 | Tecnología y futuro | 10 | draft written |
| c30 | Repaso B1 y práctica DELE | 10 | draft written |

**B1 totals:** 300 lessons, 1,202 new vocabulary items (no id clashes with A1/A2), 1,491 new sentences, 46 B1 grammar topics (sources in `_src/g/g9–g12.js`), 68 distinct exercise types in B1 lessons, 54 readings and 28 dialogues, plus extended listening scripts, writing tasks with rubrics (informal and formal emails, opinion texts, stories, proposals) and a DELE-style practice chapter. B1 lessons link 14 A1/A2 grammar topics for review (perfecto-indefinido, narrative-connectors, opinion-verbs, future-simple, conditional-courtesy, relative-que, comparatives, verbal-periphrases, hace-desde-hace, por-para, combined-pronouns, ser-estar, superlatives, se-impersonal).

**Generator changes for B1:** `levels.js` (B1 meta), `gen.js` (`PER_CHAPTER = { A1: 8, A2: 8, B1: 10 }`, B1 level loop), `h.js` (`vb()` now throws a clear error if its `f` option is a string; `v()` accepts `def`, `syn`, `ant`). A1 and A2 output is byte-identical to before (checked with an md5 over all 479 A1/A2 curriculum, lesson and grammar files). All guards are kept (Cyrillic, non-draft status, duplicate ids, repeated sentences, crude-word list, 4-part L10n strings, focus substring, unknown review ids).

**Course totals (A1 + A2 + B1):** 660 lessons, 3,038 vocabulary items, 3,446 sentences, 118 grammar topics, 69 distinct exercise types. `validate.ts --lang es`: 0 errors, 0 warnings. `build.ts`: es 660 lessons. Native review: see `REVIEW_NOTES.md` ("## B1").

**Next after B1:** B2, see below.

## B2 authoring status (generator: `content/es/_src`, chapters in `_src/b2/cNN.js`, outline in `_src/outline-b2.js`)

All files are `"status": "draft"`. Structure as in the other languages' B2: 35 chapters × 10 lessons (2 units × 5, lesson 10 = chapter review). Chapter 35 is a B2 review with practice in the style of the DELE B2 (every lesson says it is not an official exam paper and not produced or endorsed by the Instituto Cervantes).

| Chapter | Topic | Lessons | Status |
|---|---|---:|---|
| c01 | Lo que querían que hiciéramos | 10 | draft written |
| c02 | Peticiones y reclamaciones | 10 | draft written |
| c03 | Si lo hubiera sabido … | 10 | draft written |
| c04 | Ojalá, como si … | 10 | draft written |
| c05 | Condiciones y acuerdos | 10 | draft written |
| c06 | Aunque cueste | 10 | draft written |
| c07 | Dice que dijo … | 10 | draft written |
| c08 | Noticias y bulos | 10 | draft written |
| c09 | Lugares en los que vivimos | 10 | draft written |
| c10 | El mundo laboral cambia | 10 | draft written |
| c11 | Reuniones y negociaciones | 10 | draft written |
| c12 | Presentaciones eficaces | 10 | draft written |
| c13 | Correspondencia profesional | 10 | draft written |
| c14 | Economía y empresa | 10 | draft written |
| c15 | Consumo y publicidad | 10 | draft written |
| c16 | Sociedad y convivencia | 10 | draft written |
| c17 | Migraciones | 10 | draft written |
| c18 | Generaciones | 10 | draft written |
| c19 | Ciencia e investigación | 10 | draft written |
| c20 | Tecnología e inteligencia artificial | 10 | draft written |
| c21 | Clima y medio ambiente | 10 | draft written |
| c22 | Energía y ciudades del futuro | 10 | draft written |
| c23 | Educación | 10 | draft written |
| c24 | Despistes y seguros | 10 | draft written |
| c25 | Salud pública | 10 | draft written |
| c26 | Medios y fuentes | 10 | draft written |
| c27 | Ciudadanía e instituciones | 10 | draft written |
| c28 | Arte y literatura | 10 | draft written |
| c29 | Lenguas y variedades | 10 | draft written |
| c30 | Debatir y argumentar | 10 | draft written |
| c31 | Expresiones idiomáticas | 10 | draft written |
| c32 | Cambios y transformaciones | 10 | draft written |
| c33 | El derecho en la vida diaria | 10 | draft written |
| c34 | Resolver conflictos | 10 | draft written |
| c35 | Repaso B2 y práctica DELE | 10 | draft written |

**B2 totals:** 350 lessons, 1,232 new vocabulary items (no id clashes with A1–B1; new meanings of known words have sense ids), 1,362 new sentences, 2,093 explicit exercises, 44 B2 grammar topics (sources in `_src/g/g13–g16.js`), 57 distinct exercise types in B2 lessons (69 in the whole course), 61 readings (articles, opinion columns, reports, reviews, letters) and 34 dialogues, longer listening scripts (interviews, radio programmes, debates), argumentative and formal writing with rubrics, debate and presentation speaking tasks, and a DELE B2-style practice chapter. B2 lessons link earlier grammar for review (si-real, si-hypothetical, reported-questions-orders, llevar-gerundio, conditional-courtesy, imperfecto, future-perfect, subj-doubt, subj-emotions, verbs-of-change), and the B2 grammar topics link back to A1–B1 topics through `rel`.

**B2 grammar topics (44):** imperfect subjunctive forms and uses, pluperfect subjunctive, conditional perfect, si-clauses type 3 and mixed, ojalá with all tenses, como si, sequence of tenses, concessive clauses (aunque + ind./subj., other concessives), modal and consecutive clauses, cause, purpose and time clauses (B2), subjunctive vs indicative (B2), relative clauses with prepositions, cuyo, lo cual, reported speech advanced and reporting verbs, passive and impersonal forms advanced, se involuntary, nominalisation, participle clauses, gerund (B2), emphatic structures, advanced periphrases (estar a punto de, llegar a, venir a, andar + gerundio …), verbs of change advanced, ser/estar (B2), verbs with prepositions (B2), conditional connectors, argumentative connectors, discourse and reformulation markers, punctuation, formal writing, word formation, collocations, idioms.

**Generator changes for B2:** `levels.js` (B2 meta), `gen.js` (B2 level loop, `PER_CHAPTER` B2: 10), new `outline-b2.js`, `b2/c01–c35.js`, `g/g13–g16.js`. A1–B1 output is byte-identical to before (md5 over all 856 existing A1–B1 curriculum, lesson and grammar files: 0 changed; the only new files outside `lessons/b2` and `curriculum/B2*` are the new B2 grammar topics). All guards are kept (Cyrillic, non-draft status, duplicate ids, repeated sentences, crude-word list, 4-part L10n strings, focus substring, unknown review ids, sentence-index checks for exercises).

**Course totals (A1 + A2 + B1 + B2):** 1,010 lessons, 4,270 vocabulary items, 4,808 sentences, 162 grammar topics, 69 distinct exercise types. `validate.ts --lang es`: 0 errors, 0 warnings. `build.ts`: es 1,010 lessons. Native review: see `REVIEW_NOTES.md` ("## B2").

The C1 section follows below.

## C1 authoring status (generator: `content/es/_src`, chapters in `_src/c1/cNN.js`, outline in `_src/outline-c1.js`)

All files are `"status": "draft"`. Structure as in the other languages' C1: 40 chapters × 10 lessons (2 units × 5, lesson 10 = chapter review). Chapter 40 is a C1 review with practice in the style of the DELE C1 (every lesson says it is not an official exam and not produced or endorsed by the Instituto Cervantes, and tells learners to check the official information).

| Chapter | Topic | Lessons | Status |
|---|---|---:|---|
| c01 | Matices del subjuntivo | 10 | draft written |
| c02 | Conceder con precisión | 10 | draft written |
| c03 | Escritura académica: atenuar e intensificar | 10 | draft written |
| c04 | Citar y parafrasear | 10 | draft written |
| c05 | Resumir y sintetizar | 10 | draft written |
| c06 | El informe | 10 | draft written |
| c07 | Comunicación profesional | 10 | draft written |
| c08 | Liderazgo y trabajo en equipo | 10 | draft written |
| c09 | Negociaciones complejas | 10 | draft written |
| c10 | Crisis y mediación | 10 | draft written |
| c11 | Hablar en público | 10 | draft written |
| c12 | Retórica | 10 | draft written |
| c13 | Literatura: la narrativa | 10 | draft written |
| c14 | Literatura: poesía y teatro | 10 | draft written |
| c15 | Periodismo: la noticia | 10 | draft written |
| c16 | Periodismo: crónica, reportaje y opinión | 10 | draft written |
| c17 | Filosofía: grandes preguntas | 10 | draft written |
| c18 | Filosofía: experimentos mentales | 10 | draft written |
| c19 | Psicología: percepción y sesgos | 10 | draft written |
| c20 | Psicología: conducta y hábitos | 10 | draft written |
| c21 | Economía: los mercados | 10 | draft written |
| c22 | Economía: analizar datos | 10 | draft written |
| c23 | Lenguaje jurídico y administrativo | 10 | draft written |
| c24 | Derecho y sociedad | 10 | draft written |
| c25 | Análisis cultural: tradiciones e identidades | 10 | draft written |
| c26 | Análisis cultural: cine y series | 10 | draft written |
| c27 | Divulgación científica: el universo y la vida | 10 | draft written |
| c28 | Divulgación científica: salud y medicina | 10 | draft written |
| c29 | Modismos e imágenes | 10 | draft written |
| c30 | Refranes y colocaciones | 10 | draft written |
| c31 | Matices de significado y falsos amigos | 10 | draft written |
| c32 | Humor e ironía | 10 | draft written |
| c33 | Argumentar I: estructurar y enfocar | 10 | draft written |
| c34 | Argumentar II: refutar y persuadir | 10 | draft written |
| c35 | El español coloquial | 10 | draft written |
| c36 | Precisión y cohesión | 10 | draft written |
| c37 | El español de España: variedades | 10 | draft written |
| c38 | El español de América | 10 | draft written |
| c39 | Pensamiento crítico: medios y retos globales | 10 | draft written |
| c40 | Repaso C1 y práctica DELE | 10 | draft written |

**C1 totals:** 400 lessons, 1,243 new vocabulary items (no id clashes with A1–B2; new meanings of known words have sense ids), 1,563 new sentences, 2,187 explicit exercises, 41 C1 grammar and discourse topics (sources in `_src/g/g17–g20.js`), 61 distinct exercise types in C1 lessons (69 in the whole course), 51 long readings (essays, academic and opinion texts, reports, literary-style texts, legal and administrative texts, all written for the course) and 37 dialogues, long listening scripts (lectures, debates, interviews, radio programmes), academic and formal writing with rubrics (essay, report, formal letter and email, summary and synthesis of sources), presentation, debate and mediation speaking tasks, and a DELE C1-style practice chapter (c40). The C1 grammar topics link back to A1–B2 topics through `related` (e.g. es-g-concessive-c1 → concessive-aunque, concessive-other), and review lessons revisit earlier grammar.

**C1 grammar and discourse topics (41):** el hecho de que, no es que + subj., mood shifts (C1), concessive (C1), reduplicative subjunctive, future subjunctive (recognition only: legal and fixed expressions), C1 mood review, conditional (advanced), infinitive constructions, absolute constructions; hedging, boosting, academic impersonal forms, citation and paraphrase, nominal style, ellipsis and cohesion, academic discourse markers, register shifts, politeness strategies, administrative and legal style, journalistic style; tense nuances (C1), periphrases (C1), relatives (C1), cleft sentences, word order and focus, correlatives, intensive lo, values of se, rhetorical devices, irony and understatement; idioms (C1), proverbs, collocations (C1), false friends (en/de/tr/bs), word formation (C1), colloquial markers, colloquial features (recognition, mild forms only), variation in Spain, leísmo/laísmo/loísmo, variation in Latin America.

**Generator changes for C1:** `levels.js` (C1 meta), `gen.js` (C1 level loop, `PER_CHAPTER` C1: 10), new `outline-c1.js`, `c1/c01–c40.js`, `g/g17–g20.js`. New guards in `h.js` (no output change): vocabulary `forms` must be an object, reading question types and reading genres must be ones the schema allows. A1–B2 output is byte-identical to before (md5 over all 1,286 existing A1–B2 curriculum, lesson and grammar files: 0 changed). All guards are kept (Cyrillic, non-draft status, duplicate ids, repeated sentences, crude-word list, 4-part L10n strings, focus substring, unknown review ids, sentence-index checks for exercises).

**Course totals (A1 + A2 + B1 + B2 + C1):** 1,410 lessons, 5,513 vocabulary items, 6,371 sentences, 203 grammar topics, 69 distinct exercise types. `validate.ts --lang es`: 0 errors, 0 warnings. `build.ts`: es 1,410 lessons (27,766 exercises). Native review: see `REVIEW_NOTES.md` ("## C1").

**Spanish explanations in the other courses:** the en/de/tr/bs courses get `es` from per-course translation memories (`content/<course>/i18n/es/`), applied with `scripts/content/apply-translations.ts` — see `content/i18n/README.md`.

## fr translations (French explanations for this course)

`fr` comes from the translation memory `content/es/i18n/fr/<part>.json` (same workflow as in the other courses, see
`content/i18n/README.md`), applied with `cd scripts && npx tsx content/apply-translations.ts es fr` after every
generator run (generate → apply-translations es fr → validate → build). Never write `fr` into `_src` or directly into
the lesson JSON. The source language of this memory is English (`sourceLang('es') = 'en'`); `es` itself is not a
translation target of the Spanish course. Status: draft (machine-assisted, not reviewed by a native speaker).
Resume: `npx tsx content/extract-translations.ts es fr` (counts + batches in `scratch/i18n/es/fr/`), translate a batch
into `{"<key>": "<French>"}`, `npx tsx content/merge-translations.ts es fr <file>`, apply, validate.
The Spanish material (words, sentences, forms, quoted examples, Spanish prompts) stays Spanish; only the English
explanations and glosses are translated (standard French, *vous* in instructions, *tú* → *tu* and *usted* → *vous* in
dialogue glosses; English comparisons, proverb equivalents and false-friend notes adapted to French where natural).
165 strings were reused from other courses' fr memories at extraction. Regeneration check: `node content/es/_src/gen.js`
+ `apply-translations es fr` reproduces the lesson, grammar and curriculum files byte for byte.

<!-- FR-STATUS-START -->
Status 2026-12-26 (unique source strings; 38,171 of 38,171 maps filled):

| part | unique | done | missing |
|---|---|---|---|
| a1 | 4033 | 4033 | 0 |
| a2 | 5040 | 5040 | 0 |
| b1 | 7209 | 7209 | 0 |
| b2 | 5595 | 5595 | 0 |
| c1 | 5599 | 5599 | 0 |
| grammar | 2500 | 2500 | 0 |
| curriculum | 3168 | 3168 | 0 |
| total | 33144 | 33144 | 0 |
<!-- FR-STATUS-END -->
