const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Standard terms of business correspondence: enquiry, offer, order. // İş yazışmalarının standart terimleri: talep, teklif, sipariş. // Standardni pojmovi poslovne korespondencije: upit, ponuda, narudžba.",
    v: [
      n('Auftrag', 'm', 'die Aufträge', "order, contract, assignment // sipariş, iş, görev // narudžba|nalog"),
      n('Auftragsbestätigung', 'f', 'die Auftragsbestätigungen', "order confirmation // sipariş onayı // potvrda narudžbe"),
      w('unverbindlich', 'adjective', "non-binding // bağlayıcı olmayan // neobavezujući"),
      n('Preisliste', 'f', 'die Preislisten', "price list // fiyat listesi // cjenovnik"),
      n('Lieferbedingungen', 'f', 'die Lieferbedingungen', "terms of delivery // teslim koşulları // uslovi isporuke", { id: 'lieferbedingungen', n: "Used in the plural. // Çoğul kullanılır. // Koristi se u množini." }),
      n('Mehrwertsteuer', 'f', '(kein Plural)', "value added tax, VAT // katma değer vergisi, KDV // porez na dodanu vrijednost, PDV"),
      n('Versandkosten', 'f', 'die Versandkosten', "shipping costs // kargo ücreti // troškovi dostave", { id: 'versandkosten', n: "Only plural. // Yalnızca çoğul. // Samo u množini." }),
      n('Bezug', 'm', 'die Bezüge', "reference // atıf, ilgi // pozivanje|referenca", { id: 'bezug-reference', n: "Unter Bezug auf / Bezug nehmend auf Ihr Schreiben … = With reference to your letter … // … ile ilgili olarak // U vezi s vašim dopisom …" }),
      w('hiermit', 'adverb', "hereby // işbu yazıyla, bununla // ovim putem|ovim"),
    ],
    r: 'anfrage angebot bestellung rechnung verbindlich gueltig betreff',
    s: [
      s('Bitte senden Sie uns ein unverbindliches Angebot einschließlich Versandkosten.', "Please send us a non-binding offer including shipping costs. // Lütfen bize kargo ücreti dahil bağlayıcı olmayan bir teklif gönderin. // Molimo pošaljite nam neobavezujuću ponudu uključujući troškove dostave.", 'unverbindliches'),
      s('Hiermit bestätigen wir Ihren Auftrag vom 4. Juni.', "We hereby confirm your order of 4 June. // İşbu yazıyla 4 Haziran tarihli siparişinizi onaylıyoruz. // Ovim putem potvrđujemo vašu narudžbu od 4. juna.", 'Hiermit'),
      s('Alle Preise verstehen sich zuzüglich Mehrwertsteuer.', "All prices are exclusive of VAT. // Tüm fiyatlara KDV dahil değildir. // Sve cijene su bez PDV-a.", 'Mehrwertsteuer'),
    ],
    x: [
      O('sentence_ordering', 'Bringen Sie den typischen Ablauf eines Geschäfts in die richtige Reihenfolge.', 'die Anfrage || das Angebot || die Bestellung || die Auftragsbestätigung || die Lieferung || die Rechnung', { unit: 'sentence' }),
      M('word_matching', [['zuzüglich', "plus, exclusive of // … hariç, ilaveten // uz dodatak|plus"], ['einschließlich', "including // dahil // uključujući"], ['frei Haus', "delivered free (no shipping costs) // adrese teslim, kargo ücretsiz // besplatna dostava"], ['unverbindlich', "non-binding // bağlayıcı olmayan // neobavezujući"]]),
      C('vocabulary_in_context', 'Die Firma hat die Bestellung erhalten und schickt nun eine ___.', ['Auftragsbestätigung', 'Anfrage', 'Preisliste'], 0),
      I('vocabulary_recall', "Write the German word: shipping costs // Almanca sözcüğü yazın: kargo ücreti // Napišite njemačku riječ: troškovi dostave", ['Versandkosten', 'die Versandkosten']),
    ],
  },
  2: {
    i: "A binding business offer: what does it contain? // Bağlayıcı bir iş teklifi: neler içerir? // Obavezujuća poslovna ponuda: šta sadrži?",
    v: [n('Gültigkeit', 'f', '(kein Plural)', "validity // geçerlilik // važenje|valjanost"), n('Skonto', 'n', 'die Skontos', "cash discount // peşin ödeme indirimi // popust za plaćanje u roku"), n('Stückpreis', 'm', 'die Stückpreise', "unit price // birim fiyat // cijena po komadu")],
    r: 'angebot verbindlich lieferbedingungen versandkosten mehrwertsteuer zahlungsziel',
    rd: rd('Angebot Nr. 2025-117 (fiktiv)', 'professional', `
Druckerei Lindner KG (fiktives Unternehmen) · Gartenstraße 12 · 33602 Bielefeld

An: Sprachschule Wortwerk, Frau Amra Hodžić

Ihre Anfrage vom 3. Februar – Angebot Nr. 2025-117

Sehr geehrte Frau Hodžić,

vielen Dank für Ihre Anfrage und Ihr Interesse an unseren Produkten. Gern unterbreiten wir Ihnen folgendes verbindliches Angebot:

Pos. 1: Kursbuch „Deutsch im Beruf“, Format A4, 120 Seiten, Farbdruck
Menge: 300 Stück · Stückpreis: 6,80 € · Gesamtpreis: 2.040,00 €

Pos. 2: Flyer, Format DIN lang, beidseitig farbig
Menge: 2.000 Stück · Pauschalpreis: 180,00 €

Alle Preise verstehen sich zuzüglich der gesetzlichen Mehrwertsteuer.
Lieferung: frei Haus innerhalb von 10 Werktagen nach Freigabe der Druckdaten.
Zahlungsbedingungen: 30 Tage netto; bei Zahlung innerhalb von 8 Tagen gewähren wir 2 % Skonto.
Gültigkeit: Dieses Angebot ist bis zum 31. März gültig.

Gern stellen wir Ihnen vorab ein kostenloses Muster zur Verfügung. Für Rückfragen stehe ich Ihnen jederzeit zur Verfügung.

Wir würden uns freuen, Ihren Auftrag zu erhalten.

Mit freundlichen Grüßen
Jörg Lindner`,
      [['unterbreiten', "to submit, to present (formal) // sunmak // podnijeti|uputiti"], ['die Position (Pos.)', "item (in a list) // kalem // stavka"], ['pauschal', "flat-rate // götürü, toptan // paušalno"], ['netto', "net (without deduction) // net // neto"], ['die Freigabe', "approval, release // onay // odobrenje"], ['das Muster', "sample // numune // uzorak"]],
      [
        q('main_idea', 'Worum handelt es sich?', ['um ein verbindliches Angebot einer Druckerei', 'um eine Rechnung', 'um eine Reklamation'], 0),
        q('specific_information', 'Wann wird geliefert?', ['innerhalb von 10 Werktagen nach Freigabe der Druckdaten', 'am 31. März', 'sofort nach der Bestellung'], 0),
        TF('Die Lieferung ist für die Sprachschule kostenlos.', true),
        q('mc_comprehension', 'Was bedeutet „30 Tage netto“?', ['Man muss innerhalb von 30 Tagen den vollen Betrag zahlen.', 'Man bekommt 30 % Rabatt.', 'Das Angebot gilt 30 Tage.'], 0),
        q('specific_information', 'Was bietet die Druckerei zusätzlich an?', ['ein kostenloses Muster', 'einen Besuch in der Sprachschule', 'kostenlose Flyer'], 0),
      ]),
    x: [
      K('word_categorization', [['Preis', ['Stückpreis', 'Pauschalpreis', 'zuzüglich MwSt.']], ['Lieferung', ['frei Haus', 'innerhalb von 10 Werktagen']], ['Zahlung', ['30 Tage netto', '2 % Skonto']]]),
      C('contextual_vocabulary', '„Gern unterbreiten wir Ihnen folgendes Angebot“ – „unterbreiten“ bedeutet hier:', ['vorlegen', 'unterschreiben', 'unterbrechen'], 0),
    ],
  },
  3: {
    i: "Funktionsverbgefüge: zur Verfügung stellen, eine Entscheidung treffen. // Funktionsverbgefüge: zur Verfügung stellen, eine Entscheidung treffen. // Funktionsverbgefüge: zur Verfügung stellen, eine Entscheidung treffen.",
    g: ['de-g-funktionsverbgefuege', "A Funktionsverbgefüge is noun (+ preposition) + light verb: zur Verfügung stellen (= bereitstellen), in Auftrag geben (= beauftragen), eine Entscheidung treffen (= entscheiden), in Frage kommen (= möglich sein). They sound formal. Learn them as fixed units. // Funktionsverbgefüge: isim (+ edat) + hafif fiil: zur Verfügung stellen (= sunmak), in Auftrag geben (= sipariş vermek), eine Entscheidung treffen (= karar vermek), in Frage kommen (= söz konusu olmak). Resmî tınlarlar. Bütün olarak öğrenin. // Funktionsverbgefüge: imenica (+ prijedlog) + laki glagol: zur Verfügung stellen (= staviti na raspolaganje), in Auftrag geben (= naručiti), eine Entscheidung treffen (= donijeti odluku), in Frage kommen (= dolaziti u obzir). Zvuče formalno. Učite ih kao cjeline.",
      [['Wir haben die Studie bei einem externen Institut in Auftrag gegeben.', "We commissioned the study from an external institute. // Çalışmayı dışarıdaki bir enstitüye ısmarladık. // Studiju smo naručili od vanjskog instituta."]]],
    v: [w('zur Verfügung stellen', 'phrase', "to make available, to provide // kullanıma sunmak // staviti na raspolaganje", { id: 'zur-verfuegung-stellen' }), w('in Auftrag geben', 'phrase', "to commission, to order // sipariş etmek, ısmarlamak // naručiti|dati nalog", { id: 'in-auftrag-geben' }), w('in Frage kommen', 'phrase', "to be possible, to be an option // söz konusu olmak // dolaziti u obzir", { id: 'in-frage-kommen' }), w('Bescheid geben', 'phrase', "to let sb know // haber vermek // javiti", { id: 'bescheid-geben' })],
    s: [
      s('Für die Schulung stellen wir Ihnen einen Raum zur Verfügung.', "We'll provide you with a room for the training. // Eğitim için size bir oda tahsis ediyoruz. // Za obuku vam stavljamo na raspolaganje prostoriju.", 'zur Verfügung'),
      s('Ein anderer Lieferant kommt für uns nicht in Frage.', "Another supplier is out of the question for us. // Başka bir tedarikçi bizim için söz konusu değil. // Drugi dobavljač za nas ne dolazi u obzir.", 'in Frage'),
      s('Geben Sie mir bitte Bescheid, sobald die Ware eingetroffen ist.', "Please let me know as soon as the goods have arrived. // Mallar gelir gelmez lütfen bana haber verin. // Molim vas javite mi čim roba stigne.", 'Bescheid'),
    ],
    x: [
      M('word_matching', [['zur Verfügung stellen', 'bereitstellen'], ['in Auftrag geben', 'beauftragen'], ['eine Entscheidung treffen', 'entscheiden'], ['Bescheid geben', 'informieren'], ['in Anspruch nehmen', 'nutzen']]),
      Z('multiple_blanks', 'Wir haben die Broschüren bei einer Druckerei in Auftrag ___. Die Druckerei ___ uns vorab ein Muster zur Verfügung.', [['gegeben', ['gegeben', 'gestellt', 'genommen']], ['stellt', ['stellt', 'gibt', 'bringt']]]),
      I('sentence_transformation', 'Formulieren Sie mit Funktionsverbgefüge: Bitte informieren Sie mich bis Freitag.', ['Bitte geben Sie mir bis Freitag Bescheid.', 'Geben Sie mir bitte bis Freitag Bescheid.']),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Wir müssen bis Montag eine Entscheidung treffen.', 'Wir müssen bis Montag eine Entscheidung machen.', 'Wir müssen bis Montag eine Entscheidung geben.'], 0),
    ],
  },
  4: {
    i: "Writing a precise business enquiry. // Kesin bir iş talebi yazmak. // Pisanje preciznog poslovnog upita.",
    v: [n('Rückfrage', 'f', 'die Rückfragen', "query, follow-up question // ek soru // dodatno pitanje"), w('umgehend', 'adverb', "immediately, promptly // derhal // odmah|bez odlaganja"), n('Muster', 'n', 'die Muster', "sample // numune // uzorak", { id: 'muster-sample' })],
    r: 'anfrage unverbindlich zur-verfuegung-stellen bescheid-geben in-frage-kommen',
    x: [
      C('scenario_decision', 'Welcher Betreff passt zu einer Anfrage?', ['Anfrage: Druck von 300 Kursbüchern', 'Hallo!', 'Dringend!!! Bitte lesen!!!'], 0),
      O('sentence_ordering', 'Ordnen Sie die Teile der Anfrage.', 'Sehr geehrte Damen und Herren, || auf Ihrer Website haben wir gesehen, dass Sie Kursmaterialien drucken. || Wir benötigen 300 Kursbücher im Format A4. || Bitte senden Sie uns ein unverbindliches Angebot einschließlich Lieferzeit und Versandkosten. || Für Rückfragen stehe ich Ihnen gern zur Verfügung. || Mit freundlichen Grüßen', { unit: 'sentence' }),
      W('formal_email', "Write a business enquiry (100–130 words) to a (fictional) catering company for a company event: 60 guests, 15 May, vegetarian and halal options, drinks. Ask for an offer, delivery terms and a tasting. Use at least two Funktionsverbgefüge. // (Kurgusal) bir catering firmasına şirket etkinliği için iş talebi yazın (100–130 sözcük): 60 misafir, 15 Mayıs, vejetaryen ve helal seçenekler, içecekler. Teklif, teslim koşulları ve tadım isteyin. En az iki Funktionsverbgefüge kullanın. // Napišite poslovni upit (100–130 riječi) (izmišljenoj) ketering firmi za događaj firme: 60 gostiju, 15. maj, vegetarijanske i halal opcije, pića. Tražite ponudu, uslove isporuke i degustaciju. Koristite barem dva Funktionsverbgefüge.", 100, 130, ['formality', 'structure', 'task', 'vocabulary'],
        'Betreff: Anfrage Catering für Firmenfeier am 15. Mai\n\nSehr geehrte Damen und Herren,\n\nwir planen am 15. Mai eine Feier für 60 Gäste in unseren Büroräumen in Köln und möchten das Catering in Auftrag geben.\n\nWir interessieren uns für ein warmes Buffet mit vegetarischen und Halal-Gerichten sowie alkoholfreien Getränken. Bitte senden Sie uns ein unverbindliches Angebot mit Preisen pro Person, Lieferbedingungen und Angaben zum Geschirr.\n\nWäre vorab eine kleine Verkostung möglich? Für die Aufstellung des Buffets können wir Ihnen einen Raum mit Küche zur Verfügung stellen.\n\nDa wir bis Ende März eine Entscheidung treffen müssen, wäre ich Ihnen für eine Antwort bis zum 20. März dankbar.\n\nMit freundlichen Grüßen\nEmre Kaya\nRheintech GmbH',
        ["subject line // konu satırı // naslov", "all key details // tüm önemli ayrıntılar // svi ključni podaci", "two FVG // iki FVG // dva FVG", "deadline for the reply // yanıt için son tarih // rok za odgovor"]),
    ],
  },
  5: {
    i: "Active and passive Funktionsverbgefüge: zur Diskussion stellen / stehen. // Etken ve edilgen Funktionsverbgefüge: zur Diskussion stellen / stehen. // Aktivni i pasivni Funktionsverbgefüge: zur Diskussion stellen / stehen.",
    g: ['de-g-funktionsverbgefuege', "Many FVG come in pairs: stellen/setzen/bringen = someone does something (active); stehen/kommen/geraten = something happens or is the case (passive meaning). zur Diskussion stellen ↔ zur Diskussion stehen, unter Druck setzen ↔ unter Druck stehen/geraten, in Gang bringen ↔ in Gang kommen. // Birçok FVG çift hâlinde bulunur: stellen/setzen/bringen = biri bir şey yapar (etken); stehen/kommen/geraten = bir şey olur ya da durum böyledir (edilgen anlam). zur Diskussion stellen ↔ zur Diskussion stehen, unter Druck setzen ↔ unter Druck stehen. // Mnogi FVG dolaze u parovima: stellen/setzen/bringen = neko nešto radi (aktivno); stehen/kommen/geraten = nešto se dešava ili je stanje (pasivno značenje). zur Diskussion stellen ↔ zur Diskussion stehen, unter Druck setzen ↔ unter Druck stehen.",
      [['Der Lieferant setzt uns unter Druck. – Wir stehen unter Druck.', "The supplier is putting us under pressure. – We are under pressure. // Tedarikçi bize baskı yapıyor. – Baskı altındayız. // Dobavljač nas stavlja pod pritisak. – Pod pritiskom smo."]]],
    v: [w('unter Druck setzen', 'phrase', "to put under pressure // baskı yapmak // staviti pod pritisak", { id: 'unter-druck-setzen' }), w('in Gang kommen', 'phrase', "to get going, to get under way // harekete geçmek, başlamak // pokrenuti se", { id: 'in-gang-kommen' }), w('zur Diskussion stehen', 'phrase', "to be under discussion // tartışılıyor olmak // biti predmet rasprave", { id: 'zur-diskussion-stehen' })],
    s: [
      s('Nach langer Planung ist das Projekt endlich in Gang gekommen.', "After long planning the project has finally got under way. // Uzun bir planlamadan sonra proje nihayet başladı. // Nakon dugog planiranja projekat se konačno pokrenuo.", 'in Gang'),
      s('Ob wir den Standort schließen, steht im Moment nicht zur Diskussion.', "Whether we close the site isn't under discussion at the moment. // Tesisi kapatıp kapatmayacağımız şu an tartışma konusu değil. // Da li ćemo zatvoriti lokaciju trenutno nije predmet rasprave.", 'zur Diskussion'),
    ],
    x: [
      K('word_categorization', [['aktiv (jemand handelt)', ['zur Diskussion stellen', 'unter Druck setzen', 'in Gang bringen', 'zum Abschluss bringen']], ['passiv (etwas geschieht)', ['zur Diskussion stehen', 'unter Druck stehen', 'in Gang kommen', 'zum Abschluss kommen']]]),
      I('sentence_transformation', 'Passive Bedeutung: Die Leitung stellt den neuen Plan zur Diskussion. → Der neue Plan …', ['Der neue Plan steht zur Diskussion.']),
      Z('fill_blank', 'Die Verhandlungen sind endlich zum Abschluss ___.', [['gekommen', ['gekommen', 'gebracht', 'gestellt']]]),
      C('tense_selection', 'Welche Form passt? Letzte Woche ___ wir wegen der Lieferprobleme stark unter Druck.', ['standen', 'stellten', 'setzten'], 0),
    ],
  },
  6: {
    i: "A phone call with a customer: taking notes on an order. // Bir müşteriyle telefon görüşmesi: sipariş için not almak. // Telefonski razgovor s kupcem: bilješke o narudžbi.",
    v: [n('Kundennummer', 'f', 'die Kundennummern', "customer number // müşteri numarası // broj kupca"), n('Lieferadresse', 'f', 'die Lieferadressen', "delivery address // teslimat adresi // adresa za isporuku"), vb('notieren', 'notiert|notierte|hat notiert', "to note down // not etmek // zabilježiti")],
    r: 'bestellung auftrag lieferbedingungen auftragsbestaetigung',
    d: dl("Telefonat mit einer Kundin // Bir müşteriyle telefon görüşmesi // Telefonski razgovor s kupcem", "Mr Lindner (fictional print shop) takes an order by phone from Ms Hodžić. Amra works part-time in the office of a language school. // Bay Lindner (kurgusal matbaa) Hodžić Hanım'dan telefonla sipariş alıyor. Amra yarı zamanlı olarak bir dil okulunun ofisinde çalışıyor. // Gospodin Lindner (izmišljena štamparija) telefonom prima narudžbu od gospođe Hodžić. Amra skraćeno radi u kancelariji škole jezika.", [
      ['Herr Lindner', 'Druckerei Lindner, guten Tag, Sie sprechen mit Jörg Lindner.', "Lindner Print Shop, good afternoon, Jörg Lindner speaking. // Lindner Matbaası, iyi günler, Jörg Lindner ile görüşüyorsunuz. // Štamparija Lindner, dobar dan, Jörg Lindner pri telefonu."],
      ['Amra', 'Guten Tag, Herr Lindner, hier Hodžić von der Sprachschule Wortwerk. Ich rufe wegen Ihres Angebots Nummer 2025-117 an. Wir möchten gern bestellen.', "Good afternoon, Mr Lindner, this is Hodžić from the Wortwerk language school. I'm calling about your offer number 2025-117. We'd like to place an order. // İyi günler Bay Lindner, Wortwerk dil okulundan Hodžić. 2025-117 numaralı teklifiniz için arıyorum. Sipariş vermek istiyoruz. // Dobar dan, gospodine Lindner, ovdje Hodžić iz škole jezika Wortwerk. Zovem zbog vaše ponude broj 2025-117. Željeli bismo naručiti."],
      ['Herr Lindner', 'Das freut mich. Haben Sie Ihre Kundennummer zur Hand?', "I'm glad to hear it. Do you have your customer number to hand? // Buna sevindim. Müşteri numaranız yanınızda mı? // Drago mi je. Imate li pri ruci svoj broj kupca?"],
      ['Amra', 'Ja, K-4471. Wir nehmen die 300 Kursbücher wie angeboten. Bei den Flyern brauchen wir allerdings nur 1.000 Stück. Ändert sich dann der Preis?', "Yes, K-4471. We'll take the 300 coursebooks as offered. But we only need 1,000 flyers. Does the price change then? // Evet, K-4471. 300 ders kitabını teklif edildiği gibi alıyoruz. Ama broşürlerden sadece 1.000 adet lazım. O zaman fiyat değişiyor mu? // Da, K-4471. Uzimamo 300 udžbenika kako je ponuđeno. Ali letaka nam treba samo 1.000 komada. Mijenja li se onda cijena?"],
      ['Herr Lindner', 'Ja, 1.000 Flyer kosten pauschal 120 Euro statt 180. Ich notiere: 300 Bücher, 1.000 Flyer. Ist die Lieferadresse dieselbe wie die Rechnungsadresse?', "Yes, 1,000 flyers cost a flat 120 euros instead of 180. I'll note: 300 books, 1,000 flyers. Is the delivery address the same as the billing address? // Evet, 1.000 broşür 180 yerine götürü 120 Euro. Not alıyorum: 300 kitap, 1.000 broşür. Teslimat adresi fatura adresiyle aynı mı? // Da, 1.000 letaka košta paušalno 120 eura umjesto 180. Bilježim: 300 knjiga, 1.000 letaka. Je li adresa za isporuku ista kao adresa za račun?"],
      ['Amra', 'Nein, bitte liefern Sie an unsere Filiale in der Bahnhofstraße 5, zweiter Stock. Und könnten wir die Bücher schon bis zum 28. Februar bekommen? Unser Kurs beginnt am 3. März.', "No, please deliver to our branch at Bahnhofstraße 5, second floor. And could we get the books by 28 February? Our course starts on 3 March. // Hayır, lütfen Bahnhofstraße 5, ikinci kattaki şubemize teslim edin. Kitapları 28 Şubat'a kadar alabilir miyiz? Kursumuz 3 Mart'ta başlıyor. // Ne, molim vas isporučite u našu filijalu u Bahnhofstraße 5, drugi sprat. I možemo li dobiti knjige do 28. februara? Naš kurs počinje 3. marta."],
      ['Herr Lindner', 'Das ist knapp, aber machbar – vorausgesetzt, Sie geben die Druckdaten bis Freitag frei. Sie bekommen heute noch die Auftragsbestätigung per E-Mail.', "That's tight but doable – provided you approve the print files by Friday. You'll get the order confirmation by email today. // Bu sıkışık ama yapılabilir – baskı dosyalarını cumaya kadar onaylamanız koşuluyla. Sipariş onayını bugün e-postayla alacaksınız. // To je tijesno, ali izvodljivo – pod uslovom da odobrite podatke za štampu do petka. Potvrdu narudžbe dobit ćete danas e-mailom."],
    ]),
    x: [
      M('listen_match', [['Kundennummer', 'K-4471'], ['Kursbücher', '300 Stück'], ['Flyer', '1.000 Stück, 120 Euro'], ['Lieferadresse', 'Bahnhofstraße 5, 2. Stock'], ['Liefertermin', 'bis 28. Februar']]),
      C('dialogue_comprehension', 'Was muss Amra tun, damit der Termin klappt?', ['die Druckdaten bis Freitag freigeben', 'mehr Flyer bestellen', 'sofort bezahlen'], 0),
      C('dialogue_comprehension', 'Warum braucht Amra die Bücher bis 28. Februar?', ['Der Kurs beginnt am 3. März.', 'Die Schule zieht um.', 'Das Angebot ist dann nicht mehr gültig.'], 0),
      I('dictation', "Write what you hear. // Duyduğunuzu yazın. // Napišite šta čujete.", ['Sie bekommen heute noch die Auftragsbestätigung per E-Mail.'], { audio: 'Sie bekommen heute noch die Auftragsbestätigung per E-Mail.' }),
    ],
  },
  7: {
    i: "Reminders and complaints: polite but firm business phrases. // Ödeme hatırlatmaları ve şikâyetler: kibar ama kararlı iş kalıpları. // Opomene i reklamacije: ljubazne, ali odlučne poslovne fraze.",
    v: [
      n('Mahnung', 'f', 'die Mahnungen', "reminder (of payment), dunning letter // ödeme ihtarı // opomena"),
      n('Zahlungserinnerung', 'f', 'die Zahlungserinnerungen', "payment reminder // ödeme hatırlatması // podsjetnik za plaćanje"),
      n('Lieferverzug', 'm', '(kein Plural)', "delay in delivery // teslimat gecikmesi // kašnjenje isporuke"),
      n('Nachfrist', 'f', 'die Nachfristen', "extended deadline, period of grace // ek süre // naknadni rok"),
      vb('beanstanden', 'beanstandet|beanstandete|hat beanstandet', "to complain about, to object to // şikâyet etmek, itiraz etmek // reklamirati|prigovoriti"),
      w('mangelhaft', 'adjective', "defective // kusurlu // manjkav|neispravan"),
      n('Gutschrift', 'f', 'die Gutschriften', "credit note // alacak dekontu // knjižno odobrenje"),
      n('Kulanz', 'f', '(kein Plural)', "goodwill // iyi niyet jesti // susretljivost|kulantnost"),
    ],
    r: 'reklamation mangel frist umgehend',
    s: [
      s('Leider konnten wir bis heute keinen Zahlungseingang feststellen.', "Unfortunately we have not yet been able to record receipt of payment. // Maalesef bugüne kadar ödemenin yapıldığını tespit edemedik. // Nažalost, do danas nismo mogli utvrditi uplatu.", 'Zahlungseingang'),
      s('Wir setzen Ihnen hiermit eine Nachfrist bis zum 15. Mai.', "We hereby set you an extended deadline of 15 May. // İşbu yazıyla size 15 Mayıs'a kadar ek süre veriyoruz. // Ovim vam određujemo naknadni rok do 15. maja.", 'Nachfrist'),
      s('Aus Kulanz übernehmen wir die Versandkosten.', "As a gesture of goodwill we'll cover the shipping costs. // İyi niyet jesti olarak kargo ücretini üstleniyoruz. // Iz susretljivosti preuzimamo troškove dostave.", 'Kulanz'),
    ],
    x: [
      C('appropriate_response', 'Welche Formulierung ist höflich, aber bestimmt?', ['Sollten Sie die Zahlung bereits veranlasst haben, betrachten Sie dieses Schreiben bitte als gegenstandslos.', 'Zahlen Sie endlich!', 'Vielleicht könnten Sie irgendwann mal zahlen, wenn es passt.'], 0),
      M('definition_matching', [['die Mahnung', 'Aufforderung, eine offene Rechnung zu bezahlen'], ['der Lieferverzug', 'Die Ware kommt später als vereinbart.'], ['die Gutschrift', 'Ein Betrag wird dem Kunden gutgeschrieben.'], ['die Kulanz', 'Entgegenkommen ohne rechtliche Pflicht']]),
      C('vocabulary_in_context', 'Von den 300 Büchern sind 20 ___: Die Seiten 40 bis 60 fehlen.', ['mangelhaft', 'unverbindlich', 'pauschal'], 0),
      I('write_word', "Write the German word: credit note // Almanca sözcüğü yazın: alacak dekontu // Napišite njemačku riječ: knjižno odobrenje", ['Gutschrift', 'die Gutschrift']),
    ],
  },
  8: {
    i: "Resolving a delivery delay with a supplier. // Bir tedarikçiyle teslimat gecikmesini çözmek. // Rješavanje kašnjenja isporuke s dobavljačem.",
    v: [n('Engpass', 'm', 'die Engpässe', "bottleneck, shortage // darboğaz, sıkıntı // usko grlo|nestašica"), n('Teillieferung', 'f', 'die Teillieferungen', "partial delivery // kısmi teslimat // djelimična isporuka")],
    r: 'lieferverzug nachfrist kulanz auftrag versandkosten',
    d: dl("Lieferverzug klären // Teslimat gecikmesini çözmek // Rješavanje kašnjenja isporuke", "The books have not arrived. Amra calls Mr Lindner on 27 February. // Kitaplar gelmedi. Amra 27 Şubat'ta Bay Lindner'i arıyor. // Knjige nisu stigle. Amra 27. februara zove gospodina Lindnera.", [
      ['Amra', 'Herr Lindner, unsere Bücher sind noch nicht da. Der Liefertermin war morgen, und am Montag beginnt der Kurs.', "Mr Lindner, our books haven't arrived yet. The delivery date was tomorrow, and the course starts on Monday. // Bay Lindner, kitaplarımız hâlâ gelmedi. Teslim tarihi yarındı ve kurs pazartesi başlıyor. // Gospodine Lindner, naše knjige još nisu stigle. Rok isporuke je bio sutra, a kurs počinje u ponedjeljak."],
      ['Herr Lindner', 'Ich weiß, und es tut mir sehr leid. Wir hatten einen Engpass beim Papier. Ich kann Ihnen aber eine Lösung anbieten.', "I know, and I'm very sorry. We had a paper shortage. But I can offer you a solution. // Biliyorum ve çok üzgünüm. Kâğıtta bir sıkıntımız oldu. Ama size bir çözüm önerebilirim. // Znam, i jako mi je žao. Imali smo nestašicu papira. Ali mogu vam ponuditi rješenje."],
      ['Amra', 'Da bin ich gespannt.', "I'm curious. // Merak ediyorum. // Slušam vas."],
      ['Herr Lindner', 'Eine Teillieferung von 100 Büchern kann morgen früh bei Ihnen sein. Die restlichen 200 kommen spätestens nächsten Mittwoch.', "A partial delivery of 100 books can be with you tomorrow morning. The remaining 200 will arrive next Wednesday at the latest. // 100 kitaplık kısmi bir teslimat yarın sabah sizde olabilir. Kalan 200'ü en geç önümüzdeki çarşamba gelir. // Djelimična isporuka od 100 knjiga može biti kod vas sutra ujutro. Preostalih 200 stiže najkasnije sljedeće srijede."],
      ['Amra', 'Für den Kursstart reicht das. Aber Sie verstehen sicher, dass uns die Verzögerung Probleme bereitet. Wir mussten den Teilnehmenden Kopien zur Verfügung stellen.', "That's enough for the start of the course. But I'm sure you understand that the delay is causing us problems. We had to provide participants with copies. // Kursun başlangıcı için bu yeter. Ama gecikmenin bize sorun çıkardığını anlarsınız. Katılımcılara fotokopi vermek zorunda kaldık. // Za početak kursa je to dovoljno. Ali sigurno razumijete da nam kašnjenje stvara probleme. Morali smo polaznicima dati kopije."],
      ['Herr Lindner', 'Selbstverständlich. Aus Kulanz übernehmen wir die Versandkosten für beide Lieferungen und schreiben Ihnen fünf Prozent auf den Rechnungsbetrag gut.', "Of course. As a gesture of goodwill we'll cover the shipping costs for both deliveries and credit you with five per cent of the invoice amount. // Elbette. İyi niyet jesti olarak her iki teslimatın kargo ücretini üstleniyor ve fatura tutarının yüzde beşini size iade ediyoruz. // Naravno. Iz susretljivosti preuzimamo troškove dostave za obje isporuke i odobravamo vam pet posto od iznosa računa."],
      ['Amra', 'Das ist fair. Bitte bestätigen Sie mir das noch schriftlich.', "That's fair. Please confirm that in writing. // Bu adil. Lütfen bunu yazılı olarak da teyit edin. // To je fer. Molim vas da mi to i pismeno potvrdite."],
    ]),
    x: [
      C('dialogue_comprehension', 'Warum gibt es einen Lieferverzug?', ['wegen eines Engpasses beim Papier', 'wegen eines Streiks', 'weil Amra zu spät bestellt hat'], 0),
      C('dialogue_comprehension', 'Was bietet Herr Lindner als Ausgleich an?', ['keine Versandkosten und 5 % Gutschrift', 'kostenlose Flyer', 'einen neuen Kurs'], 0),
      C('speaker_intention', 'Warum sagt Amra „Wir mussten den Teilnehmenden Kopien zur Verfügung stellen“?', ['Sie macht deutlich, dass der Verzug Folgen hatte.', 'Sie lobt die Firma.', 'Sie bestellt Kopien.'], 0),
      R('roleplay', "You are the customer. A delivery is a week late. Stay polite but insist on a solution. // Müşterisiniz. Bir teslimat bir hafta gecikti. Kibar kalın ama çözüm için ısrar edin. // Vi ste kupac. Isporuka kasni sedmicu dana. Ostanite ljubazni, ali insistirajte na rješenju.", [
        ['Lieferant', 'Es tut uns leid, die Ware kommt leider erst in zwei Wochen.', "We're sorry, unfortunately the goods won't arrive for another two weeks. // Üzgünüz, mallar maalesef ancak iki hafta sonra gelecek. // Žao nam je, roba nažalost stiže tek za dvije sedmice."],
        LT(['Das ist für uns ein großes Problem. Wäre eine Teillieferung möglich?', 'Dann storniere ich alles und zeige Sie an!', 'Kein Problem, wir warten.'], 0),
        ['Lieferant', 'Eine Teillieferung könnten wir in drei Tagen schicken.', "We could send a partial delivery in three days. // Üç gün içinde kısmi bir teslimat gönderebiliriz. // Djelimičnu isporuku mogli bismo poslati za tri dana."],
        LT(['Gut. Und wie kommen Sie uns bei den zusätzlichen Kosten entgegen?', 'Drei Tage? Viel zu spät!', 'Danke, das ist alles.'], 0),
      ]),
    ],
  },
  9: {
    i: "Writing a business complaint with a deadline. // Süre belirten bir iş şikâyeti yazmak. // Pisanje poslovne reklamacije s rokom.",
    v: [n('Ersatzlieferung', 'f', 'die Ersatzlieferungen', "replacement delivery // yedek teslimat // zamjenska isporuka"), vb('vom Vertrag zurücktreten', 'tritt zurück|trat zurück|ist zurückgetreten', "to withdraw from the contract // sözleşmeden dönmek // odustati od ugovora", { id: 'vom-vertrag-zuruecktreten' })],
    r: 'beanstanden mangelhaft nachfrist gutschrift in-anspruch-nehmen',
    x: [
      W('formal_email', "Write a complaint (120–150 words): of the 300 coursebooks delivered, 20 are defective (pages 40–60 missing). Describe the problem with reference to the order, demand a replacement delivery within 7 days, and state what you will do otherwise. Use at least two Funktionsverbgefüge. // Bir şikâyet e-postası yazın (120–150 sözcük): Teslim edilen 300 ders kitabından 20'si kusurlu (40–60. sayfalar eksik). Siparişe atıfla sorunu anlatın, 7 gün içinde yedek teslimat isteyin ve aksi halde ne yapacağınızı belirtin. En az iki Funktionsverbgefüge kullanın. // Napišite reklamaciju (120–150 riječi): od 300 isporučenih udžbenika 20 je neispravno (nedostaju stranice 40–60). Opišite problem s pozivom na narudžbu, zahtijevajte zamjensku isporuku u roku od 7 dana i navedite šta ćete u suprotnom uraditi. Koristite barem dva Funktionsverbgefüge.", 120, 150, ['formality', 'structure', 'grammar', 'task'],
        'Betreff: Reklamation – Auftrag Nr. 2025-117, Lieferung vom 5. März\n\nSehr geehrter Herr Lindner,\n\nam 5. März haben wir die restlichen 200 Kursbücher aus unserem Auftrag Nr. 2025-117 erhalten. Leider müssen wir 20 Exemplare beanstanden: Bei diesen Büchern fehlen die Seiten 40 bis 60. Fotos der mangelhaften Exemplare finden Sie im Anhang.\n\nDa unsere Kurse bereits laufen, bitten wir Sie um eine Ersatzlieferung bis spätestens 14. März. Die mangelhaften Bücher stellen wir Ihnen selbstverständlich zur Abholung zur Verfügung.\n\nSollte die Ersatzlieferung bis zu diesem Termin nicht erfolgen, behalten wir uns vor, für diese Exemplare vom Vertrag zurückzutreten und eine entsprechende Gutschrift in Anspruch zu nehmen.\n\nBitte geben Sie uns kurz Bescheid, wann wir mit der Lieferung rechnen können.\n\nMit freundlichen Grüßen\nAmra Hodžić\nSprachschule Wortwerk',
        ["reference to order and date // sipariş ve tarihe atıf // poziv na narudžbu i datum", "exact description of the defect // kusurun tam tarifi // tačan opis nedostatka", "clear demand + deadline // net talep + süre // jasan zahtjev + rok", "consequence // sonuç // posljedica", "polite tone // kibar üslup // ljubazan ton"]),
      C('correct_sentence_selection', 'Welcher Satz passt am besten in eine Reklamation?', ['Wir bitten Sie, uns bis zum 14. März Ersatz zu liefern.', 'Ihre Bücher sind Müll.', 'Vielleicht könnten Sie, wenn Sie Lust haben, mal neue Bücher schicken.'], 0),
    ],
  },
  10: {
    i: "Review: business correspondence, Funktionsverbgefüge and nominal style. // Tekrar: iş yazışmaları, Funktionsverbgefüge ve ad üslubu. // Ponavljanje: poslovna korespondencija, Funktionsverbgefüge i nominalni stil.",
    r: 'auftrag auftragsbestaetigung unverbindlich mahnung lieferverzug nachfrist gutschrift kulanz zur-verfuegung-stellen in-auftrag-geben in-frage-kommen bescheid-geben unter-druck-setzen in-gang-kommen',
    x: [
      Z('multiple_blanks', 'Wir haben 300 Bücher in Auftrag ___. Wegen eines Engpasses ist die Lieferung in Verzug ___. Eine Stornierung kommt für uns jedoch nicht in Frage, sofern Sie uns bis Freitag Bescheid ___.', [['gegeben', ['gegeben', 'gestellt', 'genommen']], ['geraten', ['geraten', 'gesetzt', 'gestellt']], ['geben', ['geben', 'sagen', 'stellen']]]),
      I('sentence_transformation', 'Nominalstil: Wenn Sie zu spät zahlen, berechnen wir Mahngebühren.', ['Bei Zahlungsverzug berechnen wir Mahngebühren.', 'Bei verspäteter Zahlung berechnen wir Mahngebühren.']),
      C('synonym_selection', '„umgehend“ bedeutet:', ['sofort', 'ungefähr', 'umständlich'], 0),
      M('word_matching', [['eine Mahnung', 'schicken'], ['eine Nachfrist', 'setzen'], ['einen Auftrag', 'erteilen'], ['eine Gutschrift', 'ausstellen']]),
      W('text_correction', "Rewrite this email in a formal business style. // Bu e-postayı resmî iş üslubunda yeniden yazın. // Prepišite ovaj e-mail u formalnom poslovnom stilu.", 0, 0, ['formality', 'grammar'],
        'Sehr geehrte Damen und Herren,\n\nleider ist unsere Bestellung Nr. 4471 vom 2. Mai bis heute nicht eingetroffen. Wir bitten Sie, uns umgehend einen verbindlichen Liefertermin mitzuteilen. Sollte die Lieferung nicht bis zum 20. Mai erfolgen, müssen wir vom Vertrag zurücktreten.\n\nMit freundlichen Grüßen',
        ["formal greeting and closing // resmî hitap ve kapanış // formalni pozdrav i završetak", "reference number and date // referans numarası ve tarih // broj i datum", "no colloquial words // gündelik sözcük yok // bez kolokvijalnih riječi"],
        { source: 'Hallo Leute, unsere Bestellung (Nr. 4471, 2.5.) ist immer noch nicht da!!! Was ist denn da los? Schickt mal endlich, sonst bestellen wir halt woanders. Tschüss' }),
    ],
  },
};
