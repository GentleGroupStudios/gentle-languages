const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-proportional-comparison', cat: 'connectors',
  title: 'Proportional comparison: je … desto, in dem Maße, wie …, umso mehr, als … // Orantılı karşılaştırma // Proporcionalno poređenje',
  exp: {
    en: `To describe how two developments are linked, German offers more than *je … desto*.

**1. je + comparative … desto/umso + comparative** (known from B1/B2)
*Je höher die Zinsen (sind), **desto** weniger Kredite werden aufgenommen.*
- *je*-clause: verb at the end; *desto/umso*-clause: inverted word order (verb after the comparative group).

**2. in dem Maße, wie / in dem Maß(e), in dem** (formal: to the extent that, as)
*In dem Maße, wie die Löhne steigen, steigt auch der Konsum.*
Also: *in gleichem Maße*, *in zunehmendem Maße* (increasingly), *im selben Umfang*.

**3. umso + comparative, als …** (all the more … because/as)
*Die Reform ist **umso** dringender, **als** die Zeit drängt.* = it is especially urgent because time is short.
- *umso mehr, als …* / *umso weniger, als …*: *Das überrascht **umso mehr, als** die Prognosen positiv waren.*
- Short form: *Umso besser!* (All the better!)

**4. je nachdem, ob / wie / wann …** (depending on whether / how …)
*Je nachdem, wie sich die Energiepreise entwickeln, wird die Inflation sinken oder steigen.*
Also as a preposition-like phrase: *je nach Region, je nach Einkommen* (+ dative, no article often).

**5. Proportional verbs and adverbs in data description**
*mit steigendem Einkommen; proportional zu; überproportional / unterproportional steigen; im Verhältnis zu*.`,
    tr: `İki gelişmenin nasıl bağlantılı olduğunu anlatmak için Almancada *je … desto*'dan fazlası var.

**1. je + üstünlük … desto/umso + üstünlük**: *Je höher die Zinsen, desto weniger Kredite …* – Faizler ne kadar yüksekse o kadar az kredi …
- *je* cümlesinde fiil sonda; *desto* cümlesinde fiil üstünlük öbeğinden sonra.

**2. in dem Maße, wie** (resmî: … ölçüde): *In dem Maße, wie die Löhne steigen, steigt auch der Konsum.* – Ücretler arttıkça tüketim de artar.
Ayrıca: *in zunehmendem Maße* (giderek artan ölçüde).

**3. umso + üstünlük, als …** (… olduğu için daha da): *Die Reform ist umso dringender, als die Zeit drängt.* – Zaman daraldığı için reform daha da acil.
*Umso besser!* – Daha iyi ya!

**4. je nachdem, ob / wie …** (… olup olmamasına göre): *Je nachdem, wie sich die Energiepreise entwickeln, …*; *je nach Region* – bölgeye göre.

**5. Veri anlatımında**: *mit steigendem Einkommen, proportional zu, überproportional steigen, im Verhältnis zu*.`,
    bs: `Za opis povezanosti dva razvoja njemački nudi više od *je … desto*.

**1. je + komparativ … desto/umso + komparativ**: *Je höher die Zinsen, desto weniger Kredite …* – Što su kamate veće, to se manje kredita …
- U *je*-rečenici glagol na kraju; u *desto*-rečenici glagol iza komparativne skupine.

**2. in dem Maße, wie** (formalno: u onoj mjeri u kojoj): *In dem Maße, wie die Löhne steigen, steigt auch der Konsum.* – Kako rastu plate, raste i potrošnja.
Također: *in zunehmendem Maße* (u sve većoj mjeri).

**3. umso + komparativ, als …** (utoliko više što): *Die Reform ist umso dringender, als die Zeit drängt.* – Reforma je utoliko hitnija što vrijeme ističe.
*Umso besser!* – Tim bolje!

**4. je nachdem, ob / wie …** (zavisno od toga da li / kako): *Je nachdem, wie sich die Energiepreise entwickeln, …*; *je nach Region* – zavisno od regije.

**5. U opisu podataka**: *mit steigendem Einkommen, proportional zu, überproportional steigen, im Verhältnis zu*.`,
  },
  rules: [
    ['in dem Maße, wie + verb-final; main clause inverted // fiil sonda; ana cümle devrik // glagol na kraju; glavna rečenica inverzija',
     'Formal alternative to je … desto. // je … desto\'nun resmî alternatifi. // Formalna alternativa za je … desto.',
     [['In dem Maße, wie die Mieten steigen, ziehen Familien an den Stadtrand.', 'As rents rise, families move to the outskirts. // Kiralar arttıkça aileler kenar mahallelere taşınıyor. // Kako rastu kirije, porodice se sele na periferiju.']]],
    ['umso + comparative, als = especially because // özellikle … olduğu için // utoliko … što',
     'The als-clause gives the reason that intensifies the statement. // als cümlesi ifadeyi güçlendiren nedeni verir. // als-rečenica daje razlog koji pojačava tvrdnju.',
     [['Der Rückgang ist umso bemerkenswerter, als die Exporte gestiegen sind.', 'The decline is all the more remarkable as exports have risen. // Düşüş, ihracat arttığı için daha da dikkat çekici. // Pad je utoliko upadljiviji što je izvoz porastao.']]],
  ],
  mist: [
    ['Je höher die Zinsen sind, desto weniger Kredite werden aufgenommen werden die.', 'Je höher die Zinsen sind, desto weniger Kredite werden aufgenommen.', 'desto + comparative + verb + rest. // desto + üstünlük + fiil. // desto + komparativ + glagol.'],
    ['umso wichtiger, weil die Zeit drängt', 'umso wichtiger, als die Zeit drängt', 'The fixed pairing is umso … als. // Kalıp umso … als. // Ustaljeni par je umso … als.'],
  ],
  x: [
    I('sentence_transformation', 'Mit „je … desto“: Wenn das Einkommen steigt, wird mehr gespart.', ['Je höher das Einkommen ist, desto mehr wird gespart.', 'Je höher das Einkommen, desto mehr wird gespart.', 'Je mehr man verdient, desto mehr wird gespart.']),
    Z('fill_blank', 'Die Maßnahme ist umso wichtiger, ___ viele Haushalte schon jetzt verschuldet sind.', [['als', ['als', 'weil', 'wie']]]),
    C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Je nachdem, wie das Wetter wird, fahren wir ans Meer oder bleiben hier.', 'Je nachdem, wie wird das Wetter, fahren wir ans Meer.', 'Je nachdem das Wetter wird, wir fahren ans Meer.'], 0),
    M('word_matching', [['in zunehmendem Maße', 'immer mehr'], ['je nach Region', 'abhängig von der Region'], ['überproportional', 'stärker als im Verhältnis zu erwarten'], ['Umso besser!', 'Das ist dann noch besser.']]),
  ],
  rel: ['de-g-je-desto', 'de-g-describing-data', 'de-g-comparative-superlative'],
},
];
