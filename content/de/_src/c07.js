const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  1: {
    i: 'Basic banking terms: account, transfer, IBAN. // Temel bankacılık terimleri: hesap, havale, IBAN. // Osnovni bankarski pojmovi: račun, transfer, IBAN.',
    v: [
      n('Konto', 'n', 'die Konten', 'account // hesap // račun'),
      n('Girokonto', 'n', 'die Girokonten', 'current account|checking account // vadesiz hesap // tekući račun'),
      n('Kontoauszug', 'm', 'die Kontoauszüge', 'bank statement // hesap özeti // izvod s računa'),
      n('Lastschrift', 'f', 'die Lastschriften', 'direct debit // otomatik ödeme talimatı // direktno zaduženje'),
      n('Dauerauftrag', 'm', 'die Daueraufträge', 'standing order // düzenli ödeme talimatı // trajni nalog'),
      n('Kontostand', 'm', 'die Kontostände', 'account balance // hesap bakiyesi // stanje na računu'),
      vb('überweisen', 'überweist|überwies|hat überwiesen', 'to transfer (money) // havale etmek // uplatiti|prebaciti (novac)'),
      vb('abheben', 'hebt ab|hob ab|hat abgehoben', 'to withdraw (money) // para çekmek // podići (novac)'),
      vb('einzahlen', 'zahlt ein|zahlte ein|hat eingezahlt', 'to deposit (money) // para yatırmak // uplatiti (na račun)'),
      n('Geldautomat', 'm', 'die Geldautomaten', 'cash machine|ATM // bankamatik // bankomat', { n: 'n-noun: den Geldautomaten. Austria: Bankomat. // n-ismi: den Geldautomaten. Avusturya: Bankomat. // n-imenica: den Geldautomaten. Austrija: Bankomat.' }),
      n('Gebühr', 'f', 'die Gebühren', 'fee|charge // ücret|masraf // naknada|taksa'),
      n('Empfänger', 'm', 'die Empfänger', 'recipient // alıcı // primalac'),
    ],
    r: 'bank ueberweisung karte geld sparen rechnung',
    s: [
      s('Ich möchte 200 Euro abheben.', 'I would like to withdraw 200 euros. // 200 euro çekmek istiyorum. // Želim podići 200 eura.', 'abheben'),
      s('Die Miete wird per Dauerauftrag überwiesen.', 'The rent is transferred by standing order. // Kira düzenli ödeme talimatıyla havale edilir. // Kirija se uplaćuje trajnim nalogom.', 'Dauerauftrag'),
      s('Bitte geben Sie die IBAN des Empfängers ein.', 'Please enter the recipient\'s IBAN. // Lütfen alıcının IBAN\'ını girin. // Molimo unesite IBAN primaoca.', 'Empfängers'),
      s('Für das Konto zahlt man fünf Euro Gebühr im Monat.', 'You pay a fee of five euros a month for the account. // Hesap için ayda beş euro ücret ödenir. // Za račun se plaća naknada od pet eura mjesečno.', 'Gebühr'),
    ],
    x: [
      M('word_matching', [['abheben', 'to withdraw // para çekmek // podići'], ['einzahlen', 'to deposit // yatırmak // uplatiti'], ['überweisen', 'to transfer // havale etmek // prebaciti'], ['der Kontostand', 'balance // bakiye // stanje'], ['die Gebühr', 'fee // ücret // naknada']]),
      C('vocabulary_in_context', 'Jeden Monat am 1. geht die Miete automatisch an den Vermieter. Das ist ein ___.', ['Dauerauftrag', 'Kontoauszug', 'Geldautomat'], 0),
      K('word_categorization', [['Geld kommt aufs Konto', ['einzahlen', 'das Gehalt', 'die Gutschrift']], ['Geld geht vom Konto', ['abheben', 'die Lastschrift', 'die Gebühr']]]),
      I('vocabulary_recall', 'German for "account" (with article): // "Hesap" Almancada (artikelle): // "Račun" (bankovni) na njemačkom (s članom):', ['das Konto']),
    ],
  },
  2: {
    i: 'Opening a bank account. // Banka hesabı açmak. // Otvaranje bankovnog računa.',
    v: [n('Bankberaterin', 'f', 'die Bankberaterinnen', 'bank advisor (female) // banka danışmanı (kadın) // bankarska savjetnica'), n('Kontoführungsgebühr', 'f', 'die Kontoführungsgebühren', 'account maintenance fee // hesap işletim ücreti // naknada za vođenje računa'), n('Geheimzahl', 'f', 'die Geheimzahlen', 'PIN // şifre (PIN) // PIN|tajni broj')],
    r: 'girokonto konto meldebescheinigung reisepass gebuehr karte',
    d: dl('Ein Konto eröffnen // Hesap açmak // Otvaranje računa', 'Lena opens her first German current account. // Lena ilk Alman vadesiz hesabını açıyor. // Lena otvara svoj prvi njemački tekući račun.', [
      ['Bankberaterin', 'Guten Tag, Frau Fischer. Sie möchten ein Girokonto eröffnen?', 'Hello, Ms Fischer. You\'d like to open a current account? // İyi günler Fischer Hanım. Vadesiz hesap açmak istiyorsunuz? // Dobar dan, gospođo Fischer. Želite otvoriti tekući račun?'],
      ['Lena', 'Ja, genau. Ich bin Studentin. Gibt es ein Konto ohne Kontoführungsgebühr?', 'Yes, exactly. I\'m a student. Is there an account without a maintenance fee? // Evet, aynen. Öğrenciyim. Ücretsiz bir hesap var mı? // Da, tačno. Studentica sam. Postoji li račun bez naknade za vođenje?'],
      ['Bankberaterin', 'Ja, für Studierende bis 27 ist das Konto kostenlos. Ich brauche nur Ihren Ausweis, Ihre Meldebescheinigung und Ihre Immatrikulationsbescheinigung.', 'Yes, for students up to 27 the account is free. I just need your ID, your certificate of registration and your enrolment certificate. // Evet, 27 yaşına kadar öğrenciler için hesap ücretsiz. Sadece kimliğinize, ikamet belgenize ve öğrenci belgenize ihtiyacım var. // Da, za studente do 27 godina račun je besplatan. Treba mi samo vaša lična karta, potvrda o prijavi i potvrda o upisu.'],
      ['Lena', 'Hier, bitte. Bekomme ich auch eine Karte?', 'Here you are. Do I get a card as well? // Buyurun. Kart da alacak mıyım? // Izvolite. Dobijam li i karticu?'],
      ['Bankberaterin', 'Ja, eine Girocard und auf Wunsch eine Kreditkarte. Die Karte kommt in etwa einer Woche per Post, die Geheimzahl in einem separaten Brief.', 'Yes, a debit card and, if you wish, a credit card. The card arrives by post in about a week, the PIN in a separate letter. // Evet, bir banka kartı ve isterseniz kredi kartı. Kart yaklaşık bir hafta içinde postayla gelir, şifre ayrı bir mektupla. // Da, debitnu karticu i po želji kreditnu karticu. Kartica stiže poštom za otprilike sedmicu, PIN u posebnom pismu.'],
      ['Lena', 'Kann ich am Geldautomaten anderer Banken kostenlos Geld abheben?', 'Can I withdraw money for free at other banks\' cash machines? // Başka bankaların bankamatiklerinden ücretsiz para çekebilir miyim? // Mogu li besplatno podizati novac na bankomatima drugih banaka?'],
      ['Bankberaterin', 'Leider nicht immer. Am besten nutzen Sie die Automaten unserer Bank oder zahlen mit Karte. Online-Banking ist natürlich inklusive.', 'Unfortunately not always. It\'s best to use our bank\'s machines or pay by card. Online banking is of course included. // Maalesef her zaman değil. En iyisi bankamızın makinelerini kullanmanız ya da kartla ödemeniz. İnternet bankacılığı tabii ki dahil. // Nažalost, ne uvijek. Najbolje je da koristite bankomate naše banke ili plaćate karticom. Online bankarstvo je naravno uključeno.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Warum ist das Konto für Lena kostenlos?', ['Sie ist Studentin unter 27.', 'Sie hat viel Geld.', 'Sie hat eine Kreditkarte.'], 0),
      C('dialogue_comprehension', 'Wie kommt die Geheimzahl?', ['in einem separaten Brief', 'per SMS', 'mit der Karte zusammen'], 0),
      R('guided_conversation', 'Open a bank account. // Banka hesabı açın. // Otvorite bankovni račun.', [
        ['Bankberater', 'Guten Tag, was kann ich für Sie tun?', 'Hello, what can I do for you? // İyi günler, size nasıl yardımcı olabilirim? // Dobar dan, šta mogu učiniti za vas?'],
        LT(['Ich möchte ein Girokonto eröffnen.', 'Ich möchte ein Girokonto abheben.', 'Ich möchte ein Girokonto überweisen.'], 0),
        ['Bankberater', 'Gern. Haben Sie Ihre Meldebescheinigung dabei?', 'Sure. Do you have your certificate of registration with you? // Tabii. İkamet belgeniz yanınızda mı? // Rado. Imate li potvrdu o prijavi sa sobom?'],
        LT(['Ja, hier ist sie. Wie hoch sind die Gebühren?', 'Ja, hier ist er. Wie hoch ist die Gebühren?', 'Nein, die habe ich vergessen mitzubringen nicht.'], 0),
      ]),
      C('vocabulary_in_context', 'Sie müssen am Automaten eine vierstellige ___ eingeben.', ['Geheimzahl', 'Gebühr', 'Kontonummer'], 0),
    ],
  },
  3: {
    i: 'The genitive: whose? die Adresse des Kunden. // Genitiv: kimin? die Adresse des Kunden. // Genitiv: čiji? die Adresse des Kunden.',
    g: ['de-g-genitive-case', 'The genitive answers "wessen?" (whose?). Masculine/neuter: des/eines/meines + noun -(e)s (des Kontos, des Vertrags, eines Kunden – n-nouns take -n). Feminine and plural: der/einer/meiner, no noun ending (der Bank, der Kunden). The genitive noun follows the other noun: die Nummer des Kontos. Names: Lenas Konto. // Genitiv "wessen?" (kimin?) sorusunu cevaplar. Eril/nötr: des/eines/meines + isim -(e)s (des Kontos, des Vertrags; n-isimler -n alır: des Kunden). Dişil ve çoğul: der/einer/meiner, isme ek yok. Genitiv isim diğer ismin ardından gelir: die Nummer des Kontos — hesabın numarası. İsimler: Lenas Konto. // Genitiv odgovara na "wessen?" (čiji?). Muški/srednji rod: des/eines/meines + imenica -(e)s (des Kontos, des Vertrags; n-imenice -n: des Kunden). Ženski rod i množina: der/einer/meiner, imenica bez nastavka. Imenica u genitivu dolazi iza druge imenice: die Nummer des Kontos — broj računa. Imena: Lenas Konto.',
      [['Die Filiale der Sparkasse ist am Bahnhof.', 'The Sparkasse branch is at the station. // Sparkasse\'nin şubesi istasyonda. // Poslovnica Sparkasse je na stanici.']]],
    v: [w('wessen', 'pronoun', 'whose // kimin // čiji')],
    r: 'konto kunde empfaenger gebuehr',
    s: [
      s('Wessen Karte ist das? – Das ist die Karte meines Mannes.', 'Whose card is that? – That\'s my husband\'s card. // Bu kimin kartı? – Kocamın kartı. // Čija je to kartica? – To je kartica mog muža.', 'meines Mannes'),
      s('Die Höhe der Gebühren steht im Vertrag.', 'The amount of the fees is in the contract. // Ücretlerin miktarı sözleşmede yazıyor. // Visina naknada piše u ugovoru.', 'der Gebühren'),
      s('Bitte notieren Sie den Namen des Empfängers.', 'Please note the name of the recipient. // Lütfen alıcının adını not edin. // Molimo zabilježite ime primaoca.', 'des Empfängers'),
      s('Am Ende des Monats ist mein Konto fast leer.', 'At the end of the month my account is almost empty. // Ayın sonunda hesabım neredeyse boş. // Na kraju mjeseca moj račun je skoro prazan.', 'des Monats'),
    ],
    x: [
      Z('multiple_blanks', 'Das ist das Büro ___ Bankberaterin. Die Öffnungszeiten ___ Filiale sind 9–16 Uhr. Am Anfang ___ Jahres gibt es neue Gebühren.', [['der', ['der', 'des', 'die']], ['der', ['der', 'des', 'dem']], ['des', ['des', 'der', 'dem']]]),
      I('sentence_transformation', 'Genitiv: das Konto + mein Sohn', ['das Konto meines Sohnes', 'das Konto meines Sohns']),
      C('case_selection', 'Die Nummer ___ Kunden steht oben rechts.', ['des', 'dem', 'den'], 0),
      M('word_matching', [['der Monat', 'des Monats'], ['das Jahr', 'des Jahres'], ['die Bank', 'der Bank'], ['der Kunde', 'des Kunden'], ['die Konten', 'der Konten']]),
    ],
  },
  4: {
    i: 'Safety tips for online banking from a bank. // Bir bankadan internet bankacılığı güvenlik ipuçları. // Sigurnosni savjeti banke za online bankarstvo.',
    v: [n('Betrug', 'm', '(kein Plural)', 'fraud // dolandırıcılık // prevara'), n('Passwort', 'n', 'die Passwörter', 'password // şifre|parola // lozinka'), vb('sperren', 'sperrt|sperrte|hat gesperrt', 'to block|to lock // bloke etmek|kapatmak // blokirati')],
    r: 'konto geheimzahl kontostand ueberweisen',
    rd: rd('Sicher im Online-Banking: 6 Tipps Ihrer Bank', 'professional', `
Online-Banking ist praktisch – aber auch Betrüger nutzen das Internet. Mit diesen Tipps schützen Sie Ihr Geld:

1. Die Bank fragt nie nach Ihrem Passwort. Weder per E-Mail noch am Telefon werden Sie von Mitarbeitern unserer Bank nach Ihrer PIN oder TAN gefragt. Solche Nachrichten sind immer Betrug („Phishing").

2. Prüfen Sie die Adresse der Internetseite. Geben Sie die Adresse unserer Bank immer selbst ein, statt auf Links in E-Mails zu klicken.

3. Halten Sie die Software Ihres Smartphones aktuell. Updates schließen Sicherheitslücken.

4. Kontrollieren Sie regelmäßig Ihre Kontoauszüge. Je früher Sie eine falsche Abbuchung bemerken, desto schneller können wir helfen.

5. Benutzen Sie für das Online-Banking kein öffentliches WLAN, zum Beispiel im Café oder am Flughafen.

6. Im Notfall: Wenn Ihre Karte gestohlen wurde oder Sie Betrug vermuten, lassen Sie Ihre Karte sofort sperren. Der zentrale Sperr-Notruf 116 116 ist rund um die Uhr erreichbar – auch aus dem Ausland.`,
      [['der Betrüger', 'fraudster // dolandırıcı // prevarant'], ['die TAN', 'transaction number (one-time code) // tek kullanımlık işlem kodu // jednokratni kod za transakciju'], ['die Sicherheitslücke', 'security gap // güvenlik açığı // sigurnosni propust'], ['die Abbuchung', 'debit // hesaptan çekilen tutar // terećenje računa'], ['vermuten', 'to suspect // şüphelenmek // sumnjati']],
      [
        TF('Die Bank fragt manchmal per E-Mail nach der PIN.', false),
        q('specific_information', 'Was soll man statt eines Links in einer E-Mail tun?', ['die Adresse der Bank selbst eingeben', 'den Link schnell öffnen', 'die Bank anrufen und das Passwort sagen'], 0),
        q('mc_comprehension', 'Warum soll man Kontoauszüge regelmäßig kontrollieren?', ['um falsche Abbuchungen früh zu bemerken', 'um Gebühren zu sparen', 'weil die Bank es verlangt'], 0),
        q('specific_information', 'Welche Nummer ruft man an, um die Karte zu sperren?', ['116 116', '110', '112'], 0),
      ]),
    x: [
      I('sentence_transformation', 'Genitiv aus dem Text: die Adresse von unserer Bank → die Adresse …', ['die Adresse unserer Bank']),
      C('scenario_decision', 'Sie bekommen eine SMS: „Ihr Konto wird gesperrt. Bestätigen Sie Ihre PIN hier: www.sparkasse-sicher.info". Was tun Sie?', ['nichts eingeben und die Bank über die offizielle Nummer informieren', 'die PIN schnell eingeben', 'die SMS an Freunde schicken'], 0),
    ],
  },
  5: {
    i: 'Genitive or von + dative? // Genitiv mi von + Dativ mi? // Genitiv ili von + dativ?',
    g: ['de-g-genitive-case', 'In everyday speech Germans often replace the genitive with von + dative: das Konto von meinem Bruder (= das Konto meines Bruders). In writing (letters, forms, news) the genitive is standard. Use von when there is no article word, e.g. with plural nouns or names ending in -s: die Wünsche von Kunden, das Auto von Hans. // Günlük konuşmada Almanlar Genitiv yerine sıkça von + Dativ kullanır: das Konto von meinem Bruder. Yazıda (mektup, form, haber) Genitiv standarttır. Artikel yoksa von kullanılır: die Wünsche von Kunden, das Auto von Hans. // U svakodnevnom govoru Nijemci često zamjenjuju genitiv sa von + dativ: das Konto von meinem Bruder. U pisanju (pisma, formulari, vijesti) genitiv je standard. Kad nema člana, koristi se von: die Wünsche von Kunden, das Auto von Hans.',
      [['Das ist das Handy von meiner Schwester.', 'That\'s my sister\'s phone. // Bu kız kardeşimin telefonu. // To je mobitel moje sestre.']]],
    r: 'wessen konto',
    s: [
      s('Die Kreditkarte von meinem Vater wurde gestohlen.', 'My father\'s credit card was stolen. // Babamın kredi kartı çalındı. // Ukradena je kreditna kartica mog oca.', 'von meinem Vater'),
      s('Die Kreditkarte meines Vaters wurde gestohlen.', 'My father\'s credit card was stolen. // Babamın kredi kartı çalındı. // Ukradena je kreditna kartica mog oca.', 'meines Vaters'),
      s('Das ist die Meinung von vielen Experten.', 'That\'s the opinion of many experts. // Bu birçok uzmanın görüşü. // To je mišljenje mnogih stručnjaka.', 'von vielen Experten'),
    ],
    x: [
      K('word_categorization', [['eher gesprochen', ['das Auto von meinem Chef', 'die Tasche von der Lehrerin']], ['eher geschrieben', ['das Auto meines Chefs', 'die Tasche der Lehrerin']]]),
      I('sentence_transformation', 'Schreiben Sie im Genitiv: der Kontostand von meiner Firma', ['der Kontostand meiner Firma']),
      I('sentence_transformation', 'Sagen Sie mit von: die Wohnung meiner Eltern', ['die Wohnung von meinen Eltern']),
      C('correct_sentence_selection', 'Which is correct? // Hangisi doğru? // Šta je tačno?', ['die Erfahrungen von Kunden', 'die Erfahrungen Kunden', 'die Erfahrungen des Kunden von'], 0),
    ],
  },
  6: {
    i: 'A problem with a card: a call to the bank hotline. // Kartla ilgili bir sorun: banka çağrı merkezine telefon. // Problem s karticom: poziv banci.',
    r: 'sperren geheimzahl karte geldautomat kontostand',
    d: dl('Meine Karte ist gesperrt! // Kartım bloke oldu! // Kartica mi je blokirana!', 'Emre calls the hotline of his bank. // Emre bankasının çağrı merkezini arıyor. // Emre zove korisnički servis svoje banke.', [
      ['Hotline', 'Willkommen beim Kundenservice der Rheinbank. Mein Name ist Schulz. Wie kann ich helfen?', 'Welcome to Rheinbank customer service. My name is Schulz. How can I help? // Rheinbank müşteri hizmetlerine hoş geldiniz. Adım Schulz. Nasıl yardımcı olabilirim? // Dobro došli u korisnički servis Rheinbanke. Moje ime je Schulz. Kako mogu pomoći?'],
      ['Emre', 'Guten Tag. Der Geldautomat hat meine Karte nicht akzeptiert. Da steht „Karte gesperrt".', 'Hello. The cash machine didn\'t accept my card. It says "card blocked". // İyi günler. Bankamatik kartımı kabul etmedi. "Kart bloke" yazıyor. // Dobar dan. Bankomat nije prihvatio moju karticu. Piše "kartica blokirana".'],
      ['Hotline', 'Haben Sie vielleicht dreimal die falsche Geheimzahl eingegeben?', 'Did you perhaps enter the wrong PIN three times? // Belki üç kez yanlış şifre mi girdiniz? // Jeste li možda tri puta unijeli pogrešan PIN?'],
      ['Emre', 'Hm, ja, das kann sein. Ich habe eine neue Karte und habe die Nummern verwechselt.', 'Hmm, yes, that may be. I have a new card and mixed up the numbers. // Hmm, evet, olabilir. Yeni bir kartım var ve numaraları karıştırdım. // Hm, da, moguće je. Imam novu karticu i pomiješao sam brojeve.'],
      ['Hotline', 'Für die Entsperrung muss ich zuerst Ihre Identität prüfen. Wie lautet Ihr Geburtsdatum und die Postleitzahl Ihrer Adresse?', 'To unblock it I first need to check your identity. What is your date of birth and the postcode of your address? // Kilidi açmak için önce kimliğinizi doğrulamam gerekiyor. Doğum tarihiniz ve adresinizin posta kodu nedir? // Za deblokadu prvo moram provjeriti vaš identitet. Koji je vaš datum rođenja i poštanski broj vaše adrese?'],
      ['Emre', '12. April 1990, und die Postleitzahl ist 50733.', '12 April 1990, and the postcode is 50733. // 12 Nisan 1990, posta kodu da 50733. // 12. april 1990., a poštanski broj je 50733.'],
      ['Hotline', 'Danke. Die Sperre wird in etwa einer Stunde aufgehoben. Ab morgen können Sie wieder ganz normal bezahlen und abheben.', 'Thank you. The block will be lifted in about an hour. From tomorrow you can pay and withdraw as usual again. // Teşekkürler. Bloke yaklaşık bir saat içinde kaldırılacak. Yarından itibaren yine normal şekilde ödeme yapıp para çekebilirsiniz. // Hvala. Blokada će biti uklonjena za otprilike sat vremena. Od sutra možete ponovo normalno plaćati i podizati novac.'],
    ]),
    x: [
      C('extended_listening', 'Warum ist Emres Karte gesperrt?', ['Er hat dreimal die falsche PIN eingegeben.', 'Die Karte wurde gestohlen.', 'Sein Konto ist leer.'], 0),
      C('extended_listening', 'Was fragt die Hotline, um die Identität zu prüfen?', ['Geburtsdatum und Postleitzahl', 'PIN und Passwort', 'Kontostand und Gehalt'], 0),
      I('listen_type', 'Ab wann kann Emre wieder normal bezahlen? (ein Wort)', ['morgen', 'ab morgen'], { audio: 'Ab morgen können Sie wieder ganz normal bezahlen und abheben.' }),
      C('speaker_intention', 'Was meint Emre mit „Das kann sein"?', ['Er gibt zu, dass er vielleicht einen Fehler gemacht hat.', 'Er ist sicher, dass alles richtig war.', 'Er ist verärgert.'], 0),
    ],
  },
  7: {
    i: 'Budget and saving: income, expenses, saving. // Bütçe ve tasarruf: gelir, gider, birikim. // Budžet i štednja: prihodi, rashodi, štednja.',
    v: [
      n('Einnahmen', 'f', '(nur Plural)', 'income|revenue // gelir // prihodi', { id: 'einnahmen' }),
      n('Ausgaben', 'f', '(nur Plural)', 'expenses|spending // giderler|harcamalar // rashodi|troškovi', { id: 'ausgaben' }),
      n('Haushaltsbuch', 'n', 'die Haushaltsbücher', 'household budget book // bütçe defteri // kućna knjiga troškova'),
      n('Ersparnisse', 'f', '(nur Plural)', 'savings // birikim // ušteđevina', { id: 'ersparnisse' }),
      n('Schulden', 'f', '(nur Plural)', 'debts // borçlar // dugovi', { id: 'schulden' }),
      n('Kredit', 'm', 'die Kredite', 'loan // kredi // kredit'),
      n('Zinsen', 'm', '(nur Plural)', 'interest (on money) // faiz // kamata', { id: 'zinsen' }),
      vb('ausgeben', 'gibt aus|gab aus|hat ausgegeben', 'to spend (money) // harcamak // potrošiti'),
      vb('sich leisten', 'leistet sich|leistete sich|hat sich geleistet', 'to afford // -e gücü yetmek // priuštiti sebi', { n: 'Dative reflexive: Ich kann mir das nicht leisten. // Dativ dönüşlü: Ich kann mir das nicht leisten. // Dativ: Ich kann mir das nicht leisten.' }),
      w('sparsam', 'adjective', 'thrifty|economical // tutumlu // štedljiv'),
    ],
    r: 'sparen geld gehalt miete',
    s: [
      s('Ich kann mir im Moment kein neues Auto leisten.', 'I can\'t afford a new car at the moment. // Şu an yeni bir arabaya gücüm yetmez. // Trenutno ne mogu sebi priuštiti novi auto.', 'leisten'),
      s('Für Lebensmittel geben wir etwa 400 Euro im Monat aus.', 'We spend about 400 euros a month on food. // Yiyeceğe ayda yaklaşık 400 euro harcıyoruz. // Na hranu trošimo oko 400 eura mjesečno.', 'geben'),
      s('Wegen der hohen Zinsen nehme ich keinen Kredit auf.', 'Because of the high interest I\'m not taking out a loan. // Yüksek faiz yüzünden kredi çekmiyorum. // Zbog visoke kamate ne uzimam kredit.', 'Zinsen'),
      s('Sie schreibt alle Ausgaben in ein Haushaltsbuch.', 'She writes all expenses in a budget book. // Bütün harcamaları bir bütçe defterine yazıyor. // Sve troškove zapisuje u kućnu knjigu troškova.', 'Haushaltsbuch'),
    ],
    x: [
      K('word_categorization', [['Einnahmen', ['das Gehalt', 'das Kindergeld', 'die Zinsen auf dem Sparkonto']], ['Ausgaben', ['die Miete', 'die Versicherung', 'die Lebensmittel']]]),
      C('vocabulary_in_context', 'Mein Bruder kauft nie etwas Unnötiges und spart jeden Cent. Er ist sehr ___.', ['sparsam', 'teuer', 'gültig'], 0),
      M('word_matching', [['Schulden', 'debts // borçlar // dugovi'], ['Ersparnisse', 'savings // birikim // ušteđevina'], ['ausgeben', 'to spend // harcamak // potrošiti'], ['sich leisten', 'to afford // gücü yetmek // priuštiti']]),
      I('translate_sentence', 'Translate: I can\'t afford that. // Çevirin: Buna gücüm yetmez. // Prevedite: To ne mogu sebi priuštiti.', ['Ich kann mir das nicht leisten.', 'Das kann ich mir nicht leisten.']),
    ],
  },
  8: {
    i: 'Cash, cards and the Sparkasse: attitudes to money in D-A-CH. // Nakit, kart ve Sparkasse: D-A-CH\'de paraya bakış. // Gotovina, kartice i Sparkasse: odnos prema novcu u D-A-CH.',
    v: [n('Bargeld', 'n', '(kein Plural)', 'cash // nakit // gotovina'), n('Sparkasse', 'f', 'die Sparkassen', 'savings bank // tasarruf bankası (Sparkasse) // štedionica (Sparkasse)')],
    r: 'konto karte sparen girokonto',
    rd: rd('Nur Bares ist Wahres?', 'culture', `
„Nur Bares ist Wahres" – nur Bargeld ist echtes Geld. Dieses Sprichwort zeigt eine typisch deutsche Haltung. Lange Zeit wurde in Deutschland und Österreich mehr bar bezahlt als in fast allen anderen Ländern Europas. Noch heute akzeptieren manche Bäckereien, Kneipen und kleine Läden keine Karten.

Woher kommt diese Liebe zum Bargeld? Viele Menschen sagen, dass sie mit Bargeld ihre Ausgaben besser kontrollieren können. Außerdem spielt der Datenschutz eine Rolle: Wer bar bezahlt, hinterlässt keine Datenspuren. Historisch haben die Deutschen zudem zwei große Inflationen erlebt, in denen Ersparnisse fast wertlos wurden – das hat das Verhältnis zum Geld geprägt.

Seit der Corona-Pandemie zahlen aber auch in Deutschland immer mehr Menschen mit Karte oder Smartphone. In der Schweiz ist kontaktloses Bezahlen mit der App TWINT sehr beliebt.

Auch das Sparen hat Tradition. Fast jede Stadt hat ihre Sparkasse, und viele Kinder bekommen schon früh ein Sparbuch. In der Türkei investieren viele Familien eher in Gold oder Immobilien, und in Bosnien und Herzegowina sparte man früher oft in D-Mark oder Euro „unter der Matratze".`,
      [['das Sprichwort', 'proverb // atasözü // poslovica'], ['die Haltung', 'attitude // tutum // stav'], ['die Datenspur', 'data trail // veri izi // digitalni trag'], ['wertlos', 'worthless // değersiz // bezvrijedan'], ['prägen', 'to shape // şekillendirmek // oblikovati']],
      [
        q('main_idea', 'Was ist das Thema?', ['die deutsche Beziehung zu Bargeld und Sparen', 'wie man ein Konto eröffnet', 'Gold als Geldanlage in der Türkei'], 0),
        TF('In manchen Bäckereien kann man nur bar bezahlen.', true),
        q('mc_comprehension', 'Welcher Grund für die Liebe zum Bargeld wird NICHT genannt?', ['Bargeld bringt hohe Zinsen.', 'Kontrolle der Ausgaben', 'Datenschutz'], 0),
        q('specific_information', 'Was ist TWINT?', ['eine Bezahl-App in der Schweiz', 'eine deutsche Bank', 'ein Sparbuch für Kinder'], 0),
      ]),
    c: 'In Germany, it is normal to split the bill in a restaurant ("Zusammen oder getrennt?"). Tips are usually 5–10%, given directly when paying: say the total amount you want to pay ("Machen Sie 30") rather than leaving money on the table. // Almanya\'da restoranda hesabı bölüşmek normaldir ("Zusammen oder getrennt?" – Birlikte mi ayrı mı?). Bahşiş genellikle %5–10\'dur ve ödeme sırasında verilir: masada para bırakmak yerine ödemek istediğiniz toplam tutarı söyleyin ("Machen Sie 30"). // U Njemačkoj je normalno podijeliti račun u restoranu ("Zusammen oder getrennt?" – Zajedno ili odvojeno?). Napojnica je obično 5–10% i daje se pri plaćanju: recite ukupan iznos koji želite platiti ("Machen Sie 30") umjesto da ostavljate novac na stolu.',
    x: [
      W('open_question', 'How do people in your country pay and save? Compare with Germany (60–90 words). // Ülkenizde insanlar nasıl ödeme yapıyor ve birikim yapıyor? Almanya ile karşılaştırın (60–90 sözcük). // Kako ljudi u vašoj zemlji plaćaju i štede? Uporedite s Njemačkom (60–90 riječi).', 60, 90, ['grammar', 'vocabulary', 'coherence', 'task'],
        'In der Türkei zahlt man heute sehr oft mit Karte, sogar am Kiosk. In Deutschland war ich überrascht, dass manche Cafés nur Bargeld nehmen. Beim Sparen sind die Unterschiede auch groß: Meine Eltern kaufen lieber Gold, weil die Inflation hoch ist. Die Deutschen haben dagegen oft ein Sparkonto. Ich selbst zahle fast immer mit dem Handy.', []),
    ],
  },
  9: {
    i: 'Talking about your money habits. // Para alışkanlıklarınız hakkında konuşmak. // Razgovor o navikama s novcem.',
    r: 'sparsam ausgeben sich-leisten haushaltsbuch ersparnisse bargeld',
    x: [
      P('answer_spoken_question', { q: 'Wie gehen Sie mit Geld um? Sparen Sie oder geben Sie Ihr Geld lieber aus?', model: 'Ich bin ziemlich sparsam. Am Anfang des Monats überweise ich hundert Euro auf mein Sparkonto. Den Rest meines Gehalts gebe ich für Miete, Essen und Freizeit aus. Manchmal leiste ich mir etwas Schönes, zum Beispiel ein Konzert.' }),
      P('answer_spoken_question', { q: 'Wofür würden Sie gern sparen?', model: 'Ich spare für eine Reise nach Japan. Das ist der Traum meines Lebens.' }),
      R('interactive_conversation', 'A friend asks you for money-saving tips. Answer. // Bir arkadaşınız para biriktirme ipuçları soruyor. Cevap verin. // Prijatelj vas pita za savjete o štednji. Odgovorite.', [
        ['Tom', 'Am Ende des Monats ist mein Konto immer leer. Hast du einen Tipp?', 'At the end of the month my account is always empty. Do you have a tip? // Ay sonunda hesabım hep boş. Bir tavsiyen var mı? // Na kraju mjeseca račun mi je uvijek prazan. Imaš li savjet?'],
        LT(['Schreib doch alle Ausgaben in ein Haushaltsbuch. Dann siehst du, wofür du dein Geld ausgibst.', 'Kauf dir einfach ein neues Auto.', 'Nimm einen Kredit mit hohen Zinsen.'], 0, 'Du'),
        ['Tom', 'Gute Idee. Und sonst?', 'Good idea. Anything else? // İyi fikir. Başka? // Dobra ideja. Još nešto?'],
        LT(['Richte am Anfang des Monats einen Dauerauftrag auf ein Sparkonto ein.', 'Heb jeden Tag Geld am Automaten ab.', 'Gib mehr Geld im Restaurant aus.'], 0, 'Du'),
      ]),
    ],
  },
  10: {
    i: 'Review: banking and the genitive. // Tekrar: bankacılık ve Genitiv. // Ponavljanje: bankarstvo i genitiv.',
    r: 'konto girokonto ueberweisen abheben einzahlen dauerauftrag gebuehr kontostand schulden zinsen sich-leisten',
    x: [
      Z('multiple_blanks', 'Die IBAN ___ Empfängers ist falsch. Bitte prüfen Sie die Daten ___ Überweisung. Die Filiale ___ Bank ist heute geschlossen.', [['des', ['des', 'der', 'dem']], ['der', ['der', 'des', 'die']], ['meiner', ['meiner', 'meines', 'meinem']]]),
      M('word_matching', [['Geld abheben', 'Geldautomat'], ['Miete jeden Monat zahlen', 'Dauerauftrag'], ['Karte gestohlen', 'Karte sperren'], ['alle Bewegungen sehen', 'Kontoauszug']]),
      I('sentence_transformation', 'Genitiv: das Gehalt von meiner Frau', ['das Gehalt meiner Frau']),
      C('case_selection', 'Am Ende ___ Jahres bekomme ich eine Abrechnung.', ['des', 'dem', 'der'], 0),
      C('appropriate_response', 'The bank clerk asks: "Wie viel möchten Sie abheben?" // Banka memuru soruyor. // Službenik banke pita.', ['Dreihundert Euro, bitte.', 'Ja, gern.', 'Meine Geheimzahl ist 1234.'], 0),
    ],
  },
};
