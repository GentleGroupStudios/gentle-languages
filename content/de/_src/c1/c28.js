const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Strong verb–noun collocations: eine Entscheidung treffen, Kritik üben. // Güçlü fiil–isim eşdizimleri. // Čvrste glagolsko-imeničke kolokacije.",
    v: [
      w('Kritik üben an', 'phrase', "to criticise // eleştiri yöneltmek // kritikovati", { id: 'kritik-ueben' }),
      w('einen Vorwurf erheben', 'phrase', "to make an accusation // suçlamada bulunmak // iznijeti optužbu|prigovor"),
      w('eine Frage aufwerfen', 'phrase', "to raise a question // bir soru doğurmak // otvoriti pitanje"),
      w('einen Standpunkt vertreten', 'phrase', "to hold a position // bir görüşü savunmak // zastupati stav"),
      w('eine Rolle spielen', 'phrase', "to play a role // rol oynamak // igrati ulogu"),
      w('Wert legen auf', 'phrase', "to attach importance to // önem vermek // pridavati važnost", { id: 'wert-legen-auf' }),
      w('Bedenken äußern', 'phrase', "to voice concerns // endişelerini dile getirmek // izraziti zabrinutost"),
    ],
    r: 'massnahmen-ergreifen zur-verfuegung-stellen',
    s: [
      s('Mehrere Abgeordnete übten scharfe Kritik an dem Entwurf.', "Several MPs sharply criticised the draft. // Birkaç milletvekili tasarıya sert eleştiriler yöneltti. // Nekoliko zastupnika oštro je kritikovalo nacrt.", 'übten scharfe Kritik'),
      s('Der Bericht wirft die Frage auf, wer für die Verzögerung verantwortlich ist.', "The report raises the question of who is responsible for the delay. // Rapor, gecikmeden kimin sorumlu olduğu sorusunu doğuruyor. // Izvještaj otvara pitanje ko je odgovoran za kašnjenje.", 'wirft die Frage auf'),
    ],
    x: [
      M('word_matching', [['eine Frage', 'aufwerfen'], ['einen Vorwurf', 'erheben'], ['einen Standpunkt', 'vertreten'], ['Bedenken', 'äußern']]),
      C('vocabulary_in_context', 'Unsere Firma ___ großen Wert auf Nachhaltigkeit.', ['legt', 'stellt', 'macht'], 0),
      I('vocabulary_recall', "Which verb? eine Entscheidung ___ (to make a decision) // Hangi fiil? // Koji glagol?", ['treffen']),
    ],
  },
  2: {
    i: "Advanced nominal-verb phrases: in Betracht ziehen, zur Sprache bringen. // İleri isim-fiil öbekleri. // Napredne imeničko-glagolske veze.",
    g: ['de-g-funktionsverbgefuege-advanced', "Formal FVGs: in Betracht ziehen (consider), zur Sprache bringen (raise), Abstand nehmen von (refrain from), zum Ausdruck bringen (express). // Resmî FVG'ler. // Formalni FVG.",
      [['Wir ziehen diese Möglichkeit durchaus in Betracht.', "We are certainly considering this possibility. // Bu olasılığı kesinlikle göz önünde bulunduruyoruz. // Ovu mogućnost svakako uzimamo u obzir."]]],
    v: [w('in Betracht ziehen', 'phrase', "to consider // göz önünde bulundurmak // uzeti u obzir"), w('in Erwägung ziehen', 'phrase', "to consider (formal) // düşünmek, tartmak // razmotriti"), w('zur Sprache bringen', 'phrase', "to raise, bring up // gündeme getirmek // pokrenuti (temu)"), w('Abstand nehmen von', 'phrase', "to refrain from // vazgeçmek // odustati od", { id: 'abstand-nehmen-von' }), w('zum Ausdruck bringen', 'phrase', "to express // ifade etmek // izraziti")],
    x: [
      I('sentence_transformation', 'Mit FVG: Der Betriebsrat sprach das Thema Überstunden an.', ['Der Betriebsrat brachte das Thema Überstunden zur Sprache.']),
      I('sentence_transformation', 'Mit FVG: Die Stadt verzichtet auf die geplante Erhöhung der Gebühren.', ['Die Stadt nimmt von der geplanten Erhöhung der Gebühren Abstand.']),
      Z('multiple_blanks', 'In ihrer Rede brachte die Ministerin ihr Bedauern zum ___. Einen Rücktritt zog sie jedoch nicht in ___.', [['Ausdruck', ['Ausdruck', 'Ausdrücken', 'Sprache']], ['Betracht', ['Betracht', 'Betrachtung', 'Frage']]]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Wir nehmen von einer Klage vorerst Abstand.', 'Wir nehmen einer Klage vorerst Abstand.', 'Wir nehmen von einer Klage vorerst Abständen.'], 0),
    ],
  },
  3: {
    i: "Reading: administrative German – an official letter (fictional). // Okuma: resmî dairelerin dili – bir resmî yazı (kurgusal). // Čitanje: birokratski njemački – službeno pismo (izmišljeno).",
    g: ['de-g-funktionsverbgefuege-advanced', "Official letters stack FVGs and passive meaning: zur Kenntnis nehmen, in Anspruch nehmen, zur Anwendung kommen. // Resmî yazılar FVG'leri üst üste kullanır. // Službena pisma gomilaju FVG.",
      [['Wir bitten Sie, dies zur Kenntnis zu nehmen.', "We ask you to take note of this. // Bunu bilginize sunarız. // Molimo vas da ovo primite k znanju."]]],
    v: [w('zur Kenntnis nehmen', 'phrase', "to take note of // bilgi edinmek, dikkate almak // primiti k znanju"), w('Bezug nehmen auf', 'phrase', "to refer to // atıfta bulunmak // pozvati se na", { id: 'bezug-nehmen-auf' }), n('Anhörung', 'f', 'die Anhörungen', "hearing (opportunity to comment) // dinleme, görüş bildirme // saslušanje"), w('zur Anwendung kommen', 'phrase', "to be applied // uygulanmak // primjenjivati se")],
    r: 'behoerdendeutsch bescheid frist widerspruch',
    rd: rd('Behördendeutsch', 'professional', `
Fiktives Beispiel – Stadt Nordheim, Bürgeramt

Anhörung gemäß § 28 Verwaltungsverfahrensgesetz

Sehr geehrte Frau Petrović,

unter Bezugnahme auf Ihren Antrag vom 3. März auf Erteilung einer Sondernutzungserlaubnis für das Aufstellen von zwei Tischen und vier Stühlen vor Ihrem Café teilen wir Ihnen mit, dass beabsichtigt ist, den Antrag abzulehnen.

Bei der Prüfung ist zur Kenntnis genommen worden, dass die verbleibende Gehwegbreite nach Aufstellung des Mobiliars weniger als 1,50 Meter betragen würde. Nach den einschlägigen Richtlinien der Stadt kommt eine Erlaubnis in diesem Fall grundsätzlich nicht in Betracht, da die ungehinderte Nutzung des Gehwegs durch Fußgängerinnen und Fußgänger, insbesondere durch Personen mit Kinderwagen oder Rollstuhl, sichergestellt sein muss.

Vor Erlass einer abschließenden Entscheidung wird Ihnen hiermit Gelegenheit zur Stellungnahme gegeben. Sollten Sie von dieser Möglichkeit Gebrauch machen wollen, bitten wir um Ihre Äußerung bis zum 15. April. Es steht Ihnen frei, eine geänderte Planung – etwa mit verringerter Zahl an Sitzplätzen – zur Prüfung vorzulegen; in diesem Fall würde eine erneute Prüfung in die Wege geleitet.

Geht bis zum genannten Termin keine Stellungnahme ein, wird nach Aktenlage entschieden.

Mit freundlichen Grüßen
Im Auftrag
K. Schuster`,
      [['die Sondernutzungserlaubnis', "permit for special use (of public space) // özel kullanım izni // dozvola za posebno korištenje"], ['beabsichtigen', "to intend // niyet etmek // namjeravati"], ['einschlägig', "relevant, applicable // ilgili // relevantan|mjerodavan"], ['von etwas Gebrauch machen', "to make use of // bir şeyden yararlanmak // iskoristiti"], ['nach Aktenlage', "on the basis of the file // dosya üzerinden // na osnovu spisa"]],
      [
        q('main_idea', 'Was teilt die Behörde Frau Petrović mit?', ['Ihr Antrag soll voraussichtlich abgelehnt werden, sie darf sich aber vorher äußern.', 'Ihr Antrag ist genehmigt.', 'Sie muss eine Strafe zahlen.'], 0),
        q('specific_information', 'Warum soll der Antrag abgelehnt werden?', ['Der Gehweg wäre danach schmaler als 1,50 Meter.', 'Das Café hat keine Lizenz.', 'Die Gebühr wurde nicht bezahlt.'], 0),
        q('mc_comprehension', 'Was passiert, wenn Frau Petrović nicht antwortet?', ['Die Behörde entscheidet auf Grundlage der vorhandenen Unterlagen.', 'Der Antrag wird automatisch genehmigt.', 'Es gibt eine neue Frist.'], 0),
        q('contextual_vocabulary', '„in die Wege leiten“ bedeutet hier:', ['beginnen, veranlassen', 'ablehnen', 'beenden'], 0),
      ]),
    x: [
      M('word_matching', [['unter Bezugnahme auf', 'bezüglich'], ['kommt nicht in Betracht', 'ist nicht möglich'], ['von einer Möglichkeit Gebrauch machen', 'eine Möglichkeit nutzen'], ['in die Wege leiten', 'veranlassen']]),
    ],
  },
  4: {
    i: "Aspect in nominal-verb phrases: in Bewegung setzen / kommen / sein. // İsim-fiil öbeklerinde görünüş. // Vid u imeničko-glagolskim vezama.",
    g: ['de-g-funktionsverbgefuege-advanced', "setzen/bringen (cause) – kommen/geraten (begin) – sein/stehen (state) – zum Stillstand kommen (end). // başlatmak – başlamak – durum – bitiş. // uzrokovati – početi – stanje – kraj.",
      [['Der Skandal hat eine Lawine ins Rollen gebracht.', "The scandal set off an avalanche. // Skandal bir çığ başlattı. // Skandal je pokrenuo lavinu."]]],
    v: [w('in Gang bringen', 'phrase', "to get going // başlatmak, harekete geçirmek // pokrenuti"), w('ins Rollen kommen', 'phrase', "to get under way // yola koyulmak, başlamak // pokrenuti se"), w('zum Stillstand kommen', 'phrase', "to come to a standstill // durma noktasına gelmek // zaustaviti se"), w('in Bewegung geraten', 'phrase', "to start moving // harekete geçmek // pokrenuti se|doći u pokret")],
    x: [
      K('word_categorization', [['jemand verursacht', ['in Gang bringen', 'in Bewegung setzen', 'ins Rollen bringen']], ['etwas beginnt von selbst', ['in Gang kommen', 'in Bewegung geraten', 'ins Rollen kommen']], ['Zustand', ['in Gang sein', 'in Bewegung sein']]]),
      Z('multiple_blanks', 'Die Verhandlungen sind letzte Woche zum Stillstand ___. Ein neuer Vermittler soll sie wieder in Gang ___.', [['gekommen', ['gekommen', 'gebracht', 'gesetzt']], ['bringen', ['bringen', 'kommen', 'sein']]]),
      C('correct_sentence_selection', 'Welcher Satz beschreibt einen Zustand?', ['Seit der Wahl ist in der Partei vieles in Bewegung.', 'Die Wahl hat in der Partei vieles in Bewegung gesetzt.', 'Nach der Wahl geriet in der Partei vieles in Bewegung.'], 0),
    ],
  },
  5: {
    i: "Writing: translating administrative German into plain language. // Yazma: resmî dili sade dile çevirmek. // Pisanje: prevođenje birokratskog jezika na jednostavan jezik.",
    c: "'Leichte Sprache' (with strict rules, for people with learning difficulties) and 'Einfache Sprache' (less strict, for a broad public) are increasingly used by German authorities. // 'Leichte Sprache' ve 'Einfache Sprache' Alman kurumlarınca giderek daha çok kullanılıyor. // 'Leichte Sprache' i 'Einfache Sprache' sve više koriste njemački organi vlasti.",
    g: ['de-g-funktionsverbgefuege-advanced', "In plain language, replace FVGs with simple verbs and passive with active: kommt nicht in Betracht → ist nicht möglich. // Sade dilde FVG yerine basit fiil. // U jednostavnom jeziku FVG zamijenite običnim glagolom.",
      [['Statt „Eine Erstattung kommt nicht in Betracht“: Wir können Ihnen das Geld nicht zurückzahlen.', "Instead of 'A refund is not an option': We can't pay you the money back. // Bunun yerine: Parayı size geri ödeyemiyoruz. // Umjesto toga: Ne možemo vam vratiti novac."]]],
    v: [n('Einfache Sprache', 'f', '(kein Plural)', "plain language // sade dil // jednostavan jezik", { id: 'einfache-sprache' }), n('Leichte Sprache', 'f', '(kein Plural)', "easy-to-read language // kolay okunur dil // lako razumljiv jezik", { id: 'leichte-sprache' })],
    r: 'nominalstil behoerdendeutsch',
    x: [
      W('text_correction', "Rewrite the official letter from lesson 3 in plain German (100–130 words): active voice, short sentences, simple verbs, direct address. // Ders 3'teki resmî yazıyı sade Almancayla yeniden yazın (100–130 sözcük). // Prepišite službeno pismo iz lekcije 3 jednostavnim njemačkim (100–130 riječi).", 100, 130, ['clarity', 'task', 'formality'],
        'Liebe Frau Petrović,\n\nSie möchten vor Ihrem Café zwei Tische und vier Stühle aufstellen. Das haben Sie am 3. März beantragt. Wir haben Ihren Antrag geprüft. Wir möchten ihn leider ablehnen.\n\nDer Grund: Mit den Tischen und Stühlen wäre der Gehweg schmaler als 1,50 Meter. Dann kommen zum Beispiel Menschen mit Kinderwagen oder Rollstuhl nicht gut vorbei. Das erlauben unsere Regeln nicht.\n\nBevor wir endgültig entscheiden, können Sie uns Ihre Meinung schreiben. Bitte tun Sie das bis zum 15. April. Sie können uns auch einen neuen Plan schicken, zum Beispiel mit weniger Stühlen. Dann prüfen wir noch einmal.\n\nWenn wir bis zum 15. April nichts von Ihnen hören, entscheiden wir ohne Ihre Antwort.\n\nViele Grüße\nK. Schuster, Bürgeramt',
        ["active voice // etken çatı // aktiv", "short sentences // kısa cümleler // kratke rečenice", "all information kept // tüm bilgiler korunmuş // sve informacije zadržane"]),
      I('sentence_transformation', 'Einfacher: Eine Verlängerung der Frist kommt nicht in Betracht.', ['Wir können die Frist nicht verlängern.', 'Die Frist kann nicht verlängert werden.']),
    ],
  },
  6: {
    i: "Listening: a ministry press conference (fictional). // Dinleme: bir bakanlık basın toplantısı (kurgusal). // Slušanje: konferencija za štampu ministarstva (izmišljeno).",
    v: [n('Pressekonferenz', 'f', 'die Pressekonferenzen', "press conference // basın toplantısı // konferencija za štampu"), n('Pressesprecherin', 'f', 'die Pressesprecherinnen', "press spokeswoman // basın sözcüsü (kadın) // glasnogovornica"), w('sich nicht äußern zu', 'phrase', "to not comment on // hakkında açıklama yapmamak // ne komentarisati", { id: 'sich-nicht-aeussern-zu' })],
    r: 'ministerium stellungnahme in-betracht-ziehen',
    d: dl("Pressekonferenz des Ministeriums // Bakanlık basın toplantısı // Konferencija za štampu ministarstva", "Fictional: the spokeswoman of a state transport ministry answers journalists' questions about delays in a railway project. // Kurgusal: bir eyalet ulaştırma bakanlığı sözcüsü demiryolu projesindeki gecikmelerle ilgili soruları yanıtlıyor. // Izmišljeno: glasnogovornica pokrajinskog ministarstva saobraćaja odgovara na pitanja o kašnjenju željezničkog projekta.", [
      ['Pressesprecherin', 'Meine Damen und Herren, ich darf Sie begrüßen. Das Ministerium nimmt die aktuellen Berichte über Verzögerungen beim Ausbau der Bahnstrecke Nordheim–Südtal zur Kenntnis. Wir haben eine externe Prüfung in die Wege geleitet, deren Ergebnisse Ende des Quartals vorliegen sollen.', "Ladies and gentlemen, welcome. The ministry takes note of the current reports about delays in expanding the Nordheim–Südtal railway line. We have initiated an external review whose results are expected at the end of the quarter. // Bayanlar baylar, hoş geldiniz. Bakanlık Nordheim–Südtal demiryolu hattının genişletilmesindeki gecikmelere ilişkin güncel haberleri dikkate alıyor. Sonuçları çeyrek sonunda beklenen harici bir inceleme başlattık. // Dame i gospodo, dobro došli. Ministarstvo prima k znanju aktuelne izvještaje o kašnjenju proširenja pruge Nordheim–Südtal. Pokrenuli smo vanjsku provjeru čiji se rezultati očekuju krajem kvartala."],
      ['Journalist', 'Der Bauverband spricht von mindestens zwei Jahren Verzug. Können Sie das bestätigen?', "The construction association speaks of at least two years' delay. Can you confirm that? // İnşaat birliği en az iki yıllık gecikmeden söz ediyor. Bunu doğrulayabilir misiniz? // Građevinsko udruženje govori o najmanje dvije godine kašnjenja. Možete li to potvrditi?"],
      ['Pressesprecherin', 'Zu Zahlen, die nicht von uns stammen, äußern wir uns nicht. Ich kann Ihnen aber sagen, dass der ursprüngliche Zeitplan in seiner jetzigen Form nicht zu halten sein wird.', "We don't comment on figures that don't come from us. But I can tell you that the original schedule will not be achievable in its current form. // Bizden gelmeyen rakamlar hakkında yorum yapmıyoruz. Ama size söyleyebilirim ki orijinal takvim mevcut haliyle tutturulamayacak. // Brojke koje ne potiču od nas ne komentarišemo. Ali mogu vam reći da se prvobitni plan u sadašnjem obliku neće moći ispoštovati."],
      ['Journalistin', 'Zieht der Minister personelle Konsequenzen in Betracht?', "Is the minister considering personnel consequences? // Bakan personel değişikliğini düşünüyor mu? // Razmatra li ministar kadrovske posljedice?"],
      ['Pressesprecherin', 'Wir warten das Ergebnis der Prüfung ab. An Spekulationen beteiligen wir uns nicht. Der Minister hat jedoch deutlich zum Ausdruck gebracht, dass er größtmögliche Transparenz erwartet.', "We are waiting for the result of the review. We don't take part in speculation. However, the minister has clearly expressed that he expects the greatest possible transparency. // İncelemenin sonucunu bekliyoruz. Spekülasyonlara katılmıyoruz. Ancak bakan mümkün olan en yüksek şeffaflığı beklediğini açıkça ifade etti. // Čekamo rezultat provjere. U spekulacijama ne učestvujemo. Ministar je ipak jasno izrazio da očekuje najveću moguću transparentnost."],
    ]),
    x: [
      C('extended_listening', 'Was hat das Ministerium unternommen?', ['eine externe Prüfung veranlasst', 'den Bau gestoppt', 'den Bauverband verklagt'], 0),
      C('speaker_intention', 'Warum sagt die Sprecherin „Zu Zahlen, die nicht von uns stammen, äußern wir uns nicht“?', ['Sie will sich nicht festlegen, ohne die Zahl direkt zu bestreiten.', 'Sie kennt die Zahl nicht.', 'Sie bestätigt die zwei Jahre.'], 0),
      C('dialogue_comprehension', 'Was gibt die Sprecherin indirekt zu?', ['dass sich das Projekt verzögern wird', 'dass der Minister zurücktritt', 'dass es keine Probleme gibt'], 0),
      I('listen_type', "Write what you hear. // Duyduğunuzu yazın. // Napišite šta čujete.", ['Wir haben eine externe Prüfung in die Wege geleitet.'], { audio: 'Wir haben eine externe Prüfung in die Wege geleitet.' }),
    ],
  },
  7: {
    i: "Academic collocations: eine These aufstellen, einen Beitrag leisten. // Akademik eşdizimler. // Akademske kolokacije.",
    v: [
      w('eine These aufstellen', 'phrase', "to put forward a thesis // bir tez ortaya atmak // postaviti tezu"),
      w('einen Beitrag leisten zu', 'phrase', "to contribute to // katkıda bulunmak // dati doprinos", { id: 'einen-beitrag-leisten' }),
      w('einen Nachweis erbringen', 'phrase', "to provide proof // kanıt sunmak // pružiti dokaz"),
      w('eine Unterscheidung treffen', 'phrase', "to make a distinction // ayrım yapmak // napraviti razliku"),
      w('Schlussfolgerungen ziehen', 'phrase', "to draw conclusions // sonuç çıkarmak // izvući zaključke"),
      w('unter Beweis stellen', 'phrase', "to demonstrate, prove // kanıtlamak // dokazati"),
      w('in Frage stellen', 'phrase', "to question, call into question // sorgulamak // dovesti u pitanje"),
    ],
    r: 'eine-frage-aufwerfen einen-standpunkt-vertreten',
    s: [
      s('Die Autorin stellt die These auf, dass Mehrsprachigkeit die Konzentration fördert.', "The author puts forward the thesis that multilingualism promotes concentration. // Yazar çok dilliliğin konsantrasyonu artırdığı tezini ortaya atıyor. // Autorica postavlja tezu da višejezičnost podstiče koncentraciju.", 'stellt die These auf'),
      s('Aus so wenigen Fällen lassen sich keine allgemeinen Schlussfolgerungen ziehen.', "No general conclusions can be drawn from so few cases. // Bu kadar az vakadan genel sonuçlar çıkarılamaz. // Iz tako malo slučajeva ne mogu se izvući opći zaključci.", 'Schlussfolgerungen ziehen'),
    ],
    x: [
      M('word_matching', [['eine These', 'aufstellen'], ['einen Nachweis', 'erbringen'], ['eine Unterscheidung', 'treffen'], ['Schlussfolgerungen', 'ziehen']]),
      Z('multiple_blanks', 'Die Studie ___ einen wichtigen Beitrag zur Debatte. Sie stellt allerdings die bisherige Methode in ___.', [['leistet', ['leistet', 'macht', 'gibt']], ['Frage', ['Frage', 'Betracht', 'Kritik']]]),
      C('synonym_selection', 'Was bedeutet „unter Beweis stellen“?', ['zeigen, dass man etwas kann', 'etwas verstecken', 'etwas bezweifeln'], 0),
    ],
  },
  8: {
    i: "Speaking: making a formal statement. // Konuşma: resmî bir açıklama yapmak. // Govor: davanje formalne izjave.",
    v: [w('eine Erklärung abgeben', 'phrase', "to make a statement // açıklama yapmak // dati izjavu"), w('Stellung nehmen zu', 'phrase', "to comment on, take a position on // görüş bildirmek // zauzeti stav", { id: 'stellung-nehmen-zu' })],
    r: 'zum-ausdruck-bringen zur-kenntnis-nehmen in-die-wege-leiten abstand-nehmen-von',
    x: [
      P('presentation', { q: 'Sie sind Sprecherin oder Sprecher eines Sportvereins. Bei einem Jugendturnier kam es zu rassistischen Rufen von Zuschauern. Geben Sie eine kurze formelle Erklärung ab (ca. 1 Minute): Bedauern ausdrücken, Fakten nennen, Maßnahmen ankündigen.', model: 'Sehr geehrte Damen und Herren, im Namen des Vereins möchte ich zu den Vorfällen beim Jugendturnier am vergangenen Samstag Stellung nehmen. Wir haben zur Kenntnis nehmen müssen, dass einzelne Zuschauer Spieler der Gastmannschaft rassistisch beleidigt haben. Wir bringen unser tiefes Bedauern zum Ausdruck und haben uns bei den betroffenen Jugendlichen und ihrem Verein persönlich entschuldigt. Der Vorstand hat bereits folgende Schritte in die Wege geleitet: Die betreffenden Personen erhalten ein Stadionverbot, und wir werden gemeinsam mit einer Beratungsstelle Workshops für Trainer und Eltern anbieten. Rassismus hat in unserem Verein keinen Platz.' }),
      C('appropriate_response', 'Ein Journalist fragt nach Details eines laufenden Verfahrens. Welche Antwort ist professionell?', ['Zu laufenden Verfahren können wir uns leider nicht äußern.', 'Das geht Sie nichts an.', 'Keine Ahnung, fragen Sie wen anders.'], 0),
    ],
  },
  9: {
    i: "Writing: an official statement. // Yazma: resmî bir açıklama. // Pisanje: službena izjava.",
    g: ['de-g-funktionsverbgefuege-advanced', "Official statements: zur Kenntnis nehmen, in die Wege leiten, zum Ausdruck bringen, Konsequenzen ziehen – formal but precise. // Resmî açıklamalar: resmî ama kesin. // Službene izjave: formalno, ali precizno.",
      [['Wir haben aus dem Vorfall die notwendigen Konsequenzen gezogen.', "We have drawn the necessary consequences from the incident. // Olaydan gerekli sonuçları çıkardık. // Iz incidenta smo izvukli potrebne posljedice."]]],
    v: [w('Konsequenzen ziehen', 'phrase', "to take action, draw consequences // gereğini yapmak // izvući posljedice"), w('mit Nachdruck', 'phrase', "emphatically // ısrarla, vurgulayarak // odlučno|naglašeno")],
    r: 'eine-erklaerung-abgeben kritik-ueben bedenken-aeussern',
    x: [
      W('formal_email', "Write an official statement (150–180 words) by a fictional company whose customer data were briefly accessible online. Include: what happened, what is known/unknown, measures taken, contact. Use at least four Funktionsverbgefüge. // Müşteri verileri kısa süre çevrimiçi erişilebilir olan kurgusal bir şirket adına resmî açıklama yazın (150–180 sözcük). // Napišite službenu izjavu (150–180 riječi) izmišljene firme čiji su podaci kupaca kratko bili dostupni na internetu.", 150, 180, ['structure', 'vocabulary', 'formality', 'task'],
        'Stellungnahme der Muster Online GmbH (fiktives Beispiel)\n\nAm 12. Mai haben wir zur Kenntnis nehmen müssen, dass aufgrund eines Konfigurationsfehlers Kundendaten für etwa drei Stunden ohne Passwortschutz abrufbar waren. Betroffen waren Namen und Lieferadressen; Zahlungsdaten waren nach bisherigem Kenntnisstand nicht betroffen. Ob Unbefugte tatsächlich auf die Daten zugegriffen haben, wird derzeit noch geprüft.\n\nWir haben unmittelbar nach Bekanntwerden folgende Maßnahmen in die Wege geleitet: Der Fehler wurde behoben, die zuständige Datenschutzaufsichtsbehörde wurde informiert, und ein externes Sicherheitsunternehmen wurde mit einer umfassenden Prüfung beauftragt. Alle betroffenen Kundinnen und Kunden werden in den kommenden Tagen persönlich benachrichtigt.\n\nWir bringen unser ausdrückliches Bedauern zum Ausdruck. Wir nehmen den Vorfall sehr ernst und werden aus den Ergebnissen der Prüfung die notwendigen Konsequenzen ziehen.\n\nFür Fragen steht Ihnen unser Kundenservice unter datenschutz@muster-online.example zur Verfügung.',
        ["facts – unknowns – measures – contact // olgular – bilinmeyenler – önlemler – iletişim // činjenice – nepoznanice – mjere – kontakt", "four FVGs // dört FVG // četiri FVG", "no speculation // spekülasyon yok // bez spekulacija"]),
    ],
  },
  10: {
    i: "Review: collocations and nominal-verb phrases. // Tekrar: eşdizimler ve isim-fiil öbekleri. // Ponavljanje: kolokacije i imeničko-glagolske veze.",
    g: ['de-g-funktionsverbgefuege', "Active/passive pairs: zur Verfügung stellen ↔ stehen, zur Diskussion stellen ↔ stehen, unter Druck setzen ↔ stehen. // Etken/edilgen çiftleri. // Aktivni/pasivni parovi.",
      [['Mehrere Varianten stehen zur Diskussion.', "Several options are under discussion. // Birkaç seçenek tartışılıyor. // Nekoliko varijanti je u razmatranju."]]],
    r: 'kritik-ueben einen-vorwurf-erheben eine-frage-aufwerfen wert-legen-auf in-betracht-ziehen zur-sprache-bringen abstand-nehmen-von zur-kenntnis-nehmen bezug-nehmen-auf in-gang-bringen zum-stillstand-kommen eine-these-aufstellen einen-beitrag-leisten schlussfolgerungen-ziehen stellung-nehmen-zu konsequenzen-ziehen',
    x: [
      I('sentence_transformation', 'Einfaches Verb: Der Bericht nimmt auf frühere Studien Bezug.', ['Der Bericht bezieht sich auf frühere Studien.']),
      I('sentence_transformation', 'Mit FVG und „stehen“: Für Fragen ist Frau Kaya erreichbar.', ['Für Fragen steht Frau Kaya zur Verfügung.']),
      M('definition_matching', [['zur Sprache bringen', 'ein Thema ansprechen'], ['Abstand nehmen von', 'auf etwas verzichten'], ['in Erwägung ziehen', 'über etwas nachdenken, es als Möglichkeit sehen'], ['zur Anwendung kommen', 'angewendet werden']]),
      Z('multiple_blanks', 'Die Kommission hat Bedenken ___. Der Minister hat daraufhin von seinem Plan Abstand ___.', [['geäußert', ['geäußert', 'gestellt', 'gezogen']], ['genommen', ['genommen', 'gebracht', 'gesetzt']]]),
    ],
  },
};
