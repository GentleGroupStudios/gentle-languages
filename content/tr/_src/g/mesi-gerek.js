const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-mesi-gerek', level: 'B1', cat: 'modality',
  t: 'Necessity with -mAsI gerek(iyor): doldurmanız gerekiyor, gelmenize gerek yok // Notwendigkeit mit -mAsI gerek(iyor) // Nužnost s -mAsI gerek(iyor)', tr: '-mAsI gerek(iyor) ile gereklilik',
  e: {
    en: `## "You need to …": -mA + possessive + gerek

In A2 you learned *gerek / lazım* with nouns and -mAk (*Pasaport lazım. Gitmek gerek.*). To say **who** has to do something, use **-mA + possessive** + **gerek(iyor)**:

| | example | meaning |
|---|---|---|
| ben | gel**mem** gerekiyor | I need to come |
| sen | gel**men** gerekiyor | you need to come |
| o | gel**mesi** gerekiyor | he/she needs to come |
| biz | gel**memiz** gerekiyor | we need to come |
| siz | gel**meniz** gerekiyor | you (pl./polite) need to come |
| onlar | gel**meleri** gerekiyor | they need to come |

- *Bu formu doldur**manız gerekiyor**.* – You need to fill in this form.
- *Yabancıların adres değişikliğini bildir**mesi gerekir**.* – Foreigners must report a change of address.

### gerek, gerekir, gerekiyor, lazım
- **gerekiyor** – the usual everyday form (needed now / in this case)
- **gerekir** – general rule (aorist): *Pasaport için fotoğraf gerekir.*
- **gerek** – short, neutral: *Gelmen gerek.*
- **lazım** – colloquial, same structure: *Gitmem lazım.*

### Negative and past
| | form | example |
|---|---|---|
| not necessary | **-mAnIzA gerek yok** / **gerekmiyor** | *Tekrar gelmenize gerek yok.* / *Tekrar gelmeniz gerekmiyor.* |
| needed (past) | **gerekti / gerekiyordu** | *Üç kez gitmem gerekti.* – I had to go three times. |
| will be needed | **gerekecek** | *Noter onayı gerekecek.* |
| must not | **-mAmAsI gerekiyor** | *Kapıyı açık bırakmamanız gerekiyor.* |

Note the **dative** with *gerek yok*: *gelme**nize** gerek yok* (lit. "there is no need for your coming").

### Question
*Randevu almam gerekiyor mu?* – Do I need to make an appointment?`,
    de: `## „Sie müssen …“: -mA + Possessiv + gerek

Um zu sagen, **wer** etwas tun muss: **-mA + Possessiv** + **gerek(iyor)**:

| | Beispiel |
|---|---|
| ben | gelmem gerekiyor – ich muss kommen |
| sen | gelmen gerekiyor |
| o | gelmesi gerekiyor |
| biz | gelmemiz gerekiyor |
| siz | gelmeniz gerekiyor |
| onlar | gelmeleri gerekiyor |

- *Bu formu doldurmanız gerekiyor.* – Sie müssen dieses Formular ausfüllen.

### gerek, gerekir, gerekiyor, lazım
- **gerekiyor** – übliche Alltagsform; **gerekir** – allgemeine Regel; **lazım** – umgangssprachlich.

### Verneinung und Vergangenheit
- nicht nötig: *Tekrar gelmenize gerek yok* (Dativ!) / *gelmeniz gerekmiyor*
- musste: *Üç kez gitmem gerekti.*
- wird nötig sein: *Noter onayı gerekecek.*
- darf nicht: *Kapıyı açık bırakmamanız gerekiyor.*

### Frage
*Randevu almam gerekiyor mu?* – Muss ich einen Termin machen?`,
    bs: `## „Trebate …“: -mA + posvojni nastavak + gerek

Da kažemo **ko** nešto mora uraditi: **-mA + posvojni nastavak** + **gerek(iyor)**:

| | primjer |
|---|---|
| ben | gelmem gerekiyor – trebam doći |
| sen | gelmen gerekiyor |
| o | gelmesi gerekiyor |
| biz | gelmemiz gerekiyor |
| siz | gelmeniz gerekiyor |
| onlar | gelmeleri gerekiyor |

- *Bu formu doldurmanız gerekiyor.* – Trebate popuniti ovaj formular.

Ovo odgovara našem „treba da“: *Treba da dođete.*

### gerek, gerekir, gerekiyor, lazım
- **gerekiyor** – uobičajeni oblik; **gerekir** – opće pravilo; **lazım** – kolokvijalno (i kod nas „lazim“ u nekim krajevima).

### Negacija i prošlost
- nije potrebno: *Tekrar gelmenize gerek yok* (dativ!) / *gelmeniz gerekmiyor*
- morao sam: *Üç kez gitmem gerekti.*
- bit će potrebno: *Noter onayı gerekecek.*
- ne smijete: *Kapıyı açık bırakmamanız gerekiyor.*

### Pitanje
*Randevu almam gerekiyor mu?* – Trebam li zakazati termin?`,
  },
  rules: [
    ['-mA + possessive + gerekiyor', 'The possessive shows who must act. // Das Possessiv zeigt, wer handeln muss. // Posvojni nastavak pokazuje ko mora djelovati.', [
      ['Pasaportunuzun fotokopisini getirmeniz gerekiyor.', 'You need to bring a copy of your passport. // Sie müssen eine Kopie Ihres Passes mitbringen. // Trebate donijeti kopiju pasoša.'],
      ['Çocukların da fotoğraflarının olması gerekiyor.', 'The children need to have photos too. // Auch die Kinder brauchen Fotos. // I djeca trebaju imati fotografije.'],
    ]],
    ['gerek yok + dative // gerek yok + Dativ // gerek yok + dativ', '-mAnIzA gerek yok = you don\'t need to. // Sie brauchen nicht … // Ne trebate …', [
      ['Noterden onay almanıza gerek yok.', 'You don\'t need to get a notary\'s certification. // Sie brauchen keine notarielle Beglaubigung. // Ne trebate ovjeru kod notara.'],
    ]],
    ['Past: gerekti / gerekiyordu // Vergangenheit // Prošlost', 'gerekti = had to (once); gerekiyordu = had to (was supposed to). // gerekti = musste; gerekiyordu = hätte müssen / musste (damals). // gerekti = morao sam; gerekiyordu = trebao sam.', [
      ['Formu iki kez doldurmam gerekti.', 'I had to fill in the form twice. // Ich musste das Formular zweimal ausfüllen. // Morao sam dvaput popuniti formular.'],
      ['Dün gelmeniz gerekiyordu.', 'You were supposed to come yesterday. // Sie hätten gestern kommen müssen. // Trebali ste doći jučer.'],
    ]],
  ],
  mist: [
    ['Doldurmanızı gerekiyor.', 'Doldurmanız gerekiyor.', 'No accusative before gerek. // Kein Akkusativ vor gerek. // Bez akuzativa ispred gerek.'],
    ['Gelmeniz gerek yok.', 'Gelmenize gerek yok. / Gelmeniz gerekmiyor.', 'gerek yok takes the dative. // gerek yok verlangt den Dativ. // gerek yok traži dativ.'],
    ['Ben gitmek gerekiyor.', 'Gitmem gerekiyor.', 'Use the possessive for the person. // Possessiv für die Person. // Posvojni nastavak za osobu.'],
  ],
  x: [
    Z('affix_exercise', '(siz) Formu doldur___ gerekiyor. · (ben) Yarın tekrar gel___ gerekiyor mu? · (sen) Endişelen___ gerek yok.', ['manız :: manız,manızı,mak', 'mem :: mem,mek,meme', 'mene :: mene,men,meni']),
    C('correct_sentence_selection', 'You don\'t need to come again. // Sie müssen nicht noch einmal kommen. // Ne trebate ponovo dolaziti.', ['Tekrar gelmenize gerek yok.', 'Tekrar gelmeniz gerek yok.', 'Tekrar gelmenizi gerek yok.'], 0),
    I('sentence_transformation', 'Past: Üç belge getirmem gerekiyor. → Dün … // Vergangenheit. // Prošlost.', 'Dün üç belge getirmem gerekti.|Dün üç belge getirmem gerekiyordu.'),
    M('word_matching', [['gerekiyor', 'needed (now) // nötig (jetzt) // potrebno (sada)'], ['gerekir', 'needed (rule) // nötig (Regel) // potrebno (pravilo)'], ['gerekti', 'was needed // war nötig // bilo je potrebno'], ['gerekmiyor', 'not needed // nicht nötig // nije potrebno']]),
  ],
  rel: 'need-gerek-lazim nominal-clauses-mesi necessitative-meli zorunda-obligation',
};
