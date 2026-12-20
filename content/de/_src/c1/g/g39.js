const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-describing-data', cat: 'style',
  title: 'Describing data: verbs of change, prepositions, proportions and approximations // Verileri betimlemek // Opisivanje podataka',
  exp: {
    en: `Describing charts precisely is a typical C1 task (e.g. in exams and reports). You need the right **verbs**, **prepositions** and **approximations**.

**1. Verbs of change**
- up: *steigen, ansteigen, zunehmen, wachsen, sich erhöhen, klettern (informal)*; strongly: *sprunghaft / deutlich / drastisch steigen*, *sich verdoppeln / verdreifachen*
- down: *sinken, fallen, abnehmen, zurückgehen, sich verringern*; strongly: *einbrechen, sich halbieren*
- no change: *stagnieren, gleich bleiben, konstant bleiben, sich stabilisieren*
- irregular: *schwanken (zwischen … und …)*
- extremes: *den Höchststand / Tiefststand erreichen, einen Höhepunkt erreichen*

**2. Prepositions – the crucial difference**
- ***um*** = by (difference): *Der Umsatz stieg **um** 5 Prozent.*
- ***auf*** = to (new value): *Der Umsatz stieg **auf** 2 Millionen Euro.*
- ***von … auf*** = from … to: *Die Zahl sank **von** 40 **auf** 25 Prozent.*
- ***bei*** = at (level): *Die Quote liegt **bei** 12 Prozent.*
- Nouns: *ein Anstieg **um** 5 %, ein Rückgang **auf** 20 %*

**3. Prozent vs. Prozentpunkte**: from 10 % to 15 % = an increase of **5 Prozentpunkte** = **50 Prozent**.

**4. Proportions and approximations**
- *die Hälfte, ein Drittel, ein Viertel, zwei Fünftel, drei von zehn*
- approximations: *rund, etwa, ungefähr, circa (ca.)* – *knapp* (slightly less than) – *gut / über / mehr als* (slightly more) – *fast, beinahe*: *knapp ein Drittel* (≈ 31 %), *gut die Hälfte* (≈ 52 %)
- majority: *die Mehrheit / die Minderheit, der Großteil, nur jeder Zehnte*

**5. Typical chart phrases**
*Die Grafik zeigt / veranschaulicht … – Auf der x-Achse ist … abgetragen – Im Vergleich zu … – Auffällig ist, dass … – Während …, … – Daraus lässt sich schließen, dass …*

**6. Proportional comparison** (related topic): *Je höher das Einkommen, desto größer der Anteil …*

**Verb agreement**: *Ein Drittel der Befragten **gab** an …* (singular with *ein Drittel*; plural is also common colloquially). *40 Prozent der Befragten **sind** …* (plural when the dependent noun is plural).`,
    tr: `Grafikleri kesin biçimde betimlemek tipik bir C1 görevidir.

**1. Değişim fiilleri**
- artış: *steigen, zunehmen, wachsen, sich verdoppeln*
- azalış: *sinken, fallen, abnehmen, zurückgehen, sich halbieren, einbrechen*
- değişmeme: *stagnieren, konstant bleiben*
- dalgalanma: *schwanken zwischen … und …*

**2. Edatlar – önemli fark**
- *um* = … kadar (fark): *Der Umsatz stieg um 5 Prozent.*
- *auf* = …'e (yeni değer): *Der Umsatz stieg auf 2 Millionen Euro.*
- *von … auf* = …'den …'e
- *bei* = …'de (düzey): *Die Quote liegt bei 12 Prozent.*

**3. Yüzde – yüzde puan**: %10'dan %15'e = **5 yüzde puan** = **yüzde 50** artış.

**4. Oranlar ve yaklaşık değerler**: *die Hälfte, ein Drittel, ein Viertel*; *rund, etwa, circa*; *knapp* (biraz az), *gut / über* (biraz fazla): *knapp ein Drittel*, *gut die Hälfte*.

**5. Kalıplar**: *Die Grafik zeigt … – Auffällig ist, dass … – Daraus lässt sich schließen, dass …*

**Uyum**: *Ein Drittel der Befragten gab an …* (tekil); *40 Prozent der Befragten sind …* (çoğul).`,
    bs: `Precizno opisivanje grafikona tipičan je zadatak na nivou C1.

**1. Glagoli promjene**
- rast: *steigen, zunehmen, wachsen, sich verdoppeln*
- pad: *sinken, fallen, abnehmen, zurückgehen, sich halbieren, einbrechen*
- bez promjene: *stagnieren, konstant bleiben*
- kolebanje: *schwanken zwischen … und …*

**2. Prijedlozi – ključna razlika**
- *um* = za (razlika): *Der Umsatz stieg um 5 Prozent.*
- *auf* = na (nova vrijednost): *Der Umsatz stieg auf 2 Millionen Euro.*
- *von … auf* = sa … na
- *bei* = na nivou: *Die Quote liegt bei 12 Prozent.*

**3. Procenat – procentni poen**: sa 10 % na 15 % = rast od **5 procentnih poena** = **50 posto**.

**4. Udjeli i približne vrijednosti**: *die Hälfte, ein Drittel, ein Viertel*; *rund, etwa, circa*; *knapp* (nešto manje), *gut / über* (nešto više): *knapp ein Drittel*, *gut die Hälfte*.

**5. Fraze**: *Die Grafik zeigt … – Auffällig ist, dass … – Daraus lässt sich schließen, dass …*

**Slaganje**: *Ein Drittel der Befragten gab an …* (jednina); *40 Prozent der Befragten sind …* (množina).`,
  },
  rules: [
    ['um = difference, auf = new value // um = fark, auf = yeni değer // um = razlika, auf = nova vrijednost',
     'Die Preise stiegen um 3 % auf 4,50 Euro. // … // …',
     [['Die Arbeitslosenquote sank um 0,5 Prozentpunkte auf 5,8 Prozent.', 'The unemployment rate fell by 0.5 percentage points to 5.8 per cent. // İşsizlik oranı 0,5 puan düşerek yüzde 5,8\'e indi. // Stopa nezaposlenosti pala je za 0,5 procentnih poena na 5,8 posto.']]],
    ['knapp = a little less, gut = a little more // knapp = biraz az, gut = biraz fazla // knapp = nešto manje, gut = nešto više',
     'knapp die Hälfte ≈ 48 %, gut die Hälfte ≈ 52 %. // … // …',
     [['Gut ein Viertel der Befragten nutzt das Angebot täglich.', 'Just over a quarter of respondents use the service daily. // Katılımcıların dörtte birinden biraz fazlası hizmeti her gün kullanıyor. // Nešto više od četvrtine ispitanika koristi uslugu svakodnevno.']]],
  ],
  mist: [
    ['Der Umsatz stieg auf 5 Prozent. (meant: by 5 %)', 'Der Umsatz stieg um 5 Prozent.', 'um for the difference. // Fark için um. // um za razliku.'],
    ['Die Quote stieg von 10 auf 15 %, also um 5 Prozent.', '…, also um 5 Prozentpunkte (bzw. um 50 Prozent).', 'Percentage points vs. per cent. // Yüzde puan ve yüzde. // Procentni poeni i posto.'],
  ],
  x: [
    Z('multiple_blanks', 'Die Zahl der Abonnenten stieg ___ 20.000 ___ 35.000, also ___ 15.000.', [['von', ['von', 'um', 'bei']], ['auf', ['auf', 'um', 'zu']], ['um', ['um', 'auf', 'bei']]]),
    C('correct_sentence_selection', 'Der Anteil stieg von 20 % auf 30 %. Welche Aussage ist korrekt?', ['Der Anteil stieg um 10 Prozentpunkte.', 'Der Anteil stieg um 10 Prozent.', 'Der Anteil stieg auf 10 Prozentpunkte.'], 0),
    M('word_matching', [['knapp ein Drittel', 'etwa 31 %'], ['gut die Hälfte', 'etwa 52 %'], ['rund drei Viertel', 'etwa 75 %'], ['jeder Zehnte', '10 %']]),
    K('word_categorization', [['Zunahme', ['steigen', 'sich verdoppeln', 'wachsen']], ['Abnahme', ['sinken', 'sich halbieren', 'einbrechen']], ['keine Veränderung', ['stagnieren', 'konstant bleiben']]]),
  ],
  rel: ['de-g-proportional-comparison', 'de-g-nominal-style'],
},
];
