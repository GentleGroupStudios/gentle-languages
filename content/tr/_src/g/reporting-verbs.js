const { C, Z, I, K, M } = require('../h');
module.exports = {
  id: 'tr-g-reporting-verbs', level: 'C1', cat: 'discourse',
  t: 'Reporting verbs, stance and quotation // Redeverben, Haltung und Zitieren // Glagoli prenošenja, stav i citiranje', tr: 'Aktarma fiilleri ve tutum',
  e: {
    en: `## Choosing the verb = choosing your stance
| stance | verbs | effect |
|---|---|---|
| neutral | *belirtmek, ifade etmek, aktarmak, söylemek, kaydetmek* | you simply report |
| you agree / strong evidence | *göstermek, ortaya koymak, kanıtlamak, vurgulamak, altını çizmek* | the claim is presented as established |
| distance / doubt | *ileri sürmek, öne sürmek, iddia etmek* | "claims" – you do not take responsibility |
| critical | *eleştirmek, sorgulamak, karşı çıkmak, reddetmek* | the source opposes something |
| tentative | *ima etmek, düşündürmek, akla getirmek* | the source only suggests |

*Yılmaz (2020), uzaktan çalışmanın verimliliği **artırdığını gösteriyor**.* (writer accepts it)
*Yılmaz (2020), uzaktan çalışmanın verimliliği **artırdığını iddia ediyor**.* (writer keeps distance)

## Patterns for integrating sources
- **X'e göre** … / **X'in belirttiği gibi** … / **X'in de vurguladığı üzere** …
- **X, … -DIğInI belirtir / ileri sürer.** (object clause)
- **X, "…" diye yazar / ifade eder.** (direct quotation with *diye*)
- Impersonal academic: *… olduğu **ileri sürülmektedir** / **belirtilmektedir**.*
- Tense: academic Turkish reports with the aorist or *-mAktAdIr* (*Demir … olduğunu belirtir / belirtmektedir*), or past *-mIştIr* for a specific study (*… olduğunu göstermiştir*).

## Direct vs. indirect quotation
- Direct: *Hoca, "Yarın sınav yok," dedi.* – quotation marks, comma inside, *dedi / diye*.
- Indirect statement: *Hoca, ertesi gün sınav olmadığını söyledi.* – **-DIğInI / -(y)AcAğInI**, person and time words shift (*yarın → ertesi gün, ben → o*).
- Indirect question: *… olup olmadığını sordu*, *… ne zaman geleceğini sordu*.
- Indirect command: *… gelmemizi istedi*, *… geç kalmamamızı söyledi* (**-mAsInI**).
- Spoken shortcut: *Yarın sınav yokmuş.* (-mIş evidential) or *Yarın sınav yok diyor.*`,
    de: `## Verbwahl = Haltung
- **neutral:** *belirtmek, ifade etmek, aktarmak, kaydetmek*
- **zustimmend / starke Evidenz:** *göstermek, ortaya koymak, kanıtlamak, vurgulamak, altını çizmek*
- **Distanz:** *ileri sürmek, öne sürmek, iddia etmek* („behauptet“)
- **kritisch:** *eleştirmek, sorgulamak, karşı çıkmak, reddetmek*
- **vorsichtig:** *ima etmek, düşündürmek*

## Quellen einbinden
*X'e göre …*, *X'in belirttiği gibi …*, *X, … -DIğInI belirtir.*, *X, "…" diye yazar.*, unpersönlich: *… olduğu ileri sürülmektedir.* Zeit: Aorist / -mAktAdIr, für eine konkrete Studie -mIştIr.

## Direkt vs. indirekt
Direkt: *Hoca, "Yarın sınav yok," dedi.* Indirekt: *Hoca, ertesi gün sınav olmadığını söyledi.* (-DIğInI/-AcAğInI; Person- und Zeitwörter verschieben sich). Frage: *… olup olmadığını sordu*. Aufforderung: *… gelmemizi istedi* (-mAsInI). Mündlich: *Yarın sınav yokmuş.*`,
    bs: `## Izbor glagola = izbor stava
- **neutralno:** *belirtmek, ifade etmek, aktarmak, kaydetmek*
- **slaganje / jak dokaz:** *göstermek, ortaya koymak, kanıtlamak, vurgulamak, altını çizmek*
- **distanca:** *ileri sürmek, öne sürmek, iddia etmek* („tvrdi“)
- **kritički:** *eleştirmek, sorgulamak, karşı çıkmak, reddetmek*
- **oprezno:** *ima etmek, düşündürmek*

## Uključivanje izvora
*X'e göre …*, *X'in belirttiği gibi …*, *X, … -DIğInI belirtir.*, *X, "…" diye yazar.*, bezlično: *… olduğu ileri sürülmektedir.* Vrijeme: aorist / -mAktAdIr, za konkretnu studiju -mIştIr.

## Direktno i indirektno
Direktno: *Hoca, "Yarın sınav yok," dedi.* Indirektno: *Hoca, ertesi gün sınav olmadığını söyledi.* (-DIğInI/-AcAğInI; lice i vremenske riječi se mijenjaju). Pitanje: *… olup olmadığını sordu*. Zahtjev: *… gelmemizi istedi* (-mAsInI). Usmeno: *Yarın sınav yokmuş.*`,
  },
  rules: [
    ['Stance verb + object clause // Haltungsverb + Objektsatz // Glagol stava + objektna rečenica', 'X, … -DIğInI gösterir / iddia eder', [
      ['Araştırmacılar, kısa uykunun dikkati azalttığını göstermiştir.', 'Researchers have shown that short sleep reduces attention. // Forscher haben gezeigt, dass … // Istraživači su pokazali da kratak san smanjuje pažnju.'],
    ]],
    ['Impersonal academic report // Unpersönlicher Bericht // Bezlično izvještavanje', '… olduğu ileri sürülmektedir', [
      ['Bu yöntemin daha ekonomik olduğu ileri sürülmektedir.', 'It is claimed that this method is more economical. // Es wird behauptet, dass … // Tvrdi se da je ova metoda ekonomičnija.'],
    ]],
    ['Indirect command // Indirekte Aufforderung // Indirektni zahtjev', '… -mAsInI istedi', [
      ['Editör, makaleyi bir hafta içinde düzeltmemizi istedi.', 'The editor asked us to revise the article within a week. // Der Herausgeber bat uns, … // Urednik je tražio da članak ispravimo u roku od sedmice.'],
    ]],
  ],
  mist: [
    ['Kaya (2019), dünyanın düz olduğunu göstermiştir.', 'Kaya (2019), dünyanın düz olduğunu iddia etmiştir.', '"göstermek" presents a claim as proven; for a doubtful claim use iddia etmek / ileri sürmek. // „göstermek“ = bewiesen. // „göstermek“ = dokazano.'],
    ['Hoca, "yarın sınav olmadığını" dedi.', 'Hoca, ertesi gün sınav olmadığını söyledi. / Hoca, "Yarın sınav yok," dedi.', 'Do not mix direct and indirect speech. // Nicht mischen. // Ne miješati.'],
  ],
  x: [
    K('word_categorization', [['neutral // neutral // neutralno', ['belirtmek', 'aktarmak']], ['distance // Distanz // distanca', ['iddia etmek', 'ileri sürmek']], ['strong // stark // snažno', ['kanıtlamak', 'ortaya koymak']]]),
    I('sentence_transformation', 'Make it indirect: Ayşe: "Ben yarın gelemem." → Ayşe, ertesi gün … söyledi. // Indirekt. // Indirektno.', 'gelemeyeceğini|Ayşe, ertesi gün gelemeyeceğini söyledi.'),
    Z('fill_blank', 'Hoca, ödevi cumaya kadar ___ istedi.', ['teslim etmemizi :: teslim etmemizi,teslim ettiğimizi,teslim edeceğimizi']),
    C('correct_sentence_selection', 'The writer doubts the claim. Which sentence fits? // Der Autor zweifelt. // Autor sumnja.', ['Şirket, ürünün tamamen zararsız olduğunu iddia ediyor.', 'Şirket, ürünün tamamen zararsız olduğunu kanıtladı.', 'Şirket, ürünün tamamen zararsız olduğunu ortaya koydu.'], 0),
    M('word_matching', [['ileri sürmek', 'to put forward, claim // vorbringen // iznijeti tvrdnju'], ['altını çizmek', 'to underline, stress // unterstreichen // podvući'], ['aktarmak', 'to report, relay // wiedergeben // prenijeti'], ['karşı çıkmak', 'to oppose // widersprechen // usprotiviti se']]),
  ],
  rel: 'reported-speech-advanced mis-reporting indirect-questions academic-nominalization hedging-modality',
};
