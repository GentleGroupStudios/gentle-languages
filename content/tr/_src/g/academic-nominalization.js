const { C, Z, I, K, O } = require('../h');
module.exports = {
  id: 'tr-g-academic-nominalization', level: 'C1', cat: 'style',
  t: 'Academic nominal style // Akademischer Nominalstil // Akademski nominalni stil', tr: 'Akademik isimleştirme',
  e: {
    en: `## Why academic Turkish is "nominal"
Academic and administrative Turkish packs whole clauses into **verbal nouns** (-mA, -Iş, -DIK, -mAK) and long **noun compounds**, then attaches one short main verb at the end.

| everyday | academic |
|---|---|
| Öğrenciler kitap okumuyor, bu yüzden sınavlarda zorlanıyorlar. | Kitap okuma alışkanlığının **zayıflığı**, sınav başarısını olumsuz **etkilemektedir**. |
| Fiyatlar arttı ve insanlar daha az harcadı. | Fiyat **artışı**, tüketim harcamalarında **düşüşe** yol açmıştır. |

## Typical patterns
- **-mA / -Iş + possessive + case:** *verilerin toplan**ması**nda*, *nüfusun art**ışı**yla*
- **light verb + noun:** *inceleme yapmak, değerlendirmeye almak, tespit etmek, katkı sağlamak, ele almak*
- **abstract nouns in -lIk / -sAl / -(I)m:** *geçerlilik, kavramsal, yöntem, çıkarım*
- **impersonal frames:** *… amaçlanmaktadır, … ele alınmıştır, … tartışılacaktır*

## Clarity limits
A chain of more than three genitive–possessive links (*öğrencilerin okuma alışkanlıklarının gelişiminin incelenmesi*) becomes hard to read. Split the chain or turn one link back into a verb (*Bu çalışmada, öğrencilerin okuma alışkanlıklarının nasıl geliştiği incelenmektedir.*).`,
    de: `## Warum akademisches Türkisch „nominal“ ist
Wissenschaftliches Türkisch verpackt ganze Sätze in **Verbalnomen** (-mA, -Iş, -DIK, -mAK) und lange **Nominalkomposita** und setzt am Ende ein kurzes Hauptverb.
- *Fiyatlar arttı ve insanlar daha az harcadı.* → *Fiyat **artışı**, tüketim harcamalarında **düşüşe** yol açmıştır.*

## Typische Muster
- **-mA / -Iş + Possessiv + Kasus:** *verilerin toplanmasında, nüfusun artışıyla*
- **Funktionsverbgefüge:** *inceleme yapmak, tespit etmek, katkı sağlamak, ele almak*
- **unpersönliche Rahmen:** *… amaçlanmaktadır, … ele alınmıştır, … tartışılacaktır*

## Grenzen der Klarheit
Mehr als drei Genitiv-Possessiv-Glieder werden schwer lesbar. Kette teilen oder ein Glied wieder verbal ausdrücken: *… alışkanlıklarının nasıl geliştiği incelenmektedir.*`,
    bs: `## Zašto je akademski turski „nominalan“
Akademski turski sažima cijele rečenice u **glagolske imenice** (-mA, -Iş, -DIK, -mAK) i duge **imeničke sintagme**, a na kraj stavlja kratak glavni glagol.
- *Fiyatlar arttı ve insanlar daha az harcadı.* → *Fiyat **artışı**, tüketim harcamalarında **düşüşe** yol açmıştır.*

## Tipični obrasci
- **-mA / -Iş + posvojni nastavak + padež:** *verilerin toplanmasında, nüfusun artışıyla*
- **funkcionalni glagoli:** *inceleme yapmak, tespit etmek, katkı sağlamak, ele almak*
- **bezlični okviri:** *… amaçlanmaktadır, … ele alınmıştır, … tartışılacaktır*

## Granice jasnoće
Više od tri genitivno-posvojne karike teško se čita. Podijeliti niz ili jednu kariku vratiti u glagol: *… alışkanlıklarının nasıl geliştiği incelenmektedir.*`,
  },
  rules: [
    ['Clause → verbal noun // Satz → Verbalnomen // Rečenica → glagolska imenica', 'X arttı → X\'in artışı / X\'in artması', [
      ['İşsizliğin artışı, gençlerin göç kararlarını etkilemektedir.', 'The rise in unemployment affects young people\'s decisions to emigrate. // Der Anstieg der Arbeitslosigkeit beeinflusst die Migrationsentscheidungen junger Menschen. // Rast nezaposlenosti utiče na odluke mladih o odlasku.'],
    ]],
    ['Light verbs // Funktionsverben // Funkcionalni glagoli', 'inceleme yapmak · tespit etmek · katkı sağlamak · yol açmak', [
      ['Bu çalışma, alana önemli bir katkı sağlamaktadır.', 'This study makes an important contribution to the field. // Diese Studie leistet einen wichtigen Beitrag zum Fachgebiet. // Ova studija daje važan doprinos oblasti.'],
    ]],
    ['Impersonal frame // Unpersönlicher Rahmen // Bezlični okvir', '… -mAsI amaçlanmaktadır / ele alınmıştır', [
      ['Bu makalede kırsal göçün nedenlerinin belirlenmesi amaçlanmaktadır.', 'This article aims to identify the causes of rural migration. // Ziel dieses Artikels ist es, die Ursachen der Landflucht zu bestimmen. // Cilj ovog članka je utvrditi uzroke migracije sa sela.'],
    ]],
  ],
  mist: [
    ['Bu çalışmada ben verileri topladım ve analiz ettim.', 'Bu çalışmada veriler toplanmış ve çözümlenmiştir.', 'Academic Turkish avoids "ben" and prefers the impersonal passive. // Unpersönliches Passiv statt „ben“. // Bezlični pasiv umjesto „ben“.'],
    ['Öğrencilerin okuma alışkanlıklarının gelişiminin incelenmesinin amacı…', 'Bu çalışmada, öğrencilerin okuma alışkanlıklarının nasıl geliştiği incelenmektedir.', 'Too many genitive links; split the chain. // Zu viele Genitivglieder. // Previše genitivnih karika.'],
    ['Fiyat artmasına yol açtı.', 'Fiyat artışına yol açtı.', 'Fixed collocations prefer the -Iş noun: fiyat artışı, nüfus artışı. // Feste Kollokation mit -Iş. // Ustaljena kolokacija s -Iş.'],
  ],
  x: [
    I('sentence_transformation', 'Nominalise: Nüfus hızla arttı ve şehirlerde konut sorunu büyüdü. → Nüfusun hızlı … // Nominalisiere. // Nominalizuj.', 'Nüfusun hızlı artışı, şehirlerde konut sorununun büyümesine yol açtı.|Nüfusun hızlı artışı şehirlerde konut sorununun büyümesine yol açmıştır.|Nüfusun hızlı artışı, şehirlerde konut sorununun büyümesine yol açmıştır.'),
    Z('fill_blank', 'Bu çalışmada verilerin nasıl ___ ayrıntılı olarak açıklanmaktadır.', ['toplandığı :: toplandığı,toplanması,toplamak']),
    K('word_categorization', [['everyday // alltagssprachlich // svakodnevno', ['araştırdık', 'şunu bulduk', 'bence']], ['academic // akademisch // akademski', ['incelenmiştir', 'tespit edilmiştir', 'kanaatindeyiz']]]),
    C('correct_sentence_selection', 'Which sentence is the clearest academic version? // Welcher Satz ist am klarsten? // Koja rečenica je najjasnija?', ['Bu çalışmada, gençlerin haber kaynaklarının nasıl değiştiği incelenmektedir.', 'Bu çalışmanın amacının gençlerin haber kaynaklarının değişiminin incelenmesidir.', 'Biz bu çalışmada gençler haberleri nereden alıyor diye baktık.'], 0),
    O('word_ordering', 'Build an academic sentence. // Bilde einen akademischen Satz. // Složi akademsku rečenicu.', 'Araştırmanın bulguları önceki çalışmalarla büyük ölçüde örtüşmektedir.'),
  ],
  rel: 'nominalization-advanced verbal-noun-me verbal-noun-is noun-clauses-dik formal-register impersonal-passive',
};
