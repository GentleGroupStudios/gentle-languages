// C1 c06 Savremena književnost – Contemporary literature (all stories are original course texts)
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Narrators and perspectives: omniscient, unreliable, fragmentary, autofiction. // Erzähler und Perspektiven. // Anlatıcılar ve bakış açıları.',
    r: 'perspektiva prvo-lice pripovjedac',
    v: [
      n('sveznajući pripovjedač', 'm', null, 'omniscient narrator // der allwissende Erzähler // her şeyi bilen anlatıcı'),
      n('nepouzdani pripovjedač', 'm', null, 'unreliable narrator // der unzuverlässige Erzähler // güvenilmez anlatıcı'),
      n('treće lice', 'n', null, 'third person // die dritte Person // üçüncü şahıs|üçüncü kişi'),
      n('retrospektiva', 'f', 'retrospektive', 'flashback|retrospective // die Rückblende // geriye dönüş'),
      v('fragmentaran', 'adjective', 'fragmentary // fragmentarisch // parçalı', { f: { f: 'fragmentarna', n: 'fragmentarno' } }),
      n('autofikcija', 'f', null, 'autofiction // die Autofiktion // otokurmaca'),
      n('distanca', 'f', null, 'distance (emotional, narrative) // die Distanz // mesafe'),
      v('ironičan', 'adjective', 'ironic // ironisch // ironik', { f: { f: 'ironična', n: 'ironično' } }),
      n('otuđenje', 'n', null, 'alienation|estrangement // die Entfremdung // yabancılaşma'),
      n('zbirka priča', 'f', 'zbirke priča', 'short-story collection // der Erzählband // öykü kitabı'),
    ],
    s: [
      s('Nepouzdani pripovjedač govori u prvom licu, ali čitalac brzo shvati da nešto prešućuje.', 'The unreliable narrator speaks in the first person, but the reader soon realises he is withholding something. // Der unzuverlässige Erzähler spricht in der ersten Person, doch der Leser merkt bald, dass er etwas verschweigt. // Güvenilmez anlatıcı birinci şahısla konuşur ama okur kısa sürede bir şeyi sakladığını anlar.', 'Nepouzdani pripovjedač'),
      s('Fragmentarna struktura romana odražava otuđenje glavne junakinje.', 'The fragmentary structure of the novel reflects the heroine’s alienation. // Die fragmentarische Struktur des Romans spiegelt die Entfremdung der Heldin. // Romanın parçalı yapısı kadın kahramanın yabancılaşmasını yansıtır.', 'Fragmentarna'),
    ],
    xa: 'o0 t1 d1',
    x: [
      M('definition_matching', [['sveznajući pripovjedač', 'zna misli svih likova'], ['nepouzdani pripovjedač', 'njegovoj verziji ne možemo potpuno vjerovati'], ['retrospektiva', 'vraćanje u prošlost usred priče'], ['autofikcija', 'spoj autobiografije i izmišljanja']], { i: I3.def }),
      K('word_categorization', [['narrator // Erzähler // anlatıcı', ['sveznajući pripovjedač', 'nepouzdani pripovjedač', 'treće lice']], ['structure // Struktur // yapı', ['retrospektiva', 'fragmentarna struktura', 'zbirka priča']], ['effect on the reader // Wirkung // okur üzerindeki etki', ['distanca', 'otuđenje', 'ironičan ton']]]),
      C('vocabulary_in_context', 'Autorica piše o sebi, ali mijenja imena i događaje – to je ___.', ['autofikcija', 'retrospektiva', 'distanca'], 0),
      C('antonym_selection', 'blizina ↔ ?', ['distanca', 'otuđenje', 'perspektiva'], 0, { i: I3.ant }),
    ],
  },
  2: {
    i: 'Read an original short story set in a Sarajevo tram (fiction). // Lies eine eigene Kurzgeschichte in einer Sarajevoer Straßenbahn. // Saraybosna tramvayında geçen özgün bir öykü okuyun.',
    v: [
      vb('prešućivati', 'prešućujem,prešućuju,prešućivao', 'to keep quiet about|to withhold // verschweigen // gizlemek|söylememek'),
      n('pogled', 'm', 'pogledi', 'glance|look|view // der Blick // bakış', { id: 'pogled-c1' }),
    ],
    rd: rd2('Trojka', 'story',
      FIC + ' (Kratka priča napisana za ovaj kurs.)\n\nSvako jutro u 7.12 ulazim u trojku na Marijin Dvoru i sjedam na isto mjesto, uz prozor, leđima prema vozaču. Ne zato što sam sujevjerna, nego zato što odatle vidim cijeli vagon, a da niko ne primijeti da gledam.\n\nNasuprot meni već treću sedmicu sjedi žena s crvenim šalom. Čita knjigu bez korica, pa ne znam šta čita. To me nervira više nego što bih priznala. Na Skenderiji podigne pogled, kao da provjerava da li je rijeka još tu, i ponovo se vrati knjizi.\n\nJuče nije došla. Rekla sam sebi da to nije moja stvar. Ipak sam na Baščaršiji izašla stanicu ranije, valjda da prošetam. Tako bar kažem sebi.\n\nDanas je opet tu. Šal je isti, knjiga je ista, samo je sada došla do kraja. Kad je zatvorila zadnju stranicu, pogledala me pravo u oči i rekla: „Vi ste sigurno jutros zakasnili na posao. Juče ste me tražili.“\n\nNisam joj odgovorila. Šta da kažem? Da nisam? Ovo je priča u kojoj ja sve vidim, a niko ne vidi mene. Barem sam tako mislila.',
      [['sujevjeran', 'superstitious // abergläubisch // batıl inançlı'], ['korice', 'covers (of a book) // der Einband // kapak'], ['nervirati', 'to annoy // nerven|ärgern // sinirlendirmek'], ['valjda', 'probably|I suppose // wohl|vermutlich // herhâlde'], ['šal', 'scarf // der Schal // atkı']],
      [
        qi('O čemu priča zapravo govori?', ['o pripovjedačici koja misli da je nevidljiva posmatračica, a i sama je posmatrana', 'o kvaru tramvaja', 'o knjigama bez korica'], 0),
        qs('Zašto pripovjedačica sjedi leđima prema vozaču?', ['da vidi cijeli vagon a da niko ne primijeti da gleda', 'jer je sujevjerna', 'jer joj tako kaže vozač'], 0),
        qm('Zašto je pripovjedačica nepouzdana?', ['jer sama sebi objašnjava postupke na način koji ne zvuči uvjerljivo', 'jer govori u trećem licu', 'jer ne zna gdje živi'], 0),
        qt('Žena s crvenim šalom nije primijetila pripovjedačicu.', 1),
        qv('„Tako bar kažem sebi“ pokazuje …', ['da pripovjedačica sumnja u vlastito objašnjenje', 'da govori naglas', 'da laže drugima'], 0),
      ]),
    x: [
      C('main_idea', I3.imp, ['The narrator actually did look for the woman. // Die Erzählerin hat die Frau tatsächlich gesucht. // Anlatıcı aslında kadını aradı.', 'The narrator works at Baščaršija. // Sie arbeitet an der Baščaršija. // Başçarşı’da çalışıyor.', 'The narrator hates trams. // Sie hasst Straßenbahnen. // Tramvaydan nefret ediyor.'], 0),
      O('sentence_ordering', 'Put the events in order. // Ordne die Ereignisse. // Olayları sıralayın.', 'Pripovjedačica svako jutro posmatra ženu. || Žena jednog dana ne dođe. || Pripovjedačica izađe stanicu ranije. || Žena joj kaže da ju je juče tražila.'),
      C('contextual_vocabulary', '„Ovo je priča u kojoj ja sve vidim“: ova rečenica komentariše …', ['samu perspektivu priče', 'vremensku prognozu', 'tramvajsku liniju'], 0),
    ],
  },
  3: {
    i: 'First-person narration: closeness, unreliability and what the narrator does not say. // Ich-Erzählung: Nähe und Unzuverlässigkeit. // Birinci şahıs anlatım: yakınlık ve güvenilmezlik.',
    v: [
      v('iz ugla', 'phrase', 'from the point of view of // aus der Sicht von // … açısından', { n: 'iz ugla + gen.: iz ugla djeteta // aus Sicht des Kindes // çocuğun açısından' }),
      n('slobodni neupravni govor', 'm', null, 'free indirect speech // die erlebte Rede // serbest dolaylı anlatım'),
    ],
    s: [
      s('Priča je ispričana iz ugla djeteta koje ne razumije sve što vidi.', 'The story is told from the point of view of a child who doesn’t understand everything it sees. // Die Geschichte wird aus Sicht eines Kindes erzählt, das nicht alles versteht. // Öykü, gördüğü her şeyi anlamayan bir çocuğun açısından anlatılıyor.', 'iz ugla'),
      s('Slobodni neupravni govor briše granicu između pripovjedača i lika.', 'Free indirect speech blurs the line between narrator and character. // Die erlebte Rede verwischt die Grenze zwischen Erzähler und Figur. // Serbest dolaylı anlatım anlatıcı ile karakter arasındaki sınırı siler.', 'Slobodni neupravni govor'),
    ],
    g: gn('bs-g-narrative-perspective', 'Perspective decides what the reader can know. First person (ja-pripovijedanje): close and subjective, may be unreliable (watch for self-justification: valjda, tako bar kažem sebi). Third person: omniscient (knows all thoughts) or limited to one character (personalni pripovjedač). Free indirect speech mixes the narrator’s third person with the character’s words and feelings: Opet je kasnio. Pa šta, neka ga čeka! Tense shifts (historical present in a past narrative) create immediacy. // Die Perspektive bestimmt, was der Leser wissen kann: Ich-Erzählung (nah, subjektiv, evtl. unzuverlässig), Er-Erzählung (allwissend oder personal), erlebte Rede (Opet je kasnio. Pa šta, neka ga čeka!), historisches Präsens für Unmittelbarkeit. // Bakış açısı okurun neyi bilebileceğini belirler: birinci şahıs (yakın, öznel, güvenilmez olabilir), üçüncü şahıs (her şeyi bilen ya da tek karaktere bağlı), serbest dolaylı anlatım (Opet je kasnio. Pa šta, neka ga čeka!), anlatıda şimdiki zaman canlılık için.',
      [['Zatvorila je vrata. Neka sad on objašnjava, ako može.', 'She closed the door. Let him explain now, if he can. // Sie schloss die Tür. Soll er es jetzt erklären, wenn er kann. // Kapıyı kapattı. Şimdi o açıklasın, açıklayabilirse.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Rewrite in the first person: “Ušla je u tramvaj i sjela uz prozor.” → // In die erste Person: // Birinci şahsa çevirin:', 'Ušla sam u tramvaj i sjela uz prozor.|Ušao sam u tramvaj i sjeo uz prozor.'),
      C('correct_sentence_selection', 'Which sentence contains free indirect speech? // Welcher Satz enthält erlebte Rede? // Hangi cümlede serbest dolaylı anlatım var?', ['Pogledao je na sat. Opet kasni, naravno, kao i uvijek!', 'Rekao je: „Opet kasni.“', 'Rekao je da ona opet kasni.'], 0),
      C('scenario_decision', 'You want the reader to doubt the narrator. Which technique do you choose? // Der Leser soll dem Erzähler misstrauen. // Okurun anlatıcıdan şüphelenmesini istiyorsunuz.', ['a first-person narrator who explains himself too often // ein Ich-Erzähler, der sich zu oft rechtfertigt // kendini fazla açıklayan birinci şahıs anlatıcı', 'an omniscient narrator who knows everything // ein allwissender Erzähler // her şeyi bilen anlatıcı', 'a list of dates // eine Datumsliste // tarih listesi'], 0),
      Z('fill_blank', 'Priča je ispričana ___ ugla starog čuvara mosta.', ['iz :: iz,u,na'], 'The story is told from the point of view of an old bridge keeper. // Aus der Sicht eines alten Brückenwächters. // Yaşlı bir köprü bekçisinin açısından.'),
    ],
  },
  4: {
    i: 'Listen to an invented author reading and Q&A at a literary evening. // Hör eine erfundene Lesung mit Publikumsgespräch. // Uydurma bir edebiyat gecesinde okuma ve soru-cevap dinleyin.',
    v: [
      n('književna večer', 'f', 'književne večeri', 'literary evening|reading // der Leseabend // edebiyat gecesi'),
      n('promocija knjige', 'f', 'promocije knjiga', 'book launch // die Buchvorstellung // kitap tanıtımı'),
      n('izdavačka kuća', 'f', 'izdavačke kuće', 'publishing house // der Verlag // yayınevi'),
    ],
    s: [
      s('Promocija knjige održat će se u četvrtak u izdavačkoj kući u Ferhadiji.', 'The book launch will take place on Thursday at the publishing house in Ferhadija Street. // Die Buchvorstellung findet am Donnerstag im Verlag in der Ferhadija statt. // Kitap tanıtımı perşembe günü Ferhadija’daki yayınevinde yapılacak.', 'Promocija knjige'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'Why did the author choose a fragmentary form? // Warum wählte die Autorin eine fragmentarische Form? // Yazar neden parçalı bir biçim seçti?', ['because memory itself works in fragments // weil Erinnerung bruchstückhaft ist // çünkü bellek de parça parça çalışır', 'because the publisher wanted a short book // weil der Verlag es wollte // yayınevi kısa kitap istediği için', 'by accident // zufällig // tesadüfen'], 0, { i: LISTEN, a: 'Ovo je izmišljena književna večer. Moderator: Vaša nova zbirka priča je vrlo fragmentarna. Zašto? Autorica: Zato što pamćenje tako radi. Ne sjećamo se djetinjstva kao romana s početkom i krajem, nego kao niza slika: miris jedne kuhinje, nečiji glas na stepeništu. Htjela sam da forma bude iskrena prema tome. Publika: Da li je to autobiografija? Autorica: Recimo da je autofikcija. Sve što piše jeste se desilo, samo ne nužno meni i ne nužno tim redom.' }),
      C('speaker_intention', 'What does the author mean by “ne nužno meni i ne nužno tim redom”? // Was meint sie damit? // Bununla ne demek istiyor?', ['the stories mix real events with invention // die Geschichten mischen Wahres und Erfundenes // öyküler gerçek olayları kurgu ile karıştırıyor', 'the book is pure fantasy // reine Fantasie // tamamen hayal ürünü', 'she lost the order of the pages // sie hat die Seitenfolge verloren // sayfaların sırasını kaybetti'], 0, { a: 'Sve što piše jeste se desilo, samo ne nužno meni i ne nužno tim redom.', i: I3.tone }),
      C('listen_select', 'Which images of childhood does she mention? // Welche Bilder nennt sie? // Hangi çocukluk imgelerinden bahsediyor?', ['a kitchen smell, a voice on the stairs // Küchengeruch, Stimme im Treppenhaus // mutfak kokusu, merdivendeki bir ses', 'a school, a car // Schule, Auto // okul, araba', 'a garden, a dog // Garten, Hund // bahçe, köpek'], 0, { a: 'Ne sjećamo se djetinjstva kao romana, nego kao niza slika: miris jedne kuhinje, nečiji glas na stepeništu.' }),
      I('listen_type', I3.listen, 'Recimo da je autofikcija.', { a: 'Recimo da je autofikcija.' }),
    ],
  },
  5: {
    i: 'Read an original story about living between two languages (fiction). // Lies eine eigene Geschichte über das Leben zwischen zwei Sprachen. // İki dil arasında yaşamak üzerine özgün bir öykü okuyun.',
    r: 'dijaspora nostalgija identitet',
    v: [
      n('materinji jezik', 'm', 'materinji jezici', 'mother tongue // die Muttersprache // ana dil', { n: 'Also maternji jezik. // Auch maternji jezik. // maternji jezik da denir.' }),
      vb('zamuckivati', 'zamuckujem,zamuckuju,zamuckivao', 'to stammer|to falter // stottern|ins Stocken geraten // kekelemek'),
      v('ni tamo ni ovdje', 'phrase', 'neither there nor here // weder dort noch hier // ne orada ne burada'),
    ],
    rd: rd2('Riječ za snijeg', 'story',
      FIC + ' (Kratka priča napisana za ovaj kurs.)\n\nU Hamburgu sam dvadeset godina. Na njemačkom sanjam, psujem i računam. Na bosanskom se, izgleda, samo još sjećam.\n\nProšle zime nazvala me mama i pitala je li kod nas pao snijeg. Htjela sam reći da je pao „onaj mokri, što se odmah topi“, ali mi je riječ pobjegla. Znala sam da postoji, osjećala sam je na jeziku kao ukus kahve, ali je nije bilo. „Susnježica“, rekla je mama, i ja sam se zbunjeno nasmijala, kao da me uhvatila u laži.\n\nKćerka me poslije pitala zašto zamuckujem kad pričam s nanom. Rekla sam joj da je linija loša. Nije bila loša linija. Bilo je to ono mjesto između dva jezika gdje nisi ni tamo ni ovdje, gdje te materinji jezik čeka, ali više ne prepoznaje tvoj korak.\n\nOd tada svako veče zapisujem po jednu riječ. Juče je bila „merak“. Na njemačkom za nju nemam riječ. Na bosanskom je, srećom, još imam.',
      [['psovati', 'to swear (curse) // fluchen // küfretmek'], ['susnježica', 'sleet // der Schneeregen // karla karışık yağmur'], ['zbunjeno', 'in confusion // verwirrt // şaşkınca'], ['korak', 'step // der Schritt // adım'], ['merak', 'pleasure, delight (untranslatable) // Genuss, Wonne (schwer übersetzbar) // keyif, zevk (çevrilmesi zor)']],
      [
        qi('Šta je glavna tema priče?', ['postepeno udaljavanje od materinjeg jezika i pokušaj da se sačuva', 'vremenske prilike u Hamburgu', 'svađa s majkom'], 0),
        qs('Koju riječ pripovjedačica nije mogla pronaći?', ['susnježica', 'merak', 'kahva'], 0),
        qm('Zašto kaže kćerki da je linija loša?', ['da prikrije da joj je teško naći riječi', 'jer je linija zaista loša', 'jer ne želi razgovarati s nanom'], 0),
        qt('Pripovjedačica na kraju potpuno odustaje od bosanskog.', 1),
        qv('„Ni tamo ni ovdje“ opisuje osjećaj …', ['nepripadanja ni jednom ni drugom mjestu', 'putovanja vozom', 'izgubljenog prtljaga'], 0),
      ]),
    x: [
      C('main_idea', 'What is the effect of the last two sentences? // Wirkung der letzten zwei Sätze? // Son iki cümlenin etkisi?', ['a small, hopeful ending // ein kleines, hoffnungsvolles Ende // küçük, umutlu bir son', 'a tragic ending // ein tragisches Ende // trajik bir son', 'a joke // ein Witz // bir şaka'], 0),
      W('summarization', 'Summarise the story in 50–70 words in the third person, keeping the narrator’s ambivalence. // Fasse die Geschichte in 50–70 Wörtern in der 3. Person zusammen. // Öyküyü üçüncü şahısla 50–70 kelimede özetleyin.', 50, 70, 'Žena koja dvadeset godina živi u Hamburgu primijeti da joj bosanske riječi bježe. Kad u razgovoru s majkom ne može pronaći riječ „susnježica“, postidi se i pred kćerkom glumi da je linija loša. Osjeća se kao da nije ni tamo ni ovdje. Zato počne svako veče zapisivati po jednu riječ, kako bi sačuvala jezik.', ck3('Third person; keep the ambivalence. // Dritte Person; Ambivalenz bewahren. // Üçüncü şahıs; ikirciklik korunmalı.', 'len'), { rubric: ['task', 'coherence', 'grammar'] }),
    ],
  },
  6: {
    i: 'Colloquial style in contemporary fiction: dialogue, slang, particles and short sentences. // Umgangssprache in der Gegenwartsliteratur. // Çağdaş edebiyatta konuşma dili.',
    r: 'ma-daj',
    v: [
      v('k’o fol', 'phrase', 'supposedly|as if (ironic) // angeblich|so tun als ob // güya|sözde', { reg: 'colloquial', n: 'From kao fol; very informal, Sarajevo speech. // Sehr umgangssprachlich. // Çok gündelik, Saraybosna ağzı.' }),
      v('bezveze', 'adverb', 'pointless|for no reason|lame // sinnlos|grundlos // boş yere|saçma', { reg: 'colloquial' }),
    ],
    s: [
      s('Ma daj, k’o fol ti nisi znao da on dolazi.', 'Oh come on, as if you didn’t know he was coming. // Ach komm, als ob du nicht gewusst hättest, dass er kommt. // Hadi ya, güya onun geleceğini bilmiyordun.', 'k’o fol', { reg: 'colloquial', alt: ['Ma daj, ko fol ti nisi znao da on dolazi.'] }),
      s('Sve je to bezveze, hajmo kući.', 'This is all pointless, let’s go home. // Das ist alles sinnlos, lass uns heimgehen. // Hepsi boş, hadi eve gidelim.', 'bezveze', { reg: 'colloquial' }),
    ],
    g: gn('bs-g-colloquial-style', 'Contemporary prose often imitates speech: short or elliptic sentences (Kući? Ne sad.), discourse particles (ma, bre is more eastern, de, ba, ajde/hajde, eto, bona), contractions (k’o for kao, ’ajmo), Sarajevo slang (raja, faca, haman, ćale/keva), loanwords from English (kul, fora), and colloquial grammar (šta’š, oćeš, dje’s). In literature this characterises a person or milieu; outside dialogue the narrator usually stays standard. When you use colloquial forms yourself, keep them in dialogue or informal messages. // Gegenwartsprosa imitiert Sprechsprache: kurze Sätze, Partikeln (ma, de, ba, hajde, eto), Verkürzungen (k’o), Sarajevoer Slang (raja, faca), Anglizismen (kul, fora). Charakterisiert Figuren; der Erzähler bleibt meist standardsprachlich. // Çağdaş düzyazı konuşmayı taklit eder: kısa cümleler, edatlar (ma, de, ba, hajde, eto), kısaltmalar (k’o), Saraybosna argosu (raja, faca), İngilizce alıntılar (kul, fora). Karakterleri tanımlar; anlatıcı genellikle standart kalır.',
      [['Eto, rekla sam ti – nije bila fora, ba.', 'There, I told you – it wasn’t a joke, man. // Siehst du, ich hab’s dir gesagt – war kein Witz, Mann. // İşte, söyledim sana – şaka değildi, be.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Standard style: “Ma daj, k’o fol ne znaš.” → // Standardsprache: // Standart dil:', 'Ne pretvaraj se da ne znaš.|Nemoj se praviti da ne znaš.'),
      K('word_categorization', [['colloquial // umgangssprachlich // gündelik', ['ma daj', 'bezveze', 'k’o fol', 'hajmo']], ['standard / neutral // standardsprachlich // standart', ['nemoj se praviti', 'besmisleno', 'navodno', 'idemo']]]),
      M('word_matching', [['bezveze', 'besmisleno'], ['k’o fol', 'navodno'], ['hajmo', 'idemo'], ['ma daj', 'ne vjerujem']], { i: 'Match colloquial and standard. // Umgangssprache ↔ Standard. // Gündelik ↔ standart.' }),
      C('appropriate_response', 'In which text is “k’o fol” acceptable? // Wo ist „k’o fol“ akzeptabel? // “k’o fol” nerede kabul edilir?', ['in a character’s dialogue in a short story // im Dialog einer Figur // öyküde bir karakterin konuşmasında', 'in a CV // im Lebenslauf // özgeçmişte', 'in a complaint to the municipality // in einer Beschwerde // belediyeye şikâyette'], 0),
    ],
  },
  7: {
    i: 'Culture: literary festivals and writers from BiH writing in other languages. // Kultur: Literaturfestivals und Autoren aus BiH in anderen Sprachen. // Kültür: edebiyat festivalleri ve başka dillerde yazan Bosnalı yazarlar.',
    v: [
      n('književni festival', 'm', 'književni festivali', 'literary festival // das Literaturfestival // edebiyat festivali'),
      v('pisati na drugom jeziku', 'phrase', 'to write in another language // in einer anderen Sprache schreiben // başka bir dilde yazmak'),
    ],
    c: 'Sarajevo has hosted the festival Sarajevski dani poezije (Sarajevo Poetry Days) since the 1960s, and in recent years new festivals and book fairs have been added in several cities. Contemporary literature from Bosnia and Herzegovina is also written outside the country and in other languages, often by authors who left as children or young adults during the 1990s. Aleksandar Hemon, born in Sarajevo in 1964, writes in English and lives in the United States. Saša Stanišić, born in Višegrad in 1978, writes in German; his novel “Herkunft” won the German Book Prize (Deutscher Buchpreis) in 2019. Their books are often translated back into Bosnian, Croatian and Serbian, which raises interesting questions about whose literature they are – questions to which there is no single answer. (Facts to be checked by a reviewer.) // Sarajevo veranstaltet seit den 1960er-Jahren das Festival Sarajevski dani poezije (Sarajevoer Tage der Poesie); in den letzten Jahren kamen neue Festivals und Buchmessen hinzu. Gegenwartsliteratur aus BiH entsteht auch im Ausland und in anderen Sprachen, oft von Autoren, die in den 1990er-Jahren als Kinder oder junge Erwachsene gingen. Aleksandar Hemon, 1964 in Sarajevo geboren, schreibt Englisch und lebt in den USA. Saša Stanišić, 1978 in Višegrad geboren, schreibt Deutsch; sein Roman „Herkunft“ erhielt 2019 den Deutschen Buchpreis. Ihre Bücher werden oft ins Bosnische, Kroatische und Serbische übersetzt – wessen Literatur ist das? Darauf gibt es keine einzige Antwort. (Noch zu prüfen.) // Saraybosna 1960’lardan beri Sarajevski dani poezije (Saraybosna Şiir Günleri) festivaline ev sahipliği yapıyor; son yıllarda birçok şehirde yeni festivaller ve kitap fuarları eklendi. Bosna-Hersek çağdaş edebiyatı ülke dışında ve başka dillerde de yazılıyor; çoğu zaman 1990’larda çocukken ya da gençken ülkeden ayrılan yazarlar tarafından. 1964’te Saraybosna’da doğan Aleksandar Hemon İngilizce yazıyor ve ABD’de yaşıyor. 1978’de Višegrad’da doğan Saša Stanišić Almanca yazıyor; “Herkunft” romanı 2019’da Alman Kitap Ödülü’nü kazandı. Kitapları sık sık Boşnakça, Hırvatça ve Sırpçaya çevriliyor; bu da bunun kimin edebiyatı olduğu sorusunu doğuruyor – tek bir cevabı olmayan bir soru. (Bilgiler gözden geçirilmelidir.)',
    s: [
      s('Neki pisci iz Bosne i Hercegovine pišu na drugom jeziku, a njihove knjige se prevode na bosanski.', 'Some writers from Bosnia and Herzegovina write in another language, and their books are translated into Bosnian. // Manche Autoren aus BiH schreiben in einer anderen Sprache, ihre Bücher werden ins Bosnische übersetzt. // Bosna-Hersekli bazı yazarlar başka bir dilde yazıyor ve kitapları Boşnakçaya çevriliyor.', 'pišu na drugom jeziku'),
    ],
    xa: 'r0 t0',
    x: [
      C('specific_information', 'Which prize did Saša Stanišić win in 2019, according to the note? // Welchen Preis bekam Stanišić 2019? // Stanišić 2019’da hangi ödülü kazandı?', ['the German Book Prize // den Deutschen Buchpreis // Alman Kitap Ödülü', 'the Nobel Prize // den Nobelpreis // Nobel Ödülü', 'an Oscar // einen Oscar // Oscar'], 0),
      C('true_false', 'According to the note, there is one clear answer to the question whose literature these books are. // Laut Text gibt es eine klare Antwort. // Notta tek bir net cevap olduğu söyleniyor.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
      W('open_question', 'Is a novel written in German by an author born in Bosnia part of Bosnian literature? Give a balanced answer (60–90 words). // Gehört ein deutschsprachiger Roman einer in Bosnien geborenen Autorin zur bosnischen Literatur? Ausgewogen, 60–90 Wörter. // Bosna doğumlu bir yazarın Almanca romanı Bosna edebiyatına ait midir? Dengeli cevap, 60–90 kelime.', 60, 90, 'Na to pitanje nema jednostavnog odgovora. Ako književnost definišemo po jeziku, takav roman pripada njemačkoj književnosti. Ako je definišemo po temama i porijeklu autora, mogao bi se smatrati i dijelom bosanske. Možda je najpoštenije reći da pripada objema, a da upravo ta dvostrukost čini njegovu vrijednost.', ck3('bal', 'nuance', 'len'), { rubric: ['task', 'coherence', 'grammar'] }),
    ],
  },
  8: {
    i: 'Write a book review (250–320 words) for a cultural portal. // Schreib eine Buchbesprechung (250–320 Wörter). // Bir kültür portalı için kitap eleştirisi yazın (250–320 kelime).',
    r: 'na-trenutke',
    v: [
      n('prikaz knjige', 'm', 'prikazi knjiga', 'book review (descriptive) // die Buchbesprechung // kitap tanıtımı|eleştirisi'),
    ],
    s: [
      s('Roman je na trenutke spor, ali kraj nadoknađuje sve.', 'The novel is slow at times, but the ending makes up for everything. // Der Roman ist stellenweise langsam, doch das Ende entschädigt für alles. // Roman zaman zaman ağır ilerliyor ama sonu her şeyi telafi ediyor.', 'na trenutke'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write a book review (250–320 words) of a novel or story collection you know (any language). Include: basic information, a short summary without spoilers, narrator and perspective, style (with one specific observation), strengths and weaknesses (na trenutke …), recommendation. // Schreib eine Buchbesprechung (250–320 Wörter). Ohne Spoiler. // Kitap eleştirisi yazın (250–320 kelime), sürprizi bozmadan.', 250, 320,
        'Kada jezik zakaže\n\n„Riječ za snijeg“ je izmišljena zbirka od dvanaest kratkih priča jedne izmišljene autorice iz Hamburga (primjer prikaza za ovaj kurs). Sve priče povezuje ista tema: život između dva jezika i dvije zemlje.\n\nPripovjedačice su uglavnom žene srednjih godina koje govore u prvom licu. Njihov glas je blizak i iskren, ali ne uvijek pouzdan: često sebi objašnjavaju vlastite postupke na način koji čitalac brzo prozre. Upravo ta tiha samoironija najveća je vrijednost knjige.\n\nStil je jednostavan, rečenice su kratke, a u dijalozima se miješaju bosanski i njemački, što djeluje uvjerljivo i nikad usiljeno. Posebno je dobra priča „Linija“, u kojoj majka i kćerka razgovaraju telefonom i nijedna ne kaže ono što zaista misli.\n\nKnjiga ima i slabosti. Na trenutke se motivi previše ponavljaju, pa se posljednje priče čine kao varijacije prethodnih. Neki završeci su predvidljivi.\n\nIpak, zbirku preporučujem svima koji žive daleko od mjesta gdje su rođeni, ali i onima koji nikad nisu otišli, jer pokazuje koliko je jezik krhka, a dragocjena kuća.',
        ck3('struct', 'No spoilers; one specific stylistic observation. // Ohne Spoiler; eine konkrete Stilbeobachtung. // Sürpriz bozmadan; somut bir üslup gözlemi.', 'nuance', 'len'), { rubric: ['task', 'structure', 'vocabulary', 'grammar'] }),
      C('correct_sentence_selection', 'Which sentence is a balanced critical remark? // Welcher Satz ist eine ausgewogene Kritik? // Hangi cümle dengeli bir eleştiri?', ['Na trenutke se motivi ponavljaju, ali to ne umanjuje snagu najboljih priča.', 'Knjiga je smeće.', 'Ovo je najbolja knjiga ikad napisana.'], 0),
    ],
  },
  9: {
    i: 'Interview an author: ask open, precise questions and react to answers. // Interviewe eine Autorin. // Bir yazarla röportaj yapın.',
    v: [
      v('ako smijem pitati', 'phrase', 'if I may ask // wenn ich fragen darf // sorabilirsem'),
      v('kako biste opisali', 'phrase', 'how would you describe // wie würden Sie beschreiben // nasıl tanımlardınız'),
    ],
    s: [
      s('Kako biste opisali odnos između vas i vaše pripovjedačice?', 'How would you describe the relationship between you and your narrator? // Wie würden Sie das Verhältnis zu Ihrer Erzählerin beschreiben? // Kendinizle anlatıcınız arasındaki ilişkiyi nasıl tanımlardınız?', 'Kako biste opisali'),
    ],
    xa: 'r0',
    x: [
      R('roleplay', 'You interview an author for a cultural programme. Ask at least three open questions (about perspective, language, autobiography) and react to one answer with a follow-up. // Interviewe eine Autorin: drei offene Fragen und eine Nachfrage. // Bir yazarla röportaj yapın: en az üç açık soru ve bir takip sorusu.', [
        ['Autorica', 'Dobro veče, drago mi je što sam ovdje.', 'Good evening, I’m glad to be here. // Guten Abend, schön, hier zu sein. // İyi akşamlar, burada olmaktan memnunum.'],
        ['Ti', '…', true],
        ['Autorica', 'Pa, sve priče su istinite, samo nisu sve moje.', 'Well, all the stories are true, they just aren’t all mine. // Alle Geschichten sind wahr, nur nicht alle meine. // Bütün öyküler gerçek, sadece hepsi benim değil.'],
        ['Ti', '…', true],
        ['Autorica', 'Na bosanskom pišem kad želim biti blizu, a na njemačkom kad mi treba distanca.', 'I write in Bosnian when I want to be close, and in German when I need distance. // Bosnisch, wenn ich Nähe will, Deutsch, wenn ich Distanz brauche. // Yakın olmak istediğimde Boşnakça, mesafeye ihtiyacım olduğunda Almanca yazıyorum.'],
        ['Ti', '…', true],
      ]),
      C('appropriate_response', 'Which is an open, precise interview question? // Welche Frage ist offen und präzise? // Hangisi açık ve kesin bir röportaj sorusu?', ['Kako je život između dva jezika utjecao na vaš stil?', 'Da li volite pisati?', 'Jeste li sretni?'], 0),
    ],
  },
  10: {
    i: 'Review: perspective, contemporary prose, colloquial style. // Wiederholung: Perspektive, Gegenwartsprosa, Umgangssprache. // Tekrar: bakış açısı, çağdaş düzyazı, konuşma dili.',
    r: '*', xm: 6,
    s: [
      s('Ironičan ton pripovjedača stvara distancu prema bolnim događajima.', 'The narrator’s ironic tone creates distance from painful events. // Der ironische Ton des Erzählers schafft Distanz zu schmerzhaften Ereignissen. // Anlatıcının ironik tonu acı olaylara karşı mesafe yaratıyor.', 'Ironičan'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Kada pripovjedač zna misli svih likova, on je ___.', ['sveznajući', 'nepouzdan', 'fragmentaran'], 0),
      I('sentence_transformation', 'First person → third person: “Nisam joj odgovorila.” → // Ich-Form → Er-Form: // Birinci → üçüncü şahıs:', 'Nije joj odgovorila.'),
      C('synonym_selection', 'bezveze (colloquial) = ?', ['besmisleno', 'besplatno', 'bezbjedno'], 0, { i: I3.syn }),
      I('write_word', 'Bosnian for “publishing house”: // Bosnisch für „Verlag“: // “Yayınevi” Boşnakça:', 'izdavačka kuća'),
      C('dialogue_completion', 'A: Čitala sam tvoju priču. Je li to autobiografija? – B: ___', ['Recimo da je autofikcija.', 'Hajmo bezveze.', 'Odbija se zahtjev.'], 0),
    ],
  },
};
