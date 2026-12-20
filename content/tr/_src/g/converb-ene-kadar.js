const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-converb-ene-kadar', level: 'B2', cat: 'clauses',
  t: 'Until: -(y)AnA kadar // Bis: -(y)AnA kadar // Dok ne: -(y)AnA kadar', tr: '-(y)AnA kadar',
  e: {
    en: `## Form
Verb stem + **-(y)AnA kadar** (no personal ending; -y- after vowels):
piş**ene kadar** · kayna**yana kadar** · gel**ene kadar** · eri**yene kadar**

Variant (a little more formal): **-(y)IncAyA kadar** – geli**nceye kadar**.

## Use
- Recipes: *Soğanlar pembeleş**ene kadar** kavurun.*
- Different subject: *Sen gel**ene kadar** ben yemeği hazırlarım.*
- "By the time": *Misafirler gel**ene kadar** her şey hazır olmuştu.*
- Negative "before" → prefer **-mAdAn**: *Su kayna**madan** pirinci eklemeyin.*
- With nouns: dative + kadar – *akşam**a kadar**, yarın**a kadar***.

## Time clauses at a glance
| form | meaning |
|---|---|
| -ken | while |
| -(y)IncA | when, once |
| -DIğIndA | when (with person) |
| -DIktAn sonra | after |
| -mAdAn önce | before |
| -(y)AnA kadar | until |
| -DIkçA | the more / whenever |
| -(y)Ir -mAz | as soon as |`,
    de: `## Form
Verbstamm + **-(y)AnA kadar** ohne Personalendung: pişene kadar, kaynayana kadar, gelene kadar. Variante: **-(y)IncAyA kadar** (gelinceye kadar).

## Gebrauch
Rezepte: *Soğanlar pembeleşene kadar kavurun.* Anderes Subjekt: *Sen gelene kadar ben yemeği hazırlarım.* Verneint lieber **-mAdAn**: *Su kaynamadan pirinci eklemeyin.* Mit Nomen: *akşama kadar*.

Übersicht: -ken (während), -(y)IncA (als), -DIğIndA (als), -DIktAn sonra (nachdem), -mAdAn önce (bevor), -(y)AnA kadar (bis), -DIkçA (je mehr), -(y)Ir -mAz (sobald).`,
    bs: `## Oblik
Glagolska osnova + **-(y)AnA kadar** bez ličnog nastavka: pişene kadar, kaynayana kadar, gelene kadar. Varijanta: **-(y)IncAyA kadar** (gelinceye kadar).

## Upotreba
Recepti: *Soğanlar pembeleşene kadar kavurun.* Drugi subjekat: *Sen gelene kadar ben yemeği hazırlarım.* Za negaciju radije **-mAdAn**: *Su kaynamadan pirinci eklemeyin.* S imenicama: *akşama kadar*.

Pregled: -ken (dok), -(y)IncA (kad), -DIğIndA (kad), -DIktAn sonra (nakon), -mAdAn önce (prije), -(y)AnA kadar (dok ne), -DIkçA (što više), -(y)Ir -mAz (čim).`,
  },
  rules: [
    ['Until // Bis // Dok ne', 'V-(y)AnA kadar', [
      ['Yağmur dinene kadar kafede oturduk.', 'We sat in the café until the rain stopped. // Wir saßen im Café, bis der Regen aufhörte. // Sjedili smo u kafiću dok kiša nije prestala.'],
    ]],
    ['Different subject // Anderes Subjekt // Drugi subjekat', 'sen gelene kadar ben …', [
      ['Çocuklar uyuyana kadar televizyonu açmayalım.', 'Let\'s not turn on the TV until the children are asleep. // Kein Fernsehen, bis die Kinder schlafen. // Ne palimo televizor dok djeca ne zaspu.'],
    ]],
    ['Negative → -mAdAn', 'kaynamadan … eklemeyin', [
      ['Fırın ısınmadan keki koymayın.', 'Don\'t put the cake in before the oven is hot. // Den Kuchen erst in den heißen Ofen. // Ne stavljajte kolač prije nego što se rerna zagrije.'],
    ]],
  ],
  mist: [
    ['Su kaynayınca kadar bekleyin.', 'Su kaynayana kadar bekleyin.', '-(y)IncA + kadar is wrong; use -(y)AnA kadar or -(y)IncAyA kadar. // Falsch kombiniert. // Pogrešna kombinacija.'],
    ['Ben gelene kadarım bekle.', 'Ben gelene kadar bekle.', 'No personal ending on the converb. // Keine Personalendung. // Bez ličnog nastavka.'],
    ['Akşam kadar çalıştım.', 'Akşama kadar çalıştım.', 'Nouns take the dative before kadar. // Dativ vor kadar. // Dativ ispred kadar.'],
  ],
  x: [
    Z('affix_exercise', 'Şeker eri___ kadar karıştırın. · Sen dön___ kadar ben burada beklerim.', ['yene :: yene,yince,yip', 'ene :: ene,ünce,üp']),
    I('sentence_transformation', 'Combine: Bekle. Hamur kabarsın. → Hamur … bekle.', 'Hamur kabarana kadar bekle.|Hamur kabarıncaya kadar bekle.'),
    M('word_matching', [['-ken', 'while // während // dok'], ['-(y)AnA kadar', 'until // bis // dok ne'], ['-DIkçA', 'the more // je mehr // što više'], ['-mAdAn önce', 'before // bevor // prije']]),
    C('correct_sentence_selection', 'Which is correct? // Welcher Satz ist korrekt? // Koja je tačna?', ['Akşama kadar çalıştık.', 'Akşam kadar çalıştık.', 'Akşamda kadar çalıştık.'], 0),
  ],
  rel: 'temporal-clauses before-after-clauses converb-ken converb-ince converb-meden converb-ir-maz',
};
