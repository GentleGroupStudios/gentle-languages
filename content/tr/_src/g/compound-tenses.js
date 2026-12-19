const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-compound-tenses', level: 'B2', cat: 'tense',
  t: 'Compound tenses: -IyordU, -mIştI, -AcAktI, -ArdI and their -mIş / -sA forms // Zusammengesetzte Zeiten // Složena vremena', tr: 'birleşik zamanlar',
  e: {
    en: `## Building compound tenses

A Turkish compound tense = **tense / aspect stem** + **-(y)DI**, **-(y)mIş** or **-(y)sA**. The personal ending comes **last**.

| stem | + -DI (past, witnessed) | + -mIş (reported / inferred) | + -sA (conditional) |
|---|---|---|---|
| -Iyor | geliyordu – was coming | geliyormuş – was coming (they say) | geliyorsa – if he is coming |
| -mIş | gelmişti – had come | gelmişmiş – had come, apparently (colloquial) | gelmişse – if he has come |
| -AcAk | gelecekti – was going to come | gelecekmiş – was going to come, reportedly | gelecekse – if he is going to come |
| -Ar / -Ir | gelirdi – used to / would come | gelirmiş – used to come (I heard) | gelirse – if he comes |
| -mAlI | gelmeliydi – should have come | gelmeliymiş – should have come, they say | – |

### Persons
geliyor**dum**, geliyor**dun**, geliyor**du**, geliyor**duk**, geliyor**dunuz**, geliyor**lardı** (or geliyor**du**lar).
Reported: geliyormuş**um**, geliyormuş**sun**, geliyormuş, geliyormuş**uz**…

### In a story
- **-DI**: main events (*kapıyı açtı*);
- **-IyordU**: background (*yağmur yağıyordu*);
- **-mIştI**: an event before the story time (*herkes çoktan gitmişti*);
- **-AcAktI**: a plan seen from the past, often not realised (*dönecektik ama…*);
- **-ArdI**: past habits (*her yaz köye giderdik*).
- If you didn't witness it (family stories, history you heard): **-mIş** forms – *gelmiş, geliyormuş, gelecekmiş, gelirmiş*.

### -AcAktI also means "almost"
*Az kalsın düşecektim.* – I almost fell.`,
    de: `## Zusammengesetzte Zeiten bilden

Tempusstamm + **-(y)DI**, **-(y)mIş** oder **-(y)sA**; die Personalendung kommt zuletzt.

- **geliyordu** – kam gerade (Hintergrund); **geliyormuş** – kam angeblich
- **gelmişti** – war gekommen (Plusquamperfekt); *gelmişmiş* – umgangssprachlich berichtet
- **gelecekti** – wollte/sollte kommen (oft nicht geschehen); **gelecekmiş** – wollte angeblich kommen
- **gelirdi** – kam früher immer / würde kommen; **gelirmiş** – kam angeblich immer
- **gelmeliydi** – hätte kommen sollen
- -sA-Formen: *geliyorsa, gelmişse, gelecekse*.

In Erzählungen: -DI = Handlung, -IyordU = Hintergrund, -mIştI = Vorvergangenheit, -AcAktI = Plan, -ArdI = Gewohnheit; nicht selbst Erlebtes mit -mIş. *Az kalsın düşecektim* – Ich wäre fast gefallen.`,
    bs: `## Građenje složenih vremena

Osnova vremena + **-(y)DI**, **-(y)mIş** ili **-(y)sA**; lični nastavak dolazi na kraj.

- **geliyordu** – dolazio je (pozadina); **geliyormuş** – navodno je dolazio
- **gelmişti** – bio je došao (pluskvamperfekt); *gelmişmiş* – kolokvijalno prepričano
- **gelecekti** – trebao je doći (često se nije desilo); **gelecekmiş** – navodno je trebao doći
- **gelirdi** – dolazio je (navika) / došao bi; **gelirmiş** – navodno je dolazio
- **gelmeliydi** – trebao je doći
- -sA oblici: *geliyorsa, gelmişse, gelecekse*.

U priči: -DI = radnja, -IyordU = pozadina, -mIştI = ranija prošlost, -AcAktI = plan, -ArdI = navika; ono čemu nisi svjedočio s -mIş. *Az kalsın düşecektim* – Zamalo sam pao.`,
  },
  rules: [
    ['Past + -DI: background, earlier past, plans, habits // Hintergrund, Vorvergangenheit, Pläne, Gewohnheiten // Pozadina, ranija prošlost, planovi, navike', 'geliyordu · gelmişti · gelecekti · gelirdi', [
      ['Eve geldiğimde herkes uyuyordu.', 'When I came home everyone was sleeping. // Als ich heimkam, schliefen alle. // Kad sam došao kući, svi su spavali.'],
      ['Yazları dedemin bahçesinde oynardık.', 'In summer we used to play in my grandfather\'s garden. // Im Sommer spielten wir immer in Großvaters Garten. // Ljeti smo se igrali u djedovoj bašti.'],
    ]],
    ['Reported versions with -mIş // Berichtete Formen // Prepričani oblici', 'geliyormuş · gelecekmiş · gelirmiş', [
      ['Büyükannem gençken terzilik yaparmış.', 'My grandmother used to work as a seamstress when she was young (I\'m told). // Meine Oma war angeblich Schneiderin. // Moja nana je navodno u mladosti šila.'],
    ]],
    ['"Almost": az kalsın … -AcAktI // „Fast“ // „Zamalo“', 'az kalsın kaçıracaktım', [
      ['Az kalsın treni kaçıracaktık.', 'We almost missed the train. // Fast hätten wir den Zug verpasst. // Zamalo smo propustili voz.'],
    ]],
  ],
  mist: [
    ['Geliyorumdu.', 'Geliyordum.', 'Personal ending after -DI. // Personalendung nach -DI. // Lični nastavak iza -DI.'],
    ['Gidecekmiştik.', 'Gidecektik. / Gidecekmişiz.', 'Use -DI or -mIş, not both. // -DI oder -mIş. // -DI ili -mIş, ne oboje.'],
    ['Dün çok yorulmuştum, sonra uyudum. (no earlier reference point)', 'Dün çok yoruldum, sonra uyudum.', '-mIştI needs a later reference point. // -mIştI braucht einen späteren Bezugspunkt. // -mIştI traži kasniju referentnu tačku.'],
  ],
  x: [
    M('word_matching', [['gelmişti', 'had come // war gekommen // bio je došao'], ['gelirdi', 'used to come // kam immer // dolazio je'], ['gelecekmiş', 'was going to come (reportedly) // wollte angeblich kommen // navodno je trebao doći'], ['geliyordu', 'was coming // kam gerade // dolazio je']]),
    Z('verb_conjugation', 'Biz vardığımızda konser çoktan (başlamak) ___. · Çocukken her yaz köye (gitmek) ___ (we).', ['başlamıştı :: başlamıştı,başlıyordu,başlayacaktı', 'giderdik :: giderdik,gitmiştik,gidecektik']),
    C('correct_sentence_selection', 'Which means "I almost fell"? // „Ich wäre fast gefallen“? // „Zamalo sam pao“?', ['Az kalsın düşecektim.', 'Az kalsın düşüyordum.', 'Az kalsın düşerdim.'], 0),
    I('sentence_transformation', 'Hearsay: Dedem çok güzel ney çalardı. → Dedem … // Hörensagen. // Prepričano.', 'Dedem çok güzel ney çalarmış.'),
  ],
  rel: 'pluperfect-misti past-continuous past-habitual-irdi future-in-past evidential-past-mis mis-reporting',
};
