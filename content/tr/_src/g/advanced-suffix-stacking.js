const { C, Z, I, K, O } = require('../h');
module.exports = {
  id: 'tr-g-advanced-suffix-stacking', level: 'C1', cat: 'morphology',
  t: 'Suffix order and long words // Suffixreihenfolge und lange Wörter // Redoslijed nastavaka i duge riječi', tr: 'Ek yığılması ve ek sırası',
  e: {
    en: `## The verb template
**root – voice – negation – ability – tense/aspect/mood – copula (past/evidential/conditional) – person – (question)**

| slot | example suffixes |
|---|---|
| voice | -(I)l passive, -DIr/-t causative, -(I)n reflexive, -(I)ş reciprocal |
| negation / ability | -mA, -(y)AmA (cannot), -(y)Abil (can) |
| tense / mood | -DI, -mIş, -(I)yor, -(y)AcAk, -Ar/-Ir, -mAlI, -sA |
| copula | -(y)DI, -(y)mIş, -(y)sA |
| person | -m, -n, -k, -nIz, -lAr … |

*gör-üş-tür-ül-e-me-yecek-miş-ler* → "apparently they will not be able to be made to meet"
**Voice before negation, negation before tense, copula after tense, person last.**

## The noun template
**root – derivation – plural – possessive – case – (-ki) – copula/person**
*ev-ler-imiz-de-ki-ler-den-miş* → "apparently (it is) from the ones in our houses"
- plural before possessive: *kitap-lar-ım*, never *kitab-ım-lar*
- -ki can restart the template: *masa-da-ki-ler-i*

## Reading strategy for long words
1. Find the root (look it up). 2. Peel derivational suffixes (-lIk, -lAş, -sIz, -CI). 3. Identify voice and negation. 4. Read tense, then copula, then person. 5. Translate from the root outwards.`,
    de: `## Verbschablone
**Wurzel – Diathese – Verneinung – Fähigkeit – Tempus/Modus – Kopula – Person – (Frage)**
*gör-üş-tür-ül-e-me-yecek-miş-ler* → „offenbar wird man sie nicht zusammenbringen können“.
Diathese vor Verneinung, Verneinung vor Tempus, Kopula nach Tempus, Person zuletzt.

## Nominalschablone
**Wurzel – Ableitung – Plural – Possessiv – Kasus – (-ki) – Kopula/Person**
*ev-ler-imiz-de-ki-ler-den-miş*. Plural vor Possessiv: *kitaplarım*. -ki startet die Schablone neu.

## Lesestrategie
Wurzel finden → Ableitungen abziehen → Diathese/Verneinung → Tempus → Kopula → Person → von innen nach außen übersetzen.`,
    bs: `## Glagolski obrazac
**korijen – glagolski rod – negacija – mogućnost – vrijeme/način – kopula – lice – (pitanje)**
*gör-üş-tür-ül-e-me-yecek-miş-ler* → „navodno ih neće moći spojiti“.
Rod prije negacije, negacija prije vremena, kopula poslije vremena, lice na kraju.

## Imenički obrazac
**korijen – tvorba – množina – posvojni – padež – (-ki) – kopula/lice**
*ev-ler-imiz-de-ki-ler-den-miş*. Množina prije posvojnog: *kitaplarım*. -ki ponovo pokreće obrazac.

## Strategija čitanja
Naći korijen → skinuti tvorbene nastavke → rod/negacija → vrijeme → kopula → lice → prevoditi iznutra prema van.`,
  },
  rules: [
    ['Verb order // Verbreihenfolge // Glagolski red', 'root + voice + NEG + tense + copula + person', [
      ['Bu kapı anahtarsız açılamazmış.', 'Apparently this door can\'t be opened without a key. // Diese Tür lässt sich angeblich nicht ohne Schlüssel öffnen. // Navodno se ova vrata ne mogu otvoriti bez ključa.'],
    ]],
    ['Noun order // Nominalreihenfolge // Imenički red', 'root + PL + POSS + CASE (+ki)', [
      ['Arkadaşlarımızdakiler daha yeni.', 'The ones at our friends\' place are newer. // Die bei unseren Freunden sind neuer. // Oni kod naših prijatelja su noviji.'],
    ]],
  ],
  mist: [
    ['kitabımlar', 'kitaplarım', 'Plural comes before possessive. // Plural vor Possessiv. // Množina prije posvojnog.'],
    ['gelmeyebilemem', 'gelemeyebilirim', 'Ability/negation order: -(y)AmA (cannot) or -mAyAbil (may not). // Reihenfolge beachten. // Paziti na redoslijed.'],
    ['yapılmadırdı', 'yaptırılmadı', 'Causative before passive: yap-tır-ıl-ma-dı. // Kausativ vor Passiv. // Kauzativ prije pasiva.'],
  ],
  x: [
    O('word_ordering', 'Order the suffixes of "they could not be made to wait": bekle + … // Ordne die Suffixe. // Poredaj nastavke.', 'bekle t il eme di ler'),
    Z('affix_exercise', 'gör___ül___ (cannot be seen, aorist neg.: görülemez) · ev___ ___ de (in our houses)', ['ül :: ül,ün,üş', 'emez :: emez,mez,amaz', 'ler :: ler,lar,leri', 'imiz :: imiz,ımız,iniz']),
    C('mc_comprehension', '"yaptırılamayacakmış" (yap-tır-ıl-ama-yacak-mış) means… // bedeutet … // znači…', ['apparently it will not be possible to have it done // angeblich wird man es nicht machen lassen können // navodno se to neće moći dati uraditi', 'he will not do it // er wird es nicht tun // on to neće uraditi', 'it was done yesterday // es wurde gestern gemacht // urađeno je jučer'], 0),
    K('word_categorization', [['derivational // Ableitung // tvorbeni', ['-lIk', '-sIz', '-lAş']], ['inflectional // Flexion // pregibni', ['-lAr', '-DI', '-DA']]]),
    C('correct_sentence_selection', 'Which form is correct? // Welche Form ist korrekt? // Koji oblik je ispravan?', ['arkadaşlarımızdan', 'arkadaşımızlardan', 'arkadaşdanlarımız'], 0),
  ],
  rel: 'word-formation causative double-causative passive-voice possessive-suffixes suffix-ki compound-tenses',
};
