const { C, Z, I, O } = require('../h');
module.exports = {
  id: 'tr-g-double-causative', level: 'B2', cat: 'verbs',
  t: 'Double causative: yaptırtmak, onaylattırmak // Doppelter Kausativ // Dvostruki kauzativ', tr: 'ettirgen çatı (çift)',
  e: {
    en: `## Stacking causatives

| verb | single causative | double causative |
|---|---|---|
| yap- (do) | yap**tır**- (have done) | yap**tır**t- |
| yaz- (write) | yaz**dır**- | yaz**dır**t- |
| kes- (cut) | kes**tir**- | kes**tir**t- |
| onayla- (approve) | onayla**t**- | onayla**t**tır- |
| öl- (die) | öl**dür**- (kill) | öl**dür**t- (have killed) |

Rule of thumb: after **-DIr** comes **-t**; after **-t** comes **-DIr**.

### Meaning
- *Müdür raporu stajyere **yazdırdı**.* – had the intern write it.
- *Müdür raporu sekreter aracılığıyla stajyere **yazdırttı**.* – via an intermediary.
- In everyday speech *yaptırttım* is often just an emphatic *yaptırdım*: "I got it done (someone else did it)".

### The doer
The person who carries out the action takes the **dative**: *Ustaya kapıyı tamir ettirdim.*
(With intransitive verbs the causee is accusative: *Çocuğu güldürdüm.*)

### Official style: causative + passive
*Belgelerin tercüme ettir**il**mesi gerekmektedir.* · *Fotokopilerin onayla**t**ıl**ması zorunludur.*
Read right to left: onayla-t-ıl-ma-sı = "its being caused to be certified".`,
    de: `## Kausative stapeln

yap- → yaptır- (machen lassen) → yaptırt-; yaz- → yazdır- → yazdırt-; kes- → kestir- → kestirt-; onayla- → onaylat- → onaylattır-.
Faustregel: nach **-DIr** folgt **-t**, nach **-t** folgt **-DIr**.

- *Müdür raporu stajyere yazdırdı.* – ließ den Praktikanten schreiben.
- *… sekreter aracılığıyla stajyere yazdırttı.* – über eine Mittelsperson.
- Umgangssprachlich oft nur verstärkt: *yaptırttım* ≈ *yaptırdım*.

Der Ausführende steht im **Dativ**: *Ustaya kapıyı tamir ettirdim.*

**Amtsstil:** Kausativ + Passiv: *Belgelerin tercüme ettirilmesi gerekmektedir.*`,
    bs: `## Nizanje kauzativa

yap- → yaptır- (dati da se uradi) → yaptırt-; yaz- → yazdır- → yazdırt-; kes- → kestir- → kestirt-; onayla- → onaylat- → onaylattır-.
Pravilo: poslije **-DIr** dolazi **-t**, poslije **-t** dolazi **-DIr**.

- *Müdür raporu stajyere yazdırdı.* – dao je pripravniku da napiše.
- *… sekreter aracılığıyla stajyere yazdırttı.* – preko posrednika.
- U govoru često samo pojačano: *yaptırttım* ≈ *yaptırdım*.

Izvršilac je u **dativu**: *Ustaya kapıyı tamir ettirdim.*

**Službeni stil:** kauzativ + pasiv: *Belgelerin tercüme ettirilmesi gerekmektedir.*`,
  },
  rules: [
    ['-DIr → -t, -t → -DIr', 'yaptır-t · onaylat-tır', [
      ['Mektubu oğluna yazdırttı.', 'She had her son write the letter (arranged it). // Sie ließ ihren Sohn den Brief schreiben. // Dala je sinu da napiše pismo.'],
    ]],
    ['Doer in dative // Ausführender im Dativ // Izvršilac u dativu', 'ustaya … ettirdim', [
      ['Terziye pantolonu kısalttırdım.', 'I had the tailor shorten the trousers. // Ich ließ die Hose beim Schneider kürzen. // Dao sam krojaču da skrati pantalone.'],
    ]],
    ['Causative + passive // Kausativ + Passiv // Kauzativ + pasiv', 'ettirilmek · onaylatılmak', [
      ['Formun veliye imzalatılması gerekmektedir.', 'The form must be signed by a parent. // Das Formular ist von einem Elternteil unterschreiben zu lassen. // Obrazac mora potpisati roditelj.'],
    ]],
  ],
  mist: [
    ['Ustayı kapıyı tamir ettirdim.', 'Ustaya kapıyı tamir ettirdim.', 'The doer of a transitive action takes the dative. // Ausführender im Dativ. // Izvršilac u dativu.'],
    ['Saçımı kestim. (at the hairdresser)', 'Saçımı kestirdim.', 'Someone else cut it → causative. // Jemand anderes → Kausativ. // Neko drugi → kauzativ.'],
    ['yaptırdırmak', 'yaptırtmak', '-DIr is followed by -t, not another -DIr. // Nach -DIr folgt -t. // Poslije -DIr dolazi -t.'],
  ],
  x: [
    Z('affix_exercise', 'kes → kes___ → kestir___ · onayla → onayla___ → onaylat___', ['tir :: tir,t,dir', 't :: t,tir,dir', 't :: t,tır,dır', 'tır :: tır,t,dır']),
    C('case_selection', '___ arabayı yıkattım. (the boy washes it)', ['Çocuğa', 'Çocuğu', 'Çocukta'], 0),
    I('sentence_transformation', 'Official: Belgeleri onaylatmalısınız. → Belgelerin … gerekmektedir.', 'Belgelerin onaylatılması gerekmektedir.'),
    O('word_ordering', 'Build: I had the tailor shorten the trousers. // Bilde den Satz. // Složi rečenicu.', 'Terziye pantolonu kısalttırdım'),
  ],
  rel: 'causative passive-voice nominalization-advanced impersonal-passive',
};
