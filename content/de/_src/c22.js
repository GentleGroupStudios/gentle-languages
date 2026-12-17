const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  1: {
    i: 'Openings and closings in emails and letters. // E-posta ve mektuplarda hitap ve kapanış. // Pozdravi i završeci u mailovima i pismima.',
    v: [
      n('Anrede', 'f', 'die Anreden', 'form of address // hitap // obraćanje'),
      n('Grußformel', 'f', 'die Grußformeln', 'closing formula // kapanış ifadesi // pozdravna formula'),
      w('Sehr geehrte Damen und Herren', 'phrase', 'Dear Sir or Madam // Sayın ilgili // Poštovani', { id: 'sehr-geehrte-damen-und-herren' }),
      w('Mit freundlichen Grüßen', 'phrase', 'Yours sincerely|Kind regards // Saygılarımla // S poštovanjem', { id: 'mit-freundlichen-gruessen' }),
      w('Liebe Grüße', 'phrase', 'Love|Best wishes (informal) // Sevgiler // Srdačan pozdrav', { id: 'liebe-gruesse' }),
      w('Viele Grüße', 'phrase', 'Best regards // Selamlar // Puno pozdrava', { id: 'viele-gruesse' }),
      n('Betreff', 'm', 'die Betreffe', 'subject (line) // konu // predmet'),
      n('Absender', 'm', 'die Absender', 'sender // gönderen // pošiljalac', { f: 'Absenderin' }),
      w('förmlich', 'adjective', 'formal // resmî // formalan'),
    ],
    r: 'empfaenger anhang',
    s: [
      s('Wenn man den Namen nicht kennt, schreibt man „Sehr geehrte Damen und Herren".', 'If you don\'t know the name, you write "Sehr geehrte Damen und Herren". // İsmi bilmiyorsanız "Sehr geehrte Damen und Herren" yazarsınız. // Ako ne znate ime, pišete "Sehr geehrte Damen und Herren".', 'Sehr geehrte'),
      s('Unter Kollegen reicht oft „Viele Grüße".', 'Among colleagues "Viele Grüße" is often enough. // İş arkadaşları arasında çoğu zaman "Viele Grüße" yeterli. // Među kolegama često je dovoljno "Viele Grüße".', 'Viele Grüße'),
      s('Dieser Brief ist mir zu förmlich.', 'This letter is too formal for me. // Bu mektup bana fazla resmî. // Ovo pismo mi je previše formalno.', 'förmlich'),
    ],
    x: [
      K('word_categorization', [['formell', ['Sehr geehrte Frau Berger,', 'Mit freundlichen Grüßen', 'Sehr geehrte Damen und Herren,']], ['halbformell', ['Liebe Frau Berger,', 'Hallo Herr Wolf,', 'Viele Grüße']], ['informell', ['Hi Lena,', 'Liebe Grüße', 'Bis bald!']]]),
      M('word_matching', [['Sehr geehrte Damen und Herren,', 'Mit freundlichen Grüßen'], ['Liebe Oma,', 'Hab dich lieb!'], ['Hallo Herr Wolf,', 'Viele Grüße'], ['Hi Lena,', 'Bis bald!']], { ins: 'Match opening and closing. // Hitap ve kapanışı eşleştirin. // Spojite pozdrav i završetak.' }),
      C('correct_sentence_selection', 'Which opening is correct for a woman whose name you know (formal)? // Adını bildiğiniz bir kadına resmî hitap hangisi? // Koji pozdrav je ispravan za ženu čije ime znate (formalno)?', ['Sehr geehrte Frau Krüger,', 'Sehr geehrter Frau Krüger,', 'Sehr geehrte Krüger,'], 0),
    ],
  },
  2: {
    i: 'Two emails compared: formal or informal? // İki e-posta karşılaştırması: resmî mi, samimi mi? // Poređenje dva maila: formalno ili neformalno?',
    v: [n('Absage', 'f', 'die Absagen', 'cancellation|rejection // iptal|ret // otkazivanje|odbijanica'), vb('absagen', 'sagt ab|sagte ab|hat abgesagt', 'to cancel // iptal etmek // otkazati')],
    r: 'anrede grussformel betreff',
    rd: rd('Zwei E-Mails im Vergleich', 'email', `
E-Mail 1

Betreff: Absage Termin 15. Mai

Sehr geehrter Herr Dr. Albrecht,

leider muss ich meinen Termin am Mittwoch, dem 15. Mai, um 10:30 Uhr absagen. Mein Sohn ist krank geworden, sodass ich ihn nicht allein lassen kann.

Wäre es möglich, einen neuen Termin in der nächsten Woche zu vereinbaren? Ich bin montags und donnerstags ganztags flexibel.

Ich bitte um Ihr Verständnis und bedanke mich im Voraus.

Mit freundlichen Grüßen
Senada Halilović

E-Mail 2

Betreff: Mittwoch 😕

Hi Jana,

sorry, aber am Mittwoch klappt es bei mir leider nicht mit dem Kino. Der Kleine ist krank, also muss ich zu Hause bleiben. Total blöd, ich hatte mich so gefreut!

Wollen wir nächste Woche gehen? Montag oder Donnerstag würde super passen. Sag einfach Bescheid.

Liebe Grüße und bis bald
Sena`,
      [['im Voraus', 'in advance // şimdiden, peşinen // unaprijed'], ['ganztags', 'all day // tüm gün // cijeli dan'], ['klappen', 'to work out (coll.) // olmak, tutmak (gündelik) // uspjeti (razg.)'], ['Bescheid sagen', 'to let someone know // haber vermek // javiti']],
      [
        q('main_idea', 'Was haben beide E-Mails gemeinsam?', ['Die Absenderin sagt einen Termin ab, weil ihr Sohn krank ist.', 'Beide sind an Ärzte geschrieben.', 'Beide laden zu einer Party ein.'], 0),
        q('specific_information', 'Wann hat Senada in der nächsten Woche Zeit?', ['montags und donnerstags', 'nur am Mittwoch', 'am Wochenende'], 0),
        q('mc_comprehension', 'Welches Wort zeigt, dass E-Mail 2 informell ist?', ['„Hi"', '„Verständnis"', '„vereinbaren"'], 0),
        TF('In beiden E-Mails wird ein neuer Termin vorgeschlagen.', true),
      ]),
    x: [
      M('word_matching', [['leider muss ich absagen', 'am Mittwoch klappt es nicht'], ['Ich bitte um Ihr Verständnis.', 'Sorry!'], ['Wäre es möglich …?', 'Wollen wir …?'], ['Mit freundlichen Grüßen', 'Liebe Grüße']], { ins: 'Match the formal expression with its informal equivalent. // Resmî ifadeyi samimi karşılığıyla eşleştirin. // Spojite formalni izraz s neformalnim.' }),
      K('word_categorization', [['formell', ['Ich bitte um Ihr Verständnis.', 'Wäre es möglich, …?', 'Ich bedanke mich im Voraus.']], ['informell', ['Total blöd!', 'Sag einfach Bescheid.', 'Sorry, aber …']]]),
    ],
  },
  3: {
    i: 'so dass and so … dass: expressing consequences. // so dass ve so … dass: sonuç bildirmek. // so dass i so … dass: izražavanje posljedice.',
    g: ['de-g-consecutive-clauses', 'sodass / so dass introduces a consequence (subordinate clause, verb at the end): Der Zug hatte Verspätung, sodass ich den Termin verpasst habe. so + adjective/adverb … dass emphasizes the degree: Der Zug war so voll, dass ich stehen musste. Es hat so stark geregnet, dass das Konzert ausfiel. Both spellings sodass and so dass are correct. // sodass / so dass bir sonuç bildirir (yan cümle, fiil sonda): Der Zug hatte Verspätung, sodass ich den Termin verpasst habe. so + sıfat/zarf … dass derecesini vurgular: Der Zug war so voll, dass ich stehen musste. // sodass / so dass uvodi posljedicu (zavisna rečenica, glagol na kraju): Der Zug hatte Verspätung, sodass ich den Termin verpasst habe. so + pridjev/prilog … dass naglašava stepen: Der Zug war so voll, dass ich stehen musste.',
      [['Die E-Mail war so lang, dass niemand sie zu Ende gelesen hat.', 'The email was so long that nobody read it to the end. // E-posta o kadar uzundu ki kimse sonuna kadar okumadı. // Mail je bio toliko dug da ga niko nije pročitao do kraja.']]],
    r: 'verspaetung termin',
    s: [
      s('Der Zug hatte Verspätung, sodass ich den Termin verpasst habe.', 'The train was delayed, so I missed the appointment. // Tren rötar yaptı, bu yüzden randevuyu kaçırdım. // Voz je kasnio, tako da sam propustio termin.', 'sodass'),
      s('Ich war so müde, dass ich im Bus eingeschlafen bin.', 'I was so tired that I fell asleep on the bus. // O kadar yorgundum ki otobüste uyuyakaldım. // Bio sam toliko umoran da sam zaspao u autobusu.', 'so müde'),
      s('Mein Postfach ist so voll, dass keine Mails mehr ankommen.', 'My inbox is so full that no more emails are getting through. // Gelen kutum o kadar dolu ki artık e-posta gelmiyor. // Sanduče mi je toliko puno da više ne stižu mailovi.', 'so voll'),
    ],
    x: [
      I('sentence_transformation', 'Verbinden Sie mit „so … dass": Der Kaffee war heiß. Ich habe mir die Zunge verbrannt.', ['Der Kaffee war so heiß, dass ich mir die Zunge verbrannt habe.']),
      I('sentence_transformation', 'Verbinden Sie mit „sodass": Es gab einen Stau. Wir kamen zu spät.', ['Es gab einen Stau, sodass wir zu spät kamen.', 'Es gab einen Stau, so dass wir zu spät kamen.', 'Es gab einen Stau, sodass wir zu spät gekommen sind.']),
      Z('fill_blank', 'Die Musik war ___ laut, ___ wir uns nicht unterhalten konnten.', [['so', ['so', 'sodass', 'zu']], ['dass', ['dass', 'sodass', 'weil']]]),
      O('word_ordering', 'I forgot the attachment, so I had to send the email again. // Eki unuttum, bu yüzden e-postayı tekrar göndermek zorunda kaldım. // Zaboravio sam prilog, tako da sam morao ponovo poslati mail.', 'Ich || habe || den || Anhang || vergessen || , || sodass || ich || die || Mail || noch || einmal || schicken || musste'),
    ],
  },
  4: {
    i: 'Writing an informal email to a friend. // Bir arkadaşa samimi bir e-posta yazmak. // Pisanje neformalnog maila prijatelju.',
    v: [w('Na, wie geht\'s?', 'phrase', 'So, how\'s it going? // Eee, nasılsın? // Pa, kako si?', { id: 'na-wie-gehts' }), w('Ich melde mich.', 'phrase', 'I\'ll be in touch. // Haber veririm. // Javit ću se.', { id: 'ich-melde-mich' })],
    r: 'liebe-gruesse viele-gruesse absagen',
    x: [
      W('informal_email', 'Your friend Jonas invited you to his birthday party on Saturday, but you can\'t come. Write him an email (70–90 words): thank him, explain why you can\'t come, suggest another meeting, send wishes. // Arkadaşınız Jonas sizi cumartesi doğum günü partisine davet etti ama gelemiyorsunuz. Ona bir e-posta yazın (70–90 sözcük): teşekkür edin, neden gelemediğinizi açıklayın, başka bir buluşma önerin, iyi dileklerinizi iletin. // Vaš prijatelj Jonas pozvao vas je na rođendan u subotu, ali ne možete doći. Napišite mu mail (70–90 riječi): zahvalite se, objasnite zašto ne možete, predložite drugi susret, pošaljite želje.', 70, 90, ['grammar', 'vocabulary', 'task'],
        'Hi Jonas,\n\nvielen Dank für deine Einladung – ich habe mich total gefreut! Leider muss ich am Samstag arbeiten, weil eine Kollegin krank ist. Die Schicht geht bis 22 Uhr, sodass ich wirklich nicht kommen kann. Echt schade!\n\nWollen wir uns nächste Woche treffen und nachfeiern? Ich lade dich zum Essen ein, versprochen. Dienstag oder Mittwoch würde bei mir gut passen.\n\nIch wünsche dir eine super Party und alles Gute zum Geburtstag!\n\nLiebe Grüße\nAida',
        ['informal greeting // samimi hitap // neformalan pozdrav', 'thanks // teşekkür // zahvala', 'reason // sebep // razlog', 'suggestion // öneri // prijedlog', 'informal closing // samimi kapanış // neformalan završetak']),
      C('correct_sentence_selection', 'Which sentence fits an informal email? // Hangi cümle samimi bir e-postaya uyar? // Koja rečenica odgovara neformalnom mailu?', ['Na, wie geht\'s dir so?', 'Ich erlaube mir, mich an Sie zu wenden.', 'Hiermit teile ich Ihnen mit, dass …'], 0),
    ],
  },
  5: {
    i: 'sodass, folglich, deshalb: different ways to show consequences. // sodass, folglich, deshalb: sonuç göstermenin farklı yolları. // sodass, folglich, deshalb: različiti načini izražavanja posljedice.',
    g: ['de-g-consecutive-clauses', 'sodass is a conjunction (verb at the end). deshalb, deswegen, daher, darum and the more formal folglich and infolgedessen are adverbs: they start the next main clause and the verb follows directly (position 2): Es regnete stark, folglich fiel das Konzert aus. Es regnete stark. Deshalb ist das Konzert ausgefallen. The adverb can also come after the verb: Das Konzert ist deshalb ausgefallen. // sodass bir bağlaçtır (fiil sonda). deshalb, deswegen, daher, darum ve daha resmî folglich, infolgedessen zarftır: bir sonraki ana cümleyi başlatır ve fiil hemen arkasından gelir (2. pozisyon): Es regnete stark, folglich fiel das Konzert aus. // sodass je veznik (glagol na kraju). deshalb, deswegen, daher, darum i formalniji folglich, infolgedessen su prilozi: počinju sljedeću glavnu rečenicu, a glagol slijedi odmah (2. pozicija): Es regnete stark, folglich fiel das Konzert aus.',
      [['Der Server war überlastet. Infolgedessen kamen viele Mails nicht an.', 'The server was overloaded. As a result many emails didn\'t arrive. // Sunucu aşırı yüklenmişti. Bunun sonucunda birçok e-posta ulaşmadı. // Server je bio preopterećen. Zbog toga mnogi mailovi nisu stigli.']]],
    v: [w('folglich', 'adverb', 'consequently // dolayısıyla // shodno tome'), w('infolgedessen', 'adverb', 'as a result // bunun sonucunda // uslijed toga')],
    r: 'deshalb deswegen',
    s: [
      s('Es regnete stark, folglich fiel das Konzert aus.', 'It rained heavily; consequently the concert was cancelled. // Şiddetli yağmur yağdı, dolayısıyla konser iptal oldu. // Jako je padala kiša, shodno tome koncert je otkazan.', 'folglich'),
      s('Die Lieferung kam zu spät. Infolgedessen konnten wir nicht pünktlich eröffnen.', 'The delivery came too late. As a result we couldn\'t open on time. // Teslimat çok geç geldi. Bunun sonucunda zamanında açamadık. // Isporuka je stigla prekasno. Uslijed toga nismo mogli otvoriti na vrijeme.', 'Infolgedessen'),
    ],
    x: [
      K('word_categorization', [['Verb am Ende', ['sodass', 'so … dass']], ['Verb auf Position 2', ['deshalb', 'folglich', 'infolgedessen', 'daher']]]),
      I('sentence_transformation', 'Schreiben Sie mit folglich: Der Drucker war kaputt, sodass ich die Unterlagen nicht drucken konnte.', ['Der Drucker war kaputt, folglich konnte ich die Unterlagen nicht drucken.', 'Der Drucker war kaputt. Folglich konnte ich die Unterlagen nicht drucken.']),
      Z('multiple_blanks', 'Ich war krank, ___ ich nicht zur Arbeit gehen konnte. Ich war krank, ___ bin ich zu Hause geblieben.', [['sodass', ['sodass', 'deshalb', 'folglich']], ['deshalb', ['deshalb', 'sodass', 'dass']]]),
      I('grammar_correction', 'Korrigieren Sie: Es gab viel Schnee, folglich die Schule blieb geschlossen.', ['Es gab viel Schnee, folglich blieb die Schule geschlossen.']),
    ],
  },
  6: {
    i: 'Email etiquette in German. // Almancada e-posta görgü kuralları. // Bonton e-maila na njemačkom.',
    v: [n('Höflichkeit', 'f', '(kein Plural)', 'politeness // nezaket // ljubaznost'), w('duzen', 'verb', 'to address with du // "du" diye hitap etmek // biti na ti'), w('siezen', 'verb', 'to address with Sie // "Sie" diye hitap etmek // persirati')],
    r: 'anrede grussformel betreff foermlich',
    rd: rd('E-Mail-Knigge', 'culture', `
Sie oder du? Hallo oder Sehr geehrte? Wer auf Deutsch E-Mails schreibt, muss viele kleine Entscheidungen treffen. Hier die wichtigsten Regeln.

Die Anrede: An Behörden, unbekannte Firmen oder in einer Bewerbung schreibt man „Sehr geehrte Frau …" oder „Sehr geehrter Herr …". Titel werden genannt: „Sehr geehrte Frau Dr. Kaiser". Wenn man sich schon kennt, ist „Liebe Frau Kaiser" oder „Hallo Frau Kaiser" üblich. „Hallo" allein, ohne Namen, wirkt etwas unpersönlich.

Nach der Anrede steht ein Komma, und der erste Satz beginnt klein: „Sehr geehrte Frau Kaiser, vielen Dank für …". Viele Lernende schreiben hier einen Großbuchstaben – ein typischer Fehler.

Duzen oder siezen? In Deutschland, Österreich und der Schweiz siezt man im Beruf zunächst. Wer älter oder ranghöher ist, bietet das Du an. In Start-ups, in der IT oder im Sportverein duzt man sich oft sofort. Wenn jemand Ihnen auf Du antwortet, dürfen Sie zurückduzen.

Der Schluss: „Mit freundlichen Grüßen" ist immer richtig. „Freundliche Grüße" oder „Beste Grüße" sind etwas moderner. Nach der Grußformel steht kein Komma!

Und noch ein Tipp: Schreiben Sie nie in GROSSBUCHSTABEN – das wirkt, als würden Sie schreien.`,
      [['die Behörde', 'authority, public office // resmî kurum // nadležni organ, ustanova'], ['üblich', 'common, usual // olağan // uobičajen'], ['ranghöher', 'higher in rank // rütbece daha yüksek // višeg ranga'], ['wirken', 'to seem, to come across // izlenimi vermek // djelovati']],
      [
        q('specific_information', 'Wie beginnt der erste Satz nach der Anrede?', ['mit einem kleinen Buchstaben', 'mit einem Großbuchstaben', 'mit „Hallo"'], 0),
        TF('Nach „Mit freundlichen Grüßen" steht ein Komma.', false),
        q('mc_comprehension', 'Wer bietet normalerweise das Du an?', ['die ältere oder ranghöhere Person', 'die jüngere Person', 'immer der Mann'], 0),
        q('contextual_vocabulary', 'Was bedeutet „Das wirkt, als würden Sie schreien"?', ['Es sieht so aus, als würden Sie schreien.', 'Sie müssen schreien.', 'Das hilft beim Schreien.'], 0),
      ]),
    x: [
      W('text_correction', 'Correct the 4 etiquette mistakes in this email opening and closing. // Bu e-postanın hitap ve kapanışındaki 4 görgü hatasını düzeltin. // Ispravite 4 greške bontona u ovom početku i završetku maila.', 20, 60, ['formality', 'spelling'],
        'Sehr geehrte Frau Dr. Weiß,\nvielen Dank für Ihre schnelle Antwort. …\nMit freundlichen Grüßen\nIvan Marić',
        ['geehrte (feminine) // geehrte (dişil) // geehrte (ženski rod)', 'title Dr. // unvan Dr. // titula Dr.', 'lower case after comma // virgülden sonra küçük harf // malo slovo poslije zareza', 'no comma after closing // kapanıştan sonra virgül yok // bez zareza poslije pozdrava'], { source: 'Sehr geehrter Frau Weiß,\nVielen Dank für Ihre schnelle Antwort. …\nMit freundlichen Grüßen,\nIvan Marić' }),
    ],
  },
  7: {
    i: 'Standard phrases for requests in formal letters. // Resmî mektuplarda rica için kalıp ifadeler. // Standardne fraze za molbe u formalnim pismima.',
    v: [
      w('Ich wäre Ihnen dankbar, wenn …', 'phrase', 'I would be grateful if … // … minnettar olurum // Bio bih vam zahvalan ako …', { id: 'ich-waere-ihnen-dankbar-wenn' }),
      w('Könnten Sie mir bitte mitteilen, …?', 'phrase', 'Could you please let me know …? // … bana bildirebilir misiniz? // Možete li mi javiti …?', { id: 'koennten-sie-mir-bitte-mitteilen' }),
      w('Ich bitte Sie, …', 'phrase', 'I ask you to … // Sizden … rica ediyorum // Molim vas da …', { id: 'ich-bitte-sie' }),
      w('Für Rückfragen stehe ich gern zur Verfügung.', 'phrase', 'I am happy to answer any questions. // Sorularınız için memnuniyetle hazırım. // Za dodatna pitanja stojim na raspolaganju.', { id: 'fuer-rueckfragen-stehe-ich-gern-zur-verfuegung' }),
      w('Vielen Dank im Voraus.', 'phrase', 'Thank you in advance. // Şimdiden çok teşekkürler. // Hvala unaprijed.', { id: 'vielen-dank-im-voraus' }),
      vb('mitteilen', 'teilt mit|teilte mit|hat mitgeteilt', 'to inform|to notify // bildirmek // obavijestiti'),
      n('Anfrage', 'f', 'die Anfragen', 'enquiry|request // talep, soru // upit'),
    ],
    r: 'foermlich anrede',
    s: [
      s('Ich wäre Ihnen dankbar, wenn Sie mir die Unterlagen bis Freitag schicken könnten.', 'I would be grateful if you could send me the documents by Friday. // Belgeleri cumaya kadar gönderebilirseniz minnettar olurum. // Bio bih vam zahvalan kad biste mi poslali dokumente do petka.', 'dankbar'),
      s('Könnten Sie mir bitte mitteilen, ob noch Plätze frei sind?', 'Could you please let me know if there are still places available? // Hâlâ boş yer olup olmadığını bildirebilir misiniz? // Možete li mi javiti ima li još slobodnih mjesta?', 'mitteilen'),
      s('Für Rückfragen stehe ich Ihnen gern zur Verfügung.', 'I am happy to answer any further questions. // Sorularınız için memnuniyetle hizmetinizdeyim. // Za dodatna pitanja stojim vam rado na raspolaganju.', 'Verfügung'),
    ],
    x: [
      M('word_matching', [['Schick mir mal …', 'Könnten Sie mir bitte … schicken?'], ['Sag mir, ob …', 'Könnten Sie mir bitte mitteilen, ob …?'], ['Danke schon mal!', 'Vielen Dank im Voraus.'], ['Frag einfach, wenn was ist.', 'Für Rückfragen stehe ich gern zur Verfügung.']], { ins: 'Match informal and formal. // Samimi ve resmî olanı eşleştirin. // Spojite neformalno i formalno.' }),
      Z('multiple_blanks', 'Ich ___ Ihnen dankbar, wenn Sie mir ein Angebot schicken ___. Für Rückfragen stehe ich gern zur ___.', [['wäre', ['wäre', 'bin', 'würde']], ['könnten', ['könnten', 'können', 'konnten']], ['Verfügung', ['Verfügung', 'Hilfe', 'Frage']]]),
    ],
  },
  8: {
    i: 'Dictating a message. // Bir mesajı dikte etmek. // Diktiranje poruke.',
    v: [n('Sprachnachricht', 'f', 'die Sprachnachrichten', 'voice message // sesli mesaj // glasovna poruka'), n('Satzzeichen', 'n', 'die Satzzeichen', 'punctuation mark // noktalama işareti // interpunkcijski znak')],
    r: 'diktieren nachricht',
    d: dl('Eine Nachricht diktieren // Bir mesajı dikte etmek // Diktiranje poruke', 'Dr. Weber dictates a short email to her assistant Merve. // Dr. Weber asistanı Merve\'ye kısa bir e-posta dikte ediyor. // Dr. Weber diktira kratak mail asistentici Merve.', [
      ['Dr. Weber', 'Merve, können Sie bitte eine kurze Mail an Herrn Petrović schreiben? Ich diktiere.', 'Merve, could you please write a short email to Mr Petrović? I\'ll dictate. // Merve, Bay Petrović\'e kısa bir e-posta yazabilir misiniz? Ben dikte edeceğim. // Merve, možete li napisati kratak mail gospodinu Petroviću? Ja ću diktirati.'],
      ['Merve', 'Klar. Ich bin bereit.', 'Sure. I\'m ready. // Tabii. Hazırım. // Naravno. Spremna sam.'],
      ['Dr. Weber', 'Betreff: Verschiebung der Besprechung. Sehr geehrter Herr Petrović, Komma. Leider bin ich am Donnerstag auf einer Konferenz, sodass wir unsere Besprechung verschieben müssen. Punkt.', 'Subject: Postponement of the meeting. Dear Mr Petrović, comma. Unfortunately I\'m at a conference on Thursday, so we have to postpone our meeting. Full stop. // Konu: Toplantının ertelenmesi. Sayın Bay Petrović, virgül. Maalesef perşembe günü bir konferanstayım, bu yüzden toplantımızı ertelememiz gerekiyor. Nokta. // Predmet: Odgađanje sastanka. Poštovani gospodine Petroviću, zarez. Nažalost, u četvrtak sam na konferenciji, tako da moramo odgoditi naš sastanak. Tačka.'],
      ['Merve', '„… verschieben müssen." Okay.', '"… have to postpone." Okay. // "… ertelememiz gerekiyor." Tamam. // "… odgoditi sastanak." U redu.'],
      ['Dr. Weber', 'Wäre Ihnen Montag, der 20., um 14 Uhr recht? Fragezeichen. Ich wäre Ihnen dankbar, wenn Sie mir kurz Bescheid geben könnten. Punkt. Mit freundlichen Grüßen, und dann mein Name.', 'Would Monday the 20th at 2 pm suit you? Question mark. I would be grateful if you could let me know briefly. Full stop. Yours sincerely, and then my name. // 20\'si pazartesi saat 14 size uyar mı? Soru işareti. Kısaca haber verebilirseniz minnettar olurum. Nokta. Saygılarımla, sonra da adım. // Da li vam odgovara ponedjeljak, 20., u 14 sati? Upitnik. Bila bih vam zahvalna ako biste mi kratko javili. Tačka. S poštovanjem, i onda moje ime.'],
      ['Merve', 'Nach „Mit freundlichen Grüßen" kein Komma, oder?', 'No comma after "Mit freundlichen Grüßen", right? // "Mit freundlichen Grüßen"den sonra virgül yok, değil mi? // Poslije "Mit freundlichen Grüßen" nema zareza, zar ne?'],
      ['Dr. Weber', 'Genau. Sie kennen sich besser aus als ich!', 'Exactly. You know more about it than I do! // Aynen. Siz benden daha iyi biliyorsunuz! // Tačno. Vi se bolje razumijete od mene!'],
    ]),
    x: [
      I('dictation', 'Schreiben Sie den diktierten Satz.', ['Leider bin ich am Donnerstag auf einer Konferenz, sodass wir unsere Besprechung verschieben müssen.', 'Leider bin ich am Donnerstag auf einer Konferenz, so dass wir unsere Besprechung verschieben müssen.'], { audio: 'Leider bin ich am Donnerstag auf einer Konferenz, sodass wir unsere Besprechung verschieben müssen.' }),
      C('extended_listening', 'Welchen neuen Termin schlägt Dr. Weber vor?', ['Montag, den 20., um 14 Uhr', 'Donnerstag um 14 Uhr', 'Montag, den 12., um 10 Uhr'], 0),
      I('dictation', 'Schreiben Sie den diktierten Satz.', ['Ich wäre Ihnen dankbar, wenn Sie mir kurz Bescheid geben könnten.'], { audio: 'Ich wäre Ihnen dankbar, wenn Sie mir kurz Bescheid geben könnten.' }),
      C('dialogue_comprehension', 'Warum muss die Besprechung verschoben werden?', ['Dr. Weber ist auf einer Konferenz.', 'Herr Petrović ist krank.', 'Merve hat Urlaub.'], 0),
    ],
  },
  9: {
    i: 'Writing a formal enquiry. // Resmî bir bilgi talebi yazmak. // Pisanje formalnog upita.',
    g: ['de-g-consecutive-clauses', 'In a formal enquiry you can explain your situation with sodass or so … dass: Ich arbeite im Schichtdienst, sodass ich nur vormittags Kurse besuchen kann. // Resmî bir bilgi talebinde durumunuzu sodass veya so … dass ile açıklayabilirsiniz. // U formalnom upitu možete objasniti situaciju sa sodass ili so … dass.',
      [['Ich arbeite im Schichtdienst, sodass ich nur vormittags Zeit habe.', 'I work shifts, so I only have time in the mornings. // Vardiyalı çalışıyorum, bu yüzden sadece sabahları vaktim var. // Radim u smjenama, tako da imam vremena samo prijepodne.']]],
    r: 'anfrage mitteilen ich-waere-ihnen-dankbar-wenn vielen-dank-im-voraus',
    x: [
      W('formal_email', 'Write an enquiry to a language school (90–110 words): you want to take a B2 course. Ask about dates, price and an exam; explain your situation with sodass or so … dass; use at least two standard phrases. // Bir dil okuluna bilgi talebi yazın (90–110 sözcük): B2 kursuna katılmak istiyorsunuz. Tarihleri, fiyatı ve sınavı sorun; durumunuzu sodass veya so … dass ile açıklayın; en az iki kalıp ifade kullanın. // Napišite upit školi jezika (90–110 riječi): želite pohađati B2 kurs. Pitajte o terminima, cijeni i ispitu; objasnite situaciju sa sodass ili so … dass; koristite bar dvije standardne fraze.', 90, 110, ['grammar', 'formality', 'structure', 'task'],
        'Betreff: Anfrage B2-Kurs\n\nSehr geehrte Damen und Herren,\n\nauf Ihrer Webseite habe ich gelesen, dass Sie ab September neue B2-Kurse anbieten. Ich habe vor Kurzem die B1-Prüfung bestanden und möchte jetzt weiterlernen.\n\nIch arbeite als Krankenpfleger im Schichtdienst, sodass ich nur an zwei Abenden pro Woche Zeit habe. Könnten Sie mir bitte mitteilen, ob es einen Abendkurs gibt und wie viel er kostet? Außerdem wäre ich Ihnen dankbar, wenn Sie mir sagen könnten, ob man am Ende eine Prüfung machen kann.\n\nVielen Dank im Voraus.\n\nMit freundlichen Grüßen\nAdnan Begović',
        ['formal opening // resmî hitap // formalan pozdrav', 'reason for writing // yazma sebebi // razlog pisanja', 'sodass / so … dass', 'two questions // iki soru // dva pitanja', 'standard phrases // kalıp ifadeler // standardne fraze'].map((x) => (x.includes(' // ') ? x : x + ' // ' + x + ' // ' + x))),
    ],
  },
  10: {
    i: 'Review: emails, letters and consecutive clauses. // Tekrar: e-postalar, mektuplar ve sonuç cümleleri. // Ponavljanje: mailovi, pisma i posljedične rečenice.',
    r: 'anrede grussformel betreff foermlich absage anfrage mitteilen folglich infolgedessen duzen siezen',
    x: [
      Z('multiple_blanks', 'Mein Computer war ___ alt, ___ ich einen neuen kaufen musste. Die Lieferung dauerte lange, ___ konnte ich eine Woche nicht arbeiten.', [['so', ['so', 'sodass', 'zu']], ['dass', ['dass', 'sodass', 'weil']], ['folglich', ['folglich', 'sodass', 'dass']]]),
      I('sentence_transformation', 'Verbinden Sie mit „so … dass": Die Prüfung war schwer. Viele sind durchgefallen.', ['Die Prüfung war so schwer, dass viele durchgefallen sind.']),
      C('correct_sentence_selection', 'Which ending is correct for a formal letter? // Resmî bir mektup için hangi kapanış doğru? // Koji završetak je ispravan za formalno pismo?', ['Mit freundlichen Grüßen\nMaria Schulz', 'Mit freundlichen Grüßen,\nMaria Schulz', 'Mit freundliche Grüße\nMaria Schulz'], 0),
      K('word_categorization', [['formell', ['Ich wäre Ihnen dankbar, wenn …', 'Für Rückfragen stehe ich gern zur Verfügung.', 'Sehr geehrter Herr Bauer,']], ['informell', ['Meld dich mal!', 'Hi Tom,', 'Liebe Grüße']]]),
      P('answer_spoken_question', { q: 'Schreiben Sie lieber E-Mails oder Sprachnachrichten? Warum?', model: 'Im Beruf schreibe ich lieber E-Mails, weil man alles nachlesen kann. Mit meiner Familie schicke ich Sprachnachrichten, sodass sie meine Stimme hören.' }),
    ],
  },
};
