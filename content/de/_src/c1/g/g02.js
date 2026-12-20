const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-indirect-speech-advanced', cat: 'verbs',
  title: 'Reported speech at C1: all tenses, questions, requests // C1 düzeyinde dolaylı anlatım: tüm zamanlar, sorular, ricalar // Indirektni govor na C1: sva vremena, pitanja, zahtjevi',
  exp: {
    en: `At B2 you met Konjunktiv I in the present (*er sagt, er **sei** krank*). Academic and journalistic texts need the full system.

**1. Time relative to the moment of speaking**
| Original | Reported |
|---|---|
| *Die Studie **zeigt** …* | *Sie sagt, die Studie **zeige** …* (simultaneous) |
| *Die Studie **hat gezeigt / zeigte** …* | *…, die Studie **habe** … **gezeigt*** (earlier) |
| *Wir **sind** gescheitert.* | *…, sie **seien** gescheitert* |
| *Die Studie **wird zeigen** …* | *…, die Studie **werde** … **zeigen*** (later) |

The tense of the reporting verb (*sagt / sagte / hat gesagt*) does **not** change the Konjunktiv form.

**2. Replacement forms.** If Konjunktiv I looks like the indicative (mostly plural and *ich*), use Konjunktiv II: *sie **haben** → sie **hätten** gezeigt*, *sie **kommen** → sie **kämen*** or *würden kommen*.

**3. Questions.** Yes/no questions → *ob*; W-questions keep the question word: *Er fragte, **ob** die Daten öffentlich **seien**. Sie wollte wissen, **warum** man die Stichprobe nicht vergrößert **habe**.*

**4. Requests and commands** → *sollen* (command) or *mögen* (polite request): *„Prüfen Sie das!“ → Sie forderte, man **solle** das prüfen. „Bitte warten Sie.“ → Er bat, man **möge** warten.*

**5. Shift pronouns and adverbs**: *ich → er/sie, hier → dort, heute → an jenem Tag*.

In longer reports German keeps the Konjunktiv over several sentences **without repeating** "sagte er": the Konjunktiv itself signals that someone else is speaking. Alternatives without Konjunktiv: *laut* + dat., *nach Angaben* + gen., *(dem Bericht) zufolge*, *wie X betont*.`,
    tr: `B2'de şimdiki zamanda Konjunktiv I'i gördünüz (*er sagt, er **sei** krank*). Akademik ve gazetecilik metinleri tam sisteme ihtiyaç duyar.

**1. Konuşma anına göre zaman**
| Asıl ifade | Aktarılan |
|---|---|
| *Die Studie **zeigt** …* | *…, die Studie **zeige** …* (eşzamanlı) |
| *Die Studie **hat gezeigt / zeigte** …* | *…, die Studie **habe** … **gezeigt*** (önceki) |
| *Wir **sind** gescheitert.* | *…, sie **seien** gescheitert* |
| *Die Studie **wird zeigen** …* | *…, die Studie **werde** … **zeigen*** (sonraki) |

Aktarma fiilinin zamanı (*sagt / sagte / hat gesagt*) Konjunktiv biçimini **değiştirmez**.

**2. Yedek biçimler.** Konjunktiv I bildirme kipiyle aynıysa (çoğunlukla çoğul ve *ich*) Konjunktiv II kullanılır: *sie haben → sie **hätten** gezeigt*, *sie kommen → sie **kämen*** / *würden kommen*.

**3. Sorular.** Evet/hayır soruları → *ob*; soru sözcükleri korunur: *Er fragte, **ob** die Daten öffentlich **seien**.*

**4. Rica ve emirler** → *sollen* (emir) ya da *mögen* (kibar rica): *„Prüfen Sie das!“ → Sie forderte, man **solle** das prüfen. „Bitte warten Sie.“ → Er bat, man **möge** warten.*

**5. Zamirleri ve zarfları kaydırın**: *ich → er/sie, hier → dort, heute → an jenem Tag*.

Türkçede aktarım çoğu zaman *-mış* ya da *dediğine göre* ile yapılır; Almancada uzun aktarımlarda her cümlede "dedi" tekrarlanmaz, Konjunktiv'in kendisi başkasının sözü olduğunu gösterir. Konjunktiv'siz seçenekler: *laut*, *nach Angaben*, *zufolge*, *wie X betont*.`,
    bs: `Na B2 ste upoznali Konjunktiv I u prezentu (*er sagt, er **sei** krank*). Akademski i novinarski tekstovi trebaju cijeli sistem.

**1. Vrijeme u odnosu na trenutak govora**
| Original | Prenesen govor |
|---|---|
| *Die Studie **zeigt** …* | *…, die Studie **zeige** …* (istovremeno) |
| *Die Studie **hat gezeigt / zeigte** …* | *…, die Studie **habe** … **gezeigt*** (ranije) |
| *Wir **sind** gescheitert.* | *…, sie **seien** gescheitert* |
| *Die Studie **wird zeigen** …* | *…, die Studie **werde** … **zeigen*** (kasnije) |

Vrijeme uvodnog glagola (*sagt / sagte / hat gesagt*) **ne mijenja** oblik Konjunktiva.

**2. Zamjenski oblici.** Ako je Konjunktiv I jednak indikativu (uglavnom množina i *ich*), koristi se Konjunktiv II: *sie haben → sie **hätten** gezeigt*, *sie kommen → sie **kämen*** / *würden kommen*.

**3. Pitanja.** Da/ne pitanja → *ob*; upitne riječi ostaju: *Er fragte, **ob** die Daten öffentlich **seien**.*

**4. Zahtjevi i naredbe** → *sollen* (naredba) ili *mögen* (učtiva molba): *„Prüfen Sie das!“ → Sie forderte, man **solle** das prüfen. „Bitte warten Sie.“ → Er bat, man **möge** warten.*

**5. Pomjerite zamjenice i priloge**: *ich → er/sie, hier → dort, heute → toga dana*.

Bosanski prenosi tuđe riječi uglavnom indikativom (*rekao je da je bolestan*). U njemačkom se u dužim izvještajima "rekao je" ne ponavlja – sam Konjunktiv pokazuje da govori neko drugi. Alternative bez Konjunktiva: *laut*, *nach Angaben*, *zufolge*, *wie X betont*.`,
  },
  rules: [
    ['Past: habe/sei + participle // Geçmiş: habe/sei + ortaç // Prošlost: habe/sei + particip',
     'Every past tense of the original (Präteritum, Perfekt, Plusquamperfekt) becomes habe/sei + participle. // Asıl ifadedeki her geçmiş zaman habe/sei + ortaç olur. // Svako prošlo vrijeme originala postaje habe/sei + particip.',
     [['Die Autorin betont, man habe die Risiken lange unterschätzt.', 'The author stresses that the risks had long been underestimated. // Yazar risklerin uzun süre hafife alındığını vurguluyor. // Autorica naglašava da su rizici dugo bili potcijenjeni.']]],
    ['Replacement with Konjunktiv II // Konjunktiv II ile yedekleme // Zamjena Konjunktivom II',
     'When Konjunktiv I = indicative, switch to Konjunktiv II (or würde + infinitive). // Konjunktiv I = bildirme kipi ise Konjunktiv II kullanın. // Kad je Konjunktiv I = indikativ, koristite Konjunktiv II.',
     [['Die Forschenden erklären, sie hätten keine Hinweise auf Nebenwirkungen gefunden.', 'The researchers explain that they found no evidence of side effects. // Araştırmacılar yan etkiye dair bir belirti bulmadıklarını açıklıyor. // Istraživači objašnjavaju da nisu pronašli naznake nuspojava.']]],
    ['Requests with sollen/mögen // sollen/mögen ile ricalar // Zahtjevi sa sollen/mögen',
     'Imperatives are reported with solle (demand) or möge (polite request, formal). // Emir kipi solle (talep) ya da möge (kibar rica) ile aktarılır. // Imperativ se prenosi sa solle (zahtjev) ili möge (učtiva molba).',
     [['Der Gutachter empfahl, man möge die Stichprobe erweitern.', 'The reviewer recommended that the sample be expanded. // Hakem örneklemin genişletilmesini önerdi. // Recenzent je preporučio da se uzorak proširi.']]],
  ],
  mist: [
    ['Er sagte, die Studie hätte das gezeigt habe.', 'Er sagte, die Studie habe das gezeigt.', 'One auxiliary only: habe + participle. // Tek yardımcı fiil: habe + ortaç. // Samo jedan pomoćni glagol: habe + particip.'],
    ['Sie fragte, ob die Daten öffentlich sind seien.', 'Sie fragte, ob die Daten öffentlich seien.', 'One finite verb in Konjunktiv I. // Konjunktiv I\'de tek çekimli fiil. // Jedan lični glagolski oblik u Konjunktivu I.'],
    ['Er sagte, sie haben recht.', 'Er sagte, sie hätten recht.', 'Plural haben = indicative → hätten. // Çoğul haben = bildirme kipi → hätten. // Množina haben = indikativ → hätten.'],
  ],
  x: [
    I('sentence_transformation', 'Indirekte Rede: Die Autorin schreibt: „Die Reform hat ihr Ziel verfehlt.“', ['Die Autorin schreibt, die Reform habe ihr Ziel verfehlt.']),
    Z('multiple_blanks', 'Die Forschenden erklärten, sie ___ die Daten zweimal geprüft und ___ keine Fehler gefunden.', [['hätten', ['hätten', 'haben', 'habe']], ['hätten', ['hätten', 'haben', 'hat']]]),
    I('sentence_transformation', 'Indirekte Rede: Der Professor fragte: „Haben Sie die Quelle überprüft?“', ['Der Professor fragte, ob sie die Quelle überprüft habe.', 'Der Professor fragte, ob er die Quelle überprüft habe.', 'Der Professor fragte, ob ich die Quelle überprüft hätte.', 'Der Professor fragte, ob ich die Quelle überprüft habe.']),
    C('correct_sentence_selection', 'Welche Wiedergabe von „Bitte reichen Sie die Arbeit pünktlich ein!“ ist korrekt und höflich?', ['Sie bat, man möge die Arbeit pünktlich einreichen.', 'Sie bat, man mag die Arbeit pünktlich einreichen.', 'Sie bat, reichen Sie die Arbeit pünktlich ein.'], 0),
  ],
  rel: ['de-g-konjunktiv-i-indirect-speech', 'de-g-subjective-modal-verbs', 'de-g-nominal-style'],
},
];
