const { C, Z, I, O, M, K } = require('../../h');

const t3 = (s) => `${s} // ${s} // ${s}`;

module.exports = [
{
  id: 'de-g-argumentation-connectors', cat: 'connectors',
  title: 'Connectors for argumentation: adding, contrasting, concluding // Tartışma bağlaçları: ekleme, karşıtlık, sonuç // Veznici za argumentaciju: dodavanje, suprotstavljanje, zaključivanje',
  exp: {
    en: `A good argument needs **signposts** that show the reader how ideas relate. Most of these connectors are **adverbs** (position 1 → inversion, or middle field).

| function | connectors | example |
|---|---|---|
| **ordering** | *erstens, zweitens, zunächst, des Weiteren, schließlich, zum einen … zum anderen* | ***Zum einen** ist es billiger, **zum anderen** schneller.* |
| **adding** | *außerdem, zudem, darüber hinaus, ferner (formal), hinzu kommt, dass …* | ***Zudem** spricht die Statistik dafür.* |
| **giving an example** | *beispielsweise, etwa, so (zeigt …)* | ***So** zeigen Umfragen, dass …* |
| **contrasting / weighing** | *demgegenüber, andererseits, dem steht entgegen, dass …, allerdings* | ***Demgegenüber** steht das Argument der Kosten.* |
| **conceding** | *zwar … aber, zugegeben, es mag sein, dass …* | ***Zugegeben**, das kostet Geld.* |
| **concluding** | *folglich, somit, daher, demnach, insgesamt, abschließend, alles in allem* | ***Folglich** sollte das Wahlalter sinken.* |

**Fixed phrases for positions**
- *Dafür spricht, dass … / Ein weiteres Argument ist …*
- *Dagegen lässt sich einwenden, dass … / Kritiker halten dagegen, dass …*
- *Wägt man die Argumente ab, so …* · *Unterm Strich …*

**Register:** *ferner, somit, demnach, demgegenüber* are formal (essays, reports); *außerdem, deshalb, aber* are neutral.`,
    tr: `İyi bir argüman, okura fikirlerin birbiriyle ilişkisini gösteren **işaretlere** ihtiyaç duyar. Bu bağlaçların çoğu **zarftır** (1. konum → devrik yapı ya da orta alan).

- **Sıralama:** *erstens, zweitens, zunächst, des Weiteren, schließlich, zum einen … zum anderen* — ***Zum einen** ist es billiger, **zum anderen** schneller.* — Bir yandan daha ucuz, öte yandan daha hızlı.
- **Ekleme:** *außerdem, zudem, darüber hinaus, ferner (resmî), hinzu kommt, dass …* — ***Zudem** spricht die Statistik dafür.* — Üstelik istatistik de bunu destekliyor.
- **Örnek:** *beispielsweise, etwa, so* — ***So** zeigen Umfragen, dass …*
- **Karşılaştırma / tartma:** *demgegenüber, andererseits, dem steht entgegen, dass …* — ***Demgegenüber** steht das Argument der Kosten.* — Buna karşı maliyet argümanı duruyor.
- **Kabul:** *zwar … aber, zugegeben, es mag sein, dass …*
- **Sonuç:** *folglich, somit, daher, demnach, insgesamt, abschließend, alles in allem* — ***Folglich** sollte das Wahlalter sinken.* — Dolayısıyla seçme yaşı düşürülmeli.

**Kalıplar:** *Dafür spricht, dass … / Dagegen lässt sich einwenden, dass … / Wägt man die Argumente ab, so …*
**Üslup:** *ferner, somit, demnach, demgegenüber* resmîdir; *außerdem, deshalb, aber* nötrdür.`,
    bs: `Dobar argument treba **putokaze** koji čitatelju pokazuju kako su ideje povezane. Većina ovih veznika su **prilozi** (prvo mjesto → inverzija, ili srednje polje).

- **Redoslijed:** *erstens, zweitens, zunächst, des Weiteren, schließlich, zum einen … zum anderen* — ***Zum einen** ist es billiger, **zum anderen** schneller.* — S jedne strane je jeftinije, s druge brže.
- **Dodavanje:** *außerdem, zudem, darüber hinaus, ferner (formalno), hinzu kommt, dass …* — ***Zudem** spricht die Statistik dafür.* — Osim toga, i statistika govori u prilog tome.
- **Primjer:** *beispielsweise, etwa, so* — ***So** zeigen Umfragen, dass …*
- **Suprotstavljanje / odvagivanje:** *demgegenüber, andererseits, dem steht entgegen, dass …* — ***Demgegenüber** steht das Argument der Kosten.* — Nasuprot tome stoji argument troškova.
- **Dopuštanje:** *zwar … aber, zugegeben, es mag sein, dass …*
- **Zaključak:** *folglich, somit, daher, demnach, insgesamt, abschließend, alles in allem* — ***Folglich** sollte das Wahlalter sinken.* — Prema tome, starosnu granicu za glasanje treba sniziti.

**Fraze:** *Dafür spricht, dass … / Dagegen lässt sich einwenden, dass … / Wägt man die Argumente ab, so …*
**Registar:** *ferner, somit, demnach, demgegenüber* su formalni; *außerdem, deshalb, aber* neutralni.`,
  },
  rules: [
    [t3('zudem / darüber hinaus / ferner'), 'adding an argument // argüman ekleme // dodavanje argumenta',
     [['Darüber hinaus würde die Reform das Interesse junger Menschen an Politik stärken.', "In addition, the reform would strengthen young people's interest in politics. // Bunun ötesinde reform, gençlerin siyasete ilgisini artırır. // Osim toga, reforma bi ojačala interes mladih za politiku."]]],
    [t3('demgegenüber / dem steht entgegen, dass …'), 'counter-position // karşı görüş // suprotni stav',
     [['Dem steht entgegen, dass viele Sechzehnjährige sich noch kaum mit Politik beschäftigen.', "Against this is the fact that many sixteen-year-olds hardly engage with politics yet. // Buna karşı, birçok on altı yaşındakinin henüz siyasetle pek ilgilenmediği gerçeği var. // Tome se suprotstavlja činjenica da se mnogi šesnaestogodišnjaci još jedva bave politikom."]]],
    [t3('folglich / somit / alles in allem'), 'conclusion // sonuç // zaključak',
     [['Alles in allem überwiegen somit die Vorteile.', "All in all, the advantages therefore outweigh the disadvantages. // Sonuç olarak avantajlar ağır basıyor. // Sve u svemu, prednosti dakle prevladavaju."]]],
  ],
  mist: [
    ['Zudem die Kosten sind niedrig.', 'Zudem sind die Kosten niedrig.', 'Adverb in position 1 → verb next. // 1. konumda zarf → hemen fiil. // Prilog na prvom mjestu → odmah glagol.'],
    ['Zum einen ist es billig, zum zweiten schnell.', 'Zum einen ist es billig, zum anderen schnell.', 'Fixed pair: zum einen … zum anderen. // Sabit çift. // Stalni par.'],
  ],
  x: [
    K('word_categorization', [['ergänzen', ['zudem', 'darüber hinaus', 'ferner']], ['abwägen / Gegensatz', ['demgegenüber', 'andererseits']], ['schlussfolgern', ['folglich', 'somit', 'alles in allem']]]),
    O('sentence_ordering', 'Ordnen Sie die Teile einer Argumentation.', 'Zunächst möchte ich die Ausgangslage darstellen. || Dafür spricht vor allem, dass … || Zudem zeigt ein Beispiel aus der Schweiz, dass … || Demgegenüber steht das Argument der Kosten. || Alles in allem überwiegen jedoch die Vorteile.', { unit: 'sentence' }),
    Z('fill_blank', 'Das Projekt ist teuer. ___ ist es ökologisch sinnvoll.', [['Andererseits', ['Andererseits', 'Folglich', 'Zudem']]]),
    I('grammar_correction', 'Korrigieren Sie: Folglich wir sollten handeln.', ['Folglich sollten wir handeln.']),
  ],
  rel: ['de-g-connecting-adverbs', 'de-g-zwar-aber', 'de-g-causal-connectors', 'de-g-adversative-connectors'],
},
];
