const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-hypothetical-constructions', cat: 'conditionals',
  title: 'Hypothetical constructions: angenommen, gesetzt den Fall, vorausgesetzt // Varsayım yapıları: angenommen, gesetzt den Fall, vorausgesetzt // Hipotetičke konstrukcije: angenommen, gesetzt den Fall, vorausgesetzt',
  exp: {
    en: `Besides *wenn*, formal and argumentative German has several ways to introduce a **hypothesis** or **condition**.

**1. Introducing a scenario**
- ***Angenommen**, du könntest fünf Menschen retten, indem du einen opferst – würdest du es tun?*
- ***Gesetzt den Fall**, die Maschine funktioniert, …* (slightly more formal)
- ***Stell dir vor / Nehmen wir an**, …* (conversational / argumentative)
These can be followed by **main-clause word order** (verb second) or by a *dass*-clause: *Angenommen, **dass** …*

**2. Conditions**
- ***Vorausgesetzt**, (dass) alle zustimmen, beginnen wir morgen.* (= only if)
- ***Unter der Voraussetzung / Bedingung, dass** …*
- ***Im Falle** eines Stromausfalls …* / ***Falls / Sofern** …*
- ***Es sei denn**, …* = unless: *Wir fahren, **es sei denn**, es regnet.*

**3. Mood**: For unreal scenarios use Konjunktiv II: *Angenommen, du **wärst** unsichtbar – was **würdest** du tun?* For open conditions the indicative is fine: *Vorausgesetzt, das Wetter **hält**, …*

**4. Mixed unreal conditions** (past condition → present result, or vice versa):
- *Wenn ich damals Medizin studiert **hätte**, **wäre** ich heute Ärztin.*
- *Hätte ich damals studiert, wäre ich heute …* (verb-first without wenn)
- *Wenn ich nicht so ungeduldig **wäre**, **hätte** ich die Stelle damals **bekommen**.* (present condition → past result)

**5. Phrases for thought experiments**: *im Gedankenexperiment, rein hypothetisch, im Extremfall, unter idealen Bedingungen*.`,
    tr: `*wenn* dışında resmî ve tartışmacı Almanca, bir **varsayım** ya da **koşul** sunmak için birkaç yol kullanır.

**1. Senaryo sunmak**
- *Angenommen, du könntest fünf Menschen retten …* – Diyelim ki beş kişiyi kurtarabilirdin …
- *Gesetzt den Fall, die Maschine funktioniert, …* – Makinenin çalıştığını varsayalım …
- *Stell dir vor / Nehmen wir an …* – Düşün ki / Varsayalım ki …
Arkasından ana cümle dizilişi (fiil ikinci) ya da *dass* cümlesi gelebilir.

**2. Koşullar**
- *Vorausgesetzt, (dass) alle zustimmen, …* – Herkesin onaylaması koşuluyla …
- *Unter der Bedingung, dass …*, *Im Falle eines …*, *Falls / Sofern …*
- *Es sei denn, …* – … olmadıkça: *Wir fahren, es sei denn, es regnet.*

**3. Kip**: Gerçek dışı senaryolarda Konjunktiv II: *Angenommen, du wärst unsichtbar – was würdest du tun?*

**4. Karma gerçek dışı koşullar**:
- *Wenn ich damals Medizin studiert hätte, wäre ich heute Ärztin.* – O zaman tıp okusaydım bugün doktor olurdum.
- *Wenn ich nicht so ungeduldig wäre, hätte ich die Stelle damals bekommen.*

**5. Düşünce deneyleri için ifadeler**: *rein hypothetisch, im Extremfall, unter idealen Bedingungen*.`,
    bs: `Osim *wenn*, formalni i argumentativni njemački ima više načina da uvede **hipotezu** ili **uslov**.

**1. Uvođenje scenarija**
- *Angenommen, du könntest fünf Menschen retten …* – Pretpostavimo da možeš spasiti pet ljudi …
- *Gesetzt den Fall, die Maschine funktioniert, …* – Uzmimo da mašina radi …
- *Stell dir vor / Nehmen wir an …* – Zamisli / Pretpostavimo …
Slijedi red riječi glavne rečenice (glagol na drugom mjestu) ili *dass*-rečenica.

**2. Uslovi**
- *Vorausgesetzt, (dass) alle zustimmen, …* – Pod uslovom da se svi slože …
- *Unter der Bedingung, dass …*, *Im Falle eines …*, *Falls / Sofern …*
- *Es sei denn, …* – osim ako: *Wir fahren, es sei denn, es regnet.*

**3. Način**: Za nestvarne scenarije Konjunktiv II: *Angenommen, du wärst unsichtbar – was würdest du tun?*

**4. Miješane nestvarne pogodbe**:
- *Wenn ich damals Medizin studiert hätte, wäre ich heute Ärztin.* – Da sam tada studirala medicinu, danas bih bila doktorica.
- *Wenn ich nicht so ungeduldig wäre, hätte ich die Stelle damals bekommen.*

**5. Izrazi za misaone eksperimente**: *rein hypothetisch, im Extremfall, unter idealen Bedingungen*.`,
  },
  rules: [
    ['angenommen / gesetzt den Fall + verb-second clause // + fiil ikinci cümle // + rečenica s glagolom na drugom mjestu',
     'Use Konjunktiv II for unreal scenarios. // Gerçek dışı senaryolarda Konjunktiv II. // Za nestvarne scenarije Konjunktiv II.',
     [['Gesetzt den Fall, wir könnten Gedanken lesen – wäre das ein Segen?', 'Suppose we could read minds – would that be a blessing? // Düşünceleri okuyabildiğimizi varsayalım – bu bir nimet olur muydu? // Pretpostavimo da možemo čitati misli – bi li to bio blagoslov?']]],
    ['Mixed conditionals: tense follows time // Karma koşul: zaman anlama göre // Miješane pogodbe: vrijeme prema značenju',
     'Past condition = hätte/wäre + Partizip II; present result = würde/wäre/hätte. // Geçmiş koşul = hätte/wäre + Ortaç II; şimdiki sonuç = würde/wäre. // Prošli uslov = hätte/wäre + particip II; sadašnja posljedica = würde/wäre.',
     [['Wäre der Zug pünktlich gewesen, säße ich jetzt nicht hier.', 'If the train had been on time, I would not be sitting here now. // Tren zamanında olsaydı şimdi burada oturuyor olmazdım. // Da je voz bio tačan, sad ne bih sjedio ovdje.']]],
  ],
  mist: [
    ['Angenommen, du würdest hättest …', 'Angenommen, du hättest …', 'Only one Konjunktiv form per verb. // Fiil başına tek Konjunktiv biçimi. // Samo jedan oblik konjunktiva po glagolu.'],
    ['Wenn ich damals studiert hätte, würde ich heute Ärztin gewesen.', 'Wenn ich damals studiert hätte, wäre ich heute Ärztin.', 'Present result: wäre / würde … sein. // Şimdiki sonuç: wäre. // Sadašnja posljedica: wäre.'],
  ],
  x: [
    Z('multiple_blanks', 'Angenommen, du ___ (können) die Zeit zurückdrehen – was ___ (werden) du ändern?', [['könntest', ['könntest', 'kannst', 'konntest']], ['würdest', ['würdest', 'wirst', 'wurdest']]]),
    I('sentence_transformation', 'Ohne „wenn“: Wenn ich mehr gespart hätte, könnte ich jetzt reisen.', ['Hätte ich mehr gespart, könnte ich jetzt reisen.']),
    C('correct_sentence_selection', 'Welcher Satz bedeutet „nur wenn alle zustimmen“?', ['Vorausgesetzt, alle stimmen zu, beginnen wir morgen.', 'Es sei denn, alle stimmen zu, beginnen wir morgen.', 'Obwohl alle zustimmen, beginnen wir morgen.'], 0),
    M('word_matching', [['es sei denn', 'außer wenn'], ['vorausgesetzt', 'nur unter der Bedingung'], ['gesetzt den Fall', 'nehmen wir an'], ['im Extremfall', 'in der äußersten Situation']]),
  ],
  rel: ['de-g-konjunktiv-ii-past', 'de-g-conditional-without-wenn', 'de-g-konjunktiv-ii-mixed'],
},
];
