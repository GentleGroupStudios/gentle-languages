const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-concessive-advanced', cat: 'clauses',
  title: 'Advanced concessives: selbst wenn, wenngleich, wie … auch, noch so // İleri düzey taviz cümleleri: selbst wenn, wenngleich, wie … auch, noch so // Napredne dopusne rečenice: selbst wenn, wenngleich, wie … auch, noch so',
  exp: {
    en: `*Obwohl* and *trotzdem* express a contrast to an expectation. C1 texts use a wider range.

**1. Formal conjunctions** (verb at the end): *obgleich, obschon, wenngleich* ≈ *obwohl*, but written and elevated: ***Wenngleich** die Gespräche konstruktiv **waren**, blieb eine Einigung aus.* *Wenngleich* can also connect phrases: *eine wichtige, **wenngleich** umstrittene Entscheidung*.

**2. Hypothetical concession: *selbst wenn / auch wenn*** – "even if": ***Selbst wenn** wir nachgeben, **bleibt** das Risiko.* With Konjunktiv II for unreal cases: ***Selbst wenn** wir wollten, könnten wir nicht mehr zahlen.*

**3. Generalising concession: W-word + *auch (immer)*** – "however / whatever / whoever":
- ***Wie** man es **auch** dreht, das Ergebnis bleibt gleich.*
- ***Was** **auch immer** passiert, wir halten uns an den Vertrag.*
- ***Wer** **auch immer** das entschieden hat, …*
- ***So** gut das Angebot **auch** ist, wir lehnen ab.*
Note: the main clause after these clauses usually keeps **normal word order** (subject first or verb second without inversion): *Wie man es auch dreht, **das Ergebnis bleibt** gleich.*

**4. *noch so* + adjective** (+ Konjunktiv II): *Und wenn er **noch so** sehr drängt, …* / ***Mag** er **noch so** drängen, …* – "no matter how much …".

**5. Prepositions and adverbs**: *ungeachtet* + gen. (formal "notwithstanding"), *trotz*, *dessen ungeachtet, nichtsdestotrotz, gleichwohl* (adverbs, verb follows directly): *Die Lage ist schwierig. **Gleichwohl** sind wir zuversichtlich.*`,
    tr: `*Obwohl* ve *trotzdem* bir beklentiye karşıtlık bildirir. C1 metinleri daha geniş bir yelpaze kullanır.

**1. Resmî bağlaçlar** (fiil sonda): *obgleich, obschon, wenngleich* ≈ *obwohl*, ama yazılı ve üst düzey: ***Wenngleich** die Gespräche konstruktiv **waren**, blieb eine Einigung aus.* *Wenngleich* öbekleri de bağlayabilir: *eine wichtige, **wenngleich** umstrittene Entscheidung*.

**2. Varsayımsal taviz: *selbst wenn / auch wenn*** – "-se bile": ***Selbst wenn** wir nachgeben, **bleibt** das Risiko.* Gerçek dışı durumlarda Konjunktiv II: ***Selbst wenn** wir wollten, könnten wir nicht mehr zahlen.*

**3. Genelleyici taviz: soru sözcüğü + *auch (immer)*** – "nasıl/ne/kim … -se -sin":
- ***Wie** man es **auch** dreht, das Ergebnis bleibt gleich.* – Nasıl çevirirsen çevir, sonuç aynı.
- ***Was auch immer** passiert, …* – Ne olursa olsun …
- ***So** gut das Angebot **auch** ist, wir lehnen ab.* – Teklif ne kadar iyi olursa olsun …
Dikkat: Bu yan cümlelerden sonra ana cümle genellikle **normal sözdizimini** korur: *Wie man es auch dreht, **das Ergebnis bleibt** gleich.*

**4. *noch so* + sıfat**: *Und wenn er **noch so** sehr drängt, …* – "ne kadar ısrar ederse etsin".

**5. Edatlar ve zarflar**: *ungeachtet* + genitif (resmî), *trotz*, *dessen ungeachtet, nichtsdestotrotz, gleichwohl* (zarf, fiil hemen ardından): *Die Lage ist schwierig. **Gleichwohl** sind wir zuversichtlich.*`,
    bs: `*Obwohl* i *trotzdem* izražavaju suprotnost očekivanju. Tekstovi na C1 koriste širi raspon sredstava.

**1. Formalni veznici** (glagol na kraju): *obgleich, obschon, wenngleich* ≈ *obwohl*, ali pisano i uzvišeno: ***Wenngleich** die Gespräche konstruktiv **waren**, blieb eine Einigung aus.* *Wenngleich* može povezivati i sintagme: *eine wichtige, **wenngleich** umstrittene Entscheidung*.

**2. Hipotetička dopusnost: *selbst wenn / auch wenn*** – "čak i ako": ***Selbst wenn** wir nachgeben, **bleibt** das Risiko.* Za nestvarno Konjunktiv II: ***Selbst wenn** wir wollten, könnten wir nicht mehr zahlen.*

**3. Generalizirajuća dopusnost: upitna riječ + *auch (immer)*** – "kako god / šta god / ko god":
- ***Wie** man es **auch** dreht, das Ergebnis bleibt gleich.* – Kako god okreneš, rezultat je isti.
- ***Was auch immer** passiert, …* – Šta god se desi …
- ***So** gut das Angebot **auch** ist, wir lehnen ab.* – Koliko god ponuda bila dobra …
Pažnja: nakon ovih rečenica glavna rečenica obično zadržava **normalan red riječi**: *Wie man es auch dreht, **das Ergebnis bleibt** gleich.*

**4. *noch so* + pridjev**: *Und wenn er **noch so** sehr drängt, …* – "koliko god navaljivao".

**5. Prijedlozi i prilozi**: *ungeachtet* + genitiv (formalno), *trotz*, *dessen ungeachtet, nichtsdestotrotz, gleichwohl* (prilozi, glagol odmah iza): *Die Lage ist schwierig. **Gleichwohl** sind wir zuversichtlich.*`,
  },
  rules: [
    ['wenngleich / obgleich // wenngleich / obgleich // wenngleich / obgleich',
     'Formal variants of obwohl; verb at the end. wenngleich also links adjectives. // obwohl\'un resmî biçimleri; fiil sonda. // Formalne varijante od obwohl; glagol na kraju.',
     [['Das Angebot ist attraktiv, wenngleich nicht ohne Risiken.', 'The offer is attractive, though not without risks. // Teklif cazip, ancak risksiz değil. // Ponuda je privlačna, iako ne bez rizika.']]],
    ['W-word + auch (immer): normal main clause // Soru sözcüğü + auch (immer): normal ana cümle // Upitna riječ + auch (immer): normalna glavna rečenica',
     'After wie/was/wer … auch the main clause usually does not invert. // wie/was/wer … auch sonrası ana cümle genellikle devrik olmaz. // Nakon wie/was/wer … auch glavna rečenica obično nema inverziju.',
     [['Wer auch immer gewinnt, die Probleme bleiben dieselben.', 'Whoever wins, the problems remain the same. // Kim kazanırsa kazansın, sorunlar aynı kalır. // Ko god pobijedi, problemi ostaju isti.']]],
    ['selbst wenn + Konjunktiv II // selbst wenn + Konjunktiv II // selbst wenn + Konjunktiv II',
     'For an unreal concession: even if (which is not the case). // Gerçek dışı taviz için. // Za nestvarnu dopusnost.',
     [['Selbst wenn wir das Budget verdoppeln würden, wäre der Termin nicht zu halten.', 'Even if we doubled the budget, the deadline could not be met. // Bütçeyi iki katına çıkarsak bile tarihe yetişilemezdi. // Čak i da udvostručimo budžet, rok se ne bi mogao ispoštovati.']]],
  ],
  mist: [
    ['Wie man es auch dreht, bleibt das Ergebnis gleich.', 'Wie man es auch dreht, das Ergebnis bleibt gleich.', 'Main clause in normal order (inversion is also heard, but the normal order is standard). // Ana cümle normal sırada. // Glavna rečenica u normalnom redu.'],
    ['Ungeachtet den Protesten …', 'Ungeachtet der Proteste …', 'ungeachtet + genitive. // ungeachtet + genitif. // ungeachtet + genitiv.'],
    ['Gleichwohl wir sind zuversichtlich.', 'Gleichwohl sind wir zuversichtlich.', 'gleichwohl is an adverb: verb in position 2. // gleichwohl zarftır: fiil 2. konumda. // gleichwohl je prilog: glagol na 2. mjestu.'],
  ],
  x: [
    I('sentence_transformation', 'Mit „wenngleich“: Die Verhandlungen waren hart. Trotzdem endeten sie mit einem Kompromiss.', ['Wenngleich die Verhandlungen hart waren, endeten sie mit einem Kompromiss.']),
    Z('multiple_blanks', '___ man das Angebot auch prüft, es bleibt zu teuer. ___ auch immer zuständig ist, er muss bis Freitag antworten.', [['Wie', ['Wie', 'Was', 'Wer']], ['Wer', ['Wer', 'Wie', 'Was']]]),
    C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['So überzeugend seine Argumente auch sind, wir bleiben bei unserer Position.', 'So überzeugend sind seine Argumente auch, wir bleiben bei unserer Position.', 'So überzeugend seine Argumente auch sind, bleiben bei unserer Position wir.'], 0),
    M('word_matching', [['obgleich', 'obwohl (formell)'], ['selbst wenn', 'auch für den Fall, dass'], ['ungeachtet', 'ohne Rücksicht auf'], ['gleichwohl', 'trotzdem (formell)']]),
  ],
  rel: ['de-g-concessive-obwohl', 'de-g-zwar-aber', 'de-g-adversative-connectors'],
},
];
