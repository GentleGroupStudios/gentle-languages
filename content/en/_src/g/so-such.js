// Grammar topic: en-g-so-such (B1).
'use strict';
const { C, Z, I, K, M } = require('../h');

module.exports = {
  id: 'en-g-so-such',
  title: 'so and such (… that) // so und such (… that) // so ve such (… that) // so i such (… that)',
  exp: {
    de: "### so + Adjektiv / Adverb\n- *The room was **so small**.* · *She speaks **so fast**.*\n- Auch: **so many** + Plural, **so much** + unzählbar: *There were **so many** people!* · *I have **so much** work.*\n\n### such + (Adjektiv) + Nomen\n| | Beispiel |\n|---|---|\n| Singular zählbar | ***such a** long wait* · ***such an** awful day* |\n| Plural | ***such** rude people* |\n| unzählbar | ***such** bad service* |\n\n⚠️ Bei Singular immer **such a/an**: ~~such long wait~~ → *such **a** long wait*.\n\n### … that (Folge)\n- *The soup was **so salty (that)** I couldn't eat it.*\n- *It was **such a** noisy hotel **(that)** we didn't sleep at all.*\n- *that* kann man im Gespräch weglassen.\n\n### Vergleich mit very und too\n- **very** = sehr (neutral): *The hotel was very expensive.*\n- **so / such** = so (emotional, oft mit Folge): *It was **so** expensive!*\n- **too** = zu (negativ, Problem): *It was **too** expensive **to** stay there.*\n\n💡 Deutsch *so ein* = **such a**: *so ein schöner Tag* → ***such a** nice day* (nicht ~~so a nice day~~).",
    tr: "### so + sıfat / zarf\n- *The room was **so small**.* (Oda o kadar küçüktü ki / çok küçüktü.) · *She speaks **so fast**.*\n- Ayrıca: **so many** + çoğul, **so much** + sayılamayan: *There were **so many** people!* · *I have **so much** work.*\n\n### such + (sıfat) + isim\n| | Örnek |\n|---|---|\n| Tekil sayılabilen | ***such a** long wait* · ***such an** awful day* |\n| Çoğul | ***such** rude people* |\n| Sayılamayan | ***such** bad service* |\n\n⚠️ Tekilde her zaman **such a/an**: ~~such long wait~~ → *such **a** long wait*.\n\n### … that (sonuç)\n- *The soup was **so salty (that)** I couldn't eat it.* (Çorba o kadar tuzluydu ki yiyemedim.)\n- *It was **such a** noisy hotel **(that)** we didn't sleep at all.*\n- Konuşmada *that* düşebilir.\n\n### very ve too ile karşılaştırma\n- **very** = çok (nötr): *The hotel was very expensive.*\n- **so / such** = o kadar / öyle (duygusal, çoğu zaman sonuçla): *It was **so** expensive!*\n- **too** = fazla, aşırı (olumsuz, sorun): *It was **too** expensive **to** stay there.*\n\n💡 Türkçedeki *o kadar … ki* yapısı İngilizcede *so … that* / *such … that* ile kurulur.",
    bs: "### so + pridjev / prilog\n- *The room was **so small**.* (Soba je bila tako mala.) · *She speaks **so fast**.*\n- Također: **so many** + množina, **so much** + nebrojivo: *There were **so many** people!* · *I have **so much** work.*\n\n### such + (pridjev) + imenica\n| | Primjer |\n|---|---|\n| Jednina, brojivo | ***such a** long wait* · ***such an** awful day* |\n| Množina | ***such** rude people* |\n| Nebrojivo | ***such** bad service* |\n\n⚠️ U jednini uvijek **such a/an**: ~~such long wait~~ → *such **a** long wait*.\n\n### … that (posljedica)\n- *The soup was **so salty (that)** I couldn't eat it.* (Supa je bila tako slana da je nisam mogao jesti.)\n- *It was **such a** noisy hotel **(that)** we didn't sleep at all.*\n- U govoru se *that* može izostaviti.\n\n### Poređenje s very i too\n- **very** = vrlo (neutralno): *The hotel was very expensive.*\n- **so / such** = tako / takav (emotivno, često s posljedicom): *It was **so** expensive!*\n- **too** = previše (negativno, problem): *It was **too** expensive **to** stay there.*\n\n💡 Bosanski *tako … da* = *so … that*; *takav … da* = *such … that*.",
  },
  rules: [
    ['so + Adjektiv/Adverb // so + sıfat/zarf // so + pridjev/prilog', 'Auch so many / so much + Nomen. // Ayrıca so many / so much + isim. // Također so many / so much + imenica.',
      [['The service was so slow!', 'Der Service war so langsam! // Servis o kadar yavaştı ki! // Usluga je bila tako spora!']]],
    ['such (a/an) + (Adjektiv) + Nomen // such (a/an) + (sıfat) + isim // such (a/an) + (pridjev) + imenica', 'a/an nur bei Singular. // a/an sadece tekilde. // a/an samo u jednini.',
      [["It was such a long wait.", 'Es war so eine lange Wartezeit. // O kadar uzun bir bekleyişti ki. // Bilo je to tako dugo čekanje.']]],
    ['so/such … (that) + Folge // so/such … (that) + sonuç // so/such … (that) + posljedica', 'that ist optional. // that isteğe bağlı. // that nije obavezno.',
      [["The music was so loud (that) we couldn't talk.", 'Die Musik war so laut, dass wir nicht reden konnten. // Müzik o kadar yüksekti ki konuşamadık. // Muzika je bila tako glasna da nismo mogli razgovarati.']]],
  ],
  mist: [
    ['It was so a nice day.', 'It was such a nice day.', 'Vor Artikel + Nomen: such, nicht so. // Artikel + isimden önce such. // Ispred člana + imenice: such, ne so.'],
    ['They were such friendly.', 'They were so friendly.', 'Nur Adjektiv ohne Nomen: so. // İsim olmadan sadece sıfat: so. // Samo pridjev bez imenice: so.'],
    ['We had such long wait.', 'We had such a long wait.', 'Singular zählbar: such a. // Tekil sayılabilen: such a. // Jednina, brojivo: such a.'],
    ['There were so much people.', 'There were so many people.', 'Plural zählbar: so many. // Sayılabilen çoğul: so many. // Brojiva množina: so many.'],
  ],
  x: [
    Z('fill_blank', "It was ___ a bad movie that we left early.", [['such', ['such', 'so', 'too', 'very']]], 'Es war so ein schlechter Film, dass wir früh gegangen sind. // O kadar kötü bir filmdi ki erken çıktık. // Bio je to tako loš film da smo rano otišli.'),
    Z('fill_blank', "The coffee was ___ hot that I burned my tongue.", [['so', ['so', 'such', 'such a', 'too much']]], 'Der Kaffee war so heiß, dass ich mir die Zunge verbrannt habe. // Kahve o kadar sıcaktı ki dilimi yaktım. // Kafa je bila tako vruća da sam opekao jezik.'),
    K('word_categorization', [['so', ['expensive', 'slowly', 'many people', 'much noise']], ['such', ['a long line', 'rude staff', 'an awful day', 'bad weather']]]),
    C('correct_sentence_selection', 'Welcher Satz ist richtig? // Hangi cümle doğru? // Koja rečenica je tačna?', ["They're such nice people.", "They're so nice people.", "They're such a nice people.", "They're so a nice people."], 0),
    I('sentence_transformation', 'Schreib mit such um: The hotel was so noisy. → It was … // such ile yeniden yazın: The hotel was so noisy. → It was … // Preoblikujte sa such: The hotel was so noisy. → It was …', ['It was such a noisy hotel.', 'It was such a noisy hotel!']),
  ],
  rel: ['en-g-too-enough', 'en-g-connectors-purpose-result'],
};
