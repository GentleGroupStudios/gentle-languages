const { C, Z, I, O, M, K } = require('../../h');

const t3 = (s) => `${s} // ${s} // ${s}`;

module.exports = [
{
  id: 'de-g-subjective-modal-verbs', cat: 'verbs',
  title: 'Subjective use of modal verbs: claims and degrees of certainty // Kiplik fiillerin öznel kullanımı: iddialar ve kesinlik dereceleri // Subjektivna upotreba modalnih glagola: tvrdnje i stepeni sigurnosti',
  exp: {
    en: `Modal verbs have an **objective** use (ability, permission, obligation) and a **subjective** use: the speaker evaluates how **certain** a statement is, or reports a **claim**.

**1. Degrees of certainty** (present: modal + infinitive; past: modal + participle + haben/sein)
| certainty | modal | example |
|---|---|---|
| ~100 % | **müssen** | *Das **muss** ein Fehler sein. / Er **muss** es gewusst haben.* |
| ~0 % | **können** + nicht | *Das **kann** nicht stimmen.* |
| ~90 % | **dürfte** (Konj. II) | *Das **dürfte** stimmen. / Sie **dürfte** schon angekommen sein.* |
| ~70 % | **werden** + wohl | *Er **wird** wohl krank sein.* |
| ~50 % | **können / könnte** | *Das **könnte** stimmen. / Er **kann** sich geirrt haben.* |
| low | **mag** (formal) | *Das **mag** sein, aber …* (concessive) |

**2. Reported claims**
- **sollen** = others say: *Der Minister **soll** zurücktreten wollen.* / *Er **soll** Geld angenommen haben.*
- **wollen** = the subject says about themselves (the speaker doubts it): *Er **will** nichts gewusst haben.*

**Note:** the subjective meaning is clearest with the past infinitive (*gewusst haben*). With a present infinitive, context decides: *Er muss arbeiten* (obligation) ↔ *Er muss krank sein* (conclusion).
Adverb equivalents: *bestimmt, sicher(lich), vermutlich, wahrscheinlich, vielleicht, angeblich*.`,
    tr: `Kiplik fiillerin **nesnel** (yetenek, izin, zorunluluk) ve **öznel** kullanımı vardır: Konuşan, bir ifadenin ne kadar **kesin** olduğunu değerlendirir ya da bir **iddiayı** aktarır.

**1. Kesinlik dereceleri** (şimdi: kiplik + mastar; geçmiş: kiplik + ortaç + haben/sein)
- ~%100 **müssen**: *Das **muss** ein Fehler sein.* — Bu bir hata olmalı. / *Er **muss** es gewusst haben.* — Bunu biliyor olmalı.
- ~%0 **können** + nicht: *Das **kann** nicht stimmen.* — Bu doğru olamaz.
- ~%90 **dürfte**: *Das **dürfte** stimmen.* — Bu büyük ihtimalle doğru.
- ~%70 **werden** + wohl: *Er **wird** wohl krank sein.* — Herhalde hastadır.
- ~%50 **können / könnte**: *Das **könnte** stimmen.* — Doğru olabilir.
- **mag** (resmî, kabul): *Das **mag** sein, aber …* — Olabilir ama …

**2. Aktarılan iddialar**
- **sollen** = başkaları söylüyor (-mış): *Er **soll** Geld angenommen haben.* — Para aldığı söyleniyor.
- **wollen** = özne kendisi iddia ediyor (konuşan şüpheli): *Er **will** nichts gewusst haben.* — Hiçbir şey bilmediğini iddia ediyor.

Öznel anlam en açık geçmiş mastarla görülür. Şimdiki mastarda bağlam belirler: *Er muss arbeiten* (zorunluluk) ↔ *Er muss krank sein* (çıkarım). Zarf karşılıkları: *bestimmt, vermutlich, vielleicht, angeblich*.`,
    bs: `Modalni glagoli imaju **objektivnu** upotrebu (sposobnost, dozvola, obaveza) i **subjektivnu**: govornik procjenjuje koliko je tvrdnja **sigurna** ili prenosi **tvrdnju**.

**1. Stepeni sigurnosti** (sadašnjost: modalni + infinitiv; prošlost: modalni + particip + haben/sein)
- ~100 % **müssen**: *Das **muss** ein Fehler sein.* — To mora da je greška. / *Er **muss** es gewusst haben.* — Sigurno je to znao.
- ~0 % **können** + nicht: *Das **kann** nicht stimmen.* — To ne može biti tačno.
- ~90 % **dürfte**: *Das **dürfte** stimmen.* — To je vrlo vjerovatno tačno.
- ~70 % **werden** + wohl: *Er **wird** wohl krank sein.* — Vjerovatno je bolestan.
- ~50 % **können / könnte**: *Das **könnte** stimmen.* — Moglo bi biti tačno.
- **mag** (formalno, dopuštanje): *Das **mag** sein, aber …* — Može biti, ali …

**2. Prenesene tvrdnje**
- **sollen** = drugi kažu (navodno): *Er **soll** Geld angenommen haben.* — Navodno je primio novac.
- **wollen** = subjekt tvrdi za sebe (govornik sumnja): *Er **will** nichts gewusst haben.* — Tvrdi da ništa nije znao.

Subjektivno značenje je najjasnije s prošlim infinitivom. Sa sadašnjim infinitivom odlučuje kontekst: *Er muss arbeiten* (obaveza) ↔ *Er muss krank sein* (zaključak). Prilozi: *bestimmt, vermutlich, vielleicht, angeblich*.`,
  },
  rules: [
    [t3('muss / dürfte / könnte / kann nicht'), 'certainty from high to low // yüksekten düşüğe kesinlik // sigurnost od visoke do niske',
     [['Die Meldung dürfte stimmen, sie wurde von mehreren Agenturen bestätigt.', "The report is very likely true; it has been confirmed by several agencies. // Haber büyük ihtimalle doğru, birçok ajans tarafından doğrulandı. // Vijest je vrlo vjerovatno tačna, potvrdilo ju je više agencija."]]],
    [t3('sollen / wollen + Infinitiv (Perfekt)'), 'others claim / subject claims // başkaları iddia ediyor / özne iddia ediyor // drugi tvrde / subjekt tvrdi',
     [['Die Sängerin soll ihre Karriere beenden wollen.', "The singer is said to want to end her career. // Şarkıcının kariyerini bitirmek istediği söyleniyor. // Pjevačica navodno želi završiti karijeru."]]],
  ],
  mist: [
    ['Das darf stimmen.', 'Das dürfte stimmen.', 'Assumption → Konjunktiv II dürfte. // Tahmin → dürfte. // Pretpostavka → dürfte.'],
    ['Er soll nichts gewusst haben. (= er selbst behauptet es)', 'Er will nichts gewusst haben.', 'Own claim → wollen. // Kendi iddiası → wollen. // Vlastita tvrdnja → wollen.'],
  ],
  x: [
    M('word_matching', [['Das muss stimmen.', 'Ich bin mir fast sicher.'], ['Das dürfte stimmen.', 'Das ist sehr wahrscheinlich.'], ['Das könnte stimmen.', 'Das ist möglich.'], ['Das kann nicht stimmen.', 'Das ist ausgeschlossen.']]),
    I('sentence_transformation', 'Mit Modalverb: Angeblich hat der Minister von dem Skandal gewusst.', ['Der Minister soll von dem Skandal gewusst haben.']),
    I('sentence_transformation', 'Mit Modalverb: Sie behauptet, die Mail nie bekommen zu haben.', ['Sie will die Mail nie bekommen haben.']),
    C('correct_sentence_selection', 'Was ist am wenigsten sicher?', ['Er könnte den Zug verpasst haben.', 'Er muss den Zug verpasst haben.', 'Er dürfte den Zug verpasst haben.'], 0),
  ],
  rel: ['de-g-modal-verbs', 'de-g-infinitive-past', 'de-g-futur-i-assumptions', 'de-g-konjunktiv-i-indirect-speech'],
},
];
