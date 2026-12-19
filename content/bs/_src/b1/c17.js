// B1 c17 Tehnologija – Technology
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF, WHICH, FORM, LISTEN, ck } = require('./x');

module.exports = {
  1: {
    i: 'Computers and apps: account, username, settings, file, update … // Computer und Apps: Konto, Benutzername, Einstellungen, Datei … // Bilgisayarlar ve uygulamalar: hesap, kullanıcı adı, ayarlar, dosya …',
    v: [
      n('nalog', 'm', 'nalozi', 'account (online) // das Konto (online) // hesap (çevrim içi)'),
      n('korisničko ime', 'n', 'korisnička imena', 'username // der Benutzername // kullanıcı adı'),
      n('podešavanja', 'n', null, 'settings // die Einstellungen // ayarlar', { n: 'Usually plural. // Meist Plural. // Genellikle çoğul.' }),
      n('datoteka', 'f', 'datoteke', 'file // die Datei // dosya', { n: 'Colloquially also fajl. // Ugs. auch fajl. // Konuşmada fajl da.' }),
      n('tastatura', 'f', 'tastature', 'keyboard // die Tastatur // klavye'),
      n('memorija', 'f', null, 'memory|storage // der Speicher // bellek|hafıza'),
      vb('sačuvati', 'sačuvam,sačuvaju,sačuvao', 'to save (a file)|to keep // speichern|bewahren // kaydetmek|saklamak'),
      vb('obrisati', 'obrišem,obrišu,obrisao', 'to delete // löschen // silmek'),
      vb('ažurirati', 'ažuriram,ažuriraju,ažurirao', 'to update // aktualisieren // güncellemek'),
      vb('kliknuti', 'kliknem,kliknu,kliknuo', 'to click // klicken // tıklamak'),
    ],
    s: [
      s('Napravila sam novi nalog, ali sam zaboravila korisničko ime.', 'I made a new account, but I forgot the username. // Ich habe ein neues Konto erstellt, aber den Benutzernamen vergessen. // Yeni bir hesap açtım ama kullanıcı adını unuttum.', 'nalog', { alt: ['Napravio sam novi nalog, ali sam zaboravio korisničko ime.'] }),
      s('Ne zaboravi sačuvati datoteku prije nego što zatvoriš program.', 'Don’t forget to save the file before you close the program. // Vergiss nicht, die Datei zu speichern, bevor du das Programm schließt. // Programı kapatmadan önce dosyayı kaydetmeyi unutma.', 'sačuvati'),
      s('Telefon mi je pun, moram obrisati stare slike.', 'My phone is full, I have to delete old photos. // Mein Handy ist voll, ich muss alte Fotos löschen. // Telefonum dolu, eski fotoğrafları silmem lazım.', 'obrisati'),
      s('Aplikacija se automatski ažurira preko noći.', 'The app updates automatically overnight. // Die App aktualisiert sich automatisch über Nacht. // Uygulama gece otomatik olarak güncelleniyor.', 'ažurira'),
    ],
    xa: 'o2 t1 d0',
    x: [
      M('word_matching', [['nalog', 'account // Konto // hesap'], ['datoteka', 'file // Datei // dosya'], ['obrisati', 'to delete // löschen // silmek'], ['podešavanja', 'settings // Einstellungen // ayarlar']]),
      C('antonym_selection', 'sačuvati ↔ ? (a file) // sačuvati ↔ ? // sačuvati ↔ ?', ['obrisati', 'kliknuti', 'ažurirati'], 0),
      C('vocabulary_in_context', 'Jezik telefona možeš promijeniti u ___. // … // …', ['podešavanjima', 'tastaturi', 'memoriji'], 0),
    ],
  },
  2: {
    i: 'Using, sending, saving: verbal nouns in technical language. // Benutzen, Senden, Speichern: Verbalsubstantive in der Techniksprache. // Kullanma, gönderme, kaydetme: teknik dilde fiilden isimler.',
    v: [
      n('slanje', 'n', null, 'sending // das Senden // gönderme'),
      n('plaćanje', 'n', null, 'payment|paying // das Bezahlen|die Zahlung // ödeme'),
      n('čuvanje', 'n', null, 'keeping|storing|saving // das Aufbewahren|Speichern // saklama|kaydetme'),
      n('pretraživanje', 'n', null, 'searching|search // das Suchen|die Suche // arama'),
    ],
    s: [
      s('Korištenje interneta je u biblioteci besplatno.', 'Use of the internet is free in the library. // Die Internetnutzung ist in der Bibliothek kostenlos. // Kütüphanede internet kullanımı ücretsiz.', 'Korištenje'),
      s('Plaćanje karticom je brže od plaćanja gotovinom.', 'Paying by card is faster than paying in cash. // Kartenzahlung ist schneller als Barzahlung. // Kartla ödeme nakit ödemeden daha hızlı.', 'Plaćanje'),
      s('Slanje velikih datoteka mejlom nije praktično.', 'Sending large files by email isn’t practical. // Große Dateien per Mail zu senden ist nicht praktisch. // Büyük dosyaları e-postayla göndermek pratik değil.', 'Slanje'),
      s('Za čuvanje slika koristim oblak.', 'I use the cloud for storing photos. // Zum Speichern von Fotos nutze ich die Cloud. // Fotoğrafları saklamak için bulutu kullanıyorum.', 'čuvanje'),
    ],
    g: gn('bs-g-verbal-nouns', 'Verbal nouns end in -nje/-će and are neuter: koristiti → korištenje, slati → slanje, plaćati → plaćanje, piti → pijenje. They name an activity and are very common in instructions and technical texts: Zabranjeno je pušenje. Uputstvo za korištenje. They take the genitive for the object: slanje poruka, čuvanje podataka. // Verbalsubstantive auf -nje/-će, neutrum: korištenje, slanje, plaćanje. Häufig in Anleitungen. Objekt im Genitiv: slanje poruka. // Fiilden isimler -nje/-će ile biter, nötr: korištenje, slanje, plaćanje. Talimatlarda sık. Nesne tamlayan hâlinde: slanje poruka.',
      [['Uputstvo za korištenje nalazi se u kutiji.', 'The user manual is in the box. // Die Gebrauchsanweisung liegt in der Schachtel. // Kullanım kılavuzu kutunun içinde.']]),
    xa: 'o1 t2',
    x: [
      Z('affix_exercise', 'Pretraživa___ interneta mi oduzima previše vremena.', ['nje :: nje,ti,o'], 'Searching the internet takes up too much of my time. // Das Suchen im Internet kostet mich zu viel Zeit. // İnternette arama yapmak çok vaktimi alıyor.', { i: 'Complete the verbal noun. // Ergänze das Verbalsubstantiv. // Fiilden ismi tamamlayın.' }),
      I('sentence_transformation', 'Use a verbal noun: “Kad šalješ poruke noću, ne budiš nikoga.” → ___ poruka noću … // Mit Verbalsubstantiv: // Fiilden isimle:', 'Slanje poruka noću nikoga ne budi.|Slanje poruka noću ne budi nikoga.'),
      M('word_matching', [['plaćati', 'plaćanje'], ['slati', 'slanje'], ['čuvati', 'čuvanje'], ['koristiti', 'korištenje']], { i: 'Match verb and verbal noun. // Ordne Verb und Verbalsubstantiv zu. // Fiil ile fiilden ismi eşleştirin.' }),
      C('case_selection', 'Čuvanje ___ je važno. // … // …', ['podataka', 'podaci', 'podacima'], 0, { i: FORM, x: 'Object of a verbal noun → genitive. // Objekt → Genitiv. // Nesne → tamlayan.' }),
    ],
  },
  3: {
    i: 'Lejla calls technical support: she can’t log in. // Lejla ruft den technischen Support an: Sie kann sich nicht anmelden. // Lejla teknik desteği arıyor: giriş yapamıyor.',
    v: [
      n('tehnička podrška', 'f', null, 'technical support // der technische Support // teknik destek'),
      n('poruka o grešci', 'f', 'poruke o grešci', 'error message // die Fehlermeldung // hata mesajı'),
      vb('restartovati', 'restartujem,restartuju,restartovao', 'to restart // neu starten // yeniden başlatmak'),
      v('ne reaguje', 'phrase', 'doesn’t respond|is frozen // reagiert nicht // yanıt vermiyor'),
    ],
    d: dl('I can’t log in // Ich kann mich nicht anmelden // Giriş yapamıyorum', 'Lejla calls the support line of her internet bank (fictional bank). // Lejla ruft den Support ihrer Onlinebank an (fiktive Bank). // Lejla internet bankasının destek hattını arıyor (kurgusal banka).', [
      ['Operater', 'Tehnička podrška, dobar dan. Kako vam mogu pomoći?', 'Technical support, good afternoon. How can I help you? // Technischer Support, guten Tag. Wie kann ich Ihnen helfen? // Teknik destek, iyi günler. Size nasıl yardımcı olabilirim?'],
      ['Lejla', 'Dobar dan. Ne mogu se prijaviti u aplikaciju. Svaki put dobijem poruku o grešci.', 'Hello. I can’t log into the app. Every time I get an error message. // Guten Tag. Ich kann mich nicht in der App anmelden. Jedes Mal bekomme ich eine Fehlermeldung. // İyi günler. Uygulamaya giriş yapamıyorum. Her seferinde hata mesajı alıyorum.'],
      ['Operater', 'Šta tačno piše u poruci?', 'What exactly does the message say? // Was steht genau in der Meldung? // Mesajda tam olarak ne yazıyor?'],
      ['Lejla', '„Pogrešno korisničko ime ili lozinka.“ Ali sigurna sam da je lozinka tačna.', '“Wrong username or password.” But I’m sure the password is correct. // „Falscher Benutzername oder Passwort.“ Aber ich bin sicher, dass das Passwort stimmt. // “Kullanıcı adı veya şifre yanlış.” Ama şifrenin doğru olduğundan eminim.'],
      ['Operater', 'Jeste li u posljednje vrijeme mijenjali lozinku? Ili ažurirali aplikaciju?', 'Have you changed your password recently? Or updated the app? // Haben Sie in letzter Zeit das Passwort geändert? Oder die App aktualisiert? // Son zamanlarda şifrenizi değiştirdiniz mi? Ya da uygulamayı güncellediniz mi?'],
      ['Lejla', 'Lozinku nisam, ali aplikacija se jučer ažurirala. Od tada ne radi.', 'Not the password, but the app updated yesterday. It hasn’t worked since. // Das Passwort nicht, aber die App hat sich gestern aktualisiert. Seitdem geht sie nicht. // Şifreyi değiştirmedim ama uygulama dün güncellendi. O zamandan beri çalışmıyor.'],
      ['Operater', 'Razumijem. Molim vas, obrišite aplikaciju, restartujte telefon i ponovo je instalirajte. Ako ni to ne pomogne, lozinku možete resetovati klikom na „Zaboravljena lozinka“.', 'I understand. Please delete the app, restart your phone and install it again. If that doesn’t help either, you can reset your password by clicking “Forgotten password”. // Verstehe. Bitte löschen Sie die App, starten Sie das Handy neu und installieren Sie sie erneut. Wenn das auch nicht hilft, können Sie das Passwort mit einem Klick auf „Passwort vergessen“ zurücksetzen. // Anlıyorum. Lütfen uygulamayı silin, telefonu yeniden başlatın ve tekrar yükleyin. O da işe yaramazsa “Şifremi unuttum”a tıklayarak şifrenizi sıfırlayabilirsiniz.'],
      ['Lejla', 'U redu, probat ću. Hvala vam na strpljenju.', 'OK, I’ll try. Thank you for your patience. // In Ordnung, ich probiere es. Danke für Ihre Geduld. // Tamam, deneyeceğim. Sabrınız için teşekkürler.'],
    ]),
    x: [
      C('dialogue_comprehension', 'When did the problem start? // Wann begann das Problem? // Sorun ne zaman başladı?', ['after the app updated // nach dem Update der App // uygulama güncellendikten sonra', 'after she changed the password // nachdem sie das Passwort geändert hatte // şifreyi değiştirdikten sonra', 'when she bought a new phone // als sie ein neues Handy kaufte // yeni telefon aldığında'], 0),
      O('sentence_ordering', 'Put the operator’s instructions in order. // Bring die Anweisungen in die richtige Reihenfolge. // Operatörün talimatlarını sıraya koyun.', 'Obrišite aplikaciju. || Restartujte telefon. || Ponovo instalirajte aplikaciju. || Ako ne pomogne, resetujte lozinku.'),
      C('appropriate_response', 'Operater: „Šta tačno piše u poruci?“ – Best answer: // Beste Antwort: // En iyi cevap:', ['Piše da je lozinka pogrešna.', 'Pišem poruku.', 'Ne znam pisati.'], 0),
      R('roleplay', 'Call tech support: your laptop is frozen and doesn’t respond. Describe the problem and follow the advice. // Ruf den Support an: Dein Laptop reagiert nicht. // Teknik desteği arayın: dizüstü bilgisayarınız donmuş, yanıt vermiyor.', [
        ['Operaterka', 'Podrška, izvolite.', 'Support, go ahead. // Support, bitte. // Destek, buyurun.'],
        ['Ti', '…', true],
        ['Operaterka', 'Jeste li ga probali restartovati?', 'Have you tried restarting it? // Haben Sie versucht, ihn neu zu starten? // Yeniden başlatmayı denediniz mi?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  4: {
    i: 'Read tips for staying safe online. // Lies Tipps für Sicherheit im Internet. // Çevrim içi güvenlik önerilerini okuyun.',
    v: [
      n('prevara', 'f', 'prevare', 'fraud|scam // der Betrug // dolandırıcılık'),
      n('lični podaci', 'm', null, 'personal data // die persönlichen Daten // kişisel veriler'),
      n('privatnost', 'f', null, 'privacy // die Privatsphäre // gizlilik'),
      n('dvostepena provjera', 'f', null, 'two-step verification // die Zwei-Faktor-Authentifizierung // iki adımlı doğrulama'),
      v('sumnjiv', 'adjective', 'suspicious // verdächtig // şüpheli', { f: { f: 'sumnjiva', n: 'sumnjivo' } }),
      n('propust', 'm', 'propusti', 'gap|hole|omission // die Lücke // açık|eksik'),
      v('zdrav razum', 'phrase', 'common sense // gesunder Menschenverstand // sağduyu'),
    ],
    rd: rd('Safe on the internet // Sicher im Internet // İnternette güvende', 'article',
      'SIGURNOST NA INTERNETU – PET SAVJETA\n\n1. Koristite jake lozinke. Lozinka treba imati najmanje dvanaest znakova, velika i mala slova, brojeve i simbole. Ne koristite istu lozinku za sve naloge.\n\n2. Uključite dvostepenu provjeru. Tako, osim lozinke, za prijavljivanje treba i kod koji dobijete na telefon. Čak i ako neko sazna vašu lozinku, neće moći ući u nalog.\n\n3. Pazite na sumnjive poruke. Banka vas nikad neće mejlom ili porukom pitati za lozinku ili PIN. Ako poruka zvuči previše dobro da bi bila istinita („Osvojili ste novi telefon!“), vjerovatno je prevara. Ne klikajte na linkove čiji izvor ne poznajete.\n\n4. Čuvajte lične podatke. Prije objavljivanja fotografija i informacija na društvenim mrežama, razmislite ko sve to može vidjeti. Provjerite podešavanja privatnosti.\n\n5. Redovno ažurirajte uređaje. Ažuriranja često popravljaju sigurnosne propuste.\n\nZapamtite: na internetu niko ne može garantovati potpunu sigurnost, ali pažnjom i zdravim razumom možete izbjeći većinu problema.',
      'SAFETY ON THE INTERNET – FIVE TIPS\n\n1. Use strong passwords. A password should have at least twelve characters, upper- and lower-case letters, numbers and symbols. Don’t use the same password for all accounts.\n\n2. Turn on two-step verification. That way, in addition to the password, you also need a code that you receive on your phone to log in. Even if someone finds out your password, they won’t be able to get into the account.\n\n3. Watch out for suspicious messages. Your bank will never ask you for your password or PIN by email or text message. If a message sounds too good to be true (“You’ve won a new phone!”), it’s probably a scam. Don’t click on links whose source you don’t know.\n\n4. Protect your personal data. Before posting photos and information on social networks, think about who can see it all. Check your privacy settings.\n\n5. Update your devices regularly. Updates often fix security holes.\n\nRemember: on the internet nobody can guarantee complete safety, but with attention and common sense you can avoid most problems. // SICHERHEIT IM INTERNET – FÜNF TIPPS\n\n1. Benutzen Sie starke Passwörter. Ein Passwort sollte mindestens zwölf Zeichen haben, Groß- und Kleinbuchstaben, Zahlen und Symbole. Benutzen Sie nicht dasselbe Passwort für alle Konten.\n\n2. Schalten Sie die Zwei-Faktor-Authentifizierung ein. So brauchen Sie zum Anmelden außer dem Passwort auch einen Code, den Sie aufs Handy bekommen. Selbst wenn jemand Ihr Passwort herausfindet, kommt er nicht ins Konto.\n\n3. Achten Sie auf verdächtige Nachrichten. Ihre Bank wird Sie nie per Mail oder SMS nach Passwort oder PIN fragen. Wenn eine Nachricht zu schön klingt, um wahr zu sein („Sie haben ein neues Handy gewonnen!“), ist sie wahrscheinlich Betrug. Klicken Sie nicht auf Links, deren Quelle Sie nicht kennen.\n\n4. Schützen Sie persönliche Daten. Bevor Sie Fotos und Informationen in sozialen Netzwerken veröffentlichen, überlegen Sie, wer das alles sehen kann. Prüfen Sie die Privatsphäre-Einstellungen.\n\n5. Aktualisieren Sie Ihre Geräte regelmäßig. Updates schließen oft Sicherheitslücken.\n\nDenken Sie daran: Im Internet kann niemand vollständige Sicherheit garantieren, aber mit Aufmerksamkeit und gesundem Menschenverstand vermeiden Sie die meisten Probleme. // İNTERNETTE GÜVENLİK – BEŞ ÖNERİ\n\n1. Güçlü şifreler kullanın. Bir şifre en az on iki karakter, büyük ve küçük harf, rakam ve sembol içermeli. Tüm hesaplar için aynı şifreyi kullanmayın.\n\n2. İki adımlı doğrulamayı açın. Böylece giriş için şifrenin yanında telefonunuza gelen bir kod da gerekir. Biri şifrenizi öğrense bile hesabınıza giremez.\n\n3. Şüpheli mesajlara dikkat edin. Bankanız sizden asla e-posta ya da mesajla şifre veya PIN istemez. Bir mesaj gerçek olamayacak kadar iyi geliyorsa (“Yeni bir telefon kazandınız!”), muhtemelen dolandırıcılıktır. Kaynağını bilmediğiniz bağlantılara tıklamayın.\n\n4. Kişisel verilerinizi koruyun. Sosyal ağlarda fotoğraf ve bilgi paylaşmadan önce bunları kimlerin görebileceğini düşünün. Gizlilik ayarlarını kontrol edin.\n\n5. Cihazlarınızı düzenli olarak güncelleyin. Güncellemeler çoğu zaman güvenlik açıklarını kapatır.\n\nUnutmayın: internette kimse tam güvenliği garanti edemez ama dikkat ve sağduyuyla sorunların çoğundan kaçınabilirsiniz.',
      [
        q('main_idea', 'What is the purpose of the text? // Was ist der Zweck des Textes? // Metnin amacı ne?', ['to give advice on online safety // Tipps zur Online-Sicherheit geben // çevrim içi güvenlik konusunda öneri vermek', 'to sell a new phone // ein neues Handy verkaufen // yeni bir telefon satmak', 'to explain how to build an app // erklären, wie man eine App baut // uygulama yapmayı anlatmak'], 0),
        q('specific_information', 'What will a bank never ask you by email? // Wonach fragt eine Bank nie per Mail? // Banka e-postayla asla ne sormaz?', ['your password or PIN // Passwort oder PIN // şifre veya PIN', 'your address // die Adresse // adres', 'your opinion // die Meinung // görüş'], 0),
        q('true_false', 'According to the text, you should use one strong password for all accounts. // Man soll ein starkes Passwort für alle Konten benutzen. // Metne göre tüm hesaplar için tek bir güçlü şifre kullanılmalı.', TF, 1),
        q('contextual_vocabulary', '“sigurnosni propusti” are … // „sigurnosni propusti“ sind … // “sigurnosni propusti” …', ['security holes // Sicherheitslücken // güvenlik açıkları', 'security guards // Sicherheitsleute // güvenlik görevlileri', 'passwords // Passwörter // şifreler'], 0),
      ],
      [['znak', 'character (symbol) // das Zeichen // karakter'], ['saznati', 'to find out // herausfinden // öğrenmek'], ['previše dobro da bi bilo istinito', 'too good to be true // zu schön, um wahr zu sein // gerçek olamayacak kadar iyi'], ['propust', 'gap|hole|omission // die Lücke // açık|eksik'], ['zdrav razum', 'common sense // gesunder Menschenverstand // sağduyu']]),
    x: [
      C('scenario_decision', 'You get a message: “Your bank account is blocked. Click here and enter your PIN.” What do you do? // Du bekommst eine Nachricht: „Ihr Konto ist gesperrt. Klicken Sie hier und geben Sie Ihre PIN ein.“ // Bir mesaj alıyorsunuz: “Banka hesabınız bloke edildi. Buraya tıklayıp PIN’inizi girin.”', ['Ne kliknem, nego nazovem banku na broj s njihove službene stranice.', 'Odmah kliknem i upišem PIN.', 'Pošaljem poruku prijateljima da i oni kliknu.'], 0),
      I('complete_sentence', 'Complete from the text: “Ne klikajte na linkove ___ izvor ne poznajete.” // Ergänze aus dem Text: // Metinden tamamlayın:', 'čiji'),
    ],
  },
  5: {
    i: 'Listen to a tech podcast about screen time (fictional). // Hör einen Technik-Podcast über Bildschirmzeit (fiktiv). // Ekran süresi hakkında bir teknoloji podcast’ini dinleyin (kurgusal).',
    r: 'iskljuciti',
    v: [
      n('obavještenje na telefonu', 'n', 'obavještenja na telefonu', 'notification (on the phone) // die Benachrichtigung // bildirim'),
      n('umjetna inteligencija', 'f', null, 'artificial intelligence // die künstliche Intelligenz // yapay zekâ', { n: 'Also vještačka inteligencija. // Auch vještačka inteligencija. // Ayrıca vještačka inteligencija.' }),
    ],
    s: [
      s('Isključila sam obavještenja i sad imam više mira.', 'I turned off notifications and now I have more peace. // Ich habe die Benachrichtigungen ausgeschaltet und habe jetzt mehr Ruhe. // Bildirimleri kapattım, şimdi daha huzurluyum.', 'obavještenja', { alt: ['Isključio sam obavještenja i sad imam više mira.'] }),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What experiment did the host do? // Welches Experiment machte der Moderator? // Sunucu nasıl bir deney yaptı?', ['He turned off all notifications for a week. // Er schaltete eine Woche alle Benachrichtigungen aus. // Bir hafta boyunca tüm bildirimleri kapattı.', 'He didn’t use the internet for a month. // Er nutzte einen Monat kein Internet. // Bir ay internet kullanmadı.', 'He bought a new phone. // Er kaufte ein neues Handy. // Yeni bir telefon aldı.'], 0, { i: LISTEN, a: 'Dobro došli u još jednu epizodu Tehno podcasta. Prošle sedmice sam napravio mali eksperiment: sedam dana sam isključio sva obavještenja na telefonu. Prva dva dana sam svakih deset minuta provjeravao telefon, iz navike. A onda – mir. Više sam čitao, bolje sam spavao, a nisam propustio ništa važno. Ono što me najviše iznenadilo je koliko sam vremena ranije gubio. (Podcast je izmišljen.)' }),
      C('listen_select', 'What happened on the first two days? // Was passierte an den ersten zwei Tagen? // İlk iki gün ne oldu?', ['He checked his phone every ten minutes out of habit. // Er schaute aus Gewohnheit alle zehn Minuten aufs Handy. // Alışkanlıktan her on dakikada bir telefonuna baktı.', 'He slept all day. // Er schlief den ganzen Tag. // Bütün gün uyudu.', 'He missed an important call. // Er verpasste einen wichtigen Anruf. // Önemli bir aramayı kaçırdı.'], 0, { i: LISTEN, a: 'Prva dva dana sam svakih deset minuta provjeravao telefon, iz navike.' }),
      Z('listen_complete', 'Više sam ___, bolje sam spavao, a nisam ___ ništa važno.', ['čitao', 'propustio'], 'I read more, slept better, and didn’t miss anything important. // Ich las mehr, schlief besser und verpasste nichts Wichtiges. // Daha çok okudum, daha iyi uyudum ve önemli hiçbir şeyi kaçırmadım.', { i: LISTEN, a: 'Više sam čitao, bolje sam spavao, a nisam propustio ništa važno.' }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Duyduğunuzu yazın.', 'Ono što me najviše iznenadilo je koliko sam vremena ranije gubio.', { a: 'Ono što me najviše iznenadilo je koliko sam vremena ranije gubio.' }),
    ],
  },
  6: {
    i: 'With what? The instrumental of means and other uses. // Womit? Instrumental des Mittels und weitere Verwendungen. // Ne ile? Araç hâli ve diğer kullanımları.',
    v: [
      vb('služiti se', 'služim se,služe se,služio se', 'to use|to make use of // sich bedienen|benutzen // kullanmak|yararlanmak', { n: '+ instrumental: služiti se računarom. // + Instrumental. // + araç hâli.' }),
      vb('upravljati', 'upravljam,upravljaju,upravljao', 'to control|to manage // steuern|verwalten // yönetmek|kumanda etmek', { n: '+ instrumental: upravljati dronom. // + Instrumental. // + araç hâli.' }),
      v('glasovnom komandom', 'phrase', 'by voice command // per Sprachbefehl // sesli komutla'),
    ],
    s: [
      s('Plaćam telefonom, više ne nosim novčanik.', 'I pay with my phone, I don’t carry a wallet any more. // Ich bezahle mit dem Handy, ich trage keine Geldbörse mehr. // Telefonla ödüyorum, artık cüzdan taşımıyorum.', 'telefonom'),
      s('Moja nana se odlično služi tabletom.', 'My grandma is great at using a tablet. // Meine Oma kann super mit dem Tablet umgehen. // Ninem tableti çok iyi kullanıyor.', 'tabletom'),
      s('Svjetlom u stanu mogu upravljati glasovnom komandom.', 'I can control the lights in my flat by voice command. // Das Licht in der Wohnung kann ich per Sprachbefehl steuern. // Dairedeki ışıkları sesli komutla kontrol edebiliyorum.', 'glasovnom komandom'),
      s('Navečer ne gledam u ekran, nego čitam knjigu.', 'In the evenings I don’t look at a screen, I read a book. // Abends schaue ich nicht auf den Bildschirm, sondern lese ein Buch. // Akşamları ekrana bakmıyorum, kitap okuyorum.', 'Navečer'),
    ],
    g: gn('bs-g-instrumental-advanced', 'Instrumental without a preposition for the means/tool: plaćati karticom/telefonom, pisati olovkom, ići vozom. With s/sa for company: s prijateljem. Time: nedjeljom, ljeti. Verbs: služiti se, baviti se, upravljati, koristiti se + instr. // Instrumental ohne Präposition für das Mittel: plaćati karticom; s/sa für Begleitung. Zeit: nedjeljom. Verben: služiti se, baviti se, upravljati. // Araç için edatsız araç hâli: plaćati karticom; birliktelik için s/sa. Zaman: nedjeljom. Fiiller: služiti se, baviti se, upravljati.',
      [['Fotografije šaljem mejlom, a dokumente porukom.', 'I send photos by email and documents by message. // Fotos schicke ich per Mail, Dokumente per Nachricht. // Fotoğrafları e-postayla, belgeleri mesajla gönderiyorum.']]),
    xa: 'o0 t1',
    x: [
      C('case_selection', 'Možete li platiti ___? // … // …', ['karticom', 's karticom', 'kartica'], 0, { i: FORM }),
      Z('fill_blank', 'Moj djed se još uvijek ne zna služiti ___ (pametni telefon).', ['pametnim telefonom'], 'My grandpa still can’t use a smartphone. // Mein Opa kann immer noch nicht mit einem Smartphone umgehen. // Dedem hâlâ akıllı telefon kullanmayı bilmiyor.', { i: FORM }),
      C('correct_sentence_selection', WHICH, ['Dron se upravlja daljinskim upravljačem.', 'Dronom se upravlja daljinskim upravljačem.', 'Dronom se upravlja s daljinski upravljač.'], 1),
      I('translate_sentence', 'Translate: “I write with a pen, not with a keyboard.” // Übersetze: „Ich schreibe mit dem Stift, nicht mit der Tastatur.“ // Çevirin: “Klavyeyle değil, kalemle yazıyorum.”', 'Pišem olovkom, a ne tastaturom.|Pišem olovkom, ne tastaturom.|Ja pišem olovkom, a ne tastaturom.'),
    ],
  },
  7: {
    i: 'Digital Bosnia: online services, e-banking and the digital gap (an opinion blog, fictional author). // Digitales Bosnien: Online-Dienste, E-Banking und digitale Kluft (Blog, fiktive Autorin). // Dijital Bosna: çevrim içi hizmetler, e-bankacılık ve dijital uçurum (blog, kurgusal yazar).',
    v: [
      n('digitalizacija', 'f', null, 'digitalisation // die Digitalisierung // dijitalleşme'),
      n('e-uprava', 'f', null, 'e-government // die E-Verwaltung // e-devlet'),
      n('šalter', 'm', 'šalteri', 'counter (office) // der Schalter // gişe', { id: 'salter-b1' }),
      v('na daljinu', 'phrase', 'remotely // aus der Ferne // uzaktan'),
      n('javna uprava', 'f', null, 'public administration // öffentliche Verwaltung // kamu yönetimi'),
    ],
    rd: rd('Blog: Why do I still need the counter? // Blog: Warum brauche ich noch den Schalter? // Blog: Neden hâlâ gişeye ihtiyacım var?', 'message',
      'Prošle sedmice trebao mi je jedan dokument iz općine. Mislila sam: 21. je vijek, sigurno se može naručiti online. Ipak, morala sam lično doći, čekati u redu i platiti taksu na šalteru.\n\nDa se razumijemo: nije sve loše. Račune odavno plaćam mobilnim bankarstvom, kartu za autobus kupujem aplikacijom, a s doktorom se ponekad čujem mejlom. Neke usluge javne uprave se već mogu obaviti na daljinu, a o digitalizaciji se puno govori.\n\nAli razlike su velike – između gradova, između institucija, a posebno između generacija. Moja mama se služi telefonom samo za pozive. Za nju je odlazak na šalter normalan, a ne problem. Zato mislim da, uz e-upravu, šalteri moraju ostati – ali ne kao jedina mogućnost.\n\nŠta vi mislite? Gdje vam digitalizacija najviše nedostaje? Pišite u komentarima.\n\n— Amila, blogerka (izmišljena osoba; iskustvo je primjer, a ne opis određene institucije)',
      'Last week I needed a document from the municipality. I thought: it’s the 21st century, surely it can be ordered online. But I had to come in person, wait in a queue and pay the fee at the counter.\n\nLet’s be clear: not everything is bad. I’ve been paying bills with mobile banking for a long time, I buy my bus ticket with an app, and I sometimes contact my doctor by email. Some public administration services can already be done remotely, and there’s a lot of talk about digitalisation.\n\nBut the differences are big – between cities, between institutions, and especially between generations. My mum uses her phone only for calls. For her, going to the counter is normal, not a problem. That’s why I think that, alongside e-government, counters must remain – but not as the only option.\n\nWhat do you think? Where do you miss digitalisation most? Write in the comments.\n\n— Amila, blogger (an invented person; the experience is an example, not a description of a particular institution) // Letzte Woche brauchte ich ein Dokument von der Gemeinde. Ich dachte: Es ist das 21. Jahrhundert, das kann man sicher online bestellen. Trotzdem musste ich persönlich kommen, in der Schlange warten und die Gebühr am Schalter zahlen.\n\nUm es klar zu sagen: Nicht alles ist schlecht. Rechnungen bezahle ich schon lange per Mobile Banking, die Busfahrkarte kaufe ich per App, und mit meinem Arzt schreibe ich manchmal per Mail. Manche Dienste der öffentlichen Verwaltung kann man schon aus der Ferne erledigen, und über Digitalisierung wird viel gesprochen.\n\nAber die Unterschiede sind groß – zwischen Städten, zwischen Institutionen und besonders zwischen Generationen. Meine Mama benutzt ihr Handy nur zum Telefonieren. Für sie ist der Gang zum Schalter normal, kein Problem. Deshalb finde ich, dass es neben der E-Verwaltung weiterhin Schalter geben muss – aber nicht als einzige Möglichkeit.\n\nWas meinen Sie? Wo fehlt Ihnen die Digitalisierung am meisten? Schreiben Sie in die Kommentare.\n\n— Amila, Bloggerin (erfundene Person; die Erfahrung ist ein Beispiel, keine Beschreibung einer bestimmten Institution) // Geçen hafta belediyeden bir belgeye ihtiyacım vardı. Düşündüm ki: 21. yüzyıldayız, kesin internetten istenebilir. Yine de şahsen gitmem, kuyrukta beklemem ve harcı gişede ödemem gerekti.\n\nAçık konuşalım: her şey kötü değil. Faturalarımı uzun zamandır mobil bankacılıkla ödüyorum, otobüs biletimi uygulamayla alıyorum, doktorumla da bazen e-postayla yazışıyorum. Bazı kamu hizmetleri artık uzaktan yapılabiliyor ve dijitalleşmeden çok söz ediliyor.\n\nAma farklar büyük – şehirler arasında, kurumlar arasında ve özellikle kuşaklar arasında. Annem telefonunu sadece arama için kullanıyor. Onun için gişeye gitmek sorun değil, normal. Bu yüzden e-devletin yanında gişelerin de kalması gerektiğini düşünüyorum – ama tek seçenek olarak değil.\n\nSiz ne düşünüyorsunuz? Dijitalleşmeyi en çok nerede özlüyorsunuz? Yorumlara yazın.\n\n— Amila, blog yazarı (uydurma bir kişi; deneyim belirli bir kurumu anlatmıyor, bir örnektir)',
      [
        q('main_idea', 'What is Amila’s main opinion? // Was ist Amilas Hauptmeinung? // Amila’nın ana görüşü ne?', ['Digital services are good, but counters should stay as an option. // Digitale Dienste sind gut, aber Schalter sollen bleiben. // Dijital hizmetler iyi ama gişeler bir seçenek olarak kalmalı.', 'Everything should be online only. // Alles soll nur online sein. // Her şey sadece çevrim içi olmalı.', 'The internet is dangerous. // Das Internet ist gefährlich. // İnternet tehlikeli.'], 0),
        q('specific_information', 'What does Amila already do online? // Was erledigt Amila schon online? // Amila neleri zaten çevrim içi yapıyor?', ['pays bills, buys bus tickets, emails her doctor // Rechnungen, Busfahrkarten, Mails an den Arzt // fatura ödüyor, otobüs bileti alıyor, doktora e-posta yazıyor', 'gets documents from the municipality // Dokumente von der Gemeinde // belediyeden belge alıyor', 'nothing // nichts // hiçbir şey'], 0),
        q('true_false', 'Amila’s mother uses her phone for mobile banking. // Amilas Mutter nutzt Mobile Banking. // Amila’nın annesi telefonla mobil bankacılık kullanıyor.', TF, 1),
      ],
      [['lično', 'in person // persönlich // şahsen'], ['taksa', 'fee (administrative) // die Gebühr // harç'], ['mobilno bankarstvo', 'mobile banking // das Mobile Banking // mobil bankacılık'], ['javna uprava', 'public administration // öffentliche Verwaltung // kamu yönetimi'], ['da se razumijemo', 'let’s be clear // um es klar zu sagen // açık konuşalım']]),
    x: [
      W('short_message', 'Write a comment (40–60 words) under Amila’s blog: which service would you like to use online and why? // Schreib einen Kommentar (40–60 Wörter) unter Amilas Blog. // Amila’nın blogunun altına bir yorum yazın (40–60 kelime).', 40, 60,
        'Slažem se s vama, Amila. Ja bih najviše volio da se zakazivanje termina kod doktora može obaviti aplikacijom. Sad moram zvati telefonom, a linija je uvijek zauzeta. S druge strane, moj djed se ne služi internetom, pa bi i za njega trebalo ostaviti mogućnost poziva.',
        ck('opin', 'One verbal noun (zakazivanje, plaćanje …). // Ein Verbalsubstantiv. // Bir fiilden isim.', 'One instrumental of means (aplikacijom, telefonom …). // Ein Instrumental des Mittels. // Bir araç hâli.', 'len')),
    ],
  },
  8: {
    i: 'Write instructions for an app or a device. // Schreib eine Anleitung für eine App oder ein Gerät. // Bir uygulama ya da cihaz için talimat yazın.',
    r: 'na-kraju',
    v: [
      n('korak', 'm', 'koraci', 'step // der Schritt // adım'),
      n('uputstvo', 'n', 'uputstva', 'instructions|manual // die Anleitung // talimat|kılavuz', { id: 'uputstvo-b1' }),
    ],
    s: [
      s('Prvi korak je preuzimanje aplikacije.', 'The first step is downloading the app. // Der erste Schritt ist das Herunterladen der App. // İlk adım uygulamayı indirmek.', 'korak'),
    ],
    xa: 't0 o0',
    x: [
      W('description', 'Write step-by-step instructions (80–110 words) for an older relative: how to make a video call with an app of your choice. Use the infinitive or imperative (otvoriti / otvorite), at least two verbal nouns and two instrumentals of means. // Schreib eine Schritt-für-Schritt-Anleitung (80–110 Wörter) für einen älteren Verwandten: Wie macht man einen Videoanruf? // Yaşlı bir akrabanız için adım adım talimat yazın (80–110 kelime): görüntülü arama nasıl yapılır?', 80, 110,
        'Uputstvo za video-poziv\n1. Otvorite aplikaciju jednim klikom na zelenu ikonu.\n2. Za pretraživanje kontakata dodirnite lupu gore desno i upišite ime, npr. „Anna“.\n3. Kliknite na ime, a zatim na znak kamere. Poziv počinje.\n4. Telefon držite rukom ispred lica, ne preblizu.\n5. Za uključivanje i isključivanje mikrofona koristite dugme s mikrofonom.\n6. Na kraju razgovora pritisnite crveno dugme.\nAko nešto ne radi, nazovite me običnim pozivom!',
        ck('Clear numbered steps. // Klare nummerierte Schritte. // Net numaralı adımlar.', 'Imperative or infinitive consistently. // Durchgehend Imperativ oder Infinitiv. // Tutarlı emir ya da mastar.', 'Two verbal nouns, two instrumentals. // Zwei Verbalsubstantive, zwei Instrumentale. // İki fiilden isim, iki araç hâli.', 'len'), { rubric: ['task', 'clarity', 'grammar', 'vocabulary'] }),
    ],
  },
  9: {
    i: 'Explain a technical problem clearly. // Ein technisches Problem klar erklären. // Teknik bir sorunu açıkça anlatın.',
    r: 'odjednom',
    v: [
      v('ništa ne pomaže', 'phrase', 'nothing helps // nichts hilft // hiçbir şey işe yaramıyor'),
    ],
    s: [
      s('Laptop se odjednom ugasio i ništa ne pomaže.', 'The laptop suddenly switched off and nothing helps. // Der Laptop ging plötzlich aus und nichts hilft. // Dizüstü bilgisayar birden kapandı ve hiçbir şey işe yaramıyor.', 'odjednom'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Describe a technical problem you had (1 minute): what happened, what you tried, how it ended. Use verbal nouns and instrumentals. // Beschreibe ein technisches Problem (1 Minute). // Yaşadığınız teknik bir sorunu anlatın (1 dakika).', m: 'Prošlog mjeseca mi se laptop odjednom ugasio usred pisanja važnog izvještaja. Prvo sam ga probala restartovati, ali ekran je ostao crn. Onda sam nazvala brata, koji se dobro služi računarima. On je rekao da je problem u punjaču. Kupila sam novi punjač i laptop je opet radio. Srećom, izvještaj je bio sačuvan u oblaku.' }),
      P('answer_spoken_question', { q: 'Koju aplikaciju najčešće koristiš i zašto?', m: 'Najčešće koristim aplikaciju za poruke, jer se tako svaki dan čujem s porodicom.' }),
    ],
  },
  10: {
    i: 'Review: technology vocabulary, verbal nouns, instrumental. // Wiederholung: Technik, Verbalsubstantive, Instrumental. // Tekrar: teknoloji, fiilden isimler, araç hâli.',
    r: '*', xm: 6,
    s: [
      s('Plaćanje telefonom je praktično, ali čuvanje lozinki na papiru nije sigurno.', 'Paying by phone is practical, but keeping passwords on paper isn’t safe. // Bezahlen mit dem Handy ist praktisch, aber Passwörter auf Papier aufzubewahren ist nicht sicher. // Telefonla ödeme pratik ama şifreleri kâğıtta saklamak güvenli değil.', 'Plaćanje telefonom'),
    ],
    xa: 't0 d0',
    x: [
      C('case_selection', 'Djeca se danas igraju ___ umjesto loptom. // … // …', ['tabletima', 's tabletima', 'tableti'], 0, { i: FORM }),
      Z('affix_exercise', 'Preuzima___ aplikacije traje dvije minute.', ['nje :: nje,ti,o'], 'Downloading the app takes two minutes. // Das Herunterladen der App dauert zwei Minuten. // Uygulamayı indirmek iki dakika sürüyor.'),
      C('listen_select', 'What problem does Emir have? // Welches Problem hat Emir? // Emir’in sorunu ne?', ['His phone memory is full. // Sein Handyspeicher ist voll. // Telefonunun hafızası dolu.', 'He forgot his password. // Er hat sein Passwort vergessen. // Şifresini unuttu.', 'His screen is broken. // Sein Bildschirm ist kaputt. // Ekranı kırık.'], 0, { i: LISTEN, a: 'Ne mogu više slikati ništa, telefon kaže da je memorija puna. Moram obrisati stare videe ili ih prebaciti u oblak.' }),
      C('appropriate_response', '„Ne mogu se prijaviti, kaže da je lozinka pogrešna.“ – Best answer: // Beste Antwort: // En iyi cevap:', ['Probaj resetovati lozinku klikom na „Zaboravljena lozinka“.', 'Kupi novi laptop.', 'Obriši sve datoteke.'], 0),
      R('interactive_conversation', 'Help your neighbour, gospodin Kovačević, install a messaging app on his phone. // Hilf deinem Nachbarn, eine Messenger-App zu installieren. // Komşunuza telefonuna mesajlaşma uygulaması yüklemesinde yardım edin.', [
        ['G. Kovačević', 'Sin mi kaže da instaliram tu aplikaciju za poruke, ali ne znam odakle da počnem.', 'My son tells me to install this messaging app, but I don’t know where to start. // Mein Sohn sagt, ich soll diese Messenger-App installieren, aber ich weiß nicht, wo ich anfangen soll. // Oğlum bu mesajlaşma uygulamasını yüklememi söylüyor ama nereden başlayacağımı bilmiyorum.'],
        ['Ti', '…', true],
        ['G. Kovačević', 'Dobro, otvorio sam. Sad traži neki kod?', 'OK, I’ve opened it. Now it’s asking for some code? // Gut, offen. Jetzt will es einen Code? // Tamam, açtım. Şimdi bir kod mu istiyor?'],
        ['Ti', '…', true],
        ['G. Kovačević', 'Eto, radi! Kako da pošaljem sliku sinu?', 'There, it works! How do I send a photo to my son? // Es funktioniert! Wie schicke ich meinem Sohn ein Foto? // İşte çalışıyor! Oğluma nasıl fotoğraf gönderirim?'],
        ['Ti', '…', true],
      ]),
    ],
  },
};
