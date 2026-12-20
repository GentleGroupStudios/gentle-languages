const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-argumentation-advanced', cat: 'connectors',
  title: 'Advanced argumentation structures: zum einen … zum anderen, nicht zuletzt, von daher, dem ist entgegenzuhalten // İleri düzey tartışma yapıları // Napredne strukture argumentacije',
  exp: {
    en: `A C1 argument is more than a list of *erstens, zweitens*. You need to **weight** arguments, **anticipate objections** and **refute** them – with the right connectors.

**1. Structuring several arguments**
- *zum einen … zum anderen …* (on the one hand … on the other – two *parallel* reasons, not opposites!)
- *einerseits … andererseits …* (contrasting aspects)
- *hinzu kommt, dass … / darüber hinaus / überdies*
- *nicht zuletzt* (last but not least – often the weightiest point): *… und **nicht zuletzt** geht es um Gerechtigkeit.*
- *vor allem / in erster Linie / ausschlaggebend ist …*

**2. Drawing conclusions**
*von daher / insofern / folglich / somit / daraus folgt, dass … / es liegt daher nahe, …*
(*von daher* is common in speech, a little informal in writing.)

**3. Conceding and refuting**
- Conceding: *Zwar …, aber … / Es ist richtig, dass … / Man muss einräumen, dass … / Zugegeben, …*
- Anticipating objections: *Man könnte einwenden, dass … / Dagegen ließe sich anführen, … / Kritiker wenden ein, …*
- Refuting: ***Dem ist entgegenzuhalten**, dass … / Dieses Argument greift jedoch zu kurz, weil … / Das überzeugt nur bedingt, denn …*

*Dem ist entgegenzuhalten* = "against this it must be said": *dem* (dative, refers back to the previous argument) + *ist zu* + infinitive (modal passive).

**4. Conditions and exceptions inside arguments**
*es sei denn, … (unless) / vorausgesetzt, dass … / sofern …*: *Die Viertagewoche lohnt sich, **es sei denn**, die Arbeit lässt sich nicht verdichten.*

**5. Typical argument types** (for analysis)
Faktenargument (data), Autoritätsargument (experts), Analogieargument (comparison), Erfahrungsargument (experience), normatives Argument (values). Strong essays combine several and examine their weaknesses.`,
    tr: `C1 düzeyinde bir argüman *erstens, zweitens* listesinden fazlasıdır: argümanları **tartmak**, **itirazları önceden görmek** ve **çürütmek** gerekir.

**1. Birden fazla argümanı yapılandırmak**
- *zum einen … zum anderen …* (bir yandan … öte yandan – iki *paralel* gerekçe, zıt değil!)
- *einerseits … andererseits …* (karşıt yönler)
- *hinzu kommt, dass … / darüber hinaus*
- *nicht zuletzt* (son ama en önemsiz değil)

**2. Sonuç çıkarmak**: *von daher / insofern / folglich / daraus folgt, dass …*

**3. Kabul etmek ve çürütmek**
- Kabul: *Zwar …, aber … / Man muss einräumen, dass …*
- İtirazı öngörmek: *Man könnte einwenden, dass …*
- Çürütmek: *Dem ist entgegenzuhalten, dass …* (Buna karşı şunu söylemek gerekir) / *Dieses Argument greift zu kurz, weil …*

**4. Koşul ve istisna**: *es sei denn* (… olmadıkça), *vorausgesetzt, dass …*

**5. Argüman türleri**: olgu, otorite, benzetme, deneyim, normatif argüman.`,
    bs: `Argument na nivou C1 je više od liste *erstens, zweitens*: treba **vagati** argumente, **predvidjeti prigovore** i **pobijati** ih.

**1. Strukturiranje više argumenata**
- *zum einen … zum anderen …* (s jedne strane … s druge – dva *paralelna* razloga, ne suprotnosti!)
- *einerseits … andererseits …* (suprotni aspekti)
- *hinzu kommt, dass … / darüber hinaus*
- *nicht zuletzt* (posljednje, ali ne i najmanje važno)

**2. Izvođenje zaključaka**: *von daher / insofern / folglich / daraus folgt, dass …*

**3. Priznavanje i pobijanje**
- Priznavanje: *Zwar …, aber … / Man muss einräumen, dass …*
- Predviđanje prigovora: *Man könnte einwenden, dass …*
- Pobijanje: *Dem ist entgegenzuhalten, dass …* (Tome treba suprotstaviti da …) / *Dieses Argument greift zu kurz, weil …*

**4. Uslov i izuzetak**: *es sei denn* (osim ako), *vorausgesetzt, dass …*

**5. Vrste argumenata**: činjenični, autoritativni, analoški, iskustveni, normativni.`,
  },
  rules: [
    ['zum einen … zum anderen = two parallel reasons // iki paralel gerekçe // dva paralelna razloga',
     'Not for contrasts – use einerseits … andererseits for that. // Zıtlık için değil. // Ne za suprotnosti.',
     [['Zum einen fehlt das Geld, zum anderen der politische Wille.', 'For one thing there is no money, for another no political will. // Bir yandan para yok, öte yandan siyasi irade. // S jedne strane nema novca, s druge političke volje.']]],
    ['Concede – then refute // Önce kabul et, sonra çürüt // Prvo priznaj, pa pobij',
     'Zwar …, doch … / Man könnte einwenden … Dem ist entgegenzuhalten … // … // …',
     [['Man könnte einwenden, dass die Kosten steigen. Dem ist entgegenzuhalten, dass die Krankheitstage sinken.', 'One could object that costs will rise. Against this, sick days decrease. // Maliyetlerin artacağı itiraz edilebilir. Buna karşı, hastalık günleri azalıyor. // Moglo bi se prigovoriti da troškovi rastu. Tome treba suprotstaviti da se broj bolovanja smanjuje.']]],
  ],
  mist: [
    ['Zum einen ist es teuer, zum anderen ist es billig.', 'Einerseits ist es teuer, andererseits spart es langfristig Geld.', 'Use einerseits … andererseits for contrasts. // Zıtlık için einerseits … andererseits. // Za suprotnosti einerseits … andererseits.'],
    ['Dem ist entgegenzuhalten, die Kosten sind zu hoch.', 'Dem ist entgegenzuhalten, dass die Kosten zu hoch sind.', 'Followed by a dass-clause. // Ardından dass-cümlesi gelir. // Slijedi dass-rečenica.'],
  ],
  x: [
    Z('multiple_blanks', 'Zum ___ spart das Modell Energie, zum ___ steigert es die Zufriedenheit.', [['einen', ['einen', 'ersten', 'Teil']], ['anderen', ['anderen', 'zweiten', 'weiteren']]]),
    C('correct_sentence_selection', 'Welcher Satz leitet eine Widerlegung ein?', ['Dieses Argument greift jedoch zu kurz, weil es die Folgekosten ignoriert.', 'Hinzu kommt, dass es billiger ist.', 'Zum einen ist es praktisch.'], 0),
    O('sentence_ordering', 'Ordnen Sie die Argumentation.', 'These: Die Stadt sollte den Nahverkehr kostenlos machen. || Zum einen würde das den Verkehr entlasten, zum anderen die Luft verbessern. || Man könnte einwenden, dass die Finanzierung unklar ist. || Dem ist entgegenzuhalten, dass Folgekosten des Autoverkehrs ebenfalls hoch sind. || Von daher spricht vieles für einen Versuch.'),
    I('sentence_transformation', 'Mit „es sei denn“: Wir fahren morgen los, außer wenn es stürmt.', ['Wir fahren morgen los, es sei denn, es stürmt.']),
  ],
  rel: ['de-g-argumentation-connectors', 'de-g-adversative-connectors', 'de-g-modal-passive-sein-zu'],
},
];
