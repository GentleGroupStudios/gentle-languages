const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-passive-modal', cat: 'verbs',
  title: 'Passive with modal verbs: muss geprüft werden // Kiplik fiillerle edilgen: muss geprüft werden // Pasiv s modalnim glagolima: muss geprüft werden',
  exp: {
    en: `When a modal verb is combined with the passive, the modal verb is conjugated and the **passive infinitive** (participle + **werden**) goes to the end:

*Das Problem **muss** schnell **gelöst werden**.* — The problem must be solved quickly.

| tense | structure | example |
|---|---|---|
| present | modal + participle + werden | *Der Antrag **kann** online **gestellt werden**.* |
| Präteritum | modal (past) + participle + werden | *Die Wahl **musste** **wiederholt werden**.* |
| Perfekt | hat + participle + werden + modal (inf.) | *Die Reform **hat** nicht **umgesetzt werden können**.* |
| Konj. II present | könnte/müsste/sollte + participle + werden | *Das **sollte** **geprüft werden**.* |
| **Konj. II past** | hätte + participle + werden + modal (inf.) | *Das **hätte** früher **entschieden werden müssen**.* |

The Konjunktiv II past is very frequent in criticism of past decisions: *Der Unfall **hätte verhindert werden können**.* — The accident could have been prevented.

**Subordinate clauses:** in the present the modal verb goes to the end: *…, dass das Gesetz geändert werden **muss**.* With a double infinitive (Perfekt, Konj. II past) the auxiliary comes **before** the verb group: *…, dass das Problem früher **hätte** erkannt werden **müssen**.*

The agent, if mentioned, follows **von** (people/institutions) or **durch** (means): *Der Entwurf muss **vom** Parlament beschlossen werden.*`,
    tr: `Kiplik fiil edilgen çatıyla birleşince kiplik fiil çekimlenir, **edilgen mastar** (ortaç + **werden**) cümle sonuna gider:

*Das Problem **muss** schnell **gelöst werden**.* — Sorun hızla çözülmeli.

| zaman | yapı | örnek |
|---|---|---|
| şimdiki | kiplik + ortaç + werden | *Der Antrag **kann** online **gestellt werden**.* — Başvuru çevrimiçi yapılabilir. |
| Präteritum | kiplik (geçmiş) + ortaç + werden | *Die Wahl **musste** **wiederholt werden**.* — Seçimin tekrarlanması gerekti. |
| Perfekt | hat + ortaç + werden + kiplik (mastar) | *Die Reform **hat** nicht **umgesetzt werden können**.* — Reform hayata geçirilemedi. |
| Konj. II şimdiki | könnte/müsste/sollte + ortaç + werden | *Das **sollte** **geprüft werden**.* — Bu incelenmeli. |
| **Konj. II geçmiş** | hätte + ortaç + werden + kiplik | *Das **hätte** früher **entschieden werden müssen**.* — Buna daha önce karar verilmesi gerekirdi. |

Türkçede bu anlamlar ekle verilir (*çözülmeli, önlenebilirdi*); Almancada ise üç fiil yan yana dizilir. Konjunktiv II geçmiş, geçmiş kararları eleştirmede çok sık kullanılır: *Der Unfall **hätte verhindert werden können**.* — Kaza önlenebilirdi.

**Yan cümleler:** şimdiki zamanda kiplik fiil sona gider: *…, dass das Gesetz geändert werden **muss**.* Çift mastarda yardımcı fiil fiil grubunun **önüne** geçer: *…, dass das Problem früher **hätte** erkannt werden **müssen**.*

Eylemi yapan belirtilirse **von** (kişi/kurum) ya da **durch** (araç) ile gelir.`,
    bs: `Kad se modalni glagol kombinuje s pasivom, modalni glagol se konjugira, a **pasivni infinitiv** (particip + **werden**) ide na kraj:

*Das Problem **muss** schnell **gelöst werden**.* — Problem se mora brzo riješiti.

| vrijeme | struktura | primjer |
|---|---|---|
| prezent | modalni + particip + werden | *Der Antrag **kann** online **gestellt werden**.* — Zahtjev se može podnijeti online. |
| Präteritum | modalni (prošlo) + particip + werden | *Die Wahl **musste** **wiederholt werden**.* — Izbori su morali biti ponovljeni. |
| Perfekt | hat + particip + werden + modalni (inf.) | *Die Reform **hat** nicht **umgesetzt werden können**.* — Reforma nije mogla biti provedena. |
| Konj. II prezent | könnte/müsste/sollte + particip + werden | *Das **sollte** **geprüft werden**.* — To bi trebalo provjeriti. |
| **Konj. II prošli** | hätte + particip + werden + modalni | *Das **hätte** früher **entschieden werden müssen**.* — O tome je trebalo ranije odlučiti. |

Bosanski ovdje često koristi *se*-konstrukciju (*problem se mora riješiti*, *nesreća se mogla spriječiti*). Konjunktiv II prošli vrlo je čest u kritici prošlih odluka: *Der Unfall **hätte verhindert werden können**.*

**Zavisne rečenice:** u prezentu modalni glagol ide na kraj: *…, dass das Gesetz geändert werden **muss**.* Kod dvostrukog infinitiva pomoćni glagol stoji **ispred** glagolske grupe: *…, dass das Problem früher **hätte** erkannt werden **müssen**.*

Vršilac radnje, ako se navodi, dolazi s **von** (osobe/institucije) ili **durch** (sredstvo).`,
  },
  rules: [
    ['Present/Präteritum: modal + participle + werden // Şimdiki/Präteritum: kiplik + ortaç + werden // Prezent/Präteritum: modalni + particip + werden',
     'werden stays in the infinitive at the very end. // werden en sonda mastar hâlinde kalır. // werden ostaje u infinitivu na samom kraju.',
     [['Die Brücke musste wegen Schäden gesperrt werden.', "The bridge had to be closed because of damage. // Köprünün hasar nedeniyle kapatılması gerekti. // Most je zbog oštećenja morao biti zatvoren."]]],
    ['Konj. II past: hätte + participle + werden + modal // Konj. II geçmiş: hätte + ortaç + werden + kiplik // Konj. II prošli: hätte + particip + werden + modalni',
     'For missed chances and criticism. // Kaçırılmış fırsatlar ve eleştiri için. // Za propuštene prilike i kritiku.',
     [['Die Bürger hätten früher informiert werden müssen.', "The citizens should have been informed earlier. // Vatandaşların daha önce bilgilendirilmesi gerekirdi. // Građani su morali biti ranije obaviješteni."]]],
    ['Subordinate clause // Yan cümle // Zavisna rečenica',
     'Present: modal at the end. Double infinitive: hätte/hat before the verb group. // Şimdiki: kiplik sonda. Çift mastar: hätte/hat fiil grubunun önünde. // Prezent: modalni na kraju. Dvostruki infinitiv: hätte/hat ispred glagolske grupe.',
     [['Viele finden, dass die Steuer gesenkt werden sollte.', "Many think the tax should be lowered. // Birçokları verginin düşürülmesi gerektiğini düşünüyor. // Mnogi smatraju da bi porez trebalo smanjiti."]]],
  ],
  mist: [
    ['Das Problem muss gelöst werden müssen.', 'Das Problem muss gelöst werden.', 'Only one modal. // Yalnızca bir kiplik fiil. // Samo jedan modalni glagol.'],
    ['Das hätte früher entschieden müssen werden.', 'Das hätte früher entschieden werden müssen.', 'Order: participle – werden – modal. // Sıra: ortaç – werden – kiplik. // Redoslijed: particip – werden – modalni.'],
    ['Das Gesetz muss vom Parlament beschließen werden.', 'Das Gesetz muss vom Parlament beschlossen werden.', 'Passive needs the participle. // Edilgen ortaç ister. // Pasiv traži particip.'],
  ],
  x: [
    I('sentence_transformation', 'Passiv mit Modalverb: Man muss das Gesetz ändern.', ['Das Gesetz muss geändert werden.']),
    I('sentence_transformation', 'Kritik (Konj. II Vergangenheit): Man hätte die Bürger fragen sollen. → Die Bürger …', ['Die Bürger hätten gefragt werden sollen.']),
    O('word_ordering', 'Bilden Sie den Satz.', 'Die Entscheidung || hätte || früher || getroffen || werden || müssen.'),
    C('correct_sentence_selection', 'Welcher Nebensatz ist korrekt?', ['…, dass die Kosten gesenkt werden müssen.', '…, dass die Kosten müssen gesenkt werden.', '…, dass die Kosten gesenkt müssen werden.'], 0),
  ],
  rel: ['de-g-passive-present', 'de-g-passive-past', 'de-g-modal-verbs', 'de-g-modal-verbs-perfect', 'de-g-passive-alternatives'],
},
];
