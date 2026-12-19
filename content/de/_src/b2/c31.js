const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R } = require('../h');

module.exports = {
  1: {
    i: "World trade: export, supply chain, customs. // Dünya ticareti: ihracat, tedarik zinciri, gümrük. // Svjetska trgovina: izvoz, lanac snabdijevanja, carina.",
    v: [
      n('Welthandel', 'm', '(kein Plural)', "world trade // dünya ticareti // svjetska trgovina"),
      n('Import', 'm', 'die Importe', "import // ithalat // uvoz"),
      n('Zoll', 'm', 'die Zölle', "customs duty, tariff; customs // gümrük vergisi; gümrük // carina"),
      n('Rohstoff', 'm', 'die Rohstoffe', "raw material // hammadde // sirovina"),
      n('Handelsabkommen', 'n', 'die Handelsabkommen', "trade agreement // ticaret anlaşması // trgovinski sporazum"),
      n('Konzern', 'm', 'die Konzerne', "corporation, group (of companies) // holding, büyük şirket // koncern"),
      n('Weltmarkt', 'm', '(kein Plural)', "world market // dünya pazarı // svjetsko tržište"),
      vb('verlagern', 'verlagert|verlagerte|hat verlagert', "to relocate, to shift // taşımak, kaydırmak // premjestiti"),
      n('Containerschiff', 'n', 'die Containerschiffe', "container ship // konteyner gemisi // kontejnerski brod"),
      n('Lieferengpass', 'm', 'die Lieferengpässe', "supply shortage, delivery bottleneck // tedarik darboğazı // usko grlo u snabdijevanju"),
    ],
    r: 'export lieferkette hafen wettbewerb',
    s: [
      s('Viele Konzerne haben ihre Produktion in den letzten Jahrzehnten ins Ausland verlagert.', "Many corporations have relocated their production abroad in recent decades. // Birçok büyük şirket son on yıllarda üretimini yurt dışına taşıdı. // Mnogi koncerni su posljednjih decenija premjestili proizvodnju u inostranstvo.", 'verlagert'),
      s('Wenn ein einziges Containerschiff ausfällt, kann es zu Lieferengpässen kommen.', "If a single container ship drops out, there can be supply bottlenecks. // Tek bir konteyner gemisi devre dışı kalırsa tedarik darboğazları yaşanabilir. // Ako samo jedan kontejnerski brod ispadne iz pogona, može doći do uskih grla u snabdijevanju.", 'Lieferengpässen'),
    ],
    x: [
      M('definition_matching', [['der Zoll', 'Abgabe auf importierte Waren'], ['der Rohstoff', 'Material wie Baumwolle, Erz oder Öl'], ['das Handelsabkommen', 'Vertrag zwischen Staaten über Handel'], ['der Lieferengpass', 'eine Ware ist nicht genug verfügbar']]),
      C('antonym_selection', 'Was ist das Gegenteil von „Export“?', ['Import', 'Zoll', 'Konzern'], 0),
      O('sentence_ordering', 'Ordnen Sie die Stationen einer Lieferkette.', 'Rohstoffe werden gewonnen. || In einer Fabrik wird produziert. || Ein Containerschiff transportiert die Ware. || Der Zoll kontrolliert die Lieferung. || Die Ware kommt in den Laden.', { unit: 'sentence' }),
      C('vocabulary_in_context', 'Wegen höherer ___ werden importierte Autos teurer.', ['Zölle', 'Rohstoffe', 'Konzerne'], 0),
    ],
  },
  2: {
    i: "The journey of a pair of jeans: a simplified, typical example. // Bir kot pantolonun yolculuğu: basitleştirilmiş, tipik bir örnek. // Putovanje farmerki: pojednostavljen, tipičan primjer.",
    v: [
      n('Baumwolle', 'f', '(kein Plural)', "cotton // pamuk // pamuk"),
      vb('färben', 'färbt|färbte|hat gefärbt', "to dye // boyamak // bojiti"),
      n('Näherin', 'f', 'die Näherinnen', "seamstress // dikiş işçisi (kadın) // šnajderica|krojačica"),
      n('Textilindustrie', 'f', '(kein Plural)', "textile industry // tekstil sanayii // tekstilna industrija"),
      n('Arbeitsbedingungen', undefined, 'die Arbeitsbedingungen', "working conditions // çalışma koşulları // uslovi rada"),
    ],
    r: 'rohstoff lieferkette fabrik containerschiff',
    rd: rd('Die Reise einer Jeans', 'article', `
Eine Jeans kostet im Laden manchmal weniger als ein Abendessen. Doch bevor sie dort hängt, hat sie oft eine weite Reise hinter sich. Das folgende Beispiel ist vereinfacht; reale Lieferketten sind häufig noch komplizierter und schwer zu durchschauen.

Alles beginnt mit Baumwolle. Sie wächst in warmen Regionen, braucht viel Sonne und – je nach Anbaugebiet – sehr viel Wasser. Nach der Ernte wird die Baumwolle gereinigt und in einem anderen Land zu Garn gesponnen. Ehe aus dem Garn Stoff wird, kann es bereits mehrere Grenzen überquert haben.

Der Stoff wird anschließend gefärbt, bei Jeans meist mit Indigo, und dann in eine Nähfabrik gebracht. Dort arbeiten oft vor allem Frauen. Sobald die Jeans genäht ist, wird sie häufig noch „veredelt“: Sie wird gewaschen, gebleicht oder künstlich abgenutzt, damit sie getragen aussieht. Erst dann tritt sie auf einem Containerschiff die Reise nach Europa an.

Die Arbeitsbedingungen in der Textilindustrie stehen seit Langem in der Kritik: niedrige Löhne, lange Arbeitszeiten und mangelnde Sicherheit. Eine traurige Wende war im Jahr 2013 der Einsturz des Fabrikgebäudes Rana Plaza in Bangladesch, bei dem mehr als 1100 Menschen starben. Seitdem wird intensiver über die Verantwortung von Modefirmen und Verbrauchern diskutiert.

Was kann man als Kundin oder Kunde tun? Siegel können Orientierung geben, garantieren aber nicht alles. Sicher ist: Solange Kleidung extrem billig ist, zahlen andere einen Teil des Preises.`,
      [['das Garn', "yarn // iplik // pređa"], ['spinnen', "to spin // eğirmek // presti"], ['veredeln', "to finish, to refine // işlemek, kaliteyi artırmak // oplemeniti|doraditi"], ['der Einsturz', "collapse // çökme // urušavanje"], ['die Wende', "turning point // dönüm noktası // prekretnica"]],
      [
        q('main_idea', 'Was zeigt der Text?', ['dass eine Jeans eine lange Lieferkette mit sozialen Problemen hinter sich hat', 'wie man Jeans selbst näht', 'warum Jeans blau sein müssen'], 0),
        q('specific_information', 'Was geschah 2013 in Bangladesch?', ['Das Fabrikgebäude Rana Plaza stürzte ein; mehr als 1100 Menschen starben.', 'Eine neue Fabrik wurde eröffnet.', 'Baumwolle wurde verboten.'], 0),
        q('mc_comprehension', 'Was bedeutet der letzte Satz des Textes?', ['Die niedrigen Preise werden auch durch schlechte Bedingungen für andere ermöglicht.', 'Andere Kunden zahlen mehr an der Kasse.', 'Kleidung wird bald teurer.'], 0),
        TF('Laut Text garantieren Siegel, dass alle Arbeitsbedingungen gut sind.', false),
        q('contextual_vocabulary', '„Sie tritt die Reise an“ bedeutet:', ['Sie beginnt die Reise.', 'Sie beendet die Reise.', 'Sie verschiebt die Reise.'], 0),
      ]),
    x: [
      O('sentence_ordering', 'Ordnen Sie die Stationen der Jeans.', 'Baumwolle wird geerntet. || Die Baumwolle wird zu Garn gesponnen. || Der Stoff wird gefärbt. || Die Jeans wird genäht. || Die Jeans wird veredelt. || Ein Schiff bringt sie nach Europa.', { unit: 'sentence' }),
    ],
  },
  3: {
    i: "sobald, solange, sooft: as soon as, as long as, whenever. // sobald, solange, sooft. // sobald, solange, sooft: čim, dok god, kad god.",
    g: ['de-g-temporal-connectors-advanced', "sobald = immediately after; solange = during the same time (or: on condition that); sooft = every time. Verb at the end. // sobald = -ır -maz; solange = -dığı sürece; sooft = her ne zaman. // sobald = čim; solange = dok god; sooft = kad god.",
      [['Sooft ich in den Laden gehe, achte ich auf das Siegel.', "Whenever I go into the shop, I look out for the label. // Mağazaya her gittiğimde etikete dikkat ediyorum. // Kad god odem u prodavnicu, pazim na oznaku."]]],
    v: [
      w('sooft', 'conjunction', "whenever, every time // her ne zaman // kad god"),
      w('solange', 'conjunction', "as long as // -dığı sürece // dok god|sve dok"),
      w('sobald', 'conjunction', "as soon as // -ır -maz // čim"),
    ],
    r: 'zoll import',
    s: [
      s('Solange die Transportkosten niedrig bleiben, lohnt sich die Produktion in Asien.', "As long as transport costs stay low, production in Asia pays off. // Taşıma maliyetleri düşük kaldığı sürece Asya'da üretim kârlı. // Dok god troškovi transporta ostanu niski, isplati se proizvodnja u Aziji.", 'Solange'),
    ],
    x: [
      Z('fill_blank', '___ der Zoll die Ware freigegeben hat, wird sie ausgeliefert.', [['Sobald', ['Sobald', 'Solange', 'Sooft']]]),
      Z('fill_blank', '___ ich das Wort „Billiglohn“ höre, denke ich an die Näherinnen.', [['Sooft', ['Sooft', 'Sobald', 'Solange']]]),
      Z('fill_blank', '___ es keine strengeren Regeln gibt, ändert sich wenig.', [['Solange', ['Solange', 'Sobald', 'Ehe']]]),
      I('sentence_transformation', 'Verbinden Sie mit „sobald“: Die Ware ist angekommen. Wir rufen Sie an.', ['Sobald die Ware angekommen ist, rufen wir Sie an.', 'Wir rufen Sie an, sobald die Ware angekommen ist.']),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Solange die Nachfrage hoch ist, steigen die Preise.', 'Solange die Nachfrage ist hoch, steigen die Preise.', 'Solange ist die Nachfrage hoch, steigen die Preise.'], 0),
    ],
  },
  4: {
    i: "ehe, kaum dass, seitdem: before, no sooner than, since. // ehe, kaum dass, seitdem. // ehe, kaum dass, seitdem: prije nego, tek što, otkad.",
    g: ['de-g-temporal-connectors-advanced', "ehe = bevor (formal); kaum dass = no sooner … than (verb at the end) or Kaum + inversion; seitdem = since (often present tense for ongoing states). // ehe = bevor; kaum dass = -ır -maz; seitdem = -den beri. // ehe = bevor; kaum dass = tek što; seitdem = otkad.",
      [['Kaum dass das Gesetz in Kraft war, kündigten die ersten Verbände Klagen an.', "No sooner had the law come into force than the first associations announced lawsuits. // Yasa yürürlüğe girer girmez ilk dernekler dava açacaklarını duyurdu. // Tek što je zakon stupio na snagu, prva udruženja su najavila tužbe."]]],
    v: [
      w('ehe', 'conjunction', "before (formal) // -meden önce // prije nego", { id: 'ehe-konjunktion' }),
      w('kaum dass', 'conjunction', "no sooner … than, hardly … when // -ır -maz // tek što|jedva da"),
      w('in Kraft treten', 'phrase', "to come into force // yürürlüğe girmek // stupiti na snagu"),
    ],
    r: 'verlagern konzern',
    s: [
      s('Ehe ein Handelsabkommen in Kraft tritt, müssen die Parlamente zustimmen.', "Before a trade agreement comes into force, the parliaments must approve it. // Bir ticaret anlaşması yürürlüğe girmeden önce parlamentoların onaylaması gerekir. // Prije nego što trgovinski sporazum stupi na snagu, parlamenti moraju dati saglasnost.", 'Ehe'),
    ],
    x: [
      I('sentence_transformation', 'Formulieren Sie mit „Kaum“ + Inversion: Kaum dass die Fabrik eröffnet war, gab es Streiks.', ['Kaum war die Fabrik eröffnet, gab es Streiks.', 'Kaum war die Fabrik eröffnet, da gab es Streiks.']),
      Z('fill_blank', '___ die Firma ihre Produktion verlagert hat, sind hier 200 Arbeitsplätze verloren gegangen.', [['Seitdem', ['Seitdem', 'Ehe', 'Sooft']]]),
      Z('fill_blank', 'Bitte prüfen Sie die Ware, ___ Sie unterschreiben.', [['ehe', ['ehe', 'seitdem', 'kaum dass']]]),
      M('word_matching', [['ehe', 'bevor'], ['kaum dass', 'sehr kurz nachdem'], ['seitdem', 'von diesem Zeitpunkt an'], ['bis', 'bis zu dem Zeitpunkt, an dem']]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Seitdem ich in Hamburg wohne, arbeite ich im Hafen.', 'Seitdem ich in Hamburg wohne, habe ich im Hafen gearbeitet worden.', 'Seitdem wohne ich in Hamburg, arbeite ich im Hafen.'], 0),
    ],
  },
  5: {
    i: "The Supply Chain Act: a radio explainer. // Tedarik Zinciri Yasası: bir radyo açıklaması. // Zakon o lancu snabdijevanja: radio-objašnjenje.",
    v: [
      n('Sorgfaltspflicht', 'f', 'die Sorgfaltspflichten', "duty of care, due diligence // özen yükümlülüğü // obaveza dužne pažnje"),
      n('Zulieferer', 'm', 'die Zulieferer', "supplier // tedarikçi // dobavljač"),
      n('Menschenrechte', undefined, 'die Menschenrechte', "human rights // insan hakları // ljudska prava"),
      n('Kinderarbeit', 'f', '(kein Plural)', "child labour // çocuk işçiliği // dječiji rad"),
      n('Bürokratie', 'f', '(kein Plural)', "bureaucracy // bürokrasi // birokratija"),
    ],
    r: 'lieferkette in-kraft-treten konzern',
    d: dl("Das Lieferkettengesetz // Tedarik Zinciri Yasası // Zakon o lancu snabdijevanja", "A radio explainer: a presenter asks an economics journalist about the German Supply Chain Act. Not legal advice; the legal situation may change. // Bir radyo açıklaması: sunucu bir ekonomi gazetecisine Alman Tedarik Zinciri Yasası'nı soruyor. Hukuki danışmanlık değildir; hukuki durum değişebilir. // Radio-objašnjenje: voditelj pita ekonomsku novinarku o njemačkom Zakonu o lancu snabdijevanja. Nije pravni savjet; pravna situacija se može promijeniti.", [
      ['Moderator', 'Frau Roth, was regelt das sogenannte Lieferkettengesetz eigentlich?', "Ms Roth, what does the so-called Supply Chain Act actually regulate? // Bayan Roth, Tedarik Zinciri Yasası denen şey aslında neyi düzenliyor? // Gospođo Roth, šta zapravo reguliše takozvani Zakon o lancu snabdijevanja?"],
      ['Journalistin', 'Es verpflichtet große Unternehmen in Deutschland, in ihren Lieferketten auf Menschenrechte und bestimmte Umweltstandards zu achten. Es geht zum Beispiel um Kinderarbeit, Zwangsarbeit oder fehlenden Arbeitsschutz.', "It obliges large companies in Germany to pay attention to human rights and certain environmental standards in their supply chains. It's about child labour, forced labour or a lack of occupational safety, for example. // Almanya'daki büyük şirketleri tedarik zincirlerinde insan haklarına ve belirli çevre standartlarına dikkat etmekle yükümlü kılıyor. Örneğin çocuk işçiliği, zorla çalıştırma veya iş güvenliği eksikliği söz konusu. // Obavezuje velika preduzeća u Njemačkoj da u svojim lancima snabdijevanja paze na ljudska prava i određene ekološke standarde. Radi se npr. o dječijem radu, prisilnom radu ili nedostatku zaštite na radu."],
      ['Moderator', 'Seit wann gilt das?', "Since when has it applied? // Ne zamandan beri geçerli? // Od kada to važi?"],
      ['Journalistin', 'Das Gesetz ist Anfang 2023 in Kraft getreten, zunächst für Unternehmen mit mindestens 3000 Beschäftigten in Deutschland. Seit 2024 gilt es auch für Unternehmen ab 1000 Beschäftigten.', "The law came into force at the beginning of 2023, initially for companies with at least 3,000 employees in Germany. Since 2024 it has also applied to companies with 1,000 or more employees. // Yasa 2023 başında yürürlüğe girdi, önce Almanya'da en az 3000 çalışanı olan şirketler için. 2024'ten beri 1000 ve üzeri çalışanı olan şirketler için de geçerli. // Zakon je stupio na snagu početkom 2023, najprije za preduzeća s najmanje 3000 zaposlenih u Njemačkoj. Od 2024. važi i za preduzeća s 1000 i više zaposlenih."],
      ['Moderator', 'Heißt das, die Firmen haften für alles, was bei jedem Zulieferer passiert?', "Does that mean companies are liable for everything that happens at every supplier? // Bu, şirketlerin her tedarikçide olan her şeyden sorumlu olduğu anlamına mı geliyor? // Znači li to da firme odgovaraju za sve što se dešava kod svakog dobavljača?"],
      ['Journalistin', 'Nein, so weit geht es nicht. Es handelt sich um eine Sorgfaltspflicht: Die Unternehmen müssen Risiken analysieren, vorbeugen und reagieren, sobald sie von Verstößen erfahren. Garantieren können sie nicht, dass nirgends etwas schiefgeht.', "No, it doesn't go that far. It's a duty of care: companies have to analyse risks, take preventive measures and react as soon as they learn of violations. They can't guarantee that nothing ever goes wrong anywhere. // Hayır, o kadar ileri gitmiyor. Bir özen yükümlülüğü söz konusu: Şirketler riskleri analiz etmeli, önlem almalı ve ihlalleri öğrenir öğrenmez tepki vermeli. Hiçbir yerde hiçbir şeyin ters gitmeyeceğini garanti edemezler. // Ne, ne ide tako daleko. Radi se o obavezi dužne pažnje: preduzeća moraju analizirati rizike, preventivno djelovati i reagovati čim saznaju za kršenja. Ne mogu garantovati da nigdje ništa neće poći naopako."],
      ['Moderator', 'Und die Kritik?', "And the criticism? // Peki eleştiriler? // A kritike?"],
      ['Journalistin', 'Die kommt von zwei Seiten. Wirtschaftsverbände beklagen zu viel Bürokratie. Menschenrechtsorganisationen sagen dagegen, das Gesetz gehe nicht weit genug. Auch auf EU-Ebene gibt es Regeln zu diesem Thema; wie es weitergeht, wird politisch weiter diskutiert.', "It comes from two sides. Business associations complain of too much bureaucracy. Human rights organisations, on the other hand, say the law doesn't go far enough. There are also rules on this at EU level; how things will develop is still being debated politically. // İki taraftan geliyor. İş dünyası dernekleri fazla bürokrasiden yakınıyor. İnsan hakları örgütleri ise yasanın yeterince ileri gitmediğini söylüyor. AB düzeyinde de bu konuda kurallar var; nasıl devam edeceği siyasi olarak tartışılmaya devam ediyor. // Dolaze s dvije strane. Privredna udruženja se žale na previše birokratije. Organizacije za ljudska prava, s druge strane, kažu da zakon ne ide dovoljno daleko. I na nivou EU postoje pravila o tome; kako će se dalje razvijati, i dalje se politički raspravlja."],
    ]),
    x: [
      C('dialogue_comprehension', 'Wozu verpflichtet das Gesetz große Unternehmen?', ['in ihren Lieferketten auf Menschenrechte und bestimmte Umweltstandards zu achten', 'nur in Deutschland zu produzieren', 'alle Zulieferer persönlich zu besuchen'], 0),
      C('listen_select', 'Für welche Unternehmen gilt das Gesetz seit 2024?', ['ab 1000 Beschäftigten', 'ab 10 Beschäftigten', 'nur ab 10 000 Beschäftigten'], 0),
      C('dialogue_comprehension', 'Von welchen Seiten kommt Kritik?', ['von Wirtschaftsverbänden und von Menschenrechtsorganisationen', 'nur von Verbrauchern', 'nur von der EU'], 0),
      Z('listen_complete', 'Die Unternehmen müssen reagieren, ___ sie von Verstößen erfahren.', [['sobald', ['sobald', 'solange', 'ehe']]]),
    ],
  },
  6: {
    i: "Is fair trade worth it? A discussion between two friends. // Adil ticaret buna değer mi? İki arkadaş arasında bir tartışma. // Isplati li se fer trgovina? Rasprava dvoje prijatelja.",
    v: [
      n('Aufpreis', 'm', 'die Aufpreise', "extra charge, surcharge // ek ücret // doplata"),
      n('Kleinbauer', 'm', 'die Kleinbauern', "smallholder, small farmer // küçük çiftçi // mali poljoprivrednik"),
      n('Mindestpreis', 'm', 'die Mindestpreise', "minimum price // taban fiyat // minimalna cijena"),
      w('gewissenhaft', 'adjective', "conscientious // vicdanlı, titiz // savjestan"),
      n('Tropfen auf den heißen Stein', 'm', '(kein Plural)', "a drop in the ocean // devede kulak // kap u moru"),
    ],
    r: 'siegel fairtrade armut',
    d: dl("Lohnt sich Fairtrade? // Adil ticaret buna değer mi? // Isplati li se fer trgovina?", "Malik and Johanna in the supermarket, in front of the coffee shelf. // Malik ve Johanna süpermarkette, kahve rafının önünde. // Malik i Johanna u supermarketu, ispred police s kafom.", [
      ['Johanna', 'Ich nehme den hier mit dem Fairtrade-Siegel.', "I'll take this one with the Fairtrade label. // Ben şu adil ticaret etiketli olanı alıyorum. // Uzet ću ovu s Fairtrade oznakom."],
      ['Malik', 'Der kostet aber fast doppelt so viel. Glaubst du wirklich, dass von dem Aufpreis viel bei den Bauern ankommt?', "But that one costs almost twice as much. Do you really believe that much of the extra charge reaches the farmers? // Ama bu neredeyse iki katı pahalı. Ek ücretin büyük kısmının gerçekten çiftçilere ulaştığına inanıyor musun? // Ali ova košta skoro duplo. Zar stvarno vjeruješ da od doplate mnogo stigne do poljoprivrednika?"],
      ['Johanna', 'Nicht alles, klar. Aber soweit ich weiß, bekommen die Kooperativen bei solchen Siegeln einen Mindestpreis und eine zusätzliche Prämie für Gemeinschaftsprojekte. Solange der Weltmarktpreis niedrig ist, ist das eine Absicherung für die Kleinbauern.', "Not all of it, of course. But as far as I know, with labels like that, the cooperatives get a minimum price and an additional premium for community projects. As long as the world market price is low, that's a safeguard for the smallholders. // Hepsi değil tabii. Ama bildiğim kadarıyla bu tür etiketlerde kooperatifler bir taban fiyat ve topluluk projeleri için ek bir prim alıyor. Dünya piyasa fiyatı düşük olduğu sürece bu küçük çiftçiler için bir güvence. // Ne sve, naravno. Ali koliko znam, kod takvih oznaka kooperative dobiju minimalnu cijenu i dodatnu premiju za zajedničke projekte. Dok god je cijena na svjetskom tržištu niska, to je sigurnost za male poljoprivrednike."],
      ['Malik', 'Okay, aber ist das nicht ein Tropfen auf den heißen Stein? Der Anteil fair gehandelter Produkte ist doch winzig.', "Okay, but isn't that a drop in the ocean? The share of fairly traded products is tiny. // Tamam, ama bu devede kulak değil mi? Adil ticaret ürünlerinin payı zaten minicik. // Dobro, ali nije li to kap u moru? Udio fer trgovinskih proizvoda je ipak sićušan."],
      ['Johanna', 'Mag sein. Aber für die Familien, die davon profitieren, ist es kein Tropfen. Und je mehr Leute so kaufen, desto mehr Druck entsteht auf die großen Firmen.', "Maybe. But for the families who benefit, it isn't a drop. And the more people buy like that, the more pressure there is on the big companies. // Olabilir. Ama bundan yararlanan aileler için devede kulak değil. Ve ne kadar çok insan böyle alışveriş yaparsa büyük şirketler üzerinde o kadar baskı oluşur. // Možda. Ali za porodice koje od toga imaju koristi, to nije kap. I što više ljudi tako kupuje, to se stvara veći pritisak na velike firme."],
      ['Malik', 'Hm. Ich finde trotzdem, das sollte nicht nur Aufgabe von gewissenhaften Kunden sein. Da wäre eigentlich die Politik gefragt.', "Hm. I still think it shouldn't just be the job of conscientious customers. That's really something for politicians. // Hmm. Yine de bunun sadece vicdanlı müşterilerin görevi olmaması gerektiğini düşünüyorum. Asıl siyasetin işi bu. // Hm. Ipak mislim da to ne bi trebao biti samo zadatak savjesnih kupaca. Tu bi zapravo politika trebala djelovati."],
      ['Johanna', 'Da stimme ich dir zu. Aber bis die Politik handelt, kaufe ich eben den fairen Kaffee.', "I agree with you there. But until politicians act, I'll just buy the fair coffee. // Bu konuda sana katılıyorum. Ama siyaset harekete geçene kadar ben adil kahveyi alırım. // Tu se slažem s tobom. Ali dok politika ne djeluje, ja ću kupovati fer kafu."],
    ]),
    x: [
      C('dialogue_comprehension', 'Welches Argument nennt Johanna für Fairtrade?', ['Kooperativen erhalten einen Mindestpreis und eine Prämie.', 'Der Kaffee schmeckt besser.', 'Er ist billiger.'], 0),
      C('speaker_intention', 'Was meint Malik mit „ein Tropfen auf den heißen Stein“?', ['Die Wirkung ist zu klein, um viel zu ändern.', 'Der Kaffee ist zu heiß.', 'Es regnet bald.'], 0),
      C('dialogue_comprehension', 'Worin sind sich beide am Ende einig?', ['Auch die Politik sollte handeln.', 'Fairtrade ist sinnlos.', 'Kaffee ist zu teuer.'], 0),
      R('roleplay', "A friend says fair trade products are just a marketing trick. Respond with nuance: acknowledge doubts, give an argument, mention limits. // Bir arkadaşınız adil ticaret ürünlerinin sadece bir pazarlama hilesi olduğunu söylüyor. Dengeli cevap verin. // Prijatelj kaže da su fer trgovinski proizvodi samo marketinški trik. Odgovorite nijansirano.", [
        ['Freund', 'Fairtrade ist doch nur Marketing, damit wir ein gutes Gewissen haben.', "Fair trade is just marketing so that we have a clear conscience. // Adil ticaret sadece vicdanımız rahat olsun diye yapılan bir pazarlama. // Fer trgovina je samo marketing da bismo imali mirnu savjest."],
        { learner: true, speaker: 'Sie', t: 'Ich verstehe deine Skepsis, nicht jedes Siegel ist gleich streng. Aber bei manchen Siegeln bekommen die Bauern einen Mindestpreis.' },
        ['Freund', 'Und das ändert wirklich etwas?', "And that really changes something? // Bu gerçekten bir şey değiştiriyor mu? // I to stvarno nešto mijenja?"],
        { learner: true, speaker: 'Sie', t: 'Für einzelne Familien schon. Die großen Probleme löst es allein natürlich nicht – dafür braucht es auch Gesetze.' },
      ]),
    ],
  },
  7: {
    i: "Winners and losers of globalisation: vocabulary for a nuanced discussion. // Küreselleşmenin kazananları ve kaybedenleri. // Dobitnici i gubitnici globalizacije.",
    v: [
      n('Globalisierung', 'f', '(kein Plural)', "globalisation // küreselleşme // globalizacija"),
      n('Schwellenland', 'n', 'die Schwellenländer', "emerging economy // gelişmekte olan ülke // zemlja u razvoju (u usponu)"),
      n('Mittelschicht', 'f', 'die Mittelschichten', "middle class // orta sınıf // srednja klasa"),
      n('Billiglohn', 'm', 'die Billiglöhne', "low wage // düşük ücret // niska plata"),
      n('Abwanderung', 'f', '(kein Plural)', "migration away, relocation // göç, taşınma // odlazak|iseljavanje"),
      vb('profitieren', 'profitiert|profitierte|hat profitiert', "to benefit, to profit // yararlanmak // profitirati|imati koristi"),
      n('Strukturwandel', 'm', '(kein Plural)', "structural change // yapısal dönüşüm // strukturne promjene"),
    ],
    r: 'ungleichheit wohlstand armut abhaengigkeit',
    s: [
      s('In vielen Schwellenländern ist durch den Welthandel eine neue Mittelschicht entstanden.', "In many emerging economies, a new middle class has emerged through world trade. // Birçok gelişmekte olan ülkede dünya ticareti sayesinde yeni bir orta sınıf oluştu. // U mnogim zemljama u usponu kroz svjetsku trgovinu nastala je nova srednja klasa.", 'Schwellenländern'),
      s('Gleichzeitig hat die Abwanderung von Industrie in manchen Regionen zu einem schmerzhaften Strukturwandel geführt.', "At the same time, the relocation of industry has led to painful structural change in some regions. // Aynı zamanda sanayinin göçü bazı bölgelerde acı bir yapısal dönüşüme yol açtı. // Istovremeno je odlazak industrije u nekim regijama doveo do bolnih strukturnih promjena.", 'Strukturwandel'),
    ],
    x: [
      K('word_categorization', [['oft Gewinner', ['exportstarke Unternehmen', 'Verbraucher durch günstige Preise', 'Teile der Mittelschicht in Schwellenländern']], ['oft Verlierer', ['Beschäftigte in abgewanderten Industrien', 'Arbeiterinnen mit Billiglöhnen ohne Schutz']]]),
      M('definition_matching', [['das Schwellenland', 'ein Land auf dem Weg zum Industrieland'], ['der Strukturwandel', 'grundlegende Veränderung der Wirtschaft einer Region'], ['profitieren', 'einen Vorteil haben'], ['die Abwanderung', 'Firmen oder Menschen gehen weg']]),
      C('vocabulary_in_context', 'Von niedrigen Preisen ___ vor allem die Verbraucher.', ['profitieren', 'verlagern', 'färben'], 0),
      I('vocabulary_recall', 'Wie heißt der Prozess der weltweiten Vernetzung von Wirtschaft und Kultur? (Nomen mit Artikel)', ['die Globalisierung']),
    ],
  },
  8: {
    i: "Export champion? Germany as an export nation. // İhracat şampiyonu mu? İhracatçı ülke olarak Almanya. // Svjetski prvak u izvozu? Njemačka kao izvozna zemlja.",
    v: [
      n('Exportweltmeister', 'm', '(kein Plural)', "world export champion // ihracat dünya şampiyonu // svjetski prvak u izvozu"),
      n('Maschinenbau', 'm', '(kein Plural)', "mechanical engineering // makine mühendisliği/sanayii // mašinogradnja"),
      n('Mittelstand', 'm', '(kein Plural)', "small and medium-sized businesses // orta ölçekli işletmeler // mala i srednja preduzeća"),
      w('exportabhängig', 'adjective', "export-dependent // ihracata bağımlı // ovisan o izvozu"),
    ],
    r: 'export import weltmarkt abhaengigkeit',
    rd: rd('Exportweltmeister?', 'culture', `
Lange Zeit bezeichneten deutsche Medien das eigene Land gern als „Exportweltmeister“. Gemeint war, dass Deutschland dem Wert nach mehr Waren exportierte als jedes andere Land. Diesen Titel hat inzwischen China übernommen; auch die USA exportieren mehr. Trotzdem gehört Deutschland weiterhin zu den größten Exportnationen der Welt.

Zu den wichtigsten Exportgütern zählen Autos und Autoteile, Maschinen sowie chemische und pharmazeutische Produkte. Bekannt sind nicht nur große Konzerne, sondern auch viele mittelständische Firmen, die in ihrer Nische zu den Weltmarktführern gehören – etwa bei Spezialmaschinen oder Messtechnik. Oft sind sie in kleineren Städten zu Hause und außerhalb ihrer Branche kaum bekannt.

Die starke Exportorientierung hat Vorteile: Sie sichert viele Arbeitsplätze und hat zum Wohlstand beigetragen. Sie hat aber auch Schattenseiten. Ein exportabhängiges Land ist verwundbar, sobald sich die Weltwirtschaft abschwächt, Handelskonflikte entstehen oder Lieferketten unterbrochen werden. Zudem kritisieren manche Ökonomen und Handelspartner, dass Deutschland dauerhaft viel mehr exportiert als importiert.

Ob die Exportstärke in Zukunft erhalten bleibt, hängt von vielen Faktoren ab: vom Strukturwandel in der Autoindustrie, von Energiepreisen, vom Fachkräftemangel und davon, wie offen die Weltmärkte bleiben.`,
      [['dem Wert nach', "in terms of value // değer bakımından // po vrijednosti"], ['die Nische', "niche // niş // niša"], ['die Schattenseite', "downside // olumsuz yan // loša strana"], ['verwundbar', "vulnerable // savunmasız // ranjiv"], ['sich abschwächen', "to weaken, to slow down // zayıflamak // oslabiti"]],
      [
        q('main_idea', 'Was ist das Thema des Textes?', ['Deutschlands Rolle als Exportnation mit Vor- und Nachteilen', 'die Geschichte der Weltmeisterschaft', 'Urlaub im Ausland'], 0),
        q('specific_information', 'Welche Länder exportieren laut Text heute mehr als Deutschland?', ['China und die USA', 'Österreich und die Schweiz', 'kein Land'], 0),
        q('mc_comprehension', 'Warum ist ein exportabhängiges Land verwundbar?', ['weil Krisen der Weltwirtschaft oder Handelskonflikte es stark treffen', 'weil es zu wenig produziert', 'weil es keine Häfen hat'], 0),
        TF('Laut Text sind alle wichtigen deutschen Exportfirmen große Konzerne.', false),
        q('contextual_vocabulary', 'Was bedeutet „Weltmarktführer in ihrer Nische“?', ['in einem speziellen Bereich weltweit die Nummer eins', 'der größte Supermarkt der Welt', 'ein Unternehmen ohne Kunden'], 0),
      ]),
    x: [
      P('answer_spoken_question', { q: 'Was exportiert Ihr Herkunftsland oder ein Land, das Sie gut kennen? Ist das Land eher export- oder importabhängig? Sprechen Sie ca. eine Minute und kennzeichnen Sie Unsicherheiten („soweit ich weiß …“).', model: 'Soweit ich weiß, exportiert mein Herkunftsland vor allem Metalle, Holz und Möbel. Gleichzeitig werden viele Konsumgüter importiert, zum Beispiel Elektronik und Autos. Ich glaube, das Land ist eher importabhängig. Viele Familien sind außerdem auf Geld von Verwandten im Ausland angewiesen.' }, { hint: 'Soweit ich weiß … / Vor allem … / Ich glaube, … // Bildiğim kadarıyla … // Koliko znam …' }),
    ],
  },
  9: {
    i: "Globalisation – curse or blessing? Writing an argumentative essay. // Küreselleşme – lanet mi nimet mi? Tartışmacı bir deneme yazmak. // Globalizacija – prokletstvo ili blagoslov? Pisanje argumentativnog eseja.",
    g: ['de-g-temporal-connectors-advanced', "Temporal connectors give an essay a clear time logic: Seitdem …, solange …, sobald …, ehe … // Zaman bağlaçları denemeye net bir zaman mantığı verir. // Vremenski veznici daju eseju jasnu vremensku logiku.",
      [['Solange Produkte so billig sind, werden die wahren Kosten verdrängt.', "As long as products are so cheap, the true costs are pushed out of mind. // Ürünler bu kadar ucuz olduğu sürece gerçek maliyetler göz ardı edilir. // Dok god su proizvodi tako jeftini, pravi troškovi se potiskuju."]]],
    v: [n('Fluch', 'm', 'die Flüche', "curse // lanet // prokletstvo"), n('Segen', 'm', 'die Segen', "blessing // nimet, kutsama // blagoslov")],
    r: 'globalisierung welthandel lieferkette schwellenland profitieren strukturwandel menschenrechte sorgfaltspflicht',
    x: [
      W('essay', "Write an argumentative essay 'Globalisierung – Fluch oder Segen?' (200–250 words): introduction, arguments for and against with examples, your own nuanced position, conclusion. Use at least four temporal connectors from this chapter (sobald, solange, seitdem, ehe, kaum dass, bis, sooft). Avoid invented statistics. // 'Küreselleşme – lanet mi nimet mi?' başlıklı tartışmacı bir deneme yazın (200–250 sözcük). Uydurma istatistik kullanmayın. // Napišite argumentativni esej 'Globalizacija – prokletstvo ili blagoslov?' (200–250 riječi). Bez izmišljenih statistika.", 200, 250, ['task', 'structure', 'coherence', 'grammar', 'vocabulary'],
        'Globalisierung – Fluch oder Segen?\n\nOb Smartphone, Kaffee oder Jeans: Kaum ein Produkt in unserem Alltag ist ausschließlich in einem Land entstanden. Seitdem Waren immer billiger um die Welt transportiert werden können, ist die Wirtschaft eng vernetzt. Doch ist das gut oder schlecht?\n\nFür die Globalisierung spricht zunächst, dass viele Produkte für Verbraucher günstiger geworden sind. Außerdem ist in einigen Schwellenländern eine neue Mittelschicht entstanden, und Millionen Menschen haben Arbeit gefunden. Auch der Austausch von Ideen und Kulturen ist leichter geworden.\n\nAndererseits hat die Globalisierung deutliche Schattenseiten. Solange Unternehmen vor allem auf niedrige Kosten achten, werden Arbeiterinnen schlecht bezahlt und Umweltstandards umgangen. In Industrieregionen sind Arbeitsplätze verloren gegangen, sobald Firmen ihre Produktion verlagert haben. Zudem hat sich gezeigt, wie verwundbar lange Lieferketten sind.\n\nMeiner Meinung nach ist die Globalisierung weder nur Fluch noch nur Segen. Entscheidend ist, wie sie gestaltet wird. Ehe man den Welthandel grundsätzlich ablehnt, sollte man ihn fairer machen – etwa durch Gesetze zu Sorgfaltspflichten und durch bewussteren Konsum.\n\nZusammenfassend lässt sich sagen: Bis alle von der Globalisierung profitieren, ist es noch ein weiter Weg. Aber es lohnt sich, ihn zu gehen.',
        ["introduction with topic question // konu sorusuyla giriş // uvod s pitanjem teme", "arguments for with example // örnekli lehte argümanlar // argumenti za s primjerom", "arguments against with example // örnekli aleyhte argümanlar // argumenti protiv s primjerom", "own nuanced position // kendi dengeli görüşünüz // vlastiti nijansirani stav", "four temporal connectors // dört zaman bağlacı // četiri vremenska veznika", "no invented numbers // uydurma rakam yok // bez izmišljenih brojki"]),
    ],
  },
  10: {
    i: "Review: globalisation and temporal connectors. // Tekrar: küreselleşme ve zaman bağlaçları. // Ponavljanje: globalizacija i vremenski veznici.",
    g: ['de-g-temporal-clauses', "Basic temporal clauses: als (single event in the past), wenn (repeated/future), während (at the same time), nachdem (after – Plusquamperfekt/Perfekt), bevor (before). // Temel zaman cümleleri: als, wenn, während, nachdem, bevor. // Osnovne vremenske rečenice: als, wenn, während, nachdem, bevor.",
      [['Nachdem die Ware verladen worden war, legte das Schiff ab.', "After the goods had been loaded, the ship set sail. // Mallar yüklendikten sonra gemi limandan ayrıldı. // Nakon što je roba utovarena, brod je isplovio."]]],
    r: 'welthandel import zoll rohstoff handelsabkommen konzern verlagern containerschiff lieferengpass baumwolle faerben naeherin textilindustrie sooft solange sobald ehe-konjunktion kaum-dass in-kraft-treten sorgfaltspflicht zulieferer kinderarbeit buerokratie aufpreis kleinbauer mindestpreis globalisierung schwellenland mittelschicht profitieren strukturwandel maschinenbau mittelstand exportabhaengig',
    x: [
      Z('multiple_blanks', '___ die Preise niedrig sind, kaufen viele billig ein. ___ ein Skandal bekannt wird, ändern manche ihr Verhalten – aber nur kurz.', [['Solange', ['Solange', 'Sobald', 'Ehe']], ['Sobald', ['Sobald', 'Solange', 'Bis']]]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Kaum war das Schiff im Hafen, begann der Zoll mit der Kontrolle.', 'Kaum das Schiff war im Hafen, begann der Zoll mit der Kontrolle.', 'Kaum dass war das Schiff im Hafen, begann der Zoll mit der Kontrolle.'], 0),
      Z('fill_blank', '___ ich ein Kind war, gab es im Supermarkt kaum Fairtrade-Produkte.', [['Als', ['Als', 'Wenn', 'Sooft']]]),
      M('definition_matching', [['die Sorgfaltspflicht', 'Pflicht, Risiken zu prüfen und vorzubeugen'], ['der Zulieferer', 'Firma, die Teile oder Material liefert'], ['der Mindestpreis', 'Preis, der nicht unterschritten wird'], ['exportabhängig', 'stark auf Exporte angewiesen']]),
      I('sentence_transformation', 'Verbinden Sie mit „ehe“: Man unterschreibt einen Vertrag. Man sollte ihn genau lesen. (Beginnen Sie mit „Ehe“)', ['Ehe man einen Vertrag unterschreibt, sollte man ihn genau lesen.']),
      C('appropriate_response', 'Jemand sagt: „Globalisierung macht alle reicher.“ Welche Antwort ist differenziert?', ['Viele haben profitiert, aber es gibt auch Regionen und Menschen, die verloren haben.', 'Stimmt, ohne Ausnahme.', 'Das ist völlig falsch.'], 0),
    ],
  },
};
