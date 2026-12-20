const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-hedging-academic', cat: 'modality',
  title: 'Academic hedging: es ist anzunehmen, dass …; vermutlich; den Ergebnissen zufolge // Akademik temkin dili // Akademsko ograđivanje',
  exp: {
    en: `Good scientific communication marks **how certain** a statement is. German has a rich toolkit for this "hedging" (*Abschwächung, Vorsichtsformulierungen*).

**1. Adverbs of probability (from high to low)**
*sicher / zweifellos → höchstwahrscheinlich → wahrscheinlich / vermutlich → möglicherweise / eventuell / unter Umständen → kaum*

**2. Impersonal and modal constructions**
- *Es ist anzunehmen / davon auszugehen, dass …* (It can be assumed that …)
- *Es deutet einiges darauf hin, dass …* / *Die Daten legen nahe, dass …*
- *Es scheint, dass … / X scheint … zu …*
- *Es lässt sich (nicht) ausschließen, dass …*
- Modal verbs: *Das **dürfte** an … liegen* (probably), *Das **könnte** bedeuten …*

**3. Limiting the scope**
*nach bisherigem Kenntnisstand, soweit bekannt, in der untersuchten Stichprobe, zumindest bei Erwachsenen, unter Laborbedingungen*

**4. Konjunktiv II for caution**: *Man **könnte** einwenden, … / Das **würde** bedeuten, … / Es **wäre** voreilig, daraus zu schließen, …*

**5. Distancing from sources** (marking reported information)
- *den Autoren **zufolge**, **laut** der Studie, **nach Angaben** der Forschenden*
- Konjunktiv I: *Die Forscher betonen, der Effekt **sei** klein.*
- *angeblich* (allegedly – doubt), *vermeintlich* (supposedly, but wrongly), *mutmaßlich* (presumably, legal), *offenbar / offensichtlich* (apparently / obviously).

**Balance**: Too many hedges sound vague; none at all sounds unscientific. Hedge where the evidence is uncertain, not everywhere.`,
    tr: `İyi bilim iletişimi bir ifadenin **ne kadar kesin** olduğunu belirtir. Almancada bunun için zengin bir araç seti var.

**1. Olasılık zarfları (yüksekten düşüğe)**: *sicher / zweifellos → höchstwahrscheinlich → wahrscheinlich / vermutlich → möglicherweise / eventuell → kaum*

**2. Kişisiz ve kiplik yapılar**
- *Es ist anzunehmen, dass …* – … varsayılabilir.
- *Es deutet einiges darauf hin, dass …* – Bazı bulgular …'e işaret ediyor.
- *Die Daten legen nahe, dass …* – Veriler …'i düşündürüyor.
- *Es lässt sich nicht ausschließen, dass …* – … dışlanamaz.
- *Das dürfte an … liegen.* – Muhtemelen …'den kaynaklanıyor.

**3. Kapsamı sınırlamak**: *nach bisherigem Kenntnisstand, soweit bekannt, in der untersuchten Stichprobe, unter Laborbedingungen*

**4. Temkin için Konjunktiv II**: *Man könnte einwenden … / Es wäre voreilig, daraus zu schließen …*

**5. Kaynaklardan mesafe**: *den Autoren zufolge, laut der Studie*; Konjunktiv I: *Die Forscher betonen, der Effekt sei klein.*; *angeblich* (güya – şüphe), *vermeintlich* (sözde, ama yanlış), *offenbar* (anlaşılan).

**Denge**: Fazla temkin belirsiz, hiç temkin bilim dışı duyulur.`,
    bs: `Dobra naučna komunikacija označava **koliko je sigurna** neka tvrdnja. Njemački za to ima bogat alat.

**1. Prilozi vjerovatnoće (od visoke ka niskoj)**: *sicher / zweifellos → höchstwahrscheinlich → wahrscheinlich / vermutlich → möglicherweise / eventuell → kaum*

**2. Bezlične i modalne konstrukcije**
- *Es ist anzunehmen, dass …* – Može se pretpostaviti da …
- *Es deutet einiges darauf hin, dass …* – Ponešto ukazuje na to da …
- *Die Daten legen nahe, dass …* – Podaci sugerišu da …
- *Es lässt sich nicht ausschließen, dass …* – Ne može se isključiti da …
- *Das dürfte an … liegen.* – To je vjerovatno zbog …

**3. Ograničavanje opsega**: *nach bisherigem Kenntnisstand, soweit bekannt, in der untersuchten Stichprobe, unter Laborbedingungen*

**4. Konjunktiv II za oprez**: *Man könnte einwenden … / Es wäre voreilig, daraus zu schließen …*

**5. Distanca od izvora**: *den Autoren zufolge, laut der Studie*; Konjunktiv I: *Die Forscher betonen, der Effekt sei klein.*; *angeblich* (navodno – sumnja), *vermeintlich* (tobožnji, ali pogrešno), *offenbar* (očito, izgleda).

**Ravnoteža**: previše ograđivanja zvuči nejasno, nimalo – nenaučno.`,
  },
  rules: [
    ['Match certainty to evidence // Kesinliği kanıta göre ayarlayın // Uskladite sigurnost s dokazima',
     'Strong evidence → klar, eindeutig; weak or preliminary → möglicherweise, erste Hinweise. // Güçlü kanıt → klar; zayıf → möglicherweise. // Jaki dokazi → klar; slabi → möglicherweise.',
     [['Erste Hinweise deuten darauf hin, dass der Effekt bei älteren Menschen stärker ist.', 'First indications suggest that the effect is stronger in older people. // İlk bulgular etkinin yaşlılarda daha güçlü olduğuna işaret ediyor. // Prvi pokazatelji ukazuju na to da je efekat jači kod starijih osoba.']]],
    ['angeblich ≠ vermeintlich // angeblich ≠ vermeintlich // angeblich ≠ vermeintlich',
     'angeblich = someone claims it (doubt); vermeintlich = people believed it, but it is wrong. // angeblich = biri iddia ediyor; vermeintlich = sanılan ama yanlış. // angeblich = neko tvrdi; vermeintlich = mislilo se, ali je pogrešno.',
     [['Das vermeintliche Wundermittel erwies sich als wirkungslos.', 'The supposed miracle cure turned out to be ineffective. // Sözde mucize ilacın etkisiz olduğu ortaya çıktı. // Tobožnji čudotvorni lijek pokazao se neučinkovitim.']]],
  ],
  mist: [
    ['Die Studie beweist, dass Kaffee klug macht.', 'Die Studie legt nahe, dass Kaffeekonsum mit besseren Testergebnissen zusammenhängt.', 'One study rarely "proves"; correlations are not causes. // Tek çalışma nadiren kanıtlar. // Jedna studija rijetko dokazuje.'],
    ['Es ist anzunehmen, dass vielleicht möglicherweise …', 'Es ist anzunehmen, dass …', 'Do not stack hedges. // Temkin ifadelerini yığmayın. // Ne gomilajte ograde.'],
  ],
  x: [
    K('word_categorization', [['hohe Sicherheit', ['zweifellos', 'eindeutig', 'nachweislich']], ['mittlere Sicherheit', ['vermutlich', 'wahrscheinlich', 'dürfte']], ['geringe Sicherheit', ['möglicherweise', 'unter Umständen', 'nicht auszuschließen']]]),
    I('sentence_transformation', 'Vorsichtiger: Schlafmangel verursacht Übergewicht.', ['Schlafmangel könnte zu Übergewicht beitragen.', 'Es deutet einiges darauf hin, dass Schlafmangel Übergewicht begünstigt.', 'Schlafmangel steht möglicherweise mit Übergewicht in Zusammenhang.', 'Die Daten legen nahe, dass Schlafmangel mit Übergewicht zusammenhängt.']),
    C('correct_sentence_selection', 'Welches Wort passt? Die ___ Gefahr durch Handystrahlung hat sich in Studien nicht bestätigt.', ['vermeintliche', 'zweifellose', 'nachweisliche'], 0),
    Z('fill_blank', 'Es ist davon ___, dass die Zahl der Fälle weiter steigt.', [['auszugehen', ['auszugehen', 'ausgehen', 'auszugehend']]]),
  ],
  rel: ['de-g-konjunktiv-ii-hedging', 'de-g-indirect-speech-advanced', 'de-g-modal-verbs-subjective'],
},
];
