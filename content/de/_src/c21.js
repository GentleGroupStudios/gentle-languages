const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  1: {
    i: 'Faults and breakdowns. // Arızalar ve aksaklıklar. // Kvarovi i zastoji.',
    v: [
      n('Panne', 'f', 'die Pannen', 'breakdown|mishap // arıza (araç)|aksilik // kvar|pehar'),
      n('Defekt', 'm', 'die Defekte', 'defect|fault // arıza, kusur // kvar|defekt'),
      n('Fehlermeldung', 'f', 'die Fehlermeldungen', 'error message // hata mesajı // poruka o grešci'),
      n('Störung', 'f', 'die Störungen', 'disruption|fault // arıza, kesinti // smetnja|kvar'),
      vb('ausfallen', 'fällt aus|fiel aus|ist ausgefallen', 'to fail|to be cancelled // çalışmamak|iptal olmak // otkazati|prestati raditi'),
      vb('abstürzen', 'stürzt ab|stürzte ab|ist abgestürzt', 'to crash // çökmek // srušiti se (program)'),
      w('undicht', 'adjective', 'leaking // sızdıran // propušta (vodu)'),
      vb('tropfen', 'tropft|tropfte|hat getropft', 'to drip // damlamak // kapati'),
      n('Kurzschluss', 'm', 'die Kurzschlüsse', 'short circuit // kısa devre // kratki spoj'),
      vb('beheben', 'behebt|behob|hat behoben', 'to fix|to remedy // gidermek // otkloniti'),
    ],
    r: 'kaputt reparieren stoerung',
    s: [
      s('Mein Computer stürzt ständig ab, und dann kommt eine Fehlermeldung.', 'My computer keeps crashing and then there\'s an error message. // Bilgisayarım sürekli çöküyor ve sonra bir hata mesajı çıkıyor. // Računar mi se stalno ruši i onda izađe poruka o grešci.', 'stürzt'),
      s('Der Wasserhahn in der Küche tropft seit Tagen.', 'The kitchen tap has been dripping for days. // Mutfaktaki musluk günlerdir damlıyor. // Slavina u kuhinji kaplje danima.', 'tropft'),
      s('Wegen eines Kurzschlusses ist im ganzen Haus der Strom ausgefallen.', 'Because of a short circuit the power went out in the whole building. // Kısa devre yüzünden bütün binada elektrik kesildi. // Zbog kratkog spoja nestalo je struje u cijeloj zgradi.', 'ausgefallen'),
    ],
    x: [
      K('word_categorization', [['Computer', ['abstürzen', 'Fehlermeldung', 'Virus']], ['Wohnung', ['tropfen', 'undicht', 'Kurzschluss']], ['Auto', ['Panne', 'Reifen platt', 'Motor springt nicht an']]]),
      M('word_matching', [['abstürzen', 'to crash // çökmek // srušiti se'], ['beheben', 'to fix // gidermek // otkloniti'], ['undicht', 'leaking // sızdıran // propušta'], ['die Panne', 'breakdown // arıza // kvar']]),
      C('vocabulary_in_context', 'Der Techniker konnte die Störung schnell ___.', ['beheben', 'abstürzen', 'tropfen'], 0),
    ],
  },
  2: {
    i: 'nachdem and bevor: the order of events. // nachdem ve bevor: olayların sırası. // nachdem i bevor: redoslijed događaja.',
    g: ['de-g-temporal-clauses', 'nachdem (after) shows that one action was finished before another. Tense rule: the nachdem-clause is one step further in the past – Plusquamperfekt + Präteritum/Perfekt (Nachdem ich das Update installiert hatte, stürzte der Computer ab) or Perfekt + Präsens (Nachdem ich gegessen habe, gehe ich spazieren). bevor (before) uses the same tense in both clauses: Bevor du den PC ausschaltest, speichere die Datei. // nachdem (-dikten sonra) bir eylemin diğerinden önce bittiğini gösterir. Zaman kuralı: nachdem cümlesi bir adım daha geçmiştedir – Plusquamperfekt + Präteritum/Perfekt (Nachdem ich das Update installiert hatte, stürzte der Computer ab) ya da Perfekt + Präsens. bevor (-meden önce) her iki cümlede aynı zamanı kullanır. // nachdem (nakon što) pokazuje da je jedna radnja završena prije druge. Pravilo vremena: rečenica s nachdem je korak dalje u prošlosti – pluskvamperfekt + preterit/perfekt (Nachdem ich das Update installiert hatte, stürzte der Computer ab) ili perfekt + prezent. bevor (prije nego) koristi isto vrijeme u obje rečenice.',
      [['Nachdem ich das Update installiert hatte, funktionierte der Drucker nicht mehr.', 'After I had installed the update, the printer stopped working. // Güncellemeyi yükledikten sonra yazıcı çalışmaz oldu. // Nakon što sam instalirao ažuriranje, štampač više nije radio.']]],
    r: 'update installieren',
    s: [
      s('Nachdem ich das Update installiert hatte, ist das Programm abgestürzt.', 'After I had installed the update, the program crashed. // Güncellemeyi yükledikten sonra program çöktü. // Nakon što sam instalirao ažuriranje, program se srušio.', 'Nachdem'),
      s('Bevor Sie anrufen, starten Sie den Router bitte neu.', 'Before you call, please restart the router. // Aramadan önce lütfen modemi yeniden başlatın. // Prije nego što nazovete, molim vas ponovo pokrenite ruter.', 'Bevor'),
      s('Nachdem der Techniker gegangen war, tropfte es wieder.', 'After the technician had left, it started dripping again. // Teknisyen gittikten sonra yine damlamaya başladı. // Nakon što je tehničar otišao, opet je počelo kapati.', 'gegangen war'),
    ],
    x: [
      Z('multiple_blanks', 'Nachdem ich den Computer neu gestartet ___, ___ alles wieder. Bevor ich das nächste Update ___, mache ich ein Backup.', [['hatte', ['hatte', 'habe', 'war']], ['funktionierte', ['funktionierte', 'hatte funktioniert', 'funktioniert hatte']], ['installiere', ['installiere', 'installiert hatte', 'installierte hatte']]]),
      I('sentence_transformation', 'Verbinden Sie mit nachdem: Ich habe die Fehlermeldung gelesen. Dann rief ich die Hotline an.', ['Nachdem ich die Fehlermeldung gelesen hatte, rief ich die Hotline an.', 'Nachdem ich die Fehlermeldung gelesen hatte, habe ich die Hotline angerufen.']),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Bevor ich gehe, schalte ich das Licht aus.', 'Bevor ich gegangen war, schalte ich das Licht aus.', 'Bevor gehe ich, schalte ich das Licht aus.'], 0),
      O('word_ordering', 'Before you leave the house, check the windows. // Evden çıkmadan önce pencereleri kontrol et. // Prije nego što izađeš iz kuće, provjeri prozore.', 'Bevor || du || das || Haus || verlässt || , || kontrolliere || die || Fenster'),
    ],
  },
  3: {
    i: 'Calling the IT hotline. // BT destek hattını aramak. // Pozivanje IT podrške.',
    g: ['de-g-temporal-clauses', 'When explaining a problem, temporal clauses help to tell the order: Nachdem ich … hatte, … / Seit ich …, … / Sobald ich …, … // Bir sorunu anlatırken zaman cümleleri sırayı anlatmaya yardım eder: Nachdem ich … hatte, … / Seit ich …, … / Sobald ich …, … // Pri objašnjavanju problema vremenske rečenice pomažu da se ispriča redoslijed: Nachdem ich … hatte, … / Seit ich …, … / Sobald ich …, …',
      [['Seit ich das neue Programm habe, ist der Computer sehr langsam.', 'Since I\'ve had the new program the computer has been very slow. // Yeni program olduğundan beri bilgisayar çok yavaş. // Otkako imam novi program, računar je jako spor.']]],
    v: [n('Fernwartung', 'f', '(kein Plural)', 'remote maintenance // uzaktan bakım // daljinsko održavanje'), w('langsam', 'adjective', 'slow // yavaş // spor')],
    r: 'fehlermeldung abstuerzen update hotline',
    d: dl('Bei der IT-Hotline // BT destek hattında // Na IT podršci', 'Sabina from accounting calls the company IT support. // Muhasebeden Sabina şirketin BT destek hattını arıyor. // Sabina iz računovodstva zove IT podršku firme.', [
      ['IT-Support', 'IT-Support, Lukas Brandt. Was kann ich für Sie tun?', 'IT support, Lukas Brandt. What can I do for you? // BT destek, Lukas Brandt. Sizin için ne yapabilirim? // IT podrška, Lukas Brandt. Šta mogu učiniti za vas?'],
      ['Sabina', 'Hallo, hier ist Sabina Hadžić aus der Buchhaltung. Ich habe ein Problem mit meinem Laptop. Seit ich gestern das Update installiert habe, stürzt das Buchhaltungsprogramm ständig ab.', 'Hello, this is Sabina Hadžić from accounting. I have a problem with my laptop. Since I installed the update yesterday, the accounting program keeps crashing. // Merhaba, muhasebeden Sabina Hadžić. Dizüstü bilgisayarımla ilgili bir sorunum var. Dün güncellemeyi yüklediğimden beri muhasebe programı sürekli çöküyor. // Zdravo, ovdje Sabina Hadžić iz računovodstva. Imam problem s laptopom. Otkako sam juče instalirala ažuriranje, računovodstveni program se stalno ruši.'],
      ['IT-Support', 'Okay. Wann genau stürzt es ab?', 'Okay. When exactly does it crash? // Tamam. Tam olarak ne zaman çöküyor? // U redu. Kada se tačno ruši?'],
      ['Sabina', 'Immer, sobald ich eine Rechnung drucken will. Dann kommt eine Fehlermeldung: „Fehler 0x80" oder so ähnlich.', 'Always as soon as I want to print an invoice. Then there\'s an error message: "Error 0x80" or something like that. // Her zaman bir fatura yazdırmak istediğim anda. Sonra bir hata mesajı çıkıyor: "Fehler 0x80" ya da buna benzer bir şey. // Uvijek čim želim odštampati fakturu. Onda izađe poruka o grešci: "Fehler 0x80" ili tako nešto.'],
      ['IT-Support', 'Haben Sie den Laptop neu gestartet, nachdem das Update fertig war?', 'Did you restart the laptop after the update had finished? // Güncelleme bittikten sonra bilgisayarı yeniden başlattınız mı? // Jeste li ponovo pokrenuli laptop nakon što je ažuriranje završeno?'],
      ['Sabina', 'Hm … nein, ich glaube nicht. Ich habe ihn einfach zugeklappt.', 'Hm … no, I don\'t think so. I just closed the lid. // Hm… hayır, sanmıyorum. Sadece kapağını kapattım. // Hm … ne, mislim da nisam. Samo sam ga zatvorila.'],
      ['IT-Support', 'Dann machen wir das jetzt zuerst. Bevor Sie neu starten, speichern Sie bitte alle offenen Dateien. Wenn es danach immer noch nicht geht, verbinde ich mich per Fernwartung mit Ihrem Laptop.', 'Then let\'s do that first. Before you restart, please save all open files. If it still doesn\'t work after that, I\'ll connect to your laptop by remote maintenance. // O zaman önce bunu yapalım. Yeniden başlatmadan önce lütfen açık dosyaları kaydedin. Sonrasında hâlâ çalışmazsa bilgisayarınıza uzaktan bağlanırım. // Onda to prvo uradimo. Prije nego što ponovo pokrenete, molim vas sačuvajte sve otvorene datoteke. Ako ni poslije ne bude radilo, povezat ću se na vaš laptop daljinski.'],
      ['Sabina', 'Alles klar. Ich rufe zurück, sobald der Laptop wieder an ist.', 'All right. I\'ll call back as soon as the laptop is on again. // Tamam. Bilgisayar tekrar açılır açılmaz geri ararım. // U redu. Nazvat ću čim se laptop ponovo uključi.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Wann stürzt das Programm ab?', ['sobald Sabina eine Rechnung drucken will', 'jeden Morgen um neun', 'wenn Sabina E-Mails schreibt'], 0),
      C('dialogue_comprehension', 'Was hat Sabina nach dem Update nicht gemacht?', ['den Laptop neu gestartet', 'die Dateien gespeichert', 'die Hotline angerufen'], 0),
      R('guided_conversation', 'Explain a computer problem to IT support. // BT desteğine bir bilgisayar sorununu anlatın. // Objasnite IT podršci problem s računarom.', [
        ['IT-Support', 'Was ist das Problem?', 'What\'s the problem? // Sorun ne? // U čemu je problem?'],
        LT(['Seit ich das neue Programm installiert habe, ist mein Computer sehr langsam.', 'Computer langsam seit Programm.', 'Keine Ahnung, er geht einfach nicht.'], 0),
        ['IT-Support', 'Was haben Sie schon versucht?', 'What have you already tried? // Neyi denediniz? // Šta ste već pokušali?'],
        LT(['Nachdem ich ihn neu gestartet hatte, war es kurz besser, aber jetzt ist er wieder langsam.', 'Ich habe neu gestartet gehabt.', 'Nichts. Sie sind doch der Experte.'], 0),
      ]),
    ],
  },
  4: {
    i: 'während, seit, bis, sobald: more temporal clauses. // während, seit, bis, sobald: diğer zaman cümleleri. // während, seit, bis, sobald: druge vremenske rečenice.',
    g: ['de-g-temporal-clauses', 'während (while) – two actions at the same time: Während ich telefonierte, kochte das Wasser über. seit/seitdem (since) – from a point in the past until now, usually with present tense: Seit ich umgezogen bin, habe ich keinen Internetanschluss. bis (until) – end point: Warten Sie, bis die Lampe grün leuchtet. sobald (as soon as) – immediately after: Sobald der Techniker da ist, rufe ich dich an. All are subordinating conjunctions: verb at the end. // während (-iken) – aynı anda iki eylem. seit/seitdem (-den beri) – geçmişten şimdiye, genellikle şimdiki zamanla: Seit ich umgezogen bin, habe ich keinen Internetanschluss. bis (-e kadar) – bitiş noktası. sobald (-ır -ırmaz) – hemen sonra. Hepsi yan cümle bağlacıdır: fiil sonda. // während (dok) – dvije radnje istovremeno. seit/seitdem (otkako) – od tačke u prošlosti do sada, obično s prezentom: Seit ich umgezogen bin, habe ich keinen Internetanschluss. bis (dok ne) – krajnja tačka. sobald (čim) – odmah poslije. Svi su zavisni veznici: glagol na kraju.',
      [['Sobald der Techniker da ist, rufe ich dich an.', 'As soon as the technician is here, I\'ll call you. // Teknisyen gelir gelmez seni ararım. // Čim tehničar dođe, nazvat ću te.']]],
    v: [n('Anschluss', 'm', 'die Anschlüsse', 'connection // bağlantı // priključak')],
    r: 'umziehen techniker',
    s: [
      s('Seit ich umgezogen bin, habe ich kein Internet.', 'Since I moved I haven\'t had internet. // Taşındığımdan beri internetim yok. // Otkako sam se preselio, nemam interneta.', 'Seit'),
      s('Während ich telefoniert habe, ist das Wasser übergekocht.', 'While I was on the phone, the water boiled over. // Ben telefonda konuşurken su taştı. // Dok sam telefonirao, voda je iskipjela.', 'Während'),
      s('Bitte warten Sie, bis die Lampe grün leuchtet.', 'Please wait until the light is green. // Lütfen ışık yeşil yanana kadar bekleyin. // Molim vas sačekajte dok lampica ne zasvijetli zeleno.', 'bis'),
    ],
    x: [
      Z('multiple_blanks', '___ ich in der neuen Wohnung wohne, funktioniert die Heizung nicht. Ich warte, ___ der Hausmeister kommt. ___ er da ist, zeige ich ihm alles. ___ er arbeitet, mache ich Kaffee.', [['Seit', ['Seit', 'Bis', 'Während']], ['bis', ['bis', 'seit', 'während']], ['Sobald', ['Sobald', 'Seit', 'Bis']], ['Während', ['Während', 'Bis', 'Seit']]]),
      M('word_matching', [['während', 'gleichzeitig'], ['seit', 'von einem Punkt in der Vergangenheit bis jetzt'], ['bis', 'Endpunkt'], ['sobald', 'sofort danach']]),
      I('sentence_transformation', 'Verbinden Sie mit sobald: Die Ersatzteile kommen. Wir reparieren das Gerät.', ['Sobald die Ersatzteile kommen, reparieren wir das Gerät.', 'Wir reparieren das Gerät, sobald die Ersatzteile kommen.']),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Seit wir das neue Auto haben, fahren wir mehr.', 'Seit wir das neue Auto hatten gehabt, fahren wir mehr.', 'Seit haben wir das neue Auto, fahren wir mehr.'], 0),
    ],
  },
  5: {
    i: 'A damage report for insurance. // Sigorta için hasar bildirimi. // Prijava štete osiguranju.',
    g: ['de-g-temporal-clauses', 'Damage reports describe the order of events precisely: Als ich nach Hause kam, … Nachdem ich den Haupthahn zugedreht hatte, … Bis der Notdienst kam, … // Hasar bildirimleri olayların sırasını kesin olarak anlatır: Als ich nach Hause kam, … Nachdem ich den Haupthahn zugedreht hatte, … // Prijave štete precizno opisuju redoslijed: Als ich nach Hause kam, … Nachdem ich den Haupthahn zugedreht hatte, …',
      [['Bis der Notdienst kam, hatten wir das Wasser schon aufgewischt.', 'By the time the emergency service came we had already mopped up the water. // Acil servis gelene kadar suyu çoktan silmiştik. // Dok je hitna služba stigla, već smo pobrisali vodu.']]],
    v: [n('Schadensmeldung', 'f', 'die Schadensmeldungen', 'damage report|claim // hasar bildirimi // prijava štete'), n('Versicherung', 'f', 'die Versicherungen', 'insurance // sigorta // osiguranje'), n('Haupthahn', 'm', 'die Haupthähne', 'main water valve // ana vana // glavni ventil')],
    r: 'undicht tropfen nachbar',
    rd: rd('Die Schadensmeldung', 'professional', `
Hausratversicherung „Sicher Wohnen" – Schadensmeldung

Versicherungsnehmer: Mirsad Kovačević, Lindenstraße 14, 70173 Stuttgart
Vertragsnummer: HR-2287-445
Schadentag: 14. März

Beschreibung des Schadens:
Am 14. März war ich von 8 bis 17 Uhr bei der Arbeit. Als ich nach Hause kam, stand in der Küche etwa zwei Zentimeter hoch Wasser. Ich sah sofort, dass der Schlauch der Spülmaschine undicht war und Wasser herauslief.

Nachdem ich den Haupthahn zugedreht hatte, rief ich den Notdienst des Vermieters an. Während ich auf den Handwerker wartete, versuchte ich mit meiner Frau, das Wasser mit Handtüchern aufzuwischen. Bis der Handwerker um 19 Uhr kam, hatten wir das meiste Wasser entfernt.

Beschädigt sind: der Küchenboden (Laminat, ca. 12 m²), ein Küchenschrank (unten), ein Teppich sowie mehrere Kartons mit Büchern, die auf dem Boden standen. Außerdem ist Wasser in die Wohnung darunter gelaufen. Die Nachbarin, Frau Lehmann, hat einen Fleck an der Decke.

Fotos des Schadens und die Rechnung des Handwerkers lege ich bei. Seit dem Schaden können wir die Küche nur eingeschränkt benutzen. Sobald der Gutachter einen Termin vorschlägt, bin ich jederzeit erreichbar: 0176 2238 914.

Stuttgart, 16. März
Mirsad Kovačević`,
      [['die Hausratversicherung', 'home contents insurance // ev eşyası sigortası // osiguranje kućanstva'], ['der Schlauch', 'hose // hortum // crijevo'], ['aufwischen', 'to mop up // silmek // pobrisati'], ['eingeschränkt', 'limited // kısıtlı // ograničeno'], ['der Gutachter', 'assessor // eksper // procjenitelj']],
      [
        q('specific_information', 'Was war die Ursache des Wasserschadens?', ['Der Schlauch der Spülmaschine war undicht.', 'Ein Fenster war offen.', 'Die Waschmaschine war kaputt.'], 0),
        q('mc_comprehension', 'Was hat Herr Kovačević zuerst gemacht?', ['den Haupthahn zugedreht', 'die Versicherung angerufen', 'die Nachbarin informiert'], 0),
        TF('Auch die Wohnung der Nachbarin wurde beschädigt.', true),
        q('specific_information', 'Wann kam der Handwerker?', ['um 19 Uhr', 'um 17 Uhr', 'am nächsten Morgen'], 0),
      ]),
    x: [
      O('sentence_ordering', 'Bringen Sie die Ereignisse in die richtige Reihenfolge.', 'Herr Kovačević kam von der Arbeit nach Hause. || Er sah das Wasser in der Küche. || Er drehte den Haupthahn zu. || Er rief den Notdienst an. || Der Handwerker kam um 19 Uhr.'),
      Z('multiple_blanks', '___ ich nach Hause kam, stand Wasser in der Küche. ___ ich den Haupthahn zugedreht hatte, rief ich an. ___ ich wartete, wischte ich auf.', [['Als', ['Als', 'Wenn', 'Bis']], ['Nachdem', ['Nachdem', 'Bevor', 'Seit']], ['Während', ['Während', 'Bis', 'Sobald']]]),
    ],
  },
  6: {
    i: 'A misunderstanding on the phone. // Telefonda bir yanlış anlama. // Nesporazum telefonom.',
    v: [n('Missverständnis', 'n', 'die Missverständnisse', 'misunderstanding // yanlış anlama // nesporazum'), w('Wie bitte?', 'phrase', 'Pardon? // Efendim? // Molim?', { id: 'wie-bitte' })],
    r: 'termin handwerker',
    d: dl('Ein Missverständnis // Bir yanlış anlama // Nesporazum', 'Ayşe calls a plumbing company about an appointment. // Ayşe bir randevu için tesisatçı firmasını arıyor. // Ayşe zove vodoinstalatersku firmu zbog termina.', [
      ['Ayşe', 'Guten Tag, Ayşe Korkmaz. Ihr Monteur sollte heute um zehn kommen, aber es ist schon zwölf, und niemand ist da.', 'Good afternoon, Ayşe Korkmaz. Your fitter was supposed to come at ten today, but it\'s already twelve and nobody is here. // İyi günler, Ayşe Korkmaz. Tesisatçınızın bugün saat onda gelmesi gerekiyordu ama saat on iki oldu ve kimse yok. // Dobar dan, Ayşe Korkmaz. Vaš monter je trebao doći danas u deset, a već je dvanaest i nikoga nema.'],
      ['Firma', 'Moment, ich schaue nach … Korkmaz … Hier steht: Dienstag, zehn Uhr.', 'One moment, I\'ll check … Korkmaz … It says here: Tuesday, ten o\'clock. // Bir dakika, bakıyorum… Korkmaz… Burada salı, saat on yazıyor. // Trenutak, da pogledam … Korkmaz … Ovdje piše: utorak, deset sati.'],
      ['Ayşe', 'Wie bitte? Ich habe ausdrücklich Donnerstag gesagt! Am Dienstag war ich gar nicht zu Hause.', 'Pardon? I specifically said Thursday! I wasn\'t even at home on Tuesday. // Efendim? Açıkça perşembe dedim! Salı günü evde bile değildim. // Molim? Izričito sam rekla četvrtak! U utorak uopšte nisam bila kod kuće.'],
      ['Firma', 'Oh. Dann hat der Kollege Dienstag und Donnerstag verwechselt. Am Telefon klingt das manchmal ähnlich. Unser Monteur war am Dienstag bei Ihnen und hat niemanden angetroffen.', 'Oh. Then my colleague mixed up Tuesday and Thursday. On the phone they sometimes sound similar. Our fitter was at your place on Tuesday and found nobody. // Ah. O zaman meslektaşım salı ile perşembeyi karıştırmış. Telefonda bazen benzer geliyor. Tesisatçımız salı günü size geldi ve kimseyi bulamadı. // Oh. Onda je kolega pomiješao utorak i četvrtak. Telefonom to ponekad zvuči slično. Naš monter je u utorak bio kod vas i nikoga nije zatekao.'],
      ['Ayşe', 'Das tut mir leid für ihn. Aber ich habe extra heute frei genommen. Kann heute noch jemand kommen?', 'I\'m sorry for him. But I took today off specially. Can someone still come today? // Onun için üzgünüm. Ama bugün özellikle izin aldım. Bugün hâlâ biri gelebilir mi? // Žao mi ga je. Ali posebno sam danas uzela slobodno. Može li danas još neko doći?'],
      ['Firma', 'Heute ist es schwierig … Ich könnte Ihnen morgen früh um acht anbieten. Und damit es kein Missverständnis gibt: Morgen ist Freitag, der 12. Ich schicke Ihnen auch eine SMS zur Bestätigung.', 'Today is difficult … I could offer you tomorrow morning at eight. And so there\'s no misunderstanding: tomorrow is Friday the 12th. I\'ll also send you a text message to confirm. // Bugün zor… Size yarın sabah sekizi önerebilirim. Yanlış anlama olmasın diye: Yarın cuma, 12\'si. Size onay için bir SMS de göndereceğim. // Danas je teško … Mogla bih vam ponuditi sutra ujutro u osam. I da ne bude nesporazuma: sutra je petak, 12. Poslat ću vam i SMS kao potvrdu.'],
    ]),
    x: [
      C('extended_listening', 'Was war das Missverständnis?', ['Dienstag und Donnerstag wurden verwechselt.', 'Die Adresse war falsch.', 'Die Uhrzeit war falsch.'], 0),
      C('extended_listening', 'Wann kommt der Monteur jetzt?', ['Freitag, 8 Uhr', 'heute, 14 Uhr', 'Dienstag, 10 Uhr'], 0),
      C('speaker_intention', 'Warum schickt die Firma eine SMS?', ['um den Termin schriftlich zu bestätigen', 'um Werbung zu machen', 'um eine Rechnung zu schicken'], 0),
      I('dictation', 'Schreiben Sie den Satz, den Sie hören.', ['Ich habe ausdrücklich Donnerstag gesagt.'], { audio: 'Ich habe ausdrücklich Donnerstag gesagt.' }),
    ],
  },
  7: {
    i: 'Explaining a problem clearly and in a structured way. // Bir sorunu açık ve düzenli bir şekilde anlatmak. // Jasno i strukturirano objašnjavanje problema.',
    g: ['de-g-temporal-clauses', 'Structure your explanation: 1) What is the problem? 2) Since when? (Seit …) 3) What happened before? (Nachdem …) 4) What have you tried? 5) What do you need? Temporal clauses make the order clear. // Açıklamanızı yapılandırın: 1) Sorun ne? 2) Ne zamandan beri? (Seit …) 3) Önce ne oldu? (Nachdem …) 4) Ne denediniz? 5) Neye ihtiyacınız var? // Strukturirajte objašnjenje: 1) Šta je problem? 2) Od kada? (Seit …) 3) Šta se desilo prije? (Nachdem …) 4) Šta ste pokušali? 5) Šta vam treba?',
      [['Das Problem besteht, seit ich die Wohnung übernommen habe.', 'The problem has existed since I took over the flat. // Sorun daireyi devraldığımdan beri var. // Problem postoji otkako sam preuzeo stan.']]],
    r: 'stoerung defekt beheben',
    x: [
      P('presentation', { q: 'Explain a real or invented problem (car, flat, computer, bank) to the person responsible in 1–2 minutes. Follow the structure: problem – since when – what happened – what you tried – what you need. // Gerçek ya da uydurma bir sorunu (araba, ev, bilgisayar, banka) 1–2 dakikada sorumlu kişiye anlatın. Yapı: sorun – ne zamandan beri – ne oldu – ne denediniz – neye ihtiyacınız var. // Objasnite stvarni ili izmišljeni problem (auto, stan, računar, banka) odgovornoj osobi za 1–2 minute. Struktura: problem – od kada – šta se desilo – šta ste pokušali – šta vam treba.', model: 'Guten Tag, ich rufe wegen unserer Heizung an. Seit Montag wird das Wohnzimmer nicht mehr warm. Das Problem hat angefangen, nachdem der Hausmeister die Heizung entlüftet hatte. Seitdem macht der Heizkörper laute Geräusche. Ich habe schon versucht, das Thermostat höher zu stellen, aber das hat nichts gebracht. Könnten Sie bitte so schnell wie möglich einen Techniker schicken? Wir haben ein kleines Kind, und nachts sind es nur 16 Grad.' }),
      O('sentence_ordering', 'Bringen Sie die Erklärung in eine logische Reihenfolge.', 'Ich habe ein Problem mit meinem Konto. || Seit gestern kann ich mich nicht mehr im Online-Banking anmelden. || Das hat angefangen, nachdem ich mein Passwort geändert hatte. || Ich habe schon versucht, das Passwort zurückzusetzen. || Könnten Sie mir bitte helfen?'),
    ],
  },
  8: {
    i: 'Asking for clarification. // Açıklama istemek. // Traženje pojašnjenja.',
    v: [
      w('Habe ich Sie richtig verstanden, dass …?', 'phrase', 'Did I understand you correctly that …? // … doğru mu anladım? // Jesam li vas dobro razumio da …?', { id: 'habe-ich-sie-richtig-verstanden' }),
      w('Könnten Sie das bitte wiederholen?', 'phrase', 'Could you repeat that, please? // Bunu tekrar edebilir misiniz? // Možete li to ponoviti?', { id: 'koennten-sie-das-bitte-wiederholen' }),
      w('Was meinen Sie mit …?', 'phrase', 'What do you mean by …? // … ile ne demek istiyorsunuz? // Šta mislite pod …?', { id: 'was-meinen-sie-mit' }),
      w('Könnten Sie das buchstabieren?', 'phrase', 'Could you spell that? // Bunu harf harf söyler misiniz? // Možete li to spelovati?', { id: 'koennten-sie-das-buchstabieren' }),
      vb('nachfragen', 'fragt nach|fragte nach|hat nachgefragt', 'to ask again|to enquire // tekrar sormak // ponovo pitati|raspitati se'),
      vb('klären', 'klärt|klärte|hat geklärt', 'to clarify // açıklığa kavuşturmak // razjasniti'),
    ],
    r: 'missverstaendnis wie-bitte',
    s: [
      s('Habe ich Sie richtig verstanden, dass der Termin am Freitag ist?', 'Did I understand you correctly that the appointment is on Friday? // Randevunun cuma günü olduğunu doğru mu anladım? // Jesam li vas dobro razumio da je termin u petak?', 'richtig verstanden'),
      s('Was meinen Sie mit „zeitnah"?', 'What do you mean by "promptly"? // "Zeitnah" ile ne demek istiyorsunuz? // Šta mislite pod "zeitnah"?', 'meinen'),
      s('Wir sollten das kurz klären, bevor wir weitermachen.', 'We should clarify that briefly before we continue. // Devam etmeden önce bunu kısaca netleştirmeliyiz. // Trebali bismo to kratko razjasniti prije nego nastavimo.', 'klären'),
    ],
    x: [
      C('appropriate_response', 'Die Mitarbeiterin spricht sehr schnell und Sie verstehen die Nummer nicht. Was sagen Sie?', ['Entschuldigung, könnten Sie die Nummer bitte langsamer wiederholen?', 'Was?', 'Sprechen Sie Englisch, bitte.'], 0),
      C('appropriate_response', 'Der Techniker sagt: „Wir kommen zeitnah." Sie wissen nicht, was das genau heißt.', ['Was meinen Sie mit „zeitnah"? Heute oder diese Woche?', 'Okay, danke.', 'Zeitnah ist schlecht.'], 0),
      M('word_matching', [['Könnten Sie das buchstabieren?', 'einen Namen Buchstabe für Buchstabe hören'], ['Habe ich Sie richtig verstanden …?', 'prüfen, ob man etwas richtig verstanden hat'], ['Was meinen Sie mit …?', 'nach der Bedeutung fragen'], ['Könnten Sie das wiederholen?', 'etwas noch einmal hören']]),
    ],
  },
  9: {
    i: 'Reporting a fault by email. // E-postayla bir arızayı bildirmek. // Prijava kvara mailom.',
    g: ['de-g-temporal-clauses', 'A fault report by email should say since when (Seit …), what happened (Nachdem …, Als …), and what you need, and propose times (Sobald …, Bis …). // E-postayla arıza bildirimi ne zamandan beri olduğunu (Seit …), ne olduğunu (Nachdem …, Als …) ve neye ihtiyacınız olduğunu söylemeli ve zaman önermelidir. // Prijava kvara mailom treba reći od kada (Seit …), šta se desilo (Nachdem …, Als …) i šta vam treba, te predložiti termine.',
      [['Sobald Sie mir einen Termin nennen, nehme ich mir frei.', 'As soon as you give me an appointment, I\'ll take time off. // Bana bir randevu verir vermez izin alacağım. // Čim mi kažete termin, uzet ću slobodno.']]],
    v: [n('Hausverwaltung', 'f', 'die Hausverwaltungen', 'property management // bina yönetimi // uprava zgrade')],
    r: 'stoerung defekt undicht beheben',
    x: [
      W('formal_email', 'Write an email to your property management (90–110 words) reporting a fault in your flat (e.g. heating, window, mould). Use at least three temporal clauses (seit, nachdem, als, sobald, bis). // Bina yönetiminize dairenizdeki bir arızayı bildiren bir e-posta yazın (90–110 sözcük) (örn. kalorifer, pencere, küf). En az üç zaman cümlesi kullanın (seit, nachdem, als, sobald, bis). // Napišite mail upravi zgrade (90–110 riječi) o kvaru u stanu (npr. grijanje, prozor, buđ). Koristite bar tri vremenske rečenice (seit, nachdem, als, sobald, bis).', 90, 110, ['grammar', 'formality', 'structure', 'task'],
        'Betreff: Defektes Fenster im Schlafzimmer – Wohnung 3. OG links, Gartenweg 7\n\nSehr geehrte Damen und Herren,\n\nich möchte Ihnen einen Schaden in meiner Wohnung melden. Seit dem Sturm am vergangenen Wochenende lässt sich das Schlafzimmerfenster nicht mehr richtig schließen. Als ich am Sonntag nach Hause kam, war das Fenster offen und der Griff abgebrochen. Nachdem ich es mit Klebeband provisorisch geschlossen hatte, ist es zwar etwas besser, aber es zieht stark und nachts wird es sehr kalt.\n\nKönnten Sie bitte so bald wie möglich einen Handwerker schicken? Sobald Sie mir einen Termin nennen, richte ich mich danach.\n\nVielen Dank und freundliche Grüße\nEdina Mujić\nTel. 0157 4412 830',
        ['subject with address // adresli konu // predmet s adresom', 'three temporal clauses // üç zaman cümlesi // tri vremenske rečenice', 'clear request // açık istek // jasan zahtjev', 'contact details // iletişim bilgileri // kontakt podaci']),
      Z('multiple_blanks', '___ die Heizung kaputt ist, frieren wir. ___ der Techniker kommt, benutzen wir einen Heizlüfter.', [['Seit', ['Seit', 'Bis', 'Nachdem']], ['Bis', ['Bis', 'Seit', 'Während']]]),
    ],
  },
  10: {
    i: 'Review: explaining problems, temporal clauses and Plusquamperfekt. // Tekrar: sorunları açıklamak, zaman cümleleri ve Plusquamperfekt. // Ponavljanje: objašnjavanje problema, vremenske rečenice i pluskvamperfekt.',
    g: ['de-g-plusquamperfekt', 'Plusquamperfekt (hatte/war + participle) shows that something happened before another past event – typically with nachdem: Nachdem der Akku leer gewesen war, ging das Handy aus. // Plusquamperfekt (hatte/war + ortaç) bir şeyin geçmişteki başka bir olaydan önce olduğunu gösterir – tipik olarak nachdem ile. // Pluskvamperfekt (hatte/war + particip) pokazuje da se nešto desilo prije drugog prošlog događaja – tipično s nachdem.',
      [['Als ich ankam, war der Techniker schon gegangen.', 'When I arrived, the technician had already left. // Vardığımda teknisyen çoktan gitmişti. // Kad sam stigao, tehničar je već bio otišao.']]],
    r: 'panne defekt fehlermeldung stoerung abstuerzen beheben schadensmeldung missverstaendnis nachfragen klaeren',
    x: [
      Z('multiple_blanks', 'Nachdem der Strom ___ (ausfallen), funktionierte der Kühlschrank nicht mehr. ___ der Elektriker kam, war das Eis geschmolzen. ___ ich auf ihn wartete, räumte ich den Kühlschrank aus.', [['ausgefallen war'], ['Bis', ['Bis', 'Seit', 'Nachdem']], ['Während', ['Während', 'Seit', 'Bevor']]]),
      I('sentence_transformation', 'Verbinden Sie mit nachdem: Ich habe den Router neu gestartet. Das Internet ging wieder.', ['Nachdem ich den Router neu gestartet hatte, ging das Internet wieder.']),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Sobald ich Zeit habe, rufe ich Sie an.', 'Sobald ich habe Zeit, rufe ich Sie an.', 'Sobald ich Zeit habe, ich rufe Sie an.'], 0),
      K('word_categorization', [['vorher', ['bevor']], ['gleichzeitig', ['während']], ['nachher', ['nachdem', 'sobald']], ['Zeitraum', ['seit', 'bis']]]),
      P('answer_spoken_question', { q: 'Erzählen Sie von einer Panne, die Sie erlebt haben. Was ist passiert, nachdem …?', model: 'Letzten Winter ist mein Auto auf der Autobahn stehen geblieben. Nachdem ich den Pannendienst angerufen hatte, musste ich eine Stunde warten. Bis er kam, war mir furchtbar kalt.' }),
    ],
  },
};
