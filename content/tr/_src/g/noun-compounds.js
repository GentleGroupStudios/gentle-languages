const { C, Z, I, K } = require('../h');
module.exports = {
  id: 'tr-g-noun-compounds', cat: 'nouns',
  t: 'Noun compounds: yatak odası, Türk kahvesi // Nominalkomposita: yatak odası, Türk kahvesi // Imeničke složenice: yatak odası, Türk kahvesi', tr: 'Belirtisiz isim tamlaması',
  e: {
    en: `## Noun + noun-(s)I

| first noun | second noun + -(s)I | meaning |
|---|---|---|
| yatak (bed) | oda**sı** (room) | bedroom |
| Türk | kahve**si** | Turkish coffee |
| çay | bardağ**ı** | tea glass |
| İstanbul | Üniversite**si** | Istanbul University |
| otobüs | durağ**ı** | bus stop |

The first noun has **no ending**; it says what kind. The second noun takes the 3rd-person possessive -(s)I (four-way harmony; after a vowel -sI).

### Compound vs. genitive construction
- *çay bardağı* – a tea glass (type of glass) → compound.
- *çayın bardağı* – the glass of the (specific) tea → genitive construction (ch. 8).
- *Ali'nin odası* – Ali's room (a specific owner).

### Adding more endings
- **Possessive** replaces -(s)I: *yatak odam* (my bedroom), *yatak odanız*.
- **Case**: add **n**: *yatak odası**n**da* (in the bedroom), *Türk kahvesi**n**i* (the Turkish coffee, acc.).
- **Plural** before -(s)I: *yatak oda**lar**ı* (bedrooms).

### Some compounds are written as one word
*buzdolabı* (fridge), *hanımeli* (honeysuckle), *kahvaltı* – learn them as words.

### Place words
*masanın üstünde, evin önünde* use the same -(s)I + n: üst-ü-n-de.`,
    de: `## Nomen + Nomen-(s)I

| erstes Nomen | zweites Nomen + -(s)I | Bedeutung |
|---|---|---|
| yatak (Bett) | oda**sı** (Zimmer) | Schlafzimmer |
| Türk | kahve**si** | türkischer Kaffee |
| çay | bardağ**ı** | Teeglas |
| otobüs | durağ**ı** | Bushaltestelle |

Wie das deutsche Kompositum (Bett+zimmer), aber das **zweite** Wort bekommt die Endung -(s)I.

### Kompositum vs. Genitiv
- *çay bardağı* – ein Teeglas (Art) → Kompositum.
- *çayın bardağı* – das Glas des (bestimmten) Tees → Genitiv.

### Weitere Endungen
- Possessiv ersetzt -(s)I: *yatak odam* (mein Schlafzimmer).
- Kasus mit **n**: *yatak odasında*.
- Plural vor -(s)I: *yatak odaları*.

### Zusammengeschrieben
*buzdolabı, kahvaltı*.`,
    bs: `## Imenica + imenica-(s)I

| prva imenica | druga imenica + -(s)I | značenje |
|---|---|---|
| yatak (krevet) | oda**sı** (soba) | spavaća soba |
| Türk | kahve**si** | turska kafa |
| çay | bardağ**ı** | čaša za čaj |
| otobüs | durağ**ı** | autobuska stanica |

Bosanski ovdje često koristi pridjev (spavaća soba, turska kafa) ili „za“ (čaša za čaj); turski stavlja dvije imenice jednu do druge, a **druga** dobija -(s)I.

### Složenica i genitiv
- *çay bardağı* – čaša za čaj (vrsta) → složenica.
- *çayın bardağı* – čaša tog čaja → genitiv.

### Ostali nastavci
- Posvojni nastavak zamjenjuje -(s)I: *yatak odam* (moja spavaća soba).
- Padež s **n**: *yatak odasında*.
- Množina ispred -(s)I: *yatak odaları*.

### Pišu se zajedno
*buzdolabı, kahvaltı*.`,
  },
  rules: [
    ['Form // Form // Oblik', 'N1 + N2-(s)I. // N1 + N2-(s)I. // N1 + N2-(s)I.', [
      ['Türk kahvesi, çay bardağı, yatak odası', 'Turkish coffee, tea glass, bedroom // türkischer Kaffee, Teeglas, Schlafzimmer // turska kafa, čaša za čaj, spavaća soba'],
    ]],
    ['With endings // Mit Endungen // S nastavcima', 'Possessive replaces -(s)I; case after n. // Possessiv ersetzt -(s)I; Kasus nach n. // Posvojni zamjenjuje -(s)I; padež iza n.', [
      ['yatak odam – yatak odasında', 'my bedroom – in the bedroom // mein Schlafzimmer – im Schlafzimmer // moja spavaća soba – u spavaćoj sobi'],
    ]],
  ],
  mist: [
    ['yatak oda', 'yatak odası', 'The second noun needs -(s)I. // Das zweite Nomen braucht -(s)I. // Druga imenica treba -(s)I.'],
    ['yatak odasım', 'yatak odam', 'The possessive replaces -sI. // Possessiv ersetzt -sI. // Posvojni zamjenjuje -sI.'],
    ['yatak odasıda', 'yatak odasında', 'Add n before the case ending. // n vor der Kasusendung. // n ispred padežnog nastavka.'],
  ],
  x: [
    Z('affix_exercise', 'otobüs durağ___ · Türk kahve___ · su bardağ___', ['ı :: ı,sı,i', 'si :: si,i,sı', 'ı :: ı,sı,ü']),
    C('correct_sentence_selection', 'Which is correct? // Was ist richtig? // Šta je tačno?', ['Çocuklar oturma odasında.', 'Çocuklar oturma odasıda.', 'Çocuklar oturma odada.'], 0),
    I('translate_sentence', 'Translate: Where is the bus stop? // Übersetze: Wo ist die Bushaltestelle? // Prevedi: Gdje je autobuska stanica?', 'Otobüs durağı nerede?'),
  ],
  rel: 'genitive-case possessive-suffixes locative-case buffer-consonants',
};
