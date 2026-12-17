const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-derivational-ci', cat: 'word-formation',
  t: 'The suffix -CI: kitapçı, gazeteci // Die Endung -CI: kitapçı, gazeteci // Nastavak -CI: kitapçı, gazeteci', tr: 'Yapım eki -CI',
  e: {
    en: `## Noun + -CI = the person who sells, makes or does X

| noun | + -CI | meaning |
|---|---|---|
| kitap (book) | kitap**çı** | bookseller, bookshop |
| gazete (newspaper) | gazete**ci** | journalist |
| yol (road) | yol**cu** | passenger, traveller |
| süt (milk) | süt**çü** | milkman |
| iş (work) | iş**çi** | worker |
| futbol | futbol**cu** | football player |
| diş (tooth) | diş**çi** | dentist (colloquial) |

### Form
- **Four-way harmony**: -cı, -ci, -cu, -cü.
- **Assimilation** after f s t k ç ş h p: **ç** instead of c (kitap**ç**ı, iş**ç**i, süt**ç**ü).
- No buffer letter after a vowel: gazete-ci, çay-cı, kahve-ci.

### Person or place?
Often both: *kitapçı* = bookseller or bookshop, *balıkçı* = fisherman, fishmonger or fish restaurant, *simitçi* = simit seller. *Kitapçıya gidiyorum* = I'm going to the bookshop.

### Bosnian connection
The Bosnian suffix **-džija / -čija** is this Turkish -CI: *kahvedžija* (kahveci), *ašćija* (aşçı), *sahadžija* (saatçi), *ćevabdžija* (kebapçı), *buregdžija* (börekçi), *dućandžija* (dükkâncı).

### Not every job uses -CI
*öğretmen, doktor, mühendis, avukat, hemşire, mimar* are separate words.`,
    de: `## Nomen + -CI = Person, die X verkauft, macht oder tut

| Nomen | + -CI | Bedeutung |
|---|---|---|
| kitap | kitap**çı** | Buchhändler, Buchhandlung |
| gazete | gazete**ci** | Journalist |
| yol | yol**cu** | Reisender, Fahrgast |
| süt | süt**çü** | Milchmann |
| iş | iş**çi** | Arbeiter |
| futbol | futbol**cu** | Fußballspieler |

Ähnlich wie deutsch „-er“ (Bäcker, Fußballer).

### Form
- Vierfache Harmonie: -cı, -ci, -cu, -cü.
- Nach f s t k ç ş h p: **ç** (kitapçı, işçi, sütçü).

### Person oder Ort?
Oft beides: *kitapçı* = Buchhändler oder Buchhandlung, *balıkçı* = Fischer oder Fischrestaurant.

### Nicht alle Berufe
*öğretmen, doktor, mühendis* sind eigene Wörter.`,
    bs: `## Imenica + -CI = osoba koja prodaje, pravi ili radi X

| imenica | + -CI | značenje |
|---|---|---|
| kitap | kitap**çı** | knjižar, knjižara |
| gazete | gazete**ci** | novinar |
| yol | yol**cu** | putnik |
| süt | süt**çü** | mljekar |
| iş | iş**çi** | radnik |
| futbol | futbol**cu** | fudbaler |

### Oblik
- Četverostruka harmonija: -cı, -ci, -cu, -cü.
- Iza f s t k ç ş h p: **ç** (kitapçı, işçi, sütçü).

### Osoba ili mjesto?
Često oboje: *kitapçı* = knjižar ili knjižara, *balıkçı* = ribar, ribarnica ili riblji restoran.

### Veza s bosanskim
Bosanski nastavak **-džija / -čija** je upravo turski -CI: *kahvedžija* (kahveci), *ašćija* (aşçı), *sahadžija* (saatçi), *ćevabdžija* (kebapçı), *buregdžija* (börekçi), *dućandžija* (dükkâncı). Ako znaš bosanski, već znaš ovaj nastavak!

### Nisu sva zanimanja na -CI
*öğretmen, doktor, mühendis* su posebne riječi.`,
  },
  rules: [
    ['-CI after voiced sounds // nach stimmhaften Lauten // iza zvučnih glasova', '-cı -ci -cu -cü. // -cı -ci -cu -cü. // -cı -ci -cu -cü.', [
      ['gazeteci, yolcu, simitçi', 'journalist, passenger, simit seller // Journalist, Fahrgast, Simitverkäufer // novinar, putnik, prodavač simita'],
    ]],
    ['-ÇI after f s t k ç ş h p // nach f s t k ç ş h p // iza f s t k ç ş h p', '-çı -çi -çu -çü. // -çı -çi -çu -çü. // -çı -çi -çu -çü.', [
      ['kitapçı, işçi, sütçü, balıkçı', 'bookseller, worker, milkman, fisherman // Buchhändler, Arbeiter, Milchmann, Fischer // knjižar, radnik, mljekar, ribar'],
    ]],
  ],
  mist: [
    ['kitapcı', 'kitapçı', 'After p: ç. // Nach p: ç. // Iza p: ç.'],
    ['gazetçi', 'gazeteci', 'The noun stays complete. // Das Nomen bleibt vollständig. // Imenica ostaje cijela.'],
    ['öğretmenci', 'öğretmen', 'Not every job takes -CI. // Nicht jeder Beruf hat -CI. // Nemaju sva zanimanja -CI.'],
  ],
  x: [
    Z('affix_exercise', 'çiçek___ · saat___ · kahve___ · su___', ['çi :: çi,ci,çı', 'çi :: çi,ci,çı', 'ci :: ci,çi,cı', 'cu :: cu,çu,cü']),
    M('word_matching', [['kahveci', 'kahvedžija'], ['aşçı', 'ašćija'], ['saatçi', 'sahadžija'], ['kebapçı', 'ćevabdžija']], { i: 'Match the Turkish and Bosnian words. // Ordne türkische und bosnische Wörter zu. // Spoji turske i bosanske riječi.' }),
    I('write_word', 'Form: someone who sells fish (balık) // Bilde: jemand, der Fisch verkauft // Napravi: osoba koja prodaje ribu', 'balıkçı'),
  ],
  rel: 'consonant-assimilation vowel-harmony-four-way',
};
