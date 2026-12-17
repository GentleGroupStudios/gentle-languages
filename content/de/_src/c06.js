const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  1: {
    i: 'Offices and official documents. // Resmî daireler ve belgeler. // Uredi i službeni dokumenti.',
    v: [
      n('Behörde', 'f', 'die Behörden', 'public authority|office // resmî daire|makam // organ vlasti|ured'),
      n('Bürgeramt', 'n', 'die Bürgerämter', 'citizens\' office // vatandaşlık hizmetleri dairesi (nüfus) // općinski ured za građane', { n: 'Also: Bürgerbüro, Einwohnermeldeamt; Austria: Meldeamt/Magistrat; Switzerland: Einwohnerkontrolle. // Ayrıca: Bürgerbüro, Einwohnermeldeamt; Avusturya: Meldeamt; İsviçre: Einwohnerkontrolle. // Također: Bürgerbüro, Einwohnermeldeamt; Austrija: Meldeamt; Švicarska: Einwohnerkontrolle.' }),
      n('Ausländerbehörde', 'f', 'die Ausländerbehörden', 'immigration office // yabancılar dairesi // ured za strance'),
      n('Aufenthaltstitel', 'm', 'die Aufenthaltstitel', 'residence permit // oturma izni // boravišna dozvola'),
      n('Meldebescheinigung', 'f', 'die Meldebescheinigungen', 'certificate of registration // ikamet belgesi // potvrda o prijavi boravka'),
      n('Geburtsurkunde', 'f', 'die Geburtsurkunden', 'birth certificate // doğum belgesi // izvod iz matične knjige rođenih'),
      n('Steuer-ID', 'f', 'die Steuer-IDs', 'tax identification number // vergi kimlik numarası // porezni identifikacioni broj'),
      n('Wohnungsgeberbestätigung', 'f', 'die Wohnungsgeberbestätigungen', 'landlord\'s confirmation of residence // ev sahibi onay belgesi // potvrda stanodavca o useljenju'),
      vb('beantragen', 'beantragt|beantragte|hat beantragt', 'to apply for // başvurmak (resmî) // podnijeti zahtjev za'),
      vb('verlängern', 'verlängert|verlängerte|hat verlängert', 'to extend|to renew // uzatmak // produžiti'),
      w('gültig', 'adjective', 'valid // geçerli // važeći'),
      vb('ablaufen', 'läuft ab|lief ab|ist abgelaufen', 'to expire // süresi dolmak // isteći'),
    ],
    r: 'amt anmeldung reisepass ausweis formular unterschrift termin',
    s: [
      s('Innerhalb von zwei Wochen nach dem Umzug muss man sich beim Bürgeramt anmelden.', 'Within two weeks of moving you have to register at the citizens\' office. // Taşındıktan sonra iki hafta içinde nüfus dairesine kayıt yaptırmak gerekir. // U roku od dvije sedmice nakon selidbe morate se prijaviti u općinskom uredu.', 'Bürgeramt'),
      s('Mein Pass läuft im Mai ab.', 'My passport expires in May. // Pasaportumun süresi mayısta doluyor. // Pasoš mi ističe u maju.', 'läuft'),
      s('Ich möchte meinen Aufenthaltstitel verlängern.', 'I would like to renew my residence permit. // Oturma iznimi uzatmak istiyorum. // Želim produžiti boravišnu dozvolu.', 'verlängern'),
      s('Ist dieser Ausweis noch gültig?', 'Is this ID card still valid? // Bu kimlik hâlâ geçerli mi? // Je li ova lična karta još važeća?', 'gültig'),
    ],
    x: [
      M('word_matching', [['das Bürgeramt', 'Anmeldung der Wohnung'], ['die Ausländerbehörde', 'Aufenthaltstitel'], ['das Finanzamt', 'Steuern'], ['das Standesamt', 'Heirat und Geburt']]),
      C('vocabulary_in_context', 'Mein Visum ist bald nicht mehr gültig. Ich muss es ___.', ['verlängern', 'ablaufen', 'anmelden'], 0),
      K('word_categorization', [['Dokument', ['die Geburtsurkunde', 'die Meldebescheinigung', 'der Reisepass']], ['Behörde', ['das Bürgeramt', 'die Ausländerbehörde', 'das Finanzamt']]]),
      I('vocabulary_recall', 'German for "to apply for (officially)": // "resmî başvurmak" Almancada: // "podnijeti zahtjev" na njemačkom:', ['beantragen']),
    ],
  },
  2: {
    i: 'Official instructions for registering your address. // Adres kaydı için resmî talimatlar. // Službena uputstva za prijavu adrese.',
    r: 'anmeldung buergeramt wohnungsgeberbestaetigung meldebescheinigung termin',
    rd: rd('Die Anmeldung – Schritt für Schritt', 'professional', `
Wer in Deutschland umzieht, muss sich innerhalb von 14 Tagen bei der Meldebehörde (Bürgeramt) anmelden. Das gilt auch für Menschen, die aus dem Ausland kommen. So gehen Sie vor:

Schritt 1 – Termin buchen: In vielen Städten müssen Sie online einen Termin vereinbaren. Termine sind oft knapp, deshalb ist es sinnvoll, früh zu buchen. Wenn Sie keinen Termin bekommen, überschreiten Sie die Frist nicht absichtlich – das ist in der Regel kein Problem.

Schritt 2 – Unterlagen vorbereiten: Sie brauchen einen gültigen Personalausweis oder Reisepass, das ausgefüllte Anmeldeformular und die Wohnungsgeberbestätigung. Diese bekommen Sie von Ihrem Vermieter. Bei Familien werden zusätzlich Geburts- und Heiratsurkunden verlangt, eventuell mit Übersetzung.

Schritt 3 – Anmeldung: Beim Termin werden Ihre Daten geprüft. Die Anmeldung ist kostenlos.

Schritt 4 – Meldebescheinigung: Sie erhalten sofort eine Meldebescheinigung. Bewahren Sie sie gut auf! Sie brauchen sie zum Beispiel, um ein Bankkonto zu eröffnen. Einige Wochen später bekommen Sie per Post Ihre Steuer-ID.

Achtung: Wer sich nicht oder zu spät anmeldet, muss mit einem Bußgeld rechnen.`,
      [['vereinbaren', 'to arrange // kararlaştırmak // dogovoriti'], ['knapp', 'scarce // kıt // oskudan'], ['die Frist überschreiten', 'to miss a deadline // süreyi aşmak // prekoračiti rok'], ['verlangen', 'to require // istemek, talep etmek // zahtijevati'], ['aufbewahren', 'to keep // saklamak // čuvati'], ['das Bußgeld', 'fine // para cezası // novčana kazna']],
      [
        q('specific_information', 'Wie viel Zeit hat man für die Anmeldung?', ['14 Tage', 'drei Monate', 'eine Woche'], 0),
        q('specific_information', 'Wer gibt Ihnen die Wohnungsgeberbestätigung?', ['der Vermieter', 'das Bürgeramt', 'die Bank'], 0),
        TF('Die Anmeldung kostet 20 Euro.', false),
        q('mc_comprehension', 'Wofür braucht man die Meldebescheinigung zum Beispiel?', ['um ein Bankkonto zu eröffnen', 'um einen Pass zu beantragen', 'um eine Wohnung zu suchen'], 0),
        TF('Die Steuer-ID kommt später mit der Post.', true),
      ]),
    x: [
      O('sentence_ordering', 'Ordnen Sie die Schritte.', 'Termin online buchen || Unterlagen vorbereiten || Zum Termin gehen || Meldebescheinigung bekommen || Steuer-ID per Post erhalten'),
      W('summarization', 'Explain the Anmeldung to a friend in 3–4 simple German sentences. // Anmeldung\'u bir arkadaşınıza 3–4 basit Almanca cümleyle açıklayın. // Objasnite prijavu prijatelju u 3–4 jednostavne rečenice na njemačkom.', 30, 60, ['grammar', 'clarity', 'task'],
        'Du musst dich in 14 Tagen beim Bürgeramt anmelden. Buch zuerst online einen Termin. Nimm deinen Pass, das Formular und die Bestätigung vom Vermieter mit. Dann bekommst du sofort eine Meldebescheinigung.', []),
    ],
  },
  3: {
    i: 'Infinitive with zu after verbs: Ich habe vergessen, den Pass mitzubringen. // Fiillerden sonra zu\'lu mastar. // Infinitiv sa zu poslije glagola.',
    g: ['de-g-infinitive-with-zu', 'After many verbs the second action is expressed with zu + infinitive at the end: versuchen, vergessen, anfangen, aufhören, vorhaben, beschließen, bitten, empfehlen, erlauben, verbieten, planen. Separable verbs: zu in the middle (mitzubringen, auszufüllen). No zu after modal verbs. Ich habe vergessen, das Formular zu unterschreiben. // Birçok fiilden sonra ikinci eylem sonda zu + mastar ile anlatılır: versuchen, vergessen, anfangen, aufhören, vorhaben, beschließen, bitten, empfehlen, erlauben, verbieten, planen. Ayrılabilen fiillerde zu ortada (mitzubringen). Modal fiillerden sonra zu yok. // Poslije mnogih glagola druga radnja izražava se sa zu + infinitiv na kraju: versuchen, vergessen, anfangen, aufhören, vorhaben, beschließen, bitten, empfehlen, erlauben, verbieten, planen. Odvojivi glagoli: zu u sredini (mitzubringen). Bez zu poslije modalnih glagola.',
      [['Die Beamtin bat mich, ein Passfoto mitzubringen.', 'The official asked me to bring a passport photo. // Memur benden vesikalık fotoğraf getirmemi istedi. // Službenica me zamolila da donesem fotografiju za pasoš.']]],
    v: [vb('vorhaben', 'hat vor|hatte vor|hat vorgehabt', 'to plan|to intend // planlamak|niyetinde olmak // planirati|namjeravati'), vb('beschließen', 'beschließt|beschloss|hat beschlossen', 'to decide // karar vermek // odlučiti')],
    r: 'vergessen versuchen anfangen aufhoeren bitten empfehlen',
    s: [
      s('Ich habe vergessen, den Pass mitzubringen.', 'I forgot to bring my passport. // Pasaportu getirmeyi unuttum. // Zaboravio sam ponijeti pasoš.', 'mitzubringen'),
      s('Wir haben vor, nächstes Jahr die Staatsbürgerschaft zu beantragen.', 'We plan to apply for citizenship next year. // Gelecek yıl vatandaşlığa başvurmayı planlıyoruz. // Planiramo sljedeće godine podnijeti zahtjev za državljanstvo.', 'zu beantragen'),
      s('Versuchen Sie bitte, früh einen Termin zu buchen.', 'Please try to book an appointment early. // Lütfen erken randevu almaya çalışın. // Molimo pokušajte rano rezervisati termin.', 'zu buchen'),
      s('Sie hat beschlossen, in Deutschland zu bleiben.', 'She decided to stay in Germany. // Almanya\'da kalmaya karar verdi. // Odlučila je ostati u Njemačkoj.', 'zu bleiben'),
    ],
    x: [
      Z('fill_blank', 'Vergessen Sie nicht, das Formular ___. Ich empfehle Ihnen, eine Kopie ___.', [['auszufüllen', ['auszufüllen', 'zu ausfüllen', 'ausfüllen']], ['mitzunehmen', ['mitzunehmen', 'zu mitnehmen', 'mitnehmen']]]),
      I('sentence_transformation', 'Mit zu: Ich fange an. Ich lerne für den Einbürgerungstest.', ['Ich fange an, für den Einbürgerungstest zu lernen.']),
      I('sentence_transformation', 'Mit zu: Er hat vor. Er meldet sich morgen an.', ['Er hat vor, sich morgen anzumelden.']),
      C('correct_sentence_selection', 'Which is correct? // Hangisi doğru? // Šta je tačno?', ['Ich muss morgen zum Amt gehen.', 'Ich muss morgen zum Amt zu gehen.', 'Ich habe vor, morgen zum Amt gehen.'], 0),
    ],
  },
  4: {
    i: 'zu + infinitive after adjectives and nouns: Es ist nötig, einen Termin zu machen. // Sıfat ve isimlerden sonra zu\'lu mastar. // zu + infinitiv poslije pridjeva i imenica.',
    g: ['de-g-infinitive-with-zu', 'Typical patterns: Es ist wichtig/nötig/schwierig/möglich/verboten/erlaubt, … zu … ; Ich habe Zeit/Lust/Angst/die Möglichkeit, … zu … ; Es macht Spaß, … zu … . The zu-clause comes after the comma. Es ist nicht erlaubt, ohne Termin zu kommen. // Tipik kalıplar: Es ist wichtig/nötig/schwierig/möglich/verboten, … zu …; Ich habe Zeit/Lust/Angst/die Möglichkeit, … zu …; Es macht Spaß, … zu … . zu\'lu kısım virgülden sonra gelir. // Tipični obrasci: Es ist wichtig/nötig/schwierig/möglich/verboten, … zu …; Ich habe Zeit/Lust/Angst/die Möglichkeit, … zu …; Es macht Spaß, … zu … . zu-dio dolazi iza zareza.',
      [['Es ist nicht möglich, ohne Termin zu kommen.', 'It\'s not possible to come without an appointment. // Randevusuz gelmek mümkün değil. // Nije moguće doći bez termina.']]],
    v: [w('nötig', 'adjective', 'necessary // gerekli // potreban'), n('Möglichkeit', 'f', 'die Möglichkeiten', 'possibility|opportunity // olanak|imkân // mogućnost')],
    r: 'wichtig schwierig moeglich verboten erlaubt lust zeit',
    s: [
      s('Es ist nötig, alle Dokumente übersetzen zu lassen.', 'It\'s necessary to have all documents translated. // Tüm belgeleri tercüme ettirmek gerekli. // Potrebno je dati prevesti sve dokumente.', 'übersetzen zu lassen'),
      s('Ich habe keine Lust, schon wieder drei Stunden zu warten.', 'I don\'t feel like waiting three hours again. // Yine üç saat beklemeye hiç hevesim yok. // Nemam volje opet čekati tri sata.', 'zu warten'),
      s('Gibt es die Möglichkeit, das Formular online auszufüllen?', 'Is it possible to fill in the form online? // Formu çevrimiçi doldurma imkânı var mı? // Postoji li mogućnost da se formular popuni online?', 'auszufüllen'),
      s('Es ist schwierig, beim Amt jemanden telefonisch zu erreichen.', 'It\'s difficult to reach anyone at the office by phone. // Dairede telefonla birine ulaşmak zor. // Teško je dobiti nekoga u uredu telefonom.', 'zu erreichen'),
    ],
    x: [
      I('sentence_transformation', 'Es ist wichtig, …: Man bringt alle Unterlagen mit.', ['Es ist wichtig, alle Unterlagen mitzubringen.']),
      I('sentence_transformation', 'Ich habe Angst, …: Ich mache Fehler im Formular.', ['Ich habe Angst, Fehler im Formular zu machen.']),
      Z('fill_blank', 'Es ist verboten, im Wartebereich ___. Haben Sie Zeit, kurz ___?', [['zu telefonieren', ['zu telefonieren', 'telefonieren', 'telefonieren zu']], ['zu warten', ['zu warten', 'warten', 'gewartet']]]),
      O('word_ordering', 'It is not easy to get an appointment. // Randevu almak kolay değil. // Nije lako dobiti termin.', 'Es || ist || nicht || leicht || , || einen || Termin || zu || bekommen'),
    ],
  },
  5: {
    i: 'At the Bürgeramt: registering your address. // Bürgeramt\'ta adres kaydı. // U općinskom uredu: prijava adrese.',
    v: [n('Wartenummer', 'f', 'die Wartenummern', 'queue number // sıra numarası // broj za čekanje'), n('Sachbearbeiterin', 'f', 'die Sachbearbeiterinnen', 'clerk|case worker (female) // memur (kadın) // službenica|referentica')],
    r: 'anmeldung wohnungsgeberbestaetigung meldebescheinigung reisepass unterschrift',
    d: dl('Im Bürgeramt // Bürgeramt\'ta // U općinskom uredu', 'Emre has an appointment at the Bürgeramt in Cologne. // Emre\'nin Köln\'deki Bürgeramt\'ta randevusu var. // Emre ima termin u općinskom uredu u Kölnu.', [
      ['Sachbearbeiterin', 'Guten Tag. Nummer 47? Was kann ich für Sie tun?', 'Hello. Number 47? What can I do for you? // İyi günler. 47 numara? Size nasıl yardımcı olabilirim? // Dobar dan. Broj 47? Šta mogu učiniti za vas?'],
      ['Emre', 'Guten Tag. Ich bin umgezogen und möchte meine neue Adresse anmelden.', 'Hello. I have moved and would like to register my new address. // İyi günler. Taşındım ve yeni adresimi kaydettirmek istiyorum. // Dobar dan. Preselio sam se i želim prijaviti novu adresu.'],
      ['Sachbearbeiterin', 'Haben Sie das Anmeldeformular und die Wohnungsgeberbestätigung dabei?', 'Do you have the registration form and the landlord\'s confirmation with you? // Kayıt formu ve ev sahibi onayı yanınızda mı? // Imate li sa sobom prijavni formular i potvrdu stanodavca?'],
      ['Emre', 'Ja, hier. Und meinen Reisepass.', 'Yes, here. And my passport. // Evet, buyurun. Bir de pasaportum. // Da, izvolite. I moj pasoš.'],
      ['Sachbearbeiterin', 'Danke. Oh, hier fehlt die Unterschrift des Vermieters. Es ist leider nötig, dass er unterschreibt.', 'Thank you. Oh, the landlord\'s signature is missing here. Unfortunately he does need to sign. // Teşekkürler. Burada ev sahibinin imzası eksik. Maalesef imzalaması gerekiyor. // Hvala. Ovdje nedostaje potpis stanodavca. Nažalost, potrebno je da potpiše.'],
      ['Emre', 'Oh nein! Ich habe vergessen, sie zu kontrollieren. Was kann ich jetzt machen?', 'Oh no! I forgot to check it. What can I do now? // Eyvah! Kontrol etmeyi unuttum. Şimdi ne yapabilirim? // O ne! Zaboravio sam provjeriti. Šta sad mogu uraditi?'],
      ['Sachbearbeiterin', 'Sie können die Bestätigung mit Unterschrift auch per E-Mail nachreichen. Dann schicke ich Ihnen die Meldebescheinigung per Post.', 'You can also submit the signed confirmation later by email. Then I\'ll send you the certificate of registration by post. // İmzalı onayı daha sonra e-postayla da gönderebilirsiniz. O zaman ikamet belgesini size postayla gönderirim. // Možete potpisanu potvrdu naknadno poslati i e-mailom. Onda ću vam potvrdu o prijavi poslati poštom.'],
      ['Emre', 'Das ist sehr freundlich, vielen Dank! Muss ich sonst noch etwas beachten?', 'That\'s very kind, thank you! Is there anything else I need to note? // Çok naziksiniz, teşekkürler! Dikkat etmem gereken başka bir şey var mı? // To je vrlo ljubazno, hvala! Moram li još na nešto paziti?'],
      ['Sachbearbeiterin', 'Denken Sie daran, Ihrer Bank und Ihrer Krankenkasse die neue Adresse mitzuteilen.', 'Remember to tell your bank and your health insurance your new address. // Yeni adresinizi bankanıza ve sağlık sigortanıza bildirmeyi unutmayın. // Ne zaboravite javiti novu adresu svojoj banci i zdravstvenom osiguranju.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Was fehlt bei Emre?', ['die Unterschrift des Vermieters', 'der Reisepass', 'das Anmeldeformular'], 0),
      C('dialogue_comprehension', 'Wie bekommt Emre die Meldebescheinigung?', ['per Post', 'sofort am Schalter', 'per SMS'], 0),
      C('dialogue_comprehension', 'Wem soll Emre die neue Adresse noch mitteilen?', ['der Bank und der Krankenkasse', 'dem Arbeitgeber und dem Arzt', 'der Polizei'], 0),
      R('guided_conversation', 'You are at the Bürgeramt to register. // Kayıt için Bürgeramt\'tasınız. // U općinskom ste uredu radi prijave.', [
        ['Sachbearbeiter', 'Guten Tag, was kann ich für Sie tun?', 'Hello, what can I do for you? // İyi günler, size nasıl yardımcı olabilirim? // Dobar dan, šta mogu učiniti za vas?'],
        LT(['Guten Tag, ich möchte mich anmelden. Ich bin vor einer Woche eingezogen.', 'Ich will Anmeldung, schnell.', 'Guten Tag, ich möchte ein Konto eröffnen.'], 0),
        ['Sachbearbeiter', 'Haben Sie alle Unterlagen dabei?', 'Do you have all the documents with you? // Bütün belgeler yanınızda mı? // Imate li sve dokumente sa sobom?'],
        LT(['Ja, hier sind mein Pass, das Formular und die Wohnungsgeberbestätigung.', 'Nein, die Unterlagen sind nicht nötig.', 'Ich habe vergessen, mitbringen.'], 0),
      ]),
    ],
  },
  6: {
    i: 'Filling in forms: typical fields. // Form doldurmak: tipik alanlar. // Popunjavanje formulara: tipična polja.',
    v: [
      n('Vorname', 'm', 'die Vornamen', 'first name // ad // ime'),
      n('Geburtsname', 'm', 'die Geburtsnamen', 'maiden name|name at birth // kızlık soyadı // djevojačko prezime|prezime po rođenju'),
      n('Geburtsort', 'm', 'die Geburtsorte', 'place of birth // doğum yeri // mjesto rođenja'),
      n('Religionszugehörigkeit', 'f', '(kein Plural)', 'religious affiliation // din bilgisi // vjerska pripadnost', { n: 'Relevant for church tax (Kirchensteuer); "keine" or "–" if none. // Kilise vergisi için önemlidir; yoksa "keine". // Važno zbog crkvenog poreza; "keine" ako nema.' }),
      n('Anschrift', 'f', 'die Anschriften', 'address (formal) // adres (resmî) // adresa (službeno)'),
      w('Zutreffendes ankreuzen', 'phrase', 'tick where applicable // uygun olanı işaretleyin // označite što odgovara'),
      w('in Druckbuchstaben', 'phrase', 'in block capitals // büyük harflerle // štampanim slovima'),
      w('verwitwet', 'adjective', 'widowed // dul // udovac|udovica'),
      w('Ort, Datum', 'phrase', 'place, date // yer, tarih // mjesto, datum'),
    ],
    r: 'staatsangehoerigkeit familienstand ledig verheiratet geschieden unterschrift ausfuellen',
    s: [
      s('Bitte füllen Sie das Formular in Druckbuchstaben aus.', 'Please fill in the form in block capitals. // Lütfen formu büyük harflerle doldurun. // Molimo popunite formular štampanim slovima.', 'Druckbuchstaben'),
      s('Kreuzen Sie Zutreffendes an.', 'Tick where applicable. // Uygun olanı işaretleyin. // Označite što odgovara.', 'Zutreffendes'),
      s('Mein Geburtsname ist Kovačević, mein Familienname jetzt Hodžić.', 'My maiden name is Kovačević, my surname now is Hodžić. // Kızlık soyadım Kovačević, şimdiki soyadım Hodžić. // Moje djevojačko prezime je Kovačević, a sada se prezivam Hodžić.', 'Geburtsname'),
    ],
    x: [
      M('word_matching', [['Vorname', 'Emre'], ['Familienname', 'Kaya'], ['Geburtsort', 'Izmir'], ['Staatsangehörigkeit', 'türkisch'], ['Familienstand', 'ledig']]),
      C('vocabulary_in_context', 'Auf dem Formular steht „Anschrift". Was schreiben Sie?', ['Lindenstraße 12, 50733 Köln', 'Emre Kaya', '12.04.1990'], 0),
      W('short_message', 'Fill in a registration form for yourself in German (name, date and place of birth, nationality, marital status, address). You may invent details. // Kendiniz için Almanca bir kayıt formu doldurun. Bilgileri uydurabilirsiniz. // Popunite prijavni formular za sebe na njemačkom. Možete izmisliti podatke.', 15, 40, ['spelling', 'task'],
        'Familienname: HODŽIĆ\nGeburtsname: KOVAČEVIĆ\nVorname: AMRA\nGeburtsdatum: 14.03.1994\nGeburtsort: SARAJEVO\nStaatsangehörigkeit: bosnisch-herzegowinisch\nFamilienstand: verheiratet\nAnschrift: Lindenstraße 12, 80331 München', []),
      I('vocabulary_recall', 'German for "widowed": // "dul" Almancada: // "udovac/udovica" na njemačkom:', ['verwitwet']),
    ],
  },
  7: {
    i: 'At the immigration office: requirements for a residence permit. // Yabancılar dairesinde: oturma izni için şartlar. // U uredu za strance: uslovi za boravišnu dozvolu.',
    v: [n('Arbeitsvertrag', 'm', 'die Arbeitsverträge', 'employment contract // iş sözleşmesi // ugovor o radu'), n('Krankenversicherungsnachweis', 'm', 'die Krankenversicherungsnachweise', 'proof of health insurance // sağlık sigortası belgesi // dokaz o zdravstvenom osiguranju'), n('Bearbeitungszeit', 'f', 'die Bearbeitungszeiten', 'processing time // işlem süresi // vrijeme obrade')],
    r: 'auslaenderbehoerde aufenthaltstitel verlaengern ablaufen beantragen',
    d: dl('In der Ausländerbehörde // Yabancılar dairesinde // U uredu za strance', 'Amra\'s residence permit expires in two months. // Amra\'nın oturma izninin süresi iki ay sonra doluyor. // Amrina boravišna dozvola ističe za dva mjeseca.', [
      ['Amra', 'Guten Tag. Mein Aufenthaltstitel läuft im März ab. Ich möchte ihn verlängern.', 'Hello. My residence permit expires in March. I would like to renew it. // İyi günler. Oturma iznimin süresi martta doluyor. Uzatmak istiyorum. // Dobar dan. Boravišna dozvola mi ističe u martu. Želim je produžiti.'],
      ['Beamter', 'Gut, dass Sie rechtzeitig kommen. Es ist wichtig, den Antrag mindestens sechs Wochen vorher zu stellen.', 'Good that you\'re coming in time. It\'s important to submit the application at least six weeks beforehand. // Zamanında gelmeniz iyi. Başvuruyu en az altı hafta önce yapmak önemli. // Dobro da dolazite na vrijeme. Važno je podnijeti zahtjev najmanje šest sedmica ranije.'],
      ['Amra', 'Welche Unterlagen brauche ich?', 'Which documents do I need? // Hangi belgelere ihtiyacım var? // Koji dokumenti su mi potrebni?'],
      ['Beamter', 'Ihren Pass, ein biometrisches Foto, Ihren Arbeitsvertrag, die letzten drei Gehaltsabrechnungen und einen Krankenversicherungsnachweis.', 'Your passport, a biometric photo, your employment contract, your last three payslips and proof of health insurance. // Pasaportunuz, biyometrik fotoğraf, iş sözleşmeniz, son üç maaş bordronuz ve sağlık sigortası belgesi. // Pasoš, biometrijsku fotografiju, ugovor o radu, posljednje tri platne liste i dokaz o zdravstvenom osiguranju.'],
      ['Amra', 'Und den Mietvertrag?', 'And the tenancy agreement? // Kira sözleşmesi de mi? // A ugovor o najmu?'],
      ['Beamter', 'Den brauchen wir nicht, aber vergessen Sie nicht, die Gebühr von 93 Euro zu bezahlen. Die Bearbeitungszeit beträgt etwa vier Wochen.', 'We don\'t need that, but don\'t forget to pay the fee of 93 euros. Processing takes about four weeks. // Ona ihtiyacımız yok ama 93 euro harcı ödemeyi unutmayın. İşlem süresi yaklaşık dört hafta. // To nam ne treba, ali ne zaboravite platiti taksu od 93 eura. Obrada traje oko četiri sedmice.'],
      ['Amra', 'Und wenn der alte Titel abläuft, bevor der neue fertig ist?', 'And if the old permit expires before the new one is ready? // Peki eski izin yenisi hazır olmadan biterse? // A ako stara dozvola istekne prije nego što nova bude gotova?'],
      ['Beamter', 'Dann bekommen Sie eine Fiktionsbescheinigung. Damit dürfen Sie weiter arbeiten und reisen.', 'Then you get a provisional certificate (Fiktionsbescheinigung). With it you may continue to work and travel. // O zaman bir Fiktionsbescheinigung (geçici belge) alırsınız. Onunla çalışmaya ve seyahat etmeye devam edebilirsiniz. // Onda dobijete Fiktionsbescheinigung (privremenu potvrdu). S njom smijete dalje raditi i putovati.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Wann soll man den Antrag stellen?', ['mindestens sechs Wochen vorher', 'am letzten Tag', 'ein Jahr vorher'], 0),
      C('dialogue_comprehension', 'Welches Dokument braucht Amra NICHT?', ['den Mietvertrag', 'den Arbeitsvertrag', 'ein biometrisches Foto'], 0),
      I('listen_type', 'Wie hoch ist die Gebühr? (Zahl)', ['93', '93 Euro', '93 €'], { audio: 'Vergessen Sie nicht, die Gebühr von 93 Euro zu bezahlen.' }),
      C('extended_listening', 'Wofür ist die Fiktionsbescheinigung?', ['Man darf weiter arbeiten und reisen, bis der neue Titel fertig ist.', 'Man bekommt damit die Staatsbürgerschaft.', 'Man muss damit keine Gebühr zahlen.'], 0),
    ],
  },
  8: {
    i: 'How German bureaucracy works – and how to survive it. // Alman bürokrasisi nasıl işler ve onunla nasıl başa çıkılır. // Kako funkcioniše njemačka birokratija – i kako je preživjeti.',
    v: [n('Bürokratie', 'f', '(kein Plural)', 'bureaucracy // bürokrasi // birokratija'), n('Bescheid', 'm', 'die Bescheide', 'official notice|decision // resmî karar|bildirim // rješenje|obavještenje'), n('Widerspruch', 'm', 'die Widersprüche', 'objection|appeal // itiraz // žalba|prigovor')],
    r: 'behoerde frist termin',
    rd: rd('Bürokratie in Deutschland', 'culture', `
„Ohne Termin geht gar nichts" – diesen Satz hören Neuankömmlinge in Deutschland oft. Tatsächlich ist die deutsche Verwaltung gründlich: Für fast alles gibt es ein Formular, eine Frist und eine zuständige Stelle. Das kann anstrengend sein, hat aber auch Vorteile: Die Regeln gelten für alle, und Entscheidungen werden schriftlich begründet.

Ein paar Tipps: Bewahren Sie alle Briefe vom Amt in einem Ordner auf. Wichtige Dokumente sollten immer als Kopie vorhanden sein. Wenn Sie einen Bescheid nicht verstehen, ist es Ihr gutes Recht, nachzufragen. Und wenn Sie mit einer Entscheidung nicht einverstanden sind, können Sie meistens innerhalb eines Monats Widerspruch einlegen.

Viele Städte bieten inzwischen Online-Dienste an, aber die Digitalisierung geht langsamer voran als in anderen Ländern. In Estland zum Beispiel kann man fast alles digital erledigen. In der Türkei gibt es das Portal e-Devlet, und auch in Bosnien und Herzegowina werden immer mehr Dienste online angeboten. In Deutschland dagegen wird das Faxgerät in manchen Behörden immer noch benutzt!

Gut zu wissen: Migrationsberatungsstellen und Integrationslotsen helfen kostenlos beim Ausfüllen von Anträgen – oft auch auf Türkisch, Bosnisch oder Arabisch.`,
      [['gründlich', 'thorough // titiz, eksiksiz // temeljit'], ['zuständig', 'responsible, in charge // yetkili // nadležan'], ['begründen', 'to justify // gerekçelendirmek // obrazložiti'], ['einverstanden', 'in agreement // hemfikir, razı // saglasan'], ['erledigen', 'to deal with, get done // halletmek // obaviti']],
      [
        q('main_idea', 'Welche Haltung hat der Text zur deutschen Bürokratie?', ['Sie ist anstrengend, hat aber auch Vorteile.', 'Sie ist komplett modern und digital.', 'Sie ist unfair und chaotisch.'], 0),
        TF('Gegen einen Bescheid kann man meistens innerhalb eines Monats Widerspruch einlegen.', true),
        q('specific_information', 'Wer hilft kostenlos bei Anträgen?', ['Migrationsberatungsstellen und Integrationslotsen', 'nur Anwälte', 'die Bank'], 0),
        TF('Deutschland ist bei der Digitalisierung schneller als Estland.', false),
      ]),
    c: 'Typical German office words: der Antrag (application), der Bescheid (decision), die Frist (deadline), zuständig (responsible). Many letters end with a "Rechtsbehelfsbelehrung" – information on how to appeal. Don\'t ignore letters from authorities: deadlines usually start on the day you receive the letter. // Tipik resmî sözcükler: der Antrag (başvuru), der Bescheid (karar), die Frist (süre), zuständig (yetkili). Birçok mektup "Rechtsbehelfsbelehrung" (itiraz yolları bilgisi) ile biter. Resmî mektupları görmezden gelmeyin: süreler genellikle mektubu aldığınız gün başlar. // Tipične službene riječi: der Antrag (zahtjev), der Bescheid (rješenje), die Frist (rok), zuständig (nadležan). Mnoga pisma završavaju "Rechtsbehelfsbelehrung" – poukom o pravnom lijeku. Ne ignorišite pisma iz ureda: rokovi obično počinju danom prijema pisma.',
    x: [
      P('answer_spoken_question', { q: 'Welche Erfahrungen haben Sie mit Behörden gemacht – in Deutschland oder in Ihrem Land?', model: 'In der Türkei habe ich vieles über e-Devlet online erledigt. In Deutschland musste ich für die Anmeldung drei Wochen auf einen Termin warten. Aber die Sachbearbeiterin war sehr freundlich.' }),
      C('scenario_decision', 'Sie bekommen einen Bescheid, den Sie nicht verstehen. Was ist am sinnvollsten?', ['bei der Behörde nachfragen oder eine Beratungsstelle besuchen', 'den Brief wegwerfen', 'einfach nichts tun'], 0),
    ],
  },
  9: {
    i: 'Writing a formal email to request an appointment. // Randevu istemek için resmî e-posta yazmak. // Pisanje formalnog e-maila za traženje termina.',
    v: [w('Sehr geehrte Damen und Herren', 'phrase', 'Dear Sir or Madam // Sayın yetkili // Poštovani'), w('Ich wäre Ihnen dankbar, wenn …', 'phrase', 'I would be grateful if … // … memnun olurum // Bio bih vam zahvalan ako …', { id: 'ich-waere-ihnen-dankbar' })],
    r: 'termin beantragen unterlagen aufenthaltstitel',
    x: [
      W('formal_email', 'Write a formal email (100–130 words) to the Ausländerbehörde: your residence permit expires in 8 weeks, you could not book an appointment online, you ask for an appointment and which documents you need. Use zu + infinitive at least twice. // Yabancılar dairesine resmî bir e-posta yazın (100–130 sözcük): oturma izniniz 8 hafta sonra bitiyor, çevrimiçi randevu alamadınız, randevu ve gerekli belgeleri soruyorsunuz. En az iki kez zu + mastar kullanın. // Napišite formalni e-mail (100–130 riječi) uredu za strance: boravišna dozvola vam ističe za 8 sedmica, niste mogli rezervisati termin online, tražite termin i pitate koji dokumenti su potrebni. Koristite zu + infinitiv najmanje dvaput.', 100, 130, ['grammar', 'formality', 'structure', 'task'],
        'Betreff: Bitte um einen Termin – Verlängerung des Aufenthaltstitels\n\nSehr geehrte Damen und Herren,\n\nmein Aufenthaltstitel läuft am 15. März ab. Ich habe in den letzten zwei Wochen mehrmals versucht, online einen Termin zu buchen, aber leider waren keine Termine frei.\n\nDa es wichtig ist, den Antrag rechtzeitig zu stellen, bitte ich Sie um einen Termin in den nächsten Wochen. Außerdem wäre ich Ihnen dankbar, wenn Sie mir mitteilen könnten, welche Unterlagen ich mitbringen muss.\n\nMeine Daten: Emre Kaya, geboren am 12.04.1990, Lindenstraße 12, 50733 Köln.\n\nVielen Dank im Voraus.\n\nMit freundlichen Grüßen\nEmre Kaya',
        ['subject line // konu satırı // naslov', 'reason and deadline // sebep ve süre // razlog i rok', 'two zu-infinitives // iki zu\'lu mastar // dva zu-infinitiva', 'polite request (wäre … dankbar, könnten) // kibar rica // ljubazna molba']),
      C('correct_sentence_selection', 'Which sentence is most appropriate in a formal email? // Resmî bir e-postada hangi cümle en uygun? // Koja rečenica najbolje pristaje formalnom e-mailu?', ['Ich wäre Ihnen dankbar, wenn Sie mir einen Termin geben könnten.', 'Gib mir bitte schnell einen Termin!', 'Ich will einen Termin, okay?'], 0),
    ],
  },
  10: {
    i: 'Review: offices, documents and zu + infinitive. // Tekrar: daireler, belgeler ve zu\'lu mastar. // Ponavljanje: uredi, dokumenti i zu + infinitiv.',
    r: 'behoerde buergeramt auslaenderbehoerde aufenthaltstitel meldebescheinigung beantragen verlaengern gueltig ablaufen bescheid widerspruch',
    x: [
      Z('multiple_blanks', 'Ich habe vergessen, meinen Pass ___. Es ist nicht möglich, ohne Pass einen Antrag ___. Ich habe vor, morgen noch einmal ___.', [['mitzubringen', ['mitzubringen', 'mitbringen', 'zu mitbringen']], ['zu stellen', ['zu stellen', 'stellen', 'gestellt']], ['zu kommen', ['zu kommen', 'kommen', 'gekommen']]]),
      M('word_matching', [['beantragen', 'to apply for // başvurmak // podnijeti zahtjev'], ['verlängern', 'to renew // uzatmak // produžiti'], ['ablaufen', 'to expire // süresi dolmak // isteći'], ['der Bescheid', 'official decision // resmî karar // rješenje']]),
      C('correct_sentence_selection', 'Which is correct? // Hangisi doğru? // Šta je tačno?', ['Ich empfehle Ihnen, früh einen Termin zu buchen.', 'Ich empfehle Ihnen, früh einen Termin buchen.', 'Ich empfehle Ihnen, zu früh einen Termin buchen.'], 0),
      I('sentence_transformation', 'Mit zu: Es ist wichtig. Man meldet sich rechtzeitig an.', ['Es ist wichtig, sich rechtzeitig anzumelden.']),
      C('scenario_decision', 'Ihr Reisepass läuft in zwei Monaten ab, und Sie wollen im Sommer in die Türkei/nach Bosnien reisen. Was tun Sie?', ['Ich beantrage jetzt beim Konsulat einen neuen Pass.', 'Ich reise mit dem abgelaufenen Pass.', 'Ich gehe zum Bürgeramt und melde mich an.'], 0),
    ],
  },
};
