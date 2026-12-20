const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-prepositions-formal', cat: 'prepositions',
  title: 'Formal prepositions: seitens, mangels, zwecks, gemäß, entsprechend, zufolge // Resmî edatlar // Formalni prijedlozi',
  exp: {
    en: `Administrative, legal, economic and academic German uses a set of **formal prepositions**, most of them with the **genitive**. They make texts compact – and sound very official in conversation.

**1. Genitive prepositions (formal)**
- ***seitens*** (on the part of): *Seitens der Bank gab es keine Einwände.*
- ***mangels*** (for lack of): *Mangels Beweisen wurde das Verfahren eingestellt.* – Note: with a plural noun **without article**, the dative is used because the genitive is not visible: *mangels Beweisen*.
- ***zwecks*** (for the purpose of): *zwecks Prüfung* (usually without article)
- ***hinsichtlich / bezüglich*** (with regard to): *hinsichtlich der Zinsentwicklung*
- ***anlässlich*** (on the occasion of), ***infolge*** (as a result of), ***aufgrund*** (because of), ***angesichts*** (in view of), ***ungeachtet*** (regardless of), ***zugunsten / zulasten*** (in favour of / at the expense of)

**2. Dative prepositions and postpositions**
- ***gemäß*** (in accordance with) – before or after the noun: *gemäß § 5 / dem Vertrag gemäß*
- ***entsprechend*** (in line with): *entsprechend den Vorgaben / den Vorgaben entsprechend*
- ***zufolge*** (according to) – **after** the noun with dative: *dem Bericht zufolge* (before the noun it takes the genitive, rare)
- ***laut*** (according to) – usually dative or no visible case: *laut Statistik, laut dem Bericht*

**3. Usage**
- *laut / zufolge* mark a **source** – important for neutral reporting.
- *gemäß / entsprechend* refer to **rules** (laws, contracts, guidelines).
- In speech, replace them: *seitens der Bank → von der Bank; zwecks Prüfung → um es zu prüfen; mangels Geld → weil es kein Geld gibt*.`,
    tr: `İdari, hukuki, ekonomik ve akademik Almanca, çoğu **genitif** alan bir grup **resmî edat** kullanır. Metni yoğunlaştırırlar, konuşmada ise çok resmî duyulurlar.

**1. Genitif edatlar**
- *seitens* (… tarafından): *Seitens der Bank gab es keine Einwände.*
- *mangels* (… yokluğundan): *Mangels Beweisen wurde das Verfahren eingestellt.* – Tanımlıksız çoğulda genitif görünmediği için datif kullanılır.
- *zwecks* (… amacıyla): *zwecks Prüfung*
- *hinsichtlich / bezüglich* (… bakımından), *anlässlich, infolge, aufgrund, angesichts, ungeachtet, zugunsten / zulasten*

**2. Datif edatlar ve son edatlar**
- *gemäß* (… uyarınca): *gemäß § 5 / dem Vertrag gemäß*
- *entsprechend* (… uygun olarak)
- *zufolge* (… göre) – adın **arkasında** datifle: *dem Bericht zufolge*
- *laut* (… göre): *laut Statistik*

**3. Kullanım**: *laut / zufolge* **kaynak** gösterir; *gemäß / entsprechend* **kurallara** gönderme yapar. Konuşmada daha basit yapılar kullanın.`,
    bs: `Administrativni, pravni, ekonomski i akademski njemački koristi niz **formalnih prijedloga**, većinom s **genitivom**. Čine tekst sažetim – a u razgovoru zvuče vrlo službeno.

**1. Prijedlozi s genitivom**
- *seitens* (od strane): *Seitens der Bank gab es keine Einwände.*
- *mangels* (zbog nedostatka): *Mangels Beweisen wurde das Verfahren eingestellt.* – Kod množine bez člana koristi se dativ jer se genitiv ne vidi.
- *zwecks* (u svrhu): *zwecks Prüfung*
- *hinsichtlich / bezüglich* (u pogledu), *anlässlich, infolge, aufgrund, angesichts, ungeachtet, zugunsten / zulasten*

**2. Prijedlozi i postpozicije s dativom**
- *gemäß* (u skladu s): *gemäß § 5 / dem Vertrag gemäß*
- *entsprechend* (shodno)
- *zufolge* (prema) – **iza** imenice s dativom: *dem Bericht zufolge*
- *laut* (prema): *laut Statistik*

**3. Upotreba**: *laut / zufolge* označavaju **izvor**; *gemäß / entsprechend* upućuju na **pravila**. U govoru koristite jednostavnije konstrukcije.`,
  },
  rules: [
    ['seitens, mangels, zwecks, hinsichtlich + genitive // + genitif // + genitiv',
     'Plural without article → dative form: mangels Beweisen. // Tanımlıksız çoğul → datif. // Množina bez člana → dativ.',
     [['Zwecks besserer Vergleichbarkeit wurden die Daten bereinigt.', 'For better comparability the data were cleaned. // Daha iyi karşılaştırılabilirlik amacıyla veriler düzeltildi. // Radi bolje uporedivosti podaci su očišćeni.']]],
    ['zufolge after the noun, gemäß/entsprechend before or after (dative) // zufolge adın arkasında // zufolge iza imenice',
     'dem Bericht zufolge; gemäß der Satzung / der Satzung gemäß. // örnekler // primjeri',
     [['Den Prognosen zufolge wird die Inflation sinken.', 'According to the forecasts, inflation will fall. // Tahminlere göre enflasyon düşecek. // Prema prognozama, inflacija će pasti.']]],
  ],
  mist: [
    ['zufolge dem Bericht', 'dem Bericht zufolge', 'zufolge follows the noun. // zufolge adı izler. // zufolge stoji iza imenice.'],
    ['seitens die Regierung', 'seitens der Regierung', 'seitens + genitive. // seitens + genitif. // seitens + genitiv.'],
  ],
  x: [
    Z('multiple_blanks', 'Mangels ___ Interesses wurde die Veranstaltung abgesagt. Seitens ___ Veranstalter gab es keine Erklärung.', [['ausreichenden', ['ausreichenden', 'ausreichendes', 'ausreichendem']], ['der', ['der', 'den', 'die']]]),
    I('sentence_transformation', 'Mit „zufolge“: Laut der Studie steigen die Preise.', ['Der Studie zufolge steigen die Preise.']),
    C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Gemäß dem Vertrag ist die Zahlung fällig.', 'Gemäß des Vertrags ist die Zahlung fällig.', 'Gemäß den Vertrag ist die Zahlung fällig.'], 0),
    M('word_matching', [['zwecks', 'um … zu'], ['mangels', 'weil … fehlt'], ['seitens', 'von … aus'], ['anlässlich', 'aus Anlass von']]),
  ],
  rel: ['de-g-genitive-prepositions-advanced', 'de-g-nominal-style', 'de-g-indirect-speech-advanced'],
},
];
