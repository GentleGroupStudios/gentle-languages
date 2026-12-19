const { C, Z, I, O, M, K } = require('../../h');

const t3 = (s) => `${s} // ${s} // ${s}`;

module.exports = [
{
  id: 'de-g-temporal-connectors-advanced', cat: 'connectors',
  title: 'Advanced temporal connectors: sobald, solange, sooft, bis, ehe, kaum dass, seitdem // İleri düzey zaman bağlaçları // Napredni vremenski veznici',
  exp: {
    en: `Beyond *wenn, als, während, nachdem, bevor*, B2 texts use more precise temporal conjunctions. All introduce subordinate clauses (verb at the end).

| conjunction | meaning | example |
|---|---|---|
| **sobald** | as soon as (immediately after) | *Sobald die Ware ankommt, informieren wir Sie.* |
| **solange** | as long as (same duration / condition) | *Solange die Preise niedrig sind, kaufen die Leute.* |
| **sooft** | whenever, every time | *Sooft ich dort bin, kaufe ich Kaffee.* |
| **bis** | until | *Wir warten, bis der Container entladen ist.* |
| **ehe** | before (formal = bevor) | *Ehe das Produkt im Laden liegt, reist es um die Welt.* |
| **seit(dem)** | since (from a point until now) | *Seitdem das Gesetz gilt, müssen Firmen berichten.* |
| **kaum dass** | no sooner … than, hardly … when | *Kaum dass das Gesetz in Kraft war, gab es Kritik.* |

**Tenses**
- *sobald, nachdem, kaum dass*: the action in the clause is often **completed first** → Perfekt/Plusquamperfekt: *Sobald ich die Unterlagen **erhalten habe**, melde ich mich.*
- *seitdem*: with ongoing states, **present** tense in both parts: *Seitdem sie in Wien **lebt**, **arbeitet** sie bei einer Exportfirma.*
- *solange* + negation can mean *until*: *Solange du nicht bezahlst, liefern wir nicht.*

**kaum dass** also exists as a main-clause pattern with inverted word order: *Kaum **war** das Gesetz in Kraft, (da) **gab** es Kritik.*`,
    tr: `*wenn, als, während, nachdem, bevor* dışında B2 metinleri daha kesin zaman bağlaçları kullanır. Hepsi yan cümle başlatır (fiil sonda).

- **sobald** – -ır -maz: *Sobald die Ware ankommt, informieren wir Sie.* (Mal gelir gelmez sizi bilgilendiririz.)
- **solange** – -dığı sürece: *Solange die Preise niedrig sind, kaufen die Leute.*
- **sooft** – her ne zaman: *Sooft ich dort bin, kaufe ich Kaffee.*
- **bis** – -e kadar: *Wir warten, bis der Container entladen ist.*
- **ehe** – -meden önce (resmî, = bevor): *Ehe das Produkt im Laden liegt, reist es um die Welt.*
- **seit(dem)** – -den beri: *Seitdem das Gesetz gilt, müssen Firmen berichten.*
- **kaum dass** – -ır -maz (hemen ardından): *Kaum dass das Gesetz in Kraft war, gab es Kritik.*

**Zamanlar**
- *sobald, kaum dass*: yan cümledeki eylem çoğunlukla **önce tamamlanır** → Perfekt/Plusquamperfekt.
- *seitdem* + süren durum: iki kısımda da **şimdiki zaman**: *Seitdem sie in Wien lebt, arbeitet sie …*
- *solange* + olumsuzluk = -medikçe: *Solange du nicht bezahlst, liefern wir nicht.*

**kaum** ana cümlede devrik yapıyla da kullanılır: *Kaum war das Gesetz in Kraft, gab es Kritik.*`,
    bs: `Osim *wenn, als, während, nachdem, bevor*, tekstovi na B2 nivou koriste preciznije vremenske veznike. Svi uvode zavisne rečenice (glagol na kraju).

- **sobald** – čim: *Sobald die Ware ankommt, informieren wir Sie.* (Čim roba stigne, obavijestit ćemo Vas.)
- **solange** – dok god / sve dok: *Solange die Preise niedrig sind, kaufen die Leute.*
- **sooft** – kad god: *Sooft ich dort bin, kaufe ich Kaffee.*
- **bis** – dok ne / sve do: *Wir warten, bis der Container entladen ist.*
- **ehe** – prije nego (formalno, = bevor): *Ehe das Produkt im Laden liegt, reist es um die Welt.*
- **seit(dem)** – otkad: *Seitdem das Gesetz gilt, müssen Firmen berichten.*
- **kaum dass** – tek što, jedva da: *Kaum dass das Gesetz in Kraft war, gab es Kritik.*

**Vremena**
- *sobald, kaum dass*: radnja u zavisnoj rečenici često je **prije završena** → perfekt/pluskvamperfekt.
- *seitdem* + trajno stanje: u oba dijela **prezent**: *Seitdem sie in Wien lebt, arbeitet sie …*
- *solange* + negacija = dok ne: *Solange du nicht bezahlst, liefern wir nicht.*

**kaum** postoji i u glavnoj rečenici s inverzijom: *Kaum war das Gesetz in Kraft, gab es Kritik.*`,
  },
  rules: [
    [t3('sobald / kaum dass'), 'immediately after // hemen ardından // odmah nakon',
     [['Sobald der Vertrag unterschrieben ist, beginnt die Produktion.', "As soon as the contract is signed, production starts. // Sözleşme imzalanır imzalanmaz üretim başlar. // Čim ugovor bude potpisan, počinje proizvodnja."]]],
    [t3('solange / sooft'), 'same duration / every time // aynı süre / her seferinde // isto trajanje / svaki put',
     [['Solange Transport so billig ist, lohnt es sich, im Ausland zu produzieren.', "As long as transport is so cheap, it pays to produce abroad. // Taşımacılık bu kadar ucuz olduğu sürece yurt dışında üretmek kârlı. // Dok god je transport tako jeftin, isplati se proizvoditi u inostranstvu."]]],
    [t3('ehe / bis / seitdem'), 'before / until / since // önce / -e kadar / -den beri // prije / do / otkad',
     [['Seitdem die Löhne gestiegen sind, verlagern manche Firmen ihre Produktion.', "Since wages have risen, some companies are relocating their production. // Ücretler arttığından beri bazı şirketler üretimlerini taşıyor. // Otkad su plate porasle, neke firme premještaju proizvodnju."]]],
  ],
  mist: [
    ['Sobald ich ankomme, rufe ich dich an an.', 'Sobald ich ankomme, rufe ich dich an.', 'Separable verb only once. // Ayrılabilen fiil bir kez. // Odvojivi glagol samo jednom.'],
    ['Kaum dass war das Gesetz in Kraft, …', 'Kaum dass das Gesetz in Kraft war, … / Kaum war das Gesetz in Kraft, …', 'kaum dass → verb at the end; kaum alone → inversion. // kaum dass → fiil sonda; tek kaum → devrik. // kaum dass → glagol na kraju; samo kaum → inverzija.'],
  ],
  x: [
    M('word_matching', [['sobald', 'as soon as'], ['solange', 'as long as'], ['sooft', 'whenever'], ['ehe', 'before']]),
    Z('fill_blank', '___ die Lieferung angekommen ist, schicken wir Ihnen die Rechnung.', [['Sobald', ['Sobald', 'Solange', 'Ehe']]]),
    Z('fill_blank', 'Wir können nicht liefern, ___ die Zahlung nicht eingegangen ist.', [['solange', ['solange', 'sooft', 'seitdem']]]),
    I('sentence_transformation', 'Verbinden Sie mit „seitdem“: Das Gesetz gilt. Firmen müssen Berichte schreiben.', ['Seitdem das Gesetz gilt, müssen Firmen Berichte schreiben.', 'Firmen müssen Berichte schreiben, seitdem das Gesetz gilt.']),
  ],
  rel: ['de-g-temporal-clauses', 'de-g-subordinate-clauses', 'de-g-adversative-connectors'],
},
];
