const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-epistemic-expressions', cat: 'modality',
  title: 'Epistemic expressions: offenbar, anscheinend, scheinbar, zweifellos, keineswegs, mit Sicherheit // Bilgisel kiplik ifadeleri // Epistemički izrazi',
  exp: {
    en: `Epistemic expressions show **how sure the speaker is** and **what the judgement is based on**.

**1. Evidence-based: offenbar, offensichtlich, anscheinend, scheinbar**
- ***anscheinend*** = apparently, judging by the signs (and it is probably true): *Er ist **anscheinend** krank – er hustet ständig.*
- ***offenbar*** = evidently, apparently (based on visible facts; slightly more certain/formal): *Die Daten wurden **offenbar** manipuliert.*
- ***offensichtlich*** = obviously (clearly visible).
- ***scheinbar*** = **seemingly, but not really** (the appearance is deceptive): *Er ist **scheinbar** ruhig – in Wirklichkeit ist er nervös.*
  In everyday speech *scheinbar* is often used like *anscheinend*; in careful writing, keep the difference.

**2. High certainty**
*zweifellos, zweifelsohne, mit Sicherheit, ohne Frage, unbestreitbar, nachweislich (proven)*

**3. Strong denial**
*keineswegs, keinesfalls, auf keinen Fall, mitnichten (formal/old-fashioned), alles andere als*: *Das ist **keineswegs** bewiesen. / Die Lage ist **alles andere als** stabil.*

**4. Middle**
*wahrscheinlich, vermutlich, möglicherweise, womöglich, kaum (hardly)*

**5. Subjective modal verbs** (related topic): *Er **muss** krank sein* (I conclude), *Er **dürfte** krank sein* (probably), *Er **könnte** krank sein* (possibly), *Er **soll** krank sein* (I've heard), *Er **will** krank sein* (he claims).

**6. Critical use**: In analyses, watch how texts use these words. *Zweifellos* without evidence is a rhetorical trick; *offenbar* can hide an unchecked assumption.`,
    tr: `Bilgisel ifadeler konuşanın **ne kadar emin olduğunu** ve **yargının neye dayandığını** gösterir.

**1. Kanıta dayalı**
- *anscheinend* = görünüşe göre (muhtemelen doğru): *Er ist anscheinend krank.*
- *offenbar* = anlaşılan, belli ki (görünür olgulara dayanır): *Die Daten wurden offenbar manipuliert.*
- *offensichtlich* = açıkça.
- *scheinbar* = **görünüşte, ama gerçekte değil**: *Er ist scheinbar ruhig – in Wirklichkeit ist er nervös.* Gündelik dilde *anscheinend* gibi de kullanılır; dikkatli yazıda farkı koruyun.

**2. Yüksek kesinlik**: *zweifellos, mit Sicherheit, ohne Frage, unbestreitbar, nachweislich*
**3. Güçlü ret**: *keineswegs, keinesfalls, auf keinen Fall, mitnichten, alles andere als*
**4. Orta**: *wahrscheinlich, vermutlich, möglicherweise, kaum*
**5. Öznel kiplik fiilleri**: *Er muss krank sein* (çıkarım), *dürfte* (muhtemelen), *soll* (duydum ki), *will* (iddia ediyor).

**6. Eleştirel kullanım**: Kanıtsız *zweifellos* bir retorik hiledir.`,
    bs: `Epistemički izrazi pokazuju **koliko je govornik siguran** i **na čemu se sud zasniva**.

**1. Na osnovu pokazatelja**
- *anscheinend* = izgleda, po svemu sudeći (vjerovatno tačno): *Er ist anscheinend krank.*
- *offenbar* = očito, izgleda (na osnovu vidljivih činjenica): *Die Daten wurden offenbar manipuliert.*
- *offensichtlich* = očigledno.
- *scheinbar* = **prividno, ali ne stvarno**: *Er ist scheinbar ruhig – in Wirklichkeit ist er nervös.* U svakodnevnom govoru koristi se i kao *anscheinend*; u pažljivom pisanju čuvajte razliku.

**2. Visoka sigurnost**: *zweifellos, mit Sicherheit, ohne Frage, unbestreitbar, nachweislich*
**3. Snažno poricanje**: *keineswegs, keinesfalls, auf keinen Fall, mitnichten, alles andere als*
**4. Sredina**: *wahrscheinlich, vermutlich, möglicherweise, kaum*
**5. Subjektivni modalni glagoli**: *Er muss krank sein* (zaključak), *dürfte* (vjerovatno), *soll* (čuo sam), *will* (tvrdi).

**6. Kritička upotreba**: *zweifellos* bez dokaza je retorički trik.`,
  },
  rules: [
    ['anscheinend ≠ scheinbar // anscheinend ≠ scheinbar // anscheinend ≠ scheinbar',
     'anscheinend: it seems so and probably is; scheinbar: it only seems so. // anscheinend: öyle görünüyor ve muhtemelen öyle; scheinbar: sadece öyle görünüyor. // anscheinend: izgleda i vjerovatno jest; scheinbar: samo izgleda.',
     [['Die Aufgabe war nur scheinbar einfach – am Ende brauchten wir drei Stunden.', 'The task was only seemingly easy – in the end we needed three hours. // Görev sadece görünüşte kolaydı – sonunda üç saat sürdü. // Zadatak je bio samo prividno lak – na kraju nam je trebalo tri sata.']]],
    ['Strong denial: keineswegs, alles andere als // Güçlü ret // Snažno poricanje',
     'keineswegs replaces nicht for emphasis; alles andere als + adjective = absolutely not. // … // …',
     [['Die Ergebnisse sind alles andere als eindeutig.', 'The results are anything but clear. // Sonuçlar hiç de açık değil. // Rezultati su sve samo ne jednoznačni.']]],
  ],
  mist: [
    ['Er ist scheinbar krank, er hat ja Fieber. (careful writing)', 'Er ist anscheinend krank, er hat ja Fieber.', 'Use anscheinend when the signs are genuine. // İşaretler gerçekse anscheinend. // Kad su znakovi stvarni, anscheinend.'],
    ['Das ist keineswegs nicht bewiesen.', 'Das ist keineswegs bewiesen.', 'keineswegs already negates. // keineswegs zaten olumsuzdur. // keineswegs već negira.'],
  ],
  x: [
    C('correct_sentence_selection', 'Welcher Satz verwendet „scheinbar“ im strengen Sinn?', ['Der Fluss ist scheinbar ruhig, doch unter der Oberfläche gibt es starke Strömungen.', 'Sie ist scheinbar zu Hause, das Licht brennt ja.', 'Es regnet scheinbar, die Straßen sind nass.'], 0),
    K('word_categorization', [['hohe Sicherheit', ['zweifellos', 'mit Sicherheit', 'nachweislich']], ['Indiz / Anschein', ['anscheinend', 'offenbar', 'allem Anschein nach']], ['starke Verneinung', ['keineswegs', 'keinesfalls', 'alles andere als']]]),
    Z('fill_blank', 'Die Lage ist alles ___ als entspannt.', [['andere', ['andere', 'anders', 'anderes']]]),
    I('sentence_transformation', 'Mit subjektivem Modalverb (Vermutung, ziemlich sicher): Wahrscheinlich ist der Zug schon weg.', ['Der Zug dürfte schon weg sein.', 'Der Zug wird schon weg sein.']),
  ],
  rel: ['de-g-modal-verbs-subjective', 'de-g-hedging-academic'],
},
];
