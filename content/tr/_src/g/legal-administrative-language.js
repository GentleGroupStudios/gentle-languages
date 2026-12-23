const { C, Z, I, K, M } = require('../h');
module.exports = {
  id: 'tr-g-legal-administrative-language', level: 'C1', cat: 'register',
  t: 'Legal and administrative Turkish // Juristisches und Verwaltungstürkisch // Pravni i administrativni turski', tr: 'Hukuk ve resmî yazışma dili',
  e: {
    en: `## Conditions and cases
| structure | meaning | example |
|---|---|---|
| **-mAk kaydıyla** | provided that | *Süresi içinde başvurmak kaydıyla …* |
| **-mAk şartıyla** | on condition that | *Kira bedelini ödemek şartıyla …* |
| **-DIğI takdirde** | in the event that | *Ödeme yapılmadığı takdirde sözleşme feshedilir.* |
| **-mAsI hâlinde / durumunda** | in case of | *Belgenin eksik olması hâlinde …* |
| **aksi takdirde** | otherwise | *Aksi takdirde başvurunuz reddedilecektir.* |
| **-mAk üzere** | for the purpose of / on the understanding that | *Bir yıl süreyle geçerli olmak üzere …* |
| **… hükümleri saklıdır / saklı kalmak üzere** | without prejudice to | *Kanunun 5. maddesi hükümleri saklıdır.* |

## Typical verb forms in legal texts
- General rule, aorist / -DIr: *Herkes, eğitim hakkına **sahiptir**.*
- Impossibility: ***Kimse** … **zorlanamaz.*** (-(y)AmAz)
- Passive + aorist: *Bu hak ancak kanunla **sınırlanabilir**.* *Usul ve esaslar yönetmelikle **düzenlenir**.*
- Obligation: *-mAk zorundadır / -mAsI gerekir / -mAlIdIr*.

## Text deixis
*işbu sözleşme* (this present contract), *mezkûr / söz konusu / anılan* (the said), *yukarıda belirtilen*, *ilgi (a) yazı* (the letter referenced as (a)).

## Official letters (resmî yazı)
- Address: *… Müdürlüğüne* / *… Valiliğine* / *Sayın …*
- Reference: *İlgi: 12.03.20.. tarihli ve … sayılı yazınız.*
- Closing to a higher authority: ***Gereğini arz ederim.*** / ***Bilgilerinize arz ederim.***
- Closing to an equal or lower authority: ***Gereğini rica ederim.*** / ***Bilgilerinize rica ederim.***
- Citizen petition: *… gereğinin yapılmasını saygılarımla arz ederim.*
- Attachments: *Ek: 1) Kimlik fotokopisi 2) …*`,
    de: `## Bedingungen und Fälle
- **-mAk kaydıyla / şartıyla** – vorausgesetzt, dass
- **-DIğI takdirde** – im Falle, dass: *Ödeme yapılmadığı takdirde sözleşme feshedilir.*
- **-mAsI hâlinde / durumunda** – im Fall von
- **aksi takdirde** – andernfalls
- **-mAk üzere** – zum Zweck / mit der Maßgabe
- **… hükümleri saklıdır** – unbeschadet

## Verbformen
Aorist/-DIr für Regeln (*Herkes … sahiptir*), Unmöglichkeit (*Kimse … zorlanamaz*), Passiv (*kanunla sınırlanabilir, yönetmelikle düzenlenir*).

## Textverweise
*işbu* (vorliegend), *mezkûr / söz konusu / anılan* (besagt), *ilgi (a) yazı*.

## Amtsbriefe
Anrede *… Müdürlüğüne*; Bezug *İlgi: …*; Schluss an Höhere *Gereğini arz ederim*, an Gleich-/Niedrigere *Gereğini rica ederim*; Anlagen *Ek: …*`,
    bs: `## Uslovi i slučajevi
- **-mAk kaydıyla / şartıyla** – pod uslovom da
- **-DIğI takdirde** – u slučaju da: *Ödeme yapılmadığı takdirde sözleşme feshedilir.*
- **-mAsI hâlinde / durumunda** – u slučaju
- **aksi takdirde** – u suprotnom
- **-mAk üzere** – s ciljem / uz uslov
- **… hükümleri saklıdır** – ne dovodeći u pitanje

## Glagolski oblici
Aorist/-DIr za pravila (*Herkes … sahiptir*), nemogućnost (*Kimse … zorlanamaz*), pasiv (*kanunla sınırlanabilir, yönetmelikle düzenlenir*).

## Upućivanje u tekstu
*işbu* (ovaj), *mezkûr / söz konusu / anılan* (navedeni), *ilgi (a) yazı*.

## Službeni dopisi
Obraćanje *… Müdürlüğüne*; veza *İlgi: …*; završetak višem organu *Gereğini arz ederim*, jednakom/nižem *Gereğini rica ederim*; prilozi *Ek: …*`,
  },
  rules: [
    ['Condition // Bedingung // Uslov', '-mAk kaydıyla / -DIğI takdirde', [
      ['Kira bedeli zamanında ödenmediği takdirde sözleşme feshedilebilir.', 'If the rent is not paid on time, the contract may be terminated. // Wird die Miete nicht gezahlt, kann gekündigt werden. // Ako se kirija ne plati na vrijeme, ugovor se može raskinuti.'],
    ]],
    ['Legal rule // Rechtsregel // Pravno pravilo', 'Herkes … -DIr / Kimse … -(y)AmAz', [
      ['Kimse, inançlarını açıklamaya zorlanamaz.', 'No one may be compelled to disclose their beliefs. // Niemand darf gezwungen werden … // Niko se ne može prisiliti da otkrije svoja uvjerenja.'],
    ]],
    ['Official closing // Amtlicher Schluss // Službeni završetak', 'Gereğini arz/rica ederim.', [
      ['Gereğinin yapılmasını saygılarımla arz ederim.', 'I respectfully request that the necessary action be taken. // Ich bitte höflich um Erledigung. // S poštovanjem molim da se poduzme potrebno.'],
    ]],
  ],
  mist: [
    ['(petition to a ministry) Gereğini rica ederim.', 'Gereğini arz ederim.', 'To a higher authority use arz; rica is for equal or lower ranks. // An Höhere: arz. // Višem organu: arz.'],
    ['Ödeme yapmadığı takdirde kaydıyla sözleşme feshedilir.', 'Ödeme yapılmadığı takdirde sözleşme feshedilir.', 'Don\'t stack two condition markers. // Nicht zwei Bedingungen stapeln. // Ne gomilati dva uslova.'],
  ],
  x: [
    Z('fill_blank', 'Belgeler eksik olduğu ___ başvurunuz işleme alınmayacaktır. · Süresi içinde itiraz etmek ___ karar kesinleşmez.', ['takdirde :: takdirde,kaydıyla,üzere', 'kaydıyla :: kaydıyla,takdirde,hâlinde']),
    I('sentence_transformation', 'Make it a legal rule: Hiç kimseyi düşüncelerini söylemeye zorlayamazsınız. → Kimse, düşüncelerini açıklamaya … // Rechtsregel. // Pravno pravilo.', 'zorlanamaz|zorlanamaz.'),
    C('appropriate_response', 'You write a petition to a governor\'s office. Which closing? // Petition an das Gouverneursamt. // Molba kabinetu guvernera.', ['Gereğinin yapılmasını saygılarımla arz ederim.', 'Görüşmek üzere!', 'Gereğini rica ederim, kolay gelsin.'], 0),
    M('word_matching', [['işbu', 'bu (resmî)'], ['mezkûr', 'adı geçen'], ['aksi takdirde', 'yoksa'], ['saklıdır', 'geçerliliğini korur']]),
    K('word_categorization', [['condition // Bedingung // uslov', ['-mAk kaydıyla', '-DIğI takdirde', '-mAsI hâlinde']], ['text reference // Textverweis // upućivanje', ['işbu', 'mezkûr', 'söz konusu']]]),
  ],
  rel: 'academic-nominalization mektedir-formal conditional-formal register-variation passive-voice',
};
