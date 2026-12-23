const { C, Z, I, K, M } = require('../h');
module.exports = {
  id: 'tr-g-loan-adverbs-en', level: 'C1', cat: 'adverbs',
  t: 'Loan adverbs in -en/-an // Lehnadverbien auf -en/-an // Posuđeni prilozi na -en/-an', tr: '-en / -an zarfları',
  e: {
    en: `## Where they come from
Adverbs such as **tamamen, kısmen, nispeten, şahsen, resmen, fiilen, takriben, katiyen, esasen, bilhassa** come from an Arabic adverbial ending (written -en after front vowels, -an after back vowels in Arabic; in Turkish spelling almost always **-en**). They are **fixed words**, not a productive suffix.

| loan adverb | meaning | native / neutral alternative |
|---|---|---|
| tamamen | completely | tümüyle, büsbütün |
| kısmen | partly | bir ölçüde, kimi yönlerden |
| nispeten | relatively | görece, oranla |
| takriben | approximately | yaklaşık, aşağı yukarı |
| bilhassa | especially | özellikle |
| ekseriya | mostly, usually | çoğunlukla, genellikle |
| katiyen | absolutely not (with negation) | asla, kesinlikle |
| şahsen | personally, in person | kişisel olarak, bizzat |
| resmen | officially; literally ("downright") | resmî olarak |
| fiilen | in practice, de facto | uygulamada |

## Rules and style
- Only loan stems take -en: *şahıs → şahsen*, but never *güzelen, *hızlen.
- Hybrids on native or Western stems (*telefonen, ayrıyeten*) are widely regarded as incorrect; use *telefonla, ayrıca*.
- Register: many -en adverbs sound formal, legal or old-fashioned (*binaenaleyh, mamafih*); some are everyday (*tamamen, zaten, aslen*). *Resmen* in speech often means "downright": *Resmen dalga geçiyor!*
- In formal writing a mix is normal; avoid stacking several archaic forms in one sentence.`,
    de: `## Herkunft
**tamamen, kısmen, nispeten, şahsen, resmen, fiilen, takriben, katiyen, esasen, bilhassa** stammen aus einer arabischen Adverbialendung. Es sind **feste Wörter**, kein produktives Suffix.
- tamamen = tümüyle · kısmen = bir ölçüde · nispeten = görece · takriben = yaklaşık · bilhassa = özellikle · ekseriya = çoğunlukla · katiyen (+ Verneinung) = asla · şahsen = persönlich · resmen = offiziell; umgangssprachlich „regelrecht“ · fiilen = de facto

## Regeln und Stil
- Nur Lehnstämme: *şahsen*, aber nie *güzelen.
- Hybride wie *telefonen, ayrıyeten* gelten als falsch: *telefonla, ayrıca*.
- Viele -en-Adverbien klingen formell oder altmodisch (*binaenaleyh, mamafih*); andere sind alltäglich (*tamamen, zaten*). Nicht zu viele archaische Formen häufen.`,
    bs: `## Porijeklo
**tamamen, kısmen, nispeten, şahsen, resmen, fiilen, takriben, katiyen, esasen, bilhassa** potiču od arapskog priložnog nastavka. To su **ustaljene riječi**, a ne produktivan sufiks.
- tamamen = tümüyle · kısmen = bir ölçüde · nispeten = görece · takriben = yaklaşık · bilhassa = özellikle · ekseriya = çoğunlukla · katiyen (+ negacija) = asla · şahsen = lično · resmen = zvanično; kolokvijalno „pravo pravcato“ · fiilen = de facto

## Pravila i stil
- Samo posuđene osnove: *şahsen*, ali nikad *güzelen.
- Hibridi poput *telefonen, ayrıyeten* smatraju se pogrešnim: *telefonla, ayrıca*.
- Mnogi prilozi na -en zvuče formalno ili zastarjelo (*binaenaleyh, mamafih*); drugi su svakodnevni (*tamamen, zaten*). Ne gomilati arhaične oblike.`,
  },
  rules: [
    ['Fixed loan adverbs // Feste Lehnadverbien // Ustaljeni posuđeni prilozi', 'şahıs → şahsen · nisbet → nispeten · takrib → takriben', [
      ['Toplantıya şahsen katılamayacağım, çevrim içi bağlanacağım.', 'I won\'t be able to attend the meeting in person; I\'ll join online. // Ich kann nicht persönlich teilnehmen. // Neću moći lično prisustvovati sastanku, priključit ću se online.'],
    ]],
    ['Native alternatives // Einheimische Alternativen // Domaće alternative', 'tamamen → tümüyle · kısmen → bir ölçüde · takriben → yaklaşık', [
      ['Proje bir ölçüde başarılı oldu.', 'The project was partly successful. // Das Projekt war teilweise erfolgreich. // Projekat je djelimično uspio.'],
    ]],
    ['Colloquial resmen // Umgangssprachliches resmen // Kolokvijalno resmen', 'Resmen … = downright', [
      ['Bu fiyatlar resmen soygun!', 'These prices are downright robbery! // Diese Preise sind regelrecht Raub! // Ove cijene su prava pljačka!'],
    ]],
  ],
  mist: [
    ['Sana telefonen haber veririm.', 'Sana telefonla haber veririm.', '-en does not attach to Western or native words. // Kein -en an fremde/einheimische Stämme. // -en ne ide uz zapadne ni domaće riječi.'],
    ['Ayrıyeten bir dilekçe de verdim.', 'Ayrıca bir dilekçe de verdim.', 'Ayrıyeten is a non-standard hybrid. // Nichtstandard. // Nestandardni hibrid.'],
    ['Katiyen kabul ediyorum.', 'Kesinlikle kabul ediyorum. / Katiyen kabul etmiyorum.', 'Katiyen normally goes with a negative verb. // Katiyen + Verneinung. // Katiyen uz negaciju.'],
  ],
  x: [
    M('word_matching', [['takriben', 'yaklaşık'], ['bilhassa', 'özellikle'], ['ekseriya', 'çoğunlukla'], ['nispeten', 'görece'], ['tamamen', 'tümüyle']]),
    C('correct_sentence_selection', 'Which sentence is standard Turkish? // Welcher Satz ist Standard? // Koja rečenica je standardna?', ['Size telefonla bilgi vereceğim.', 'Size telefonen bilgi vereceğim.', 'Size ayrıyeten bilgi vereceğim.'], 0),
    Z('fill_blank', 'Bu teklifi ___ kabul etmiyoruz.', ['katiyen :: katiyen,kısmen,takriben']),
    K('word_categorization', [['everyday // alltäglich // svakodnevno', ['tamamen', 'zaten', 'aslen']], ['formal / old-fashioned // formell / altmodisch // formalno / zastarjelo', ['binaenaleyh', 'mamafih', 'ekseriya']]]),
    I('sentence_transformation', 'Replace with a native/neutral word: Takriben iki yüz kişi katıldı. → … iki yüz kişi katıldı. // Ersetze. // Zamijeni.', 'Yaklaşık iki yüz kişi katıldı.|Aşağı yukarı iki yüz kişi katıldı.'),
  ],
  rel: 'word-formation formal-register academic-nominalization ottoman-loan-patterns',
};
