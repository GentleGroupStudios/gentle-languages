const { C, Z, I, O, M, K } = require('../../h');

const t3 = (s) => `${s} // ${s} // ${s}`;

module.exports = [
{
  id: 'de-g-correlates-darauf-dass', cat: 'subordinate-clauses',
  title: 'Correlates: darauf, dass … / davon, … zu // Bağlantı sözcükleri: darauf, dass … / davon, … zu // Korelati: darauf, dass … / davon, … zu',
  exp: {
    en: `Many verbs, adjectives and nouns take a **fixed preposition**: *achten **auf**, träumen **von**, sich freuen **über**, stolz **auf**, die Angst **vor***. If the object is a whole **clause** (dass-clause, infinitive clause, indirect question), German uses a **correlate**: **da(r) + preposition** in the main clause.

*Ich achte **auf** die Quelle.* → *Ich achte **darauf**, **dass** die Quelle seriös ist.*
*Sie träumt **von** einem Job bei der Zeitung.* → *Sie träumt **davon**, Journalistin **zu** werden.*
*Es kommt **darauf** an, **wer** die Nachricht verbreitet.*

**Form:** *da-* + preposition; *dar-* before a vowel: *dafür, damit, davon, dazu* – *darauf, darüber, daran, darum*.

**Obligatory or optional?**
- With many verbs the correlate is **obligatory**: *sich verlassen darauf, es kommt darauf an, bestehen darauf, hinweisen darauf, beitragen dazu*.
- With others it is **optional**: *Ich freue mich (darüber), dass du kommst.* / *Er hat (davor) Angst, sich zu blamieren.*

**Position:** the correlate usually stands in the middle field or at the end of the main clause; the dass/zu-clause follows.
*Wir sollten **uns darauf** einigen, **dass** …* · ***Darauf**, dass …, haben wir lange gewartet.* (emphasis)

**Same subject → infinitive clause; different subjects → dass-clause:**
*Ich bestehe darauf, **die Quelle zu sehen**.* ↔ *Ich bestehe darauf, **dass du die Quelle nennst**.*

**Questions:** for things → *wo(r) + preposition*: ***Worauf** achtest du?* – ***Darauf**, dass …*`,
    tr: `Birçok fiil, sıfat ve isim **sabit bir edat** alır: *achten **auf**, träumen **von**, sich freuen **über***. Nesne bütün bir **yan cümleyse** (dass, mastar, dolaylı soru), ana cümlede bir **bağlantı sözcüğü** kullanılır: **da(r) + edat**.

*Ich achte **auf** die Quelle.* → *Ich achte **darauf**, **dass** die Quelle seriös ist.* — Kaynağın güvenilir olmasına dikkat ediyorum.
*Sie träumt **davon**, Journalistin **zu** werden.* — Gazeteci olmayı hayal ediyor.
*Es kommt **darauf** an, **wer** die Nachricht verbreitet.* — Haberi kimin yaydığına bağlı.

**Biçim:** *da-* + edat; ünlüden önce *dar-*: *dafür, davon, dazu – darauf, darüber, daran*.

**Zorunlu mu, isteğe bağlı mı?**
- Birçok fiilde **zorunlu**: *sich verlassen darauf, es kommt darauf an, bestehen darauf, hinweisen darauf*.
- Bazılarında **isteğe bağlı**: *Ich freue mich (darüber), dass du kommst.*

**Aynı özne → mastar cümlesi; farklı özne → dass:**
*Ich bestehe darauf, **die Quelle zu sehen**.* ↔ *Ich bestehe darauf, **dass du die Quelle nennst**.*

**Soru:** nesneler için *wo(r) + edat*: ***Worauf** achtest du?* Türkçede bu yapılar çoğu zaman *-mesine, -meyi* gibi eklerle karşılanır.`,
    bs: `Mnogi glagoli, pridjevi i imenice imaju **stalni prijedlog**: *achten **auf**, träumen **von**, sich freuen **über***. Ako je objekat cijela **rečenica** (dass, infinitivna, zavisno pitanje), u glavnoj rečenici stoji **korelat**: **da(r) + prijedlog**.

*Ich achte **auf** die Quelle.* → *Ich achte **darauf**, **dass** die Quelle seriös ist.* — Pazim na to da izvor bude ozbiljan.
*Sie träumt **davon**, Journalistin **zu** werden.* — Sanja o tome da postane novinarka.
*Es kommt **darauf** an, **wer** die Nachricht verbreitet.* — Zavisi od toga ko širi vijest.

**Oblik:** *da-* + prijedlog; ispred samoglasnika *dar-*: *dafür, davon, dazu – darauf, darüber, daran*.

**Obavezno ili neobavezno?**
- Kod mnogih glagola korelat je **obavezan**: *sich verlassen darauf, es kommt darauf an, bestehen darauf, hinweisen darauf*.
- Kod nekih je **neobavezan**: *Ich freue mich (darüber), dass du kommst.*

**Isti subjekt → infinitivna rečenica; različiti subjekti → dass:**
*Ich bestehe darauf, **die Quelle zu sehen**.* ↔ *Ich bestehe darauf, **dass du die Quelle nennst**.*

**Pitanje:** za stvari *wo(r) + prijedlog*: ***Worauf** achtest du?* Bosanski ovdje koristi "na to da", "o tome da" – vrlo slično!`,
  },
  rules: [
    [t3('da(r) + Präposition, dass …'), 'clause as prepositional object // edat nesnesi olarak yan cümle // rečenica kao prijedložni objekat',
     [['Viele verlassen sich darauf, dass Nachrichten in sozialen Netzwerken geprüft sind.', "Many rely on news in social networks having been checked. // Birçok kişi sosyal ağlardaki haberlerin kontrol edilmiş olduğuna güveniyor. // Mnogi se oslanjaju na to da su vijesti na društvenim mrežama provjerene."]]],
    [t3('da(r) + Präposition, … zu + Infinitiv'), 'same subject // aynı özne // isti subjekt',
     [['Er hat sich daran gewöhnt, morgens zuerst die Nachrichten zu lesen.', "He has got used to reading the news first thing in the morning. // Sabahları önce haberleri okumaya alıştı. // Navikao se da ujutro najprije čita vijesti."]]],
    [t3('Es kommt darauf an, ob / wie / wer …'), 'indirect question // dolaylı soru // zavisno pitanje',
     [['Es hängt davon ab, wie seriös die Quelle ist.', "It depends on how reputable the source is. // Kaynağın ne kadar güvenilir olduğuna bağlı. // Zavisi od toga koliko je izvor ozbiljan."]]],
  ],
  mist: [
    ['Ich achte auf, dass die Quelle stimmt.', 'Ich achte darauf, dass die Quelle stimmt.', 'Preposition + clause → da(r)-correlate. // Edat + yan cümle → da(r). // Prijedlog + rečenica → da(r).'],
    ['Sie träumt darüber, Journalistin zu werden.', 'Sie träumt davon, Journalistin zu werden.', 'träumen von → davon. // träumen von → davon. // träumen von → davon.'],
  ],
  x: [
    I('sentence_transformation', 'Ergänzen Sie mit Korrelat: Ich bestehe auf … – Du nennst die Quelle.', ['Ich bestehe darauf, dass du die Quelle nennst.']),
    I('sentence_transformation', 'Infinitivsatz mit Korrelat: Sie träumt von … – Sie arbeitet als Reporterin.', ['Sie träumt davon, als Reporterin zu arbeiten.']),
    Z('fill_blank', 'Wir haben uns ___ gewöhnt, alles online zu lesen.', [['daran', ['daran', 'darauf', 'davon']]]),
    C('correct_sentence_selection', 'Welche Frage passt zu „Ich freue mich darüber, dass du gekommen bist“?', ['Worüber freust du dich?', 'Worauf freust du dich?', 'Über wen freust du dich?'], 0),
  ],
  rel: ['de-g-prepositional-adverbs', 'de-g-verbs-with-prepositions', 'de-g-infinitive-with-zu'],
},
];
