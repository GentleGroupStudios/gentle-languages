const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Limiting language: bedingt, teilweise, unter Umständen. // Sınırlayıcı dil. // Ograničavajući jezik.",
    v: [
      w('bedingt', 'adjective', "to a limited extent, conditionally // kısmen, koşullu olarak // uslovno|djelimično", { id: 'bedingt' }),
      w('weitgehend', 'adverb', "largely // büyük ölçüde // uveliko|većinom"),
      w('im Großen und Ganzen', 'phrase', "on the whole // genel olarak // u cjelini|uglavnom"),
      w('in gewissem Maße', 'phrase', "to a certain extent // belli ölçüde // u određenoj mjeri"),
      w('mit Einschränkungen', 'phrase', "with reservations // çekincelerle // uz ograničenja|uz rezerve"),
      w('in der Regel', 'phrase', "as a rule // kural olarak, genellikle // u pravilu", { id: 'in-der-regel' }),
    ],
    r: 'unter-umstaenden tendenziell pauschal verallgemeinern',
    s: [
      s('Die Ergebnisse lassen sich nur bedingt auf andere Länder übertragen.', "The results can only to a limited extent be transferred to other countries. // Sonuçlar diğer ülkelere ancak kısmen aktarılabilir. // Rezultati se mogu samo djelimično prenijeti na druge zemlje.", 'bedingt'),
      s('Im Großen und Ganzen stimme ich Ihnen zu, mit Einschränkungen beim Zeitplan.', "On the whole I agree with you, with reservations about the schedule. // Genel olarak size katılıyorum, takvim konusunda çekincelerim var. // U cjelini se slažem s vama, uz rezerve što se tiče rasporeda.", 'Im Großen und Ganzen'),
    ],
    x: [
      K('word_categorization', [['fast vollständig', ['weitgehend', 'im Großen und Ganzen', 'in der Regel']], ['nur teilweise', ['bedingt', 'in gewissem Maße', 'mit Einschränkungen']]]),
      I('sentence_transformation', 'Weniger pauschal: Jugendliche lesen keine Bücher mehr.', ['Jugendliche lesen tendenziell weniger Bücher.', 'Viele Jugendliche lesen weniger Bücher als früher.', 'Jugendliche lesen in der Regel weniger Bücher.']),
      C('synonym_selection', 'Was bedeutet „weitgehend“?', ['zum großen Teil', 'überhaupt nicht', 'weit entfernt'], 0),
    ],
  },
  2: {
    i: "Restricting statements: soweit, sofern, insoweit. // İfadeleri sınırlamak. // Ograničavanje izjava.",
    g: ['de-g-restrictive-clauses', "soweit (as far as), sofern (provided that), insoweit/insofern … als (to the extent that) – verb at the end. // soweit, sofern, insofern … als – fiil sonda. // soweit, sofern, insofern … als – glagol na kraju.",
      [['Soweit bekannt, wurden keine Daten gestohlen.', "As far as is known, no data were stolen. // Bilindiği kadarıyla hiçbir veri çalınmadı. // Koliko je poznato, nikakvi podaci nisu ukradeni."]]],
    v: [w('soweit', 'conjunction', "as far as // … kadarıyla // koliko", { id: 'soweit' }), w('insofern … als', 'phrase', "to the extent that // … ölçüde ki // utoliko što", { id: 'insofern-als' }), w('sofern nicht anders angegeben', 'phrase', "unless otherwise stated // aksi belirtilmedikçe // ako nije drugačije navedeno")],
    r: 'sofern',
    x: [
      Z('multiple_blanks', '___ ich das beurteilen kann, ist der Vertrag fair. Er ist nur ___ problematisch, als die Kündigungsfrist sehr lang ist.', [['Soweit', ['Soweit', 'Sofern', 'Insofern']], ['insofern', ['insofern', 'soweit', 'sofern']]]),
      I('sentence_transformation', 'Mit „sofern“: Wenn Sie einverstanden sind, beginnen wir morgen.', ['Sofern Sie einverstanden sind, beginnen wir morgen.']),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Soweit ich informiert bin, beginnt der Kurs im Mai.', 'Soweit bin ich informiert, beginnt der Kurs im Mai.', 'Soweit ich bin informiert, beginnt der Kurs im Mai.'], 0),
    ],
  },
  3: {
    i: "Reading: a position paper with qualified claims (fictional). // Okuma: koşullu iddialar içeren bir tutum belgesi. // Čitanje: dokument o stavu s ograničenim tvrdnjama.",
    g: ['de-g-restrictive-clauses', "Position papers qualify demands: sofern, soweit möglich, es sei denn, grundsätzlich (= with exceptions). // Tutum belgeleri talepleri sınırlandırır. // Dokumenti o stavu ograničavaju zahtjeve.",
      [['Grundsätzlich sollen alle Kurse barrierefrei sein, soweit dies baulich möglich ist.', "In principle all courses should be accessible, as far as this is structurally possible. // İlke olarak tüm kurslar, yapısal olarak mümkün olduğu ölçüde engelsiz olmalı. // U načelu svi kursevi trebaju biti pristupačni, koliko je to građevinski moguće."]]],
    v: [n('Positionspapier', 'n', 'die Positionspapiere', "position paper // tutum belgesi // dokument o stavu"), w('grundsätzlich', 'adverb', "in principle (with possible exceptions) // ilke olarak // u načelu", { id: 'grundsaetzlich-prinzip' }), w('soweit möglich', 'phrase', "as far as possible // mümkün olduğunca // koliko je moguće")],
    r: 'vorbehaltlich ausnahme voraussetzung',
    rd: rd('Ein Positionspapier', 'professional', `
Fiktives Beispiel – Positionspapier des Studierendenrats der Hochschule Nordheim zur Aufzeichnung von Vorlesungen

1. Grundsatz
Der Studierendenrat fordert, dass Vorlesungen grundsätzlich aufgezeichnet und den Studierenden für die Dauer des Semesters online zur Verfügung gestellt werden. Aufzeichnungen erleichtern es insbesondere Studierenden mit Kindern, mit Nebenjob oder mit gesundheitlichen Einschränkungen, dem Studium zu folgen.

2. Einschränkungen
Diese Forderung gilt nur, soweit keine rechtlichen Gründe entgegenstehen. Lehrende, die nicht aufgezeichnet werden möchten, sollen dies begründet ablehnen können; die Entscheidung liegt in diesem Fall beim Fachbereich. Seminare und Veranstaltungen, in denen Studierende persönliche Erfahrungen teilen, sind ausdrücklich ausgenommen, es sei denn, alle Teilnehmenden stimmen der Aufzeichnung zu.

3. Datenschutz
Aufzeichnungen sollen, soweit möglich, nur die Lehrperson und die Präsentation zeigen. Wortbeiträge von Studierenden werden nur aufgenommen, sofern diese vorher eingewilligt haben.

4. Präsenz
Der Studierendenrat betont, dass Aufzeichnungen die Präsenzlehre nicht ersetzen, sondern ergänzen sollen. Insofern teilen wir die Sorge einiger Lehrender, leere Hörsäle könnten den Austausch erschweren. Die Erfahrung anderer Hochschulen deutet allerdings darauf hin, dass die Anwesenheit nur geringfügig sinkt – sofern die Präsenzveranstaltung einen Mehrwert bietet, etwa durch Diskussion oder Übungen.

5. Umsetzung
Wir schlagen vor, das Modell zunächst für zwei Semester in ausgewählten Studiengängen zu erproben und anschließend zu bewerten.`,
      [['entgegenstehen', "to stand in the way of // engel olmak // stajati na putu"], ['ausgenommen', "excepted, exempt // hariç tutulmuş // izuzet"], ['einwilligen', "to consent // rıza göstermek // pristati"], ['geringfügig', "slightly, marginally // çok az // neznatno"]],
      [
        q('main_idea', 'Was fordert der Studierendenrat?', ['Vorlesungen sollen grundsätzlich aufgezeichnet werden – mit klaren Ausnahmen und Bedingungen.', 'Alle Lehrveranstaltungen sollen nur noch online stattfinden.', 'Aufzeichnungen sollen verboten werden.'], 0),
        q('specific_information', 'Wann dürfen Seminare mit persönlichen Erfahrungen aufgezeichnet werden?', ['nur wenn alle Teilnehmenden zustimmen', 'immer', 'nie, ohne Ausnahme'], 0),
        q('mc_comprehension', 'Wie geht das Papier mit der Sorge um leere Hörsäle um?', ['Es teilt sie teilweise, verweist aber auf Erfahrungen mit nur geringem Rückgang.', 'Es ignoriert sie.', 'Es hält sie für völlig berechtigt und zieht die Forderung zurück.'], 0),
        TF('Das Papier schlägt vor, das Modell sofort an der ganzen Hochschule einzuführen.', false),
      ]),
    x: [
      M('word_matching', [['grundsätzlich', 'im Prinzip, aber mit Ausnahmen'], ['soweit keine rechtlichen Gründe entgegenstehen', 'wenn das Recht es erlaubt'], ['es sei denn, alle stimmen zu', 'außer im Fall allgemeiner Zustimmung'], ['sofern sie eingewilligt haben', 'unter der Bedingung ihrer Zustimmung']]),
    ],
  },
  4: {
    i: "Expressing exceptions: außer dass, nur dass, es sei denn. // İstisnaları ifade etmek. // Izražavanje izuzetaka.",
    g: ['de-g-restrictive-clauses', "außer dass / nur dass = actual exception (verb last); es sei denn = possible exception (verb second). // gerçek istisna / olası istisna. // stvarni / mogući izuzetak.",
      [['Alles lief gut, nur dass der Zug Verspätung hatte.', "Everything went well, except that the train was late. // Her şey iyi gitti, sadece tren gecikti. // Sve je prošlo dobro, samo što je voz kasnio."]]],
    v: [w('außer dass', 'conjunction', "except that // … dışında // osim što", { id: 'ausser-dass' }), w('nur dass', 'conjunction', "only that, except that // sadece … ki // samo što", { id: 'nur-dass' })],
    r: 'es-sei-denn ausnahme',
    x: [
      I('sentence_transformation', 'Mit „es sei denn“: Ich komme mit, außer wenn ich arbeiten muss.', ['Ich komme mit, es sei denn, ich muss arbeiten.']),
      I('sentence_transformation', 'Mit „nur dass“: Die Wohnung ist toll. Aber sie ist etwas laut.', ['Die Wohnung ist toll, nur dass sie etwas laut ist.']),
      C('correct_sentence_selection', 'Welcher Satz beschreibt eine tatsächliche Ausnahme?', ['Die Prüfung war leicht, außer dass die letzte Aufgabe sehr lang war.', 'Die Prüfung wird leicht, es sei denn, der Lehrer ändert sie.', 'Die Prüfung wird leicht, sofern wir lernen.'], 0),
      Z('fill_blank', 'Wir treffen uns um acht, es sei ___, jemand hat einen besseren Vorschlag.', [['denn', ['denn', 'dass', 'wenn']]]),
    ],
  },
  5: {
    i: "Listening: an expert hearing in a parliamentary committee (fictional). // Dinleme: meclis komisyonunda uzman dinlemesi. // Slušanje: saslušanje stručnjaka u odboru.",
    v: [n('Sachverständige', 'f', 'die Sachverständigen', "expert witness (female) // bilirkişi (kadın) // vještakinja|stručnjakinja"), w('nach meinem Kenntnisstand', 'phrase', "to my knowledge // bildiğim kadarıyla // prema mom saznanju"), w('mit Vorbehalt', 'phrase', "with reservations // çekinceyle // s rezervom")],
    r: 'ausschuss anhoerung soweit',
    d: dl("Anhörung im Ausschuss // Komisyonda dinleme // Saslušanje u odboru", "Fictional hearing: a member of a state parliament questions an expert about a planned ban on gas heating in new buildings. // Kurgusal dinleme: bir eyalet milletvekili yeni binalarda doğalgazlı ısıtma yasağı hakkında bir uzmanı sorguluyor. // Izmišljeno saslušanje: zastupnik ispituje stručnjakinju o planiranoj zabrani plinskog grijanja u novogradnji.", [
      ['Abgeordneter', 'Frau Dr. Lindner, sind Wärmepumpen in Neubauten grundsätzlich die bessere Lösung?', "Dr Lindner, are heat pumps in new buildings fundamentally the better solution? // Dr. Lindner, yeni binalarda ısı pompaları temelde daha iyi bir çözüm mü? // Dr. Lindner, jesu li toplotne pumpe u novogradnji u načelu bolje rješenje?"],
      ['Dr. Lindner', 'In der Regel ja, sofern das Gebäude gut gedämmt ist. Soweit ich die Studienlage überblicke, sind die Betriebskosten dann meist niedriger, und die Emissionen sinken – vorausgesetzt, der Strom stammt zunehmend aus erneuerbaren Quellen.', "As a rule yes, provided the building is well insulated. As far as I can survey the research, running costs are then usually lower and emissions fall – provided electricity increasingly comes from renewable sources. // Kural olarak evet, bina iyi yalıtılmışsa. Araştırmaları gözden geçirebildiğim kadarıyla işletme maliyetleri genellikle daha düşük ve emisyonlar azalıyor – elektrik giderek yenilenebilir kaynaklardan geliyorsa. // U pravilu da, pod uslovom da je zgrada dobro izolovana. Koliko ja mogu pregledati istraživanja, pogonski troškovi su tada uglavnom niži, a emisije opadaju – pod uslovom da struja sve više dolazi iz obnovljivih izvora."],
      ['Abgeordneter', 'Also können Sie ein Verbot von Gasheizungen uneingeschränkt empfehlen?', "So you can recommend a ban on gas heating without reservation? // Yani doğalgazlı ısıtma yasağını kayıtsız şartsız önerebilir misiniz? // Dakle, možete bez ograda preporučiti zabranu plinskog grijanja?"],
      ['Dr. Lindner', 'Uneingeschränkt nicht. Ich würde es nur mit Vorbehalt empfehlen. Es gibt Sonderfälle – etwa sehr kleine Gebäude oder Standorte, an denen ein Wärmenetz geplant ist. Für diese bräuchte es Ausnahmen, es sei denn, man will Fehlinvestitionen riskieren.', "Not without reservation. I would only recommend it with reservations. There are special cases – for instance very small buildings or locations where a heating network is planned. These would need exceptions, unless you want to risk bad investments. // Kayıtsız şartsız hayır. Ancak çekinceyle önerirdim. Özel durumlar var – örneğin çok küçük binalar ya da ısı şebekesi planlanan yerler. Bunlar için istisnalar gerekir, yanlış yatırım riskini almak istemiyorsanız. // Bez ograda ne. Preporučila bih to samo s rezervom. Postoje posebni slučajevi – npr. vrlo male zgrade ili lokacije gdje je planirana toplovodna mreža. Za njih bi trebali izuzeci, osim ako želite rizikovati pogrešne investicije."],
      ['Abgeordneter', 'Und die Kosten für Bauherren?', "And the costs for builders? // Peki yapı sahipleri için maliyetler? // A troškovi za investitore?"],
      ['Dr. Lindner', 'Die Anschaffung ist teurer, das ist richtig. Ob sich das über die Lebensdauer ausgleicht, hängt stark von den Energiepreisen ab – und die kann nach meinem Kenntnisstand niemand seriös für zwanzig Jahre vorhersagen.', "The purchase is more expensive, that's true. Whether it evens out over the lifetime depends heavily on energy prices – and to my knowledge nobody can seriously predict those for twenty years. // Satın alma daha pahalı, bu doğru. Bunun ömür boyu dengelenip dengelenmeyeceği büyük ölçüde enerji fiyatlarına bağlı – ve bildiğim kadarıyla kimse bunları yirmi yıl için ciddi biçimde öngöremez. // Nabavka je skuplja, to je tačno. Hoće li se to izravnati tokom vijeka trajanja, jako zavisi od cijena energije – a njih, prema mom saznanju, niko ne može ozbiljno predvidjeti za dvadeset godina."],
    ]),
    x: [
      C('extended_listening', 'Unter welcher Bedingung hält Dr. Lindner Wärmepumpen für die bessere Lösung?', ['wenn das Gebäude gut gedämmt ist', 'immer und überall', 'nur in Altbauten'], 0),
      C('extended_listening', 'Für welche Fälle fordert sie Ausnahmen?', ['sehr kleine Gebäude und Standorte mit geplantem Wärmenetz', 'alle Einfamilienhäuser', 'Bürogebäude'], 0),
      C('speaker_intention', 'Warum antwortet Dr. Lindner so vorsichtig?', ['Sie will keine Aussage treffen, die über die Studienlage hinausgeht.', 'Sie hat keine Meinung.', 'Sie will das Gesetz verhindern.'], 0),
      I('listen_type', "Write what you hear. // Duyduğunuzu yazın. // Napišite šta čujete.", ['Ich würde es nur mit Vorbehalt empfehlen.'], { audio: 'Ich würde es nur mit Vorbehalt empfehlen.' }),
    ],
  },
  6: {
    i: "Dialogue: Yes, but only on condition that … – negotiating conditions. // Diyalog: Evet, ama sadece şu koşulla … // Dijalog: Da, ali samo pod uslovom …",
    g: ['de-g-restrictive-clauses', "Agree conditionally: Einverstanden, sofern …; Ja, unter der Bedingung, dass …; Gern, es sei denn … // Koşullu kabul. // Uslovni pristanak.",
      [['Ich bin einverstanden, unter der Bedingung, dass wir das schriftlich festhalten.', "I agree, on condition that we put it in writing. // Kabul ediyorum, yazılı olarak kayda geçirmemiz şartıyla. // Slažem se, pod uslovom da to zapišemo."]]],
    v: [w('unter der Bedingung, dass', 'phrase', "on condition that // … şartıyla // pod uslovom da", { id: 'unter-der-bedingung-dass' }), vb('festhalten', 'hält fest|hielt fest|hat festgehalten', "to record, put down in writing // kayda geçirmek // zabilježiti|fiksirati", { id: 'festhalten-schriftlich' })],
    r: 'sofern voraussetzung',
    d: dl("Ja, aber nur unter der Bedingung … // Evet, ama sadece şu koşulla … // Da, ali samo pod uslovom …", "Team leader Herr Wolff asks Amira to take over a new project; she agrees with conditions. // Ekip lideri Herr Wolff, Amira'dan yeni bir projeyi üstlenmesini istiyor; o koşullu kabul ediyor. // Voditelj tima gospodin Wolff traži od Amire da preuzme novi projekat; ona pristaje uz uslove.", [
      ['Herr Wolff', 'Frau Haddad, ich würde Ihnen gern die Leitung des neuen Kundenprojekts übertragen. Was meinen Sie?', "Ms Haddad, I'd like to hand you the lead of the new client project. What do you think? // Bayan Haddad, yeni müşteri projesinin yönetimini size vermek istiyorum. Ne dersiniz? // Gospođo Haddad, rado bih vam prepustio vođenje novog projekta za klijenta. Šta mislite?"],
      ['Amira', 'Das freut mich sehr. Grundsätzlich mache ich das gern – allerdings nur unter der Bedingung, dass ich dafür von der Messeplanung entlastet werde.', "I'm very pleased. In principle I'm happy to do it – but only on condition that I'm relieved of the trade-fair planning. // Çok sevindim. İlke olarak seve seve yaparım – ama sadece fuar planlamasından muaf tutulmam şartıyla. // Jako mi je drago. U načelu to rado radim – ali samo pod uslovom da budem rasterećena planiranja sajma."],
      ['Herr Wolff', 'Das lässt sich machen, soweit Herr Becker die Messe übernehmen kann. Ich spreche mit ihm.', "That can be done, as far as Mr Becker can take over the fair. I'll talk to him. // Bu yapılabilir, Herr Becker fuarı üstlenebildiği ölçüde. Onunla konuşurum. // To se može, koliko gospodin Becker može preuzeti sajam. Razgovarat ću s njim."],
      ['Amira', 'Danke. Und ich bräuchte eine zweite Person im Team, zumindest für die ersten drei Monate.', "Thanks. And I'd need a second person on the team, at least for the first three months. // Teşekkürler. Ve ekipte ikinci bir kişiye ihtiyacım olur, en azından ilk üç ay. // Hvala. I trebala bi mi još jedna osoba u timu, barem prva tri mjeseca."],
      ['Herr Wolff', 'Drei Monate sind okay, es sei denn, das Budget wird gekürzt – dann müssten wir neu verhandeln.', "Three months is OK, unless the budget gets cut – then we'd have to renegotiate. // Üç ay olur, bütçe kesilmedikçe – o zaman yeniden görüşmemiz gerekir. // Tri mjeseca su u redu, osim ako se budžet smanji – onda bismo morali ponovo pregovarati."],
      ['Amira', 'Einverstanden. Könnten wir das kurz schriftlich festhalten?', "Agreed. Could we briefly put that in writing? // Anlaştık. Bunu kısaca yazılı olarak kayda geçirebilir miyiz? // Dogovoreno. Možemo li to kratko zapisati?"],
    ]),
    x: [
      C('dialogue_comprehension', 'Welche zwei Bedingungen stellt Amira?', ['Entlastung von der Messeplanung und eine zweite Person im Team', 'mehr Gehalt und Homeoffice', 'ein neues Büro und einen Dienstwagen'], 0),
      C('dialogue_comprehension', 'Unter welchem Vorbehalt stimmt Herr Wolff der zweiten Person zu?', ['dass das Budget nicht gekürzt wird', 'dass Amira länger arbeitet', 'dass Herr Becker zustimmt'], 0),
      R('roleplay', "Your landlord offers to renew your contract with a rent increase. Agree only with conditions. // Ev sahibiniz kira artışıyla sözleşmeyi yenilemeyi teklif ediyor. Koşullu kabul edin. // Stanodavac nudi produženje ugovora uz povećanje stanarine. Pristanite uz uslove.", [
        ['Vermieter', 'Ich verlängere gern Ihren Vertrag – allerdings mit fünf Prozent mehr Miete.', "I'm happy to extend your contract – but with five per cent more rent. // Sözleşmenizi memnuniyetle uzatırım – ama yüzde beş daha fazla kirayla. // Rado vam produžujem ugovor – ali uz pet posto veću stanarinu."],
        LT(['Grundsätzlich bin ich einverstanden, sofern das undichte Fenster im Bad vorher repariert wird.', 'Okay, alles klar.', 'Auf keinen Fall.'], 0),
        ['Vermieter', 'Das Fenster wollte ich ohnehin machen lassen.', "I was going to have the window done anyway. // Pencereyi zaten yaptıracaktım. // Prozor sam ionako htio popraviti."],
        LT(['Gut, dann unterschreibe ich – unter der Bedingung, dass wir den Reparaturtermin schriftlich festhalten.', 'Dann eben nicht.', 'Das glaube ich nicht.'], 0),
      ]),
    ],
  },
  7: {
    i: "Precision instead of vagueness. // Belirsizlik yerine kesinlik. // Preciznost umjesto nejasnoće.",
    v: [
      w('schwammig', 'adjective', "woolly, vague // muğlak // mutan|nejasan"),
      vb('präzisieren', 'präzisiert|präzisierte|hat präzisiert', "to specify, make precise // netleştirmek // precizirati"),
      w('beziffern', 'verb', "to put a figure on // rakamla ifade etmek // izraziti brojkom"),
      w('konkretisieren', 'verb', "to make concrete // somutlaştırmak // konkretizovati"),
      n('Größenordnung', 'f', 'die Größenordnungen', "order of magnitude // büyüklük derecesi // red veličine"),
      w('nichtssagend', 'adjective', "meaningless, empty // boş, bir şey ifade etmeyen // besadržajan"),
    ],
    r: 'vage pauschal',
    s: [
      s('Können Sie die Kosten zumindest grob beziffern?', "Can you at least roughly put a figure on the costs? // Maliyetleri en azından kabaca rakamla ifade edebilir misiniz? // Možete li troškove barem okvirno izraziti brojkom?", 'beziffern'),
      s('„Viele Leute“ ist zu schwammig – bitte präzisieren Sie die Größenordnung.', "'Many people' is too vague – please specify the order of magnitude. // 'Birçok insan' çok muğlak – lütfen büyüklüğü netleştirin. // 'Mnogo ljudi' je preneodređeno – molim vas precizirajte red veličine.", 'schwammig'),
    ],
    x: [
      M('word_matching', [['viele Leute', 'rund 40 Prozent der Befragten'], ['bald', 'bis Ende März'], ['ziemlich teuer', 'etwa 12.000 Euro'], ['in letzter Zeit', 'seit Januar']]),
      I('sentence_transformation', 'Präziser formulieren: Das Projekt hat irgendwie Probleme.', ['Das Projekt liegt drei Wochen hinter dem Zeitplan.', 'Das Projekt hat Probleme mit dem Zeitplan und dem Budget.']),
      C('scenario_decision', 'In einem Bericht steht: „Die Maßnahme war eher erfolgreich.“ Was sollte man nachfragen?', ['Woran wurde der Erfolg gemessen, und in welcher Größenordnung?', 'Wer hat den Bericht geschrieben?', 'Gar nichts, das ist präzise genug.'], 0),
    ],
  },
  8: {
    i: "Speaking: standing up to critical questions. // Konuşma: eleştirel sorulara dayanmak. // Govor: odolijevanje kritičkim pitanjima.",
    v: [w('in die Enge treiben', 'phrase', "to corner someone // köşeye sıkıştırmak // stjerati u ćošak"), w('Das ist ein berechtigter Punkt.', 'phrase', "That's a fair point. // Bu haklı bir nokta. // To je opravdana primjedba.", { id: 'das-ist-ein-berechtigter-punkt' }), vb('standhalten', 'hält stand|hielt stand|hat standgehalten', "to withstand // dayanmak // odoljeti|izdržati")],
    r: 'ausweichen mit-vorbehalt soweit',
    x: [
      R('interactive_conversation', "You presented a plan to introduce a car-free day in your town centre once a month. A sceptical journalist questions you. Answer precisely, admit limits, don't evade. // Şehir merkezinde ayda bir arabasız gün planını sundunuz. Şüpheci bir gazeteci sizi sorguluyor. // Predstavili ste plan za dan bez automobila u centru jednom mjesečno. Skeptični novinar vas ispituje.", [
        ['Journalistin', 'Die Geschäfte im Zentrum befürchten Umsatzeinbußen. Was sagen Sie den Händlern?', "Shops in the centre fear losses in sales. What do you say to the retailers? // Merkezdeki dükkanlar satış kaybından korkuyor. Esnafa ne söylersiniz? // Trgovine u centru strahuju od pada prometa. Šta kažete trgovcima?"],
        LT(['Das ist ein berechtigter Punkt. Soweit wir Erfahrungen aus anderen Städten kennen, sinken die Umsätze nicht, sofern der Tag mit einem Programm verbunden ist. Garantieren kann ich das aber nicht – deshalb wollen wir es zunächst testen.', 'Das ist nicht mein Problem.', 'Die Händler übertreiben immer.'], 0),
        ['Journalistin', 'Und wie viel kostet das Ganze?', "And how much does the whole thing cost? // Peki hepsi ne kadar tutuyor? // A koliko sve to košta?"],
        LT(['Wir rechnen mit rund 15.000 Euro pro Aktionstag, vor allem für Absperrungen und Personal. Die genaue Summe legen wir dem Rat im Mai vor.', 'Nicht viel.', 'Darüber möchte ich nicht sprechen.'], 0),
      ]),
      C('appropriate_response', 'Ein Kritiker fragt etwas, das Sie nicht wissen. Was ist die beste Reaktion?', ['Das kann ich Ihnen im Moment nicht seriös beantworten; ich reiche die Zahl gern nach.', 'Ich erfinde schnell eine Zahl.', 'Ich wechsle das Thema.'], 0),
    ],
  },
  9: {
    i: "Writing: a qualified recommendation. // Yazma: koşullu bir tavsiye. // Pisanje: uslovna preporuka.",
    g: ['de-g-restrictive-clauses', "A recommendation names conditions (sofern, vorausgesetzt), limits (soweit, nur bedingt) and exceptions (es sei denn, außer). // Tavsiye koşulları, sınırları ve istisnaları belirtir. // Preporuka navodi uslove, granice i izuzetke.",
      [['Wir empfehlen die Einführung, sofern die Finanzierung für mindestens zwei Jahre gesichert ist.', "We recommend the introduction, provided funding is secured for at least two years. // Finansman en az iki yıl için güvence altındaysa uygulamaya geçilmesini öneriyoruz. // Preporučujemo uvođenje, pod uslovom da je finansiranje osigurano za najmanje dvije godine."]]],
    v: [w('abgewogen', 'adjective', "balanced, carefully weighed // dengeli // odmjeren|izbalansiran"), n('Handlungsempfehlung', 'f', 'die Handlungsempfehlungen', "recommendation for action // eylem önerisi // preporuka za djelovanje")],
    r: 'empfehlung unter-der-bedingung-dass bedingt weitgehend',
    x: [
      W('formal_email', "Your organisation asked you whether it should switch entirely to remote work. Write a qualified recommendation (180–220 words) as an email to management: recommendation, conditions, limits, exceptions, next step. // Kuruluşunuz tamamen uzaktan çalışmaya geçip geçmemesi gerektiğini sordu. Koşullu bir tavsiye yazın (180–220 sözcük). // Vaša organizacija pita treba li potpuno preći na rad na daljinu. Napišite uslovnu preporuku (180–220 riječi).", 180, 220, ['structure', 'formality', 'clarity', 'grammar'],
        'Betreff: Empfehlung zur künftigen Arbeitsorganisation\n\nSehr geehrte Damen und Herren,\n\nwie gewünscht, übermittle ich Ihnen meine Einschätzung zur Frage, ob wir vollständig auf mobiles Arbeiten umstellen sollten.\n\nIm Ergebnis empfehle ich keine vollständige Umstellung, wohl aber ein hybrides Modell mit zwei festen Präsenztagen pro Woche. Die Umfrage unter den Beschäftigten zeigt, dass mobiles Arbeiten weitgehend positiv bewertet wird; gleichzeitig wünschen sich viele mehr persönlichen Austausch, insbesondere neue Kolleginnen und Kollegen.\n\nDiese Empfehlung gilt allerdings nur, sofern zwei Voraussetzungen erfüllt sind: Erstens muss die technische Ausstattung für alle Beschäftigten gesichert sein, zweitens brauchen wir klare Regeln zur Erreichbarkeit. Für den Kundenservice ist das Modell nur bedingt geeignet, da hier feste Präsenzzeiten nötig sind – es sei denn, die geplante Telefonanlage ermöglicht künftig eine ortsunabhängige Erreichbarkeit.\n\nSoweit sich die Kosten derzeit beziffern lassen, könnten durch eine Verkleinerung der Bürofläche langfristig Einsparungen entstehen; belastbare Zahlen liegen jedoch erst nach Prüfung der Mietverträge vor.\n\nAls nächsten Schritt schlage ich eine sechsmonatige Testphase mit anschließender Auswertung vor.\n\nMit freundlichen Grüßen\nJana Kovač',
        ["clear recommendation // açık tavsiye // jasna preporuka", "conditions + limits + exceptions // koşullar + sınırlar + istisnalar // uslovi + granice + izuzeci", "next step // sonraki adım // sljedeći korak"]),
    ],
  },
  10: {
    i: "Review: argumentation II – precision and restriction. // Tekrar: tartışma II. // Ponavljanje: argumentacija II.",
    g: ['de-g-conditional-clauses', "Conditional clauses: wenn/falls + Indikativ for real conditions, Konjunktiv II for hypothetical ones; falls = in case. // Koşul cümleleri. // Kondicionalne rečenice.",
      [['Falls es Probleme gibt, melden Sie sich bitte sofort.', "In case there are problems, please get in touch immediately. // Sorun olursa lütfen hemen haber verin. // U slučaju problema, molim vas javite se odmah."]]],
    r: 'bedingt weitgehend im-grossen-und-ganzen in-gewissem-masse mit-einschraenkungen soweit insofern-als ausser-dass nur-dass grundsaetzlich-prinzip soweit-moeglich unter-der-bedingung-dass schwammig praezisieren beziffern groessenordnung standhalten abgewogen',
    x: [
      Z('multiple_blanks', 'Wir sind ___ einverstanden, ___ dass die Frist zu kurz ist.', [['weitgehend', ['weitgehend', 'weitgehende', 'weitgehen']], ['außer', ['außer', 'es sei denn', 'sofern']]]),
      I('sentence_transformation', 'Mit „soweit“: Ich weiß, dass der Termin noch steht.', ['Soweit ich weiß, steht der Termin noch.']),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Wir kommen pünktlich, es sei denn, der Zug fällt aus.', 'Wir kommen pünktlich, es sei denn, der Zug ausfällt.', 'Wir kommen pünktlich, es sei denn der Zug nicht ausfällt.'], 0),
      M('definition_matching', [['schwammig', 'unklar, unpräzise'], ['beziffern', 'eine Zahl nennen'], ['abgewogen', 'Vor- und Nachteile berücksichtigend'], ['die Größenordnung', 'ungefähre Dimension einer Zahl']]),
    ],
  },
};
