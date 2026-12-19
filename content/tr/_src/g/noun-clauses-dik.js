const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-noun-clauses-dik', level: 'B1', cat: 'subordination',
  t: 'Noun clauses with -DIğI / -(y)AcAğI: ne olduğunu biliyorum // Nominalsätze mit -DIğI / -(y)AcAğI: „dass …“, „was/wo …“ // Imenske rečenice s -DIğI / -(y)AcAğI: „da …“, „šta/gdje …“', tr: '-DIk / -(y)AcAk ad cümleleri',
  e: {
    en: `## "that …", "what …", "where …" with -DIk / -(y)AcAk

English and German use a conjunction (*that, dass*) or a question word plus a full clause. Turkish turns the verb into a **noun** with **-DIk** (present/past) or **-(y)AcAk** (future) + possessive, and then gives it the case the main verb needs.

| main verb | case | example |
|---|---|---|
| bilmek, söylemek, duymak, anlamak, unutmak | accusative **-I** | Hasta olduğu**nu** biliyorum. – I know (that) she is ill. |
| inanmak, sevinmek, şaşırmak | dative **-A** | Geldiğin**e** sevindim. – I'm glad (that) you came. |
| emin olmak, haberi olmak | ablative **-DAn** | İyileşeceğin**den** eminim. – I'm sure you'll get well. |

### Person
The possessive shows the subject: *geldiğimi* (that I came), *geldiğini* (that you / he came), *geldiğimizi*, *geldiğinizi*, *geldiklerini*. A noun subject takes the genitive: *Doktor**un** ne dediğini anlamadım.* – I didn't understand what the doctor said.

### Time
- **-DIk** = present or past: *Ateşimin olduğunu söyledim.* – I said (that) I have / had a fever.
- **-(y)AcAk** = future: *Yarın geleceğini söyledi.* – He said (that) he'll come tomorrow.

### Indirect questions
Put the question word inside the clause: *Ne zaman açıldığını biliyor musunuz?* – Do you know when it opens? *Hangi doktora gideceğimi bilmiyorum.* – I don't know which doctor I'll go to.
Yes/no questions use **-Ip -mAdIğI**: *Randevunun olup olmadığını sordum.* – I asked whether there was an appointment.

### Nominal sentences
With nouns/adjectives use **ol-**: *Hasta **olduğunu** bilmiyordum.* – I didn't know (that) you were ill. *Nerede **olduğunu** sordu.* – She asked where it is.`,
    de: `## „dass …“, „was/wo …“ mit -DIk / -(y)AcAk

Das Türkische macht das Verb mit **-DIk** (Gegenwart/Vergangenheit) oder **-(y)AcAk** (Zukunft) + Possessiv zu einem **Nomen**, das den Kasus des Hauptverbs bekommt.

| Hauptverb | Kasus | Beispiel |
|---|---|---|
| bilmek, söylemek, duymak, anlamak | Akkusativ **-I** | Hasta olduğunu biliyorum. – Ich weiß, dass sie krank ist. |
| inanmak, sevinmek | Dativ **-A** | Geldiğine sevindim. – Ich freue mich, dass du gekommen bist. |
| emin olmak | Ablativ **-DAn** | İyileşeceğinden eminim. – Ich bin sicher, dass du gesund wirst. |

Das Possessiv zeigt das Subjekt; ein Nomen als Subjekt steht im Genitiv: *Doktorun ne dediğini anlamadım.*

**-DIk** = Gegenwart/Vergangenheit, **-(y)AcAk** = Zukunft.

### Indirekte Fragen
*Ne zaman açıldığını biliyor musunuz?* – Wissen Sie, wann es öffnet? Ja/Nein: *Randevunun olup olmadığını sordum.* – Ich fragte, ob es einen Termin gibt.

Bei Nomen/Adjektiven: *ol-*: *Hasta olduğunu bilmiyordum.*`,
    bs: `## „da …“, „šta/gdje …“ s -DIk / -(y)AcAk

Turski pretvara glagol u **imenicu** s **-DIk** (sadašnjost/prošlost) ili **-(y)AcAk** (budućnost) + posvojni nastavak, a ona dobija padež koji traži glavni glagol.

| glavni glagol | padež | primjer |
|---|---|---|
| bilmek, söylemek, duymak, anlamak | akuzativ **-I** | Hasta olduğunu biliyorum. – Znam da je bolesna. |
| inanmak, sevinmek | dativ **-A** | Geldiğine sevindim. – Drago mi je što si došao. |
| emin olmak | ablativ **-DAn** | İyileşeceğinden eminim. – Siguran sam da ćeš ozdraviti. |

Posvojni nastavak pokazuje subjekat; imenica kao subjekat je u genitivu: *Doktorun ne dediğini anlamadım.*

**-DIk** = sadašnjost/prošlost, **-(y)AcAk** = budućnost.

### Zavisna pitanja
*Ne zaman açıldığını biliyor musunuz?* – Znate li kad se otvara? Da/ne: *Randevunun olup olmadığını sordum.* – Pitao sam ima li termina.

S imenicama/pridjevima: *ol-*: *Hasta olduğunu bilmiyordum.*`,
  },
  rules: [
    ['Accusative: bilmek, söylemek, anlamak // Akkusativ // Akuzativ', '-DIğInI / -(y)AcAğInI after the verb. // -DIğInI / -(y)AcAğInI. // -DIğInI / -(y)AcAğInI.', [
      ['Doktor ilacı her gün almam gerektiğini söyledi.', 'The doctor said I have to take the medicine every day. // Der Arzt sagte, dass ich das Medikament täglich nehmen muss. // Doktor je rekao da lijek moram piti svaki dan.'],
      ['Ne zaman iyileşeceğimi bilmiyorum.', 'I don\'t know when I\'ll get better. // Ich weiß nicht, wann ich gesund werde. // Ne znam kada ću ozdraviti.'],
    ]],
    ['Dative / ablative // Dativ / Ablativ // Dativ / ablativ', 'sevinmek + -DIğInA, emin olmak + -DIğIndAn. // sevinmek + Dativ, emin olmak + Ablativ. // sevinmek + dativ, emin olmak + ablativ.', [
      ['Ameliyatın iyi geçtiğine çok sevindik.', 'We were very glad the operation went well. // Wir freuten uns sehr, dass die OP gut verlief. // Jako nam je drago što je operacija dobro prošla.'],
    ]],
    ['Yes/no: -Ip -mAdIğInI', 'whether: olup olmadığını, gelip gelmeyeceğini // ob: olup olmadığını, gelip gelmeyeceğini // da li: olup olmadığını, gelip gelmeyeceğini', [
      ['Bu ilacın yan etkisi olup olmadığını sordum.', 'I asked whether this medicine has side effects. // Ich fragte, ob das Medikament Nebenwirkungen hat. // Pitao sam ima li ovaj lijek nuspojave.'],
    ]],
  ],
  mist: [
    ['Biliyorum ki hasta. (overused in writing)', 'Hasta olduğunu biliyorum.', 'ki is possible in speech, but -DIğI is the standard. // ki geht mündlich, -DIğI ist Standard. // ki je moguće u govoru, ali -DIğI je standard.'],
    ['Doktor ne dediğini anlamadım.', 'Doktorun ne dediğini anlamadım.', 'Noun subject in the genitive. // Subjekt im Genitiv. // Subjekat u genitivu.'],
    ['Geldiğini sevindim.', 'Geldiğine sevindim.', 'sevinmek takes the dative. // sevinmek + Dativ. // sevinmek + dativ.'],
  ],
  x: [
    Z('affix_exercise', 'Hasta ol___ biliyorum (o). · Yarın gel___ söyledi (o). · İyileş___ eminim (sen).', ['duğunu :: duğunu,duğuna,ur', 'eceğini :: eceğini,diğine,ecek', 'eceğinden :: eceğinden,eceğini,diğine']),
    C('case_selection', 'Seni gördüğüm___ çok sevindim. // Ich freue mich, dich zu sehen. // Drago mi je što sam te vidio.', ['e', 'ü', 'den'], 0),
    I('sentence_transformation', 'Indirect: Eczane nerede? → Bilmiyorum. // Indirekt. // Zavisno.', 'Eczanenin nerede olduğunu bilmiyorum.'),
    M('word_matching', [['geldiğini biliyorum', 'I know you came // ich weiß, dass du gekommen bist // znam da si došao'], ['geleceğini biliyorum', 'I know you\'ll come // ich weiß, dass du kommen wirst // znam da ćeš doći'], ['gelip gelmediğini bilmiyorum', 'I don\'t know whether you came // ich weiß nicht, ob du gekommen bist // ne znam jesi li došao']]),
  ],
  rel: 'participle-dik participle-ecek nominal-clauses-mesi mis-reporting',
};
