const { C, Z, I, K, M } = require('../h');
module.exports = {
  id: 'tr-g-discourse-cohesion', level: 'C1', cat: 'discourse',
  t: 'Discourse cohesion: reference, substitution, ellipsis and lexical chains // Textkohäsion // Kohezija diskursa', tr: 'Metinde bağdaşıklık: gönderim, yerine koyma, eksiltme ve sözcük zinciri',
  e: {
    en: `## 1. Reference (gönderim)
| device | use | example |
|---|---|---|
| *bu / bunlar* | the nearest, just-mentioned item (most frequent in writing) | *Yeni bir yasa çıktı. Bu yasa …* |
| *o / onlar* | further back, or a person | *Ayşe geldi. O da şaşırdı.* |
| *söz konusu, sözü edilen, sözü geçen* | "the … in question" (neutral–formal) | *Söz konusu rapor ...* |
| *adı geçen* | "the aforementioned" (persons, institutions; formal) | *Adı geçen şirket …* |
| *mezkûr* | Ottoman, legal | *mezkûr madde* |
| *ilki … ikincisi / sonuncusu* | "the former … the latter" | *İki öneri var: İlki ucuz, ikincisi hızlı.* |
| *şöyle (ki), şu* | cataphoric – points forward | *Sorun şu: Bütçe yetmiyor.* |
| *kendisi* | polite/formal "he/she" | *Kendisiyle görüştük.* |

## 2. Substitution
*bu durum, bu konu, söz konusu mesele, öyle/böyle*: *Fiyatlar arttı. Bu durum tüketiciyi zorluyor.* – *Öyle olsun.*

## 3. Ellipsis (eksiltme)
- **Subject drop** – Turkish omits pronouns once the subject is clear: *Ali eve geldi. Yemeğini yedi, sonra uyudu.*
- **Shared verb** – the verb appears once: *Ali İzmir'e, Ayşe Ankara'ya gitti.*
- **Shared suffix (suspended affixation)** – a suffix on the last element covers all: *yorgun ve aç**ım**; gelmiş ve görmüş**tür**; kitap ve dergi**ler***.
- **Converbs instead of repeated verbs**: *Eve gelip yemeğini yedi.*

## 4. Lexical cohesion (sözcük zinciri)
Avoid repeating the same noun: use synonyms, general words or descriptions: *Orhan Pamuk → yazar → Nobel ödüllü romancı*. *Kasaba → yerleşim yeri → bölge.*

## 5. Paragraph links
*Bunun yanı sıra, Benzer biçimde, Bu bağlamda, Buna göre, Şöyle ki, Bir taraftan … diğer taraftan* – see also discourse connectors.`,
    de: `## 1. Verweis
*bu/bunlar* (das Gerade-Erwähnte), *o* (weiter zurück, Person), *söz konusu, sözü edilen/geçen* (betreffend), *adı geçen* (oben genannt, formell), *mezkûr* (juristisch), *ilki … ikincisi/sonuncusu* (Ersteres … Letzteres), *şöyle (ki), şu* (vorausweisend), *kendisi* (höflich er/sie).
## 2. Ersetzung
*bu durum, bu konu, öyle/böyle*.
## 3. Ellipse
Subjektweglassung; geteiltes Verb (*Ali İzmir'e, Ayşe Ankara'ya gitti*); geteiltes Suffix (*yorgun ve açım, gelmiş ve görmüştür*); Konverben.
## 4. Lexikalische Kohäsion
Synonyme, Oberbegriffe, Umschreibungen statt Wiederholung.
## 5. Absatzverknüpfung
*Bunun yanı sıra, Benzer biçimde, Bu bağlamda, Buna göre, Şöyle ki.*`,
    bs: `## 1. Upućivanje
*bu/bunlar* (upravo spomenuto), *o* (dalje unazad, osoba), *söz konusu, sözü edilen/geçen* (dotični), *adı geçen* (gore navedeni, formalno), *mezkûr* (pravno), *ilki … ikincisi/sonuncusu* (prvo … drugo/posljednje), *şöyle (ki), şu* (unaprijed upućuje), *kendisi* (učtivo on/ona).
## 2. Zamjena
*bu durum, bu konu, öyle/böyle*.
## 3. Elipsa
Izostavljanje subjekta; zajednički glagol (*Ali İzmir'e, Ayşe Ankara'ya gitti*); zajednički nastavak (*yorgun ve açım, gelmiş ve görmüştür*); glagolski prilozi.
## 4. Leksička kohezija
Sinonimi, nadređeni pojmovi, opisi umjesto ponavljanja.
## 5. Povezivanje pasusa
*Bunun yanı sıra, Benzer biçimde, Bu bağlamda, Buna göre, Şöyle ki.*`,
  },
  rules: [
    ['Formal reference // Formeller Verweis // Formalno upućivanje', 'söz konusu / adı geçen', [
      ['Bakanlık yeni bir yönetmelik hazırladı. Söz konusu yönetmelik gelecek ay yürürlüğe girecek.', 'The ministry has prepared a new regulation. The regulation in question will enter into force next month. // Die betreffende Verordnung … // Ministarstvo je pripremilo novi pravilnik. Dotični pravilnik stupa na snagu sljedećeg mjeseca.'],
    ]],
    ['Former / latter // Ersteres / Letzteres // Prvo / drugo', 'ilki … ikincisi', [
      ['Önümüzde iki seçenek var: İlki daha ucuz, ikincisi daha güvenli.', 'We have two options: the former is cheaper, the latter safer. // Ersteres billiger, Letzteres sicherer. // Pred nama su dvije opcije: prva je jeftinija, druga sigurnija.'],
    ]],
    ['Shared suffix // Geteiltes Suffix // Zajednički nastavak', 'X ve Y-DIr', [
      ['Proje planlanmış ve uygulanmıştır.', 'The project has been planned and implemented. // Geplant und umgesetzt. // Projekat je planiran i proveden.'],
    ]],
  ],
  mist: [
    ['Ahmet geldi. Ahmet çantasını bıraktı. Ahmet oturdu.', 'Ahmet geldi, çantasını bıraktı ve oturdu.', 'Drop repeated subjects; Turkish verbs already show the person. // Subjekt weglassen. // Izostavi ponovljeni subjekt.'],
    ['Şirket … O şirket … O şirket …', 'Şirket … Söz konusu kuruluş … Firma …', 'Vary reference; in writing "bu" is more natural than "o" for things just mentioned. // Verweise variieren. // Variraj upućivanje.'],
    ['İki öneri var: Birincisi ucuz, o güvenli.', 'İki öneri var: İlki ucuz, ikincisi güvenli.', 'Use a clear pair (ilki/ikincisi or birincisi/ikincisi). // Klares Paar. // Jasan par.'],
  ],
  x: [
    Z('fill_blank', 'Belediye yeni bir park açtı. ___ park, iki mahalleyi birbirine bağlıyor. · Sorun ___ ki: Bütçe yetmiyor.', ['Söz konusu :: Söz konusu,Şöyle,O kadar', 'şu :: şu,bu,o']),
    I('sentence_transformation', 'Use a shared verb: "Ali İzmir\'e gitti. Ayşe Ankara\'ya gitti." → … // Gemeinsames Verb. // Zajednički glagol.', 'Ali İzmir\'e, Ayşe Ankara\'ya gitti.|Ali İzmir\'e, Ayşe de Ankara\'ya gitti.'),
    C('correct_sentence_selection', 'Which text is most cohesive? // Welcher Text ist am kohäsivsten? // Koji je tekst najkohezivniji?', ['Kasabada yeni bir kütüphane açıldı. Bina eski bir okuldan dönüştürüldü ve kısa sürede gençlerin buluşma noktası oldu.', 'Kasabada yeni bir kütüphane açıldı. Kütüphane eski bir okuldan dönüştürüldü. Kütüphane gençlerin buluşma noktası oldu.', 'Kasabada yeni bir kütüphane açıldı. O eski. Gençler.'], 0),
    M('word_matching', [['adı geçen', 'aforementioned // oben genannt // gore navedeni'], ['ilki … ikincisi', 'the former … the latter // Ersteres … Letzteres // prvo … drugo'], ['şöyle ki', 'namely, as follows // und zwar // naime'], ['eksiltme', 'ellipsis // Ellipse // elipsa']]),
    K('word_categorization', [['reference // Verweis // upućivanje', ['söz konusu', 'adı geçen', 'bunlar']], ['connectors // Konnektoren // veznici', ['bunun yanı sıra', 'benzer biçimde', 'bu bağlamda']]]),
  ],
  rel: 'discourse-connectors discourse-markers-advanced paraphrase-summary-structures complex-sentence-chaining converb-ip personal-pronouns',
};
