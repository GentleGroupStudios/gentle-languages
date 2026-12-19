const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-derivational-lik', level: 'A2', cat: 'word-formation',
  t: 'The suffix -lIk: tuzluk, sağlık, iki kişilik // Die Endung -lIk: tuzluk, sağlık, iki kişilik // Nastavak -lIk: tuzluk, sağlık, iki kişilik', tr: 'Yapım eki -lIk',
  e: {
    en: `## -lIk makes new nouns (and adjectives)

Four-way harmony: **-lık, -lik, -luk, -lük**. Before a vowel k → ğ: *tuzluğu, kitaplığım*.

### 1. Things that hold or are used for something
| base | + -lIk | meaning |
|---|---|---|
| tuz (salt) | **tuzluk** | salt shaker |
| çay (tea) | **çaydanlık** | teapot (irregular) |
| kitap (book) | **kitaplık** | bookshelf |
| sebze (vegetable) | **sebzelik** | vegetable drawer |
| göz (eye) | **gözlük** | glasses |

### 2. Abstract nouns (-ness, -hood)
*sağ* → **sağlık** (health), *mutlu* → **mutluluk** (happiness), *güzel* → **güzellik** (beauty), *arkadaş* → **arkadaşlık** (friendship), *çocuk* → **çocukluk** (childhood).

### 3. Jobs and activities
*öğretmen* → **öğretmenlik** (teaching as a job), *doktor* → **doktorluk**.

### 4. "Worth / for / lasting" – with numbers
- **beş liralık** bir ekmek – a five-lira loaf
- **iki kişilik** masa – a table for two
- **bir haftalık** tatil – a one-week holiday
- **yüz gramlık** paket – a 100-gram pack

These work like adjectives and go **before** the noun.`,
    de: `## -lIk bildet neue Nomen (und Adjektive)

Vierfache Harmonie: **-lık, -lik, -luk, -lük**. Vor Vokal k → ğ: *tuzluğu*.

### 1. Behälter und Gegenstände
*tuz* → **tuzluk** (Salzstreuer), *çay* → **çaydanlık** (Teekanne), *kitap* → **kitaplık** (Bücherregal), *sebze* → **sebzelik** (Gemüsefach), *göz* → **gözlük** (Brille).

### 2. Abstrakta (wie -heit, -keit, -schaft)
*sağ* → **sağlık** (Gesundheit), *mutlu* → **mutluluk** (Glück), *güzel* → **güzellik** (Schönheit), *arkadaş* → **arkadaşlık** (Freundschaft), *çocuk* → **çocukluk** (Kindheit).

### 3. Berufe/Tätigkeiten
*öğretmen* → **öğretmenlik** (Lehrerberuf).

### 4. Mit Zahlen: „für / im Wert von / dauernd“
- **beş liralık** ekmek – ein Brot für fünf Lira
- **iki kişilik** masa – ein Tisch für zwei
- **bir haftalık** tatil – ein einwöchiger Urlaub

Wie deutsche Komposita (*Zweipersonentisch*), aber als Adjektiv **vor** dem Nomen.`,
    bs: `## -lIk tvori nove imenice (i pridjeve)

Četverostruka harmonija: **-lık, -lik, -luk, -lük**. Ispred vokala k → ğ: *tuzluğu*.

### 1. Posude i predmeti
*tuz* → **tuzluk** (slanik), *çay* → **çaydanlık** (čajnik), *kitap* → **kitaplık** (polica za knjige), *sebze* → **sebzelik** (pretinac za povrće), *göz* → **gözlük** (naočale).

Bosanski turcizmi na *-luk* dolaze upravo od ovog nastavka, npr. *komšiluk* (tur. *komşuluk*).

### 2. Apstraktne imenice (-ost, -stvo)
*sağ* → **sağlık** (zdravlje), *mutlu* → **mutluluk** (sreća), *güzel* → **güzellik** (ljepota), *arkadaş* → **arkadaşlık** (prijateljstvo), *komşu* → **komşuluk** (komšiluk).

### 3. Zanimanja
*öğretmen* → **öğretmenlik** (nastavnički posao).

### 4. S brojevima: „za / vrijedan / koji traje“
- **beş liralık** ekmek – hljeb od pet lira
- **iki kişilik** masa – sto za dvoje
- **bir haftalık** tatil – sedmični odmor

Stoje kao pridjevi **ispred** imenice.`,
  },
  rules: [
    ['Objects and abstract nouns // Gegenstände und Abstrakta // Predmeti i apstraktne imenice', 'Noun/adjective + -lIk. // Nomen/Adjektiv + -lIk. // Imenica/pridjev + -lIk.', [
      ['Tuzluğu verir misin?', 'Can you pass the salt shaker? // Gibst du mir den Salzstreuer? // Daš li mi slanik?'],
      ['Sağlık her şeyden önemli.', 'Health is more important than anything. // Gesundheit ist wichtiger als alles. // Zdravlje je važnije od svega.'],
    ]],
    ['Number + -lIk // Zahl + -lIk // Broj + -lIk', 'Value, size, duration. // Wert, Größe, Dauer. // Vrijednost, veličina, trajanje.', [
      ['İki kişilik bir oda istiyorum.', 'I\'d like a double room. // Ich möchte ein Doppelzimmer. // Želim dvokrevetnu sobu.'],
      ['Yüz liralık bozuk paranız var mı?', 'Do you have change for a hundred lira? // Haben Sie Wechselgeld für hundert Lira? // Imate li sitno za sto lira?'],
    ]],
  ],
  mist: [
    ['tuzlik', 'tuzluk', 'Harmony: u → -luk. // Harmonie: u → -luk. // Harmonija: u → -luk.'],
    ['kitaplıkı', 'kitaplığı', 'k → ğ before a vowel. // k → ğ vor Vokal. // k → ğ ispred vokala.'],
    ['iki kişi masa', 'iki kişilik masa', '"for two" needs -lIk. // „für zwei“ braucht -lIk. // „za dvoje“ traži -lIk.'],
  ],
  x: [
    Z('affix_exercise', 'tuz___ · göz___ · mutlu___ · güzel___', ['luk :: luk,lık,lük', 'lük :: lük,luk,lik', 'luk :: luk,lık,lik', 'lik :: lik,lık,lük']),
    M('word_matching', [['tuzluk', 'salt shaker // Salzstreuer // slanik'], ['gözlük', 'glasses // Brille // naočale'], ['sağlık', 'health // Gesundheit // zdravlje'], ['kitaplık', 'bookshelf // Bücherregal // polica za knjige']]),
    I('translate_sentence', 'Translate: a one-week holiday // Übersetze: ein einwöchiger Urlaub // Prevedi: sedmični odmor', 'bir haftalık tatil|bir haftalık bir tatil'),
  ],
  rel: 'vowel-harmony-four-way consonant-softening derivational-ci derivational-li-siz quantities-measure',
};
