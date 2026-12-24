# Content coverage

Generated 2026-12-24 by `scripts/content/coverage-report.ts` from `content/dist`. All counts are real file counts.

**Review status:** all content is AI-assisted and has the status `draft` unless shown otherwise. Nothing has been professionally reviewed yet. Planning targets are the project targets per target language, not CEFR requirements.

## Summary per target language

| Target language | Chapters planned | Lessons authored / planned / target | Vocabulary (target) | Exercises | Grammar topics | Readings | Dialogues | L10n maps complete |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| English | 150 / 150 | 1410 / 1410 / 1,410 | 5216 (7,800) | 25024 | 128 | 0 | 0 | 100% |
| German (Deutsch) | 150 / 150 | 1410 / 1410 / 1,410 | 4478 (7,800) | 20751 | 170 | 20 | 15 | 100% |
| Turkish (Türkçe) | 150 / 150 | 1410 / 1410 / 1,410 | 5795 (7,800) | 26954 | 154 | 9 | 0 | 100% |
| Bosnian (Bosanski) | 150 / 150 | 1410 / 1410 / 1,410 | 5132 (7,800) | 24680 | 175 | 0 | 0 | 100% |
| Spanish (Español) | 150 / 150 | 1410 / 1410 / 1,410 | 5513 (7,800) | 27766 | 203 | 0 | 0 | 100% |
| French (Français) | 150 / 150 | 1410 / 1410 / 1,410 | 5749 (7,800) | 27908 | 220 | 0 | 0 | 100% |

**Totals:** 8460 of 8460 planned lesson slots authored (project target 8,460); 31883 vocabulary entries (target 46,800); 153083 exercises; 1050 grammar topics; 29 readings; 15 library dialogues.

Course pairs: all 30 directed combinations are served from these 6 target-language packages. Each package carries explanations and translations for the other languages, so a lesson is written once per target language and localized per instruction language. Translations into es, fr are optional for now (see REQUIRED_TRANSLATION_LANGS in scripts/content/schema.ts) and fall back to English.

## Exercises by skill (all languages)

| Skill | Exercises |
|---|---:|
| vocabulary | 86647 |
| grammar | 23719 |
| listening | 15823 |
| writing | 8156 |
| speaking | 7902 |
| reading | 7637 |
| communication | 3199 |

Exercise types used in content: 70 of 70 types in the engine catalog.

## Audio

No pre-recorded or pre-generated audio files are shipped. Exercises carry `audio.text`; the app plays it with server TTS when Azure Speech is configured, otherwise with the device text-to-speech. Synthetic voices are never presented as native-speaker recordings.

## English (target `en`, instruction languages: de, tr, bs; optional: es, fr)

| Level | Chapters (target) | Lessons authored / planned (target) | Vocabulary (target) | Exercises | vocab | grammar | reading | writing | listening | speaking | communication | Grammar topics | Readings | Dialogues | Status |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| A1 | 20 (20) | 160 / 160 (160) | 793 (800) | 2986 | 1945 | 442 | 83 | 77 | 281 | 100 | 58 | 31 | 0 | 0 | draft: 160 |
| A2 | 25 (25) | 200 / 200 (200) | 1083 (1000) | 4127 | 2567 | 528 | 223 | 154 | 416 | 126 | 113 | 27 | 0 | 0 | draft: 200 |
| B1 | 30 (30) | 300 / 300 (300) | 1214 (1500) | 5564 | 3274 | 761 | 311 | 240 | 561 | 291 | 126 | 25 | 0 | 0 | draft: 300 |
| B2 | 35 (35) | 350 / 350 (350) | 1054 (2000) | 5939 | 3224 | 880 | 482 | 269 | 555 | 369 | 160 | 25 | 0 | 0 | draft: 350 |
| C1 | 40 (40) | 400 / 400 (400) | 1072 (2500) | 6408 | 3586 | 872 | 562 | 347 | 555 | 330 | 156 | 20 | 0 | 0 | draft: 400 |

Translation completeness: 63859 of 63859 multilingual text fields have all required instruction languages (100%).
Optional `es` translations: 0 of 63859 present (0%); missing ones fall back to English.
Optional `fr` translations: 0 of 63859 present (0%); missing ones fall back to English.

<details><summary>Per chapter</summary>

| Chapter | Topic | Lessons authored / planned | Exercises |
|---|---|---:|---:|
| en-a1-c01 | greetings | 8 / 8 | 150 |
| en-a1-c02 | introductions | 8 / 8 | 149 |
| en-a1-c03 | countries | 8 / 8 | 150 |
| en-a1-c04 | personal-details | 8 / 8 | 151 |
| en-a1-c05 | objects | 8 / 8 | 149 |
| en-a1-c06 | family | 8 / 8 | 143 |
| en-a1-c07 | people | 8 / 8 | 150 |
| en-a1-c08 | work | 8 / 8 | 148 |
| en-a1-c09 | food | 8 / 8 | 151 |
| en-a1-c10 | cafe | 8 / 8 | 148 |
| en-a1-c11 | shopping | 8 / 8 | 149 |
| en-a1-c12 | time | 8 / 8 | 150 |
| en-a1-c13 | time | 8 / 8 | 150 |
| en-a1-c14 | daily-routine | 8 / 8 | 148 |
| en-a1-c15 | free-time | 8 / 8 | 150 |
| en-a1-c16 | home | 8 / 8 | 151 |
| en-a1-c17 | town | 8 / 8 | 150 |
| en-a1-c18 | weather | 8 / 8 | 151 |
| en-a1-c19 | health | 8 / 8 | 148 |
| en-a1-c20 | past | 8 / 8 | 150 |
| en-a2-c01 | people | 8 / 8 | 162 |
| en-a2-c02 | free-time | 8 / 8 | 171 |
| en-a2-c03 | travel | 8 / 8 | 163 |
| en-a2-c04 | people | 8 / 8 | 162 |
| en-a2-c05 | people | 8 / 8 | 168 |
| en-a2-c06 | incidents | 8 / 8 | 166 |
| en-a2-c07 | experiences | 8 / 8 | 169 |
| en-a2-c08 | home | 8 / 8 | 165 |
| en-a2-c09 | work | 8 / 8 | 165 |
| en-a2-c10 | plans | 8 / 8 | 166 |
| en-a2-c11 | social | 8 / 8 | 166 |
| en-a2-c12 | future | 8 / 8 | 166 |
| en-a2-c13 | shopping | 8 / 8 | 161 |
| en-a2-c14 | opinions | 8 / 8 | 165 |
| en-a2-c15 | health | 8 / 8 | 166 |
| en-a2-c16 | rules | 8 / 8 | 162 |
| en-a2-c17 | shopping | 8 / 8 | 160 |
| en-a2-c18 | food | 8 / 8 | 167 |
| en-a2-c19 | transport | 8 / 8 | 167 |
| en-a2-c20 | technology | 8 / 8 | 164 |
| en-a2-c21 | celebrations | 8 / 8 | 163 |
| en-a2-c22 | relationships | 8 / 8 | 165 |
| en-a2-c23 | sports | 8 / 8 | 165 |
| en-a2-c24 | belongings | 8 / 8 | 162 |
| en-a2-c25 | learning | 8 / 8 | 171 |
| en-b1-c01 | life | 10 / 10 | 196 |
| en-b1-c02 | daily-life | 10 / 10 | 185 |
| en-b1-c03 | memories | 10 / 10 | 185 |
| en-b1-c04 | stories | 10 / 10 | 184 |
| en-b1-c05 | relationships | 10 / 10 | 183 |
| en-b1-c06 | housing | 10 / 10 | 182 |
| en-b1-c07 | community | 10 / 10 | 185 |
| en-b1-c08 | services | 10 / 10 | 182 |
| en-b1-c09 | money | 10 / 10 | 178 |
| en-b1-c10 | life | 10 / 10 | 173 |
| en-b1-c11 | work | 10 / 10 | 181 |
| en-b1-c12 | work | 10 / 10 | 180 |
| en-b1-c13 | work | 10 / 10 | 180 |
| en-b1-c14 | work | 10 / 10 | 191 |
| en-b1-c15 | health | 10 / 10 | 190 |
| en-b1-c16 | health | 10 / 10 | 190 |
| en-b1-c17 | technology | 10 / 10 | 190 |
| en-b1-c18 | technology | 10 / 10 | 189 |
| en-b1-c19 | media | 10 / 10 | 189 |
| en-b1-c20 | media | 10 / 10 | 181 |
| en-b1-c21 | environment | 10 / 10 | 189 |
| en-b1-c22 | imagination | 10 / 10 | 196 |
| en-b1-c23 | shopping | 10 / 10 | 189 |
| en-b1-c24 | mystery | 10 / 10 | 185 |
| en-b1-c25 | culture | 10 / 10 | 188 |
| en-b1-c26 | travel | 10 / 10 | 184 |
| en-b1-c27 | education | 10 / 10 | 185 |
| en-b1-c28 | society | 10 / 10 | 182 |
| en-b1-c29 | entertainment | 10 / 10 | 188 |
| en-b1-c30 | education | 10 / 10 | 184 |
| en-b2-c01 | adapting-to-change | 10 / 10 | 178 |
| en-b2-c02 | memories-and-past-habits | 10 / 10 | 173 |
| en-b2-c03 | meetings | 10 / 10 | 178 |
| en-b2-c04 | negotiations | 10 / 10 | 176 |
| en-b2-c05 | presentations | 10 / 10 | 174 |
| en-b2-c06 | professional-emails | 10 / 10 | 165 |
| en-b2-c07 | decisions-and-regrets | 10 / 10 | 163 |
| en-b2-c08 | news-media | 10 / 10 | 177 |
| en-b2-c09 | misinformation | 10 / 10 | 171 |
| en-b2-c10 | workplace | 10 / 10 | 181 |
| en-b2-c11 | careers | 10 / 10 | 168 |
| en-b2-c12 | money | 10 / 10 | 182 |
| en-b2-c13 | consumerism | 10 / 10 | 176 |
| en-b2-c14 | science | 10 / 10 | 173 |
| en-b2-c15 | health | 10 / 10 | 168 |
| en-b2-c16 | digital-life | 10 / 10 | 168 |
| en-b2-c17 | artificial-intelligence | 10 / 10 | 164 |
| en-b2-c18 | review | 10 / 10 | 165 |
| en-b2-c19 | climate | 10 / 10 | 182 |
| en-b2-c20 | sustainability | 10 / 10 | 183 |
| en-b2-c21 | cities | 10 / 10 | 175 |
| en-b2-c22 | education | 10 / 10 | 173 |
| en-b2-c23 | society | 10 / 10 | 169 |
| en-b2-c24 | identity | 10 / 10 | 166 |
| en-b2-c25 | generations | 10 / 10 | 150 |
| en-b2-c26 | arts | 10 / 10 | 182 |
| en-b2-c27 | literature | 10 / 10 | 147 |
| en-b2-c28 | idioms | 10 / 10 | 175 |
| en-b2-c29 | law | 10 / 10 | 167 |
| en-b2-c30 | crime | 10 / 10 | 172 |
| en-b2-c31 | ethics | 10 / 10 | 151 |
| en-b2-c32 | argument | 10 / 10 | 167 |
| en-b2-c33 | academic-english | 10 / 10 | 169 |
| en-b2-c34 | globalization | 10 / 10 | 158 |
| en-b2-c35 | exam-practice | 10 / 10 | 153 |
| en-c1-c01 | academic-writing | 10 / 10 | 184 |
| en-c1-c02 | academic-stance | 10 / 10 | 178 |
| en-c1-c03 | sources-citation | 10 / 10 | 172 |
| en-c1-c04 | summarizing | 10 / 10 | 170 |
| en-c1-c05 | reports-proposals | 10 / 10 | 166 |
| en-c1-c06 | lectures | 10 / 10 | 176 |
| en-c1-c07 | emphasis | 10 / 10 | 168 |
| en-c1-c08 | rhetoric-emphasis | 10 / 10 | 175 |
| en-c1-c09 | cohesion | 10 / 10 | 174 |
| en-c1-c10 | register | 10 / 10 | 164 |
| en-c1-c11 | idioms-imagery | 10 / 10 | 170 |
| en-c1-c12 | phrasal-verbs | 10 / 10 | 158 |
| en-c1-c13 | collocations-precision | 10 / 10 | 180 |
| en-c1-c14 | humour-irony | 10 / 10 | 166 |
| en-c1-c15 | law-principles | 10 / 10 | 180 |
| en-c1-c16 | law-courts | 10 / 10 | 161 |
| en-c1-c17 | scientific-method | 10 / 10 | 162 |
| en-c1-c18 | science-communication | 10 / 10 | 163 |
| en-c1-c19 | economics-markets | 10 / 10 | 180 |
| en-c1-c20 | economics-policy | 10 / 10 | 168 |
| en-c1-c21 | political-institutions | 10 / 10 | 176 |
| en-c1-c22 | political-rhetoric | 10 / 10 | 140 |
| en-c1-c23 | journalism | 10 / 10 | 166 |
| en-c1-c24 | media-bias | 10 / 10 | 137 |
| en-c1-c25 | literature-prose | 10 / 10 | 157 |
| en-c1-c26 | literature-poetry-drama | 10 / 10 | 156 |
| en-c1-c27 | philosophy | 10 / 10 | 150 |
| en-c1-c28 | psychology | 10 / 10 | 165 |
| en-c1-c29 | technology-society | 10 / 10 | 154 |
| en-c1-c30 | global-challenges | 10 / 10 | 161 |
| en-c1-c31 | professional-writing | 10 / 10 | 143 |
| en-c1-c32 | meetings-leadership | 10 / 10 | 156 |
| en-c1-c33 | negotiation | 10 / 10 | 150 |
| en-c1-c34 | conflict-mediation | 10 / 10 | 154 |
| en-c1-c35 | mediation | 10 / 10 | 138 |
| en-c1-c36 | public-speaking | 10 / 10 | 140 |
| en-c1-c37 | debate | 10 / 10 | 138 |
| en-c1-c38 | career-advanced | 10 / 10 | 140 |
| en-c1-c39 | data-reports | 10 / 10 | 139 |
| en-c1-c40 | c1-exam-practice | 10 / 10 | 133 |

</details>

## German (Deutsch) (target `de`, instruction languages: en, tr, bs; optional: es, fr)

| Level | Chapters (target) | Lessons authored / planned (target) | Vocabulary (target) | Exercises | vocab | grammar | reading | writing | listening | speaking | communication | Grammar topics | Readings | Dialogues | Status |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| A1 | 20 (20) | 160 / 160 (160) | 760 (800) | 2808 | 1912 | 407 | 58 | 79 | 231 | 58 | 63 | 35 | 4 | 3 | draft: 160 |
| A2 | 25 (25) | 200 / 200 (200) | 655 (1000) | 3430 | 1983 | 585 | 138 | 161 | 313 | 214 | 36 | 30 | 4 | 3 | draft: 200 |
| B1 | 30 (30) | 300 / 300 (300) | 650 (1500) | 3851 | 2014 | 674 | 256 | 154 | 380 | 210 | 163 | 32 | 4 | 3 | draft: 300 |
| B2 | 35 (35) | 350 / 350 (350) | 1222 (2000) | 5334 | 3397 | 595 | 355 | 138 | 491 | 156 | 202 | 34 | 4 | 3 | draft: 350 |
| C1 | 40 (40) | 400 / 400 (400) | 1191 (2500) | 5328 | 3563 | 518 | 349 | 105 | 496 | 91 | 206 | 39 | 4 | 3 | draft: 400 |

Translation completeness: 44047 of 44047 multilingual text fields have all required instruction languages (100%).
Optional `es` translations: 0 of 44047 present (0%); missing ones fall back to English.
Optional `fr` translations: 0 of 44047 present (0%); missing ones fall back to English.

<details><summary>Per chapter</summary>

| Chapter | Topic | Lessons authored / planned | Exercises |
|---|---|---:|---:|
| de-a1-c01 | greetings | 8 / 8 | 142 |
| de-a1-c02 | introductions | 8 / 8 | 139 |
| de-a1-c03 | countries-languages | 8 / 8 | 140 |
| de-a1-c04 | objects | 8 / 8 | 141 |
| de-a1-c05 | numbers-personal-details | 8 / 8 | 139 |
| de-a1-c06 | jobs | 8 / 8 | 138 |
| de-a1-c07 | family | 8 / 8 | 134 |
| de-a1-c08 | describing-people-colors | 8 / 8 | 143 |
| de-a1-c09 | food-drink | 8 / 8 | 145 |
| de-a1-c10 | shopping | 8 / 8 | 141 |
| de-a1-c11 | days-months-dates | 8 / 8 | 152 |
| de-a1-c12 | time-appointments | 8 / 8 | 141 |
| de-a1-c13 | daily-routine | 8 / 8 | 137 |
| de-a1-c14 | home-furniture | 8 / 8 | 141 |
| de-a1-c15 | town-directions | 8 / 8 | 141 |
| de-a1-c16 | transportation | 8 / 8 | 142 |
| de-a1-c17 | weather | 8 / 8 | 141 |
| de-a1-c18 | health | 8 / 8 | 139 |
| de-a1-c19 | past-weekend | 8 / 8 | 135 |
| de-a1-c20 | questions-sentence-structure | 8 / 8 | 137 |
| de-a2-c01 | small-talk | 8 / 8 | 147 |
| de-a2-c02 | hobbies | 8 / 8 | 136 |
| de-a2-c03 | sports | 8 / 8 | 143 |
| de-a2-c04 | past-experiences | 8 / 8 | 134 |
| de-a2-c05 | restaurant | 8 / 8 | 142 |
| de-a2-c06 | grocery-shopping | 8 / 8 | 141 |
| de-a2-c07 | clothing | 8 / 8 | 139 |
| de-a2-c08 | comparing | 8 / 8 | 139 |
| de-a2-c09 | housing | 8 / 8 | 140 |
| de-a2-c10 | directions | 8 / 8 | 126 |
| de-a2-c11 | public-transport | 8 / 8 | 139 |
| de-a2-c12 | travel-holidays | 8 / 8 | 134 |
| de-a2-c13 | hotel | 8 / 8 | 140 |
| de-a2-c14 | telephone | 8 / 8 | 143 |
| de-a2-c15 | doctor | 8 / 8 | 139 |
| de-a2-c16 | pharmacy | 8 / 8 | 140 |
| de-a2-c17 | education | 8 / 8 | 135 |
| de-a2-c18 | workplace | 8 / 8 | 140 |
| de-a2-c19 | future-plans | 8 / 8 | 133 |
| de-a2-c20 | invitations | 8 / 8 | 134 |
| de-a2-c21 | celebrations | 8 / 8 | 129 |
| de-a2-c22 | opinions | 8 / 8 | 137 |
| de-a2-c23 | feelings-needs | 8 / 8 | 133 |
| de-a2-c24 | trips-nature | 8 / 8 | 135 |
| de-a2-c25 | life-here | 8 / 8 | 132 |
| de-b1-c01 | biographies | 10 / 10 | 154 |
| de-b1-c02 | storytelling | 10 / 10 | 130 |
| de-b1-c03 | relationships | 10 / 10 | 141 |
| de-b1-c04 | apartment-search | 10 / 10 | 130 |
| de-b1-c05 | renting-neighbours | 10 / 10 | 136 |
| de-b1-c06 | government-offices | 10 / 10 | 145 |
| de-b1-c07 | banking | 10 / 10 | 138 |
| de-b1-c08 | insurance | 10 / 10 | 134 |
| de-b1-c09 | job-application | 10 / 10 | 134 |
| de-b1-c10 | job-interview | 10 / 10 | 131 |
| de-b1-c11 | professional-communication | 10 / 10 | 125 |
| de-b1-c12 | workplace-problems | 10 / 10 | 119 |
| de-b1-c13 | healthcare-system | 10 / 10 | 137 |
| de-b1-c14 | healthy-living | 10 / 10 | 125 |
| de-b1-c15 | technology | 10 / 10 | 133 |
| de-b1-c16 | social-media | 10 / 10 | 135 |
| de-b1-c17 | news | 10 / 10 | 128 |
| de-b1-c18 | environment | 10 / 10 | 147 |
| de-b1-c19 | advice | 10 / 10 | 119 |
| de-b1-c20 | complaints | 10 / 10 | 116 |
| de-b1-c21 | explaining-problems | 10 / 10 | 104 |
| de-b1-c22 | emails-letters | 10 / 10 | 115 |
| de-b1-c23 | cultural-differences | 10 / 10 | 108 |
| de-b1-c24 | pros-cons | 10 / 10 | 130 |
| de-b1-c25 | opinions-discussions | 10 / 10 | 128 |
| de-b1-c26 | travel-problems | 10 / 10 | 134 |
| de-b1-c27 | further-education | 10 / 10 | 117 |
| de-b1-c28 | volunteering | 10 / 10 | 121 |
| de-b1-c29 | media-entertainment | 10 / 10 | 112 |
| de-b1-c30 | life-in-germany | 10 / 10 | 125 |
| de-b2-c01 | changing-work | 10 / 10 | 171 |
| de-b2-c02 | meetings | 10 / 10 | 156 |
| de-b2-c03 | negotiations | 10 / 10 | 161 |
| de-b2-c04 | presentations | 10 / 10 | 146 |
| de-b2-c05 | business-correspondence | 10 / 10 | 149 |
| de-b2-c06 | academic-discussion | 10 / 10 | 152 |
| de-b2-c07 | current-affairs | 10 / 10 | 149 |
| de-b2-c08 | economy | 10 / 10 | 152 |
| de-b2-c09 | consumption-advertising | 10 / 10 | 154 |
| de-b2-c10 | society | 10 / 10 | 156 |
| de-b2-c11 | migration | 10 / 10 | 142 |
| de-b2-c12 | generations | 10 / 10 | 139 |
| de-b2-c13 | science | 10 / 10 | 157 |
| de-b2-c14 | research-ethics | 10 / 10 | 147 |
| de-b2-c15 | technology | 10 / 10 | 134 |
| de-b2-c16 | artificial-intelligence | 10 / 10 | 128 |
| de-b2-c17 | climate | 10 / 10 | 152 |
| de-b2-c18 | energy-sustainability | 10 / 10 | 149 |
| de-b2-c19 | education-system | 10 / 10 | 156 |
| de-b2-c20 | healthcare-system | 10 / 10 | 153 |
| de-b2-c21 | media-literacy | 10 / 10 | 145 |
| de-b2-c22 | sources-facts | 10 / 10 | 133 |
| de-b2-c23 | debating | 10 / 10 | 135 |
| de-b2-c24 | complex-texts | 10 / 10 | 139 |
| de-b2-c25 | abstract-concepts | 10 / 10 | 172 |
| de-b2-c26 | nuanced-opinions | 10 / 10 | 152 |
| de-b2-c27 | idioms | 10 / 10 | 163 |
| de-b2-c28 | art-culture | 10 / 10 | 169 |
| de-b2-c29 | everyday-law | 10 / 10 | 165 |
| de-b2-c30 | future-city | 10 / 10 | 163 |
| de-b2-c31 | globalization | 10 / 10 | 169 |
| de-b2-c32 | leisure-society | 10 / 10 | 165 |
| de-b2-c33 | language-identity | 10 / 10 | 162 |
| de-b2-c34 | resolving-conflicts | 10 / 10 | 160 |
| de-b2-c35 | b2-consolidation | 10 / 10 | 139 |
| de-c1-c01 | academic-writing-structure | 10 / 10 | 144 |
| de-c1-c02 | academic-writing-sources | 10 / 10 | 140 |
| de-c1-c03 | summarizing | 10 / 10 | 120 |
| de-c1-c04 | formal-reports | 10 / 10 | 128 |
| de-c1-c05 | professional-communication-advanced | 10 / 10 | 124 |
| de-c1-c06 | leadership | 10 / 10 | 151 |
| de-c1-c07 | complex-negotiation | 10 / 10 | 141 |
| de-c1-c08 | conflict-management | 10 / 10 | 120 |
| de-c1-c09 | public-speaking | 10 / 10 | 139 |
| de-c1-c10 | rhetoric | 10 / 10 | 142 |
| de-c1-c11 | literature-prose | 10 / 10 | 146 |
| de-c1-c12 | literature-poetry-drama | 10 / 10 | 151 |
| de-c1-c13 | journalism-news | 10 / 10 | 141 |
| de-c1-c14 | journalism-features | 10 / 10 | 141 |
| de-c1-c15 | philosophy-questions | 10 / 10 | 144 |
| de-c1-c16 | philosophy-thought-experiments | 10 / 10 | 106 |
| de-c1-c17 | psychology-perception | 10 / 10 | 136 |
| de-c1-c18 | psychology-behaviour | 10 / 10 | 140 |
| de-c1-c19 | economics-markets | 10 / 10 | 139 |
| de-c1-c20 | economics-analysis | 10 / 10 | 152 |
| de-c1-c21 | law-society-1 | 10 / 10 | 145 |
| de-c1-c22 | law-society-2 | 10 / 10 | 148 |
| de-c1-c23 | cultural-analysis-1 | 10 / 10 | 138 |
| de-c1-c24 | cultural-analysis-2 | 10 / 10 | 137 |
| de-c1-c25 | science-communication-1 | 10 / 10 | 132 |
| de-c1-c26 | science-communication-2 | 10 / 10 | 104 |
| de-c1-c27 | idioms-imagery | 10 / 10 | 118 |
| de-c1-c28 | collocations | 10 / 10 | 132 |
| de-c1-c29 | nuance | 10 / 10 | 127 |
| de-c1-c30 | humour-irony | 10 / 10 | 130 |
| de-c1-c31 | argumentation-1 | 10 / 10 | 117 |
| de-c1-c32 | argumentation-2 | 10 / 10 | 123 |
| de-c1-c33 | spoken-vs-written | 10 / 10 | 121 |
| de-c1-c34 | precision | 10 / 10 | 134 |
| de-c1-c35 | critical-thinking-1 | 10 / 10 | 137 |
| de-c1-c36 | critical-thinking-2 | 10 / 10 | 129 |
| de-c1-c37 | media-public | 10 / 10 | 124 |
| de-c1-c38 | global-challenges | 10 / 10 | 115 |
| de-c1-c39 | data-reports | 10 / 10 | 129 |
| de-c1-c40 | c1-consolidation | 10 / 10 | 143 |

</details>

## Turkish (Türkçe) (target `tr`, instruction languages: en, de, bs; optional: es, fr)

| Level | Chapters (target) | Lessons authored / planned (target) | Vocabulary (target) | Exercises | vocab | grammar | reading | writing | listening | speaking | communication | Grammar topics | Readings | Dialogues | Status |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| A1 | 20 (20) | 160 / 160 (160) | 802 (800) | 3070 | 1936 | 393 | 63 | 181 | 305 | 130 | 62 | 35 | 4 | 0 | draft: 160 |
| A2 | 25 (25) | 200 / 200 (200) | 1048 (1000) | 4011 | 2555 | 462 | 190 | 102 | 466 | 136 | 100 | 32 | 2 | 0 | draft: 200 |
| B1 | 30 (30) | 300 / 300 (300) | 1163 (1500) | 5643 | 3320 | 846 | 241 | 242 | 590 | 306 | 98 | 37 | 0 | 0 | draft: 300 |
| B2 | 35 (35) | 350 / 350 (350) | 1366 (2000) | 6635 | 3891 | 968 | 364 | 251 | 644 | 376 | 141 | 27 | 3 | 0 | draft: 350 |
| C1 | 40 (40) | 400 / 400 (400) | 1416 (2500) | 7595 | 4360 | 1112 | 549 | 338 | 741 | 392 | 103 | 23 | 0 | 0 | draft: 400 |

Translation completeness: 63148 of 63148 multilingual text fields have all required instruction languages (100%).
Optional `es` translations: 0 of 63148 present (0%); missing ones fall back to English.
Optional `fr` translations: 0 of 63148 present (0%); missing ones fall back to English.

<details><summary>Per chapter</summary>

| Chapter | Topic | Lessons authored / planned | Exercises |
|---|---|---:|---:|
| tr-a1-c01 | alphabet | 8 / 8 | 153 |
| tr-a1-c02 | greetings | 8 / 8 | 153 |
| tr-a1-c03 | introductions | 8 / 8 | 149 |
| tr-a1-c04 | countries | 8 / 8 | 147 |
| tr-a1-c05 | numbers | 8 / 8 | 153 |
| tr-a1-c06 | objects | 8 / 8 | 151 |
| tr-a1-c07 | family | 8 / 8 | 148 |
| tr-a1-c08 | people | 8 / 8 | 159 |
| tr-a1-c09 | places | 8 / 8 | 161 |
| tr-a1-c10 | actions | 8 / 8 | 160 |
| tr-a1-c11 | food | 8 / 8 | 160 |
| tr-a1-c12 | shopping | 8 / 8 | 159 |
| tr-a1-c13 | calendar | 8 / 8 | 158 |
| tr-a1-c14 | time | 8 / 8 | 153 |
| tr-a1-c15 | routine | 8 / 8 | 142 |
| tr-a1-c16 | home | 8 / 8 | 154 |
| tr-a1-c17 | transport | 8 / 8 | 155 |
| tr-a1-c18 | weather | 8 / 8 | 156 |
| tr-a1-c19 | work | 8 / 8 | 144 |
| tr-a1-c20 | health | 8 / 8 | 155 |
| tr-a2-c01 | past-weekend | 8 / 8 | 161 |
| tr-a2-c02 | past-being | 8 / 8 | 160 |
| tr-a2-c03 | small-talk | 8 / 8 | 160 |
| tr-a2-c04 | restaurant | 8 / 8 | 162 |
| tr-a2-c05 | groceries | 8 / 8 | 157 |
| tr-a2-c06 | preferences | 8 / 8 | 159 |
| tr-a2-c07 | hobbies | 8 / 8 | 154 |
| tr-a2-c08 | sports | 8 / 8 | 162 |
| tr-a2-c09 | clothes-shopping | 8 / 8 | 157 |
| tr-a2-c10 | directions | 8 / 8 | 169 |
| tr-a2-c11 | public-transport | 8 / 8 | 162 |
| tr-a2-c12 | travel | 8 / 8 | 161 |
| tr-a2-c13 | hotel | 8 / 8 | 160 |
| tr-a2-c14 | telephone | 8 / 8 | 164 |
| tr-a2-c15 | doctor | 8 / 8 | 165 |
| tr-a2-c16 | pharmacy | 8 / 8 | 163 |
| tr-a2-c17 | housing | 8 / 8 | 158 |
| tr-a2-c18 | education | 8 / 8 | 163 |
| tr-a2-c19 | workplace | 8 / 8 | 159 |
| tr-a2-c20 | experiences | 8 / 8 | 160 |
| tr-a2-c21 | plans | 8 / 8 | 157 |
| tr-a2-c22 | invitations | 8 / 8 | 157 |
| tr-a2-c23 | celebrations | 8 / 8 | 159 |
| tr-a2-c24 | opinions | 8 / 8 | 161 |
| tr-a2-c25 | then-now | 8 / 8 | 161 |
| tr-b1-c01 | job-interviews | 10 / 10 | 200 |
| tr-b1-c02 | career-cv | 10 / 10 | 191 |
| tr-b1-c03 | professional-communication | 10 / 10 | 194 |
| tr-b1-c04 | workplace-problems | 10 / 10 | 188 |
| tr-b1-c05 | banking | 10 / 10 | 189 |
| tr-b1-c06 | insurance-contracts | 10 / 10 | 188 |
| tr-b1-c07 | government-offices | 10 / 10 | 190 |
| tr-b1-c08 | apartment-search | 10 / 10 | 192 |
| tr-b1-c09 | moving-repairs-neighbours | 10 / 10 | 187 |
| tr-b1-c10 | healthcare-system | 10 / 10 | 190 |
| tr-b1-c11 | technology-devices | 10 / 10 | 185 |
| tr-b1-c12 | social-media | 10 / 10 | 183 |
| tr-b1-c13 | news | 10 / 10 | 180 |
| tr-b1-c14 | environment | 10 / 10 | 183 |
| tr-b1-c15 | relationships-feelings | 10 / 10 | 182 |
| tr-b1-c16 | storytelling | 10 / 10 | 181 |
| tr-b1-c17 | childhood-memories | 10 / 10 | 188 |
| tr-b1-c18 | opinions-arguments | 10 / 10 | 188 |
| tr-b1-c19 | giving-advice | 10 / 10 | 188 |
| tr-b1-c20 | complaints | 10 / 10 | 189 |
| tr-b1-c21 | formal-writing | 10 / 10 | 188 |
| tr-b1-c22 | informal-writing | 10 / 10 | 188 |
| tr-b1-c23 | explaining-problems | 10 / 10 | 189 |
| tr-b1-c24 | cultural-differences | 10 / 10 | 189 |
| tr-b1-c25 | pros-cons | 10 / 10 | 187 |
| tr-b1-c26 | travel-problems | 10 / 10 | 189 |
| tr-b1-c27 | food-recipes | 10 / 10 | 189 |
| tr-b1-c28 | wishes-regrets | 10 / 10 | 189 |
| tr-b1-c29 | plans-intentions | 10 / 10 | 189 |
| tr-b1-c30 | assumptions-probability | 10 / 10 | 190 |
| tr-b2-c01 | media | 10 / 10 | 190 |
| tr-b2-c02 | urban | 10 / 10 | 191 |
| tr-b2-c03 | remote-work | 10 / 10 | 191 |
| tr-b2-c04 | education-systems | 10 / 10 | 191 |
| tr-b2-c05 | technology | 10 / 10 | 190 |
| tr-b2-c06 | environment | 10 / 10 | 190 |
| tr-b2-c07 | lifestyle | 10 / 10 | 190 |
| tr-b2-c08 | economy | 10 / 10 | 190 |
| tr-b2-c09 | migration | 10 / 10 | 190 |
| tr-b2-c10 | cinema | 10 / 10 | 190 |
| tr-b2-c11 | literature | 10 / 10 | 187 |
| tr-b2-c12 | music | 10 / 10 | 190 |
| tr-b2-c13 | idioms | 10 / 10 | 188 |
| tr-b2-c14 | proverbs | 10 / 10 | 189 |
| tr-b2-c15 | gender | 10 / 10 | 186 |
| tr-b2-c16 | politics | 10 / 10 | 187 |
| tr-b2-c17 | law | 10 / 10 | 194 |
| tr-b2-c18 | consumer | 10 / 10 | 191 |
| tr-b2-c19 | tourism | 10 / 10 | 188 |
| tr-b2-c20 | sport-society | 10 / 10 | 182 |
| tr-b2-c21 | cuisine | 10 / 10 | 188 |
| tr-b2-c22 | relationships | 10 / 10 | 188 |
| tr-b2-c23 | language | 10 / 10 | 188 |
| tr-b2-c24 | psychology | 10 / 10 | 188 |
| tr-b2-c25 | business | 10 / 10 | 188 |
| tr-b2-c26 | negotiation | 10 / 10 | 193 |
| tr-b2-c27 | presentations | 10 / 10 | 195 |
| tr-b2-c28 | volunteering | 10 / 10 | 188 |
| tr-b2-c29 | architecture | 10 / 10 | 191 |
| tr-b2-c30 | history | 10 / 10 | 189 |
| tr-b2-c31 | balkans | 10 / 10 | 191 |
| tr-b2-c32 | digital | 10 / 10 | 193 |
| tr-b2-c33 | debate | 10 / 10 | 188 |
| tr-b2-c34 | essay-writing | 10 / 10 | 190 |
| tr-b2-c35 | future-society | 10 / 10 | 192 |
| tr-c1-c01 | academic-writing | 10 / 10 | 196 |
| tr-c1-c02 | science-communication | 10 / 10 | 193 |
| tr-c1-c03 | hedging | 10 / 10 | 191 |
| tr-c1-c04 | loan-adverbs | 10 / 10 | 191 |
| tr-c1-c05 | word-order | 10 / 10 | 187 |
| tr-c1-c06 | literary-language | 10 / 10 | 190 |
| tr-c1-c07 | suffixes | 10 / 10 | 190 |
| tr-c1-c08 | rhetoric | 10 / 10 | 189 |
| tr-c1-c09 | reporting | 10 / 10 | 190 |
| tr-c1-c10 | sentence-chaining | 10 / 10 | 189 |
| tr-c1-c11 | ottoman | 10 / 10 | 189 |
| tr-c1-c12 | narrative | 10 / 10 | 189 |
| tr-c1-c13 | legal | 10 / 10 | 190 |
| tr-c1-c14 | conditionals | 10 / 10 | 189 |
| tr-c1-c15 | register | 10 / 10 | 189 |
| tr-c1-c16 | summary | 10 / 10 | 189 |
| tr-c1-c17 | negation | 10 / 10 | 189 |
| tr-c1-c18 | concession | 10 / 10 | 189 |
| tr-c1-c19 | causality | 10 / 10 | 189 |
| tr-c1-c20 | idioms-advanced | 10 / 10 | 189 |
| tr-c1-c21 | humour | 10 / 10 | 190 |
| tr-c1-c22 | cohesion | 10 / 10 | 189 |
| tr-c1-c23 | emphasis | 10 / 10 | 189 |
| tr-c1-c24 | philosophy | 10 / 10 | 189 |
| tr-c1-c25 | globalisation | 10 / 10 | 189 |
| tr-c1-c26 | bioethics | 10 / 10 | 189 |
| tr-c1-c27 | society | 10 / 10 | 191 |
| tr-c1-c28 | art | 10 / 10 | 191 |
| tr-c1-c29 | journalism | 10 / 10 | 190 |
| tr-c1-c30 | diplomacy | 10 / 10 | 191 |
| tr-c1-c31 | dialects | 10 / 10 | 190 |
| tr-c1-c32 | poetry | 10 / 10 | 190 |
| tr-c1-c33 | theatre | 10 / 10 | 190 |
| tr-c1-c34 | leadership | 10 / 10 | 191 |
| tr-c1-c35 | mediation | 10 / 10 | 190 |
| tr-c1-c36 | translation | 10 / 10 | 191 |
| tr-c1-c37 | administration | 10 / 10 | 193 |
| tr-c1-c38 | energy | 10 / 10 | 193 |
| tr-c1-c39 | media-literacy | 10 / 10 | 191 |
| tr-c1-c40 | capstone | 10 / 10 | 181 |

</details>

## Bosnian (Bosanski) (target `bs`, instruction languages: en, de, tr; optional: es, fr)

| Level | Chapters (target) | Lessons authored / planned (target) | Vocabulary (target) | Exercises | vocab | grammar | reading | writing | listening | speaking | communication | Grammar topics | Readings | Dialogues | Status |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| A1 | 20 (20) | 160 / 160 (160) | 818 (800) | 3054 | 1980 | 425 | 79 | 110 | 294 | 97 | 69 | 38 | 0 | 0 | draft: 160 |
| A2 | 25 (25) | 200 / 200 (200) | 966 (1000) | 3730 | 2384 | 445 | 168 | 114 | 382 | 136 | 101 | 46 | 0 | 0 | draft: 200 |
| B1 | 30 (30) | 300 / 300 (300) | 1222 (1500) | 5571 | 3160 | 857 | 228 | 317 | 566 | 317 | 126 | 37 | 0 | 0 | draft: 300 |
| B2 | 35 (35) | 350 / 350 (350) | 1102 (2000) | 6025 | 3270 | 921 | 317 | 355 | 614 | 385 | 163 | 28 | 0 | 0 | draft: 350 |
| C1 | 40 (40) | 400 / 400 (400) | 1024 (2500) | 6300 | 3228 | 1051 | 412 | 461 | 519 | 461 | 168 | 26 | 0 | 0 | draft: 400 |

Translation completeness: 58074 of 58074 multilingual text fields have all required instruction languages (100%).
Optional `es` translations: 0 of 58074 present (0%); missing ones fall back to English.
Optional `fr` translations: 0 of 58074 present (0%); missing ones fall back to English.

<details><summary>Per chapter</summary>

| Chapter | Topic | Lessons authored / planned | Exercises |
|---|---|---:|---:|
| bs-a1-c01 | greetings | 8 / 8 | 155 |
| bs-a1-c02 | introductions | 8 / 8 | 150 |
| bs-a1-c03 | countries-languages | 8 / 8 | 153 |
| bs-a1-c04 | objects | 8 / 8 | 145 |
| bs-a1-c05 | numbers | 8 / 8 | 154 |
| bs-a1-c06 | work | 8 / 8 | 163 |
| bs-a1-c07 | family | 8 / 8 | 149 |
| bs-a1-c08 | describing-people | 8 / 8 | 163 |
| bs-a1-c09 | food | 8 / 8 | 161 |
| bs-a1-c10 | shopping | 8 / 8 | 155 |
| bs-a1-c11 | calendar | 8 / 8 | 160 |
| bs-a1-c12 | time | 8 / 8 | 147 |
| bs-a1-c13 | daily-routine | 8 / 8 | 148 |
| bs-a1-c14 | home | 8 / 8 | 149 |
| bs-a1-c15 | town | 8 / 8 | 150 |
| bs-a1-c16 | transport | 8 / 8 | 146 |
| bs-a1-c17 | weather | 8 / 8 | 154 |
| bs-a1-c18 | health | 8 / 8 | 148 |
| bs-a1-c19 | past | 8 / 8 | 150 |
| bs-a1-c20 | future | 8 / 8 | 154 |
| bs-a2-c01 | small-talk | 8 / 8 | 158 |
| bs-a2-c02 | hobbies | 8 / 8 | 155 |
| bs-a2-c03 | sport | 8 / 8 | 155 |
| bs-a2-c04 | experiences | 8 / 8 | 152 |
| bs-a2-c05 | restaurant | 8 / 8 | 152 |
| bs-a2-c06 | groceries | 8 / 8 | 149 |
| bs-a2-c07 | clothes | 8 / 8 | 146 |
| bs-a2-c08 | comparison | 8 / 8 | 152 |
| bs-a2-c09 | housing | 8 / 8 | 148 |
| bs-a2-c10 | directions | 8 / 8 | 145 |
| bs-a2-c11 | public-transport | 8 / 8 | 148 |
| bs-a2-c12 | travel | 8 / 8 | 145 |
| bs-a2-c13 | hotel | 8 / 8 | 144 |
| bs-a2-c14 | telephone | 8 / 8 | 140 |
| bs-a2-c15 | doctor | 8 / 8 | 152 |
| bs-a2-c16 | pharmacy | 8 / 8 | 155 |
| bs-a2-c17 | education | 8 / 8 | 151 |
| bs-a2-c18 | workplace | 8 / 8 | 146 |
| bs-a2-c19 | future-plans | 8 / 8 | 143 |
| bs-a2-c20 | invitations | 8 / 8 | 138 |
| bs-a2-c21 | celebrations | 8 / 8 | 151 |
| bs-a2-c22 | media | 8 / 8 | 158 |
| bs-a2-c23 | nature | 8 / 8 | 151 |
| bs-a2-c24 | feelings | 8 / 8 | 148 |
| bs-a2-c25 | a2-review | 8 / 8 | 148 |
| bs-b1-c01 | people | 10 / 10 | 202 |
| bs-b1-c02 | wishes | 10 / 10 | 190 |
| bs-b1-c03 | living-bih | 10 / 10 | 183 |
| bs-b1-c04 | career | 10 / 10 | 191 |
| bs-b1-c05 | narration | 10 / 10 | 171 |
| bs-b1-c06 | opinions | 10 / 10 | 180 |
| bs-b1-c07 | lifestyle | 10 / 10 | 182 |
| bs-b1-c08 | travel-stories | 10 / 10 | 182 |
| bs-b1-c09 | consumer | 10 / 10 | 183 |
| bs-b1-c10 | food-culture | 10 / 10 | 179 |
| bs-b1-c11 | learning | 10 / 10 | 181 |
| bs-b1-c12 | city-country | 10 / 10 | 173 |
| bs-b1-c13 | news | 10 / 10 | 189 |
| bs-b1-c14 | environment | 10 / 10 | 185 |
| bs-b1-c15 | culture-leisure | 10 / 10 | 185 |
| bs-b1-c16 | generations | 10 / 10 | 180 |
| bs-b1-c17 | technology | 10 / 10 | 174 |
| bs-b1-c18 | money | 10 / 10 | 184 |
| bs-b1-c19 | relationships | 10 / 10 | 177 |
| bs-b1-c20 | sport-competition | 10 / 10 | 184 |
| bs-b1-c21 | history | 10 / 10 | 185 |
| bs-b1-c22 | language-identity | 10 / 10 | 172 |
| bs-b1-c23 | work-relations | 10 / 10 | 203 |
| bs-b1-c24 | neighbourhood | 10 / 10 | 195 |
| bs-b1-c25 | traditions | 10 / 10 | 186 |
| bs-b1-c26 | science | 10 / 10 | 198 |
| bs-b1-c27 | society | 10 / 10 | 201 |
| bs-b1-c28 | literature-intro | 10 / 10 | 191 |
| bs-b1-c29 | rights | 10 / 10 | 202 |
| bs-b1-c30 | b1-review | 10 / 10 | 183 |
| bs-b2-c01 | communication | 10 / 10 | 175 |
| bs-b2-c02 | economy | 10 / 10 | 166 |
| bs-b2-c03 | education-debate | 10 / 10 | 170 |
| bs-b2-c04 | healthcare | 10 / 10 | 163 |
| bs-b2-c05 | migration | 10 / 10 | 161 |
| bs-b2-c06 | media-landscape | 10 / 10 | 145 |
| bs-b2-c07 | climate | 10 / 10 | 171 |
| bs-b2-c08 | tech-society | 10 / 10 | 153 |
| bs-b2-c09 | art | 10 / 10 | 156 |
| bs-b2-c10 | music | 10 / 10 | 171 |
| bs-b2-c11 | literature | 10 / 10 | 186 |
| bs-b2-c12 | law | 10 / 10 | 188 |
| bs-b2-c13 | politics | 10 / 10 | 191 |
| bs-b2-c14 | memory | 10 / 10 | 183 |
| bs-b2-c15 | coexistence | 10 / 10 | 180 |
| bs-b2-c16 | tourism | 10 / 10 | 171 |
| bs-b2-c17 | agriculture | 10 / 10 | 185 |
| bs-b2-c18 | psychology | 10 / 10 | 181 |
| bs-b2-c19 | sport-society | 10 / 10 | 185 |
| bs-b2-c20 | urban | 10 / 10 | 177 |
| bs-b2-c21 | equality | 10 / 10 | 172 |
| bs-b2-c22 | consumerism | 10 / 10 | 177 |
| bs-b2-c23 | research | 10 / 10 | 181 |
| bs-b2-c24 | film | 10 / 10 | 179 |
| bs-b2-c25 | work-life | 10 / 10 | 171 |
| bs-b2-c26 | civil-society | 10 / 10 | 179 |
| bs-b2-c27 | dialects | 10 / 10 | 171 |
| bs-b2-c28 | ethics | 10 / 10 | 178 |
| bs-b2-c29 | business | 10 / 10 | 168 |
| bs-b2-c30 | humour | 10 / 10 | 182 |
| bs-b2-c31 | globalisation | 10 / 10 | 181 |
| bs-b2-c32 | literature-2 | 10 / 10 | 157 |
| bs-b2-c33 | future-society | 10 / 10 | 167 |
| bs-b2-c34 | food-identity | 10 / 10 | 166 |
| bs-b2-c35 | b2-review | 10 / 10 | 138 |
| bs-c1-c01 | academic | 10 / 10 | 194 |
| bs-c1-c02 | argumentation | 10 / 10 | 180 |
| bs-c1-c03 | administration | 10 / 10 | 178 |
| bs-c1-c04 | journalism | 10 / 10 | 164 |
| bs-c1-c05 | classics | 10 / 10 | 157 |
| bs-c1-c06 | contemporary-lit | 10 / 10 | 165 |
| bs-c1-c07 | oral-tradition | 10 / 10 | 152 |
| bs-c1-c08 | linguistics | 10 / 10 | 170 |
| bs-c1-c09 | philosophy | 10 / 10 | 166 |
| bs-c1-c10 | state-law | 10 / 10 | 155 |
| bs-c1-c11 | finance | 10 / 10 | 171 |
| bs-c1-c12 | leadership | 10 / 10 | 179 |
| bs-c1-c13 | medicine | 10 / 10 | 165 |
| bs-c1-c14 | env-policy | 10 / 10 | 151 |
| bs-c1-c15 | identity | 10 / 10 | 156 |
| bs-c1-c16 | reconciliation | 10 / 10 | 161 |
| bs-c1-c17 | art-criticism | 10 / 10 | 146 |
| bs-c1-c18 | theatre | 10 / 10 | 157 |
| bs-c1-c19 | media-analysis | 10 / 10 | 161 |
| bs-c1-c20 | translation | 10 / 10 | 151 |
| bs-c1-c21 | rhetoric | 10 / 10 | 157 |
| bs-c1-c22 | urban-culture | 10 / 10 | 158 |
| bs-c1-c23 | religion-society | 10 / 10 | 157 |
| bs-c1-c24 | sci-fi | 10 / 10 | 156 |
| bs-c1-c25 | pedagogy | 10 / 10 | 156 |
| bs-c1-c26 | family-law | 10 / 10 | 155 |
| bs-c1-c27 | travel-writing | 10 / 10 | 157 |
| bs-c1-c28 | digital-culture | 10 / 10 | 155 |
| bs-c1-c29 | social-psychology | 10 / 10 | 145 |
| bs-c1-c30 | heritage | 10 / 10 | 163 |
| bs-c1-c31 | irony | 10 / 10 | 152 |
| bs-c1-c32 | international | 10 / 10 | 150 |
| bs-c1-c33 | language-thought | 10 / 10 | 162 |
| bs-c1-c34 | future-work | 10 / 10 | 144 |
| bs-c1-c35 | sustainability | 10 / 10 | 151 |
| bs-c1-c36 | cinema-society | 10 / 10 | 149 |
| bs-c1-c37 | health-policy | 10 / 10 | 144 |
| bs-c1-c38 | stylistics | 10 / 10 | 152 |
| bs-c1-c39 | c1-project | 10 / 10 | 136 |
| bs-c1-c40 | c1-review | 10 / 10 | 122 |

</details>

## Spanish (Español) (target `es`, instruction languages: en, de, tr, bs; optional: fr)

| Level | Chapters (target) | Lessons authored / planned (target) | Vocabulary (target) | Exercises | vocab | grammar | reading | writing | listening | speaking | communication | Grammar topics | Readings | Dialogues | Status |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| A1 | 20 (20) | 160 / 160 (160) | 832 (800) | 3162 | 2017 | 528 | 84 | 88 | 296 | 85 | 64 | 36 | 0 | 0 | draft: 160 |
| A2 | 25 (25) | 200 / 200 (200) | 1004 (1000) | 4198 | 2505 | 633 | 140 | 205 | 462 | 180 | 73 | 36 | 0 | 0 | draft: 200 |
| B1 | 30 (30) | 300 / 300 (300) | 1202 (1500) | 6358 | 3210 | 1141 | 298 | 495 | 822 | 322 | 70 | 46 | 0 | 0 | draft: 300 |
| B2 | 35 (35) | 350 / 350 (350) | 1232 (2000) | 6872 | 3366 | 1267 | 364 | 476 | 858 | 455 | 86 | 44 | 0 | 0 | draft: 350 |
| C1 | 40 (40) | 400 / 400 (400) | 1243 (2500) | 7176 | 3329 | 1384 | 425 | 488 | 934 | 518 | 98 | 41 | 0 | 0 | draft: 400 |

Translation completeness: 59893 of 59893 multilingual text fields have all required instruction languages (100%).
Optional `fr` translations: 0 of 59893 present (0%); missing ones fall back to English.

<details><summary>Per chapter</summary>

| Chapter | Topic | Lessons authored / planned | Exercises |
|---|---|---:|---:|
| es-a1-c01 | greetings | 8 / 8 | 161 |
| es-a1-c02 | introductions | 8 / 8 | 159 |
| es-a1-c03 | countries-languages | 8 / 8 | 156 |
| es-a1-c04 | objects | 8 / 8 | 158 |
| es-a1-c05 | numbers | 8 / 8 | 156 |
| es-a1-c06 | work | 8 / 8 | 159 |
| es-a1-c07 | family | 8 / 8 | 151 |
| es-a1-c08 | descriptions | 8 / 8 | 153 |
| es-a1-c09 | food | 8 / 8 | 161 |
| es-a1-c10 | shopping | 8 / 8 | 154 |
| es-a1-c11 | calendar | 8 / 8 | 173 |
| es-a1-c12 | time | 8 / 8 | 150 |
| es-a1-c13 | daily-routine | 8 / 8 | 155 |
| es-a1-c14 | home | 8 / 8 | 174 |
| es-a1-c15 | town | 8 / 8 | 164 |
| es-a1-c16 | transport | 8 / 8 | 157 |
| es-a1-c17 | weather | 8 / 8 | 156 |
| es-a1-c18 | health | 8 / 8 | 157 |
| es-a1-c19 | free-time | 8 / 8 | 154 |
| es-a1-c20 | plans | 8 / 8 | 154 |
| es-a2-c01 | recent-past | 8 / 8 | 170 |
| es-a2-c02 | past-events | 8 / 8 | 161 |
| es-a2-c03 | travel-past | 8 / 8 | 169 |
| es-a2-c04 | childhood | 8 / 8 | 163 |
| es-a2-c05 | stories | 8 / 8 | 164 |
| es-a2-c06 | restaurant | 8 / 8 | 166 |
| es-a2-c07 | clothes-gifts | 8 / 8 | 163 |
| es-a2-c08 | comparing | 8 / 8 | 164 |
| es-a2-c09 | cooking | 8 / 8 | 180 |
| es-a2-c10 | housing | 8 / 8 | 171 |
| es-a2-c11 | public-transport | 8 / 8 | 176 |
| es-a2-c12 | holidays | 8 / 8 | 165 |
| es-a2-c13 | hotel | 8 / 8 | 165 |
| es-a2-c14 | phone | 8 / 8 | 166 |
| es-a2-c15 | doctor | 8 / 8 | 174 |
| es-a2-c16 | wellbeing | 8 / 8 | 162 |
| es-a2-c17 | education | 8 / 8 | 164 |
| es-a2-c18 | work | 8 / 8 | 163 |
| es-a2-c19 | future | 8 / 8 | 164 |
| es-a2-c20 | invitations | 8 / 8 | 165 |
| es-a2-c21 | celebrations | 8 / 8 | 168 |
| es-a2-c22 | media | 8 / 8 | 174 |
| es-a2-c23 | environment | 8 / 8 | 173 |
| es-a2-c24 | relationships | 8 / 8 | 171 |
| es-a2-c25 | services | 8 / 8 | 177 |
| es-b1-c01 | experiences | 10 / 10 | 211 |
| es-b1-c02 | biographies | 10 / 10 | 217 |
| es-b1-c03 | anecdotes | 10 / 10 | 213 |
| es-b1-c04 | wishes | 10 / 10 | 210 |
| es-b1-c05 | emotions | 10 / 10 | 229 |
| es-b1-c06 | advice | 10 / 10 | 216 |
| es-b1-c07 | opinion | 10 / 10 | 216 |
| es-b1-c08 | plans | 10 / 10 | 217 |
| es-b1-c09 | hypotheses | 10 / 10 | 220 |
| es-b1-c10 | conditions | 10 / 10 | 214 |
| es-b1-c11 | dreams | 10 / 10 | 213 |
| es-b1-c12 | reported-speech | 10 / 10 | 218 |
| es-b1-c13 | messages | 10 / 10 | 217 |
| es-b1-c14 | housing | 10 / 10 | 215 |
| es-b1-c15 | city-country | 10 / 10 | 209 |
| es-b1-c16 | job-search | 10 / 10 | 217 |
| es-b1-c17 | job-interview | 10 / 10 | 205 |
| es-b1-c18 | work | 10 / 10 | 205 |
| es-b1-c19 | education | 10 / 10 | 210 |
| es-b1-c20 | consumers | 10 / 10 | 216 |
| es-b1-c21 | travel-problems | 10 / 10 | 211 |
| es-b1-c22 | health | 10 / 10 | 210 |
| es-b1-c23 | leisure | 10 / 10 | 211 |
| es-b1-c24 | arts | 10 / 10 | 207 |
| es-b1-c25 | media | 10 / 10 | 211 |
| es-b1-c26 | society | 10 / 10 | 204 |
| es-b1-c27 | history | 10 / 10 | 224 |
| es-b1-c28 | environment | 10 / 10 | 216 |
| es-b1-c29 | technology | 10 / 10 | 213 |
| es-b1-c30 | review-b1 | 10 / 10 | 163 |
| es-b2-c01 | past-expectations | 10 / 10 | 213 |
| es-b2-c02 | requests | 10 / 10 | 199 |
| es-b2-c03 | past-hypotheses | 10 / 10 | 182 |
| es-b2-c04 | wishes-b2 | 10 / 10 | 202 |
| es-b2-c05 | agreements | 10 / 10 | 209 |
| es-b2-c06 | obstacles | 10 / 10 | 212 |
| es-b2-c07 | reported-speech | 10 / 10 | 209 |
| es-b2-c08 | news | 10 / 10 | 207 |
| es-b2-c09 | places-people | 10 / 10 | 207 |
| es-b2-c10 | work-b2 | 10 / 10 | 209 |
| es-b2-c11 | negotiation | 10 / 10 | 197 |
| es-b2-c12 | presentations | 10 / 10 | 209 |
| es-b2-c13 | correspondence | 10 / 10 | 196 |
| es-b2-c14 | economy | 10 / 10 | 198 |
| es-b2-c15 | advertising | 10 / 10 | 207 |
| es-b2-c16 | society-b2 | 10 / 10 | 206 |
| es-b2-c17 | migration | 10 / 10 | 195 |
| es-b2-c18 | generations | 10 / 10 | 188 |
| es-b2-c19 | science | 10 / 10 | 196 |
| es-b2-c20 | ai | 10 / 10 | 200 |
| es-b2-c21 | climate | 10 / 10 | 199 |
| es-b2-c22 | city-future | 10 / 10 | 191 |
| es-b2-c23 | education-b2 | 10 / 10 | 191 |
| es-b2-c24 | mishaps | 10 / 10 | 189 |
| es-b2-c25 | health-system | 10 / 10 | 195 |
| es-b2-c26 | media-literacy | 10 / 10 | 202 |
| es-b2-c27 | citizenship | 10 / 10 | 199 |
| es-b2-c28 | art-literature | 10 / 10 | 197 |
| es-b2-c29 | language-varieties | 10 / 10 | 197 |
| es-b2-c30 | debate | 10 / 10 | 177 |
| es-b2-c31 | idioms | 10 / 10 | 205 |
| es-b2-c32 | change | 10 / 10 | 193 |
| es-b2-c33 | law | 10 / 10 | 190 |
| es-b2-c34 | conflicts | 10 / 10 | 176 |
| es-b2-c35 | review-b2 | 10 / 10 | 130 |
| es-c1-c01 | mood-c1 | 10 / 10 | 198 |
| es-c1-c02 | concession-c1 | 10 / 10 | 174 |
| es-c1-c03 | academic-writing | 10 / 10 | 195 |
| es-c1-c04 | citation | 10 / 10 | 182 |
| es-c1-c05 | summary | 10 / 10 | 192 |
| es-c1-c06 | reports | 10 / 10 | 184 |
| es-c1-c07 | professional-communication | 10 / 10 | 171 |
| es-c1-c08 | leadership | 10 / 10 | 191 |
| es-c1-c09 | negotiation-c1 | 10 / 10 | 174 |
| es-c1-c10 | mediation | 10 / 10 | 175 |
| es-c1-c11 | public-speaking | 10 / 10 | 169 |
| es-c1-c12 | rhetoric | 10 / 10 | 180 |
| es-c1-c13 | prose | 10 / 10 | 180 |
| es-c1-c14 | poetry-drama | 10 / 10 | 182 |
| es-c1-c15 | news | 10 / 10 | 179 |
| es-c1-c16 | features | 10 / 10 | 178 |
| es-c1-c17 | philosophy | 10 / 10 | 174 |
| es-c1-c18 | thought-experiments | 10 / 10 | 176 |
| es-c1-c19 | perception | 10 / 10 | 172 |
| es-c1-c20 | behaviour | 10 / 10 | 154 |
| es-c1-c21 | markets | 10 / 10 | 175 |
| es-c1-c22 | data-analysis | 10 / 10 | 169 |
| es-c1-c23 | legal-language | 10 / 10 | 191 |
| es-c1-c24 | law-society | 10 / 10 | 170 |
| es-c1-c25 | culture-analysis | 10 / 10 | 185 |
| es-c1-c26 | cinema | 10 / 10 | 172 |
| es-c1-c27 | science-communication | 10 / 10 | 189 |
| es-c1-c28 | health-communication | 10 / 10 | 178 |
| es-c1-c29 | idioms-c1 | 10 / 10 | 178 |
| es-c1-c30 | proverbs | 10 / 10 | 202 |
| es-c1-c31 | meaning | 10 / 10 | 186 |
| es-c1-c32 | humour | 10 / 10 | 188 |
| es-c1-c33 | argumentation-1 | 10 / 10 | 166 |
| es-c1-c34 | argumentation-2 | 10 / 10 | 168 |
| es-c1-c35 | colloquial | 10 / 10 | 192 |
| es-c1-c36 | precision | 10 / 10 | 183 |
| es-c1-c37 | variation-spain | 10 / 10 | 190 |
| es-c1-c38 | variation-latam | 10 / 10 | 185 |
| es-c1-c39 | critical-thinking | 10 / 10 | 191 |
| es-c1-c40 | review-c1 | 10 / 10 | 138 |

</details>

## French (Français) (target `fr`, instruction languages: en, de, tr, bs; optional: es)

| Level | Chapters (target) | Lessons authored / planned (target) | Vocabulary (target) | Exercises | vocab | grammar | reading | writing | listening | speaking | communication | Grammar topics | Readings | Dialogues | Status |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| A1 | 20 (20) | 160 / 160 (160) | 889 (800) | 3529 | 2102 | 621 | 76 | 153 | 378 | 142 | 57 | 37 | 0 | 0 | draft: 160 |
| A2 | 25 (25) | 200 / 200 (200) | 1054 (1000) | 4367 | 2504 | 722 | 132 | 279 | 480 | 178 | 72 | 39 | 0 | 0 | draft: 200 |
| B1 | 30 (30) | 300 / 300 (300) | 1214 (1500) | 6236 | 3227 | 1124 | 182 | 550 | 716 | 339 | 98 | 50 | 0 | 0 | draft: 300 |
| B2 | 35 (35) | 350 / 350 (350) | 1332 (2000) | 7178 | 3640 | 1306 | 239 | 742 | 807 | 369 | 75 | 51 | 0 | 0 | draft: 350 |
| C1 | 40 (40) | 400 / 400 (400) | 1260 (2500) | 6598 | 3198 | 1251 | 269 | 485 | 670 | 633 | 92 | 43 | 0 | 0 | draft: 400 |

Translation completeness: 61696 of 61696 multilingual text fields have all required instruction languages (100%).
Optional `es` translations: 61696 of 61696 present (100%); missing ones fall back to English.

<details><summary>Per chapter</summary>

| Chapter | Topic | Lessons authored / planned | Exercises |
|---|---|---:|---:|
| fr-a1-c01 | greetings | 8 / 8 | 173 |
| fr-a1-c02 | introductions | 8 / 8 | 172 |
| fr-a1-c03 | countries-languages | 8 / 8 | 174 |
| fr-a1-c04 | objects | 8 / 8 | 179 |
| fr-a1-c05 | numbers | 8 / 8 | 179 |
| fr-a1-c06 | work | 8 / 8 | 176 |
| fr-a1-c07 | family | 8 / 8 | 172 |
| fr-a1-c08 | description | 8 / 8 | 182 |
| fr-a1-c09 | food | 8 / 8 | 183 |
| fr-a1-c10 | shopping | 8 / 8 | 181 |
| fr-a1-c11 | calendar | 8 / 8 | 184 |
| fr-a1-c12 | time | 8 / 8 | 173 |
| fr-a1-c13 | daily-routine | 8 / 8 | 160 |
| fr-a1-c14 | home | 8 / 8 | 171 |
| fr-a1-c15 | town | 8 / 8 | 173 |
| fr-a1-c16 | travel | 8 / 8 | 173 |
| fr-a1-c17 | weather | 8 / 8 | 171 |
| fr-a1-c18 | health | 8 / 8 | 190 |
| fr-a1-c19 | free-time | 8 / 8 | 188 |
| fr-a1-c20 | plans | 8 / 8 | 175 |
| fr-a2-c01 | recent-past | 8 / 8 | 184 |
| fr-a2-c02 | past-events | 8 / 8 | 175 |
| fr-a2-c03 | daily-past | 8 / 8 | 174 |
| fr-a2-c04 | childhood | 8 / 8 | 176 |
| fr-a2-c05 | stories | 8 / 8 | 172 |
| fr-a2-c06 | restaurant | 8 / 8 | 177 |
| fr-a2-c07 | clothes-gifts | 8 / 8 | 183 |
| fr-a2-c08 | comparing | 8 / 8 | 181 |
| fr-a2-c09 | cooking | 8 / 8 | 187 |
| fr-a2-c10 | housing | 8 / 8 | 181 |
| fr-a2-c11 | public-transport | 8 / 8 | 180 |
| fr-a2-c12 | holidays | 8 / 8 | 171 |
| fr-a2-c13 | hotel | 8 / 8 | 170 |
| fr-a2-c14 | phone | 8 / 8 | 168 |
| fr-a2-c15 | doctor | 8 / 8 | 184 |
| fr-a2-c16 | wellbeing | 8 / 8 | 174 |
| fr-a2-c17 | education | 8 / 8 | 172 |
| fr-a2-c18 | work | 8 / 8 | 172 |
| fr-a2-c19 | future | 8 / 8 | 166 |
| fr-a2-c20 | invitations | 8 / 8 | 167 |
| fr-a2-c21 | celebrations | 8 / 8 | 170 |
| fr-a2-c22 | media | 8 / 8 | 167 |
| fr-a2-c23 | environment | 8 / 8 | 171 |
| fr-a2-c24 | relationships | 8 / 8 | 172 |
| fr-a2-c25 | services | 8 / 8 | 173 |
| fr-b1-c01 | life-paths | 10 / 10 | 216 |
| fr-b1-c02 | memories | 10 / 10 | 212 |
| fr-b1-c03 | plans | 10 / 10 | 209 |
| fr-b1-c04 | wishes | 10 / 10 | 210 |
| fr-b1-c05 | rules-advice | 10 / 10 | 212 |
| fr-b1-c06 | feelings | 10 / 10 | 217 |
| fr-b1-c07 | opinions | 10 / 10 | 217 |
| fr-b1-c08 | hypotheses | 10 / 10 | 211 |
| fr-b1-c09 | regrets | 10 / 10 | 214 |
| fr-b1-c10 | reported-speech | 10 / 10 | 205 |
| fr-b1-c11 | reported-speech-past | 10 / 10 | 216 |
| fr-b1-c12 | housing | 10 / 10 | 213 |
| fr-b1-c13 | city-country | 10 / 10 | 213 |
| fr-b1-c14 | job-search | 10 / 10 | 214 |
| fr-b1-c15 | job-interview | 10 / 10 | 209 |
| fr-b1-c16 | work | 10 / 10 | 213 |
| fr-b1-c17 | education | 10 / 10 | 208 |
| fr-b1-c18 | consumption | 10 / 10 | 213 |
| fr-b1-c19 | travel-problems | 10 / 10 | 202 |
| fr-b1-c20 | health | 10 / 10 | 214 |
| fr-b1-c21 | culture-leisure | 10 / 10 | 212 |
| fr-b1-c22 | arts | 10 / 10 | 209 |
| fr-b1-c23 | media | 10 / 10 | 211 |
| fr-b1-c24 | society | 10 / 10 | 208 |
| fr-b1-c25 | francophonie | 10 / 10 | 210 |
| fr-b1-c26 | history | 10 / 10 | 209 |
| fr-b1-c27 | environment | 10 / 10 | 203 |
| fr-b1-c28 | technology | 10 / 10 | 205 |
| fr-b1-c29 | debate | 10 / 10 | 204 |
| fr-b1-c30 | exam-practice | 10 / 10 | 127 |
| fr-b2-c01 | expectations | 10 / 10 | 207 |
| fr-b2-c02 | requests-complaints | 10 / 10 | 203 |
| fr-b2-c03 | regrets | 10 / 10 | 202 |
| fr-b2-c04 | appearances | 10 / 10 | 204 |
| fr-b2-c05 | conditions | 10 / 10 | 202 |
| fr-b2-c06 | achievements | 10 / 10 | 203 |
| fr-b2-c07 | reported-speech | 10 / 10 | 206 |
| fr-b2-c08 | news-rumours | 10 / 10 | 210 |
| fr-b2-c09 | biography | 10 / 10 | 205 |
| fr-b2-c10 | work | 10 / 10 | 213 |
| fr-b2-c11 | negotiation | 10 / 10 | 210 |
| fr-b2-c12 | presentations | 10 / 10 | 200 |
| fr-b2-c13 | correspondence | 10 / 10 | 191 |
| fr-b2-c14 | economy | 10 / 10 | 213 |
| fr-b2-c15 | advertising | 10 / 10 | 207 |
| fr-b2-c16 | society | 10 / 10 | 211 |
| fr-b2-c17 | migration | 10 / 10 | 208 |
| fr-b2-c18 | generations | 10 / 10 | 202 |
| fr-b2-c19 | science | 10 / 10 | 209 |
| fr-b2-c20 | technology | 10 / 10 | 206 |
| fr-b2-c21 | environment | 10 / 10 | 198 |
| fr-b2-c22 | energy-city | 10 / 10 | 202 |
| fr-b2-c23 | education | 10 / 10 | 202 |
| fr-b2-c24 | insurance | 10 / 10 | 202 |
| fr-b2-c25 | health | 10 / 10 | 208 |
| fr-b2-c26 | media-literacy | 10 / 10 | 204 |
| fr-b2-c27 | citizenship | 10 / 10 | 208 |
| fr-b2-c28 | literature | 10 / 10 | 210 |
| fr-b2-c29 | varieties | 10 / 10 | 209 |
| fr-b2-c30 | argumentation | 10 / 10 | 205 |
| fr-b2-c31 | idioms | 10 / 10 | 211 |
| fr-b2-c32 | change | 10 / 10 | 207 |
| fr-b2-c33 | law | 10 / 10 | 206 |
| fr-b2-c34 | conflicts | 10 / 10 | 206 |
| fr-b2-c35 | exam-practice | 10 / 10 | 188 |
| fr-c1-c01 | philosophy | 10 / 10 | 188 |
| fr-c1-c02 | literature-narrative | 10 / 10 | 174 |
| fr-c1-c03 | literary-heritage | 10 / 10 | 167 |
| fr-c1-c04 | science-research | 10 / 10 | 172 |
| fr-c1-c05 | art-criticism | 10 / 10 | 168 |
| fr-c1-c06 | economy-inequality | 10 / 10 | 194 |
| fr-c1-c07 | prospective | 10 / 10 | 185 |
| fr-c1-c08 | press-editorials | 10 / 10 | 175 |
| fr-c1-c09 | literary-politeness | 10 / 10 | 184 |
| fr-c1-c10 | law-justice | 10 / 10 | 182 |
| fr-c1-c11 | administration | 10 / 10 | 181 |
| fr-c1-c12 | academic-writing | 10 / 10 | 169 |
| fr-c1-c13 | citation | 10 / 10 | 165 |
| fr-c1-c14 | synthesis-method | 10 / 10 | 170 |
| fr-c1-c15 | globalisation | 10 / 10 | 174 |
| fr-c1-c16 | work-management | 10 / 10 | 160 |
| fr-c1-c17 | institutions | 10 / 10 | 171 |
| fr-c1-c18 | rhetoric | 10 / 10 | 172 |
| fr-c1-c19 | essay-method | 10 / 10 | 153 |
| fr-c1-c20 | francophonie | 10 / 10 | 151 |
| fr-c1-c21 | colloquial-french | 10 / 10 | 156 |
| fr-c1-c22 | formal-register | 10 / 10 | 162 |
| fr-c1-c23 | history-memory | 10 / 10 | 172 |
| fr-c1-c24 | urban-environment | 10 / 10 | 176 |
| fr-c1-c25 | climate | 10 / 10 | 160 |
| fr-c1-c26 | technology-society | 10 / 10 | 179 |
| fr-c1-c27 | bioethics | 10 / 10 | 170 |
| fr-c1-c28 | humour | 10 / 10 | 171 |
| fr-c1-c29 | literary-criticism | 10 / 10 | 170 |
| fr-c1-c30 | theatre-cinema | 10 / 10 | 166 |
| fr-c1-c31 | formal-correspondence-c1 | 10 / 10 | 152 |
| fr-c1-c32 | reports | 10 / 10 | 151 |
| fr-c1-c33 | publishing | 10 / 10 | 150 |
| fr-c1-c34 | collocations-idioms | 10 / 10 | 154 |
| fr-c1-c35 | public-debate | 10 / 10 | 137 |
| fr-c1-c36 | language-change | 10 / 10 | 153 |
| fr-c1-c37 | free-indirect-speech | 10 / 10 | 141 |
| fr-c1-c38 | precision | 10 / 10 | 162 |
| fr-c1-c39 | review-c1 | 10 / 10 | 135 |
| fr-c1-c40 | exam-practice | 10 / 10 | 126 |

</details>
