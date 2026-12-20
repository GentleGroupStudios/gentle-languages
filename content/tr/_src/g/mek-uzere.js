const { C, Z, I, K } = require('../h');
module.exports = {
  id: 'tr-g-mek-uzere', level: 'B2', cat: 'clauses',
  t: '-mAk üzere and -mAk şartıyla // -mAk üzere und -mAk şartıyla // -mAk üzere i -mAk şartıyla', tr: '-mAk üzere, -mAk şartıyla',
  e: {
    en: `## -mAk üzere: three meanings

| use | example | meaning |
|---|---|---|
| about to | Film başla**mak üzere**. | The film is about to start. |
| about to (past) | Tam çık**mak üzereydim** ki telefon çaldı. | I was just about to leave when… |
| purpose (formal) | Ürün onarıl**mak üzere** servise gönderildi. | sent to be repaired |
| agreed condition | Pazartesi geri ver**mek üzere** ödünç aldım. | on the understanding I'd return it |
| set phrase | Görüş**mek üzere**! | See you soon! |

-mAk için is the neutral purpose form; -mAk üzere is more formal and planned.

## Conditions: -mAk şartıyla / koşuluyla / kaydıyla
- Etiketi çıkarılmamış ol**mak şartıyla** değiştirebilirsiniz.
- Faturanızı getir**meniz koşuluyla** değişim yapılır. (with possessive for a specific person)
- -mAk kaydıyla: very formal, contracts.

Compare: **-sA** (if) · **-DIğI sürece** (as long as) · **-mAk üzere** (on the understanding that).`,
    de: `## -mAk üzere: drei Bedeutungen
1. **gleich, kurz davor:** *Film başlamak üzere. Tam çıkmak üzereydim ki telefon çaldı.*
2. **Zweck (formell):** *Ürün onarılmak üzere servise gönderildi.*
3. **Abmachung:** *Pazartesi geri vermek üzere ödünç aldım.* – *Görüşmek üzere!* = Bis bald!

## Bedingungen: -mAk şartıyla / koşuluyla / kaydıyla
*Etiketi çıkarılmamış olmak şartıyla değiştirebilirsiniz. Faturanızı getirmeniz koşuluyla değişim yapılır.*
Vergleich: -sA (wenn), -DIğI sürece (solange).`,
    bs: `## -mAk üzere: tri značenja
1. **upravo će:** *Film başlamak üzere. Tam çıkmak üzereydim ki telefon çaldı.*
2. **svrha (formalno):** *Ürün onarılmak üzere servise gönderildi.*
3. **dogovor:** *Pazartesi geri vermek üzere ödünç aldım.* – *Görüşmek üzere!* = Vidimo se!

## Uslovi: -mAk şartıyla / koşuluyla / kaydıyla
*Etiketi çıkarılmamış olmak şartıyla değiştirebilirsiniz. Faturanızı getirmeniz koşuluyla değişim yapılır.*
Poređenje: -sA (ako), -DIğI sürece (sve dok).`,
  },
  rules: [
    ['About to // Gleich // Upravo će', 'V-mAk üzere(ydi)', [
      ['Otobüs kalkmak üzere, koşalım!', 'The bus is about to leave, let\'s run! // Der Bus fährt gleich ab, lauf! // Autobus samo što nije krenuo, trčimo!'],
    ]],
    ['Formal purpose // Formeller Zweck // Formalna svrha', 'V-(I)l-mAk üzere', [
      ['Bilgi almak üzere bakanlığa gitti.', 'He went to the ministry to get information. // Er ging zum Ministerium, um sich zu informieren. // Otišao je u ministarstvo da se informiše.'],
    ]],
    ['Condition // Bedingung // Uslov', '-mAk şartıyla · -mA(poss) koşuluyla', [
      ['Gürültü yapmamak şartıyla partiye izin verdiler.', 'They allowed the party on condition there\'d be no noise. // Party erlaubt, solange es leise bleibt. // Dozvolili su zabavu pod uslovom da ne bude buke.'],
    ]],
  ],
  mist: [
    ['Tam çıkmak üzerediydim ki…', 'Tam çıkmak üzereydim ki…', 'üzere + -(y)DI → üzereydim. // üzereydim. // üzereydim.'],
    ['Faturayı getirirseniz koşuluyla…', 'Faturayı getirmeniz koşuluyla…', 'koşuluyla needs a verbal noun, not -sA. // Verbalnomen statt -sA. // Glagolska imenica, ne -sA.'],
    ['Film başlamak üzere oldu.', 'Film başlamak üzere.', '"About to" uses üzere + copula, not olmak. // Kopula, nicht olmak. // Kopula, ne olmak.'],
  ],
  x: [
    K('word_categorization', [['about to // gleich // upravo će', ['Yağmur yağmak üzere.', 'Toplantı bitmek üzereydi.']], ['purpose // Zweck // svrha', ['Muayene olmak üzere hastaneye gitti.', 'Onarılmak üzere gönderildi.']]]),
    Z('fill_blank', 'Kutusu açılmamış olmak ___ iade kabul edilir.', ['şartıyla :: şartıyla,üzere,için']),
    I('sentence_transformation', 'Formal: Bilgi almak için geldim. → Bilgi almak … geldim.', 'Bilgi almak üzere geldim.'),
    C('mc_comprehension', '"Telefonumun şarjı bitmek üzere." means… // bedeutet … // znači…', ['My battery is about to die. // Mein Akku ist gleich leer. // Baterija mi se samo što nije ispraznila.', 'My battery died. // Akku ist leer. // Baterija se ispraznila.', 'I need to charge it to finish. // Laden, um fertig zu werden. // Moram napuniti da završim.'], 0),
  ],
  rel: 'purpose-mek-icin conditional-se converb-ince nominalization-advanced',
};
