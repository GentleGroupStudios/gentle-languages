const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-converb-ken', level: 'B1', cat: 'converbs',
  t: 'The converb -(y)ken: while, when (I was) // Das Konverb -(y)ken: während, als // Glagolski prilog -(y)ken: dok, kad (sam bio)', tr: '-(y)ken zarf-fiili',
  e: {
    en: `## -(y)ken: "while" (two things at the same time)

**-(y)ken** describes the background situation during which something else happens. It does **not** change for vowel harmony – it is always *-ken* (after a vowel *-yken*).

### 1. With a tense stem (usually the aorist or -mAktA)
| form | example |
|---|---|
| aorist + ken | Yemek yer**ken** telefona bakma. – Don't look at your phone while (you're) eating. |
| negative aorist | Kimse bakma**zken** kaçtı. – He ran away while nobody was looking. |
| -yor + ken | Otobüs bekli**yorken** bir arkadaşla karşılaştım. – While waiting for the bus I ran into a friend. |
| -AcAk + ken | Tam çık**acakken** telefon çaldı. – Just as I was about to leave, the phone rang. |

### 2. With nouns and adjectives: "when (I was) …"
*Çocuk**ken** çok utangaçtım.* – When I was a child I was very shy. *Öğrenci**yken** Ankara'da oturuyordum.* – When I was a student I lived in Ankara. *Hava güzel**ken** çıkalım.* – Let's go out while the weather is nice. *Evde**yken** …* – while (I'm) at home.

### 3. Contrast: "whereas, although"
*Herkes gülüyor**ken** o ciddiydi.* – While everyone was laughing, she was serious. *Ben çalışırken sen yatıyorsun!* – I'm working while you're lying around!

### Notes
- Like other converbs, -ken has no person ending; the main verb carries person and tense.
- -ken is written **attached** to the word (*gelirken*, *çocukken*). After a vowel it becomes *-yken* (*öğrenciyken*, *hastayken*).
- Don't confuse with *-(y)IncA* (*when/as soon as*, one event after another).`,
    de: `## -(y)ken: „während“ (gleichzeitig)

**-(y)ken** beschreibt die Hintergrundsituation. Keine Vokalharmonie – immer *-ken* (nach Vokal *-yken*).

**Mit Tempusstamm** (meist Aorist): *Yemek yerken telefona bakma.* – Schau beim Essen nicht aufs Handy. *Otobüs bekliyorken …* – Während ich auf den Bus wartete … *Tam çıkacakken telefon çaldı.* – Gerade als ich gehen wollte, klingelte das Telefon.

**Mit Nomen/Adjektiven: „als ich … war“:** *Çocukken çok utangaçtım.* – Als Kind war ich sehr schüchtern. *Öğrenciyken Ankara'da oturuyordum.* *Hava güzelken çıkalım.*

**Gegensatz: „während, wohingegen“:** *Herkes gülüyorken o ciddiydi.*

Keine Personalendung; das Hauptverb trägt Person und Zeit. Nicht verwechseln mit -(y)IncA (sobald, Abfolge).`,
    bs: `## -(y)ken: „dok“ (istovremeno)

**-(y)ken** opisuje pozadinsku situaciju. Nema vokalne harmonije – uvijek *-ken* (iza vokala *-yken*).

**S vremenskom osnovom** (obično aorist): *Yemek yerken telefona bakma.* – Ne gledaj u telefon dok jedeš. *Otobüs bekliyorken …* – Dok sam čekao autobus … *Tam çıkacakken telefon çaldı.* – Baš kad sam htio izaći, zazvonio je telefon.

**S imenicama/pridjevima: „kad sam bio …“:** *Çocukken çok utangaçtım.* – Kao dijete bio sam jako stidljiv. *Öğrenciyken Ankara'da oturuyordum.* *Hava güzelken çıkalım.*

**Suprotnost: „dok, a“:** *Herkes gülüyorken o ciddiydi.*

Bez nastavka za lice; glavni glagol nosi lice i vrijeme. Ne miješati s -(y)IncA (čim, slijed).`,
  },
  rules: [
    ['Aorist + ken: while doing // Aorist + ken: während // Aorist + ken: dok', 'gelirken, okurken, yazarken, gitmezken', [
      ['Yolda yürürken müzik dinlerim.', 'I listen to music while walking down the street. // Beim Gehen höre ich Musik. // Dok hodam ulicom, slušam muziku.'],
      ['Ders çalışırken bildirimleri kapatıyorum.', 'While studying, I turn off notifications. // Beim Lernen schalte ich Benachrichtigungen aus. // Dok učim, isključujem obavještenja.'],
    ]],
    ['Noun/adjective + (y)ken: when I was // als ich … war // kad sam bio', 'çocukken, öğrenciyken, gençken, evdeyken', [
      ['Gençken her yaz kampa giderdik.', 'When we were young we went camping every summer. // Als wir jung waren, zelteten wir jeden Sommer. // Kad smo bili mladi, svako ljeto smo išli na kampovanje.'],
    ]],
    ['-AcAkken: just as … was about to // gerade als … wollte // baš kad je htio', 'çıkacakken, uyuyacakken', [
      ['Tam uyuyacakken bir mesaj geldi.', 'Just as I was about to fall asleep, a message came. // Gerade als ich einschlafen wollte, kam eine Nachricht. // Baš kad sam htio zaspati, stigla je poruka.'],
    ]],
  ],
  mist: [
    ['Yemek yerkan', 'Yemek yerken', '-ken never changes with vowel harmony. // -ken ändert sich nicht. // -ken se ne mijenja.'],
    ['Çocukkenim çok utangaçtım.', 'Çocukken çok utangaçtım.', 'No personal ending on -ken. // Keine Personalendung. // Bez nastavka za lice.'],
    ['Öğrenciken', 'Öğrenciyken', '-y- after a vowel. // -y- nach Vokal. // -y- iza vokala.'],
  ],
  x: [
    Z('affix_exercise', 'Yemek ye___ konuşma. · Çocuk___ çok utangaçtım. · Öğrenci___ yurtta kaldım.', ['rken :: rken,rkan,yince', 'ken :: ken,kan,yken', 'yken :: yken,ken,yinken']),
    C('correct_sentence_selection', 'While I was waiting, I read the news. // Während ich wartete, las ich die Nachrichten. // Dok sam čekao, čitao sam vijesti.', ['Beklerken haberleri okudum.', 'Beklerkan haberleri okudum.', 'Bekledimken haberleri okudum.'], 0),
    I('sentence_transformation', 'Use -ken: Ben üniversitedeydim. O zaman çok kitap okudum. → … // Mit -ken. // S -ken.', 'Üniversitedeyken çok kitap okudum.'),
    M('word_matching', [['gelirken', 'while coming // beim Kommen // dok dolazi'], ['gelince', 'when (he) comes // wenn er kommt // kad dođe'], ['gelecekken', 'just about to come // gerade kommen wollend // baš kad je htio doći'], ['çocukken', 'as a child // als Kind // kao dijete']]),
  ],
  rel: 'converb-ince temporal-clauses aorist',
};
