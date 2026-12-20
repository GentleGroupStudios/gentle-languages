const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-impersonal-constructions', cat: 'style',
  title: 'Impersonal constructions in academic writing: man, Passiv, sich lassen, -bar, sein zu // Akademik yazıda kişisiz yapılar // Bezlične konstrukcije u akademskom pisanju',
  exp: {
    en: `Academic German traditionally avoids *ich* and focuses on the **process and the result** rather than the researcher. (Many disciplines now accept *wir* or even *ich* in moderation – check the conventions of your field.) There are several impersonal options, each with a slightly different nuance:

| Construction | Example | Nuance |
|---|---|---|
| **Passive** | *Die Daten **wurden** mit einem Fragebogen **erhoben**.* | neutral, standard for methods |
| **man** | *Hier **kann man** zwei Phasen **unterscheiden**.* | a little more informal; general statements |
| **sich lassen + infinitive** | *Zwei Phasen **lassen sich** unterscheiden.* | possibility, elegant |
| **-bar / -lich adjective** | *Die Phasen sind klar **unterscheidbar**.* | compact, property |
| **sein + zu + infinitive** | *Im Folgenden **ist zu klären**, ob …* | necessity or possibility |
| **es + passive** | ***Es wird gezeigt**, dass …* / ***Es wurde** untersucht, ob …* | announcing the content |
| **Text as subject** | ***Die vorliegende Arbeit untersucht** …* / ***Der Beitrag zeigt**, …* | very common in abstracts |

**Typical text phrases**
- Announcing: *Im Folgenden wird … dargestellt. / Zunächst ist zu klären, … / Anschließend wird gezeigt, …*
- Methods: *Es wurden 120 Personen befragt. / Die Auswertung erfolgte mithilfe von …*
- Results: *Es zeigt sich, dass … / Es lässt sich feststellen, dass …*

**Style tip**: Vary the constructions; a whole page of *wurde … wurde … wurde* is tiring. And don't let impersonality hide who is responsible: *Es wurden Fehler gemacht* is often criticised as evasive.`,
    tr: `Akademik Almanca geleneksel olarak *ich*'ten kaçınır ve araştırmacı yerine **sürece ve sonuca** odaklanır. (Birçok alanda artık ölçülü olarak *wir* ya da *ich* kabul ediliyor.) Seçenekler:

- **Edilgen**: *Die Daten wurden mit einem Fragebogen erhoben.* – yöntem için standart
- **man**: *Hier kann man zwei Phasen unterscheiden.* – biraz daha gündelik
- **sich lassen + mastar**: *Zwei Phasen lassen sich unterscheiden.* – olasılık, zarif
- **-bar sıfatı**: *Die Phasen sind klar unterscheidbar.* – kısa
- **sein + zu + mastar**: *Im Folgenden ist zu klären, ob …* – gereklilik
- **es + edilgen**: *Es wird gezeigt, dass …*
- **Metin özne olarak**: *Die vorliegende Arbeit untersucht …* – özetlerde çok yaygın

**Kalıplar**: *Im Folgenden wird … dargestellt. / Es wurden 120 Personen befragt. / Es zeigt sich, dass …*

**Üslup**: Yapıları çeşitlendirin. Kişisizlik sorumluluğu gizlememeli: *Es wurden Fehler gemacht* kaçamak bulunur.`,
    bs: `Akademski njemački tradicionalno izbjegava *ich* i fokusira se na **proces i rezultat**, a ne na istraživača. (Mnoge discipline danas umjereno prihvataju *wir* ili *ich*.) Opcije:

- **Pasiv**: *Die Daten wurden mit einem Fragebogen erhoben.* – standard za metode
- **man**: *Hier kann man zwei Phasen unterscheiden.* – malo neformalnije
- **sich lassen + infinitiv**: *Zwei Phasen lassen sich unterscheiden.* – mogućnost, elegantno
- **pridjev na -bar**: *Die Phasen sind klar unterscheidbar.* – sažeto
- **sein + zu + infinitiv**: *Im Folgenden ist zu klären, ob …* – nužnost
- **es + pasiv**: *Es wird gezeigt, dass …*
- **Tekst kao subjekt**: *Die vorliegende Arbeit untersucht …* – vrlo često u sažecima

**Fraze**: *Im Folgenden wird … dargestellt. / Es wurden 120 Personen befragt. / Es zeigt sich, dass …*

**Stil**: Varirajte konstrukcije. Bezličnost ne smije skrivati odgovornost: *Es wurden Fehler gemacht* često se kritikuje kao izbjegavanje.`,
  },
  rules: [
    ['The text can be the subject // Metin özne olabilir // Tekst može biti subjekt',
     'Instead of "Ich untersuche …": Die vorliegende Arbeit / Der Beitrag / Die Studie untersucht … // "Ich untersuche" yerine: Die vorliegende Arbeit untersucht … // Umjesto "Ich untersuche": Die vorliegende Arbeit untersucht …',
     [['Der Beitrag untersucht, wie sich Homeoffice auf die Arbeitszufriedenheit auswirkt.', 'The article examines how working from home affects job satisfaction. // Makale evden çalışmanın iş tatminini nasıl etkilediğini inceliyor. // Rad istražuje kako rad od kuće utiče na zadovoljstvo poslom.']]],
    ['Vary the constructions // Yapıları çeşitlendirin // Varirajte konstrukcije',
     'Passive for methods, sich lassen / -bar for possibilities, sein zu for tasks. // Yöntem için edilgen, olasılık için sich lassen / -bar, görev için sein zu. // Pasiv za metode, sich lassen / -bar za mogućnosti, sein zu za zadatke.',
     [['Es wurden 200 Fragebögen ausgewertet; dabei lassen sich drei Typen unterscheiden.', '200 questionnaires were evaluated; three types can be distinguished. // 200 anket değerlendirildi; üç tip ayırt edilebiliyor. // Analizirano je 200 upitnika; pritom se mogu razlikovati tri tipa.']]],
  ],
  mist: [
    ['Ich habe in dieser Arbeit 50 Personen gefragt.', 'Für die vorliegende Arbeit wurden 50 Personen befragt.', 'In traditional academic style the process, not the "I", is the focus. // Geleneksel akademik üslupta süreç ön plandadır. // U tradicionalnom akademskom stilu u fokusu je proces.'],
    ['Die Ergebnisse lassen sich gut vergleichbar.', 'Die Ergebnisse lassen sich gut vergleichen. / Die Ergebnisse sind gut vergleichbar.', 'Do not mix sich lassen and -bar. // sich lassen ile -bar karıştırılmaz. // Ne miješajte sich lassen i -bar.'],
  ],
  x: [
    I('sentence_transformation', 'Mit „sich lassen“: Man kann die Ergebnisse nicht verallgemeinern.', ['Die Ergebnisse lassen sich nicht verallgemeinern.']),
    I('sentence_transformation', 'Mit „-bar“: Man kann die Ergebnisse nicht verallgemeinern.', ['Die Ergebnisse sind nicht verallgemeinerbar.']),
    I('sentence_transformation', 'Unpersönlich mit Passiv: Wir haben die Daten im Jahr 2023 erhoben.', ['Die Daten wurden im Jahr 2023 erhoben.']),
    C('correct_sentence_selection', 'Welcher Satz ist typisch für einen Abstract?', ['Die vorliegende Studie untersucht den Einfluss von Lärm auf die Konzentration.', 'Ich wollte mal schauen, ob Lärm stört.', 'Lärm ist schlimm, finde ich.'], 0),
    Z('fill_blank', 'Im Folgenden ___ zu klären, welche Faktoren eine Rolle spielen.', [['ist', ['ist', 'wird', 'hat']]]),
  ],
  rel: ['de-g-passive-advanced', 'de-g-passive-alternatives', 'de-g-sich-lassen-reflexive', 'de-g-modal-passive-sein-zu', 'de-g-impersonal-es'],
},
];
