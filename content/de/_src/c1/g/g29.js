const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-modal-particles-advanced', cat: 'particles',
  title: 'Advanced modal particles: etwa, denn, bloß, ruhig, schon, eigentlich and combinations // İleri düzey kip edatları // Napredne modalne čestice',
  exp: {
    en: `Modal particles (*Abtönungspartikeln*) don't change the facts of a sentence but its **tone**: surprise, reproach, reassurance, impatience. At C1 you should recognise them reliably and use the most common ones naturally.

**1. In questions**
- **denn** – friendly interest or mild surprise; very common: *Was ist **denn** los? Wo warst du **denn**?*
- **etwa** – in yes/no questions: the speaker fears or suspects the answer is "yes" and finds it unwelcome: *Hast du **etwa** schon gegessen?* (I hope not!) *Bist du **etwa** krank?*
- **eigentlich** – changes topic or asks "by the way, really": *Wie alt bist du **eigentlich**?*
- **bloß / nur** – in w-questions: helplessness, worry: *Wo habe ich **bloß** meinen Schlüssel?*

**2. In imperatives**
- **bloß / ja** (stressed) – warning, threat: *Mach **bloß** keinen Fehler! Komm **ja** pünktlich!*
- **ruhig** – permission, reassurance: *Nimm dir **ruhig** noch ein Stück.* (go ahead)
- **doch / mal / doch mal** – softening, encouraging: *Komm **doch mal** her!*

**3. In statements**
- **schon** – reassurance or concession: *Das klappt **schon**.* / *Das ist **schon** richtig, aber …*
- **eigentlich** – "actually, in principle" (often before a *but*): *Ich habe **eigentlich** keine Zeit, aber …*
- **ja wohl** – indignation: *Das ist **ja wohl** die Höhe!*

**4. Combinations and order**
Typical order: **ja – denn – doch – eben/halt – wohl – mal – schon – ruhig** (roughly: the more "general" particles come first).
*Komm **doch mal** her. – Das ist **ja wohl** klar. – Das kannst du **doch ruhig** sagen. – Was ist **denn eigentlich** passiert?*

**5. Position**: Particles stand in the middle field, after the finite verb and usually after pronouns, before the new information: *Hast du **etwa** das ganze Geld ausgegeben?* They are unstressed (except *JA* and *BLOSS* in warnings).

**6. Caution**: Many particles are also normal words with a different meaning: *etwa* = approximately, *ruhig* = quiet, *schon* = already, *bloß* = only/bare. Context decides.`,
    tr: `Kip edatları (*Abtönungspartikeln*) cümlenin içeriğini değil **tonunu** değiştirir: şaşkınlık, sitem, güvence, sabırsızlık.

**1. Sorularda**
- **denn** – dostça ilgi, hafif şaşkınlık: *Was ist denn los?* (Ne oldu ki?)
- **etwa** – evet/hayır sorularında: konuşan "evet" cevabından korkar: *Hast du etwa schon gegessen?* (Yoksa yedin mi?)
- **eigentlich** – konu değiştirme, "bu arada": *Wie alt bist du eigentlich?*
- **bloß / nur** – çaresizlik: *Wo habe ich bloß meinen Schlüssel?* (Anahtarımı nereye koydum acaba?)

**2. Emir cümlelerinde**
- **bloß / ja** (vurgulu) – uyarı: *Mach bloß keinen Fehler!* (Sakın hata yapma!)
- **ruhig** – izin, güvence: *Nimm dir ruhig noch ein Stück.* (Çekinme, bir parça daha al.)
- **doch mal** – yumuşatma: *Komm doch mal her!*

**3. Bildirme cümlelerinde**
- **schon** – güvence ya da kabul: *Das klappt schon.* (Olur, merak etme.)
- **eigentlich** – "aslında": *Ich habe eigentlich keine Zeit, aber …*
- **ja wohl** – öfke: *Das ist ja wohl die Höhe!* (Bu kadarı da fazla!)

**4. Birleşimler ve sıra**: *ja – denn – doch – eben/halt – wohl – mal – schon – ruhig*. *Komm doch mal her. Was ist denn eigentlich passiert?*

**5. Dikkat**: Birçok edat başka anlamlı normal sözcüktür: *etwa* = yaklaşık, *ruhig* = sessiz, *schon* = zaten, *bloß* = sadece.`,
    bs: `Modalne čestice (*Abtönungspartikeln*) ne mijenjaju sadržaj rečenice, nego njen **ton**: iznenađenje, prijekor, umirivanje, nestrpljenje.

**1. U pitanjima**
- **denn** – prijateljsko zanimanje, blago iznenađenje: *Was ist denn los?* (Šta je bilo?)
- **etwa** – u da/ne pitanjima: govornik se boji odgovora "da": *Hast du etwa schon gegessen?* (Da nisi već jeo?)
- **eigentlich** – promjena teme, "zapravo": *Wie alt bist du eigentlich?*
- **bloß / nur** – bespomoćnost: *Wo habe ich bloß meinen Schlüssel?* (Gdje li sam samo stavio ključ?)

**2. U imperativu**
- **bloß / ja** (naglašeno) – upozorenje: *Mach bloß keinen Fehler!* (Nemoj slučajno pogriješiti!)
- **ruhig** – dopuštenje: *Nimm dir ruhig noch ein Stück.* (Slobodno uzmi još komad.)
- **doch mal** – ublažavanje: *Komm doch mal her!*

**3. U izjavnim rečenicama**
- **schon** – umirivanje ili ustupak: *Das klappt schon.* (Biće to dobro.)
- **eigentlich** – "zapravo": *Ich habe eigentlich keine Zeit, aber …*
- **ja wohl** – ogorčenje: *Das ist ja wohl die Höhe!* (To je stvarno vrhunac!)

**4. Kombinacije i redoslijed**: *ja – denn – doch – eben/halt – wohl – mal – schon – ruhig*. *Komm doch mal her. Was ist denn eigentlich passiert?*

**5. Pažnja**: Mnoge čestice su i obične riječi s drugim značenjem: *etwa* = otprilike, *ruhig* = tih, *schon* = već, *bloß* = samo.`,
  },
  rules: [
    ['etwa in questions = unwelcome suspicion // soruda etwa = istenmeyen şüphe // etwa u pitanju = neželjena sumnja',
     'Use etwa only in yes/no questions where "yes" would be bad or surprising. // Yalnızca "evet"in kötü olacağı evet/hayır sorularında. // Samo u da/ne pitanjima gdje bi "da" bilo loše.',
     [['Willst du etwa schon gehen? Es ist doch erst neun!', "You're not leaving already, are you? It's only nine! // Yoksa gidiyor musun? Daha saat dokuz! // Da ne ideš već? Tek je devet!"]]],
    ['Typical order: ja – denn – doch – wohl – mal – schon – ruhig // Tipik sıra // Tipičan redoslijed',
     'doch mal, ja wohl, denn eigentlich, doch ruhig. // doch mal, ja wohl, denn eigentlich. // doch mal, ja wohl, denn eigentlich.',
     [['Sag doch mal, was du davon hältst.', "Come on, tell me what you think about it. // Hadi söyle, bu konuda ne düşünüyorsun. // Ma reci šta misliš o tome."]]],
  ],
  mist: [
    ['Komm mal doch her!', 'Komm doch mal her!', 'Order: doch before mal. // Sıra: doch, mal\'dan önce. // Redoslijed: doch prije mal.'],
    ['Wo wohnst du etwa?', 'Wo wohnst du denn?', 'etwa is used in yes/no questions, not w-questions. // etwa evet/hayır sorularında kullanılır. // etwa se koristi u da/ne pitanjima.'],
  ],
  x: [
    C('correct_sentence_selection', 'Sie sehen, dass Ihr Mitbewohner die ganze Torte gegessen hat. Was sagen Sie?', ['Hast du etwa die ganze Torte gegessen?', 'Hast du ruhig die ganze Torte gegessen?', 'Hast du schon mal die ganze Torte gegessen?'], 0),
    Z('fill_blank', 'Setz dich ___ hin, du störst überhaupt nicht.', [['ruhig', ['ruhig', 'etwa', 'bloß']]]),
    O('word_ordering', 'Bilden Sie den Satz.', 'Was || ist || denn || eigentlich || passiert?'),
    M('word_matching', [['Mach bloß keinen Unsinn!', 'Warnung'], ['Nimm ruhig mehr!', 'Erlaubnis'], ['Das wird schon.', 'Beruhigung'], ['Das ist ja wohl die Höhe!', 'Empörung']]),
  ],
  rel: ['de-g-modal-particles', 'de-g-hedging-academic'],
},
];
