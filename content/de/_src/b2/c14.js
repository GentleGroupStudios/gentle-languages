const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Vocabulary for ethical debates: genetic engineering, animal testing, responsibility. // Etik tartışmalar için sözcükler: gen teknolojisi, hayvan deneyleri, sorumluluk. // Vokabular za etičke rasprave: genetički inženjering, eksperimenti na životinjama, odgovornost.",
    v: [
      n('Gentechnik', 'f', '(kein Plural)', "genetic engineering // gen teknolojisi // genetički inženjering"),
      n('Tierversuch', 'm', 'die Tierversuche', "animal experiment // hayvan deneyi // eksperiment na životinjama"),
      n('Ethik', 'f', '(kein Plural)', "ethics // etik // etika"),
      n('Embryo', 'm', 'die Embryonen', "embryo // embriyo // embrij"),
      n('Erbgut', 'n', '(kein Plural)', "genetic material, genome // genetik materyal // genetski materijal"),
      vb('eingreifen', 'greift ein|griff ein|hat eingegriffen', "to intervene // müdahale etmek // intervenisati|zahvatiti"),
      n('Menschenwürde', 'f', '(kein Plural)', "human dignity // insan onuru // ljudsko dostojanstvo"),
      n('Gewissen', 'n', '(kein Plural)', "conscience // vicdan // savjest"),
      n('Grenzfall', 'm', 'die Grenzfälle', "borderline case // sınır durum // granični slučaj"),
      vb('verantworten', 'verantwortet|verantwortete|hat verantwortet', "to answer for, to take responsibility for // sorumluluğunu üstlenmek // snositi odgovornost za"),
    ],
    r: 'verantwortung',
    s: [
      s('Darf der Mensch in das Erbgut künftiger Generationen eingreifen?', "May humans intervene in the genome of future generations? // İnsan gelecek kuşakların genetik materyaline müdahale edebilir mi? // Smije li čovjek zahvatiti u genetski materijal budućih generacija?", 'eingreifen'),
      s('Die Würde des Menschen ist unantastbar – so beginnt das Grundgesetz.', "Human dignity is inviolable – that's how the Basic Law begins. // İnsan onuru dokunulmazdır – Temel Yasa böyle başlar. // Dostojanstvo čovjeka je nepovredivo – tako počinje Temeljni zakon.", 'Würde'),
    ],
    x: [
      M('definition_matching', [['das Gewissen', 'die innere Stimme, die sagt, was richtig ist'], ['der Tierversuch', 'ein Experiment mit lebenden Tieren'], ['das Erbgut', 'alle Gene eines Lebewesens'], ['der Grenzfall', 'eine Situation, die nicht klar zu bewerten ist']]),
      C('vocabulary_in_context', 'Wer eine riskante Entscheidung trifft, muss sie auch ___.', ['verantworten', 'eingreifen', 'widerlegen'], 0),
      I('write_word', 'Wie heißt die Wissenschaft vom moralisch richtigen Handeln?', ['Ethik', 'die Ethik']),
    ],
  },
  2: {
    i: "The gene scissors CRISPR: an article presenting chances and risks. // Gen makası CRISPR: fırsatları ve riskleri sunan bir makale. // Genske škare CRISPR: članak o šansama i rizicima.",
    v: [n('Genschere', 'f', 'die Genscheren', "gene scissors (CRISPR) // gen makası // genske makaze|genske škare"), n('Erbkrankheit', 'f', 'die Erbkrankheiten', "hereditary disease // kalıtsal hastalık // nasljedna bolest"), w('unabsehbar', 'adjective', "unforeseeable // önceden kestirilemez // nepredvidiv")],
    r: 'erbgut eingreifen embryo gentechnik',
    rd: rd('Die Genschere: Heilung oder Hybris?', 'article', `
Mit der Methode CRISPR/Cas9, oft einfach „Genschere“ genannt, lässt sich das Erbgut von Pflanzen, Tieren und Menschen gezielter, schneller und günstiger verändern als mit älteren Verfahren. Die Biochemikerinnen Emmanuelle Charpentier und Jennifer Doudna erhielten für die Entwicklung der Methode 2020 den Nobelpreis für Chemie.

Die Hoffnungen sind groß. Forschende arbeiten daran, Erbkrankheiten zu behandeln, bei denen ein einzelnes fehlerhaftes Gen die Ursache ist. In der Landwirtschaft könnten Pflanzen entstehen, die Trockenheit besser vertragen.

Doch die Methode wirft schwierige Fragen auf. Eingriffe in Körperzellen eines erkrankten Menschen betreffen nur diese eine Person. Verändert man dagegen das Erbgut von Embryonen, werden die Veränderungen an alle Nachkommen weitergegeben – mit unabsehbaren Folgen. 2018 gab ein chinesischer Forscher bekannt, die Gene von Embryonen verändert zu haben, aus denen Zwillinge geboren wurden. Die Empörung in der Fachwelt war groß; er soll grundlegende ethische Regeln missachtet haben und wurde später in China zu einer Haftstrafe verurteilt.

Kritiker warnen außerdem vor „Designerbabys“: Was als Therapie beginnt, könnte in Zukunft dazu genutzt werden, Eigenschaften wie Größe oder Intelligenz auszuwählen. Befürworter halten dagegen, dass man Menschen nicht aus Angst vor Missbrauch eine Heilung verweigern dürfe. Die Frage, wo die Grenze verläuft, muss nicht nur von der Wissenschaft, sondern von der ganzen Gesellschaft beantwortet werden.`,
      [['gezielt', "targeted // hedefli // ciljano"], ['vertragen', "to tolerate // dayanmak, kaldırmak // podnositi"], ['die Nachkommen', "descendants // torunlar, soy // potomci"], ['die Empörung', "outrage // öfke, infial // ogorčenje"], ['missachten', "to disregard // hiçe saymak // ne poštovati"]],
      [
        q('main_idea', 'Wie ist der Text aufgebaut?', ['Er stellt Chancen und Risiken der Genschere dar und betont die gesellschaftliche Verantwortung.', 'Er lehnt jede Gentechnik ab.', 'Er erklärt nur die Technik.'], 0),
        q('specific_information', 'Wofür erhielten Charpentier und Doudna den Nobelpreis?', ['für die Entwicklung der Methode CRISPR/Cas9', 'für die Heilung von Krebs', 'für Pflanzenforschung'], 0),
        q('mc_comprehension', 'Warum sind Eingriffe in Embryonen besonders umstritten?', ['Die Veränderungen werden an alle Nachkommen weitergegeben.', 'Sie sind teurer.', 'Sie betreffen nur eine Person.'], 0),
        TF('Die Fachwelt reagierte 2018 begeistert auf die Nachricht aus China.', false),
        q('contextual_vocabulary', '„Befürworter halten dagegen, …“ bedeutet:', ['Befürworter argumentieren anders.', 'Befürworter halten etwas fest.', 'Befürworter sind dagegen.'], 0),
      ]),
    x: [
      K('word_categorization', [['Chancen', ['Erbkrankheiten behandeln', 'Pflanzen gegen Trockenheit']], ['Risiken', ['unabsehbare Folgen für Nachkommen', 'Designerbabys', 'Missbrauch']]]),
      W('open_question', "Should gene editing of embryos be allowed to prevent serious hereditary diseases? Answer in 60–80 words with arguments. // Ciddi kalıtsal hastalıkları önlemek için embriyolarda gen düzenlemesine izin verilmeli mi? 60–80 sözcükle gerekçeli yanıt verin. // Treba li dozvoliti genetsko uređivanje embrija radi sprečavanja teških nasljednih bolesti? Odgovorite u 60–80 riječi s argumentima.", 60, 80, ['task', 'coherence', 'grammar'],
        'Ich bin hin- und hergerissen. Einerseits verstehe ich Eltern, die ihrem Kind eine schwere Erbkrankheit ersparen wollen. Andererseits sind die Folgen für spätere Generationen unabsehbar, und die Grenze zur Auswahl von Eigenschaften ist schwer zu ziehen. Deshalb sollten solche Eingriffe meiner Meinung nach vorerst verboten bleiben, bis die Risiken besser erforscht sind und die Gesellschaft klare Regeln gefunden hat.', []),
    ],
  },
  3: {
    i: "The past infinitive with haben and sein: geprüft zu haben, gekommen zu sein. // haben ve sein ile geçmiş mastar. // Prošli infinitiv s haben i sein.",
    g: ['de-g-infinitive-past', "Participle II + zu haben/sein expresses an action that happened before the main verb: Er bedauert, die Daten nicht geprüft zu haben. Use sein with verbs that take sein in the perfect. // Ortaç + zu haben/sein, ana fiilden önce olmuş bir eylemi anlatır. Perfekt'te sein alan fiillerle sein. // Particip II + zu haben/sein izražava radnju koja se desila prije glavnog glagola. Sa glagolima koji u perfektu idu sa sein – sein.",
      [['Er bedauert, die Daten nicht geprüft zu haben.', "He regrets not having checked the data. // Verileri kontrol etmemiş olmaktan pişman. // Žali što nije provjerio podatke."], ['Sie ist stolz, als Erste in ihrer Familie promoviert zu haben.', "She is proud to have been the first in her family to get a doctorate. // Ailesinde doktora yapan ilk kişi olmaktan gurur duyuyor. // Ponosna je što je prva u porodici doktorirala."]]],
    v: [vb('bedauern', 'bedauert|bedauerte|hat bedauert', "to regret // pişman olmak, üzülmek // žaliti"), vb('bestreiten', 'bestreitet|bestritt|hat bestritten', "to deny, to dispute // inkâr etmek // poricati|osporavati")],
    r: 'zugeben behaupten',
    s: [
      s('Die Firma bestreitet, von den Risiken gewusst zu haben.', "The company denies having known about the risks. // Şirket risklerden haberdar olduğunu inkâr ediyor. // Firma poriče da je znala za rizike.", 'gewusst zu haben'),
    ],
    x: [
      I('sentence_transformation', 'Formen Sie um: Ich bin froh, dass ich das Studium abgeschlossen habe.', ['Ich bin froh, das Studium abgeschlossen zu haben.']),
      I('sentence_transformation', 'Formen Sie um: Er erinnert sich nicht, dass er die Mail gelesen hat.', ['Er erinnert sich nicht, die Mail gelesen zu haben.']),
      Z('fill_blank', 'Sie bedauert, nicht früher nach Hause ___ zu sein.', [['gegangen', ['gegangen', 'gehen', 'gegangenen']]]),
      C('tense_selection', 'Was passt? „Er gibt zu, …“ (Die Handlung ist vorbei.)', ['einen Fehler gemacht zu haben', 'einen Fehler zu machen', 'einen Fehler gemacht zu sein'], 0),
    ],
  },
  4: {
    i: "Animal testing – necessary? Arguing for and against in a discussion. // Hayvan deneyleri – gerekli mi? Bir tartışmada lehte ve aleyhte görüş bildirmek. // Eksperimenti na životinjama – potrebni? Argumentiranje za i protiv.",
    g: ['de-g-infinitive-past', "In discussions the past infinitive is used for reproaches and admissions: Sie werfen uns vor, Tiere gequält zu haben. Ich gebe zu, das unterschätzt zu haben. // Tartışmalarda suçlama ve itiraflar için kullanılır. // U diskusijama se koristi za prigovore i priznanja.",
      [['Ich gebe zu, die Alternativen lange unterschätzt zu haben.', "I admit that I long underestimated the alternatives. // Alternatifleri uzun süre hafife aldığımı kabul ediyorum. // Priznajem da sam dugo potcjenjivao alternative."]]],
    v: [n('Versuchstier', 'n', 'die Versuchstiere', "laboratory animal // deney hayvanı // laboratorijska životinja"), vb('quälen', 'quält|quälte|hat gequält', "to torment, to cause suffering // eziyet etmek // mučiti"), n('Alternativmethode', 'f', 'die Alternativmethoden', "alternative method // alternatif yöntem // alternativna metoda")],
    r: 'tierversuch gewissen verantworten',
    d: dl("Tierversuche – notwendig? // Hayvan deneyleri – gerekli mi? // Eksperimenti na životinjama – potrebni?", "A (fictional) TV debate between a medical researcher, Prof. Lindner, and an animal-rights activist, Frau Hoxha. // Bir tıp araştırmacısı Prof. Lindner ile hayvan hakları aktivisti Bayan Hoxha arasında (kurgusal) bir televizyon tartışması. // (Izmišljena) TV-debata između medicinskog istraživača prof. Lindnera i aktivistice za prava životinja gđe Hoxha.", [
      ['Moderatorin', 'Herr Lindner, brauchen wir heute überhaupt noch Tierversuche?', "Mr Lindner, do we even still need animal experiments today? // Bay Lindner, bugün hâlâ hayvan deneylerine ihtiyacımız var mı? // Gospodine Lindner, trebaju li nam danas uopće još eksperimenti na životinjama?"],
      ['Prof. Lindner', 'In vielen Bereichen leider ja. Bevor ein neues Medikament an Menschen getestet wird, muss man wissen, wie es im ganzen Organismus wirkt. Das lässt sich in der Zellkultur noch nicht vollständig simulieren.', "In many areas, unfortunately, yes. Before a new drug is tested on humans, you have to know how it works in the whole organism. That can't yet be fully simulated in cell culture. // Ne yazık ki birçok alanda evet. Yeni bir ilaç insanlarda test edilmeden önce tüm organizmada nasıl etki ettiğini bilmek gerekir. Bu henüz hücre kültüründe tam olarak simüle edilemiyor. // Nažalost, u mnogim oblastima da. Prije nego što se novi lijek testira na ljudima, mora se znati kako djeluje u cijelom organizmu. To se još ne može potpuno simulirati u ćelijskoj kulturi."],
      ['Frau Hoxha', 'Mit Verlaub, das sagt die Forschung seit Jahrzehnten. Man wirft Ihnen zu Recht vor, Alternativmethoden viel zu lange vernachlässigt zu haben. Organe auf Chips, Computermodelle – das alles gibt es inzwischen.', "With respect, research has been saying that for decades. You are rightly accused of having neglected alternative methods for far too long. Organs on chips, computer models – all of that exists now. // Kusura bakmayın ama araştırma dünyası bunu onlarca yıldır söylüyor. Alternatif yöntemleri çok uzun süre ihmal etmekle haklı olarak suçlanıyorsunuz. Çip üzerinde organlar, bilgisayar modelleri – bunların hepsi artık var. // Uz dužno poštovanje, istraživači to govore decenijama. S pravom vam se prigovara da ste predugo zanemarivali alternativne metode. Organi na čipu, kompjuterski modeli – sve to sada postoji."],
      ['Prof. Lindner', 'Ich gebe zu, dass sich da viel bewegt hat, und das begrüße ich. Wir arbeiten nach dem Prinzip, Tierversuche zu vermeiden, wo es geht, die Zahl der Tiere zu verringern und ihr Leiden zu minimieren. Aber ganz verzichten können wir noch nicht.', "I admit a lot has changed there, and I welcome that. We work on the principle of avoiding animal experiments where possible, reducing the number of animals and minimizing their suffering. But we can't do without them completely yet. // Bu konuda çok şey değiştiğini kabul ediyorum ve bunu memnuniyetle karşılıyorum. Mümkün olduğunca hayvan deneylerinden kaçınma, hayvan sayısını azaltma ve acılarını en aza indirme ilkesiyle çalışıyoruz. Ama henüz tamamen vazgeçemeyiz. // Priznajem da se tu mnogo toga promijenilo i to pozdravljam. Radimo po principu da izbjegavamo eksperimente na životinjama gdje god je moguće, smanjujemo broj životinja i minimiziramo njihovu patnju. Ali potpuno se još ne možemo odreći."],
      ['Frau Hoxha', 'Dann fordere ich wenigstens einen verbindlichen Plan, bis wann der Ausstieg geschafft sein soll. Ohne Druck ändert sich nichts.', "Then at least I demand a binding plan for when the phase-out is to be achieved. Without pressure nothing changes. // O zaman en azından çıkışın ne zamana kadar tamamlanacağına dair bağlayıcı bir plan istiyorum. Baskı olmadan hiçbir şey değişmez. // Onda barem zahtijevam obavezujući plan do kada treba da se izađe iz toga. Bez pritiska se ništa ne mijenja."],
    ]),
    x: [
      C('dialogue_comprehension', 'Welches Argument bringt Prof. Lindner für Tierversuche?', ['Die Wirkung im ganzen Organismus lässt sich noch nicht vollständig simulieren.', 'Tierversuche sind billiger.', 'Tiere haben keine Schmerzen.'], 0),
      C('dialogue_comprehension', 'Was fordert Frau Hoxha am Ende?', ['einen verbindlichen Plan für den Ausstieg', 'ein sofortiges Verbot ohne Plan', 'mehr Geld für Tierversuche'], 0),
      C('speaker_intention', 'Was signalisiert Frau Hoxha mit „Mit Verlaub, …“?', ['höflich formulierten Widerspruch', 'volle Zustimmung', 'eine Entschuldigung'], 0),
      R('guided_conversation', "Take part in the debate. React to the argument and use a past infinitive (e.g. vorwerfen, zugeben, bedauern). // Tartışmaya katılın. Argümana tepki verin ve geçmiş mastar kullanın. // Učestvujte u debati. Reagujte na argument i koristite prošli infinitiv.", [
        ['Moderatorin', 'Was halten Sie von Tierversuchen für Kosmetik?', "What do you think of animal testing for cosmetics? // Kozmetik için hayvan deneyleri hakkında ne düşünüyorsunuz? // Šta mislite o testiranju kozmetike na životinjama?"],
        { learner: true, speaker: 'Sie', t: 'Die halte ich für nicht vertretbar. Ich finde es richtig, dass die EU sie verboten hat.' },
        ['Moderatorin', 'Und in der Medizin?', "And in medicine? // Peki tıpta? // A u medicini?"],
        { learner: true, speaker: 'Sie', t: 'Da ist es schwieriger. Ich gebe zu, mich mit den Alternativen noch nicht genug beschäftigt zu haben, aber wo es sie gibt, sollte man sie nutzen.' },
      ]),
    ],
  },
  5: {
    i: "Reporting claims: modal verb + past infinitive (soll … gefälscht haben, will … gewusst haben). // İddiaları aktarmak: kiplik fiil + geçmiş mastar. // Prenošenje tvrdnji: modalni glagol + prošli infinitiv.",
    g: ['de-g-infinitive-past', "sollen + past infinitive = it is said that (others claim); wollen + past infinitive = the subject claims it (doubtfully). Typical in the news: Der Forscher soll Daten gefälscht haben. // sollen + geçmiş mastar = söylendiğine göre (-mış); wollen + geçmiş mastar = kendisi iddia ediyor. // sollen + prošli inf. = navodno (tvrde drugi); wollen + prošli inf. = sam tvrdi.",
      [['Er soll die Ergebnisse gefälscht haben.', "He is said to have falsified the results. // Sonuçları tahrif ettiği söyleniyor. // Navodno je krivotvorio rezultate."], ['Sie will von nichts gewusst haben.', "She claims to have known nothing. // Hiçbir şey bilmediğini iddia ediyor. // Tvrdi da ništa nije znala."]]],
    v: [vb('fälschen', 'fälscht|fälschte|hat gefälscht', "to falsify, to forge // tahrif etmek, sahtesini yapmak // krivotvoriti|falsificirati"), w('angeblich', 'adverb', "allegedly // iddiaya göre // navodno")],
    s: [
      s('Der Doktorand will die Fehler in der Tabelle nicht bemerkt haben.', "The doctoral student claims not to have noticed the errors in the table. // Doktora öğrencisi tablodaki hataları fark etmediğini iddia ediyor. // Doktorand tvrdi da nije primijetio greške u tabeli.", 'will'),
    ],
    x: [
      I('sentence_transformation', 'Mit „sollen“: Man berichtet, dass die Professorin Teile der Arbeit abgeschrieben hat.', ['Die Professorin soll Teile der Arbeit abgeschrieben haben.']),
      I('sentence_transformation', 'Mit „wollen“: Er behauptet, dass er die Proben korrekt gelagert hat.', ['Er will die Proben korrekt gelagert haben.']),
      M('word_matching', [['Er soll gelogen haben.', 'Andere sagen, dass er gelogen hat.'], ['Er will nicht gelogen haben.', 'Er selbst behauptet, nicht gelogen zu haben.'], ['Er muss gelogen haben.', 'Ich bin mir fast sicher, dass er gelogen hat.']]),
      C('correct_sentence_selection', 'Welcher Satz bedeutet „Angeblich ist sie gestern abgereist“?', ['Sie soll gestern abgereist sein.', 'Sie will gestern abreisen.', 'Sie soll gestern abreisen haben.'], 0),
    ],
  },
  6: {
    i: "Falsified data: a (fictional) radio report on scientific misconduct. // Sahte veriler: bilimsel suistimal hakkında (kurgusal) bir radyo haberi. // Krivotvoreni podaci: (izmišljeni) radio-izvještaj o naučnom prekršaju.",
    g: ['de-g-infinitive-past', "News language uses sollen + past infinitive to report unconfirmed accusations, and wollen for the accused person's own claims. // Haber dilinde doğrulanmamış suçlamalar için sollen, suçlananın kendi iddiaları için wollen kullanılır. // Jezik vijesti koristi sollen za nepotvrđene optužbe, a wollen za tvrdnje optuženog.",
      [['Der Leiter des Instituts soll von den Manipulationen gewusst haben.', "The head of the institute is said to have known about the manipulations. // Enstitü müdürünün manipülasyonlardan haberdar olduğu söyleniyor. // Direktor instituta je navodno znao za manipulacije."]]],
    v: [n('Fehlverhalten', 'n', '(kein Plural)', "misconduct // suistimal, kusurlu davranış // nedolično ponašanje|prekršaj"), vb('manipulieren', 'manipuliert|manipulierte|hat manipuliert', "to manipulate // manipüle etmek // manipulisati"), vb('zurückziehen', 'zieht zurück|zog zurück|hat zurückgezogen', "to withdraw, to retract // geri çekmek // povući")],
    r: 'faelschen angeblich fachzeitschrift',
    d: dl("Gefälschte Daten // Sahte veriler // Krivotvoreni podaci", "A radio news report. The university and the people are fictional (fiktives Beispiel). // Bir radyo haberi. Üniversite ve kişiler kurgusaldır. // Radio-vijest. Univerzitet i osobe su izmišljeni.", [
      ['Sprecherin', 'Wissenschaft. An der fiktiven Universität Nordstadt gibt es Vorwürfe gegen einen bekannten Krebsforscher. Er soll in mehreren Studien Daten manipuliert haben.', "Science. At the fictional University of Nordstadt there are allegations against a well-known cancer researcher. He is said to have manipulated data in several studies. // Bilim. Kurgusal Nordstadt Üniversitesi'nde tanınmış bir kanser araştırmacısına yönelik suçlamalar var. Birçok çalışmada verileri manipüle ettiği öne sürülüyor. // Nauka. Na izmišljenom Univerzitetu Nordstadt postoje optužbe protiv poznatog istraživača raka. Navodno je manipulisao podacima u više studija."],
      ['Sprecherin', 'Aufgefallen waren die Unstimmigkeiten einer Doktorandin aus seinem eigenen Team. Bilder in zwei Veröffentlichungen sollen mehrfach verwendet worden sein, obwohl sie angeblich unterschiedliche Versuche zeigen.', "The inconsistencies were noticed by a doctoral student from his own team. Images in two publications are said to have been used several times, although they supposedly show different experiments. // Tutarsızlıkları kendi ekibinden bir doktora öğrencisi fark etmişti. İki yayındaki görüntülerin, sözde farklı deneyleri göstermelerine rağmen birkaç kez kullanıldığı ileri sürülüyor. // Nedosljednosti je primijetila doktorandica iz njegovog vlastitog tima. Slike u dvije publikacije navodno su korištene više puta, iako tobože prikazuju različite eksperimente."],
      ['Sprecherin', 'Der Forscher selbst weist die Vorwürfe zurück. Er will von den doppelten Bildern nichts gewusst haben und spricht von einem Versehen eines Mitarbeiters.', "The researcher himself rejects the allegations. He claims to have known nothing about the duplicated images and speaks of an oversight by a staff member. // Araştırmacı suçlamaları reddediyor. Çift görüntülerden haberi olmadığını iddia ediyor ve bir çalışanın dikkatsizliğinden söz ediyor. // Sam istraživač odbacuje optužbe. Tvrdi da nije ništa znao o dupliranim slikama i govori o propustu jednog saradnika."],
      ['Sprecherin', 'Eine Kommission der Universität prüft den Fall. Eine Fachzeitschrift hat einen der Artikel bereits zurückgezogen. Die Doktorandin, die den Fall ins Rollen gebracht hat, wird von Kolleginnen und Kollegen für ihren Mut gelobt.', "A university commission is examining the case. A specialist journal has already retracted one of the articles. The doctoral student who set the case in motion is being praised by colleagues for her courage. // Üniversitenin bir komisyonu olayı inceliyor. Bir bilimsel dergi makalelerden birini çoktan geri çekti. Olayı başlatan doktora öğrencisi cesaretinden dolayı meslektaşları tarafından övülüyor. // Komisija univerziteta ispituje slučaj. Jedan stručni časopis je već povukao jedan od članaka. Doktorandicu koja je pokrenula slučaj kolege hvale zbog hrabrosti."],
    ]),
    x: [
      C('extended_listening', 'Was wird dem Forscher vorgeworfen?', ['Er soll Daten manipuliert haben.', 'Er soll Geld gestohlen haben.', 'Er soll eine Doktorandin entlassen haben.'], 0),
      C('extended_listening', 'Wie reagiert der Forscher?', ['Er will von den doppelten Bildern nichts gewusst haben.', 'Er gibt alles zu.', 'Er tritt sofort zurück.'], 0),
      C('extended_listening', 'Wer hat die Unstimmigkeiten entdeckt?', ['eine Doktorandin aus seinem Team', 'eine Journalistin', 'die Kommission'], 0),
      I('listen_type', 'Ergänzen Sie, was Sie gehört haben: „Eine Fachzeitschrift hat einen der Artikel bereits ___.“', ['zurückgezogen'], { audio: 'Eine Fachzeitschrift hat einen der Artikel bereits zurückgezogen.' }),
    ],
  },
  7: {
    i: "Evaluating actions morally: justifiable, questionable, reprehensible. // Eylemleri ahlaki olarak değerlendirmek: savunulabilir, şüpheli, kınanası. // Moralna ocjena postupaka: opravdano, upitno, za osudu.",
    v: [
      w('vertretbar', 'adjective', "justifiable, defensible // savunulabilir // opravdan|prihvatljiv"),
      w('fragwürdig', 'adjective', "questionable, dubious // şüpheli, sorgulanabilir // upitan|sumnjiv"),
      w('verwerflich', 'adjective', "reprehensible // kınanması gereken // za osudu|prijekoran"),
      w('legitim', 'adjective', "legitimate // meşru // legitiman"),
      w('bedenklich', 'adjective', "worrying, of concern // kaygı verici // zabrinjavajući"),
      w('unbedenklich', 'adjective', "harmless, safe // zararsız, sakıncasız // bezopasan"),
      w('moralisch', 'adjective', "moral // ahlaki // moralni"),
      vb('rechtfertigen', 'rechtfertigt|rechtfertigte|hat gerechtfertigt', "to justify // haklı çıkarmak, gerekçelendirmek // opravdati"),
      n('Abwägung', 'f', 'die Abwägungen', "weighing up, balancing // tartma, değerlendirme // odvagivanje"),
      w('zulässig', 'adjective', "permissible // izin verilen // dozvoljen|dopušten"),
    ],
    s: [
      s('Rechtlich mag das zulässig sein, moralisch halte ich es für fragwürdig.', "Legally that may be permissible, but morally I find it questionable. // Hukuken buna izin verilebilir ama ahlaki açıdan şüpheli buluyorum. // Pravno to može biti dozvoljeno, ali moralno to smatram upitnim.", 'fragwürdig'),
      s('Kein Ziel kann rechtfertigen, dass Menschen ohne ihr Wissen als Versuchspersonen benutzt werden.', "No goal can justify people being used as test subjects without their knowledge. // Hiçbir amaç insanların bilgileri olmadan denek olarak kullanılmasını haklı çıkaramaz. // Nijedan cilj ne može opravdati da se ljudi bez svog znanja koriste kao ispitanici.", 'rechtfertigen'),
    ],
    x: [
      O('word_ordering', 'Ordnen Sie von positiv nach negativ.', 'unbedenklich || vertretbar || fragwürdig || bedenklich || verwerflich', { unit: 'word' }),
      C('synonym_selection', 'Welches Wort bedeutet fast dasselbe wie „vertretbar“?', ['zu rechtfertigen', 'verwerflich', 'bedenklich'], 0),
      M('definition_matching', [['zulässig', 'Es ist erlaubt.'], ['verwerflich', 'Es ist moralisch sehr schlecht.'], ['bedenklich', 'Es macht Sorgen.'], ['legitim', 'Es ist berechtigt.']]),
      C('vocabulary_in_context', 'Daten zu fälschen, um eine Karriere zu fördern, ist ___.', ['verwerflich', 'unbedenklich', 'vertretbar'], 0),
    ],
  },
  8: {
    i: "The German Ethics Council: how ethical questions are debated. // Alman Etik Konseyi: etik soruların nasıl tartışıldığı. // Njemačko etičko vijeće: kako se raspravlja o etičkim pitanjima.",
    v: [n('Gremium', 'n', 'die Gremien', "committee, body // kurul // tijelo|odbor"), n('Empfehlung', 'f', 'die Empfehlungen', "recommendation // tavsiye // preporuka"), w('verbindlich', 'adjective', "binding // bağlayıcı // obavezujući")],
    r: 'ethik abwaegung menschenwuerde gremium',
    rd: rd('Wer berät die Politik in ethischen Fragen?', 'culture', `
Darf man Embryonen für die Forschung nutzen? Wie sollen Organspenden geregelt werden? Welche Grenzen braucht künstliche Intelligenz in der Medizin? Für solche Fragen gibt es in Deutschland den Deutschen Ethikrat.

Der Ethikrat ist ein unabhängiges Gremium. Seine Mitglieder kommen aus ganz unterschiedlichen Bereichen: aus Medizin und Naturwissenschaften, aus Philosophie und Theologie, aus den Rechts- und Sozialwissenschaften. Ernannt werden sie auf Vorschlag von Bundestag und Bundesregierung.

Der Rat verfasst Stellungnahmen und Empfehlungen, veranstaltet öffentliche Tagungen und soll die gesellschaftliche Debatte fördern. Seine Empfehlungen sind allerdings nicht verbindlich: Entscheiden müssen am Ende das Parlament und die Gerichte.

Interessant ist, dass der Rat nicht immer zu einer gemeinsamen Position kommt. Oft enthalten Stellungnahmen mehrere Meinungen nebeneinander, und Minderheiten können ihre abweichende Sicht begründen. Gerade darin sehen viele eine Stärke: Ethische Abwägungen haben selten nur eine richtige Antwort – aber man kann die Argumente transparent machen.`,
      [['beraten', "to advise // danışmanlık etmek // savjetovati"], ['ernennen', "to appoint // atamak // imenovati"], ['verfassen', "to write, to draft // kaleme almak // sastaviti|napisati"], ['die Tagung', "conference // toplantı, konferans // konferencija|skup"], ['abweichend', "dissenting, differing // farklı, aykırı // odstupajući|različit"]],
      [
        q('main_idea', 'Was erfährt man im Text?', ['wie der Deutsche Ethikrat zusammengesetzt ist und arbeitet', 'wie man Organspender wird', 'wie Gesetze im Bundestag beschlossen werden'], 0),
        q('mc_comprehension', 'Welche Wirkung haben die Empfehlungen des Ethikrats?', ['Sie sind nicht verbindlich; entscheiden müssen Parlament und Gerichte.', 'Sie sind sofort Gesetz.', 'Sie gelten nur für Ärzte.'], 0),
        TF('Im Ethikrat sitzen nur Mediziner.', false),
        q('mc_comprehension', 'Warum sehen viele die unterschiedlichen Meinungen im Rat als Stärke?', ['Sie machen die Argumente transparent.', 'Sie verzögern Entscheidungen.', 'Sie sind billiger.'], 0),
      ]),
    x: [
      C('scenario_decision', 'Sie sollen in einem Ethik-Gremium eine Entscheidung vorbereiten, bei der die Meinungen stark auseinandergehen. Was ist im Sinne des Textes am sinnvollsten?', ['Mehrheits- und Minderheitsmeinung mit Begründung darstellen', 'die Minderheit nicht erwähnen', 'keine Stellungnahme abgeben'], 0),
      W('short_message', "Write a short (40–60 words) post for a forum: is it good that ethics councils only give non-binding recommendations? // Bir forum için kısa bir gönderi yazın (40–60 sözcük): Etik konseylerinin yalnızca bağlayıcı olmayan tavsiyeler vermesi iyi mi? // Napišite kratak post (40–60 riječi) za forum: je li dobro što etička vijeća daju samo neobavezujuće preporuke?", 40, 60, ['task', 'grammar', 'coherence'],
        'Ich finde das richtig. Ein Ethikrat ist nicht gewählt, deshalb sollte er nicht selbst entscheiden. Seine Aufgabe ist es, Argumente zu sammeln und abzuwägen. Entscheiden müssen die Abgeordneten, die dafür auch die Verantwortung tragen. Allerdings wäre es gut, wenn sie die Empfehlungen ernster nähmen.', []),
    ],
  },
  9: {
    i: "Writing a reasoned ethical statement. // Gerekçeli bir etik görüş yazmak. // Pisanje obrazloženog etičkog stava.",
    v: [vb('befürworten', 'befürwortet|befürwortete|hat befürwortet', "to support, to advocate // savunmak, desteklemek // zagovarati|podržati")],
    r: 'vertretbar fragwuerdig verwerflich rechtfertigen abwaegung tierversuch gentechnik',
    x: [
      W('argument', "Choose one topic: (a) animal experiments in medicine, (b) gene editing of embryos, (c) using health data for research without explicit consent. Write a reasoned statement (150–180 words): state the issue, weigh at least two arguments on each side, evaluate (vertretbar, fragwürdig …) and give a clear position. Use at least one past infinitive. // Bir konu seçin ve gerekçeli bir görüş yazın (150–180 sözcük). En az bir geçmiş mastar kullanın. // Izaberite temu i napišite obrazložen stav (150–180 riječi). Koristite barem jedan prošli infinitiv.", 150, 180, ['structure', 'coherence', 'grammar', 'vocabulary'],
        'Stellungnahme: Gesundheitsdaten für die Forschung\n\nKrankenhäuser verfügen über riesige Mengen an Gesundheitsdaten. Sollten Forschende diese auch ohne ausdrückliche Zustimmung der Patienten nutzen dürfen?\n\nFür eine Nutzung spricht, dass sich Krankheiten mit großen Datenmengen schneller erkennen und besser behandeln lassen. Außerdem profitieren am Ende alle Patientinnen und Patienten davon. Wenn die Daten anonymisiert sind, halte ich das Risiko für vertretbar.\n\nDagegen spricht jedoch, dass sich anonymisierte Daten manchmal doch einzelnen Personen zuordnen lassen. Zudem ist es fragwürdig, über sehr private Informationen zu entscheiden, ohne die Betroffenen zu fragen. Niemand möchte später feststellen, ungewollt Teil einer Studie gewesen zu sein.\n\nNach Abwägung der Argumente befürworte ich ein Widerspruchsmodell: Daten dürfen genutzt werden, aber jeder wird informiert und kann einfach widersprechen. So wird die Forschung unterstützt, ohne die Selbstbestimmung der Menschen zu verletzen.',
        ["issue in the introduction // girişte konu // tema u uvodu", "arguments for and against // lehte ve aleyhte argümanlar // argumenti za i protiv", "evaluative adjectives // değerlendirici sıfatlar // evaluativni pridjevi", "past infinitive // geçmiş mastar // prošli infinitiv", "clear position // net tutum // jasan stav"]),
    ],
  },
  10: {
    i: "Review: research ethics and infinitive constructions. // Tekrar: araştırma etiği ve mastar yapıları. // Ponavljanje: etika istraživanja i infinitivne konstrukcije.",
    g: ['de-g-infinitive-with-zu', "Present infinitive with zu = same time or later (Er hofft, die Studie zu veröffentlichen); past infinitive = earlier (Er freut sich, die Studie veröffentlicht zu haben). // Şimdiki mastar = aynı anda/sonra; geçmiş mastar = önce. // Sadašnji infinitiv = istovremeno/kasnije; prošli infinitiv = ranije.",
      [['Sie hofft, bald zu promovieren. – Sie ist froh, endlich promoviert zu haben.', "She hopes to get her doctorate soon. – She's glad to have finally got her doctorate. // Yakında doktorasını bitirmeyi umuyor. – Sonunda doktorasını bitirmiş olmaktan memnun. // Nada se da će uskoro doktorirati. – Drago joj je što je konačno doktorirala."]]],
    r: 'gentechnik tierversuch erbgut eingreifen menschenwuerde gewissen genschere faelschen manipulieren vertretbar fragwuerdig verwerflich bedauern bestreiten verbindlich',
    x: [
      K('word_categorization', [['gleichzeitig / später', ['Er plant, die Daten zu veröffentlichen.', 'Sie hofft, das Projekt fortzusetzen.']], ['vorher', ['Er bedauert, die Daten veröffentlicht zu haben.', 'Sie ist stolz, das Projekt abgeschlossen zu haben.']]]),
      I('sentence_transformation', 'Mit „sollen“: Es wird berichtet, dass die Firma Tierversuche verschwiegen hat.', ['Die Firma soll Tierversuche verschwiegen haben.']),
      Z('multiple_blanks', 'Die Forscherin bestreitet, Daten ___ zu haben. Ihr Kollege will nichts ___ haben.', [['gefälscht', ['gefälscht', 'fälschen', 'gefälschten']], ['bemerkt', ['bemerkt', 'bemerken', 'zu bemerken']]]),
      C('appropriate_response', 'Jemand sagt: „Tierversuche sind immer verwerflich.“ Wie widersprechen Sie differenziert?', ['Ich verstehe den Punkt, aber in der Medizin halte ich sie in manchen Fällen noch für vertretbar.', 'Das ist Unsinn.', 'Ja, genau.'], 0),
      P('answer_spoken_question', { q: 'Gibt es eine Entscheidung in Ihrem Leben, die Sie bedauern – oder auf die Sie stolz sind? Antworten Sie mit einem Infinitiv Perfekt.', model: 'Ich bin stolz, mit dreißig noch einmal ein Studium angefangen zu haben. Ich bedauere allerdings, nicht früher Deutsch gelernt zu haben.' }),
    ],
  },
};
