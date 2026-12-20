const { C, Z, I, O } = require('../h');
module.exports = {
  id: 'tr-g-converb-ir-maz', level: 'B2', cat: 'clauses',
  t: 'As soon as: -(y)Ir … -mAz // Sobald: -(y)Ir … -mAz // Čim: -(y)Ir … -mAz', tr: '-(y)Ir -mAz zarf-fiili',
  e: {
    en: `## Form
Repeat the verb: **positive aorist + negative aorist**, no personal endings.

| verb | form | meaning |
|---|---|---|
| gel- | gel**ir** gel**mez** | as soon as … came |
| var- | var**ır** var**maz** | as soon as … arrived |
| in- | in**er** in**mez** | as soon as … got off/landed |
| ye- | ye**r** ye**mez** | as soon as … ate |
| al-, bil-, ol- (irregular aorist) | al**ır** al**maz**, bil**ir** bil**mez**, ol**ur** ol**maz** | |

Tense and person go **only in the main clause**:
- *Eve gelir gelmez uyu**dum** / uyu**rum** / uyu**yacağım**.*
- Different subjects are fine: *Ben kapıyı açar açmaz kedi içeri girdi.*

## Compare
| form | meaning |
|---|---|
| -(y)IncA | when, once (neutral) |
| -(y)Ir -mAz | as soon as (immediate) |
| -DIktAn sonra | after |
| -mAdAn önce | before |
| -Ip | and then |
| -ArAk | by …-ing / while |`,
    de: `## Form
Verb wiederholen: **positiver + negativer Aorist**, ohne Personalendung: *gelir gelmez, varır varmaz, iner inmez, yer yemez, alır almaz, olur olmaz.*

Zeit und Person nur im Hauptsatz: *Eve gelir gelmez uyudum.* Subjekte können verschieden sein: *Ben kapıyı açar açmaz kedi içeri girdi.*

Vergleich: -(y)IncA (als) · -(y)Ir -mAz (sobald, unmittelbar) · -DIktAn sonra (nachdem) · -mAdAn önce (bevor) · -Ip (und dann) · -ArAk (indem).`,
    bs: `## Oblik
Ponoviti glagol: **pozitivni + negativni aorist**, bez ličnih nastavaka: *gelir gelmez, varır varmaz, iner inmez, yer yemez, alır almaz, olur olmaz.*

Vrijeme i lice samo u glavnoj rečenici: *Eve gelir gelmez uyudum.* Subjekti mogu biti različiti: *Ben kapıyı açar açmaz kedi içeri girdi.*

Poređenje: -(y)IncA (kad) · -(y)Ir -mAz (čim, odmah) · -DIktAn sonra (nakon) · -mAdAn önce (prije) · -Ip (i onda) · -ArAk (način).`,
  },
  rules: [
    ['Aorist + negative aorist // Aorist + negativer Aorist // Aorist + negativni aorist', 'gelir gelmez · yer yemez', [
      ['Telefonu açar açmaz annemin sesini tanıdım.', 'As soon as I answered the phone I recognised my mother\'s voice. // Sobald ich abnahm, erkannte ich meine Mutter. // Čim sam se javio na telefon, prepoznao sam majčin glas.'],
    ]],
    ['Tense in main clause // Zeit im Hauptsatz // Vrijeme u glavnoj rečenici', '… gelir gelmez ararım / aradım', [
      ['Sonuçlar çıkar çıkmaz size haber vereceğim.', 'I\'ll let you know as soon as the results are out. // Ich melde mich, sobald die Ergebnisse da sind. // Javit ću vam čim izađu rezultati.'],
    ]],
    ['Irregular aorist // Unregelmäßiger Aorist // Nepravilni aorist', 'alır almaz · bilir bilmez · olur olmaz', [
      ['Maaşımı alır almaz borcumu ödedim.', 'As soon as I got my salary I paid my debt. // Sobald ich das Gehalt bekam, zahlte ich die Schulden. // Čim sam dobio platu, vratio sam dug.'],
    ]],
  ],
  mist: [
    ['Eve geldim gelmedim uyudum.', 'Eve gelir gelmez uyudum.', 'Use aorist forms without tense. // Aorist ohne Zeitform. // Aorist bez vremena.'],
    ['Eve gelirim gelmem uyudum.', 'Eve gelir gelmez uyudum.', 'No personal ending on the converb. // Keine Personalendung. // Bez ličnog nastavka.'],
    ['Alar almaz', 'Alır almaz', 'al- has the irregular aorist alır. // Unregelmäßig: alır. // Nepravilno: alır.'],
  ],
  x: [
    Z('verb_conjugation', 'Uçak kalk___ kalk___ uyudum. · Mektubu oku___ oku___ ağlamaya başladı.', ['ar :: ar,tı,ınca', 'maz :: maz,madı,mez', 'r :: r,du,yunca', 'maz :: maz,madı,mez']),
    I('sentence_transformation', 'Combine: Haberi duydum. Hemen geldim. → …', 'Haberi duyar duymaz geldim.'),
    C('correct_sentence_selection', 'Which is correct? // Welcher Satz ist korrekt? // Koja je tačna?', ['Paramı alır almaz bileti aldım.', 'Paramı alar almaz bileti aldım.', 'Paramı aldım almadım bileti aldım.'], 0),
    O('word_ordering', 'Build: As soon as the lesson ended, the students left. // Bilde den Satz. // Složi rečenicu.', 'Ders biter bitmez öğrenciler çıktı'),
  ],
  rel: 'aorist converb-ince converb-ip converb-erek converb-meden before-after-clauses temporal-clauses',
};
