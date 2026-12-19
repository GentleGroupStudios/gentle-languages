const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-modal-verbs-perfect', cat: 'verbs',
  title: 'Modal verbs in the Perfekt: Ich habe arbeiten müssen. // Perfekt\'te kiplik fiiller: Ich habe arbeiten müssen. // Modalni glagoli u Perfektu: Ich habe arbeiten müssen.',
  exp: {
    en: `When a modal verb (**können, müssen, dürfen, sollen, wollen, mögen**) is used **with another verb** in the Perfekt, German does not use the participle *gemusst*. Instead it uses a **double infinitive** at the end of the clause:

*Ich **habe** am Wochenende **arbeiten müssen**.* — I had to work at the weekend.

- The auxiliary is always **haben** (even with *kommen, fahren*): *Sie **hat** nicht **kommen können**.*
- Order at the end: **main verb + modal verb** (both infinitive).
- Without a second verb the normal participle is used: *Ich **habe** das nicht **gewollt**. Er **hat** es **gekonnt**.*

**In subordinate clauses** the finite auxiliary does *not* go to the very end. It stands **before** the double infinitive:

*…, weil ich am Wochenende **habe arbeiten müssen**.*
*…, dass sie nicht **hat kommen können**.*

The same pattern applies to the Konjunktiv II past: *Ich **hätte** früher **anfangen sollen**.* — I should have started earlier. *…, obwohl wir es **hätten wissen können**.*

In everyday speech and in writing, the **Präteritum** of modal verbs is often simpler and more common: *Ich **musste** am Wochenende arbeiten.* The Perfekt with double infinitive is typical of spoken southern German and of formal texts.

Also *lassen, sehen, hören* (and sometimes *helfen*) build a double infinitive: *Ich habe mein Auto reparieren **lassen**.*`,
    tr: `Kiplik fiil (**können, müssen, dürfen, sollen, wollen, mögen**) Perfekt'te **başka bir fiille** birlikte kullanılırsa ortaç *gemusst* kullanılmaz. Bunun yerine cümlenin sonunda **çift mastar** gelir:

*Ich **habe** am Wochenende **arbeiten müssen**.* — Hafta sonu çalışmak zorunda kaldım.

- Yardımcı fiil her zaman **haben**'dir (*kommen, fahren* olsa bile): *Sie **hat** nicht **kommen können**.* — Gelemedi.
- Sondaki sıra: **asıl fiil + kiplik fiil** (ikisi de mastar).
- İkinci fiil yoksa normal ortaç kullanılır: *Ich **habe** das nicht **gewollt**.* — Bunu istememiştim.

**Yan cümlelerde** çekimli yardımcı fiil en sona *gitmez*; çift mastarın **önüne** geçer:

*…, weil ich am Wochenende **habe arbeiten müssen**.*
*…, dass sie nicht **hat kommen können**.*

Türkçede bu anlam ek ile verilir (*çalışmak zorunda kaldım, gelemedi, gitmeliydim*); Almancada ise iki mastar yan yana durur. Konjunktiv II geçmişte de aynı kalıp: *Ich **hätte** früher **anfangen sollen**.* — Daha erken başlamalıydım.

Günlük dilde kiplik fiillerin **Präteritum**'u daha sık ve daha kolaydır: *Ich **musste** am Wochenende arbeiten.*

*lassen, sehen, hören* de çift mastar kurar: *Ich habe mein Auto reparieren **lassen**.* — Arabamı tamir ettirdim.`,
    bs: `Kada se modalni glagol (**können, müssen, dürfen, sollen, wollen, mögen**) u Perfektu koristi **s drugim glagolom**, ne upotrebljava se particip *gemusst*, nego **dvostruki infinitiv** na kraju rečenice:

*Ich **habe** am Wochenende **arbeiten müssen**.* — Morao/Morala sam raditi za vikend.

- Pomoćni glagol je uvijek **haben** (i uz *kommen, fahren*): *Sie **hat** nicht **kommen können**.* — Nije mogla doći.
- Redoslijed na kraju: **glavni glagol + modalni glagol** (oba u infinitivu).
- Bez drugog glagola koristi se obični particip: *Ich **habe** das nicht **gewollt**.* — To nisam htio/htjela.

**U zavisnim rečenicama** lični oblik pomoćnog glagola *ne ide* na sam kraj, nego **ispred** dvostrukog infinitiva:

*…, weil ich am Wochenende **habe arbeiten müssen**.*
*…, dass sie nicht **hat kommen können**.*

Bosanski ovdje ima jedan particip (*morao sam raditi*), a njemački dva infinitiva. Isti obrazac važi za Konjunktiv II prošli: *Ich **hätte** früher **anfangen sollen**.* — Trebao/Trebala sam početi ranije.

U svakodnevnom govoru češći i jednostavniji je **Präteritum** modalnih glagola: *Ich **musste** am Wochenende arbeiten.*

I *lassen, sehen, hören* grade dvostruki infinitiv: *Ich habe mein Auto reparieren **lassen**.* — Dao/Dala sam popraviti auto.`,
  },
  rules: [
    ['Perfekt: haben + infinitive + modal infinitive // Perfekt: haben + mastar + kiplik mastar // Perfekt: haben + infinitiv + modalni infinitiv',
     'The modal verb appears as an infinitive, not as a participle, when another verb depends on it. // Bağlı başka bir fiil varsa kiplik fiil ortaç değil, mastar olarak gelir. // Ako o modalnom glagolu zavisi drugi glagol, on stoji u infinitivu, a ne u participu.',
     [['Wir haben das Projekt verschieben müssen.', 'We had to postpone the project. // Projeyi ertelemek zorunda kaldık. // Morali smo odgoditi projekat.'],
      ['Er hat leider nicht teilnehmen dürfen.', 'Unfortunately he was not allowed to take part. // Maalesef katılmasına izin verilmedi. // Nažalost, nije smio učestvovati.']]],
    ['Subordinate clause: auxiliary before the double infinitive // Yan cümle: yardımcı fiil çift mastardan önce // Zavisna rečenica: pomoćni glagol ispred dvostrukog infinitiva',
     'weil/dass/obwohl … hat + infinitive + modal. This is the one exception to "verb at the end". // weil/dass/obwohl … hat + mastar + kiplik fiil. "Fiil sonda" kuralının istisnası budur. // weil/dass/obwohl … hat + infinitiv + modalni glagol. To je izuzetak od pravila "glagol na kraju".',
     [['Ich weiß, dass du am Freitag hast länger bleiben müssen.', 'I know that you had to stay longer on Friday. // Cuma günü daha uzun kalmak zorunda kaldığını biliyorum. // Znam da si u petak morao duže ostati.']]],
    ['Konjunktiv II past: hätte … tun sollen/können // Konjunktiv II geçmiş: hätte … tun sollen/können // Konjunktiv II prošli: hätte … tun sollen/können',
     'For regret and missed chances. // Pişmanlık ve kaçırılmış fırsatlar için. // Za žaljenje i propuštene prilike.',
     [['Wir hätten früher mit der Umstellung beginnen sollen.', 'We should have started the changeover earlier. // Geçişe daha erken başlamalıydık. // Trebali smo ranije početi s prelaskom.']]],
  ],
  mist: [
    ['Ich habe arbeiten gemusst.', 'Ich habe arbeiten müssen.', 'With a second verb: infinitive, not participle. // İkinci fiille: ortaç değil mastar. // Uz drugi glagol: infinitiv, ne particip.'],
    ['Sie ist nicht kommen können.', 'Sie hat nicht kommen können.', 'Always haben. // Her zaman haben. // Uvijek haben.'],
    ['…, weil ich arbeiten müssen habe.', '…, weil ich habe arbeiten müssen.', 'Auxiliary before the double infinitive. // Yardımcı fiil çift mastardan önce. // Pomoćni glagol ispred dvostrukog infinitiva.'],
  ],
  x: [
    Z('fill_blank', 'Letzte Woche ___ ich jeden Abend Überstunden machen ___.', [['habe', ['habe', 'bin', 'hatte']], ['müssen', ['müssen', 'gemusst', 'musste']]]),
    O('word_ordering', 'Bilden Sie einen Nebensatz: Ich war müde, weil …', 'weil || ich || bis Mitternacht || habe || arbeiten || müssen'),
    I('sentence_transformation', 'Perfekt: Wir konnten den Termin nicht einhalten.', ['Wir haben den Termin nicht einhalten können.']),
    C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Sie hat das nicht gewollt.', 'Sie hat das nicht wollen.', 'Sie ist das nicht gewollt.'], 0),
  ],
  rel: ['de-g-modal-verbs', 'de-g-praeteritum-modal-verbs', 'de-g-konjunktiv-ii-past'],
},
];
