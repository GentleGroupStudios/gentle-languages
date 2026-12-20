const { C, Z, I, K } = require('../h');
module.exports = {
  id: 'tr-g-converb-eli', level: 'B2', cat: 'clauses',
  t: 'Since: -(y)AlI // Seit: -(y)AlI // Otkako: -(y)AlI', tr: '-(y)AlI zarf-fiili',
  e: {
    en: `## Form
Verb stem + **-(y)AlI** (no personal ending): gel**eli**, başla**yalı**, gör**eli**, taşın**alı**, ol**alı**.

## Use
"since (the time when)", usually followed by a time phrase + **oldu / geçti / var**, or by **beri**:
- *Buraya taşın**alı** üç yıl oldu.* – It's been three years since we moved here.
- *Seni gör**eli** çok zaman geçti.* – It's been a long time since I saw you.
- *Takım kurul**alı** beri hiç küme düşmedi.* – Since it was founded…
- Subject can be expressed: *Ben spora başla**yalı** on kilo verdim.*

## Three ways to say "since / for"
| form | example |
|---|---|
| time + **-DIr** | Üç yıl**dır** buradayım. |
| **-DIğIndAn beri** / point + **-DAn beri** | Başla**dığımdan beri** … · 2015**'ten beri** |
| **-(y)AlI (beri)** | Başla**yalı** üç yıl oldu. |

Turkish uses the **present** where English uses present perfect: *İki saattir bekliyorum.*`,
    de: `## Form
Verbstamm + **-(y)AlI** ohne Personalendung: geleli, başlayalı, göreli.

## Gebrauch
„seit (dem Zeitpunkt, als)“, meist + Zeitangabe + **oldu / geçti** oder + **beri**:
*Buraya taşınalı üç yıl oldu. Seni göreli çok zaman geçti. Takım kurulalı beri hiç küme düşmedi.*

Vergleich: Zeit + -DIr (*Üç yıldır buradayım*), -DIğIndAn beri (*başladığımdan beri*), -(y)AlI. Türkisch nutzt das Präsens: *İki saattir bekliyorum.*`,
    bs: `## Oblik
Glagolska osnova + **-(y)AlI** bez ličnog nastavka: geleli, başlayalı, göreli.

## Upotreba
„otkako“, obično + vremenski izraz + **oldu / geçti** ili + **beri**:
*Buraya taşınalı üç yıl oldu. Seni göreli çok zaman geçti. Takım kurulalı beri hiç küme düşmedi.*

Poređenje: vrijeme + -DIr (*Üç yıldır buradayım*), -DIğIndAn beri (*başladığımdan beri*), -(y)AlI. Turski koristi prezent: *İki saattir bekliyorum* (čekam već dva sata).`,
  },
  rules: [
    ['-(y)AlI + time + oldu', 'geleli üç yıl oldu', [
      ['Bu şehre geleli tam on yıl oldu.', 'It\'s been exactly ten years since I came to this city. // Ich bin seit genau zehn Jahren in dieser Stadt. // Tačno je deset godina otkako sam došao u ovaj grad.'],
    ]],
    ['-(y)AlI beri', 'kurulalı beri', [
      ['Evleneli beri hiç tatile çıkmadılar.', 'They haven\'t been on holiday since they married. // Seit der Hochzeit kein Urlaub. // Otkako su se vjenčali, nisu bili na odmoru.'],
    ]],
    ['-DIr / -DIğIndAn beri', 'üç yıldır · başladığımdan beri', [
      ['Spora başladığımdan beri daha iyi uyuyorum.', 'I\'ve been sleeping better since I started doing sport. // Seit ich Sport mache, schlafe ich besser. // Otkako sam počeo sa sportom, bolje spavam.'],
    ]],
  ],
  mist: [
    ['Seni göreliyim çok zaman oldu.', 'Seni göreli çok zaman oldu.', 'No personal ending on -(y)AlI. // Keine Personalendung. // Bez ličnog nastavka.'],
    ['İki saattir bekledim.', 'İki saattir bekliyorum.', 'Ongoing duration → present continuous. // Andauernd → Präsens. // Trajanje → prezent.'],
    ['2015\'tir buradayım.', '2015\'ten beri buradayım.', 'Point in time → -DAn beri; length → -DIr. // Zeitpunkt → -DAn beri. // Tačka → -DAn beri.'],
  ],
  x: [
    Z('affix_exercise', 'Okula başla___ iki ay oldu. · Onu tanı___ beri hiç yalan söylemedi.', ['yalı :: yalı,yınca,yıp', 'yalı :: yalı,dı,yınca']),
    I('sentence_transformation', 'Use -(y)AlI: Buraya taşındığımızdan beri beş yıl geçti. → Buraya … beş yıl geçti.', 'Buraya taşınalı beş yıl geçti.'),
    K('word_categorization', [['for (length) // Dauer // trajanje', ['üç yıldır', 'iki saattir']], ['since (point) // seit (Zeitpunkt) // od (tačke)', ['2015\'ten beri', 'geleli beri']]]),
    C('tense_selection', 'Üç yıldır Türkçe ___.', ['öğreniyorum', 'öğrendim', 'öğreneceğim'], 0),
  ],
  rel: 'since-dir-beri temporal-clauses converb-ir-maz noun-clauses-dik',
};
