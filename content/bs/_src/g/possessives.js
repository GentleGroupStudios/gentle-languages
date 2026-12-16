const { C, Z, I } = require('../h');
module.exports = {
  id: 'bs-g-possessives', cat: 'pronouns',
  t: 'Possessives: moj, tvoj, njegov, njen … // Possessiva: moj, tvoj, njegov, njen … // İyelik sözcükleri: moj, tvoj, njegov, njen …',
  e: [
    'Possessives behave like adjectives: they **agree with the thing owned** in gender and number.\n\n| owner | m | f | n | plural m / f / n |\n|---|---|---|---|---|\n| ja | moj | moja | moje | moji / moje / moja |\n| ti | tvoj | tvoja | tvoje | tvoji / tvoje / tvoja |\n| on, ono | njegov | njegova | njegovo | njegovi / njegove / njegova |\n| ona | njen (njezin) | njena | njeno | njeni / njene / njena |\n| mi | naš | naša | naše | naši / naše / naša |\n| vi | vaš | vaša | vaše | vaši / vaše / vaša |\n| oni | njihov | njihova | njihovo | njihovi / njihove / njihova |\n\nThe **owner** decides the root (njegov- = his, njen- = her), the **owned noun** decides the ending: *njegova sestra* (his sister), *njen brat* (her brother).\n\n**Svoj** (one’s own) refers back to the subject of the sentence: *Volim svoj posao.* (I love my job.) *Emir voli svoju ženu.* (Emir loves his own wife.) You will practise svoj at A2.\n\nFormal *Vaš* is written with a capital V in letters and emails.',
    'Possessiva verhalten sich wie Adjektive: Sie **richten sich nach dem Besitz** in Genus und Numerus.\n\n| Besitzer | m | f | n | Plural m / f / n |\n|---|---|---|---|---|\n| ja | moj | moja | moje | moji / moje / moja |\n| ti | tvoj | tvoja | tvoje | tvoji / tvoje / tvoja |\n| on, ono | njegov | njegova | njegovo | njegovi / njegove / njegova |\n| ona | njen (njezin) | njena | njeno | njeni / njene / njena |\n| mi | naš | naša | naše | naši / naše / naša |\n| vi | vaš | vaša | vaše | vaši / vaše / vaša |\n| oni | njihov | njihova | njihovo | njihovi / njihove / njihova |\n\nWie im Deutschen bestimmt der **Besitzer** den Stamm (sein / ihr), der **Besitz** die Endung: *njegova sestra* (seine Schwester), *njen brat* (ihr Bruder).\n\n**svoj** (sein eigenes) bezieht sich auf das Subjekt: *Volim svoj posao.* – kommt in A2.\n\nHöfliches *Vaš* schreibt man in Briefen groß.',
    'Boşnakçada iyelik **ek** ile değil, sıfat gibi davranan **ayrı sözcüklerle** anlatılır: *kitabım* = *moja knjiga*. Bu sözcükler **sahip olunan şeyin** cinsiyetine ve sayısına uyar.\n\n| sahip | eril | dişil | nötr | çoğul e / d / n |\n|---|---|---|---|---|\n| ja | moj | moja | moje | moji / moje / moja |\n| ti | tvoj | tvoja | tvoje | tvoji / tvoje / tvoja |\n| on, ono | njegov | njegova | njegovo | njegovi / njegove / njegova |\n| ona | njen (njezin) | njena | njeno | njeni / njene / njena |\n| mi | naš | naša | naše | naši / naše / naša |\n| vi | vaš | vaša | vaše | vaši / vaše / vaša |\n| oni | njihov | njihova | njihovo | njihovi / njihove / njihova |\n\nTürkçede *onun* hem erkek hem kadın için kullanılır; Boşnakçada **sahip** kökü belirler (njegov- = erkeğin, njen- = kadının), **sahip olunan isim** eki belirler: *njegova sestra* (onun – erkeğin – kız kardeşi).\n\n**svoj** (kendi) cümlenin öznesine geri döner: *Volim svoj posao.* (İşimi seviyorum.) – A2’de.\n\nResmî *Vaš* mektuplarda büyük harfle yazılır.',
  ],
  rules: [
    ['Agreement with the noun // Angleichung an das Nomen // İsme uyum', 'moj brat, moja sestra, moje dijete. // moj brat, moja sestra, moje dijete. // moj brat, moja sestra, moje dijete.', [['Moja kuća je mala.', 'My house is small. // Mein Haus ist klein. // Evim küçük.']]],
    ['His vs her // sein vs ihr // erkeğin / kadının', 'njegov = male owner, njen = female owner. // njegov = Besitzer männlich, njen = weiblich. // njegov = erkek sahip, njen = kadın sahip.', [['Amra i njen muž, Emir i njegova žena', 'Amra and her husband, Emir and his wife // Amra und ihr Mann, Emir und seine Frau // Amra ve kocası, Emir ve karısı']]],
  ],
  mist: [
    ['Moja muž', 'Moj muž', 'Agree with the noun, not with yourself. // Nach dem Nomen richten, nicht nach dir. // Kendinize değil, isme uyun.'],
    ['Haris i njen brat', 'Haris i njegov brat', 'Haris is male → njegov. // Haris ist männlich → njegov. // Haris erkek → njegov.'],
  ],
  x: [
    Z('fill_blank', '___ (naš) škola, ___ (vaš) selo, ___ (njihov) auto', ['naša', 'vaše', 'njihov'], 'our school, your village, their car // unsere Schule, euer Dorf, ihr Auto // okulumuz, köyünüz, arabaları'),
    C('correct_sentence_selection', 'Lejla and her daughter // Lejla und ihre Tochter // Lejla ve kızı', ['Lejla i njena kćerka', 'Lejla i njegova kćerka', 'Lejla i njen kćerka'], 0),
    I('translate_sentence', 'Translate: “my friends” (male) // Übersetze: „meine Freunde“ // Çevirin: “arkadaşlarım” (erkek)', 'moji prijatelji|Moji prijatelji'),
  ],
  rel: ['bs-g-adjective-agreement', 'bs-g-noun-gender', 'bs-g-plural-nouns'],
};
