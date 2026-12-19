const { C, Z, I, K, O } = require('../h');
module.exports = {
  id: 'tr-g-advice-structures', level: 'B1', cat: 'modality',
  t: 'Giving advice: -sA iyi olur, -mAnı öneririm, senin yerinde olsam, sakın // Ratschläge geben // Davanje savjeta', tr: 'tavsiye yapıları',
  e: {
    en: `## Giving advice – from soft to strong

| structure | strength | example |
|---|---|---|
| **-sA iyi olur** | soft, polite | *Biraz dinlensen iyi olur.* – It would be good if you rested a bit. |
| **-sAn(Iz) nasıl olur?** | very soft suggestion | *Doktora gitsen nasıl olur?* – How about going to the doctor? |
| **-mAnI öneririm / tavsiye ederim** | neutral, also formal | *Erken yatmanızı öneririm.* – I recommend that you go to bed early. |
| **Bence -mAlIsIn** | direct | *Bence ona söylemelisin.* – I think you should tell her. |
| **Senin yerinde olsam -ArdIm** | personal | *Senin yerinde olsam beklerdim.* – If I were you, I'd wait. |
| **-sAnA!** | friendly, urging | *Ara onu, sorsana!* – Why don't you just ask! |
| **Sakın -mA!** | strong warning | *Sakın geç kalma!* – Don't you dare be late! |

### Notes
- **-sA iyi olur** uses the conditional (*-sA*) + person: *gitsem, gitsen, gitse, gitsek, gitseniz, gitseler*.
- **-mAnI öneririm** is a nominalised verb in the accusative with a possessive: *gel-me-n-i, gel-me-niz-i*.
- **Senin yerinde olsam** ("if I were in your place") is followed by the aorist + -DI: *söylerdim, gitmezdim*.
- **Sakın** goes with a **negative** imperative: *Sakın dokunma!* (Don't touch!). *Aman* softens: *Aman dikkat et!* – Do be careful!
- To make it softer add: *bence, belki, bir düşün, istersen*.`,
    de: `## Ratschläge – von sanft bis stark

- **-sA iyi olur** (sanft): *Biraz dinlensen iyi olur.* – Es wäre gut, wenn du dich ausruhst.
- **-sAn nasıl olur?** (sehr sanft): *Doktora gitsen nasıl olur?* – Wie wäre es, zum Arzt zu gehen?
- **-mAnI öneririm / tavsiye ederim** (neutral, förmlich): *Erken yatmanızı öneririm.*
- **Bence -mAlIsIn** (direkt): *Bence ona söylemelisin.*
- **Senin yerinde olsam -ArdIm**: *Senin yerinde olsam beklerdim.* – An deiner Stelle würde ich warten.
- **-sAnA!** (freundlich drängend): *Sorsana!* – Frag doch einfach!
- **Sakın -mA!** (starke Warnung, mit verneintem Imperativ): *Sakın geç kalma!*

Zum Abschwächen: *belki, istersen, bir düşün*.`,
    bs: `## Davanje savjeta – od blagog do jakog

- **-sA iyi olur** (blago): *Biraz dinlensen iyi olur.* – Bilo bi dobro da se malo odmoriš.
- **-sAn nasıl olur?** (vrlo blago): *Doktora gitsen nasıl olur?* – Kako bi bilo da odeš doktoru?
- **-mAnI öneririm / tavsiye ederim** (neutralno, formalno): *Erken yatmanızı öneririm.*
- **Bence -mAlIsIn** (direktno): *Bence ona söylemelisin.*
- **Senin yerinde olsam -ArdIm**: *Senin yerinde olsam beklerdim.* – Na tvom mjestu ja bih čekao.
- **-sAnA!** (prijateljsko požurivanje): *Sorsana!* – Pa pitaj!
- **Sakın -mA!** (jako upozorenje, s odričnim imperativom): *Sakın geç kalma!*

Za ublažavanje: *belki, istersen, bir düşün*.`,
  },
  rules: [
    ['-sA iyi olur = it would be good if … // es wäre gut, wenn … // bilo bi dobro da …', 'gitsen iyi olur, dinlenseniz iyi olur', [
      ['Bu akşam erken yatsan iyi olur.', 'You\'d better go to bed early tonight. // Du solltest heute früh schlafen gehen. // Bilo bi dobro da večeras rano legneš.'],
    ]],
    ['-mAnI öneririm = I recommend that … // ich empfehle, dass … // preporučujem da …', 'yürümenizi öneririm, okumanı tavsiye ederim', [
      ['Bu kitabı okumanı tavsiye ederim.', 'I recommend you read this book. // Ich empfehle dir dieses Buch. // Preporučujem ti da pročitaš ovu knjigu.'],
    ]],
    ['senin yerinde olsam + -ArdIm = if I were you // an deiner Stelle // na tvom mjestu', 'senin yerinde olsam beklerdim', [
      ['Senin yerinde olsam o işi kabul etmezdim.', 'If I were you, I wouldn\'t accept that job. // An deiner Stelle würde ich den Job nicht annehmen. // Na tvom mjestu ne bih prihvatio taj posao.'],
    ]],
    ['sakın + negative imperative = don\'t you dare // bloß nicht // nipošto', 'sakın unutma, sakın dokunma', [
      ['Sakın bu suyu içme, temiz değil!', 'Don\'t drink this water, it isn\'t clean! // Trink bloß nicht dieses Wasser, es ist nicht sauber! // Nipošto ne pij ovu vodu, nije čista!'],
    ]],
  ],
  mist: [
    ['Sakın unut!', 'Sakın unutma!', 'sakın needs a negative imperative. // sakın braucht verneinten Imperativ. // sakın traži odrični imperativ.'],
    ['Senin yerinde olsam beklerim.', 'Senin yerinde olsam beklerdim.', 'Use aorist + -DI: beklerdim. // Aorist + -DI. // Aorist + -DI.'],
    ['Erken yatmak öneririm.', 'Erken yatmanızı öneririm. / Erken yatmanı öneririm.', 'öneririm takes -mA + possessive + accusative. // öneririm verlangt -mA + Possessiv + Akk. // öneririm traži -mA + posvojni + akuzativ.'],
  ],
  x: [
    Z('verb_conjugation', 'Biraz dinlen___ iyi olur. · Senin yerinde ol___ ona söylerdim.', ['sen :: sen,sin,miş', 'sam :: sam,urum,acağım']),
    C('correct_sentence_selection', 'Which is a correct warning? // Welche Warnung ist richtig? // Koje upozorenje je tačno?', ['Sakın kapıyı açma!', 'Sakın kapıyı aç!', 'Sakın kapıyı açmanı!'], 0),
    I('sentence_transformation', 'Make it softer with -sA iyi olur: Doktora gitmelisin. → … // Sanfter mit -sA iyi olur. // Blaže s -sA iyi olur.', 'Doktora gitsen iyi olur.'),
    K('word_categorization', [['soft // sanft // blago', ['gitsen iyi olur', 'gitsen nasıl olur?']], ['direct // direkt // direktno', ['gitmelisin', 'git!']], ['warning // Warnung // upozorenje', ['sakın gitme!', 'aman dikkat et!']]]),
    O('word_ordering', 'Order: If I were you, I would wait. // Ordne. // Poredaj.', 'Senin yerinde olsam beklerdim'),
  ],
  rel: 'conditional-se necessitative-meli imperative-polite hypothetical-conditional',
};
