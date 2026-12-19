const { C, Z, I, O, M, K } = require('../../h');

const t3 = (s) => `${s} // ${s} // ${s}`;

module.exports = [
{
  id: 'de-g-adversative-connectors', cat: 'connectors',
  title: 'Contrast: während, wohingegen, im Gegensatz zu, stattdessen, vielmehr // Karşıtlık: während, wohingegen, im Gegensatz zu, stattdessen, vielmehr // Suprotnost: während, wohingegen, im Gegensatz zu, stattdessen, vielmehr',
  exp: {
    en: `**Adversative** connectors contrast two facts (A ↔ B). Unlike *zwar … aber* (concession), they put two things **side by side**.

**1. Subordinating conjunctions (verb at the end)**
- **während** – "whereas, while": ***Während** Solarstrom billig ist, bleibt die Speicherung teuer.* (Careful: *während* can also be temporal = "while/during".)
- **wohingegen** – "whereas" (formal, only after the main clause): *Wind ist sauber, **wohingegen** Kohle viel CO₂ ausstößt.*

**2. Adverbs / connectors (position 1 → inversion, or middle field)**
- **dagegen / hingegen / demgegenüber** – "on the other hand": *Kohle ist günstig. Sie ist **dagegen** schlecht fürs Klima.*
- **stattdessen** – "instead": *Das Dorf wollte kein Windrad. **Stattdessen** baute es eine Solaranlage.*
- **vielmehr** – "rather" (corrects a negated statement): *Das ist kein Rückschritt. Es ist **vielmehr** ein Neuanfang.*
- **sondern** (position 0) after a negation: *nicht teuer, **sondern** günstig*.

**3. Prepositions**
- **im Gegensatz zu** + Dat: ***Im Gegensatz zu** Kohle ist Wind sauber.*
- **anders als** + nominative/case of the compared element: ***Anders als** Kohle ist Wind sauber.*
- **entgegen** + Dat (formal, "contrary to"): ***Entgegen** allen Erwartungen sank der Preis.*
- **statt / anstelle** + Gen: ***Statt** neuer Kohlekraftwerke …*`,
    tr: `**Karşıtlık** bağlaçları iki olguyu karşılaştırır (A ↔ B). *zwar … aber*'den (kabul) farklı olarak iki şeyi **yan yana** koyarlar.

**1. Yan cümle bağlaçları (fiil sonda)**
- **während** – "-ken, oysa": ***Während** Solarstrom billig ist, bleibt die Speicherung teuer.* — Güneş elektriği ucuzken depolama pahalı kalıyor. (Dikkat: *während* zaman anlamında da kullanılır.)
- **wohingegen** – "oysa ki" (resmî, sadece ana cümleden sonra): *Wind ist sauber, **wohingegen** Kohle viel CO₂ ausstößt.*

**2. Zarflar (1. konum → devrik yapı, ya da orta alan)**
- **dagegen / hingegen / demgegenüber** – "buna karşılık"
- **stattdessen** – "bunun yerine": ***Stattdessen** baute es eine Solaranlage.* — Bunun yerine bir güneş santrali kurdu.
- **vielmehr** – "aksine, daha çok" (olumsuz bir ifadeyi düzeltir): *Es ist **vielmehr** ein Neuanfang.*
- **sondern** (0. konum) olumsuzluktan sonra: *nicht teuer, **sondern** günstig*.

**3. Edatlar**
- **im Gegensatz zu** + Dat: ***Im Gegensatz zu** Kohle ist Wind sauber.* — Kömürün aksine rüzgâr temizdir.
- **anders als**: ***Anders als** Kohle ist Wind sauber.*
- **entgegen** + Dat (resmî, "-e rağmen, aksine"): ***Entgegen** allen Erwartungen sank der Preis.* — Tüm beklentilerin aksine fiyat düştü.
- **statt / anstelle** + Gen: ***Statt** neuer Kohlekraftwerke …* — Yeni kömür santralleri yerine …`,
    bs: `**Adverzativni** veznici suprotstavljaju dvije činjenice (A ↔ B). Za razliku od *zwar … aber* (dopuštanje), stavljaju dvije stvari **jednu pored druge**.

**1. Zavisni veznici (glagol na kraju)**
- **während** – "dok, a": ***Während** Solarstrom billig ist, bleibt die Speicherung teuer.* — Dok je solarna struja jeftina, skladištenje ostaje skupo. (Pažnja: *während* može biti i vremensko = "dok, tokom".)
- **wohingegen** – "dok, a nasuprot tome" (formalno, samo iza glavne rečenice): *Wind ist sauber, **wohingegen** Kohle viel CO₂ ausstößt.*

**2. Prilozi (prvo mjesto → inverzija, ili srednje polje)**
- **dagegen / hingegen / demgegenüber** – "nasuprot tome"
- **stattdessen** – "umjesto toga": ***Stattdessen** baute es eine Solaranlage.* — Umjesto toga izgradilo je solarnu elektranu.
- **vielmehr** – "naprotiv, prije" (ispravlja negiranu tvrdnju): *Es ist **vielmehr** ein Neuanfang.*
- **sondern** (pozicija 0) nakon negacije: *nicht teuer, **sondern** günstig*.

**3. Prijedlozi**
- **im Gegensatz zu** + Dat: ***Im Gegensatz zu** Kohle ist Wind sauber.* — Za razliku od uglja, vjetar je čist.
- **anders als**: ***Anders als** Kohle ist Wind sauber.*
- **entgegen** + Dat (formalno, "suprotno"): ***Entgegen** allen Erwartungen sank der Preis.* — Suprotno svim očekivanjima cijena je pala.
- **statt / anstelle** + Gen: ***Statt** neuer Kohlekraftwerke …* — Umjesto novih termoelektrana na ugalj …`,
  },
  rules: [
    [t3('während / wohingegen'), 'subordinate clause: A ↔ B // yan cümle: A ↔ B // zavisna rečenica: A ↔ B',
     [['Während Windkraft im Norden stark ausgebaut ist, gibt es im Süden noch wenige Anlagen.', "While wind power is well developed in the north, there are still few installations in the south. // Rüzgâr enerjisi kuzeyde çok gelişmişken güneyde henüz az sayıda tesis var. // Dok je energija vjetra na sjeveru jako razvijena, na jugu još ima malo postrojenja."]]],
    [t3('dagegen / stattdessen / vielmehr'), 'adverbs: inversion in position 1 // zarflar: 1. konumda devrik // prilozi: inverzija na prvom mjestu',
     [['Die Gemeinde baute kein Gaskraftwerk. Stattdessen investierte sie in Solaranlagen.', "The municipality didn't build a gas power plant. Instead it invested in solar systems. // Belediye gaz santrali kurmadı. Bunun yerine güneş enerjisi sistemlerine yatırım yaptı. // Općina nije izgradila plinsku elektranu. Umjesto toga uložila je u solarne sisteme."]]],
    [t3('im Gegensatz zu + Dat / entgegen + Dat / statt + Gen'), 'nominal style // nominal üslup // nominalni stil',
     [['Im Gegensatz zu fossilen Energieträgern sind Sonne und Wind unbegrenzt verfügbar.', "Unlike fossil fuels, sun and wind are available without limit. // Fosil yakıtların aksine güneş ve rüzgâr sınırsızdır. // Za razliku od fosilnih goriva, sunce i vjetar su neograničeno dostupni."]]],
  ],
  mist: [
    ['Wind ist sauber, wohingegen Kohle stößt viel CO₂ aus.', 'Wind ist sauber, wohingegen Kohle viel CO₂ ausstößt.', 'wohingegen → verb at the end. // fiil sonda. // glagol na kraju.'],
    ['Im Gegensatz zur Kohle Wind ist sauber.', 'Im Gegensatz zur Kohle ist Wind sauber.', 'The prepositional phrase fills position 1 → verb next. // 1. konum dolu → hemen fiil. // Prijedložni izraz na prvom mjestu → odmah glagol.'],
    ['Das ist nicht teuer, aber günstig.', 'Das ist nicht teuer, sondern günstig.', 'After a negation, correction with sondern. // Olumsuzluktan sonra düzeltme: sondern. // Nakon negacije ispravka sa sondern.'],
  ],
  x: [
    I('sentence_transformation', 'Verbinden Sie mit „während“: Strom aus Sonne ist günstig. Die Speicherung ist teuer.', ['Während Strom aus Sonne günstig ist, ist die Speicherung teuer.', 'Strom aus Sonne ist günstig, während die Speicherung teuer ist.']),
    I('sentence_transformation', 'Mit „im Gegensatz zu“: Kohle schadet dem Klima, Wind nicht.', ['Im Gegensatz zu Kohle schadet Wind dem Klima nicht.', 'Im Gegensatz zur Kohle schadet Wind dem Klima nicht.']),
    Z('fill_blank', 'Das Projekt ist kein Verlust. Es ist ___ eine Investition in die Zukunft.', [['vielmehr', ['vielmehr', 'stattdessen', 'während']]]),
    C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Stattdessen fuhr sie mit dem Zug.', 'Stattdessen sie fuhr mit dem Zug.', 'Stattdessen, dass sie mit dem Zug fuhr.'], 0),
  ],
  rel: ['de-g-zwar-aber', 'de-g-connecting-adverbs', 'de-g-causal-connectors'],
},
];
