// B1 c18 Novac i banka – Money and banking
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF, WHICH, FORM, LISTEN, ck } = require('./x');

module.exports = {
  1: {
    i: 'Banking: current account, savings, loan, interest, instalment … // Bankwesen: Girokonto, Ersparnisse, Kredit, Zinsen, Rate … // Bankacılık: vadesiz hesap, birikim, kredi, faiz, taksit …',
    v: [
      n('tekući račun', 'm', 'tekući računi', 'current account // das Girokonto // vadesiz hesap'),
      n('štedni račun', 'm', 'štedni računi', 'savings account // das Sparkonto // tasarruf hesabı'),
      n('kredit', 'm', 'krediti', 'loan|credit // der Kredit // kredi'),
      n('kamata', 'f', 'kamate', 'interest (on money) // der Zins // faiz'),
      n('rata', 'f', 'rate', 'instalment // die Rate // taksit'),
      n('bankomat', 'm', 'bankomati', 'cash machine|ATM // der Geldautomat // bankamatik|ATM'),
      vb('podići', 'podignem,podignu,podigao', 'to withdraw (money)|to lift // abheben|heben // (para) çekmek|kaldırmak', { n: 'podići novac s računa. // Geld vom Konto abheben. // hesaptan para çekmek.' }),
      vb('uplatiti', 'uplatim,uplate,uplatio', 'to pay in|to deposit // einzahlen // yatırmak (para)'),
      n('provizija', 'f', 'provizije', 'commission|fee (bank) // die Gebühr|Provision // komisyon'),
      n('stanje na računu', 'n', null, 'account balance // der Kontostand // hesap bakiyesi'),
    ],
    s: [
      s('Plata mi stiže na tekući račun svakog desetog u mjesecu.', 'My salary comes into my current account on the tenth of every month. // Mein Gehalt kommt jeden Zehnten auf mein Girokonto. // Maaşım her ayın onunda vadesiz hesabıma yatıyor.', 'tekući račun'),
      s('Uzeli smo kredit za stan na dvadeset godina.', 'We took out a twenty-year loan for the flat. // Wir haben einen Kredit für die Wohnung auf zwanzig Jahre aufgenommen. // Daire için yirmi yıllık kredi çektik.', 'kredit'),
      s('Na ovom bankomatu se plaća provizija.', 'You pay a fee at this cash machine. // An diesem Geldautomaten zahlt man eine Gebühr. // Bu bankamatikte komisyon ödeniyor.', 'provizija'),
      s('Prije kupovine uvijek provjerim stanje na računu.', 'Before shopping I always check my account balance. // Vor dem Einkaufen prüfe ich immer meinen Kontostand. // Alışverişten önce hep hesap bakiyemi kontrol ederim.', 'stanje na računu'),
    ],
    xa: 'o0 t1 d3',
    x: [
      M('word_matching', [['kamata', 'interest // Zins // faiz'], ['rata', 'instalment // Rate // taksit'], ['bankomat', 'cash machine // Geldautomat // bankamatik'], ['provizija', 'fee // Gebühr // komisyon']]),
      C('antonym_selection', 'uplatiti ↔ ? // uplatiti ↔ ? // uplatiti ↔ ?', ['podići', 'otplatiti', 'štedjeti'], 0),
      C('vocabulary_in_context', 'Svaki mjesec plaćam ___ za auto. // … // …', ['ratu', 'kamatu', 'bankomat'], 0),
    ],
  },
  2: {
    i: 'Thousands, millions and percent. // Tausende, Millionen und Prozent. // Binler, milyonlar ve yüzdeler.',
    v: [
      n('milijarda', 'f', 'milijarde', 'billion (10⁹) // die Milliarde // milyar'),
      n('procenat', 'm', 'procenti', 'percentage|per cent // der Prozentsatz|das Prozent // yüzde', { n: 'posto (indeclinable) is more common in speech: pet posto. // posto ist häufiger: pet posto. // Konuşmada posto daha yaygın: pet posto.' }),
      v('zarez', 'noun', 'comma|decimal point // das Komma // virgül', { g: 'm' }),
      vb('porasti', 'porastem,porastu,porastao', 'to rise|to grow // steigen|wachsen // artmak|büyümek', { id: 'porasti-b1' }),
    ],
    s: [
      s('Kuća košta dvjesto pedeset hiljada maraka.', 'The house costs two hundred and fifty thousand marks. // Das Haus kostet zweihundertfünfzigtausend Mark. // Ev iki yüz elli bin mark.', 'hiljada maraka'),
      s('Cijene hrane su porasle za deset posto.', 'Food prices have risen by ten percent. // Die Lebensmittelpreise sind um zehn Prozent gestiegen. // Gıda fiyatları yüzde on arttı.', 'deset posto'),
      s('Kamata na kredit je četiri zarez pet posto.', 'The interest on the loan is four point five percent. // Der Kreditzins beträgt vier Komma fünf Prozent. // Kredi faizi yüzde dört virgül beş.', 'četiri zarez pet'),
      s('Firma je prošle godine zaradila dva miliona maraka.', 'The company earned two million marks last year. // Die Firma hat letztes Jahr zwei Millionen Mark verdient. // Şirket geçen yıl iki milyon mark kazandı.', 'dva miliona'),
    ],
    g: gn('bs-g-numbers-large', 'hiljada and milion are nouns: dvije hiljade, pet hiljada, tri miliona, deset miliona; the counted noun is in the genitive plural: hiljadu maraka. posto is indeclinable (pet posto). Thousands are written with a dot (1.500), decimals with a comma (2,5 = dva zarez pet). // hiljada und milion sind Nomen: dvije hiljade, pet hiljada, tri miliona; Gezähltes im Gen. Pl. posto unveränderlich. Tausender mit Punkt, Dezimalen mit Komma. // hiljada ve milion isimdir: dvije hiljade, pet hiljada, tri miliona; sayılan çoğul tamlayan. posto çekimsiz. Binler noktayla, ondalıklar virgülle.',
      [['U gradu živi oko sto dvadeset hiljada ljudi.', 'About one hundred and twenty thousand people live in the town. // In der Stadt leben etwa hundertzwanzigtausend Menschen. // Şehirde yaklaşık yüz yirmi bin kişi yaşıyor.']]),
    xa: 'o1 t0',
    x: [
      C('case_selection', 'Stan košta sto hiljada ___. // … // …', ['maraka', 'marke', 'marka'], 0, { i: FORM }),
      C('case_selection', 'Projekat je koštao četiri ___ eura. // … // …', ['miliona', 'milion', 'milioni'], 0, { i: FORM }),
      I('translate_sentence', 'Write in words: 3.500 KM // In Worten: 3.500 KM // Yazıyla: 3.500 KM', 'tri hiljade petsto maraka|tri hiljade i petsto maraka|tri hiljade petsto KM'),
      Z('fill_blank', 'Na štednju dobijam dva ___ posto kamate.', ['zarez'], 'I get two point … percent interest on my savings. // Auf meine Ersparnisse bekomme ich zwei Komma … Prozent Zinsen. // Birikimime yüzde iki virgül … faiz alıyorum.', { i: 'Complete: 2,… % // Ergänze: 2,… % // Tamamlayın: %2,…' }),
    ],
  },
  3: {
    i: 'Tom opens a bank account in Sarajevo. // Tom eröffnet ein Bankkonto in Sarajevo. // Tom Saraybosna’da banka hesabı açıyor.',
    v: [
      vb('otvoriti račun', 'otvorim račun,otvore račun,otvorio račun', 'to open an account // ein Konto eröffnen // hesap açmak'),
      n('mjesečna naknada', 'f', 'mjesečne naknade', 'monthly fee // die Monatsgebühr // aylık ücret'),
      n('mobilno bankarstvo', 'n', null, 'mobile banking // das Mobile Banking // mobil bankacılık'),
      n('potvrda o prebivalištu', 'f', null, 'proof of residence // die Wohnsitzbescheinigung // ikamet belgesi'),
    ],
    d: dl('Opening an account // Kontoeröffnung // Hesap açma', 'Tom is at a bank counter (fictional bank). // Tom ist am Bankschalter (fiktive Bank). // Tom banka gişesinde (kurgusal banka).', [
      ['Službenica', 'Dobar dan, izvolite.', 'Good afternoon, how can I help? // Guten Tag, bitte schön. // İyi günler, buyurun.'],
      ['Tom', 'Dobar dan. Htio bih otvoriti tekući račun. Ovdje radim od prošlog mjeseca.', 'Good afternoon. I’d like to open a current account. I’ve been working here since last month. // Guten Tag. Ich würde gern ein Girokonto eröffnen. Ich arbeite seit letztem Monat hier. // İyi günler. Vadesiz hesap açmak istiyorum. Geçen aydan beri burada çalışıyorum.'],
      ['Službenica', 'Može. Trebat će mi vaš pasoš, potvrda o prebivalištu i ugovor o radu.', 'Sure. I’ll need your passport, proof of residence and employment contract. // Gern. Ich brauche Ihren Pass, die Wohnsitzbescheinigung und den Arbeitsvertrag. // Olur. Pasaportunuz, ikamet belgeniz ve iş sözleşmeniz gerekecek.'],
      ['Tom', 'Evo, sve je tu. Koliko košta vođenje računa?', 'Here, it’s all here. How much does the account cost? // Hier, alles da. Was kostet die Kontoführung? // İşte, hepsi burada. Hesap işletim ücreti ne kadar?'],
      ['Službenica', 'Mjesečna naknada je pet maraka, a uz račun dobijate debitnu karticu i mobilno bankarstvo bez dodatnih troškova.', 'The monthly fee is five marks, and with the account you get a debit card and mobile banking at no extra cost. // Die Monatsgebühr beträgt fünf Mark, und zum Konto bekommen Sie eine Debitkarte und Mobile Banking ohne Zusatzkosten. // Aylık ücret beş mark; hesapla birlikte ek masraf olmadan banka kartı ve mobil bankacılık alıyorsunuz.'],
      ['Tom', 'A da li se plaća provizija kad podižem novac?', 'And is there a fee when I withdraw money? // Und zahlt man Gebühren beim Geldabheben? // Para çektiğimde komisyon ödeniyor mu?'],
      ['Službenica', 'Na našim bankomatima ne, na bankomatima drugih banaka da – oko dvije marke po podizanju. (Iznosi su primjer.)', 'At our cash machines no, at other banks’ machines yes – about two marks per withdrawal. (The amounts are examples.) // An unseren Automaten nicht, an Automaten anderer Banken ja – etwa zwei Mark pro Abhebung. (Die Beträge sind Beispiele.) // Bizim bankamatiklerimizde hayır, başka bankalarınkinde evet – çekim başına yaklaşık iki mark. (Tutarlar örnektir.)'],
      ['Tom', 'Razumijem. Hvala na objašnjenju, može.', 'I see. Thanks for the explanation, let’s do it. // Verstehe. Danke für die Erklärung, machen wir’s. // Anlıyorum. Açıklama için teşekkürler, olur.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Which documents does Tom need? // Welche Dokumente braucht Tom? // Tom’un hangi belgelere ihtiyacı var?', ['passport, proof of residence, employment contract // Pass, Wohnsitzbescheinigung, Arbeitsvertrag // pasaport, ikamet belgesi, iş sözleşmesi', 'only his passport // nur den Pass // sadece pasaport', 'a birth certificate // eine Geburtsurkunde // doğum belgesi'], 0),
      C('dialogue_comprehension', 'When does Tom pay a fee for withdrawals? // Wann zahlt Tom Gebühren fürs Abheben? // Tom para çekerken ne zaman komisyon öder?', ['at other banks’ cash machines // an Automaten anderer Banken // başka bankaların bankamatiklerinde', 'always // immer // her zaman', 'never // nie // hiçbir zaman'], 0),
      C('appropriate_response', 'Službenica: „Trebat će mi vaš pasoš.“ – Best answer: // Beste Antwort: // En iyi cevap:', ['Izvolite, evo ga.', 'Nemam vremena.', 'Hvala, i vama.'], 0),
      R('roleplay', 'You want to open a savings account. Ask about interest, fees and how to pay in money. // Du willst ein Sparkonto eröffnen. Frag nach Zinsen, Gebühren und Einzahlungen. // Tasarruf hesabı açmak istiyorsunuz. Faizi, ücretleri ve para yatırmayı sorun.', [
        ['Službenik', 'Izvolite, šta vam treba?', 'Yes, what do you need? // Bitte, was brauchen Sie? // Buyurun, neye ihtiyacınız var?'],
        ['Ti', '…', true],
        ['Službenik', 'Kamata zavisi od roka. Na koliko biste oročili novac?', 'The interest depends on the term. For how long would you deposit the money? // Der Zins hängt von der Laufzeit ab. Wie lange würden Sie das Geld anlegen? // Faiz vadeye bağlı. Parayı ne kadar süreliğine yatırırsınız?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  4: {
    i: 'Read about a family’s monthly budget (fictional). // Lies über das Monatsbudget einer Familie (fiktiv). // Bir ailenin aylık bütçesini okuyun (kurgusal).',
    v: [
      n('kućni budžet', 'm', 'kućni budžeti', 'household budget // das Haushaltsbudget // ev bütçesi'),
      n('prihod', 'm', 'prihodi', 'income // das Einkommen|die Einnahme // gelir'),
      n('rashod', 'm', 'rashodi', 'expense|expenditure // die Ausgabe // gider'),
      n('režije', 'f', null, 'utility bills (electricity, water, heating …) // die Nebenkosten // faturalar (elektrik, su, ısınma …)', { n: 'Plural only. // Nur Plural. // Yalnızca çoğul.' }),
      v('štedljiv', 'adjective', 'thrifty|economical // sparsam // tutumlu', { f: { f: 'štedljiva', n: 'štedljivo' } }),
      v('škrt', 'adjective', 'stingy // geizig // cimri'),
      v('zajednički', 'adjective', 'joint|common // gemeinsam // ortak'),
      n('školski pribor', 'm', null, 'school supplies // der Schulbedarf // okul malzemesi'),
    ],
    rd: rd('Where does our money go? // Wohin geht unser Geld? // Paramız nereye gidiyor?', 'article',
      'Porodica Mehić – Alma, Senad i njihovo dvoje djece – živi u Tuzli. Odlučili su da tri mjeseca zapisuju svaki trošak. „Mislili smo da znamo gdje nam ide novac“, kaže Alma. „Nismo imali pojma.“\n\nNjihov zajednički mjesečni prihod je oko 2.800 maraka. Najveći rashod je rata za stan: 650 maraka. Slijede hrana (oko 900 maraka), režije (struja, voda, grijanje i internet – zimi i do 350 maraka), gorivo i prevoz (200), te troškovi za djecu, od užine do školskog pribora.\n\n„Najviše nas je iznenadila kahva“, smije se Senad. „Kahva u gradu, sok, nešto slatko usput – to je bilo skoro 150 maraka mjesečno. Nismo ni primijetili.“\n\nSad imaju jednostavno pravilo: čim plata stigne, deset posto ide na štedni račun. „Bolje je štedjeti odmah nego čekati da nešto ostane na kraju mjeseca – jer ne ostane“, objašnjava Alma.\n\nDa li su postali škrti? „Ne“, kaže Senad. „Samo štedljiviji. I dalje idemo na kahvu – ali sad znamo koliko nas košta.“\n\n(Porodica i iznosi su izmišljeni, kao primjer.)',
      'The Mehić family – Alma, Senad and their two children – live in Tuzla. They decided to write down every expense for three months. “We thought we knew where our money goes,” says Alma. “We had no idea.”\n\nTheir joint monthly income is about 2,800 marks. The biggest expense is the instalment for the flat: 650 marks. Then come food (about 900 marks), utility bills (electricity, water, heating and internet – in winter up to 350 marks), fuel and transport (200), and costs for the children, from snacks to school supplies.\n\n“What surprised us most was coffee,” Senad laughs. “Coffee in town, a juice, something sweet on the way – that was almost 150 marks a month. We didn’t even notice.”\n\nNow they have a simple rule: as soon as the salary arrives, ten percent goes into the savings account. “It’s better to save straight away than to wait for something to be left at the end of the month – because nothing is,” Alma explains.\n\nHave they become stingy? “No,” says Senad. “Just thriftier. We still go for coffee – but now we know how much it costs us.”\n\n(The family and the amounts are invented, as an example.) // Familie Mehić – Alma, Senad und ihre zwei Kinder – lebt in Tuzla. Sie beschlossen, drei Monate lang jede Ausgabe aufzuschreiben. „Wir dachten, wir wüssten, wohin unser Geld geht“, sagt Alma. „Wir hatten keine Ahnung.“\n\nIhr gemeinsames Monatseinkommen beträgt etwa 2.800 Mark. Die größte Ausgabe ist die Rate für die Wohnung: 650 Mark. Es folgen Lebensmittel (etwa 900 Mark), Nebenkosten (Strom, Wasser, Heizung und Internet – im Winter bis zu 350 Mark), Kraftstoff und Verkehr (200) sowie Kosten für die Kinder, von der Pausenmahlzeit bis zum Schulbedarf.\n\n„Am meisten hat uns der Kaffee überrascht“, lacht Senad. „Kaffee in der Stadt, ein Saft, etwas Süßes unterwegs – das waren fast 150 Mark im Monat. Wir haben es nicht einmal bemerkt.“\n\nJetzt haben sie eine einfache Regel: Sobald das Gehalt kommt, gehen zehn Prozent aufs Sparkonto. „Es ist besser, sofort zu sparen, als zu warten, bis am Monatsende etwas übrig bleibt – denn es bleibt nichts“, erklärt Alma.\n\nSind sie geizig geworden? „Nein“, sagt Senad. „Nur sparsamer. Wir gehen immer noch Kaffee trinken – aber jetzt wissen wir, was es uns kostet.“\n\n(Familie und Beträge sind erfunden, als Beispiel.) // Mehić ailesi – Alma, Senad ve iki çocukları – Tuzla’da yaşıyor. Üç ay boyunca her harcamayı yazmaya karar verdiler. “Paramızın nereye gittiğini bildiğimizi sanıyorduk,” diyor Alma. “Hiçbir fikrimiz yokmuş.”\n\nOrtak aylık gelirleri yaklaşık 2.800 mark. En büyük gider daire taksiti: 650 mark. Ardından yiyecek (yaklaşık 900 mark), faturalar (elektrik, su, ısınma ve internet – kışın 350 marka kadar), yakıt ve ulaşım (200) ve atıştırmalıktan okul malzemesine kadar çocuk masrafları geliyor.\n\n“Bizi en çok kahve şaşırttı,” diye gülüyor Senad. “Şehirde kahve, bir meyve suyu, yolda tatlı bir şey – ayda neredeyse 150 mark ediyordu. Fark etmemiştik bile.”\n\nŞimdi basit bir kuralları var: maaş gelir gelmez yüzde onu tasarruf hesabına gidiyor. “Ay sonunda bir şey kalmasını beklemektense hemen biriktirmek daha iyi – çünkü kalmıyor,” diye açıklıyor Alma.\n\nCimri mi oldular? “Hayır,” diyor Senad. “Sadece daha tutumlu. Hâlâ kahveye gidiyoruz – ama artık bize kaça mal olduğunu biliyoruz.”\n\n(Aile ve tutarlar örnek olarak uydurulmuştur.)',
      [
        q('main_idea', 'What did the family learn? // Was hat die Familie gelernt? // Aile ne öğrendi?', ['where their money really goes // wohin ihr Geld wirklich geht // paralarının gerçekte nereye gittiğini', 'how to get a loan // wie man einen Kredit bekommt // nasıl kredi alınacağını', 'how to earn more // wie man mehr verdient // nasıl daha çok kazanılacağını'], 0),
        q('specific_information', 'What is their biggest expense? // Was ist ihre größte Ausgabe? // En büyük giderleri ne?', ['food // Lebensmittel // yiyecek', 'the flat instalment // die Wohnungsrate // daire taksiti', 'coffee // Kaffee // kahve'], 0, 'Food (about 900 KM) is more than the flat (650 KM). // Lebensmittel (ca. 900) > Wohnung (650). // Yiyecek (≈900) > daire (650).'),
        q('mc_comprehension', 'What is their new rule? // Was ist ihre neue Regel? // Yeni kuralları ne?', ['10 % of the salary goes to savings at once // 10 % des Gehalts sofort aufs Sparkonto // maaşın %10’u hemen tasarrufa', 'no more coffee in town // kein Kaffee mehr in der Stadt // şehirde artık kahve yok', 'only cash payments // nur Barzahlung // sadece nakit ödeme'], 0),
        q('true_false', 'Senad says they have become stingy. // Senad sagt, sie seien geizig geworden. // Senad cimri olduklarını söylüyor.', TF, 1),
      ],
      [['zapisivati', 'to write down // aufschreiben // not etmek'], ['zajednički', 'joint|common // gemeinsam // ortak'], ['užina', 'snack (school) // die Pausenmahlzeit // ara öğün'], ['školski pribor', 'school supplies // der Schulbedarf // okul malzemesi'], ['škrt', 'stingy // geizig // cimri']]),
    x: [
      K('word_categorization', [['prihod // Einnahme // gelir', ['plata', 'penzija', 'kamata na štednju']], ['rashod // Ausgabe // gider', ['režije', 'rata za stan', 'gorivo']]]),
      I('complete_sentence', 'Complete from the text: “Čim plata stigne, deset ___ ide na štedni račun.” // Ergänze aus dem Text: // Metinden tamamlayın:', 'posto'),
    ],
  },
  5: {
    i: 'Listen to bank announcements and a phone message (fictional). // Hör Bankansagen und eine Telefonnachricht (fiktiv). // Banka duyurularını ve bir telefon mesajını dinleyin (kurgusal).',
    v: [
      n('poslovnica', 'f', 'poslovnice', 'branch (bank, company) // die Filiale // şube'),
      n('služba za kartice', 'f', null, 'card services (bank department) // der Kartenservice // kart hizmetleri'),
      vb('blokirati', 'blokiram,blokiraju,blokirao', 'to block // sperren // bloke etmek'),
    ],
    s: [
      s('Ako izgubite karticu, odmah je blokirajte.', 'If you lose your card, block it immediately. // Wenn Sie Ihre Karte verlieren, sperren Sie sie sofort. // Kartınızı kaybederseniz hemen bloke ettirin.', 'blokirajte'),
    ],
    xa: 'd0',
    x: [
      C('listen_select', 'Why will the branch be closed? // Warum ist die Filiale geschlossen? // Şube neden kapalı olacak?', ['because of renovation // wegen Renovierung // tadilat nedeniyle', 'because of a holiday // wegen eines Feiertags // tatil nedeniyle', 'because of a strike // wegen eines Streiks // grev nedeniyle'], 0, { i: LISTEN, a: 'Poštovani klijenti, obavještavamo vas da će naša poslovnica u Ulici Maršala Tita od ponedjeljka do srijede biti zatvorena zbog renoviranja. Za to vrijeme možete koristiti poslovnicu na Skenderiji ili mobilno bankarstvo. Hvala na razumijevanju. (Obavještenje je izmišljeno.)' }),
      C('listen_select', 'What alternatives are offered? // Welche Alternativen gibt es? // Hangi alternatifler sunuluyor?', ['another branch or mobile banking // eine andere Filiale oder Mobile Banking // başka bir şube veya mobil bankacılık', 'only the phone line // nur die Telefonleitung // sadece telefon hattı', 'nothing // nichts // hiçbir şey'], 0, { i: LISTEN, a: 'Za to vrijeme možete koristiti poslovnicu na Skenderiji ili mobilno bankarstvo.' }),
      C('extended_listening', 'Why is the bank calling Selma? // Warum ruft die Bank Selma an? // Banka Selma’yı neden arıyor?', ['to check a suspicious payment // um eine verdächtige Zahlung zu prüfen // şüpheli bir ödemeyi kontrol etmek için', 'to offer a loan // um einen Kredit anzubieten // kredi teklif etmek için', 'to say her card has expired // weil ihre Karte abgelaufen ist // kartının süresi dolduğu için'], 0, { i: LISTEN, a: 'Dobar dan, gospođo Selma, ovdje služba za kartice. Jučer u 23 sata vašom karticom je pokušano plaćanje od četiri hiljade maraka u inostranstvu. Iz sigurnosnih razloga privremeno smo blokirali karticu. Molimo vas da nas nazovete na broj sa poleđine kartice. Napominjemo: nikad vas nećemo pitati za PIN. (Poruka je izmišljena.)' }),
      Z('listen_complete', 'Iz sigurnosnih razloga privremeno smo ___ karticu. Nikad vas nećemo pitati za ___.', ['blokirali', 'PIN'], 'For security reasons we have temporarily blocked the card. We will never ask you for your PIN. // Aus Sicherheitsgründen haben wir die Karte vorübergehend gesperrt. Wir fragen Sie nie nach der PIN. // Güvenlik nedeniyle kartı geçici olarak bloke ettik. Sizden asla PIN istemeyeceğiz.', { i: LISTEN, a: 'Iz sigurnosnih razloga privremeno smo blokirali karticu. Nikad vas nećemo pitati za PIN.' }),
    ],
  },
  6: {
    i: 'I’m short of money: the genitive of lack, quantity and with verbs. // Mir fehlt Geld: Genitiv bei Mangel, Menge und Verben. // Param yetmiyor: eksiklik, miktar ve fiillerle tamlayan.',
    v: [
      v('nedostaje mi', 'phrase', 'I lack|I’m short of // mir fehlt // … eksik|… yetmiyor', { id: 'nedostaje-mi-b1', n: '+ genitive (some) or nominative (a whole thing). // + Genitiv (etwas davon) oder Nominativ. // + tamlayan (bir miktar) ya da yalın.' }),
      v('dosta', 'adverb', 'enough|quite a lot // genug|ziemlich viel // yeterince|epey', { id: 'dosta-b1' }),
      vb('plašiti se', 'plašim se,plaše se,plašio se', 'to be afraid (of) // Angst haben (vor) // korkmak', { n: '+ genitive: plašiti se duga. // + Genitiv. // + tamlayan.' }),
    ],
    s: [
      s('Na kraju mjeseca uvijek mi nedostaje novca.', 'At the end of the month I’m always short of money. // Am Monatsende fehlt mir immer Geld. // Ay sonunda hep param yetmiyor.', 'nedostaje novca'),
      s('Nemam dovoljno para za novi laptop.', 'I don’t have enough money for a new laptop. // Ich habe nicht genug Geld für einen neuen Laptop. // Yeni bir dizüstü bilgisayar için yeterince param yok.', 'para'),
      s('Plašim se kredita, zato radije štedim.', 'I’m afraid of loans, so I’d rather save. // Ich habe Angst vor Krediten, deshalb spare ich lieber. // Krediden korkuyorum, o yüzden biriktirmeyi tercih ediyorum.', 'kredita'),
      s('Bez stalnog posla teško je dobiti kredit.', 'Without a permanent job it’s hard to get a loan. // Ohne feste Stelle ist es schwer, einen Kredit zu bekommen. // Sürekli bir iş olmadan kredi almak zor.', 'Bez stalnog posla'),
    ],
    g: gn('bs-g-genitive-advanced', 'Genitive for lack (nema novca, nedostaje mi vremena), quantity (mnogo, malo, dosta, nekoliko + gen.), with verbs (bojati se, plašiti se, sjećati se, stidjeti se + gen.) and after many prepositions (bez, osim, zbog, tokom, umjesto …). // Genitiv bei Mangel, Menge, mit Verben (bojati se, sjećati se) und nach Präpositionen (bez, zbog, tokom …). // Eksiklik, miktar, fiiller (bojati se, sjećati se) ve edatlarla (bez, zbog, tokom …) tamlayan.',
      [['Tokom praznika potrošili smo dosta novca.', 'During the holidays we spent quite a lot of money. // In den Ferien haben wir ziemlich viel Geld ausgegeben. // Tatilde epey para harcadık.']]),
    xa: 'o0 t2',
    x: [
      C('case_selection', 'U novčaniku nemam ni ___. // … // …', ['marke', 'marka', 'markom'], 0, { i: FORM, x: 'ni + genitive: not a single mark. // ni + Genitiv: keine einzige Mark. // ni + tamlayan: tek bir mark bile.' }),
      Z('fill_blank', 'Sjećaš li se ___ (naša prva plata)?', ['naše prve plate'], 'Do you remember our first salary? // Erinnerst du dich an unser erstes Gehalt? // İlk maaşımızı hatırlıyor musun?', { i: FORM }),
      C('correct_sentence_selection', WHICH, ['Umjesto kredita, uzeli smo novac od roditelja.', 'Umjesto kredit, uzeli smo novac od roditelji.', 'Umjesto kreditom, uzeli smo novac od roditelja.'], 0),
      I('translate_sentence', 'Translate: “We don’t have enough time.” // Übersetze: „Wir haben nicht genug Zeit.“ // Çevirin: “Yeterince vaktimiz yok.”', 'Nemamo dovoljno vremena.|Nemamo dosta vremena.|Mi nemamo dovoljno vremena.'),
    ],
  },
  7: {
    i: 'The convertible mark (KM): the currency of Bosnia and Herzegovina. // Die Konvertible Mark (KM): die Währung von BiH. // Konvertibl mark (KM): Bosna-Hersek’in para birimi.',
    v: [
      n('konvertibilna marka', 'f', 'konvertibilne marke', 'convertible mark (BAM) // die Konvertible Mark // konvertibl mark'),
      n('kovanica', 'f', 'kovanice', 'coin // die Münze // madeni para'),
      n('novčanica', 'f', 'novčanice', 'banknote // der Geldschein // kâğıt para'),
      n('sitniš', 'm', null, 'small change // das Kleingeld // bozuk para'),
      n('mjenjačnica', 'f', 'mjenjačnice', 'bureau de change // die Wechselstube // döviz bürosu'),
      n('valuta', 'f', 'valute', 'currency // die Währung // para birimi'),
      n('fiksni kurs', 'm', null, 'fixed exchange rate // fester Wechselkurs // sabit kur'),
    ],
    rd: rd('The convertible mark // Die Konvertible Mark // Konvertibl mark', 'culture',
      'Valuta Bosne i Hercegovine je konvertibilna marka, skraćeno KM (međunarodna oznaka je BAM). Uvedena je 1998. godine. Ime „marka“ nije slučajno: njena vrijednost je u početku bila vezana za njemačku marku, u odnosu jedan prema jedan. Kad je Njemačka uvela euro, marka je vezana za euro, po fiksnom kursu: jedan euro vrijedi 1,95583 KM. Zato ljudi u svakodnevnom računanju često kažu da je euro „otprilike dvije marke“.\n\nJedna marka ima sto feninga. U novčanicima ćete naći kovanice od pet, deset, dvadeset i pedeset feninga te od jedne, dvije i pet maraka, a novčanice od deset, dvadeset, pedeset, sto i dvjesto maraka.\n\nZa turiste je dobro znati nekoliko stvari. Euro se ponegdje prima, posebno u turističkim mjestima, ali kusur ćete obično dobiti u markama. Novac se može zamijeniti u banci ili mjenjačnici. U manjim prodavnicama, na pijaci ili u pekari dobro je imati sitniša, jer prodavači ne vole razbijati velike novčanice.\n\nI na kraju, malo gramatike: kaže se jedna marka, dvije marke, ali pet maraka!',
      'The currency of Bosnia and Herzegovina is the convertible mark, abbreviated KM (the international code is BAM). It was introduced in 1998. The name “mark” is not a coincidence: its value was at first tied to the German mark, at a ratio of one to one. When Germany introduced the euro, the mark was tied to the euro at a fixed rate: one euro is worth 1.95583 KM. That is why in everyday calculations people often say a euro is “about two marks”.\n\nOne mark has one hundred feninga. In your wallet you will find coins of five, ten, twenty and fifty feninga and of one, two and five marks, and banknotes of ten, twenty, fifty, one hundred and two hundred marks.\n\nFor tourists it is good to know a few things. The euro is accepted in some places, especially in tourist areas, but you will usually get your change in marks. Money can be exchanged at a bank or a bureau de change. In smaller shops, at the market or at the bakery it’s good to have small change, because sellers don’t like breaking large notes.\n\nAnd finally, a little grammar: you say jedna marka, dvije marke, but pet maraka! // Die Währung von Bosnien und Herzegowina ist die Konvertible Mark, abgekürzt KM (internationaler Code BAM). Sie wurde 1998 eingeführt. Der Name „Mark“ ist kein Zufall: Ihr Wert war anfangs im Verhältnis eins zu eins an die Deutsche Mark gebunden. Als Deutschland den Euro einführte, wurde die Mark zu einem festen Kurs an den Euro gebunden: Ein Euro ist 1,95583 KM wert. Deshalb sagt man im Alltag oft, ein Euro sei „ungefähr zwei Mark“.\n\nEine Mark hat hundert Feninga. Im Geldbeutel finden Sie Münzen zu fünf, zehn, zwanzig und fünfzig Feninga sowie zu einer, zwei und fünf Mark, und Scheine zu zehn, zwanzig, fünfzig, hundert und zweihundert Mark.\n\nFür Touristen ist einiges gut zu wissen. Der Euro wird mancherorts angenommen, besonders in Touristenorten, aber Wechselgeld bekommt man meist in Mark. Geld kann man in der Bank oder Wechselstube tauschen. In kleineren Läden, auf dem Markt oder in der Bäckerei ist Kleingeld gut, weil Verkäufer ungern große Scheine wechseln.\n\nUnd zum Schluss etwas Grammatik: Man sagt jedna marka, dvije marke, aber pet maraka! // Bosna-Hersek’in para birimi konvertibl mark’tır, kısaca KM (uluslararası kodu BAM). 1998’de tedavüle girdi. “Mark” adı tesadüf değil: değeri başlangıçta bire bir oranla Alman markına bağlıydı. Almanya avroya geçince mark sabit bir kurla avroya bağlandı: bir avro 1,95583 KM eder. Bu yüzden günlük hesaplarda insanlar genellikle bir avronun “aşağı yukarı iki mark” olduğunu söyler.\n\nBir mark yüz feningdir. Cüzdanınızda beş, on, yirmi ve elli feninglik ve bir, iki ve beş marklık madeni paralar; on, yirmi, elli, yüz ve iki yüz marklık banknotlar bulursunuz.\n\nTuristlerin bilmesi iyi olan birkaç şey var. Avro bazı yerlerde, özellikle turistik bölgelerde kabul edilir ama para üstünü genellikle mark olarak alırsınız. Para bankada ya da döviz bürosunda bozdurulabilir. Küçük dükkânlarda, pazarda ya da fırında bozuk para bulundurmak iyidir, çünkü satıcılar büyük banknotları bozmayı sevmez.\n\nVe son olarak biraz dilbilgisi: jedna marka, dvije marke ama pet maraka denir!',
      [
        q('specific_information', 'When was the KM introduced? // Wann wurde die KM eingeführt? // KM ne zaman tedavüle girdi?', ['in 1998 // 1998 // 1998’de', 'in 1992 // 1992 // 1992’de', 'in 2002 // 2002 // 2002’de'], 0),
        q('mc_comprehension', 'Why do people say a euro is “about two marks”? // Warum sagt man, ein Euro sei „etwa zwei Mark“? // Neden bir avronun “yaklaşık iki mark” olduğu söylenir?', ['because the fixed rate is 1.95583 // weil der feste Kurs 1,95583 ist // sabit kur 1,95583 olduğu için', 'because prices are double // weil die Preise doppelt sind // fiyatlar iki kat olduğu için', 'because it changes every day // weil er sich täglich ändert // her gün değiştiği için'], 0),
        q('true_false', 'You always get change in euros. // Wechselgeld bekommt man immer in Euro. // Para üstü her zaman avro olarak verilir.', TF, 1),
        q('contextual_vocabulary', '“razbijati velike novčanice” means … // „razbijati velike novčanice“ bedeutet … // “razbijati velike novčanice” …', ['to give change for big notes // große Scheine wechseln // büyük banknotları bozmak', 'to destroy money // Geld zerstören // parayı yok etmek', 'to print money // Geld drucken // para basmak'], 0),
      ],
      [['valuta', 'currency // die Währung // para birimi'], ['vezan za', 'tied to // gebunden an // … bağlı'], ['fiksni kurs', 'fixed exchange rate // fester Wechselkurs // sabit kur'], ['kusur', 'change (money back) // das Wechselgeld // para üstü'], ['razbiti novčanicu', 'to break a note // einen Schein wechseln // banknot bozmak']]),
    x: [
      C('case_selection', 'Ovo košta sedam ___. // … // …', ['maraka', 'marke', 'marka'], 0, { i: FORM }),
      C('case_selection', 'Imate li ___? Nemam kusura na sto maraka. // … // …', ['sitniša', 'sitniš', 'sitnišom'], 0, { i: FORM, x: 'imati li + genitive (some) in questions is common. // Partitiver Genitiv. // Kısmi tamlayan.' }),
    ],
  },
  8: {
    i: 'Write about your savings plan. // Schreib über deinen Sparplan. // Tasarruf planınızı yazın.',
    v: [
      n('cilj štednje', 'm', null, 'savings goal // das Sparziel // tasarruf hedefi'),
      vb('odricati se', 'odričem se,odriču se,odricao se', 'to give up|to do without // verzichten auf // vazgeçmek', { n: '+ genitive: odricati se kahve. // + Genitiv. // + tamlayan.' }),
    ],
    s: [
      s('Da bih uštedjela za putovanje, odričem se kupovine odjeće.', 'To save for the trip, I’m giving up buying clothes. // Um für die Reise zu sparen, verzichte ich auf Kleidungskäufe. // Seyahat için biriktirmek üzere kıyafet almaktan vazgeçiyorum.', 'odričem se', { alt: ['Da bih uštedio za putovanje, odričem se kupovine odjeće.'] }),
    ],
    xa: 't0',
    x: [
      W('informal_email', 'Write an email to a friend (100–140 words): you want to save 3.000 KM in a year. Explain your plan: what you will give up, how much per month, where you will keep the money. Use large numbers / posto and the genitive (nedostaje mi, odričem se …). // Schreib eine Mail an einen Freund (100–140 Wörter): Du willst in einem Jahr 3.000 KM sparen. // Bir arkadaşınıza e-posta yazın (100–140 kelime): bir yılda 3.000 KM biriktirmek istiyorsunuz.', 100, 140,
        'Draga Selma,\nodlučio sam da do sljedećeg ljeta uštedim tri hiljade maraka za putovanje u Japan. To je dvjesto pedeset maraka mjesečno. Zvuči puno, ali imam plan.\nPrvo, čim mi stigne plata, petnaest posto ide na štedni račun. Drugo, odričem se kahve u gradu radnim danima – kuham je kod kuće. To je skoro sto maraka mjesečno! Treće, prodat ću stari bicikl i nekoliko knjiga.\nNajteže će mi biti bez izlazaka petkom, ali mislim da se isplati. Ako mi nekad nedostaje motivacije, gledat ću slike Tokija.\nA ti? Štediš li za nešto?\nPozdrav,\nTom',
        ck('greet', 'Goal, monthly amount, concrete steps. // Ziel, Monatsbetrag, konkrete Schritte. // Hedef, aylık tutar, somut adımlar.', 'Numbers (hiljada, posto) correctly. // Zahlen korrekt. // Sayılar doğru.', 'Genitive after odricati se / nedostaje. // Genitiv nach odricati se / nedostaje. // odricati se / nedostaje sonrası tamlayan.', 'len')),
    ],
  },
  9: {
    i: 'Talk about money habits. // Sprich über Geldgewohnheiten. // Para alışkanlıklarınızdan söz edin.',
    v: [
      v('živjeti od plate do plate', 'phrase', 'to live from paycheck to paycheck // von Gehalt zu Gehalt leben // maaştan maaşa yaşamak'),
      vb('rasipati', 'rasipam,rasipaju,rasipao', 'to waste|to squander // verschwenden // israf etmek|savurmak'),
    ],
    s: [
      s('Mnogi mladi žive od plate do plate.', 'Many young people live from paycheck to paycheck. // Viele junge Leute leben von Gehalt zu Gehalt. // Birçok genç maaştan maaşa yaşıyor.', 'od plate do plate'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Talk about your relationship with money (1–2 minutes): do you save or spend, do you pay by card or cash, what do you spend most on, what would you never spend money on? // Sprich über dein Verhältnis zu Geld (1–2 Minuten). // Parayla ilişkinizi anlatın (1–2 dakika).', m: 'Iskreno, nisam baš štedljiva. Najviše novca potrošim na putovanja i na hranu u restoranima. Plaćam uglavnom karticom ili telefonom, a gotovinu nosim samo za pijacu. Od prošle godine svaki mjesec stavim deset posto plate na štedni račun, i to mi je pomoglo. Nikad ne bih uzela kredit za odjeću ili mobitel – to mi se čini kao rasipanje. Moj cilj je da za pet godina imam dovoljno novca za vlastiti stan.' }),
      P('answer_spoken_question', { q: 'Da dobiješ deset hiljada maraka, šta bi uradio s njima?', m: 'Pola bih stavio na štednju, a za ostatak bih otputovao s porodicom.' }),
    ],
  },
  10: {
    i: 'Review: banking vocabulary, large numbers, genitive. // Wiederholung: Bank, große Zahlen, Genitiv. // Tekrar: bankacılık, büyük sayılar, tamlayan.',
    r: '*', xm: 6,
    s: [
      s('Kirija je porasla petnaest posto, a plata nije porasla ni za jednu marku.', 'Rent went up fifteen percent, and my salary didn’t go up by a single mark. // Die Miete ist um fünfzehn Prozent gestiegen, das Gehalt um keine einzige Mark. // Kira yüzde on beş arttı, maaş ise bir mark bile artmadı.', 'petnaest posto'),
    ],
    xa: 'o0 t0',
    x: [
      C('case_selection', 'Za auto nam treba još pet ___ maraka. // … // …', ['hiljada', 'hiljade', 'hiljadu'], 0, { i: FORM }),
      C('case_selection', 'Bojim se ___. // … // …', ['dugova', 'dugovi', 'dugove'], 0, { i: FORM }),
      I('translate_sentence', 'Translate: “I withdrew two hundred marks from the cash machine.” // Übersetze: „Ich habe zweihundert Mark am Automaten abgehoben.“ // Çevirin: “Bankamatikten iki yüz mark çektim.”', 'Podigao sam dvjesto maraka s bankomata.|Podigla sam dvjesto maraka s bankomata.|Podigao sam dvjesto maraka na bankomatu.|Podigla sam dvjesto maraka na bankomatu.'),
      C('listen_select', 'How much does the TV cost on instalments? // Wie viel kostet der Fernseher in Raten? // Televizyon taksitle kaça?', ['12 instalments of 100 KM // 12 Raten à 100 KM // 100 KM’lik 12 taksit', '1.000 KM in cash // 1.000 KM bar // nakit 1.000 KM', '6 instalments of 200 KM // 6 Raten à 200 KM // 200 KM’lik 6 taksit'], 0, { i: LISTEN, a: 'Televizor košta hiljadu maraka za gotovinu, ili dvanaest rata po sto maraka, bez kamate preko naše kartice. (Iznosi su primjer.)' }),
      C('appropriate_response', '„Možeš li mi posuditi pedeset maraka do petka?“ – Polite refusal: // Höfliche Ablehnung: // Kibar ret:', ['Žao mi je, ni meni ne ostane ništa do plate.', 'Ne, nikad.', 'Pedeset maraka je pet posto.'], 0),
      W('short_message', 'Write a message (30–50 words) to your bank: your card was blocked abroad. Ask them to unblock it and explain where you are. // Schreib eine Nachricht (30–50 Wörter) an deine Bank: Deine Karte wurde im Ausland gesperrt. // Bankanıza mesaj yazın (30–50 kelime): kartınız yurt dışında bloke edildi.', 30, 50,
        'Poštovani, moja kartica je jučer blokirana dok sam bila u Beču. Plaćanje od dvjesto eura bilo je moje, a ne prevara. Molim vas da karticu odblokirate jer ću biti ovdje još sedam dana. Hvala, Anna Schmidt',
        ck('vi', 'What happened, where, what you want. // Was, wo, was du willst. // Ne oldu, nerede, ne istiyorsunuz.', 'len')),
    ],
  },
};
