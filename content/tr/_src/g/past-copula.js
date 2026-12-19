const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-past-copula', level: 'A2', cat: 'copula',
  t: 'The past of "to be": -(y)DI – evdeydim, yorgundum // Die Vergangenheit von „sein“: -(y)DI – evdeydim, yorgundum // Prošlo vrijeme glagola „biti“: -(y)DI – evdeydim, yorgundum', tr: 'Ek fiilin görülen geçmiş zamanı',
  e: {
    en: `## I was, you were …

Turkish has no separate verb "to be". In the present you add personal endings (*öğrenciyim*). In the past you add **-(y)DI** + the short endings of the -DI past:

| | after a consonant | after a vowel |
|---|---|---|
| ben | yorgun**dum** | hasta**ydım** |
| sen | yorgun**dun** | hasta**ydın** |
| o | yorgun**du** | hasta**ydı** |
| biz | yorgun**duk** | hasta**ydık** |
| siz | yorgun**dunuz** | hasta**ydınız** |
| onlar | yorgun**du(lar)** | hasta**ydı(lar)** |

- **y** is the buffer after a vowel: *evde-y-dim, öğrenci-y-dim*.
- **D → t** after ç f h k p s ş t: *küçük-tüm, genç-tim, Türk-tüm*.
- Four-way harmony: *-dı -di -du -dü*.

### With places (locative)
*Neredeydin? – Evdeydim.* (Where were you? – I was at home.) *Okuldaydık. Toplantıdaydı.*

### Negative: değildi
*Yorgun değildim. Evde değildik. Hasta değildi.*

### Questions: mIydI
*Evde miydin? Yorgun muydunuz? Hasta mıydı?* – the ending sits on the question particle.

### var / yok in the past
*vardı* (there was / had) – *yoktu* (there wasn't / didn't have): *Eskiden burada bir sinema vardı. Dün param yoktu.*

### Written form idi
In formal writing you may see *hasta idim, evde idik* – same meaning as *hastaydım, evdeydik*.`,
    de: `## Ich war, du warst …

Das Türkische hat kein eigenes Verb „sein“. In der Vergangenheit hängt man **-(y)DI** + die kurzen Endungen der -DI-Vergangenheit an:

| | nach Konsonant | nach Vokal |
|---|---|---|
| ben | yorgun**dum** | hasta**ydım** |
| sen | yorgun**dun** | hasta**ydın** |
| o | yorgun**du** | hasta**ydı** |
| biz | yorgun**duk** | hasta**ydık** |
| siz | yorgun**dunuz** | hasta**ydınız** |
| onlar | yorgun**du(lar)** | hasta**ydı(lar)** |

- **y** als Bindekonsonant nach Vokal: *evde-y-dim*.
- **D → t** nach ç f h k p s ş t: *küçüktüm, gençtim*.

### Orte: Neredeydin? – Evdeydim.
Das deutsche „ich war zu Hause“ ist im Türkischen **ein** Wort: *evdeydim*.

### Verneinung: değildi
*Yorgun değildim. Evde değildik.*

### Fragen: mIydI
*Evde miydin? Hasta mıydı?* – die Personalendung hängt am Fragepartikel.

### vardı / yoktu
*Eskiden burada bir sinema vardı.* (Früher gab es hier ein Kino.) *Dün param yoktu.* (Gestern hatte ich kein Geld.)

### Schriftform idi
Förmlich auch getrennt: *hasta idim* = *hastaydım*.`,
    bs: `## Bio sam, bio si …

Turski nema poseban glagol „biti“. U prošlosti se dodaje **-(y)DI** + kratki nastavci prošlog vremena -DI:

| | iza suglasnika | iza vokala |
|---|---|---|
| ben | yorgun**dum** | hasta**ydım** |
| sen | yorgun**dun** | hasta**ydın** |
| o | yorgun**du** | hasta**ydı** |
| biz | yorgun**duk** | hasta**ydık** |
| siz | yorgun**dunuz** | hasta**ydınız** |
| onlar | yorgun**du(lar)** | hasta**ydı(lar)** |

- **y** kao spojni suglasnik iza vokala: *evde-y-dim*.
- **D → t** iza ç f h k p s ş t: *küçüktüm, gençtim*.
- Nema roda: *yorgundum* = bio sam umoran **i** bila sam umorna.

### Mjesto: Neredeydin? – Evdeydim.
Bosansko „bio sam kod kuće“ na turskom je **jedna** riječ: *evdeydim*.

### Odrično: değildi
*Yorgun değildim* (nisam bio umoran). *Evde değildik.*

### Pitanje: mIydI
*Evde miydin?* (Jesi li bio kod kuće?) *Hasta mıydı?*

### vardı / yoktu
*Eskiden burada bir sinema vardı.* (Nekad je ovdje bilo kino.) *Dün param yoktu.* (Jučer nisam imao novca.)

### Pisani oblik idi
Formalno i odvojeno: *hasta idim* = *hastaydım*.`,
  },
  rules: [
    ['-(y)DI + personal ending // -(y)DI + Personalendung // -(y)DI + lični nastavak', 'y after a vowel; t after a voiceless consonant. // y nach Vokal; t nach stimmlosem Konsonanten. // y iza vokala; t iza bezvučnog suglasnika.', [
      ['Dün çok yorgundum.', 'I was very tired yesterday. // Gestern war ich sehr müde. // Jučer sam bio jako umoran.'],
      ['Çocukken çok küçüktüm.', 'As a child I was very small. // Als Kind war ich sehr klein. // Kao dijete sam bio jako malen.'],
      ['Saat beşte neredeydiniz? – Kafedeydik.', 'Where were you at five? – We were at the café. // Wo wart ihr um fünf? – Im Café. // Gdje ste bili u pet? – U kafiću.'],
    ]],
    ['Negative and questions // Verneinung und Fragen // Odrično i upitno', 'değildim, değildin …; miydim, miydin … // değildim …; miydim … // değildim …; miydim …', [
      ['Evde değildim, işteydim.', 'I wasn\'t at home, I was at work. // Ich war nicht zu Hause, ich war bei der Arbeit. // Nisam bio kod kuće, bio sam na poslu.'],
      ['Film güzel miydi?', 'Was the film good? // War der Film gut? // Je li film bio dobar?'],
    ]],
    ['vardı / yoktu // vardı / yoktu // vardı / yoktu', 'Existence and possession in the past. // Existenz und Besitz in der Vergangenheit. // Postojanje i posjedovanje u prošlosti.', [
      ['Köyde elektrik yoktu.', 'There was no electricity in the village. // Im Dorf gab es keinen Strom. // U selu nije bilo struje.'],
      ['Benim bir kedim vardı.', 'I had a cat. // Ich hatte eine Katze. // Imao sam mačku.'],
    ]],
  ],
  mist: [
    ['Ben evdeydı.', 'Ben evdeydim.', 'Harmony follows the last vowel (e → -di) and ben needs -m. // Harmonie nach dem letzten Vokal; ben braucht -m. // Harmonija po zadnjem vokalu; ben traži -m.'],
    ['Hastadım.', 'Hastaydım.', 'After a vowel insert y. // Nach Vokal y einfügen. // Iza vokala ubaci y.'],
    ['Küçükdüm.', 'Küçüktüm.', 'D → t after k. // D → t nach k. // D → t iza k.'],
    ['Evde değilim dün.', 'Dün evde değildim.', 'değil also takes -DI. // Auch değil bekommt -DI. // I değil dobija -DI.'],
  ],
  x: [
    Z('affix_exercise', 'okulda___ (ben) · hasta___ (o) · Türk___ (biz)', ['ydım :: ydım,dım,ydim', 'ydı :: ydı,dı,ydi', 'tük :: tük,dük,tik'], 'I was at school · he was ill · we were Turkish // ich war in der Schule · er war krank · wir waren Türken // bio sam u školi · bio je bolestan · bili smo Turci'),
    M('word_matching', [['var', 'vardı'], ['yok', 'yoktu'], ['değil', 'değildi'], ['evde', 'evdeydi']], { i: 'Match present and past. // Ordne Gegenwart und Vergangenheit zu. // Spoji sadašnje i prošlo.' }),
    C('correct_sentence_selection', 'Which is correct? // Was ist richtig? // Šta je tačno?', ['Dün hasta mıydın?', 'Dün hastaydın mı?', 'Dün hasta mıdın?'], 0),
    I('translate_sentence', 'Translate: We weren\'t at home. // Übersetze: Wir waren nicht zu Hause. // Prevedi: Nismo bili kod kuće.', 'Evde değildik.|Biz evde değildik.'),
  ],
  rel: 'copula-personal-suffixes past-tense-di var-yok buffer-consonants locative-case past-habitual-irdi',
};
