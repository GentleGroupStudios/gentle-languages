const { C, Z, I } = require('../h');
module.exports = {
  id: 'bs-g-instrumental', cat: 'cases',
  t: 'The instrumental: autobusom, s prijateljem // Der Instrumental: autobusom, s prijateljem // Araç hâli: autobusom, s prijateljem',
  e: [
    'The **instrumental** answers **čime?** (with what? by what means?) and **s kim?** (with whom?).\n\n| | nominative | instrumental |\n|---|---|---|\n| masculine / neuter | autobus, auto, pero | autobus**om**, aut**om**, per**om** |\n| after soft consonant (j, lj, nj, č, ć, š, ž, c, dž, đ) | prijatelj, tramvaj, muž | prijatelj**em**, tramvaj**em**, muž**em** |\n| feminine -a | sestra, olovka | sestr**om**, olovk**om** |\n\n**Uses**\n1. **Means / tool** – no preposition: *Idem vozom. Pišem olovkom. Plaćam karticom.*\n2. **Company** – with **s / sa**: *Idem s bratom. Kahva s mlijekom. Razgovaram sa Selmom.* (*sa* before s, š, z, ž and with pronouns: *sa mnom*.)\n3. **After some prepositions**: *između* (between), *ispred / iza* (in movement contexts), *nad, pod, pred* (later).\n4. **Time adverbs**: *ponedjeljkom, subotom, nedjeljom* (on Mondays …).\n\n⚠️ Don’t say *sa autobusom* for “by bus” – that would mean “together with a bus”.',
    'Der **Instrumental** antwortet auf **čime?** (womit?) und **s kim?** (mit wem?).\n\n| | Nominativ | Instrumental |\n|---|---|---|\n| m / n | autobus, auto | autobus**om**, aut**om** |\n| nach weichem Konsonanten | prijatelj, tramvaj | prijatelj**em**, tramvaj**em** |\n| f -a | sestra, olovka | sestr**om**, olovk**om** |\n\n**Gebrauch**\n1. **Mittel** – ohne Präposition: *Idem vozom.* (Ich fahre mit dem Zug.) *Pišem olovkom.*\n2. **Begleitung** – mit **s / sa**: *Idem s bratom. Kahva s mlijekom.*\n3. Nach *između* (zwischen).\n4. Zeit: *ponedjeljkom, subotom* (montags, samstags).\n\n⚠️ Deutsches „mit dem Bus“ ist **autobusom** ohne Präposition. *sa autobusom* hieße „zusammen mit einem Bus“.',
    '**Araç hâli** **čime?** (neyle?) ve **s kim?** (kiminle?) sorularını yanıtlar – Türkçedeki *-le / -la* ekine çok benzer!\n\n| | yalın | araç |\n|---|---|---|\n| eril / nötr | autobus, auto | autobus**om**, aut**om** |\n| yumuşak ünsüzden sonra | prijatelj, tramvaj | prijatelj**em**, tramvaj**em** |\n| dişil -a | sestra, olovka | sestr**om**, olovk**om** |\n\n**Kullanım**\n1. **Araç** – edatsız: *Idem vozom.* (Trenle gidiyorum.) *Pišem olovkom.* (Kalemle yazıyorum.)\n2. **Birliktelik** – **s / sa** ile: *Idem s bratom.* (Kardeşimle gidiyorum.) *Kahva s mlijekom.* (Sütlü kahve.)\n3. *između* (arasında) edatından sonra.\n4. Zaman: *ponedjeljkom, subotom* (pazartesileri, cumartesileri).',
  ],
  rules: [
    ['Means: no preposition // Mittel: ohne Präposition // Araç: edatsız', 'vozom, autom, avionom. // vozom, autom. // vozom, autom.', [['Putujemo avionom.', 'We travel by plane. // Wir fliegen. // Uçakla seyahat ediyoruz.']]],
    ['Company: s / sa // Begleitung: s / sa // Birliktelik: s / sa', 's bratom, sa sestrom. // s bratom. // s bratom.', [['Ručam s kolegama.', 'I have lunch with colleagues. // Ich esse mit Kollegen zu Mittag. // İş arkadaşlarımla öğle yemeği yiyorum.']]],
  ],
  mist: [
    ['Idem sa vozom.', 'Idem vozom.', 'Transport: no preposition. // Verkehrsmittel ohne Präposition. // Ulaşım: edatsız.'],
    ['s prijateljom', 's prijateljem', 'After lj → -em. // Nach lj → -em. // lj’den sonra -em.'],
  ],
  x: [
    C('case_selection', 'Plaćam ___. (kartica) // Plaćam ___. (kartica) // Plaćam ___. (kartica)', ['karticom', 'karticu', 'kartice'], 0),
    Z('affix_exercise', 'Idem u kino s muž___ i s kćerk___.', ['em', 'om'], 'I’m going to the cinema with my husband and my daughter. // Ich gehe mit meinem Mann und meiner Tochter ins Kino. // Kocam ve kızımla sinemaya gidiyorum.'),
    I('translate_sentence', 'Translate: “I go to work by car.” // Übersetze: „Ich fahre mit dem Auto zur Arbeit.“ // Çevirin: “İşe arabayla giderim.”', 'Idem na posao autom.|Na posao idem autom.|Idem autom na posao.|Vozim se na posao autom.'),
  ],
  rel: ['bs-g-prepositions-place', 'bs-g-time-expressions'],
};
