const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-relative-clauses-complex', cat: 'relative-clauses',
  title: 'Complex relative clauses: nested, prepositional, genitive and sentence relatives // Karmaşık ilgi cümleleri // Složene odnosne rečenice',
  exp: {
    en: `Academic and journalistic German often packs several pieces of information into **relative clauses** – sometimes one inside another.

**1. Preposition + relative pronoun**
The preposition comes first; the case follows the preposition: *das Thema, **über das** wir sprechen*; *die Stadt, **in der** sie aufwuchs*; *die Menschen, **an die** erinnert wird*.

**2. Genitive relative pronoun: dessen / deren**
*Der Künstler, **dessen** Werk umstritten ist, …* / *Die Familie, **deren** Haus …* / *Die Opfer, **deren** Namen …*
- With a preposition: *das Denkmal, **an dessen** Entstehung viele beteiligt waren*.
- An adjective after *dessen/deren* takes the **strong** ending: *die Autorin, deren neu**er** Roman …*

**3. Nested relative clauses**
*Das Denkmal, an dessen Entstehung Künstler beteiligt waren, **die** selbst verfolgt worden waren, steht heute im Zentrum.*
Strategy: find the main clause first (*Das Denkmal … steht heute im Zentrum*), then attach each relative clause to its noun. For readability, avoid more than two levels in your own writing.

**4. Relative clauses referring to a whole sentence: was / wo(r)- + preposition**
*Er kam zu spät, **was** niemanden überraschte.* (*was* refers to the whole statement)
*Sie hat sich entschuldigt, **worüber** ich mich gefreut habe.*
*Viele junge Leute ziehen weg, **womit** das Dorf langsam ausstirbt.*

**5. was / wo after indefinite words and superlatives**
*alles, **was** …; nichts, **was** …; das Beste, **was** …; das, **worauf** es ankommt*; place: *die Stadt, **wo** (= in der) …*.`,
    tr: `Akademik ve gazetecilik Almancası birçok bilgiyi **ilgi cümlelerine** sığdırır – bazen iç içe.

**1. Edat + ilgi zamiri**: Edat başta gelir, durum edata göre belirlenir: *das Thema, über das wir sprechen* – hakkında konuştuğumuz konu; *die Stadt, in der sie aufwuchs* – büyüdüğü şehir.

**2. Genitif ilgi zamiri: dessen / deren**
*Der Künstler, dessen Werk umstritten ist* – eseri tartışmalı olan sanatçı; *die Opfer, deren Namen …* – adları … olan kurbanlar.
- Edatla: *das Denkmal, an dessen Entstehung viele beteiligt waren*.
- *dessen/deren*'den sonraki sıfat **güçlü** çekim alır.

**3. İç içe ilgi cümleleri**: Önce ana cümleyi bulun, sonra her ilgi cümlesini kendi adına bağlayın. Kendi yazılarınızda iki düzeyden fazlasından kaçının.

**4. Bütün cümleye gönderme yapan ilgi cümleleri: was / wo(r)- + edat**
*Er kam zu spät, was niemanden überraschte.* – Geç geldi, ki bu kimseyi şaşırtmadı.
*Sie hat sich entschuldigt, worüber ich mich gefreut habe.*

**5. Belgisiz sözcük ve en üstünlükten sonra was**: *alles, was …; nichts, was …; das Beste, was …*; yer için *wo*.`,
    bs: `Akademski i novinarski njemački često pakuje više informacija u **odnosne rečenice** – ponekad jednu u drugu.

**1. Prijedlog + odnosna zamjenica**: prijedlog dolazi prvi, padež zavisi od prijedloga: *das Thema, über das wir sprechen* – tema o kojoj govorimo; *die Stadt, in der sie aufwuchs* – grad u kojem je odrasla.

**2. Genitiv odnosne zamjenice: dessen / deren**
*Der Künstler, dessen Werk umstritten ist* – umjetnik čije je djelo sporno; *die Opfer, deren Namen …* – žrtve čija imena …
- S prijedlogom: *das Denkmal, an dessen Entstehung viele beteiligt waren*.
- Pridjev iza *dessen/deren* ima **jaku** deklinaciju.

**3. Ugniježđene odnosne rečenice**: prvo pronađite glavnu rečenicu, zatim svaku odnosnu vežite za njenu imenicu. U vlastitom pisanju izbjegavajte više od dva nivoa.

**4. Odnosne rečenice koje se odnose na cijelu rečenicu: was / wo(r)- + prijedlog**
*Er kam zu spät, was niemanden überraschte.* – Zakasnio je, što nikoga nije iznenadilo.
*Sie hat sich entschuldigt, worüber ich mich gefreut habe.*

**5. was iza neodređenih riječi i superlativa**: *alles, was …; nichts, was …; das Beste, was …*; za mjesto *wo*.`,
  },
  rules: [
    ['Preposition + der/die/das/dessen/deren // Edat + ilgi zamiri // Prijedlog + odnosna zamjenica',
     'The preposition determines the case; the gender/number come from the noun. // Durumu edat, cinsiyeti ad belirler. // Padež određuje prijedlog, rod imenica.',
     [['die Zeitzeugin, mit deren Hilfe die Ausstellung entstand', 'the contemporary witness with whose help the exhibition was created // yardımıyla serginin oluşturulduğu tanık // svjedokinja uz čiju je pomoć nastala izložba']]],
    ['was / wo(r)- for whole clauses // bütün cümle için was / wo(r)- // was / wo(r)- za cijelu rečenicu',
     'The relative clause comments on the entire preceding statement. // İlgi cümlesi önceki ifadenin tamamını yorumlar. // Odnosna rečenica komentira cijelu prethodnu tvrdnju.',
     [['Die Gemeinde lehnte die Gedenktafel ab, wofür sie scharf kritisiert wurde.', 'The municipality rejected the memorial plaque, for which it was sharply criticised. // Belediye anma plaketini reddetti, bu yüzden sert eleştirildi. // Općina je odbila spomen-ploču, zbog čega je oštro kritikovana.']]],
  ],
  mist: [
    ['Er kam zu spät, das niemanden überraschte.', 'Er kam zu spät, was niemanden überraschte.', 'Whole-clause reference needs was. // Bütün cümleye gönderme was ister. // Za cijelu rečenicu treba was.'],
    ['die Autorin, deren neue Roman', 'die Autorin, deren neuer Roman', 'Strong adjective ending after deren. // deren sonrası güçlü çekim. // Jaka deklinacija iza deren.'],
  ],
  x: [
    Z('multiple_blanks', 'Das Haus, in ___ die Familie lebte, wurde abgerissen. Die Familie, ___ Namen heute auf den Steinen stehen, wurde 1942 deportiert.', [['dem', ['dem', 'das', 'den']], ['deren', ['deren', 'dessen', 'die']]]),
    I('sentence_transformation', 'Verbinden Sie mit „was“: Viele Schulen besuchen die Gedenkstätte. Das ist sehr wichtig.', ['Viele Schulen besuchen die Gedenkstätte, was sehr wichtig ist.']),
    C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Das ist das Wichtigste, was wir lernen können.', 'Das ist das Wichtigste, das wir lernen können wo.', 'Das ist das Wichtigste, welches was wir lernen können.'], 0),
    I('sentence_transformation', 'Verbinden Sie mit „worüber“: Sie hat die Stelle bekommen. Wir freuen uns sehr darüber.', ['Sie hat die Stelle bekommen, worüber wir uns sehr freuen.']),
  ],
  rel: ['de-g-relative-clauses-genitive', 'de-g-relative-clauses-was-wo', 'de-g-relative-clauses-advanced'],
},
];
