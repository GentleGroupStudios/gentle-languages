const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-reported-speech-advanced', level: 'B2', cat: 'clauses',
  t: 'Reported speech in depth: -DIğInI / -(y)AcAğInI söyledi, -(y)Ip -mAdIğInI sordu, -mAsInI istedi // Indirekte Rede vertieft // Neupravni govor detaljno', tr: 'dolaylı anlatım',
  e: {
    en: `## Reporting what someone said, asked or demanded

Turkish reports speech with a **nominalised clause** (object, so in the accusative) + a **verb of saying**. There is **no backshift**: the tense of the original is kept.

| original | reported |
|---|---|
| "Proje bitti." | Proje**nin** bit**tiğini** söyledi. |
| "Proje bitecek." | Proje**nin** bit**eceğini** söyledi. |
| "Proje bitti mi?" | Proje**nin** bit**ip** bit**mediğini** sordu. |
| "Proje ne zaman bitecek?" | Proje**nin** **ne zaman** bit**eceğini** sordu. |
| "Projeyi bitirin!" | Projeyi bitir**memizi** istedi / söyledi. |
| "Projeyi bitirmeyin!" | Projeyi bitir**me**me**mizi** söyledi. (= bitirmememizi) |

### Verbs of saying – choose carefully
- neutral: **söyledi, belirtti, açıkladı, bildirdi, aktardı, duyurdu**
- with emphasis: **vurguladı, altını çizdi**
- uncertain / disputed: **iddia etti, öne sürdü** (the reporter does not vouch for it)
- negative: **yalanladı** (denied), **reddetti** (rejected)
- questions: **sordu, merak etti, soru yöneltti**
- orders and requests: **istedi, rica etti, talep etti, emretti, çağrıda bulundu, uyardı**

### Subject in the genitive
If the clause has its own subject, it takes the genitive: *Bakan **vergilerin** artmayacağını söyledi.* If the subject is the same as the speaker's, it is dropped and the possessive ending shows the person: *Bakan istifa **edeceğini** söyledi* (that he himself would resign).

### Formal news: passive reporting
*Kazada kimsenin yaralanmadığı **bildirildi**.* – It was reported that nobody was injured. *… olduğu **iddia edildi / öne sürüldü**.* – It was alleged that …

### Speech: direct quote + diye / dedi ki
*"Geliyor musun?" **diye** sordu.* · *Ahmet **dedi ki** yarın gelemeyecekmiş.* In speech the reported part often ends in **-mIş** (hearsay).`,
    de: `## Wiedergeben, was jemand gesagt, gefragt oder gefordert hat

Nominalisierter Satz (im Akkusativ) + Verb des Sagens. **Keine Zeitverschiebung**, kein Konjunktiv wie im Deutschen.

- Aussage: *Projenin bittiğini / biteceğini söyledi.*
- Ja/Nein-Frage: *Projenin bitip bitmediğini sordu.* (ob …)
- W-Frage: *Projenin ne zaman biteceğini sordu.*
- Aufforderung: *Projeyi bitirmemizi istedi / söyledi.*
- Eigenes Subjekt im Genitiv: *Bakan vergilerin artmayacağını söyledi.*
- Wahl des Verbs: neutral *söyledi, belirtti, açıkladı, bildirdi*; betont *vurguladı*; unbestätigt *iddia etti, öne sürdü*; *yalanladı* (dementierte); Bitten *istedi, rica etti, talep etti, emretti, uyardı*.
- Nachrichten: *… olduğu bildirildi / iddia edildi.*
- Gesprochen: *"Geliyor musun?" diye sordu.* · *Ahmet dedi ki yarın gelemeyecekmiş.*`,
    bs: `## Prenošenje onoga što je neko rekao, pitao ili tražio

Imenička klauza (u akuzativu) + glagol govorenja. **Nema slaganja vremena**: vrijeme originala se zadržava.

- Izjava: *Projenin bittiğini / biteceğini söyledi.*
- Da/ne pitanje: *Projenin bitip bitmediğini sordu.* (da li …)
- Pitanje s upitnom riječi: *Projenin ne zaman biteceğini sordu.*
- Molba/naredba: *Projeyi bitirmemizi istedi / söyledi.*
- Poseban subjekt u genitivu: *Bakan vergilerin artmayacağını söyledi.*
- Izbor glagola: neutralno *söyledi, belirtti, açıkladı, bildirdi*; naglašeno *vurguladı*; nepotvrđeno *iddia etti, öne sürdü*; *yalanladı* (demantovao); molbe *istedi, rica etti, talep etti, emretti, uyardı*.
- Vijesti: *… olduğu bildirildi / iddia edildi.*
- U govoru: *"Geliyor musun?" diye sordu.* · *Ahmet dedi ki yarın gelemeyecekmiş.*`,
  },
  rules: [
    ['Statements: -DIğInI / -(y)AcAğInI + verb of saying // Aussagen // Izjave', '-DIğInI söyledi · -(y)AcAğInI açıkladı', [
      ['Şirket, zararın beklenenden az olduğunu açıkladı.', 'The company announced that the loss was smaller than expected. // Die Firma gab bekannt, dass der Verlust geringer sei als erwartet. // Kompanija je saopćila da je gubitak manji od očekivanog.'],
      ['Başkan, gelecek yıl aday olmayacağını söyledi.', 'The mayor said he would not run next year. // Der Bürgermeister sagte, er werde nächstes Jahr nicht kandidieren. // Gradonačelnik je rekao da se iduće godine neće kandidovati.'],
    ]],
    ['Questions: -(y)Ip -mAdIğInI / question word + -DIğInI // Fragen // Pitanja', '-(y)Ip -mAdIğInI sordu · ne zaman -(y)AcAğInI sordu', [
      ['Kasiyer, poşet isteyip istemediğimi sordu.', 'The cashier asked whether I wanted a bag. // Die Kassiererin fragte, ob ich eine Tüte möchte. // Kasirka me pitala želim li kesu.'],
    ]],
    ['Requests and orders: -mAsInI istedi / söyledi / rica etti // Bitten, Befehle // Molbe, naredbe', '-mAsInI istedi · -mAmAsInI söyledi', [
      ['Doktor, bir hafta spor yapmamamı söyledi.', 'The doctor told me not to do sport for a week. // Der Arzt sagte, ich solle eine Woche keinen Sport machen. // Doktor mi je rekao da sedmicu ne vježbam.'],
    ]],
    ['News style: -DIğI bildirildi / iddia edildi // Nachrichtenstil // Stil vijesti', '-DIğI bildirildi · -DIğI öne sürüldü', [
      ['Yangının bir elektrik arızasından çıktığı bildirildi.', 'It was reported that the fire was caused by an electrical fault. // Es wurde gemeldet, das Feuer sei durch einen Elektrodefekt entstanden. // Javljeno je da je požar izazvao električni kvar.'],
    ]],
  ],
  mist: [
    ['Bakan vergiler artmayacağını söyledi.', 'Bakan vergilerin artmayacağını söyledi.', 'The subject of the clause needs the genitive. // Subjekt des Nebensatzes im Genitiv. // Subjekt klauze treba genitiv.'],
    ['Gelip gelmeyeceğimi söyledi. (for a question)', 'Gelip gelmeyeceğimi sordu.', 'Yes/no questions are reported with sordu, not söyledi. // Fragen mit sordu. // Pitanja sa sordu.'],
    ['Gelmemi sordu.', 'Gelmemi istedi.', '-mAsInI goes with istemek/söylemek (request), not sormak. // -mAsInI mit istemek. // -mAsInI ide uz istemek.'],
    ['Yorgun olduğunu söyledi. (meant: "He said he had been tired")', 'Yorgun olduğunu söyledi.', 'No backshift: -DIğI covers both present and past; add a time word if needed (o gün yorgun olduğunu). // Keine Zeitverschiebung. // Nema slaganja vremena.'],
  ],
  x: [
    C('correct_sentence_selection', 'Which reports "Toplantı iptal edildi mi?" correctly? // Welche Wiedergabe ist korrekt? // Koje prenošenje je tačno?', ['Toplantının iptal edilip edilmediğini sordu.', 'Toplantının iptal edildiğini istedi.', 'Toplantı iptal edilmesini sordu.'], 0),
    Z('affix_exercise', 'Müdür rapor___ hazır ol___ sordu. · Bize erken gel___ söyledi.', ['un :: un,u,a', 'up olmadığını :: up olmadığını,duğunu,masını', 'memizi :: memizi,diğimizi,eceğimizi']),
    I('sentence_transformation', 'Report: Ayşe: "Yarın İzmir\'e gideceğim." → Ayşe … // Indirekt. // Neupravno.', 'Ayşe yarın İzmir\'e gideceğini söyledi.|Ayşe, yarın İzmir\'e gideceğini söyledi.'),
    M('word_matching', [['iddia etti', 'claimed (unconfirmed) // behauptete // tvrdio je'], ['yalanladı', 'denied // dementierte // demantovao je'], ['vurguladı', 'stressed // betonte // naglasio je'], ['talep etti', 'demanded // forderte // zahtijevao je']]),
  ],
  rel: 'noun-clauses-dik nominal-clauses-mesi mis-reporting indirect-questions',
};
