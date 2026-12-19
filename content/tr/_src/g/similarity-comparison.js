const { C, Z, I, K, O } = require('../h');
module.exports = {
  id: 'tr-g-similarity-comparison', level: 'B1', cat: 'comparison',
  t: 'Similarity and difference: gibi, kadar, -DAn farklı, -A benzer, -mIş gibi // Ähnlichkeit und Unterschied // Sličnost i razlika', tr: 'benzerlik ve karşılaştırma',
  e: {
    en: `## Comparing: like, as … as, different from, similar to, as if

### 1. gibi – like
*Kar **gibi** beyaz* – white as snow. Pronouns take the genitive: *ben**im** gibi, sen**in** gibi, on**un** gibi, biz**im** gibi* (but *Ali gibi*, *bu gibi*).
*Bizde de sizdeki **gibi** bayramda büyüklerin eli öpülür.* – With us, too, as with you, people kiss elders' hands at the holidays.
**-DIğI gibi** – as, the way: *Dediğin gibi* – as you said; *Bildiğiniz gibi* – as you know.

### 2. kadar – as … as
*O da sen**in kadar** uzun.* – He's as tall as you. Pronouns: genitive (*benim kadar*). Nouns: nominative (*Ankara kadar büyük değil*).

### 3. Difference and similarity
| form | meaning | example |
|---|---|---|
| **-DAn farklı** | different from | *Türk kahvaltısı bizimkinden çok farklı.* |
| **-A benzer** / **-A benzemek** | similar to / to resemble | *Boşnakça bazı kelimeler Türkçeye benzer.* *Annene çok benziyorsun.* |
| **ile aynı** | the same as | *Benim telefonum seninkiyle aynı.* |
| **-A göre** | compared to | *İstanbul'a göre Saraybosna çok sakin.* |

### 4. As if: -mIş gibi, sanki
**-mIş gibi** (+ *yapmak / davranmak / görünmek / gelmek*) = as if:
*Hiçbir şey ol**mamış gibi** davrandı.* – He behaved as if nothing had happened.
*Beni duy**mamış gibi** yaptı.* – She pretended not to have heard me.
*Yağmur yağ**acakmış gibi** görünüyor.* – It looks as if it's going to rain.
**sanki** often comes at the beginning to reinforce it: ***Sanki** yıllardır tanışıyor**muşuz gibi** konuştuk.*
With nouns/adjectives: *Sanki rüya gibi.* / *Hastaymış gibi görünüyorsun.*`,
    de: `## Vergleichen: wie, so … wie, anders als, ähnlich, als ob

1. **gibi** = wie: *kar gibi beyaz*; Pronomen im Genitiv: *benim gibi, senin gibi*. **-DIğI gibi** = wie (*dediğin gibi, bildiğiniz gibi*).
2. **kadar** = so … wie: *O da senin kadar uzun.*
3. **-DAn farklı** = anders als; **-A benzer / benzemek** = ähnlich / ähneln; **ile aynı** = gleich wie; **-A göre** = im Vergleich zu.
4. **-mIş gibi** = als ob (+ yapmak/davranmak/görünmek): *Hiçbir şey olmamış gibi davrandı.* *Beni duymamış gibi yaptı.* *Yağmur yağacakmış gibi görünüyor.* Oft mit **sanki** am Anfang.`,
    bs: `## Upoređivanje: kao, toliko … koliko, drugačiji od, sličan, kao da

1. **gibi** = kao: *kar gibi beyaz*; zamjenice u genitivu: *benim gibi, senin gibi*. **-DIğI gibi** = kako (*dediğin gibi, bildiğiniz gibi*).
2. **kadar** = koliko i: *O da senin kadar uzun.*
3. **-DAn farklı** = drugačiji od; **-A benzer / benzemek** = sličan / ličiti; **ile aynı** = isti kao; **-A göre** = u poređenju s.
4. **-mIş gibi** = kao da (+ yapmak/davranmak/görünmek): *Hiçbir şey olmamış gibi davrandı.* *Beni duymamış gibi yaptı.* *Yağmur yağacakmış gibi görünüyor.* Često sa **sanki** na početku.`,
  },
  rules: [
    ['gibi / kadar (pronouns in genitive) // gibi / kadar (Pronomen im Genitiv) // gibi / kadar (zamjenice u genitivu)', 'benim gibi, senin kadar, dediğin gibi', [
      ['Kardeşim de benim gibi çay sever.', 'My brother loves tea just like me. // Mein Bruder liebt Tee genau wie ich. // I brat voli čaj kao i ja.'],
      ['Bu şehir İstanbul kadar kalabalık değil.', 'This city isn\'t as crowded as Istanbul. // Diese Stadt ist nicht so voll wie Istanbul. // Ovaj grad nije toliko gužvovit kao Istanbul.'],
    ]],
    ['-DAn farklı / -A benzer / ile aynı', 'bizimkinden farklı, Türkçeye benzer, seninkiyle aynı', [
      ['Buradaki düğünler bizimkilerden biraz farklı.', 'Weddings here are a bit different from ours. // Hochzeiten hier sind etwas anders als unsere. // Vjenčanja ovdje su malo drugačija od naših.'],
    ]],
    ['-mIş gibi = as if // als ob // kao da', 'olmamış gibi, duymamış gibi, yağacakmış gibi', [
      ['Sanki yıllardır buradaymışım gibi hissediyorum.', 'I feel as if I\'d been here for years. // Ich fühle mich, als wäre ich seit Jahren hier. // Osjećam se kao da sam ovdje godinama.'],
    ]],
  ],
  mist: [
    ['Ben gibi', 'Benim gibi', 'Pronouns take the genitive before gibi/kadar. // Pronomen im Genitiv. // Zamjenice u genitivu.'],
    ['Bizim kültür sizinkinden benzer.', 'Bizim kültür sizinkine benzer.', 'benzer takes the dative (-A). // benzer mit Dativ. // benzer s dativom.'],
    ['Hiçbir şey olmadı gibi davrandı.', 'Hiçbir şey olmamış gibi davrandı.', '"as if" uses -mIş gibi. // „als ob“ = -mIş gibi. // „kao da“ = -mIş gibi.'],
  ],
  x: [
    Z('fill_blank', 'O da sen___ kadar uzun. · Türk kahvesi Boşnak kahvesine çok benz___. · Bu ev bizimki___ farklı.', ['in :: in,i,den', 'er :: er,iyor mu,erden', 'nden :: nden,ne,yle']),
    I('sentence_transformation', 'Use -mIş gibi: Hiçbir şey duymadı. (He pretended.) → Hiçbir şey … yaptı. // Mit -mIş gibi. // S -mIş gibi.', 'Hiçbir şey duymamış gibi yaptı.'),
    C('correct_sentence_selection', 'You look as if you\'re tired. // Du siehst aus, als wärst du müde. // Izgledaš kao da si umoran.', ['Yorgunmuş gibi görünüyorsun.', 'Yorgun oldu gibi görünüyorsun.', 'Yorgundan gibi görünüyorsun.'], 0),
    K('word_categorization', [['same / similar // gleich / ähnlich // isto / slično', ['benim gibi', 'ile aynı', 'Türkçeye benzer']], ['different // anders // drugačije', ['bizimkinden farklı', 'hiç benzemiyor']], ['as if // als ob // kao da', ['olmamış gibi', 'sanki rüya gibi']]]),
    O('word_ordering', 'Order: As you know, Bosnian has many Turkish words. // Ordne. // Poredaj.', 'Bildiğiniz gibi Boşnakçada çok Türkçe kelime var'),
  ],
  rel: 'comparative-superlative ki-conjunction discourse-connectors',
};
