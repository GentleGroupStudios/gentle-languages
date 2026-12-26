# Turkish (tr) course — progress & master plan

Target language: Turkish. Instruction languages (all required): **en, de, bs** (tr optional in L10n).
Everything is `"status": "draft"`. Validate with `cd scripts && npx tsx content/validate.ts --lang tr --quiet`.

## Status

- **Source of truth for A1/A2/B2/C1:** compact sources in `content/tr/_src/` (h.js helpers, gen.js generator,
  levels.js, outline-*.js blueprints, cNN.js A1 lessons, g/*.js grammar topics). Regenerate + validate with
  `sh content/tr/_src/run.sh`. Do not hand-edit generated JSON for those parts; edit _src and regenerate.
  B1 curriculum files and the pre-existing grammar/reading JSON are hand-maintained and untouched by gen.js.
- Blueprints: A1 (20×8), A2 (25×8), B1 (30×10), B2 (35×10), C1 (40×10) — done. B1 c01–c10 are hand-written JSON;
  c11–c30 are generated from `_src/outline-b1.js` (`{ start: 11, chapters }`; gen.js refuses to run if c01–c10 are missing).
- A1 lessons authored: all 160 (c01–c20). See Log.
- A2 lessons authored: all 200 (c01–c25, sources in `_src/a2/cNN.js`), 1,048 new vocab ids. All 32 A2 grammar ids
  resolve (27 generated from `_src/g/` + 5 pre-existing hand-maintained). Status: draft, awaiting native review.
- B1 lessons authored: all 300 (c01–c30 × 10, sources in `_src/b1/cNN.js`), 1,163 new vocab ids (no clashes with A1/A2). 37 B1 grammar topics generated from `_src/g/`; every B1 grammar id resolves. Status: draft, awaiting native review. See "B1 log" below.
- B2 lessons authored: all 350 (c01–c35 × 10, sources in `_src/b2/cNN.js`), 1,366 new vocab ids, 27 B2 grammar topics (`_src/g/`), 1,755 exercises / 63 exercise types. Status: draft, awaiting native review. See "B2 log" below.
- C1 lessons authored: all 400 (c01–c40 × 10, sources in `_src/c1/cNN.js`), 1,416 new C1 vocab ids (checked against A1–B2), 23 C1 grammar topics (`_src/g/`), 1,951 exercises / 60 exercise types. Validation: 0 errors, 2 warnings (pre-existing A2 repeated sentences); `scripts/content/build.ts` succeeds (tr: 1,410 lessons). Status: draft, awaiting native review. See "C1 log" below and REVIEW_NOTES.md "## C1".

## Design principles of the Turkish syllabus

1. **Sound system first, then harmony as the engine of everything.** A1 c01 teaches the alphabet and the
   vowel groups (front e i ö ü / back a ı o u; rounded ö ü o u / unrounded e i a ı). Two-way harmony
   (-ler/-lar, -de/-da) and four-way harmony (-ı/-i/-u/-ü) are introduced as soon as the first suffixes
   appear (c03 copula), and every later suffix is presented as a harmony pattern (capital-letter
   notation in grammar: -lAr, -DA, -(y)Im, -sIn …).
2. **One new suffix family at a time, recycled constantly.** Copula → question mi → değil → numbers →
   var/yok → possessive → genitive → locative (+ consonant assimilation) → present continuous →
   accusative (+ softening) → dative/ablative → … Each grammar topic has explicit `affix_exercise`s.
3. **SOV and "suffix instead of preposition"** are made explicit for all three L1s (en/de/bs are SVO-ish
   and prepositional). Bosnian/German learners are told how Turkish cases map (and do not map) onto
   their own case systems; English learners get cases from zero.
4. **Pronoun dropping**: `alt` contains with/without pronoun variants (Ben öğrenciyim / Öğrenciyim).
5. **Register**: sen/siz is introduced in A1 c02 and marked on sentences and vocabulary.

## Grammar topic catalogue (ids → level). Authored topics are listed in "Log".

### A1 (35)
tr-g-alphabet-pronunciation, tr-g-vowel-harmony-two-way, tr-g-vowel-harmony-four-way,
tr-g-personal-pronouns, tr-g-copula-personal-suffixes, tr-g-buffer-consonants,
tr-g-question-particle-mi, tr-g-negation-degil, tr-g-apostrophe-proper-nouns, tr-g-numbers,
tr-g-demonstratives, tr-g-var-yok, tr-g-adjectives, tr-g-possessive-suffixes, tr-g-plural-suffix,
tr-g-genitive-case, tr-g-locative-case, tr-g-consonant-assimilation, tr-g-present-continuous,
tr-g-verb-negation-me, tr-g-infinitive-mek, tr-g-accusative-case, tr-g-consonant-softening,
tr-g-word-order-sov, tr-g-dative-case, tr-g-ablative-case, tr-g-ordinal-numbers,
tr-g-time-expressions, tr-g-telling-time, tr-g-postpositions-basic, tr-g-noun-compounds,
tr-g-instrumental-ile, tr-g-question-words, tr-g-imperative, tr-g-derivational-ci


### A2 (32)
tr-g-past-tense-di, tr-g-past-copula, tr-g-conjunctions-basic, tr-g-conjunction-de-da,
tr-g-polite-requests, tr-g-quantities-measure, tr-g-derivational-lik, tr-g-verbal-noun-me,
tr-g-comparative-superlative, tr-g-aorist, tr-g-ability-ebil, tr-g-suffix-ki,
tr-g-derivational-li-siz, tr-g-reflexive-kendi, tr-g-spatial-nouns, tr-g-imperative-polite,
tr-g-purpose-mek-icin, tr-g-future-tense-ecek, tr-g-need-gerek-lazim, tr-g-optative,
tr-g-necessitative-meli, tr-g-since-dir-beri, tr-g-before-after-clauses,
tr-g-genitive-possessive-chains, tr-g-past-continuous, tr-g-zorunda-obligation,
tr-g-evidential-past-mis, tr-g-indefinite-pronouns, tr-g-suggestions-invitations,
tr-g-third-person-imperative-sin, tr-g-opinion-expressions, tr-g-past-habitual-irdi

### B1
tr-g-participle-en, tr-g-pluperfect-misti, tr-g-nominal-clauses-mesi, tr-g-address-forms,
tr-g-causal-clauses, tr-g-passive-voice, tr-g-conditional-se, tr-g-mesi-gerek, tr-g-participle-dik,
tr-g-participle-ecek, tr-g-causative, tr-g-noun-clauses-dik, tr-g-converb-ince, tr-g-converb-ken,
tr-g-verbal-noun-is, tr-g-mis-reporting, tr-g-purpose-diye, tr-g-conditional-ise,
tr-g-reflexive-reciprocal, tr-g-converb-ip, tr-g-converb-erek, tr-g-future-in-past,
tr-g-ki-conjunction, tr-g-correlative-conjunctions, tr-g-advice-structures, tr-g-converb-meden,
tr-g-concessive-ragmen, tr-g-formal-register, tr-g-colloquial-forms, tr-g-temporal-clauses,
tr-g-similarity-comparison, tr-g-discourse-connectors, tr-g-hypothetical-conditional,
tr-g-wish-keske, tr-g-intention-structures, tr-g-supposition-dir, tr-g-possibility-ebilir

### B2 (preferred ids; chapters defined in curriculum/B2)
tr-g-concessive-clauses, tr-g-converb-dikce, tr-g-mis-gibi, tr-g-irrealis-conditional,
tr-g-compound-tenses, tr-g-necessity-past, tr-g-double-causative, tr-g-impersonal-passive,
tr-g-emphatic-reduplication, tr-g-emphasis-particles, tr-g-discourse-markers-advanced,
tr-g-idioms-deyimler, tr-g-proverbs-atasozleri, tr-g-complex-relative-clauses,
tr-g-nominalization-advanced, tr-g-mek-uzere, tr-g-reported-speech-advanced, tr-g-ki-clauses,
tr-g-converb-ir-maz, tr-g-converb-eli, tr-g-converb-ene-kadar, tr-g-conditional-colloquial-di-mi,
tr-g-word-formation, tr-g-numbers-statistics, tr-g-indirect-questions, tr-g-sentence-final-dir,
tr-g-postpositions-advanced

### C1 (preferred ids; chapters defined in curriculum/C1)
tr-g-mektedir-formal, tr-g-academic-nominalization, tr-g-hedging-modality, tr-g-loan-adverbs-en,
tr-g-stylistic-word-order, tr-g-casina-cesine, tr-g-advanced-suffix-stacking, tr-g-rhetorical-devices,
tr-g-reporting-verbs, tr-g-complex-sentence-chaining, tr-g-ottoman-loan-patterns,
tr-g-literary-narrative-tenses, tr-g-legal-administrative-language, tr-g-conditional-formal,
tr-g-register-variation, tr-g-paraphrase-summary-structures, tr-g-negation-advanced,
tr-g-concessive-advanced, tr-g-causal-advanced, tr-g-advanced-idioms, tr-g-humor-irony,
tr-g-discourse-cohesion, tr-g-emphasis-focus

## Chapter plan

### A1 (20 chapters × 8 lessons; units of 4)
| # | Topic | Grammar introduced |
|---|---|---|
| 01 | Alphabet & pronunciation (ç ğ ı İ ö ş ü), vowel groups | alphabet-pronunciation, vowel-harmony-two-way |
| 02 | Greetings & polite phrases, sen/siz | personal-pronouns |
| 03 | Introducing yourself (Ben Ayşe'yim, öğrenciyim) | copula-personal-suffixes, vowel-harmony-four-way, buffer-consonants |
| 04 | Countries, nationalities, languages | question-particle-mi, negation-degil, apostrophe-proper-nouns |
| 05 | Numbers, age, phone, personal data | numbers |
| 06 | Things around me & colours | demonstratives, var-yok, adjectives |
| 07 | Family | possessive-suffixes, plural-suffix |
| 08 | Friends & describing people | genitive-case |
| 09 | Where is it? Places, home, town | locative-case, consonant-assimilation |
| 10 | What are you doing? Everyday actions | present-continuous, verb-negation-me, infinitive-mek |
| 11 | Food & drinks, breakfast | accusative-case, consonant-softening, word-order-sov |
| 12 | Shopping, money & prices | dative-case, ablative-case |
| 13 | Days, months, seasons, dates | ordinal-numbers, time-expressions |
| 14 | Telling the time | telling-time |
| 15 | Daily routine | postpositions-basic |
| 16 | Home & furniture | noun-compounds |
| 17 | Transport & getting around | instrumental-ile, question-words |
| 18 | Weather & clothes | imperative |
| 19 | Professions & work | derivational-ci |
| 20 | Health & body; A1 wrap-up | (review of possessive, imperative) |

### A2 (25 chapters × 8 lessons)
| # | Topic | Grammar introduced |
|---|---|---|
| 01 | Last weekend | past-tense-di |
| 02 | Where were you? (past of "to be", vardı/yoktu) | past-copula |
| 03 | Everyday conversations & small talk | conjunctions-basic, conjunction-de-da |
| 04 | At the restaurant | polite-requests |
| 05 | Market & grocery shopping | quantities-measure, derivational-lik |
| 06 | Likes, preferences, comparing | verbal-noun-me, comparative-superlative |
| 07 | Hobbies & free time | aorist |
| 08 | Sports | ability-ebil |
| 09 | Clothing & shopping for clothes | suffix-ki, derivational-li-siz, reflexive-kendi |
| 10 | Directions in town | spatial-nouns, imperative-polite |
| 11 | Public transport | purpose-mek-icin |
| 12 | Travel & holidays | future-tense-ecek |
| 13 | At the hotel | need-gerek-lazim |
| 14 | On the telephone | optative |
| 15 | At the doctor | necessitative-meli, since-dir-beri |
| 16 | At the pharmacy | before-after-clauses |
| 17 | Housing & renting | genitive-possessive-chains |
| 18 | Education & school life | past-continuous |
| 19 | At the workplace | zorunda-obligation |
| 20 | Past experiences | evidential-past-mis, indefinite-pronouns |
| 21 | Future plans & dreams | (future + verbal noun review) |
| 22 | Invitations | suggestions-invitations |
| 23 | Celebrations: bayram, wedding, birthday | third-person-imperative-sin |
| 24 | Needs & opinions | opinion-expressions |
| 25 | Then and now | past-habitual-irdi |

### B1 (30 chapters × 10 lessons; units of 5)
| # | Topic | Grammar introduced |
|---|---|---|
| 01 | Job interviews | participle-en |
| 02 | Career history & CV | pluperfect-misti |
| 03 | Professional communication | nominal-clauses-mesi, address-forms |
| 04 | Workplace problems | causal-clauses |
| 05 | Banking | passive-voice |
| 06 | Insurance & contracts | conditional-se |
| 07 | Government offices (nüfus müdürlüğü, e-Devlet, ikamet) | mesi-gerek |
| 08 | Apartment search | participle-dik, participle-ecek |
| 09 | Moving, repairs, neighbours | causative |
| 10 | Healthcare system | noun-clauses-dik |
| 11 | Technology & devices | converb-ince |
| 12 | Social media | converb-ken, verbal-noun-is |
| 13 | News | mis-reporting |
| 14 | Environment | purpose-diye, conditional-ise |
| 15 | Relationships & feelings | reflexive-reciprocal |
| 16 | Storytelling | converb-ip, converb-erek |
| 17 | Childhood memories | future-in-past, ki-conjunction |
| 18 | Opinions & arguments | correlative-conjunctions |
| 19 | Giving advice | advice-structures |
| 20 | Complaints | converb-meden, concessive-ragmen |
| 21 | Formal emails & letters | formal-register |
| 22 | Informal emails & messages | colloquial-forms |
| 23 | Explaining problems | temporal-clauses |
| 24 | Cultural differences | similarity-comparison |
| 25 | Pros & cons | discourse-connectors |
| 26 | Travel problems | hypothetical-conditional |
| 27 | Food culture & recipes | (passive + converb-ip in instructions) |
| 28 | Wishes & regrets | wish-keske |
| 29 | Plans & intentions | intention-structures |
| 30 | Assumptions & probability | supposition-dir, possibility-ebilir |

### B2 / C1
See curriculum/B2/*.json and curriculum/C1/*.json (chapter topics follow the CEFR topic list in the brief).

## Log

- A1 c01–c03 authored (24 lessons). Grammar topics added: alphabet-pronunciation, vowel-harmony-two-way, personal-pronouns, copula-personal-suffixes, vowel-harmony-four-way, buffer-consonants.
- A1 c04–c16 authored (128 lessons total, 650 vocab). Grammar topics added: apostrophe-proper-nouns, adjectives, var-yok, possessive-suffixes, plural-suffix, genitive-case, locative-case, consonant-assimilation, infinitive-mek, word-order-sov, accusative-case, consonant-softening, dative-case, ablative-case, ordinal-numbers, time-expressions, telling-time, postpositions-basic, noun-compounds.
- A1 c17–c20 authored — **A1 complete: 160 lessons, 802 vocab, 29 generated grammar topics** (+11 pre-existing). Grammar topics added: instrumental-ile, question-words, imperative, derivational-ci. All A1 grammar refs in curriculum and lessons resolve. Validation: 0 errors, 101 warnings (refs to not-yet-written A2+ grammar topics).
- **A2 complete: 200 lessons (c01–c25 × 8), 1,048 new vocab ids (no clashes with A1), 27 generated A2 grammar topics** (+5 pre-existing: past-tense-di, future-tense-ecek, need-gerek-lazim, optative, purpose-mek-icin). Validation: 0 errors, 68 warnings (all refs to unauthored B1+ grammar topics).
  - Grammar topics added: past-copula, conjunctions-basic, conjunction-de-da, polite-requests, quantities-measure, derivational-lik, derivational-li-siz, verbal-noun-me, comparative-superlative, aorist, ability-ebil, suffix-ki, reflexive-kendi, spatial-nouns, imperative-polite, necessitative-meli, since-dir-beri, before-after-clauses, genitive-possessive-chains, past-continuous, zorunda-obligation, evidential-past-mis, indefinite-pronouns, suggestions-invitations, third-person-imperative-sin, opinion-expressions, past-habitual-irdi.
  - Generator: gen.js reads `_src/a2/` → `lessons/a2/`; fails on duplicate vocab ids, unknown review ids, Cyrillic characters, and any `status` other than "draft". h.js: added `TF` (true/false options); `W()` checklist items without ` // ` (pure Turkish forms such as "-mAyI umuyorum") are copied to en/de/bs. Vocab `id:` overrides are the slug only (gen adds `tr-v-`).
  - Exercise types used in A2: 66 of the explicit union — everything except `flashcards` (not in the exercise union), `image_to_word` / `word_to_image` (no image assets) and `article_selection` (Turkish has no articles). Image-free stand-ins: `describe_image` uses an imagined scene described in the prompt.
  - Schema notes: no `question`/`postposition` pos (used `determiner`/`preposition`), reading genres limited to the enum (no `informational`), reading questions limited to true_false/mc_comprehension/main_idea/specific_information/contextual_vocabulary.
  - Native-review focus: Bosnian translations (Latin only, ijekavian), etymology notes on Bosnian turcisms, culture facts (holiday dates, Kurban Bayramı length, Marmaray 2013, Boğaz Köprüsü 1973, Yeşilçam film counts, MHRS/e-Nabız, LGS/YKS), -mIş vs -DI choices, -sIn wishes and their Bosnian equivalents, accepted alternatives in input exercises.

## B1 log

- Generator: gen.js reads `_src/b1/` → `lessons/b1/`; curriculum c11–c30 from `outline-b1.js`. Guards unchanged (Cyrillic, status ≠ draft, duplicate vocab ids, unknown review ids, focus not in sentence).
- **B1 complete: 300 lessons (c01–c30 × 10), 1,163 new B1 vocab ids, 37 B1 grammar topics.** Grammar authored: participle-en, pluperfect-misti, nominal-clauses-mesi, address-forms, causal-clauses, passive-voice, conditional-se, mesi-gerek, participle-dik, participle-ecek, causative, noun-clauses-dik, converb-ince, converb-ken, verbal-noun-is, mis-reporting, purpose-diye, conditional-ise, reflexive-reciprocal, converb-ip, converb-erek, future-in-past, ki-conjunction, correlative-conjunctions, advice-structures, converb-meden, concessive-ragmen, formal-register, colloquial-forms, temporal-clauses, similarity-comparison, discourse-connectors, hypothetical-conditional, wish-keske, intention-structures, supposition-dir, possibility-ebilir. Validation: 0 errors, 52 warnings (2 pre-existing A1/A2 repeated sentences + 50 refs to unauthored B2/C1 grammar topics from the B2/C1 blueprints; no B1 file references an unauthored topic).
- gen.js: grammar rule bodies without " // " (pure Turkish forms) are copied to en/de/bs.
- Content: 3–10 new vocab per lesson with example sentences (en/de/bs); lesson pattern v/g/r/d/c/g/l/s/w/x; 30 dialogues, 30+ long readings (fictional ones labelled "kurgusal" in the text) with glossary, questions and full en/de/bs translation; 30 culture notes; 1,426 exercises.
- Exercise types used in B1 (61): word_matching, word_categorization, correct_sentence_selection, dialogue_comprehension, sentence_transformation, listen_select, dictation, vocabulary_in_context, answer_spoken_question, sentence_ordering, translate_sentence, affix_exercise, open_question, word_ordering, extended_listening, fill_blank, appropriate_response, roleplay, vocabulary_recall, multiple_blanks, true_false, complete_sentence, specific_information, listen_complete, scenario_decision, grammar_correction, tense_selection, case_selection, speaker_intention, repeat_sentence, presentation, free_conversation, short_message, mc_comprehension, formal_email, guided_conversation, verb_conjugation, antonym_selection, read_aloud, multiple_choice_translation, informal_email, synonym_selection, text_correction, interactive_conversation, spoken_dialogue, description, listen_match, listen_type, story, match_headings, essay, main_idea, argument, contextual_vocabulary, summarization, describe_image, reverse_translation, pronunciation, write_word, identify_spoken_word, definition_matching.
- Schema workarounds (B1): `üzere` tagged pos `preposition` (no postposition in the enum); reading question types limited to the 5-value enum; describe_image uses a scene described in the prompt (no image assets).
- Native-review points (B1): (1) legal/administrative facts – Labour Law 4857 leave, kıdem tazminatı, SGK, FAST, DASK, e-Devlet, MHRS, IMEI registration, emlakçı fee/deposit, Law 6502 (14-day withdrawal, 2-year warranty, tüketici hakem heyeti), residence-permit 60-day window, dilekçe format; (2) emergency numbers 112 (old 155/156/110), jandarma, kaza tespit tutanağı, BiH 122/123/124; (3) passenger-rights article (c26 l4) kept deliberately general – check against SHY-YOLCU; (4) culture facts – 11 Nov afforestation day, meddah (UNESCO), Hıdrellez (UNESCO, North Macedonia + Türkiye), Gaziantep/Hatay UNESCO gastronomy cities, YKS/ÖSYM, otogar/muavin/seat customs, tersine göç; (5) recipes (mercimek çorbası, yayla çorbası, kısır, gözleme) – measures and steps; (6) colloquial spellings and `reg` tags (gelcem, napıyosun, kanka, harbi, trip atmak); (7) Turkish–Bosnian false friends and turcisms (merak, bayağı/bajagi, gübre/đubre, inšallah, kismet, mašallah, nafaka, hajir); (8) proverbs and tekerlemeler; (9) -DIr supposition vs. factual -DIr, -mAyAbilir vs. -(y)AmAz, keşke + -sA / -sAydI, -mAlIydI; (10) accepted alternatives in free-order input exercises; (11) Bosnian (Latin, ijekavian) and German translations overall.
- Open: B2/C1 grammar topics referenced by the B2/C1 blueprints are not authored (validator warnings). Nothing in B1 is reviewed; all files status "draft".

## B2 log

- Sources: `_src/b2/cNN.js` (same compact format as B1; `_src/b2/_x.js` helper builds the review-lesson vocab list), grammar in `_src/g/*.js` (level B2). gen.js reads `_src/b2/` → `lessons/b2/`. A1–B1 output is unchanged by the B2 additions.
- Lesson pattern per chapter (from outline-b2.js): v r g l w d g c s x. B2 readings: Turkish text + glossary (en/de/bs) + comprehension questions in Turkish, no full parallel translation. Fictional texts say so in the Turkish text ("kurgusal") and in the intro.
- New vocabulary is checked against all A1–B1 ids and forms; words already taught are listed as review vocabulary instead.

| # | Chapter | Grammar topic | Status |
|---|---|---|---|
| 01 | Medya ve Basın | reported-speech-advanced | done |
| 02 | Şehir Hayatı ve Kentsel Dönüşüm | nominalization-advanced | done |
| 03 | Uzaktan Çalışma ve Denge | concessive-clauses | done |
| 04 | Eğitim Sistemleri | converb-dikce | done |
| 05 | Bilim, Teknoloji ve Yapay Zekâ | impersonal-passive | done |
| 06 | Çevre ve İklim | irrealis-conditional | done |
| 07 | Sağlık ve Yaşam Tarzı | necessity-past | done |
| 08 | Ekonomi ve Tüketim | numbers-statistics | done |
| 09 | Göç ve Diaspora | compound-tenses | done |
| 10 | Sinema ve Televizyon | mis-gibi | done |
| 11 | Edebiyat | complex-relative-clauses | done |
| 12 | Müzik ve Gelenekler | emphatic-reduplication | done |
| 13 | Günlük Hayatta Deyimler | idioms-deyimler | done |
| 14 | Atasözleri | proverbs-atasozleri | done |
| 15 | Aile ve Toplumsal Cinsiyet | ki-clauses | done |
| 16 | Siyaset ve Vatandaşlık | sentence-final-dir | done |
| 17 | Hukuk ve Haklar | double-causative | done |
| 18 | Tüketici Hakları | mek-uzere | done |
| 19 | Turizm ve Seyahat Kültürü | converb-ir-maz | done |
| 20 | Spor ve Toplum | converb-eli | done |
| 21 | Yöresel Mutfak | converb-ene-kadar | done |
| 22 | İlişkiler ve Çatışma | conditional-colloquial-di-mi | done |
| 23 | Dil ve Kimlik | word-formation | done |
| 24 | Psikoloji ve Duygular | emphasis-particles | done |
| 25 | İş Dünyası ve Girişimcilik | indirect-questions | done |
| 26 | Toplantılar ve Müzakere | discourse-markers-advanced | done |
| 27 | Sunumlar | postpositions-advanced | done |
| 28 | Gönüllülük ve Sivil Toplum | complex-relative-clauses | done |
| 29 | Şehirler ve Mimari | postpositions-advanced | done |
| 30 | Cumhuriyet Tarihi | compound-tenses | done |
| 31 | Balkanlarda Osmanlı Mirası | word-formation | done |
| 32 | Dijital Hayat ve Mahremiyet | impersonal-passive | done |
| 33 | Münazara | concessive-clauses | done |
| 34 | Deneme Yazmak | discourse-markers-advanced | done |
| 35 | Toplumun Geleceği | irrealis-conditional, concessive-clauses, compound-tenses | done |

- **B2 complete: 350 lessons (c01–c35 × 10), 1,366 new B2 vocab ids (checked against A1–B1), 27 B2 grammar topics, 1,755 exercises across 63 distinct exercise types.** All files have status "draft". Validation: 0 errors, 25 warnings (2 pre-existing A1/A2 repeated sentences and 23 references to C1 grammar topics that are not written yet; no B2 file references a missing topic). `scripts/content/build.ts` succeeds (tr: 1,010 lessons).
- Open: native review of all B2 content (see REVIEW_NOTES.md "## B2"). C1 has since been written (see C1 log).

## C1 log

- Sources: `_src/c1/cNN.js` (same compact format as B2; `_src/c1/_x.js` `fin()` fills review lists: lesson n reviews lesson n-1, lesson 10 reviews the whole chapter). Grammar in `_src/g/*.js` (level C1). gen.js reads `_src/c1/` → `lessons/c1/`; A1–B2 output unchanged.
- Lesson pattern per chapter (from outline-c1.js): v r g l w d g c s x. Readings: Turkish text + glossary + Turkish questions, no parallel translation. Fictional texts are labelled in the Turkish text ("Bu kurgusal bir örnektir.") and in the intro.
- Status: 400 C1 lessons, 1416 new C1 vocab ids (checked against A1–B2), 1951 exercises, 60 exercise types, 23 C1 grammar topics. All status "draft".

| # | Chapter | Grammar topic | Status |
|---|---|---|---|
| 01 | Akademik Yazım | academic-nominalization | done |
| 02 | Bilim İletişimi | mektedir-formal | done |
| 03 | Kesinlik ve Olasılık | hedging-modality | done |
| 04 | Alıntı Zarflar | loan-adverbs-en | done |
| 05 | Devrik Cümle ve Vurgu | stylistic-word-order | done |
| 06 | Edebî Dil | casina-cesine | done |
| 07 | Ek Yığılması | advanced-suffix-stacking | done |
| 08 | Hitabet ve Söylev | rhetorical-devices | done |
| 09 | Kaynak Gösterme | reporting-verbs | done |
| 10 | Uzun Cümleler | complex-sentence-chaining | done |
| 11 | Osmanlıca Mirası | ottoman-loan-patterns | done |
| 12 | Edebî Anlatıda Zamanlar | literary-narrative-tenses | done |
| 13 | Hukuk ve Yönetim Dili | legal-administrative-language | done |
| 14 | Resmî Şart Yapıları | conditional-formal | done |
| 15 | Üslup Farklılıkları | register-variation | done |
| 16 | Özetleme ve Yeniden İfade | paraphrase-summary-structures | done |
| 17 | Olumsuzluğun İncelikleri | negation-advanced | done |
| 18 | İleri Düzey Karşıtlık | concessive-advanced | done |
| 19 | Neden ve Sonuç | causal-advanced | done |
| 20 | İleri Düzey Deyimler | advanced-idioms | done |
| 21 | Mizah ve İroni | humor-irony | done |
| 22 | Metinde Bağdaşıklık | discourse-cohesion | done |
| 23 | Vurgu ve Odak | emphasis-focus | done |
| 24 | Felsefe ve Etik | hedging-modality | done |
| 25 | Ekonomi ve Küreselleşme | academic-nominalization | done |
| 26 | Tıp ve Biyoetik | mektedir-formal | done |
| 27 | Psikoloji ve Toplum | reporting-verbs | done |
| 28 | Sanat Eleştirisi | stylistic-word-order | done |
| 29 | Gazetecilik ve Köşe Yazıları | rhetorical-devices | done |
| 30 | Diplomasi ve Uluslararası İlişkiler | register-variation | done |
| 31 | Ağızlar ve Bölgesel Farklılıklar | register-variation | done |
| 32 | Türk Şiiri | ottoman-loan-patterns casina-cesine | done |
| 33 | Tiyatro ve Sahne Sanatları | literary-narrative-tenses | done |
| 34 | Liderlik ve Yönetim | discourse-cohesion | done |
| 35 | Çatışma Çözümü | concessive-advanced | done |
| 36 | Çeviri ve Tercümanlık | paraphrase-summary-structures | done |
| 37 | Kamu Yönetimi | legal-administrative-language | done |
| 38 | Sürdürülebilirlik ve Enerji | causal-advanced | done |
| 39 | Medya Okuryazarlığı | reporting-verbs hedging-modality | done |
| 40 | C1 Bitirme | academic-nominalization hedging-modality discourse-cohesion emphasis-focus | done |

- **C1 complete: 400 lessons (c01–c40 × 10).** Schema limits met: reading questions limited to true_false / mc_comprehension / main_idea / specific_information / contextual_vocabulary; fixed genre and rubric lists; unknown types (e.g. `report`, `register_choice`, `error_detection`, `listen_order`) rejected – reports written as `description` / `formal_email` / `essay`; no postposition POS (`preposition` used). `speaker_intention` needs audio or a lesson dialogue.
- Open: native review of all C1 content and verification of every factual claim listed in REVIEW_NOTES.md "## C1".

## Spanish/French translations of this course (es, fr)

`es`/`fr` in this course come from the translation memory in `i18n/<lang>/` (see `content/i18n/README.md`), not from
the generators. After regenerating anything run `cd scripts && npx tsx content/apply-translations.ts tr` and
then validate/build. Never edit `es`/`fr` directly in the lesson JSON or in `_src`.
Status: es done 2026-12-25 (37,444 unique strings, 40,021 of 40,021 maps; see "es translations" below), fr done
2026-12-26 (37,444 unique strings, 40,021 of 40,021 maps; see "fr translations" below).

## es translations (Spanish explanations for this course)

`es` comes from the translation memory `content/tr/i18n/es/<part>.json` (see `content/i18n/README.md`), applied with
`cd scripts && npx tsx content/apply-translations.ts tr` after every generator run (generate → apply-translations →
validate → build). Never write `es` into `_src` or directly into the lesson JSON.
Resume: `npx tsx content/extract-translations.ts tr es` (counts + batches in `scratch/i18n/tr/es/`), translate a batch
into `{"<key>": "<Spanish>"}`, `npx tsx content/merge-translations.ts tr es <file>`, apply, validate.
The Turkish material (words, sentences, suffixes, quoted forms) stays Turkish; only the English explanations,
instructions, translations and glosses are translated from English (cross-checked with German/Bosnian), European
Spanish, *tú* in instructions, *usted* for Turkish *siz* in formal dialogue.

<!-- ES-STATUS-START -->
Status 2026-12-25 (unique source strings):

| part | unique | done | missing |
|---|---|---|---|
| a1 | 3802 | 3802 | 0 |
| a2 | 5850 | 5850 | 0 |
| b1 | 6479 | 6479 | 0 |
| b2 | 6946 | 6946 | 0 |
| c1 | 7820 | 7820 | 0 |
| grammar | 2807 | 2807 | 0 |
| curriculum | 3529 | 3529 | 0 |
| other | 211 | 211 | 0 |
| total | 37444 | 37444 | 0 |
<!-- ES-STATUS-END -->

Done 2026-12-25: all 40,021 localized fields have `es` (validate INFO: es 40,021 of 40,021); 0 stale, 0 unused
memory entries; crude-word check of the memory clean; regeneration test (generator → apply-translations) reproduces
the course byte for byte.

## fr translations (French explanations for this course)

`fr` comes from the translation memory `content/tr/i18n/fr/<part>.json` (same workflow as `es`, see
`content/i18n/README.md`), applied with `cd scripts && npx tsx content/apply-translations.ts tr fr` after every
generator run (generate → apply-translations tr es / tr fr → validate → build). Never write `fr` into `_src` or
directly into the lesson JSON. Status: draft (machine-assisted, not reviewed by a native speaker).
Resume: `npx tsx content/extract-translations.ts tr fr` (counts + batches in `scratch/i18n/tr/fr/`), translate a batch
into `{"<key>": "<French>"}`, `npx tsx content/merge-translations.ts tr fr <file>`, apply, validate.
The Turkish material (words, sentences, suffixes, quoted forms) stays Turkish; only the English explanations,
instructions, translations and glosses are translated (standard French, *vous* in instructions, *tu* between
friends, *vous* for Turkish *siz*; English/German comparisons in the grammar notes adapted to French, Bosnian
comparisons kept; "Türkiye" used throughout, also where the English source says "Turkey"). About 2,400 strings were
reused from the `fr` memories of the other courses (identical English strings, checked); curriculum titles built
from fixed templates use the same French template prefixes as the other courses.

<!-- FR-STATUS-START -->
Status 2026-12-26 (unique source strings; 40,021 of 40,021 maps filled):

| part | unique | done | missing |
|---|---|---|---|
| a1 | 3802 | 3802 | 0 |
| a2 | 5850 | 5850 | 0 |
| b1 | 6479 | 6479 | 0 |
| b2 | 6946 | 6946 | 0 |
| c1 | 7820 | 7820 | 0 |
| grammar | 2807 | 2807 | 0 |
| curriculum | 3529 | 3529 | 0 |
| other | 211 | 211 | 0 |
| total | 37444 | 37444 | 0 |
<!-- FR-STATUS-END -->

Done 2026-12-26: all 40,021 localized fields have `fr`; 0 stale, 0 unused memory entries; Cyrillic, crude-word and
empty-value checks of the memory clean; regeneration test (generator → apply-translations tr es / tr fr) reproduces
the course byte for byte.
