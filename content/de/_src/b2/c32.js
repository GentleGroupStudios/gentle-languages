const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R } = require('../h');

module.exports = {
  1: {
    i: "Leisure trends: how people spend their free time today. // Boş zaman eğilimleri: insanlar bugün boş zamanlarını nasıl geçiriyor. // Trendovi slobodnog vremena: kako ljudi danas provode slobodno vrijeme.",
    v: [
      n('Freizeitverhalten', 'n', '(kein Plural)', "leisure behaviour // boş zaman davranışı // ponašanje u slobodnom vremenu"),
      n('Freizeitgestaltung', 'f', '(kein Plural)', "organisation of leisure time // boş zamanı değerlendirme // organizacija slobodnog vremena"),
      n('Kurztrip', 'm', 'die Kurztrips', "short trip // kısa gezi // kratko putovanje"),
      w('angesagt', 'adjective', "trendy, in // moda olan, popüler // u trendu|popularan"),
      n('Zeitvertreib', 'm', 'die Zeitvertreibe', "pastime // vakit geçirme uğraşı // razonoda"),
      n('Ausgleich', 'm', '(kein Plural)', "balance, compensation // denge, telafi // ravnoteža|protuteža"),
      w('gesellig', 'adjective', "sociable // sosyal, arkadaş canlısı // druželjubiv"),
      n('Freizeitstress', 'm', '(kein Plural)', "leisure stress // boş zaman stresi // stres u slobodnom vremenu"),
      n('Gemeinschaftserlebnis', 'n', 'die Gemeinschaftserlebnisse', "shared experience // ortak deneyim // zajednički doživljaj"),
    ],
    r: 'abschalten freizeit hobby erholung wandern verein',
    s: [
      s('Für viele ist Sport ein wichtiger Ausgleich zum Büroalltag.', "For many people sport is an important counterbalance to everyday office life. // Birçokları için spor, ofis hayatına karşı önemli bir denge. // Za mnoge je sport važna protuteža svakodnevici u kancelariji.", 'Ausgleich'),
      s('Wer jedes Wochenende komplett verplant, bekommt schnell Freizeitstress.', "Anyone who plans every weekend completely quickly gets leisure stress. // Her hafta sonunu tamamen planlayan kişi kısa sürede boş zaman stresi yaşar. // Ko svaki vikend potpuno isplanira, brzo dobije stres u slobodnom vremenu.", 'Freizeitstress'),
    ],
    x: [
      M('definition_matching', [['angesagt', 'gerade modern und beliebt'], ['der Zeitvertreib', 'etwas, womit man die Zeit verbringt'], ['abschalten', 'sich entspannen, nicht mehr an Arbeit denken'], ['gesellig', 'gern mit anderen zusammen']]),
      K('word_categorization', [['aktiv', ['Klettern', 'Wandern', 'Vereinssport']], ['entspannend', ['Lesen', 'Saunabesuch', 'Spazierengehen']], ['gesellig', ['Spieleabend', 'Stammtisch', 'Grillen mit Freunden']]]),
      C('vocabulary_in_context', 'Beim Gärtnern kann ich am besten ___.', ['abschalten', 'verplanen', 'ausbuchen'], 0),
      P('answer_spoken_question', { q: 'Was ist für Sie ein guter Ausgleich zur Arbeit oder zum Lernen? Erzählen Sie kurz.', model: 'Für mich ist Schwimmen der beste Ausgleich. Im Wasser kann ich richtig abschalten. Am Wochenende treffe ich außerdem gern Freunde zum Spieleabend – das ist gesellig und kostet wenig.' }, { hint: 'Für mich ist … ein guter Ausgleich, weil … // Benim için … iyi bir denge, çünkü … // Za mene je … dobra protuteža, jer …' }),
    ],
  },
  2: {
    i: "When tourists become a burden: overtourism. // Turistler yük olduğunda: aşırı turizm. // Kad turisti postanu teret: pretjerani turizam.",
    g: ['de-g-article-words-advanced', "manche/sämtliche + weak ending (manche beliebten Orte), etliche/mehrere/einige + strong ending (etliche kleine Dörfer). // manche/sämtliche + zayıf ek; etliche/mehrere + güçlü ek. // manche/sämtliche + slabi nastavak; etliche/mehrere + jaki nastavak.",
      [['Manche beliebten Reiseziele leiden unter dem Ansturm.', "Some popular destinations suffer from the rush. // Bazı popüler turistik yerler akından muzdarip. // Neke popularne destinacije pate od navale turista."]]],
    v: [
      n('Massentourismus', 'm', '(kein Plural)', "mass tourism // kitle turizmi // masovni turizam"),
      n('Einheimische', 'm', 'die Einheimischen', "local (person) // yerli, yöre halkı // domaći|mještanin", { n: "Adjectival noun: der/die Einheimische. // Sıfattan türeme isim. // Pridjevska imenica." }),
      n('Ansturm', 'm', '(kein Plural)', "rush, onslaught // akın, hücum // navala"),
      n('Tagestourist', 'm', 'die Tagestouristen', "day tripper // günübirlikçi turist // dnevni turista"),
      n('Kreuzfahrtschiff', 'n', 'die Kreuzfahrtschiffe', "cruise ship // yolcu gemisi, kruvaziyer // kruzer"),
    ],
    r: 'sehenswuerdigkeit ferienwohnung miete',
    rd: rd('Wenn Touristen zur Last werden', 'article', `
Tourismus bringt Geld, Arbeitsplätze und Begegnungen. Doch an manchen beliebten Orten ist aus dem Segen eine Belastung geworden. Für dieses Phänomen hat sich auch im Deutschen der englische Begriff „Overtourism“ eingebürgert.

Die Probleme ähneln sich: Enge Altstadtgassen sind zu bestimmten Zeiten so voll, dass Einheimische kaum noch durchkommen. Wenn mehrere große Kreuzfahrtschiffe gleichzeitig anlegen, strömen innerhalb weniger Stunden Tausende Tagestouristen in die Stadt. Sie bringen relativ wenig Geld, verursachen aber Müll und Lärm. Zudem werden etliche Wohnungen dauerhaft als Ferienwohnungen vermietet, was die Mieten für die Bewohner in die Höhe treiben kann.

Sämtliche betroffenen Orte suchen nach Lösungen – mit unterschiedlichen Ansätzen. Venedig zum Beispiel hat 2024 testweise eine Eintrittsgebühr für bestimmte Tagestouristen eingeführt. Andere Städte begrenzen die Zahl der Kreuzfahrtschiffe, schränken Ferienvermietungen ein oder lenken Besucherströme mit Apps und Zeitfenstern. In manchen kleinen Orten in den Alpen wird darüber diskutiert, wie viele Reisebusse pro Tag noch verträglich sind.

Kritiker solcher Maßnahmen geben zu bedenken, dass Reisen nicht nur ein Privileg der Wohlhabenden werden dürfe. Fachleute empfehlen deshalb, nicht nur zu verbieten, sondern den Tourismus besser zu verteilen: auf weniger bekannte Orte und auf die Nebensaison. Und jede einzelne Reisende kann sich fragen, ob es immer der berühmteste Ort zur beliebtesten Zeit sein muss.`,
      [['sich einbürgern', "to become established (word) // yerleşmek (sözcük) // odomaćiti se"], ['strömen', "to stream, to pour // akın etmek // hrliti"], ['in die Höhe treiben', "to drive up // yükseltmek // podići (cijene)"], ['verträglich', "tolerable, compatible // katlanılabilir, uyumlu // podnošljiv"], ['die Nebensaison', "off-season // düşük sezon // vansezona"]],
      [
        q('main_idea', 'Worum geht es im Text?', ['um Probleme durch zu viele Touristen und mögliche Lösungen', 'um die billigsten Reiseziele', 'um die Geschichte Venedigs'], 0),
        q('specific_information', 'Was hat Venedig 2024 testweise eingeführt?', ['eine Eintrittsgebühr für bestimmte Tagestouristen', 'ein Verbot für alle Touristen', 'kostenlose Hotels'], 0),
        q('mc_comprehension', 'Warum sind Tagestouristen von Kreuzfahrtschiffen oft ein Problem?', ['Sie bringen relativ wenig Geld, verursachen aber Müll und Lärm.', 'Sie bleiben zu lange.', 'Sie kaufen alle Wohnungen.'], 0),
        TF('Fachleute empfehlen laut Text, Tourismus vollständig zu verbieten.', false),
        q('contextual_vocabulary', '„Der Begriff hat sich eingebürgert“ bedeutet:', ['Der Begriff wird inzwischen allgemein benutzt.', 'Der Begriff ist verboten.', 'Der Begriff kommt aus einem Dorf.'], 0),
      ]),
    x: [
      Z('fill_blank', 'Etliche klein___ Orte profitieren kaum vom Tourismus.', [['e', ['e', 'en', 'er']]]),
    ],
  },
  3: {
    i: "manche, etliche, sämtliche: more precise quantities. // manche, etliche, sämtliche: daha kesin miktarlar. // manche, etliche, sämtliche: preciznije količine.",
    g: ['de-g-article-words-advanced', "sämtliche (= all, formal) and manche take weak endings: sämtliche großen Hotels; etliche (= quite a lot), einige, mehrere take strong endings: etliche große Hotels. // sämtliche ve manche zayıf ek alır; etliche, einige, mehrere güçlü ek alır. // sämtliche i manche imaju slabe nastavke; etliche, einige, mehrere jake.",
      [['Sämtliche Hotels waren ausgebucht, also haben wir etliche private Vermieter angerufen.', "All the hotels were fully booked, so we called quite a few private landlords. // Bütün oteller doluydu, biz de epeyce özel ev sahibini aradık. // Svi hoteli su bili popunjeni, pa smo zvali poprilično privatnih iznajmljivača."]]],
    v: [
      w('sämtliche', 'determiner', "all (formal) // tüm, bütün // svi (formalno)"),
      w('etliche', 'determiner', "quite a few, a good number of // epeyce // poprilično|dosta"),
      w('ausgebucht', 'adjective', "fully booked // tamamen dolu // popunjen|rasprodan"),
    ],
    r: 'massentourismus einheimische',
    s: [
      s('Manche älteren Gäste fühlen sich von dem Lärm gestört.', "Some older guests feel disturbed by the noise. // Bazı yaşlı misafirler gürültüden rahatsız oluyor. // Neki stariji gosti se osjećaju uznemireno zbog buke.", 'Manche'),
    ],
    x: [
      Z('multiple_blanks', 'Sämtliche günstig___ Zimmer waren weg, aber es gab noch etliche teur___ Suiten.', [['en', ['en', 'e', 'er']], ['e', ['e', 'en', 'es']]]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Mehrere kleine Läden mussten schließen.', 'Mehrere kleinen Läden mussten schließen.', 'Mehrere kleiner Läden mussten schließen.'], 0),
      C('synonym_selection', 'Welches Wort bedeutet in formeller Sprache „alle“?', ['sämtliche', 'etliche', 'manche'], 0),
      I('sentence_transformation', 'Ersetzen Sie „alle“ durch „sämtliche“: Alle wichtigen Unterlagen liegen bei.', ['Sämtliche wichtigen Unterlagen liegen bei.']),
      M('word_matching', [['manche', 'einige, aber nicht alle'], ['etliche', 'ziemlich viele'], ['sämtliche', 'ausnahmslos alle'], ['mehrere', 'mehr als zwei']]),
    ],
  },
  4: {
    i: "irgendein, beide, solch-: some … or other, both, such. // irgendein, beide, solch-. // irgendein, beide, solch-: neki, oba, takav.",
    g: ['de-g-article-words-advanced', "irgendein like ein (irgendein gutes Buch), plural irgendwelche + weak (irgendwelche alten Fotos); beide after an article or alone, adjective usually weak (die beiden neuen / beide neuen Kollegen); solch- like dieser (solche teuren Reisen) or so ein (so ein schöner Tag). // irgendein = ein gibi; beide + zayıf; solche = dieser gibi. // irgendein kao ein; beide + slabi; solche kao dieser.",
      [['Hast du irgendeinen guten Tipp für ein ruhiges Wochenende?', "Have you got any good tip for a quiet weekend? // Sakin bir hafta sonu için iyi bir önerin var mı? // Imaš li neki dobar savjet za miran vikend?"]]],
    v: [
      w('irgendein', 'determiner', "some (or other), any // herhangi bir // neki|bilo koji"),
      w('irgendwelche', 'determiner', "some, any (plural) // herhangi (çoğul) // neki|bilo kakvi (množina)"),
      w('solch', 'determiner', "such // böyle // takav"),
    ],
    r: 'kurztrip angesagt',
    s: [
      s('Solche überfüllten Strände meide ich lieber.', "I prefer to avoid such overcrowded beaches. // Böyle aşırı kalabalık plajlardan uzak durmayı tercih ederim. // Takve prenatrpane plaže radije izbjegavam.", 'Solche'),
    ],
    x: [
      Z('fill_blank', 'Wir könnten mit irgendein___ billigen Flug nach Lissabon fliegen.', [['em', ['em', 'en', 'er']]]),
      Z('fill_blank', 'Die beid___ neuen Kolleginnen kommen aus Graz.', [['en', ['en', 'e', 'er']]]),
      C('correct_sentence_selection', 'Welche Form ist korrekt?', ['irgendwelche alten Fotos', 'irgendwelche alte Fotos', 'irgendwelcher alten Fotos'], 0),
      I('sentence_transformation', 'Ersetzen Sie „so ein“ durch „solch-“ (Plural): So eine teure Reise? → … teuren Reisen', ['Solche teuren Reisen', 'solche teuren Reisen']),
      C('vocabulary_in_context', 'Mir ist egal, welches Restaurant – Hauptsache, ___ Restaurant mit Terrasse.', ['irgendein', 'sämtliche', 'beide'], 0),
    ],
  },
  5: {
    i: "A week offline: listening to a digital detox experience report. // Bir hafta çevrimdışı: dijital detoks deneyimi. // Sedmica offline: slušanje iskustva digitalnog detoksa.",
    v: [
      n('Digital Detox', 'n', '(kein Plural)', "digital detox // dijital detoks // digitalni detoks"),
      w('erreichbar', 'adjective', "reachable, available // ulaşılabilir // dostupan"),
      n('Entzugserscheinung', 'f', 'die Entzugserscheinungen', "withdrawal symptom // yoksunluk belirtisi // apstinencijski simptom"),
      vb('verzichten', 'verzichtet|verzichtete|hat verzichtet', "to do without, to forgo // vazgeçmek // odreći se", { id: 'verzichten-auf' }),
      w('griffbereit', 'adjective', "within reach // el altında // nadohvat ruke"),
    ],
    r: 'bildschirmzeit erreichbarkeit achtsamkeit abschalten',
    d: dl("Eine Woche offline // Bir hafta çevrimdışı // Sedmica offline", "A podcast: presenter Svenja talks to Ahmet, who spent a week completely without smartphone and internet. Personal experience, not a study. // Bir podcast: sunucu Svenja, bir haftayı tamamen akıllı telefon ve internetsiz geçiren Ahmet ile konuşuyor. Kişisel deneyim, araştırma değil. // Podcast: voditeljica Svenja razgovara s Ahmetom, koji je proveo sedmicu potpuno bez pametnog telefona i interneta. Lično iskustvo, nije studija.", [
      ['Svenja', 'Ahmet, du hast eine Woche komplett auf Smartphone und Internet verzichtet. Wie war der erste Tag?', "Ahmet, you went without smartphone and internet for a whole week. How was the first day? // Ahmet, bir hafta boyunca akıllı telefondan ve internetten tamamen vazgeçtin. İlk gün nasıldı? // Ahmete, sedmicu dana si se potpuno odrekao pametnog telefona i interneta. Kakav je bio prvi dan?"],
      ['Ahmet', 'Ehrlich gesagt furchtbar. Ich habe bestimmt zwanzigmal in die Hosentasche gegriffen, obwohl das Handy gar nicht da war. Das waren richtige Entzugserscheinungen.', "Honestly, terrible. I must have reached into my trouser pocket twenty times even though the phone wasn't there at all. Those were real withdrawal symptoms. // Açıkçası berbattı. Telefon yanımda olmadığı halde en az yirmi kez cebime uzandım. Gerçek yoksunluk belirtileriydi. // Iskreno, užasno. Sigurno sam dvadeset puta posegnuo u džep od hlača, iako mobitel uopšte nije bio tu. To su bili pravi apstinencijski simptomi."],
      ['Svenja', 'Und wie hast du das organisiert? Du musst ja irgendwie erreichbar sein.', "And how did you organise it? You have to be reachable somehow. // Peki bunu nasıl organize ettin? Bir şekilde ulaşılabilir olman gerekiyor. // A kako si to organizovao? Moraš ipak nekako biti dostupan."],
      ['Ahmet', 'Ich hatte Urlaub und habe meiner Familie die Festnetznummer meiner Nachbarin gegeben – nur für Notfälle. Es kam übrigens kein einziger Anruf.', "I was on holiday and gave my family my neighbour's landline number – only for emergencies. By the way, not a single call came. // İzindeydim ve aileme komşumun sabit hat numarasını verdim – sadece acil durumlar için. Bu arada tek bir arama bile gelmedi. // Bio sam na godišnjem i porodici sam dao fiksni broj komšinice – samo za hitne slučajeve. Usput, nije stigao nijedan poziv."],
      ['Svenja', 'Was hast du mit der gewonnenen Zeit gemacht?', "What did you do with the time you gained? // Kazandığın zamanla ne yaptın? // Šta si radio s dobijenim vremenom?"],
      ['Ahmet', 'Ich habe zwei Bücher gelesen, bin viel spazieren gegangen und habe beim Kochen Radio gehört. Ab dem dritten Tag habe ich mich deutlich ruhiger gefühlt. Aber das ist natürlich nur meine persönliche Erfahrung.', "I read two books, went for lots of walks and listened to the radio while cooking. From the third day I felt noticeably calmer. But of course that's only my personal experience. // İki kitap okudum, çok yürüyüş yaptım ve yemek yaparken radyo dinledim. Üçüncü günden itibaren kendimi belirgin şekilde daha sakin hissettim. Ama bu tabii sadece kişisel deneyimim. // Pročitao sam dvije knjige, mnogo šetao i slušao radio dok kuham. Od trećeg dana sam se osjećao primjetno mirnije. Ali to je naravno samo moje lično iskustvo."],
      ['Svenja', 'Und jetzt? Bist du wieder voll online?', "And now? Are you fully online again? // Peki şimdi? Yine tamamen çevrimiçi misin? // A sada? Jesi li opet potpuno online?"],
      ['Ahmet', 'Nicht ganz. Das Handy liegt abends nicht mehr griffbereit neben dem Bett, und Push-Nachrichten habe ich fast alle ausgeschaltet. Das hat mehr gebracht als jeder gute Vorsatz.', "Not quite. In the evenings my phone is no longer within reach next to the bed, and I've switched off almost all push notifications. That has done more than any good resolution. // Tam olarak değil. Akşamları telefon artık yatağın yanında el altında durmuyor ve anlık bildirimlerin neredeyse hepsini kapattım. Bu, her türlü iyi niyetten daha çok işe yaradı. // Ne sasvim. Mobitel uveče više ne stoji nadohvat ruke pored kreveta, a skoro sve push-obavijesti sam isključio. To je donijelo više od svake dobre namjere."],
    ]),
    x: [
      C('dialogue_comprehension', 'Wie war der erste Tag für Ahmet?', ['schwierig – er hatte Entzugserscheinungen', 'sehr entspannt', 'langweilig, aber leicht'], 0),
      C('listen_select', 'Wie war Ahmet für Notfälle erreichbar?', ['über das Festnetz seiner Nachbarin', 'per E-Mail', 'gar nicht'], 0),
      C('dialogue_comprehension', 'Was hat Ahmet nach dem Experiment dauerhaft geändert?', ['Das Handy liegt abends nicht mehr am Bett; Push-Nachrichten sind fast alle aus.', 'Er hat sein Handy verkauft.', 'Er ist wieder genau wie vorher online.'], 0),
      C('speaker_intention', 'Warum sagt Ahmet „das ist natürlich nur meine persönliche Erfahrung“?', ['Er will seine Aussage nicht verallgemeinern.', 'Er glaubt sich selbst nicht.', 'Er möchte das Thema wechseln.'], 0),
      Z('listen_complete', 'Ich habe bestimmt zwanzigmal in die ___ gegriffen.', [['Hosentasche', ['Hosentasche', 'Handtasche', 'Jackentasche']]]),
    ],
  },
  6: {
    i: "What shall we do at the weekend? Negotiating plans. // Hafta sonu ne yapalım? Plan pazarlığı. // Šta ćemo raditi za vikend? Dogovaranje planova.",
    v: [
      vb('vorschweben', 'schwebt vor|schwebte vor|hat vorgeschwebt', "to have in mind // aklında olmak // imati na umu|zamišljati"),
      w('spontan', 'adjective', "spontaneous // kendiliğinden, plansız // spontan"),
      vb('sich einigen', 'einigt sich|einigte sich|hat sich geeinigt', "to agree, to come to an agreement // anlaşmak // dogovoriti se"),
      n('Kompromissvorschlag', 'm', 'die Kompromissvorschläge', "compromise proposal // uzlaşma önerisi // kompromisni prijedlog"),
    ],
    r: 'kurztrip ausgebucht irgendein',
    d: dl("Was machen wir am Wochenende? // Hafta sonu ne yapalım? // Šta ćemo raditi za vikend?", "A couple, Emina and Jan, are planning the coming weekend. // Bir çift, Emina ve Jan, gelecek hafta sonunu planlıyor. // Par, Emina i Jan, planiraju naredni vikend.", [
      ['Jan', 'Was schwebt dir eigentlich für das Wochenende vor? Ich hätte Lust auf einen Kurztrip – irgendeine Stadt, die wir noch nicht kennen.', "What have you got in mind for the weekend, actually? I'd like a short trip – some city we don't know yet. // Hafta sonu için aklında ne var aslında? Canım kısa bir gezi istiyor – henüz tanımadığımız herhangi bir şehir. // Šta ti zapravo imaš na umu za vikend? Ja bih išao na kratko putovanje – neki grad koji još ne poznajemo."],
      ['Emina', 'Ehrlich gesagt bin ich ziemlich erschöpft. Mir wäre ein ruhiges Wochenende lieber. Ausschlafen, lesen, vielleicht abends Freunde treffen.', "To be honest, I'm pretty exhausted. I'd prefer a quiet weekend. Sleeping in, reading, maybe meeting friends in the evening. // Açıkçası epey yorgunum. Sakin bir hafta sonu tercih ederim. Geç kalkmak, okumak, belki akşam arkadaşlarla buluşmak. // Iskreno, prilično sam iscrpljena. Draži bi mi bio miran vikend. Naspavati se, čitati, možda uveče se naći s prijateljima."],
      ['Jan', 'Hm. Ich hatte schon nach Hotels in Leipzig geschaut. Sämtliche günstigen Zimmer sind aber eh schon ausgebucht.', "Hm. I'd already looked for hotels in Leipzig. But all the cheap rooms are already fully booked anyway. // Hmm. Leipzig'de otellere bakmıştım. Ama bütün ucuz odalar zaten dolmuş. // Hm. Već sam gledao hotele u Leipzigu. Ali sve jeftine sobe su ionako već popunjene."],
      ['Emina', 'Na also, dann ist das doch ein Zeichen. Wie wär\'s mit einem Kompromissvorschlag: Am Samstag machen wir einen spontanen Tagesausflug, irgendwohin mit dem Zug, und der Sonntag gehört dem Sofa.', "There you go, then it's a sign. How about a compromise: on Saturday we make a spontaneous day trip, somewhere by train, and Sunday belongs to the sofa. // İşte, demek ki bu bir işaret. Bir uzlaşma önerisine ne dersin: Cumartesi trenle bir yere kendiliğinden günübirlik gezi yaparız, pazar da kanepenin olur. // Eto, onda je to znak. Šta kažeš na kompromisni prijedlog: u subotu spontani jednodnevni izlet, negdje vozom, a nedjelja pripada kauču."],
      ['Jan', 'Klingt fair. Beide Tage nur zu Hause wäre mir zu wenig, aber so können wir uns einigen.', "Sounds fair. Staying at home both days would be too little for me, but like this we can agree. // Adil görünüyor. İki günü de evde geçirmek bana az gelirdi ama böyle anlaşabiliriz. // Zvuči fer. Oba dana samo kod kuće bilo bi mi premalo, ali ovako se možemo dogovoriti."],
      ['Emina', 'Und Leipzig machen wir an einem langen Wochenende im Herbst – dann aber richtig.', "And we'll do Leipzig on a long weekend in the autumn – but properly then. // Leipzig'i de sonbaharda uzun bir hafta sonunda yaparız – ama o zaman adam akıllı. // A Leipzig ćemo za neki produženi vikend na jesen – ali onda kako treba."],
    ]),
    x: [
      C('dialogue_comprehension', 'Warum möchte Emina kein volles Programm?', ['Sie ist erschöpft und möchte sich ausruhen.', 'Sie mag Leipzig nicht.', 'Sie hat kein Geld.'], 0),
      C('dialogue_comprehension', 'Worauf einigen sich die beiden?', ['Samstag Tagesausflug, Sonntag Ruhe, Leipzig im Herbst', 'zwei Tage in Leipzig', 'zwei Tage zu Hause'], 0),
      Z('listen_complete', 'Sämtliche ___ Zimmer sind aber eh schon ausgebucht.', [['günstigen', ['günstigen', 'günstige', 'günstiger']]]),
      R('guided_conversation', "A friend wants to go to a big music festival this weekend; you'd prefer something quieter. Find a compromise. // Bir arkadaşınız bu hafta sonu büyük bir müzik festivaline gitmek istiyor; siz daha sakin bir şey tercih ediyorsunuz. Bir uzlaşma bulun. // Prijatelj želi ovaj vikend na veliki muzički festival; vi biste radije nešto mirnije. Nađite kompromis.", [
        ['Freundin', 'Kommst du mit zum Festival? Drei Tage Musik, Zelten, Party!', "Are you coming to the festival? Three days of music, camping, party! // Festivale geliyor musun? Üç gün müzik, kamp, parti! // Ideš li na festival? Tri dana muzike, kampovanja, žurke!"],
        { learner: true, speaker: 'Sie', t: 'Klingt toll, aber drei Tage wären mir ehrlich gesagt zu viel. Wie wäre es, wenn ich nur am Samstag mitkomme?' },
        ['Freundin', 'Nur ein Tag? Aber das Zelten ist doch das Beste!', "Only one day? But the camping is the best part! // Sadece bir gün mü? Ama en güzeli kamp! // Samo jedan dan? Pa kampovanje je najbolje!"],
        { learner: true, speaker: 'Sie', t: 'Das verstehe ich. Ich könnte am Samstag kommen und bis Sonntagmittag bleiben. Damit könnten wir uns doch einigen, oder?' },
      ]),
    ],
  },
  7: {
    i: "The experience society: why we buy experiences instead of things. // Deneyim toplumu: neden eşya yerine deneyim satın alıyoruz. // Društvo doživljaja: zašto kupujemo doživljaje umjesto stvari.",
    v: [
      n('Erlebnisgesellschaft', 'f', '(kein Plural)', "experience society // deneyim toplumu // društvo doživljaja"),
      n('Selbstverwirklichung', 'f', '(kein Plural)', "self-fulfilment // kendini gerçekleştirme // samoostvarenje"),
      n('Statussymbol', 'n', 'die Statussymbole', "status symbol // statü sembolü // statusni simbol"),
      w('einzigartig', 'adjective', "unique // eşsiz // jedinstven"),
      vb('inszenieren', 'inszeniert|inszenierte|hat inszeniert', "to stage, to present (oneself) // sahnelemek, kendini sergilemek // inscenirati|prikazati"),
      n('Konsumverhalten', 'n', '(kein Plural)', "consumer behaviour // tüketim davranışı // potrošačko ponašanje"),
    ],
    r: 'erlebnis konsum',
    s: [
      s('Der Begriff „Erlebnisgesellschaft“ wurde Anfang der 1990er-Jahre von dem Soziologen Gerhard Schulze geprägt.', "The term 'experience society' was coined in the early 1990s by the sociologist Gerhard Schulze. // 'Deneyim toplumu' kavramı 1990'ların başında sosyolog Gerhard Schulze tarafından ortaya atıldı. // Pojam 'društvo doživljaja' skovao je početkom 1990-ih sociolog Gerhard Schulze.", 'geprägt'),
      s('Für manche ist ein einzigartiges Reiseerlebnis heute ein wichtigeres Statussymbol als ein teures Auto.', "For some people a unique travel experience is now a more important status symbol than an expensive car. // Bazıları için eşsiz bir seyahat deneyimi bugün pahalı bir arabadan daha önemli bir statü sembolü. // Za neke je jedinstveno putno iskustvo danas važniji statusni simbol od skupog automobila.", 'Statussymbol'),
    ],
    x: [
      M('definition_matching', [['die Selbstverwirklichung', 'seine Wünsche und Fähigkeiten entfalten'], ['das Statussymbol', 'etwas, das zeigt, welchen Rang man hat'], ['sich inszenieren', 'sich bewusst darstellen, z. B. in sozialen Medien'], ['einzigartig', 'so gibt es das nur einmal']]),
      K('word_categorization', [['Erlebnis kaufen', ['Konzertkarte', 'Kochkurs', 'Fallschirmsprung']], ['Gegenstand kaufen', ['Uhr', 'Sofa', 'Fernseher']]]),
      C('vocabulary_in_context', 'Viele Menschen ___ ihren Urlaub in sozialen Medien wie einen Film.', ['inszenieren', 'verzichten', 'einigen'], 0),
      P('answer_spoken_question', { q: 'Geben Sie lieber Geld für Erlebnisse oder für Dinge aus? Begründen Sie und nennen Sie ein Beispiel.', model: 'Ich gebe lieber Geld für Erlebnisse aus. Letztes Jahr habe ich zum Beispiel einen Kletterkurs gemacht – daran erinnere ich mich noch heute. Ein neues Handy dagegen ist nach ein paar Wochen ganz normal.' }, { hint: 'Ich gebe lieber … aus, weil … // Parayı daha çok … için harcarım, çünkü … // Radije trošim novac na …, jer …' }),
    ],
  },
  8: {
    i: "Allotments and regulars' tables: leisure traditions in German-speaking countries. // Hobi bahçeleri ve müdavim masaları: Almanca konuşulan ülkelerde boş zaman gelenekleri. // Vrtovi i stalni stolovi: tradicije slobodnog vremena u njemačkom govornom području.",
    v: [
      n('Schrebergarten', 'm', 'die Schrebergärten', "allotment garden // hobi bahçesi // mala bašta (u vrtnoj koloniji)"),
      n('Kleingartenverein', 'm', 'die Kleingartenvereine', "allotment association // hobi bahçesi derneği // udruženje malih vrtova"),
      n('Stammtisch', 'm', 'die Stammtische', "regulars' table, regular get-together // müdavim masası // stalni sto (redovno druženje)"),
      n('Vereinsheim', 'n', 'die Vereinsheime', "clubhouse // dernek lokali // klupske prostorije"),
      w('spießig', 'adjective', "petty bourgeois, stuffy // dar kafalı, tutucu // malograđanski"),
      n('Gartenordnung', 'f', 'die Gartenordnungen', "garden rules // bahçe yönetmeliği // pravilnik vrta"),
    ],
    r: 'verein vereinsleben ehrenamt gemuetlich',
    rd: rd('Schrebergarten und Stammtisch', 'culture', `
Zwei Begriffe, die oft als „typisch deutsch“ gelten, sind der Schrebergarten und der Stammtisch. Beide haben ein etwas altmodisches Image – und erleben doch immer wieder ein Comeback.

Schrebergärten, auch Kleingärten genannt, sind kleine Gartengrundstücke, die meist in Anlagen am Stadtrand oder zwischen Bahngleisen liegen. Sie sind nach dem Leipziger Arzt Moritz Schreber benannt, der sich im 19. Jahrhundert für Bewegung an der frischen Luft einsetzte. Ursprünglich sollten die Gärten Stadtbewohnern, vor allem Arbeiterfamilien, die Möglichkeit geben, Gemüse anzubauen und sich zu erholen. Die Gärten werden meist über einen Kleingartenverein gepachtet; eine Gartenordnung regelt zum Beispiel, wie groß die Laube sein darf oder dass ein Teil der Fläche für Obst und Gemüse genutzt werden soll.

Lange galten Schrebergärten als spießig: Gartenzwerge, akkurat geschnittene Hecken und strenge Regeln. Inzwischen interessieren sich auch viele junge Familien und Menschen aus aller Welt dafür; in manchen Großstädten gibt es lange Wartelisten.

Der Stammtisch ist ein regelmäßiges Treffen einer festen Gruppe in einem Gasthaus, oft an einem reservierten Tisch. Früher saßen dort vor allem Männer aus dem Ort und diskutierten über Politik und Fußball – der Begriff „Stammtischparolen“ für vereinfachende Meinungen erinnert daran. Heute gibt es Stammtische für fast alles: Sprachstammtische, an denen Deutsch und andere Sprachen geübt werden, Stammtische für Eltern, Gründerinnen oder Fans bestimmter Hobbys.

Ähnliche Traditionen gibt es auch in Österreich und der Schweiz; in Österreich spricht man etwa vom „Schrebergarten“ ebenso wie vom „Stammtisch“ im Wirtshaus.`,
      [['das Grundstück', "plot (of land) // arsa // parcela|zemljište"], ['pachten', "to lease // kiralamak (arazi) // zakupiti"], ['die Laube', "summer house, arbour // çardak, bahçe kulübesi // sjenica|vrtna kućica"], ['der Gartenzwerg', "garden gnome // bahçe cücesi // vrtni patuljak"], ['die Parole', "slogan // slogan // parola"]],
      [
        q('main_idea', 'Worum geht es im Text?', ['um zwei traditionelle Freizeitformen und ihren Wandel', 'um die Geschichte Leipzigs', 'um Gartenarbeit als Beruf'], 0),
        q('specific_information', 'Nach wem sind die Schrebergärten benannt?', ['nach dem Leipziger Arzt Moritz Schreber', 'nach einem Gärtner aus Wien', 'nach einem Fußballverein'], 0),
        q('mc_comprehension', 'Wie hat sich das Image der Schrebergärten verändert?', ['Sie galten als spießig, interessieren aber heute auch junge Familien.', 'Sie sind heute verboten.', 'Sie waren immer modern.'], 0),
        TF('Laut Text gibt es heute auch Sprachstammtische.', true),
        q('contextual_vocabulary', 'Was sind „Stammtischparolen“?', ['vereinfachende, oft pauschale Meinungen', 'die Speisekarte eines Gasthauses', 'Regeln eines Vereins'], 0),
      ]),
    x: [
      C('scenario_decision', 'Sie möchten Ihr Deutsch in lockerer Atmosphäre üben und Leute kennenlernen. Was passt am besten?', ['einen Sprachstammtisch besuchen', 'einen Schrebergarten pachten', 'eine Gartenordnung lesen'], 0),
    ],
  },
  9: {
    i: "Writing a travel blog post. // Bir seyahat blogu yazısı yazmak. // Pisanje objave za putni blog.",
    g: ['de-g-article-words-advanced', "Blog posts become more precise with article words: etliche kleine Cafés, sämtliche bekannten Plätze, manche Einheimischen, irgendein verstecktes Restaurant. // Blog yazıları artikel sözcükleriyle daha kesin olur. // Objave na blogu postaju preciznije uz riječi u funkciji člana.",
      [['Abseits der Hauptstraßen gibt es etliche kleine Cafés, die manche Einheimischen seit Jahrzehnten besuchen.', "Away from the main streets there are quite a few small cafés that some locals have been going to for decades. // Ana caddelerin dışında bazı yerlilerin onlarca yıldır gittiği epeyce küçük kafe var. // Izvan glavnih ulica ima poprilično malih kafića u koje neki mještani idu već decenijama."]]],
    v: [n('Geheimtipp', 'm', 'die Geheimtipps', "insider tip // gizli tavsiye, az bilinen yer // tajni savjet|skriveni dragulj"), w('abseits', 'preposition', "away from, off // uzağında, dışında // izvan|podalje od")],
    r: 'massentourismus einheimische nebensaison kurztrip saemtliche etliche',
    x: [
      W('description', "Write a travel blog post (170–210 words) about a trip (real or imagined; if imagined, say so) in which you avoided the tourist crowds. Include: catchy title, where and when, what you discovered away from the main sights, an encounter with locals, a tip for readers. Use at least four article words from this chapter (manche, etliche, sämtliche, mehrere, irgendein, beide, solche). // Turist kalabalığından kaçındığınız bir gezi hakkında blog yazısı yazın (170–210 sözcük; hayalîyse belirtin). // Napišite objavu za blog o putovanju na kojem ste izbjegli gužve turista (170–210 riječi; ako je zamišljeno, navedite to).", 170, 210, ['task', 'vocabulary', 'grammar', 'coherence'],
        'Mostar im November – ohne Gedränge (Beispieltext)\n\nSämtliche Reiseführer sagen dasselbe: Wer Mostar sehen will, muss zur Alten Brücke. Stimmt – aber im Sommer stehen dort mittags etliche Reisegruppen gleichzeitig. Ich bin deshalb im November gefahren, in der Nebensaison.\n\nAm ersten Morgen war ich um halb acht an der Brücke, und außer mir waren nur zwei Fotografen da. Danach habe ich mich treiben lassen: Abseits der Hauptgassen gibt es mehrere kleine Werkstätten, in denen Kupfer verarbeitet wird. Ein älterer Handwerker hat mir erklärt, wie er seit vierzig Jahren arbeitet – mit Händen und Füßen und ein paar Wörtern Deutsch, die er als Gastarbeiter gelernt hatte.\n\nManche Restaurants an der Brücke sind teuer und eher touristisch. Mein Geheimtipp: Fragt irgendeinen Einheimischen nach einem Ćevapi-Lokal, in das er selbst geht. Beide Male, als ich das gemacht habe, wurde ich nicht enttäuscht.\n\nFazit: Solche Orte haben in der Nebensaison eine ganz andere Atmosphäre. Packt eine warme Jacke ein – und nehmt euch Zeit.',
        ["catchy title // ilgi çekici başlık // privlačan naslov", "where and when // nerede ve ne zaman // gdje i kada", "discovery away from the crowds // kalabalıktan uzak keşif // otkriće izvan gužve", "encounter with locals // yerlilerle karşılaşma // susret s mještanima", "tip for readers // okurlara öneri // savjet za čitaoce", "four article words // dört artikel sözcüğü // četiri riječi u funkciji člana"]),
    ],
  },
  10: {
    i: "Review: leisure, consumption and adjective endings after article words. // Tekrar: boş zaman, tüketim ve artikel sözcüklerinden sonra sıfat ekleri. // Ponavljanje: slobodno vrijeme, potrošnja i pridjevski nastavci.",
    g: ['de-g-adjective-declension-full', "After der-words: weak endings (-e/-en); after ein-words: mixed (-er/-es in nominative/accusative without article ending); without article: strong (like der-word endings). // der-sözcüklerinden sonra zayıf; ein-sözcüklerinden sonra karma; artikelsiz güçlü ekler. // Poslije der-riječi slabi; poslije ein-riječi mješoviti; bez člana jaki nastavci.",
      [['Bei schönem Wetter treffen wir uns mit einigen alten Freunden in irgendeinem gemütlichen Biergarten.', "In nice weather we meet some old friends in some cosy beer garden. // Hava güzel olunca birkaç eski arkadaşla rahat bir bira bahçesinde buluşuyoruz. // Kad je lijepo vrijeme, nalazimo se s nekoliko starih prijatelja u nekoj ugodnoj bašti."]]],
    r: 'freizeitverhalten kurztrip angesagt abschalten ausgleich gesellig freizeitstress massentourismus einheimische ansturm tagestourist saemtliche etliche ausgebucht irgendein solch erreichbar entzugserscheinung griffbereit vorschweben spontan sich-einigen erlebnisgesellschaft selbstverwirklichung statussymbol einzigartig schrebergarten stammtisch spiessig geheimtipp',
    x: [
      Z('multiple_blanks', 'Bei schön___ Wetter waren sämtlich___ Biergärten voll, aber wir fanden mehrere klein___ Cafés.', [['em', ['em', 'en', 'es']], ['e', ['e', 'en', 'er']], ['e', ['e', 'en', 'er']]]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Manche jungen Leute verbringen ihre Freizeit im Schrebergarten.', 'Manche junge Leute verbringen ihre Freizeit im Schrebergarten.', 'Manche jungem Leute verbringen ihre Freizeit im Schrebergarten.'], 0),
      M('definition_matching', [['der Stammtisch', 'regelmäßiges Treffen in einem Gasthaus'], ['der Tagestourist', 'Besucher, der nicht übernachtet'], ['der Geheimtipp', 'guter Ort, den nur wenige kennen'], ['griffbereit', 'so, dass man es sofort nehmen kann']]),
      C('antonym_selection', 'Was ist das Gegenteil von „erreichbar sein“?', ['offline sein', 'gesellig sein', 'spontan sein'], 0),
      I('translate_sentence', 'Übersetzen Sie: All the hotels were fully booked.', ['Sämtliche Hotels waren ausgebucht.', 'Alle Hotels waren ausgebucht.']),
      C('appropriate_response', 'Ein Freund fragt: „Was sollen wir Samstag machen?“ Sie haben keine feste Idee. Was sagen Sie?', ['Lass uns irgendetwas Spontanes machen – vielleicht einen Ausflug?', 'Sämtliche.', 'Ich bin ausgebucht.'], 0),
    ],
  },
};
