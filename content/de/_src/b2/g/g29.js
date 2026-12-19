const { C, Z, I, O, M, K } = require('../../h');

const t3 = (s) => `${s} // ${s} // ${s}`;

module.exports = [
{
  id: 'de-g-zustandspassiv', cat: 'passive',
  title: 'Zustandspassiv (sein + participle) vs. Vorgangspassiv (werden + participle) // Durum edilgeni (sein + ortaç) ve süreç edilgeni (werden + ortaç) // Pasiv stanja (sein + particip) i pasiv radnje (werden + particip)',
  exp: {
    en: `German has two passives:

| | form | focus | example |
|---|---|---|---|
| **Vorgangspassiv** (process) | **werden** + participle II | the action is happening | *Der Vertrag **wird** gerade **unterschrieben**.* |
| **Zustandspassiv** (state) | **sein** + participle II | the result of a completed action | *Der Vertrag **ist unterschrieben**.* |

Think: first something *wird gemacht*, afterwards it *ist gemacht*.
- *Die Tür wird geöffnet.* (someone is opening it) → *Die Tür ist geöffnet.* (it is open)
- *Die Wohnung wird vermietet.* → *Die Wohnung ist vermietet.*

**Tenses of the Zustandspassiv**
- present: *Das Formular **ist** ausgefüllt.*
- past (Präteritum): *Die Wohnung **war** bereits vermietet.*
- future/assumption: *Bis Freitag **wird** alles **erledigt sein**.*
- with modal verbs: *Der Antrag **muss** bis Montag **gestellt sein**.*

**Note**
- Only verbs whose action produces a visible result can form a Zustandspassiv (*öffnen, schließen, reparieren, unterschreiben, verletzen*), not e.g. *helfen* or *lachen*.
- Many participles in the Zustandspassiv function like adjectives: *Das Geschäft ist geschlossen. Ich bin verletzt.*
- In official language it is very frequent: *Das Rauchen ist untersagt. Der Zutritt ist nicht gestattet.*`,
    tr: `Almancada iki edilgen vardır:

- **Vorgangspassiv** (süreç): **werden** + Partizip II → eylemin kendisi: *Der Vertrag **wird** gerade **unterschrieben**.* (Sözleşme şu anda imzalanıyor.)
- **Zustandspassiv** (durum): **sein** + Partizip II → tamamlanmış eylemin sonucu: *Der Vertrag **ist unterschrieben**.* (Sözleşme imzalı.)

Önce bir şey *wird gemacht*, sonra *ist gemacht*.
- *Die Tür wird geöffnet.* (biri açıyor) → *Die Tür ist geöffnet.* (kapı açık)

**Zamanlar**
- şimdiki: *Das Formular **ist** ausgefüllt.* (Form doldurulmuş.)
- geçmiş: *Die Wohnung **war** bereits vermietet.* (Daire çoktan kiralanmıştı.)
- gelecek/tahmin: *Bis Freitag **wird** alles **erledigt sein**.*
- modal fiille: *Der Antrag **muss** bis Montag **gestellt sein**.*

**Not**
- Yalnızca görünür bir sonuç doğuran fiiller Zustandspassiv yapar (*öffnen, schließen, reparieren*), *helfen* gibi fiiller yapmaz.
- Resmî dilde çok yaygındır: *Das Rauchen ist untersagt.* (Sigara içmek yasaktır.)`,
    bs: `Njemački ima dva pasiva:

- **Vorgangspassiv** (radnja): **werden** + particip II → sama radnja: *Der Vertrag **wird** gerade **unterschrieben**.* (Ugovor se upravo potpisuje.)
- **Zustandspassiv** (stanje): **sein** + particip II → rezultat završene radnje: *Der Vertrag **ist unterschrieben**.* (Ugovor je potpisan.)

Slično bosanskom: *vrata se otvaraju* (radnja) – *vrata su otvorena* (stanje).
- *Die Tür wird geöffnet.* → *Die Tür ist geöffnet.*

**Vremena**
- prezent: *Das Formular **ist** ausgefüllt.* (Formular je popunjen.)
- prošlost: *Die Wohnung **war** bereits vermietet.* (Stan je već bio iznajmljen.)
- futur/pretpostavka: *Bis Freitag **wird** alles **erledigt sein**.*
- s modalnim glagolom: *Der Antrag **muss** bis Montag **gestellt sein**.*

**Napomena**
- Samo glagoli čija radnja daje vidljiv rezultat grade Zustandspassiv (*öffnen, schließen, reparieren*), ne npr. *helfen*.
- U službenom jeziku je vrlo čest: *Das Rauchen ist untersagt.* (Pušenje je zabranjeno.)`,
  },
  rules: [
    [t3('werden + Partizip II = Vorgang'), 'the action in progress // süreçteki eylem // radnja u toku',
     [['Die Heizung wird morgen repariert.', "The heating is being repaired tomorrow. // Kalorifer yarın tamir edilecek. // Grijanje će se sutra popravljati."]]],
    [t3('sein + Partizip II = Zustand'), 'the resulting state // ortaya çıkan durum // nastalo stanje',
     [['Die Heizung ist endlich repariert.', "The heating is finally repaired. // Kalorifer sonunda tamir edilmiş durumda. // Grijanje je napokon popravljeno."]]],
    [t3('war + Partizip II'), 'state in the past // geçmişteki durum // stanje u prošlosti',
     [['Als wir ankamen, war die Wohnung schon vermietet.', "When we arrived, the flat was already let. // Vardığımızda daire çoktan kiralanmıştı. // Kad smo stigli, stan je već bio iznajmljen."]]],
  ],
  mist: [
    ['Die Tür wird geschlossen, du kannst nicht rein. (meaning: it is closed)', 'Die Tür ist geschlossen, du kannst nicht rein.', 'A state → sein. // Durum → sein. // Stanje → sein.'],
    ['Mir ist geholfen worden. → Ich bin geholfen.', 'Mir ist geholfen worden.', 'No Zustandspassiv with helfen. // helfen ile Zustandspassiv olmaz. // Nema Zustandspassiv s helfen.'],
  ],
  x: [
    C('tense_selection', 'Sie können jetzt unterschreiben, der Vertrag ___ fertig vorbereitet.', ['ist', 'wird', 'hat'], 0),
    C('tense_selection', 'Moment bitte, Ihr Antrag ___ gerade bearbeitet.', ['wird', 'ist', 'hat'], 0),
    Z('fill_blank', 'Als ich ins Büro kam, ___ alle Fenster schon geöffnet.', [['waren', ['waren', 'wurden', 'hatten']]]),
    I('sentence_transformation', 'Zustandspassiv: Man hat die Rechnung bezahlt. → Die Rechnung …', ['Die Rechnung ist bezahlt.']),
  ],
  rel: ['de-g-passive-present', 'de-g-passive-past', 'de-g-passive-alternatives', 'de-g-participles-as-adjectives'],
},
];
