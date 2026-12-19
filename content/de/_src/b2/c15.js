const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Vocabulary for digital technologies: networking, sensors, data. // Dijital teknolojiler için sözcükler: ağ bağlantısı, sensörler, veriler. // Vokabular digitalnih tehnologija: umrežavanje, senzori, podaci.",
    v: [
      vb('vernetzen', 'vernetzt|vernetzte|hat vernetzt', "to network, to connect // ağa bağlamak // umrežiti"),
      n('Sensor', 'm', 'die Sensoren', "sensor // sensör // senzor"),
      vb('steuern', 'steuert|steuerte|hat gesteuert', "to control, to steer // kontrol etmek, yönetmek // upravljati"),
      n('Schnittstelle', 'f', 'die Schnittstellen', "interface // arayüz // sučelje|interfejs"),
      n('Cloud', 'f', 'die Clouds', "cloud (storage) // bulut // oblak (cloud)"),
      n('Sicherheitslücke', 'f', 'die Sicherheitslücken', "security vulnerability // güvenlik açığı // sigurnosni propust"),
      vb('verschlüsseln', 'verschlüsselt|verschlüsselte|hat verschlüsselt', "to encrypt // şifrelemek // šifrovati"),
      n('Schadsoftware', 'f', '(kein Plural)', "malware // kötü amaçlı yazılım // zlonamjerni softver"),
      n('Endgerät', 'n', 'die Endgeräte', "(end-user) device // uç cihaz // krajnji uređaj"),
      w('kabellos', 'adjective', "wireless // kablosuz // bežični"),
      n('Rechenleistung', 'f', '(kein Plural)', "computing power // işlem gücü // procesorska snaga"),
    ],
    r: 'digitalisierung datenschutz update wlan',
    s: [
      s('Alle Endgeräte im Haushalt sind über das WLAN miteinander vernetzt.', "All the devices in the household are connected to each other via Wi-Fi. // Evdeki tüm cihazlar WLAN üzerinden birbirine bağlı. // Svi uređaji u domaćinstvu su međusobno umreženi preko WLAN-a.", 'vernetzt'),
      s('Über diese Sicherheitslücke konnte Schadsoftware auf die Rechner gelangen.', "Malware was able to get onto the computers through this vulnerability. // Kötü amaçlı yazılım bu güvenlik açığı üzerinden bilgisayarlara ulaşabildi. // Kroz ovaj sigurnosni propust zlonamjerni softver je mogao dospjeti na računare.", 'Sicherheitslücke'),
    ],
    x: [
      M('definition_matching', [['verschlüsseln', 'Daten so verändern, dass Fremde sie nicht lesen können'], ['der Sensor', 'misst z. B. Temperatur oder Bewegung'], ['die Cloud', 'Speicherplatz auf Servern im Internet'], ['die Schadsoftware', 'Programme, die Schaden anrichten']]),
      C('vocabulary_in_context', 'Die Heizung lässt sich per App ___.', ['steuern', 'verschlüsseln', 'vernetzen'], 0),
      I('write_word', 'Ein anderes Wort für „ohne Kabel“:', ['kabellos', 'drahtlos']),
      K('word_categorization', [['Hardware', ['der Sensor', 'das Endgerät', 'der Router']], ['Software / Daten', ['die Schadsoftware', 'das Update', 'die Cloud']]]),
    ],
  },
  2: {
    i: "The connected home: an article about smart homes. // Bağlantılı ev: akıllı evler hakkında bir makale. // Umreženi dom: članak o pametnim kućama.",
    g: ['de-g-modal-clauses', "In texts about technology, indem and dadurch, dass explain how something works: Das System spart Energie, indem es die Heizung abschaltet. // Teknoloji metinlerinde indem ve dadurch, dass bir şeyin nasıl çalıştığını açıklar. // U tekstovima o tehnologiji indem i dadurch, dass objašnjavaju kako nešto funkcioniše.",
      [['Das Thermostat spart Energie, indem es die Heizung bei offenem Fenster abschaltet.', "The thermostat saves energy by switching off the heating when a window is open. // Termostat, pencere açıkken ısıtmayı kapatarak enerji tasarrufu sağlar. // Termostat štedi energiju tako što isključuje grijanje kad je prozor otvoren."]]],
    v: [n('Sprachassistent', 'm', 'die Sprachassistenten', "voice assistant // sesli asistan // glasovni asistent"), w('bequem', 'adjective', "convenient, comfortable // rahat, kullanışlı // udoban|praktičan"), vb('abschalten', 'schaltet ab|schaltete ab|hat abgeschaltet', "to switch off // kapatmak // isključiti")],
    r: 'sensor steuern vernetzen sicherheitsluecke',
    rd: rd('Das vernetzte Zuhause – praktisch oder riskant?', 'article', `
Das Licht geht an, sobald man nach Hause kommt, die Heizung regelt sich selbst, und der Kühlschrank meldet, dass die Milch fast leer ist: Was vor einigen Jahren noch nach Science-Fiction klang, ist in vielen Haushalten Alltag. Man spricht vom „Smart Home“.

Das Prinzip ist einfach: Geräte werden mit Sensoren ausgestattet und über das Internet miteinander vernetzt. Gesteuert werden sie über eine App oder einen Sprachassistenten. Ein intelligentes Thermostat kann zum Beispiel Energie sparen, indem es die Heizung abschaltet, sobald ein Fenster geöffnet wird. Für ältere Menschen kann die Technik ein längeres selbstständiges Leben ermöglichen – etwa dadurch, dass ein Sensor Alarm schlägt, wenn jemand gestürzt ist.

Doch es gibt auch Schattenseiten. Je mehr Geräte vernetzt sind, desto mehr mögliche Einfallstore gibt es für Angriffe. Billige Geräte bekommen oft keine Sicherheitsupdates, und manche Nutzer ändern nie das voreingestellte Passwort. Zudem sammeln viele Geräte Daten über den Alltag ihrer Besitzer – wann sie aufstehen, wann sie das Haus verlassen –, ohne dass diese genau wissen, wohin die Daten fließen.

Fachleute raten daher, vor dem Kauf zu prüfen, wie lange der Hersteller Updates liefert, und nur das zu vernetzen, was wirklich einen Nutzen bringt. Das bequemste Zuhause ist nicht unbedingt das sicherste.`,
      [['ausstatten', "to equip // donatmak // opremiti"], ['Alarm schlagen', "to raise the alarm // alarm vermek // dići uzbunu"], ['die Schattenseite', "downside // olumsuz yan // loša strana"], ['das Einfallstor', "point of entry, gateway (for attacks) // giriş kapısı // ulazna vrata (za napade)"], ['voreingestellt', "preset, default // önceden ayarlı // unaprijed podešen"]],
      [
        q('main_idea', 'Was ist die Hauptaussage des Textes?', ['Smart Homes bieten Vorteile, bringen aber auch Sicherheits- und Datenschutzrisiken mit sich.', 'Smart Homes sind gefährlich und sollten verboten werden.', 'Smart Homes sind nur etwas für ältere Menschen.'], 0),
        q('specific_information', 'Wie spart ein intelligentes Thermostat Energie?', ['Es schaltet die Heizung ab, wenn ein Fenster geöffnet wird.', 'Es kauft Milch.', 'Es öffnet die Fenster.'], 0),
        q('mc_comprehension', 'Warum steigt das Risiko mit der Zahl der vernetzten Geräte?', ['Es gibt mehr mögliche Einfallstore für Angriffe.', 'Die Geräte werden heißer.', 'Das WLAN wird langsamer.'], 0),
        TF('Laut Text bekommen auch billige Geräte immer regelmäßig Updates.', false),
        q('contextual_vocabulary', '„…, ohne dass diese genau wissen, wohin die Daten fließen“ bedeutet:', ['Die Besitzer wissen nicht genau, wohin die Daten gehen.', 'Die Daten fließen nicht.', 'Die Besitzer wollen es nicht wissen.'], 0),
      ]),
    x: [
      I('sentence_transformation', 'Verbinden Sie mit „indem“: Ein Sensor hilft älteren Menschen. Er schlägt bei einem Sturz Alarm.', ['Ein Sensor hilft älteren Menschen, indem er bei einem Sturz Alarm schlägt.']),
    ],
  },
  3: {
    i: "Expressing the means of an action: indem, dadurch dass. // Bir eylemin aracını ifade etmek: indem, dadurch dass. // Izražavanje sredstva radnje: indem, dadurch dass.",
    g: ['de-g-modal-clauses', "indem / dadurch, dass + verb at the end answer Wie? Wodurch? – dadurch stands in the main clause. Nominal: durch + Akk. // indem / dadurch, dass: Wie? Wodurch? sorusuna cevap; dadurch ana cümlede. Nominal: durch + Akk. // indem / dadurch, dass odgovaraju na Wie? Wodurch?; dadurch stoji u glavnoj rečenici. Nominalno: durch + Akk.",
      [['Man spart Energie, indem man die Heizung digital steuert.', "You save energy by controlling the heating digitally. // Isıtmayı dijital olarak kontrol ederek enerji tasarrufu yapılır. // Energija se štedi tako što se grijanje upravlja digitalno."], ['Der Fehler entstand dadurch, dass niemand das Update getestet hatte.', "The error arose because nobody had tested the update. // Hata, kimsenin güncellemeyi test etmemiş olmasından kaynaklandı. // Greška je nastala time što niko nije testirao ažuriranje."]]],
    v: [vb('absichern', 'sichert ab|sicherte ab|hat abgesichert', "to secure, to protect // güvence altına almak // osigurati|zaštititi")],
    r: 'verschluesseln passwort',
    s: [
      s('Sie sichert ihr Konto ab, indem sie überall unterschiedliche Passwörter verwendet.', "She secures her account by using different passwords everywhere. // Her yerde farklı şifreler kullanarak hesabını güvenceye alıyor. // Osigurava svoj račun tako što svuda koristi različite lozinke.", 'indem'),
    ],
    x: [
      I('sentence_transformation', 'Verbinden Sie mit „indem“: Man schützt seine Daten. Man verschlüsselt die Festplatte.', ['Man schützt seine Daten, indem man die Festplatte verschlüsselt.']),
      I('sentence_transformation', 'Formen Sie mit „dadurch, dass“ um: Durch regelmäßige Updates werden Lücken geschlossen.', ['Dadurch, dass man regelmäßig Updates installiert, werden Lücken geschlossen.', 'Lücken werden dadurch geschlossen, dass man regelmäßig Updates installiert.', 'Dadurch, dass regelmäßig Updates installiert werden, werden Lücken geschlossen.']),
      C('mc_comprehension', 'Auf welche Frage antwortet ein Satz mit „indem“?', ['Wie? / Wodurch?', 'Wann?', 'Warum?'], 0),
      O('word_ordering', 'Bilden Sie den Satz.', 'Wir || haben || Kosten || gespart, || indem || wir || alte Server || abgeschaltet || haben.'),
    ],
  },
  4: {
    i: "Absence, alternatives and dependency: ohne dass, statt dass, je nachdem. // Yokluk, alternatif ve bağlılık: ohne dass, statt dass, je nachdem. // Odsustvo, alternative i zavisnost: ohne dass, statt dass, je nachdem.",
    g: ['de-g-modal-clauses', "ohne … zu / ohne dass = without; (an)statt … zu / (an)statt dass = instead of; je nachdem, ob/wie/wann … = depending on. Use zu-infinitive with the same subject, dass-clause with different subjects. // ohne … zu / ohne dass = -meden; (an)statt … zu = yerine; je nachdem = -e bağlı olarak. Aynı özne → zu-mastar, farklı özne → dass. // ohne … zu / ohne dass = a da ne; (an)statt … zu = umjesto da; je nachdem = zavisno od. Isti subjekt → zu-infinitiv, različit → dass.",
      [['Je nachdem, wie viel Zeit wir haben, machen wir das Update heute oder morgen.', "Depending on how much time we have, we'll do the update today or tomorrow. // Ne kadar zamanımız olduğuna bağlı olarak güncellemeyi bugün ya da yarın yaparız. // Zavisno od toga koliko vremena imamo, ažuriranje ćemo uraditi danas ili sutra."], ['Die App wurde aktualisiert, ohne dass wir gefragt wurden.', "The app was updated without us being asked. // Uygulama bize sorulmadan güncellendi. // Aplikacija je ažurirana, a da nas niko nije pitao."]]],
    v: [vb('reparieren', 'repariert|reparierte|hat repariert', "to repair // tamir etmek // popraviti"), n('Wegwerfgesellschaft', 'f', '(kein Plural)', "throwaway society // tüket-at toplumu // društvo bacanja")],
    s: [
      s('Statt das alte Handy reparieren zu lassen, kaufen viele sofort ein neues.', "Instead of having the old phone repaired, many buy a new one straight away. // Eski telefonu tamir ettirmek yerine birçok kişi hemen yenisini alıyor. // Umjesto da daju popraviti stari mobitel, mnogi odmah kupe novi.", 'Statt'),
    ],
    x: [
      I('sentence_transformation', 'Verbinden Sie mit „ohne … zu“: Er stimmte den Nutzungsbedingungen zu. Er hatte sie nicht gelesen.', ['Er stimmte den Nutzungsbedingungen zu, ohne sie gelesen zu haben.', 'Er stimmte den Nutzungsbedingungen zu, ohne sie zu lesen.']),
      I('sentence_transformation', 'Verbinden Sie mit „anstatt … zu“: Sie schreibt dem Support. Sie startet den Rechner nicht neu.', ['Sie schreibt dem Support, anstatt den Rechner neu zu starten.', 'Anstatt den Rechner neu zu starten, schreibt sie dem Support.']),
      Z('multiple_blanks', '___ ob du ein Android- oder ein iPhone hast, ist die Einstellung woanders. Die Daten wurden gelöscht, ___ jemand es bemerkte.', [['Je nachdem', ['Je nachdem', 'Indem', 'Statt']], ['ohne dass', ['ohne dass', 'indem', 'statt']]]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Er ging, ohne sich zu verabschieden.', 'Er ging, ohne dass zu verabschieden.', 'Er ging, ohne zu sich verabschieden.'], 0),
    ],
  },
  5: {
    i: "Danger from the internet: understanding advice on online security. // İnternetten gelen tehlike: çevrimiçi güvenlik tavsiyelerini anlamak. // Opasnost s interneta: razumijevanje savjeta o sigurnosti na internetu.",
    v: [n('Phishing', 'n', '(kein Plural)', "phishing // oltalama (phishing) // phishing|krađa podataka putem lažnih poruka"), n('Zwei-Faktor-Authentifizierung', 'f', '(kein Plural)', "two-factor authentication // iki faktörlü kimlik doğrulama // dvofaktorska autentifikacija"), w('misstrauisch', 'adjective', "suspicious, distrustful // şüpheci // nepovjerljiv|sumnjičav")],
    r: 'schadsoftware passwort sicherheitsluecke absichern',
    d: dl("Gefahr aus dem Netz // İnternetten gelen tehlike // Opasnost s interneta", "A radio consumer programme. An IT security expert answers questions. // Bir radyo tüketici programı. Bir BT güvenlik uzmanı soruları yanıtlıyor. // Radio-emisija za potrošače. Stručnjak za IT sigurnost odgovara na pitanja.", [
      ['Moderator', 'Herr Yılmaz, viele Hörer bekommen E-Mails von angeblichen Banken. Woran erkennt man, dass es sich um Phishing handelt?', "Mr Yılmaz, many listeners receive emails from supposed banks. How can you tell it's phishing? // Bay Yılmaz, birçok dinleyici sözde bankalardan e-posta alıyor. Bunun oltalama olduğunu nasıl anlarız? // Gospodine Yılmaz, mnogi slušatelji dobivaju e-mailove od navodnih banaka. Kako prepoznati da se radi o phishingu?"],
      ['Herr Yılmaz', 'Typisch ist Zeitdruck: „Ihr Konto wird in 24 Stunden gesperrt.“ Seriöse Banken fordern Sie nie per Mail auf, Ihr Passwort einzugeben. Seien Sie grundsätzlich misstrauisch, wenn ein Link Sie zu einer Anmeldeseite führt.', "Time pressure is typical: 'Your account will be blocked in 24 hours.' Reputable banks never ask you by email to enter your password. Be fundamentally suspicious when a link takes you to a login page. // Zaman baskısı tipiktir: 'Hesabınız 24 saat içinde bloke edilecek.' Ciddi bankalar sizden asla e-postayla şifrenizi girmenizi istemez. Bir bağlantı sizi giriş sayfasına götürüyorsa temelden şüpheci olun. // Tipičan je vremenski pritisak: 'Vaš račun će biti blokiran za 24 sata.' Ozbiljne banke vas nikad e-mailom ne traže da unesete lozinku. Budite u principu nepovjerljivi kad vas link vodi na stranicu za prijavu."],
      ['Moderator', 'Und wie schütze ich mich am besten?', "And how do I best protect myself? // Peki kendimi en iyi nasıl korurum? // A kako se najbolje zaštititi?"],
      ['Herr Yılmaz', 'Drei Dinge: Erstens lange, unterschiedliche Passwörter – ein Passwort-Manager hilft dabei. Zweitens die Zwei-Faktor-Authentifizierung einschalten, wo immer es geht. Und drittens Updates sofort installieren, statt sie wochenlang wegzuklicken.', "Three things: first, long, different passwords – a password manager helps with that. Second, switch on two-factor authentication wherever possible. And third, install updates immediately instead of clicking them away for weeks. // Üç şey: Birincisi uzun ve farklı şifreler – bir şifre yöneticisi bu konuda yardımcı olur. İkincisi, mümkün olan her yerde iki faktörlü doğrulamayı açın. Üçüncüsü, güncellemeleri haftalarca ertelemek yerine hemen yükleyin. // Tri stvari: prvo, duge, različite lozinke – u tome pomaže menadžer lozinki. Drugo, uključite dvofaktorsku autentifikaciju gdje god je moguće. I treće, odmah instalirajte ažuriranja, umjesto da ih sedmicama odgađate."],
      ['Moderator', 'Und wenn es schon passiert ist?', "And if it has already happened? // Peki olmuşsa? // A ako se to već desilo?"],
      ['Herr Yılmaz', 'Dann sofort das Passwort ändern, die Bank anrufen und je nachdem, wie groß der Schaden ist, Anzeige bei der Polizei erstatten. Und bitte: Schämen Sie sich nicht. Solche Angriffe sind inzwischen sehr professionell gemacht.', "Then change the password immediately, call the bank and, depending on how big the damage is, report it to the police. And please: don't be ashamed. Such attacks are very professionally made these days. // O zaman hemen şifreyi değiştirin, bankayı arayın ve zararın büyüklüğüne bağlı olarak polise şikâyette bulunun. Ve lütfen utanmayın. Bu tür saldırılar artık çok profesyonelce yapılıyor. // Onda odmah promijenite lozinku, nazovite banku i, zavisno od toga kolika je šteta, podnesite prijavu policiji. I molim vas: nemojte se stidjeti. Takvi napadi su danas vrlo profesionalno izvedeni."],
    ]),
    x: [
      C('extended_listening', 'Woran erkennt man Phishing laut Herrn Yılmaz typischerweise?', ['an Zeitdruck und der Aufforderung, ein Passwort einzugeben', 'an Rechtschreibfehlern im Namen der Bank', 'an langen E-Mails'], 0),
      O('sentence_ordering', 'Welche drei Schutzmaßnahmen nennt er – in der richtigen Reihenfolge?', 'lange, unterschiedliche Passwörter || Zwei-Faktor-Authentifizierung || Updates sofort installieren', { unit: 'sentence' }),
      C('speaker_intention', 'Warum sagt er „Schämen Sie sich nicht“?', ['Er will Betroffene ermutigen, den Schaden zu melden.', 'Er macht sich über die Opfer lustig.', 'Er will das Thema wechseln.'], 0),
      C('listen_select', 'Was soll man tun, wenn man schon Opfer geworden ist? (mehrere Schritte – welche Antwort ist vollständig?)', ['Passwort ändern, Bank anrufen, ggf. Anzeige erstatten', 'nur das Handy ausschalten', 'eine neue E-Mail-Adresse anlegen'], 0),
    ],
  },
  6: {
    i: "Can you have a look? Explaining a technical solution step by step. // Bir bakar mısın? Teknik bir çözümü adım adım açıklamak. // Možeš li pogledati? Objašnjavanje tehničkog rješenja korak po korak.",
    v: [vb('neu starten', 'startet neu|startete neu|hat neu gestartet', "to restart // yeniden başlatmak // ponovo pokrenuti", { id: 'neu-starten' }), n('Fehlermeldung', 'f', 'die Fehlermeldungen', "error message // hata mesajı // poruka o grešci"), vb('hängen', 'hängt|hing|hat gehangen', "to freeze (computer), to hang // donmak (bilgisayar), asılı olmak // zablokirati se|visiti", { id: 'haengen-computer' })],
    r: 'router einstellung abstuerzen',
    d: dl("Kannst du mal draufschauen? // Bir bakar mısın? // Možeš li pogledati?", "Office. Ines's laptop has stopped connecting to the printer. Her colleague Dario helps. // Ofis. Ines'in dizüstü bilgisayarı yazıcıya bağlanmıyor. Meslektaşı Dario yardım ediyor. // Kancelarija. Inesin laptop se više ne povezuje s printerom. Kolega Dario pomaže.", [
      ['Ines', 'Dario, hast du kurz Zeit? Mein Laptop findet den Drucker nicht mehr. Kannst du mal draufschauen?', "Dario, have you got a moment? My laptop can't find the printer any more. Can you have a look? // Dario, bir dakikan var mı? Dizüstüm yazıcıyı artık bulamıyor. Bir bakar mısın? // Dario, imaš li malo vremena? Moj laptop više ne nalazi printer. Možeš li pogledati?"],
      ['Dario', 'Klar. Kommt eine Fehlermeldung?', "Sure. Is there an error message? // Tabii. Hata mesajı çıkıyor mu? // Naravno. Pojavljuje li se poruka o grešci?"],
      ['Ines', 'Ja, „Drucker offline“. Und vorhin hing der ganze Rechner.', "Yes, 'Printer offline'. And earlier the whole computer froze. // Evet, 'Yazıcı çevrimdışı'. Az önce de bilgisayar tamamen dondu. // Da, 'Printer offline'. A maloprije se cijeli računar zablokirao."],
      ['Dario', 'Okay, wir gehen das der Reihe nach durch. Zuerst schauen wir, ob du im richtigen WLAN bist – siehst du, du bist im Gäste-WLAN. Von dort aus kommt man nicht an den Drucker.', "Okay, let's go through it step by step. First we'll check whether you're on the right Wi-Fi – see, you're on the guest Wi-Fi. You can't reach the printer from there. // Tamam, sırayla gidelim. Önce doğru WLAN'da olup olmadığına bakalım – bak, misafir ağındasın. Oradan yazıcıya erişilemez. // Okej, idemo redom. Prvo ćemo pogledati jesi li na pravom WLAN-u – vidiš, na WLAN-u za goste si. Odatle se ne može pristupiti printeru."],
      ['Ines', 'Ach so! Das hat sich wohl nach dem Update von selbst umgestellt.', "Oh, I see! That must have switched by itself after the update. // Haa! Güncellemeden sonra herhalde kendiliğinden değişti. // Aha! To se vjerovatno samo promijenilo nakon ažuriranja."],
      ['Dario', 'Kann sein. Jetzt wählst du das Firmennetz aus und startest den Laptop einmal neu. Je nachdem, wie schnell er ist, dauert das eine Minute.', "Could be. Now select the company network and restart the laptop once. Depending on how fast it is, that'll take a minute. // Olabilir. Şimdi şirket ağını seç ve dizüstünü bir kez yeniden başlat. Ne kadar hızlı olduğuna bağlı olarak bir dakika sürer. // Moguće. Sad izaberi mrežu firme i jednom ponovo pokreni laptop. Zavisno od toga koliko je brz, to traje minutu."],
      ['Ines', 'Er druckt! Danke dir. Wie verhindere ich, dass das wieder passiert?', "It's printing! Thanks. How do I stop it happening again? // Yazdırıyor! Teşekkürler. Bunun tekrar olmasını nasıl önlerim? // Štampa! Hvala ti. Kako da spriječim da se to ponovo desi?"],
      ['Dario', 'Indem du das Gäste-WLAN in den Einstellungen „vergisst“. Dann verbindet sich der Laptop gar nicht mehr damit.', "By 'forgetting' the guest Wi-Fi in the settings. Then the laptop won't connect to it at all any more. // Ayarlarda misafir ağını 'unut' diyerek. O zaman dizüstü artık ona hiç bağlanmaz. // Tako što ćeš u postavkama 'zaboraviti' WLAN za goste. Onda se laptop uopće više neće povezivati s njim."],
    ]),
    x: [
      C('dialogue_comprehension', 'Was war die Ursache des Problems?', ['Der Laptop war im Gäste-WLAN.', 'Der Drucker war kaputt.', 'Das Kabel fehlte.'], 0),
      O('sentence_ordering', 'Ordnen Sie Darios Schritte.', 'nach der Fehlermeldung fragen || das WLAN prüfen || das Firmennetz auswählen || den Laptop neu starten || das Gäste-WLAN „vergessen“', { unit: 'sentence' }),
      C('appropriate_response', 'Eine Kollegin sagt: „Mein Rechner hängt schon wieder!“ Was ist eine hilfreiche erste Frage?', ['Kommt eine Fehlermeldung, und was hast du gerade gemacht?', 'Warum kaufst du keinen neuen?', 'Das ist nicht mein Problem.'], 0),
      R('roleplay', "A friend's phone no longer charges. Help step by step: ask questions and suggest solutions (cable, socket, restart, port). // Bir arkadaşınızın telefonu artık şarj olmuyor. Adım adım yardım edin. // Prijatelju se mobitel više ne puni. Pomozite korak po korak.", [
        ['Freund', 'Mein Handy lädt nicht mehr. Ich glaube, es ist kaputt.', "My phone isn't charging any more. I think it's broken. // Telefonum artık şarj olmuyor. Sanırım bozuldu. // Mobitel mi se više ne puni. Mislim da je pokvaren."],
        { learner: true, speaker: 'Sie', t: 'Warte, wir gehen das der Reihe nach durch. Hast du schon ein anderes Kabel ausprobiert?' },
        ['Freund', 'Nein, noch nicht.', "No, not yet. // Hayır, henüz değil. // Ne, još nisam."],
        { learner: true, speaker: 'Sie', t: 'Dann probier zuerst mein Kabel. Je nachdem, ob es dann funktioniert, wissen wir, ob das Kabel oder das Handy das Problem ist.' },
      ]),
    ],
  },
  7: {
    i: "Inventions that changed the world: describing inventions and their impact. // Dünyayı değiştiren icatlar: icatları ve etkilerini anlatmak. // Izumi koji su promijenili svijet: opisivanje izuma i njihovog uticaja.",
    v: [
      n('Erfindung', 'f', 'die Erfindungen', "invention // icat // izum"),
      vb('erfinden', 'erfindet|erfand|hat erfunden', "to invent // icat etmek // izumiti"),
      n('Buchdruck', 'm', '(kein Plural)', "printing (with movable type) // matbaa // štampanje knjiga"),
      n('Durchbruch', 'm', 'die Durchbrüche', "breakthrough // atılım, çığır // proboj"),
      vb('revolutionieren', 'revolutioniert|revolutionierte|hat revolutioniert', "to revolutionize // devrim yaratmak // revolucionisati"),
      n('Patent', 'n', 'die Patente', "patent // patent // patent"),
      w('bahnbrechend', 'adjective', "groundbreaking // çığır açan // revolucionaran"),
      n('Verbreitung', 'f', '(kein Plural)', "spread, distribution // yayılma // širenje"),
      vb('ablösen', 'löst ab|löste ab|hat abgelöst', "to replace, to supersede // yerini almak // zamijeniti|smijeniti"),
      w('programmierbar', 'adjective', "programmable // programlanabilir // programabilan"),
    ],
    s: [
      s('Der Buchdruck mit beweglichen Lettern, den Johannes Gutenberg um 1450 in Mainz entwickelte, revolutionierte die Verbreitung von Wissen.', "Printing with movable type, developed by Johannes Gutenberg in Mainz around 1450, revolutionized the spread of knowledge. // Johannes Gutenberg'in 1450 civarında Mainz'da geliştirdiği hareketli harflerle baskı, bilginin yayılmasında devrim yarattı. // Štampa s pomičnim slovima, koju je Johannes Gutenberg razvio oko 1450. u Mainzu, revolucionisala je širenje znanja.", 'revolutionierte'),
      s('Carl Benz meldete 1886 ein Patent für seinen Motorwagen an.', "Carl Benz applied for a patent for his motor car in 1886. // Carl Benz 1886'da motorlu arabası için patent başvurusu yaptı. // Carl Benz je 1886. prijavio patent za svoje motorno vozilo.", 'Patent'),
      s('Konrad Zuse baute 1941 mit der Z3 einen der ersten programmierbaren Rechner.', "In 1941 Konrad Zuse built the Z3, one of the first programmable computers. // Konrad Zuse 1941'de Z3 ile ilk programlanabilir bilgisayarlardan birini yaptı. // Konrad Zuse je 1941. sa Z3 napravio jedan od prvih programabilnih računara.", 'programmierbaren'),
    ],
    x: [
      M('word_matching', [['den Buchdruck', 'Johannes Gutenberg'], ['den Motorwagen', 'Carl Benz'], ['die Z3', 'Konrad Zuse'], ['das World Wide Web', 'Tim Berners-Lee']]),
      C('synonym_selection', 'Welches Verb passt zu „Das Smartphone hat das Handy mit Tasten abgelöst“?', ['ersetzt', 'erfunden', 'verbreitet'], 0),
      W('description', "Describe an invention that changed your everyday life (70–90 words): what it is, how it works (indem …), what it replaced, and its advantages and disadvantages. Use only facts you are sure of. // Gündelik hayatınızı değiştiren bir icadı anlatın (70–90 sözcük). Sadece emin olduğunuz bilgileri kullanın. // Opišite izum koji je promijenio vaš svakodnevni život (70–90 riječi). Koristite samo činjenice u koje ste sigurni.", 70, 90, ['task', 'structure', 'grammar'],
        'Für mich ist die Navigations-App die wichtigste Erfindung im Alltag. Sie zeigt mir den Weg, indem sie meinen Standort per Satellit bestimmt und die Route berechnet. Früher habe ich Stadtpläne benutzt; die hat die App fast vollständig abgelöst. Ein großer Vorteil ist, dass ich mich auch in fremden Städten sofort zurechtfinde. Allerdings verlasse ich mich inzwischen so sehr darauf, dass ich mir kaum noch Wege merke.', []),
    ],
  },
  8: {
    i: "Fax machines and dead zones: the debate about Germany's digital gap. // Faks makinesi ve çekmeyen bölgeler: Almanya'nın dijital açığı tartışması. // Faks-mašine i mrtve zone: rasprava o njemačkom digitalnom zaostatku.",
    v: [n('Funkloch', 'n', 'die Funklöcher', "dead zone (no mobile signal) // sinyal olmayan bölge // mrtva zona (bez signala)"), n('Glasfaser', 'f', '(kein Plural)', "fibre optics // fiber optik // optičko vlakno"), n('Behördengang', 'm', 'die Behördengänge', "trip to a public office // resmî daireye gitme // odlazak u instituciju|nadležni organ")],
    r: 'digitalisierung erfindung',
    rd: rd('Faxgerät und Funkloch', 'culture', `
Deutschland gilt in vielen Bereichen als technisch führend – bei Autos, Maschinen oder in der Forschung. Wenn es um die Digitalisierung des Alltags geht, ist das Bild jedoch gemischt, und darüber wird seit Jahren heftig diskutiert.

Zwei Begriffe tauchen in dieser Debatte immer wieder auf. Der erste ist das Funkloch: Wer mit der Bahn durchs Land fährt, verliert in manchen Regionen immer wieder die Verbindung – ein Ärgernis für alle, die unterwegs arbeiten wollen. Auch der Ausbau schneller Internetanschlüsse über Glasfaser ging lange langsamer voran als in einigen Nachbarländern.

Der zweite Begriff ist das Faxgerät. Während der Corona-Pandemie wurde viel darüber berichtet, dass manche Gesundheitsämter Daten per Fax übermittelten. Das Faxgerät wurde so zum Symbol einer Verwaltung, die mit der Digitalisierung nur schwer Schritt hält. Viele Behördengänge, die man anderswo längst online erledigt, erfordern in Deutschland noch einen Termin vor Ort.

Woran liegt das? Genannt werden unter anderem der Föderalismus, bei dem Bund, Länder und Kommunen eigene Systeme betreiben, ein hoher Anspruch an den Datenschutz und eine gewisse Skepsis gegenüber Neuem. Inzwischen hat sich einiges bewegt – trotzdem bleibt die Frage, wie schnell Verwaltung und Infrastruktur aufholen, ein Dauerthema.`,
      [['gemischt', "mixed // karışık // mješovit"], ['das Ärgernis', "annoyance // can sıkıcı durum // neugodnost|smetnja"], ['übermitteln', "to transmit // iletmek // prenijeti|dostaviti"], ['Schritt halten mit', "to keep pace with // ayak uydurmak // držati korak s"], ['aufholen', "to catch up // arayı kapatmak // nadoknaditi zaostatak"]],
      [
        q('main_idea', 'Worum geht es im Text?', ['um die Debatte über Deutschlands Rückstand bei der Digitalisierung des Alltags und der Verwaltung', 'um die Geschichte des Faxgeräts', 'um Bahnreisen in Deutschland'], 0),
        q('mc_comprehension', 'Warum wurde das Faxgerät zum Symbol?', ['Weil während der Pandemie berichtet wurde, dass manche Gesundheitsämter per Fax kommunizierten.', 'Weil Deutschland das Fax erfunden hat.', 'Weil Faxgeräte verboten wurden.'], 0),
        q('specific_information', 'Welche Gründe für den Rückstand nennt der Text?', ['Föderalismus, hoher Datenschutzanspruch, Skepsis gegenüber Neuem', 'fehlendes Geld und zu wenige Ingenieure', 'zu viele Funkmasten'], 0),
        TF('Laut Text hat sich in den letzten Jahren gar nichts verändert.', false),
      ]),
    x: [
      W('open_question', "How digital is public administration in your country of origin compared with Germany (or a country you know)? Write 70–90 words; base it on your own experience, not on invented figures. // Menşe ülkenizde kamu yönetimi Almanya'ya kıyasla ne kadar dijital? 70–90 sözcük; uydurma rakamlar değil kendi deneyiminiz. // Koliko je javna uprava u vašoj zemlji porijekla digitalna u poređenju s Njemačkom? 70–90 riječi; na osnovu vlastitog iskustva.", 70, 90, ['task', 'coherence', 'grammar'],
        'In der Türkei habe ich viele Behördengänge online über das Portal e-Devlet erledigt, zum Beispiel Bescheinigungen herunterladen. In Deutschland musste ich dagegen für die Anmeldung meiner Wohnung einen Termin im Bürgeramt machen und persönlich hingehen. Das hat mich anfangs überrascht. Allerdings habe ich den Eindruck, dass sich die Lage langsam verbessert: Manche Anträge kann ich inzwischen auch hier online stellen.', []),
    ],
  },
  9: {
    i: "Writing instructions: explaining a technical process clearly. // Talimat yazmak: teknik bir süreci açıkça anlatmak. // Pisanje uputstva: jasno objašnjavanje tehničkog procesa.",
    v: [n('Anleitung', 'f', 'die Anleitungen', "instructions, guide // kullanım kılavuzu, talimat // uputstvo"), vb('einrichten', 'richtet ein|richtete ein|hat eingerichtet', "to set up // kurmak, ayarlamak // podesiti|postaviti", { id: 'einrichten-technik' })],
    r: 'zwei-faktor-authentifizierung passwort absichern',
    x: [
      W('description', "Write clear step-by-step instructions (110–140 words) for a less tech-savvy person, e.g. 'How to set up two-factor authentication' or 'How to back up photos'. Use zuerst/dann/anschließend, at least one indem-clause, one je nachdem and one ohne … zu / statt … zu. // Teknolojiyle arası iyi olmayan biri için açık, adım adım bir talimat yazın (110–140 sözcük). // Napišite jasno uputstvo korak po korak (110–140 riječi) za osobu koja se ne snalazi s tehnologijom.", 110, 140, ['structure', 'clarity', 'grammar', 'task'],
        'So richten Sie die Zwei-Faktor-Authentifizierung ein\n\nMit der Zwei-Faktor-Authentifizierung schützen Sie Ihr Konto, indem Sie sich nicht nur mit dem Passwort, sondern zusätzlich mit einem Code anmelden.\n\n1. Melden Sie sich zuerst wie gewohnt bei Ihrem Konto an.\n2. Öffnen Sie dann die Einstellungen. Je nachdem, welchen Dienst Sie nutzen, heißt der Bereich „Sicherheit“ oder „Konto“.\n3. Wählen Sie „Zwei-Faktor-Authentifizierung“ und folgen Sie den Anweisungen.\n4. Anschließend bekommen Sie per SMS oder App einen Code. Geben Sie ihn ein.\n5. Notieren Sie sich zum Schluss die Notfallcodes und bewahren Sie sie sicher auf.\n\nWichtig: Geben Sie den Code niemals weiter, und klicken Sie keine Links an, ohne den Absender zu prüfen. Statt im Zweifel etwas auszuprobieren, fragen Sie lieber jemanden, dem Sie vertrauen.',
        ["short introduction: what and why // kısa giriş: ne ve neden // kratak uvod: šta i zašto", "numbered steps // numaralı adımlar // numerisani koraci", "imperative (Sie) // emir kipi (Sie) // imperativ (Sie)", "indem, je nachdem, ohne … zu / statt … zu // indem, je nachdem, ohne … zu / statt … zu // indem, je nachdem, ohne … zu / statt … zu", "safety tips at the end // sonda güvenlik ipuçları // sigurnosni savjeti na kraju"]),
    ],
  },
  10: {
    i: "Review: technology and modal clauses. // Tekrar: teknoloji ve durum yan cümleleri. // Ponavljanje: tehnologija i načinske rečenice.",
    r: 'vernetzen sensor steuern sicherheitsluecke verschluesseln schadsoftware endgeraet erfindung durchbruch abloesen funkloch glasfaser misstrauisch fehlermeldung',
    x: [
      Z('multiple_blanks', 'Man kann Strom sparen, ___ man Geräte ganz ausschaltet. Viele lassen sie im Stand-by, ___ darüber nachzudenken. ___ wie alt das Gerät ist, verbraucht es mehr oder weniger.', [['indem', ['indem', 'ohne', 'Je nachdem']], ['ohne', ['indem', 'ohne', 'Je nachdem']], ['Je nachdem', ['indem', 'ohne', 'Je nachdem']]]),
      I('sentence_transformation', 'Mit „statt … zu“: Er kauft ein neues Handy. Er lässt das alte nicht reparieren.', ['Statt das alte Handy reparieren zu lassen, kauft er ein neues.', 'Er kauft ein neues Handy, statt das alte reparieren zu lassen.']),
      I('translate_sentence', "You can protect yourself by never clicking on unknown links. // Bilinmeyen bağlantılara asla tıklamayarak kendinizi koruyabilirsiniz. // Možete se zaštititi tako što nikad ne klikate na nepoznate linkove.", ['Man kann sich schützen, indem man nie auf unbekannte Links klickt.', 'Sie können sich schützen, indem Sie nie auf unbekannte Links klicken.', 'Du kannst dich schützen, indem du nie auf unbekannte Links klickst.']),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Die App sammelt Daten, ohne dass die Nutzer davon wissen.', 'Die App sammelt Daten, ohne die Nutzer davon zu wissen.', 'Die App sammelt Daten, indem die Nutzer nicht wissen.'], 0),
      P('spoken_dialogue', { text: 'Erklären Sie einer Freundin am Telefon, wie man ein Foto vom Handy auf den Computer überträgt. Sprechen Sie in klaren Schritten (ca. 1 Minute).', model: 'Also, das geht ganz einfach. Zuerst verbindest du das Handy mit dem Kabel mit dem Computer. Je nachdem, welches Handy du hast, musst du auf dem Handy noch „Dateien übertragen“ antippen. Dann öffnest du am Computer den Ordner mit den Fotos und ziehst sie einfach auf den Desktop.' }),
    ],
  },
};
