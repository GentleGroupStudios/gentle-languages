// C1 c24 Naučna fantastika – Science fiction: future perfect, speculation, counterfactual history. All stories are original.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Science-fiction vocabulary: utopia, dystopia, artificial intelligence, colony, time machine, alternative history. // SF-Wortschatz. // Bilimkurgu kelimeleri.',
    r: 'nadzor pobuna prognoza',
    v: [
      n('utopija', 'f', 'utopije', 'utopia // die Utopie // ütopya'),
      n('distopija', 'f', 'distopije', 'dystopia // die Dystopie // distopya'),
      n('naučna fantastika', 'f', null, 'science fiction // die Science-Fiction // bilimkurgu', { n: 'Abbr. SF; also znanstvena fantastika (hr). // Abk. SF. // Kısaltma SF.' }),
      n('vještačka inteligencija', 'f', null, 'artificial intelligence // die künstliche Intelligenz // yapay zekâ', { n: 'Also umjetna inteligencija. // Auch umjetna inteligencija. // umjetna inteligencija da denir.' }),
      n('svemir', 'm', null, 'space|universe // das Weltall // uzay|evren'),
      n('kolonija', 'f', 'kolonije', 'colony // die Kolonie // koloni'),
      n('vremeplov', 'm', 'vremeplovi', 'time machine // die Zeitmaschine // zaman makinesi'),
      n('alternativna historija', 'f', null, 'alternative history // die Alternativgeschichte // alternatif tarih'),
      v('totalitaran', 'adjective', 'totalitarian // totalitär // totaliter', { f: { f: 'totalitarna', n: 'totalitarno' } }),
      v('postapokaliptičan', 'adjective', 'post-apocalyptic // postapokalyptisch // kıyamet sonrası', { f: { f: 'postapokaliptična', n: 'postapokaliptično' } }),
    ],
    s: [
      s('U distopiji vlast kontroliše svaki korak građana, često u ime njihove sigurnosti.', 'In a dystopia the authorities control every step of the citizens, often in the name of their safety. // In einer Dystopie kontrolliert die Macht jeden Schritt. // Distopyada iktidar vatandaşların her adımını, çoğu zaman güvenlikleri adına kontrol eder.', 'distopiji'),
      s('Alternativna historija pita šta bi bilo da se neki događaj desio drugačije.', 'Alternative history asks what would have happened if an event had turned out differently. // Alternativgeschichte fragt, was wäre wenn … // Alternatif tarih, bir olay farklı gelişseydi ne olurdu diye sorar.', 'Alternativna historija'),
    ],
    xa: 'o0 t1 d1',
    x: [
      M('definition_matching', [['utopija', 'zamišljeno savršeno društvo'], ['distopija', 'zamišljeno društvo u kojem je sve pošlo naopako'], ['vremeplov', 'naprava za putovanje kroz vrijeme'], ['alternativna historija', 'priča o drugačijem toku prošlih događaja']], { i: I3.def }),
      K('word_categorization', [['settings // Schauplätze // mekânlar', ['svemir', 'kolonija', 'postapokaliptičan grad']], ['genres/modes // Genres // türler', ['utopija', 'distopija', 'alternativna historija']], ['technology // Technik // teknoloji', ['vještačka inteligencija', 'vremeplov', 'robot']]]),
      C('vocabulary_in_context', 'Roman opisuje ___ državu u kojoj je zabranjeno čitati stare knjige.', ['totalitarnu', 'utopijsku', 'svemirsku'], 0),
      C('antonym_selection', 'utopija ↔ ?', ['distopija', 'kolonija', 'svemir'], 0, { i: I3.ant }),
    ],
  },
  2: {
    i: 'Read an original dystopian short story. // Lies eine originale dystopische Kurzgeschichte. // Özgün bir distopik öykü okuyun.',
    v: [
      n('kvota', 'f', 'kvote', 'quota|allowance // die Quote|das Kontingent // kota'),
      v('ugasiti se', 'verb', 'to go out (light)|to shut down // erlöschen|ausgehen // sönmek', { id: 'ugasiti-se-c1' }),
    ],
    rd: rd2('Kvota sjećanja', 'story',
      'Ovo je izmišljena priča.\n\nGodine 2097. svaki građanin Grada imao je pravo na tri sjećanja dnevno. Toliko je, govorilo se, dovoljno za sreću. Ostala sjećanja čuvala je Centralna memorija – sigurno, uredno, bez bola.\n\nLana je radila u Memoriji šesnaest godina. Svakog jutra skenirala je zahtjeve: „Sjećanje na more, 2091.“ – odobreno. „Sjećanje na majčin glas“ – odobreno, ali skraćeno na četiri sekunde. „Sjećanje na protest iz 2089.“ – odbijeno. Razlog: nepotrebna uznemirenost.\n\nJedne večeri, dok se Grad gasio, Lana je u sistemu pronašla zahtjev bez imena. „Sjećanje na dan kada smo još sami birali šta pamtimo.“ Sistem nije znao kako da ga kategoriše. Nije postojala oznaka ni za „odobreno“ ni za „odbijeno“.\n\nLana je dugo gledala u ekran. Do sutra ujutro, znala je, zahtjev će biti izbrisan. Do tada će ga, možda, neko već i zaboraviti. A ako ga ona sada otvori – šta će se desiti s njom?\n\nPritisnula je tipku. Na ekranu se pojavilo jedno jedino sjećanje: ljudi na trgu, bez kvota, kako se smiju i svađaju istovremeno. Svjetlo u Memoriji je zatreperilo.\n\nKad je sutradan došla na posao, njena kartica više nije radila. Ali Lana se, prvi put nakon mnogo godina, sjećala svega.',
      [['skenirati', 'to scan // scannen // taramak'], ['uznemirenost', 'agitation|unrest // die Beunruhigung // huzursuzluk'], ['kategorisati', 'to categorise // kategorisieren // sınıflandırmak'], ['zatreperiti', 'to flicker // flackern // titremek'], ['tipka', 'key (on a keyboard) // die Taste // tuş']],
      [
        qi('Šta je glavna tema priče?', ['kontrola sjećanja i sloboda pamćenja', 'putovanje u svemir', 'ljubavna priča u kancelariji'], 0),
        qs('Koliko sjećanja dnevno je imao svaki građanin?', ['tri', 'četiri', 'šesnaest'], 0),
        qm('Zašto je odbijeno sjećanje na protest?', ['zbog „nepotrebne uznemirenosti“', 'jer je bilo predugo', 'jer nije postojalo'], 0),
        qt('Na kraju priče Lana i dalje radi u Memoriji.', 1),
        qv('„Svjetlo je zatreperilo“ znači da je svjetlo …', ['nakratko nemirno titralo', 'postalo jače', 'ugašeno zauvijek'], 0),
      ]),
    x: [
      C('long_reading', 'Why couldn’t the system categorise the nameless request? // Warum konnte das System die Anfrage nicht einordnen? // Sistem talebi neden sınıflandıramadı?', ['it asked for the memory of free choice itself // sie betraf die freie Wahl selbst // özgür seçimin kendisinin anısını istiyordu', 'it was too long // zu lang // çok uzundu', 'it was in another language // andere Sprache // başka bir dildeydi'], 0),
      C('mc_comprehension', 'What is ironic about the claim that three memories are “enough for happiness”? // Was ist ironisch? // Neden ironik?', ['the story shows control, not happiness // die Geschichte zeigt Kontrolle // öykü mutluluk değil kontrol gösteriyor', 'nothing // nichts // hiçbir şey', 'three is a lucky number // drei ist eine Glückszahl // üç uğurlu sayıdır'], 0),
      O('sentence_ordering', 'Order the events. // Ordne die Ereignisse. // Olayları sıralayın.', 'Lana radi u Centralnoj memoriji. || Pronalazi zahtjev bez imena. || Otvara zabranjeno sjećanje. || Njena kartica više ne radi. || Lana se sjeća svega.'),
    ],
  },
  3: {
    i: 'Future perfect and speculation: Do 2100. bit ćemo …, Kad budemo stigli …, Bit će da je … // Futur II und Vermutung. // Gelecekte bitmiş zaman ve tahmin.',
    v: [
      v('bit će da je', 'phrase', 'it must be that|probably (inference) // es wird wohl so sein, dass // herhalde|muhtemelen', { id: 'bit-ce-da-je-c1' }),
      v('do tada', 'phrase', 'by then // bis dahin // o zamana kadar', { id: 'do-tada-c1' }),
    ],
    s: [
      s('Kad budemo stigli na Mars, Zemlja će već biti drugačija.', 'By the time we reach Mars, Earth will already be different. // Wenn wir den Mars erreicht haben, wird sich die Erde verändert haben. // Mars’a vardığımızda Dünya çoktan değişmiş olacak.', 'Kad budemo stigli', { no: true }),
      s('Svjetla su ugašena; bit će da su svi već otišli.', 'The lights are off; everyone must have left already. // Die Lichter sind aus; alle werden schon gegangen sein. // Işıklar sönük; herkes çoktan gitmiş olmalı.', 'bit će da su'),
    ],
    g: gn('bs-g-future-exact', 'The future perfect (futur II: budem + l-participle) is used in time and conditional clauses about the future, after kad, ako, čim, dok, kada: Kad budemo stigli …, Ako budeš završio … . In main clauses Bosnian uses future I, often with već to express completion by a future point: Do 2100. već ćemo naseliti Mjesec. Speculation about the present or past: Bit će da je … (it must be that …), Mora da je …, Valjda je … – these express inference, not future time. // Futur II (budem + l-Partizip) in Temporal-/Konditionalsätzen nach kad, ako, čim; im Hauptsatz Futur I + već; Vermutung: Bit će da je …, Mora da je … // Futur II (budem + -l ortacı) kad, ako, čim’den sonraki yan cümlelerde; ana cümlede Futur I + već; tahmin: Bit će da je …, Mora da je …',
      [['Čim budeš primio poruku, javi mi se.', 'As soon as you have received the message, get in touch. // Sobald du die Nachricht bekommen hast, melde dich. // Mesajı alır almaz bana haber ver.']]),
    xa: 'o1 t0',
    x: [
      Z('multiple_blanks', 'Kad ___ završili projekat, ___ ćemo na odmor.', ['budemo :: budemo,smo,ćemo', 'ići :: ići,išli,idemo'], 'When we have finished the project, we will go on holiday. // Wenn wir das Projekt beendet haben … // Projeyi bitirdiğimizde tatile gideceğiz.'),
      C('correct_sentence_selection', 'Which sentence expresses inference, not future time? // Welcher Satz drückt eine Vermutung aus? // Hangisi gelecek değil tahmin bildiriyor?', ['Bit će da je zaboravio sastanak.', 'Bit će sastanak sutra.', 'Kad bude došao, počet ćemo.'], 0),
      I('sentence_transformation', 'Future perfect: “Kad završiš čitanje, vrati knjigu.” → Kad … // Futur II. // Futur II.', 'Kad budeš završio čitanje, vrati knjigu.|Kad budeš završila čitanje, vrati knjigu.'),
      C('tense_selection', 'Ako ___ do petka, javit ću ti.', ['budem stigao', 'sam stigao', 'bih stigao'], 0),
    ],
  },
  4: {
    i: 'Listen to an excerpt from an original sci-fi radio play. // Hör einen Ausschnitt aus einem SF-Hörspiel. // Özgün bir bilimkurgu radyo oyunundan bir bölüm dinleyin.',
    v: [
      n('signal', 'm', 'signali', 'signal // das Signal // sinyal', { id: 'signal-c1' }),
      n('posada', 'f', 'posade', 'crew // die Besatzung // mürettebat'),
    ],
    s: [
      s('Posada je primila signal koji niko nije mogao objasniti.', 'The crew received a signal nobody could explain. // Die Besatzung empfing ein unerklärliches Signal. // Mürettebat kimsenin açıklayamadığı bir sinyal aldı.', 'Posada'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What surprises the crew about the signal? // Was überrascht die Besatzung? // Mürettebatı ne şaşırtıyor?', ['it is a lullaby in Bosnian // ein Wiegenlied auf Bosnisch // Boşnakça bir ninni', 'it is a warning in English // eine Warnung // İngilizce bir uyarı', 'it is silence // Stille // sessizlik'], 0, { i: LISTEN, a: 'Ovo je izmišljena radio-drama. (Zvuk motora. Pištanje.) KAPETANICA: Šta je to? INŽENJER: Signal, kapetanice. Dolazi s planete za koju smo mislili da je pusta. KAPETANICA: Pusti ga. (Tiha melodija.) INŽENJER: Ovo je… ovo je uspavanka. Na bosanskom. Moja nena mi je to pjevala. KAPETANICA: Nemoguće. Prvi brod je ovdje stigao prije dvjesto godina, i nije se vratio. INŽENJER: Bit će da je neko preživio. Ili bar njihova pjesma. KAPETANICA: (tiho) Kad budemo sletjeli, saznat ćemo. Pripremite posadu.' }),
      C('speaker_intention', 'What does the engineer mean by “Ili bar njihova pjesma”? // Was meint er? // Ne demek istiyor?', ['even if no one survived, their culture did // wenn nicht die Menschen, dann die Kultur // kimse kurtulmadıysa bile kültürleri kurtuldu', 'he dislikes the song // er mag das Lied nicht // şarkıyı sevmiyor', 'the radio is broken // das Radio ist kaputt // radyo bozuk'], 0, { a: 'Bit će da je neko preživio. Ili bar njihova pjesma.' }),
      M('listen_match', [['signal', 'dolazi s „puste“ planete'], ['melodija', 'uspavanka na bosanskom'], ['prvi brod', 'stigao prije dvjesto godina'], ['plan', 'sletjeti i saznati']], { i: LISTEN, a: 'Signal dolazi s planete za koju su mislili da je pusta. To je uspavanka na bosanskom. Prvi brod je stigao prije dvjesto godina. Kad slete, saznat će.' }),
      I('listen_type', I3.listen, 'Kad budemo sletjeli, saznat ćemo.', { a: 'Kad budemo sletjeli, saznat ćemo.' }),
    ],
  },
  5: {
    i: 'Counterfactual history: Da se to nije desilo, … ; Šta bi bilo da … // Kontrafaktische Geschichte. // Gerçek dışı tarih.',
    v: [
      v('šta bi bilo da', 'phrase', 'what would have happened if // was wäre gewesen, wenn // … olsaydı ne olurdu'),
      v('tok historije', 'phrase', 'the course of history // der Lauf der Geschichte // tarihin akışı'),
    ],
    s: [
      s('Šta bi bilo da štamparija nikad nije izumljena?', 'What would have happened if the printing press had never been invented? // Was wäre, wenn der Buchdruck nie erfunden worden wäre? // Matbaa hiç icat edilmeseydi ne olurdu?', 'Šta bi bilo da'),
      s('Jedan slučajan susret može promijeniti tok historije.', 'A single chance encounter can change the course of history. // Eine zufällige Begegnung kann den Lauf der Geschichte ändern. // Tek bir tesadüfi karşılaşma tarihin akışını değiştirebilir.', 'tok historije'),
    ],
    g: gn('bs-g-conditional-past', 'Counterfactual history uses da + perfect / da + nije in the if-clause and the conditional in the main clause: Da štamparija nije izumljena, znanje bi se širilo sporije. Formal past conditional (bio bi + participle: bila bi se širila) appears in literary or emphatic style. Variants: Šta bi bilo da …?, Da nije bilo …, Bez … ne bi … . In argument, counterfactuals are speculative: mark them (Moguće je da bi …, Teško je reći, ali …). // Kontrafaktische Geschichte: da + Perfekt, Hauptsatz Konditional; formell bio bi + Partizip; Varianten: Šta bi bilo da …?, Da nije bilo …; als Spekulation kennzeichnen. // Gerçek dışı tarih: da + perfekt, ana cümlede şart kipi; resmî bio bi + ortaç; türler: Šta bi bilo da …?, Da nije bilo …; spekülasyon olarak işaretleyin.',
      [['Da nije bilo te odluke, grad bi danas, moguće, izgledao sasvim drugačije.', 'Had it not been for that decision, the city might look completely different today. // Ohne diese Entscheidung sähe die Stadt heute vielleicht anders aus. // O karar olmasaydı şehir bugün belki bambaşka görünürdü.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Counterfactual: “Internet je izumljen, pa se informacije brzo šire.” → Da internet nije … // Kontrafaktisch. // Gerçek dışı.', 'Da internet nije izumljen, informacije se ne bi brzo širile.|Da internet nije izumljen, informacije bi se sporije širile.'),
      Z('fill_blank', 'Da nije bilo kiše, utakmica bi se ___.', ['održala :: održala,održava,održat će'], 'Had it not rained, the match would have taken place. // Ohne Regen hätte das Spiel stattgefunden. // Yağmur olmasaydı maç yapılırdı.'),
      C('correct_sentence_selection', 'Which counterfactual is marked as speculation? // Welche ist als Spekulation markiert? // Hangisi spekülasyon olarak işaretlenmiş?', ['Teško je reći, ali moguće je da bi razvoj bio sporiji.', 'Razvoj bi sigurno bio sporiji, to je činjenica.', 'Razvoj je bio spor.'], 0),
      W('open_question', 'Write a short counterfactual paragraph (60–90 words): “Šta bi bilo da ljudi nikad nisu izmislili pismo?” Mark speculation. // Kontrafaktischer Absatz (60–90 Wörter). // Kısa bir gerçek dışı paragraf.', 60, 90, 'Da ljudi nikad nisu izmislili pismo, znanje bi se vjerovatno prenosilo samo usmeno, s koljena na koljeno. Moguće je da bi pamćenje bilo mnogo važnije, a pripovjedači bi imali ulogu današnjih biblioteka. S druge strane, teško je zamisliti složene zakone, nauku ili trgovinu bez zapisa. Rekao bih da bi društva bila manja i sporija – ali možda i bliža jedna drugima.', ck3('nuance', 'len'), { rubric: ['task', 'grammar', 'coherence'] }),
    ],
  },
  6: {
    i: 'Imagining 2100: friends speculate about the future (invented). // Die Welt 2100 vorstellen. // 2100 yılını hayal etmek.',
    v: [
      v('ko zna', 'phrase', 'who knows // wer weiß // kim bilir', { id: 'ko-zna-c1' }),
      v('ne daj Bože', 'phrase', 'God forbid // Gott bewahre // Allah korusun', { reg: 'colloquial' }),
    ],
    d: dl('Godina 2100. // Das Jahr 2100 // 2100 yılı', 'Three friends talk late at night. // Drei Freunde reden spät abends. // Üç arkadaş gece geç saatte konuşuyor.', [
      ['Adna', 'Kako mislite da će izgledati Sarajevo 2100. godine?', 'What do you think Sarajevo will look like in 2100? // Wie wird Sarajevo 2100 aussehen? // Sizce Saraybosna 2100’de nasıl görünecek?'],
      ['Mirza', 'Do tada će vjerovatno sav saobraćaj biti električan. Bit će tiho – možda previše tiho.', 'By then all traffic will probably be electric. It will be quiet – maybe too quiet. // Bis dahin wird der Verkehr elektrisch sein … // O zamana kadar tüm trafik muhtemelen elektrikli olacak. Sessiz olacak – belki fazla sessiz.'],
      ['Sanja', 'Ako dotad ne budemo riješili problem zagađenja, nećemo ni imati koga da vozimo.', 'If by then we haven’t solved the pollution problem, we won’t even have anyone to drive. // Wenn wir bis dahin die Verschmutzung nicht gelöst haben … // O zamana kadar kirlilik sorununu çözmemişsek, taşıyacak kimse kalmayacak.'],
      ['Adna', 'Ne daj Bože. Ja zamišljam baštu na svakom krovu i ćevabdžinicu koju vodi robot.', 'God forbid. I imagine a garden on every roof and a ćevapi shop run by a robot. // Gott bewahre. Ich stelle mir Gärten auf Dächern vor … // Allah korusun. Ben her çatıda bir bahçe ve bir robotun işlettiği köfteci hayal ediyorum.'],
      ['Mirza', 'Robot ćevabdžija? Nikad. Neke stvari ni vještačka inteligencija ne može naučiti.', 'A robot ćevapi maker? Never. Some things not even artificial intelligence can learn. // Ein Roboter-Ćevapi-Koch? Nie. // Robot köfteci mi? Asla. Bazı şeyleri yapay zekâ bile öğrenemez.'],
      ['Sanja', 'Ko zna. Kad budemo imali po devedeset godina, pitat ćemo se kako smo ikad živjeli bez toga.', 'Who knows. When we’re ninety, we’ll wonder how we ever lived without it. // Wer weiß. Mit neunzig werden wir uns fragen … // Kim bilir. Doksan yaşına geldiğimizde onsuz nasıl yaşadığımızı merak edeceğiz.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What is Sanja’s concern? // Was ist Sanjas Sorge? // Sanja’nın kaygısı ne?', ['pollution may not be solved // die Verschmutzung // kirlilik çözülmeyebilir', 'robots will cook badly // Roboter kochen schlecht // robotlar kötü pişirir', 'Sarajevo will be too big // zu groß // şehir çok büyük olur'], 0),
      C('dialogue_completion', 'Sanja: “Ako dotad ne ___ riješili problem zagađenja …”', ['budemo', 'smo', 'bismo'], 0),
      R('guided_conversation', 'Speculate about life in 2100: make two predictions with future I/II and one hedge, react to a friend’s pessimism. // Spekuliere über 2100. // 2100 hakkında tahminde bulunun.', [
        ['Prijatelj', 'Mislim da će 2100. sve biti gore nego danas.', 'I think everything will be worse in 2100 than today. // Ich glaube, alles wird schlimmer. // Bence 2100’de her şey bugünden kötü olacak.'],
        ['Ti', '…', true],
        ['Prijatelj', 'A šta ako ne budemo naučili ništa iz grešaka?', 'And what if we haven’t learned anything from our mistakes? // Und wenn wir nichts gelernt haben? // Ya hatalarımızdan hiçbir şey öğrenmemişsek?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Culture: science fiction in the region. // Kultur: Science-Fiction in der Region. // Kültür: bölgede bilimkurgu.',
    v: [
      n('fanzin', 'm', 'fanzini', 'fanzine // das Fanzine // fanzin'),
      n('žanrovska književnost', 'f', null, 'genre fiction // die Genreliteratur // tür edebiyatı'),
    ],
    c: 'Science fiction in the former Yugoslavia developed mainly from the 1970s, when magazines and fanzines brought translated and domestic stories to a wide readership. The Zagreb magazine Sirius (published from 1976 to 1989) is often remembered as especially influential. Writers from the region have since received international attention; for example, the Serbian author Zoran Živković won the World Fantasy Award in 2003. In Bosnia and Herzegovina, genre fiction – science fiction, fantasy and speculative stories – appears today mostly in anthologies, online magazines, comics and at literary festivals, and themes such as memory, war, migration and technology are often combined with speculative elements. (Names, dates and the award to be checked by a reviewer.) // Science-Fiction entwickelte sich im ehemaligen Jugoslawien vor allem ab den 1970ern durch Zeitschriften und Fanzines; die Zagreber Zeitschrift Sirius (1976–1989) gilt als besonders einflussreich. Autoren der Region fanden internationale Beachtung; der serbische Autor Zoran Živković gewann 2003 den World Fantasy Award. In BiH erscheint Genreliteratur heute vor allem in Anthologien, Online-Magazinen, Comics und auf Festivals, oft mit Themen wie Erinnerung, Krieg, Migration und Technik. (Zu prüfen.) // Eski Yugoslavya’da bilimkurgu özellikle 1970’lerden itibaren dergiler ve fanzinlerle gelişti; Zagreb’de çıkan Sirius dergisi (1976–1989) özellikle etkili kabul edilir. Bölgeden yazarlar uluslararası ilgi gördü; Sırp yazar Zoran Živković 2003’te Dünya Fantastik Ödülü’nü kazandı. Bosna-Hersek’te tür edebiyatı bugün çoğunlukla antolojilerde, çevrimiçi dergilerde, çizgi romanlarda ve festivallerde yer alır; bellek, savaş, göç ve teknoloji gibi temalar spekülatif öğelerle birleştirilir. (Kontrol edilmelidir.)',
    s: [
      s('Mnogi čitaoci su prve SF priče otkrili u fanzinima i časopisima.', 'Many readers discovered their first SF stories in fanzines and magazines. // Viele Leser entdeckten SF in Fanzines. // Birçok okur ilk bilimkurgu öykülerini fanzinlerde ve dergilerde keşfetti.', 'fanzinima'),
    ],
    xa: 't0 r0',
    x: [
      C('specific_information', 'Which magazine is mentioned as especially influential? // Welche Zeitschrift? // Hangi dergi?', ['Sirius', 'Oslobođenje', 'Politikin zabavnik'], 0),
      C('main_idea', 'Which themes are combined with speculative elements in BiH today? // Welche Themen? // Hangi temalar?', ['memory, war, migration, technology // Erinnerung, Krieg, Migration, Technik // bellek, savaş, göç, teknoloji', 'only space travel // nur Raumfahrt // yalnızca uzay yolculuğu', 'only romance // nur Liebe // yalnızca aşk'], 0),
      W('open_question', 'Which sci-fi book, film or series has influenced how you see the future? Explain (70–100 words). // Welches SF-Werk hat dich geprägt? // Hangi bilimkurgu eseri sizi etkiledi?', 70, 100, 'Na mene je najviše uticala serija u kojoj ljudi žive s implantatima koji snimaju sve što vide. Ono što me se dojmilo nije bila tehnologija, nego pitanje: šta se desi s odnosima ako ništa više ne možemo zaboraviti? Čini mi se da je dobra naučna fantastika zapravo priča o sadašnjosti, samo prerušena u budućnost. Nakon te serije mnogo pažljivije razmišljam o tome šta dijelim na internetu.', ck3('nuance', 'len'), { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  8: {
    i: 'Write a short science-fiction story (280–350 words). // Schreib eine kurze SF-Geschichte. // Kısa bir bilimkurgu öyküsü yazın.',
    v: [
      v('niko nije slutio da', 'phrase', 'nobody suspected that // niemand ahnte, dass // kimse … sezmemişti'),
      v('u tom trenutku', 'phrase', 'at that moment // in diesem Moment // o anda', { id: 'u-tom-trenutku-c1' }),
    ],
    s: [
      s('Niko nije slutio da će jedna obična poruka promijeniti sve.', 'Nobody suspected that one ordinary message would change everything. // Niemand ahnte, dass eine Nachricht alles ändern würde. // Kimse sıradan bir mesajın her şeyi değiştireceğini sezmemişti.', 'Niko nije slutio da'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write a short science-fiction story (280–350 words). Requirements: a clear speculative premise, a character with a dilemma, at least two future-perfect forms (kad bude …, ako budemo …), one counterfactual, and an open or surprising ending. // SF-Geschichte (280–350 Wörter). // Bilimkurgu öyküsü (280–350 kelime).', 280, 350,
        'Posljednji prevodilac\n\n(Izmišljena priča.)\n\nGodine 2088. niko više nije učio strane jezike. Slušalice u uhu prevodile su sve, odmah i savršeno. Škole jezika su zatvorene, rječnici su završili u muzejima, a Hana je bila posljednja osoba u gradu koja je još znala prevoditi „glavom“.\n\nRadila je u arhivu, gdje je s vremena na vrijeme provjeravala stare dokumente koje mašine nisu razumjele – pjesme, šale, pisma puna nedorečenosti. Niko nije slutio da će upravo ona biti potrebna.\n\nJednog jutra sve slušalice na svijetu su utihnule. Kvar, rekli su. Bit će popravljeno za nekoliko sati. Ali sati su postali dani. Na aerodromima ljudi su se gledali bez riječi. Ljekari nisu razumjeli pacijente. Diplomate su šutjele.\n\nHanu su pozvali u gradsku vijećnicu. „Kad bude prošla kriza“, rekao joj je načelnik, „dobit ćete sve što poželite. Samo nam pomozite.“\n\nU tom trenutku Hana je shvatila koliko je moćna. Mogla je tražiti novac, slavu, bilo šta. Mogla je i odbiti – i gledati kako svijet uči ono što je zaboravio.\n\n„Pomoći ću“, rekla je, „ali pod jednim uslovom. Ako budemo prebrodili ovo, otvorit ćete škole jezika. Svakome ko želi.“\n\nNačelnik se nasmijao. „Zašto? Slušalice će ponovo raditi.“\n\n„Možda“, odgovorila je Hana. „Ali da smo mi učili jezike, ne biste sada molili mene.“\n\nTri sedmice kasnije slušalice su ponovo proradile. Svijet je odahnuo i, kao i uvijek, brzo zaboravio.\n\nAli u jednoj maloj učionici u starom dijelu grada, dvadeset djece sjedilo je oko Hane i ponavljalo za njom, polako i s greškama, prve riječi na jeziku koji nije bio njihov.',
        ck3('Speculative premise, dilemma, future perfect, counterfactual, ending. // Prämisse, Dilemma, Futur II, Kontrafaktisch, Schluss. // Önerme, ikilem, Futur II, gerçek dışı koşul, son.', 'fic', 'len'), { rubric: ['task', 'structure', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  9: {
    i: 'Present your utopia: describe an ideal future society and defend it against critics. // Präsentiere deine Utopie. // Ütopyanızı sunun.',
    v: [
      v('u mom idealnom svijetu', 'phrase', 'in my ideal world // in meiner idealen Welt // ideal dünyamda'),
      v('nije realno', 'phrase', 'it is not realistic // es ist nicht realistisch // gerçekçi değil'),
    ],
    s: [
      s('U mom idealnom svijetu niko neće raditi više od četiri sata dnevno.', 'In my ideal world nobody will work more than four hours a day. // In meiner idealen Welt … // İdeal dünyamda kimse günde dört saatten fazla çalışmayacak.', 'U mom idealnom svijetu'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Present your utopia in 90 seconds: three features (future tense), how we will have got there (future perfect), one possible danger (a utopia can become a dystopia), and your answer to the critic “To nije realno”. // Präsentiere deine Utopie (90 Sekunden). // Ütopyanızı 90 saniyede sunun.', m: 'U mom idealnom svijetu godine 2100. gradovi će biti zeleni, javni prevoz besplatan, a svako će imati pravo na obrazovanje cijeli život. Do tada ćemo, nadam se, već smanjiti radno vrijeme, jer će mašine raditi dosadne poslove. Ali svjesna sam opasnosti: ako jedna institucija bude odlučivala šta je „idealno“, utopija lako postane distopija. Zato je u mom svijetu najvažnija sloboda da se ne slažemo. Kritičari će reći: „To nije realno.“ Možda. Ali i besplatno školovanje je nekad zvučalo nerealno.' }, { rubric: ['task', 'structure', 'grammar', 'vocabulary'] }),
      C('appropriate_response', 'A critic says: “Tvoja utopija je naivna.” A good reply: // Gute Antwort? // İyi bir cevap?', ['Možda jeste, ali utopije služe da pokažu pravac, ne da budu plan izgradnje.', 'Ti si naivan.', 'Ne razumiješ ništa.'], 0),
    ],
  },
  10: {
    i: 'Review: sci-fi vocabulary, future perfect, counterfactuals, speculation. // Wiederholung. // Tekrar.',
    r: '*', xm: 6,
    s: [
      s('Kad budemo izgradili prvu koloniju, naša historija će dobiti novo poglavlje.', 'When we have built the first colony, our history will get a new chapter. // Wenn wir die erste Kolonie gebaut haben … // İlk koloniyi kurduğumuzda tarihimize yeni bir bölüm eklenecek.', 'Kad budemo izgradili'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Zamišljeno društvo u kojem je sve pošlo naopako zove se ___.', ['distopija', 'utopija', 'kolonija'], 0),
      Z('fill_blank', 'Čim ___ stigla, nazvat ću te.', ['budem :: budem,sam,bih'], 'As soon as I arrive, I’ll call you. // Sobald ich angekommen bin … // Varır varmaz seni arayacağım.'),
      C('correct_sentence_selection', 'Which expresses inference about the past? // Was drückt eine Vermutung aus? // Hangisi geçmişe dair tahmin?', ['Bit će da je voz zakasnio.', 'Voz će zakasniti.', 'Kad bude voz zakasnio …'], 0),
      I('grammar_correction', 'Correct: “Kad ćemo završiti, ići ćemo kući.” // Korrigiere. // Düzeltin.', 'Kad budemo završili, ići ćemo kući.'),
      C('reverse_translation', '“artificial intelligence”', ['vještačka inteligencija', 'alternativna historija', 'naučna fantastika'], 0),
    ],
  },
};
