const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  1: {
    i: 'Office communication: requests, reminders and confirmations. // Ofis iletişimi: ricalar, hatırlatmalar ve onaylar. // Kancelarijska komunikacija: zahtjevi, podsjetnici i potvrde.',
    v: [
      n('Besprechung', 'f', 'die Besprechungen', 'meeting // toplantı // sastanak'),
      n('Rückmeldung', 'f', 'die Rückmeldungen', 'feedback|reply // geri bildirim // povratna informacija'),
      n('Anhang', 'm', 'die Anhänge', 'attachment // ek (dosya) // prilog'),
      n('Erinnerung', 'f', 'die Erinnerungen', 'reminder|memory // hatırlatma|anı // podsjetnik|sjećanje'),
      n('Rückruf', 'm', 'die Rückrufe', 'call back // geri arama // povratni poziv'),
      vb('weiterleiten', 'leitet weiter|leitete weiter|hat weitergeleitet', 'to forward // iletmek // proslijediti'),
      vb('bestätigen', 'bestätigt|bestätigte|hat bestätigt', 'to confirm // onaylamak // potvrditi'),
      vb('erinnern an', 'erinnert an|erinnerte an|hat erinnert an', 'to remind of // hatırlatmak // podsjetiti na', { id: 'erinnern-an' }),
      vb('ausrichten', 'richtet aus|richtete aus|hat ausgerichtet', 'to pass on (a message) // (mesaj) iletmek // prenijeti (poruku)'),
      w('dringend', 'adjective', 'urgent // acil // hitno'),
      n('Frist', 'f', 'die Fristen', 'deadline // son tarih // rok'),
    ],
    r: 'termin kollege kollegin',
    s: [
      s('Könnten Sie mir die Datei bitte weiterleiten?', 'Could you please forward me the file? // Dosyayı bana iletebilir misiniz? // Možete li mi, molim vas, proslijediti datoteku?', 'weiterleiten'),
      s('Ich wollte Sie kurz an die Frist am Freitag erinnern.', 'I just wanted to remind you of the deadline on Friday. // Size cuma günkü son tarihi kısaca hatırlatmak istedim. // Htio sam vas samo podsjetiti na rok u petak.', 'erinnern'),
      s('Können Sie ihr ausrichten, dass ich angerufen habe?', 'Can you tell her that I called? // Ona aradığımı iletebilir misiniz? // Možete li joj prenijeti da sam zvao?', 'ausrichten'),
      s('Ich bestätige hiermit den Termin am Dienstag.', 'I hereby confirm the appointment on Tuesday. // Salı günkü randevuyu bu vesileyle onaylıyorum. // Ovim potvrđujem termin u utorak.', 'bestätige'),
    ],
    x: [
      M('word_matching', [['die Rückmeldung', 'feedback // geri bildirim // povratna informacija'], ['der Anhang', 'attachment // ek // prilog'], ['die Frist', 'deadline // son tarih // rok'], ['der Rückruf', 'call back // geri arama // povratni poziv']]),
      C('vocabulary_in_context', 'Die Datei ist im ___ der E-Mail.', ['Anhang', 'Rückruf', 'Frist'], 0),
      K('word_categorization', [['bitten', ['Könnten Sie …?', 'Wären Sie so nett …?', 'Ich hätte eine Bitte.']], ['bestätigen', ['Geht in Ordnung.', 'Ich bestätige den Termin.', 'Alles klar, mache ich.']]]),
      Z('fill_blank', 'Das ist ___! Wir brauchen die Zahlen noch heute.', [['dringend', ['dringend', 'pünktlich', 'freiwillig']]]),
    ],
  },
  2: {
    i: 'Asking colleagues for a favour – and saying no politely. // İş arkadaşlarından iyilik istemek ve kibarca hayır demek. // Tražiti uslugu od kolega i ljubazno odbiti.',
    v: [n('Gefallen', 'm', 'die Gefallen', 'favour // iyilik // usluga'), w('Das geht leider nicht.', 'phrase', 'Unfortunately that\'s not possible. // Maalesef olmuyor. // Nažalost, to ne ide.', { id: 'das-geht-leider-nicht' })],
    r: 'besprechung frist dringend',
    d: dl('Könntest du mir einen Gefallen tun? // Bana bir iyilik yapar mısın? // Možeš li mi učiniti uslugu?', 'Two colleagues in an office in Graz. // Graz\'da bir ofiste iki iş arkadaşı. // Dvije kolegice u kancelariji u Grazu.', [
      ['Selma', 'Du, Lisa, könntest du mir einen Gefallen tun?', 'Hey Lisa, could you do me a favour? // Lisa, bana bir iyilik yapabilir misin? // Lisa, možeš li mi učiniti uslugu?'],
      ['Lisa', 'Kommt drauf an. Worum geht\'s?', 'Depends. What\'s it about? // Duruma göre. Ne konuda? // Zavisi. O čemu se radi?'],
      ['Selma', 'Ich muss um drei zum Arzt. Könntest du um halb vier für mich an der Besprechung teilnehmen, damit jemand aus unserem Team dabei ist?', 'I have to go to the doctor at three. Could you attend the meeting at half past three for me, so that someone from our team is there? // Saat üçte doktora gitmem gerekiyor. Ekibimizden biri orada olsun diye üç buçuktaki toplantıya benim yerime katılabilir misin? // Moram u tri kod doktora. Možeš li umjesto mene biti na sastanku u pola četiri, da neko iz našeg tima bude tamo?'],
      ['Lisa', 'Heute? Das geht leider nicht, da habe ich selbst einen Kundentermin. Aber Markus hat Zeit, glaube ich.', 'Today? Unfortunately I can\'t, I have a client appointment myself. But I think Markus has time. // Bugün mü? Maalesef olmuyor, o saatte benim de bir müşteri randevum var. Ama sanırım Markus\'un vakti var. // Danas? Nažalost ne mogu, tada i sama imam termin s klijentom. Ali Markus ima vremena, mislim.'],
      ['Selma', 'Gute Idee, ich frage ihn. Und könntest du ihm die Unterlagen schicken, um ihn kurz zu informieren?', 'Good idea, I\'ll ask him. And could you send him the documents to briefly brief him? // İyi fikir, ona sorarım. Bir de onu kısaca bilgilendirmek için belgeleri ona gönderebilir misin? // Dobra ideja, pitat ću ga. A možeš li mu poslati dokumente da ga ukratko informišeš?'],
      ['Lisa', 'Klar, das mache ich gern. Ich leite ihm gleich die letzte Mail weiter.', 'Sure, I\'m happy to do that. I\'ll forward him the last email right away. // Tabii, memnuniyetle. Son e-postayı hemen ona iletirim. // Naravno, rado. Odmah ću mu proslijediti posljednji mail.'],
      ['Selma', 'Danke, du bist ein Schatz!', 'Thanks, you\'re a star! // Teşekkürler, bir tanesin! // Hvala, ti si zlato!'],
    ]),
    x: [
      C('dialogue_comprehension', 'Warum kann Lisa nicht an der Besprechung teilnehmen?', ['Sie hat einen Kundentermin.', 'Sie muss zum Arzt.', 'Sie hat keine Lust.'], 0),
      C('dialogue_comprehension', 'Was macht Lisa für Selma?', ['Sie leitet Markus eine Mail weiter.', 'Sie geht zur Besprechung.', 'Sie ruft den Arzt an.'], 0),
      C('appropriate_response', 'Ein Kollege fragt: „Kannst du heute meinen Dienst übernehmen?" Sie können nicht. Was sagen Sie höflich?', ['Tut mir leid, heute geht es leider nicht. Vielleicht kann ich dir nächste Woche helfen.', 'Nein.', 'Warum fragst du immer mich?'], 0),
      R('roleplay', 'Ask a colleague for a favour. // Bir iş arkadaşından iyilik isteyin. // Zamolite kolegu za uslugu.', [
        ['Kollege', 'Hallo! Was gibt\'s?', 'Hi! What\'s up? // Merhaba! Ne var ne yok? // Zdravo! Šta ima?'],
        LT(['Könntest du mir einen Gefallen tun? Ich brauche Hilfe mit der Präsentation.', 'Mach meine Präsentation!', 'Du hast Zeit, oder?'], 0),
        ['Kollege', 'Klar. Was genau soll ich machen?', 'Sure. What exactly should I do? // Tabii. Tam olarak ne yapayım? // Naravno. Šta tačno da uradim?'],
        LT(['Könntest du die Folien lesen, damit ich keine Fehler übersehe?', 'Lesen, um ich keine Fehler.', 'Egal, irgendwas.'], 0),
      ]),
    ],
  },
  3: {
    i: 'um … zu: expressing purpose with the same subject. // um … zu: aynı özneyle amaç bildirmek. // um … zu: izražavanje namjere s istim subjektom.',
    g: ['de-g-um-zu-damit', 'um … zu + infinitive expresses a purpose ("in order to"). It is used when the subject of the main clause and the purpose is the same: Ich rufe an. Ich will einen Termin vereinbaren. → Ich rufe an, um einen Termin zu vereinbaren. zu goes before the infinitive; with separable verbs it goes inside: um anzurufen, um mitzukommen. The question is Wozu? or Warum? // um … zu + mastar amacı bildirir ("-mek için"). Ana cümle ile amacın öznesi aynı olduğunda kullanılır: Ich rufe an, um einen Termin zu vereinbaren. zu mastardan önce gelir; ayrılabilen fiillerde araya girer: um anzurufen. Soru: Wozu? // um … zu + infinitiv izražava namjeru ("da bih"). Koristi se kad je subjekat glavne rečenice i namjere isti: Ich rufe an, um einen Termin zu vereinbaren. zu stoji ispred infinitiva; kod razdvojivih glagola ulazi u sredinu: um anzurufen. Pitanje: Wozu?',
      [['Ich lerne Deutsch, um in Deutschland als Ärztin zu arbeiten.', 'I\'m learning German in order to work as a doctor in Germany. // Almanya\'da doktor olarak çalışmak için Almanca öğreniyorum. // Učim njemački da bih radila kao doktorica u Njemačkoj.']]],
    v: [vb('vereinbaren', 'vereinbart|vereinbarte|hat vereinbart', 'to arrange|to agree on // kararlaştırmak // dogovoriti')],
    r: 'besprechung rueckmeldung',
    s: [
      s('Ich rufe an, um einen Termin zu vereinbaren.', 'I\'m calling to arrange an appointment. // Randevu almak için arıyorum. // Zovem da dogovorim termin.', 'um'),
      s('Sie bleibt heute länger, um den Bericht fertigzumachen.', 'She\'s staying longer today to finish the report. // Raporu bitirmek için bugün daha uzun kalıyor. // Danas ostaje duže da završi izvještaj.', 'fertigzumachen'),
      s('Wozu brauchst du den Schlüssel? – Um den Besprechungsraum aufzuschließen.', 'What do you need the key for? – To unlock the meeting room. // Anahtara ne için ihtiyacın var? – Toplantı odasını açmak için. // Zašto ti treba ključ? – Da otključam salu za sastanke.', 'Wozu'),
    ],
    x: [
      I('sentence_transformation', 'Verbinden Sie mit um … zu: Ich schreibe eine Mail. Ich will mich für die Hilfe bedanken.', ['Ich schreibe eine Mail, um mich für die Hilfe zu bedanken.']),
      Z('fill_blank', 'Er fährt früher los, um pünktlich ___.', [['anzukommen', ['anzukommen', 'zu ankommen', 'ankommen']]]),
      O('word_ordering', 'We are meeting to discuss the project. // Projeyi konuşmak için buluşuyoruz. // Sastajemo se da razgovaramo o projektu.', 'Wir || treffen || uns || , || um || das || Projekt || zu || besprechen', { distractors: ['damit'] }),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Ich gehe ins Büro, um die Unterlagen zu holen.', 'Ich gehe ins Büro, um ich die Unterlagen hole.', 'Ich gehe ins Büro, um zu die Unterlagen holen.'], 0),
    ],
  },
  4: {
    i: 'damit: purpose with a different subject. // damit: farklı özneyle amaç. // damit: namjera s drugim subjektom.',
    g: ['de-g-um-zu-damit', 'damit introduces a subordinate clause of purpose ("so that"); the verb goes to the end. It is required when the subjects are different: Ich schicke die Datei, damit du sie prüfst. With the same subject, damit is possible but um … zu is more natural: Ich schreibe es auf, damit ich es nicht vergesse / um es nicht zu vergessen. Do not confuse with the adverb damit (= with it): Ich arbeite damit. // damit amaç bildiren yan cümle başlatır ("-sın diye"); fiil sona gider. Özneler farklıysa zorunludur: Ich schicke die Datei, damit du sie prüfst. Özneler aynıysa damit de mümkün ama um … zu daha doğaldır. Zarf olan damit (= onunla) ile karıştırmayın. // damit uvodi zavisnu rečenicu namjere ("kako bi"); glagol ide na kraj. Obavezan je kad su subjekti različiti: Ich schicke die Datei, damit du sie prüfst. Kod istog subjekta damit je moguć, ali je um … zu prirodnije. Ne miješajte s prilogom damit (= s tim).',
      [['Ich erkläre es noch einmal, damit alle es verstehen.', 'I\'ll explain it again so that everyone understands. // Herkes anlasın diye bir kez daha açıklıyorum. // Objasnit ću još jednom da svi razumiju.']]],
    v: [vb('prüfen', 'prüft|prüfte|hat geprüft', 'to check|to examine // kontrol etmek // provjeriti')],
    r: 'anhang weiterleiten',
    s: [
      s('Ich schicke dir die Datei, damit du sie prüfst.', 'I\'ll send you the file so that you can check it. // Kontrol edesin diye dosyayı sana gönderiyorum. // Šaljem ti datoteku da je provjeriš.', 'damit'),
      s('Bitte sprechen Sie lauter, damit man Sie hinten auch hört.', 'Please speak louder so that people at the back can hear you too. // Lütfen daha yüksek sesle konuşun ki arkadakiler de sizi duysun. // Molim vas govorite glasnije, da vas i pozadi čuju.', 'damit'),
      s('Die Chefin hat die Besprechung verschoben, damit alle teilnehmen können.', 'The boss postponed the meeting so that everyone can attend. // Herkes katılabilsin diye şef toplantıyı erteledi. // Šefica je odgodila sastanak kako bi svi mogli učestvovati.', 'damit'),
    ],
    x: [
      K('word_categorization', [['um … zu möglich', ['Ich lerne, … die Prüfung bestehe.', 'Er spart, … ein Auto kauft.']], ['nur damit', ['Ich erkläre es, … du es verstehst.', 'Sie ruft an, … ihr Mann Bescheid weiß.']]], { ins: 'Same or different subject? // Özne aynı mı farklı mı? // Isti ili različit subjekat?' }),
      Z('multiple_blanks', 'Ich schreibe eine Liste, ___ ich nichts vergesse. Ich gebe sie auch dir, ___ du weißt, was zu tun ist.', [['damit', ['damit', 'um', 'dass']], ['damit', ['damit', 'um', 'zu']]]),
      I('sentence_transformation', 'Verbinden Sie: Ich erkläre das Programm. Die neuen Kollegen sollen es benutzen können.', ['Ich erkläre das Programm, damit die neuen Kollegen es benutzen können.']),
      I('grammar_correction', 'Korrigieren Sie: Ich mache das Fenster auf, um du frische Luft hast.', ['Ich mache das Fenster auf, damit du frische Luft hast.']),
    ],
  },
  5: {
    i: 'Taking a phone message at work. // İş yerinde telefon mesajı almak. // Primanje telefonske poruke na poslu.',
    v: [n('Telefonnotiz', 'f', 'die Telefonnotizen', 'phone memo // telefon notu // telefonska bilješka'), vb('zurückrufen', 'ruft zurück|rief zurück|hat zurückgerufen', 'to call back // geri aramak // nazvati ponovo')],
    r: 'ausrichten rueckruf dringend',
    d: dl('Eine Telefonnotiz // Bir telefon notu // Telefonska bilješka', 'Mr Novak calls the company and speaks to Kemal at reception. // Bay Novak şirketi arar ve resepsiyondaki Kemal ile konuşur. // Gospodin Novak zove firmu i razgovara s Kemalom na recepciji.', [
      ['Kemal', 'Firma Brandt Logistik, Kemal Aydın, guten Tag.', 'Brandt Logistik, Kemal Aydın speaking, good afternoon. // Brandt Logistik, Kemal Aydın, iyi günler. // Firma Brandt Logistik, Kemal Aydın, dobar dan.'],
      ['Herr Novak', 'Guten Tag, Novak von der Firma Metallbau Kranz. Ich hätte gern Frau Berger gesprochen.', 'Good afternoon, Novak from Metallbau Kranz. I\'d like to speak to Ms Berger. // İyi günler, Metallbau Kranz firmasından Novak. Berger Hanım ile görüşmek istiyordum. // Dobar dan, Novak iz firme Metallbau Kranz. Htio bih razgovarati s gospođom Berger.'],
      ['Kemal', 'Frau Berger ist leider gerade in einer Besprechung. Kann ich ihr etwas ausrichten?', 'Unfortunately Ms Berger is in a meeting right now. Can I give her a message? // Berger Hanım maalesef şu an toplantıda. Ona bir şey iletebilir miyim? // Gospođa Berger je nažalost upravo na sastanku. Mogu li joj nešto prenijeti?'],
      ['Herr Novak', 'Ja, bitte. Es geht um die Lieferung für Donnerstag. Wir brauchen sie schon am Mittwoch, damit wir rechtzeitig mit der Montage anfangen können.', 'Yes, please. It\'s about the delivery for Thursday. We need it on Wednesday already so that we can start the assembly in time. // Evet, lütfen. Perşembe günkü teslimatla ilgili. Montaja zamanında başlayabilmemiz için onu çarşamba günü almamız gerekiyor. // Da, molim. Radi se o isporuci za četvrtak. Treba nam već u srijedu da bismo na vrijeme počeli s montažom.'],
      ['Kemal', 'Verstehe. Unter welcher Nummer kann Frau Berger Sie zurückrufen?', 'I see. At what number can Ms Berger call you back? // Anlıyorum. Berger Hanım sizi hangi numaradan geri arayabilir? // Razumijem. Na koji broj vas gospođa Berger može nazvati?'],
      ['Herr Novak', '0316 48 22 917. Am besten heute noch vor 16 Uhr. Es ist ziemlich dringend.', '0316 48 22 917. Ideally today before 4 pm. It\'s quite urgent. // 0316 48 22 917. En iyisi bugün saat 16\'dan önce. Oldukça acil. // 0316 48 22 917. Najbolje još danas prije 16 sati. Prilično je hitno.'],
      ['Kemal', 'Ich wiederhole: Herr Novak, Metallbau Kranz, Lieferung schon am Mittwoch, Rückruf vor 16 Uhr unter 0316 48 22 917. Richtig?', 'Let me repeat: Mr Novak, Metallbau Kranz, delivery already on Wednesday, call back before 4 pm at 0316 48 22 917. Correct? // Tekrar ediyorum: Bay Novak, Metallbau Kranz, teslimat çarşamba günü, 16\'dan önce 0316 48 22 917\'den geri arama. Doğru mu? // Ponavljam: gospodin Novak, Metallbau Kranz, isporuka već u srijedu, povratni poziv prije 16 sati na 0316 48 22 917. Tačno?'],
      ['Herr Novak', 'Perfekt, vielen Dank!', 'Perfect, thank you very much! // Mükemmel, çok teşekkürler! // Savršeno, hvala vam puno!'],
    ]),
    x: [
      C('extended_listening', 'Warum ruft Herr Novak an?', ['Er braucht die Lieferung einen Tag früher.', 'Er möchte eine Lieferung stornieren.', 'Er sucht eine neue Stelle.'], 0),
      I('listen_type', 'Bis wann soll Frau Berger zurückrufen? Schreiben Sie die Uhrzeit.', ['16 Uhr', 'vor 16 Uhr', '16:00'], { audio: 'Am besten heute noch vor 16 Uhr. Es ist ziemlich dringend.' }),
      W('short_message', 'Write the phone memo for Ms Berger (25–40 words): who called, why, what to do. // Berger Hanım için telefon notunu yazın (25–40 sözcük): kim aradı, neden, ne yapılmalı. // Napišite telefonsku bilješku za gospođu Berger (25–40 riječi): ko je zvao, zašto, šta treba uraditi.', 25, 40, ['task', 'clarity'],
        'Telefonnotiz für Frau Berger, 10:45 Uhr\nHerr Novak (Metallbau Kranz) hat angerufen. Er braucht die Lieferung schon am Mittwoch statt am Donnerstag, um mit der Montage anzufangen. Bitte heute vor 16 Uhr zurückrufen: 0316 48 22 917. Dringend!\nKemal', ['caller // arayan // pozivalac', 'reason // sebep // razlog', 'number and time // numara ve saat // broj i vrijeme']),
      Z('listen_complete', 'Wir brauchen sie schon am Mittwoch, ___ wir rechtzeitig mit der Montage anfangen können.', ['damit'], null, { audio: 'Wir brauchen sie schon am Mittwoch, damit wir rechtzeitig mit der Montage anfangen können.' }),
    ],
  },
  6: {
    i: 'Email etiquette: rules for good work emails. // E-posta görgü kuralları: iyi iş e-postaları için kurallar. // Bonton e-maila: pravila za dobre poslovne mailove.',
    v: [n('Betreffzeile', 'f', 'die Betreffzeilen', 'subject line // konu satırı // red za predmet'), n('Empfänger', 'm', 'die Empfänger', 'recipient // alıcı // primalac', { f: 'Empfängerin' })],
    r: 'anhang weiterleiten rueckmeldung frist',
    rd: rd('E-Mail-Knigge', 'professional', `
Im Durchschnitt bekommen Büroangestellte jeden Tag Dutzende E-Mails. Damit Ihre Nachricht gelesen wird, sollten Sie ein paar Regeln beachten.

Die Betreffzeile ist das Wichtigste. Sie sollte kurz und konkret sein: „Angebot Firma Kranz – Rückmeldung bis Freitag" ist besser als „Frage" oder „Wichtig!!!".

Kommen Sie schnell zum Punkt. Schreiben Sie im ersten Satz, worum es geht und was Sie vom Empfänger brauchen. Lange Einleitungen kosten Zeit.

Überlegen Sie, wer die Mail wirklich bekommen muss. Viele Leute setzen das ganze Team „in CC", um sich abzusichern. Das führt zu vollen Postfächern und dazu, dass niemand sich verantwortlich fühlt.

Achten Sie auf die Anrede. In vielen deutschen Firmen schreibt man „Hallo Frau Weber" oder „Liebe Frau Weber", gegenüber Kunden aber meistens noch „Sehr geehrte Frau Weber". Wenn jemand Sie duzt, können Sie in der Antwort auch duzen.

Vergessen Sie den Anhang nicht! Ein Tipp: Hängen Sie die Datei an, bevor Sie den Text schreiben.

Und schließlich: Schreiben Sie keine E-Mails, wenn Sie wütend sind. Warten Sie lieber eine Nacht, um mit ruhigem Kopf zu antworten.`,
      [['Dutzende', 'dozens // düzinelerce // desetine'], ['zum Punkt kommen', 'to get to the point // sadede gelmek // preći na stvar'], ['sich absichern', 'to cover oneself // kendini güvenceye almak // osigurati se'], ['das Postfach', 'inbox // gelen kutusu // poštanski sandučić'], ['wütend', 'angry // öfkeli // ljut']],
      [
        q('main_idea', 'Worum geht es in dem Text?', ['Tipps für gute berufliche E-Mails', 'die Geschichte der E-Mail', 'Computerprobleme im Büro'], 0),
        q('specific_information', 'Welche Betreffzeile ist laut Text gut?', ['„Angebot Firma Kranz – Rückmeldung bis Freitag"', '„Wichtig!!!"', '„Frage"'], 0),
        TF('Man sollte möglichst viele Kollegen in CC setzen.', false),
        q('mc_comprehension', 'Was soll man tun, wenn man wütend ist?', ['eine Nacht warten', 'sofort antworten', 'den Chef in CC setzen'], 0),
      ]),
    x: [
      M('match_headings', [['Absatz 2', 'Ein guter Betreff'], ['Absatz 3', 'Direkt zum Thema'], ['Absatz 4', 'Nicht zu viele Empfänger'], ['Absatz 5', 'Die richtige Anrede']]),
      C('scenario_decision', 'Sie brauchen bis morgen Zahlen von einem Kollegen. Welche Betreffzeile wählen Sie?', ['Verkaufszahlen März – bitte bis morgen 12 Uhr', 'Hallo!', 'Eine kleine Frage, wenn du Zeit hast'], 0),
    ],
  },
  7: {
    i: 'Writing an email to your team. // Ekibinize bir e-posta yazmak. // Pisanje maila timu.',
    g: ['de-g-um-zu-damit', 'In work emails, um … zu and damit help you explain why you ask for something: Bitte schickt mir eure Zahlen bis Mittwoch, damit ich den Bericht fertigstellen kann. Ich schreibe euch, um euch über die neuen Arbeitszeiten zu informieren. // İş e-postalarında um … zu ve damit bir şeyi neden istediğinizi açıklamanıza yardım eder: Bitte schickt mir eure Zahlen bis Mittwoch, damit ich den Bericht fertigstellen kann. // U poslovnim mailovima um … zu i damit pomažu da objasnite zašto nešto tražite: Bitte schickt mir eure Zahlen bis Mittwoch, damit ich den Bericht fertigstellen kann.',
      [['Ich schreibe euch, um euch über die Urlaubsplanung zu informieren.', 'I\'m writing to inform you about the holiday planning. // Size izin planlaması hakkında bilgi vermek için yazıyorum. // Pišem vam da vas informišem o planiranju godišnjih odmora.']]],
    v: [n('Urlaubsplanung', 'f', 'die Urlaubsplanungen', 'holiday planning // izin planlaması // planiranje godišnjeg odmora')],
    r: 'frist betreffzeile rueckmeldung bestaetigen',
    x: [
      W('informal_email', 'You are planning the team\'s summer holidays. Write an email to your team (70–90 words): explain the purpose, ask everyone to enter their wishes in a table by a deadline, and say why (use um … zu and damit at least once each). // Ekibin yaz izinlerini planlıyorsunuz. Ekibinize bir e-posta yazın (70–90 sözcük): amacı açıklayın, herkesin isteklerini bir son tarihe kadar tabloya yazmasını isteyin ve nedenini söyleyin (um … zu ve damit\'i en az birer kez kullanın). // Planirate ljetne godišnje odmore tima. Napišite mail timu (70–90 riječi): objasnite cilj, zamolite sve da do roka upišu želje u tabelu i recite zašto (koristite bar jednom um … zu i damit).', 70, 90, ['grammar', 'structure', 'task'],
        'Betreff: Urlaubsplanung Sommer – bitte bis 15. Mai eintragen\n\nHallo zusammen,\n\nich schreibe euch, um die Urlaubsplanung für Juli und August zu starten. Im Anhang findet ihr eine Tabelle. Bitte tragt eure Wünsche bis zum 15. Mai ein, damit ich alles rechtzeitig mit der Geschäftsleitung abstimmen kann. Wichtig: Es müssen immer mindestens zwei Personen im Büro sein, damit wir erreichbar bleiben. Wenn es Überschneidungen gibt, sprechen wir in der Teambesprechung darüber.\n\nDanke euch und viele Grüße\nAmra',
        ['subject line // konu satırı // predmet', 'um … zu once // bir kez um … zu // jednom um … zu', 'damit once // bir kez damit // jednom damit', 'deadline // son tarih // rok', 'greeting and closing // selamlama ve kapanış // pozdrav i završetak']),
      O('sentence_ordering', 'Bringen Sie die Mail in die richtige Reihenfolge.', 'Hallo zusammen, || ich schreibe euch, um euch über das neue Programm zu informieren. || Ab Montag arbeiten wir alle damit. || Bitte installiert es bis Freitag, damit es am Montag keine Probleme gibt. || Viele Grüße, Jonas'),
      I('complete_sentence', 'Ergänzen Sie sinnvoll: Bitte schickt mir eure Zahlen bis Mittwoch, damit …', ['damit ich den Bericht schreiben kann', 'damit ich den Bericht fertigstellen kann'], { hint: 'damit + subject + … + verb at the end // damit + özne + … + fiil sonda // damit + subjekat + … + glagol na kraju' }),
    ],
  },
  8: {
    i: 'A short team meeting: giving updates and agreeing on next steps. // Kısa bir ekip toplantısı: bilgi vermek ve sonraki adımlarda anlaşmak. // Kratak sastanak tima: izvještavanje i dogovor o sljedećim koracima.',
    v: [n('Tagesordnung', 'f', 'die Tagesordnungen', 'agenda // gündem // dnevni red'), n('Protokoll', 'n', 'die Protokolle', 'minutes|record // tutanak // zapisnik'), w('Wer übernimmt das?', 'phrase', 'Who\'ll take care of that? // Bunu kim üstleniyor? // Ko će to preuzeti?', { id: 'wer-uebernimmt-das' })],
    r: 'besprechung frist vereinbaren',
    s: [
      s('Der erste Punkt auf der Tagesordnung ist das neue Projekt.', 'The first item on the agenda is the new project. // Gündemdeki ilk madde yeni proje. // Prva tačka dnevnog reda je novi projekat.', 'Tagesordnung'),
      s('Wer schreibt heute das Protokoll?', 'Who is taking the minutes today? // Bugün tutanağı kim yazıyor? // Ko danas piše zapisnik?', 'Protokoll'),
      s('Ich kann kurz berichten, wie weit wir sind.', 'I can briefly report how far we\'ve got. // Ne aşamada olduğumuzu kısaca anlatabilirim. // Mogu ukratko izvijestiti dokle smo stigli.', 'berichten'),
    ],
    x: [
      P('presentation', { q: 'Give a one-minute update on your work this week: what you did, a problem, and the next step (use um … zu once). // Bu haftaki işiniz hakkında bir dakikalık bilgi verin: ne yaptınız, bir sorun ve sonraki adım (bir kez um … zu kullanın). // Dajte jednominutni izvještaj o svom radu ove sedmice: šta ste uradili, jedan problem i sljedeći korak (jednom koristite um … zu).', model: 'Diese Woche habe ich die Kundendaten aktualisiert. Ein Problem war, dass viele Adressen alt waren. Ich habe deshalb zwanzig Kunden angerufen, um die Daten zu prüfen. Nächste Woche schicke ich allen den Newsletter.' }),
      R('interactive_conversation', 'You lead a short team meeting. // Kısa bir ekip toplantısını yönetiyorsunuz. // Vodite kratak sastanak tima.', [
        ['Jonas', 'Also, worüber sprechen wir heute?', 'So, what are we talking about today? // Evet, bugün ne konuşuyoruz? // Dakle, o čemu danas razgovaramo?'],
        LT(['Wir haben zwei Punkte auf der Tagesordnung: die Messe und die Urlaubsplanung.', 'Ich weiß nicht, sag du.', 'Über nichts.'], 0),
        ['Jonas', 'Für die Messe brauchen wir noch jemanden, der den Stand organisiert.', 'For the trade fair we still need someone to organize the stand. // Fuar için standı organize edecek birine daha ihtiyacımız var. // Za sajam nam još treba neko ko će organizovati štand.'],
        LT(['Gut. Wer übernimmt das? Jonas, hättest du Zeit?', 'Das ist nicht mein Problem.', 'Stand? Was ist das?'], 0),
        ['Jonas', 'Ja, das kann ich machen. Bis wann?', 'Yes, I can do that. By when? // Evet, yapabilirim. Ne zamana kadar? // Da, mogu. Do kada?'],
        LT(['Bis Ende des Monats, damit wir noch genug Zeit für die Bestellung haben.', 'Irgendwann.', 'Gestern.'], 0),
      ]),
      C('appropriate_response', 'Am Ende der Besprechung sagt die Chefin: „Gibt es noch Fragen?" Sie haben keine. Was sagen Sie?', ['Nein, von meiner Seite ist alles klar.', 'Endlich vorbei!', 'Fragen? Nein, danke, ich esse nichts.'], 0),
    ],
  },
  9: {
    i: 'Direct or rude? Communication styles at work. // Doğrudan mı kaba mı? İş yerinde iletişim tarzları. // Direktno ili nepristojno? Stilovi komunikacije na poslu.',
    v: [w('direkt', 'adjective', 'direct // doğrudan // direktan'), w('indirekt', 'adjective', 'indirect // dolaylı // indirektan'), n('Kritik', 'f', 'die Kritiken', 'criticism // eleştiri // kritika')],
    r: 'rueckmeldung besprechung',
    rd: rd('Direkt oder unhöflich?', 'culture', `
Als Mirza aus Tuzla in einer Münchner IT-Firma anfing, war er in der ersten Woche schockiert. In einer Besprechung sagte ein Kollege zu seinem Vorschlag: „Das funktioniert so nicht." Kein „vielleicht", kein „interessante Idee, aber …". Mirza dachte, der Kollege mag ihn nicht.

Erst später hat er verstanden: In Deutschland trennt man im Beruf oft zwischen der Sache und der Person. Kritik an einer Idee ist keine Kritik am Menschen. Nach der Besprechung hat derselbe Kollege Mirza zum Mittagessen eingeladen, um mit ihm über den Vorschlag weiterzusprechen.

Kommunikationsforscher nennen die deutsche Kommunikation „direkt" und „sachorientiert". In der Türkei oder in Bosnien ist es oft wichtiger, die Beziehung zu schützen: Man sagt Nein lieber indirekt, zum Beispiel „Das ist schwierig" oder „Wir schauen mal".

Das kann zu Missverständnissen führen. Eine Deutsche hört „Wir schauen mal" und wartet auf eine Antwort. Ein Kollege aus Sarajevo hört „Das ist falsch" und fühlt sich verletzt.

Mirzas Tipp für Neue: „Nimm Kritik nicht persönlich. Und wenn du etwas nicht willst, sag es lieber klar – aber freundlich."

Übrigens: Auch innerhalb des deutschsprachigen Raums gibt es Unterschiede. In Österreich und in der Schweiz kommuniziert man oft etwas indirekter und höflicher als in Deutschland.`,
      [['trennen', 'to separate // ayırmak // razdvojiti'], ['sachorientiert', 'focused on facts // işe/konuya odaklı // usmjeren na činjenice'], ['die Beziehung', 'relationship // ilişki // odnos'], ['das Missverständnis', 'misunderstanding // yanlış anlama // nesporazum'], ['verletzt', 'hurt // kırılmış // povrijeđen']],
      [
        q('mc_comprehension', 'Warum war Mirza in der ersten Woche schockiert?', ['Ein Kollege hat seine Idee sehr direkt kritisiert.', 'Niemand hat mit ihm gesprochen.', 'Die Besprechungen waren zu lang.'], 0),
        TF('Der Kollege mochte Mirza nicht.', false),
        q('specific_information', 'Was bedeutet „Wir schauen mal" oft in der Türkei oder Bosnien?', ['ein höfliches Nein', 'ein klares Ja', 'Wir sehen fern.'], 0),
        q('main_idea', 'Was ist Mirzas wichtigster Rat?', ['Kritik nicht persönlich nehmen und selbst klar, aber freundlich sprechen.', 'In Deutschland nie Kritik äußern.', 'Immer indirekt antworten.'], 0),
      ]),
    c: 'Austrian German softens requests more: "Könnten Sie vielleicht …?", "Wäre es eventuell möglich …?" Swiss German speakers often use diminutives and "bitte" generously. A blunt "Das ist falsch." is more typical of Germany. // Avusturya Almancasında ricalar daha yumuşak: "Könnten Sie vielleicht …?", "Wäre es eventuell möglich …?" İsviçre\'de küçültme ekleri ve "bitte" bolca kullanılır. Sert bir "Das ist falsch." daha çok Almanya\'ya özgüdür. // U Austriji se molbe više ublažavaju: "Könnten Sie vielleicht …?", "Wäre es eventuell möglich …?" U Švicarskoj se često koriste deminutivi i "bitte". Grubo "Das ist falsch." tipičnije je za Njemačku.',
    x: [
      C('speaker_intention', 'Eine Kollegin aus Sarajevo sagt: „Das ist ein bisschen schwierig." Was meint sie wahrscheinlich?', ['Sie möchte es eher nicht machen.', 'Sie macht es sofort.', 'Sie versteht die Frage nicht.'], 0, { audio: 'Hm, das ist ein bisschen schwierig. Wir schauen mal.' }),
      W('argument', 'Is direct communication at work better or worse? Give your opinion with one example (60–80 words). // İş yerinde doğrudan iletişim daha mı iyi, daha mı kötü? Bir örnekle görüşünüzü belirtin (60–80 sözcük). // Je li direktna komunikacija na poslu bolja ili lošija? Iznesite mišljenje s jednim primjerom (60–80 riječi).', 60, 80, ['grammar', 'coherence', 'task'],
        'Ich finde direkte Kommunikation im Beruf meistens besser, weil sie Zeit spart. Wenn meine Chefin sagt: „Das ist falsch, bitte ändern Sie es", weiß ich genau, was ich tun muss. Aber man sollte freundlich bleiben, damit sich niemand verletzt fühlt. In meiner Heimat sagt man vieles indirekt, und manchmal versteht man dann nicht, was der andere wirklich will.', []),
    ],
  },
  10: {
    i: 'Review: communication at work, um … zu and damit. // Tekrar: iş yerinde iletişim, um … zu ve damit. // Ponavljanje: komunikacija na poslu, um … zu i damit.',
    r: 'besprechung rueckmeldung anhang frist weiterleiten bestaetigen ausrichten dringend tagesordnung protokoll gefallen',
    x: [
      Z('multiple_blanks', 'Ich rufe an, ___ einen Termin ___ vereinbaren. Ich schicke Ihnen meine Unterlagen, ___ Sie sich vorbereiten können.', [['um', ['um', 'damit', 'dass']], ['zu', ['zu', 'um', '–']], ['damit', ['damit', 'um', 'zu']]]),
      I('sentence_transformation', 'Verbinden Sie: Sie macht Überstunden. Sie will das Projekt rechtzeitig beenden.', ['Sie macht Überstunden, um das Projekt rechtzeitig zu beenden.']),
      I('sentence_transformation', 'Verbinden Sie: Ich spreche langsam. Die Praktikantin soll alles verstehen.', ['Ich spreche langsam, damit die Praktikantin alles versteht.']),
      W('text_correction', 'Find and correct the 3 mistakes. // 3 hatayı bulun ve düzeltin. // Pronađite i ispravite 3 greške.', 30, 60, ['grammar', 'spelling'],
        'Hallo Herr Weber,\nich schreibe Ihnen, um Sie an die Frist am Freitag zu erinnern. Bitte schicken Sie mir die Zahlen, damit ich den Bericht fertigstellen kann. Die Tabelle finden Sie im Anhang.\nViele Grüße\nSelma',
        ['um … zu + infinitive // um … zu + mastar // um … zu + infinitiv', 'damit: verb at the end // damit: fiil sonda // damit: glagol na kraju', 'spelling: Anhang // yazım: Anhang // pravopis: Anhang'], { source: 'Hallo Herr Weber,\nich schreibe Ihnen, um Sie an die Frist am Freitag erinnern. Bitte schicken Sie mir die Zahlen, damit ich kann den Bericht fertigstellen. Die Tabelle finden Sie im Anhag.\nViele Grüße\nSelma' }),
      M('word_matching', [['die Tagesordnung', 'agenda // gündem // dnevni red'], ['das Protokoll', 'minutes // tutanak // zapisnik'], ['ausrichten', 'to pass on a message // mesaj iletmek // prenijeti poruku'], ['bestätigen', 'to confirm // onaylamak // potvrditi']]),
    ],
  },
};
