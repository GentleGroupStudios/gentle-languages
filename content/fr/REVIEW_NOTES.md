# French: notes for the native reviewer

Everything in `content/fr` has status `draft`. Before anything is marked reviewed, a native speaker of French (ideally from France, since the course teaches fr-FR) should check the points below. Sources live in `_src/`: lessons in `cNN.js`, grammar in `g/g1.js`–`g/g4.js`. Fix them there and re-run `node content/fr/_src/gen.js`. Do not edit the JSON by hand, because the generator overwrites it.

# A1

160 lessons (20 chapters × 8), about 890 vocabulary items, 630 example sentences, 37 grammar topics and 67 exercise types. Every localized field has five parts: en, de, tr, bs and es.

## 1. Cultural facts to verify
Each statement below appears in the lessons. Please confirm it, or soften or remove it.
- **Greetings:** *la bise* between friends and family, with the number of kisses varying by region; a handshake in professional or formal settings. *Bonjour* is used until about early evening, then *bonsoir*. *Mademoiselle* is presented as old-fashioned in official use.
- **Francophonie:** French is an official language in France, Belgium, Switzerland, Canada (Québec), Luxembourg, Senegal, Monaco and other countries. The course says "many countries" and gives no exact number.
- **Numbers:** *septante* (70) and *nonante* (90) in Belgium and Switzerland; *huitante* (80) in some Swiss cantons (Vaud, Valais, Fribourg). Phone numbers are read in pairs (06 12 34 56 78). French postcodes have five digits.
- **Words used in Belgium, Switzerland and Québec:** *GSM* (Belgium) and *cellulaire* (Québec) for a mobile phone; *courriel* (Québec, also official in France); *déjeuner / dîner / souper* (Belgium, Switzerland and Québec) for breakfast, lunch and dinner; *chocolatine* (south-west France and Québec); *magasiner*, *chandail* and *fin de semaine* (Québec); *le soccer* (Québec) for football.
- **Feminine job titles:** *professeure*, *cheffe* next to *chef*, *une médecin*. Please check that these are natural and accepted in fr-FR today.
- **Meals:** lunch around 12:00–14:00, dinner around 19:30–20:30, and *le goûter* for children at about 16:30. All are described as typical, not as fixed rules. A *carafe d'eau* is free in restaurants. *Un café* means an espresso.
- **Flags:** the French *drapeau tricolore* (blue, white, red) and the Belgian flag (black, yellow, red).
- **Holidays:** 1 January; 1 May (Fête du Travail, with lily of the valley, *muguet*); 21 June (Fête de la musique); 14 July (military parade and fireworks); 25 December. National days of other countries: Belgium 21 July, Switzerland 1 August, Québec 24 June, Canada 1 July, and Turkey 29 October (Fête de la République) in one model answer.
- **Housing:** *T2/F2* counts the main rooms, not counting the kitchen and bathroom; *rez-de-chaussée* is the ground floor and *premier étage* the floor above it. The spellings *salle de bains* and *salle de bain* are both accepted. The plural *grands-mères* is taught (*grand-mères* is also accepted).
- **Town:** the civil wedding takes place at the *mairie*; Belgium has a *maison communale*; the pharmacy sign is a green cross.
- **Geography:** Paris has 20 *arrondissements* and lies on the Seine. Brussels is the capital of Belgium. Bern (*Berne*) is the Swiss *ville fédérale*; the lessons do not call it the "capital". Ottawa is the capital of Canada. Montréal is the largest city in Québec and Québec City is the provincial capital. The Old Bridge of Mostar spans the Neretva. Annecy lies on Lake Annecy in the Alps. Corsica is used as a holiday destination.
- **Transport:** SNCF and TGV are named as real; ticket prices and train times are fictional.
- **Health (c18):** emergency numbers in France are 15 (SAMU), 17 (police), 18 (pompiers) and 112 (European emergency number). Switzerland uses 144 for ambulances and 118 for the fire brigade; Canada uses 911. The *carte Vitale* is the health-insurance card. A *pharmacie de garde* is open at night and on Sundays, and its address is posted on the doors of the other pharmacies. Please check that this last point is still accurate, because some areas now use a phone service or website instead.
- **Holidays (c20):** *les grandes vacances* run from early July to early September; *juillettistes* and *aoûtiens* are mentioned in a culture note.
- **Weather (c17):** the reading is labelled *texte d'exemple* (sample text), so its forecast numbers are invented. A cultural note says that Montréal is cold in winter and that Brittany is windy on the coast; both are general statements.
- **No prices, opening hours or statistics are stated as facts.** All prices, times and timetables are inside fictional shops, dialogues or exercises.

## 2. Fictional names
Every invented café, shop, club, museum, company or radio programme is labelled *(fictif)* / *(fictive)* in the French text, with the same label in all five translations. Dialogue contexts automatically get "(Fictional characters.)". Recurring fictional places:
- Café des Tilleuls and quartier des Tilleuls (c09, c15, c19)
- Club des Tilleuls (c19)
- boulangerie Au bon pain
- musée de la Ville
- the radio forecasts (c17)

Recurring fictional people include Léa (diary, c11), Camille (a nurse in Grenoble, c13), Bruno (a baker in Lille), Dr Lefèvre (c18), Inès and Hugo (c19), and Chloé and Malik (c20). Please check that no label is missing and that none sounds unnatural. That includes labels read aloud by TTS.

## 3. Grammar choices to confirm
- **Typography:** sources write ` ?`, ` !`, ` :` and ` ;` with a space, and the generator turns it into a no-break space. The evaluator ignores these spaces in answers.
- **Elision and apostrophes:** both `’` and `'` are accepted. Contractions (*au, aux, du, des*) are taught as obligatory.
- **Negation:** written *ne … pas* is taught. A note explains that *ne* is often dropped in speech (*je sais pas*), but it is never accepted as the written answer.
- **Questions:** intonation, *est-ce que* and inversion are all taught. Inversion is presented as more formal. Please check that the levels of formality are presented fairly.
- **on = nous:** *on* is used for "we" in informal dialogues; the agreement is not taught at A1.
- **Partitive after negation (*pas de*), *jamais de*:** taught as rules. *Ce n'est pas du …* is not covered.
- **Time (c12):** the 24-hour clock (official) and the 12-hour clock (everyday) are both taught. *Midi et demi* is taught with *demi*, *heures et demie* with *demie*.
- ***payer*:** *je paie* is taught and *je paye* accepted.
- **Transport prepositions:** *en vélo* is mentioned as common colloquial usage next to *à vélo*.
- **Passé composé (c20):** taught only in a basic form. The list of *être* verbs is given as "about fifteen", and agreement is shown with *être* only (agreement with *avoir* is not taught at A1). *C'était* appears only as a fixed phrase.
- **Near future:** presented as the most frequent way to talk about the future in speech. The simple future is not taught at A1.
- **Countries:** *au Mexique* is given as the exception to "-e = feminine". Please check *en Bosnie-Herzégovine* and *en Iran*.
- ***avoir mal à*:** the forms *aux dents*, *aux oreilles* and *au ventre* are taught. The example *Le bébé a mal aux dents* is translated with "teething" in English. Please check that this is natural.
- **Words and expressions to check for register:** *moche* (weather, marked colloquial), *génial* (informal), *Il fait quel temps ?* (accepted as an informal alternative), *foot* (informal).

## 4. Accepted answers
- `listen_type`, `dictation` and `write_word` items that use times or numbers accept the forms listed in the answers (for example *neuf heures et demie* or *neuf heures trente*). Please check whether digits should also be accepted.
- In c20, the masculine/feminine past participles (*allé / allée*, *allés / allées*) are both listed wherever the subject's gender is unknown. Please check items where a learner might naturally use *on* (*on est allés*).
- `translate_sentence` usually lists one or two answers. Please add natural variants you would accept, for example *tu* vs *vous*, or *est-ce que* vs intonation questions.

## 5. Open points
- Audio is generated by TTS (`fr-FR-DeniseNeural`). Please listen to the radio forecast (c17 l06), the summer plans (c20 l06), and any line with numbers or times, to check how they sound.
- Images are emoji placeholders (`image_to_word`, `word_to_image`).
- B1–C1 are not written yet.

# A2

25 chapters, 200 lessons (`lessons/a2`, lesson 8 of each chapter is a review), 1,054 new vocabulary items
(A1 words come back as review ids), 39 A2 grammar topics (`grammar/`, level A2), 28 dialogues and 21 readings.
Everything is `draft`. Sources: `_src/outline-a2.js`, `_src/a2/c01–c25.js`, `_src/g/g5–g10.js`.

## 1. Cultural facts to verify
- **Restaurants (c06):** *service compris* (service is included in the price), a tip is optional, *la carte* vs *le menu* / *la formule*, a free *carafe d'eau*.
- **French-speaking world (c09, c12):** dishes (crêpes, poutine in Québec, yassa in Senegal …) and destinations (Québec, Martinique, Guadeloupe, La Réunion, Senegal, Switzerland, Belgium). The crêpe recipe in c09 is a normal home recipe (quantities are ordinary cooking quantities, not data).
- **Health (c15):** 112 is given as the European emergency number (A1 mentions 15 for the SAMU). *Mutuelle* and *Sécurité sociale* are described in general terms only (no rates). The winter advice says antibiotics do not work against viruses.
- **Education (c17):** marks out of 20; *collège* about 11–15, *lycée* about 15–18; philosophy in the last year of the *lycée*; the *bac* at the end of the *lycée*; *licence* 3 years, *master* 2 years; *grandes écoles* are selective; DELF / DALF.
- **Work (c18):** CDI / CDD explained in general terms.
- **Celebrations (c21):** 14 Juillet (national day, parade and fireworks); *galette des rois* for Epiphany (6 January), the *fève*, frangipane in the north and brioche in the south, the youngest child under the table; *Fête de la musique* on 21 June; *Fête des Lumières* in Lyon in early December (candles in windows); *Carnaval de Québec* in winter; Swiss national day 1 August, Belgian national day 21 July; Tabaski in Senegal (family meal with mutton).
- **National parks (c23):** La Vanoise (Alps) is the first French national park (1963), created to protect the ibex; the Calanques park near Marseille is both on land and at sea; there are national parks on La Réunion and in French Guiana (Amazonian park). The rules (no picking plants, no fires, take your rubbish home, stay on the paths) are given as typical rules in the heart of a park.
- **Family and friends (c24):** the number of *bises* varies by region (one to four); *tu* / *vous* rules; married couples, couples living together, the PACS (a contract between two people who live together), *familles recomposées*; Sunday family lunch. No statistics are given.
- **Bank and post office (c25):** to open an account you usually need an ID and a *justificatif de domicile*; the RIB; *lettre recommandée*; a parcel abroad needs a customs form. No prices or delivery times are given as facts (the clerk says "normalement, dans une semaine").
- **The future (c19):** the reading about the city of the future is written as hypotheses, not facts.

## 2. Fictional names, places and figures
All are labelled *(fictif / fictive)* in the French text and in the translations: the travel agency (c01), *Le blog de Nadia* (c03), the village (c04), the design company (c05), restaurants *Le Petit Jardin*, *La Belle Étoile*, *Chez Lulu* (c06), *Galeries du Centre* (c07), the phones *Le Nova* / *Le Lumo* and the price of 250 € (c08), *Résidence Les Tilleuls* and the 450 €/month flatshare (c10), a 25 €/month transport pass (c11), *Hôtel du Lac*, *Camping Les Pins*, *Chambre d'hôte La Bastide* (c12), *Hôtel des Alpes*, *Hôtel du Port* (c13), *Garage Fabre*, *Batiplus*, *Garage du Centre* (c14), the psychologist's column (c16), the language school with fictional dates (c17), *Hôtel Le Grand Large*, job ads (*La Table du Marché*, *Infoplus*, *Librairie Les Mots*) and an example with ten new clients (c18), the wedding announcement (c20), *Radio Horizon* and the "day without screens" account (c22), the town of *Saint-Aubin* and its water leaflet (c23), the friendship survey (c24), *Banque Horizon* (c25). People in dialogues are fictional.

## 3. Grammar choices to confirm
- **Passé composé:** agreement with *être* and with a preceding direct object pronoun (*Je les ai envoyées*) is taught; agreement with a preceding *que* is only mentioned. Pronominal verbs: agreement when *se* is a direct object, no agreement with *se parler, se téléphoner, s'écrire* (c24, `fr-g-reciprocal-verbs`). Please check *on s'est rencontrés* with plural agreement for *on* = *nous*.
- **Passé composé / imparfait:** presented as events vs background/habits, with clue words (`fr-g-imparfait-passe-compose`, `fr-g-past-tenses-review`). The plus-que-parfait appears once in a c25 sentence (*j'ai compris que j'avais fait des progrès*) but is not taught (B1).
- **Futur simple** vs *aller + infinitif*: the near future is described as more frequent in speech for close or certain plans. Irregular stems taught: *ser-, aur-, ir-, fer-, viendr-, verr-, pourr-, voudr-, devr-, saur-, faudra, pleuvra, enverr-*. *quand* + future event takes the futur.
- **si + présent → futur / impératif** only (real conditions). *Si + imparfait → conditionnel* is not taught; the conditional is taught for politeness and advice (*je voudrais, pourriez-vous, tu devrais, à ta place je…*).
- **Opinions:** *je pense / crois / trouve que* + indicative. The note says the negative forms take the subjunctive (B1) and suggests *Je pense que non* at A2.
- **Impersonal expressions:** *il est important / nécessaire / possible / interdit de* + infinitive, with *c'est … de* as the everyday form; *il vaut mieux* + infinitive without *de*; *il suffit de*.
- **Pronouns:** order *me/te/nous/vous → le/la/les → lui/leur → y → en*; *penser à + stressed pronoun* for people.
- ***tout*:** the pronoun *tous* is described as pronounced with [s].
- **Adverbs in -ment:** *-amment / -emment* both pronounced [amɑ̃]; *gentiment*, *brièvement* as irregular forms.

## 4. Accepted answers
- Gender variants are listed where the speaker is unknown (*allé / allée*, *connus / connues*, *disputés / disputées*, *fixé / fixée*).
- `translate_sentence` items list the main natural variants (for example *Je pense / trouve / crois que …*, *À mon avis …*, *Il vaut mieux … / C'est mieux de …*, *colis / paquet*, *je voudrais / j'aimerais*). Please add others you would accept (*tu* / *vous*, inversion vs *est-ce que*).
- Open questions (`open_question`) are now open writing tasks with a model answer and a rubric; they are not auto-marked.

## 5. Generator changes and open points
- `gen.js`: `CRUDE_ALLOW` removes *pique-niqu-* before the crude-word check (the word *pique-nique* contains a listed form after a hyphen). No real crude word is allowed.
- `gen.js`: new guard that every exercise type uses the archetype required by `packages/shared-types/src/exercise-types.ts` (the same rule as `validate.ts`). A1 output is unchanged (md5 of A1 lessons, grammar and curriculum checked).
- Some ids distinguish senses of an existing word: `fr-v-tableau-donnees` (spreadsheet) vs `fr-v-tableau`, `fr-v-planter-informatique` (a computer crashing).
- Register words to check: *planter* (computer), *bosser*-type slang is not used; *copain / copine*, *mignon*, *c'est quoi …?* are marked informal where they appear.
- Audio is TTS. Please listen to the listening lessons (c21 l06 festivals, c22 radio programme, c25 l06 learners' year) and to lines with dates and numbers.

# B1

30 chapters, 300 lessons (`lessons/b1`), 1,214 new words, 50 B1 grammar topics (`level: "B1"`), all `draft`. Sources: `_src/outline-b1.js`, `_src/b1/c01.js` … `c30.js`, `_src/g/g11.js` … `g20.js`. France French is the norm; Belgian, Swiss, Québec and West African variants are marked with `region`.

## 1. Cultural facts to verify
Facts are stated without statistics unless they are well established; please check wording and dates.
- **Literature and daily life:** Proust's madeleine (Combray / Illiers-Combray; Proust 1871–1922); New Year *vœux* and *étrennes*; *composter* (train tickets, compost); Swiss four national languages; Québec *magasiner*; Senegal: Wolof, *thiéboudiène*.
- **Health and administration:** 112 as the European emergency number; student health insurance (sécurité sociale étudiante); French health system vs compulsory private basic insurance in Switzerland; a c20 dialogue where a patient asks the pharmacist about paracetamol (no dosage is given); *désert médical*.
- **Housing and studies:** *colocation intergénérationnelle*; Belgian *kot*; Parcoursup; *gratification* for internships and *alternance*; *banlieue* treated neutrally.
- **Work:** five weeks of paid leave, SMIC, RTT, 35-hour week, the 2017 *droit à la déconnexion*, limits on interview questions, Ascension as a public holiday.
- **Consumption and travel:** EU flight-delay compensation (described in general terms, no amounts), sales periods regulated, Braderie de Lille, Boxing Day (Québec/Canada).
- **Culture (c21–c22):** Fête de la Musique (1982), free entry to many national museums for EU residents under 26, Pass Culture, Journées de la culture (Québec), Monet and impressionism, surrealism in the 1920s, *Persepolis*.
- **Media (c23):** public broadcasters France Télévisions / Radio France, RTBF, RTS, Radio-Canada (ICI); Ouest-France among the most-read dailies; the 1881 press-freedom law; Arcom; the 2018 law against information manipulation during elections; *éducation aux médias*.
- **Living together (c24):** *tapage nocturne* — phrased as "noise after 22 h *peut être considéré* comme tapage nocturne"; please check.
- **Francophone world (c25):** Belgium's three official languages and bilingual Brussels; Switzerland's four national languages, cantons choosing their languages, bilingual Fribourg / Valais; *septante / nonante* and *huitante* (Vaud, Valais, Fribourg); *drache*, *natel*; Dakar words *essencerie*, *ambiancer*; Africa as the region with the largest share of French speakers (OIF); independences around 1960; French official with Wolof widely spoken in Senegal; French and English in Cameroon; French widely used but not official in Morocco, Algeria and Tunisia; Kinshasa "often cited" among the largest francophone cities; OIF summit every two years; not all OIF members have French as an official language.
- **History (c26):** Champlain founds Québec 1608; Louis XIV's 72-year reign; Napoleon emperor 1804; Victor Hugo born 1802 in Besançon; Republic since 1870 (restored 1944); history of French (Gaul, Franks, Serments de Strasbourg 842, Villers-Cotterêts 1539, Académie française 1635, first dictionary 1694, free compulsory school in the 1880s, 1990 spelling corrections with both spellings accepted); 11 November 1918, 8 May 1945; 1789, 14 July (national holiday since 1880), Declaration of the Rights of Man (August 1789), Belgian independence 1830, abolition of slavery 1848 (first abolition 1794, re-established 1802), 10 May remembrance day, Swiss federal constitution 1848, 1905 law (separation of Churches and State), women's vote 1944 (first vote 1945), Fifth Republic 1958, EEC 1957, Maastricht 1992; Senghor as poet and president. Read *passé simple* forms here.
- **Environment (c27):** sorting rules ("all packaging in the yellow bin in many towns"), urban heat islands, nuclear power as a large share of French electricity (no figure given).
- **Science (c28):** Montgolfier balloon 1783, Laennec's stethoscope 1816, Braille published 1829, Niépce's first photograph c. 1826–27, Daguerre, Pasteur's rabies vaccine 1885, Marie Curie's Nobel prizes 1903 (physics, shared) and 1911 (chemistry), the Lumière screening of 28 December 1895, the Web at CERN near Geneva (late 1980s), ESA, Kourou, Thomas Pesquet.
- **Debates (c29):** uniforms "generally not compulsory in French state schools, although some schools have tried them"; the four-day school week debate is presented as opinions only.
- **DELF (c30):** the practice is "in the style of the DELF B1" (listening, reading, writing, speaking, monologue and interaction). Every exam lesson says in all five languages that it is **not an official exam**, does not lead to a certificate, is not produced or endorsed by France Éducation international, and that learners should check the current official format. No scores, durations or pass marks are given.

## 2. Sensitive topics (please check neutrality)
- **Immigration and integration:** c22 novel extract (Aïssatou Ndiaye, fictional) and c24 neighbourhood life; *banlieue* without stereotypes.
- **Colonisation:** c25 culture text says French spread in Africa mainly during the colonial period (19th–20th c.) and that most countries became independent around 1960; no judgement or figures.
- **Wars and remembrance:** c26 (11 November, 8 May, slavery abolition and 10 May remembrance day) — factual dates only.
- **Laïcité:** the 1905 law is named as the separation of Churches and State; no current controversy.
- **AI and media:** c28 article on AI at school mentions biases and cheating in a balanced way; c23 on fake news without naming real cases.

## 3. Fictional names, places and figures
All are labelled *(fictif / fictive)* in French and in the translations, e.g.: Amina, magazine « Parcours », « Côté Vie », « Entre voisins » (Saint-Michel), Université du Val-de-Loire, préfecture du Val, Meubles Martin, « Entre nous », « Vie pro », the Nantes car-ban plan, « Ailleurs, peut-être », « Rêves de nuit », « Courrier de la vallée » (Saint-Aubin), agence « Horizons », « Mains d'or », « Logis-Ouest », « Toit-pour-tous », 12 rue des Lilas, « Les Vertes Années », Saint-Firmin, Hôtel Les Trois Lacs, « Carrières plus », Ecoflux, Lumivert, « Le Campus libre », « Consommer mieux », the Rennes recyclerie, « Nuage d'Or », « Air Horizon » AH 742, « Réseau Express Alpes-Rhône », « Bien-être au quotidien », Cabinet des Tilleuls, « Festival des Deux Rives », La Lanterne, Radio Côte-d'Opale, « La Maison des deux fleuves », « L'Écho de la Loire », Beaulieu-les-Prés, « Le Panier partagé », « Le Fil des voisins », château de Montbrun, Saint-Clair-des-Bois, the climatologist Claire Morel, podcast « Curieux de sciences », tablette Numéris 10, the uniform opinion texts (c29), « Maison & Déco », Hôtel du Parc, magasin Info-Service, Villeneuve-sur-Cher and its intergenerational residence, agence « Évasion Plus » (c30). Every figure in these texts (prices, inhabitants, order numbers, dates such as "a bridge built in 1890") is fictional and marked as such.

## 4. Grammar choices to confirm
- *espérer que* + indicative; *il est probable que* + indicative; *après que* + indicative (taught as the rule; the frequent spoken subjunctive is not mentioned).
- *ne explétif* (*avant qu'il ne parte*, *à moins que*) presented as optional / formal.
- Journalistic conditional (*le ministre démissionnerait*) for unconfirmed information.
- Subjonctif passé taught as an introduction (c28, c30); *Il semble qu'on se soit trompé* (singular, generic *on*) — please check.
- Passé simple taught for recognition only (3rd person forms).
- *bug* / *bogue* as informal / Québec; *courriel* given as the official / Québec form.
- Discourse markers (c29): *en outre*, *néanmoins*, *certes* marked as formal; *bref*, *en plus* as informal.
- Reported speech: *dire que* + conditional for the future in the past (*il a dit qu'il viendrait*); *demander si*, *ce que / ce qui*.

## 5. Accepted answers
- Gender variants are listed when the speaker is unknown; *tu* / *vous* and inversion / *est-ce que* variants are added in many translate items. Please add other natural variants you would accept, especially for long transformations (reported speech, passive, *bien que* sentences).
- Writing (`essay`, `argument`, `formal_email`, `informal_email`…) and speaking tasks have model answers and checklists; they are not auto-marked.

## 6. Generator changes and open points
- `g/g8.js` and `g/g12.js`–`g15.js`: placeholder translations "…" in some rule summaries were replaced by real de/tr/bs/es text. This is a bug fix and changes two **A2** grammar files (`fr-g-indefinite-words.json`, `fr-g-conditional-politeness.json`); all A1/A2 lessons and curriculum files are byte-identical.
- Audio is TTS: please listen to the B1 listening lessons (radio news c23, radio debate c29, DELF-style messages c30) and to lines with dates.

# B2

Status: all B2 lessons and grammar topics are `draft`. Sources: `_src/outline-b2.js`, `_src/b2/c01–c35.js`, `_src/g/g21.js` onwards.

## 1. Cultural facts to verify
- c03 l4 (uchronia on the Eiffel Tower): built for the 1889 Exposition universelle; initial permit of about 20 years; kept partly thanks to scientific uses (meteorology, wireless telegraphy, antenna).
- c04 culture: French politeness codes — number of bises varies by region; arriving 10–15 min late to a private dinner is customary (presented as a habit, not a rule).
- c05/c33: consumer mediator and conciliateurs de justice are free of charge for the consumer.
- c08: "En France, le président de la République promulgue les lois." List of francophone media (Le Monde, Le Figaro, Libération, Ouest-France, Radio France, France Télévisions, Le Soir, Le Temps, Le Devoir, La Presse, Jeune Afrique, TV5Monde, RFI, AFP) — names and countries only, no evaluations.
- c09 l4 (Aimé Césaire): born 1913 in Basse-Pointe (Martinique); studies in Paris; met Senghor and Damas; Négritude; Cahier d’un retour au pays natal 1939; returned to Martinique 1939 and taught; founded the review Tropiques (1941) with Suzanne Césaire; mayor of Fort-de-France 1945–2001; long-time deputy; campaigned for departmentalisation (1946); died 2008 in Fort-de-France aged 94; plaque at the Panthéon in 2011.
- c09 l6: "madeleine de Proust" explained as an expression from À la recherche du temps perdu (no quotation).
- c10 l8: legal working week 35 h; at least five weeks of paid leave; right to disconnect recognised since 2017 for companies above a certain size (wording kept deliberately general); "ticket-restaurant" noted as an originally proprietary name; auto-entrepreneur noted as now officially "micro-entrepreneur".
- c14 l5: recession explained as "GDP falls two quarters in a row" (common rule of thumb, not an official definition); central banks raising rates to slow inflation (general mechanism).
- c15 l6/l8: false advertising (publicité mensongère / pratique commerciale trompeuse) is prohibited in France; influencers must clearly disclose commercial partnerships (French law of June 2023 on commercial influence) — wording kept general.
- c16 l6: motto « Liberté, Égalité, Fraternité ». c16 l8: association law of 1 July 1901 (still in force; minimum two people, statutes, declaration at the prefecture; non-profit = no sharing of profits among members); "more than a million" active associations (deliberately rounded); « reconnue d’utilité publique » eases donations and bequests; Restos du Cœur founded in 1985 by Coluche.
- c17 l8: first Alliance française founded in Paris in 1883; DELF/DALF are official diplomas of the French Ministry of Education, valid for life; language requirements for some procedures are mentioned without levels and with advice to check current official information. c17 l3: residence-permit renewal simplified (récépissé keeps the holder legally resident during processing).
- c18 l8: compulsory military service in France suspended in 1997. c18 l4: intergenerational home-sharing (senior rents a room to a student for a low rent in exchange for presence) described generically; no statistics on ageing given.
- c19 l4 sleep: cycles of about 90 minutes; REM (« sommeil paradoxal ») = immobile body, brain activity close to wakefulness, most remembered dreams; memory consolidation and waste-removal presented as hypotheses (conditional). c19 l5 bees: causes of colony losses (some pesticides, varroa parasite, loss of hedges/flowering meadows, climate) presented generally, no figures. c19 l8: Sophie Germain (1776–1831, pseudonym « Monsieur Le Blanc », number theory and elasticity); Marie Curie (1867–1934, born Skłodowska in Warsaw; Nobel Physics 1903 shared with Pierre Curie and Henri Becquerel; Nobel Chemistry 1911; first woman Nobel laureate; only person awarded in two different sciences); Irène Joliot-Curie and Frédéric Joliot (Nobel Chemistry 1935, artificial radioactivity); Françoise Barré-Sinoussi (shared Nobel Medicine 2008, HIV); Emmanuelle Charpentier (Nobel Chemistry 2020 with Jennifer Doudna, genome editing).
- c20: RGPD/GDPR = EU regulation applied since 25 May 2018; EU AI regulation (AI Act) adopted in 2024 (lesson 8 sentence); official French terms « hameçonnage », « hypertrucage », « témoin de connexion » (FranceTerme); advice on phishing is generic. No figures on AI.
- c21: GIEC created in 1988; France’s carbon-neutrality goal for 2050 (Stratégie nationale bas-carbone / EU climate law); Alpine glaciers retreating since the end of the 19th century and faster in recent decades (no figures given; the village Saint-Aurèle and its people are fictional).
- c22: large share of French electricity is nuclear (no figure); DPE = diagnostic de performance énergétique; state renovation grants mentioned generically (no programme name or amount); « ville du quart d’heure » concept attributed to urban planner Carlos Moreno (real); article mentions unfounded social-media rumours about the concept neutrally.
- c23: French school stages (instruction compulsory from age 3 since 2019; collège 4 years, lycée 3 years); 1956 circular banning written homework in primary school; Quebec: 6 years primary + 5 secondary, then cégep (2-year pre-university or 3-year technical); Belgium CESS; Switzerland maturité gymnasiale; learning science kept general (spaced repetition, retrieval practice, sleep consolidation, value of corrected errors).
- c24: claims must normally be reported within 5 working days (2 for theft) — mentioned only as “cinq jours ouvrés” in a translation exercise; third-party car insurance compulsory in France; contracts can be cancelled at any time after one year (loi Hamon, 2014; not named); Médiation de l’assurance is a real free body (forum moderator says “we are not lawyers”); constat amiable real form; 1990 spelling recommendation for laissé + infinitive.
- c25: Sécurité sociale created by the ordinances of October 1945; branches (maladie, retraite, famille, accidents du travail); médecin traitant / parcours de soins; dial 15 (SAMU) or 112; teenagers 8–10 h sleep (common recommendations); Belgium: compulsory affiliation to a mutualité, ticket modérateur; Switzerland: LAMal in force since 1996, private caisses maladie, premiums by fund/residence/age, chosen deductible, subsidies.
- c26: no real facts beyond general fact-checking advice (reverse image search, checking dates); all cases in « Le vrai du faux » are fictional.
- c27: French Parliament = Assemblée nationale + Sénat; députés elected by direct universal suffrage in circonscriptions; projet de loi (government) vs proposition de loi (parliamentarians); commission, amendements, navette, commission mixte paritaire, Assemblée may have the last word under conditions; Conseil constitutionnel may be seized; President promulgates, publication in the Journal officiel, décrets d’application. Belgium = constitutional monarchy and federal state (regions, communities; French, Dutch, German); Switzerland = Confédération, cantons, Conseil fédéral of seven members, several votations a year; Québec = Canadian province with its own Assemblée nationale and premier ministre; Canada has two official languages. Dialogue: Austria has lowered the national voting age to 16.
- c28: Georges Simenon born in Liège, creator of commissaire Maigret; Charles Ferdinand Ramuz (Vaud); négritude founded in Paris in the 1930s by students incl. Aimé Césaire (Martinique) and Léopold Sédar Senghor (Senegal); Senghor first president of independent Senegal; Césaire long-time mayor of Fort-de-France; « amour / toujours » as a well-known rhyme; alexandrin = 12 syllables.
- c29: regional words (kot, GSM, drache: Belgium; natel, panosse, huitante: Switzerland; dépanneur, c’est plate, chum, déjeuner/dîner/souper: Québec; maquis: Côte d’Ivoire; cadeauter, essencerie: West Africa/Senegal); per OIF estimates a large share of daily French users live in Africa (no figure given, projections described as uncertain); wolof (Senegal), lingala and swahili (DRC), bambara (Mali), nouchi (Abidjan); OIF origins: ACCT created in Niamey in 1970, Senghor associated with the project; summits about every two years; 20 March = Journée internationale de la Francophonie; glottophobie as a term for accent discrimination.
- c30: no real facts; all debates, the tribune (Nathalie Ferrand) and the eloquence contest are fictional.
- c31: idiom origins are presented as uncertain; the note that Baudelaire popularised the sense of « cafard » (melancholy) and the 19th-century explanation of « poser un lapin » are hedged (« selon une explication répandue »); regional idioms (Québec, Belgique, Suisse, Côte d’Ivoire) should be checked by native speakers.
- c32: bicycle history (Karl Drais 1817 draisienne; pedals on the front wheel later in the 19th century, inventor not named because attribution is disputed; Dunlop pneumatic tyre 1888; first Tour de France 1903; bicycle as a symbol of women’s emancipation « selon de nombreux historiens »). New-word examples (« courriel » coined in Québec, « divulgâcher » from Québec, « écoanxiété ») — no dictionary years given.
- c33: law content is general information about France, simplified, with explicit « not legal advice » notes: deposit returned « en principe » within one month if the check-in and check-out inventories match (two months otherwise, not stated); 14-day EU right of withdrawal for distance purchases from professionals, refund within 14 days, exclusions (made-to-measure, perishable, unsealed hygiene products), no general withdrawal right in physical shops; legal guarantee of conformity « en principe de deux ans » for new goods, seller responsible; conciliateur de justice free; professions: magistrats du siège / du parquet, École nationale de la magistrature in Bordeaux, « Maître » for lawyers and notaries, commissaires de justice created recently from huissiers + commissaires-priseurs judiciaires (2022). Please verify current rules.
- c34: Marshall Rosenberg (American psychologist) developed nonviolent communication from the 1960s–1970s; four steps observation / feeling / need / request; the article presents supporters and critics. No figures on mediation.
- c35: DELF B2 described only in general terms (four skills, argued letter, defending a point of view from a short document, discussion with the examiner); no scores, durations or real exam papers are given. Every c35 lesson intro carries a note in all five languages: practice in the style of the DELF B2 only, NOT an official exam, no certificate, no real exam papers; official information from France Éducation international or an approved centre. The reading on teenagers’ reading habits uses a survey labelled fictional; the opinion piece (Claire Joubert) is fictional; « tiers-lieu » described generally.

## 2. Sensitive topics (please check neutrality)
- c09 l4 Aimé Césaire: colonial context and departmentalisation mentioned factually; the text says his positions "firent l’objet de débats" without taking sides.
- c08 media literacy (rumours, unconfirmed information) — generic, fictional cases only.
- c16 social exclusion, precariousness, homelessness: described through volunteering, no political stance; "fracture sociale" defined neutrally.
- c17 migration: personal fictional testimonies (Portuguese emigration of the 1960s, Senegalese student, French expatriate in Quebec), asylum and refugees mentioned factually (right of asylum protects people who fear for their lives); no figures, no political positions.
- c21 climate: climate march dialogue presents both views (demonstrating vs individual action) without taking sides; c22 town-council debate gives the shopkeeper, cyclists’ association and opposition equal voice; c20 AI debate roleplay presents advantages and risks.
- c27 institutions: neutral description of French, Belgian, Swiss and Québec institutions; the « voter à seize ans » dialogue presents arguments for and against and explicitly gives no opinion; the citizens’ assembly (Bellerive) is fictional and includes a sceptical voice.
- c28 francophone literatures: colonisation mentioned factually as the historical context of French in Africa and the Caribbean; négritude described as asserting pride in Black cultures against colonial discourse (please check wording).
- c29 French in Africa: colonisation named as the historical origin; the debate on the status of French vs African languages at school is presented with both positions and no verdict; register lessons use only harmless informal words (bosser, pote, bagnole, fringues, bouquin, piger, avoir la flemme, se planter) — please double-check none is felt as rude.
- c30 debates (free museums, phones at school, homework, telework) give both sides; no statistics invented.
- c33 law and consumer rights: general information only, repeated in the lesson intros, the radio programme and the reading; no article numbers or amounts presented as real.
- c34 conflicts (family, workplace, neighbours): no sensitive groups; the register avoids insults (reproaches are phrased politely).
- c35 public-policy prompts (free public transport, car park vs town square, advertising screens) give both sides and contain no invented statistics.

## 3. Fictional names, places and figures
All labelled "(fictif)/(fictive)" in French (and "fictional / fiktiv / kurgusal / izmišljeno / ficticio" in the translations) where they could be taken as real:
- c03 podcast « Et si on en parlait ? », Marc Delorme; c04 programme « Un œil sur le quotidien », Hugo Lambert; c05 site « Chez Vous, Chez Moi », association « Les Jardins partagés de la Croix-Rousse » (60 € figure); c06 Sarah Lemaire (pastry chef, Angers), Dr Claire Vasseur; c07 conseil de quartier des Tilleuls, Fatima Ouali épicerie solidaire ("plus de deux cents familles (chiffre fictif)"); c08 « Textiles Verdier » (Roubaix), Saint-Aubin piscine des Glycines (4 M€, 300 000 €, 2 000 signatures), « Radio Horizon »; c09 Henri Vasseur house-museum near Étretat, Jeanne Moreau-Lefèvre (model biography); c10 « Menuiseries Morel » near Nantes (four-day week; the report itself says the results cannot be generalised), Karim / Sophie / Didier career-change portraits (the article states they are fictional).; c11 « Éditions du Phare » (Bordeaux), coach Nathalie Garnier; c13 « Verdure & Co » (garden centre), Léa Fontaine, Gérard Leroy, médiathèque de Saint-Aubin (fictive), voicemail callers (cabinet Perrin, Transports Morel, Imprim’Ouest); c14 Montvert (fictional town, all data fictional), Samia & Hugo bike café in Tours, M. Bertin, « La chronique éco » on Radio Horizon; c15 agency « Pixel & Plume » (Lille) with Mathilde, Karim, Zoé, bottle brand « Gourdo », energy drink « VOLTA » (poster analysis), Élodie (Rennes nurse, Radio Horizon report); c16 shared garden « Les Tilleuls » (Nantes) with Bernard and Amina, association « Le Fil d’Ariane » (Clermont-Ferrand, Hélène Roussel), volunteers Yanis, Monique, Théo, association « Des Livres et des Liens »; c17 Rafael (Toulouse prefecture dialogue), testimonies of Maria, Ousmane and Julie, FLE teacher Claire (Lille), neighbour Josée (Montréal); c18 Inès and grandfather Marcel (video call), Odile/Sandrine/Hugo family in Angers (report), radio programme « Face à face » with Jeanne and Gérard, centenarian neighbour; c19 Montpellier lab with Chloé and Prof. Akram Benali, entomologist Dr Sophie Marchal (lecture), foundation-funded five-year study; c20 Nadia & Thomas (voice assistant), podcast « Octet » (Lina, Bastien), essay « Une machine peut-elle créer ? » (unsigned); c21 Léa & Malik (Lyon), village Saint-Aurèle (Haute-Savoie), guide Jean-Paul Delorme, mayor Corinne Bastide, climatologist Dr Laure Vasseur; c22 Hélène Morin & Karim (renovation near Dijon), town of Bellerive and its council, association « Bellerive à Vélo », Nadia Ferhat (consultation letter); c23 Lucas, Mme Benali & M. Girard (collège in Rennes), Prof. Antoine Leclerc (lecture); c24 Julien Masson, « Assurances Horizon », Amandine, forum « Consommateurs avertis » (Clara_38, Marc_Lyon, Sandrine_M), Sophie (car park accident), Mme Leroy, contract n° HAB-204517; c25 Patrick Lemoine & Dr Rachida Amrani, programme « Bien dans son corps » & Dr Hélène Faure; c26 Inès & Hugo (viral post), radio segment « Le vrai du faux » (bakery prices, mayor quote, bridge photo), article « Les trottinettes électriques, un danger public »; c27 Yanis & Léa (class debate), convention citoyenne de Bellerive (Martine, Thomas), Claire Dumont, école Jean-Moulin, quartier des Tilleuls; c28 Hélène Varin and novel « Les Saisons de l’oubli », book club (Odile, Bastien, Samia), short story « La dernière lettre » (Jeanne Morel, Marcel, Lucie, Saint-Aubin), play « Les Héritiers du silence » by Nora Belkacem with Lise Marchal at the théâtre des Lilas; c29 Félix & Manon (Montréal/Paris), podcast « Langues vivantes » with linguist Amélie Rondeau, Léo Martin (theatre-school email); c30 debating club with Mme Royer, Chloé and Malik, tribune by Nathalie Ferrand, « Tournoi d’éloquence de Bellerive » (Inès, Théo); c31 Sonia & Patrick, podcast « Mot à mot » (Kenji, Clara, Youssef), Nadia’s publisher story; c32 Claire & Mehdi (bakery in the Drôme), lexicographer Bertrand Lemoine; c33 Inès and Paul (association « Logement Solidaire »), Hugo and « Maître » Caroline Petit (programme « Vos droits, mode d’emploi »), Léa Martin and « ModaNet » (order n° 45821), « TechPlus »; c34 Julie, Antoine and Karine (design agency), mediator Agnès Robin, M. Lemaire and Mme Diallo (neighbours), Mme Bertrand and Thomas Girard (apology letter), Samir and Marc; c35 programme « Territoires », Saint-Aurèle tiers-lieu « La Fabrique » (Sylvie Marchand, Bernard), fictional survey of 800 lycéens, tribune by Claire Joubert, Bellerive free-transport project, Nadia Benali (argued letter)

## 4. Grammar choices to confirm
- Passé simple (c09): taught for recognition and 3rd-person written use; dialogue model sentences in speech keep the passé composé.
- Participle agreement (c10): se rendre compte → rendu invariable; laisser + infinitive presented as usually invariable (1990 rectifications); measure verbs (coûter, durer, peser, vivre) invariable in the literal sense, agreeing in the figurative sense.
- faire / laisser + infinitive (c34, fr-g-faire-laisser-b2): « fait » + infinitive always invariable; « laissé » + infinitive taught as invariable following the 1990 rectifications, with a note that the older agreement is accepted. « se faire » + infinitive likewise invariable.
- Prepositional phrases (c33): « en cas de » + noun without article (en cas de problème) marked correct and « en cas d’un problème » as an error; « faute de » + noun without article.
- Verbs of change (c32): « s’avérer + adjectif » accepted (including s’avérer faux, noted as disliked by some purists); « rendre + adjectif » vs the error « faire + adjectif ».
- crever l’abcès (c34) tagged register informal; check whether 'neutral' is preferable.

## 5. Accepted answers
- Translation items list common alternatives (e.g. télétravailler / être en télétravail / travailler à distance; décès / mort; franchir le pas / sauter le pas).

## 6. Generator changes and open points
- gen.js: B2 level added; new guard rejecting placeholder-only translations (`…`, `.`, empty). h.js: roleplay turns must have non-empty text. Neither changes A1–B1 output.
- Final B2 figures: 350 lessons (35 chapters × 10), 1,332 new vocabulary ids, 51 B2 grammar topics (fr-g-*.json, level B2), 50 exercise types used in B2 (69 across A1–B2). A1–B1 output verified byte-identical against a pre-B2 md5 snapshot.
- Open points: TTS audio for B2 listening texts should be listened to (long monologues in c05 of several chapters, DELF-style listening in c35); native-speaker check of regional idioms (c29, c31) and of legal simplifications (c33).

# C1

Status: all C1 lessons and grammar topics are `draft`. Sources: `_src/outline-c1.js` (`outline-c1a.js` + `outline-c1b.js`), `_src/c1/c01–c40.js`, shared instructions `_src/c1/_k.js`, grammar `_src/g/g33.js`–`g39.js`. Reading texts, essays, editorials, stories and model answers were all written for the course; there are no quotations from copyrighted works (maxims in c03 are pastiches written in the style of the moralistes and say so).

## 1. Cultural and factual points to verify
- c01 Platon (allegory of the cave, summarised, not quoted). c03 the moralistes (La Rochefoucauld, La Bruyère) described generally; course maxims are pastiches. c05/c30 Lumière screening of 28 December 1895 at the Grand Café (Paris).
- c06 Sécurité sociale created in 1945; Belgian social security at the end of WWII; Swiss AVS 1948; Québec RAMQ — general facts only, no figures.
- c10 Déclaration des droits de l’homme et du citoyen (1789) and general description of French justice. c12 Durkheim / Weber named as founders of sociology (no quotations). c15 Ricardo (comparative advantage) explained generally; globalisation presented with arguments on both sides. c17 Montesquieu (separation of powers), Ve République (1958), law-making procedure (simplified).
- c18 Conférence du stage (Paris bar eloquence contest), the documentary « À voix haute » (2017), one short line of Corneille (17th c., public domain).
- c20 OIF: ACCT founded in Niamey in 1970; 20 March = Journée internationale de la Francophonie; no speaker figures. c21 informal French: only mild words (see section 2).
- c23 Maurice Halbwachs and « mémoire collective »; Eiffel Tower built for the 1889 Exposition universelle; Marie Curie Nobel prizes 1903 (physics, shared) and 1911 (chemistry). c24 « ville du quart d’heure » attributed to Carlos Moreno.
- c25 GIEC/IPCC created 1988; about +1.1 °C (2011–2020 vs 1850–1900, AR6); Paris Agreement 2015; African Union Great Green Wall launched 2007; Québec’s large hydroelectric share (no figure); Mer de Glace retreat (no figure).
- c26 official French terms (courriel, mot-dièse, infox, divulgâcher, baladodiffusion, clavardage, infonuagique) — check current FranceTerme/OQLF status.
- c27 bioethics: loi Leonetti (2005), loi Claeys-Leonetti (2016), Belgian euthanasia law (2002), French PMA law (2021), presumed consent to organ donation — general wording; the ethics committee and its « avis n°14 » are fictional.
- c28 Molière, Daumier, Le Canard enchaîné (founded 1915), Raymond Devos, festival Juste pour rire (Montréal, 1983). c29 Prix Goncourt; loi Lang on the single book price (1981). c30 CNC (1946), avance sur recettes (1959), Cannes festival (first edition 1946), César (1976), « exception culturelle » (early 1990s), Avignon festival (1947, Jean Vilar).
- c33 French typography (non-breaking spaces before ; : ! ?, « » with spaces; Québec practice described as often omitting the space before ; ! ?); spelling culture: Mérimée dictation anecdote explicitly called uncertain; Bernard Pivot’s championships from 1985, later « Dicos d’or », ended 2005; 1990 rectifications (recommended, not compulsory).
- c34 idiom origins hedged (« on explique souvent… », « l’origine est incertaine »): ménager la chèvre et le chou (river-crossing puzzle), noyer le poisson (fishing), brûler les étapes (coaching stages), jeter l’éponge (boxing).
- c36 Académie française founded 1635 under Richelieu, 40 members, first dictionary edition 1694, recommendations without legal force; terminology commissions and Journal officiel; OQLF created 1961 (as Office de la langue française), Charte de la langue française 1977; 1835 Academy dictionary adopting -ais for -ois; feminine job titles: Québec recommendations from 1979, French circulars 1986 and 1998, Académie report 2019 (« no obstacle in principle »), 2017 circular asking official texts not to use the middle dot while recommending feminine titles.
- c38 false friends for each learner language (English, German, Turkish « abiye / habillé », « pardösü / pardessus », Bosnian « ordinacija / ordination », « frizura / frisure », Spanish embarazada, carpeta, salir) — please have each checked by a native speaker.
- c39 right to disconnect in the French Code du travail since 2017 (wording general: companies of a certain size negotiate it); sleep and memory consolidation presented with hedging (« il semblerait », « tant s’en faut »).
- c40 Luxembourg made national public transport free in 2020 (cited in a fictional op-ed); all other documents, people and the town are fictional.

## 2. Sensitive topics (please check neutrality)
- c06 economy and social protection, c15 globalisation, c16 work and management: arguments on both sides, no invented statistics.
- c10 justice and c17 institutions: neutral, descriptive; no party politics. c18 media and rhetoric: fictional speeches and debates; propaganda/sophisms analysed on fictional examples.
- c20 francophone world: colonisation is not discussed in detail; French described alongside local languages without hierarchy. c21 informal French and verlan: only mild, non-crude words (e.g. galérer, kiffer, se marrer, vachement, relou, chelou, ouf, zarbi, faire gaffe); please double-check each item is acceptable for all audiences.
- c23 history and memory: fictional village « Les Aubiers »; memory debates presented generally; no war narrative beyond a grammar example (« la guerre allait éclater »).
- c25 climate and c26 technology: scientific consensus stated with sources named (IPCC), debates fictional and balanced.
- c27 bioethics and end of life: legal facts only, several viewpoints in the fictional ethics committee; no recommendation given.
- c28 humour and irony: no humour targeting groups; satire examples are fictional.
- c36 feminisation and inclusive writing: presented « from several points of view »; the course teaches standard agreement, feminine job titles, and explains that the middle dot is debated; it asks learners to respect each person’s choice of title.
- c37 migration and belonging: all characters fictional (Lucía, a nurse from Chile in Montréal; Kemal, an engineer from Izmir in Brussels; Ana, Yuki, Paul in Lyon); no figures, no political positions; asylum mentioned once in a neutral legal sentence; a speaking item stresses consent before retelling someone’s story.
- No laïcité, Algeria or religion content beyond a distractor in c27 (French motto items) and neutral mentions.

## 3. Fictional names, places and figures
Recurring fictional town Valmont (médiathèque Simone-Veil, Radio Valmont, quartier des Tilleuls, twinning with Saint-Albéric in Québec) and Bellerive; c23 Les Aubiers; c29 novel « Les Heures claires » by Lucie Ardent; c30 production of « L’Avare »; c31 Fondation Arts et Territoires, Hôtel du Lac (Annecy), centre Horizon; c32 Musée (Nadia, Karim, Léa), consultancy report on teleworking, association des Tilleuls; c33 proofreader Agathe Vernier; c34 linguist Margaux Delaunay, Romane and M. Garnier; c35 programme « Le Grand Plateau » (Paul Leclerc, Samia Ouali), association Parole citoyenne, Radio Valmont round table; c36 lecture at the université populaire de Valmont; c37 « Le premier hiver », Kemal, Mathilde; c38 quiz « Le mot juste »; c39 editorial on disconnection and science column; c40 sociologist Claire Moreau, op-ed by an elected official and a mobility specialist, Nadia Ferhat. All figures in fictional texts are marked « (chiffre fictif) » or the text is labelled fictional.

## 4. Grammar choices to confirm
- il semble que + subjunctive / il me semble que + indicative; le fait que mostly with subjunctive; après que with the indicative (careful usage).
- tout… que + indicative (tout brillant qu’il est) vs si/quelque… que + subjunctive; quand bien même + conditional in both clauses.
- Subjonctif imparfait/plus-que-parfait and passé antérieur taught for recognition; learners produce present/past subjunctive.
- Feminine titles: autrice (auteure accepted), professeure, ingénieure, docteure, la maire (mairesse in Québec). Agreement with « Madame le Directeur » described as hesitant.
- s’avérer: C1 (c38/g39) advises s’avérer exact / se révéler faux and lists « s’avérer vrai » as a pleonasm, while B2 (c32) accepted « s’avérer faux » as disliked by purists — consistent in spirit, but please confirm the wording.
- Pleonasms: « monter en haut » allowed as common speech in g39 (« Montez là-haut ! ») but corrected in writing.

## 5. Accepted answers
- Transformation items list natural alternatives (e.g. « Il convient de / Il est recommandé de recruter… », « Par conséquent / donc / si bien que »). Free writing and speaking tasks have model answers only.

## 6. Generator changes and open points
- gen.js: C1 level added (outline-c1, `_src/c1`, grammar g33–g39); same guards as B2. A1–B2 output verified byte-identical against the pre-C1 md5 snapshot (1,301 files).
- Final C1 figures: 400 lessons (40 × 10), 1,260 new vocabulary ids, 43 C1 grammar topics, 45 exercise types used in C1 (69 across A1–C1).
- c40 (DALF C1-style practice): every lesson intro carries, in all five languages, the note that it is course practice only and not an official exam, with no scores, time limits or pass marks.
- Open points: TTS for long C1 listening texts (lectures, debates, radio features in lesson 5 of most chapters and c40); native review of the Québec familiar line in c37 (« Ma fille les a jamais mises. Elle les trouvait laites. »), of the false friends in c38 and of regional typography in c33.
