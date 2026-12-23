const { C, Z, I, K, M } = require('../h');
module.exports = {
  id: 'tr-g-concessive-advanced', level: 'C1', cat: 'syntax',
  t: 'Advanced concession: her ne kadar … -sA dA, -mAklA birlikte, -mAsInA karşın, kaldı ki, hâl böyleyken // Fortgeschrittene Konzession // Napredno dopuštanje', tr: 'İleri düzey karşıtlık ve kabul yapıları',
  e: {
    en: `## Conceding inside the sentence
| structure | meaning | example |
|---|---|---|
| *her ne kadar … -sA dA* | although (formal, frames the concession) | *Her ne kadar plan iyi görünse de bütçe yetersiz.* |
| *-mAklA birlikte* | although / while (written) | *Öneri cazip olmakla birlikte riskli.* |
| *-mAsInA karşın / rağmen* | despite …ing | *Yağmur yağmasına karşın maç oynandı.* |
| *-DIğI hâlde* | even though (often surprise / reproach) | *Söz verdiği hâlde gelmedi.* |
| *-sA bile* | even if | *Kazansak bile yetmez.* |
| *ne kadar … -sA dA* | however much … | *Ne kadar çalışsa da yetişemedi.* |
| *velev ki* (archaic, literary) | even if (supposing) | *Velev ki haklı olsun, üslubu yanlış.* |

## Conceding between sentences
- **Bununla birlikte / Buna karşın / Buna rağmen / Yine de** – nevertheless.
- **Gerçi … (ama)** – admittedly … (but): *Gerçi pahalı, ama kaliteli.*
- **Ne var ki / Gelgelelim / Ne ki** – however (narrative, written).
- **Hâl böyleyken** – this being so, and yet (points to a contradiction): *Kanıtlar ortada; hâl böyleyken karar değişmedi.*
- **Kaldı ki** – besides, and anyway (adds a stronger argument): *Bu proje pahalı; kaldı ki gerekli de değil.*
- **Üstelik** – moreover (adds, no contrast).
- **Buna mukabil** (formal) – in return / on the other hand.

## Concede-then-counter pattern
*Haklılık payı olduğunu kabul etmekle birlikte …* / *Bir noktaya kadar hak veriyorum; ne var ki …* – the standard move in balanced argument.`,
    de: `## Einräumung im Satz
*her ne kadar … -sA dA* (obwohl, formell), *-mAklA birlikte* (obgleich, schriftlich), *-mAsInA karşın/rağmen* (trotz), *-DIğI hâlde* (obwohl – oft Vorwurf), *-sA bile* (selbst wenn), *ne kadar … -sA dA* (so sehr … auch), *velev ki* (literarisch: selbst angenommen).
## Zwischen Sätzen
*Bununla birlikte, Buna karşın, Yine de* (dennoch); *Gerçi … ama* (zwar … aber); *Ne var ki, Gelgelelim, Ne ki* (jedoch); *Hâl böyleyken* (und trotzdem – Widerspruch); *Kaldı ki* (zumal, außerdem – stärkeres Argument); *Üstelik* (überdies); *Buna mukabil* (dagegen, formell).
## Muster: einräumen, dann widersprechen
*Bir noktaya kadar hak veriyorum; ne var ki …*`,
    bs: `## Dopuštanje u rečenici
*her ne kadar … -sA dA* (iako, formalno), *-mAklA birlikte* (premda, pisano), *-mAsInA karşın/rağmen* (uprkos), *-DIğI hâlde* (iako – često prijekor), *-sA bile* (čak i ako), *ne kadar … -sA dA* (koliko god), *velev ki* (književno: pa makar).
## Između rečenica
*Bununla birlikte, Buna karşın, Yine de* (ipak); *Gerçi … ama* (doduše … ali); *Ne var ki, Gelgelelim, Ne ki* (međutim); *Hâl böyleyken* (a ipak – protivrječnost); *Kaldı ki* (uostalom, k tome – jači argument); *Üstelik* (štaviše); *Buna mukabil* (s druge strane, formalno).
## Obrazac: priznaj, pa ospori
*Bir noktaya kadar hak veriyorum; ne var ki …*`,
  },
  rules: [
    ['Formal "although" // Formelles „obwohl“ // Formalno „iako“', 'her ne kadar … -sA dA / -mAklA birlikte', [
      ['Her ne kadar yorgun olsa da toplantıya katıldı.', 'Although she was tired, she attended the meeting. // Obwohl sie müde war … // Iako je bila umorna, prisustvovala je sastanku.'],
      ['Rapor kapsamlı olmakla birlikte bazı eksikler içeriyor.', 'Although the report is comprehensive, it has some gaps. // Obgleich umfassend … // Iako je izvještaj sveobuhvatan, ima nekih nedostataka.'],
    ]],
    ['Pointing out a contradiction // Widerspruch aufzeigen // Ukazivanje na protivrječnost', 'hâl böyleyken', [
      ['Uzmanlar uyardı; hâl böyleyken hiçbir önlem alınmadı.', 'Experts warned; and yet no measures were taken. // Und trotzdem … // Stručnjaci su upozorili; a ipak nije preduzeta nikakva mjera.'],
    ]],
    ['Adding a stronger argument // Stärkeres Argument // Jači argument', 'kaldı ki', [
      ['Bu kadar acele etmeye gerek yok; kaldı ki son tarih daha gelmedi.', 'There\'s no need to rush; besides, the deadline hasn\'t even come. // Zumal … // Nema potrebe žuriti; uostalom, rok još nije ni došao.'],
    ]],
  ],
  mist: [
    ['Her ne kadar pahalı, ama aldım.', 'Her ne kadar pahalı olsa da aldım.', 'her ne kadar needs -sA dA (or -sA bile), not ama. // her ne kadar braucht -sA dA. // her ne kadar traži -sA dA.'],
    ['Yorgun olmakla birlikte, ama çalıştı.', 'Yorgun olmakla birlikte çalıştı.', 'Don\'t double the contrast with ama. // Nicht doppelt mit ama. // Ne udvostručuj suprotnost s ama.'],
    ['Kaldı ki = however (contrast).', 'Kaldı ki = besides (adds a stronger point).', 'kaldı ki reinforces the same line of argument. // verstärkt das Argument. // pojačava isti argument.'],
  ],
  x: [
    Z('fill_blank', 'Her ne kadar haklı ___ da üslubu sert. · Öneri cazip olmak___ birlikte riskli.', ['olsa :: olsa,olur,oldu', 'la :: la,ta,dan']),
    M('word_matching', [['hâl böyleyken', 'and yet (contradiction) // und trotzdem // a ipak'], ['kaldı ki', 'besides // zumal // uostalom'], ['ne var ki', 'however // jedoch // međutim'], ['-mAklA birlikte', 'although // obgleich // iako']]),
    I('sentence_transformation', 'Rewrite with -mAklA birlikte: Proje pahalı, ama gerekli. → Proje … // Mit -mAklA birlikte. // S -mAklA birlikte.', 'pahalı olmakla birlikte gerekli|Proje pahalı olmakla birlikte gerekli.'),
    C('multiple_choice_translation', 'Even if we win, it won\'t be enough. // Selbst wenn wir gewinnen … // Čak i ako pobijedimo, neće biti dovoljno.', ['Kazansak bile yetmeyecek.', 'Kazandığımız hâlde yetmeyecek.', 'Kazanmakla yetmeyecek.'], 0),
    K('word_categorization', [['contrast // Gegensatz // suprotnost', ['ne var ki', 'buna karşın', 'hâl böyleyken']], ['addition // Ergänzung // dodavanje', ['kaldı ki', 'üstelik']]]),
  ],
  rel: 'concessive-clauses concessive-ragmen discourse-connectors negation-advanced conditional-formal hedging-modality',
};
