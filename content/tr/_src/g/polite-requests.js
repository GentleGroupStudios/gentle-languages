const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-polite-requests', level: 'A2', cat: 'communication',
  t: 'Polite requests: … alabilir miyim?, … verir misiniz? // Höfliche Bitten: … alabilir miyim?, … verir misiniz? // Ljubazne molbe: … alabilir miyim?, … verir misiniz?', tr: 'Kibar istekler',
  e: {
    en: `## Asking politely

From least to most polite:

| form | example | English |
|---|---|---|
| noun + **lütfen** | *Bir çay, lütfen.* | A tea, please. |
| **-mAk istiyorum** | *Hesabı ödemek istiyorum.* | I want to pay. |
| **… istiyorum / … rica ediyorum** | *Bir su rica ediyorum.* | I'd like a water. |
| **… alayım** (ordering) | *Ben mercimek çorbası alayım.* | I'll have lentil soup. |
| **… alabilir miyim?** | *Menüyü alabilir miyim?* | Can I have the menu? |
| **… verir misiniz?** / **getirir misiniz?** | *Tuzu verir misiniz?* | Would you pass the salt? |
| **… -(y)Abilir misiniz?** | *Biraz daha ekmek getirebilir misiniz?* | Could you bring a bit more bread? |

### Calling the waiter: Bakar mısınız?
Literally "Would you look?" – the standard way to get attention in a restaurant or shop. Never whistle or snap your fingers.

### How the forms work (preview)
- *alabilir miyim?* = al- + **-abil-** (can) + **-ir** (aorist) + **miyim** – you will learn -(y)Abil- in chapter 8.
- *verir misiniz?* = ver- + **-ir** (aorist) + **misiniz** – the aorist question sounds softer than the present continuous. Learn these as fixed phrases now.

### Useful answers
*Tabii, hemen!* (Of course, right away!) – *Buyurun.* (Here you are.) – *Maalesef kalmadı.* (Sorry, there's none left.)`,
    de: `## Höflich bitten

Von einfach bis sehr höflich:

| Form | Beispiel | Deutsch |
|---|---|---|
| Nomen + **lütfen** | *Bir çay, lütfen.* | Einen Tee, bitte. |
| **… istiyorum / rica ediyorum** | *Bir su rica ediyorum.* | Ich hätte gern ein Wasser. |
| **… alayım** (bestellen) | *Ben mercimek çorbası alayım.* | Ich nehme die Linsensuppe. |
| **… alabilir miyim?** | *Menüyü alabilir miyim?* | Kann ich die Karte haben? |
| **… verir misiniz?** | *Tuzu verir misiniz?* | Würden Sie mir das Salz geben? |
| **… -(y)Abilir misiniz?** | *Biraz ekmek getirebilir misiniz?* | Könnten Sie etwas Brot bringen? |

### Kellner rufen: Bakar mısınız?
Wörtlich „Würden Sie schauen?“ – entspricht „Entschuldigung!“ im Restaurant.

### Bauweise (Vorschau)
- *alabilir miyim?* = al- + **-abil-** (können) + **-ir** + **miyim** (Kapitel 8).
- *verir misiniz?* = ver- + **-ir** (Aorist) + **misiniz** – klingt wie deutsches „würden Sie …?“. Jetzt als feste Wendungen lernen.

### Antworten
*Tabii, hemen!* (Natürlich, sofort!) – *Buyurun.* (Bitte schön.) – *Maalesef kalmadı.* (Leider aus.)`,
    bs: `## Ljubazno tražiti

Od jednostavnog do vrlo ljubaznog:

| oblik | primjer | bosanski |
|---|---|---|
| imenica + **lütfen** | *Bir çay, lütfen.* | Jedan čaj, molim. |
| **… istiyorum / rica ediyorum** | *Bir su rica ediyorum.* | Molio bih vodu. |
| **… alayım** (naručivanje) | *Ben mercimek çorbası alayım.* | Ja ću čorbu od sočiva. |
| **… alabilir miyim?** | *Menüyü alabilir miyim?* | Mogu li dobiti meni? |
| **… verir misiniz?** | *Tuzu verir misiniz?* | Biste li mi dodali so? |
| **… -(y)Abilir misiniz?** | *Biraz ekmek getirebilir misiniz?* | Možete li donijeti još malo hljeba? |

### Dozivanje konobara: Bakar mısınız?
Doslovno „Hoćete li pogledati?“ – kao naše „Izvinite!“ u restoranu.

### Kako su oblici građeni (najava)
- *alabilir miyim?* = al- + **-abil-** (moći) + **-ir** + **miyim** (poglavlje 8).
- *verir misiniz?* = ver- + **-ir** (aorist) + **misiniz** – kao naše „biste li …?“. Za sada ih učite kao gotove izraze.

### Odgovori
*Tabii, hemen!* (Naravno, odmah!) – *Buyurun.* (Izvolite.) – *Maalesef kalmadı.* (Nažalost, nema više.)`,
  },
  rules: [
    ['Can I have …? // Kann ich … haben? // Mogu li dobiti …?', 'Object in the accusative if definite: menüyü, hesabı. // Bestimmtes Objekt im Akkusativ. // Određeni objekat u akuzativu.', [
      ['Hesabı alabilir miyim?', 'Can I have the bill? // Kann ich die Rechnung haben? // Mogu li dobiti račun?'],
      ['Bir bardak su alabilir miyim?', 'Can I have a glass of water? // Kann ich ein Glas Wasser haben? // Mogu li dobiti čašu vode?'],
    ]],
    ['Would you …? // Würden Sie …? // Biste li …?', 'Aorist + misiniz: verir, getirir, açar, kapatır. // Aorist + misiniz. // Aorist + misiniz.', [
      ['Pencereyi kapatır mısınız?', 'Would you close the window? // Würden Sie das Fenster schließen? // Biste li zatvorili prozor?'],
      ['Bize bir şey tavsiye eder misiniz?', 'Would you recommend something to us? // Würden Sie uns etwas empfehlen? // Biste li nam nešto preporučili?'],
    ]],
  ],
  mist: [
    ['Menü alabilir miyim?', 'Menüyü alabilir miyim?', 'The (specific) menu needs the accusative. // Die (bestimmte) Karte braucht den Akkusativ. // (Određeni) meni traži akuzativ.'],
    ['Bakıyor musunuz?', 'Bakar mısınız?', 'Use the aorist for the polite formula. // Höfliche Formel mit Aorist. // Ljubazna formula je u aoristu.'],
    ['Verir mısınız?', 'Verir misiniz?', 'Harmony follows verir (i): misiniz. // Harmonie nach verir: misiniz. // Harmonija po verir: misiniz.'],
  ],
  x: [
    C('appropriate_response', 'You want the waiter\'s attention. // Du willst den Kellner rufen. // Želiš dozvati konobara.', ['Bakar mısınız?', 'Bakıyorum.', 'Bak!'], 0),
    Z('fill_blank', 'Tuzu ver___ misiniz? · Hesabı al___ miyim?', ['ir :: ir,er,ır', 'abilir :: abilir,ebilir,ıyor'], 'Would you pass the salt? · Can I have the bill? // Würden Sie mir das Salz geben? · Kann ich die Rechnung haben? // Biste li mi dodali so? · Mogu li dobiti račun?'),
    I('translate_sentence', 'Translate politely: Could you bring some more bread? // Übersetze höflich: Könnten Sie noch etwas Brot bringen? // Prevedi ljubazno: Možete li donijeti još malo hljeba?', 'Biraz daha ekmek getirebilir misiniz?|Biraz daha ekmek getirir misiniz?|Biraz ekmek daha getirebilir misiniz?|Biraz ekmek daha getirir misiniz?'),
  ],
  rel: 'imperative imperative-polite aorist ability-ebil optative accusative-case',
};
