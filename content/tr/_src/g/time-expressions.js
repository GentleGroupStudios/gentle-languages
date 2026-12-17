const { C, Z, I, K } = require('../h');
module.exports = {
  id: 'tr-g-time-expressions', cat: 'time',
  t: 'Time expressions: today, on Monday, in May // Zeitangaben: heute, am Montag, im Mai // Vremenski izrazi: danas, u ponedjeljak, u maju', tr: 'Zaman ifadeleri',
  e: {
    en: `## When? – Ne zaman?

| type | form | example |
|---|---|---|
| days | no ending (+ günü) | *pazartesi (günü)* – on Monday |
| parts of the day | -(y)In / akşam | *sabahleyin, akşam* (ch. 15) |
| months | locative | *mayısta, ekimde* |
| years | locative | *2026'da* |
| seasons | locative or -In | *ilkbaharda, sonbaharda* / *yazın, kışın* |
| last / this / next | no ending | *geçen hafta, bu ay, gelecek yıl* |
| every | her + noun | *her gün, her hafta* |
| per | locative | *haftada iki gün* (twice a week) |

### Dates
Day (cardinal) + month: *1 Ocak* = bir ocak. *Bugün ayın kaçı?* – *On beşi.* Full date: *15 Mayıs 2026*. In a date month names start with a capital letter; otherwise they are lowercase: *mayısta*.

### Relative words
dün (yesterday), bugün (today), yarın (tomorrow), şimdi (now), sonra (later), önce (before) – no ending.

### Ago / in (preview)
*iki gün önce* (two days ago), *iki gün sonra* (in two days) – chapter 15.`,
    de: `## Wann? – Ne zaman?

| Art | Form | Beispiel |
|---|---|---|
| Tage | ohne Endung (+ günü) | *pazartesi (günü)* – am Montag |
| Monate | Lokativ | *mayısta* – im Mai |
| Jahre | Lokativ | *2026'da* |
| Jahreszeiten | Lokativ oder -In | *ilkbaharda* / *yazın, kışın* |
| letzte / diese / nächste | ohne Endung | *geçen hafta, bu ay, gelecek yıl* |
| jeden | her + Nomen | *her gün* |
| pro | Lokativ | *haftada iki gün* (zweimal pro Woche) |

### Datum
Grundzahl + Monat: *1 Ocak* = bir ocak. *Bugün ayın kaçı? – On beşi.* Monatsnamen im Datum groß, sonst klein.

### Relativ
dün, bugün, yarın, şimdi, sonra, önce – ohne Endung.`,
    bs: `## Kada? – Ne zaman?

| vrsta | oblik | primjer |
|---|---|---|
| dani | bez nastavka (+ günü) | *pazartesi (günü)* – u ponedjeljak |
| mjeseci | lokativ | *mayısta* – u maju |
| godine | lokativ | *2026'da* – 2026. godine |
| godišnja doba | lokativ ili -In | *ilkbaharda* / *yazın* (ljeti), *kışın* (zimi) |
| prošli / ovaj / sljedeći | bez nastavka | *geçen hafta, bu ay, gelecek yıl* |
| svaki | her + imenica | *her gün* |
| po, puta | lokativ | *haftada iki gün* (dva dana sedmično) |

### Datumi
Glavni broj + mjesec: *1 Ocak* = bir ocak. *Bugün ayın kaçı? – On beşi.* Mjeseci se u datumu pišu velikim, inače malim slovom.

### Relativni izrazi
dün, bugün, yarın, şimdi, sonra, önce – bez nastavka.`,
  },
  rules: [
    ['No ending // Ohne Endung // Bez nastavka', 'Days, geçen/bu/gelecek, her. // Tage, geçen/bu/gelecek, her. // Dani, geçen/bu/gelecek, her.', [
      ['Cuma günü / gelecek hafta / her gün', 'on Friday / next week / every day // am Freitag / nächste Woche / jeden Tag // u petak / sljedeće sedmice / svaki dan'],
    ]],
    ['Locative // Lokativ // Lokativ', 'Months, years, seasons. // Monate, Jahre, Jahreszeiten. // Mjeseci, godine, godišnja doba.', [
      ['Ağustosta / 2030\'da / sonbaharda', 'in August / in 2030 / in autumn // im August / 2030 / im Herbst // u augustu / 2030. / u jesen'],
    ]],
  ],
  mist: [
    ['geçen haftada', 'geçen hafta', 'No ending with geçen/bu/gelecek. // Keine Endung. // Bez nastavka.'],
    ['Mayısta 15', '15 Mayıs\'ta / 15 mayısta', 'Day before month. // Tag vor Monat. // Dan ispred mjeseca.'],
    ['pazartesi\'de', 'pazartesi (günü)', 'Days need no ending. // Tage ohne Endung. // Dani bez nastavka.'],
  ],
  x: [
    K('word_categorization', [['+ -DA', ['mayıs', 'ilkbahar', '2026']], ['no ending // ohne Endung // bez nastavka', ['pazartesi', 'geçen hafta', 'her gün']]]),
    Z('fill_blank', 'Tatilim ___ başlıyor. (in July) // im Juli // u julu', ['temmuzda :: temmuzda,temmuz,temmuzu']),
    I('translate_sentence', 'Translate: I work every day. // Übersetze: Ich arbeite jeden Tag. // Prevedi: Radim svaki dan.', 'Her gün çalışıyorum.|Ben her gün çalışıyorum.'),
  ],
  rel: 'locative-case ordinal-numbers telling-time numbers',
};
