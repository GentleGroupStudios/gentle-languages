const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-passive-advanced', cat: 'verbs',
  title: 'Advanced passive: von/durch, complex tenses, impersonal passive // İleri edilgen: von/durch, karmaşık zamanlar, kişisiz edilgen // Napredni pasiv: von/durch, složena vremena, bezlični pasiv',
  exp: {
    en: `Reports, minutes and academic texts are full of passive forms because the **action** matters more than the person.

**1. von, durch or mittels?**
- **von** + dat. – the acting person or institution: *Der Bericht wurde **von der Projektleiterin** verfasst.*
- **durch** + acc. – the cause, means or intermediary: *Die Anlage wurde **durch einen Brand** beschädigt. Die Nachricht wurde **durch einen Boten** überbracht.*
- **mittels / mithilfe** + gen. – the instrument (formal): *Die Daten wurden **mittels** eines Fragebogens erhoben.*

**2. Complex tenses**
| | Main clause | Subordinate clause |
|---|---|---|
| Perfekt | *Die Anlage **ist** gewartet **worden**.* | *…, weil die Anlage gewartet **worden ist**.* |
| with modal | *Die Anlage **muss** gewartet **werden**.* | *…, dass die Anlage gewartet **werden muss**.* |
| modal + past | *Die Anlage **hat** gewartet **werden müssen**.* | *…, dass die Anlage **hat** gewartet **werden müssen**.* |
| Konj. II past | *Die Anlage **hätte** gewartet **werden müssen**.* | *…, da die Anlage **hätte** gewartet **werden müssen**.* |

Note: in the passive Perfekt the participle of *werden* is **worden** (not *geworden*). With a modal in the past, the auxiliary *haben/hätte* comes **before** the three-verb cluster, even in subordinate clauses.

**3. Impersonal passive** – for verbs without an accusative object (*arbeiten, diskutieren, rauchen, helfen*): *Es **wurde** lange **diskutiert**.* If another element stands in the Vorfeld, *es* disappears: *Lange **wurde** diskutiert. Hier **wird** nicht **geraucht**.* This form expresses an activity without naming anyone – and, as a rule or sign, a polite but firm instruction.`,
    tr: `Raporlar, tutanaklar ve akademik metinler edilgen biçimlerle doludur, çünkü **eylem** kişiden daha önemlidir.

**1. von, durch mı mittels mi?**
- **von** + datif – eylemi yapan kişi ya da kurum: *Der Bericht wurde **von der Projektleiterin** verfasst.*
- **durch** + akuzatif – neden, araç ya da aracı: *Die Anlage wurde **durch einen Brand** beschädigt.*
- **mittels / mithilfe** + genitif – araç (resmî): *Die Daten wurden **mittels** eines Fragebogens erhoben.*

**2. Karmaşık zamanlar**
| | Ana cümle | Yan cümle |
|---|---|---|
| Perfekt | *Die Anlage **ist** gewartet **worden**.* | *…, weil die Anlage gewartet **worden ist**.* |
| kiplik | *Die Anlage **muss** gewartet **werden**.* | *…, dass die Anlage gewartet **werden muss**.* |
| kiplik + geçmiş | *Die Anlage **hat** gewartet **werden müssen**.* | *…, dass die Anlage **hat** gewartet **werden müssen**.* |
| Konj. II geçmiş | *Die Anlage **hätte** gewartet **werden müssen**.* | *…, da die Anlage **hätte** gewartet **werden müssen**.* |

Dikkat: Edilgen Perfekt'te *werden*'in ortacı **worden**'dır (*geworden* değil). Geçmişte kiplik fiille yardımcı fiil *haben/hätte*, yan cümlede bile üç fiilli öbeğin **önüne** geçer. Türkçedeki "bakımı yapılmalıydı" anlamı Almancada dört fiille kurulur.

**3. Kişisiz edilgen** – nesne almayan fiiller için (*arbeiten, diskutieren, rauchen, helfen*): *Es **wurde** lange **diskutiert**.* Vorfeld'de başka bir öğe varsa *es* düşer: *Hier **wird** nicht **geraucht**.* Türkçedeki "Burada sigara içilmez" yapısına çok benzer.`,
    bs: `Izvještaji, zapisnici i akademski tekstovi puni su pasiva jer je **radnja** važnija od osobe.

**1. von, durch ili mittels?**
- **von** + dativ – vršilac (osoba ili institucija): *Der Bericht wurde **von der Projektleiterin** verfasst.*
- **durch** + akuzativ – uzrok, sredstvo ili posrednik: *Die Anlage wurde **durch einen Brand** beschädigt.*
- **mittels / mithilfe** + genitiv – instrument (formalno): *Die Daten wurden **mittels** eines Fragebogens erhoben.*

**2. Složena vremena**
| | Glavna rečenica | Zavisna rečenica |
|---|---|---|
| Perfekt | *Die Anlage **ist** gewartet **worden**.* | *…, weil die Anlage gewartet **worden ist**.* |
| s modalnim | *Die Anlage **muss** gewartet **werden**.* | *…, dass die Anlage gewartet **werden muss**.* |
| modalni + prošlost | *Die Anlage **hat** gewartet **werden müssen**.* | *…, dass die Anlage **hat** gewartet **werden müssen**.* |
| Konj. II prošli | *Die Anlage **hätte** gewartet **werden müssen**.* | *…, da die Anlage **hätte** gewartet **werden müssen**.* |

Pažnja: u pasivnom Perfektu particip od *werden* glasi **worden** (ne *geworden*). Uz modalni glagol u prošlosti pomoćni glagol *haben/hätte* i u zavisnoj rečenici stoji **ispred** skupine od tri glagola. Bosanski kaže jednostavno "trebalo je servisirati postrojenje".

**3. Bezlični pasiv** – za glagole bez akuzativnog objekta (*arbeiten, diskutieren, rauchen, helfen*): *Es **wurde** lange **diskutiert**.* Ako je drugi element u Vorfeldu, *es* otpada: *Hier **wird** nicht **geraucht**.* Slično bosanskom "Ovdje se ne puši".`,
  },
  rules: [
    ['von – durch – mittels // von – durch – mittels // von – durch – mittels',
     'von = agent, durch = cause/means/intermediary, mittels = instrument. // von = eylemi yapan, durch = neden/araç, mittels = alet. // von = vršilac, durch = uzrok/sredstvo, mittels = instrument.',
     [['Die Straße wurde durch den Starkregen überflutet und von der Feuerwehr gesperrt.', 'The road was flooded by the heavy rain and closed by the fire brigade. // Yol şiddetli yağmur nedeniyle su bastı ve itfaiye tarafından kapatıldı. // Cesta je poplavljena zbog jake kiše i zatvorena od strane vatrogasaca.']]],
    ['Passive + modal in the past // Geçmişte edilgen + kiplik // Pasiv + modalni glagol u prošlosti',
     'hätte/hat + participle + werden + modal infinitive; auxiliary before the cluster in subordinate clauses. // hätte/hat + ortaç + werden + kiplik mastar; yan cümlede yardımcı fiil öbeğin önünde. // hätte/hat + particip + werden + modalni infinitiv; u zavisnoj rečenici pomoćni glagol ispred skupine.',
     [['Der Schaden entstand, weil das Ventil hätte ausgetauscht werden müssen.', 'The damage occurred because the valve should have been replaced. // Hasar, vananın değiştirilmesi gerektiği hâlde değiştirilmediği için oluştu. // Šteta je nastala jer je ventil trebalo zamijeniti.']]],
    ['Impersonal passive // Kişisiz edilgen // Bezlični pasiv',
     'Es wird/wurde + participle; es disappears when another element is in the Vorfeld. // Es wird/wurde + ortaç; Vorfeld doluysa es düşer. // Es wird/wurde + particip; es otpada ako je Vorfeld popunjen.',
     [['Bis spät in die Nacht wurde verhandelt.', 'Negotiations went on until late at night. // Gece geç saatlere kadar müzakere edildi. // Pregovaralo se do kasno u noć.']]],
  ],
  mist: [
    ['Die Anlage ist gewartet geworden.', 'Die Anlage ist gewartet worden.', 'Passive Perfekt: worden. // Edilgen Perfekt: worden. // Pasivni Perfekt: worden.'],
    ['…, weil die Anlage gewartet werden müssen hätte.', '…, weil die Anlage hätte gewartet werden müssen.', 'Auxiliary before the cluster. // Yardımcı fiil öbeğin önünde. // Pomoćni glagol ispred skupine.'],
    ['Gestern wurde es lange diskutiert.', 'Gestern wurde lange diskutiert.', 'No es when the Vorfeld is filled. // Vorfeld doluysa es yok. // Bez es kad je Vorfeld popunjen.'],
  ],
  x: [
    Z('multiple_blanks', 'Das Gebäude wurde ___ einen Sturm beschädigt und ___ einer Fachfirma repariert.', [['durch', ['durch', 'von', 'mittels']], ['von', ['von', 'durch', 'mit']]]),
    I('sentence_transformation', 'Konjunktiv II Vergangenheit, Passiv: Man hätte die Kunden informieren müssen.', ['Die Kunden hätten informiert werden müssen.']),
    O('word_ordering', 'Nebensatz: Es kam zu Verzögerungen, da …', 'da || die || Genehmigung || hätte || früher || beantragt || werden || müssen'),
    C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['In der Sitzung wurde heftig gestritten.', 'In der Sitzung wurde es heftig gestritten.', 'In der Sitzung ist heftig gestritten geworden.'], 0),
  ],
  rel: ['de-g-passive-modal', 'de-g-passive-alternatives', 'de-g-zustandspassiv'],
},
];
