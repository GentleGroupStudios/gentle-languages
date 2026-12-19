const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-necessity-past', level: 'B2', cat: 'modality',
  t: 'Necessity in the past: -mAlIydI, -mAsI gerekirdi / gerekiyordu, -mAk zorunda kaldı, mecbur kaldı // Notwendigkeit in der Vergangenheit // Nužnost u prošlosti', tr: 'geçmişte gereklilik',
  e: {
    en: `## "Should have", "had to", "was supposed to"

| form | meaning | did it happen? | example |
|---|---|---|---|
| **-mAlIydI** | should have | usually **no** (regret, criticism) | Daha erken yat**malıydım**. |
| **-mAmAlIydI** | shouldn't have | **yes** (and it was wrong) | O kadar ye**memeliydin**. |
| **-mAsI gerekirdi** | it would have been right | no (judgement) | Önceden haber ver**mesi gerekirdi**. |
| **-mAsI gerekiyordu** | was supposed to / was due | often no (a plan or rule) | Trenin dokuzda kalk**ması gerekiyordu**. |
| **-mAk zorunda kaldı** | had to | **yes** (external pressure) | Taksiye bin**mek zorunda kaldık**. |
| **-mAyA mecbur kaldı** | was forced to | yes | Evde kal**maya mecbur kaldım**. |
| **-mAk durumunda kaldı** | found themselves having to | yes (formal) | Şirket işçi çıkar**mak durumunda kaldı**. |
| **-mAsI gerekti** | it became necessary | yes | İlacı değiştir**mem gerekti**. |
| **-mAm lazımdı** | I needed to (colloquial) | often no | Ona söyle**mem lazımdı**. |

### Person
- -mAlIydI takes personal endings: *gitmeliydim, gitmeliydin, gitmeliydik…*
- with *gerek-*: the person is on -mA: *gitme**m** gerekirdi, gitme**miz** gerekiyordu*.

### Softening criticism
*Belki biraz daha erken çıkmalıydık.* · *Bence önceden sormanız gerekirdi.* · *Keşke daha önce gitseydin.*

### Combining with unreal conditionals
*Daha önce doktora gitmeliydim; gitseydim ameliyat olmak zorunda kalmazdım.*`,
    de: `## „hätte … sollen“, „musste“, „sollte eigentlich“

- **-mAlIydI** – hätte sollen (meist nicht geschehen): *Daha erken yatmalıydım.*
- **-mAmAlIydI** – hätte nicht sollen (ist geschehen): *O kadar yememeliydin.*
- **-mAsI gerekirdi** – wäre richtig gewesen (Urteil).
- **-mAsI gerekiyordu** – war vorgesehen/fällig: *Trenin dokuzda kalkması gerekiyordu.*
- **-mAk zorunda kaldı** – musste (geschah): *Taksiye binmek zorunda kaldık.*
- **-mAyA mecbur kaldı** – war gezwungen; **-mAk durumunda kaldı** – förmlich.
- **-mAsI gerekti** – wurde nötig; **-mAm lazımdı** – umgangssprachlich.
- Person: *gitmeliydim* aber *gitmem gerekirdi*.
- Kombination: *Doktora gitmeliydim; gitseydim ameliyat olmak zorunda kalmazdım.*`,
    bs: `## „trebao sam“, „morao sam“, „trebalo je da“

- **-mAlIydI** – trebao sam (obično se nije desilo): *Daha erken yatmalıydım.*
- **-mAmAlIydI** – nisam trebao (desilo se): *O kadar yememeliydin.*
- **-mAsI gerekirdi** – bilo bi ispravno (sud).
- **-mAsI gerekiyordu** – bilo je predviđeno: *Trenin dokuzda kalkması gerekiyordu.*
- **-mAk zorunda kaldı** – morao je (desilo se): *Taksiye binmek zorunda kaldık.*
- **-mAyA mecbur kaldı** – bio je primoran; **-mAk durumunda kaldı** – formalno.
- **-mAsI gerekti** – postalo je potrebno; **-mAm lazımdı** – kolokvijalno.
- Lice: *gitmeliydim*, ali *gitmem gerekirdi*.
- Kombinacija: *Doktora gitmeliydim; gitseydim ameliyat olmak zorunda kalmazdım.*`,
  },
  rules: [
    ['Regret / criticism: -mAlIydI, -mAmAlIydI // Bedauern / Kritik // Žaljenje / kritika', 'gitmeliydim · söylememeliydin', [
      ['Ona gerçeği söylemeliydim.', 'I should have told her the truth. // Ich hätte ihr die Wahrheit sagen sollen. // Trebao sam joj reći istinu.'],
    ]],
    ['Plan or rule: -mAsI gerekiyordu // Plan, Regel // Plan, pravilo', 'bitmesi gerekiyordu', [
      ['Paketin dün gelmesi gerekiyordu.', 'The parcel was supposed to arrive yesterday. // Das Paket hätte gestern kommen sollen. // Paket je trebao stići jučer.'],
    ]],
    ['It happened: -mAk zorunda kaldı, mecbur kaldı // Es geschah // Desilo se', 'beklemek zorunda kaldık · dönmeye mecbur kaldı', [
      ['Uçak iptal olunca otelde kalmak zorunda kaldık.', 'When the flight was cancelled we had to stay at a hotel. // Als der Flug ausfiel, mussten wir im Hotel bleiben. // Kad je let otkazan, morali smo ostati u hotelu.'],
    ]],
  ],
  mist: [
    ['Gitmeliydim gerekirdi.', 'Gitmeliydim. / Gitmem gerekirdi.', 'Use one form, not both. // Nur eine Form. // Samo jedan oblik.'],
    ['Gitmem gerekirdim.', 'Gitmem gerekirdi.', 'The person ending goes on -mA, not on gerek-. // Person an -mA. // Lice na -mA.'],
    ['Taksiye binmeliydim. (meant: I had to and did)', 'Taksiye binmek zorunda kaldım.', '-mAlIydI implies it did not happen. // -mAlIydI = nicht geschehen. // -mAlIydI = nije se desilo.'],
  ],
  x: [
    C('correct_sentence_selection', 'Which means "We had to wait (and we did)"? // „Wir mussten warten“? // „Morali smo čekati“?', ['Beklemek zorunda kaldık.', 'Beklemeliydik.', 'Beklememiz gerekirdi.'], 0),
    Z('affix_exercise', 'Sana daha önce söyle___. (I should have) · Toplantının saat üçte başla___ gerekiyordu.', ['meliydim :: meliydim,meliyim,mem gerekir', 'ması :: ması,dı,yacak']),
    I('sentence_transformation', 'Criticise politely with -mAsI gerekirdi: Haber vermedin. → Bence … // Höfliche Kritik. // Pristojna kritika.', 'Bence haber vermen gerekirdi.|Bence önceden haber vermen gerekirdi.'),
    M('word_matching', [['-mAlIydI', 'should have // hätte sollen // trebao je'], ['-mAk zorunda kaldı', 'had to // musste // morao je'], ['-mAsI gerekiyordu', 'was supposed to // sollte eigentlich // trebalo je (po planu)'], ['-mAmAlIydI', 'shouldn\'t have // hätte nicht sollen // nije trebao']]),
  ],
  rel: 'necessitative-meli zorunda-obligation mesi-gerek irrealis-conditional wish-keske',
};
