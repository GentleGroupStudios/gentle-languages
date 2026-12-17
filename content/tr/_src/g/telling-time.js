const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-telling-time', cat: 'time',
  t: 'Telling the time: Saat kaç? Saat kaçta? // Die Uhrzeit: Saat kaç? Saat kaçta? // Koliko je sati? U koliko sati?', tr: 'Saatler',
  e: {
    en: `## Two questions, two sets of forms

| | Saat kaç? (What time is it?) | Saat kaçta? (At what time?) |
|---|---|---|
| 3:00 | Saat üç. | Saat üç**te**. |
| 3:30 | Saat üç buçuk. | Saat üç buçuk**ta**. |
| 12:30 | Saat yarım. | Saat yarım**da**. |
| 3:10 | Saat üç**ü** on **geçiyor**. | Saat üç**ü** on **geçe**. |
| 3:15 | Saat üç**ü** çeyrek **geçiyor**. | Saat üç**ü** çeyrek **geçe**. |
| 3:50 | Saat dörd**e** on **var**. | Saat dörd**e** on **kala**. |
| 3:45 | Saat dörd**e** çeyrek **var**. | Saat dörd**e** çeyrek **kala**. |

- **Past** the hour: hour in the **accusative** (-(y)I): biri, ikiyi, üçü, dördü, beşi, altıyı, yediyi, sekizi, dokuzu, onu, on biri, on ikiyi.
- **To** the hour: hour in the **dative** (-(y)A): bire, ikiye, üçe, dörde, beşe, altıya, yediye, sekize, dokuza, ona, on bire, on ikiye.
- *buçuk* = "and a half": üç buçuk = 3:30 (careful, German speakers: not "halb drei"!).

### Digital / official time
Timetables, TV and offices use the 24-hour clock read as numbers: *14.40* = **on dört kırk**, *saat 9.05* = **dokuz sıfır beş**.

### Morning, evening
*sabah yedide* (at 7 a.m.), *akşam yedide* (at 7 p.m.), *gece on birde* (at 11 p.m.), *öğleden sonra üçte* (at 3 p.m.).

### From … until …
*dokuzdan beşe kadar* (from nine to five).`,
    de: `## Zwei Fragen, zwei Formenreihen

| | Saat kaç? (Wie spät ist es?) | Saat kaçta? (Um wie viel Uhr?) |
|---|---|---|
| 3:00 | Saat üç. | Saat üç**te**. |
| 3:30 | Saat üç buçuk. | Saat üç buçuk**ta**. |
| 12:30 | Saat yarım. | Saat yarım**da**. |
| 3:10 | Saat üç**ü** on **geçiyor**. | Saat üç**ü** on **geçe**. |
| 3:50 | Saat dörd**e** on **var**. | Saat dörd**e** on **kala**. |

- **Nach**: Stunde im **Akkusativ** (üçü, dördü, altıyı …).
- **Vor**: Stunde im **Dativ** (üçe, dörde, altıya …).
- **Achtung**: *üç buçuk* = 3:30 = „halb VIER“! Das Türkische zählt von der vergangenen Stunde aus.

### Digitale Zeit
Fahrpläne: *14.40* = **on dört kırk**.

### Tageszeit
*sabah yedide* (um 7 Uhr morgens), *akşam yedide* (um 19 Uhr).

### Von … bis …
*dokuzdan beşe kadar* (von neun bis fünf).`,
    bs: `## Dva pitanja, dva niza oblika

| | Saat kaç? (Koliko je sati?) | Saat kaçta? (U koliko sati?) |
|---|---|---|
| 3:00 | Saat üç. | Saat üç**te**. |
| 3:30 | Saat üç buçuk. | Saat üç buçuk**ta**. |
| 12:30 | Saat yarım. | Saat yarım**da**. |
| 3:10 | Saat üç**ü** on **geçiyor**. | Saat üç**ü** on **geçe**. |
| 3:50 | Saat dörd**e** on **var**. | Saat dörd**e** on **kala**. |

- **Poslije** punog sata: sat u **akuzativu** (üçü, dördü, altıyı …).
- **Do** punog sata: sat u **dativu** (üçe, dörde, altıya …).
- *üç buçuk* = tri i po – kao u bosanskom.

### Digitalno vrijeme
Redovi vožnje: *14.40* = **on dört kırk**.

### Doba dana
*sabah yedide* (u sedam ujutro), *akşam yedide* (u sedam navečer).

### Od … do …
*dokuzdan beşe kadar* (od devet do pet).`,
  },
  rules: [
    ['Past: geçiyor / geçe // Nach: geçiyor / geçe // Poslije: geçiyor / geçe', 'Hour + accusative. // Stunde + Akkusativ. // Sat + akuzativ.', [
      ['Saat beşi yirmi geçiyor. – Beşi yirmi geçe.', 'It\'s 5:20. – At 5:20. // Es ist 5:20. – Um 5:20. // Pet i dvadeset je. – U pet i dvadeset.'],
    ]],
    ['To: var / kala // Vor: var / kala // Do: var / kala', 'Hour + dative. // Stunde + Dativ. // Sat + dativ.', [
      ['Saat altıya beş var. – Altıya beş kala.', 'It\'s 5:55. – At 5:55. // Es ist 5:55. – Um 5:55. // Pet do šest je. – U pet do šest.'],
    ]],
  ],
  mist: [
    ['Saat üçe on geçiyor.', 'Saat üçü on geçiyor.', 'Past → accusative. // Nach → Akkusativ. // Poslije → akuzativ.'],
    ['Saat dördü on var.', 'Saat dörde on var.', 'To → dative. // Vor → Dativ. // Do → dativ.'],
    ['Saat üçte on geçiyor (= at 3:10)', 'Saat üçü on geçe', '"At" uses geçe/kala, not -DA. // „Um“ mit geçe/kala. // „U“ s geçe/kala.'],
  ],
  x: [
    M('word_matching', [['2:20', 'ikiyi yirmi geçiyor'], ['2:40', 'üçe yirmi var'], ['2:30', 'iki buçuk'], ['3:00', 'üç']]),
    Z('affix_exercise', 'Saat altı___ on geçe geliyorum. Saat yedi___ çeyrek kala çıkıyorum.', ['yı :: yı,ya,da', 'ye :: ye,yi,de']),
    I('translate_sentence', 'Translate: The shop is open from nine to six. // Übersetze: Der Laden ist von neun bis sechs geöffnet. // Prevedi: Radnja je otvorena od devet do šest.', 'Dükkân dokuzdan altıya kadar açık.|Dükkan dokuzdan altıya kadar açık.|Mağaza dokuzdan altıya kadar açık.'),
  ],
  rel: 'accusative-case dative-case locative-case time-expressions numbers',
};
