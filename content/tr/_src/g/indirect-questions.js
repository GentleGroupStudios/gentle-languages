const { C, Z, I, K } = require('../h');
module.exports = {
  id: 'tr-g-indirect-questions', level: 'B2', cat: 'clauses',
  t: 'Indirect questions // Indirekte Fragen // Indirektna pitanja', tr: 'dolaylı sorular',
  e: {
    en: `## 1. Yes/no → V-(y)Ip V-mAdIğInI / V-mAyAcAğInI
| direct | indirect |
|---|---|
| Gelecek mi? | Gel**ip** gel**meyeceğini** bilmiyorum. |
| Doğru mu? | Doğru **olup olmadığını** sordu. |
| Kâr ediyor mu? | Kâr ed**ip** et**mediğini** merak ediyorum. |

## 2. Question word → -DIğInI / -(y)AcAğInI
- *Ne zaman başladı?* → Ne zaman başla**dığını** biliyor musun?
- *Kaç kişi geldi?* → Kaç kişi**nin** gel**diğini** sordum. (subject in genitive)
- *Ne yapacaksın?* → Ne yap**acağını** söyledi.

Typical main verbs: bilmek, sormak, merak etmek, öğrenmek, anlamak, emin olmak (+ **-DAn**: … olup olmadığı**ndan** emin değilim).

## 3. Spoken alternatives
- **diye** + direct question: *"Kargo ücretsiz mi?" diye sordu. · Gelir mi diye bekledim.*
- **acaba** (I wonder) softens: *Acaba yarın müsait misiniz?*`,
    de: `**Ja/Nein:** V-(y)Ip V-mAdIğInI / V-mAyAcAğInI: *Gelip gelmeyeceğini bilmiyorum. Doğru olup olmadığını sordu.*

**Fragewort:** -DIğInI / -(y)AcAğInI: *Ne zaman başladığını biliyor musun? Kaç kişinin geldiğini sordum* (Subjekt im Genitiv). *Ne yapacağını söyledi.*

Hauptverben: bilmek, sormak, merak etmek, öğrenmek, emin olmak (+ -DAn).

**Gesprochen:** diye + direkte Frage (*„Kargo ücretsiz mi?“ diye sordu*); **acaba** macht höflich (*Acaba yarın müsait misiniz?*).`,
    bs: `**Da/ne:** V-(y)Ip V-mAdIğInI / V-mAyAcAğInI: *Gelip gelmeyeceğini bilmiyorum. Doğru olup olmadığını sordu.*

**Upitna riječ:** -DIğInI / -(y)AcAğInI: *Ne zaman başladığını biliyor musun? Kaç kişinin geldiğini sordum* (subjekat u genitivu). *Ne yapacağını söyledi.*

Glavni glagoli: bilmek, sormak, merak etmek, öğrenmek, emin olmak (+ -DAn).

**Govorno:** diye + direktno pitanje (*„Kargo ücretsiz mi?“ diye sordu*); **acaba** čini pitanje pristojnijim (*Acaba yarın müsait misiniz?*).`,
  },
  rules: [
    ['Yes/no // Ja/Nein // Da/ne', '-(y)Ip -mAdIğInI', [
      ['Kapıyı kilitleyip kilitlemediğimi hatırlamıyorum.', 'I don\'t remember whether I locked the door. // Ich weiß nicht mehr, ob ich abgeschlossen habe. // Ne sjećam se jesam li zaključao vrata.'],
    ]],
    ['Question word // Fragewort // Upitna riječ', 'ne / nerede / kaç … -DIğInI', [
      ['Bu evin kaç yıl önce yapıldığını kimse bilmiyor.', 'Nobody knows how many years ago this house was built. // Niemand weiß, wann das Haus gebaut wurde. // Niko ne zna prije koliko godina je ova kuća sagrađena.'],
    ]],
    ['diye / acaba', 'spoken // gesprochen // govorno', [
      ['Acaba bu kitabı daha önce okudum mu diye düşündüm.', 'I wondered whether I had read this book before. // Ich überlegte, ob ich das Buch schon gelesen hatte. // Pitao sam se jesam li već čitao ovu knjigu.'],
    ]],
  ],
  mist: [
    ['Kaç kişi geldiğini bilmiyorum.', 'Kaç kişinin geldiğini bilmiyorum.', 'The subject of a -DIK clause takes the genitive. // Subjekt im Genitiv. // Subjekat u genitivu.'],
    ['Gelecek mi bilmiyorum olup.', 'Gelip gelmeyeceğini bilmiyorum.', 'Use the V-(y)Ip V-mA- pattern. // Muster V-Ip V-mA-. // Obrazac V-Ip V-mA-.'],
    ['Doğru olup olmadığını emin değilim.', 'Doğru olup olmadığından emin değilim.', 'emin olmak takes -DAn. // emin olmak + -DAn. // emin olmak + -DAn.'],
  ],
  x: [
    I('sentence_transformation', 'Indirect: "Toplantı nerede?" → Toplantının nerede … bilmiyorum.', 'Toplantının nerede olduğunu bilmiyorum.|Toplantının nerede olacağını bilmiyorum.|Toplantının nerede yapılacağını bilmiyorum.'),
    Z('affix_exercise', 'Yağmur yağ___ yağ___ bilmiyorum. · Ne zaman dön___ söylemedi.', ['ıp :: ıp,dı,acak', 'mayacağını :: mayacağını,madı,mıyor', 'eceğini :: eceğini,üp,ünce']),
    K('word_categorization', [['formal // formell // formalno', ['Gelip gelmediğini sordu.', 'Ne istediğini anlamadım.']], ['spoken // gesprochen // govorno', ['Geldi mi diye sordu.', 'Ne istiyor acaba?']]]),
    C('case_selection', 'Bunun doğru olup olmadığı___ emin değilim.', ['ndan', 'nı', 'nda'], 0),
  ],
  rel: 'noun-clauses-dik nominal-clauses-mesi purpose-diye reported-speech-advanced question-words',
};
