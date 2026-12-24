# Spanish A1: notes for the native reviewer

Everything in `content/es` has status `draft`. Before anything is marked reviewed, a native speaker of Spanish (ideally from Spain, since the course is es-ES) should check the points below. Sources live in `_src/` (lessons in `cNN.js`, grammar in `g/g1–g4.js`). Fix them there and re-run `node content/es/_src/gen.js`.

## 1. Cultural facts to verify
Each statement below is in the lessons. Please confirm it or soften it.
- Greeting with two kisses (dos besos) in Spain, and a handshake in more formal settings.
- Mealtimes: late lunch (around 14:00–15:00) and late dinner (around 21:00–22:00) in Spain. These are described as typical, not as fixed rules.
- Co-official languages in Spain: catalán, gallego and euskera (c03). The course says that "other languages" are also spoken, without listing every regional variety. Check that this is fair.
- Nochevieja: the 12 grapes eaten with the 12 campanadas at midnight.
- Reyes Magos on 6 January, with the cabalgata on the evening of 5 January.
- Las Fallas: Valencia, in March. San Fermín: Pamplona, in July.
- Día de Muertos: Mexico, 1–2 November.
- Fiesta de los Patios: Córdoba, in May.
- Farmacia de guardia, and the green cross as the pharmacy sign.
- Seville in summer: temperatures "over 40 degrees" are said to be possible, not usual every day.
- The Mezquita-Catedral of Córdoba is described as "one of the most famous" buildings. This is deliberately not a superlative. The Alhambra is presented as a place for which tickets should be bought in advance.
- The Plaza Mayor in Madrid and in Salamanca; the Zócalo (Mexico City) and the Plaza de Armas as Latin American counterparts.
- Galicia is described as rainy; the Canary Islands as known for bananas (plátanos de Canarias).
- No prices, statistics or opening hours are stated as facts. Shop and menu prices in exercises are inside clearly fictional dialogues.

## 2. Fictional names
Every invented person, shop, café, company, school or town is labelled `(ficticio)` / `(ficticia)` in the Spanish text, and the translations carry the same label. Please check that no label is missing and that none sounds unnatural. Also check these items:
- Flight number `IB 3120` (fictional), hotel names, and street addresses used in forms and e-mails.
- Phone numbers and e-mail addresses in exercises are made up.

## 3. Spain vs Latin America
The course teaches European Spanish, and Latin American alternatives are mentioned in notes. Please check that each pair is correct and that it is presented fairly:
- ordenador / computadora · móvil / celular · coche / carro (auto) · zumo / jugo · gafas / lentes (anteojos)
- camarero / mesero (mozo) · enfadado / enojado · patata / papa · plátano / banana (banano)
- billete / boleto · coger / tomar. The note says coger "has a rude meaning" in parts of Latin America. No vulgar word is written. Please check that the wording is acceptable.
- autobús / camión (Mexico) / colectivo (Argentina) / guagua (Canarias, Caribe) · piso / departamento (apartamento)
- deberes / tarea · tirita / curita · tarta / pastel (torta) · céntimo / centavo · todo recto / todo derecho
- apetecer, vale and constipado are marked as typically Spanish.
- vosotros (Spain) vs ustedes (Latin America and Canarias, for "you all"), and vos as a short mention only.
- pretérito perfecto (hoy he comido) vs indefinido: the Spain usage is taught at A1 (es-g-perfect-intro), with a note that much of Latin America prefers the indefinido.
- Pronunciation: distinción vs seseo, and yeísmo (es-g-alphabet-pronunciation).

## 4. Accepted answers
- `listen_type` and `dictation` with times or numbers: check whether "las 8:30", "las ocho y media" and digits vs words should all be accepted. Today only the forms listed in `accepted` count.
- Translation exercises (`translate_*`, `sentence_*`): the `accepted` lists cover the main word-order and tú/usted variants. Please add natural alternatives, for example with or without the subject pronoun, or `me llamo` vs `soy`.
- Gender and agreement: check that answers for adjectives with one form (`inteligente`, `feliz`) are not marked wrong for either gender.
- Open writing tasks (`informal_email`, `formal_email`, `story`, `text_correction`, `summarization`) use rubric criteria only. Please check that the model answers are natural.

## 5. Translations (en, de, tr, bs)
- Bosnian: ijekavian (lijepo, mlijeko, vrijeme, rijeka, dijete), Latin script only. Check the case endings in the glosses, the polite Vi, and the forms for the vosotros vs ustedes distinction (vi as plural).
- Turkish: check the siz/sen choice so it matches tú/usted, and check the vowel harmony in the glosses.
- German: check du/Sie vs tú/usted, and ihr for vosotros.
- Grammar explanations (`grammar/*.json`) were written in all four languages. Please check the German and Turkish terms (for example "Stammwechsel" or "kök değişimi" for stem-changing verbs).

## 6. Content policy
- No vulgar or crude words in any language. The generator contains a guard list and fails on a hit. Reviewers should still flag anything that feels too colloquial.
- Slang such as guay is not taught. vale is taught as a normal, informal word in Spain. Please check that every register note is suitable for all ages.

## A2

A2 sources: `_src/a2/c01–c25.js` (lessons), `_src/outline-a2.js` (structure), `_src/g/g5–g8.js` (36 grammar topics). Everything is `draft`. The A1 sections above (accepted answers, translations, content policy) apply to A2 too. These points are specific to A2.

### A2.1 Cultural facts to verify
- Camino de Santiago (c03): described in general terms only, no distances or pilgrim numbers.
- Tapas and the menú del día (c06): described as common, with no prices stated as facts.
- Recipes (c09): tortilla de patatas, and dishes from Latin America. Check the steps and the dish names.
- Work (c18): jornada intensiva (continuous working day, common in Spanish summers) appears in a dialogue and a fictional job advert; check the explanatory note.
- Festivals (c21): Nochevieja grapes with the campanadas; noche de San Juan (23–24 June, bonfires); Las Fallas (figures burned on the night of 19 March); San Fermín (from 7 July); La Tomatina in Buñol (last Wednesday of August); Reyes Magos (6 January, cabalgatas on the 5th); Semana Santa (pasos, nazarenos, cofradías; Málaga, Valladolid, Zamora named as examples); Feria de Abril in Seville (casetas, sevillanas, traje de flamenca, "normally some weeks after Semana Santa"); Día de Muertos (1–2 November, ofrendas, cempasúchil, UNESCO intangible heritage); Inti Raymi in Cusco (24 June, Inca origin); Carnaval de Barranquilla (UNESCO); Cádiz carnival with humorous songs; quinceañera.
- Media (c22): telediario (Spain) / noticiero (Latin America).
- Nature (c23): the Teide as the highest mountain in Spain; Picos de Europa (brown bear, golden eagle); Doñana (migratory birds, Iberian lynx). The lynx is described as "estuvo en peligro de extinción y hoy está protegido". Its IUCN status was lowered to Vulnerable in 2024, so please keep the wording in the past tense or soften it. Also check: bears in the Cantabrian Mountains, wolves in the north of the peninsula, the Ebro as "one of the longest rivers in Spain" (deliberately not "the longest"), Torres del Paine (Chilean Patagonia), Iguazú (national parks on the Argentine and the Brazilian side), Costa Rica's "many protected areas", droughts in Spain, and the colours of the recycling bins in Spain.
- Relationships (c24): two surnames in Spain, where parents can choose the order and women do not change their surname when they marry; the cuadrilla in the Basque Country.
- Services (c25): Correos as the Spanish postal service.
- Superlatives were checked. Where a fact is not certain, the text says "one of the …" (uno de los …).

### A2.2 Fictional names (A2)
Every dialogue context now carries "(Fictional characters.)" in all four languages. Readings, audio texts, companies, shops and media carry "(ficticio/a)" in the Spanish text. Please check that the labels are natural. Main fictional entities:
- c02 Nerea's diary; c03 the travel podcast; c04 Carlos's school text; c06 Restaurante El Faro.
- c14 Damir Hodžić (patient on the phone); c18 Nerea, Julián, Marta (marketing office in Madrid), the job interview with señora Kovačević, three job adverts (hotel in Málaga, academy in Zaragoza, transport company in Bilbao); c19 Daniel, Amra, Laura, the architect Lucía Moreno, Selma's letter; c20 Hugo, Leila, Nuria, Carmen, Dino, the wedding of Pablo and Azra in Toledo at Finca Los Almendros, Lejla, Kerim, Sergio; c21 Valeria (audio from Mexico City), Rocío and Haris, Iván; c22 the radio station Onda Sur and its programme «La tarde contigo» (Nerea Gil, Óscar, Lina, don Ramón), Reparaciones Rayo (Mirza), the journalist Javier Ortega; c23 Paula and Tarik (Sierra de Guadarrama), the neighbourhood association Río Limpio; c24 Adnan, Marina, Elena, and the readers of the magazine «Vivir mejor» (Carmen, José, Lucía, Samir); c25 the language school Lengua Viva (Ines, Kerem, Lara), Nedim at a post office in Granada, and Banco Horizonte's letter to Jasmina Kovač in Burgos.
- No real prices, opening hours, salaries or statistics are given. The job adverts and the bank letter use no real figures.

### A2.3 Spain vs Latin America (new in A2)
- piso / departamento · carné de conducir / licencia de manejar (registro in Argentina) · echar de menos / extrañar · enfadarse / enojarse · ordenador portátil / laptop (computadora portátil) · telediario / noticiero.
- Words for "friend": colega, tío (Spain, informal), cuate (Mexico), parce (Colombia), pana (Venezuela). Please check that tío is marked as informal and that none of these is too colloquial for the course.
- Pretérito perfecto vs indefinido: the Spain usage is taught (es-g-perfecto-indefinido, es-g-past-tenses-review), and both topics say that much of Latin America, the Canaries and north-west Spain prefer the indefinido.
- Address (es-g-formal-address): ustedes as the only plural in Latin America, ustedes for vosotros in the Canaries and parts of Andalusia, usted among friends and family in Colombia and Costa Rica, and vos in Argentina and Uruguay (mentioned only).

### A2.4 Grammar to check
- Future (es-g-future-simple, es-g-future-irregular): the supposition use (Estará en casa) is introduced. Check that the examples sound natural.
- es-g-opinion-verbs: "No creo que + subjunctive" is only mentioned and left for B1. At A2 only the short answers creo que sí / no / no creo are practised.
- es-g-quantifiers: "un poco + adjective usually sounds negative" (un poco caro). Please confirm.
- Imperative (affirmative and negative) for tú, vosotros and usted, including the enclitic pronouns (siéntate, no te sientes, ponte).

### A2.5 Schema workarounds
- Reading genres are limited (story, conversation, article, message, email, news, culture, professional, academic, essay), so recipes are `culture`, notices and adverts are `message` or `professional`, and diary pages are `story`.
- Reading questions use only true_false, mc_comprehension, main_idea, specific_information and contextual_vocabulary.
- `text_correction` is an open writing task with rubric criteria (the archetype has no fixed answer).
- `spoken_dialogue` needs a speaking prompt, so open conversations use `guided_conversation`, `roleplay`, `interactive_conversation` or `free_conversation`.
- `verb_conjugation` and `affix_exercise` are cloze exercises; `grammar_correction` is a typed input; `reverse_translation` is a choice exercise. There is no odd-one-out type, so `vocabulary_in_context` and `word_categorization` are used instead.
- Listening and dictation use the audio text (TTS). The Spanish text of audio scripts contains the fictional label where a speaker introduces themselves, so it will also be spoken.

## B1

B1 sources: `_src/b1/c01–c30.js` (lessons), `_src/outline-b1.js` (structure), `_src/g/g9–g12.js` (46 grammar topics). Everything is `draft`. The A1 and A2 sections above (accepted answers, translations, content policy, schema workarounds) apply to B1 too. These points are specific to B1.

### B1.1 Cultural and historical facts to verify
Dates and superlatives were double-checked while writing; where a superlative was not certain, the text says "uno de los …". No prices or statistics are given as facts, except legal values that are clearly sourced (EU flight-delay compensation bands, 14-day withdrawal right, 3-year guarantee).
- c02: Frida Kahlo (1907–1954, accident 1925, marriage to Diego Rivera 1929); Quijote part 1 in 1605.
- c05: emotional intelligence: Salovey and Mayer (1990), Goleman's book (1995).
- c09: Dama de Elche found in 1897 near Elche; Nazca lines (UNESCO 1994), Maria Reiche.
- c11: Calderón de la Barca (1600–1681), «La vida es sueño» published 1636; Julio Cortázar (1914–1984).
- c15: Sergio del Molino's «La España vacía» (2016); Teruel Existe won a seat in Congress in 2019 (political: please check the neutral wording).
- c18: Spain on CET since 1940, Canary Islands one hour behind; jornada partida; the siesta as a minority habit today; debate on time "rationalisation"; late dinners in Argentina.
- c19: ESO (12–16), FP; University of Salamanca founded 1218; Erasmus programme 1987; oposiciones; free public universities in Argentina vs fees in Chile and Colombia (general statement).
- c20: EU 14-day right of withdrawal for online purchases; exchanges in physical shops are not legally required; 3-year guarantee for new products (Spain, since 2022); El Rastro (Sundays and public holidays, La Latina, Ribera de Curtidores); tianguis (from Nahuatl); San Telmo market (Buenos Aires).
- c21: EU Regulation 261/2004 (compensation from 3 hours' delay, 250–600 €, no compensation for extraordinary circumstances); hoja de reclamaciones.
- c22: 7–9 hours of sleep presented as "muchos expertos recomiendan"; Mediterranean diet as UNESCO intangible heritage (2010: Spain, Greece, Italy, Morocco; extended 2013 to Cyprus, Croatia, Portugal); traditional Mexican cuisine (UNESCO 2010). Mental-health content is general and non-clinical.
- c23: Prado (opened 1819), Guernica (1937) in the Reina Sofía, Thyssen, Guggenheim Bilbao (1997, Frank Gehry), Piedra del Sol in Mexico's Museo Nacional de Antropología, Museo del Oro in Bogotá.
- c24: Las Meninas (1656); Picasso's 58 Meninas variations (1957) in the Museu Picasso, Barcelona. Sensitive: a model film review of «Quo vadis, Aida?» (Jasmila Žbanić, 2020, Oscar nomination for Best International Feature), which deals with Srebrenica; please check that the wording is respectful and factual.
- c25: RTVE; El País, El Mundo, ABC, La Vanguardia; Marca and AS "among the most read"; censorship under Franco (1939–1975), freedom of the press in the 1978 Constitution; Clarín, El Tiempo, El Universal.
- c26: Spain as a country of emigration and immigration: emigration to the Americas (late 19th–early 20th c.), indianos, exile after the Civil War (mainly France and Mexico), emigration to Germany/France/Switzerland in the 1960s–early 1970s, immigration from the 1990s, emigration of young graduates after 2008. No figures.
- c27 (history, please check carefully): 711; caliphate of Córdoba proclaimed 929; Mezquita begun in the 8th century ("one of the most visited monuments"); Averroes and Maimonides (12th c., Córdoba); Toledo translations; the term Reconquista is presented as traditional and debated; 1492 (Granada in January, Alhambra decree in March, Nebrija's grammar in August, Columbus leaves Palos 3 August and lands at Guanahaní 12 October); 12 October = Fiesta Nacional de España, other names in parts of the Americas; Sephardim and Judaeo-Spanish (Thessaloniki, Istanbul, Sarajevo); independences (Napoleon 1808, Revolución de Mayo and Grito de Dolores 1810, Argentina 1816, San Martín crosses the Andes 1817, Ayacucho 1824, Cuba and Puerto Rico until 1898); Alhambra (Nasrid, mainly 13th–14th c., name "la roja", Patio de los Leones with 12 lions, Palacio de Carlos V 16th c., UNESCO 1984); Second Republic 14 April 1931, coup July 1936, Civil War 1936–1939, dictatorship until Franco's death on 20 November 1975, elections 1977, Constitution approved by referendum 1978, failed coup 23 February 1981, EEC 1986; Ley de Memoria Histórica (2007), Ley de Memoria Democrática (2022), exhumation of Franco 2019, Valle de Cuelgamuros; ESMA (UNESCO 2023), Museo de la Memoria y los Derechos Humanos (Santiago, 2010), Madres de Plaza de Mayo (since 1977). Bosnian examples: Stari Most (16th c., destroyed 1993, reopened 2004, UNESCO 2005), War Childhood Museum Sarajevo (2017), Ivo Andrić (1892–1975, Nobel 1961). Wording is meant to be neutral ("defensores y críticos", "el debate sigue abierto").
- c28: EU ban on many single-use plastics (2021); Tribunal de las Aguas de Valencia (Thursdays at noon, UNESCO 2009); severe droughts in recent years in Catalonia and Andalusia; agriculture as the sector that uses most water; Ramón y Cajal (Nobel 1906), Severo Ochoa (Nobel 1959); Amazon (largest tropical rainforest, nine countries), Galápagos (Ecuador, Darwin 1835, UNESCO 1978), Doñana, Iberian lynx described as "estuvo a punto de desaparecer … su población ha aumentado" (IUCN status lowered in 2024).
- c29: EU AI Act (2024); Instituto Cervantes: Spanish as the second most spoken mother tongue after Mandarin (attributed to the source); 23 academies in ASALE (founded 1951), RAE founded 1713; «tuit» / «tuitear» in the dictionary since 2014; FundéuRAE proposes «etiqueta» for hashtag.
- c30: the DELE B1 is described only in general terms (four skills, result apto / no apto); every practice lesson says it is not an official exam paper and not endorsed by the Instituto Cervantes, and tells learners to check the official website.

### B1.2 Fictional names (B1)
All invented people, companies, places, programmes, studies, media and events carry "(ficticio/a/os/as)" in the Spanish text and the equivalent in all translations (between 2 and 7 labels per chapter). Main entities in c18–c30: Grupo Lince (Zaragoza), Agencia Nube Azul (Sevilla), Clara Benítez's blog, radio «Nunca es tarde», Beca Puente, Marta's second-hand article (Bilbao), radio «Consumo claro» (Pilar Sanz), Álex Romero's travel blog, Aerolíneas Brisa Sur, pódcast «Respira» (Elena Vidal), festival «Mar de Sonidos» (Cádiz) and Leo Montes, Radio Ciudad, series «Puerto Niebla», novel «El jardín de las horas» (Marta Escobar), cineclub «La última estación», El Diario del Valle, Radio Meseta, the Puentes association (Valladolid), programme «Entre generaciones», the Ortega family (Burgos), Universidad del Norte and the Lumen space probe, pódcast «Mañana» (Sergio Llorente), Escuela Enfoque, Café Babel, Electro Norte, Techo Compartido (Zaragoza), Academia Sol, Norte Moda. Please check that the labels sound natural, especially inside audio scripts, where they will be spoken.

### B1.3 Spain vs Latin America (new in B1)
- Each culture reading pairs Spain with at least one Latin American example (museums in Mexico City and Bogotá, markets in Mexico and Buenos Aires, universities in Argentina/Chile/Colombia, independences, memory sites in Argentina and Chile, Amazon and Galápagos, ASALE).
- Vosotros is used throughout (es-ES); ustedes appears in formal emails and notices. Generic tú is taught as informal (es-g-impersonal-forms).
- In c29 the text states explicitly that the Spanish of Madrid, Bogotá and Buenos Aires is equally correct.

### B1.4 Grammar and vocabulary to check
- 46 B1 topics: subjunctive (forms, wishes, emotions, value, recommendations, doubt, purpose, time clauses, relative clauses, vs indicative, overview, imperfect subjunctive basics), pluscuamperfecto, conditional (simple, hypotheses, probability), si-clauses (real and hypothetical), future and future perfect of probability, reported speech (present, past, questions and orders), relatives (el que, lo que, donde, quien), passive with ser and pasiva refleja, impersonal forms, ser/estar adjectives, perífrasis (llevar + gerundio, dejar de, volver a, seguir + gerundio; verbs of change), connectors (cause, consequence, contrast, temporal), por/para advanced, lo neutral, -ísimo, pronoun placement, historical present, verbs with prepositions, formal register.
- es-g-ser-estar-adjectives teaches estar bueno / estar rico only for food (the colloquial use for people is deliberately left out).
- Deliberate sense ids (same word, new meaning, own id): es-v-dejar-permitir, es-v-tocar-premio, es-v-hacerse-cambio, es-v-meterse-lugar, es-v-igual-quizas, es-v-solar-terreno, es-v-reservado-caracter.
- Accepted answers: input exercises list the main variants (e.g. pronoun position, tuviera/tuviese, reported speech with ir/venir). Please add variants where native speakers would accept more.

### B1.5 Schema workarounds and generator lessons
- Same limits as A2 (see A2.5). In addition: `dialogue_completion` must be a choice exercise; `text_correction` and `summarization` are open writing tasks with rubrics; reading questions never use `match_headings` (it is used as a separate match exercise); rubric criteria are limited to grammar, spelling, vocabulary, structure, clarity, coherence, formality and task.
- Types that do not exist in the schema (sentence_matching, register_choice, odd_one_out, listen_write, cultural_note) were replaced by word_matching, scenario_decision, vocabulary_in_context, dictation and mc_comprehension. Reading genre `blog` does not exist; blogs are `article`.
- DELE-style practice (c30) uses only our own texts; it does not copy or reproduce official exam material.
- `content/coverage.json` is rewritten by the full `validate.ts` run (outside content/es); this is a side effect of the validator, not a content change.

## B2

B2 has 35 chapters (350 lessons, 1,232 new words, 44 grammar topics). Everything is `draft`. The B1 notes still apply. The points below are new in B2.

### B2.1 Cultural, historical and legal facts to verify
Dates and superlatives were checked while writing. Where a superlative was uncertain, the text says "uno de los …". No prices or statistics are given as facts. Chart and survey numbers in writing and reading tasks are marked "datos ficticios".
- c01: Gabriela Mistral worked as a teacher before winning the Nobel Prize in Literature (1945).
- c03: Fleming discovered penicillin in 1928 and shared the Nobel Prize in 1945.
- c06: Spain's men's basketball team were world champions in 2006 and 2019. The men's handball team won the world championship in 2005 and 2013. The women's football team won the World Cup in 2023. Induráin won five Tours de France in a row (1991–1995). The Fallas became UNESCO intangible heritage in 2016.
- c08: founding dates of newspapers and agencies: La Vanguardia (1881), ABC (early 20th c.), El País (1976), Agencia EFE (1939), La Nación (Buenos Aires, 1870), El Tiempo (Bogotá, 1911).
- c09: Sorolla (Valencia 1863–1923), Casa Museo Sorolla. UNESCO 2003: Úbeda and Baeza, Valparaíso. A Pablo Neruda reference.
- c10: Spanish remote-work law (2021). The right to digital disconnection has been recognised since 2018. Spain has used Central European Time since 1940. Mexico's reform of minimum paid holidays took effect in 2023.
- c11: «Getting to Yes» (Fisher and Ury, 1981).
- c14: Arizmendiarrieta came to Mondragón in 1941, and the first cooperative was founded in 1956. Recovered factories appeared in Argentina after the 2001 crisis.
- c15: Mercado Central de Valencia (1928), Mercado de San Miguel.
- c16: the UK appointed a minister for loneliness in 2018 and Japan did the same in 2021. Patios de Córdoba (UNESCO 2012).
- c17: European immigration to Argentina (1880–1930). Migration is presented neutrally, with views given as views.
- c18: compulsory military service in Spain ended in 2001.
- c19: Ramón y Cajal (b. Petilla de Aragón 1852, Nobel 1906, shared). Houssay (Nobel 1947).
- c20: GDPR has applied since 2018. EU AI Act (2024), with a risk-based classification.
- c21: the Chacaltaya glacier (Bolivia) had practically disappeared by about 2009, according to the scientists who studied it.
- c22: Barcelona superblocks (first one in Poblenou in 2016).
- c23: two of the first universities in the Americas were founded in 1551 (Lima, Mexico). Ciudad Universitaria of the UNAM (UNESCO 2007).
- c25: Ley General de Sanidad (1986). Costa Rica's CCSS (1941). Mexico's IMSS (1943). WHO recommendation of 150–300 minutes of moderate activity a week. Quinine/cinchona and St John's wort are mentioned only as examples, with no health claims.
- c26: FundéuRAE (2005, linked to the RAE and EFE). Its recommendations «noticias falsas»/«bulos», «pódcast», «wasap».
- c27 (please check carefully): 1978 Constitution approved by referendum. 17 autonomous communities plus Ceuta and Melilla. 15-day campaign and «jornada de reflexión». Polling-station members chosen by lot. D'Hondt method. Participatory budget in Porto Alegre (1989). Mexico's six-year presidential term (sexenio) without re-election. Costa Rica abolished its army after the 1948 war (Constitution of 1949).
- c28: Goya (b. Fuendetodos 1746, deaf from the 1790s, Quinta del Sordo / Black Paintings c. 1819–1823, 14 works). García Márquez (b. Aracataca 1927, «Cien años de soledad» 1967 Buenos Aires, Nobel 1982, d. Mexico City 2014). Sor Juana (17th c.). Mistral (Nobel 1945, first Latin American writer to win the literature prize). Ana María Matute (b. 1925, Cervantes Prize 2010, the third woman to win it). Carmen Laforet («Nada», first Premio Nadal, 1945). **Nasiha Kapidžić-Hadžić (b. Banja Luka 1932): please verify.**
- c29: art. 3 of the Constitution (co-official languages). Basque is not Indo-European. The debate on Catalan school immersion is presented neutrally, with both positions as views. Guaraní is official in Paraguay. Mexico's 2003 law recognises indigenous languages as national languages. Regional word pairs (coche/carro/auto, ordenador/computadora …).
- c31: idiom origins are given cautiously (blanca coin, hacer el agosto, San Quintín 1557). For «irse por los cerros de Úbeda» the text says that there is no proof of any one origin. Regional words for "great": guay / padre / chévere / bacán / copado. Words for skipping class: hacer novillos / hacer la rabona.
- c32: Spain's rural exodus (1960s). Franco's death (1975), the Constitution (1978) and EC entry (1986). Most coal mines closed by the end of 2018. «España vaciada».
- c33: in Spain the deposit (fianza) for a rented home is one month's rent. The Defensor del Pueblo is set out in the 1978 Constitution, with a five-year term. The first ombudsman was in Sweden (1809). Regional equivalents: Síndic de Greuges, Ararteko, Valedor do Pobo. Mexico's CNDH.
- c34: Spain's mediation law (2012).
- c35: the DELE B2 is described only in general terms. Every lesson carries the note that it is "práctica de estilo DELE B2", not an official exam and not produced or endorsed by the Instituto Cervantes. All texts are our own.

### B2.2 Fictional names (B2)
All 34 dialogue contexts are labelled as fictional in all four languages. Invented people, companies, places, media, studies, campaigns and events carry "(ficticio/a/os/as)" in Spanish and the equivalent label in the translations. The main entities are Peñalba (festivities), Empresa Verdemar, Moda Lince, Textiles Arnedo, Academia Lírica, Huerto Las Moreras, Seguros Alameda, the campaign «Muévete más», the fact-checker «Verifica Ya», the columnist Clara Sanz, the TV debate «Cara a cara», the mining town Valdehierro and the lawyer-turned-baker Marta Gil. The library chart in c12 uses a real district name (Villaverde) with data marked "datos ficticios". Please check that this is acceptable or change it to an invented place. Labels inside audio scripts are spoken by TTS, so please check that they sound natural.

### B2.3 Spain vs Latin America (new in B2)
- Every culture or society chapter pairs Spain with Latin American examples (Mexico, Argentina, Colombia, Chile, Costa Rica, Paraguay, Bolivia, Peru).
- c29 and c31 present regional vocabulary and idioms as equally valid. The European standard stays the default, with vosotros used throughout.
- Sensitive topics (migration, regional languages and identities, institutions and elections, memory) are worded neutrally, with positions given as views («hay quien piensa…, otros sostienen…»).

### B2.4 Grammar and vocabulary to check
- The 44 B2 topics are listed in PROGRESS.md. Please check these in particular:
  - -ra/-se forms are both accepted in input answers.
  - Mood choice after «el hecho de que» and «comprender que».
  - «Es por eso por lo que» is given as the careful form, with the shorter form noted as common in speech.
  - Queísmo is presented as frequent in speech, and dequeísmo as incorrect.
  - Gerund of posteriority is presented as something to avoid.
- Idioms (c31, es-g-idioms) are restricted to neutral or colloquial ones. Crude idioms are deliberately left out, and rude options in exercises were softened, including in the translations. Bosnian (bs) uses ijekavian forms and Latin script only.
- Accepted answers: please add any other variants a native speaker would accept, especially in sentence_transformation, grammar_correction and DELE-style tasks.

### B2.5 Schema workarounds and generator lessons
- Same limits as A2 and B1. Further limits found in B2:
  - `fill_blank` must be a cloze (Z). Choice gaps use `vocabulary_in_context` or `tense_selection`.
  - `grammar_correction` must be an input exercise.
  - `text_correction` is an open writing task with a rubric.
  - `sentence_transformation` cannot be a choice exercise.
  - Category labels in `word_categorization` need four language parts.
- Types that do not exist in the schema were mapped to existing ones:
  - word_formation → affix_exercise
  - collocation_matching → word_matching
  - idiom_matching → definition_matching
  - dialogue_ordering → sentence_ordering
  - debate → interactive_conversation / argument
  - report → essay / summarization
  - voice_transformation → sentence_transformation
  - grammar_identification and register_choice → word_categorization / scenario_decision
  - cultural_context → mc_comprehension
- `review` ids may only name vocabulary that exists in the course (some planned review slugs were removed).
- As in B1, the full `validate.ts` run rewrites `content/coverage.json`, `CONTENT_COVERAGE.md` and `DEVELOPMENT_PROGRESS.md` (outside content/es). This is a side effect of the validator, not a content change.

## C1

C1 has 40 chapters (400 lessons, 1,243 new words, 41 grammar and discourse topics). Everything is `draft`. The A2–B2 notes still apply. The points below are new in C1.

### C1.1 Cultural, historical, linguistic and legal facts to verify
Dates and superlatives were checked while writing; where unsure, they were left out or hedged ("uno de los …", "según los investigadores que lo estudiaron"). No prices or statistics are given as facts; chart and survey numbers are marked "datos ficticios".
- c01: Andrés Bello's grammar for Americans (1847); Nueva gramática de la lengua española (RAE and ASALE, 2009).
- c13: Lazarillo de Tormes (anonymous, 16th c.); Don Quijote (1605 and 1615); Galdós and the realist novel; the Latin American "boom" (1960s–1970s); García Márquez, «Cien años de soledad» (1967), Nobel 1982; Cortázar. Historical-present examples: 1492 Columbus.
- c14: poetry and drama are illustrated with our own short texts (romance, sonnet, Golden Age comedia described in general terms; no long quotations).
- c15: fact-checkers Maldita.es and Newtral (Spain) and Chequeado (Argentina); Agencia EFE.
- c17: Ortega y Gasset, «Yo soy yo y mi circunstancia», Meditaciones del Quijote (1914).
- c18: Thomas More, «Utopía» (1516); Vasco de Quiroga's hospital-towns in 16th-century Michoacán.
- c19: the "invisible gorilla" experiment (Simons and Chabris); Elizabeth Loftus's research on false memories (described generally, no figures).
- c23: the Libro de estilo de la Justicia (General Council of the Judiciary, with the RAE); administrative formulas (Expone/Solicita, etc.).
- c24: popular jury in the 1978 Constitution and the Jury Act (1995): nine citizens, presided over by a judge; GDPR and the Spanish data-protection authority; the 14-day withdrawal period for distance purchases in the EU.
- c25: UNESCO intangible heritage 2010: the Mediterranean diet (joint candidacy incl. Spain, later extended) and traditional Mexican cuisine; Día de Muertos (altar, cempasúchil, pan de muerto); Spanish All Saints' customs (huesos de santo, «Don Juan Tenorio» by Zorrilla).
- c27: Darwin in the Galápagos (1835), «On the Origin of Species» (1859); observatories in the Atacama Desert (ALMA, Paranal).
- c30: Sancho Panza's proverbs; the Refranero multilingüe of the Centro Virtual Cervantes.
- c31: semantic-change etymologies (azafata, villano, formidable, álgido, bizarro; salario given with "según la explicación tradicional"); RAE spelling of prefixes (exministro joined, ex primer ministro separate).
- c32: Quino's Mafalda (Argentina), published in the 1960s and early 1970s and translated into many languages; Forges (Antonio Fraguas); Miguel Gila's telephone sketches.
- c33: free public transport in Tallinn and Luxembourg (named only as examples, no figures).
- c35: colloquial markers and regional forms (vale, venga, dale, sale, ándale, che, al tiro); only mild forms are used.
- c37: leísmo de persona accepted by the RAE for masculine singular; laísmo/loísmo not standard; Canary Islands conquered in the 15th century; co-official languages (art. 3 of the 1978 Constitution) and Aranese; etymologies of capicúa, morriña, órdago; paella.
- c38: voseo areas (Río de la Plata, Central America, parts of Colombia, Chile etc.); indigenous loanwords (Nahuatl: chocolate, tomate, aguacate; Taíno: huracán, canoa; Quechua: papa, cancha, cóndor, llama); Academia Norteamericana de la Lengua Española; heritage speakers in the US.
- c39: Eli Pariser and the "filter bubble"; Tajo/Tejo reaching the sea at Lisbon; the Danube flowing through ten countries; the Spain–Portugal agreement on shared river basins.
- c40: the DELE C1 is described only in general terms. Every lesson carries the note "práctica de estilo DELE C1", not an official exam and not produced or endorsed by the Instituto Cervantes, and tells learners to check the official information. All texts are our own. The lecture in c40 l6 mentions research on learning styles, spacing and retrieval practice in general, hedged terms ("hasta donde sabemos"); please check the wording.

### C1.2 Fictional names (C1)
Invented people, companies, places, universities, media, studies and events carry "(ficticio/a/os/as)" in Spanish and the equivalent label in the translations (115 labels in the sources). Main entities: Villaclara and Sotoalto (towns, "datos ficticios"), Universidad de Montealto and its lecturers (Inés Calvo, Lourdes Sanz), the lexicographer Elena Robles, the magazines «Palabra Clara» and «Pensar en voz alta», Radio Valle, «La Voz del Arce» (Ramón Ibáñez, Lucía Ferrer), the columnist Clara Montes, the stand-up comedian Nuria Sanz, the editor Julián Ortega (Gráficas Albar), Centro Cultural Los Olmos, the theatre company Luna Llena, the sociolinguist Marta Lozano, the essayist Elisa Ruiz, the urban planner Tomás Ferrer and the programme «Economía para todos», Kalmia Seguros, and the Model UN countries Valdemar and Kalmia (Instituto Sierra Alta). Labels inside audio scripts are spoken by TTS; please check they sound natural.

### C1.3 Spain vs Latin America; sensitive topics
- Spain first (es-ES, vosotros), with Latin American varieties presented as equally valid (c37 Spain, c38 the Americas, regional synonyms throughout).
- Regional languages and identities, politics, history and memory, migration, religion and gender language are worded neutrally, with positions given as views.
- Colloquial chapter (c35) and humour chapter (c32): recognition of colloquial Spanish with mild forms only; crude words are excluded in all languages (crude-word guard in `gen.js`).

### C1.4 Grammar and vocabulary to check
- The 41 C1 topics are listed in PROGRESS.md. Please check in particular: mood after «el hecho de que» (both moods accepted with the explained difference), «no es que + subj., sino que + ind.», future subjunctive presented for recognition only (legal texts and fixed expressions such as «sea como fuere»), the C1 sequence-of-tenses flexibility note (Me pidió que venga mañana, common in America), hedging/boosting lists, cleft sentences with «es … donde / cuando / quien / lo que».
- False friends (c31) for en/de/tr/bs speakers: please check the bs and tr examples with native speakers.
- Accepted answers: please add other variants a native speaker would accept, especially in sentence_transformation, grammar_correction and the integrated writing models.

### C1.5 Schema workarounds and generator lessons
- Same limits as B2.5. Further limits found in C1:
  - Reading questions only allow true_false, mc_comprehension, main_idea, specific_information and contextual_vocabulary; inference and missing-fragment questions are written as mc_comprehension (missing fragments are also practised with the `missing_paragraph` exercise).
  - Reading genres are limited to story, conversation, article, message, email, news, culture, professional, academic, essay; opinion columns use `essay`.
  - Vocabulary `forms` must be an object (feminine forms as `{ f: '…' }`).
  - `speaker_intention` needs an audio text or a lesson dialogue; `affix_exercise` and `verb_conjugation` must be cloze exercises; `listen_type` and `grammar_correction` must be input exercises.
  - `h.js` now throws on the first three of these (no output change for A1–B2).
- Outline: a few lesson titles in `outline-c1.js` (chapters 14 and 31) were adjusted to match the written content.
- As before, the full `validate.ts` run rewrites `content/coverage.json`, `CONTENT_COVERAGE.md` and `DEVELOPMENT_PROGRESS.md` (outside content/es). This is a side effect of the validator, not a content change.
