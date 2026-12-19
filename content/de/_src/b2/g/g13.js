const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-passive-alternatives', cat: 'passive',
  title: 'Alternatives to the passive: sich lassen, sein + zu, -bar // Edilgen yerine: sich lassen, sein + zu, -bar // Alternative pasivu: sich lassen, sein + zu, -bar',
  exp: {
    en: `Academic and formal German often avoids *werden*-passive + *können/müssen* and uses shorter **passive alternatives**. They all express **possibility** or **necessity** without naming the agent.

| alternative | meaning | = passive with modal |
|---|---|---|
| **sich lassen** + infinitive | can be done | *Das Ergebnis **lässt sich** leicht **überprüfen**.* = *kann überprüft werden* |
| **sein + zu** + infinitive | can **or** must be done (context!) | *Die Daten **sind** sorgfältig **zu prüfen**.* = *müssen geprüft werden* · *Das Problem **ist** leicht **zu lösen**.* = *kann gelöst werden* |
| adjective in **-bar** | can be done | *Das ist **machbar**.* = *kann gemacht werden* · *lesbar, messbar, vergleichbar* |
| adjective in **-lich** (some) | can be done | *verständlich, erhältlich, unvermeidlich* |
| **man** | someone, people | *Man misst die Temperatur stündlich.* |
| **bekommen** + participle | recipient passive (colloquial) | *Die Teilnehmer **bekommen** das Geld **erstattet**.* |

**Tips**
- *sein + zu* is common in rules, instructions and scientific texts: *Anträge **sind** bis Freitag **einzureichen**.* (separable verbs: *zu* in the middle)
- Negation with *-bar* often uses *un-*: *unvermeidbar, unlesbar*.
- *sich lassen* keeps the tense on *lassen*: *Das Ergebnis **ließ sich** nicht **wiederholen**.*`,
    tr: `Akademik ve resmî Almanca, *werden* edilgenini + *können/müssen* yapısını çoğu zaman daha kısa **edilgen alternatifleriyle** değiştirir. Hepsi eylemi yapanı söylemeden **olasılık** ya da **gereklilik** bildirir.

| alternatif | anlam | = kiplikli edilgen |
|---|---|---|
| **sich lassen** + mastar | yapılabilir | *Das Ergebnis **lässt sich** leicht **überprüfen**.* — Sonuç kolayca kontrol edilebilir. |
| **sein + zu** + mastar | yapılabilir **ya da** yapılmalı (bağlam!) | *Die Daten **sind** sorgfältig **zu prüfen**.* — Veriler dikkatle kontrol edilmeli. |
| **-bar** sıfatı | yapılabilir | *Das ist **machbar**.* — Bu yapılabilir. · *lesbar, messbar, vergleichbar* |
| bazı **-lich** sıfatları | yapılabilir | *verständlich, erhältlich* |
| **man** | biri, insanlar | *Man misst die Temperatur stündlich.* |
| **bekommen** + ortaç | alıcı edilgeni (günlük dil) | *Die Teilnehmer **bekommen** das Geld **erstattet**.* |

Türkçedeki *-ebilir / -meli* edilgen yapılarına (kontrol edilebilir, incelenmeli) karşılık gelir. *sein + zu* kurallarda ve bilimsel metinlerde yaygındır: *Anträge **sind** bis Freitag **einzureichen**.* (ayrılabilen fiillerde *zu* ortada). *sich lassen* zamanı *lassen* üzerinde taşır: *Das Ergebnis **ließ sich** nicht **wiederholen**.*`,
    bs: `Akademski i formalni njemački često izbjegava *werden*-pasiv + *können/müssen* i koristi kraće **alternative pasivu**. Sve izražavaju **mogućnost** ili **nužnost** bez navođenja vršioca.

| alternativa | značenje | = pasiv s modalnim gl. |
|---|---|---|
| **sich lassen** + infinitiv | može se uraditi | *Das Ergebnis **lässt sich** leicht **überprüfen**.* — Rezultat se lako može provjeriti. |
| **sein + zu** + infinitiv | može **ili** mora se (kontekst!) | *Die Daten **sind** sorgfältig **zu prüfen**.* — Podaci se moraju pažljivo provjeriti. |
| pridjev na **-bar** | može se uraditi | *Das ist **machbar**.* — To je izvodljivo. · *lesbar, messbar, vergleichbar* |
| neki pridjevi na **-lich** | može se uraditi | *verständlich, erhältlich* |
| **man** | neko, ljudi | *Man misst die Temperatur stündlich.* |
| **bekommen** + particip | pasiv primaoca (razgovorno) | *Die Teilnehmer **bekommen** das Geld **erstattet**.* |

Bosanski ovdje često koristi povratni pasiv (*rezultat se može provjeriti*) ili pridjeve na *-iv/-ljiv* (*provjerljiv, mjerljiv*). *sein + zu* je čest u pravilima i naučnim tekstovima: *Anträge **sind** bis Freitag **einzureichen**.* *sich lassen* nosi vrijeme na *lassen*: *Das Ergebnis **ließ sich** nicht **wiederholen**.*`,
  },
  rules: [
    ['sich lassen + infinitive // sich lassen + mastar // sich lassen + infinitiv', '= kann … werden // = kann … werden // = kann … werden',
     [['Der Effekt lässt sich nicht erklären.', "The effect cannot be explained. // Etki açıklanamıyor. // Efekat se ne može objasniti."]]],
    ['sein + zu + infinitive // sein + zu + mastar // sein + zu + infinitiv', '= kann/muss … werden // = kann/muss … werden // = kann/muss … werden',
     [['Die Schutzbrille ist immer zu tragen.', "Safety goggles must always be worn. // Koruyucu gözlük her zaman takılmalıdır. // Zaštitne naočale se moraju uvijek nositi."]]],
    ['-bar / -lich // -bar / -lich // -bar / -lich', '= kann … werden // = kann … werden // = kann … werden',
     [['Die Ergebnisse sind nicht vergleichbar.', "The results are not comparable. // Sonuçlar karşılaştırılabilir değil. // Rezultati nisu uporedivi."]]],
  ],
  mist: [
    ['Das Ergebnis lässt sich leicht überprüft.', 'Das Ergebnis lässt sich leicht überprüfen.', 'sich lassen + infinitive, not participle. // Ortaç değil mastar. // Infinitiv, ne particip.'],
    ['Die Formulare sind bis Montag auszufüllen werden.', 'Die Formulare sind bis Montag auszufüllen.', 'sein + zu already has passive meaning. // sein + zu zaten edilgen anlamlıdır. // sein + zu već ima pasivno značenje.'],
  ],
  x: [
    I('sentence_transformation', 'Formen Sie um mit „sich lassen“: Das Problem kann gelöst werden.', ['Das Problem lässt sich lösen.']),
    I('sentence_transformation', 'Formen Sie um mit „sein + zu“: Die Proben müssen kühl gelagert werden.', ['Die Proben sind kühl zu lagern.']),
    C('correct_sentence_selection', 'Ein Text, den man lesen kann, ist ___.', ['lesbar', 'lesend', 'gelesen'], 0),
    C('mc_comprehension', '„Der Fehler ist leicht zu vermeiden.“ bedeutet:', ['Der Fehler kann leicht vermieden werden.', 'Der Fehler muss vermieden werden.', 'Der Fehler wurde vermieden.'], 0),
  ],
  rel: ['de-g-passive-modal', 'de-g-passive-present', 'de-g-word-formation-adjectives'],
},
];
