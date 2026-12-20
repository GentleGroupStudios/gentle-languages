const { C, Z, I, K } = require('../h');
module.exports = {
  id: 'tr-g-postpositions-advanced', level: 'B2', cat: 'postpositions',
  t: 'Advanced postpositions // Fortgeschrittene Postpositionen // Napredne postpozicije', tr: 'ileri düzey edatlar ve edat öbekleri',
  e: {
    en: `Formal Turkish uses many postpositions and postpositional phrases. The key is **which case** the preceding word takes.

| postposition | case | meaning | example |
|---|---|---|---|
| **açısından / bakımından / yönünden** | bare noun (pronoun: genitive + possessive) | in terms of | Maliyet **açısından** · **benim açımdan** |
| **itibaren** | ablative -DAn | from … on | Ocak**tan itibaren** |
| **dolayı** | ablative -DAn | because of | Kar**dan dolayı** · geç kaldığı**ndan dolayı** |
| **rağmen / karşın** | dative -A | despite | Yağmur**a rağmen** · çalışması**na rağmen** |
| **göre** | dative -A | according to; compared to | Anket**e göre** · geçen yıl**a göre** |
| **dair / ilişkin** | dative -A | concerning (formal) | Proje**ye dair** sorular |
| **yönelik** | dative -A | aimed at | Genç**lere yönelik** kampanya |
| **nazaran / oranla** | dative -A | compared with (formal) | Geçen yıl**a nazaran** |
| **boyunca** | bare noun | throughout | Sunum **boyunca** |
| **uyarınca** | bare noun | in accordance with | Yönetmelik **uyarınca** |
| **itibarıyla** | bare noun | as of | Bugün **itibarıyla** |

**Clauses:** -mAsInA rağmen (*Çok çalışmasına rağmen…*), -DIğIndAn dolayı (*Mikrofon çalışmadığından dolayı…*).

**Register:** in everyday speech *hakkında* often replaces *dair/ilişkin*, *için* replaces *yönelik*, and *ama yine de* replaces *rağmen*.`,
    de: `Entscheidend ist der **Kasus** vor der Postposition:
- **Ablativ -DAn:** itibaren (ab), dolayı (wegen): *Ocaktan itibaren · Kardan dolayı*
- **Dativ -A:** rağmen/karşın (trotz), göre (laut; verglichen mit), dair/ilişkin (betreffend), yönelik (gerichtet an), nazaran/oranla (verglichen mit): *Yağmura rağmen · Gençlere yönelik*
- **Nomen ohne Endung:** açısından/bakımından/yönünden (hinsichtlich), boyunca (während), uyarınca (gemäß), itibarıyla (Stand); Pronomen: *benim açımdan*.

Mit Sätzen: *-mAsInA rağmen*, *-DIğIndAn dolayı*. Mündlich einfacher: hakkında, için, ama yine de.`,
    bs: `Ključan je **padež** ispred postpozicije:
- **Ablativ -DAn:** itibaren (od … nadalje), dolayı (zbog): *Ocaktan itibaren · Kardan dolayı*
- **Dativ -A:** rağmen/karşın (uprkos), göre (prema; u poređenju s), dair/ilişkin (u vezi s), yönelik (usmjeren na), nazaran/oranla (u poređenju s): *Yağmura rağmen · Gençlere yönelik*
- **Imenica bez nastavka:** açısından/bakımından/yönünden (u pogledu), boyunca (tokom), uyarınca (u skladu s), itibarıyla (zaključno s); zamjenice: *benim açımdan*.

S rečenicama: *-mAsInA rağmen*, *-DIğIndAn dolayı*. U govoru jednostavnije: hakkında, için, ama yine de.`,
  },
  rules: [
    ['Ablative // Ablativ // Ablativ', '-DAn itibaren · -DAn dolayı', [
      ['Saat sekizden itibaren kapılar açık olacak.', 'The doors will be open from eight o\'clock on. // Ab acht Uhr sind die Türen offen. // Vrata će biti otvorena od osam sati.'],
    ]],
    ['Dative // Dativ // Dativ', '-A rağmen · -A yönelik · -A dair', [
      ['Uyarılara rağmen kimse yavaşlamadı.', 'Despite the warnings nobody slowed down. // Trotz Warnungen bremste niemand. // Uprkos upozorenjima niko nije usporio.'],
      ['Yeni başlayanlara yönelik bir kurs açıldı.', 'A course aimed at beginners has been opened. // Ein Kurs für Anfänger wurde eröffnet. // Otvoren je kurs namijenjen početnicima.'],
    ]],
    ['Bare noun / pronoun // Nomen / Pronomen // Imenica / zamjenica', 'açısından · boyunca · sizin açınızdan', [
      ['Sizin açınızdan hangi tarih daha uygun?', 'Which date suits you better? // Welches Datum passt Ihnen besser? // Koji datum vama više odgovara?'],
    ]],
  ],
  mist: [
    ['Yağmurdan rağmen geldi.', 'Yağmura rağmen geldi.', 'rağmen takes the dative. // rağmen + Dativ. // rağmen + dativ.'],
    ['Pazartesiye itibaren', 'Pazartesiden itibaren', 'itibaren takes the ablative. // itibaren + Ablativ. // itibaren + ablativ.'],
    ['Ben açısından', 'Benim açımdan', 'With pronouns use genitive + possessive. // Pronomen: Genitiv + Possessiv. // Zamjenice: genitiv + posvojni nastavak.'],
  ],
  x: [
    Z('affix_exercise', 'Bugün___ itibaren · Gürültü___ dolayı · Sorunlar___ rağmen · Öğrenciler___ yönelik', ['den :: den,e,de', 'den :: den,e,ü', 'a :: a,dan,ı', 'e :: e,den,i']),
    C('case_selection', 'Ankete ___ çoğu kişi memnun.', ['göre', 'itibaren', 'dolayı'], 0),
    K('word_categorization', [['+ ablative // + Ablativ // + ablativ', ['itibaren', 'dolayı']], ['+ dative // + Dativ // + dativ', ['rağmen', 'yönelik', 'dair']]]),
    I('sentence_transformation', 'Use -mAsInA rağmen: Hazırlandı ama heyecanlandı. → Hazırlanmasına … // Mit rağmen. // S rağmen.', 'Hazırlanmasına rağmen heyecanlandı.|Hazırlanmasına karşın heyecanlandı.'),
  ],
  rel: 'postpositions-basic purpose-mek-icin concessive-ragmen concessive-clauses causal-clauses formal-register',
};
