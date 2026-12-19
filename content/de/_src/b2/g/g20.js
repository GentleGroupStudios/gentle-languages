const { C, Z, I, O, M, K } = require('../../h');

const t3 = (s) => `${s} // ${s} // ${s}`;

module.exports = [
{
  id: 'de-g-genitive-prepositions-advanced', cat: 'prepositions',
  title: 'Formal genitive prepositions: angesichts, mithilfe, hinsichtlich, zugunsten … // Resmî genitif edatları: angesichts, mithilfe, hinsichtlich, zugunsten … // Formalni prijedlozi s genitivom: angesichts, mithilfe, hinsichtlich, zugunsten …',
  exp: {
    en: `Formal written German (reports, letters to authorities, news) uses many **prepositions with the genitive**. You already know *wegen, trotz, während, statt*. Here are more:

| preposition | meaning | example |
|---|---|---|
| **angesichts** | in view of | ***Angesichts** der steigenden Kosten …* |
| **aufgrund** | due to | ***aufgrund** des Personalmangels* |
| **infolge** | as a result of | ***infolge** eines Unfalls* |
| **mithilfe / mit Hilfe** | with the help of | ***Mithilfe** neuer Methoden …* |
| **anhand** | on the basis of | ***anhand** der Daten* |
| **hinsichtlich / bezüglich** | regarding | ***Bezüglich** Ihres Schreibens …* |
| **zugunsten / zulasten** | in favour of / at the expense of | ***zulasten** der Versicherten* |
| **seitens** | on the part of | ***seitens** der Klinik* |
| **mangels** | for lack of | ***mangels** Beweisen* (plural: often dative) |
| **anlässlich** | on the occasion of | ***anlässlich** des Jubiläums* |
| **innerhalb / außerhalb** | within / outside | ***innerhalb** einer Woche* |
| **im Rahmen** | as part of | ***im Rahmen** des Projekts* |

**Notes**
- If the genitive is not visible (plural noun without article/adjective), use ***von*** or the dative: *mithilfe **von** Computern*, *mangels Beweisen*.
- Many of these replace whole clauses (nominal style): *Weil Personal fehlt, …* → ***Aufgrund** des Personalmangels …*
- In speech, people often prefer simpler forms: *wegen, mit, über, für*.`,
    tr: `Resmî yazılı Almanca (raporlar, resmî mektuplar, haberler) birçok **genitif edatı** kullanır. *wegen, trotz, während, statt*'ı zaten biliyorsunuz. İşte daha fazlası:

- **angesichts** – karşısında, göz önünde: ***Angesichts** der steigenden Kosten …* — Artan maliyetler karşısında …
- **aufgrund** – nedeniyle: *aufgrund des Personalmangels* — personel eksikliği nedeniyle
- **infolge** – sonucunda: *infolge eines Unfalls*
- **mithilfe** – yardımıyla: ***Mithilfe** neuer Methoden …* — Yeni yöntemler yardımıyla …
- **anhand** – esas alarak: *anhand der Daten* — verilere dayanarak
- **hinsichtlich / bezüglich** – ilişkin, hakkında: ***Bezüglich** Ihres Schreibens …* — Yazınızla ilgili olarak …
- **zugunsten / zulasten** – lehine / aleyhine: *zulasten der Versicherten* — sigortalıların aleyhine
- **seitens** – tarafından: *seitens der Klinik* — klinik tarafından
- **mangels** – yokluğunda: *mangels Beweisen* — kanıt yokluğundan
- **anlässlich** – vesilesiyle: *anlässlich des Jubiläums*
- **innerhalb / außerhalb** – içinde / dışında: *innerhalb einer Woche* — bir hafta içinde
- **im Rahmen** – kapsamında: *im Rahmen des Projekts*

Genitif görünmüyorsa (artikelsiz çoğul) ***von*** ya da datif kullanılır: *mithilfe **von** Computern*. Konuşmada daha basit biçimler tercih edilir: *wegen, mit, über, für*.`,
    bs: `Formalni pisani njemački (izvještaji, pisma institucijama, vijesti) koristi mnogo **prijedloga s genitivom**. *wegen, trotz, während, statt* već znate. Evo još:

- **angesichts** – s obzirom na: ***Angesichts** der steigenden Kosten …* — S obzirom na rastuće troškove …
- **aufgrund** – zbog, na osnovu: *aufgrund des Personalmangels* — zbog nedostatka osoblja
- **infolge** – uslijed: *infolge eines Unfalls*
- **mithilfe** – uz pomoć: ***Mithilfe** neuer Methoden …* — Uz pomoć novih metoda …
- **anhand** – na osnovu: *anhand der Daten* — na osnovu podataka
- **hinsichtlich / bezüglich** – u pogledu, u vezi s: ***Bezüglich** Ihres Schreibens …* — U vezi s Vašim dopisom …
- **zugunsten / zulasten** – u korist / na teret: *zulasten der Versicherten* — na teret osiguranika
- **seitens** – od strane: *seitens der Klinik* — od strane klinike
- **mangels** – u nedostatku: *mangels Beweisen* — zbog nedostatka dokaza
- **anlässlich** – povodom: *anlässlich des Jubiläums*
- **innerhalb / außerhalb** – unutar / izvan: *innerhalb einer Woche* — u roku od sedmice
- **im Rahmen** – u okviru: *im Rahmen des Projekts*

Ako genitiv nije vidljiv (množina bez člana), koristi se ***von*** ili dativ: *mithilfe **von** Computern*. U govoru se radije koriste jednostavniji oblici: *wegen, mit, über, für*.`,
  },
  rules: [
    [t3('angesichts / aufgrund / infolge + Gen'), 'cause, circumstance // neden, durum // uzrok, okolnost',
     [['Angesichts des Fachkräftemangels suchen viele Kliniken Personal im Ausland.', "In view of the shortage of skilled workers, many clinics are recruiting staff abroad. // Nitelikli işgücü eksikliği karşısında birçok klinik yurt dışında personel arıyor. // S obzirom na nedostatak stručne radne snage, mnoge klinike traže osoblje u inostranstvu."]]],
    [t3('mithilfe / anhand / im Rahmen + Gen'), 'means, basis // araç, temel // sredstvo, osnova',
     [['Anhand der Röntgenbilder ließ sich der Bruch genau lokalisieren.', "On the basis of the X-rays the fracture could be located precisely. // Röntgen filmlerine dayanarak kırık tam olarak tespit edilebildi. // Na osnovu rendgenskih snimaka prijelom se mogao tačno locirati."]]],
    [t3('hinsichtlich / bezüglich / seitens / zulasten + Gen'), 'reference, party // ilgi, taraf // odnos, strana',
     [['Bezüglich Ihrer Anfrage vom 3. März teilen wir Ihnen Folgendes mit.', "Regarding your enquiry of 3 March, we would like to inform you of the following. // 3 Mart tarihli talebinizle ilgili olarak size şunları bildiririz. // U vezi s Vašim upitom od 3. marta obavještavamo Vas o sljedećem."]]],
  ],
  mist: [
    ['Angesichts die hohen Kosten …', 'Angesichts der hohen Kosten …', 'Genitive, not accusative. // Akkusatif değil genitif. // Genitiv, ne akuzativ.'],
    ['mithilfe Computer', 'mithilfe von Computern', 'Invisible genitive → von + Dat. // Görünmeyen genitif → von + Dat. // Nevidljiv genitiv → von + Dat.'],
  ],
  x: [
    I('sentence_transformation', 'Nominalstil mit „aufgrund“: Weil Pflegekräfte fehlen, werden Betten gesperrt.', ['Aufgrund des Mangels an Pflegekräften werden Betten gesperrt.', 'Aufgrund fehlender Pflegekräfte werden Betten gesperrt.', 'Aufgrund des Pflegekräftemangels werden Betten gesperrt.']),
    Z('fill_blank', '___ Ihres Schreibens vom 5. Mai möchte ich Folgendes ergänzen.', [['Bezüglich', ['Bezüglich', 'Mithilfe', 'Mangels']]]),
    M('word_matching', [['mangels', 'Beweisen'], ['innerhalb', 'einer Frist von zwei Wochen'], ['anlässlich', 'des 50. Geburtstags'], ['zulasten', 'der Beitragszahler']]),
    C('correct_sentence_selection', 'Welche Form ist korrekt?', ['mithilfe moderner Technik', 'mithilfe moderne Technik', 'mithilfe modernen Technik'], 0),
  ],
  rel: ['de-g-genitive-prepositions', 'de-g-nominalization', 'de-g-causal-connectors'],
},
];
