const { C, Z, I, O, M, K } = require('../../h');

const t3 = (s) => `${s} // ${s} // ${s}`;

module.exports = [
{
  id: 'de-g-article-words-advanced', cat: 'adjectives',
  title: 'Advanced article words: manche, etliche, sämtliche, irgendein, beide, solch- // İleri düzey artikel sözcükleri // Napredne riječi u funkciji člana',
  exp: {
    en: `Article words (determiners) express quantity and attitude more precisely than *ein* or *der*. What matters for B2: **which adjective ending follows?**

**Group 1 – like *der/die/das* → weak adjective endings**
| word | meaning | example |
|---|---|---|
| **dieser, jener** | this, that | *diese neuen Trends* |
| **jeder** (sg.) | every | *jeder kleine Ort* |
| **mancher / manche** | some, many a | *manche jungen Leute* |
| **sämtliche** | all (emphatic, formal) | *sämtliche großen Hotels* |
| **solcher** (with article ending) | such | *solche teuren Reisen* |
| **beide** | both | *die beiden neuen Kollegen / beide neuen Kollegen* |
| **welcher** | which | *welche alten Bücher?* |

**Group 2 – plural words that behave like adjectives → strong adjective endings**
| word | meaning | example |
|---|---|---|
| **einige** | some, a few | *einige gute Ideen* |
| **etliche** | quite a few | *etliche teure Restaurants* |
| **mehrere** | several | *mehrere kleine Läden* |
| **viele, wenige** | many, few | *viele junge Touristen* |

**Group 3 – like *ein* → mixed endings**
- **irgendein** (some … or other, any): *irgendein gutes Buch, mit irgendeinem billigen Flug*; plural: **irgendwelche** + weak: *irgendwelche alten Fotos*
- **solch ein / so ein** (colloquial): *so ein schönes Wetter*

**Tips**
- *beide* after an article: *die beiden Hotels*. Without article: *beide Hotels*. Adjective after *beide*: usually weak (*beide neuen Kollegen*).
- *manche* (some, with a slightly critical tone) vs. *einige* (neutral number).
- *sämtliche* is formal = *alle*: *Sämtliche Hotels waren ausgebucht.*`,
    tr: `Artikel sözcükleri miktarı ve tutumu *ein* veya *der*'den daha kesin ifade eder. B2 için önemli olan: **ardından hangi sıfat eki gelir?**

**Grup 1 – der/die/das gibi → zayıf sıfat ekleri**
- **dieser, jener** (bu, şu): *diese neuen Trends*
- **jeder** (her): *jeder kleine Ort*
- **manche** (bazı): *manche jungen Leute*
- **sämtliche** (tüm, resmî): *sämtliche großen Hotels*
- **solche** (böyle): *solche teuren Reisen*
- **beide** (her iki): *beide neuen Kollegen*

**Grup 2 – sıfat gibi davranan çoğul sözcükler → güçlü ekler**
- **einige** (birkaç): *einige gute Ideen*
- **etliche** (epeyce): *etliche teure Restaurants*
- **mehrere** (birçok): *mehrere kleine Läden*
- **viele, wenige**: *viele junge Touristen*

**Grup 3 – ein gibi → karma ekler**
- **irgendein** (herhangi bir): *irgendein gutes Buch*; çoğulu **irgendwelche** + zayıf: *irgendwelche alten Fotos*

**İpucu:** *manche* hafif eleştirel olabilir, *einige* nötrdür. *sämtliche* = *alle* (resmî): *Sämtliche Hotels waren ausgebucht.* (Bütün oteller doluydu.)`,
    bs: `Riječi u funkciji člana preciznije izražavaju količinu i stav nego *ein* ili *der*. Za B2 je važno: **koji pridjevski nastavak slijedi?**

**Grupa 1 – kao der/die/das → slabi pridjevski nastavci**
- **dieser, jener** (ovaj, onaj): *diese neuen Trends*
- **jeder** (svaki): *jeder kleine Ort*
- **manche** (neki): *manche jungen Leute*
- **sämtliche** (svi, formalno): *sämtliche großen Hotels*
- **solche** (takvi): *solche teuren Reisen*
- **beide** (oba/obje): *beide neuen Kollegen*

**Grupa 2 – riječi u množini koje se ponašaju kao pridjevi → jaki nastavci**
- **einige** (nekoliko): *einige gute Ideen*
- **etliche** (dosta, poprilično): *etliche teure Restaurants*
- **mehrere** (više njih): *mehrere kleine Läden*
- **viele, wenige**: *viele junge Touristen*

**Grupa 3 – kao ein → mješoviti nastavci**
- **irgendein** (neki, bilo koji): *irgendein gutes Buch*; množina **irgendwelche** + slabi: *irgendwelche alten Fotos*

**Savjet:** *manche* može imati blago kritički ton, *einige* je neutralno. *sämtliche* = *alle* (formalno): *Sämtliche Hotels waren ausgebucht.* (Svi hoteli su bili popunjeni.)`,
  },
  rules: [
    [t3('manche / sämtliche / beide + -en'), 'like der → weak endings // der gibi → zayıf ekler // kao der → slabi nastavci',
     [['Sämtliche größeren Hotels waren im August ausgebucht.', "All the larger hotels were fully booked in August. // Bütün büyük oteller ağustosta doluydu. // Svi veći hoteli bili su u augustu popunjeni."]]],
    [t3('einige / etliche / mehrere + -e'), 'plural without article → strong endings // artikelsiz çoğul → güçlü ekler // množina bez člana → jaki nastavci',
     [['In der Altstadt gibt es etliche teure Souvenirläden.', "In the old town there are quite a few expensive souvenir shops. // Eski şehirde epeyce pahalı hediyelik eşya dükkânı var. // U starom gradu ima poprilično skupih suvenirnica."]]],
    [t3('irgendein / irgendwelche'), 'some … or other // herhangi bir // neki, bilo koji',
     [['Lass uns irgendeinen ruhigen Ort suchen, wo keine Touristen sind.', "Let's look for some quiet place where there are no tourists. // Turist olmayan sakin bir yer arayalım. // Hajde da potražimo neko mirno mjesto gdje nema turista."]]],
  ],
  mist: [
    ['etliche teuren Restaurants', 'etliche teure Restaurants', 'etliche → strong ending. // etliche → güçlü ek. // etliche → jaki nastavak.'],
    ['sämtliche große Hotels', 'sämtliche großen Hotels', 'sämtliche → weak ending. // sämtliche → zayıf ek. // sämtliche → slabi nastavak.'],
  ],
  x: [
    Z('fill_blank', 'Manche jung___ Leute verreisen nur noch mit dem Zug.', [['en', ['en', 'e', 'er']]]),
    Z('fill_blank', 'Wir haben mehrere klein___ Hotels angeschrieben.', [['e', ['e', 'en', 'es']]]),
    C('correct_sentence_selection', 'Welche Form ist korrekt?', ['beide neuen Kolleginnen', 'beide neue Kolleginnen', 'beiden neue Kolleginnen'], 0),
    K('word_categorization', [['+ schwache Endung (-en)', ['manche', 'sämtliche', 'diese']], ['+ starke Endung (-e)', ['einige', 'etliche', 'mehrere']]]),
  ],
  rel: ['de-g-adjective-declension-full', 'de-g-possessive-articles', 'de-g-indefinite-article'],
},
];
