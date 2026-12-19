const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-conditional-ise', level: 'B1', cat: 'conditionals',
  t: 'ise / -(y)sA: as for, whereas; if with nouns // ise / -(y)sA: was … betrifft, dagegen; wenn mit Nomen // ise / -(y)sA: što se tiče, a; ako uz imenice', tr: 'ise / -(y)sa',
  e: {
    en: `## ise and -(y)sA with nouns

**ise** is the old copula "if (it) is". Today it has two main jobs.

### 1. Contrast: "as for …, whereas …"
Placed after a noun or pronoun, **ise** (or the suffix **-(y)sA**) introduces a contrasting topic:
*Ben bisikletle gidiyorum, kardeşim **ise** otobüsle.* – I go by bike; my brother, on the other hand, goes by bus.
*Kuzeyde çok yağmur yağar, güney**de ise** kuraklık var.* – In the north it rains a lot, whereas in the south there's drought.
In writing, *ise* is usually a separate word in this use; in speech the suffix form is common: *Ben**se** …*, *Onlar**sa** …*.

### 2. Conditional with nouns, adjectives and other tenses: -(y)sA
| base | form | example |
|---|---|---|
| noun / adj. | -(y)sA + person | Hava güzel**se** yürüyelim. – If the weather is nice, let's walk. |
| var / yok | varsa / yoksa | Vaktin **varsa** gel. – Come if you have time. |
| -yor | -yorsa | Yağmur yağı**yorsa** evde kalalım. – If it's raining, let's stay in. |
| -DI | -DIysA | Bitir**diysen** çıkabilirsin. – If you've finished, you can go. |
| -AcAk | -AcAksA | Gel**ecekse** haber versin. – If he's going to come, he should let us know. |

Person endings: -(y)sAm, -(y)sAn, -(y)sA, -(y)sAk, -(y)sAnIz, -lArsA. After a vowel: *hasta**ysa***, *evde**yse***.

### Compare
- *Gelirse* = if he comes (verb conditional, see tr-g-conditional-se)
- *Geliyorsa* = if he is (indeed) coming
- *Evdeyse* = if he is at home

### Fixed phrases
*öyleyse / o halde* – in that case; *yoksa* – otherwise / or else; *ne ise / neyse* – anyway; *kim olursa olsun* – whoever it is.`,
    de: `## ise und -(y)sA mit Nomen

**1. Gegensatz: „was … betrifft, dagegen“:** *Ben bisikletle gidiyorum, kardeşim ise otobüsle.* – Ich fahre Rad, mein Bruder dagegen Bus. *Kuzeyde çok yağmur yağar, güneyde ise kuraklık var.* Umgangssprachlich: *Bense …, Onlarsa …*

**2. Bedingung mit Nomen, Adjektiven und anderen Zeiten: -(y)sA**
*Hava güzelse yürüyelim.* – Wenn das Wetter schön ist … *Vaktin varsa gel.* *Yağmur yağıyorsa …* *Bitirdiysen …* (wenn du fertig bist) *Gelecekse …*
Personen: -(y)sAm, -(y)sAn, -(y)sA, -(y)sAk, -(y)sAnIz, -lArsA. Nach Vokal: *hastaysa*.

Vergleich: *Gelirse* (wenn er kommt) – *Geliyorsa* (wenn er tatsächlich kommt) – *Evdeyse* (wenn er zu Hause ist).

Wendungen: *öyleyse* (dann), *yoksa* (sonst), *neyse* (wie auch immer).`,
    bs: `## ise i -(y)sA uz imenice

**1. Suprotnost: „što se tiče …, a …“:** *Ben bisikletle gidiyorum, kardeşim ise otobüsle.* – Ja idem biciklom, a brat autobusom. *Kuzeyde çok yağmur yağar, güneyde ise kuraklık var.* Kolokvijalno: *Bense …, Onlarsa …*

**2. Uslov s imenicama, pridjevima i drugim vremenima: -(y)sA**
*Hava güzelse yürüyelim.* – Ako je lijepo vrijeme … *Vaktin varsa gel.* *Yağmur yağıyorsa …* *Bitirdiysen …* (ako si završio) *Gelecekse …*
Lica: -(y)sAm, -(y)sAn, -(y)sA, -(y)sAk, -(y)sAnIz, -lArsA. Iza vokala: *hastaysa*.

Poređenje: *Gelirse* (ako dođe) – *Geliyorsa* (ako zaista dolazi) – *Evdeyse* (ako je kod kuće).

Izrazi: *öyleyse* (onda), *yoksa* (inače), *neyse* (uglavnom, nema veze).`,
  },
  rules: [
    ['Contrast: X ise // Gegensatz // Suprotnost', 'as for X / whereas // was X betrifft / dagegen // što se tiče X / a', [
      ['Şehirde hava çok kirli, köyde ise tertemiz.', 'In the city the air is very polluted, whereas in the village it\'s perfectly clean. // In der Stadt ist die Luft sehr schmutzig, im Dorf dagegen ganz sauber. // U gradu je zrak jako zagađen, a na selu potpuno čist.'],
    ]],
    ['-(y)sA with nouns and tenses // mit Nomen und Zeiten // s imenicama i vremenima', 'güzelse, varsa, yağıyorsa, bitirdiysen, gelecekse', [
      ['Evde kâğıt atık varsa mavi kutuya atın.', 'If you have paper waste at home, put it in the blue bin. // Wenn Sie Papiermüll haben, werfen Sie ihn in die blaue Tonne. // Ako imate papirnog otpada, bacite ga u plavu kantu.'],
      ['Yorgunsan biraz dinlen.', 'If you\'re tired, rest a bit. // Wenn du müde bist, ruh dich aus. // Ako si umoran, odmori malo.'],
    ]],
  ],
  mist: [
    ['Hava güzel olursa ise …', 'Hava güzelse …', 'Use either -(y)sA or olursa, not both. // Entweder -(y)sA oder olursa. // Ili -(y)sA ili olursa.'],
    ['Hastasa', 'Hastaysa', '-y- after a vowel. // -y- nach Vokal. // -y- iza vokala.'],
  ],
  x: [
    Z('affix_exercise', 'Vaktin var___ gel. · Yorgun___ dinlen (sen). · Yağmur yağıyor___ çıkmayalım.', ['sa :: sa,se,ysa', 'san :: san,sen,ysan', 'sa :: sa,se,rsa']),
    C('correct_sentence_selection', 'I like tea; my wife, on the other hand, likes coffee. // Ich mag Tee, meine Frau dagegen Kaffee. // Ja volim čaj, a moja žena kafu.', ['Ben çay severim, eşim ise kahve sever.', 'Ben çay severim, eşim ise kahve severse.', 'Ben ise çay, eşimse ise kahve.'], 0),
    I('sentence_transformation', 'Use -(y)sA: Evde misin? Uğrayayım. → … // Mit -(y)sA. // S -(y)sA.', 'Evdeysen uğrayayım.'),
    M('word_matching', [['varsa', 'if there is // wenn es gibt // ako ima'], ['yoksa', 'otherwise // sonst // inače'], ['öyleyse', 'in that case // dann // u tom slučaju'], ['neyse', 'anyway // wie auch immer // uglavnom']]),
  ],
  rel: 'conditional-se hypothetical-conditional discourse-connectors',
};
