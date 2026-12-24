# French (fr) course — progress

Status: **A1 complete as draft** (160 lessons, 889 vocabulary items, 37 grammar topics, 67 exercise types). **A2 complete as draft** (200 lessons in 25 chapters, 1,054 new vocabulary items, 986 sentences, 39 grammar topics, 28 dialogues, 21 readings, 68 exercise types in total). Both await native review, see REVIEW_NOTES.md. B1–C1 not started. Target: 1,410 lessons (A1 160 · A2 200 · B1 300 · B2 350 · C1 400), the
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

Chapters written (update after each): c01–c21 ✔ (160 lessons, 889 vocab, 630 sentences). A1 done.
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

A2 chapters written (update after each): c01–c30 ✔ (200 lessons) (gen.js: CRUDE_ALLOW added for "pique-nique" false positive).
A2 grammar written: g5.js ✔ (8 topics, c01–c04), g6.js ✔ (imparfait-passe-compose, indirect-object-pronouns, pronoun-en, direct-object-pronouns, demonstrative-pronouns), g7.js ✔ (comparatives, superlatives, quantity-expressions, imperative-pronouns), g8.js ✔ (pronoun-y, possessive-pronouns, negation-advanced, indefinite-words, depuis-il-y-a-pendant, conditional-politeness). g9.js ✔ (etre-en-train-de, il-faut, advice-devrais, relative-qui-que, relative-ou, verbs-prepositions-infinitive). g10.js ✔ (futur-simple, futur-irregular, stressed-pronouns, si-present-futur, tout, adverbs-ment, impersonal-expressions, reciprocal-verbs, opinion-expressions, past-tenses-review). **A2 done**: gen ok, validate 0 errors / 0 fr warnings, build fr 360 lessons, A1 md5 unchanged.
gen.js also checks now that each exercise type uses the archetype required by packages/shared-types/src/exercise-types.ts (same rule as validate.ts; A1 output unchanged).

## B1 authoring status (done, draft)

Sources: `outline-b1.js` (30 chapters x 10 lessons, 2 units x 5, lesson 10 = review; done), `b1/c01.js` … `b1/c30.js` (same compact
format as A2, `require('../h')`), B1 grammar in `g/g11.js` … (`level: 'B1'`). `levels.js` has the B1 entry; `gen.js` runs `genLevel('b1', _src/b1)`.
A1 and A2 output must stay byte-identical (md5 of lessons/a1, lessons/a2, the 76 A1/A2 grammar files and curriculum/A1, A2 checked).
Target: ~1,200 new words (~40 per chapter), reuse A1/A2 ids via `r:`. Planned B1 grammar ids (49), by chapter:
c01 plus-que-parfait temporal-connectors · c02 infinitif-passe participle-agreement-avoir · c03 quand-futur futur-anterieur ·
c04 subjonctif-present subjonctif-wishes · c05 subjonctif-irregular subjonctif-necessity · c06 subjonctif-emotions subjonctif-infinitif ·
c07 subjonctif-doubt · c08 conditionnel-present si-imparfait-conditionnel · c09 conditionnel-passe-intro conditionnel-uses ·
c10 reported-speech-present indirect-questions · c11 reported-speech-past · c12 relative-dont ce-qui-ce-que ·
c13 relative-lequel demonstrative-pronouns-relative · c14 gerondif adjectives-prepositions · c15 double-pronouns participe-present ·
c16 faire-infinitive indefinites-b1 · c17 purpose-connectors subjonctif-conjunctions · c18 comparison-advanced possessive-pronouns-b1 ·
c19 cause-connectors consequence-connectors · c20 y-en-verbs ne-que-ni-ni · c21 mise-en-relief adverbs-position ·
c22 opposition-connectors · c23 passive-voice nominalisation · c24 passive-alternatives · c25 relative-pronouns-review ·
c26 passe-simple-recognition · c27 condition-connectors · c28 subjonctif-passe-intro · c29 discourse-markers · c30 tenses-review-b1.
Workflow per chapter: write `b1/cNN.js` → `node gen.js` → every few chapters `cd scripts && npx tsx content/validate.ts`
(check: number of `___` in cloze text = number of blanks).

B1 chapters written: c01–c30 ✔ (300 lessons, 1214 new words); Z options must include the answer ('a :: a,b,c'); pos 'adverb' not 'adv'. Valid types only (see exercise-types.ts); fill_blank = Z cloze; K labels = 5 parts, no French
B1 grammar written: g11.js (c01–c03, 6), g12.js (c04–c06, 6), g13.js (c07–c10, 7), g14.js (c11–c13, 5), g15.js (c14–c15, 4), g16.js (c16–c17, 4), g17.js (c18–c20, 6), g18.js (c21–c24, 6), g19.js (c25–c27, 3), g20.js (c28–c30, 3) ✔ — 50 B1 topics. Placeholder "…" rule translations in g8, g12–g15 filled (changes 2 A2 grammar JSON files: indefinite-words, conditional-politeness). Final checks: gen ok, validate 0 errors / no fr warnings, build fr 660 lessons, no Cyrillic, A1/A2 lessons + curriculum md5 unchanged.

## B2 authoring status (in progress)

Sources: `outline-b2.js` (35 chapters x 10 lessons, lesson 10 = review; done), `b2/c01.js` … `b2/c35.js` (same compact format as B1,
`require('../h')`), B2 grammar in `g/g21.js` … (`level: 'B2'`). `levels.js` has the B2 entry; `gen.js` runs `genLevel('b2', _src/b2)`.
gen.js has a new guard: no placeholder translation ("…" / "..." alone) in any L10n value (A1–B1 output unchanged).
A1, A2 and B1 output must stay byte-identical (md5 snapshot of all 864 JSON files before B2 in the scratchpad; re-check with
`git diff --stat content/fr/lessons content/fr/grammar content/fr/curriculum/A1* content/fr/curriculum/A2* content/fr/curriculum/B1*`).
Target: ~1,200 new words (~35 per chapter), reuse A1–B1 ids via `r:`. 51 planned B2 grammar ids, by chapter:
c01 concordance-subjonctif subjonctif-relatives · c02 subjonctif-passe-b2 attenuation · c03 si-plus-que-parfait conditionnel-passe-b2 ·
c04 hypotheses-mixtes comme-si · c05 subjonctif-condition au-cas-ou · c06 concession-b2 quel-que-soit · c07 discours-indirect-passe verbes-introducteurs ·
c08 conditionnel-journalistique passif-b2 · c09 passe-simple-narratif · c10 participe-passe-pronominaux participe-passe-cas-speciaux · c11 but-b2 ·
c12 structurer-expose · c13 correspondance-formelle · c14 nominalisation-b2 evolution-chiffres · c15 mise-en-relief-b2 adjectifs-place-sens ·
c16 relatifs-composes relatifs-neutres · c17 cause-b2 · c18 temporelles-b2 · c19 participiales · c20 consequence-b2 · c21 futur-anterieur-b2 ·
c22 adjectif-verbal · c23 subjonctif-ou-indicatif · c24 se-faire-se-voir · c25 tournures-impersonnelles · c26 modalisation · c27 negation-b2 ne-expletif ·
c28 inversion-sujet · c29 registres-langue · c30 connecteurs-argumentatifs refutation · c31 collocations expressions-idiomatiques ·
c32 verbes-changement prefixes-suffixes · c33 locutions-prepositionnelles · c34 faire-laisser-b2 (+ conditionnel-passe-b2) · c35 revision-b2.
Workflow per chapter: write `b2/cNN.js` → `node gen.js` → every few chapters `cd scripts && npx tsx content/validate.ts`.
Sensitive/fact items go into REVIEW_NOTES.md (B2 section) as they are written.

B2 COMPLETE: chapters c01–c35 ✔ (350 lessons, 1,332 new words, 51 B2 grammar topics, 50 exercise types in B2). Final checks passed: gen OK; validate 0 errors, no fr warnings; build fr 1,010 lessons; no Cyrillic; A1–B1 output byte-identical (md5).
B2 grammar written: g21.js ✔ (c01–c03: 6 topics), g22.js ✔ (c04–c06: 6 topics), g23.js ✔ (c07–c09: 5 topics), g24.js ✔ (c11–c13: 3 topics), g25.js ✔ (c10, c14, c15: 6 topics), g26.js ✔ (c16–c18: 4 topics), g27.js ✔ (c19–c22: participiales, consequence-b2, futur-anterieur-b2, adjectif-verbal), g28.js ✔ (c23–c25: subjonctif-ou-indicatif, se-faire-se-voir, tournures-impersonnelles); g29.js ✔ (c26–c28: modalisation, negation-b2, ne-expletif, inversion-sujet); g30.js ✔ (c29–c30: registres-langue, connecteurs-argumentatifs, refutation); g31.js ✔ (c31–c33: collocations, expressions-idiomatiques, verbes-changement, prefixes-suffixes, locutions-prepositionnelles); g32.js ✔ (c34–c35: faire-laisser-b2, revision-b2)

## C1 authoring status (complete: 400 lessons, 1,260 new vocabulary ids, 43 C1 grammar topics, 45 exercise types in C1; validate 0 errors, no fr warnings; build fr 1,410 lessons)

Sources: `levels.js` (C1 entry), `outline-c1.js` (= `outline-c1a.js` c01–c20 + `outline-c1b.js` c21–c40; 40 chapters x 10 lessons,
lesson 10 = review; done), `c1/c01.js` … `c1/c40.js` (same compact format as B2, `require('../h')`), shared five-language
instructions in `c1/_k.js` (not a chapter file), C1 grammar in `g/g33.js` … (`level: 'C1'`). `gen.js` runs `genLevel('c1', _src/c1)`.
At C1, reading texts have no full translation and reading questions/options are in French (as in Spanish C1); instructions,
intros, vocabulary, sentences, dialogues, glossaries and grammar stay in all five languages.
A1–B2 output must stay byte-identical: md5 snapshot of all 1,301 JSON files before C1 in the scratchpad (`pre-c1.md5`);
re-check with `git diff --stat content/fr/lessons content/fr/grammar content/fr/curriculum` (only C1 files may be new).
Before writing a chapter, check candidate words against existing ids (a vocab id may exist from A1–B2: then use `r:`).
43 planned C1 grammar ids, by chapter: c01 le-fait-que il-semble-que · c02 passe-simple-c1 (incl. passé antérieur) · c03 subjonctif-imparfait
(incl. plus-que-parfait, il eût fallu) · c04 prise-de-distance · c05 subjonctif-superlatif que-en-tete · c06 concession-c1 (incl. avoir beau) ·
c07 hypothese-c1 (incl. quand bien même) · c08 inversion-c1 · c09 ne-litteraire · c10 participe-absolu · c11 style-administratif ·
c12 anaphore-cohesion connecteurs-c1 · c13 citation-reformulation · c14 synthese-documents · c15 comparaison-c1 · c16 opposition-c1 ·
c17 pronoms-c1 · c18 figures-de-style · c19 essai-argumente · c20 variation-francophone · c21 francais-familier · c22 registre-soutenu ·
c23 temps-recit · c24 infinitif-c1 · c25 negation-c1 · c26 neologismes-emprunts · c27 accord-participe-c1 · c28 implicite · c29 dislocation ·
c30 temporelles-c1 · c31 correspondance-c1 · c32 rapport-compte-rendu · c33 ponctuation-typographie · c34 collocations-c1 expressions-figees-c1 ·
c35 interaction-orale · c36 feminisation-noms · c37 style-indirect-libre · c38 paronymes · c39–c40 revision-c1.

C1 chapters written (update after each): c01–c40 ✔ (all 400 lessons) (rubric values: only task, coherence, vocabulary, grammar, structure, clarity, formality, spelling — never "register")
C1 grammar written: g33 (c01–c05 topics), g34 (c06–c10 topics), g35 (c11–c16), g36 (c17–c22), g37 (c23–c28), g38 (c29–c34) ✔ , g39 (c35–c40) ✔
C1 writing W() types allowed: summarization, open_question, short_message, informal_email, formal_email, description, story, essay, argument, text_correction (no "report"); listening comprehension type = extended_listening (no lecture_comprehension).
speaker_intention needs audio (a:) or a lesson dialogue; otherwise use scenario_decision.
