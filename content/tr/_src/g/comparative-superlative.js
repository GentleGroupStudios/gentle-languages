const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-comparative-superlative', level: 'A2', cat: 'adjectives',
  t: 'Comparing: daha, en, -DAn, kadar // Vergleichen: daha, en, -DAn, kadar // Poređenje: daha, en, -DAn, kadar', tr: 'Karşılaştırma',
  e: {
    en: `## Bigger, the biggest, as big as

Turkish adjectives never change. You add small words instead.

### Comparative: (-DAn) **daha** + adjective
- *İstanbul **daha** büyük.* – Istanbul is bigger.
- *İstanbul Ankara'**dan** (daha) büyük.* – Istanbul is bigger than Ankara.

"than" = the **ablative -DAn** on the thing you compare with. With -DAn, *daha* is optional.

### Superlative: **en** + adjective
- *Türkiye'nin **en** büyük şehri İstanbul.* – Türkiye's biggest city is Istanbul.
- *Sınıfın **en** uzun öğrencisi* – the tallest student in the class

Note the noun gets a possessive: *şehr-i, öğrenci-si* ("its city").

### Less: daha az
*Bu kahve daha az şekerli.* – This coffee has less sugar.

### Equality: **kadar**
- *Sen**in kadar** uzunum.* – I'm as tall as you. (pronouns take the genitive: benim, senin, onun kadar)
- *Ali **kadar** çalışkan.* – as hard-working as Ali

### With adverbs and verbs
*Daha hızlı konuş!* – Speak faster! *En çok çayı seviyorum.* – I like tea most of all. *Daha çok / daha az* = more / less.`,
    de: `## Größer, am größten, so groß wie

Türkische Adjektive verändern sich nie. Man fügt kleine Wörter hinzu.

### Komparativ: (-DAn) **daha** + Adjektiv
- *İstanbul **daha** büyük.* – Istanbul ist größer.
- *İstanbul Ankara'**dan** (daha) büyük.* – Istanbul ist größer als Ankara.

„als“ = **Ablativ -DAn** am Vergleichswort. Mit -DAn ist *daha* optional.

### Superlativ: **en** + Adjektiv
*Türkiye'nin **en** büyük şehri* – die größte Stadt der Türkei (Nomen mit Possessivendung).

### Weniger: daha az
*daha az şekerli* – mit weniger Zucker.

### Gleichheit: **kadar**
*Senin kadar uzunum.* – Ich bin so groß wie du. (Pronomen im Genitiv)

### Mit Verben
*Daha hızlı konuş!* – Sprich schneller! *En çok çayı seviyorum.* – Am liebsten mag ich Tee.`,
    bs: `## Veći, najveći, velik kao

U bosanskom se pridjev mijenja (*velik – veći – najveći*). U turskom ostaje isti, dodaju se male riječi.

### Komparativ: (-DAn) **daha** + pridjev
- *İstanbul **daha** büyük.* – Istanbul je veći.
- *İstanbul Ankara'**dan** (daha) büyük.* – Istanbul je veći od Ankare.

„od“ = **ablativ -DAn**, baš kao bosansko *od* + genitiv. Uz -DAn, *daha* nije obavezno.

### Superlativ: **en** + pridjev
*Türkiye'nin **en** büyük şehri* – najveći grad Turske (imenica s posvojnim nastavkom).

### Manje: daha az
*daha az şekerli* – s manje šećera.

### Jednakost: **kadar**
*Senin kadar uzunum.* – Visok sam kao ti. (zamjenice u genitivu)

### Uz glagole
*Daha hızlı konuş!* – Govori brže! *En çok çayı seviyorum.* – Najviše volim čaj.`,
  },
  rules: [
    ['X -DAn (daha) Adj // X -DAn (daha) Adj // X -DAn (daha) Adj', 'Ablative = than. // Ablativ = als. // Ablativ = od.', [
      ['Tren otobüsten daha hızlı.', 'The train is faster than the bus. // Der Zug ist schneller als der Bus. // Voz je brži od autobusa.'],
      ['Ben kardeşimden iki yaş büyüğüm.', 'I\'m two years older than my brother. // Ich bin zwei Jahre älter als mein Bruder. // Dvije godine sam stariji od brata.'],
    ]],
    ['en + Adj // en + Adj // en + Adj', 'Superlative. // Superlativ. // Superlativ.', [
      ['Bu, menünün en pahalı yemeği.', 'This is the most expensive dish on the menu. // Das ist das teuerste Gericht auf der Karte. // Ovo je najskuplje jelo na meniju.'],
    ]],
    ['kadar // kadar // kadar', 'as … as. // so … wie. // kao, koliko.', [
      ['Bursa İstanbul kadar kalabalık değil.', 'Bursa isn\'t as crowded as Istanbul. // Bursa ist nicht so voll wie Istanbul. // Bursa nije prenapučena kao Istanbul.'],
    ]],
  ],
  mist: [
    ['İstanbul daha büyük Ankara.', 'İstanbul Ankara\'dan daha büyük.', 'The compared item takes -DAn and comes first. // Das Vergleichswort mit -DAn steht vorne. // Riječ s -DAn stoji ispred.'],
    ['Ankara\'den', 'Ankara\'dan', 'Harmony with the last vowel (a). // Harmonie nach dem letzten Vokal. // Harmonija po zadnjem vokalu.'],
    ['en büyük şehir Türkiye\'nin', 'Türkiye\'nin en büyük şehri', 'Genitive first, possessive on the noun. // Genitiv zuerst, Possessiv am Nomen. // Genitiv prvo, posvojni nastavak na imenici.'],
  ],
  x: [
    Z('affix_exercise', 'Kahve çay___ daha pahalı. · Ankara İzmir___ daha soğuk. · Kedi köpek___ küçük.', ['dan :: dan,den,tan', 'den :: den,dan,ten', 'ten :: ten,den,tan']),
    C('correct_sentence_selection', 'Istanbul is the biggest city in Türkiye. // Istanbul ist die größte Stadt der Türkei. // Istanbul je najveći grad u Turskoj.', ['İstanbul Türkiye\'nin en büyük şehri.', 'İstanbul Türkiye\'nin daha büyük şehir.', 'İstanbul en büyük Türkiye şehir.'], 0),
    I('translate_sentence', 'Translate: My brother is taller than me. // Übersetze: Mein Bruder ist größer als ich. // Prevedi: Brat mi je viši od mene.', 'Kardeşim benden daha uzun.|Kardeşim benden uzun.|Erkek kardeşim benden daha uzun.|Ağabeyim benden daha uzun.'),
  ],
  rel: 'ablative-case adjectives genitive-case possessive-suffixes',
};
