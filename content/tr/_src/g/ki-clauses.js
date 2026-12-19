const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-ki-clauses', level: 'B2', cat: 'conjunctions',
  t: 'ki-clauses: Biliyorum ki…, öyle … ki, purpose ki, yeter ki // ki-Sätze // Rečenice s ki', tr: 'ki bağlacı',
  e: {
    en: `## The conjunction ki

Normally Turkish puts the subordinate clause **first** (*Haklı olduğunu biliyorum*). With **ki** (from Persian) the main clause comes first and a **finite** clause follows – like English "that".

### 1. Verb of knowing, saying, hoping + ki
| with ki | without ki |
|---|---|
| Biliyorum **ki** haklısın. | Haklı olduğunu biliyorum. |
| Görüyorum **ki** yorgunsun. | Yorgun olduğunu görüyorum. |
| Umarım **ki** gelirsin. | Umarım gelirsin. |
| Duydum **ki** taşınıyormuşsun. | Taşındığını duydum. |
Fixed openers: *Görünen o ki…, Anlaşılan o ki…, Gerçek şu ki…, Sorun şu ki…*
Effect: emphasis, a rhetorical or emotional tone.

### 2. Result: öyle / o kadar / öylesine … ki
*O kadar yorgundum **ki** hemen uyudum.* · *Öyle güzel konuştu ki herkes ağladı.* · *…, öyle ki …* (so much so that).

### 3. Purpose: imperative / request + ki + optative / -sIn
*Kapıyı kapat **ki** soğuk girmesin.* · *Erken çıkalım ki trafiğe kalmayalım.*

### 4. yeter ki (as long as)
*Ne istersen yaparım, **yeter ki** üzülme.*

### 5. Sentence-final ki (spoken emphasis)
*Bilmiyorum ki!* (But I don't know!) · *Ne diyeyim ki?*

### Spelling
*ki* is written **separately** and is never stressed. Written together (fixed words): *hâlbuki, oysaki* (whereas), *mademki* (since), *sanki* (as if), *meğerki*.
Don't confuse with suffix **-ki** (*evdeki, benimki*) or the particle **de/da**.`,
    de: `## Die Konjunktion ki

Mit **ki** (aus dem Persischen) kommt der Hauptsatz zuerst, danach ein vollständiger Satz – wie „dass“.
1. **Wissen/Sagen/Hoffen + ki**: *Biliyorum ki haklısın* (= Haklı olduğunu biliyorum). *Görünen o ki…, Anlaşılan o ki…, Gerçek şu ki…* – betont, rhetorisch.
2. **Folge**: *O kadar yorgundum ki hemen uyudum.* · *…, öyle ki …*
3. **Zweck**: Imperativ + ki + Optativ: *Kapıyı kapat ki soğuk girmesin.*
4. **yeter ki** (Hauptsache): *Gel, yeter ki geç kalma.*
5. **ki am Satzende** (betont): *Bilmiyorum ki!*
Schreibung: *ki* getrennt; zusammen: *hâlbuki, oysaki, mademki, sanki*. Nicht verwechseln mit Suffix *-ki* (*evdeki*).`,
    bs: `## Veznik ki

S **ki** (iz perzijskog) glavna rečenica dolazi prva, a zatim potpuna rečenica – kao „da“.
1. **Znati/reći/nadati se + ki**: *Biliyorum ki haklısın* (= Haklı olduğunu biliyorum). *Görünen o ki…, Anlaşılan o ki…, Gerçek şu ki…* – naglašeno, retorički.
2. **Posljedica**: *O kadar yorgundum ki hemen uyudum.* · *…, öyle ki …*
3. **Svrha**: imperativ + ki + optativ: *Kapıyı kapat ki soğuk girmesin.*
4. **yeter ki** (samo da): *Gel, yeter ki geç kalma.*
5. **ki na kraju** (naglasak): *Bilmiyorum ki!*
Pravopis: *ki* odvojeno; spojeno: *hâlbuki, oysaki, mademki, sanki*. Ne miješati sa sufiksom *-ki* (*evdeki*).`,
  },
  rules: [
    ['Main clause + ki + clause // Hauptsatz + ki + Satz // Glavna rečenica + ki + rečenica', 'Biliyorum ki … · Görünen o ki …', [
      ['Gerçek şu ki hepimiz biraz yorgunuz.', 'The truth is that we\'re all a bit tired. // Die Wahrheit ist, wir sind alle müde. // Istina je da smo svi pomalo umorni.'],
    ]],
    ['Result: o kadar … ki // Folge // Posljedica', 'o kadar güzeldi ki …', [
      ['Manzara öyle güzeldi ki saatlerce oturduk.', 'The view was so beautiful that we sat for hours. // Die Aussicht war so schön, dass wir stundenlang saßen. // Pogled je bio toliko lijep da smo satima sjedili.'],
    ]],
    ['Purpose and condition // Zweck und Bedingung // Svrha i uslov', '… ki + optative · yeter ki', [
      ['Not al ki unutmayasın.', 'Take notes so you don\'t forget. // Mach Notizen, damit du nicht vergisst. // Zapiši da ne zaboraviš.'],
    ]],
  ],
  mist: [
    ['Biliyorum ki haklı olduğunu.', 'Biliyorum ki haklısın. / Haklı olduğunu biliyorum.', 'After ki use a finite verb, not -DIğI. // Nach ki ein finites Verb. // Iza ki lični glagolski oblik.'],
    ['Halbu ki / Oysa ki', 'hâlbuki / oysaki', 'Written as one word. // Zusammengeschrieben. // Piše se spojeno.'],
    ['O kadar yorgundum ki uyumak.', 'O kadar yorgundum ki hemen uyudum.', 'The result clause needs a finite verb. // Folgesatz mit finitem Verb. // Posljedična rečenica s ličnim oblikom.'],
  ],
  x: [
    I('sentence_transformation', 'With ki: Çok çalıştığını görüyorum. → Görüyorum ki … // Mit ki. // S ki.', 'Görüyorum ki çok çalışıyorsun.'),
    Z('fill_blank', 'O kadar güldük ___ gözümüzden yaş geldi. · Gel, ___ ki geç kalma.', ['ki :: ki,de,mi', 'yeter :: yeter,oysa,öyle']),
    C('correct_sentence_selection', 'Which spelling is correct? // Welche Schreibung ist richtig? // Koji pravopis je tačan?', ['Oysaki çok çalışmıştı.', 'Oysa ki çok çalışmıştı.', 'Oysa-ki çok çalışmıştı.'], 0),
    M('word_matching', [['Biliyorum ki …', 'I know that … // ich weiß, dass … // znam da …'], ['o kadar … ki', 'so … that // so …, dass // toliko … da'], ['… ki + -sIn', 'so that // damit // da (svrha)'], ['yeter ki', 'as long as // Hauptsache // samo da']]),
  ],
  rel: 'ki-conjunction suffix-ki optative conjunctions-basic discourse-connectors',
};
