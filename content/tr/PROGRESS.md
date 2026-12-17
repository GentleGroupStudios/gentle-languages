# Turkish (tr) course — progress & master plan

Target language: Turkish. Instruction languages (all required): **en, de, bs** (tr optional in L10n).
Everything is `"status": "draft"`. Validate with `cd scripts && npx tsx content/validate.ts --lang tr --quiet`.

## Status

- **Source of truth for A1/A2/B2/C1:** compact sources in `content/tr/_src/` (h.js helpers, gen.js generator,
  levels.js, outline-*.js blueprints, cNN.js A1 lessons, g/*.js grammar topics). Regenerate + validate with
  `sh content/tr/_src/run.sh`. Do not hand-edit generated JSON for those parts; edit _src and regenerate.
  B1 curriculum files and the pre-existing grammar/reading JSON are hand-maintained and untouched by gen.js.
- Blueprints: A1 (20×8), A2 (25×8), B2 (35×10), C1 (40×10) — done. B1 (hand-written) has 10 of 30 chapters.
- A1 lessons authored: all 160 (c01–c20). See Log.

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
