const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-participle-dik', level: 'B1', cat: 'participles',
  t: 'The object participle -DIk: oturduğum ev, okuduğun kitap // Das Objektpartizip -DIk: oturduğum ev, okuduğun kitap // Particip objekta -DIk: oturduğum ev, okuduğun kitap', tr: '-DIk sıfat-fiili',
  e: {
    en: `## -DIk + possessive: "the … that I/you/he …"

-(y)An is used when the noun is the **subject** (*the man who lives here*). When the noun is **not** the subject – an object, a place, a time – Turkish uses **-DIk + possessive** for the person who does the action:

| | example | meaning |
|---|---|---|
| ben | otur**duğum** ev | the house (that) I live in |
| sen | oku**duğun** kitap | the book you read / are reading |
| o | çalış**tığı** şirket | the company he/she works for |
| biz | gör**düğümüz** daire | the flat we saw |
| siz | iste**diğiniz** oda | the room you want |
| onlar | gel**dikleri** gün | the day they came |

-DIk follows four-way harmony and consonant assimilation (-dık/-dik/-duk/-dük/-tık/-tik/-tuk/-tük), and **k → ğ** before the vowel of the possessive: *oturduk → oturduğum*.

### Whose action? Genitive subject
If the subject is a noun, it takes the **genitive**: ***Ev sahibinin** istediği kira* – the rent (that) the landlord wants. *Benim oturduğum ev* – the house *I* live in (pronoun for emphasis).

### Time
-DIk covers present and past: *oturduğum ev* = the house I live in / lived in. For the future use **-(y)AcAk** (*oturacağım ev* – see tr-g-participle-ecek).

### Postpositions and cases inside
The case of the head noun belongs to the main sentence: *Oturduğum **evi** satıyorlar* (they are selling the house I live in). Words that the verb needs keep their case: *[Annemin **çalıştığı**] hastane*.

### -(y)An or -DIk?
- *Kadıköy'de **oturan** arkadaşım* – my friend **who lives** in Kadıköy (friend = subject) → -(y)An
- *Arkadaşımın **oturduğu** ev* – the house **my friend lives in** (house ≠ subject) → -DIk`,
    de: `## -DIk + Possessiv: „das …, das ich/du/er …“

-(y)An steht, wenn das Nomen **Subjekt** ist. Ist das Nomen **nicht** Subjekt (Objekt, Ort, Zeit), nimmt man **-DIk + Possessiv** für den Handelnden:

| | Beispiel | Bedeutung |
|---|---|---|
| ben | oturduğum ev | das Haus, in dem ich wohne |
| sen | okuduğun kitap | das Buch, das du liest |
| o | çalıştığı şirket | die Firma, in der er/sie arbeitet |
| biz | gördüğümüz daire | die Wohnung, die wir gesehen haben |
| siz | istediğiniz oda | das Zimmer, das Sie möchten |
| onlar | geldikleri gün | der Tag, an dem sie kamen |

Vierfache Harmonie, Konsonantenangleichung (-tık …) und **k → ğ** vor Vokal: *oturduğum*.

### Nomen als Subjekt: Genitiv
*Ev sahibinin istediği kira* – die Miete, die der Vermieter will.

### Zeit
-DIk = Gegenwart und Vergangenheit. Zukunft: -(y)AcAk (*oturacağım ev*).

### -(y)An oder -DIk?
*Kadıköy'de oturan arkadaşım* (Freund = Subjekt) – *Arkadaşımın oturduğu ev* (Haus ≠ Subjekt).`,
    bs: `## -DIk + posvojni nastavak: „… koji ja/ti/on …“

-(y)An se koristi kad je imenica **subjekat**. Kad imenica **nije** subjekat (objekat, mjesto, vrijeme), koristi se **-DIk + posvojni nastavak** za vršioca:

| | primjer | značenje |
|---|---|---|
| ben | oturduğum ev | kuća u kojoj živim |
| sen | okuduğun kitap | knjiga koju čitaš |
| o | çalıştığı şirket | firma u kojoj radi |
| biz | gördüğümüz daire | stan koji smo vidjeli |
| siz | istediğiniz oda | soba koju želite |
| onlar | geldikleri gün | dan kad su došli |

Četverostruka harmonija, asimilacija (-tık …) i **k → ğ** ispred vokala: *oturduğum*.

### Imenica kao subjekat: genitiv
*Ev sahibinin istediği kira* – kirija koju traži stanodavac.

### Vrijeme
-DIk = sadašnjost i prošlost. Budućnost: -(y)AcAk (*oturacağım ev*).

### -(y)An ili -DIk?
*Kadıköy'de oturan arkadaşım* (prijatelj = subjekat) – *Arkadaşımın oturduğu ev* (kuća ≠ subjekat). Naš „koji“ se mijenja po padežu (koji, kojeg, u kojem); turski umjesto toga bira -(y)An ili -DIk.`,
  },
  rules: [
    ['-DIk + possessive + noun', 'The possessive shows the doer. // Das Possessiv zeigt den Handelnden. // Posvojni nastavak pokazuje vršioca.', [
      ['Dün gördüğümüz daireyi çok beğendim.', 'I really liked the flat we saw yesterday. // Die Wohnung, die wir gestern gesehen haben, hat mir sehr gefallen. // Jako mi se svidio stan koji smo jučer vidjeli.'],
      ['Çalıştığım şirket Levent\'te.', 'The company I work for is in Levent. // Die Firma, in der ich arbeite, ist in Levent. // Firma u kojoj radim je u Leventu.'],
    ]],
    ['Genitive subject // Subjekt im Genitiv // Subjekat u genitivu', 'Noun subject + genitive: Ali\'nin aldığı ev. // Ali\'nin aldığı ev. // Ali\'nin aldığı ev.', [
      ['Emlakçının gösterdiği evler çok pahalıydı.', 'The houses the agent showed us were very expensive. // Die Häuser, die der Makler zeigte, waren sehr teuer. // Kuće koje je pokazao agent bile su jako skupe.'],
    ]],
    ['As a noun // Als Nomen // Kao imenica', '-DIğIm, -DIklArIm = what I …: Söylediklerini anlamadım. // Was du gesagt hast … // Ono što si rekao …', [
      ['Bildiğim kadarıyla daire hâlâ kiralık.', 'As far as I know, the flat is still for rent. // Soweit ich weiß, ist die Wohnung noch frei. // Koliko ja znam, stan se još izdaje.'],
    ]],
  ],
  mist: [
    ['Oturan evim çok küçük.', 'Oturduğum ev çok küçük.', 'The house is not the subject → -DIk. // Das Haus ist nicht Subjekt → -DIk. // Kuća nije subjekat → -DIk.'],
    ['Oturdukum ev', 'Oturduğum ev', 'k → ğ before a vowel. // k → ğ vor Vokal. // k → ğ ispred vokala.'],
    ['Ev sahibi istediği kira', 'Ev sahibinin istediği kira', 'Noun subject in the genitive. // Subjekt im Genitiv. // Subjekat u genitivu.'],
  ],
  x: [
    Z('affix_exercise', '(ben) otur___ ev · (sen) iste___ oda · (o) çalış___ şirket · (biz) gör___ daire', ['duğum :: duğum,an,dığım', 'diğin :: diğin,diğim,yen', 'tığı :: tığı,an,dığı', 'düğümüz :: düğümüz,dükleri,en']),
    C('correct_sentence_selection', 'the flat we rented // die Wohnung, die wir gemietet haben // stan koji smo iznajmili', ['kiraladığımız daire', 'kiralayan daire', 'daire kiraladığımız'], 0),
    I('sentence_transformation', 'Combine: Bir ev gördük. Ev çok güzeldi. → Gördüğümüz … // Verbinde. // Spoji.', 'Gördüğümüz ev çok güzeldi.'),
    M('word_matching', [['yaşayan', 'who lives // der lebt // koji živi'], ['yaşadığım', 'that I live (in) // in dem ich lebe // u kojem živim'], ['yaşayacağım', 'that I will live (in) // in dem ich leben werde // u kojem ću živjeti']]),
  ],
  rel: 'participle-en participle-ecek noun-clauses-dik possessive-suffixes',
};
