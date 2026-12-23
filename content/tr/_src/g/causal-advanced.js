const { C, Z, I, K, M } = require('../h');
module.exports = {
  id: 'tr-g-causal-advanced', level: 'C1', cat: 'syntax',
  t: 'Advanced cause and effect: -mAsI nedeniyle, -DIğIndAn, -dAn ötürü, dolayısıyla, bu itibarla, binaenaleyh // Fortgeschrittene Kausalität // Napredni uzročno-posljedični izrazi', tr: 'İleri düzey neden-sonuç yapıları',
  e: {
    en: `## Cause inside the sentence (from neutral to formal)
| structure | register | example |
|---|---|---|
| *-DIğI için* | neutral | *Geç kaldığı için özür diledi.* |
| *-DIğIndAn (dolayı)* | neutral–written | *Yol kapandığından otobüs gecikti.* |
| *-mAsI nedeniyle / sebebiyle* | written, news | *Havanın bozması nedeniyle uçuşlar iptal edildi.* |
| *-mAsI dolayısıyla* | written | *Bayram olması dolayısıyla daireler kapalı.* |
| *N-dAn ötürü* | written, slightly literary | *Bu gecikmeden ötürü özür dileriz.* |
| *N-dAn* (bare ablative) | everyday | *Yorgunluktan uyuyakaldı. Sevinçten ağladı.* |
| *-mAsI hasebiyle* | Ottoman-flavoured, official | *Görevi hasebiyle toplantıya katıldı.* |
| *N-dAn mütevellit* | Ottoman, ironic today | *Bilgisizlikten mütevellit bir hata.* |
| *sayesinde / yüzünden* | positive / negative cause | *Senin sayende kazandık. Senin yüzünden kaybettik.* |

## Cause as a separate clause
*zira* (because – formal, after the main clause), *çünkü* (neutral), *mademki* (since, given that), *nitekim* (as a matter of fact, as confirmed by…).

## Result / conclusion connectors
*bu yüzden, bundan dolayı* (neutral) → *dolayısıyla* (therefore, very common in writing and speech) → *bu itibarla* (accordingly, official) → *binaenaleyh* (hence, Ottoman/legal, now rare or humorous) → *şu hâlde* (in that case, so then).

## Verbs of causation
*-A yol açmak, -A neden olmak, -A sebebiyet vermek* (legal), *-I tetiklemek* (trigger), *-I körüklemek* (fan, aggravate), *-dAn kaynaklanmak* (stem from), *sonuç doğurmak* (to produce a result).`,
    de: `## Grund im Satz (neutral → formell)
*-DIğI için*, *-DIğIndAn (dolayı)*, *-mAsI nedeniyle/sebebiyle* (Nachrichten), *-mAsI dolayısıyla*, *N-dAn ötürü*, bloßer Ablativ (*Yorgunluktan*), *-mAsI hasebiyle* (osmanisch, amtlich), *N-dAn mütevellit* (osmanisch, heute ironisch), *sayesinde* (dank) / *yüzünden* (wegen – negativ).
## Eigener Satz
*zira* (denn, formell), *çünkü*, *mademki* (da ja), *nitekim* (wie sich auch zeigt).
## Folge
*bu yüzden, bundan dolayı* → *dolayısıyla* (daher) → *bu itibarla* (demgemäß, amtlich) → *binaenaleyh* (folglich, veraltet/scherzhaft) → *şu hâlde* (in diesem Fall).
## Verben
*yol açmak, neden olmak, sebebiyet vermek, tetiklemek, körüklemek, -dAn kaynaklanmak, sonuç doğurmak*.`,
    bs: `## Uzrok u rečenici (neutralno → formalno)
*-DIğI için*, *-DIğIndAn (dolayı)*, *-mAsI nedeniyle/sebebiyle* (vijesti), *-mAsI dolayısıyla*, *N-dAn ötürü*, goli ablativ (*Yorgunluktan*), *-mAsI hasebiyle* (osmanski, službeno), *N-dAn mütevellit* (osmanski, danas ironično), *sayesinde* (zahvaljujući) / *yüzünden* (zbog – negativno).
## Posebna rečenica
*zira* (jer, formalno), *çünkü*, *mademki* (kad već), *nitekim* (kao što se i pokazalo).
## Posljedica
*bu yüzden, bundan dolayı* → *dolayısıyla* (stoga) → *bu itibarla* (shodno tome, službeno) → *binaenaleyh* (dakle, zastarjelo/šaljivo) → *şu hâlde* (u tom slučaju).
## Glagoli
*yol açmak, neden olmak, sebebiyet vermek, tetiklemek, körüklemek, -dAn kaynaklanmak, sonuç doğurmak*.`,
  },
  rules: [
    ['Written cause // Schriftlicher Grund // Pisani uzrok', 'V-mAsI nedeniyle / N-dAn ötürü', [
      ['Yoğun kar yağışı nedeniyle okullar tatil edildi.', 'Schools were closed because of heavy snowfall. // Wegen starken Schneefalls … // Zbog obilnih snježnih padavina škole su zatvorene.'],
      ['Yaşanan aksaklıktan ötürü özür dileriz.', 'We apologise for the disruption. // Wir entschuldigen uns für die Störung. // Izvinjavamo se zbog nastalog zastoja.'],
    ]],
    ['Positive vs. negative cause // Positiv vs. negativ // Pozitivan i negativan uzrok', 'sayesinde / yüzünden', [
      ['Öğretmenim sayesinde edebiyatı sevdim.', 'Thanks to my teacher I came to love literature. // Dank meiner Lehrerin … // Zahvaljujući nastavniku zavolio sam književnost.'],
    ]],
    ['Conclusion // Schlussfolgerung // Zaključak', 'dolayısıyla / bu itibarla', [
      ['Başvurunuz eksik belge içermektedir; bu itibarla işleme alınamamıştır.', 'Your application lacks documents; accordingly it could not be processed. // Demgemäß nicht bearbeitet. // Vaša prijava sadrži nepotpunu dokumentaciju; shodno tome nije mogla biti obrađena.'],
    ]],
  ],
  mist: [
    ['Senin sayende her şey bozuldu.', 'Senin yüzünden her şey bozuldu.', 'sayesinde is for positive causes (ironic otherwise). // sayesinde nur positiv. // sayesinde samo za pozitivne uzroke.'],
    ['Hava bozduğu nedeniyle …', 'Havanın bozması nedeniyle …', 'nedeniyle follows a -mAsI noun clause (or a noun), not -DIğI. // nach -mAsI. // poslije -mAsI.'],
    ['Zira geç kaldım, otobüs kaçtı.', 'Otobüsü kaçırdım, zira geç kaldım.', 'zira introduces the reason AFTER the main clause. // zira steht nach dem Hauptsatz. // zira dolazi poslije glavne rečenice.'],
  ],
  x: [
    Z('fill_blank', 'Yolun kapan___ nedeniyle otobüs gecikti. · Yorgunluk___ uyuyakaldı.', ['ması :: ması,dığı,acak', 'tan :: tan,ta,a']),
    C('multiple_choice_translation', 'Thanks to your help we finished on time. // Dank deiner Hilfe … // Zahvaljujući tvojoj pomoći …', ['Yardımın sayesinde zamanında bitirdik.', 'Yardımın yüzünden zamanında bitirdik.', 'Yardımından mütevellit bitirdik.'], 0),
    K('word_categorization', [['cause // Ursache // uzrok', ['nedeniyle', 'ötürü', 'zira', 'hasebiyle']], ['result // Folge // posljedica', ['dolayısıyla', 'bu itibarla', 'binaenaleyh']]]),
    I('sentence_transformation', 'Rewrite formally with -mAsI nedeniyle: Hava bozdu, uçuşlar iptal edildi. → Havanın … // Formell umschreiben. // Prepiši formalno.', 'bozması nedeniyle uçuşlar iptal edildi|Havanın bozması nedeniyle uçuşlar iptal edildi.'),
    M('word_matching', [['-dAn kaynaklanmak', 'to stem from // herrühren // proizlaziti'], ['tetiklemek', 'to trigger // auslösen // pokrenuti'], ['körüklemek', 'to fan, aggravate // anfachen // raspirivati'], ['sebebiyet vermek', 'to cause (legal) // verursachen // prouzrokovati']]),
  ],
  rel: 'causal-clauses purpose-diye discourse-connectors ottoman-loan-patterns legal-administrative-language concessive-advanced',
};
