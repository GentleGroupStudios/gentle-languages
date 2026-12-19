const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-konjunktiv-i-indirect-speech', cat: 'verbs',
  title: 'Konjunktiv I: reported speech // Konjunktiv I: dolaylı anlatım // Konjunktiv I: neupravni govor',
  exp: {
    en: `In news, academic texts and reports, German uses the **Konjunktiv I** to show that a statement is **someone else's**, not the writer's own claim. It signals neutral distance: *The researcher says the results **are** clear* → *Die Forscherin sagt, die Ergebnisse **seien** eindeutig.*

**Formation (present):** infinitive stem + **-e, -est, -e, -en, -et, -en**. In practice almost only the **3rd person singular** is distinct:
| infinitive | er/sie/es (Konj. I) | indicative |
|---|---|---|
| haben | er **habe** | hat |
| können | sie **könne** | kann |
| müssen | er **müsse** | muss |
| werden | sie **werde** | wird |
| kommen | er **komme** | kommt |
| **sein** | er **sei**, sie **seien** | ist, sind |

*sein* has full forms: ich sei, du sei(e)st, er sei, wir seien, ihr seiet, sie seien.

**Past:** habe/sei + participle: *Er sagt, er **habe** die Daten **geprüft**. Sie sagt, sie **sei** gestern **gekommen**.*
**Future:** werde + infinitive: *Sie erklärt, sie **werde** zurücktreten.*

**Replacement rule:** if the Konjunktiv I form is identical to the indicative (e.g. *sie haben*, *wir kommen*), use **Konjunktiv II**: *Die Forscher sagen, sie **hätten** keine Zeit* (not *sie haben*). *würde* + infinitive is common in speech.

**Changes in reported speech:** pronouns and time/place words shift from the speaker's perspective: *„Ich komme morgen.“* → *Er sagt, **er** komme **am nächsten Tag**.* The conjunction *dass* is optional; without *dass* the verb stays in position 2.

Questions: *ob* / W-word + Konjunktiv I: *Sie fragt, **ob** die Studie repräsentativ **sei**.* Commands: *sollen/mögen*: *Er sagt, wir **sollen** warten.*

In everyday speech people mostly use the indicative or *würde*; Konjunktiv I is mainly written.`,
    tr: `Haberlerde, akademik metinlerde ve raporlarda Almanca, bir ifadenin yazarın kendi iddiası değil **başkasının sözü** olduğunu göstermek için **Konjunktiv I** kullanır. Türkçedeki *-mış* ekine ya da *… olduğunu söyledi* yapısına benzer bir mesafe bildirir: *Die Forscherin sagt, die Ergebnisse **seien** eindeutig.* — Araştırmacı sonuçların net olduğunu söylüyor.

**Kuruluş (şimdiki zaman):** mastar kökü + **-e, -est, -e, -en, -et, -en**. Pratikte yalnızca **3. tekil şahıs** belirgin şekilde farklıdır:
| mastar | er/sie/es (Konj. I) | haber kipi |
|---|---|---|
| haben | er **habe** | hat |
| können | sie **könne** | kann |
| müssen | er **müsse** | muss |
| werden | sie **werde** | wird |
| kommen | er **komme** | kommt |
| **sein** | er **sei**, sie **seien** | ist, sind |

**Geçmiş:** habe/sei + ortaç: *Er sagt, er **habe** die Daten **geprüft**.* — Verileri incelediğini söylüyor.
**Gelecek:** werde + mastar: *Sie erklärt, sie **werde** zurücktreten.* — İstifa edeceğini açıklıyor.

**Değiştirme kuralı:** Konjunktiv I biçimi haber kipiyle aynıysa (*sie haben*, *wir kommen*) **Konjunktiv II** kullanılır: *Die Forscher sagen, sie **hätten** keine Zeit.*

**Dolaylı anlatımda değişiklikler:** zamirler ve zaman/yer sözcükleri kaydırılır: *„Ich komme morgen.“* → *Er sagt, **er** komme **am nächsten Tag**.* *dass* kullanılmazsa fiil 2. konumda kalır.

Sorular: *ob* / soru sözcüğü + Konjunktiv I. Emirler: *sollen*: *Er sagt, wir **sollen** warten.* Günlük konuşmada daha çok haber kipi veya *würde* kullanılır; Konjunktiv I esas olarak yazı dilidir.`,
    bs: `U vijestima, akademskim tekstovima i izvještajima njemački koristi **Konjunktiv I** da pokaže da tvrdnja pripada **nekom drugom**, a ne piscu. To je neutralna distanca, slično bosanskom *navodno* ili *kako je rekao*: *Die Forscherin sagt, die Ergebnisse **seien** eindeutig.* — Istraživačica kaže da su rezultati jasni.

**Tvorba (prezent):** osnova infinitiva + **-e, -est, -e, -en, -et, -en**. U praksi se razlikuje skoro samo **3. lice jednine**:
| infinitiv | er/sie/es (Konj. I) | indikativ |
|---|---|---|
| haben | er **habe** | hat |
| können | sie **könne** | kann |
| müssen | er **müsse** | muss |
| werden | sie **werde** | wird |
| kommen | er **komme** | kommt |
| **sein** | er **sei**, sie **seien** | ist, sind |

**Prošlost:** habe/sei + particip: *Er sagt, er **habe** die Daten **geprüft**.* — Kaže da je provjerio podatke.
**Budućnost:** werde + infinitiv: *Sie erklärt, sie **werde** zurücktreten.* — Izjavljuje da će podnijeti ostavku.

**Pravilo zamjene:** ako je oblik Konjunktiva I isti kao indikativ (*sie haben*, *wir kommen*), koristi se **Konjunktiv II**: *Die Forscher sagen, sie **hätten** keine Zeit.*

**Promjene u neupravnom govoru:** zamjenice i riječi za vrijeme/mjesto mijenjaju se iz perspektive govornika: *„Ich komme morgen.“* → *Er sagt, **er** komme **am nächsten Tag**.* Bez *dass* glagol ostaje na drugom mjestu.

Pitanja: *ob* / upitna riječ + Konjunktiv I. Naredbe: *sollen*: *Er sagt, wir **sollen** warten.* U svakodnevnom govoru češće se koristi indikativ ili *würde*; Konjunktiv I je prije svega pisani jezik.`,
  },
  rules: [
    ['3rd person singular: stem + -e // 3. tekil: kök + -e // 3. lice jednine: osnova + -e',
     'er habe, sie könne, es gebe, er wisse; sein → sei. // er habe, sie könne, es gebe; sein → sei. // er habe, sie könne, es gebe; sein → sei.',
     [['Der Minister sagt, es gebe keinen Grund zur Sorge.', "The minister says there is no reason for concern. // Bakan endişe için bir neden olmadığını söylüyor. // Ministar kaže da nema razloga za brigu."]]],
    ['Past: habe/sei + participle // Geçmiş: habe/sei + ortaç // Prošlost: habe/sei + particip',
     'There is only one past form in reported speech. // Dolaylı anlatımda tek bir geçmiş biçimi vardır. // U neupravnom govoru postoji samo jedan prošli oblik.',
     [['Die Autorin schreibt, sie sei 2019 nach Wien gezogen und habe dort Soziologie studiert.', "The author writes that she moved to Vienna in 2019 and studied sociology there. // Yazar 2019'da Viyana'ya taşındığını ve orada sosyoloji okuduğunu yazıyor. // Autorica piše da se 2019. preselila u Beč i tamo studirala sociologiju."]]],
    ['Identical to indicative → Konjunktiv II // Haber kipiyle aynıysa → Konjunktiv II // Isto kao indikativ → Konjunktiv II',
     'sie haben → sie hätten, sie kommen → sie kämen / sie würden kommen. // sie haben → sie hätten. // sie haben → sie hätten.',
     [['Die Studierenden sagen, sie hätten zu wenig Zeit für die Lektüre.', "The students say they have too little time for the reading. // Öğrenciler okuma için çok az zamanları olduğunu söylüyor. // Studenti kažu da imaju premalo vremena za čitanje."]]],
  ],
  mist: [
    ['Sie sagt, sie ist krank. (in a news text)', 'Sie sagt, sie sei krank.', 'Written reporting uses Konjunktiv I. // Yazılı aktarımda Konjunktiv I. // U pisanom izvještavanju Konjunktiv I.'],
    ['Die Forscher sagen, sie haben recht.', 'Die Forscher sagen, sie hätten recht.', 'Plural Konj. I = indicative → Konj. II. // Çoğul Konj. I = haber kipi → Konj. II. // Množina Konj. I = indikativ → Konj. II.'],
    ['Er sagt, ich komme morgen.', 'Er sagt, er komme am nächsten Tag.', 'Shift the pronoun and time reference. // Zamiri ve zaman ifadesini kaydırın. // Promijenite zamjenicu i vremensku odrednicu.'],
  ],
  x: [
    M('word_matching', [['er hat', 'er habe'], ['sie ist', 'sie sei'], ['es gibt', 'es gebe'], ['sie kann', 'sie könne'], ['er wird', 'er werde']]),
    I('sentence_transformation', 'Indirekte Rede: Der Professor sagt: „Die Studie ist nicht repräsentativ.“', ['Der Professor sagt, die Studie sei nicht repräsentativ.', 'Der Professor sagt, dass die Studie nicht repräsentativ sei.']),
    I('sentence_transformation', 'Indirekte Rede (Vergangenheit): Sie sagt: „Ich habe die Daten überprüft.“', ['Sie sagt, sie habe die Daten überprüft.', 'Sie sagt, dass sie die Daten überprüft habe.']),
    C('correct_sentence_selection', 'Welche Form ist in einem Zeitungstext richtig?', ['Die Forscher erklären, sie hätten neue Daten.', 'Die Forscher erklären, sie haben neue Daten.', 'Die Forscher erklären, sie habe neue Daten.'], 0),
  ],
  rel: ['de-g-konjunktiv-ii-present', 'de-g-subordinate-dass', 'de-g-indirect-questions', 'de-g-subjective-modal-verbs'],
},
];
