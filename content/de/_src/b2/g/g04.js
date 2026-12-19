const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-nominalization', cat: 'word-formation',
  title: 'Nominalization: from verbal to nominal style // Adlaştırma: fiil üslubundan ad üslubuna // Nominalizacija: od glagolskog ka nominalnom stilu',
  exp: {
    en: `Reports, presentations and official texts prefer **nouns** where everyday speech uses **verbs**. This "nominal style" is compact and objective.

**1. Forming nouns**
| from | suffix / pattern | example |
|---|---|---|
| verb | **-ung** (f) | entwickeln → die **Entwicklung**, prüfen → die **Prüfung** |
| verb | infinitive (n) | wandern → das **Wandern** |
| verb | stem / vowel change (m) | steigen → der **Anstieg**, beschließen → der **Beschluss**, verkaufen → der **Verkauf** |
| verb | **-e, -t** | helfen → die **Hilfe**, ankommen → die **Ankunft** |
| adjective | **-heit, -keit** (f) | sicher → die **Sicherheit**, möglich → die **Möglichkeit** |
| adjective | adjective noun (n) | neu → das **Neue** |

**2. Subject and object become genitive (or von + dative)**
*Die Firma entwickelt ein Produkt.* → *die Entwicklung **eines Produkts** (durch die Firma)*
*Die Preise steigen.* → *der Anstieg **der Preise***

**3. Clauses become prepositional phrases**
| clause | nominal |
|---|---|
| **nachdem** wir die Daten geprüft hatten | **nach** der Prüfung der Daten |
| **während** die Messe läuft | **während** der Messe |
| **weil** die Kosten steigen | **wegen** der steigenden Kosten / **aufgrund** des Kostenanstiegs |
| **wenn** man es richtig nutzt | **bei** richtiger Nutzung |
| **obwohl** es Kritik gab | **trotz** der Kritik |
| **um** Kosten **zu** senken | **zur** Senkung der Kosten |
| **bevor** das Produkt eingeführt wird | **vor** der Einführung des Produkts |

Adverbs become adjectives: *schnell liefern → die **schnelle** Lieferung*.

Use nominal style in slides, reports and formal letters; in speech, too many nouns sound stiff – mix both styles.`,
    tr: `Raporlar, sunumlar ve resmî metinler, günlük dilin **fiil** kullandığı yerde **ad** tercih eder. Bu "ad üslubu" kısa ve nesneldir. Türkçede de benzer bir süreç vardır: *geliştirmek → geliştirme*, *ürünün geliştirilmesi*.

**1. Ad türetme**
| kaynak | ek / kalıp | örnek |
|---|---|---|
| fiil | **-ung** (dişil) | entwickeln → die **Entwicklung** (geliştirme) |
| fiil | mastar (nötr) | wandern → das **Wandern** |
| fiil | kök / ünlü değişimi (eril) | steigen → der **Anstieg** (artış) |
| fiil | **-e, -t** | helfen → die **Hilfe**, ankommen → die **Ankunft** |
| sıfat | **-heit, -keit** (dişil) | sicher → die **Sicherheit** (güvenlik) |

**2. Özne ve nesne genitif olur (ya da von + datif)**
*Die Preise steigen.* → *der Anstieg **der Preise*** — fiyatların artışı (Türkçe tamlama gibi: *fiyatların artışı*).

**3. Yan cümleler edatlı öbeklere dönüşür**
| yan cümle | ad üslubu |
|---|---|
| **nachdem** wir die Daten geprüft hatten | **nach** der Prüfung der Daten (verilerin incelenmesinden sonra) |
| **weil** die Kosten steigen | **wegen** / **aufgrund** des Kostenanstiegs |
| **wenn** man es richtig nutzt | **bei** richtiger Nutzung |
| **obwohl** es Kritik gab | **trotz** der Kritik |
| **um** Kosten **zu** senken | **zur** Senkung der Kosten |
| **bevor** das Produkt eingeführt wird | **vor** der Einführung des Produkts |

Zarflar sıfata dönüşür: *schnell liefern → die **schnelle** Lieferung*. Konuşmada çok fazla ad katı durur; iki üslubu karıştırın.`,
    bs: `Izvještaji, prezentacije i službeni tekstovi koriste **imenice** tamo gdje svakodnevni govor koristi **glagole**. Taj "nominalni stil" je sažet i objektivan. I bosanski ga poznaje iz administrativnog jezika: *razvijati → razvoj*, *nakon provjere podataka*.

**1. Tvorba imenica**
| od | nastavak / obrazac | primjer |
|---|---|---|
| glagol | **-ung** (ž. rod) | entwickeln → die **Entwicklung** (razvoj) |
| glagol | infinitiv (sr. rod) | wandern → das **Wandern** (planinarenje) |
| glagol | osnova / promjena samoglasnika (m. rod) | steigen → der **Anstieg** (porast) |
| glagol | **-e, -t** | helfen → die **Hilfe**, ankommen → die **Ankunft** |
| pridjev | **-heit, -keit** (ž. rod) | sicher → die **Sicherheit** (sigurnost) |

**2. Subjekat i objekat prelaze u genitiv (ili von + dativ)**
*Die Preise steigen.* → *der Anstieg **der Preise*** — porast cijena (kao u bosanskom genitivu).

**3. Zavisne rečenice postaju prijedložne fraze**
| rečenica | nominalno |
|---|---|
| **nachdem** wir die Daten geprüft hatten | **nach** der Prüfung der Daten (nakon provjere podataka) |
| **weil** die Kosten steigen | **wegen** / **aufgrund** des Kostenanstiegs |
| **wenn** man es richtig nutzt | **bei** richtiger Nutzung (pri pravilnoj upotrebi) |
| **obwohl** es Kritik gab | **trotz** der Kritik (uprkos kritici) |
| **um** Kosten **zu** senken | **zur** Senkung der Kosten (radi smanjenja troškova) |
| **bevor** das Produkt eingeführt wird | **vor** der Einführung des Produkts |

Prilozi postaju pridjevi: *schnell liefern → die **schnelle** Lieferung*. U govoru previše imenica zvuči kruto – miješajte oba stila.`,
  },
  rules: [
    ['-ung, -heit, -keit nouns are feminine // -ung, -heit, -keit adları dişildir // Imenice na -ung, -heit, -keit su ženskog roda',
     'die Entwicklung, die Sicherheit, die Möglichkeit; plural -en. // Çoğul -en. // Množina -en.',
     [['Die Entwicklung neuer Produkte dauert oft Jahre.', "The development of new products often takes years. // Yeni ürünlerin geliştirilmesi çoğu zaman yıllar sürer. // Razvoj novih proizvoda često traje godinama."]]],
    ['Genitive attribute replaces subject/object // Genitif tamlayan özne/nesnenin yerini alır // Genitivni atribut zamjenjuje subjekat/objekat',
     'Ein Unternehmen gründen → die Gründung eines Unternehmens. // Bir şirket kurmak → bir şirketin kuruluşu. // Osnovati preduzeće → osnivanje preduzeća.',
     [['Die Einführung der Software ist für Mai geplant.', "The introduction of the software is planned for May. // Yazılımın kullanıma sunulması mayıs için planlanıyor. // Uvođenje softvera planirano je za maj."]]],
    ['Conjunction → preposition // Bağlaç → edat // Veznik → prijedlog',
     'nachdem → nach, während → während, weil → wegen/aufgrund, obwohl → trotz, wenn → bei, um … zu → zur/zum. // Aynı anlam, daha kısa yapı. // Isto značenje, kraća struktura.',
     [['Nach Abschluss der Testphase entscheiden wir über die Einführung.', "After the test phase has been completed, we'll decide on the introduction. // Test aşamasının tamamlanmasından sonra kullanıma sunma hakkında karar vereceğiz. // Nakon završetka testne faze odlučit ćemo o uvođenju."]]],
  ],
  mist: [
    ['die Entwicklung von das Produkt', 'die Entwicklung des Produkts', 'Genitive (or von + dative: von dem Produkt). // Genitif (ya da von + datif). // Genitiv (ili von + dativ).'],
    ['der Entwicklung', 'die Entwicklung', '-ung nouns are feminine. // -ung adları dişildir. // Imenice na -ung su ženskog roda.'],
    ['wegen die Kosten steigen', 'wegen der steigenden Kosten', 'A preposition needs a noun phrase, not a clause. // Edat bir ad öbeğine ihtiyaç duyar, cümleye değil. // Prijedlog traži imeničku frazu, ne rečenicu.'],
  ],
  x: [
    M('word_matching', [['entwickeln', 'die Entwicklung'], ['steigen', 'der Anstieg'], ['ankommen', 'die Ankunft'], ['möglich', 'die Möglichkeit'], ['sicher', 'die Sicherheit']]),
    I('sentence_transformation', 'Nominalisieren Sie: Nachdem wir die Daten ausgewertet hatten, …', ['Nach der Auswertung der Daten …', 'Nach der Auswertung der Daten']),
    Z('fill_blank', '___ der hohen Nachfrage verlängern wir die Aktion. (weil die Nachfrage hoch ist)', [['Wegen', ['Wegen', 'Weil', 'Trotz']]]),
    C('article_selection', '___ Einführung des neuen Systems verlief problemlos.', ['Die', 'Der', 'Das'], 0),
  ],
  rel: ['de-g-funktionsverbgefuege', 'de-g-genitive-case', 'de-g-nominalized-infinitives', 'de-g-noun-suffixes'],
},
];
