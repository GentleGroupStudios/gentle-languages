const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-als-ob', cat: 'conjunctions',
  title: 'Unreal comparison: als ob / als wenn / als + Konjunktiv II // Gerçek dışı karşılaştırma: als ob / als wenn / als + Konjunktiv II // Nestvarno poređenje: als ob / als wenn / als + Konjunktiv II',
  exp: {
    en: `To say that something **seems** a certain way (but probably isn't), German uses **als ob** or **als wenn** + Konjunktiv II – English *as if / as though*.

*Er tut so, **als ob** er alles **wüsste**.* — He acts as if he knew everything.
*Die Werbung klingt, **als wenn** das Produkt Wunder **wirken würde**.*

**Word order:** *als ob / als wenn* → verb at the end.
**Short form with *als*:** the verb comes **directly after *als*** (inversion): *Er tut so, **als wüsste** er alles.* — very common in writing.

**Time:**
| same time | earlier |
|---|---|
| *…, als ob sie müde **wäre**.* | *…, als ob sie nicht geschlafen **hätte**.* |
| *…, als **wäre** sie müde.* | *…, als **hätte** sie nicht geschlafen.* |
| *…, als ob es **regnen würde**.* | *…, als ob er gerade **angekommen wäre**.* |

Typical introductions: *so tun, als ob* (to pretend), *aussehen, als ob*, *klingen / sich anhören, als ob*, *Es scheint, als ob*, *sich fühlen, als ob*.

In spoken German the indicative is also heard (*Es sieht aus, als ob es regnet*), especially when the comparison may be true. Konjunktiv II stresses that it is **not real or doubtful**.`,
    tr: `Bir şeyin belli bir şekilde **göründüğünü** (ama muhtemelen öyle olmadığını) söylemek için Almanca **als ob** ya da **als wenn** + Konjunktiv II kullanır – Türkçedeki *-mış gibi* yapısı.

*Er tut so, **als ob** er alles **wüsste**.* — Her şeyi biliyormuş gibi davranıyor.
*Die Werbung klingt, **als wenn** das Produkt Wunder **wirken würde**.* — Reklam, ürün mucize yaratacakmış gibi geliyor.

**Sözcük sırası:** *als ob / als wenn* → fiil sonda.
**als ile kısa biçim:** fiil **doğrudan als'tan sonra** gelir: *Er tut so, **als wüsste** er alles.* — yazı dilinde çok yaygın.

**Zaman:**
| aynı zaman | daha önce |
|---|---|
| *…, als ob sie müde **wäre**.* (yorgunmuş gibi) | *…, als ob sie nicht geschlafen **hätte**.* (uyumamış gibi) |
| *…, als **wäre** sie müde.* | *…, als **hätte** sie nicht geschlafen.* |

Tipik girişler: *so tun, als ob* (-mış gibi yapmak), *aussehen, als ob* (-mış gibi görünmek), *klingen, als ob*, *Es scheint, als ob*, *sich fühlen, als ob*.

Konuşmada haber kipi de duyulur (*Es sieht aus, als ob es regnet*); Konjunktiv II karşılaştırmanın **gerçek dışı ya da şüpheli** olduğunu vurgular.`,
    bs: `Da bi se reklo da nešto **izgleda** na određeni način (ali vjerovatno nije), njemački koristi **als ob** ili **als wenn** + Konjunktiv II – bosansko *kao da*.

*Er tut so, **als ob** er alles **wüsste**.* — Pravi se kao da sve zna.
*Die Werbung klingt, **als wenn** das Produkt Wunder **wirken würde**.* — Reklama zvuči kao da proizvod čini čuda.

**Red riječi:** *als ob / als wenn* → glagol na kraju.
**Kratki oblik s als:** glagol dolazi **odmah iza als**: *Er tut so, **als wüsste** er alles.* — vrlo često u pisanom jeziku.

**Vrijeme:**
| istovremeno | ranije |
|---|---|
| *…, als ob sie müde **wäre**.* (kao da je umorna) | *…, als ob sie nicht geschlafen **hätte**.* (kao da nije spavala) |
| *…, als **wäre** sie müde.* | *…, als **hätte** sie nicht geschlafen.* |

Pažnja: bosansko *kao da* koristi indikativ (*kao da sve zna*), a njemački Konjunktiv II (*als ob er alles wüsste*). Tipični uvodi: *so tun, als ob* (praviti se da), *aussehen, als ob*, *klingen, als ob*, *Es scheint, als ob*, *sich fühlen, als ob*.

U govoru se čuje i indikativ (*Es sieht aus, als ob es regnet*); Konjunktiv II naglašava da poređenje **nije stvarno ili je sumnjivo**.`,
  },
  rules: [
    ['als ob / als wenn + verb at the end // als ob / als wenn + fiil sonda // als ob / als wenn + glagol na kraju',
     'Konjunktiv II: wäre, hätte, würde + inf., strong forms (wüsste, käme). // Konjunktiv II: wäre, hätte, würde + mastar. // Konjunktiv II: wäre, hätte, würde + infinitiv.',
     [['Sie redet, als ob sie die Chefin wäre.', "She talks as if she were the boss. // Patronmuş gibi konuşuyor. // Priča kao da je ona šefica."]]],
    ['als + verb immediately // als + fiil hemen ardından // als + glagol odmah iza',
     'Same meaning, shorter: als wäre, als hätte, als könnte. // Aynı anlam, daha kısa. // Isto značenje, kraće.',
     [['Das Model lächelt, als hätte es nie Probleme.', "The model smiles as if she never had any problems. // Model hiç sorunu yokmuş gibi gülümsüyor. // Model se smiješi kao da nikad nema problema."]]],
    ['Past: hätte/wäre + participle // Geçmiş: hätte/wäre + ortaç // Prošlost: hätte/wäre + particip',
     'For something earlier than the main clause. // Ana cümleden önceki bir şey için. // Za nešto što je bilo prije glavne rečenice.',
     [['Er sah aus, als wäre er die ganze Nacht gelaufen.', "He looked as if he had been running all night. // Bütün gece koşmuş gibi görünüyordu. // Izgledao je kao da je cijelu noć trčao."]]],
  ],
  mist: [
    ['Er tut so, als ob er alles weiß.', 'Er tut so, als ob er alles wüsste.', 'Unreal → Konjunktiv II (indicative is colloquial). // Gerçek dışı → Konjunktiv II. // Nestvarno → Konjunktiv II.'],
    ['Er tut so, als er wüsste alles.', 'Er tut so, als wüsste er alles.', 'After als: verb first. // als\'tan sonra önce fiil. // Iza als: prvo glagol.'],
    ['Sie sieht aus, als ob sie wäre müde.', 'Sie sieht aus, als ob sie müde wäre.', 'als ob: verb at the end. // als ob: fiil sonda. // als ob: glagol na kraju.'],
  ],
  x: [
    I('sentence_transformation', 'Kurzform mit „als“: Er tut so, als ob er krank wäre.', ['Er tut so, als wäre er krank.']),
    Z('fill_blank', 'Du siehst aus, als ob du einen Geist gesehen ___.', [['hättest', ['hättest', 'hast', 'würdest']]]),
    O('word_ordering', 'Bilden Sie den Satz.', 'Die Werbung || verspricht, || als || könnte || man || mit dieser Creme || zehn Jahre jünger || aussehen.'),
    C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Sie tut so, als hätte sie nichts gehört.', 'Sie tut so, als sie hätte nichts gehört.', 'Sie tut so, als ob hätte sie nichts gehört.'], 0),
  ],
  rel: ['de-g-konjunktiv-ii-present', 'de-g-konjunktiv-ii-past', 'de-g-als-wenn'],
},
];
