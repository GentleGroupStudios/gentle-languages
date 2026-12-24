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
- A2–C1 are not written yet.
