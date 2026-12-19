const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Key negotiation terms: offer, concession, compromise. // Temel pazarlık terimleri: teklif, taviz, uzlaşma. // Ključni pojmovi pregovora: ponuda, ustupak, kompromis.",
    v: [
      n('Verhandlung', 'f', 'die Verhandlungen', "negotiation // pazarlık, müzakere // pregovor"),
      vb('verhandeln', 'verhandelt|verhandelte|hat verhandelt', "to negotiate // pazarlık etmek, müzakere etmek // pregovarati"),
      n('Zugeständnis', 'n', 'die Zugeständnisse', "concession // taviz // ustupak"),
      n('Forderung', 'f', 'die Forderungen', "demand, claim // talep // zahtjev"),
      n('Spielraum', 'm', 'die Spielräume', "room for manoeuvre, leeway // hareket alanı, esneklik payı // prostor za manevar"),
      n('Lieferant', 'm', 'die Lieferanten', "supplier // tedarikçi // dobavljač", { f: { feminine: 'die Lieferantin' } }),
      n('Kondition', 'f', 'die Konditionen', "terms, conditions // koşullar // uslovi", { id: 'konditionen', n: "Usually plural: die Konditionen. // Genellikle çoğul. // Obično u množini." }),
      n('Einigung', 'f', 'die Einigungen', "agreement // anlaşma, uzlaşma // dogovor|sporazum"),
      vb('entgegenkommen', 'kommt entgegen|kam entgegen|ist entgegengekommen', "to meet sb halfway // (birine) yardımcı olmak, orta yolda buluşmak // izaći u susret"),
      n('Zahlungsziel', 'n', 'die Zahlungsziele', "payment term (deadline) // ödeme vadesi // rok plaćanja"),
    ],
    r: 'angebot kompromiss rabatt nachgeben',
    s: [
      s('Bei der Lieferzeit haben wir noch etwas Spielraum.', "We still have some leeway on the delivery time. // Teslim süresi konusunda biraz daha esneklik payımız var. // Kod roka isporuke imamo još malo prostora.", 'Spielraum'),
      s('Wenn Sie uns beim Preis entgegenkommen, erhöhen wir die Bestellmenge.', "If you meet us halfway on the price, we'll increase the order quantity. // Fiyatta bize biraz yardımcı olursanız sipariş miktarını artırırız. // Ako nam izađete u susret kod cijene, povećat ćemo naručenu količinu.", 'entgegenkommen'),
      s('Nach drei Stunden haben beide Seiten eine Einigung erzielt.', "After three hours both sides reached an agreement. // Üç saat sonra iki taraf da anlaşmaya vardı. // Nakon tri sata obje strane su postigle dogovor.", 'Einigung'),
    ],
    x: [
      M('word_matching', [['eine Einigung', 'erzielen'], ['ein Zugeständnis', 'machen'], ['eine Forderung', 'stellen'], ['ein Angebot', 'unterbreiten']]),
      C('vocabulary_in_context', 'Der Lieferant senkt den Preis um zwei Prozent. Das ist ein ___.', ['Zugeständnis', 'Zahlungsziel', 'Spielraum'], 0),
      C('synonym_selection', 'Welches Wort bedeutet fast dasselbe wie „Konditionen“?', ['Bedingungen', 'Konflikte', 'Kontakte'], 0),
      I('vocabulary_recall', "Write the German noun with article: supplier (male) // Almanca ismi artikeliyle yazın: tedarikçi (erkek) // Napišite njemačku imenicu s članom: dobavljač", ['der Lieferant']),
    ],
  },
  2: {
    i: "Setting precise conditions: falls, sofern, vorausgesetzt, dass. // Kesin koşullar koymak: falls, sofern, vorausgesetzt, dass. // Postavljanje preciznih uslova: falls, sofern, vorausgesetzt, dass.",
    g: ['de-g-conditional-clauses', "falls = in case; sofern = provided that; vorausgesetzt, (dass) = on condition that. All are subordinating: verb at the end. If the condition comes first, the main clause begins with the verb. // falls = olur da …-rsa; sofern = -mak şartıyla; vorausgesetzt, (dass) = -mesi koşuluyla. Hepsi yan cümle kurar: fiil sonda. Koşul önde gelirse ana cümle fiille başlar. // falls = u slučaju da; sofern = ukoliko; vorausgesetzt, (dass) = pod uslovom da. Sve su zavisne rečenice: glagol na kraju. Ako uslov stoji prvi, glavna rečenica počinje glagolom.",
      [['Sofern Sie bis Freitag bestellen, liefern wir noch vor Monatsende.', "Provided you order by Friday, we'll deliver before the end of the month. // Cumaya kadar sipariş vermeniz şartıyla ay sonundan önce teslim ederiz. // Ukoliko naručite do petka, isporučit ćemo još prije kraja mjeseca."]]],
    v: [w('falls', 'conjunction', "in case, if // olur da …-rsa // u slučaju da|ako"), w('sofern', 'conjunction', "provided that // -mak şartıyla // ukoliko|pod uslovom da"), w('vorausgesetzt', 'conjunction', "provided (that) // -mesi koşuluyla // pod pretpostavkom da")],
    s: [
      s('Falls die Ware beschädigt ankommt, schicken wir sofort Ersatz.', "If the goods arrive damaged, we'll send a replacement immediately. // Mallar hasarlı gelirse hemen yenisini göndeririz. // Ako roba stigne oštećena, odmah šaljemo zamjenu.", 'Falls'),
      s('Wir unterschreiben heute, vorausgesetzt, dass die Garantie drei Jahre beträgt.', "We'll sign today, provided the warranty is three years. // Garantinin üç yıl olması koşuluyla bugün imzalıyoruz. // Potpisujemo danas, pod uslovom da garancija iznosi tri godine.", 'vorausgesetzt'),
    ],
    x: [
      O('word_ordering', 'Bilden Sie den Satz.', 'Sofern || nichts || dazwischenkommt, || unterschreiben || wir || den Vertrag || morgen.', { alts: ['Sofern || nichts || dazwischenkommt, || unterschreiben || wir || morgen || den Vertrag.'] }),
      I('sentence_transformation', 'Verbinden Sie mit „falls“: Sie haben noch Fragen. Rufen Sie mich an.', ['Falls Sie noch Fragen haben, rufen Sie mich an.']),
      Z('fill_blank', 'Wir können 3 % Rabatt gewähren, ___ Sie innerhalb von zehn Tagen zahlen.', [['sofern', ['sofern', 'es sei denn', 'obwohl']]]),
      I('grammar_correction', 'Korrigieren Sie: Falls der Preis stimmt, wir bestellen sofort.', ['Falls der Preis stimmt, bestellen wir sofort.']),
    ],
  },
  3: {
    i: "A price negotiation with a supplier. // Bir tedarikçiyle fiyat pazarlığı. // Pregovori o cijeni s dobavljačem.",
    v: [n('Bestellmenge', 'f', 'die Bestellmengen', "order quantity // sipariş miktarı // naručena količina"), n('Mengenrabatt', 'm', 'die Mengenrabatte', "volume discount // miktar indirimi // količinski popust"), n('Lieferzeit', 'f', 'die Lieferzeiten', "delivery time // teslim süresi // rok isporuke")],
    r: 'lieferant zugestaendnis konditionen zahlungsziel einigung',
    d: dl("Preisverhandlung mit einem Lieferanten // Bir tedarikçiyle fiyat pazarlığı // Pregovori o cijeni s dobavljačem", "Emre (purchasing for a solar project) negotiates with Ms Berger from a (fictional) cable manufacturer. // Emre (bir güneş enerjisi projesi için satın alma) (kurgusal) bir kablo üreticisinden Berger Hanım'la pazarlık ediyor. // Emre (nabavka za solarni projekat) pregovara s gospođom Berger iz (izmišljene) firme za proizvodnju kablova.", [
      ['Frau Berger', 'Herr Kaya, Sie haben unser Angebot ja schon gesehen. Was sagen Sie?', "Mr Kaya, you've already seen our offer. What do you think? // Bay Kaya, teklifimizi zaten gördünüz. Ne diyorsunuz? // Gospodine Kaya, već ste vidjeli našu ponudu. Šta kažete?"],
      ['Emre', 'Die Qualität überzeugt uns. Beim Preis liegen wir aber noch auseinander. Ein Mitbewerber bietet ähnliche Kabel acht Prozent günstiger an.', "The quality convinces us. But we're still apart on price. A competitor offers similar cables eight per cent cheaper. // Kalite bizi ikna ediyor. Ama fiyatta hâlâ anlaşamıyoruz. Bir rakip benzer kabloları yüzde sekiz daha ucuza sunuyor. // Kvalitet nas uvjerava. Ali kod cijene se još razilazimo. Jedan konkurent nudi slične kablove osam posto jeftinije."],
      ['Frau Berger', 'Acht Prozent sind für uns nicht machbar. Sofern Sie die Bestellmenge auf 5.000 Meter erhöhen, könnten wir Ihnen einen Mengenrabatt von vier Prozent anbieten.', "Eight per cent isn't feasible for us. Provided you increase the order quantity to 5,000 metres, we could offer you a volume discount of four per cent. // Yüzde sekiz bizim için mümkün değil. Sipariş miktarını 5.000 metreye çıkarmanız şartıyla size yüzde dört miktar indirimi sunabiliriz. // Osam posto za nas nije izvodljivo. Ukoliko povećate naručenu količinu na 5.000 metara, mogli bismo vam ponuditi količinski popust od četiri posto."],
      ['Emre', 'Das ist ein Schritt. Allerdings brauchen wir die Ware spätestens in drei Wochen. Wie sieht es mit der Lieferzeit aus?', "That's a step. However, we need the goods in three weeks at the latest. What about the delivery time? // Bu bir adım. Ancak mallara en geç üç hafta içinde ihtiyacımız var. Teslim süresi nasıl? // To je korak. Međutim, robu nam treba najkasnije za tri sedmice. Kako stoji s rokom isporuke?"],
      ['Frau Berger', 'Normalerweise vier Wochen. Drei Wochen schaffen wir, vorausgesetzt, Sie bestätigen den Auftrag bis Freitag.', "Normally four weeks. We can manage three weeks, provided you confirm the order by Friday. // Normalde dört hafta. Siparişi cumaya kadar onaylamanız koşuluyla üç hafta yetiştirebiliriz. // Obično četiri sedmice. Tri sedmice možemo, pod uslovom da potvrdite narudžbu do petka."],
      ['Emre', 'Gut. Und beim Zahlungsziel? Wir würden gern 60 Tage vereinbaren.', "Good. And the payment term? We'd like to agree on 60 days. // Güzel. Peki ödeme vadesi? 60 gün üzerinde anlaşmak isteriz. // Dobro. A rok plaćanja? Htjeli bismo dogovoriti 60 dana."],
      ['Frau Berger', '60 Tage gewähren wir nur Stammkunden. Ich kann Ihnen 45 Tage anbieten – es sei denn, Sie zahlen innerhalb von zehn Tagen, dann gibt es zusätzlich zwei Prozent Skonto.', "We only grant 60 days to regular customers. I can offer you 45 days – unless you pay within ten days, in which case there's an additional two per cent cash discount. // 60 günü yalnızca daimi müşterilere veriyoruz. Size 45 gün önerebilirim – on gün içinde öderseniz ayrıca yüzde iki peşin ödeme indirimi var. // 60 dana odobravamo samo stalnim kupcima. Mogu vam ponuditi 45 dana – osim ako platite u roku od deset dana, onda dobijate dodatno dva posto popusta."],
      ['Emre', 'Das klingt fair. Dann fasse ich zusammen: 5.000 Meter, vier Prozent Rabatt, Lieferung in drei Wochen, 45 Tage Zahlungsziel. Ich bespreche das intern und melde mich bis Donnerstag.', "That sounds fair. Let me summarize: 5,000 metres, four per cent discount, delivery in three weeks, 45-day payment term. I'll discuss it internally and get back to you by Thursday. // Kulağa adil geliyor. Özetliyorum: 5.000 metre, yüzde dört indirim, üç haftada teslim, 45 gün vade. Bunu şirket içinde konuşup perşembeye kadar size dönerim. // To zvuči fer. Da sažmem: 5.000 metara, četiri posto popusta, isporuka za tri sedmice, rok plaćanja 45 dana. Razgovarat ću o tome interno i javiti se do četvrtka."],
    ]),
    x: [
      C('dialogue_comprehension', 'Unter welcher Bedingung gibt es vier Prozent Rabatt?', ['wenn die Bestellmenge 5.000 Meter beträgt', 'wenn Emre sofort bezahlt', 'wenn die Lieferung vier Wochen dauert'], 0),
      C('dialogue_comprehension', 'Warum bekommt Emre kein Zahlungsziel von 60 Tagen?', ['Das gibt es nur für Stammkunden.', 'Die Firma hat finanzielle Probleme.', 'Emre hat zu spät gefragt.'], 0),
      M('listen_match', [['Menge', '5.000 Meter'], ['Rabatt', '4 Prozent'], ['Lieferzeit', 'drei Wochen'], ['Zahlungsziel', '45 Tage']], { audio: 'Dann fasse ich zusammen: 5.000 Meter, vier Prozent Rabatt, Lieferung in drei Wochen, 45 Tage Zahlungsziel.' }),
      C('speaker_intention', 'Warum erwähnt Emre den Mitbewerber?', ['um Druck auf den Preis zu machen', 'um Frau Berger zu beleidigen', 'um das Gespräch zu beenden'], 0),
    ],
  },
  4: {
    i: "Exceptions and negative conditions: es sei denn, außer wenn, im Falle. // İstisnalar ve olumsuz koşullar: es sei denn, außer wenn, im Falle. // Izuzeci i negativni uslovi: es sei denn, außer wenn, im Falle.",
    g: ['de-g-conditional-clauses', "es sei denn = unless. After it: comma + main clause (verb 2nd) or dass + verb at the end; no extra negation. Formal nominal variants: im Falle + genitive, bei + dative. // es sei denn = -medikçe, meğer ki. Ardından virgül + ana cümle (fiil 2. konumda) ya da dass + fiil sonda; ek olumsuzluk yok. Resmî ad yapıları: im Falle + genitif, bei + datif. // es sei denn = osim ako. Iza njega: zarez + glavna rečenica (glagol na drugom mjestu) ili dass + glagol na kraju; bez dodatne negacije. Formalne nominalne varijante: im Falle + genitiv, bei + dativ.",
      [['Wir liefern pünktlich, es sei denn, es kommt zu einem Streik.', "We'll deliver on time unless there's a strike. // Grev olmadıkça zamanında teslim ederiz. // Isporučit ćemo na vrijeme, osim ako ne dođe do štrajka."], ['Im Falle einer Verspätung erstatten wir die Versandkosten.', "In the event of a delay we'll refund the shipping costs. // Gecikme durumunda kargo ücretini iade ederiz. // U slučaju kašnjenja vraćamo troškove dostave."]]],
    v: [w('es sei denn', 'conjunction', "unless // -medikçe, meğer ki // osim ako", { id: 'es-sei-denn' }), w('im Falle', 'preposition', "in the event of (+ genitive) // … durumunda // u slučaju (+ genitiv)", { id: 'im-falle' }), n('Ausnahme', 'f', 'die Ausnahmen', "exception // istisna // izuzetak")],
    s: [
      s('Der Preis gilt bis Jahresende, es sei denn, die Rohstoffkosten steigen stark.', "The price is valid until the end of the year unless raw material costs rise sharply. // Hammadde maliyetleri çok artmadıkça fiyat yıl sonuna kadar geçerli. // Cijena važi do kraja godine, osim ako troškovi sirovina snažno ne porastu.", 'es sei denn'),
      s('Im Falle eines Mangels haben Sie zwei Jahre Gewährleistung.', "In the event of a defect you have a two-year warranty. // Bir kusur durumunda iki yıllık garanti hakkınız var. // U slučaju nedostatka imate dvije godine garancije.", 'Im Falle'),
    ],
    x: [
      I('sentence_transformation', 'Formulieren Sie mit „es sei denn“: Wir kommen morgen, außer wenn es stark schneit.', ['Wir kommen morgen, es sei denn, es schneit stark.', 'Wir kommen morgen, es sei denn, dass es stark schneit.']),
      I('grammar_correction', 'Korrigieren Sie: Der Vertrag verlängert sich automatisch, es sei denn, Sie kündigen nicht.', ['Der Vertrag verlängert sich automatisch, es sei denn, Sie kündigen.']),
      C('case_selection', 'Im Falle ___ Lieferverzugs zahlen wir eine Vertragsstrafe.', ['eines', 'einem', 'einen'], 0),
      K('word_categorization', [['Nebensatz (Verb am Ende)', ['falls', 'sofern', 'vorausgesetzt, dass']], ['Hauptsatz folgt', ['es sei denn', 'vorausgesetzt (ohne dass)']], ['mit Nomen', ['im Falle', 'bei']]]),
      Z('multiple_blanks', '___ Rückfragen wenden Sie sich bitte an Frau Berger. ___ sie nicht erreichbar ist, rufen Sie die Zentrale an.', [['Bei', ['Bei', 'Im Falle', 'Falls']], ['Falls', ['Falls', 'Bei', 'Es sei denn']]]),
    ],
  },
  5: {
    i: "A salary negotiation: analysing strategies. // Bir maaş pazarlığı: stratejileri analiz etmek. // Pregovori o plati: analiza strategija.",
    v: [n('Gehaltserhöhung', 'f', 'die Gehaltserhöhungen', "pay rise // maaş zammı // povišica"), n('Marktwert', 'm', '(kein Plural)', "market value // piyasa değeri // tržišna vrijednost"), n('Zusatzleistung', 'f', 'die Zusatzleistungen', "fringe benefit // ek yan hak // dodatna pogodnost"), vb('rechtfertigen', 'rechtfertigt|rechtfertigte|hat gerechtfertigt', "to justify // haklı çıkarmak, gerekçelendirmek // opravdati")],
    r: 'gehalt forderung spielraum argument',
    d: dl("Gehaltsverhandlung // Maaş pazarlığı // Pregovori o plati", "Amra has an annual review with Ms Roth from HR (fictional hospital). // Amra İK'dan Roth Hanım'la yıllık değerlendirme görüşmesinde (kurgusal hastane). // Amra ima godišnji razgovor s gospođom Roth iz kadrovske službe (izmišljena bolnica).", [
      ['Frau Roth', 'Frau Hodžić, Sie wollten über Ihr Gehalt sprechen.', "Ms Hodžić, you wanted to talk about your salary. // Hodžić Hanım, maaşınız hakkında konuşmak istiyordunuz. // Gospođo Hodžić, htjeli ste razgovarati o svojoj plati."],
      ['Amra', 'Ja. Seit einem Jahr leite ich die Einarbeitung aller neuen Pflegekräfte auf der Station. Das sind zusätzliche Aufgaben, die in meinem Vertrag nicht stehen.', "Yes. For a year I've been leading the onboarding of all new nurses on the ward. These are additional tasks that aren't in my contract. // Evet. Bir yıldır servisteki tüm yeni hemşirelerin işe alıştırılmasını yönetiyorum. Bunlar sözleşmemde olmayan ek görevler. // Da. Već godinu dana vodim uvođenje u posao svih novih medicinskih sestara na odjelu. To su dodatni zadaci kojih nema u mom ugovoru."],
      ['Frau Roth', 'Das wissen wir sehr zu schätzen. Aber Sie kennen ja die Tarifbindung. Viel Spielraum haben wir nicht.', "We really appreciate that. But you know about the collective pay scale. We don't have much leeway. // Bunu çok takdir ediyoruz. Ama toplu sözleşmeye bağlı olduğumuzu biliyorsunuz. Fazla hareket alanımız yok. // To jako cijenimo. Ali znate da smo vezani kolektivnim ugovorom. Nemamo mnogo prostora."],
      ['Amra', 'Das ist mir klar. Deshalb schlage ich vor, dass ich in die nächsthöhere Entgeltgruppe komme, sofern ich die Weiterbildung zur Praxisanleiterin abschließe.', "I'm aware of that. That's why I suggest I move up to the next pay group, provided I complete the further training as a practical instructor. // Bunun farkındayım. Bu yüzden uygulama eğitmenliği eğitimini tamamlamam şartıyla bir üst ücret grubuna geçmemi öneriyorum. // To mi je jasno. Zato predlažem da pređem u sljedeću platnu grupu, pod uslovom da završim dodatnu obuku za praktičnu mentoricu."],
      ['Frau Roth', 'Das ist ein konkreter Vorschlag. Die Weiterbildung könnte die Klinik finanzieren – vorausgesetzt, Sie bleiben danach mindestens zwei Jahre bei uns.', "That's a concrete proposal. The clinic could pay for the training – provided you stay with us for at least two years afterwards. // Bu somut bir öneri. Eğitimi klinik finanse edebilir – sonrasında en az iki yıl bizde kalmanız koşuluyla. // To je konkretan prijedlog. Klinika bi mogla finansirati obuku – pod uslovom da nakon toga ostanete kod nas najmanje dvije godine."],
      ['Amra', 'Damit habe ich kein Problem. Und bis dahin? Gäbe es eine Zulage für die Einarbeitung?', "I have no problem with that. And until then? Would there be an allowance for the onboarding work? // Bununla bir sorunum yok. Peki o zamana kadar? İşe alıştırma için bir ek ödeme olabilir mi? // S tim nemam problema. A do tada? Bi li postojao dodatak za uvođenje u posao?"],
      ['Frau Roth', 'Ich kann Ihnen keine Zusage machen, aber ich nehme das mit in die Leitungsrunde.', "I can't promise you anything, but I'll take it to the management meeting. // Size bir söz veremem ama bunu yönetim toplantısına götüreceğim. // Ne mogu vam ništa obećati, ali iznijet ću to na sastanku uprave."],
    ]),
    x: [
      C('extended_listening', 'Womit begründet Amra ihren Wunsch?', ['mit zusätzlichen Aufgaben, die nicht im Vertrag stehen', 'mit den hohen Mieten in München', 'mit einem Angebot einer anderen Klinik'], 0),
      C('extended_listening', 'Welche Bedingung stellt Frau Roth für die Finanzierung der Weiterbildung?', ['Amra muss danach mindestens zwei Jahre bleiben.', 'Amra muss weniger Stunden arbeiten.', 'Amra muss die Weiterbildung selbst bezahlen.'], 0),
      C('speaker_intention', 'Welche Strategie verfolgt Amra?', ['Sie verknüpft ihre Forderung mit einer Gegenleistung.', 'Sie droht mit Kündigung.', 'Sie verzichtet auf jede Forderung.'], 0),
      C('dialogue_completion', 'Frau Roth: „Viel Spielraum haben wir nicht.“ – Welche Antwort ist diplomatisch und konstruktiv?', ['Das verstehe ich. Welche Möglichkeiten gibt es denn innerhalb des Tarifs?', 'Dann kündige ich eben.', 'Das ist mir egal.'], 0),
    ],
  },
  6: {
    i: "The Harvard concept: principles of fair negotiation. // Harvard konsepti: adil pazarlığın ilkeleri. // Harvardski koncept: principi fer pregovaranja.",
    v: [n('Grundsatz', 'm', 'die Grundsätze', "principle // ilke // princip|načelo"), vb('trennen', 'trennt|trennte|hat getrennt', "to separate // ayırmak // razdvojiti", { id: 'trennen-separate' }), n('Kriterium', 'n', 'die Kriterien', "criterion // ölçüt // kriterij"), w('beiderseitig', 'adjective', "mutual // karşılıklı // obostran")],
    r: 'verhandlung position interesse einigung',
    rd: rd('Hart in der Sache, weich zum Menschen', 'article', `
Viele Menschen glauben, dass man in einer Verhandlung entweder hart oder nachgiebig sein muss. Entweder setzt man sich durch, oder man gibt nach. Das sogenannte Harvard-Konzept, das die Wissenschaftler Roger Fisher und William Ury Anfang der 1980er-Jahre in ihrem Buch „Getting to Yes“ beschrieben haben, schlägt einen dritten Weg vor.

Der erste Grundsatz lautet: Menschen und Probleme getrennt behandeln. Wer den Gesprächspartner persönlich angreift, macht eine sachliche Lösung schwerer. Man soll also respektvoll mit der Person umgehen, aber in der Sache klar bleiben.

Zweitens soll man sich auf Interessen konzentrieren, nicht auf Positionen. Eine Position ist das, was jemand fordert („Ich will 60 Tage Zahlungsziel“). Das Interesse ist der Grund dafür („Ich brauche Liquidität bis zum Projektende“). Wer die Interessen kennt, findet oft Lösungen, an die vorher niemand gedacht hat.

Drittens sollen beide Seiten mehrere Optionen entwickeln, bevor sie entscheiden – möglichst solche mit beiderseitigem Nutzen. Und viertens sollte das Ergebnis auf objektiven Kriterien beruhen, zum Beispiel auf Marktpreisen oder Fachgutachten, nicht auf Druck.

Ein wichtiger Begriff ist außerdem die „beste Alternative“ zur Einigung, im Englischen BATNA genannt: Wer weiß, was er tun würde, falls die Verhandlung scheitert, verhandelt gelassener. Kritiker wenden ein, das Konzept funktioniere nur, wenn beide Seiten fair spielen. Trotzdem gehört es bis heute zum Standard in vielen Trainings.`,
      [['nachgiebig', "yielding, soft // uysal, kolay taviz veren // popustljiv"], ['angreifen', "to attack // saldırmak // napasti"], ['die Liquidität', "liquidity, cash // nakit durumu // likvidnost"], ['der Nutzen', "benefit // fayda // korist"], ['beruhen auf', "to be based on // -e dayanmak // zasnivati se na"], ['scheitern', "to fail // başarısız olmak // propasti"], ['gelassen', "calm, relaxed // sakin // smiren"]],
      [
        q('main_idea', 'Was ist die zentrale Idee des Harvard-Konzepts?', ['ein dritter Weg zwischen hartem und nachgiebigem Verhandeln', 'immer so hart wie möglich verhandeln', 'Verhandlungen möglichst zu vermeiden'], 0),
        q('mc_comprehension', 'Was ist laut Text der Unterschied zwischen Position und Interesse?', ['Die Position ist die Forderung, das Interesse der Grund dafür.', 'Es gibt keinen Unterschied.', 'Interessen sind immer finanziell.'], 0),
        TF('Nach dem Konzept soll man sich schnell auf eine einzige Lösung festlegen.', false),
        q('specific_information', 'Worauf soll das Ergebnis beruhen?', ['auf objektiven Kriterien', 'auf dem Druck der stärkeren Seite', 'auf dem ersten Angebot'], 0),
        q('contextual_vocabulary', 'Wer „gelassener“ verhandelt, ist …', ['ruhiger und weniger unter Druck', 'aggressiver', 'schlechter vorbereitet'], 0),
      ]),
    x: [
      K('word_categorization', [['Position', ['Ich will 10 % mehr Gehalt.', 'Wir zahlen höchstens 50 Euro pro Stück.']], ['Interesse', ['Ich möchte meine Familie finanziell absichern.', 'Wir müssen im Budget des Projekts bleiben.']]]),
      W('open_question', "Think of a negotiation you experienced (at work, buying a car, with family). Which Harvard principle would have helped? (80–100 words) // Yaşadığınız bir pazarlığı düşünün (işte, araba alırken, ailede). Hangi Harvard ilkesi yardımcı olurdu? (80–100 sözcük) // Sjetite se pregovora koje ste doživjeli (na poslu, pri kupovini auta, u porodici). Koji bi vam Harvardski princip pomogao? (80–100 riječi)", 80, 100, ['coherence', 'vocabulary', 'grammar'],
        'Als ich mein erstes Auto gekauft habe, habe ich nur über den Preis gesprochen. Der Verkäufer wollte nicht nachgeben, und wir sind beide ärgerlich geworden. Rückblickend hätte mir der zweite Grundsatz geholfen: auf Interessen statt auf Positionen achten. Eigentlich war mir nicht nur der Preis wichtig, sondern auch, dass ich sofort ein zuverlässiges Auto bekomme. Der Verkäufer wollte wahrscheinlich schnell verkaufen. Vielleicht hätten wir uns auf neue Reifen oder eine längere Garantie einigen können.', []),
    ],
  },
  7: {
    i: "Phrasing demands diplomatically. // Talepleri diplomatik biçimde ifade etmek. // Diplomatsko formulisanje zahtjeva.",
    v: [w('Ich gebe zu bedenken, …', 'expression', "I would point out that … // Şunu da düşünmenizi isterim … // Skrećem pažnju da …", { id: 'zu-bedenken-geben' }), w('nachvollziehbar', 'adjective', "understandable // anlaşılır // razumljiv|shvatljiv"), w('unter Umständen', 'phrase', "possibly, under certain circumstances // belki, bazı koşullarda // eventualno|pod određenim okolnostima", { id: 'unter-umstaenden' }), vb('sich vorstellen können', 'kann sich vorstellen|konnte sich vorstellen|hat sich vorstellen können', "to be able to imagine // hayal edebilmek, düşünebilmek // moći zamisliti", { id: 'sich-vorstellen-koennen' })],
    r: 'zugestaendnis forderung',
    s: [
      s('Ihr Standpunkt ist durchaus nachvollziehbar, aber für uns ist der Preis zu hoch.', "Your point of view is quite understandable, but the price is too high for us. // Bakış açınız gayet anlaşılır ama fiyat bizim için çok yüksek. // Vaše stajalište je sasvim razumljivo, ali za nas je cijena previsoka.", 'nachvollziehbar'),
      s('Ich könnte mir vorstellen, dass wir uns in der Mitte treffen.', "I could imagine us meeting in the middle. // Ortada buluşabileceğimizi düşünebilirim. // Mogao bih zamisliti da se nađemo na pola puta.", 'vorstellen'),
      s('Unter Umständen wäre auch eine Ratenzahlung möglich.', "Payment in instalments might also be possible. // Belki taksitli ödeme de mümkün olabilir. // Eventualno bi bilo moguće i plaćanje na rate.", 'Unter Umständen'),
    ],
    x: [
      C('appropriate_response', 'Welche Formulierung ist am diplomatischsten?', ['Wäre es denkbar, die Lieferzeit um eine Woche zu verkürzen?', 'Sie müssen schneller liefern.', 'Ihre Lieferzeit ist inakzeptabel.'], 0),
      I('sentence_transformation', 'Formulieren Sie diplomatisch (Konjunktiv II): Das ist zu teuer.', ['Das wäre für uns etwas zu teuer.', 'Das wäre uns zu teuer.', 'Das wäre etwas zu teuer.']),
      M('word_matching', [['Das geht so nicht.', 'Das wäre für uns schwierig.'], ['Das stimmt nicht.', 'Da bin ich etwas anderer Meinung.'], ['Sie müssen nachgeben.', 'Könnten Sie uns da entgegenkommen?'], ['Nein.', 'Das kann ich Ihnen leider nicht zusagen.']], { ins: "Match the direct sentence with its diplomatic version. // Doğrudan cümleyi diplomatik versiyonuyla eşleştirin. // Spojite direktnu rečenicu s njenom diplomatskom verzijom." }),
      P('read_aloud', { text: 'Ihr Angebot ist interessant. Ich gebe allerdings zu bedenken, dass wir ein festes Budget haben. Wäre es denkbar, beim Preis noch etwas entgegenzukommen?' }),
    ],
  },
  8: {
    i: "Role play: negotiate a compromise. // Rol oyunu: bir uzlaşmayı müzakere edin. // Igra uloga: dogovorite kompromis.",
    v: [n('Gegenangebot', 'n', 'die Gegenangebote', "counter-offer // karşı teklif // protuponuda"), n('Schmerzgrenze', 'f', 'die Schmerzgrenzen', "limit, bottom line // son sınır // krajnja granica")],
    r: 'verhandeln spielraum einigung es-sei-denn sofern',
    x: [
      R('roleplay', "You rent a hall for a company event (fictional). The landlord asks €2,000. Your budget is €1,600. Negotiate with conditions. // Bir şirket etkinliği için salon kiralıyorsunuz (kurgusal). Ev sahibi 2.000 € istiyor. Bütçeniz 1.600 €. Koşullarla pazarlık edin. // Iznajmljujete salu za događaj firme (izmišljeno). Vlasnik traži 2.000 €. Vaš budžet je 1.600 €. Pregovarajte s uslovima.", [
        ['Vermieter', 'Der Saal kostet für einen Abend 2.000 Euro, inklusive Technik.', "The hall costs €2,000 for one evening, including equipment. // Salon bir akşam için teknik dahil 2.000 Euro. // Sala košta 2.000 eura za jednu večer, uključujući tehniku."],
        LT(['Das ist leider über unserem Budget. Wäre ein Preis von 1.600 Euro denkbar, falls wir die Technik nicht brauchen?', 'Viel zu teuer! Tschüss.', 'Gut, wir nehmen ihn.'], 0),
        ['Vermieter', 'Ohne Technik könnte ich auf 1.800 gehen. Weniger geht nicht.', "Without equipment I could go down to 1,800. Not lower. // Teknik olmadan 1.800'e inebilirim. Daha azı olmaz. // Bez tehnike mogao bih spustiti na 1.800. Manje ne može."],
        LT(['Wir könnten uns 1.700 vorstellen, vorausgesetzt, dass wir den Saal schon ab 16 Uhr nutzen dürfen.', 'Dann eben nicht.', 'Okay, 1.800.'], 0),
        ['Vermieter', 'Ab 16 Uhr ist schwierig, es sei denn, Sie räumen selbst auf.', "From 4 pm is difficult, unless you clean up yourselves. // Saat 16'dan itibaren zor, temizliği kendiniz yapmadıkça. // Od 16 sati je teško, osim ako sami ne pospremite."],
        LT(['Einverstanden. Dann halten wir fest: 1.700 Euro ohne Technik, Nutzung ab 16 Uhr, wir räumen selbst auf.', 'Aufräumen? Nein danke.', 'Was ist Aufräumen?'], 0),
      ]),
      C('scenario_decision', 'Die andere Seite macht ein Angebot, das unter Ihrer Schmerzgrenze liegt. Was ist eine gute Reaktion?', ['Ein Gegenangebot machen und die eigenen Interessen erklären.', 'Sofort zustimmen, um das Gespräch zu beenden.', 'Den Raum ohne Kommentar verlassen.'], 0),
      P('spoken_dialogue', { q: 'Unser letztes Angebot ist 1.800 Euro. Was sagen Sie?', model: 'Danke, dass Sie uns entgegenkommen. 1.800 Euro sind für uns allerdings nur machbar, sofern die Reinigung inklusive ist. Wäre das möglich?' }),
    ],
  },
  9: {
    i: "Confirming negotiated terms in writing. // Müzakere edilen koşulları yazılı olarak teyit etmek. // Pismena potvrda dogovorenih uslova.",
    v: [n('Vereinbarung', 'f', 'die Vereinbarungen', "agreement // anlaşma, mutabakat // sporazum|dogovor"), w('verbindlich', 'adjective', "binding // bağlayıcı // obavezujući")],
    r: 'konditionen zahlungsziel mengenrabatt lieferzeit sofern es-sei-denn',
    x: [
      W('formal_email', "Write an email to Ms Berger (120–150 words) confirming the agreement from lesson 3: 5,000 m, 4 % discount, delivery in 3 weeks, 45 days payment term or 2 % discount for payment within 10 days. Use at least two conditional connectors (sofern, vorausgesetzt, es sei denn, falls). // Berger Hanım'a 3. dersteki anlaşmayı teyit eden bir e-posta yazın (120–150 sözcük). En az iki koşul bağlacı kullanın. // Napišite e-mail gospođi Berger (120–150 riječi) kojim potvrđujete dogovor iz lekcije 3. Koristite barem dva uslovna veznika.", 120, 150, ['formality', 'structure', 'grammar', 'task'],
        'Betreff: Bestätigung unserer Vereinbarung vom 12. Mai\n\nSehr geehrte Frau Berger,\n\nvielen Dank für das konstruktive Gespräch am Montag. Hiermit bestätige ich die vereinbarten Konditionen:\n\n– Bestellmenge: 5.000 Meter Solarkabel\n– Mengenrabatt: 4 % auf den Listenpreis\n– Lieferzeit: drei Wochen ab Auftragsbestätigung\n– Zahlungsziel: 45 Tage; sofern wir innerhalb von zehn Tagen zahlen, gewähren Sie zusätzlich 2 % Skonto.\n\nDie Lieferung in drei Wochen gilt, wie besprochen, vorausgesetzt, dass wir den Auftrag bis Freitag verbindlich erteilen. Die schriftliche Bestellung erhalten Sie morgen. Falls sich bei Ihnen Änderungen ergeben, bitte ich um kurze Nachricht.\n\nIch freue mich auf eine gute Zusammenarbeit.\n\nMit freundlichen Grüßen\nEmre Kaya\nEinkauf, Rheintech GmbH',
        ["subject line // konu satırı // naslov", "all four terms // dört koşulun hepsi // sva četiri uslova", "two conditional connectors // iki koşul bağlacı // dva uslovna veznika", "formal greeting and closing // resmî hitap ve kapanış // formalni pozdrav i završetak"]),
      C('correct_sentence_selection', 'Welcher Satz passt in eine verbindliche Bestätigung?', ['Hiermit bestätigen wir die Lieferung bis zum 30. Juni.', 'Wir liefern dann irgendwann im Sommer, oder?', 'Vielleicht klappt es ja mit der Lieferung.'], 0),
      I('complete_sentence', 'Ergänzen Sie sinnvoll: Wir liefern innerhalb von 14 Tagen, es sei denn, …', ['es gibt Probleme beim Transport.', 'es kommt zu Lieferengpässen.', 'die Ware ist nicht vorrätig.', 'es gibt einen Streik.'], { hint: "es sei denn + main clause (verb in position 2). // es sei denn + ana cümle (fiil 2. konumda). // es sei denn + glavna rečenica (glagol na 2. mjestu)." }),
    ],
  },
  10: {
    i: "Review: negotiations and conditions. // Tekrar: pazarlıklar ve koşullar. // Ponavljanje: pregovori i uslovi.",
    r: 'verhandlung zugestaendnis forderung spielraum konditionen einigung entgegenkommen gegenangebot vereinbarung verbindlich falls sofern vorausgesetzt es-sei-denn',
    x: [
      Z('multiple_blanks', '___ Sie bis Monatsende bestellen, erhalten Sie 3 % Rabatt. Die Lieferung erfolgt in zwei Wochen, ___ es gibt Engpässe beim Hersteller. ___ eines Mangels tauschen wir die Ware kostenlos um.', [['Sofern', ['Sofern', 'Es sei denn', 'Im Falle']], ['es sei denn', ['es sei denn', 'sofern', 'falls']], ['Im Falle', ['Im Falle', 'Falls', 'Sofern']]]),
      C('vocabulary_in_context', 'Wir verlangen 60 Tage, die andere Seite bietet 30. Wir einigen uns auf 45 – das ist ein ___.', ['Kompromiss', 'Gegenangebot', 'Zahlungsziel'], 0),
      I('translate_sentence', "We'll sign the contract, provided that the price stays the same. // Fiyatın aynı kalması koşuluyla sözleşmeyi imzalayacağız. // Potpisat ćemo ugovor pod uslovom da cijena ostane ista.", ['Wir unterschreiben den Vertrag, vorausgesetzt, dass der Preis gleich bleibt.', 'Wir unterschreiben den Vertrag, sofern der Preis gleich bleibt.', 'Wir werden den Vertrag unterschreiben, vorausgesetzt, dass der Preis gleich bleibt.', 'Wir unterschreiben den Vertrag, vorausgesetzt, der Preis bleibt gleich.']),
      C('antonym_selection', 'Was ist das Gegenteil von „verbindlich“ (bei einem Angebot)?', ['unverbindlich', 'verbunden', 'verbindend'], 0),
      W('argument', "Is it better to make the first offer in a negotiation or to wait? Argue your view (100–130 words) with at least one example and one conditional connector. // Bir pazarlıkta ilk teklifi yapmak mı yoksa beklemek mi daha iyi? Görüşünüzü savunun (100–130 sözcük). // Je li bolje dati prvu ponudu u pregovorima ili čekati? Argumentujte svoj stav (100–130 riječi).", 100, 130, ['coherence', 'structure', 'grammar'],
        'Meiner Meinung nach ist es oft besser, das erste Angebot selbst zu machen, sofern man gut vorbereitet ist. Das erste Angebot setzt nämlich einen Ankerpunkt: Alle weiteren Zahlen orientieren sich daran. Wenn ich zum Beispiel ein gebrauchtes Auto verkaufe und 8.000 Euro verlange, wird der Käufer kaum bei 4.000 anfangen. Allerdings ist das riskant, falls man den Marktwert nicht kennt. Dann kann ein zu niedriges Angebot viel Geld kosten. Deshalb sollte man vorher recherchieren, es sei denn, die andere Seite hat deutlich mehr Informationen. In diesem Fall ist es klüger, zuerst zuzuhören und Fragen zu stellen.', []),
    ],
  },
};
