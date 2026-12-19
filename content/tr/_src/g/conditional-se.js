const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-conditional-se', level: 'B1', cat: 'conditionals',
  t: 'Real conditions with -(y)sA: gelirsen, olursa, istemezsen, yoksa // Reale Bedingungen mit -(y)sA: gelirsen, olursa, istemezsen, yoksa // Stvarni uslovi s -(y)sA: gelirsen, olursa, istemezsen, yoksa', tr: 'Şart kipi: -(y)sA',
  e: {
    en: `## If …: the conditional suffix -sA

### Real (open) conditions: aorist + -sA
For things that can really happen, Turkish puts **-sA + person** after the **aorist**:

| | gelmek | olmak |
|---|---|---|
| ben | gelir**sem** | olur**sam** |
| sen | gelir**sen** | olur**san** |
| o | gelir**se** | olur**sa** |
| biz | gelir**sek** | olur**sak** |
| siz | gelir**seniz** | olur**sanız** |
| onlar | gelir**lerse** | olur**larsa** |

- *Kaza **olursa** hemen sigortayı arayın.* – If there is an accident, call the insurance company immediately.
- *Erken **gelirsen** birlikte kahvaltı yaparız.* – If you come early, we'll have breakfast together.

The main clause is usually aorist, future or imperative.

### Negative: -mAz + -sA
*gelmezsem, ödemezsen, istemezse* – *Faturayı zamanında **ödemezseniz** faiz uygulanır.* – If you don't pay the bill on time, interest is charged.

### Other forms
- **-DIysA** (past): *Formu doldurduysanız gönderebilirsiniz.* – If you have filled in the form, you can send it.
- **-(y)AcAksA** (future/intention): *Gideceksen şimdi git.* – If you're going to go, go now.
- **Nouns and adjectives: -(y)sA** – *Evdeysen geliyorum.* (if you're at home) *Hastaysan dinlen.* – also written separately as *ise* (see tr-g-conditional-ise).

### yoksa – otherwise / or else
*Acele et, **yoksa** treni kaçıracağız.* – Hurry up, otherwise we'll miss the train.

### eğer
*Eğer* (if) can begin the sentence for emphasis, but the suffix is still required: ***Eğer** kabul **ederseniz** sözleşmeyi hazırlarız.*

### Coming later
Stem + -sA without the aorist (*gelsem, olsa*) expresses wishes and hypothetical situations – see tr-g-hypothetical-conditional and tr-g-wish-keske.`,
    de: `## Wenn …: das Konditionalsuffix -sA

### Reale Bedingungen: Aorist + -sA
| | gelmek | olmak |
|---|---|---|
| ben | gelirsem | olursam |
| sen | gelirsen | olursan |
| o | gelirse | olursa |
| biz | gelirsek | olursak |
| siz | gelirseniz | olursanız |
| onlar | gelirlerse | olurlarsa |

- *Kaza olursa hemen sigortayı arayın.* – Wenn es einen Unfall gibt, rufen Sie sofort die Versicherung an.
- *Erken gelirsen birlikte kahvaltı yaparız.* – Wenn du früh kommst, frühstücken wir zusammen.

### Verneinung: -mAz + -sA
*Faturayı zamanında ödemezseniz faiz uygulanır.* – Wenn Sie die Rechnung nicht rechtzeitig bezahlen, werden Zinsen berechnet.

### Weitere Formen
- **-DIysA**: *Formu doldurduysanız gönderebilirsiniz.* – Wenn Sie das Formular ausgefüllt haben, …
- **-(y)AcAksA**: *Gideceksen şimdi git.* – Wenn du gehen willst, dann jetzt.
- **Nomen: -(y)sA / ise**: *Evdeysen geliyorum.*

### yoksa – sonst
*Acele et, yoksa treni kaçıracağız.*

### eğer
*Eğer* betont das „wenn“, die Endung bleibt trotzdem nötig.`,
    bs: `## Ako …: nastavak za kondicional -sA

### Stvarni uslovi: aorist + -sA
| | gelmek | olmak |
|---|---|---|
| ben | gelirsem | olursam |
| sen | gelirsen | olursan |
| o | gelirse | olursa |
| biz | gelirsek | olursak |
| siz | gelirseniz | olursanız |
| onlar | gelirlerse | olurlarsa |

- *Kaza olursa hemen sigortayı arayın.* – Ako se desi nesreća, odmah nazovite osiguranje.
- *Erken gelirsen birlikte kahvaltı yaparız.* – Ako dođeš rano, doručkovat ćemo zajedno.

### Negacija: -mAz + -sA
*Faturayı zamanında ödemezseniz faiz uygulanır.* – Ako račun ne platite na vrijeme, obračunava se kamata.

### Drugi oblici
- **-DIysA**: *Formu doldurduysanız gönderebilirsiniz.* – Ako ste popunili formular, …
- **-(y)AcAksA**: *Gideceksen şimdi git.* – Ako ćeš ići, idi sad.
- **Imenice: -(y)sA / ise**: *Evdeysen geliyorum.* – Ako si kod kuće, dolazim.

### yoksa – inače
*Acele et, yoksa treni kaçıracağız.* – Požuri, inače ćemo propustiti voz.

### eğer
*Eğer* (ako) naglašava uslov, ali nastavak je i dalje obavezan.`,
  },
  rules: [
    ['aorist + -sA + person // Aorist + -sA + Person // aorist + -sA + lice', 'Real, possible conditions. // Reale, mögliche Bedingungen. // Stvarni, mogući uslovi.', [
      ['Yağmur yağarsa maç ertelenir.', 'If it rains, the match is postponed. // Wenn es regnet, wird das Spiel verschoben. // Ako pada kiša, utakmica se odgađa.'],
      ['İstersen sana yardım ederim.', 'If you want, I\'ll help you. // Wenn du willst, helfe ich dir. // Ako hoćeš, pomoći ću ti.'],
    ]],
    ['-mAzsA (negative) // -mAzsA (verneint) // -mAzsA (odrično)', 'gelmezsem, ödemezsen, iptal etmezseniz. // gelmezsem, ödemezsen … // gelmezsem, ödemezsen …', [
      ['Bir ay önceden haber vermezseniz ceza ödersiniz.', 'If you don\'t give a month\'s notice, you pay a penalty. // Wenn Sie nicht einen Monat vorher kündigen, zahlen Sie eine Strafe. // Ako ne obavijestite mjesec dana ranije, plaćate kaznu.'],
    ]],
    ['yoksa', 'otherwise, or else // sonst // inače', [
      ['Şifreni değiştir, yoksa hesabın kapanır.', 'Change your password, otherwise your account will be closed. // Ändere dein Passwort, sonst wird dein Konto gesperrt. // Promijeni šifru, inače će ti se račun zatvoriti.'],
    ]],
  ],
  mist: [
    ['Kaza olsa sigortayı arayın.', 'Kaza olursa sigortayı arayın.', 'Real conditions need the aorist before -sA. // Reale Bedingungen: Aorist vor -sA. // Stvarni uslovi: aorist ispred -sA.'],
    ['Eğer gelirsin, …', 'Eğer gelirsen, …', 'eğer does not replace the suffix. // eğer ersetzt die Endung nicht. // eğer ne zamjenjuje nastavak.'],
    ['Ödemezsenizse', 'Ödemezseniz', 'Only one -sA. // Nur ein -sA. // Samo jedan -sA.'],
  ],
  x: [
    Z('affix_exercise', 'Kaza ol___ sigortayı ara. · (sen) Erken gel___ beni ara. · (siz) Öde___ ceza var.', ['ursa :: ursa,sa,ursan', 'irsen :: irsen,sen,irse', 'mezseniz :: mezseniz,mezsen,meseniz']),
    C('correct_sentence_selection', 'If you want, we can go tomorrow. // Wenn du willst, können wir morgen gehen. // Ako hoćeš, možemo ići sutra.', ['İstersen yarın gidebiliriz.', 'İstesen yarın gidebiliriz çünkü.', 'İsterse yarın gidebiliriz. (= you)'], 0),
    I('sentence_transformation', 'Make a condition: Acele etmiyoruz. Treni kaçırıyoruz. → Acele … // Mach eine Bedingung. // Napravi uslov.', 'Acele etmezsek treni kaçırırız.|Acele etmezsek treni kaçıracağız.'),
    M('word_matching', [['olursa', 'if it happens // wenn es passiert // ako se desi'], ['gelmezsen', 'if you don\'t come // wenn du nicht kommst // ako ne dođeš'], ['yoksa', 'otherwise // sonst // inače'], ['bitirdiysen', 'if you have finished // wenn du fertig bist // ako si završio']]),
  ],
  rel: 'conditional-ise hypothetical-conditional wish-keske aorist',
};
