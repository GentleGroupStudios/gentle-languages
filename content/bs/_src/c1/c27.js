// C1 c27 Putopis – Travel writing: descriptive syntax, perspective and tense. Original texts; the travel writer is invented.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Descriptive vocabulary for landscapes, light and townscapes. // Beschreibender Wortschatz. // Betimleme kelimeleri.',
    r: 'putopis putnik utisak kanjon',
    v: [
      n('putopisac', 'm', 'putopisci', 'travel writer // der Reiseschriftsteller // seyahat yazarı', { n: 'f. putopiskinja. // f. putopiskinja. // Kadın: putopiskinja.' }),
      n('prizor', 'm', 'prizori', 'scene|sight // der Anblick|die Szene // manzara|sahne'),
      n('vidik', 'm', 'vidici', 'view|vista // die Aussicht // manzara|görüş'),
      n('krajolik', 'm', 'krajolici', 'landscape // die Landschaft // peyzaj|manzara', { n: 'Also pejzaž. // Auch pejzaž. // pejzaž da denir.' }),
      n('obzorje', 'n', null, 'horizon // der Horizont // ufuk', { reg: 'literary' }),
      n('kaldrma', 'f', 'kaldrme', 'cobbled street|cobblestones // das Kopfsteinpflaster // arnavut kaldırımı'),
      n('munara', 'f', 'munare', 'minaret // das Minarett // minare'),
      n('sumrak', 'm', null, 'dusk|twilight // die Dämmerung // alacakaranlık'),
      n('svitanje', 'n', null, 'dawn|daybreak // die Morgendämmerung // şafak'),
      n('dojam', 'm', 'dojmovi', 'impression // der Eindruck // izlenim', { n: 'Synonym of utisak. // Synonym zu utisak. // utisak ile eş anlamlı.' }),
      v('zaliven svjetlošću', 'phrase', 'bathed in light // in Licht getaucht // ışığa boğulmuş', { reg: 'literary' }),
      v('pružati se', 'verb', 'to stretch|extend (landscape) // sich erstrecken // uzanmak'),
    ],
    s: [
      s('Pred nama se pružao krajolik zaliven svjetlošću kasnog popodneva.', 'Before us stretched a landscape bathed in late-afternoon light. // Vor uns erstreckte sich eine in Spätnachmittagslicht getauchte Landschaft. // Önümüzde ikindi ışığına boğulmuş bir manzara uzanıyordu.', 'zaliven svjetlošću'),
      s('U sumrak se munare i kupole stapaju s obrisima brda.', 'At dusk the minarets and domes merge with the outlines of the hills. // In der Dämmerung verschmelzen Minarette und Kuppeln mit den Hügelumrissen. // Alacakaranlıkta minareler ve kubbeler tepelerin hatlarıyla bütünleşir.', 'sumrak'),
    ],
    xa: 'o0 t1 d0',
    x: [
      M('definition_matching', [['obzorje', 'linija gdje se nebo i zemlja naizgled spajaju'], ['kaldrma', 'ulica popločana oblim kamenjem'], ['sumrak', 'vrijeme između zalaska sunca i mraka'], ['vidik', 'ono što se vidi s nekog uzvišenja']], { i: I3.def }),
      C('synonym_selection', 'dojam ≈ ?', ['utisak', 'prizor', 'obzorje'], 0, { i: I3.syn }),
      C('antonym_selection', 'svitanje ↔ ?', ['sumrak', 'podne', 'vidik'], 0, { i: I3.ant }),
      K('word_categorization', [['nature // Natur // doğa', ['krajolik', 'obzorje', 'kanjon']], ['townscape // Stadtbild // şehir dokusu', ['kaldrma', 'munara', 'kupola']], ['time of day // Tageszeit // günün vakti', ['sumrak', 'svitanje']]]),
      C('vocabulary_in_context', 'Pred nama se ___ široka dolina.', ['pružala', 'stajala', 'nosila'], 0, { i: I3.coll }),
    ],
  },
  2: {
    i: 'Read an essay about the Ottoman traveller Evliya Çelebi and how travellers saw Mostar. // Lies einen Essay über Evliya Çelebi und Mostar. // Evliya Çelebi ve Mostar üzerine bir deneme okuyun.',
    v: [
      n('putopisna literatura', 'f', null, 'travel literature // die Reiseliteratur // seyahat edebiyatı'),
      v('preuveličavati', 'verb', 'to exaggerate // übertreiben // abartmak'),
    ],
    rd: rd2('Most kroz tuđe oči', 'essay',
      'Evlija Čelebija, osmanski putopisac iz sedamnaestog stoljeća, proputovao je veliki dio Osmanskog carstva i okolnih zemalja, a svoja zapažanja zabilježio je u višetomnom djelu poznatom kao Sejahatnama, odnosno Knjiga putovanja. Među mjestima koja je posjetio bio je i Mostar, a njegov opis Starog mosta danas se često spominje kada se govori o historiji grada.\n\nZa savremenog čitaoca Čelebijin tekst je dragocjen, ali i izazovan. S jedne strane, on bilježi detalje svakodnevnog života – čaršiju, zanate, džamije, ljude – koje drugi izvori iz tog vremena rijetko spominju. S druge strane, historičari upozoravaju da je Čelebija bio i pripovjedač koji je volio preuveličavati, ukrašavati i zabavljati. Njegove brojke, legende i anegdote zato se ne mogu uzimati zdravo za gotovo.\n\nUpravo tu je suština putopisa kao žanra: on nikad ne govori samo o mjestu, nego uvijek i o onome ko gleda. Putopisac bira šta će opisati, a šta prešutjeti; poredi novo s onim što poznaje i tako otkriva vlastiti svijet. Kad Čelebija divljenjem opisuje most, on istovremeno pokazuje i šta se u njegovoj kulturi smatralo lijepim i vrijednim.\n\nČitati stare putopise znači, dakle, čitati dvostruko: kao svjedočanstvo o mjestu i kao ogledalo pogleda. Takvo čitanje ne umanjuje vrijednost teksta, već ga čini bogatijim.',
      [['zapažanje', 'observation // die Beobachtung // gözlem'], ['dragocjen', 'precious|valuable // wertvoll // değerli'], ['zdravo za gotovo', 'at face value // für bare Münze // olduğu gibi (sorgulamadan)'], ['prešutjeti', 'to pass over in silence // verschweigen // söylememek|geçiştirmek'], ['svjedočanstvo', 'testimony // das Zeugnis // tanıklık']],
      [
        qi('Koja je glavna teza eseja?', ['putopis govori i o mjestu i o onome ko gleda', 'Čelebija je izmislio Mostar', 'stari putopisi nemaju vrijednost'], 0),
        qs('U kojem stoljeću je živio Evlija Čelebija?', ['u sedamnaestom', 'u dvanaestom', 'u dvadesetom'], 0),
        qm('Zašto historičari upozoravaju na oprez?', ['jer je Čelebija volio preuveličavati i ukrašavati', 'jer tekst nije sačuvan', 'jer je pisao samo o prirodi'], 0),
        qt('Autor eseja smatra da kritičko čitanje umanjuje vrijednost putopisa.', 1),
        qv('Izraz „uzimati zdravo za gotovo“ znači …', ['prihvatati bez provjere', 'jesti zdravu hranu', 'brzo završiti'], 0),
      ]),
    x: [
      C('long_reading', 'What does “čitati dvostruko” mean in the essay? // Was bedeutet „doppelt lesen“? // “İki katmanlı okumak” ne demek?', ['reading as testimony about a place and as a mirror of the viewer // als Zeugnis und als Spiegel des Blicks // hem yer hakkında tanıklık hem de bakanın aynası olarak okumak', 'reading the text twice // zweimal lesen // metni iki kez okumak', 'reading in two languages // in zwei Sprachen // iki dilde okumak'], 0),
      C('mc_comprehension', 'Kad Čelebija divljenjem opisuje most, on istovremeno pokazuje i šta se u njegovoj kulturi smatralo lijepim. – What is implied? // Was ist impliziert? // Ne ima ediliyor?', ['descriptions reveal the describer’s values // Beschreibungen verraten Werte des Beschreibenden // betimlemeler betimleyenin değerlerini açığa vurur', 'the bridge was ugly // die Brücke war hässlich // köprü çirkindi', 'Çelebi built the bridge // Çelebi baute die Brücke // köprüyü Çelebi yaptı'], 0, { i: I3.imp }),
    ],
  },
  3: {
    i: 'Descriptive syntax: inversion, participial and appositive phrases, enumeration, nominal sentences. // Beschreibende Syntax. // Betimleyici sözdizimi.',
    v: [
      v('bezglagolska rečenica', 'phrase', 'verbless (nominal) sentence // der verblose Satz // fiilsiz cümle'),
      n('nabrajanje', 'n', null, 'enumeration // die Aufzählung // sıralama'),
    ],
    s: [
      s('Uske ulice, kaldrma uglačana stoljećima, miris kahve iz neke avlije.', 'Narrow streets, cobbles polished over centuries, the smell of coffee from some courtyard. // Enge Gassen, jahrhundertealt poliertes Pflaster, Kaffeeduft aus einem Hof. // Dar sokaklar, yüzyıllarca cilalanmış kaldırım taşları, bir avludan kahve kokusu.', 'kaldrma uglačana stoljećima'),
      s('Iznad grada, obavijena maglom, uzdizala se stara tvrđava.', 'Above the town, wrapped in fog, rose the old fortress. // Über der Stadt, in Nebel gehüllt, erhob sich die alte Festung. // Şehrin üstünde, sise bürünmüş eski kale yükseliyordu.', 'obavijena maglom'),
    ],
    g: gn('bs-g-descriptive-style', 'C1 descriptive syntax: (1) inversion – verb before subject to place the new or striking element last (Iznad grada uzdizala se tvrđava); (2) participial and adjectival phrases set off by commas (obavijena maglom, uglačana stoljećima); (3) verbless nominal sentences for impressionistic snapshots (Tišina. Samo voda i kamen.); (4) enumeration with rising rhythm, often three members; (5) synaesthesia and precise verbs instead of generic ones (pružati se, uzdizati se, treperiti instead of biti). Overuse turns description into kitsch; vary sentence length. // Beschreibende Syntax: Inversion, Partizipialgruppen mit Komma, verblose Sätze, Aufzählung (oft dreigliedrig), präzise Verben statt „biti“; Übermaß wirkt kitschig. // Betimleyici sözdizimi: devrik cümle, virgülle ayrılan sıfat-fiil grupları, fiilsiz cümleler, sıralama (çoğunlukla üçlü), “biti” yerine kesin fiiller; aşırısı kiçe kaçar.',
      [['Tišina. Samo voda, kamen i poneka ptica.', 'Silence. Only water, stone and the odd bird. // Stille. Nur Wasser, Stein und ab und zu ein Vogel. // Sessizlik. Sadece su, taş ve ara sıra bir kuş.']]),
    xa: 'o1 t0 d0',
    x: [
      I('sentence_transformation', 'Replace the generic verb with a precise one: “Iznad grada je bila tvrđava.” // Präzises Verb. // Kesin fiil kullanın.', 'Iznad grada uzdizala se tvrđava.|Iznad grada se uzdizala tvrđava.|Iznad grada dizala se tvrđava.'),
      O('sentence_ordering', 'Order into a descriptive paragraph: // Ordne zu einem Absatz. // Paragrafa sıralayın.', 'Spuštali smo se niz kaldrmu prema rijeci. || Lijevo i desno nizale su se radnje, većinom zatvorene. || A onda, iza zavoja, ukazao se most. || Bijel, lagan, gotovo nestvaran.'),
      C('mc_comprehension', '“Tišina. Samo voda i kamen.” – Which device? // Welches Mittel? // Hangi üslup aracı?', ['verbless nominal sentences // verblose Sätze // fiilsiz cümleler', 'passive voice // Passiv // edilgen çatı', 'reported speech // indirekte Rede // dolaylı anlatım'], 0),
      Z('fill_blank', 'Iznad doline, ___ jutarnjom maglom, nazirala su se sela.', ['obavijena :: obavijena,obavijen,obaviti'], 'Above the valley, wrapped in morning mist, villages could be made out. // In Morgennebel gehüllt … // Sabah sisine bürünmüş köyler seçiliyordu.'),
    ],
  },
  4: {
    i: 'Listen to an invented travel writer talking about her craft. // Hör eine erfundene Reiseschriftstellerin. // Uydurma bir seyahat yazarını dinleyin.',
    v: [
      n('bilježnica', 'f', 'bilježnice', 'notebook // das Notizbuch // defter', { n: 'Also sveska. // Auch sveska. // sveska da denir.' }),
      v('odoljeti iskušenju', 'phrase', 'to resist the temptation // der Versuchung widerstehen // ayartmaya karşı koymak'),
    ],
    s: [
      s('Najteže je odoljeti iskušenju da sve opišeš kao egzotično.', 'The hardest thing is to resist the temptation to describe everything as exotic. // Am schwersten ist es, der Versuchung zu widerstehen … // En zoru her şeyi egzotik diye anlatma ayartmasına karşı koymak.', 'odoljeti iskušenju'),
    ],
    xa: 'd0 t0',
    x: [
      C('extended_listening', 'What is the writer’s main rule? // Was ist ihre Hauptregel? // Yazarın ana kuralı ne?', ['to write down concrete details immediately and avoid clichés // konkrete Details sofort notieren, Klischees meiden // somut ayrıntıları hemen not alıp klişelerden kaçınmak', 'to travel only in summer // nur im Sommer // yalnızca yazın seyahat etmek', 'to copy guidebooks // Reiseführer abschreiben // rehber kitaplardan kopyalamak'], 0, { i: LISTEN, a: 'Ovo je izmišljen razgovor s izmišljenom putopiskinjom. – Uvijek nosim malu bilježnicu. Kad nešto vidim, odmah zapišem konkretan detalj: boju vrata, šta je žena na pijaci rekla, kako je mirisala pekara. Ako to ostavim za veče, ostanu mi samo opće riječi: lijepo, zanimljivo, šarmantno. A to su prazne riječi. Drugo pravilo: odoljeti iskušenju da sve bude egzotično. Ljudi koje opisujem nisu kulisa za moju avanturu, oni imaju svoj život. Pokušavam pisati tako da se ni oni ne bi postidjeli kad bi pročitali tekst.' }),
      C('speaker_intention', 'Why does she mention that the people “nisu kulisa”? // Warum „keine Kulisse“? // Neden “dekor değiller” diyor?', ['to criticise exoticising, disrespectful travel writing // um exotisierendes Schreiben zu kritisieren // egzotikleştiren, saygısız yazıyı eleştirmek için', 'to praise theatre // um Theater zu loben // tiyatroyu övmek için', 'to complain about crowds // über Menschenmengen klagen // kalabalıktan şikâyet etmek için'], 0, { a: 'Ljudi koje opisujem nisu kulisa za moju avanturu.' }),
      Z('listen_complete', 'Ako to ostavim za veče, ostanu mi samo ___ riječi.', ['opće :: opće,tačne,rijetke'], 'If I leave it for the evening, I’m left only with general words. // … nur allgemeine Wörter. // … sadece genel kelimeler kalır.', { a: 'Ako to ostavim za veče, ostanu mi samo opće riječi.' }),
      C('mc_comprehension', 'What is her attitude to words like “šarmantno”? // Haltung zu „šarmantno“? // “Şirin” gibi kelimelere tutumu?', ['dismissive – they are empty // abwertend – leer // küçümseyici – boş kelimeler', 'enthusiastic // begeistert // coşkulu', 'neutral // neutral // tarafsız'], 0, { i: I3.tone }),
    ],
  },
  5: {
    i: 'Perspective and tense in travel texts: narrative present, aorist for vivid moments, first vs. third person. // Perspektive und Tempus im Reisetext. // Seyahat metinlerinde bakış açısı ve zaman.',
    v: [
      v('pripovjedni prezent', 'phrase', 'narrative (historic) present // das historische Präsens // anlatı şimdiki zamanı'),
      n('pripovjedačica', 'f', 'pripovjedačice', 'narrator (f.) // die Erzählerin // anlatıcı (kadın)'),
    ],
    s: [
      s('Izađem iz autobusa, a ono – kiša, mrak i nigdje nikoga.', 'I get off the bus, and what do I find – rain, darkness and nobody anywhere. // Ich steige aus dem Bus, und da – Regen, Dunkelheit, niemand. // Otobüsten iniyorum, bir de ne göreyim – yağmur, karanlık, kimsecikler yok.', 'Izađem iz autobusa'),
      s('Hodali smo satima, a onda odjednom ugledasmo grad pod sobom.', 'We had been walking for hours, and then suddenly we saw the town below us. // Wir gingen stundenlang, dann sahen wir plötzlich die Stadt unter uns. // Saatlerce yürüdük, sonra birden şehri ayaklarımızın altında gördük.', 'ugledasmo'),
    ],
    g: gn('bs-g-narrative-perspective', 'In travel writing: the perfect is the default narrative tense (Stigli smo u podne); the narrative present (often perfective: Izađem iz autobusa …) creates immediacy; the aorist (ugledasmo, stade) marks sudden, vivid, often literary moments; the imperfect (bijaše) is archaic and rare. Perspective: first person (ja/mi) is subjective and personal; third person or impersonal constructions (putnik zapaža, čini se) create distance. Shifts in tense or perspective should be deliberate, e.g. present for the climax, then back to the perfect. // Im Reisetext: Perfekt als Grundtempus; historisches Präsens (oft perfektiv) für Unmittelbarkeit; Aorist für plötzliche, lebhafte Momente (literarisch); Imperfekt veraltet. Ich-Perspektive subjektiv, dritte Person/unpersönlich distanziert; Wechsel bewusst setzen. // Seyahat yazısında: temel anlatı zamanı perfekt; anlatı şimdiki zamanı (çoğunlukla bitmiş görünüş) canlılık katar; aorist ani, canlı, edebî anlar için; imperfekt eskicil. Birinci kişi öznel, üçüncü kişi/öznesiz yapılar mesafeli; geçişler bilinçli olmalı.',
      [['Putnik koji ovdje stigne u sumrak teško da će zaboraviti taj prizor.', 'A traveller who arrives here at dusk will hardly forget that sight. // Wer in der Dämmerung ankommt, vergisst den Anblick kaum. // Buraya alacakaranlıkta varan yolcu bu manzarayı kolay kolay unutmaz.']]),
    xa: 'o0 t1',
    x: [
      C('tense_selection', '“… odjednom ugledasmo grad pod sobom.” – Which tense is “ugledasmo”? // Welches Tempus? // Hangi zaman?', ['aorist // Aorist // aorist', 'perfect // Perfekt // perfekt', 'imperfect // Imperfekt // imperfekt'], 0),
      I('sentence_transformation', 'Rewrite in the narrative present for immediacy: “Ušla sam u kafanu i sjela do prozora.” // Ins historische Präsens. // Anlatı şimdiki zamanına çevirin.', 'Uđem u kafanu i sjednem do prozora.|Uđem u kafanu i sjednem kraj prozora.'),
      Z('verb_conjugation', 'Tada se on ___ (stati, aorist 3sg) i pogleda prema mostu.', ['stade :: stade,stao,staje'], 'Then he stopped and looked towards the bridge. // Da blieb er stehen … // Sonra durdu ve köprüye baktı.'),
      C('correct_sentence_selection', 'Which sentence creates the most distance from the narrator? // Welcher Satz schafft die meiste Distanz? // Hangi cümle anlatıcıya en mesafeli?', ['Putniku se ovdje čini da je vrijeme stalo.', 'Meni se ovdje čini da je vrijeme stalo.', 'Ja ovdje osjećam da je vrijeme stalo.'], 0),
    ],
  },
  6: {
    i: 'Planning a writing trip with an editor (invented). // Eine Schreibreise planen (erfunden). // Bir yazı gezisi planlamak.',
    r: 'urednica',
    v: [
      v('uklopiti se u rok', 'phrase', 'to meet the deadline // die Frist einhalten // teslim tarihine yetişmek'),
    ],
    d: dl('Plan puta // Reiseplan // Gezi planı', 'An editor and a travel writer plan a reportage about a river valley; names and magazine invented. // Redakteurin und Autor planen eine Reportage. // Bir editör ile yazar bir röportaj planlıyor.', [
      ['Urednica', 'Imamo osam strana u ljetnom broju. Koliko ti treba na terenu?', 'We have eight pages in the summer issue. How long do you need in the field? // Acht Seiten in der Sommerausgabe. Wie lange brauchst du vor Ort? // Yaz sayısında sekiz sayfamız var. Sahada ne kadar süreye ihtiyacın var?'],
      ['Damir', 'Bar sedam dana. Htio bih ići pješice uz rijeku, od izvora do ušća, i razgovarati s ljudima u selima.', 'At least seven days. I’d like to walk along the river from the source to the mouth and talk to people in the villages. // Mindestens sieben Tage … zu Fuß am Fluss entlang … // En az yedi gün. Nehir boyunca kaynaktan ağza yürümek ve köylerdeki insanlarla konuşmak istiyorum.'],
      ['Urednica', 'Zvuči lijepo, ali bojim se da će ispasti samo niz lijepih slika. Šta je priča?', 'Sounds nice, but I’m afraid it’ll turn out to be just a series of pretty pictures. What’s the story? // Klingt schön, aber was ist die Geschichte? // Güzel geliyor ama korkarım sadece güzel resimler dizisi olur. Hikâye ne?'],
      ['Damir', 'Priča je kako se sela prazne, a rijeka ostaje. Ko još živi tu i zašto. Bez patetike.', 'The story is how the villages are emptying while the river stays. Who still lives there and why. Without pathos. // Wie die Dörfer sich leeren und der Fluss bleibt. Ohne Pathos. // Hikâye köylerin boşalması ve nehrin kalması. Orada kim hâlâ yaşıyor ve neden. Duygusallığa kaçmadan.'],
      ['Urednica', 'Dobro. Pod uslovom da se uklopiš u rok – tekst do petnaestog juna, fotografije uz njega.', 'Fine. Provided you meet the deadline – text by 15 June, photos with it. // Gut, unter der Bedingung, dass du die Frist einhältst … // Tamam. Teslim tarihine yetişmen şartıyla – metin 15 Haziran’a kadar, fotoğraflarıyla birlikte.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What is the editor worried about? // Wovor hat die Redakteurin Angst? // Editör neden endişeli?', ['that the piece will be pretty but have no story // schön, aber ohne Geschichte // yazının güzel olup hikâyesiz kalması', 'that it will be too expensive // zu teuer // çok pahalı olması', 'that the river is dangerous // Fluss gefährlich // nehrin tehlikeli olması'], 0),
      C('mc_comprehension', 'Damir: “Bez patetike.” – What does he imply? // Was impliziert er? // Ne ima ediyor?', ['he will avoid sentimental exaggeration // er vermeidet Sentimentalität // duygusal abartıdan kaçınacak', 'he will write a comedy // eine Komödie // komedi yazacak', 'he doesn’t care about the villagers // es ist ihm egal // köylüleri umursamıyor'], 0, { i: I3.imp }),
      R('roleplay', 'Pitch a travel piece to an editor: say where, the angle (the “story”), how long you need and what the risks are. // Biete einer Redakteurin eine Reisereportage an. // Bir editöre gezi yazısı önerin.', [
        ['Urednica', 'Imaš dvije minute. Šta mi nudiš?', 'You’ve got two minutes. What are you offering me? // Zwei Minuten. Was bietest du an? // İki dakikan var. Ne öneriyorsun?'],
        ['Ti', '…', true],
        ['Urednica', 'O tom mjestu se već mnogo pisalo. Šta je novo?', 'A lot has already been written about that place. What’s new? // Darüber wurde schon viel geschrieben. Was ist neu? // O yer hakkında çok yazıldı. Yeni olan ne?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Culture: foreign eyes on Bosnia – how outsiders have written about the country. // Kultur: Bosnien mit fremden Augen. // Kültür: yabancı gözüyle Bosna.',
    r: 'orijentalizam',
    v: [
      v('egzotizirati', 'verb', 'to exoticise // exotisieren // egzotikleştirmek'),
    ],
    c: 'Bosnia and Herzegovina has long attracted foreign travellers and writers: Ottoman travellers such as Evliya Çelebi (17th century), Western European diplomats and travellers in the 19th century, writers and journalists in the Austro-Hungarian period and in Yugoslav times, and reporters during and after the war of the 1990s. Their texts are valuable sources, but critics note recurring patterns: describing the country as a mysterious “bridge between East and West”, focusing on the exotic or the violent, or presenting local people as backdrop. The term “orientalism” (from Edward Said’s 1978 book) and the related notion of “balkanism” are often used to analyse such images. Many contemporary Bosnian writers respond by writing about their country from the inside, with irony towards the clichés. (General overview for review.) // BiH zog seit langem fremde Reisende an: osmanische Reisende wie Evliya Çelebi (17. Jh.), westeuropäische Diplomaten im 19. Jh., Autoren in österreichisch-ungarischer und jugoslawischer Zeit, Reporter im und nach dem Krieg der 1990er. Kritiker sehen wiederkehrende Muster: „Brücke zwischen Ost und West“, Fokus auf Exotik oder Gewalt, Einheimische als Kulisse. Begriffe wie „Orientalismus“ (nach Edward Saids Buch von 1978) und „Balkanismus“ dienen der Analyse. Viele heutige Autorinnen und Autoren antworten mit Ironie von innen. (Zur Prüfung.) // Bosna-Hersek uzun zamandır yabancı gezginleri çekmiştir: Evliya Çelebi gibi Osmanlı gezginleri (17. yy), 19. yüzyılda Batı Avrupalı diplomatlar, Avusturya-Macaristan ve Yugoslavya dönemlerinde yazarlar, 1990’lardaki savaş sırasında ve sonrasında muhabirler. Eleştirmenler tekrar eden kalıplara dikkat çeker: “Doğu ile Batı arasında köprü”, egzotik ya da şiddete odaklanma, yerel halkı dekor gibi sunma. Edward Said’in 1978 tarihli kitabından gelen “oryantalizm” ve “balkanizm” kavramları bu imgeleri incelemek için kullanılır. Günümüz Bosnalı yazarlarının çoğu klişelere ironiyle, içeriden yanıt verir. (Kontrol için genel bakış.)',
    s: [
      s('Fraza o „mostu između Istoka i Zapada“ toliko je puta ponovljena da je postala kliše.', 'The phrase about the “bridge between East and West” has been repeated so many times that it has become a cliché. // … ist zum Klischee geworden. // “Doğu ile Batı arasındaki köprü” ifadesi o kadar çok tekrarlandı ki klişe oldu.', 'postala kliše'),
    ],
    xa: 't0 r0',
    x: [
      C('main_idea', 'What is the main critical point? // Was ist der Hauptkritikpunkt? // Temel eleştiri ne?', ['outsiders’ images often repeat clichés and exoticise // Klischees und Exotisierung // yabancıların imgeleri sıkça klişe tekrarlar ve egzotikleştirir', 'foreigners never visited Bosnia // nie besucht // yabancılar Bosna’yı hiç ziyaret etmedi', 'all travel texts are false // alle falsch // tüm gezi metinleri yanlış'], 0),
      C('scenario_decision', 'You are revising a travel text. Which sentence replaces the cliché “Sarajevo je magičan grad gdje se Istok susreće sa Zapadom” best? // Welcher Satz ersetzt das Klischee am besten? // Klişenin yerine en iyi hangi cümle geçer?', ['Na Baščaršiji, stotinjak metara od austrougarskih zgrada, kahva se još služi u džezvi.', 'Sarajevo je mističan raj na zemlji.', 'Sarajevo je jako, jako lijep grad.'], 0),
      W('open_question', 'Which cliché about your own country or city annoys you most? Explain why and describe one concrete scene that contradicts it (80–110 words). // Welches Klischee stört dich? // Hangi klişe sizi rahatsız ediyor?', 80, 110, 'Najviše me nervira kliše da su Bečlije hladni i neljubazni. Istina je da ljudi u tramvaju rijetko razgovaraju sa strancima, ali to nije hladnoća, nego poštovanje privatnosti. Prošle zime sam se poskliznula na ledu ispred pekare. Za nekoliko sekundi oko mene su bila tri čovjeka: jedan mi je pomogao da ustanem, drugi je pokupio vrećicu, a prodavačica je izašla s čašom vode. Niko nije mnogo pričao, ali svi su pomogli. Od tada mislim da je ljubaznost u nekim gradovima tiša nego drugdje.', ck3('nuance', 'bal', 'len'), { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  8: {
    i: 'Write a travel essay (280–330 words) about a real or imagined place. // Reiseessay (280–330 Wörter). // Gezi denemesi (280–330 kelime).',
    v: [
      n('putopisni esej', 'm', null, 'travel essay // der Reiseessay // gezi denemesi'),
      v('ostati urezan u sjećanje', 'phrase', 'to remain etched in one’s memory // im Gedächtnis eingeprägt bleiben // hafızaya kazınmak'),
    ],
    s: [
      s('Od cijelog putovanja u sjećanje mi je ostao urezan samo jedan prizor.', 'Of the whole journey only one scene has remained etched in my memory. // Nur eine Szene blieb mir im Gedächtnis. // Bütün yolculuktan hafızama sadece bir sahne kazındı.', 'ostao urezan'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write a travel essay (280–330 words). Include: a striking opening scene, precise sensory details, at least one shift into the narrative present, a reflection on your own perspective as a visitor, and no clichés like “magičan” or “raj na zemlji”. If the place is invented, say so. // Reiseessay (280–330 Wörter) mit Szene, Sinnesdetails, Präsenswechsel, Reflexion. // Gezi denemesi (280–330 kelime).', 280, 330,
        'Grad koji spava popodne\n\n(Ovo je izmišljeno mjesto, sastavljeno od nekoliko stvarnih utisaka.)\n\nU Vrelo sam stigao u dva sata poslije podne, u najgore moguće vrijeme. Trg je bio prazan, kapci na kućama spušteni, a jedini zvuk dolazio je od fontane, koja je, činilo se, radila samo za sebe.\n\nSjednem na klupu u hladovini i čekam. Ništa. Mačka prođe preko trga, zastane, pogleda me s nevjericom i nastavi. Negdje iza mene zalupe se vrata. Onda opet tišina.\n\nPrvi impuls bio mi je da zapišem kako je grad „mrtav“. Ali kada sam oko pet sati ponovo izašao, trg je bio drugo mjesto. Starci su igrali šah ispod lipe, djeca su se jurila oko fontane, a iz pekare na uglu mirisalo je tek ispečeno pecivo. Pekar, krupan čovjek s brašnom na obrvama, objasnio mi je bez mnogo riječi: „Ljeti niko pametan ne izlazi u podne.“\n\nTada sam shvatio da nisam ja otkrio grad, nego je grad otkrio mene – kao nestrpljivog posjetioca koji želi da mjesto radi po njegovom rasporedu. Putopisac lako zaboravi da ritam koji mu se čini čudnim drugima znači normalan dan.\n\nOstao sam tri dana. Naučio sam spavati popodne, piti kahvu na trgu u šest i ne pitati za radno vrijeme. Kad sam odlazio, u bilježnici sam imao manje zapisa nego što sam planirao, ali od cijelog putovanja u sjećanje mi je ostao urezan baš taj prvi, prazni trg – i moja pogrešna presuda o njemu.',
        ck3('fic', 'nuance', 'len'), { rubric: ['task', 'structure', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  9: {
    i: 'Narrate a journey (2–3 minutes) with vivid details and deliberate tense shifts. // Erzähle eine Reise. // Bir yolculuğu anlatın.',
    v: [
      v('i tako', 'phrase', 'and so (narrative connector) // und so // ve böylece'),
      v('kad ono', 'phrase', 'and then suddenly|lo and behold (colloquial narrative) // und plötzlich|und siehe da // bir de ne göreyim', { reg: 'colloquial' }),
    ],
    s: [
      s('Mislili smo da smo zalutali, kad ono – iza brda ukaže se selo.', 'We thought we were lost, and then suddenly a village appeared behind the hill. // … und siehe da – hinter dem Hügel ein Dorf. // Kaybolduk sandık, bir de ne görelim – tepenin ardında bir köy belirdi.', 'kad ono'),
    ],
    xa: 'r0 t0',
    x: [
      P('presentation', { q: 'Narrate a journey (2–3 minutes) as a story for listeners: where and why you travelled, the climax told in the narrative present, and what you learned about yourself as a traveller. // Erzähle eine Reise (2–3 Minuten): wohin und warum, den Höhepunkt im Präsens, was du über dich gelernt hast. // Bir yolculuğu (2–3 dakika) hikâye olarak anlatın: nereye ve neden, doruk anı şimdiki zamanla, kendiniz hakkında ne öğrendiniz.', m: 'Prije nekoliko godina putovala sam vozom kroz Hercegovinu. Voz je bio spor, prozori prljavi, a ja nestrpljiva. I tako, negdje kod Jablanice, voz stane. Čekamo. Niko ništa ne objašnjava. Izađem na peron, kad ono – preda mnom jezero, zeleno kao staklo. Stojim i gledam. Tada sam shvatila da sam cijelo putovanje gledala u telefon, a ne kroz prozor.' }, { h: 'Use one shift into the narrative present and one “kad ono”. // Ein Präsenswechsel und ein „kad ono“. // Bir kez şimdiki zamana geçin ve bir “kad ono” kullanın.', rubric: ['task', 'structure', 'vocabulary', 'clarity'] }),
      C('appropriate_response', 'A listener asks: “I šta je bilo poslije?” – Best continuation: // Beste Fortsetzung? // En iyi devam?', ['E, onda je počela prava avantura …', 'Ne znam, ne sjećam se.', 'To nije važno.'], 0),
    ],
  },
  10: {
    i: 'Review: travel writing – descriptive syntax, perspective, tense. // Wiederholung. // Tekrar.',
    r: '*', xm: 6,
    s: [
      s('Iznad rijeke, obavijen maglom, uzdizao se kameni most.', 'Above the river, wrapped in fog, rose the stone bridge. // Über dem Fluss, in Nebel gehüllt, erhob sich die Steinbrücke. // Nehrin üstünde, sise bürünmüş taş köprü yükseliyordu.', 'obavijen maglom'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Vrijeme između zalaska sunca i mraka zove se ___.', ['sumrak', 'svitanje', 'obzorje'], 0),
      C('tense_selection', '“Uđem u kafanu i sjednem do prozora.” – Which use? // Welcher Gebrauch? // Hangi kullanım?', ['narrative present // historisches Präsens // anlatı şimdiki zamanı', 'future // Futur // gelecek zaman', 'aorist // Aorist // aorist'], 0),
      I('sentence_transformation', 'Make it descriptive with inversion: “Tvrđava je bila iznad grada.” // Mit Inversion. // Devrik yapıyla.', 'Iznad grada uzdizala se tvrđava.|Iznad grada se uzdizala tvrđava.|Iznad grada stajala je tvrđava.'),
      C('reverse_translation', '“to resist the temptation”', ['odoljeti iskušenju', 'podleći iskušenju', 'uklopiti se u rok'], 0),
      Z('fill_blank', 'Mislili smo da smo zalutali, ___ ono – iza brda ukaže se selo.', ['kad :: kad,dok,jer'], 'We thought we were lost, and then suddenly … // … und siehe da … // … bir de ne görelim …'),
    ],
  },
};
