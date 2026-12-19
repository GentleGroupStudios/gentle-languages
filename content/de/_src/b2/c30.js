const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R } = require('../h');

module.exports = {
  1: {
    i: "Urban development: talking about city planning and transport. // Kentsel gelişim: şehir planlaması ve ulaşım hakkında konuşmak. // Urbani razvoj: govor o planiranju grada i saobraćaju.",
    v: [
      n('Stadtplanung', 'f', '(kein Plural)', "urban planning // şehir planlaması // urbanističko planiranje"),
      n('Verkehrswende', 'f', '(kein Plural)', "transport transition (towards sustainable mobility) // ulaşım dönüşümü // saobraćajna tranzicija"),
      n('Radweg', 'm', 'die Radwege', "cycle path // bisiklet yolu // biciklistička staza"),
      n('Stadtteil', 'm', 'die Stadtteile', "district, part of town // semt // gradska četvrt"),
      n('Mobilität', 'f', '(kein Plural)', "mobility // hareketlilik, ulaşım // mobilnost"),
      n('Lastenrad', 'n', 'die Lastenräder', "cargo bike // yük bisikleti // teretni bicikl"),
      n('Carsharing', 'n', '(kein Plural)', "car sharing // araç paylaşımı // dijeljenje automobila"),
      n('Nachverdichtung', 'f', '(kein Plural)', "densification (building in existing areas) // yoğunlaştırma (mevcut alanlarda yapılaşma) // pogušćavanje gradnje"),
      n('Grünfläche', 'f', 'die Grünflächen', "green space // yeşil alan // zelena površina"),
      w('verkehrsberuhigt', 'adjective', "traffic-calmed // trafiği sakinleştirilmiş // sa smirenim saobraćajem"),
    ],
    r: 'innenstadt nahverkehr stau fussgaengerzone viertel',
    s: [
      s('In unserem Stadtteil gibt es seit Kurzem einen neuen Radweg.', "In our district there's been a new cycle path for a short while. // Semtimizde kısa süredir yeni bir bisiklet yolu var. // U našoj četvrti odnedavno postoji nova biciklistička staza.", 'Radweg'),
      s('Durch Nachverdichtung sollen Wohnungen entstehen, ohne neue Flächen zu versiegeln.', "Densification is meant to create housing without sealing new land. // Yoğunlaştırma ile yeni alanları betonlamadan konut yapılması amaçlanıyor. // Pogušćavanjem gradnje trebaju nastati stanovi bez betoniranja novih površina.", 'Nachverdichtung'),
    ],
    x: [
      M('definition_matching', [['die Verkehrswende', 'Umstieg auf umweltfreundlichere Mobilität'], ['das Lastenrad', 'Fahrrad zum Transport von Kindern oder Einkäufen'], ['verkehrsberuhigt', 'mit wenig und langsamem Autoverkehr'], ['die Nachverdichtung', 'zusätzliches Bauen in schon bebauten Gebieten']]),
      K('word_categorization', [['Mobilität', ['das Lastenrad', 'das Carsharing', 'der Radweg']], ['Wohnen und Bauen', ['die Nachverdichtung', 'der Neubau', 'die Miete']], ['Natur in der Stadt', ['die Grünfläche', 'der Park', 'der Baum']]]),
      C('vocabulary_in_context', 'Seit die Straße ___ ist, spielen dort wieder Kinder.', ['verkehrsberuhigt', 'nachverdichtet', 'bezahlbar'], 0),
    ],
  },
  2: {
    i: "The car-free city centre: an article about a (fictional) city's plans. // Arabasız şehir merkezi: (kurgusal) bir şehrin planları hakkında makale. // Centar grada bez automobila: članak o planovima (izmišljenog) grada.",
    v: [
      w('autofrei', 'adjective', "car-free // arabasız // bez automobila"),
      n('Einzelhandel', 'm', '(kein Plural)', "retail trade // perakende ticaret // maloprodaja"),
      n('Lieferverkehr', 'm', '(kein Plural)', "delivery traffic // teslimat trafiği // dostavni saobraćaj"),
      w('umstritten', 'adjective', "controversial, disputed // tartışmalı // sporan|kontroverzan"),
    ],
    r: 'innenstadt verkehrswende radweg mobilitaet',
    rd: rd('Die autofreie Innenstadt', 'news', `
Ein Bericht aus einer Lernzeitung. Die Stadt Lindenau und ihre Pläne sind fiktiv.

Es ist eines der umstrittensten Projekte der letzten Jahre: Ab dem kommenden Frühjahr soll die Innenstadt von Lindenau weitgehend autofrei werden. Nur Busse, Taxis, Lieferverkehr zu festen Zeiten und Menschen mit Behinderung dürfen dann noch hineinfahren.

Die Befürworter versprechen sich davon mehr Lebensqualität. „Es geht darum, den öffentlichen Raum den Menschen zurückzugeben“, sagt die Stadtbaurätin. Wo heute Autos parken, sollen Bänke, Bäume und Spielplätze entstehen. Weniger Lärm und sauberere Luft würden die Innenstadt attraktiver machen, auch für Familien.

Der Einzelhandel ist gespalten. Einige Ladenbesitzer fürchten, dass Kundinnen und Kunden aus dem Umland lieber ins Einkaufszentrum am Stadtrand fahren. „Es kommt darauf an, wie gut der Nahverkehr funktioniert“, meint der Vorsitzende des Händlervereins. Andere hoffen auf mehr Laufkundschaft, wenn die Straßen zum Bummeln einladen.

Auch Anwohner der angrenzenden Viertel haben Bedenken: Sie befürchten, dass sich der Verkehr nur in ihre Straßen verlagert. Die Stadt plant deshalb, das Projekt zunächst ein Jahr lang zu testen und die Folgen wissenschaftlich begleiten zu lassen. Es wurden bereits drei Bürgerversammlungen angekündigt.`,
      [['weitgehend', "largely // büyük ölçüde // uglavnom|u velikoj mjeri"], ['gespalten', "divided // bölünmüş // podijeljen"], ['das Umland', "surrounding area // çevre bölge // okolina"], ['die Laufkundschaft', "passing trade, walk-in customers // yoldan geçen müşteriler // slučajni prolaznici-kupci"], ['sich verlagern', "to shift // kaymak, yer değiştirmek // premjestiti se"]],
      [
        q('main_idea', 'Worum geht es im Bericht?', ['um den Plan einer autofreien Innenstadt und die unterschiedlichen Reaktionen', 'um einen Verkehrsunfall', 'um ein neues Einkaufszentrum'], 0),
        q('specific_information', 'Wer darf weiterhin in die Innenstadt fahren?', ['Busse, Taxis, Lieferverkehr zu festen Zeiten und Menschen mit Behinderung', 'alle Autos am Wochenende', 'niemand'], 0),
        q('mc_comprehension', 'Welche Sorge haben Anwohner der angrenzenden Viertel?', ['Der Verkehr könnte sich in ihre Straßen verlagern.', 'Es gibt zu viele Bäume.', 'Die Mieten sinken.'], 0),
        TF('Die Stadt will das Projekt zunächst testen und wissenschaftlich begleiten lassen.', true),
        q('contextual_vocabulary', '„Der Einzelhandel ist gespalten“ bedeutet:', ['Die Händler haben unterschiedliche Meinungen.', 'Die Geschäfte sind geschlossen.', 'Der Handel wächst.'], 0),
      ]),
    x: [
      K('word_categorization', [['pro autofreie Innenstadt', ['mehr Lebensqualität', 'weniger Lärm', 'mehr Laufkundschaft']], ['contra / Bedenken', ['Kunden fahren zum Stadtrand', 'Verkehr verlagert sich']]]),
    ],
  },
  3: {
    i: "Impersonal es: Es regnet. Es gibt zu wenig Wohnungen. // Kişisiz es. // Bezlično es.",
    g: ['de-g-es-functions', "Impersonal es is obligatory and stays in every position: Es gibt … / In der Stadt gibt es … ; Es geht um … / Heute geht es um … // Kişisiz es zorunludur ve her konumda kalır. // Bezlično es je obavezno i ostaje na svakom mjestu.",
      [['Bei diesem Projekt handelt es sich um eine Testphase.', "This project is a test phase. // Bu proje bir deneme aşamasıdır. // Kod ovog projekta radi se o probnoj fazi."]]],
    v: [
      w('es handelt sich um', 'phrase', "it is (a matter of) // söz konusu olan … // radi se o"),
      w('es mangelt an', 'phrase', "there is a lack of // eksikliği var // nedostaje"),
      w('es fehlt an', 'phrase', "there is a shortage of // eksik olan … // fali|nedostaje"),
    ],
    r: 'stadtplanung gruenflaeche',
    s: [
      s('In vielen Vierteln mangelt es an Grünflächen und Spielplätzen.', "In many neighbourhoods there is a lack of green spaces and playgrounds. // Birçok mahallede yeşil alan ve oyun parkı eksikliği var. // U mnogim četvrtima nedostaje zelenih površina i igrališta.", 'mangelt es'),
    ],
    x: [
      Z('fill_blank', 'In unserer Straße gibt ___ keine Bäume.', [['es', ['es', 'sie', '–']]]),
      Z('fill_blank', 'Seit Wochen regnet ___ kaum.', [['es', ['es', 'das', '–']]]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Bei dem Neubau handelt es sich um Sozialwohnungen.', 'Bei dem Neubau handelt sich um Sozialwohnungen.', 'Bei dem Neubau es handelt sich um Sozialwohnungen.'], 0),
      I('sentence_transformation', 'Beginnen Sie mit „In der Innenstadt“: Es gibt zu wenige Parkplätze.', ['In der Innenstadt gibt es zu wenige Parkplätze.']),
      M('word_matching', [['Es geht um …', 'das Thema ist …'], ['Es mangelt an …', 'es gibt zu wenig …'], ['Es kommt darauf an, …', 'es hängt davon ab, …']]),
    ],
  },
  4: {
    i: "Correlate es and placeholder es: Es freut mich, dass … / Es wurde viel gebaut. // Korelat es ve yer tutucu es. // Korelat es i es kao čuvar mjesta.",
    g: ['de-g-es-functions', "Correlate es points to a dass/infinitive clause and disappears when the clause comes first. Placeholder es only fills position 1; the verb agrees with the real subject: Es wurden viele Bäume gepflanzt. → Im Park wurden viele Bäume gepflanzt. // Korelat es yan cümle başa gelince kaybolur; yer tutucu es yalnızca 1. konumdadır. // Korelat es nestaje kad rečenica dođe prva; es kao čuvar mjesta samo na prvom mjestu.",
      [['Es ist geplant, die Straße bis 2030 umzubauen. → Die Straße umzubauen, ist bis 2030 geplant.', "It is planned to rebuild the street by 2030. // Caddenin 2030'a kadar yeniden düzenlenmesi planlanıyor. // Planirano je da se ulica preuredi do 2030."]]],
    v: [
      w('erfreulich', 'adjective', "pleasing, gratifying // sevindirici // radostan|ohrabrujući"),
      vb('pflanzen', 'pflanzt|pflanzte|hat gepflanzt', "to plant // dikmek // saditi"),
    ],
    r: 'radweg gruenflaeche',
    s: [
      s('Es wurden in diesem Jahr mehr Radwege gebaut als je zuvor.', "More cycle paths were built this year than ever before. // Bu yıl her zamankinden daha fazla bisiklet yolu yapıldı. // Ove godine je izgrađeno više biciklističkih staza nego ikad prije.", 'Es wurden'),
    ],
    x: [
      I('sentence_transformation', 'Beginnen Sie mit dem dass-Satz: Es freut mich, dass die Stadt mehr Bäume pflanzt.', ['Dass die Stadt mehr Bäume pflanzt, freut mich.']),
      I('sentence_transformation', 'Beginnen Sie mit „Im Frühjahr“: Es wurden 200 Bäume gepflanzt.', ['Im Frühjahr wurden 200 Bäume gepflanzt.']),
      Z('fill_blank', 'Es ___ viele neue Wohnungen gebaut. (werden, Präteritum)', [['wurden', ['wurden', 'wurde', 'wird']]]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Gestern wurde im Rathaus lange diskutiert.', 'Gestern wurde es im Rathaus lange diskutiert.', 'Gestern es wurde im Rathaus lange diskutiert.'], 0),
      K('word_categorization', [['Korrelat-es', ['Es ist wichtig, dass alle mitreden.', 'Es freut mich, dich zu sehen.']], ['Platzhalter-es', ['Es kamen 300 Gäste.', 'Es wurde viel gelacht.']], ['unpersönliches es', ['Es regnet.', 'Es gibt Probleme.']]]),
    ],
  },
  5: {
    i: "Housing shortage in big cities: a radio feature. // Büyük şehirlerde konut sıkıntısı: bir radyo programı. // Nestašica stanova u velikim gradovima: radio-prilog.",
    v: [
      n('Wohnungsnot', 'f', '(kein Plural)', "housing shortage // konut sıkıntısı // nestašica stanova"),
      n('Sozialwohnung', 'f', 'die Sozialwohnungen', "social housing flat // sosyal konut // socijalni stan"),
      n('Mietpreisbremse', 'f', '(kein Plural)', "rent cap (rent control rule) // kira artış freni // kočnica rasta stanarina"),
      n('Gentrifizierung', 'f', '(kein Plural)', "gentrification // soylulaştırma // gentrifikacija"),
      n('Besichtigung', 'f', 'die Besichtigungen', "viewing (of a flat) // daire görme // razgledanje (stana)"),
    ],
    r: 'bezahlbar verdraengen neubau miete',
    d: dl("Wohnungsnot in Großstädten // Büyük şehirlerde konut sıkıntısı // Nestašica stanova u velikim gradovima", "A radio feature with three voices: a reporter, a student looking for a flat, and an urban researcher. Persons are fictional. // Üç sesli bir radyo programı: bir muhabir, ev arayan bir öğrenci ve bir şehir araştırmacısı. Kişiler kurgusaldır. // Radio-prilog s tri glasa: reporterka, student koji traži stan i istraživač gradova. Osobe su izmišljene.", [
      ['Reporterin', 'Samstagmorgen, elf Uhr, vor einem Altbau. Es stehen bestimmt vierzig Menschen auf dem Gehweg – alle wollen dieselbe Zweizimmerwohnung besichtigen.', "Saturday morning, eleven o'clock, in front of an old building. There must be forty people standing on the pavement – all want to view the same two-room flat. // Cumartesi sabahı, saat on bir, eski bir binanın önü. Kaldırımda en az kırk kişi duruyor – hepsi aynı iki odalı daireyi görmek istiyor. // Subota ujutro, jedanaest sati, ispred stare zgrade. Na trotoaru stoji sigurno četrdeset ljudi – svi žele razgledati isti dvosobni stan."],
      ['Student', 'Das ist meine zwölfte Besichtigung. Es ist einfach frustrierend. Wer kein festes Einkommen hat, hat kaum eine Chance.', "This is my twelfth viewing. It's just frustrating. Anyone without a regular income hardly stands a chance. // Bu benim on ikinci daire görüşüm. Gerçekten sinir bozucu. Düzenli geliri olmayanın neredeyse hiç şansı yok. // Ovo mi je dvanaesto razgledanje. Jednostavno je frustrirajuće. Ko nema stalni prihod, skoro da nema šanse."],
      ['Reporterin', 'Woran liegt es, dass Wohnungen in vielen Großstädten so knapp sind? Ich habe einen Stadtforscher gefragt.', "Why is it that flats are so scarce in many big cities? I asked an urban researcher. // Birçok büyük şehirde konutların bu kadar az olmasının nedeni ne? Bir şehir araştırmacısına sordum. // Zašto su stanovi u mnogim velikim gradovima tako rijetki? Pitala sam jednog istraživača gradova."],
      ['Stadtforscher', 'Es kommen mehrere Faktoren zusammen. Viele Menschen ziehen in die Städte, gleichzeitig leben heute mehr Menschen allein. Es wurde über Jahre zu wenig gebaut, vor allem zu wenig bezahlbarer Wohnraum. Und viele Sozialwohnungen fallen nach einer gewissen Zeit aus der Bindung – dann dürfen sie teurer vermietet werden.', "Several factors come together. Many people are moving to the cities; at the same time more people live alone today. For years too little was built, especially too little affordable housing. And many social housing flats lose their rent restrictions after a certain period – then they may be let at higher rents. // Birkaç etken bir araya geliyor. Pek çok insan şehirlere taşınıyor, aynı zamanda bugün daha çok insan yalnız yaşıyor. Yıllarca çok az inşaat yapıldı, özellikle uygun fiyatlı konut. Birçok sosyal konut da belli bir süre sonra kira bağlılığından çıkıyor – o zaman daha pahalıya kiralanabiliyor. // Spaja se više faktora. Mnogo ljudi se seli u gradove, a istovremeno danas više ljudi živi samo. Godinama se premalo gradilo, posebno premalo pristupačnog stambenog prostora. A mnogi socijalni stanovi nakon određenog vremena izlaze iz vezanosti – onda se smiju skuplje iznajmljivati."],
      ['Reporterin', 'Hilft die Mietpreisbremse?', "Does the rent cap help? // Kira artış freni işe yarıyor mu? // Pomaže li kočnica rasta stanarina?"],
      ['Stadtforscher', 'Sie kann Mietsprünge bei Neuvermietungen begrenzen, aber sie schafft keine einzige neue Wohnung. Ohne Neubau wird es nicht gehen – die Frage ist nur, wo und für wen gebaut wird.', "It can limit rent jumps when flats are re-let, but it doesn't create a single new flat. It won't work without new construction – the only question is where and for whom it's built. // Yeni kiralamalarda kira sıçramalarını sınırlayabilir ama tek bir yeni konut yaratmaz. Yeni inşaat olmadan olmaz – soru sadece nerede ve kimin için inşa edileceği. // Može ograničiti skokove stanarina pri novom iznajmljivanju, ali ne stvara nijedan novi stan. Bez nove gradnje neće ići – pitanje je samo gdje i za koga se gradi."],
    ]),
    x: [
      C('dialogue_comprehension', 'Welche Ursachen der Wohnungsnot nennt der Stadtforscher?', ['Zuzug, mehr Single-Haushalte, zu wenig Neubau, auslaufende Sozialbindungen', 'zu viele leere Wohnungen', 'zu hohe Löhne'], 0),
      C('listen_select', 'Wie viele Besichtigungen hatte der Student schon?', ['zwölf', 'vierzig', 'zwei'], 0),
      C('speaker_intention', 'Was meint der Forscher mit „sie schafft keine einzige neue Wohnung“?', ['Die Mietpreisbremse allein löst den Mangel nicht.', 'Die Mietpreisbremse verbietet Neubau.', 'Es gibt keine Wohnungen mehr.'], 0),
      Z('listen_complete', 'Es ___ über Jahre zu wenig gebaut.', [['wurde', ['wurde', 'wurden', 'ist']]]),
    ],
  },
  6: {
    i: "A citizens' meeting about a new building project (fictional). // Yeni bir inşaat projesi hakkında vatandaş toplantısı (kurgusal). // Zbor građana o novom građevinskom projektu (izmišljeno).",
    v: [
      n('Bürgerversammlung', 'f', 'die Bürgerversammlungen', "citizens' meeting // vatandaş toplantısı // zbor građana"),
      n('Bauvorhaben', 'n', 'die Bauvorhaben', "building project // inşaat projesi // građevinski projekat"),
      n('Anwohnerin', 'f', 'die Anwohnerinnen', "(female) resident // (kadın) mahalle sakini // stanarka (u susjedstvu)"),
      vb('beeinträchtigen', 'beeinträchtigt|beeinträchtigte|hat beeinträchtigt', "to impair, to affect negatively // olumsuz etkilemek // narušiti|ugroziti"),
      n('Mitsprache', 'f', '(kein Plural)', "say, participation // söz hakkı // pravo glasa|sudjelovanje"),
    ],
    r: 'neubau nachverdichtung gruenflaeche sozialwohnung',
    d: dl("Bürgerversammlung zum Neubau // Yeni bina için vatandaş toplantısı // Zbor građana o novogradnji", "In a school hall in the fictional town of Lindenau. A housing company plans 120 flats on a meadow next to a park. // Kurgusal Lindenau kasabasında bir okul salonu. Bir konut şirketi bir parkın yanındaki çayıra 120 daire planlıyor. // U školskoj sali u izmišljenom gradu Lindenauu. Stambena firma planira 120 stanova na livadi pored parka.", [
      ['Moderator', 'Es haben sich schon viele zu Wort gemeldet. Frau Ilić, bitte.', "Many people have already asked to speak. Ms Ilić, please. // Pek çok kişi söz istedi. Bayan Ilić, buyurun. // Mnogi su se već javili za riječ. Gospođo Ilić, izvolite."],
      ['Frau Ilić', 'Ich wohne direkt gegenüber. Es geht mir nicht darum, Neubau zu verhindern. Aber die Wiese ist die einzige Grünfläche im Viertel. Wo sollen die Kinder dann spielen?', "I live directly opposite. I'm not trying to prevent new building. But the meadow is the only green space in the neighbourhood. Where are the children supposed to play then? // Tam karşısında oturuyorum. Yeni inşaatı engellemek gibi bir derdim yok. Ama çayır mahalledeki tek yeşil alan. Çocuklar o zaman nerede oynayacak? // Stanujem tačno preko puta. Ne radi mi se o tome da spriječim novogradnju. Ali livada je jedina zelena površina u četvrti. Gdje će se onda djeca igrati?"],
      ['Projektleiter', 'Das verstehen wir. Deshalb ist geplant, ein Drittel der Fläche als öffentlichen Park zu gestalten. Außerdem werden dreißig Prozent der Wohnungen als Sozialwohnungen gebaut.', "We understand that. That's why the plan is to design a third of the area as a public park. In addition, thirty percent of the flats will be built as social housing. // Bunu anlıyoruz. Bu yüzden alanın üçte birinin kamuya açık park olarak düzenlenmesi planlanıyor. Ayrıca dairelerin yüzde otuzu sosyal konut olarak inşa edilecek. // Razumijemo to. Zato je planirano da se trećina površine uredi kao javni park. Osim toga, trideset posto stanova bit će izgrađeno kao socijalni stanovi."],
      ['Herr Vogt', 'Und der Verkehr? Hundertzwanzig Wohnungen bedeuten mindestens hundert Autos mehr. Es ist jetzt schon kaum ein Parkplatz zu finden.', "And the traffic? A hundred and twenty flats mean at least a hundred more cars. It's already almost impossible to find a parking space. // Peki trafik? Yüz yirmi daire en az yüz araba daha demek. Şimdiden park yeri bulmak neredeyse imkânsız. // A saobraćaj? Sto dvadeset stanova znači najmanje sto automobila više. Već sad se jedva nađe parking."],
      ['Projektleiter', 'Wir planen eine Tiefgarage, Carsharing-Plätze und eine bessere Busanbindung. Ob das reicht, wird sich zeigen – das gebe ich ehrlich zu.', "We're planning an underground car park, car-sharing spaces and a better bus connection. Whether that's enough remains to be seen – I'll honestly admit that. // Bir yeraltı otoparkı, araç paylaşım yerleri ve daha iyi bir otobüs bağlantısı planlıyoruz. Bunun yeterli olup olmayacağını zaman gösterecek – bunu dürüstçe kabul ediyorum. // Planiramo podzemnu garažu, mjesta za dijeljenje automobila i bolju autobusku vezu. Da li će to biti dovoljno, vidjet ćemo – to iskreno priznajem."],
      ['Frau Ilić', 'Ich würde mir wünschen, dass wir Anwohner bei der Gestaltung des Parks Mitsprache bekommen.', "I would like us residents to have a say in the design of the park. // Biz mahalle sakinlerinin parkın düzenlenmesinde söz hakkı almasını isterdim. // Voljela bih da mi stanari dobijemo pravo glasa pri uređenju parka."],
      ['Moderator', 'Das nehmen wir gern ins Protokoll auf. Es wird dazu im Herbst einen Workshop geben.', "We'll gladly include that in the minutes. There will be a workshop on it in the autumn. // Bunu memnuniyetle tutanağa geçiriyoruz. Sonbaharda bununla ilgili bir atölye yapılacak. // Rado ćemo to unijeti u zapisnik. Na jesen će o tome biti radionica."],
    ]),
    x: [
      C('dialogue_comprehension', 'Was ist Frau Ilićs Hauptsorge?', ['dass die einzige Grünfläche im Viertel verschwindet', 'dass die Mieten sinken', 'dass es zu wenig Sozialwohnungen gibt'], 0),
      C('dialogue_comprehension', 'Wie reagiert der Projektleiter auf die Verkehrsfrage?', ['Er nennt Maßnahmen, gibt aber zu, dass unklar ist, ob sie reichen.', 'Er ignoriert die Frage.', 'Er verspricht, dass es keine Autos geben wird.'], 0),
      C('true_false', 'Ein Drittel der Fläche soll ein öffentlicher Park werden.', ['richtig', 'falsch'], 0),
      R('guided_conversation', "You speak at the citizens' meeting. You basically support the new flats but want more cycle parking and fewer car spaces. Make your point and react to the project manager. // Vatandaş toplantısında konuşuyorsunuz. Yeni daireleri genel olarak destekliyorsunuz ama daha fazla bisiklet parkı ve daha az araba yeri istiyorsunuz. // Govorite na zboru građana. U principu podržavate nove stanove, ali želite više parkinga za bicikle i manje za automobile.", [
        ['Moderator', 'Sie haben das Wort.', "You have the floor. // Söz sizde. // Imate riječ."],
        { learner: true, speaker: 'Sie', t: 'Vielen Dank. Ich begrüße es grundsätzlich, dass hier bezahlbare Wohnungen entstehen. Allerdings würde ich mir mehr Fahrradstellplätze wünschen.' },
        ['Projektleiter', 'Wir haben pro Wohnung einen Fahrradplatz vorgesehen. Reicht das nicht?', "We've planned one bike space per flat. Isn't that enough? // Her daire için bir bisiklet yeri öngördük. Bu yetmez mi? // Predvidjeli smo jedno mjesto za bicikl po stanu. Zar to nije dovoljno?"],
        { learner: true, speaker: 'Sie', t: 'Für Familien eher nicht. Es wäre zu überlegen, ob man dafür einige Autostellplätze in der Tiefgarage streicht.' },
      ]),
    ],
  },
  7: {
    i: "Green cities: urban gardening and the 'sponge city'. // Yeşil şehirler: kentsel bahçecilik ve 'sünger şehir'. // Zeleni gradovi: urbano vrtlarstvo i 'grad-spužva'.",
    v: [
      n('Gemeinschaftsgarten', 'm', 'die Gemeinschaftsgärten', "community garden // topluluk bahçesi // zajednička bašta"),
      n('Dachbegrünung', 'f', 'die Dachbegrünungen', "green roof // çatı yeşillendirmesi // ozelenjavanje krova"),
      n('Hitzeinsel', 'f', 'die Hitzeinseln', "heat island // ısı adası // toplotno ostrvo"),
      vb('versickern', 'versickert|versickerte|ist versickert', "to seep away, to soak into the ground // toprağa sızmak // procuriti u tlo"),
      n('Regenwasser', 'n', '(kein Plural)', "rainwater // yağmur suyu // kišnica"),
      vb('versiegeln', 'versiegelt|versiegelte|hat versiegelt', "to seal (ground with concrete/asphalt) // (zemini) betonla kaplamak // zapečatiti (tlo betonom)"),
      w('kühlend', 'adjective', "cooling // serinletici // rashlađujući"),
    ],
    r: 'schwammstadt gruenflaeche pflanzen',
    s: [
      s('In einer Schwammstadt soll Regenwasser vor Ort versickern oder gespeichert werden, statt sofort in die Kanalisation zu fließen.', "In a sponge city, rainwater is supposed to soak in or be stored locally instead of flowing straight into the sewers. // Bir sünger şehirde yağmur suyunun hemen kanalizasyona akmak yerine yerinde toprağa sızması ya da depolanması amaçlanır. // U gradu-spužvi kišnica treba procuriti u tlo ili se skladištiti na licu mjesta, umjesto da odmah oteče u kanalizaciju.", 'versickern'),
      s('Bäume und Dachbegrünungen wirken im Sommer kühlend und können Hitzeinseln abschwächen.', "Trees and green roofs have a cooling effect in summer and can reduce heat islands. // Ağaçlar ve yeşil çatılar yazın serinletici etki yapar ve ısı adalarını azaltabilir. // Drveće i zeleni krovovi ljeti djeluju rashlađujuće i mogu ublažiti toplotna ostrva.", 'kühlend'),
    ],
    x: [
      M('definition_matching', [['die Hitzeinsel', 'Stadtgebiet, das deutlich wärmer ist als die Umgebung'], ['versiegeln', 'Boden mit Asphalt oder Beton bedecken'], ['der Gemeinschaftsgarten', 'Garten, den Nachbarn zusammen bewirtschaften'], ['die Dachbegrünung', 'Pflanzen auf einem Dach']]),
      C('vocabulary_in_context', 'Wenn alles ___ ist, kann das Regenwasser nicht versickern.', ['versiegelt', 'begrünt', 'gekühlt'], 0),
      O('sentence_ordering', 'Ordnen Sie die Ursache-Wirkung-Kette.', 'Viele Flächen sind versiegelt. || Regenwasser kann nicht versickern. || Bei Starkregen läuft die Kanalisation über. || Straßen und Keller werden überschwemmt.', { unit: 'sentence' }),
      C('synonym_selection', 'Welches Wort passt am besten zu „Urban Gardening“?', ['Gärtnern in der Stadt', 'Bauen in der Stadt', 'Parken in der Stadt'], 0),
    ],
  },
  8: {
    i: "Vienna's municipal housing (Gemeindebau): history and present. // Viyana'nın belediye konutları (Gemeindebau): tarih ve bugün. // Bečke općinske zgrade (Gemeindebau): historija i sadašnjost.",
    v: [
      n('Gemeindebau', 'm', 'die Gemeindebauten', "municipal housing block (Austria) // belediye konutu (Avusturya) // općinska stambena zgrada (Austrija)"),
      w('kommunal', 'adjective', "municipal // belediyeye ait // komunalni|općinski"),
      n('Wohnbau', 'm', '(kein Plural)', "housing construction (esp. Austria) // konut inşaatı // stanogradnja"),
      w('sozial durchmischt', 'phrase', "socially mixed // sosyal açıdan karma // socijalno izmiješan"),
    ],
    r: 'sozialwohnung miete bezahlbar',
    rd: rd('Der Wiener Gemeindebau', 'culture', `
Wer durch Wien spaziert, sieht an vielen großen Wohnhäusern einen Schriftzug wie „Wohnhausanlage der Gemeinde Wien“ und eine Jahreszahl. Diese Gemeindebauten gehören der Stadt selbst und prägen bis heute das Stadtbild.

Ihre Geschichte beginnt nach dem Ersten Weltkrieg. In der Zeit, die oft „Rotes Wien“ genannt wird, ließ die damalige sozialdemokratische Stadtregierung in großem Umfang Wohnungen für Arbeiterfamilien bauen. Viele Menschen lebten damals in überfüllten, feuchten Wohnungen ohne eigene Toilette. Die neuen Anlagen boten dagegen Licht, Luft, Innenhöfe, Waschküchen und Kindergärten. Finanziert wurden sie unter anderem durch eine eigene Wohnbausteuer. Das bekannteste Beispiel ist der Karl-Marx-Hof aus den späten 1920er-Jahren, der über einen Kilometer lang ist.

Auch nach dem Zweiten Weltkrieg baute die Stadt weiter. Heute leben Hunderttausende Wienerinnen und Wiener in Gemeindebauten. Anders als in manchen anderen Ländern ist kommunaler Wohnbau in Wien nicht nur für sehr arme Menschen gedacht; die Einkommensgrenzen sind vergleichsweise hoch, sodass die Häuser sozial durchmischt sind.

Viele Fachleute sehen im Wiener Modell einen Grund dafür, dass die Mieten in Wien im Vergleich zu manchen anderen europäischen Hauptstädten moderat geblieben sind. Kritiker weisen allerdings auf lange Wartezeiten und den Renovierungsbedarf älterer Anlagen hin. Ob sich das Modell einfach auf andere Städte übertragen lässt, ist umstritten – es ist über ein Jahrhundert gewachsen.`,
      [['der Schriftzug', "lettering // yazı // natpis"], ['prägen', "to shape, to characterize // şekillendirmek, damgasını vurmak // oblikovati|obilježiti"], ['überfüllt', "overcrowded // aşırı kalabalık // prenatrpan"], ['die Waschküche', "laundry room // çamaşırhane // vešeraj"], ['übertragen', "to transfer // aktarmak // prenijeti"]],
      [
        q('main_idea', 'Worum geht es im Text?', ['um Geschichte und Bedeutung des kommunalen Wohnbaus in Wien', 'um Wiener Kaffeehäuser', 'um Mieten in Berlin'], 0),
        q('specific_information', 'Wann begann der Bau der Gemeindebauten in großem Umfang?', ['nach dem Ersten Weltkrieg, im „Roten Wien“', 'im 18. Jahrhundert', 'erst im Jahr 2000'], 0),
        q('mc_comprehension', 'Warum sind die Gemeindebauten sozial durchmischt?', ['weil die Einkommensgrenzen vergleichsweise hoch sind', 'weil nur Reiche dort wohnen dürfen', 'weil die Wohnungen verkauft werden'], 0),
        TF('Der Text behauptet, das Wiener Modell lasse sich problemlos auf jede Stadt übertragen.', false),
        q('contextual_vocabulary', '„Die Gemeindebauten prägen das Stadtbild“ bedeutet:', ['Sie bestimmen, wie die Stadt aussieht.', 'Sie werden gedruckt.', 'Sie sind unsichtbar.'], 0),
      ]),
    x: [
      P('answer_spoken_question', { q: 'Gibt es in Ihrem Herkunftsland oder Ihrer Stadt sozialen oder kommunalen Wohnungsbau? Vergleichen Sie kurz mit Wien.', model: 'In meiner Stadt gibt es nur wenige Wohnungen, die der Stadt gehören. Die meisten Menschen wohnen zur Miete bei privaten Vermietern oder kaufen eine Wohnung. Das Wiener Modell finde ich interessant, weil dort auch Menschen mit mittlerem Einkommen günstig wohnen können.' }, { hint: 'In meiner Stadt … / Im Vergleich zu Wien … // Benim şehrimde … / Viyana ile karşılaştırıldığında … // U mom gradu … / U poređenju s Bečom …' }),
    ],
  },
  9: {
    i: "My dream city: a short presentation. // Hayalimdeki şehir: kısa bir sunum. // Grad mojih snova: kratka prezentacija.",
    g: ['de-g-es-functions', "In presentations, es helps you structure: Es geht mir um … / Es ist wichtig, dass … / Es gäbe mehr … / In meiner Traumstadt gibt es … // Sunumlarda es yapı kurmaya yardım eder. // U prezentacijama es pomaže u strukturiranju.",
      [['In meiner Traumstadt gäbe es keine Staus, und es wäre selbstverständlich, mit dem Rad zur Arbeit zu fahren.', "In my dream city there would be no traffic jams, and it would be normal to cycle to work. // Hayalimdeki şehirde trafik sıkışıklığı olmazdı ve işe bisikletle gitmek doğal olurdu. // U gradu mojih snova ne bi bilo gužvi i bilo bi normalno ići biciklom na posao."]]],
    v: [n('Traumstadt', 'f', 'die Traumstädte', "dream city // hayalimdeki şehir // grad snova"), w('lebenswert', 'adjective', "liveable // yaşanabilir // vrijedan življenja|ugodan za život")],
    r: 'stadtplanung mobilitaet gruenflaeche verkehrsberuhigt lastenrad gemeinschaftsgarten bezahlbar',
    x: [
      P('presentation', { text: 'Stellen Sie in ca. 2 Minuten Ihre Traumstadt vor: Wohnen, Mobilität, Natur, Zusammenleben. Begründen Sie, warum sie lebenswert wäre, und nennen Sie ein mögliches Problem. Verwenden Sie mindestens vier Strukturen mit „es“ (es gibt / es gäbe, es geht um, es ist wichtig, dass …, es wurde …).', model: 'In meinem kurzen Vortrag geht es um meine Traumstadt. In dieser Stadt gäbe es genug bezahlbare Wohnungen für alle, auch für Studierende und Familien. Es wäre selbstverständlich, mit dem Rad oder der Straßenbahn zu fahren; die meisten Straßen wären verkehrsberuhigt. Es ist mir besonders wichtig, dass es in jedem Viertel Grünflächen und Gemeinschaftsgärten gibt, in denen sich Nachbarn treffen. Ein mögliches Problem: Es müsste sehr viel investiert werden, und nicht alle würden auf ihr Auto verzichten wollen. Trotzdem glaube ich, dass so eine Stadt lebenswerter wäre. Vielen Dank.' }, { hint: 'Einleitung – Wohnen – Mobilität – Natur – Problem – Schluss // Giriş – konut – ulaşım – doğa – sorun – sonuç // Uvod – stanovanje – mobilnost – priroda – problem – zaključak' }),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['In meiner Traumstadt gäbe es mehr Parks.', 'In meiner Traumstadt gäbe mehr Parks.', 'Es in meiner Traumstadt gäbe mehr Parks.'], 0),
    ],
  },
  10: {
    i: "Review: city of the future and the functions of es. // Tekrar: geleceğin şehri ve es'in işlevleri. // Ponavljanje: grad budućnosti i funkcije riječi es.",
    g: ['de-g-es-functions', "Check: does es stay (impersonal: es gibt, es regnet) or disappear (correlate when the clause comes first; placeholder when another element is in position 1)? // Kontrol: es kalıyor mu, kayboluyor mu? // Provjerite: ostaje li es ili nestaje?",
      [['Es wurde beschlossen, die Straße zu begrünen. → Beschlossen wurde, die Straße zu begrünen.', "It was decided to green the street. // Caddenin yeşillendirilmesine karar verildi. // Odlučeno je da se ulica ozeleni."]]],
    r: 'stadtplanung verkehrswende radweg stadtteil lastenrad nachverdichtung gruenflaeche verkehrsberuhigt autofrei einzelhandel umstritten es-handelt-sich-um es-mangelt-an erfreulich wohnungsnot sozialwohnung mietpreisbremse gentrifizierung buergerversammlung bauvorhaben beeintraechtigen mitsprache gemeinschaftsgarten hitzeinsel versickern versiegeln gemeindebau kommunal lebenswert',
    x: [
      K('word_categorization', [['es bleibt', ['Morgen gibt es eine Versammlung.', 'Hier geht es um Wohnungen.']], ['es fällt weg', ['Im Park wurden Bäume gepflanzt.', 'Dass die Mieten steigen, ärgert viele.']]]),
      I('sentence_transformation', 'Beginnen Sie mit „Letztes Jahr“: Es wurden 500 neue Wohnungen gebaut.', ['Letztes Jahr wurden 500 neue Wohnungen gebaut.']),
      Z('multiple_blanks', 'In vielen Städten ___ es an bezahlbarem Wohnraum. ___ ist wichtig, mehr Sozialwohnungen zu bauen.', [['mangelt', ['mangelt', 'gibt', 'geht']], ['Es', ['Es', 'Das', 'Er']]]),
      M('definition_matching', [['die Gentrifizierung', 'Aufwertung eines Viertels, bei der ärmere Bewohner verdrängt werden'], ['die Mietpreisbremse', 'Regel, die Mieterhöhungen bei Neuvermietung begrenzt'], ['die Mitsprache', 'das Recht, mitzureden'], ['autofrei', 'ohne Autoverkehr']]),
      C('appropriate_response', 'Eine Nachbarin sagt: „Die neuen Radwege sind doch Unsinn.“ Wie reagieren Sie differenziert?', ['Ich verstehe deinen Ärger über weniger Parkplätze, aber es ist doch auch sicherer für Kinder, oder?', 'Du hast keine Ahnung.', 'Mir egal.'], 0),
      I('translate_sentence', 'Übersetzen Sie: There are too few green spaces in our district.', ['In unserem Stadtteil gibt es zu wenige Grünflächen.', 'Es gibt in unserem Stadtteil zu wenige Grünflächen.', 'In unserem Stadtteil gibt es zu wenig Grünflächen.']),
    ],
  },
};
