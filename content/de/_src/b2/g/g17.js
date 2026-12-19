const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-causal-connectors', cat: 'connectors',
  title: 'Expressing causes: weil, da, zumal, nämlich, aufgrund, infolge // Neden bildirmek: weil, da, zumal, nämlich, aufgrund, infolge // Izražavanje uzroka: weil, da, zumal, nämlich, aufgrund, infolge',
  exp: {
    en: `At B2 you need **more than *weil***. German has causal conjunctions, adverbs and prepositions with different nuances and registers.

**1. Subordinating conjunctions (verb at the end)**
| | nuance |
|---|---|
| **weil** | neutral; answers *Warum?*; can stand alone: *– Warum? – Weil …* |
| **da** | the reason is known / less important; often at the start: ***Da** die Zeit drängt, müssen wir handeln.* |
| **zumal** | "especially since" – adds an extra, reinforcing reason: *Wir müssen handeln, **zumal** die Zeit drängt.* |

**2. Main-clause connectors**
- **denn** (position 0, no inversion): *…, **denn** die Zeit drängt.*
- **nämlich** (middle field, never position 1): *Wir müssen handeln. Die Zeit drängt **nämlich**.*
- consequence adverbs (review): *deshalb, deswegen, daher, folglich* + inversion.

**3. Prepositions – nominal style (formal, news, reports)**
| preposition | case | example |
|---|---|---|
| **wegen** | Gen (colloquially Dat) | *wegen der Hitze* |
| **aufgrund** | Gen / *aufgrund von* + Dat | *aufgrund des Starkregens* |
| **infolge** | Gen | ***Infolge** der Dürre stiegen die Preise.* (consequence of an event) |
| **dank** | Gen/Dat | *dank der Frühwarnung* (positive cause) |
| **angesichts** | Gen | *angesichts der Lage* ("in view of") |
| **aus** | Dat | ***aus** Angst, **aus** Überzeugung* (motive, no article) |
| **vor** | Dat | ***vor** Freude weinen, **vor** Kälte zittern* (involuntary reaction) |

Turning clauses into nominal style: *Weil es stark regnete, …* → ***Aufgrund** des starken Regens …*`,
    tr: `B2'de ***weil*'den fazlasına** ihtiyacınız var. Almancada farklı nüans ve üsluplara sahip neden bağlaçları, zarfları ve edatları vardır.

**1. Yan cümle bağlaçları (fiil sonda)**
- **weil** – nötr; *Warum?* sorusuna cevap verir.
- **da** – neden biliniyor / daha az önemli; çoğu zaman başta: ***Da** die Zeit drängt, müssen wir handeln.* — Zaman daraldığından harekete geçmeliyiz.
- **zumal** – "üstelik … olduğundan": *Wir müssen handeln, **zumal** die Zeit drängt.* — Harekete geçmeliyiz, hele ki zaman daralıyor.

**2. Ana cümle bağlaçları**
- **denn** (0. konum): *…, **denn** die Zeit drängt.*
- **nämlich** (orta alan, asla 1. konumda değil): *Die Zeit drängt **nämlich**.* — Çünkü zaman daralıyor.
- sonuç zarfları (tekrar): *deshalb, deswegen, daher, folglich* + devrik yapı.

**3. Edatlar – nominal üslup (resmî, haber, rapor)**
- **wegen** + Gen (günlük dilde Dat): *wegen der Hitze* — sıcak yüzünden
- **aufgrund** + Gen: *aufgrund des Starkregens* — şiddetli yağış nedeniyle
- **infolge** + Gen: ***Infolge** der Dürre stiegen die Preise.* — Kuraklığın sonucu olarak fiyatlar yükseldi.
- **dank** + Gen/Dat: *dank der Frühwarnung* — erken uyarı sayesinde (olumlu neden)
- **angesichts** + Gen: *angesichts der Lage* — durum karşısında
- **aus** + Dat: *aus Angst, aus Überzeugung* (güdü, artikelsiz)
- **vor** + Dat: *vor Freude weinen, vor Kälte zittern* (istemsiz tepki)

Yan cümleden nominal üsluba: *Weil es stark regnete, …* → ***Aufgrund** des starken Regens …*`,
    bs: `Na nivou B2 trebate **više od *weil***. Njemački ima uzročne veznike, priloge i prijedloge s različitim nijansama i registrima.

**1. Zavisni veznici (glagol na kraju)**
- **weil** – neutralno; odgovara na *Warum?*
- **da** – razlog je poznat / manje važan; često na početku: ***Da** die Zeit drängt, müssen wir handeln.* — Budući da vrijeme pritišće, moramo djelovati.
- **zumal** – "tim prije što": *Wir müssen handeln, **zumal** die Zeit drängt.* — Moramo djelovati, tim prije što vrijeme pritišće.

**2. Veznici glavnih rečenica**
- **denn** (pozicija 0): *…, **denn** die Zeit drängt.*
- **nämlich** (srednje polje, nikad na prvom mjestu): *Die Zeit drängt **nämlich**.* — Naime, vrijeme pritišće.
- posljedični prilozi (ponavljanje): *deshalb, deswegen, daher, folglich* + inverzija.

**3. Prijedlozi – nominalni stil (formalno, vijesti, izvještaji)**
- **wegen** + Gen (razgovorno Dat): *wegen der Hitze* — zbog vrućine
- **aufgrund** + Gen: *aufgrund des Starkregens* — zbog obilne kiše
- **infolge** + Gen: ***Infolge** der Dürre stiegen die Preise.* — Uslijed suše cijene su porasle.
- **dank** + Gen/Dat: *dank der Frühwarnung* — zahvaljujući ranom upozorenju (pozitivan uzrok)
- **angesichts** + Gen: *angesichts der Lage* — s obzirom na situaciju
- **aus** + Dat: *aus Angst, aus Überzeugung* (motiv, bez člana) — iz straha
- **vor** + Dat: *vor Freude weinen, vor Kälte zittern* (nehotična reakcija) — plakati od radosti

Iz rečenice u nominalni stil: *Weil es stark regnete, …* → ***Aufgrund** des starken Regens …*`,
  },
  rules: [
    ['weil / da / zumal // weil / da / zumal // weil / da / zumal', 'subordinate clause, verb at the end // yan cümle, fiil sonda // zavisna rečenica, glagol na kraju',
     [['Wir sollten das Auto stehen lassen, zumal der Bus direkt vor der Tür hält.', "We should leave the car, especially since the bus stops right outside the door. // Arabayı bırakmalıyız, hele ki otobüs kapının önünde duruyor. // Trebali bismo ostaviti auto, tim prije što autobus staje ispred vrata."]]],
    ['denn (0) / nämlich (middle field) // denn (0) / nämlich (orta alan) // denn (0) / nämlich (srednje polje)', 'main clause // ana cümle // glavna rečenica',
     [['Ich fahre lieber Zug. Das ist nämlich entspannter.', "I prefer to take the train. It's more relaxing, you see. // Trenle gitmeyi tercih ederim. Çünkü daha rahat. // Radije idem vozom. Naime, to je opuštenije."]]],
    ['aufgrund / infolge / dank / angesichts + Gen // aufgrund / infolge / dank / angesichts + Gen // aufgrund / infolge / dank / angesichts + Gen', 'nominal style // nominal üslup // nominalni stil',
     [['Infolge der Überschwemmungen mussten viele Menschen ihre Häuser verlassen.', "As a result of the floods, many people had to leave their homes. // Sellerin sonucunda birçok insan evlerini terk etmek zorunda kaldı. // Uslijed poplava mnogi ljudi su morali napustiti svoje kuće."]]],
  ],
  mist: [
    ['Nämlich die Zeit drängt.', 'Die Zeit drängt nämlich.', 'nämlich never in position 1. // nämlich asla 1. konumda değil. // nämlich nikad na prvom mjestu.'],
    ['Wegen es regnet, bleiben wir zu Hause.', 'Weil es regnet, bleiben wir zu Hause.', 'wegen is a preposition, weil a conjunction. // wegen edat, weil bağlaç. // wegen je prijedlog, weil veznik.'],
    ['Dank der Dürre gab es weniger Ernte.', 'Infolge der Dürre gab es eine schlechtere Ernte.', 'dank only for positive causes. // dank sadece olumlu nedenler için. // dank samo za pozitivne uzroke.'],
  ],
  x: [
    I('sentence_transformation', 'Nominalstil mit „aufgrund“: Weil es stark geregnet hatte, wurde die Straße gesperrt.', ['Aufgrund des starken Regens wurde die Straße gesperrt.']),
    I('sentence_transformation', 'Mit „nämlich“: Wir müssen jetzt handeln, denn die Zeit drängt.', ['Wir müssen jetzt handeln. Die Zeit drängt nämlich.']),
    C('correct_sentence_selection', 'Welche Präposition passt? „___ der schnellen Hilfe gab es keine Verletzten.“', ['Dank', 'Infolge', 'Trotz'], 0),
    Z('fill_blank', 'Sie zitterte ___ Kälte.', [['vor', ['vor', 'aus', 'wegen']]]),
  ],
  rel: ['de-g-subordinate-weil', 'de-g-genitive-prepositions', 'de-g-consecutive-clauses', 'de-g-nominalization'],
},
];
