const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Escalation stages according to Glasl: the vocabulary of conflict dynamics. // Glasl'a göre tırmanma aşamaları: çatışma dinamiğinin sözcükleri. // Faze eskalacije prema Glaslu: vokabular dinamike sukoba.",
    v: [
      n('Eskalationsstufe', 'f', 'die Eskalationsstufen', "stage of escalation // tırmanma aşaması // stepen eskalacije"),
      n('Konfliktpartei', 'f', 'die Konfliktparteien', "party to a conflict // çatışma tarafı // strana u sukobu"),
      n('Verhärtung', 'f', 'die Verhärtungen', "hardening // sertleşme // otvrdnjavanje|zaoštravanje"),
      n('Polemik', 'f', 'die Polemiken', "polemic, polemics // polemik // polemika"),
      n('Gesichtsverlust', 'm', '(kein Plural)', "loss of face // itibar kaybı // gubitak obraza"),
      n('Drohstrategie', 'f', 'die Drohstrategien', "strategy of threats // tehdit stratejisi // strategija prijetnji"),
      n('Zersplitterung', 'f', '(kein Plural)', "fragmentation // parçalanma // rascjepkanost|rasparčavanje"),
      w('in den Abgrund reißen', 'phrase', "to drag into the abyss // uçuruma sürüklemek // povući u ponor"),
      w('schwelen', 'verb', "to smoulder // için için yanmak // tinjati", { f: { '3sg': 'schwelt', perfect: 'hat geschwelt' } }),
      n('Reizthema', 'n', 'die Reizthemen', "sensitive, emotive topic // hassas konu // osjetljiva tema|tema koja izaziva"),
    ],
    r: 'koalition vorwurf',
    s: [
      s('Der Konflikt hatte monatelang geschwelt, bevor er offen ausbrach.', "The conflict had smouldered for months before it broke out openly. // Çatışma açıkça patlak vermeden önce aylarca için için sürmüştü. // Sukob je mjesecima tinjao prije nego što je otvoreno izbio.", 'geschwelt'),
      s('Ab einer bestimmten Eskalationsstufe geht es den Konfliktparteien vor allem darum, keinen Gesichtsverlust zu erleiden.', "From a certain stage of escalation onwards, the parties to the conflict are mainly concerned with not losing face. // Belli bir tırmanma aşamasından sonra taraflar için asıl önemli olan itibar kaybetmemektir. // Od određenog stepena eskalacije stranama u sukobu je najvažnije da ne izgube obraz.", 'Gesichtsverlust'),
    ],
    x: [
      M('definition_matching', [['die Verhärtung', 'Standpunkte werden starr'], ['die Polemik', 'scharfer, unsachlicher Streit mit Worten'], ['der Gesichtsverlust', 'das Ansehen verlieren'], ['die Drohstrategie', 'mit Konsequenzen drohen, um Druck auszuüben'], ['schwelen', 'unterschwellig weiterbestehen']]),
      K('word_categorization', [['frühe Stufen', ['Verhärtung', 'Debatte', 'Polemik']], ['späte Stufen', ['Drohstrategien', 'Zersplitterung', 'gemeinsam in den Abgrund']]]),
      C('vocabulary_in_context', 'Homeoffice ist in unserem Team ein ___ – sobald jemand davon anfängt, wird es laut.', ['Reizthema', 'Reizwort', 'Leitthema'], 0),
    ],
  },
  2: {
    i: "Reading: the nine stages of escalation according to Friedrich Glasl. // Okuma: Friedrich Glasl'a göre tırmanmanın dokuz aşaması. // Čitanje: devet faza eskalacije prema Friedrichu Glaslu.",
    v: [n('Konfliktforscher', 'm', 'die Konfliktforscher', "conflict researcher // çatışma araştırmacısı // istraživač sukoba"), w('stufenweise', 'adverb', "gradually, in stages // aşama aşama // postepeno|stepenasto"), n('Wendepunkt', 'm', 'die Wendepunkte', "turning point // dönüm noktası // prekretnica")],
    r: 'eskalationsstufe konfliktpartei gesichtsverlust drohstrategie',
    rd: rd('Neun Stufen abwärts', 'academic', `
Konflikte entwickeln oft eine Eigendynamik. Der österreichische Konfliktforscher Friedrich Glasl hat diesen Prozess in einem vielzitierten Modell mit neun Eskalationsstufen beschrieben. Bemerkenswert ist das Bild, das er wählt: Die Stufen führen nicht nach oben, sondern abwärts – mit jeder Stufe verlieren die Beteiligten an Handlungsspielraum.

Die ersten drei Stufen fasst Glasl als Phase zusammen, in der noch beide Seiten gewinnen können. Auf der ersten Stufe verhärten sich die Standpunkte, man ist aber noch an einer Lösung interessiert. Es folgen Debatte und Polemik; schließlich setzen die Parteien auf „Taten statt Worte“ und schaffen vollendete Tatsachen.

In der zweiten Phase geht es zunehmend darum, dass eine Seite gewinnt und die andere verliert. Die Parteien suchen Verbündete und zeichnen ein negatives Bild des Gegners. Ein Wendepunkt ist der Gesichtsverlust: Wird eine Seite öffentlich bloßgestellt, ist Vertrauen kaum wiederherzustellen. Darauf folgen Drohstrategien.

In der letzten Phase verlieren beide Seiten. Es kommt zu begrenzten Schlägen gegen den Gegner, zur Zersplitterung seiner Kräfte und schließlich zu einer Stufe, die Glasl mit „Gemeinsam in den Abgrund“ überschreibt: Man nimmt den eigenen Untergang in Kauf, solange der andere ebenfalls untergeht.

Aus dem Modell ergeben sich praktische Konsequenzen. Auf den frühen Stufen können die Parteien den Konflikt oft noch selbst lösen. Je weiter er fortgeschritten ist, desto eher sind Moderation, Mediation oder schließlich Schiedsverfahren und Machteingriffe von außen erforderlich. Die zu ziehende Lehre: Konflikte möglichst früh ansprechen.`,
      [['die Eigendynamik', "momentum of its own // kendi dinamiği // vlastita dinamika"], ['vollendete Tatsachen', "fait accompli // oldubitti // svršen čin"], ['bloßstellen', "to expose, embarrass // rezil etmek // osramotiti|razotkriti"], ['überschreiben', "to entitle // başlık koymak // nasloviti"], ['das Schiedsverfahren', "arbitration // tahkim // arbitražni postupak"]],
      [
        q('main_idea', 'Was beschreibt das Modell von Glasl?', ['wie Konflikte stufenweise eskalieren und welche Hilfe auf welcher Stufe sinnvoll ist', 'wie man Streit gewinnt', 'die Geschichte Österreichs'], 0),
        q('specific_information', 'Warum führen die Stufen im Bild „abwärts“?', ['Mit jeder Stufe verlieren die Beteiligten an Handlungsspielraum.', 'Weil Konflikte immer im Keller stattfinden.', 'Weil Glasl Treppen mochte.'], 0),
        q('mc_comprehension', 'Was kennzeichnet die letzte Phase?', ['Beide Seiten verlieren.', 'Beide Seiten gewinnen.', 'Eine Seite gewinnt.'], 0),
        TF('Laut Text kann man Konflikte auf den frühen Stufen oft noch selbst lösen.', true),
        q('contextual_vocabulary', '„Die zu ziehende Lehre“ bedeutet:', ['die Lehre, die man ziehen sollte', 'die Lehre, die man gezogen hat', 'eine Lehre, die man nicht ziehen kann'], 0),
      ]),
    x: [
      M('match_headings', [['Absatz 1', 'Das Bild der Treppe nach unten'], ['Absatz 2', 'Phase 1: beide können gewinnen'], ['Absatz 3', 'Phase 2: Sieg und Niederlage'], ['Absatz 4', 'Phase 3: beide verlieren'], ['Absatz 5', 'Praktische Folgen']]),
    ],
  },
  3: {
    i: "The gerundive: die zu klärenden Fragen = die Fragen, die geklärt werden müssen. // Gerundif: die zu klärenden Fragen. // Gerundiv: die zu klärenden Fragen.",
    g: ['de-g-gerundive', "zu + participle I + adjective ending: necessity or possibility in passive sense. die zu klärenden Fragen = questions that need to be clarified. // zu + ortaç I + sıfat eki: edilgen anlamda gereklilik ya da olanak. // zu + particip I + pridjevski nastavak: nužnost ili mogućnost u pasivnom smislu.",
      [['Die zu klärenden Fragen werden im nächsten Gespräch besprochen.', "The questions to be clarified will be discussed in the next meeting. // Açıklığa kavuşturulacak sorular bir sonraki görüşmede ele alınacak. // Pitanja koja treba razjasniti razmotrit će se na sljedećem razgovoru."]]],
    v: [n('Klärungsbedarf', 'm', '(kein Plural)', "need for clarification // açıklık getirme gereği // potreba za pojašnjenjem")],
    s: [s('Es besteht noch Klärungsbedarf bei den zu verteilenden Aufgaben.', "There is still a need for clarification regarding the tasks to be distributed. // Dağıtılacak görevler konusunda hâlâ açıklık getirilmesi gerekiyor. // Još postoji potreba za pojašnjenjem oko zadataka koje treba raspodijeliti.", 'verteilenden')],
    x: [
      I('sentence_transformation', 'Gerundivum: die Konflikte, die gelöst werden müssen', ['die zu lösenden Konflikte']),
      I('sentence_transformation', 'Gerundivum: ein Vorschlag, der ernst genommen werden muss', ['ein ernst zu nehmender Vorschlag', 'ein ernstzunehmender Vorschlag']),
      C('correct_sentence_selection', 'Welche Form ist korrekt?', ['die zu besprechenden Punkte', 'die zu besprechende Punkte', 'die besprechenden zu Punkte'], 0),
      I('sentence_transformation', 'Relativsatz: die zu treffenden Entscheidungen', ['die Entscheidungen, die getroffen werden müssen', 'die Entscheidungen, die zu treffen sind', 'die Entscheidungen, die getroffen werden sollen']),
    ],
  },
  4: {
    i: "Listening: interview with a mediator about her work. // Dinleme: bir arabulucuyla işi hakkında röportaj. // Slušanje: intervju s medijatoricom o njenom poslu.",
    v: [n('Konfliktlösung', 'f', 'die Konfliktlösungen', "conflict resolution // çatışma çözümü // rješavanje sukoba"), w('ergebnisoffen', 'adjective', "open-ended, with an open outcome // sonuca açık // s otvorenim ishodom"), n('Perspektivwechsel', 'm', 'die Perspektivwechsel', "change of perspective // bakış açısı değişimi // promjena perspektive")],
    r: 'mediation mediatorin allparteilich',
    d: dl("Interview mit einer Mediatorin // Bir arabulucuyla röportaj // Intervju s medijatoricom", "A podcast host talks to Dr. Ana Marić, a business mediator (fictional person). // Bir podcast sunucusu iş arabulucusu Dr. Ana Marić ile konuşuyor (kurgusal kişi). // Voditelj podcasta razgovara s dr. Anom Marić, poslovnom medijatoricom (izmišljena osoba).", [
      ['Moderator', 'Frau Marić, wann holt man eigentlich eine Mediatorin?', "Ms Marić, when does one actually call in a mediator? // Marić Hanım, aslında ne zaman bir arabulucu çağrılır? // Gospođo Marić, kada se zapravo zove medijatorica?"],
      ['Dr. Marić', 'Meistens zu spät. Wenn die Parteien nur noch über Anwälte kommunizieren oder sich auf dem Flur nicht mehr grüßen, ist schon viel Porzellan zerschlagen. Ideal wäre es, früher zu kommen – solange noch geredet wird.', "Usually too late. When the parties only communicate through lawyers or no longer greet each other in the corridor, a lot of damage has already been done. Ideally one would come earlier – while people are still talking. // Çoğunlukla çok geç. Taraflar yalnızca avukatlar aracılığıyla iletişim kurduğunda ya da koridorda selamlaşmadığında çok şey kırılmış oluyor. İdeali daha erken gelmek – hâlâ konuşulurken. // Uglavnom prekasno. Kad strane komuniciraju samo preko advokata ili se na hodniku više ne pozdravljaju, mnogo je toga već razbijeno. Idealno bi bilo doći ranije – dok se još razgovara."],
      ['Moderator', 'Was genau machen Sie dann?', "What exactly do you do then? // O zaman tam olarak ne yapıyorsunuz? // Šta tačno tada radite?"],
      ['Dr. Marić', 'Ich entscheide nichts – das unterscheidet Mediation von einem Gericht. Ich sorge dafür, dass beide Seiten gehört werden. Ein zentraler Schritt ist der Perspektivwechsel: Jede Partei soll in eigenen Worten wiedergeben, was der andere braucht. Das klingt banal, verändert aber oft die ganze Atmosphäre.', "I don't decide anything – that's what distinguishes mediation from a court. I make sure both sides are heard. A key step is the change of perspective: each party should say in their own words what the other needs. That sounds trivial, but it often changes the whole atmosphere. // Ben hiçbir şeye karar vermem – arabuluculuğu mahkemeden ayıran budur. Her iki tarafın da dinlenmesini sağlarım. Temel adımlardan biri bakış açısı değişimidir: Her taraf karşı tarafın neye ihtiyacı olduğunu kendi sözleriyle anlatmalı. Basit gibi görünür ama çoğu zaman tüm havayı değiştirir. // Ja ništa ne odlučujem – po tome se medijacija razlikuje od suda. Brinem se da obje strane budu saslušane. Ključni korak je promjena perspektive: svaka strana treba svojim riječima ponoviti šta drugoj treba. Zvuči banalno, ali često promijeni cijelu atmosferu."],
      ['Moderator', 'Und wenn trotzdem keine Einigung zustande kommt?', "And if no agreement is reached anyway? // Ya buna rağmen anlaşma sağlanamazsa? // A ako ipak ne dođe do dogovora?"],
      ['Dr. Marić', 'Dann ist das auch ein Ergebnis. Mediation ist ergebnisoffen. Aber erfahrungsgemäß einigen sich viele, die sich ernsthaft darauf einlassen – und die gefundene Lösung hält meist länger als ein Urteil.', "Then that's a result too. Mediation is open-ended. But in my experience many who seriously engage with it reach agreement – and the solution found usually lasts longer than a court ruling. // O zaman bu da bir sonuçtur. Arabuluculuk sonuca açıktır. Ama deneyimlerime göre ciddi şekilde katılanların çoğu anlaşıyor – ve bulunan çözüm çoğunlukla bir mahkeme kararından daha uzun ömürlü oluyor. // Onda je i to rezultat. Medijacija ima otvoren ishod. Ali iskustvo pokazuje da se mnogi koji se ozbiljno upuste dogovore – a pronađeno rješenje obično traje duže od presude."],
    ]),
    x: [
      C('extended_listening', 'Wann wird eine Mediatorin laut Dr. Marić meistens geholt?', ['zu spät, wenn schon viel kaputt ist', 'ganz am Anfang eines Konflikts', 'nur bei Scheidungen'], 0),
      C('extended_listening', 'Was unterscheidet Mediation von einem Gericht?', ['Die Mediatorin entscheidet nichts.', 'Mediation ist teurer.', 'Bei der Mediation gibt es immer einen Sieger.'], 0),
      C('speaker_intention', 'Was meint Dr. Marić mit „Dann ist das auch ein Ergebnis“?', ['Auch ein Scheitern der Mediation bringt Klarheit; es gibt keinen Zwang zur Einigung.', 'Sie gibt auf.', 'Sie kritisiert die Parteien.'], 0),
      I('listen_type', "Write what you hear. // Duyduğunuzu yazın. // Napišite šta čujete.", ['Mediation ist ergebnisoffen.'], { audio: 'Mediation ist ergebnisoffen.' }),
    ],
  },
  5: {
    i: "From rule to attribute: Die Frist ist einzuhalten → die einzuhaltende Frist. // Kuraldan sıfata: Die Frist ist einzuhalten → die einzuhaltende Frist. // Od pravila do atributa: Die Frist ist einzuhalten → die einzuhaltende Frist.",
    g: ['de-g-gerundive', "sein + zu + infinitive (must/can be done) becomes a gerundive attribute: Die Regeln sind zu beachten → die zu beachtenden Regeln. Separable verbs: einzuhaltend-. // sein + zu + mastar → gerundif. // sein + zu + infinitiv → gerundiv.",
      [['Die Teilnahmebedingungen sind zu beachten. → die zu beachtenden Teilnahmebedingungen', "The conditions of participation must be observed. → the conditions to be observed // Katılım koşullarına uyulmalı. → uyulacak katılım koşulları // Uslovi učešća moraju se poštovati. → uslovi koje treba poštovati"]]],
    v: [n('Vorgabe', 'f', 'die Vorgaben', "specification, requirement // yönerge, şart // smjernica|zadatak", { id: 'vorgabe-c1' })],
    x: [
      I('sentence_transformation', 'Gerundivum: Die Vorgaben sind einzuhalten. → die …', ['die einzuhaltenden Vorgaben']),
      I('sentence_transformation', 'Gerundivum: Der Antrag ist bis Freitag abzugeben. → der …', ['der bis Freitag abzugebende Antrag']),
      O('word_ordering', 'Bilden Sie die Nominalgruppe.', 'die || noch || abzuschließenden || Verträge'),
      Z('fill_blank', 'Die Liste der ___ Maßnahmen (umsetzen) liegt dem Protokoll bei.', [['umzusetzenden', ['umzusetzenden', 'zu umsetzenden', 'umgesetzten']]]),
      C('correct_sentence_selection', 'Welcher Satz verwendet das Gerundivum korrekt?', ['Der kaum zu vermeidende Konflikt brach im März aus.', 'Der kaum vermeiden zu Konflikt brach im März aus.', 'Der zu kaum vermeidende Konflikt brach im März aus.'], 0),
    ],
  },
  6: {
    i: "Dialogue: a misunderstanding in an international team. // Diyalog: uluslararası bir ekipte bir yanlış anlaşılma. // Dijalog: nesporazum u međunarodnom timu.",
    v: [w('gekränkt', 'adjective', "hurt, offended // kırgın // povrijeđen|uvrijeđen"), w('direkt', 'adjective', "direct, blunt // dolaysız // direktan", { id: 'direkt-kommunikation' }), vb('ansprechen', 'spricht an|sprach an|hat angesprochen', "to raise, address (a topic) // (bir konuyu) açmak // pokrenuti (temu)", { id: 'ansprechen-thema' })],
    r: 'missverstaendnis ich-botschaft perspektivwechsel',
    d: dl("Missverständnis im internationalen Team // Uluslararası ekipte yanlış anlaşılma // Nesporazum u međunarodnom timu", "Sven (from Hamburg) and Elif (who recently moved from Istanbul) work in the same project team (fictional). Sven has criticised Elif's presentation in the team meeting. // Sven (Hamburg'dan) ve Elif (kısa süre önce İstanbul'dan taşındı) aynı proje ekibinde çalışıyor (kurgusal). Sven ekip toplantısında Elif'in sunumunu eleştirdi. // Sven (iz Hamburga) i Elif (nedavno se doselila iz Istanbula) rade u istom projektnom timu (izmišljeno). Sven je na sastanku kritikovao Elifinu prezentaciju.", [
      ['Sven', 'Elif, hast du kurz Zeit? Ich habe das Gefühl, seit dem Meeting heute Morgen ist irgendwas zwischen uns komisch.', "Elif, have you got a moment? I have the feeling something's been odd between us since this morning's meeting. // Elif, bir dakikan var mı? Bu sabahki toplantıdan beri aramızda bir tuhaflık var gibi hissediyorum. // Elif, imaš li minut? Imam osjećaj da je od jutrošnjeg sastanka nešto čudno među nama."],
      ['Elif', 'Ehrlich gesagt, ja. Du hast vor allen gesagt, meine Zahlen seien „so nicht brauchbar“. Das hat mich ziemlich gekränkt.', "Honestly, yes. You said in front of everyone that my figures were 'not usable like this'. That hurt me quite a bit. // Açıkçası evet. Herkesin önünde rakamlarımın 'bu hâliyle kullanılamaz' olduğunu söyledin. Bu beni epey kırdı. // Iskreno, da. Pred svima si rekao da moje brojke 'ovako nisu upotrebljive'. To me je prilično povrijedilo."],
      ['Sven', 'Oh. Das wollte ich nicht. Für mich war das eine rein sachliche Bemerkung – bei uns sagt man so etwas einfach direkt. Ich wollte nur, dass wir die Quelle noch prüfen.', "Oh. I didn't mean that. For me it was a purely factual remark – where I come from, people just say things like that directly. I only wanted us to check the source. // Ah. Bunu istemezdim. Benim için tamamen nesnel bir yorumdu – bizde böyle şeyler doğrudan söylenir. Sadece kaynağı bir daha kontrol etmemizi istedim. // Oh. Nisam to htio. Za mene je to bila čisto stručna primjedba – kod nas se takve stvari jednostavno kažu direktno. Samo sam htio da još provjerimo izvor."],
      ['Elif', 'Das verstehe ich jetzt. Aber vor dem ganzen Team kam es so an, als hätte ich schlecht gearbeitet. Mir wäre lieber gewesen, du hättest es mir vorher unter vier Augen gesagt.', "I understand that now. But in front of the whole team it came across as if I'd done poor work. I'd have preferred you to tell me beforehand in private. // Bunu şimdi anlıyorum. Ama tüm ekibin önünde kötü çalışmışım gibi algılandı. Bana önceden baş başa söylemeni tercih ederdim. // Sad to razumijem. Ali pred cijelim timom je izgledalo kao da sam loše radila. Više bi mi odgovaralo da si mi to prije rekao u četiri oka."],
      ['Sven', 'Das ist ein fairer Punkt. Dann machen wir es künftig so: Inhaltliche Kritik bespreche ich erst mit dir, und im Meeting stellen wir die zu prüfenden Punkte gemeinsam vor. Einverstanden?', "That's a fair point. Then let's do it this way in future: I'll discuss criticism of content with you first, and in the meeting we'll present the points to be checked together. Agreed? // Haklısın. O zaman bundan sonra şöyle yapalım: İçerikle ilgili eleştirileri önce seninle konuşurum, toplantıda da kontrol edilecek noktaları birlikte sunarız. Anlaştık mı? // To je fer primjedba. Onda ćemo ubuduće ovako: sadržajnu kritiku prvo razgovaram s tobom, a na sastanku zajedno predstavljamo tačke koje treba provjeriti. Dogovoreno?"],
      ['Elif', 'Einverstanden. Und danke, dass du es angesprochen hast.', "Agreed. And thanks for raising it. // Anlaştık. Ve konuyu açtığın için teşekkürler. // Dogovoreno. I hvala što si to pokrenuo."],
    ]),
    x: [
      C('dialogue_comprehension', 'Warum ist Elif gekränkt?', ['Sven hat ihre Zahlen vor dem ganzen Team kritisiert.', 'Sven hat ihre Präsentation gelöscht.', 'Sie wurde nicht zum Meeting eingeladen.'], 0),
      C('dialogue_comprehension', 'Was vereinbaren die beiden?', ['Kritik zuerst unter vier Augen, dann gemeinsame Präsentation der offenen Punkte', 'nicht mehr zusammenzuarbeiten', 'alle Zahlen vom Chef prüfen zu lassen'], 0),
      C('speaker_intention', 'Wie deeskaliert Sven das Gespräch?', ['Er spricht das Problem selbst an, erklärt seine Absicht und erkennt Elifs Punkt an.', 'Er besteht darauf, recht zu haben.', 'Er wechselt das Thema.'], 0),
      C('appropriate_response', 'Eine Kollegin sagt: „Deine Mail klang ziemlich unfreundlich.“ Was antworten Sie deeskalierend?', ['Danke, dass du das sagst – das war nicht meine Absicht. Was genau kam bei dir so an?', 'Dann lies sie halt nicht.', 'Du bist einfach zu empfindlich.'], 0),
    ],
  },
  7: {
    i: "De-escalating: verbs and phrases for calming conflicts. // Gerginliği azaltmak: çatışmaları yatıştırmak için fiiller ve ifadeler. // Deeskalacija: glagoli i izrazi za smirivanje sukoba.",
    v: [
      n('Deeskalation', 'f', '(kein Plural)', "de-escalation // gerginliği azaltma // deeskalacija"),
      vb('entschärfen', 'entschärft|entschärfte|hat entschärft', "to defuse // yatıştırmak, etkisizleştirmek // ublažiti|deaktivirati"),
      vb('versachlichen', 'versachlicht|versachlichte|hat versachlicht', "to make more objective // nesnelleştirmek // vratiti na stručnu razinu|objektivizirati"),
      w('die Wogen glätten', 'phrase', "to calm the waters // ortalığı yatıştırmak // smiriti strasti"),
      w('die Gemüter beruhigen', 'phrase', "to calm people down // gönülleri yatıştırmak // smiriti duhove"),
      vb('vermitteln', 'vermittelt|vermittelte|hat vermittelt', "to mediate // arabuluculuk yapmak // posredovati", { id: 'vermitteln-konflikt' }),
      w('konfliktscheu', 'adjective', "conflict-averse // çatışmadan kaçan // sklon izbjegavanju sukoba"),
      w('Öl ins Feuer gießen', 'phrase', "to add fuel to the fire // yangına körükle gitmek // doliti ulje na vatru"),
    ],
    s: [
      s('Statt Öl ins Feuer zu gießen, versuchte die Teamleiterin, die Diskussion zu versachlichen.', "Instead of adding fuel to the fire, the team leader tried to bring the discussion back to the facts. // Ekip lideri yangına körükle gitmek yerine tartışmayı nesnelleştirmeye çalıştı. // Umjesto da dolije ulje na vatru, vođa tima pokušala je vratiti raspravu na stručnu razinu.", 'versachlichen'),
    ],
    x: [
      K('word_categorization', [['deeskalierend', ['die Wogen glätten', 'versachlichen', 'vermitteln', 'entschärfen']], ['eskalierend', ['Öl ins Feuer gießen', 'drohen', 'bloßstellen']]]),
      C('antonym_selection', 'Gegenteil von „einen Konflikt entschärfen“:', ['einen Konflikt anheizen', 'einen Konflikt beilegen', 'einen Konflikt vermeiden'], 0),
      M('word_matching', [['versachlichen', 'auf die Fakten zurückführen'], ['konfliktscheu', 'geht Streit lieber aus dem Weg'], ['vermitteln', 'zwischen zwei Seiten helfen'], ['die Gemüter beruhigen', 'Aufregung dämpfen']]),
      C('vocabulary_in_context', 'Der Chef ist sehr ___: Probleme werden nie angesprochen, sie schwelen einfach weiter.', ['konfliktscheu', 'konfliktfähig', 'streitlustig'], 0),
    ],
  },
  8: {
    i: "Speaking: presenting a conflict analysis to your team. // Konuşma: ekibinize bir çatışma analizi sunmak. // Govor: predstavljanje analize sukoba timu.",
    g: ['de-g-gerundive', "In presentations of measures, the gerundive sounds precise and formal: die zu klärenden Punkte, die zu treffenden Entscheidungen. // Önlem sunumlarında gerundif kesin ve resmî görünür. // U prezentacijama mjera gerundiv zvuči precizno i formalno.",
      [['Kommen wir zu den bis Monatsende zu treffenden Entscheidungen.', "Let's come to the decisions to be made by the end of the month. // Ay sonuna kadar alınması gereken kararlara geçelim. // Pređimo na odluke koje treba donijeti do kraja mjeseca."]]],
    r: 'eskalationsstufe deeskalation versachlichen klaerungsbedarf',
    x: [
      P('presentation', { q: 'Präsentieren Sie (ca. 1,5 Minuten) eine Konfliktanalyse zu folgendem fiktiven Fall: Zwei Abteilungen streiten seit Monaten über die Nutzung eines gemeinsamen Budgets; es gibt Vorwürfe per E-Mail an große Verteiler. Ordnen Sie den Konflikt einer Eskalationsstufe zu und nennen Sie zu treffende Maßnahmen.', model: 'Ich möchte Ihnen kurz eine Analyse des Konflikts zwischen Vertrieb und Marketing vorstellen. Seit etwa vier Monaten streiten die Abteilungen um das gemeinsame Budget. Inzwischen werden Vorwürfe per E-Mail an große Verteiler geschickt – man sucht also Verbündete und stellt die andere Seite öffentlich schlecht dar. Nach Glasl befinden wir uns damit etwa auf Stufe vier, also in der Phase, in der eine Seite gewinnen will. Noch ist niemand öffentlich bloßgestellt worden, aber der drohende Gesichtsverlust wäre ein Wendepunkt. Die zu treffenden Maßnahmen sind daher dringend: Erstens sollten die Abteilungsleitungen unter Moderation einer neutralen Person zusammenkommen. Zweitens sind die Regeln für die Budgetverteilung schriftlich festzulegen. Drittens sollten Konflikte künftig nicht mehr per Rundmail ausgetragen werden. Gibt es dazu Fragen?' }),
      C('scenario_decision', 'Zwei Kollegen schreiben sich seit Tagen gereizte Mails mit dem halben Team in Kopie. Was ist der sinnvollste erste Schritt?', ['ein moderiertes Gespräch unter vier bzw. sechs Augen vorschlagen', 'ebenfalls eine Rundmail schreiben und Partei ergreifen', 'abwarten, bis sich das von selbst löst'], 0),
    ],
  },
  9: {
    i: "Writing: an action plan to resolve a conflict. // Yazma: bir çatışmayı çözmek için eylem planı. // Pisanje: plan mjera za rješavanje sukoba.",
    g: ['de-g-gerundive', "Action plans use gerundives and sein + zu: die zu ergreifenden Maßnahmen; Die Verantwortlichen sind bis … zu benennen. // Eylem planları gerundif ve sein + zu kullanır. // Planovi mjera koriste gerundiv i sein + zu.",
      [['Die zu ergreifenden Maßnahmen sind bis 30. Juni umzusetzen.', "The measures to be taken are to be implemented by 30 June. // Alınacak önlemler 30 Haziran'a kadar uygulanmalıdır. // Mjere koje treba poduzeti moraju se provesti do 30. juna."]]],
    v: [n('Maßnahmenplan', 'm', 'die Maßnahmenpläne', "action plan // eylem planı // plan mjera"), w('Maßnahmen ergreifen', 'phrase', "to take measures // önlem almak // poduzeti mjere")],
    r: 'deeskalation versachlichen vermitteln-konflikt klaerungsbedarf',
    x: [
      W('description', "Write an action plan (140–180 words) for the (fictional) budget conflict between two departments (lesson 8). Structure: Ausgangslage – Ziele – Maßnahmen (with responsible person and deadline) – Erfolgskontrolle. Use at least three gerundives and two 'sein + zu' constructions. // (Kurgusal) iki bölüm arasındaki bütçe çatışması için bir eylem planı yazın (140–180 sözcük). En az üç gerundif ve iki 'sein + zu' yapısı kullanın. // Napišite plan mjera (140–180 riječi) za (izmišljeni) sukob oko budžeta između dva odjela. Koristite barem tri gerundiva i dvije konstrukcije 'sein + zu'.", 140, 180, ['structure', 'grammar', 'formality', 'task'],
        'Maßnahmenplan: Budgetkonflikt Vertrieb/Marketing (fiktiv)\n\n1. Ausgangslage\nSeit vier Monaten besteht ein Konflikt über die Verteilung des gemeinsamen Budgets. Vorwürfe werden zunehmend per Rundmail geäußert.\n\n2. Ziele\nDie Zusammenarbeit ist zu versachlichen; die Verteilung des Budgets ist transparent zu regeln.\n\n3. Maßnahmen\na) Moderiertes Klärungsgespräch der Abteilungsleitungen – verantwortlich: Personalabteilung, bis 15. März.\nb) Erarbeitung der künftig einzuhaltenden Kriterien für die Budgetvergabe – verantwortlich: beide Abteilungsleitungen, bis 31. März.\nc) Festlegung der zu nutzenden Kommunikationswege: Konflikte werden im direkten Gespräch, nicht per Rundmail geklärt – verantwortlich: Geschäftsführung, sofort.\n\n4. Erfolgskontrolle\nNach drei Monaten werden die noch offenen, zu klärenden Punkte in einem gemeinsamen Termin überprüft. Sollte der Konflikt weiter eskalieren, ist eine externe Mediation hinzuzuziehen.',
        ["four sections // dört bölüm // četiri dijela", "each measure: who + until when // her önlem: kim + ne zamana kadar // svaka mjera: ko + do kada", "3 gerundives + 2 sein + zu // 3 gerundif + 2 sein + zu // 3 gerundiva + 2 sein + zu"]),
    ],
  },
  10: {
    i: "Review: conflict management, gerundive and alternatives to the passive. // Tekrar: çatışma yönetimi, gerundif ve edilgene alternatifler. // Ponavljanje: upravljanje sukobima, gerundiv i alternative pasivu.",
    g: ['de-g-passive-alternatives', "Alternatives to the passive with modal meaning: sein + zu (ist zu klären), sich lassen (lässt sich klären), -bar (klärbar) and, as attribute, the gerundive (die zu klärende Frage). // Kiplik anlamlı edilgene alternatifler. // Alternative pasivu s modalnim značenjem.",
      [['Die Frage ist zu klären. – Die Frage lässt sich klären. – die zu klärende Frage', "The question must be clarified. – The question can be clarified. – the question to be clarified // Sorunun açıklığa kavuşturulması gerekir. – Soru açıklığa kavuşturulabilir. – açıklığa kavuşturulacak soru // Pitanje treba razjasniti. – Pitanje se može razjasniti. – pitanje koje treba razjasniti"]]],
    r: 'eskalationsstufe konfliktpartei gesichtsverlust drohstrategie schwelen reizthema konfliktloesung ergebnisoffen deeskalation entschaerfen versachlichen konfliktscheu massnahmenplan',
    x: [
      I('sentence_transformation', 'Gerundivum: Die Konflikte, die bewältigt werden müssen, sind zahlreich.', ['Die zu bewältigenden Konflikte sind zahlreich.']),
      I('sentence_transformation', 'Auflösen mit Relativsatz: Die nicht zu unterschätzende Gefahr liegt in der Eskalation.', ['Die Gefahr, die nicht zu unterschätzen ist, liegt in der Eskalation.', 'Die Gefahr, die man nicht unterschätzen darf, liegt in der Eskalation.', 'Die Gefahr, die nicht unterschätzt werden darf, liegt in der Eskalation.']),
      Z('multiple_blanks', 'Die ___ Punkte (besprechen) stehen auf der Agenda. Der Konflikt ___ sich nur mit externer Hilfe lösen.', [['zu besprechenden', ['zu besprechenden', 'besprochenen', 'besprechenden']], ['lässt', ['lässt', 'ist', 'wird']]]),
      C('multiple_choice_translation', 'die Wogen glätten', ["to calm the waters // ortalığı yatıştırmak // smiriti strasti", "to go swimming // yüzmeye gitmek // ići na plivanje", "to make waves // ortalığı karıştırmak // praviti valove"], 0),
      I('dictation', "Write what you hear. // Duyduğunuzu yazın. // Napišite šta čujete.", ['Die zu treffenden Maßnahmen sind bis Ende Juni umzusetzen.'], { audio: 'Die zu treffenden Maßnahmen sind bis Ende Juni umzusetzen.' }),
    ],
  },
};
