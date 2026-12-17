const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  1: {
    i: 'Courses and certificates. // Kurslar ve sertifikalar. // Kursevi i certifikati.',
    v: [
      n('Weiterbildung', 'f', 'die Weiterbildungen', 'further training // mesleki gelişim eğitimi // dodatno usavršavanje'),
      n('Zertifikat', 'n', 'die Zertifikate', 'certificate // sertifika // certifikat'),
      n('Abschluss', 'm', 'die Abschlüsse', 'degree|qualification // diploma, mezuniyet // diploma|završetak'),
      n('Volkshochschule', 'f', 'die Volkshochschulen', 'adult education centre // halk eğitim merkezi // narodni univerzitet'),
      n('Teilnahmebestätigung', 'f', 'die Teilnahmebestätigungen', 'certificate of attendance // katılım belgesi // potvrda o učešću'),
      n('Fernkurs', 'm', 'die Fernkurse', 'distance learning course // uzaktan eğitim kursu // kurs na daljinu'),
      n('Umschulung', 'f', 'die Umschulungen', 'retraining // meslek değiştirme eğitimi // prekvalifikacija'),
      vb('sich anmelden', 'meldet sich an|meldete sich an|hat sich angemeldet', 'to register|to sign up // kaydolmak // prijaviti se'),
      n('Gebühr', 'f', 'die Gebühren', 'fee // ücret // naknada'),
    ],
    r: 'kurs pruefung lernen',
    s: [
      s('Nach dem Kurs bekommen Sie ein Zertifikat.', 'After the course you\'ll receive a certificate. // Kurstan sonra bir sertifika alacaksınız. // Nakon kursa dobit ćete certifikat.', 'Zertifikat'),
      s('Die Agentur für Arbeit hat meine Umschulung zur Erzieherin bezahlt.', 'The employment agency paid for my retraining as a nursery teacher. // İş ajansı benim çocuk eğitmenliği eğitimimi ödedi. // Zavod za zapošljavanje platio je moju prekvalifikaciju za odgajateljicu.', 'Umschulung'),
      s('Wie hoch ist die Kursgebühr?', 'How much is the course fee? // Kurs ücreti ne kadar? // Kolika je naknada za kurs?', 'Kursgebühr'),
    ],
    x: [
      M('word_matching', [['die Weiterbildung', 'further training // mesleki gelişim // usavršavanje'], ['das Zertifikat', 'certificate // sertifika // certifikat'], ['die Umschulung', 'retraining // meslek değiştirme eğitimi // prekvalifikacija'], ['die Gebühr', 'fee // ücret // naknada']]),
      C('vocabulary_in_context', 'Ich arbeite Vollzeit und lerne deshalb mit einem ___ – online und von zu Hause.', ['Fernkurs', 'Abschluss', 'Zertifikat'], 0),
      K('word_categorization', [['Kursarten', ['Fernkurs', 'Abendkurs', 'Intensivkurs']], ['Dokumente', ['Zertifikat', 'Teilnahmebestätigung', 'Zeugnis']]]),
    ],
  },
  2: {
    i: 'Tips for learning vocabulary. // Kelime öğrenme ipuçları. // Savjeti za učenje riječi.',
    g: ['de-g-nominalized-infinitives', 'The text uses nominalized infinitives: das Lernen, beim Wiederholen, zum Üben, das Vergessen. They are neuter and written with a capital letter. // Metin isimleşmiş mastarlar kullanıyor: das Lernen, beim Wiederholen, zum Üben, das Vergessen. Nötrdürler ve büyük harfle yazılırlar. // Tekst koristi poimeničene infinitive: das Lernen, beim Wiederholen, zum Üben, das Vergessen. Srednjeg su roda i pišu se velikim slovom.',
      [['Beim Wiederholen hilft eine App.', 'An app helps with revising. // Tekrar ederken bir uygulama yardımcı oluyor. // Pri ponavljanju pomaže aplikacija.']]],
    v: [n('Karteikarte', 'f', 'die Karteikarten', 'index card|flashcard // fiş kartı // kartica'), n('Gedächtnis', 'n', 'die Gedächtnisse', 'memory // hafıza // pamćenje')],
    r: 'lernen wiederholen vokabel',
    rd: rd('Tipps zum Vokabellernen', 'article', `
Wer eine Sprache lernt, kennt das Problem: Heute gelernt, morgen vergessen. Das Vergessen ist ganz normal – unser Gedächtnis sortiert alles aus, was wir nicht brauchen. Mit diesen Tipps bleiben neue Wörter länger im Kopf.

Erstens: Lernen Sie Wörter nie allein, sondern im Zusammenhang. Statt „der Termin" schreiben Sie „einen Termin beim Arzt vereinbaren". Beim Lesen und Hören merken Sie sich ganze Sätze viel besser.

Zweitens: Wiederholen Sie regelmäßig. Das beste Werkzeug dafür sind Karteikarten oder eine App, die die Wörter in immer größeren Abständen zeigt – nach einem Tag, nach drei Tagen, nach einer Woche. Zum Wiederholen reichen oft zehn Minuten am Tag.

Drittens: Nutzen Sie alle Sinne. Sprechen Sie die Wörter laut aus, schreiben Sie sie mit der Hand, verbinden Sie sie mit Bildern. Viele Menschen lernen beim Gehen besser als am Schreibtisch.

Viertens: Kleben Sie Zettel an Dinge in Ihrer Wohnung – „der Kühlschrank", „das Fensterbrett". Beim Kochen oder Zähneputzen lernen Sie dann ganz nebenbei.

Und zum Schluss: Haben Sie Geduld. Das Lernen einer Sprache ist ein Marathon, kein Sprint.`,
      [['der Zusammenhang', 'context // bağlam // kontekst'], ['das Werkzeug', 'tool // araç // alat'], ['der Abstand', 'interval|distance // aralık|mesafe // razmak'], ['der Sinn', 'sense // duyu // čulo'], ['nebenbei', 'on the side // bu arada, yan yana // usput']],
      [
        q('main_idea', 'Worum geht es in dem Text?', ['wie man Vokabeln besser behalten kann', 'warum man Sprachen schnell vergisst', 'wie man eine App programmiert'], 0),
        q('specific_information', 'Wie viel Zeit reicht laut Text oft zum Wiederholen?', ['zehn Minuten am Tag', 'eine Stunde am Tag', 'einmal pro Woche'], 0),
        TF('Man soll Wörter allein ohne Zusammenhang lernen.', false),
        q('mc_comprehension', 'Was bedeutet „Das Lernen einer Sprache ist ein Marathon, kein Sprint"?', ['Man braucht viel Zeit und Ausdauer.', 'Man soll beim Lernen laufen.', 'Man lernt schnell.'], 0),
      ]),
    x: [
      M('match_headings', [['Tipp 1', 'Wörter im Kontext lernen'], ['Tipp 2', 'Regelmäßig wiederholen'], ['Tipp 3', 'Mit allen Sinnen lernen'], ['Tipp 4', 'Zettel in der Wohnung']]),
      W('open_question', 'Which tip do you already use, and which will you try? Why? (50–70 words) // Hangi ipucunu zaten kullanıyorsunuz, hangisini deneyeceksiniz? Neden? (50–70 sözcük) // Koji savjet već koristite, a koji ćete isprobati? Zašto? (50–70 riječi)', 50, 70, ['grammar', 'task'],
        'Ich lerne schon mit einer App, die die Wörter regelmäßig wiederholt. Das klappt gut. Ausprobieren möchte ich die Zettel in der Wohnung. Beim Kochen habe ich Zeit, und so lerne ich die Wörter für die Küche ganz nebenbei. Außerdem will ich mehr Wörter im Zusammenhang lernen, weil ich beim Sprechen oft die passenden Verben vergesse.', []),
    ],
  },
  3: {
    i: 'Nominalized infinitives: das Lernen, beim Lesen, zum Üben. // İsimleşmiş mastarlar: das Lernen, beim Lesen, zum Üben. // Poimeničeni infinitivi: das Lernen, beim Lesen, zum Üben.',
    g: ['de-g-nominalized-infinitives', 'Any infinitive can become a neuter noun: lernen → das Lernen. Typical uses: beim + infinitive (while doing): Beim Kochen höre ich Podcasts. zum + infinitive (for doing): Ich brauche Ruhe zum Lernen. As subject: Das Schwimmen macht mir Spaß. With objects or adverbs they can be joined: das Vokabellernen, das Zähneputzen, beim Autofahren. // Her mastar nötr bir isim olabilir: lernen → das Lernen. Tipik kullanımlar: beim + mastar (… yaparken): Beim Kochen höre ich Podcasts. zum + mastar (… için): Ich brauche Ruhe zum Lernen. Özne olarak: Das Schwimmen macht mir Spaß. Nesneyle birleşebilir: das Vokabellernen, beim Autofahren. // Svaki infinitiv može postati imenica srednjeg roda: lernen → das Lernen. Tipična upotreba: beim + infinitiv (dok se radi): Beim Kochen höre ich Podcasts. zum + infinitiv (za): Ich brauche Ruhe zum Lernen. Kao subjekat: Das Schwimmen macht mir Spaß. Mogu se spajati: das Vokabellernen, beim Autofahren.',
      [['Beim Autofahren höre ich deutsche Hörbücher.', 'While driving I listen to German audiobooks. // Araba kullanırken Almanca sesli kitap dinliyorum. // Dok vozim, slušam njemačke audio-knjige.']]],
    r: 'lernen kochen podcast',
    s: [
      s('Beim Kochen höre ich Podcasts.', 'I listen to podcasts while cooking. // Yemek yaparken podcast dinliyorum. // Dok kuham, slušam podcaste.', 'Beim Kochen'),
      s('Das frühe Aufstehen fällt mir schwer.', 'Getting up early is hard for me. // Erken kalkmak bana zor geliyor. // Teško mi je rano ustajanje.', 'Aufstehen'),
      s('Zum Üben schreibe ich jeden Abend drei Sätze ins Tagebuch.', 'For practice I write three sentences in my diary every evening. // Pratik yapmak için her akşam günlüğüme üç cümle yazıyorum. // Za vježbu svako veče pišem tri rečenice u dnevnik.', 'Zum Üben'),
    ],
    x: [
      I('sentence_transformation', 'Schreiben Sie mit „beim": Wenn ich jogge, kann ich gut nachdenken.', ['Beim Joggen kann ich gut nachdenken.']),
      Z('multiple_blanks', '___ (Lesen) lerne ich viele neue Wörter. Für das ___ (Schreiben) brauche ich mehr Zeit. Ich habe ein Heft ___ (Notieren).', [['Beim'], ['Schreiben'], ['zum Notieren']]),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Das Schwimmen macht mir Spaß.', 'Das schwimmen macht mir Spaß.', 'Der Schwimmen macht mir Spaß.'], 0),
      I('grammar_correction', 'Korrigieren Sie: Bei dem lesen bin ich eingeschlafen.', ['Beim Lesen bin ich eingeschlafen.']),
    ],
  },
  4: {
    i: 'At the adult education centre. // Halk eğitim merkezinde. // Na narodnom univerzitetu.',
    v: [n('Einstufungstest', 'm', 'die Einstufungstests', 'placement test // seviye tespit sınavı // test za određivanje nivoa'), n('Ermäßigung', 'f', 'die Ermäßigungen', 'discount|reduction // indirim // popust')],
    r: 'volkshochschule gebuehr sich-anmelden kurs',
    d: dl('An der Volkshochschule // Halk eğitim merkezinde // Na narodnom univerzitetu', 'Hamza wants to sign up for a course at the Volkshochschule in Dortmund. // Hamza Dortmund\'daki halk eğitim merkezinde bir kursa kaydolmak istiyor. // Hamza se želi prijaviti na kurs na narodnom univerzitetu u Dortmundu.', [
      ['Hamza', 'Guten Tag, ich möchte mich für einen Deutschkurs anmelden. Ich habe gerade B1 abgeschlossen und brauche B2 für meine Arbeit.', 'Hello, I\'d like to sign up for a German course. I\'ve just finished B1 and need B2 for my job. // Merhaba, bir Almanca kursuna kaydolmak istiyorum. B1\'i yeni bitirdim ve işim için B2\'ye ihtiyacım var. // Dobar dan, htio bih se prijaviti na kurs njemačkog. Upravo sam završio B1, a za posao mi treba B2.'],
      ['Mitarbeiterin', 'Sehr gern. Haben Sie ein Zertifikat für B1?', 'Certainly. Do you have a B1 certificate? // Memnuniyetle. B1 sertifikanız var mı? // Rado. Imate li certifikat za B1?'],
      ['Hamza', 'Ja, hier ist es. Ich arbeite im Schichtdienst – gibt es auch Kurse am Wochenende?', 'Yes, here it is. I work shifts – are there also weekend courses? // Evet, işte burada. Vardiyalı çalışıyorum – hafta sonu kursları da var mı? // Da, evo ga. Radim u smjenama – ima li i kurseva vikendom?'],
      ['Mitarbeiterin', 'Ja, samstags von 9 bis 13 Uhr. Der Kurs geht über 15 Wochen und kostet 290 Euro. Wenn Sie Bürgergeld bekommen oder Schüler sind, gibt es eine Ermäßigung.', 'Yes, Saturdays from 9 am to 1 pm. The course runs for 15 weeks and costs 290 euros. If you receive citizen\'s income or are a student, there\'s a discount. // Evet, cumartesileri 9–13 arası. Kurs 15 hafta sürüyor ve 290 Euro. Vatandaşlık geliri alıyorsanız ya da öğrenciyseniz indirim var. // Da, subotom od 9 do 13 sati. Kurs traje 15 sedmica i košta 290 eura. Ako primate socijalnu pomoć ili ste učenik, postoji popust.'],
      ['Hamza', 'Und gibt es am Ende eine Prüfung?', 'And is there an exam at the end? // Sonunda bir sınav var mı? // A ima li na kraju ispit?'],
      ['Mitarbeiterin', 'Die Prüfung können Sie bei uns extra machen. Zum Vorbereiten gibt es auch einen Prüfungstrainingskurs. Ach ja, und vor dem Anmelden machen Sie bitte noch einen kurzen Einstufungstest online.', 'You can take the exam with us separately. For preparation there\'s also an exam training course. Oh yes, and before registering please do a short online placement test. // Sınava bizde ayrıca girebilirsiniz. Hazırlık için bir sınav eğitim kursu da var. Ha, bir de kayıttan önce lütfen kısa bir çevrimiçi seviye tespit sınavı yapın. // Ispit možete posebno polagati kod nas. Za pripremu postoji i kurs za pripremu ispita. A da, i prije prijave molim vas uradite kratki online test za određivanje nivoa.'],
      ['Hamza', 'Kein Problem. Vielen Dank für die Infos!', 'No problem. Thanks a lot for the information! // Sorun değil. Bilgiler için çok teşekkürler! // Nema problema. Hvala puno na informacijama!'],
    ]),
    x: [
      C('dialogue_comprehension', 'Warum möchte Hamza einen Kurs am Samstag?', ['Er arbeitet im Schichtdienst.', 'Er hat unter der Woche Urlaub.', 'Samstagskurse sind billiger.'], 0),
      C('dialogue_comprehension', 'Was muss Hamza vor der Anmeldung machen?', ['einen Einstufungstest online', 'die Prüfung', 'ein Motivationsschreiben'], 0),
      R('roleplay', 'Sign up for a course at the Volkshochschule. // Halk eğitim merkezinde bir kursa kaydolun. // Prijavite se na kurs na narodnom univerzitetu.', [
        ['Mitarbeiter', 'Guten Tag! Was kann ich für Sie tun?', 'Hello! What can I do for you? // Merhaba! Sizin için ne yapabilirim? // Dobar dan! Šta mogu učiniti za vas?'],
        LT(['Ich interessiere mich für einen Computerkurs. Gibt es Kurse am Abend?', 'Computer Kurs Abend.', 'Ich will lernen.'], 0),
        ['Mitarbeiter', 'Ja, dienstags von 18 bis 20 Uhr. Der Kurs kostet 120 Euro.', 'Yes, Tuesdays from 6 to 8 pm. The course costs 120 euros. // Evet, salıları 18–20 arası. Kurs 120 Euro. // Da, utorkom od 18 do 20 sati. Kurs košta 120 eura.'],
        LT(['Gibt es eine Ermäßigung für Arbeitsuchende?', 'Das ist zu teuer, tschüss.', 'Dienstag ist schlecht für Lernen.'], 0),
      ]),
    ],
  },
  5: {
    i: 'The Volkshochschule. // Halk eğitim merkezi (VHS). // Narodni univerzitet (VHS).',
    v: [n('Bildung', 'f', '(kein Plural)', 'education // eğitim // obrazovanje'), w('lebenslang', 'adjective', 'lifelong // ömür boyu // doživotan')],
    r: 'volkshochschule weiterbildung kurs',
    rd: rd('Die Volkshochschule', 'culture', `
Ob Spanisch, Yoga, Steuererklärung oder Töpfern – an der Volkshochschule (VHS) kann man fast alles lernen. In Deutschland gibt es rund 850 Volkshochschulen, in Österreich etwa 270. Jedes Jahr besuchen Millionen Menschen ihre Kurse.

Die Idee ist über hundert Jahre alt. Nach dem Ersten Weltkrieg sollten alle Bürgerinnen und Bürger Zugang zu Bildung bekommen – nicht nur die Reichen. Bis heute sind die Kurse deshalb relativ günstig, weil die Städte und Gemeinden sie mitfinanzieren.

Für Zugewanderte sind die Volkshochschulen besonders wichtig. Viele Integrationskurse finden dort statt, ebenso Prüfungen wie der „Deutsch-Test für Zuwanderer" oder die telc-Prüfungen. Aber die VHS ist auch ein Ort zum Kennenlernen: Im Kochkurs oder im Chor trifft man Menschen aus der Nachbarschaft.

Das Motto vieler Volkshochschulen heißt „lebenslanges Lernen". Und das nehmen manche wörtlich: Die älteste Teilnehmerin der VHS Hamburg war 2023 stolze 96 Jahre alt – sie lernte Italienisch, „für die nächste Reise".`,
      [['das Töpfern', 'pottery // çömlekçilik // grnčarstvo'], ['der Zugang', 'access // erişim // pristup'], ['die Gemeinde', 'municipality // belediye // općina'], ['wörtlich nehmen', 'to take literally // kelimesi kelimesine almak // shvatiti doslovno']],
      [
        q('specific_information', 'Wie viele Volkshochschulen gibt es in Deutschland?', ['rund 850', 'rund 270', 'rund 8 500'], 0),
        q('mc_comprehension', 'Warum sind die Kurse relativ günstig?', ['Städte und Gemeinden finanzieren sie mit.', 'Die Lehrer arbeiten ohne Geld.', 'Es gibt keine Prüfungen.'], 0),
        TF('An der VHS finden auch Integrationskurse statt.', true),
        q('main_idea', 'Was zeigt das Beispiel der 96-jährigen Teilnehmerin?', ['Man ist nie zu alt zum Lernen.', 'Italienisch ist leicht.', 'Die VHS ist nur für Senioren.'], 0),
      ]),
    c: 'In Switzerland, similar institutions are called "Volkshochschule" in some cantons, but adult courses are also offered by "Klubschule Migros", run by the supermarket chain. // İsviçre\'de bazı kantonlarda benzer kurumlar "Volkshochschule" olarak adlandırılır, ancak yetişkin kursları süpermarket zinciri tarafından işletilen "Klubschule Migros" tarafından da sunulur. // U Švicarskoj se slične ustanove u nekim kantonima zovu "Volkshochschule", ali kurseve za odrasle nudi i "Klubschule Migros", koju vodi lanac supermarketa.',
    x: [
      W('open_question', 'Which VHS course would you like to take, and why? Is there something similar in your home country? (50–70 words) // Hangi VHS kursuna katılmak isterdiniz ve neden? Memleketinizde benzer bir şey var mı? (50–70 sözcük) // Koji VHS kurs biste željeli pohađati i zašto? Postoji li nešto slično u vašoj zemlji? (50–70 riječi)', 50, 70, ['grammar', 'task'],
        'Ich würde gern einen Fotografiekurs machen, weil ich gern reise und schönere Fotos machen möchte. In der Türkei gibt es die „Halk Eğitim Merkezleri", die ganz ähnlich sind. Meine Mutter hat dort Nähen gelernt. Die Kurse sind dort sogar kostenlos.', []),
    ],
  },
  6: {
    i: 'Recognition of a foreign diploma. // Yabancı diplomanın tanınması. // Priznavanje strane diplome.',
    v: [n('Anerkennung', 'f', '(kein Plural)', 'recognition // tanınma, denklik // priznavanje'), n('Beglaubigung', 'f', 'die Beglaubigungen', 'certification|notarization // tasdik // ovjera'), n('Übersetzung', 'f', 'die Übersetzungen', 'translation // çeviri // prijevod'), w('gleichwertig', 'adjective', 'equivalent // eşdeğer // jednakovrijedan')],
    r: 'abschluss zeugnis antrag',
    d: dl('Anerkennung des Abschlusses // Diplomanın tanınması // Priznavanje diplome', 'Selma, a trained pharmacist from Tuzla, gets advice at a counselling centre. // Tuzla\'dan eczacı Selma bir danışma merkezinde bilgi alıyor. // Selma, farmaceutkinja iz Tuzle, dobija savjet u savjetovalištu.', [
      ['Beraterin', 'Frau Mujić, Sie haben in Tuzla Pharmazie studiert und möchten hier als Apothekerin arbeiten. Richtig?', 'Ms Mujić, you studied pharmacy in Tuzla and want to work as a pharmacist here. Correct? // Mujić Hanım, Tuzla\'da eczacılık okudunuz ve burada eczacı olarak çalışmak istiyorsunuz. Doğru mu? // Gospođo Mujić, studirali ste farmaciju u Tuzli i ovdje želite raditi kao farmaceutkinja. Tačno?'],
      ['Selma', 'Genau. Ich habe fünf Jahre in einer Apotheke gearbeitet. Was muss ich tun?', 'Exactly. I worked in a pharmacy for five years. What do I have to do? // Aynen. Beş yıl bir eczanede çalıştım. Ne yapmam gerekiyor? // Tačno. Pet godina sam radila u apoteci. Šta moram uraditi?'],
      ['Beraterin', 'Apothekerin ist ein reglementierter Beruf. Das heißt: Ohne offizielle Anerkennung dürfen Sie nicht arbeiten. Zuerst stellen Sie einen Antrag bei der zuständigen Behörde. Dafür brauchen Sie Ihr Diplom, das Zeugnis mit allen Fächern und Ihre Arbeitsnachweise.', 'Pharmacist is a regulated profession. That means: without official recognition you\'re not allowed to work. First you submit an application to the responsible authority. For that you need your diploma, the transcript with all subjects and your proof of employment. // Eczacılık düzenlenmiş bir meslek. Yani: Resmî denklik olmadan çalışamazsınız. Önce yetkili kuruma başvuru yaparsınız. Bunun için diplomanız, tüm dersleri gösteren not belgeniz ve iş belgeleriniz gerekli. // Farmaceut je regulisana profesija. To znači: bez službenog priznavanja ne smijete raditi. Prvo podnesete zahtjev nadležnom organu. Za to vam trebaju diploma, svjedočanstvo sa svim predmetima i dokazi o radnom iskustvu.'],
      ['Selma', 'Alles auf Deutsch?', 'All in German? // Hepsi Almanca mı? // Sve na njemačkom?'],
      ['Beraterin', 'Sie brauchen beglaubigte Übersetzungen von einem vereidigten Übersetzer. Und für die Approbation brauchen Sie außerdem Deutsch auf Niveau B2 und eine Fachsprachprüfung C1.', 'You need certified translations from a sworn translator. And for the licence you also need German at B2 level and a C1 specialist language exam. // Yeminli bir tercümandan tasdikli çeviriler gerekli. Ruhsat için ayrıca B2 seviyesinde Almanca ve C1 mesleki dil sınavı gerekiyor. // Trebaju vam ovjereni prijevodi od sudskog tumača. A za licencu vam još treba njemački na nivou B2 i stručni jezički ispit C1.'],
      ['Selma', 'Und wenn mein Studium nicht als gleichwertig anerkannt wird?', 'And if my degree isn\'t recognized as equivalent? // Peki ya eğitimim eşdeğer olarak tanınmazsa? // A ako moj studij ne bude priznat kao jednakovrijedan?'],
      ['Beraterin', 'Dann können Sie eine Kenntnisprüfung machen oder einen Anpassungslehrgang besuchen. Das dauert zwar etwas länger, aber viele schaffen es. Und für das Bezahlen der Gebühren gibt es oft Zuschüsse.', 'Then you can take a knowledge test or attend an adaptation course. It takes a bit longer, but many people manage it. And there are often grants for paying the fees. // O zaman bir bilgi sınavına girebilir ya da uyum kursuna katılabilirsiniz. Biraz daha uzun sürer ama birçok kişi başarıyor. Ücretlerin ödenmesi için de çoğu zaman destek var. // Onda možete polagati ispit znanja ili pohađati kurs prilagođavanja. To doduše traje malo duže, ali mnogi uspiju. A za plaćanje naknada često postoje subvencije.'],
    ]),
    x: [
      C('extended_listening', 'Was bedeutet „reglementierter Beruf"?', ['Man darf nur mit offizieller Anerkennung arbeiten.', 'Der Beruf ist sehr gut bezahlt.', 'Man braucht keine Prüfung.'], 0),
      C('extended_listening', 'Welches Deutschniveau braucht Selma insgesamt?', ['B2 und eine Fachsprachprüfung C1', 'nur A2', 'B1'], 0),
      K('word_categorization', [['Dokumente für den Antrag', ['Diplom', 'Zeugnis mit Fächern', 'Arbeitsnachweise']], ['Wege, wenn es nicht gleichwertig ist', ['Kenntnisprüfung', 'Anpassungslehrgang']]]),
      Z('listen_complete', 'Sie brauchen ___ Übersetzungen von einem vereidigten Übersetzer.', ['beglaubigte'], null, { audio: 'Sie brauchen beglaubigte Übersetzungen von einem vereidigten Übersetzer.' }),
    ],
  },
  7: {
    i: 'Nominal style: zum Lernen vs. um zu lernen. // İsim üslubu: zum Lernen ve um zu lernen. // Nominalni stil: zum Lernen i um zu lernen.',
    g: ['de-g-nominalized-infinitives', 'Many verbal expressions can be made shorter with zum + nominalized infinitive: Ich brauche Ruhe, um zu lernen → Ich brauche Ruhe zum Lernen. Das Wasser ist nicht geeignet, um es zu trinken → nicht zum Trinken geeignet. The nominal style is typical for written, official and technical texts: Zum Ausfüllen des Formulars benötigen Sie … Note: an object becomes a genitive or a compound: zum Ausfüllen des Formulars / zum Formularausfüllen. // Birçok fiil ifadesi zum + isimleşmiş mastarla kısaltılabilir: Ich brauche Ruhe, um zu lernen → Ich brauche Ruhe zum Lernen. İsim üslubu yazılı, resmî ve teknik metinler için tipiktir: Zum Ausfüllen des Formulars benötigen Sie … Nesne genitif ya da birleşik sözcük olur. // Mnogi glagolski izrazi mogu se skratiti sa zum + poimeničeni infinitiv: Ich brauche Ruhe, um zu lernen → Ich brauche Ruhe zum Lernen. Nominalni stil je tipičan za pisane, službene i tehničke tekstove: Zum Ausfüllen des Formulars benötigen Sie … Objekat postaje genitiv ili složenica.',
      [['Zum Ausfüllen des Antrags benötigen Sie Ihre Steuernummer.', 'To fill in the application you need your tax number. // Başvuruyu doldurmak için vergi numaranıza ihtiyacınız var. // Za popunjavanje zahtjeva treba vam porezni broj.']]],
    r: 'lernen antrag ausfuellen',
    s: [
      s('Ich brauche Ruhe zum Lernen.', 'I need quiet to study. // Ders çalışmak için sessizliğe ihtiyacım var. // Treba mi mir za učenje.', 'zum Lernen'),
      s('Dieses Wasser ist nicht zum Trinken geeignet.', 'This water is not suitable for drinking. // Bu su içmeye uygun değil. // Ova voda nije pogodna za piće.', 'zum Trinken'),
      s('Zum Ausfüllen des Formulars brauchen Sie etwa zehn Minuten.', 'You need about ten minutes to fill in the form. // Formu doldurmak için yaklaşık on dakikaya ihtiyacınız var. // Za popunjavanje formulara treba vam oko deset minuta.', 'Zum Ausfüllen'),
    ],
    x: [
      I('sentence_transformation', 'Nominalstil: Ich benutze diese App, um Vokabeln zu wiederholen. → … zum …', ['Ich benutze diese App zum Wiederholen von Vokabeln.', 'Ich benutze diese App zum Vokabelwiederholen.', 'Ich benutze diese App zum Wiederholen der Vokabeln.']),
      I('sentence_transformation', 'Verbalstil: Zum Anmelden brauchen Sie einen Ausweis. → Um …', ['Um sich anzumelden, brauchen Sie einen Ausweis.']),
      K('word_categorization', [['Nominalstil', ['zum Lernen', 'beim Ausfüllen', 'nach dem Unterschreiben']], ['Verbalstil', ['um zu lernen', 'wenn Sie ausfüllen', 'nachdem Sie unterschrieben haben']]]),
      C('mc_comprehension', '„Das Formular ist zum Ausdrucken." Was bedeutet das?', ['Man soll das Formular drucken.', 'Das Formular ist schon gedruckt.', 'Man darf das Formular nicht drucken.'], 0),
    ],
  },
  8: {
    i: 'My learning biography. // Öğrenme biyografim. // Moja biografija učenja.',
    v: [n('Lernbiografie', 'f', 'die Lernbiografien', 'learning biography // öğrenme biyografisi // biografija učenja'), n('Grundschule', 'f', 'die Grundschulen', 'primary school // ilkokul // osnovna škola'), n('Ausbildung', 'f', 'die Ausbildungen', 'vocational training // meslek eğitimi // stručno obrazovanje')],
    r: 'abschluss weiterbildung zertifikat',
    x: [
      P('presentation', { q: 'Talk for 1–2 minutes about your learning biography: school, training or studies, languages, courses – and what you would like to learn next. // Öğrenme biyografiniz hakkında 1–2 dakika konuşun: okul, meslek eğitimi veya üniversite, diller, kurslar – ve sırada ne öğrenmek istediğiniz. // Govorite 1–2 minute o svojoj biografiji učenja: škola, obrazovanje ili studij, jezici, kursevi – i šta biste sljedeće željeli naučiti.', model: 'Ich bin in Kayseri in die Grundschule gegangen und habe dann ein Gymnasium besucht. Danach habe ich eine Ausbildung als Elektrikerin gemacht – in meiner Klasse war ich die einzige Frau. Englisch habe ich in der Schule gelernt, aber leider fast alles vergessen. Mit 30 bin ich nach Deutschland gekommen und habe zuerst einen Integrationskurs gemacht. Beim Arbeiten lerne ich jeden Tag neue Wörter. Als Nächstes möchte ich meinen Meister machen, damit ich später eine eigene Firma gründen kann.' }),
      P('answer_spoken_question', { q: 'Was hat Ihnen beim Deutschlernen am meisten geholfen?', model: 'Am meisten hat mir das Sprechen mit meinen Kollegen geholfen. Beim Fernsehen mit Untertiteln habe ich auch viel gelernt.' }),
      O('sentence_ordering', 'Bringen Sie die Lernbiografie in die richtige Reihenfolge.', 'Ich bin in Banja Luka zur Schule gegangen. || Danach habe ich Wirtschaft studiert. || 2019 bin ich nach Graz gezogen. || Hier habe ich zuerst einen Deutschkurs gemacht. || Jetzt mache ich eine Weiterbildung im Bereich Buchhaltung.'),
    ],
  },
  9: {
    i: 'A motivation letter for a course. // Bir kurs için motivasyon mektubu. // Motivaciono pismo za kurs.',
    g: ['de-g-nominalized-infinitives', 'Motivation letters often use nominal style: Beim Arbeiten im Krankenhaus habe ich gemerkt, … Zum Erreichen meines Ziels … Das Unterrichten macht mir große Freude. // Motivasyon mektupları sık sık isim üslubu kullanır: Beim Arbeiten im Krankenhaus habe ich gemerkt, … Zum Erreichen meines Ziels … // Motivaciona pisma često koriste nominalni stil: Beim Arbeiten im Krankenhaus habe ich gemerkt, … Zum Erreichen meines Ziels …',
      [['Beim Arbeiten mit Kindern habe ich gemerkt, wie viel Spaß mir das macht.', 'While working with children I noticed how much I enjoy it. // Çocuklarla çalışırken bundan ne kadar keyif aldığımı fark ettim. // Radeći s djecom primijetila sam koliko u tome uživam.']]],
    v: [n('Motivationsschreiben', 'n', 'die Motivationsschreiben', 'motivation letter // motivasyon mektubu // motivaciono pismo')],
    r: 'weiterbildung umschulung abschluss ausbildung',
    x: [
      W('formal_email', 'Write a motivation letter (110–140 words) for a further-training course (e.g. "Pflegehelfer/in", "Buchhaltung", "Erzieher/in"). Explain your background, why you want to do the course and your goals. Use at least two nominalized infinitives (beim …, zum …). // Bir mesleki gelişim kursu için motivasyon mektubu yazın (110–140 sözcük) (örn. "Pflegehelfer/in", "Buchhaltung", "Erzieher/in"). Geçmişinizi, kursu neden yapmak istediğinizi ve hedeflerinizi açıklayın. En az iki isimleşmiş mastar kullanın (beim …, zum …). // Napišite motivaciono pismo (110–140 riječi) za kurs usavršavanja (npr. "Pflegehelfer/in", "Buchhaltung", "Erzieher/in"). Objasnite svoje iskustvo, zašto želite kurs i svoje ciljeve. Koristite bar dva poimeničena infinitiva (beim …, zum …).', 110, 140, ['grammar', 'formality', 'structure', 'task'],
        'Bewerbung um einen Platz im Kurs „Erzieherin in Teilzeit"\n\nSehr geehrte Damen und Herren,\n\nhiermit bewerbe ich mich um einen Platz in Ihrem Kurs, der im September beginnt.\n\nIn Bosnien habe ich Pädagogik studiert und drei Jahre in einem Kindergarten in Zenica gearbeitet. Seit 2021 lebe ich in Stuttgart und arbeite als Helferin in einer Kita. Beim Arbeiten mit den Kindern merke ich jeden Tag, dass dies mein Traumberuf ist. Leider wird mein Studium hier nicht vollständig anerkannt.\n\nZum Erreichen meines Ziels möchte ich die Ausbildung zur staatlich anerkannten Erzieherin machen. Meine Deutschkenntnisse habe ich mit dem B1-Zertifikat nachgewiesen und verbessere sie beim Lesen von Fachbüchern weiter.\n\nÜber eine Einladung zu einem Gespräch würde ich mich sehr freuen.\n\nMit freundlichen Grüßen\nAmina Kovačević',
        ['subject and formal opening // konu ve resmî hitap // predmet i formalan početak', 'background // geçmiş // iskustvo', 'motivation // motivasyon // motivacija', 'goals // hedefler // ciljevi', 'two nominalized infinitives // iki isimleşmiş mastar // dva poimeničena infinitiva']),
    ],
  },
  10: {
    i: 'Review: learning and further education, nominalized infinitives. // Tekrar: öğrenme ve mesleki gelişim, isimleşmiş mastarlar. // Ponavljanje: učenje i usavršavanje, poimeničeni infinitivi.',
    r: 'weiterbildung zertifikat abschluss volkshochschule umschulung gebuehr anerkennung beglaubigung uebersetzung gleichwertig einstufungstest ermaessigung',
    x: [
      Z('multiple_blanks', '___ (Lernen) höre ich gern ruhige Musik. Ich habe einen Stift ___ (Markieren). Das ___ (Wiederholen) ist wichtig.', [['Beim'], ['zum Markieren'], ['Wiederholen']]),
      I('sentence_transformation', 'Schreiben Sie mit „beim": Während ich im Zug fahre, lese ich deutsche Zeitungen.', ['Beim Zugfahren lese ich deutsche Zeitungen.', 'Beim Fahren im Zug lese ich deutsche Zeitungen.']),
      M('definition_matching', [['die Anerkennung', 'Ein ausländischer Abschluss wird offiziell akzeptiert.'], ['die Umschulung', 'Man lernt einen neuen Beruf.'], ['der Einstufungstest', 'Er zeigt, welcher Kurs passt.'], ['die Beglaubigung', 'Ein Amt bestätigt, dass eine Kopie echt ist.']]),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Zum Ausfüllen des Antrags brauchen Sie einen Kugelschreiber.', 'Zum ausfüllen den Antrag brauchen Sie einen Kugelschreiber.', 'Zu Ausfüllen des Antrags brauchen Sie einen Kugelschreiber.'], 0),
      P('answer_spoken_question', { q: 'Welche Weiterbildung möchten Sie in den nächsten Jahren machen – und warum?', model: 'Ich möchte einen Kurs in Projektmanagement machen. Beim Arbeiten merke ich, dass mir Organisieren viel Spaß macht.' }),
    ],
  },
};
