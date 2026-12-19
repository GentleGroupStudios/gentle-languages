const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-pluperfect-misti', level: 'B1', cat: 'verbs',
  t: 'The pluperfect -mIştI: çalışmıştım, görmüştük // Das Plusquamperfekt -mIştI: çalışmıştım, görmüştük // Pluskvamperfekat -mIştI: çalışmıştım, görmüştük', tr: 'Miş\'li geçmiş zamanın hikâyesi (-mIştI)',
  e: {
    en: `## -mIştI: "had done"

**-mIş + -DI** (the past copula) gives the pluperfect: an action that was completed **before another point in the past**.

| | çalışmak | görmek |
|---|---|---|
| ben | çalış**mıştım** | gör**müştüm** |
| sen | çalış**mıştın** | gör**müştün** |
| o | çalış**mıştı** | gör**müştü** |
| biz | çalış**mıştık** | gör**müştük** |
| siz | çalış**mıştınız** | gör**müştünüz** |
| onlar | çalış**mışlardı** / çalış**mıştı** | gör**müşlerdi** |

- *Türkiye'ye gelmeden önce bir bankada **çalışmıştım**.* – Before I came to Türkiye, I had worked at a bank.
- *İstasyona vardığımızda tren **kalkmıştı**.* – When we reached the station, the train had (already) left.

### Negative and question
*çalışmamıştım* (I hadn't worked), *görmüş müydün?* (had you seen?)

### Other uses
1. **Distant past, finished story:** in CVs and life stories -mIştI often marks an earlier stage: *2015'te Mostar'da bir otelde çalışmıştım, sonra Saraybosna'ya taşındım.*
2. **Forgetting / remembering:** *Adını unutmuştum.* – I had forgotten (= I've forgotten) his name.
3. **Polite softening:** *Size bir şey sormak istemiştim.* – I wanted to ask you something.

### -DI or -mIştI?
-DI simply tells events in order. -mIştI looks back from a past moment to something **even earlier**. Compare: *Eve geldim, yemek yedim* (I came home and ate) vs. *Eve geldiğimde yemek yemiştim* (when I came home, I had already eaten).`,
    de: `## -mIştI: „hatte getan“

**-mIş + -DI** ergibt das Plusquamperfekt: eine Handlung, die **vor einem anderen Zeitpunkt in der Vergangenheit** abgeschlossen war.

| | çalışmak | görmek |
|---|---|---|
| ben | çalışmıştım | görmüştüm |
| sen | çalışmıştın | görmüştün |
| o | çalışmıştı | görmüştü |
| biz | çalışmıştık | görmüştük |
| siz | çalışmıştınız | görmüştünüz |
| onlar | çalışmışlardı | görmüşlerdi |

- *Türkiye'ye gelmeden önce bir bankada çalışmıştım.* – Bevor ich in die Türkei kam, hatte ich in einer Bank gearbeitet.
- *İstasyona vardığımızda tren kalkmıştı.* – Als wir am Bahnhof ankamen, war der Zug schon abgefahren.

### Weitere Verwendungen
1. Abgeschlossene, weiter zurückliegende Lebensphasen (Lebenslauf).
2. *Adını unutmuştum.* – Ich hatte seinen Namen vergessen.
3. Höflich: *Size bir şey sormak istemiştim.* – Ich wollte Sie etwas fragen.

### -DI oder -mIştI?
-DI erzählt Ereignisse nacheinander; -mIştI blickt von einem Punkt in der Vergangenheit auf etwas **noch Früheres** zurück.`,
    bs: `## -mIştI: „bio sam uradio“

**-mIş + -DI** daje pluskvamperfekat: radnju završenu **prije neke druge tačke u prošlosti**.

| | çalışmak | görmek |
|---|---|---|
| ben | çalışmıştım | görmüştüm |
| sen | çalışmıştın | görmüştün |
| o | çalışmıştı | görmüştü |
| biz | çalışmıştık | görmüştük |
| siz | çalışmıştınız | görmüştünüz |
| onlar | çalışmışlardı | görmüşlerdi |

- *Türkiye'ye gelmeden önce bir bankada çalışmıştım.* – Prije nego što sam došao u Tursku, bio sam radio u banci.
- *İstasyona vardığımızda tren kalkmıştı.* – Kad smo stigli na stanicu, voz je već bio otišao.

U bosanskom se pluskvamperfekat (*bio sam radio*) rijetko koristi; često ga zamjenjuje perfekat s *već*. U turskom je -mIştI sasvim običan.

### Druge upotrebe
1. Završene, davnije životne faze (biografija).
2. *Adını unutmuştum.* – Zaboravio sam mu ime.
3. Ljubazno: *Size bir şey sormak istemiştim.* – Htio sam vas nešto pitati.

### -DI ili -mIştI?
-DI priča događaje redom; -mIştI gleda iz jedne tačke u prošlosti na nešto **još ranije**.`,
  },
  rules: [
    ['-mIş + -DI + person', 'Four-way harmony in both parts: -mıştı, -mişti, -muştu, -müştü. // Vierfache Harmonie in beiden Teilen. // Četverostruka harmonija u oba dijela.', [
      ['Film başladığında biz daha gelmemiştik.', 'When the film started, we hadn\'t arrived yet. // Als der Film anfing, waren wir noch nicht da. // Kad je film počeo, mi još nismo bili stigli.'],
      ['O yıl ilk kez yurt dışına çıkmıştım.', 'That year I had gone abroad for the first time. // In jenem Jahr war ich zum ersten Mal im Ausland gewesen. // Te godine sam prvi put bio otišao u inostranstvo.'],
    ]],
    ['Before another past event // Vor einem anderen vergangenen Ereignis // Prije drugog prošlog događaja', 'Often with -DIğIndA, -mAdAn önce, zaten, çoktan, daha. // Oft mit -DIğIndA, -mAdAn önce, zaten, çoktan, daha. // Često s -DIğIndA, -mAdAn önce, zaten, çoktan, daha.', [
      ['Ben aradığımda o çoktan çıkmıştı.', 'When I called, she had already left. // Als ich anrief, war sie schon gegangen. // Kad sam nazvao, ona je već bila otišla.'],
    ]],
    ['Politeness and forgetting // Höflichkeit und Vergessen // Ljubaznost i zaboravljanje', 'istemiştim, unutmuştum, duymuştum = softer than -DI. // istemiştim, unutmuştum, duymuştum = weicher als -DI. // istemiştim, unutmuştum, duymuştum = blaže od -DI.', [
      ['Sizinle görüşmek istemiştim.', 'I wanted to speak with you. // Ich wollte mit Ihnen sprechen. // Htio sam razgovarati s vama.'],
    ]],
  ],
  mist: [
    ['Çalışmıştıım.', 'Çalışmıştım.', 'Personal ending is -m, -n, -k after -DI. // Nach -DI: -m, -n, -k. // Nakon -DI: -m, -n, -k.'],
    ['Geldiğimde o çıktı. (meaning "had left")', 'Geldiğimde o çıkmıştı.', 'For an earlier action use -mIştI. // Für die frühere Handlung -mIştI. // Za raniju radnju -mIştI.'],
    ['Görmüştım.', 'Görmüştüm.', 'Harmony: gör → -müştü. // Harmonie: gör → -müştü. // Harmonija: gör → -müştü.'],
  ],
  x: [
    Z('affix_exercise', 'Ben o filmi daha önce gör___. · Biz İzmir\'de otur___. · Sen ona söyle___ mi?', ['müştüm :: müştüm,mıştım,dum', 'muştuk :: muştuk,mıştık,duk', 'miş miydin :: miş miydin,mişti mi,dın']),
    C('tense_selection', 'İstasyona vardığımızda tren ___. // Als wir ankamen, war der Zug schon weg. // Kad smo stigli, voz je već otišao.', ['kalkmıştı', 'kalkacak', 'kalkıyor'], 0),
    I('sentence_transformation', 'Pluperfect: Raporu bitirdim. → Toplantıdan önce raporu … // Ins Plusquamperfekt. // U pluskvamperfekat.', 'Toplantıdan önce raporu bitirmiştim.'),
    M('word_matching', [['gelmiştim', 'I had come // ich war gekommen // bio sam došao'], ['görmemiştik', 'we hadn\'t seen // wir hatten nicht gesehen // nismo bili vidjeli'], ['okumuş muydun?', 'had you read? // hattest du gelesen? // jesi li bio pročitao?']]),
  ],
  rel: 'past-tense-di evidential-past-mis past-copula',
};
