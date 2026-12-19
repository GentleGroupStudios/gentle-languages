const { C, Z, I, K, O } = require('../h');
module.exports = {
  id: 'tr-g-converb-meden', level: 'B1', cat: 'converbs',
  t: '-mAdAn: without doing / before doing // -mAdAn: ohne zu / bevor // -mAdAn: bez / prije nego', tr: '-madan zarf-fiili',
  e: {
    en: `## -mAdAn: "without …ing" and "before …"

**-mAdAn** (*-madan / -meden*) is the negative **-mA** + ablative **-DAn**. It has two meanings:

### 1. without …ing
*Fişi **almadan** çıktım.* – I left without taking the receipt.
*Kimseye **söylemeden** gitti.* – She left without telling anyone.
*Kahvaltı **etmeden** evden çıkma!* – Don't leave the house without having breakfast!

### 2. before … (often + önce)
*Yemek**ten** önce* = *Yemek **yemeden** önce* – before eating
*Sen **gelmeden** (önce) bitirdim.* – I finished before you came.
*Karanlık **olmadan** dönelim.* – Let's get back before it gets dark.
With **önce** the meaning "before" is clear; without önce, context decides.

### Subject
-mAdAn has no person ending. The subject may be the same (*Bakmadan geçti*) or different (*Ben gelmeden sen gitme*). A different subject is in the nominative.

### Compare
| | |
|---|---|
| *Okuyup imzaladım.* | I read it and signed. |
| *Okumadan imzaladım.* | I signed without reading. |
| *Okuyarak öğrendim.* | I learnt by reading. |

### Formal synonym
**-mAksIzIn** (written, formal): *Hiçbir açıklama yapmaksızın ayrıldı.* – He left without making any statement.

**Careful:** don't confuse with the ablative of the verbal noun *-mAktAn* (*Yüzmekten hoşlanırım*) or with *-DIktAn sonra* (after).`,
    de: `## -mAdAn: „ohne zu …“ und „bevor …“

**-mAdAn** (-madan/-meden) = Verneinung **-mA** + Ablativ **-DAn**.

1. **ohne zu:** *Fişi almadan çıktım.* – Ich ging, ohne den Kassenbon zu nehmen. *Kimseye söylemeden gitti.*
2. **bevor** (oft + **önce**): *Sen gelmeden önce bitirdim.* – Ich war fertig, bevor du kamst. *Karanlık olmadan dönelim.*

Keine Personalendung; das Subjekt kann gleich oder verschieden sein (*Ben gelmeden sen gitme*).

Vergleich: *Okuyup imzaladım* (gelesen und unterschrieben) – *Okumadan imzaladım* (ohne zu lesen) – *Okuyarak öğrendim* (durch Lesen).

Förmlich: **-mAksIzIn** – *Açıklama yapmaksızın ayrıldı.*`,
    bs: `## -mAdAn: „bez da …“ i „prije nego što …“

**-mAdAn** (-madan/-meden) = negacija **-mA** + ablativ **-DAn**.

1. **bez da / a da ne:** *Fişi almadan çıktım.* – Izašao sam a da nisam uzeo račun. *Kimseye söylemeden gitti.*
2. **prije nego što** (često + **önce**): *Sen gelmeden önce bitirdim.* – Završio sam prije nego što si došao. *Karanlık olmadan dönelim.*

Nema ličnog nastavka; subjekat može biti isti ili različit (*Ben gelmeden sen gitme*).

Poređenje: *Okuyup imzaladım* (pročitao i potpisao) – *Okumadan imzaladım* (potpisao bez čitanja) – *Okuyarak öğrendim* (naučio čitajući).

Formalno: **-mAksIzIn** – *Açıklama yapmaksızın ayrıldı.*`,
  },
  rules: [
    ['-mAdAn = without …ing // ohne zu // bez da', 'almadan, söylemeden, bakmadan', [
      ['Sözleşmeyi okumadan imzalama!', 'Don\'t sign the contract without reading it! // Unterschreib den Vertrag nicht, ohne ihn zu lesen! // Ne potpisuj ugovor a da ga nisi pročitao!'],
      ['Hiç düşünmeden "evet" dedi.', 'She said "yes" without thinking at all. // Sie sagte ohne nachzudenken „ja“. // Rekla je „da“ bez imalo razmišljanja.'],
    ]],
    ['-mAdAn (önce) = before // bevor // prije nego što', 'gelmeden önce, olmadan', [
      ['Misafirler gelmeden önce evi topladık.', 'We tidied the house before the guests came. // Wir räumten auf, bevor die Gäste kamen. // Pospremili smo kuću prije nego što su došli gosti.'],
    ]],
  ],
  mist: [
    ['Fişi almamadan çıktım.', 'Fişi almadan çıktım.', 'Only one negative -mA. // Nur ein -mA. // Samo jedno -mA.'],
    ['Ben gelmedenim önce', 'Ben gelmeden önce', 'No person ending on -mAdAn. // Keine Personalendung. // Bez ličnog nastavka.'],
    ['Okumadan sonra imzaladım.', 'Okuduktan sonra imzaladım.', '"after" is -DIktAn sonra. // „nachdem“ = -DIktAn sonra. // „nakon“ = -DIktAn sonra.'],
  ],
  x: [
    Z('affix_exercise', 'Kimseye söyle___ gitti. · Kahvaltı et___ çıkma! · Karanlık ol___ dönelim.', ['meden :: meden,yip,erek', 'meden :: meden,ip,mekten', 'madan :: madan,up,arak']),
    I('sentence_transformation', 'Combine with -mAdAn: Kapıyı çalmadı. İçeri girdi. → … // Verbinde. // Spoji.', 'Kapıyı çalmadan içeri girdi.'),
    C('correct_sentence_selection', 'I signed without reading. // Ich unterschrieb, ohne zu lesen. // Potpisao sam bez čitanja.', ['Okumadan imzaladım.', 'Okuyup imzaladım.', 'Okuyarak imzalamadım.'], 0),
    K('word_categorization', [['without // ohne // bez', ['bakmadan geçti', 'fişi almadan çıktı']], ['before // bevor // prije', ['sen gelmeden önce', 'yemekten önce']], ['after // nachdem // poslije', ['okuduktan sonra', 'yemekten sonra']]]),
    O('word_ordering', 'Order: Don\'t go out without a coat. // Ordne. // Poredaj.', 'Mont giymeden dışarı çıkma'),
  ],
  rel: 'converb-ip converb-erek before-after-clauses concessive-ragmen',
};
