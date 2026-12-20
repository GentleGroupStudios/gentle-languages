const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-modal-verbs-subjective', cat: 'verbs',
  title: 'Subjective modal verbs at C1: past conjecture and reported claims // C1 düzeyinde öznel kiplik fiiller: geçmişe dair tahmin ve aktarılan iddialar // Subjektivni modalni glagoli na C1: pretpostavke o prošlosti i prenesene tvrdnje',
  exp: {
    en: `Modal verbs have two uses. **Objective**: *Sie muss arbeiten* (obligation). **Subjective**: the speaker's assessment of how likely something is, or a report of someone else's claim. At B2 you met the present forms; C1 needs the **past** and the full scale.

**1. Conjecture about the past: modal + perfect infinitive** (participle + *haben/sein*)
- *Sie **muss** die Mail **übersehen haben**.* – She must have overlooked the e-mail. (≈ 90 %)
- *Sie **dürfte** die Mail **übersehen haben**.* – She has probably overlooked it. (≈ 75 %)
- *Sie **müsste** … **haben** / Sie **wird** … **haben**.* – She will/should have … (≈ 70–80 %)
- *Sie **kann** / **könnte** die Mail übersehen haben.* – She may / might have … (≈ 50 % / less)
- *Sie **kann** die Mail **nicht** übersehen haben.* – She can't have overlooked it.

**2. Claims: wollen and sollen**
- ***wollen*** = the subject claims something about **themselves**: *Der Chef **will** davon nichts **gewusst haben**.* – The boss claims not to have known anything about it. (The speaker doubts it.)
- ***sollen*** = **others** say something about the subject (rumour, report): *Die Firma **soll** Mitarbeiter entlassen **haben**.* – The company is said to have laid off staff.

**3. Form check**: the conjugated modal is in position 2, the perfect infinitive at the end: *Er **will** den Fehler sofort **gemeldet haben**.* In subordinate clauses the modal goes last: *…, weil sie die Mail übersehen haben **dürfte**.*

Don't confuse: *Er **hat** arbeiten **müssen*** (objective, past obligation) vs. *Er **muss** gearbeitet **haben*** (subjective conclusion now about the past).`,
    tr: `Kiplik fiillerin iki kullanımı vardır. **Nesnel**: *Sie muss arbeiten* (zorunluluk). **Öznel**: konuşanın bir şeyin olasılığına dair değerlendirmesi ya da başkasının iddiasının aktarımı. B2'de şimdiki zaman biçimlerini gördünüz; C1'de **geçmiş** ve tüm ölçek gerekir.

**1. Geçmişe dair tahmin: kiplik + Perfekt mastar** (ortaç + *haben/sein*)
- *Sie **muss** die Mail **übersehen haben**.* – E-postayı gözden kaçırmış olmalı. (≈ %90)
- *Sie **dürfte** die Mail **übersehen haben**.* – Muhtemelen gözden kaçırmıştır. (≈ %75)
- *Sie **müsste** … / **wird** … **haben**.* – … -mış olsa gerek. (≈ %70–80)
- *Sie **kann / könnte** … **übersehen haben**.* – Gözden kaçırmış olabilir. (≈ %50 / daha az)
- *Sie **kann** … **nicht** übersehen haben.* – Gözden kaçırmış olamaz.

**2. İddialar: wollen ve sollen**
- ***wollen*** = özne **kendisi hakkında** bir iddiada bulunur: *Der Chef **will** davon nichts **gewusst haben**.* – Şef bundan haberi olmadığını iddia ediyor. (Konuşan kuşkulu.)
- ***sollen*** = **başkaları** özne hakkında bir şey söylüyor (söylenti, haber): *Die Firma **soll** Mitarbeiter entlassen **haben**.* – Şirketin çalışan çıkardığı söyleniyor. Türkçedeki *-mış* ekine çok yakındır.

**3. Biçim**: Çekimli kiplik 2. konumda, Perfekt mastar sonda. Yan cümlede kiplik en sona: *…, weil sie die Mail übersehen haben **dürfte**.*

Karıştırmayın: *Er **hat** arbeiten **müssen*** (nesnel, geçmişte zorunluluk) ↔ *Er **muss** gearbeitet **haben*** (şimdi geçmişe dair çıkarım).`,
    bs: `Modalni glagoli imaju dvije upotrebe. **Objektivnu**: *Sie muss arbeiten* (obaveza). **Subjektivnu**: govornikova procjena vjerovatnoće ili prenošenje tuđe tvrdnje. Na B2 ste upoznali oblike za sadašnjost; na C1 trebaju **prošlost** i cijela skala.

**1. Pretpostavka o prošlosti: modalni glagol + perfektni infinitiv** (particip + *haben/sein*)
- *Sie **muss** die Mail **übersehen haben**.* – Mora da je previdjela e-mail. (≈ 90 %)
- *Sie **dürfte** die Mail **übersehen haben**.* – Vjerovatno ga je previdjela. (≈ 75 %)
- *Sie **müsste** … / **wird** … **haben**.* – Trebalo bi da je … (≈ 70–80 %)
- *Sie **kann / könnte** … **übersehen haben**.* – Možda ga je previdjela. (≈ 50 % / manje)
- *Sie **kann** … **nicht** übersehen haben.* – Nije ga mogla previdjeti.

**2. Tvrdnje: wollen i sollen**
- ***wollen*** = subjekat tvrdi nešto **o sebi**: *Der Chef **will** davon nichts **gewusst haben**.* – Šef tvrdi da o tome ništa nije znao. (Govornik sumnja.)
- ***sollen*** = **drugi** govore nešto o subjektu (glasina, izvještaj): *Die Firma **soll** Mitarbeiter entlassen **haben**.* – Navodno je firma otpustila radnike. Bosanski ovdje koristi *navodno, kažu da*.

**3. Oblik**: lični oblik modalnog glagola na 2. mjestu, perfektni infinitiv na kraju. U zavisnoj rečenici modalni glagol ide na kraj: *…, weil sie die Mail übersehen haben **dürfte**.*

Ne miješajte: *Er **hat** arbeiten **müssen*** (objektivno: morao je raditi) ↔ *Er **muss** gearbeitet **haben*** (subjektivno: mora da je radio).`,
  },
  rules: [
    ['Scale of certainty // Kesinlik ölçeği // Skala sigurnosti',
     'muss (almost certain) > dürfte / müsste / wird (probable) > kann (possible) > könnte (perhaps). // muss (neredeyse kesin) > dürfte / müsste / wird (muhtemel) > kann (mümkün) > könnte (belki). // muss (gotovo sigurno) > dürfte / müsste / wird (vjerovatno) > kann (moguće) > könnte (možda).',
     [['Das Paket dürfte inzwischen angekommen sein.', 'The parcel has probably arrived by now. // Paket muhtemelen şimdiye kadar varmıştır. // Paket je vjerovatno već stigao.']]],
    ['wollen = own claim, sollen = report by others // wollen = kendi iddiası, sollen = başkalarının aktarımı // wollen = vlastita tvrdnja, sollen = tuđi izvještaj',
     'Both signal distance: the speaker does not vouch for the truth. // İkisi de mesafe bildirir: konuşan doğruluğa kefil olmaz. // Oba izražavaju distancu: govornik ne jamči za istinitost.',
     [['Der Zeuge will den Täter genau gesehen haben.', 'The witness claims to have seen the culprit clearly. // Tanık faili net gördüğünü iddia ediyor. // Svjedok tvrdi da je jasno vidio počinitelja.'], ['Die Abteilung soll bald aufgelöst werden.', 'The department is said to be dissolved soon. // Bölümün yakında kapatılacağı söyleniyor. // Navodno će odjel uskoro biti ukinut.']]],
  ],
  mist: [
    ['Sie muss die Mail übersehen.', 'Sie muss die Mail übersehen haben.', 'For the past you need the perfect infinitive. // Geçmiş için Perfekt mastar gerekir. // Za prošlost treba perfektni infinitiv.'],
    ['Er will davon nichts gewusst hat.', 'Er will davon nichts gewusst haben.', 'Infinitive haben, not hat. // Mastar haben, hat değil. // Infinitiv haben, ne hat.'],
    ['Er soll das gesagt haben. (= Er musste das sagen.)', 'Er hat das sagen müssen. / Er musste das sagen.', 'sollen + perfect infinitive = rumour, not obligation. // sollen + Perfekt mastar = söylenti, zorunluluk değil. // sollen + perfektni infinitiv = glasina, ne obaveza.'],
  ],
  x: [
    I('sentence_transformation', 'Mit „dürfte“ (Vergangenheit): Wahrscheinlich hat er den Termin vergessen.', ['Er dürfte den Termin vergessen haben.']),
    I('sentence_transformation', 'Mit „sollen“: Man sagt, die Firma hat Rekordgewinne gemacht.', ['Die Firma soll Rekordgewinne gemacht haben.']),
    K('word_categorization', [['fast sicher', ['Er muss es gewusst haben.']], ['wahrscheinlich', ['Er dürfte es gewusst haben.', 'Er wird es gewusst haben.']], ['möglich', ['Er kann es gewusst haben.', 'Er könnte es gewusst haben.']], ['Behauptung des Subjekts', ['Er will es nicht gewusst haben.']]]),
    C('correct_sentence_selection', 'Was bedeutet „Die Ministerin soll zurückgetreten sein“?', ['Es wird berichtet, dass sie zurückgetreten ist.', 'Sie musste zurücktreten.', 'Sie behauptet, zurückgetreten zu sein.'], 0),
  ],
  rel: ['de-g-subjective-modal-verbs', 'de-g-modal-verbs-perfect', 'de-g-infinitive-past'],
},
];
