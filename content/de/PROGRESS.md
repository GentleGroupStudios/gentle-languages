# German (de) course — progress & master plan

Status of everything in this folder: `"status": "draft"` (AI-authored, awaiting human review).

## 1. Conventions (binding for all de content)

- Lesson ids `de-{level}-cNN-lNN`, units `de-{level}-cNN-u1|u2`, chapters `de-{level}-cNN`.
- Vocabulary ids `de-v-{slug}`: lowercase ASCII, ä→ae, ö→oe, ü→ue, ß→ss, spaces→`-`, no article
  (`der Tisch` → `de-v-tisch`, `Guten Morgen` → `de-v-guten-morgen`). Homographs get a suffix
  (`de-v-bank-bench`, `de-v-bank-finance`). Ids are unique across the whole German course.
- Nouns: `t` = bare noun ("Tisch"), `gender` m/f/n and `plural` ("die Tische"; use "—" style is not
  allowed, write `"plural": "(kein Plural)"` only for uncountables) — always present.
- Verbs: `forms` with at least `3sg`, `perfect` (from A1 c19 on also for earlier verbs where known);
  irregular/stem-changing verbs also `2sg`.
- Recurring characters (names identical in all languages): Lena Fischer (student, Berlin), Tom
  (her friend), Emre Kaya (engineer, from Izmir, lives in Köln), Amra Hodžić (nurse, from Sarajevo,
  lives in München), Herr Weber / Frau Schmidt (office), Anna & Max (siblings), Familie Becker
  (Lena's host family in later levels). Learners see all three cultures represented.
- English: American primary + British alternatives (Mr/Mr., Ms/Mrs, apartment/flat, color/colour).
  Turkish: Istanbul standard, correct İ/ı ğ ş ç ö ü. Bosnian: ijekavian, Latin script.
- Register: `register` on vocab and on sentences that use du/Sie (`informal`/`formal`).
- Reading library: `content/de/reading/{LEVEL}/de-{level}-r-{slug}.json`; dialogue library:
  `content/de/dialogues/{LEVEL}/de-{level}-d-{slug}.json`.
- Planning aids (not loaded by the validator): `content/de/plan/*.md` (vocabulary plans per level).

## 2. Master syllabus (chapter → topic → grammar topic ids)

The chapter files in `curriculum/{LEVEL}/cNN.json` are the source of truth for lessons; this table is
the design intent. Grammar ids are canonical; the grammar file is `grammar/{id}.json`.

### A1 — 20 chapters × 8 lessons (units 4 + 4)

| # | German title | Topic | Grammar topics |
|---|---|---|---|
| 01 | Hallo! | greetings, farewells, alphabet, Umlaute, ß, spelling | de-g-alphabet-pronunciation, de-g-personal-pronouns, de-g-verb-sein |
| 02 | Wer bist du? | introducing yourself, du/Sie, name, origin, residence | de-g-present-regular, de-g-w-questions, de-g-du-sie |
| 03 | Länder und Sprachen | countries, nationalities, languages | de-g-yes-no-questions, de-g-word-order-v2 |
| 04 | Was ist das? | everyday objects, classroom, first nouns | de-g-noun-gender, de-g-definite-article, de-g-indefinite-article, de-g-negation-nicht-kein |
| 05 | Zahlen und Angaben | numbers 0–1000, age, phone, address, forms (personal information) | de-g-verb-haben, de-g-numbers |
| 06 | Arbeit und Beruf | basic professions, workplaces, feminine -in | de-g-zero-article, de-g-noun-gender |
| 07 | Meine Familie | family | de-g-possessive-articles, de-g-plural-nouns |
| 08 | Freunde und Farben | friends, describing people/things, colors | de-g-predicative-adjectives, de-g-pronouns-third-person |
| 09 | Essen und Trinken | food & drinks, likes, ordering simply | de-g-accusative-case, de-g-moechten, de-g-present-stem-change |
| 10 | Einkaufen | shopping, money & prices, quantities | de-g-accusative-case, de-g-plural-nouns |
| 11 | Tage und Monate | days, months, seasons, dates, birthdays | de-g-ordinal-numbers, de-g-prepositions-time |
| 12 | Wie spät ist es? | clock time, appointments, opening hours | de-g-telling-time, de-g-word-order-v2 |
| 13 | Mein Alltag | daily routines | de-g-separable-verbs |
| 14 | Meine Wohnung | home, rooms & furniture | de-g-es-gibt, de-g-prepositions-place |
| 15 | In der Stadt | places in town, asking the way (basic) | de-g-imperative, de-g-prepositions-place |
| 16 | Unterwegs | transportation, tickets | de-g-dative-prepositions, de-g-modal-verbs |
| 17 | Das Wetter | weather, seasons, plans | de-g-impersonal-es, de-g-modal-verbs |
| 18 | Gesundheit | body, basic health, at the doctor's (simple) | de-g-imperative, de-g-modal-verbs |
| 19 | Was hast du gemacht? | the weekend, simple past events | de-g-perfekt-intro, de-g-praeteritum-sein-haben |
| 20 | Fragen und Sätze | simple questions & basic sentence structure, A1 consolidation | de-g-coordinating-conjunctions, de-g-word-order-v2, de-g-w-questions |

### A2 — 25 chapters × 8 lessons (units 4 + 4)

| # | German title | Topic | Grammar topics |
|---|---|---|---|
| 01 | Small Talk | everyday conversations | de-g-subordinate-weil |
| 02 | Hobbys | hobbies, preferences | de-g-gern-lieber-am-liebsten |
| 03 | Sport und Bewegung | sports | de-g-perfekt-haben |
| 04 | Erlebnisse | past experiences | de-g-perfekt-sein |
| 05 | Im Restaurant | restaurants, ordering, paying | de-g-konjunktiv-ii-polite, de-g-dative-case |
| 06 | Lebensmittel einkaufen | grocery shopping, packaging, quantities | de-g-demonstratives |
| 07 | Kleidung | clothing, shopping for clothes | de-g-adjective-declension-basic, de-g-demonstratives |
| 08 | Vergleichen | comparing, preferences | de-g-comparative-superlative |
| 09 | Wohnen | housing, furnishing, moving | de-g-two-way-prepositions, de-g-positional-verbs |
| 10 | Wegbeschreibungen | directions | de-g-directional-prepositions |
| 11 | Mit Bus und Bahn | public transport, tickets, delays | de-g-time-prepositions-dative |
| 12 | Reisen und Urlaub | travel & holidays | de-g-prepositions-destination |
| 13 | Im Hotel | hotels, booking, problems | de-g-indirect-questions, de-g-konjunktiv-ii-polite |
| 14 | Am Telefon | telephone | de-g-personal-pronouns-dative, de-g-dative-verbs |
| 15 | Beim Arzt | doctor | de-g-reflexive-verbs, de-g-sollen |
| 16 | In der Apotheke | pharmacy | de-g-wenn-clauses, de-g-sollen |
| 17 | Schule und Ausbildung | education | de-g-praeteritum-modal-verbs |
| 18 | Am Arbeitsplatz | workplace | de-g-possession-von-s |
| 19 | Pläne für die Zukunft | future plans | de-g-futur-i |
| 20 | Einladungen | invitations, accepting/declining | de-g-connecting-adverbs |
| 21 | Feste und Feiern | celebrations, gifts | de-g-word-order-objects |
| 22 | Meinungen | needs & opinions | de-g-subordinate-dass |
| 23 | Gefühle und Bedürfnisse | feelings, needs | de-g-adjective-endings-dative |
| 24 | Ausflüge und Natur | trips, nature, telling a short story | de-g-praeteritum-common |
| 25 | Mein Leben hier | consolidation: life in a German-speaking country | de-g-subordinate-clauses |

### B1 — 30 chapters × 10 lessons (units 5 + 5)

| # | German title | Topic | Grammar topics |
|---|---|---|---|
| 01 | Lebenswege | biographies | de-g-praeteritum |
| 02 | Erinnerungen | storytelling | de-g-plusquamperfekt, de-g-als-wenn |
| 03 | Beziehungen | relationships, friendship | de-g-verbs-with-prepositions |
| 04 | Wohnungssuche | apartment search | de-g-relative-clauses |
| 05 | Mieten und Nachbarschaft | renting, house rules | de-g-passive-present |
| 06 | Auf dem Amt | Bürgeramt, Anmeldung, residence | de-g-infinitive-with-zu |
| 07 | Bank und Geld | banking | de-g-genitive-case |
| 08 | Versicherungen | insurance | de-g-genitive-prepositions |
| 09 | Die Bewerbung | job search, application | de-g-konjunktiv-ii-present |
| 10 | Das Vorstellungsgespräch | job interviews | de-g-prepositional-adverbs |
| 11 | Kommunikation im Beruf | professional communication | de-g-um-zu-damit |
| 12 | Probleme am Arbeitsplatz | workplace problems | de-g-concessive-obwohl |
| 13 | Das Gesundheitswesen | healthcare | de-g-adjectives-as-nouns |
| 14 | Gesund leben | nutrition, fitness | de-g-adjective-declension-full |
| 15 | Technik im Alltag | technology | de-g-lassen |
| 16 | Soziale Medien | social media | de-g-relative-clauses-was-wo |
| 17 | Nachrichten | news | de-g-passive-past |
| 18 | Umwelt | environment | de-g-futur-i-assumptions |
| 19 | Ratschläge | advice | de-g-konjunktiv-ii-present, de-g-n-declension |
| 20 | Beschwerden | complaints | de-g-konjunktiv-ii-past |
| 21 | Probleme erklären | explaining problems | de-g-temporal-clauses |
| 22 | E-Mails und Briefe | formal & informal emails | de-g-consecutive-clauses |
| 23 | Kulturelle Unterschiede | cultural differences | de-g-je-desto |
| 24 | Pro und Contra | pros & cons | de-g-two-part-conjunctions |
| 25 | Meinungen und Diskussionen | opinions | de-g-statt-ohne-zu |
| 26 | Reisen mit Hindernissen | travel problems, storytelling | de-g-local-adverbs |
| 27 | Lernen und Weiterbildung | lifelong learning | de-g-nominalized-infinitives |
| 28 | Engagement | volunteering, community | de-g-indefinite-pronouns |
| 29 | Medien und Unterhaltung | films, books, series | de-g-comparative-attributive |
| 30 | Leben in Deutschland | B1 consolidation | de-g-sentence-structure-b1 |

### B2 — 35 chapters × 10 lessons (units 5 + 5)

| # | German title | Topic | Grammar topics |
|---|---|---|---|
| 01 | Arbeitswelt im Wandel | changing world of work | de-g-modal-verbs-perfect |
| 02 | Besprechungen | meetings | de-g-modal-particles |
| 03 | Verhandlungen | negotiations | de-g-conditional-clauses |
| 04 | Präsentationen | presentations | de-g-nominalization |
| 05 | Geschäftskorrespondenz | professional emails | de-g-funktionsverbgefuege |
| 06 | Akademische Diskussion | academic discussion | de-g-konjunktiv-i-indirect-speech |
| 07 | Aktuelles Geschehen | current affairs | de-g-passive-modal |
| 08 | Wirtschaft | economics | de-g-participles-as-adjectives |
| 09 | Konsum und Werbung | consumption, advertising | de-g-als-ob |
| 10 | Gesellschaft | society | de-g-relative-clauses-advanced |
| 11 | Migration und Integration | migration | de-g-zwar-aber |
| 12 | Generationen | generations, demographics | de-g-word-order-midfield |
| 13 | Wissenschaft | science | de-g-passive-alternatives |
| 14 | Forschung und Ethik | research ethics | de-g-infinitive-past |
| 15 | Technologie | technology | de-g-modal-clauses |
| 16 | Künstliche Intelligenz | technology & AI | de-g-futur-ii |
| 17 | Klima und Umwelt | environment | de-g-causal-connectors |
| 18 | Energie und Nachhaltigkeit | sustainability | de-g-adversative-connectors |
| 19 | Das Bildungssystem | education system | de-g-word-formation-adjectives |
| 20 | Das Gesundheitssystem | healthcare system | de-g-genitive-prepositions-advanced |
| 21 | Medienkompetenz | media literacy | de-g-subjective-modal-verbs, de-g-konjunktiv-i-indirect-speech |
| 22 | Quellen und Fakten | fake news, sources | de-g-correlates-darauf-dass |
| 23 | Debattieren | debate | de-g-argumentation-connectors |
| 24 | Komplexe Texte | reading complex texts | de-g-extended-participial-attributes |
| 25 | Abstrakte Begriffe | abstract concepts | de-g-noun-suffixes |
| 26 | Nuancierte Meinungen | nuanced opinions | de-g-konjunktiv-ii-hedging |
| 27 | Redewendungen | idioms | de-g-verb-prefixes |
| 28 | Kunst und Kultur | art & culture | de-g-relative-clauses-genitive |
| 29 | Recht im Alltag | everyday law | de-g-zustandspassiv |
| 30 | Stadt der Zukunft | urban development | de-g-es-functions |
| 31 | Globalisierung | globalization | de-g-temporal-connectors-advanced |
| 32 | Freizeit und Konsum | leisure society | de-g-article-words-advanced |
| 33 | Sprache und Identität | language & identity | de-g-vorfeld-emphasis |
| 34 | Konflikte lösen | resolving conflicts | de-g-adjectives-with-prepositions |
| 35 | Rückblick B2 | consolidation | (review of earlier B2 topics) |

### C1 — 40 chapters × 10 lessons (units 5 + 5)

| # | German title | Topic | Grammar topics |
|---|---|---|---|
| 01 | Wissenschaftlich schreiben I | academic writing: structure | de-g-nominal-style |
| 02 | Wissenschaftlich schreiben II | citing, paraphrasing | de-g-indirect-speech-advanced |
| 03 | Zusammenfassen | summarizing | de-g-textual-cohesion |
| 04 | Berichte verfassen | formal reports | de-g-passive-advanced |
| 05 | Professionell kommunizieren | advanced professional communication | de-g-conditional-without-wenn |
| 06 | Führung und Zusammenarbeit | leadership, teamwork | de-g-modal-verbs-subjective |
| 07 | Komplexe Verhandlungen | complex negotiation | de-g-concessive-advanced |
| 08 | Konfliktmanagement | conflict management | de-g-gerundive |
| 09 | Öffentlich sprechen | public speaking | de-g-rhetorical-structures |
| 10 | Rhetorik | rhetoric | de-g-stylistic-registers |
| 11 | Literatur: Prosa | literature (prose) | de-g-participial-clauses |
| 12 | Literatur: Lyrik und Drama | literature (poetry, drama) | de-g-genitive-objects-archaic |
| 13 | Journalismus: Nachricht | journalism (news) | de-g-attribute-transformation |
| 14 | Journalismus: Reportage und Kommentar | journalism (features, opinion) | de-g-ellipsis-headlines |
| 15 | Philosophie: Grundfragen | philosophy | de-g-word-formation |
| 16 | Philosophie: Gedankenexperimente | philosophy | de-g-hypothetical-constructions |
| 17 | Psychologie: Wahrnehmung | psychology | de-g-sich-lassen-reflexive |
| 18 | Psychologie: Verhalten | psychology | de-g-case-government-advanced |
| 19 | Wirtschaft: Märkte | economics | de-g-prepositions-formal |
| 20 | Wirtschaft: Analyse | economics | de-g-proportional-comparison |
| 21 | Recht und Gesellschaft I | law & society | de-g-modal-passive-sein-zu |
| 22 | Recht und Gesellschaft II | law & society | de-g-correlates-advanced |
| 23 | Kulturanalyse I | cultural analysis | de-g-relative-clauses-complex |
| 24 | Kulturanalyse II | cultural analysis | de-g-appositions-attributes |
| 25 | Wissenschaftskommunikation I | scientific communication | de-g-hedging-academic |
| 26 | Wissenschaftskommunikation II | scientific communication | de-g-impersonal-constructions |
| 27 | Redewendungen und Bilder | advanced idioms | de-g-phraseology |
| 28 | Feste Verbindungen | collocations, nominal-verb phrases | de-g-funktionsverbgefuege-advanced |
| 29 | Zwischentöne | nuance | de-g-modal-particles-advanced |
| 30 | Humor und Ironie | humor & irony | de-g-wordplay-ambiguity |
| 31 | Argumentieren I | complex argumentation | de-g-argumentation-advanced |
| 32 | Argumentieren II | complex argumentation | de-g-restrictive-clauses |
| 33 | Stil: gesprochen und geschrieben | stylistic variation | de-g-spoken-vs-written |
| 34 | Stil: Präzision | stylistic variation, precision | de-g-verb-prefixes-advanced |
| 35 | Kritisches Denken I | critical thinking | de-g-epistemic-expressions |
| 36 | Kritisches Denken II | critical thinking, fallacies | de-g-negation-advanced |
| 37 | Medien und Öffentlichkeit | media & the public sphere | de-g-demonstratives-advanced |
| 38 | Globale Herausforderungen | global challenges | de-g-konjunktiv-ii-mixed |
| 39 | Daten und Berichte | formal reports with data | de-g-describing-data |
| 40 | Rückblick C1 | consolidation | (review of earlier C1 topics) |

## 3. Status

(updated as work proceeds — see sections below)

### Done
- Master plan (this file).
- A1 curriculum blueprint: `curriculum/A1.json` + `A1/c01–c20.json` (20 chapters, 160 lessons).
- A1 grammar topics: all 35 ids referenced by A1 (`grammar/*.json`).
- A1 lesson sources: ALL 20 chapters, 160 lessons (760 vocab items, 742 sentences, 486 explicit exercises).
- Curriculum blueprints A2–C1 (split layout): A2 25 ch/200 lessons, B1 30 ch/300, B2 35 ch/350, C1 40 ch/400. Total A1–C1: 150 chapters, 1,410 lessons.
- A2 grammar topics: all 30 ids referenced by A2 (incl. extra de-g-verb-mogen), L1-tailored, 3–4 exercises each. Grammar total: 65 topics (A1 35, A2 30), 216 exercises.
- A2 lesson sources: ALL 25 chapters c01–c25 done (200 of 200 lessons; 655 new vocab items, 709 sentences, 549 explicit exercises, 40 dialogues, 41 readings). Words already taught earlier are listed in reviewVocabulary, never redefined (some lessons — e.g. c10 directions, which A1 c15 already covered — therefore introduce few or no new vocab items and focus on grammar/skills). Course vocab total: 1,415 unique ids.
- Reading library: 4 texts per level (20) in `reading/{LEVEL}/`; dialogue library: 3 per level (15) in `dialogues/{LEVEL}/`, all with comprehension questions. A1–B1 texts carry full parallel translations (en/tr/bs); B2–C1 texts carry a glossary instead of a full translation (intentional: learners read in German at that level). A1/A2 questions are localized; B1+ questions are in German.

### In progress / next (priority order)
1. (done) A1 lesson sources.
2. (done) Curriculum blueprints A2–C1.
3. (done) Reading/dialogue library.
4. (done) A2 grammar topics (30).
5. (done) B1 grammar topics: all 32 missing ids authored (97 topic files in total). B1 lessons: DONE (300 lessons, c01–c30), see section 5.
6. (done) B2: 34 new grammar topics + 350 lessons (c01–c35), validator 0 errors, build.ts OK — see section 6.
7. NEXT: native/expert review of B1 and B2 (REVIEW_NOTES.md, section B2), then C1 grammar topics and lessons.

### How the content was produced (for resuming)
Authoring was done with small Node generator scripts (compact tables → JSON) kept outside the repo;
the JSON files in this folder are the source of truth. Edit the JSON directly when reviewing.
Vocabulary ids already used can be listed with:
`grep -rho '"id": "de-v-[^"]*"' content/de/lessons | sort`

## 4. Known schema/validator notes
- Listening exercises without a lesson dialogue (identify_spoken_word, listen_select) carry an `audioText`; `dialogue_comprehension` relies on the lesson's dialogue audio. The validator does not check that audio-prompt exercises actually have an audio source.
- The validator does not check that grammar-topic `related` ids exist (checked manually; currently none dangling).
- Blueprint grammar ids introduced beyond the section 2 tables (all still without topic files → validator warnings): A2 `de-g-verb-mogen`; B1 `de-g-futur-i`, `de-g-comparison`, `de-g-two-way-prepositions` (reused A1/A2 ids); B2/C1 chapters reuse some earlier ids (e.g. `de-g-separable-verbs`, `de-g-praeteritum`). Run the validator to list all missing ids.
- `wann` is introduced in A1 c11, not c20 as the original plan table said.
- Reading `genre` enum has no value for ads/notices/signs/timetables (e.g. apartment ad in de-a1-c14-l07 uses "message" as closest fit). Suggest adding "advertisement"/"notice".
- Patient information sheets, package inserts and timetables (A2 c15-l05, c16-l03) use genre "professional" for the same reason (no "notice"/"instructions" value).
- Reading questions only allow true_false / mc_comprehension / main_idea / specific_information / contextual_vocabulary (not match_headings); heading matching is therefore done as a separate `match_headings` exercise (e.g. A2 c21-l02).
- Vocab ids are one-per-surface-form across the whole course, so homographs collide. The generator keeps the first meaning and moves later ones to reviewVocabulary. Handled explicitly with suffixed ids where the meaning differs: `de-v-arm-poor` (adj.) vs `de-v-arm` (body part), `de-v-als-when` vs `de-v-als-than`, `de-v-gegen-medicine`, `de-v-von-possession`, `de-v-wie-spelling`, `de-v-dann-condition`, `de-v-also-consequence`. Known remaining overlaps where a later sense only appears as review: `de-v-husten` (A1 noun; A2 c15 verb use), `de-v-umzug` (A2 c09 "move house"; c21 "parade" sense explained in sentences only). A schema-level sense/homograph field would help.

## 5. B1 (lessons done, draft)

Generator scripts live in `content/de/_src/` (plain Node): `h.js` (compact helpers; translation strings are "en // tr // bs", alternatives with |), `build.js` (`node build.js grammar` rebuilds grammar from `g/*.js`; `node build.js c03` rebuilds lessons of chapter 3 from `c03.js`). The build moves vocab ids that already exist earlier in the course into reviewVocabulary, drops unknown review ids, and refuses Cyrillic. JSON stays the source of truth for review edits — but if you edit JSON by hand, do not re-run the build for that chapter (or port the edit into the cNN.js file).

B1 conventions: lesson readings carry a glossary (not a full parallel translation) and German comprehension questions; dialogues carry full en/tr/bs translations. Exercise instructions/questions are partly German at B1 (Text = target language), tasks of open exercises are always localized and have a model answer + checklist.

Chapters done: c01–c30 (300 lessons) — B1 complete

## 6. B2 (lessons done, draft)

Status: ALL 35 chapters built (350 lessons, all status draft). 34 new B2 grammar topic files (g/g01–g34). New vocab ≈1,220 ids; ≈1,225 explicit lesson exercises + 310 reading questions; 68 dialogues, 66 readings; 64 exercise types used. `cd scripts && npx tsx content/validate.ts --lang de`: 0 errors (remaining warnings concern C1/blueprint grammar ids without topic files and review-vocab notes). `npx tsx content/build.ts --lang de` succeeds.

Generator: `content/de/_src/b2/` — `build.js` (own B2 build, reuses `../h.js`), `cNN.js` (one file per chapter), `g/gNN.js` (grammar topic(s) introduced in chapter NN, written with level B2).
- `node content/de/_src/b2/build.js grammar` → `grammar/de-g-*.json` (only the B2 topics from `b2/g/`)
- `node content/de/_src/b2/build.js c07` → `lessons/b2/de-b2-c07-l01…l10.json`
- `node content/de/_src/b2/build.js stats` → counts (lessons, vocab, exercises, exercise types)
The B2 build treats every vocab id from A1–B1 and from earlier B2 chapters as known: duplicates move to reviewVocabulary, unknown review ids are dropped, repeated sentences (vs. A1–B2) are reported as `DUP SENTENCE`, Cyrillic is refused. A1–B1 output is never touched by it.

B2 conventions: readings carry a glossary + German comprehension questions (no parallel translation); dialogues carry full en/tr/bs translations; open tasks are localized and have a model answer (+ checklist where useful). Fictional companies, studies, people and figures are marked as fictional in the German text ("fiktiv", "fiktives Beispiel") and in the intro/context. Real facts are listed in REVIEW_NOTES.md (section B2).

| # | Chapter | Grammar topic file | Status |
|---|---|---|---|
| 01 | Arbeitswelt im Wandel | de-g-modal-verbs-perfect | done |
| 02 | Besprechungen | de-g-modal-particles | done |
| 03 | Verhandlungen | de-g-conditional-clauses | done |
| 04 | Präsentationen | de-g-nominalization | done |
| 05 | Geschäftskorrespondenz | de-g-funktionsverbgefuege | done |
| 06 | Akademische Diskussion | de-g-konjunktiv-i-indirect-speech | done |
| 07 | Aktuelles Geschehen | de-g-passive-modal | done |
| 08 | Wirtschaft | de-g-participles-as-adjectives | done |
| 09 | Konsum und Werbung | de-g-als-ob | done |
| 10 | Gesellschaft | de-g-relative-clauses-advanced | done |
| 11 | Migration und Integration | de-g-zwar-aber | done |
| 12 | Generationen | de-g-word-order-midfield | done |
| 13 | Wissenschaft | de-g-passive-alternatives | done |
| 14 | Forschung und Ethik | de-g-infinitive-past | done |
| 15 | Technologie | de-g-modal-clauses | done |
| 16 | Künstliche Intelligenz | de-g-futur-ii | done |
| 17 | Klima und Umwelt | de-g-causal-connectors | done |
| 18 | Energie und Nachhaltigkeit | de-g-adversative-connectors | done |
| 19 | Das Bildungssystem | de-g-word-formation-adjectives | done |
| 20 | Das Gesundheitssystem | de-g-genitive-prepositions-advanced | done |
| 21 | Medienkompetenz | de-g-subjective-modal-verbs | done |
| 22 | Quellen und Fakten | de-g-correlates-darauf-dass | done |
| 23 | Debattieren | de-g-argumentation-connectors | done |
| 24 | Komplexe Texte | de-g-extended-participial-attributes | done |
| 25 | Abstrakte Begriffe | de-g-noun-suffixes | done |
| 26 | Nuancierte Meinungen | de-g-konjunktiv-ii-hedging | done |
| 27 | Redewendungen | de-g-verb-prefixes | done |
| 28 | Kunst und Kultur | de-g-relative-clauses-genitive | done |
| 29 | Recht im Alltag | de-g-zustandspassiv | done |
| 30 | Stadt der Zukunft | de-g-es-functions | done |
| 31 | Globalisierung | de-g-temporal-connectors-advanced | done |
| 32 | Freizeit und Konsum | de-g-article-words-advanced | done |
| 33 | Sprache und Identität | de-g-vorfeld-emphasis | done |
| 34 | Konflikte lösen | de-g-adjectives-with-prepositions | done |
| 35 | Rückblick B2 | (review: indirect speech, passive, nominal style, connectors) | done |

## 7. C1 (lessons in progress, draft)

Status: ALL 40 chapters built (400 lessons, all status draft).

Generator: `content/de/_src/c1/` — `build.js` (own C1 build, reuses `../h.js`), `cNN.js` (one file per chapter), `g/gNN.js` (grammar topic introduced in chapter NN, level C1).
- `node content/de/_src/c1/build.js grammar` → `grammar/de-g-*.json` (only the C1 topics from `c1/g/`; refuses to overwrite a non-C1 grammar file)
- `node content/de/_src/c1/build.js c07` → `lessons/c1/de-c1-c07-l01…l10.json`
- `node content/de/_src/c1/build.js stats` → counts (lessons, vocab, exercises, exercise types)
The C1 build treats every vocab id from A1–B2 and from earlier C1 chapters as known: duplicates move to reviewVocabulary, unknown review ids are dropped, repeated sentences are reported as `DUP SENTENCE`, Cyrillic is refused. A1–B2 output is never touched.

C1 conventions: readings (genres academic/article/essay/professional/culture) carry a glossary + German comprehension questions, no parallel translation; dialogues carry full en/tr/bs translations; open tasks are localized, have a model answer and a checklist. Fictional people, companies, studies, towns and figures are labelled ("fiktiv", "fiktives Beispiel") in the German text and/or the en/tr/bs intro/context. Real facts are listed in REVIEW_NOTES.md (section C1).

| # | Chapter | Grammar topic file | Status |
|---|---|---|---|
| 01 | Wissenschaftlich schreiben I | de-g-nominal-style | done |
| 02 | Wissenschaftlich schreiben II | de-g-indirect-speech-advanced | done |
| 03 | Zusammenfassen | de-g-textual-cohesion | done |
| 04 | Berichte verfassen | de-g-passive-advanced | done |
| 05 | Professionell kommunizieren | de-g-conditional-without-wenn | done |
| 06 | Führung und Zusammenarbeit | de-g-modal-verbs-subjective | done |
| 07 | Komplexe Verhandlungen | de-g-concessive-advanced | done |
| 08 | Konfliktmanagement | de-g-gerundive | done |
| 09 | Öffentlich sprechen | de-g-rhetorical-structures | done |
| 10 | Rhetorik | de-g-stylistic-registers | done |
| 11 | Literatur: Prosa | de-g-participial-clauses | done |
| 12 | Literatur: Lyrik und Drama | de-g-genitive-objects-archaic | done |
| 13 | Journalismus: Nachricht | de-g-attribute-transformation | done |
| 14 | Journalismus: Reportage und Kommentar | de-g-ellipsis-headlines | done |
| 15 | Philosophie: Grundfragen | de-g-word-formation | done |
| 16 | Philosophie: Gedankenexperimente | de-g-hypothetical-constructions | done |
| 17 | Psychologie: Wahrnehmung | de-g-sich-lassen-reflexive | done |
| 18 | Psychologie: Verhalten | de-g-case-government-advanced | done |
| 19 | Wirtschaft: Märkte | de-g-prepositions-formal | done |
| 20 | Wirtschaft: Analyse | de-g-proportional-comparison | done |
| 21 | Recht und Gesellschaft I | de-g-modal-passive-sein-zu | done |
| 22 | Recht und Gesellschaft II | de-g-correlates-advanced | done |
| 23 | Kulturanalyse I | de-g-relative-clauses-complex | done |
| 24 | Kulturanalyse II | de-g-appositions-attributes | done |
| 25 | Wissenschaftskommunikation I | de-g-hedging-academic | done |
| 26 | Wissenschaftskommunikation II | de-g-impersonal-constructions | done |
| 27 | Redewendungen und Bilder | de-g-phraseology | done |
| 28 | Feste Verbindungen | de-g-funktionsverbgefuege-advanced | done |
| 29 | Zwischentöne | de-g-modal-particles-advanced | done |
| 30 | Humor und Ironie | de-g-wordplay-ambiguity | done |
| 31 | Argumentieren I | de-g-argumentation-advanced | done |
| 32 | Argumentieren II | de-g-restrictive-clauses | done |
| 33 | Stil: gesprochen und geschrieben | de-g-spoken-vs-written | done |
| 34 | Stil: Präzision | de-g-verb-prefixes-advanced | done |
| 35 | Kritisches Denken I | de-g-epistemic-expressions | done |
| 36 | Kritisches Denken II | de-g-negation-advanced | done |
| 37 | Medien und Öffentlichkeit | de-g-demonstratives-advanced | done |
| 38 | Globale Herausforderungen | de-g-konjunktiv-ii-mixed | done |
| 39 | Daten und Berichte | de-g-describing-data | done |
| 40 | Rückblick C1 | (review of earlier C1 topics) | done |

## es translations (Spanish explanations for this course)

`es` comes from the translation memory `content/de/i18n/es/<part>.json` (see `content/i18n/README.md`), applied with
`cd scripts && npx tsx content/apply-translations.ts de` after every generator run (generate → apply-translations →
validate → build). Never write `es` into `_src` or directly into the lesson JSON.
Resume: `npx tsx content/extract-translations.ts de es` (counts + batches in `scratch/i18n/de/es/`), translate a batch
into `{"<key>": "<Spanish>"}`, `npx tsx content/merge-translations.ts de es <file>`, apply, validate.

<!-- ES-STATUS-START -->
Status 2026-12-25 (unique source strings):

| part | unique | done | missing |
|---|---|---|---|
| a1 | 2914 | 2914 | 0 |
| a2 | 3459 | 3459 | 0 |
| b1 | 2939 | 2939 | 0 |
| b2 | 3455 | 3455 | 0 |
| c1 | 3402 | 3402 | 0 |
| grammar | 2302 | 2302 | 0 |
| curriculum | 3641 | 3641 | 0 |
| other | 342 | 342 | 0 |
| total | 22454 | 22454 | 0 |
<!-- ES-STATUS-END -->

## fr translations (French explanations for this course)

`fr` comes from the translation memory `content/de/i18n/fr/<part>.json` (same workflow as `es`, see
`content/i18n/README.md`), applied with `cd scripts && npx tsx content/apply-translations.ts de fr` after every
generator run (generate → apply-translations de es / de fr → validate → build). Never write `fr` into `_src` or
directly into the lesson JSON. Status: draft (machine-assisted, not reviewed by a native speaker).
Resume: `npx tsx content/extract-translations.ts de fr` (counts + batches in `scratch/i18n/de/fr/`), translate a batch
into `{"<key>": "<French>"}`, `npx tsx content/merge-translations.ts de fr <file>`, apply, validate.

<!-- FR-STATUS-START -->
Status 2026-12-26 (unique source strings; 23,310 of 23,310 maps filled):

| part | unique | done | missing |
|---|---|---|---|
| a1 | 2914 | 2914 | 0 |
| a2 | 3459 | 3459 | 0 |
| b1 | 2939 | 2939 | 0 |
| b2 | 3455 | 3455 | 0 |
| c1 | 3402 | 3402 | 0 |
| grammar | 2302 | 2302 | 0 |
| curriculum | 3641 | 3641 | 0 |
| other | 342 | 342 | 0 |
| total | 22454 | 22454 | 0 |
<!-- FR-STATUS-END -->
