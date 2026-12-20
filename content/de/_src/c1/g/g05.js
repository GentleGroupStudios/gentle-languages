const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-conditional-without-wenn', cat: 'clauses',
  title: 'Conditionals without wenn: Sollte …, Wäre …, Hätten wir … // wenn\'siz koşul cümleleri: Sollte …, Wäre …, Hätten wir … // Uslovne rečenice bez wenn: Sollte …, Wäre …, Hätten wir …',
  exp: {
    en: `In formal German the conjunction *wenn* is often dropped. The **finite verb moves to the first position** of the conditional clause; the main clause often starts with *dann* or *so*.

| with *wenn* | without *wenn* |
|---|---|
| *Wenn Sie Fragen haben, …* | ***Haben** Sie Fragen, (so) …* |
| *Wenn sich etwas ändern sollte, …* | ***Sollte** sich etwas ändern, …* |
| *Wenn der Auftrag früher gekommen wäre, …* | ***Wäre** der Auftrag früher gekommen, …* |
| *Wenn wir das gewusst hätten, …* | ***Hätten** wir das gewusst, …* |

**1. Sollte + infinitive** (real but unlikely or polite condition) is extremely common in business letters: ***Sollten** Sie weitere Unterlagen benötigen, stehe ich Ihnen gern zur Verfügung.* — "Should you need …".

**2. Konjunktiv II** (unreal condition, present or past): ***Wäre** die Lieferung pünktlich gewesen, **hätten** wir den Termin halten können.*

**3. Present indicative** (general rule, instructions): ***Tritt** ein Fehler auf, **so** ist die Hotline zu informieren.*

Word order: verb-first clause – comma – main clause with the finite verb **first** (because the whole conditional clause occupies the Vorfeld): *Sollte es regnen, **fällt** das Fest aus.* or *…, **dann/so fällt** das Fest aus.*

Similar formal alternatives: *falls, sofern, im Falle* + gen., *bei* + noun (*bei Rückfragen*), *vorausgesetzt, dass*.`,
    tr: `Resmî Almancada *wenn* bağlacı sıkça düşürülür. Koşul cümlesinde **çekimli fiil başa geçer**; ana cümle çoğunlukla *dann* ya da *so* ile başlar.

| *wenn* ile | *wenn* olmadan |
|---|---|
| *Wenn Sie Fragen haben, …* | ***Haben** Sie Fragen, (so) …* |
| *Wenn sich etwas ändern sollte, …* | ***Sollte** sich etwas ändern, …* |
| *Wenn der Auftrag früher gekommen wäre, …* | ***Wäre** der Auftrag früher gekommen, …* |
| *Wenn wir das gewusst hätten, …* | ***Hätten** wir das gewusst, …* |

**1. Sollte + mastar** (gerçek ama olasılığı düşük ya da kibar koşul) iş yazışmalarında çok yaygındır: ***Sollten** Sie weitere Unterlagen benötigen, stehe ich Ihnen gern zur Verfügung.* — "Başka belgelere ihtiyacınız olursa …".

**2. Konjunktiv II** (gerçek dışı koşul): ***Wäre** die Lieferung pünktlich gewesen, **hätten** wir den Termin halten können.*

**3. Şimdiki zaman** (genel kural, talimat): ***Tritt** ein Fehler auf, **so** ist die Hotline zu informieren.*

Sözdizimi: fiille başlayan koşul cümlesi – virgül – ana cümlede çekimli fiil **başta**: *Sollte es regnen, **fällt** das Fest aus.* Türkçede koşul eki (*-sa/-se*) fiile eklenir; Almancada ise bu yapıda bağlaç yerine fiilin konumu koşulu gösterir.

Benzer resmî seçenekler: *falls, sofern, im Falle* + genitif, *bei* + isim (*bei Rückfragen*), *vorausgesetzt, dass*.`,
    bs: `U formalnom njemačkom veznik *wenn* često izostaje. **Lični glagolski oblik prelazi na prvo mjesto** uslovne rečenice; glavna rečenica često počinje s *dann* ili *so*.

| s *wenn* | bez *wenn* |
|---|---|
| *Wenn Sie Fragen haben, …* | ***Haben** Sie Fragen, (so) …* |
| *Wenn sich etwas ändern sollte, …* | ***Sollte** sich etwas ändern, …* |
| *Wenn der Auftrag früher gekommen wäre, …* | ***Wäre** der Auftrag früher gekommen, …* |
| *Wenn wir das gewusst hätten, …* | ***Hätten** wir das gewusst, …* |

**1. Sollte + infinitiv** (stvaran, ali manje vjerovatan ili učtiv uslov) vrlo je čest u poslovnim pismima: ***Sollten** Sie weitere Unterlagen benötigen, stehe ich Ihnen gern zur Verfügung.* — "Ukoliko vam budu potrebni dodatni dokumenti …".

**2. Konjunktiv II** (nestvaran uslov): ***Wäre** die Lieferung pünktlich gewesen, **hätten** wir den Termin halten können.*

**3. Prezent indikativa** (opće pravilo, uputa): ***Tritt** ein Fehler auf, **so** ist die Hotline zu informieren.*

Red riječi: uslovna rečenica s glagolom na početku – zarez – glavna rečenica s ličnim glagolom **na prvom mjestu**: *Sollte es regnen, **fällt** das Fest aus.* U bosanskom uslov obično nosi veznik (*ako, ukoliko*); u njemačkom ga ovdje pokazuje položaj glagola.

Slične formalne alternative: *falls, sofern, im Falle* + genitiv, *bei* + imenica (*bei Rückfragen*), *vorausgesetzt, dass*.`,
  },
  rules: [
    ['Sollte … (polite real condition) // Sollte … (kibar gerçek koşul) // Sollte … (učtiv stvaran uslov)',
     'Sollte/Sollten + subject + … + infinitive, main clause. Typical of letters and e-mails. // Mektup ve e-postalara özgü. // Tipično za pisma i e-mailove.',
     [['Sollte der Termin nicht passen, schlagen Sie bitte einen anderen vor.', 'Should the date not suit you, please suggest another. // Tarih size uymazsa lütfen başka bir tarih önerin. // Ukoliko vam termin ne odgovara, molim predložite drugi.']]],
    ['Wäre/Hätte … (unreal) // Wäre/Hätte … (gerçek dışı) // Wäre/Hätte … (nestvarno)',
     'Konjunktiv II in first position for unreal conditions, often in the past. // Gerçek dışı koşullar için başta Konjunktiv II. // Konjunktiv II na prvom mjestu za nestvarne uslove.',
     [['Hätten wir die Zahlen früher gekannt, hätten wir anders entschieden.', 'Had we known the figures earlier, we would have decided differently. // Rakamları daha önce bilseydik farklı karar verirdik. // Da smo ranije znali brojke, odlučili bismo drugačije.']]],
    ['Main clause: verb first (or dann/so + verb) // Ana cümle: fiil başta (ya da dann/so + fiil) // Glavna rečenica: glagol prvi (ili dann/so + glagol)',
     'The conditional clause fills the Vorfeld, so the main clause continues with the verb. // Koşul cümlesi Vorfeld\'i doldurur, ana cümle fiille devam eder. // Uslovna rečenica popunjava Vorfeld, pa glavna nastavlja glagolom.',
     [['Liegt die Rechnung nicht vor, so kann keine Zahlung erfolgen.', 'If the invoice is not available, no payment can be made. // Fatura yoksa ödeme yapılamaz. // Ako račun nije dostavljen, plaćanje ne može uslijediti.']]],
  ],
  mist: [
    ['Sollten Sie Fragen haben, ich stehe gern zur Verfügung.', 'Sollten Sie Fragen haben, stehe ich gern zur Verfügung.', 'Verb right after the comma. // Virgülden hemen sonra fiil. // Glagol odmah iza zareta.'],
    ['Wäre ich das gewusst, …', 'Hätte ich das gewusst, …', 'wissen takes haben. // wissen haben ile çekimlenir. // wissen ide s haben.'],
    ['Sollte Sie Fragen haben, …', 'Sollten Sie Fragen haben, …', 'Agree with Sie (plural form). // Sie ile uyum (çoğul biçim). // Slaganje sa Sie (množina).'],
  ],
  x: [
    I('sentence_transformation', 'Ohne „wenn“: Wenn Sie Rückfragen haben sollten, rufen Sie mich an.', ['Sollten Sie Rückfragen haben, rufen Sie mich an.', 'Sollten Sie Rückfragen haben, so rufen Sie mich an.']),
    I('sentence_transformation', 'Ohne „wenn“: Wenn das Material rechtzeitig geliefert worden wäre, hätten wir pünktlich fertig sein können.', ['Wäre das Material rechtzeitig geliefert worden, hätten wir pünktlich fertig sein können.']),
    O('word_ordering', 'Bilden Sie einen Satz.', 'Sollte || sich || an || der || Planung || etwas || ändern, || informieren || wir || Sie || umgehend'),
    C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Hätte ich das geahnt, wäre ich früher gekommen.', 'Hätte ich das geahnt, ich wäre früher gekommen.', 'Wäre ich das geahnt, hätte ich früher gekommen.'], 0),
  ],
  rel: ['de-g-conditional-clauses', 'de-g-konjunktiv-ii-past', 'de-g-hypothetical-constructions'],
},
];
