const { C, I, M, K } = require('../h');
module.exports = {
  id: 'tr-g-address-forms', level: 'B1', cat: 'pragmatics',
  t: 'Forms of address: Bey, Hanım, hocam, abi, abla, efendim // Anredeformen: Bey, Hanım, hocam, abi, abla, efendim // Oblici obraćanja: Bey, Hanım, hocam, abi, abla, efendim', tr: 'Hitap şekilleri',
  e: {
    en: `## How to address people in Turkish

Turkish address forms follow the **first name**, not the surname – a key difference from English and German.

| form | use | example |
|---|---|---|
| first name + **Bey** | a man, polite/professional | Murat Bey |
| first name + **Hanım** | a woman, polite/professional | Elif Hanım |
| **Sayın** + (title) + surname/full name | formal writing, speeches | Sayın Yılmaz, Sayın Dr. Elif Kaya |
| **Hocam** | teachers, professors, doctors; also among colleagues in academia/medicine | Hocam, bir sorum var. |
| **Doktor Bey / Doktor Hanım**, **Müdür Bey** | job titles + Bey/Hanım | Müdür Bey toplantıda. |
| **Beyefendi / Hanımefendi** | unknown adult, very polite | Hanımefendi, buyurun. |
| **Abi / Abla** | older man/woman of similar generation, friendly; also to shopkeepers, waiters | Ahmet abi, Ayşe abla |
| **Amca / Teyze** | an older man/woman (a generation older) | Amca, saat kaç? |
| **Kardeşim / Hocam / Usta** | informal, among men; usta for craftsmen and drivers | Usta, şurada inebilir miyim? |
| **Efendim** | "yes?" when called; "pardon?"; "sir/madam" | Efendim? |

### siz and sen
Use **siz** (and -InIz endings) with anyone you address with Bey/Hanım. Moving to **sen** is usually offered by the older or more senior person: *Bana sen diyebilirsin.*

### In emails
*Sayın Kaya,* or *Sayın Elif Kaya,* (formal) → *Elif Hanım merhaba,* (polite, common in companies) → *Selam Elif,* (colleagues on first-name terms).

### Spelling
Bey and Hanım are written with a capital after a name in formal texts (*Murat Bey*); abi, abla, teyze are usually written in lower case.`,
    de: `## Anrede im Türkischen

Türkische Anredeformen stehen nach dem **Vornamen**, nicht dem Nachnamen – ein wichtiger Unterschied zum Deutschen.

| Form | Gebrauch | Beispiel |
|---|---|---|
| Vorname + **Bey** | Mann, höflich/beruflich | Murat Bey |
| Vorname + **Hanım** | Frau, höflich/beruflich | Elif Hanım |
| **Sayın** + Nachname/Name | formelle Schreiben, Reden | Sayın Yılmaz |
| **Hocam** | Lehrer, Professoren, Ärzte; auch unter Kollegen | Hocam, bir sorum var. |
| **Müdür Bey, Doktor Hanım** | Titel + Bey/Hanım | Müdür Bey toplantıda. |
| **Beyefendi / Hanımefendi** | Unbekannte, sehr höflich | Hanımefendi, buyurun. |
| **Abi / Abla** | etwas Ältere, freundlich; auch Verkäufer, Kellner | Ahmet abi |
| **Amca / Teyze** | eine Generation Ältere | Teyze, buyurun oturun. |
| **Usta** | Handwerker, Fahrer | Usta, burada inebilir miyim? |
| **Efendim** | „Ja?“, „Wie bitte?“ | Efendim? |

### siz und sen
Mit Bey/Hanım siezt man (*siz*). Das Duzen bietet meist die ältere oder ranghöhere Person an: *Bana sen diyebilirsin.*

### In E-Mails
*Sayın Kaya,* (formell) → *Elif Hanım merhaba,* (höflich, in Firmen üblich) → *Selam Elif,* (per du).`,
    bs: `## Kako se obraćati na turskom

Turski oblici obraćanja dolaze iza **imena**, ne prezimena.

| oblik | upotreba | primjer |
|---|---|---|
| ime + **Bey** | muškarac, ljubazno/poslovno | Murat Bey |
| ime + **Hanım** | žena, ljubazno/poslovno | Elif Hanım |
| **Sayın** + prezime/ime i prezime | formalno pisanje, govori | Sayın Yılmaz |
| **Hocam** | nastavnici, profesori, doktori; i među kolegama | Hocam, bir sorum var. |
| **Müdür Bey, Doktor Hanım** | titula + Bey/Hanım | Müdür Bey toplantıda. |
| **Beyefendi / Hanımefendi** | nepoznata odrasla osoba, vrlo ljubazno | Hanımefendi, buyurun. |
| **Abi / Abla** | malo starija osoba, prijateljski; i prodavci, konobari | Ahmet abi |
| **Amca / Teyze** | osoba generaciju starija | Teyze, buyurun oturun. |
| **Usta** | majstori, vozači | Usta, burada inebilir miyim? |
| **Efendim** | „Molim?“, „Izvolite?“ | Efendim? |

Mnoge od ovih riječi postoje i kod nas: *beg/bey*, *hanuma*, *hodža* (od *hoca*), *usta* (majstor), *efendija*, *amidža* (od *amca*), *tetka*. Značenje se ipak razlikuje: turski *hoca* je danas prije svega nastavnik ili profesor.

### siz i sen
Uz Bey/Hanım obraćamo se sa *siz*. Prelazak na *sen* obično nudi starija ili nadređena osoba: *Bana sen diyebilirsin.*

### U e-mailovima
*Sayın Kaya,* (formalno) → *Elif Hanım merhaba,* (ljubazno, uobičajeno u firmama) → *Selam Elif,* (na ti).`,
  },
  rules: [
    ['First name + Bey/Hanım // Vorname + Bey/Hanım // Ime + Bey/Hanım', 'Never surname + Bey/Hanım in speech. // Nie Nachname + Bey/Hanım beim Sprechen. // Nikad prezime + Bey/Hanım u govoru.', [
      ['Günaydın Selin Hanım, kahveniz hazır.', 'Good morning, Ms Selin, your coffee is ready. // Guten Morgen, Frau Selin, Ihr Kaffee ist fertig. // Dobro jutro, gospođo Selin, vaša kafa je spremna.'],
    ]],
    ['Sayın in writing // Sayın im Schriftlichen // Sayın u pisanju', 'Sayın + surname or full name; also Sayın Yetkili (Dear Sir or Madam). // Sayın + Nachname oder ganzer Name; Sayın Yetkili = Sehr geehrte Damen und Herren. // Sayın + prezime ili puno ime; Sayın Yetkili = Poštovani.', [
      ['Sayın Demir, toplantı tutanağını ekte bulabilirsiniz.', 'Dear Mr Demir, you will find the minutes attached. // Sehr geehrter Herr Demir, das Protokoll finden Sie im Anhang. // Poštovani gospodine Demir, zapisnik možete naći u prilogu.'],
    ]],
    ['Kinship terms for strangers // Verwandtschaftswörter für Fremde // Rodbinski nazivi za strance', 'abi, abla, amca, teyze, kardeşim – friendly, informal. // freundlich, informell. // prijateljski, neformalno.', [
      ['Abla, ekmek kaç lira?', 'How much is the bread? (to a female shopkeeper) // Was kostet das Brot? (zur Verkäuferin) // Koliko košta hljeb? (prodavačici)'],
    ]],
  ],
  mist: [
    ['Yılmaz Bey (in speech, for Murat Yılmaz)', 'Murat Bey', 'Use the first name. // Den Vornamen verwenden. // Koristi ime.'],
    ['Bey Murat', 'Murat Bey', 'Bey/Hanım come after the name. // Bey/Hanım stehen nach dem Namen. // Bey/Hanım dolaze iza imena.'],
    ['Murat Bey, sen ne düşünüyorsun?', 'Murat Bey, siz ne düşünüyorsunuz?', 'Bey/Hanım go with siz. // Bey/Hanım mit siz. // Bey/Hanım idu sa siz.'],
  ],
  x: [
    C('appropriate_response', 'Your new manager is Ayşe Kara. How do you greet her? // Deine neue Chefin heißt Ayşe Kara. // Nova šefica se zove Ayşe Kara. Kako je pozdravljaš?', ['Günaydın Ayşe Hanım.', 'Günaydın Kara Hanım.', 'Günaydın Hanım Ayşe.'], 0),
    K('word_categorization', [['formal // formell // formalno', ['Sayın Yetkili', 'Hanımefendi', 'Müdür Bey']], ['friendly/informal // freundlich/informell // prijateljski/neformalno', ['abi', 'teyze', 'kanka']]]),
    M('word_matching', [['hocam', 'teacher/professor // Lehrer/Professor // profesor/nastavnik'], ['usta', 'craftsman/driver // Handwerker/Fahrer // majstor/vozač'], ['teyze', 'older woman // ältere Frau // starija žena'], ['efendim?', 'yes? / pardon? // ja? / wie bitte? // molim?']]),
    I('translate_sentence', 'Write the opening of a formal email to Mr Kemal Aydın. // Schreib die Anrede einer formellen E-Mail an Herrn Kemal Aydın. // Napiši formalni pozdrav u e-mailu gospodinu Kemalu Aydınu.', 'Sayın Kemal Aydın,|Sayın Aydın,|Sayın Kemal Aydın|Sayın Aydın'),
  ],
  rel: 'personal-pronouns polite-requests formal-register colloquial-forms',
};
