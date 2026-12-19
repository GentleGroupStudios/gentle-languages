const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-participle-ecek', level: 'B1', cat: 'participles',
  t: 'The future participle -(y)AcAk: taşınacağımız mahalle, yapılacaklar // Das Futurpartizip -(y)AcAk // Particip budućnosti -(y)AcAk', tr: '-(y)AcAk sıfat-fiili',
  e: {
    en: `## -(y)AcAk: the … that will / is to be …

**-(y)AcAk** works like -(y)An and -DIk, but for the **future** or for things **to be done**.

### 1. Subject participle (like -(y)An): no possessive
*Yarın **gelecek** misafirler* – the guests who will come tomorrow. *Ankara'ya **gidecek** otobüs* – the bus that will go to Ankara.

### 2. Object participle (like -DIk): + possessive
| | example | meaning |
|---|---|---|
| ben | taşın**acağım** ev | the house I'll move into |
| sen | oku**yacağın** kitap | the book you'll read |
| o | çalış**acağı** şirket | the company she'll work for |
| biz | taşın**acağımız** mahalle | the neighbourhood we'll move to |
| siz | kalacağınız otel | the hotel you'll stay at |
| onlar | gel**ecekleri** gün | the day they'll come |

k → ğ before a vowel: *-acak + -ım → -acağım*.

### 3. "Things to do": yapılacaklar
With the passive and plural it becomes a noun: ***yapılacaklar** listesi* – to-do list, *alınacaklar* – things to buy, *görülecek yerler* – places to see.

### 4. Purpose / suitability
*Oturacak yer yok.* – There's nowhere to sit. *Yiyecek bir şey var mı?* – Is there anything to eat? (*yiyecek* and *içecek* are also ordinary nouns: food, drink.)`,
    de: `## -(y)AcAk: das …, das … wird / zu tun ist

### 1. Subjektpartizip (wie -(y)An), ohne Possessiv
*Yarın gelecek misafirler* – die Gäste, die morgen kommen werden.

### 2. Objektpartizip (wie -DIk), mit Possessiv
| | Beispiel |
|---|---|
| ben | taşınacağım ev – das Haus, in das ich ziehen werde |
| sen | okuyacağın kitap |
| o | çalışacağı şirket |
| biz | taşınacağımız mahalle |
| siz | kalacağınız otel |
| onlar | gelecekleri gün |

### 3. „Zu erledigen“: yapılacaklar
*yapılacaklar listesi* – To-do-Liste, *alınacaklar* – Einkaufsliste, *görülecek yerler* – Sehenswürdigkeiten.

### 4. Zweck
*Oturacak yer yok.* – Es gibt keinen Sitzplatz. *Yiyecek bir şey var mı?* – Gibt es etwas zu essen?`,
    bs: `## -(y)AcAk: … koji će … / koji treba …

### 1. Particip subjekta (kao -(y)An), bez posvojnog nastavka
*Yarın gelecek misafirler* – gosti koji će doći sutra.

### 2. Particip objekta (kao -DIk), s posvojnim nastavkom
| | primjer |
|---|---|
| ben | taşınacağım ev – kuća u koju ću se preseliti |
| sen | okuyacağın kitap |
| o | çalışacağı şirket |
| biz | taşınacağımız mahalle |
| siz | kalacağınız otel |
| onlar | gelecekleri gün |

### 3. „Ono što treba uraditi“: yapılacaklar
*yapılacaklar listesi* – spisak obaveza, *alınacaklar* – šta treba kupiti, *görülecek yerler* – mjesta koja treba vidjeti.

### 4. Svrha
*Oturacak yer yok.* – Nema gdje sjesti. *Yiyecek bir şey var mı?* – Ima li nešto za jesti?`,
  },
  rules: [
    ['Subject: -(y)AcAk + noun // Subjekt // Subjekat', 'No possessive. // Ohne Possessiv. // Bez posvojnog nastavka.', [
      ['Bu dairede oturacak kişi sigara içmemeli.', 'The person who will live in this flat must not smoke. // Wer in dieser Wohnung wohnen wird, darf nicht rauchen. // Osoba koja će živjeti u ovom stanu ne smije pušiti.'],
    ]],
    ['Object: -(y)AcAğ + possessive // Objekt // Objekat', 'taşınacağımız, alacağın, yapacakları. // taşınacağımız, alacağın … // taşınacağımız, alacağın …', [
      ['Taşınacağımız mahallede güzel bir park var.', 'There\'s a nice park in the neighbourhood we\'ll move to. // In dem Viertel, in das wir ziehen werden, gibt es einen schönen Park. // U naselju u koje ćemo se preseliti ima lijep park.'],
    ]],
    ['Passive + -AcAk: to-do // Passiv + -AcAk: zu erledigen // Pasiv + -AcAk: treba uraditi', 'yapılacaklar, alınacaklar, ödenecek fatura. // … // …', [
      ['Ödenecek iki fatura var.', 'There are two bills to pay. // Zwei Rechnungen sind zu bezahlen. // Treba platiti dva računa.'],
    ]],
  ],
  mist: [
    ['Taşınacak evimiz', 'Taşınacağımız ev', 'Object participle needs the possessive on the verb. // Objektpartizip: Possessiv am Verb. // Particip objekta: posvojni nastavak na glagolu.'],
    ['Gelecekler misafirler', 'Gelecek misafirler', 'No plural on the participle before a noun. // Kein Plural am Partizip. // Bez množine na participu.'],
    ['Kalacakım otel', 'Kalacağım otel', 'k → ğ before a vowel. // k → ğ vor Vokal. // k → ğ ispred vokala.'],
  ],
  x: [
    Z('affix_exercise', '(biz) taşın___ ev · yarın gel___ misafir · (sen) oku___ kitap', ['acağımız :: acağımız,acak,dığımız', 'ecek :: ecek,eceği,en', 'yacağın :: yacağın,yacak,duğun']),
    C('correct_sentence_selection', 'the hotel we will stay at // das Hotel, in dem wir übernachten werden // hotel u kojem ćemo odsjesti', ['kalacağımız otel', 'kalacak otelimiz', 'kalan otelimiz'], 0),
    I('sentence_transformation', 'Make a to-do noun: yapmak (passive + -AcAk + plural) → … listesi // Bilde ein Nomen. // Napravi imenicu.', 'yapılacaklar listesi|yapılacaklar'),
    M('word_matching', [['yiyecek', 'food / something to eat // Essen // hrana'], ['içecek', 'drink // Getränk // piće'], ['alınacaklar', 'things to buy // Einkaufsliste // stvari za kupiti'], ['görülecek yerler', 'places to see // Sehenswürdigkeiten // mjesta za vidjeti']]),
  ],
  rel: 'participle-en participle-dik future-tense-ecek',
};
