const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-converb-erek', level: 'B1', cat: 'converbs',
  t: 'Manner with -(y)ArAk: koşarak geldi, gülerek anlattı // Art und Weise mit -(y)ArAk // Način s -(y)ArAk', tr: '-(y)arak zarf-fiili',
  e: {
    en: `## -(y)ArAk: "by …ing, …ing" (how something is done)

**-(y)ArAk** (*-arak, -erek*; after a vowel *-yarak, -yerek*) describes **how** the main action is done or **by what means**. The two actions happen **at the same time** (or the first is the method for the second).

| example | meaning |
|---|---|
| Koş**arak** geldi. | He came running. |
| Gül**erek** anlattı. | She told it laughing. |
| Otobüse bin**erek** değil, yürü**yerek** gidiyorum. | I go not by bus but on foot. |
| Para biriktir**erek** araba aldı. | He bought a car by saving money. |
| Müzik dinle**yerek** çalışıyorum. | I work while listening to music. |

### -(y)ArAk vs. -(y)Ip vs. -ken
- **-(y)Ip** – one action **after** the other: *Kalkıp gitti.* (got up and left)
- **-(y)ArAk** – **how / by means of**: *Ağlayarak gitti.* (left crying)
- **-ken** – background situation **while**: *Ben ders çalışırken o uyuyordu.* (different subjects possible)
-(y)ArAk usually has the same subject as the main verb.

### Useful fixed expressions
*severek* (gladly, with love), *isteyerek* (willingly), *bilerek* (on purpose), *bilmeyerek* (unknowingly), *yavaş yavaş* / *koşa koşa* (doubled forms: *running all the way*), *-mAk suretiyle* (formal: by …ing).
In recipes and instructions: *Karıştırarak pişirin.* – Cook while stirring.

### Negation
*-mAyArAk* is rare; use **-mAdAn** (without): *Bakmadan geçti.* – He passed without looking.`,
    de: `## -(y)ArAk: „…end, indem“ (Art und Weise)

**-(y)ArAk** (-arak, -erek; nach Vokal -yarak) beschreibt, **wie** oder **womit** die Haupthandlung geschieht, gleichzeitig mit ihr.

*Koşarak geldi.* – Er kam gerannt. *Gülerek anlattı.* – Sie erzählte lachend. *Yürüyerek gidiyorum.* – Ich gehe zu Fuß. *Para biriktirerek araba aldı.* – Er kaufte ein Auto, indem er sparte.

**-(y)Ip** = nacheinander (*Kalkıp gitti*), **-(y)ArAk** = wie (*Ağlayarak gitti*), **-ken** = während (verschiedene Subjekte möglich).

**Wendungen:** severek (gern), isteyerek (freiwillig), bilerek (absichtlich), koşa koşa (im Laufschritt). In Rezepten: *Karıştırarak pişirin.*

Verneinung meist mit **-mAdAn**: *Bakmadan geçti.*`,
    bs: `## -(y)ArAk: „…ći, tako što“ (način)

**-(y)ArAk** (-arak, -erek; iza vokala -yarak) opisuje **kako** ili **čime** se radi glavna radnja, istovremeno s njom.

*Koşarak geldi.* – Došao je trčeći. *Gülerek anlattı.* – Ispričala je smijući se. *Yürüyerek gidiyorum.* – Idem pješke. *Para biriktirerek araba aldı.* – Kupio je auto štedeći novac.

**-(y)Ip** = jedno za drugim (*Kalkıp gitti*), **-(y)ArAk** = kako (*Ağlayarak gitti*), **-ken** = dok (mogući različiti subjekti).

**Izrazi:** severek (rado), isteyerek (svojevoljno), bilerek (namjerno), koşa koşa (trčećim korakom). U receptima: *Karıştırarak pişirin.*

Negacija obično s **-mAdAn**: *Bakmadan geçti.*`,
  },
  rules: [
    ['-(y)ArAk: how / by means of // wie / womit // kako / čime', 'koşarak, gülerek, yürüyerek, biriktirerek', [
      ['Merdivenlerden koşarak indi.', 'He ran down the stairs. // Er rannte die Treppe hinunter. // Strčao je niz stepenice.'],
      ['Türkçeyi dizi izleyerek öğrendim.', 'I learnt Turkish by watching series. // Ich lernte Türkisch, indem ich Serien schaute. // Turski sam naučio gledajući serije.'],
    ]],
    ['Fixed adverbs // Feste Adverbien // Ustaljeni prilozi', 'severek, bilerek, isteyerek', [
      ['Bunu bilerek yapmadım, özür dilerim.', 'I didn\'t do it on purpose, sorry. // Ich habe es nicht absichtlich getan, Entschuldigung. // Nisam to namjerno uradio, izvini.'],
    ]],
  ],
  mist: [
    ['Koşaraktım geldim.', 'Koşarak geldim.', 'No person on -(y)ArAk. // Keine Person am -(y)ArAk. // Bez lica na -(y)ArAk.'],
    ['Yürüarak', 'Yürüyerek', '-y- after a vowel; front harmony after ü. // -y- nach Vokal. // -y- iza vokala.'],
  ],
  x: [
    Z('affix_exercise', 'Koş___ geldi. · Gül___ anlattı. · Yürü___ gidiyorum.', ['arak :: arak,up,ınca', 'erek :: erek,arak,üp', 'yerek :: yerek,yarak,yüp']),
    C('correct_sentence_selection', 'She left crying. // Sie ging weinend. // Otišla je plačući.', ['Ağlayarak gitti.', 'Ağlayıp gitti ağladı.', 'Ağlarken gittiyerek.'], 0),
    I('sentence_transformation', 'Combine (manner): Para biriktirdi. Böyle araba aldı. → … // Verbinde. // Spoji.', 'Para biriktirerek araba aldı.'),
    M('word_matching', [['severek', 'gladly // gern // rado'], ['bilerek', 'on purpose // absichtlich // namjerno'], ['koşarak', 'running // rennend // trčeći'], ['yürüyerek', 'on foot // zu Fuß // pješke']]),
  ],
  rel: 'converb-ip converb-ken converb-meden',
};
