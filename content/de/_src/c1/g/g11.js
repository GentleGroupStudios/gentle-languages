const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-participial-clauses', cat: 'participles',
  title: 'Participial clauses: Den Brief in der Hand haltend, stand sie am Fenster. // Ortaç yan cümleleri: Den Brief in der Hand haltend, stand sie am Fenster. // Participske konstrukcije: Den Brief in der Hand haltend, stand sie am Fenster.',
  exp: {
    en: `Literary and journalistic German uses **participial clauses** (*Partizipialsätze*): a participle with its own objects or adverbials replaces a whole subordinate clause. They have **no subject and no finite verb**; their implied subject is the subject of the main clause.

**1. Participle I (present participle) – simultaneous, active**
*Den Brief in der Hand **haltend**, stand sie am Fenster.* = *Während sie den Brief in der Hand hielt, …*
*Laut **lachend** verließ er den Raum.*

**2. Participle II (past participle) – completed or passive**
*In Berlin **angekommen**, rief er sofort seine Mutter an.* = *Als er in Berlin angekommen war, …*
*Von der Kritik **gefeiert**, zog sich die Autorin dennoch zurück.* = *Obwohl sie von der Kritik gefeiert wurde, …*

**3. Position and punctuation**
- Usually at the beginning (Vorfeld) or after the subject; the participle stands **at the end** of the participial group: *Den Brief in der Hand haltend*.
- A comma is optional for short groups but usual for longer ones.

**4. Meaning** is inferred from context: time (*als, nachdem, während*), reason (*weil*), concession (*obwohl*), manner (*indem*). When rewriting into a subordinate clause, choose the conjunction that fits.

**5. Fixed formulas**: *genau genommen, streng genommen, offen gesagt, abgesehen davon, im Grunde genommen, zugegeben* – these also work like participial clauses.

**Typical error**: the "dangling participle": *Im Zug sitzend, fiel mir der Koffer herunter* – grammatically the suitcase was sitting in the train. The implied subject must be the main-clause subject: *Im Zug sitzend, bemerkte ich, dass …*`,
    tr: `Edebî ve gazetecilik Almancası **ortaç yan cümleleri** (*Partizipialsätze*) kullanır: Kendi nesneleri ya da zarflarıyla bir ortaç, bütün bir yan cümlenin yerini alır. **Öznesi ve çekimli fiili yoktur**; örtük öznesi ana cümlenin öznesidir.

**1. Ortaç I (şimdiki zaman ortacı) – eşzamanlı, etken**
*Den Brief in der Hand **haltend**, stand sie am Fenster.* = *Mektubu elinde tutarak pencerenin önünde duruyordu.*
*Laut **lachend** verließ er den Raum.* – Yüksek sesle gülerek odadan çıktı.

**2. Ortaç II (geçmiş zaman ortacı) – tamamlanmış ya da edilgen**
*In Berlin **angekommen**, rief er sofort seine Mutter an.* – Berlin'e varınca hemen annesini aradı.
*Von der Kritik **gefeiert**, zog sich die Autorin dennoch zurück.* – Eleştirmenlerce övülmesine rağmen yazar yine de geri çekildi.

Türkçenin *-arak, -ınca, -ken* gibi zarf-fiilleri tam olarak bu işi görür; bu yüzden mantık size tanıdık gelecektir.

**3. Konum ve noktalama**: Genellikle başta ya da özneden sonra; ortaç öbeğin **sonunda** durur. Kısa öbeklerde virgül isteğe bağlıdır.

**4. Anlam** bağlamdan çıkarılır: zaman, neden, taviz, tarz. Yan cümleye çevirirken uygun bağlacı seçin.

**5. Kalıplaşmış ifadeler**: *genau genommen, streng genommen, offen gesagt, abgesehen davon, im Grunde genommen*.

**Tipik hata**: Örtük özne ana cümlenin öznesi olmalıdır. *Im Zug sitzend, fiel mir der Koffer herunter* yanlıştır – trende oturan bavul olur.`,
    bs: `Književni i novinarski njemački koristi **participske konstrukcije** (*Partizipialsätze*): particip s vlastitim objektima ili priložnim oznakama zamjenjuje cijelu zavisnu rečenicu. **Nemaju subjekat ni lični glagolski oblik**; podrazumijevani subjekat je subjekat glavne rečenice.

**1. Particip I (particip prezenta) – istovremeno, aktivno**
*Den Brief in der Hand **haltend**, stand sie am Fenster.* – Držeći pismo u ruci, stajala je na prozoru.
*Laut **lachend** verließ er den Raum.* – Glasno se smijući, napustio je sobu.

**2. Particip II (particip perfekta) – završeno ili pasivno**
*In Berlin **angekommen**, rief er sofort seine Mutter an.* – Stigavši u Berlin, odmah je nazvao majku.
*Von der Kritik **gefeiert**, zog sich die Autorin dennoch zurück.* – Iako slavljena od kritike, autorica se ipak povukla.

Bosanski glagolski prilozi (*držeći, stigavši*) rade gotovo isto – zato će vam logika biti poznata.

**3. Položaj i interpunkcija**: obično na početku ili iza subjekta; particip stoji **na kraju** skupine. Kod kratkih skupina zarez nije obavezan.

**4. Značenje** se zaključuje iz konteksta: vrijeme, uzrok, dopuštanje, način. Pri pretvaranju u zavisnu rečenicu izaberite odgovarajući veznik.

**5. Ustaljene formule**: *genau genommen, streng genommen, offen gesagt, abgesehen davon, im Grunde genommen*.

**Tipična greška**: podrazumijevani subjekat mora biti subjekat glavne rečenice. *Im Zug sitzend, fiel mir der Koffer herunter* je pogrešno – ispada da kofer sjedi u vozu.`,
  },
  rules: [
    ['Participle I = simultaneous, active // Ortaç I = eşzamanlı, etken // Particip I = istovremeno, aktivno',
     'The action happens at the same time as the main clause; the main-clause subject performs it. // Eylem ana cümleyle aynı anda olur; ana cümlenin öznesi yapar. // Radnja se dešava istovremeno; vrši je subjekat glavne rečenice.',
     [['Leise vor sich hin summend, räumte er die Küche auf.', 'Humming quietly to himself, he tidied the kitchen. // Kendi kendine usulca mırıldanarak mutfağı topladı. // Tiho pjevušeći, pospremio je kuhinju.']]],
    ['Participle II = before or passive // Ortaç II = önce ya da edilgen // Particip II = prije ili pasivno',
     'Completed action (sein/haben verbs) or passive meaning (transitive verbs). // Tamamlanmış eylem ya da edilgen anlam. // Završena radnja ili pasivno značenje.',
     [['Zu Hause angekommen, legte sie sich sofort hin.', 'Having arrived home, she lay down at once. // Eve varınca hemen uzandı. // Stigavši kući, odmah je legla.'], ['Vom Lärm geweckt, trat er auf den Balkon.', 'Woken by the noise, he stepped onto the balcony. // Gürültüyle uyanınca balkona çıktı. // Probuđen bukom, izašao je na balkon.']]],
  ],
  mist: [
    ['Im Zug sitzend, fiel mir der Koffer herunter.', 'Im Zug sitzend, bemerkte ich, dass mein Koffer herunterfiel.', 'The participle refers to the main-clause subject. // Ortaç ana cümle öznesine gönderme yapar. // Particip se odnosi na subjekat glavne rečenice.'],
    ['Haltend den Brief in der Hand, …', 'Den Brief in der Hand haltend, …', 'The participle stands at the end of its group. // Ortaç öbeğinin sonunda durur. // Particip stoji na kraju skupine.'],
  ],
  x: [
    I('sentence_transformation', 'Partizipialsatz: Als er in Wien angekommen war, suchte er ein Hotel.', ['In Wien angekommen, suchte er ein Hotel.']),
    I('sentence_transformation', 'Nebensatz mit „während“: Die Zeitung lesend, trank sie ihren Kaffee.', ['Während sie die Zeitung las, trank sie ihren Kaffee.']),
    C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Von der Reise erschöpft, schlief er sofort ein.', 'Von der Reise erschöpft, fiel ihm das Buch aus der Hand und er schlief.', 'Erschöpft von der Reise schlafend er ein.'], 0),
    M('word_matching', [['genau genommen', 'wenn man es exakt betrachtet'], ['offen gesagt', 'ehrlich gesagt'], ['abgesehen davon', 'außerdem / davon unabhängig'], ['im Grunde genommen', 'eigentlich']]),
  ],
  rel: ['de-g-participles-as-adjectives', 'de-g-extended-participial-attributes', 'de-g-praeteritum'],
},
];
