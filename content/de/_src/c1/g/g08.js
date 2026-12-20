const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-gerundive', cat: 'participles',
  title: 'The gerundive: die zu klärenden Fragen // Gerundif: die zu klärenden Fragen // Gerundiv: die zu klärenden Fragen',
  exp: {
    en: `The **gerundive** (*Gerundivum*) is a participial attribute built from **zu + present participle**. It expresses that something **must** or **can** be done – a compressed passive with a modal meaning.

*die Fragen, die geklärt werden müssen* → *die **zu klärenden** Fragen*
*eine Frist, die eingehalten werden muss* → *eine **einzuhaltende** Frist*
*ein Problem, das nicht gelöst werden kann* → *ein **nicht zu lösendes** Problem*

**Formation**: infinitive + *-d* + adjective ending, with *zu* in front: *klären → klärend → zu klärend-*. With separable verbs *zu* goes **inside**: *einhalten → einzuhaltend-, abschließen → abzuschließend-*.

**Link to sein + zu**: the gerundive is the attributive version of the modal passive with *sein + zu + infinitive*:
*Die Frist **ist einzuhalten**.* → *die **einzuhaltende** Frist*
*Das Problem **ist** kaum **zu lösen**.* → *das kaum **zu lösende** Problem*

**Meaning** depends on context: necessity (*die zu erledigenden Aufgaben* – tasks to be done) or possibility (*ein kaum zu übersehender Fehler* – an error that can hardly be overlooked).

Only **transitive** verbs (with an accusative object) form a gerundive. It is typical of administrative, legal and academic German, plans and minutes: *die zu treffenden Maßnahmen, die bis Freitag abzugebenden Unterlagen*. In speech, use a relative clause instead.`,
    tr: `**Gerundif** (*Gerundivum*), **zu + şimdiki zaman ortacı** ile kurulan bir ortaç sıfatıdır. Bir şeyin yapılması **gerektiğini** ya da yapılabileceğini anlatır – kiplik anlamlı, sıkıştırılmış bir edilgen.

*die Fragen, die geklärt werden müssen* → *die **zu klärenden** Fragen* (açıklığa kavuşturulması gereken sorular)
*eine Frist, die eingehalten werden muss* → *eine **einzuhaltende** Frist*
*ein Problem, das nicht gelöst werden kann* → *ein **nicht zu lösendes** Problem*

**Yapılış**: mastar + *-d* + sıfat eki, önünde *zu*: *klären → klärend → zu klärend-*. Ayrılabilen fiillerde *zu* **içeri** girer: *einhalten → einzuhaltend-*.

**sein + zu ile bağlantı**: Gerundif, *sein + zu + mastar* yapısının sıfat biçimidir:
*Die Frist **ist einzuhalten**.* → *die **einzuhaltende** Frist*

Türkçedeki *-ilmesi gereken, -ilecek* sıfat-fiilleriyle (*yapılacak işler, uyulması gereken süre*) çok benzer çalışır.

Yalnızca **geçişli** fiiller gerundif kurar. İdari, hukuki ve akademik dilde, planlarda ve tutanaklarda yaygındır. Konuşmada bunun yerine ilgi cümlesi kullanılır.`,
    bs: `**Gerundiv** (*Gerundivum*) je participski atribut građen od **zu + particip prezenta**. Izražava da nešto **treba** ili **može** biti urađeno – sažet pasiv s modalnim značenjem.

*die Fragen, die geklärt werden müssen* → *die **zu klärenden** Fragen* (pitanja koja treba razjasniti)
*eine Frist, die eingehalten werden muss* → *eine **einzuhaltende** Frist*
*ein Problem, das nicht gelöst werden kann* → *ein **nicht zu lösendes** Problem*

**Tvorba**: infinitiv + *-d* + pridjevski nastavak, ispred *zu*: *klären → klärend → zu klärend-*. Kod razdvojivih glagola *zu* ide **unutra**: *einhalten → einzuhaltend-*.

**Veza sa sein + zu**: gerundiv je atributna verzija modalnog pasiva *sein + zu + infinitiv*:
*Die Frist **ist einzuhalten**.* → *die **einzuhaltende** Frist*

Bosanski ovdje obično koristi odnosnu rečenicu (*pitanja koja treba riješiti*) ili izraze tipa *predstojeći zadaci*.

Gerundiv grade samo **prelazni** glagoli. Tipičan je za administrativni, pravni i akademski jezik, planove i zapisnike. U govoru se umjesto njega koristi odnosna rečenica.`,
  },
  rules: [
    ['zu + participle I + ending // zu + ortaç I + ek // zu + particip I + nastavak',
     'Placed between article and noun like an adjective; separable verbs take zu inside. // Artikel ile isim arasında sıfat gibi yer alır; ayrılabilen fiillerde zu içeride. // Stoji između člana i imenice kao pridjev; kod razdvojivih glagola zu je unutra.',
     [['Die bis Montag einzureichenden Unterlagen liegen bereit.', 'The documents to be submitted by Monday are ready. // Pazartesiye kadar teslim edilecek belgeler hazır. // Dokumenti koje treba predati do ponedjeljka su spremni.']]],
    ['Gerundive ↔ sein + zu // Gerundif ↔ sein + zu // Gerundiv ↔ sein + zu',
     'Die Regel ist zu beachten. ↔ die zu beachtende Regel. // Kural uyulmalı. ↔ uyulacak kural. // Pravilo treba poštovati. ↔ pravilo koje treba poštovati.',
     [['Der Schaden ist kaum zu beheben. → der kaum zu behebende Schaden', 'The damage can hardly be repaired. // Hasar neredeyse giderilemez. // Šteta se teško može otkloniti.']]],
  ],
  mist: [
    ['die zu klärende Fragen', 'die zu klärenden Fragen', 'Normal adjective endings (plural after die: -en). // Normal sıfat ekleri. // Normalni pridjevski nastavci.'],
    ['die zu einhaltende Frist', 'die einzuhaltende Frist', 'Separable verb: zu inside, one word. // Ayrılabilen fiil: zu içeride, bitişik. // Razdvojivi glagol: zu unutra, jedna riječ.'],
    ['die zu kommenden Gäste', 'die kommenden Gäste / die erwarteten Gäste', 'Only transitive verbs form a gerundive. // Yalnızca geçişli fiiller. // Samo prelazni glagoli.'],
  ],
  x: [
    I('sentence_transformation', 'Gerundivum: die Kosten, die erstattet werden müssen', ['die zu erstattenden Kosten']),
    I('sentence_transformation', 'Gerundivum: ein Termin, der verschoben werden muss', ['ein zu verschiebender Termin']),
    Z('multiple_blanks', 'Die ___ Unterlagen (einreichen) und die ___ Frist (einhalten) stehen im Merkblatt.', [['einzureichenden', ['einzureichenden', 'zu einreichenden', 'einzureichende']], ['einzuhaltende', ['einzuhaltende', 'zu einhaltende', 'einzuhaltenden']]]),
    C('correct_sentence_selection', 'Was bedeutet „ein kaum zu übersehender Fehler“?', ['ein Fehler, den man kaum übersehen kann', 'ein Fehler, den man übersehen muss', 'ein Fehler, den niemand gemacht hat'], 0),
  ],
  rel: ['de-g-modal-passive-sein-zu', 'de-g-extended-participial-attributes', 'de-g-passive-alternatives'],
},
];
