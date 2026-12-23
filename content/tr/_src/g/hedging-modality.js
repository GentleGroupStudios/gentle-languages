const { C, Z, I, K, O } = require('../h');
module.exports = {
  id: 'tr-g-hedging-modality', level: 'C1', cat: 'modality',
  t: 'Hedging and epistemic modality // Abschwächung und epistemische Modalität // Ublažavanje i epistemička modalnost', tr: 'Kesinlik ve olasılık bildiren yapılar',
  e: {
    en: `## A scale of certainty
| certainty | verb forms | adverbs / frames |
|---|---|---|
| certain | -DIr (formal), -mIştIr | kuşkusuz, tartışmasız, yadsınamaz |
| very likely | -mIş olmalı, -(I)yor olmalı, -sA gerek | büyük olasılıkla, besbelli |
| likely | -mIştIr / -(I)yordur (assumptive) | muhtemelen, görünüşe göre |
| possible | -(y)Abilir, -mIş olabilir | olası, söz konusu olabilir |
| doubtful | pek olası değil, -(y)AmAz | kuşkulu, tartışmalı |

## Hedging frames in academic and formal writing
- **görünmektedir:** *Bu bulgu, önceki çalışmalarla çelişiyor gibi görünmektedir.*
- **düşündürmektedir / işaret etmektedir:** *Veriler, iki değişken arasında bir ilişki olduğunu düşündürmektedir.*
- **kanaatindeyiz / söylenebilir:** *Bu sonucun genellenebileceği söylenebilir.*
- **bir ölçüde, görece, kısmen** restrict the scope.
- **-mAsI muhtemeldir / olasıdır:** *Fiyatların düşmesi olası değildir.*

## Epistemic -DIr vs. evidential -mIş
- *Ali gelmiştir.* = I assume Ali has come (reasoning).
- *Ali gelmiş.* = I've heard / I see that Ali has come (evidence, hearsay).
- *Ali gelmiş olmalı.* = Ali must have come (strong inference).
Don't stack hedges: *muhtemelen olabilir gibi görünmektedir* is too much.`,
    de: `## Skala der Gewissheit
- **sicher:** -DIr, -mIştIr; kuşkusuz, tartışmasız, yadsınamaz
- **sehr wahrscheinlich:** -mIş olmalı, -sA gerek; büyük olasılıkla, besbelli
- **wahrscheinlich:** vermutendes -mIştIr / -(I)yordur; muhtemelen, görünüşe göre
- **möglich:** -(y)Abilir, -mIş olabilir; olası
- **zweifelhaft:** pek olası değil

## Abschwächende Rahmen
*görünmektedir, düşündürmektedir, işaret etmektedir, söylenebilir, kanaatindeyiz*; Einschränkung mit *bir ölçüde, görece, kısmen*; *-mAsI muhtemeldir*.

## -DIr oder -mIş?
*Ali gelmiştir* = ich vermute (Schlussfolgerung). *Ali gelmiş* = offenbar/angeblich (Evidenz, Hörensagen). *Ali gelmiş olmalı* = muss gekommen sein. Keine Häufung von Abschwächungen!`,
    bs: `## Skala sigurnosti
- **sigurno:** -DIr, -mIştIr; kuşkusuz, tartışmasız, yadsınamaz
- **vrlo vjerovatno:** -mIş olmalı, -sA gerek; büyük olasılıkla, besbelli
- **vjerovatno:** pretpostavno -mIştIr / -(I)yordur; muhtemelen, görünüşe göre
- **moguće:** -(y)Abilir, -mIş olabilir; olası
- **upitno:** pek olası değil

## Okviri ublažavanja
*görünmektedir, düşündürmektedir, işaret etmektedir, söylenebilir, kanaatindeyiz*; ograničavanje s *bir ölçüde, görece, kısmen*; *-mAsI muhtemeldir*.

## -DIr ili -mIş?
*Ali gelmiştir* = pretpostavljam (zaključak). *Ali gelmiş* = navodno/očito (dokaz, prepričavanje). *Ali gelmiş olmalı* = mora da je došao. Ne gomilati ublažavanja!`,
  },
  rules: [
    ['Hedging frame // Abschwächender Rahmen // Okvir ublažavanja', '… -DIğInI düşündürmektedir / … gibi görünmektedir', [
      ['Bulgular, uyku süresinin dikkat üzerinde bir etkisi olduğunu düşündürmektedir.', 'The findings suggest that sleep duration has an effect on attention. // Die Ergebnisse legen nahe, dass die Schlafdauer die Aufmerksamkeit beeinflusst. // Nalazi upućuju na to da dužina sna utiče na pažnju.'],
    ]],
    ['Strong inference // Starke Schlussfolgerung // Snažan zaključak', 'V-mIş olmalı · N olsa gerek', [
      ['Kapı açık kalmış; biri içeri girmiş olmalı.', 'The door was left open; someone must have gone in. // Jemand muss hineingegangen sein. // Vrata su ostala otvorena; neko je sigurno ušao.'],
    ]],
    ['Assumptive -DIr // Vermutendes -DIr // Pretpostavno -DIr', 'V-mIştIr / V-(I)yordur', [
      ['Saat gece yarısı; çocuklar çoktan uyumuştur.', 'It\'s midnight; the children will have fallen asleep long ago. // Die Kinder schlafen sicher längst. // Ponoć je; djeca su sigurno odavno zaspala.'],
    ]],
  ],
  mist: [
    ['Bu muhtemelen olabilir gibi görünmektedir.', 'Bu muhtemel görünmektedir.', 'One hedge is enough. // Eine Abschwächung genügt. // Jedno ublažavanje je dovoljno.'],
    ['Veriler kesinlikle kanıtlamaktadır ki…', 'Veriler … olduğunu göstermektedir.', 'In research writing avoid absolute claims. // Keine absoluten Aussagen. // Bez apsolutnih tvrdnji.'],
    ['(hearsay) Toplantı iptal edilmiştir, öyle duydum.', 'Toplantı iptal edilmiş, öyle duydum.', 'For hearsay use -mIş, not -mIştIr. // Hörensagen: -mIş. // Prepričavanje: -mIş.'],
  ],
  x: [
    O('word_ordering', 'Order from most to least certain. // Von sicher bis unsicher. // Od najsigurnijeg do najmanje sigurnog.', 'kuşkusuz || büyük olasılıkla || muhtemelen || olabilir || pek olası değil'),
    Z('fill_blank', 'Işıklar yanıyor; evde biri ___.', ['olmalı :: olmalı,olsun,oldu']),
    I('sentence_transformation', 'Hedge it: Bu yöntem bütün okullarda işe yarar. → Bu yöntemin … (görünmektedir) // Abschwächen. // Ublaži.', 'Bu yöntemin bütün okullarda işe yarayabileceği görünmektedir.|Bu yöntemin birçok okulda işe yarayabileceği görünmektedir.|Bu yöntemin bütün okullarda işe yaradığı görünmektedir.'),
    K('word_categorization', [['inference // Schlussfolgerung // zaključak', ['gelmiş olmalı', 'gelmiştir', 'yorgun olsa gerek']], ['hearsay / evidence // Hörensagen // prepričavanje', ['gelmiş', 'yorgunmuş', 'iptal edilmiş']]]),
    C('correct_sentence_selection', 'Which sentence is appropriately hedged for a report? // Welcher Satz ist angemessen? // Koja rečenica je primjerena?', ['Bulgular, iki değişken arasında bir ilişki olabileceğine işaret etmektedir.', 'Bulgular kesinlikle her şeyi kanıtlamıştır.', 'Bulgular muhtemelen olabilir gibi görünüyor sanki.'], 0),
  ],
  rel: 'supposition-dir sentence-final-dir evidential-past-mis mis-reporting possibility-ebilir mektedir-formal opinion-expressions',
};
