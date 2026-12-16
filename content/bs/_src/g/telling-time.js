const { C, Z, I } = require('../h');
module.exports = {
  id: 'bs-g-telling-time', cat: 'numbers',
  t: 'Telling the time // Die Uhrzeit // Saat söyleme',
  e: [
    '**Koliko je sati?** – What time is it? **U koliko sati?** – At what time?\n\nThe hour follows the number rule: **1 sat, 2–4 sata, 5–12 sati**: *Sada je jedan sat. Sada je tri sata. Sada je sedam sati.*\n\n| time | everyday | official (24 h) |\n|---|---|---|\n| 5:00 | pet sati | pet sati / sedamnaest sati |\n| 5:10 | pet i deset | sedamnaest i deset |\n| 5:15 | pet i petnaest / pet i četvrt | sedamnaest i petnaest |\n| 5:30 | **pola šest** | sedamnaest i trideset |\n| 5:45 | četvrt do šest / petnaest do šest | sedamnaest i četrdeset pet |\n| 5:50 | deset do šest | sedamnaest i pedeset |\n\n⚠️ **pola šest** = 5:30 (half *to* six), not 6:30.\n\n**At** = **u**: *u tri sata, u pola osam, u podne, u ponoć*. **From … to** = **od … do** + genitive: *od osam do četiri*.\n\nParts of the day: *ujutro, prije podne, u podne, popodne, navečer, noću*.',
    '**Koliko je sati?** – Wie spät ist es? **U koliko sati?** – Um wie viel Uhr?\n\nDie Stunde folgt der Zahlenregel: **1 sat, 2–4 sata, 5–12 sati**.\n\n| Uhrzeit | Alltag | offiziell |\n|---|---|---|\n| 5:00 | pet sati | sedamnaest sati |\n| 5:10 | pet i deset | sedamnaest i deset |\n| 5:15 | pet i četvrt | sedamnaest i petnaest |\n| 5:30 | **pola šest** | sedamnaest i trideset |\n| 5:45 | četvrt do šest | sedamnaest i četrdeset pet |\n| 5:50 | deset do šest | sedamnaest i pedeset |\n\n**pola šest** = halb sechs – genau wie im Deutschen! *četvrt do šest* = Viertel vor sechs.\n\n**Um** = **u**: *u tri sata, u pola osam*. **Von … bis** = **od … do** + Genitiv.\n\nTageszeiten: *ujutro, prije podne, u podne, popodne, navečer, noću*.',
    '**Koliko je sati?** – Saat kaç? **U koliko sati?** – Saat kaçta?\n\nSaat sayı kuralına uyar: **1 sat, 2–4 sata, 5–12 sati**.\n\n| saat | günlük | resmî |\n|---|---|---|\n| 5:00 | pet sati | sedamnaest sati |\n| 5:10 | pet i deset (beşi on geçiyor) | sedamnaest i deset |\n| 5:15 | pet i četvrt (beşi çeyrek geçiyor) | sedamnaest i petnaest |\n| 5:30 | **pola šest** (beş buçuk) | sedamnaest i trideset |\n| 5:45 | četvrt do šest (altıya çeyrek var) | sedamnaest i četrdeset pet |\n| 5:50 | deset do šest (altıya on var) | sedamnaest i pedeset |\n\n⚠️ **pola šest** = 5.30 (“altının yarısı”), 6.30 değil!\n\n**-de** = **u**: *u tri sata* (saat üçte). **-den … -e kadar** = **od … do** + tamlayan.\n\nGünün bölümleri: *ujutro, prije podne, u podne, popodne, navečer, noću*.',
  ],
  rules: [
    ['Hours // Stunden // Saatler', '1 sat, 2–4 sata, 5+ sati. // 1 sat, 2–4 sata, 5+ sati. // 1 sat, 2–4 sata, 5+ sati.', [['Sada su tačno četiri sata.', 'It’s exactly four o’clock now. // Jetzt ist es genau vier Uhr. // Şimdi saat tam dört.']]],
    ['Half past // halb // buçuk', 'pola + next hour. // pola + nächste Stunde. // pola + sonraki saat.', [['Voz kreće u pola devet.', 'The train leaves at half past eight. // Der Zug fährt um halb neun. // Tren sekiz buçukta kalkıyor.']]],
  ],
  mist: [
    ['pola šest (= 6:30)', 'pola sedam (= 6:30)', 'Pola + the next hour. // pola + die nächste Stunde. // pola + sonraki saat.'],
    ['pet sata', 'pet sati', '5+ takes sati. // 5+ mit sati. // 5+ sati alır.'],
    ['na tri sata', 'u tri sata', '“At” a time = u. // „um“ = u. // “saat …-de” = u.'],
  ],
  x: [
    C('mc_comprehension', '6:30 = ?', ['pola sedam', 'pola šest', 'šest i pola'], 0),
    Z('fill_blank', 'Radim od ___ (8) do ___ (4).', ['osam', 'četiri'], 'I work from eight to four. // Ich arbeite von acht bis vier. // Sekizden dörde kadar çalışıyorum.'),
    I('translate_sentence', 'Translate: “What time is it?” // Übersetze: „Wie spät ist es?“ // Çevirin: “Saat kaç?”', 'Koliko je sati?|Koliko je sati|Koliko je sati sada?'),
  ],
  rel: ['bs-g-numbers-genitive', 'bs-g-time-expressions'],
};
