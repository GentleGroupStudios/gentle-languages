const { C, Z, I, K, O } = require('../h');
module.exports = {
  id: 'tr-g-temporal-clauses', level: 'B1', cat: 'subordinate-clauses',
  t: 'Time clauses: -DIğIndA, -DIğI sırada, -AnA kadar, -DIğIndAn beri, -DIkçA // Temporalsätze // Vremenske rečenice', tr: 'zaman bildiren yan cümleler',
  e: {
    en: `## Time clauses

All of these are built on participles (*-DIk / -(y)AcAk*) or the converb *-(y)A*, plus possessive and case endings or a postposition.

### When / while
| form | meaning | example |
|---|---|---|
| **-DIğIndA** | when (a specific moment) | *Eve gel**diğimde** kapı açıktı.* – When I came home, the door was open. |
| **-DIğI zaman** | when (also general) | *Yorgun ol**duğum zaman** müzik dinlerim.* – When I'm tired I listen to music. |
| **-DIğI sırada** | just as, while | *Karşıdan karşıya geç**tiğim sırada** bir araba geldi.* – Just as I was crossing, a car came. |
| **-(y)ken** (see B1) | while | *Yürürken telefonla konuşuyordu.* |
| **-(y)IncA** (see B1) | when, as soon as | *Polisi görünce kaçtı.* |

- -DIğIndA / -DIğI zaman take the **possessive** of the subject: *geldiğimde, geldiğinde, geldiğimizde, geldikleri zaman*.
- For the future use **-(y)AcAğI zaman**: *Geleceğin zaman haber ver.* (also: *Geldiğin zaman haber ver.*)

### Until / since / the more
| form | meaning | example |
|---|---|---|
| **-(y)AnA kadar** | until | *Polis gel**ene kadar** bekledik.* – We waited until the police came. |
| **-DIğIndAn beri** | since | *Buraya taşın**dığımdan beri** iki kez hırsız girdi.* – Since I moved here, burglars have broken in twice. |
| **-DIkçA** | the more …, whenever | *Düşün**dükçe** sinirleniyorum.* – The more I think about it, the angrier I get. |

- **-(y)AnA kadar** has no person ending: *sen gelene kadar, biz bitirene kadar*. Alternative: *-(y)IncAyA kadar* (*gelinceye kadar*).
- **-DIkçA**: *gittikçe* = increasingly; *oldukça* = quite (fixed).
- Nouns: *akşama kadar* (until evening), *sabahtan beri* (since the morning).`,
    de: `## Temporalsätze

- **-DIğIndA** = als (bestimmter Zeitpunkt): *Eve geldiğimde kapı açıktı.*
- **-DIğI zaman** = wenn/als (auch allgemein): *Yorgun olduğum zaman müzik dinlerim.*
- **-DIğI sırada** = gerade als: *Karşıya geçtiğim sırada bir araba geldi.*
- **-(y)AnA kadar** = bis: *Polis gelene kadar bekledik.* (keine Personalendung; auch *-(y)IncAyA kadar*)
- **-DIğIndAn beri** = seit: *Buraya taşındığımdan beri …*
- **-DIkçA** = je mehr / immer wenn: *Düşündükçe sinirleniyorum.*; *gittikçe* = zunehmend.

-DIğIndA, -DIğI zaman und -DIğIndAn beri tragen das Possessivsuffix des Subjekts (*geldiğimde, geldiğinde …*). Nomen: *akşama kadar, sabahtan beri*.`,
    bs: `## Vremenske rečenice

- **-DIğIndA** = kad (određeni trenutak): *Eve geldiğimde kapı açıktı.*
- **-DIğI zaman** = kad (i općenito): *Yorgun olduğum zaman müzik dinlerim.*
- **-DIğI sırada** = baš kad / dok: *Karşıya geçtiğim sırada bir araba geldi.*
- **-(y)AnA kadar** = dok ne / sve do: *Polis gelene kadar bekledik.* (bez ličnog nastavka; i *-(y)IncAyA kadar*)
- **-DIğIndAn beri** = otkako: *Buraya taşındığımdan beri …*
- **-DIkçA** = što više / kad god: *Düşündükçe sinirleniyorum.*; *gittikçe* = sve više.

-DIğIndA, -DIğI zaman i -DIğIndAn beri imaju posvojni nastavak subjekta (*geldiğimde, geldiğinde …*). Imenice: *akşama kadar, sabahtan beri*.`,
  },
  rules: [
    ['-DIğIndA / -DIğI zaman / -DIğI sırada = when, just as // als, gerade als // kad, baš kad', 'geldiğimde, olduğu zaman, geçtiğim sırada', [
      ['Polisi aradığımda saat on biri geçiyordu.', 'When I called the police it was past eleven. // Als ich die Polizei rief, war es nach elf. // Kad sam zvao policiju, bilo je prošlo jedanaest.'],
      ['Arabaya bindiğim sırada biri çantamı aldı.', 'Just as I was getting into the car, someone took my bag. // Gerade als ich einstieg, nahm jemand meine Tasche. // Baš kad sam ulazio u auto, neko mi je uzeo torbu.'],
    ]],
    ['-(y)AnA kadar = until // bis // dok ne', 'gelene kadar, bitirene kadar', [
      ['Ambulans gelene kadar yaralının yanında kaldım.', 'I stayed with the injured person until the ambulance came. // Ich blieb beim Verletzten, bis der Krankenwagen kam. // Ostao sam pored povrijeđenog dok nije došla hitna.'],
    ]],
    ['-DIğIndAn beri = since; -DIkçA = the more // seit; je mehr // otkako; što više', 'taşındığımdan beri, düşündükçe, gittikçe', [
      ['Kaza olduğundan beri araba kullanamıyorum.', 'Since the accident happened I can\'t drive. // Seit dem Unfall kann ich nicht Auto fahren. // Otkako se desila nesreća, ne mogu voziti.'],
      ['Hava gittikçe soğuyor.', 'It\'s getting colder and colder. // Es wird immer kälter. // Sve je hladnije.'],
    ]],
  ],
  mist: [
    ['Ben eve geldiğinde kapı açıktı.', 'Ben eve geldiğimde kapı açıktı.', 'Possessive must match the subject (ben → -m). // Possessiv passt zum Subjekt. // Posvojni nastavak prati subjekat.'],
    ['Polis gelmesine kadar bekledik.', 'Polis gelene kadar bekledik.', '"until" = -(y)AnA kadar. // „bis“ = -(y)AnA kadar. // „dok ne“ = -(y)AnA kadar.'],
    ['Taşındığımdan beri burada yaşadım.', 'Taşındığımdan beri burada yaşıyorum.', 'With beri use present (still true). // Mit beri Präsens. // S beri prezent.'],
  ],
  x: [
    Z('affix_exercise', 'Eve gel___ kapı açıktı. (ben) · Polis gel___ kadar bekledik. · Buraya taşın___ beri mutluyum. (ben)', ['diğimde :: diğimde,diğinde,ince', 'ene :: ene,diği,mesi', 'dığımdan :: dığımdan,dığımda,ana']),
    I('sentence_transformation', 'Combine with -DIğI sırada: Otobüsten iniyordum. Telefonum düştü. → … // Verbinde. // Spoji.', 'Otobüsten indiğim sırada telefonum düştü.'),
    C('correct_sentence_selection', 'We waited until the doctor came. // Wir warteten, bis der Arzt kam. // Čekali smo dok nije došao doktor.', ['Doktor gelene kadar bekledik.', 'Doktor geldiğinden beri bekledik.', 'Doktor geldikçe bekledik.'], 0),
    K('word_categorization', [['when // als // kad', ['geldiğimde', 'gördüğü zaman', 'çıktığım sırada']], ['until // bis // dok ne', ['gelene kadar', 'akşama kadar']], ['since // seit // otkako', ['taşındığımdan beri', 'sabahtan beri']], ['the more // je mehr // što više', ['düşündükçe', 'gittikçe']]]),
    O('word_ordering', 'Order: The more I read, the more I learn. // Ordne. // Poredaj.', 'Okudukça daha çok öğreniyorum'),
  ],
  rel: 'participle-dik converb-ken converb-ince before-after-clauses',
};
