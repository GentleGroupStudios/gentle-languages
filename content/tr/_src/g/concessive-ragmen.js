const { C, Z, I, K, O } = require('../h');
module.exports = {
  id: 'tr-g-concessive-ragmen', level: 'B1', cat: 'subordinate-clauses',
  t: 'Despite / although: -mAsInA rağmen, -DIğI halde // Trotz / obwohl // Uprkos / iako', tr: 'karşıtlık: -mesine rağmen, -diği halde',
  e: {
    en: `## Concession: "despite", "although"

### 1. Noun + -A rağmen – despite
*Yağmur**a rağmen** maç oynandı.* – Despite the rain the match was played.
*Her şey**e rağmen** mutluyum.* – I'm happy despite everything.
*Buna rağmen* – despite this, nevertheless.

### 2. -mAsInA rağmen – although / despite the fact that
Verbal noun **-mA** + possessive + dative + **rağmen**:
*Söz ver**mesine rağmen** gelmedi.* – Although he promised, he didn't come.
*Garantisi ol**masına rağmen** tamir etmediler.* – Although it had a warranty, they didn't repair it.
*Çok çalış**mama rağmen** sınavı geçemedim.* – Although I studied a lot, I didn't pass.
Past or present is clear from context; for a clear past you can also use *-mIş olmasına rağmen*.

### 3. -DIğI halde – although (even though)
*Fiş**i olduğu halde** iade almadılar.* – Even though he had the receipt, they didn't take the return.
*Bil**diğin halde** neden söylemedin?* – Why didn't you say it, even though you knew?
-DIğI halde often sounds a bit more reproachful.

### 4. Linking two sentences
*Ürün arızalıydı. **Buna rağmen** değiştirmediler.*
*Pahalı, **ama yine de** alacağım.* – It's expensive, but I'll still buy it.
Formal: **-mAklA birlikte** (*Haklı olmakla birlikte…* – Although he is right…).

### Possessive endings
gel-me-m-e / gel-me-n-e / gel-me-si-ne / gel-me-miz-e / gel-me-niz-e / gel-me-leri-ne rağmen`,
    de: `## Konzession: „trotz“, „obwohl“

1. **Nomen + -A rağmen** = trotz: *Yağmura rağmen maç oynandı.* *Buna rağmen* = trotzdem.
2. **-mAsInA rağmen** = obwohl: *Söz vermesine rağmen gelmedi.* – Obwohl er es versprach, kam er nicht. *Çok çalışmama rağmen geçemedim.*
3. **-DIğI halde** = obwohl (oft vorwurfsvoll): *Fişi olduğu halde iade almadılar.* *Bildiğin halde neden söylemedin?*
4. Zwei Sätze: *Buna rağmen …*, *… ama yine de …*. Förmlich: **-mAklA birlikte**.

Possessiv: gelmeme / gelmene / gelmesine / gelmemize / gelmenize / gelmelerine rağmen.`,
    bs: `## Dopusne rečenice: „uprkos“, „iako“

1. **Imenica + -A rağmen** = uprkos: *Yağmura rağmen maç oynandı.* *Buna rağmen* = ipak, uprkos tome.
2. **-mAsInA rağmen** = iako: *Söz vermesine rağmen gelmedi.* – Iako je obećao, nije došao. *Çok çalışmama rağmen geçemedim.*
3. **-DIğI halde** = iako (često prijekorno): *Fişi olduğu halde iade almadılar.* *Bildiğin halde neden söylemedin?*
4. Dvije rečenice: *Buna rağmen …*, *… ama yine de …*. Formalno: **-mAklA birlikte**.

Posvojni nastavci: gelmeme / gelmene / gelmesine / gelmemize / gelmenize / gelmelerine rağmen.`,
  },
  rules: [
    ['N + -A rağmen = despite // trotz // uprkos', 'yağmura rağmen, buna rağmen', [
      ['Trafiğe rağmen zamanında geldik.', 'Despite the traffic we arrived on time. // Trotz des Verkehrs kamen wir pünktlich. // Uprkos gužvi stigli smo na vrijeme.'],
    ]],
    ['-mAsInA rağmen = although // obwohl // iako', 'gelmesine rağmen, çalışmama rağmen', [
      ['Hasta olmasına rağmen işe gitti.', 'Although she was ill, she went to work. // Obwohl sie krank war, ging sie zur Arbeit. // Iako je bila bolesna, otišla je na posao.'],
      ['İki kere aramama rağmen kimse cevap vermedi.', 'Although I called twice, nobody answered. // Obwohl ich zweimal anrief, antwortete niemand. // Iako sam dvaput zvao, niko se nije javio.'],
    ]],
    ['-DIğI halde = although (reproach) // obwohl (Vorwurf) // iako (prijekor)', 'bildiğin halde, olduğu halde', [
      ['Söz verdiğin halde neden gelmedin?', 'Why didn\'t you come, even though you promised? // Warum bist du nicht gekommen, obwohl du es versprochen hast? // Zašto nisi došao iako si obećao?'],
    ]],
  ],
  mist: [
    ['Yağmur rağmen çıktık.', 'Yağmura rağmen çıktık.', 'rağmen needs the dative. // rağmen verlangt den Dativ. // rağmen traži dativ.'],
    ['Söz verdi rağmen gelmedi.', 'Söz vermesine rağmen gelmedi.', 'Use -mAsInA before rağmen. // -mAsInA vor rağmen. // -mAsInA ispred rağmen.'],
    ['Çok çalışmasına rağmen (ben) geçemedim.', 'Çok çalışmama rağmen geçemedim.', 'The possessive must match the subject. // Possessiv passt zum Subjekt. // Posvojni nastavak prati subjekat.'],
  ],
  x: [
    Z('affix_exercise', 'Söz ver___ rağmen gelmedi. · Yağmur___ rağmen yürüdük. · Bil___ halde söylemedin.', ['mesine :: mesine,mesi,diği', 'a :: a,u,da', 'diğin :: diğin,mene,erek']),
    I('sentence_transformation', 'Combine with -mAsInA rağmen: Ürünün garantisi vardı. Tamir etmediler. → … // Verbinde. // Spoji.', 'Ürünün garantisi olmasına rağmen tamir etmediler.'),
    C('correct_sentence_selection', 'Although I studied a lot, I failed. // Obwohl ich viel lernte, fiel ich durch. // Iako sam mnogo učio, pao sam.', ['Çok çalışmama rağmen sınavdan kaldım.', 'Çok çalıştım rağmen sınavdan kaldım.', 'Çok çalışmaya rağmen ben kaldım sınavdan değil.'], 0),
    K('word_categorization', [['despite + noun // trotz + Nomen // uprkos + imenica', ['soğuğa rağmen', 'buna rağmen']], ['although + clause // obwohl + Satz // iako + rečenica', ['geç kalmasına rağmen', 'bildiği halde']]]),
    O('word_ordering', 'Order: Despite everything I\'m happy. // Ordne. // Poredaj.', 'Her şeye rağmen mutluyum'),
  ],
  rel: 'converb-meden causal-clauses discourse-connectors',
};
