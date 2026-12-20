const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-konjunktiv-ii-mixed', cat: 'verbs',
  title: 'Mixed unreal conditionals: past condition – present result and vice versa // Karışık gerçek dışı koşul cümleleri // Miješane nerealne pogodbene rečenice',
  exp: {
    en: `In real life, past decisions affect the present, and permanent traits explain past events. German expresses this with **mixed Konjunktiv II**: one clause in the past form, the other in the present form.

**1. Past condition → present result**
*Wenn* + Konjunktiv II **past** (*hätte/wäre + Partizip II*), main clause Konjunktiv II **present** (*würde / wäre / hätte / könnte …*):
- ***Hätte** man früher **gehandelt**, **wäre** die Lage heute besser.*
- *Wenn ich damals Medizin **studiert hätte**, **wäre** ich jetzt Ärztin.*
- *Wenn die Konferenz nicht **gescheitert wäre**, **gäbe** es heute ein Abkommen.*

**2. Present (permanent) condition → past result**
*Wenn* + Konjunktiv II **present** (general trait or ongoing situation), main clause Konjunktiv II **past**:
- ***Wäre** ich mutiger, **hätte** ich damals **widersprochen**.* (I'm not brave – that's why I didn't object.)
- *Wenn er besser Deutsch **spräche**, **hätte** er die Stelle **bekommen**.*
- *Wenn das Land reicher **wäre**, **hätte** es mehr in Schutzmaßnahmen **investieren können**.*

**3. Forms to remember**
- Present: *wäre, hätte, würde + Inf., könnte, müsste, sollte*; common strong forms *käme, ginge, gäbe, wüsste, bräuchte*.
- Past: *hätte/wäre + Partizip II*; with modal verbs **double infinitive**: *hätte **handeln müssen***, *hätte **verhindert werden können*** (passive).

**4. Without wenn**: verb first: ***Hätte** man früher gehandelt, …* / ***Wäre** ich mutiger, …*

**5. Typical uses**: analysing missed opportunities (*Was hätte man tun können?*), counterfactual history, self-reflection, policy essays. Combine with hedging: *Möglicherweise wäre die Lage heute besser, wenn …*`,
    tr: `Gerçek hayatta geçmiş kararlar bugünü etkiler, kalıcı özellikler de geçmiş olayları açıklar. Almanca bunu **karışık Konjunktiv II** ile ifade eder.

**1. Geçmiş koşul → bugünkü sonuç**
- *Hätte man früher gehandelt, wäre die Lage heute besser.* (Daha önce harekete geçilseydi durum bugün daha iyi olurdu.)
- *Wenn ich damals Medizin studiert hätte, wäre ich jetzt Ärztin.*

**2. Kalıcı (şimdiki) koşul → geçmiş sonuç**
- *Wäre ich mutiger, hätte ich damals widersprochen.* (Daha cesur olsaydım o zaman itiraz ederdim.)
- *Wenn er besser Deutsch spräche, hätte er die Stelle bekommen.*

**3. Biçimler**: şimdiki: *wäre, hätte, würde, könnte, gäbe, käme*; geçmiş: *hätte/wäre + Partizip II*; kiplik fiillerle çift mastar: *hätte handeln müssen*, *hätte verhindert werden können*.

**4. wenn olmadan**: fiil başta: *Hätte man früher gehandelt, …*

**5. Kullanım**: kaçırılan fırsatların analizi, karşı-olgusal tarih, öz-değerlendirme.`,
    bs: `U stvarnom životu prošle odluke utiču na sadašnjost, a trajne osobine objašnjavaju prošle događaje. Njemački to izražava **miješanim Konjunktivom II**.

**1. Prošli uslov → sadašnji rezultat**
- *Hätte man früher gehandelt, wäre die Lage heute besser.* (Da se ranije djelovalo, situacija bi danas bila bolja.)
- *Wenn ich damals Medizin studiert hätte, wäre ich jetzt Ärztin.*

**2. Trajni (sadašnji) uslov → prošli rezultat**
- *Wäre ich mutiger, hätte ich damals widersprochen.* (Da sam hrabrija, tada bih se usprotivila.)
- *Wenn er besser Deutsch spräche, hätte er die Stelle bekommen.*

**3. Oblici**: sadašnji: *wäre, hätte, würde, könnte, gäbe, käme*; prošli: *hätte/wäre + Partizip II*; s modalnim glagolima dvostruki infinitiv: *hätte handeln müssen*, *hätte verhindert werden können*.

**4. Bez wenn**: glagol na početku: *Hätte man früher gehandelt, …*

**5. Upotreba**: analiza propuštenih prilika, kontrafaktička historija, samorefleksija.`,
  },
  rules: [
    ['Past cause, present effect // Geçmiş neden, bugünkü sonuç // Prošli uzrok, sadašnja posljedica',
     'Wenn … hätte/wäre + Partizip II, … wäre/hätte/würde … (heute/jetzt). // … // …',
     [['Wenn wir das Haus damals gekauft hätten, müssten wir heute keine Miete zahlen.', "If we had bought the house back then, we wouldn't have to pay rent today. // O zaman evi alsaydık bugün kira ödemek zorunda kalmazdık. // Da smo tada kupili kuću, danas ne bismo morali plaćati stanarinu."]]],
    ['Permanent trait, past effect // Kalıcı özellik, geçmiş sonuç // Trajna osobina, prošla posljedica',
     'Wenn … wäre/hätte/könnte …, … hätte/wäre + Partizip II. // … // …',
     [['Wenn sie nicht so ehrlich wäre, hätte sie den Fehler verschwiegen.', "If she weren't so honest, she would have kept the mistake quiet. // Bu kadar dürüst olmasaydı hatayı saklardı. // Da nije tako iskrena, prešutjela bi grešku."]]],
  ],
  mist: [
    ['Wenn ich früher gelernt hätte, hätte ich jetzt keinen Stress gehabt.', 'Wenn ich früher gelernt hätte, hätte ich jetzt keinen Stress.', 'Use the present form for a present result. // Bugünkü sonuç için şimdiki biçim. // Za sadašnji rezultat sadašnji oblik.'],
    ['Man hätte früher handeln gemusst.', 'Man hätte früher handeln müssen.', 'Double infinitive with modal verbs. // Kiplik fiillerle çift mastar. // Dvostruki infinitiv uz modalne glagole.'],
  ],
  x: [
    I('sentence_transformation', 'Gemischt (Vergangenheit → Gegenwart): Wir haben den Zug verpasst. Deshalb sind wir jetzt nicht in Berlin.', ['Wenn wir den Zug nicht verpasst hätten, wären wir jetzt in Berlin.', 'Hätten wir den Zug nicht verpasst, wären wir jetzt in Berlin.']),
    I('sentence_transformation', 'Gemischt (Gegenwart → Vergangenheit): Ich bin nicht mutig. Deshalb habe ich gestern nichts gesagt.', ['Wenn ich mutig wäre, hätte ich gestern etwas gesagt.', 'Wäre ich mutig, hätte ich gestern etwas gesagt.']),
    Z('multiple_blanks', 'Hätte die Regierung früher ___ (handeln), ___ wir heute weniger Probleme.', [['gehandelt', ['gehandelt', 'handeln', 'handelte']], ['hätten', ['hätten', 'haben', 'hatten']]]),
    C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Die Katastrophe hätte verhindert werden können.', 'Die Katastrophe hätte verhindert werden gekonnt.', 'Die Katastrophe wäre verhindert werden können.'], 0),
  ],
  rel: ['de-g-konjunktiv-ii-past', 'de-g-konjunktiv-ii-present', 'de-g-hypothetical-constructions'],
},
];
