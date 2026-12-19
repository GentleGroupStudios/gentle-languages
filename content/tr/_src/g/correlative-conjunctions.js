const { C, Z, I, O, K } = require('../h');
module.exports = {
  id: 'tr-g-correlative-conjunctions', level: 'B1', cat: 'conjunctions',
  t: 'Paired conjunctions: hem … hem, ne … ne, ya … ya, ister … ister // Paarige Konjunktionen // Parni veznici', tr: 'ikili bağlaçlar',
  e: {
    en: `## Paired (correlative) conjunctions

| pair | meaning | example |
|---|---|---|
| **hem … hem (de)** | both … and | *Hem ucuz hem de kaliteli.* – Both cheap and good quality. |
| **ne … ne (de)** | neither … nor | *Ne çay ne kahve içerim.* – I drink neither tea nor coffee. |
| **ya … ya (da)** | either … or | *Ya bu akşam ya da yarın ararım.* – I'll call either tonight or tomorrow. |
| **ister … ister** | whether … or (it doesn't matter) | *İster inan ister inanma.* – Believe it or not. |
| **gerek … gerek(se)** | both … and (formal, written) | *Gerek öğrenciler gerekse öğretmenler katıldı.* |
| **olsun … olsun** | be it … or … | *Büyük olsun küçük olsun, herkes davetli.* – Big or small, everyone is invited. |

### Notes
- With **ne … ne** the verb is normally **positive** in standard Turkish: *Ne aradı ne yazdı.* – He neither called nor wrote. (A negative verb is also heard colloquially, but avoid it in writing.)
- **hem … hem de** can also link whole clauses: *Hem çalışıyor hem de okuyor.* – She both works and studies.
- **ister … ister** often uses the imperative or optative, positive and negative: *İster gel ister gelme.* – Come or don't, it's up to you.
- **ya … ya da** with clauses: *Ya şimdi karar ver ya da sonsuza kadar sus.*
- **gerek … gerekse** belongs to formal and written language (news, reports).
- **Single** *hem* = "besides, and also": *Gel, hem çay içeriz.* – Come, and we'll have tea too.`,
    de: `## Paarige Konjunktionen

- **hem … hem (de)** = sowohl … als auch: *Hem ucuz hem de kaliteli.*
- **ne … ne (de)** = weder … noch: *Ne çay ne kahve içerim.* – Das Verb bleibt normalerweise **positiv**!
- **ya … ya (da)** = entweder … oder: *Ya bu akşam ya da yarın ararım.*
- **ister … ister** = ob … oder (egal): *İster inan ister inanma.* – Ob du es glaubst oder nicht.
- **gerek … gerek(se)** = sowohl … als auch (förmlich, schriftlich).
- **olsun … olsun** = sei es … oder: *Büyük olsun küçük olsun, herkes davetli.*

Sie verbinden Wörter oder ganze Sätze: *Hem çalışıyor hem de okuyor.*`,
    bs: `## Parni veznici

- **hem … hem (de)** = i … i: *Hem ucuz hem de kaliteli.*
- **ne … ne (de)** = ni … ni: *Ne çay ne kahve içerim.* – Glagol je obično **potvrdan**!
- **ya … ya (da)** = ili … ili: *Ya bu akşam ya da yarın ararım.*
- **ister … ister** = bilo … bilo (svejedno): *İster inan ister inanma.* – Vjerovao ili ne.
- **gerek … gerek(se)** = kako … tako i (formalno, pisano).
- **olsun … olsun** = bio … ili: *Büyük olsun küçük olsun, herkes davetli.*

Povezuju riječi ili cijele rečenice: *Hem çalışıyor hem de okuyor.*`,
  },
  rules: [
    ['hem … hem (de) = both … and // sowohl … als auch // i … i', 'hem … hem de', [
      ['Bu iş hem zevkli hem de iyi para kazandırıyor.', 'This job is both fun and well paid. // Diese Arbeit macht Spaß und bringt gutes Geld. // Ovaj posao je i zabavan i dobro plaćen.'],
    ]],
    ['ne … ne = neither … nor (verb positive) // weder … noch (Verb positiv) // ni … ni (glagol potvrdan)', 'ne … ne (de)', [
      ['Ne aradı ne de mesaj attı.', 'He neither called nor texted. // Er hat weder angerufen noch geschrieben. // Niti je zvao niti je poslao poruku.'],
    ]],
    ['ya … ya (da) = either … or // entweder … oder // ili … ili', 'ya … ya da', [
      ['Ya otobüsle ya da metroyla gelebilirsin.', 'You can come either by bus or by metro. // Du kannst entweder mit dem Bus oder mit der U-Bahn kommen. // Možeš doći ili autobusom ili metroom.'],
    ]],
    ['ister … ister / olsun … olsun = whether … or // ob … oder // bilo … bilo', 'ister … ister, olsun … olsun', [
      ['İster kabul et ister etme, haklıyım.', 'Whether you accept it or not, I\'m right. // Ob du es akzeptierst oder nicht, ich habe recht. // Prihvatio ili ne, u pravu sam.'],
      ['Yaşlı olsun genç olsun, herkes bu diziyi izliyor.', 'Old or young, everyone watches this series. // Ob alt oder jung, alle schauen diese Serie. // Bilo staro bilo mlado, svi gledaju ovu seriju.'],
    ]],
  ],
  mist: [
    ['Ne çay ne kahve içmem.', 'Ne çay ne kahve içerim.', 'Standard: positive verb after ne … ne. // Standard: positives Verb. // Standard: potvrdan glagol.'],
    ['Ya bu ya o da.', 'Ya bu ya da o.', 'da comes after the second ya. // da nach dem zweiten ya. // da iza drugog ya.'],
    ['İster gel ister gelmiyorsun.', 'İster gel ister gelme.', 'Use the same mood in both parts. // Gleicher Modus in beiden Teilen. // Isti način u oba dijela.'],
  ],
  x: [
    Z('fill_blank', '___ çay ___ kahve içerim, sadece su. · ___ bugün ___ da yarın gelirim.', ['Ne :: Ne,Hem,Ya', 'ne :: ne,hem,ya', 'Ya :: Ya,Ne,Hem', 'ya :: ya,ne,hem']),
    C('multiple_choice_translation', 'Believe it or not. // Ob du es glaubst oder nicht. // Vjerovao ili ne.', ['İster inan ister inanma.', 'Ne inan ne inanma.', 'Hem inan hem inanma.'], 0),
    I('sentence_transformation', 'Combine with hem … hem de: Ali çalışıyor. Ali okuyor. → … // Verbinde. // Spoji.', 'Ali hem çalışıyor hem de okuyor.|Ali hem çalışıyor hem okuyor.'),
    K('word_categorization', [['both // beide // oboje', ['hem … hem de', 'gerek … gerekse']], ['none // keins // nijedno', ['ne … ne de']], ['one of two // eins von zwei // jedno od dva', ['ya … ya da']], ['doesn\'t matter // egal // svejedno', ['ister … ister', 'olsun … olsun']]]),
    O('word_ordering', 'Order: He neither called nor wrote. // Ordne. // Poredaj.', 'Ne aradı ne de yazdı'),
  ],
  rel: 'opinion-expressions discourse-connectors causal-clauses',
};
