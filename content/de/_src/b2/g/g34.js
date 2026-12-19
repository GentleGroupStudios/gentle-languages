const { C, Z, I, O, M, K } = require('../../h');

const t3 = (s) => `${s} // ${s} // ${s}`;

module.exports = [
{
  id: 'de-g-adjectives-with-prepositions', cat: 'adjectives',
  title: 'Adjectives with prepositions (stolz auf, zufrieden mit, abhängig von) // Edat alan sıfatlar // Pridjevi s prijedlozima',
  exp: {
    en: `Like verbs, many adjectives have a **fixed preposition**. Learn them as one unit – with the case.

| + accusative | + dative |
|---|---|
| **stolz auf** – proud of | **zufrieden mit** – satisfied with |
| **neugierig auf** – curious about | **einverstanden mit** – in agreement with |
| **wütend/sauer auf** – angry with | **abhängig von** – dependent on |
| **verantwortlich für** – responsible for | **enttäuscht von** – disappointed by |
| **dankbar für** – grateful for | **überzeugt von** – convinced of |
| **verliebt in** – in love with | **interessiert an** – interested in |
| **froh über** – glad about | **beteiligt an** – involved in |
| **traurig über** – sad about | **reich an** – rich in |
| **gewöhnt an** – used to | **bereit zu** – ready for |
| **böse auf** – angry with | **fähig zu** – capable of |

(Note: *über* in this use always takes the accusative.)

**With a whole clause: da(r) + preposition + dass / zu-infinitive**
- *Ich bin **stolz darauf**, **dass** wir den Konflikt gelöst haben.*
- *Sie ist **froh darüber**, endlich offen **zu reden**.*
- *Ich bin **davon überzeugt**, dass eine Mediation hilft.*
The da-word is often optional when it stands directly before the clause in the midfield, but it is obligatory with many adjectives (*verantwortlich dafür*, *abhängig davon*).

**Questions**
- things: ***Worauf** bist du stolz? **Womit** bist du nicht zufrieden?*
- persons: ***Auf wen** bist du sauer? **Mit wem** bist du einverstanden?*`,
    tr: `Fiiller gibi birçok sıfatın da **sabit bir edatı** vardır. Bunları hâliyle birlikte tek birim olarak öğrenin.

**+ akuzatif**: *stolz auf* (-den gurur duyan), *neugierig auf* (merak eden), *sauer auf* (-e kızgın), *verantwortlich für* (-den sorumlu), *dankbar für* (-e minnettar), *froh über* (-e sevinen), *gewöhnt an* (-e alışkın)
**+ datif**: *zufrieden mit* (-den memnun), *einverstanden mit* (-e razı), *abhängig von* (-e bağımlı), *enttäuscht von* (-den hayal kırıklığına uğramış), *überzeugt von* (-e ikna olmuş), *interessiert an* (-e ilgili), *bereit zu* (-e hazır)

**Bütün bir cümleyle: da(r) + edat + dass / zu-mastar**
- *Ich bin **stolz darauf**, **dass** wir den Konflikt gelöst haben.* (Çatışmayı çözmüş olmaktan gurur duyuyorum.)
- *Sie ist **froh darüber**, endlich offen **zu reden**.*

**Sorular**
- şeyler: ***Worauf** bist du stolz? **Womit** bist du nicht zufrieden?*
- kişiler: ***Auf wen** bist du sauer? **Mit wem** …?*`,
    bs: `Kao glagoli, i mnogi pridjevi imaju **stalni prijedlog**. Učite ih kao cjelinu – s padežom. Često se razlikuju od bosanskog (*ponosan na* = *stolz auf*, ali *zadovoljan s/sa* = *zufrieden mit*, *zavisan od* = *abhängig von*).

**+ akuzativ**: *stolz auf* (ponosan na), *neugierig auf* (radoznao za), *sauer auf* (ljut na), *verantwortlich für* (odgovoran za), *dankbar für* (zahvalan za), *froh über* (sretan zbog), *gewöhnt an* (naviknut na)
**+ dativ**: *zufrieden mit* (zadovoljan s), *einverstanden mit* (saglasan s), *abhängig von* (zavisan od), *enttäuscht von* (razočaran u), *überzeugt von* (uvjeren u), *interessiert an* (zainteresovan za), *bereit zu* (spreman na)

**S cijelom rečenicom: da(r) + prijedlog + dass / zu-infinitiv**
- *Ich bin **stolz darauf**, **dass** wir den Konflikt gelöst haben.* (Ponosan sam što smo riješili sukob.)
- *Sie ist **froh darüber**, endlich offen **zu reden**.*

**Pitanja**
- stvari: ***Worauf** bist du stolz? **Womit** bist du nicht zufrieden?*
- osobe: ***Auf wen** bist du sauer? **Mit wem** …?*`,
  },
  rules: [
    [t3('stolz auf / verantwortlich für / froh über + Akk.'), 'adjective + preposition + accusative // sıfat + edat + akuzatif // pridjev + prijedlog + akuzativ',
     [['Wer ist eigentlich für die Planung verantwortlich?', "Who is actually responsible for the planning? // Planlamadan aslında kim sorumlu? // Ko je zapravo odgovoran za planiranje?"]]],
    [t3('zufrieden mit / abhängig von / überzeugt von + Dat.'), 'adjective + preposition + dative // sıfat + edat + datif // pridjev + prijedlog + dativ',
     [['Mit dem Kompromiss sind nicht alle zufrieden.', "Not everyone is satisfied with the compromise. // Herkes uzlaşmadan memnun değil. // Nisu svi zadovoljni kompromisom."]]],
    [t3('darauf stolz, dass … / davon überzeugt, dass …'), 'da(r)-word + clause // da(r)-sözcüğü + yan cümle // da(r)-riječ + rečenica',
     [['Ich bin fest davon überzeugt, dass wir eine Lösung finden.', "I'm firmly convinced that we'll find a solution. // Bir çözüm bulacağımıza kesinlikle inanıyorum. // Čvrsto sam uvjeren da ćemo naći rješenje."]]],
  ],
  mist: [
    ['Ich bin stolz von meiner Tochter.', 'Ich bin stolz auf meine Tochter.', 'stolz auf + Akk. // stolz auf + akuzatif. // stolz auf + akuzativ.'],
    ['Sie ist abhängig von ihren Eltern ab.', 'Sie ist abhängig von ihren Eltern.', 'No extra particle. // Fazladan parçacık yok. // Bez dodatne čestice.'],
    ['Ich bin zufrieden mit, dass …', 'Ich bin damit zufrieden, dass …', 'Before a clause use the da-word. // Yan cümleden önce da-sözcüğü. // Prije rečenice koristite da-riječ.'],
  ],
  x: [
    M('word_matching', [['stolz', 'auf'], ['zufrieden', 'mit'], ['abhängig', 'von'], ['verantwortlich', 'für']]),
    Z('fill_blank', 'Ich bin sehr enttäuscht ___ seinem Verhalten.', [['von', ['von', 'auf', 'über']]]),
    Z('fill_blank', 'Wir sind froh ___, dass der Streit vorbei ist.', [['darüber', ['darüber', 'daran', 'davon']]]),
    C('case_selection', 'Sie ist neugierig auf ___ Ergebnis.', ['das', 'dem', 'des'], 0),
  ],
  rel: ['de-g-verbs-with-prepositions', 'de-g-prepositional-adverbs', 'de-g-correlates-darauf-dass'],
},
];
