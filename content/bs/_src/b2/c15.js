// B2 c15 Suživot – Religion and coexistence
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Religion: faith, believer, place of worship, tolerance. // Religion: Glaube, Gläubige, Gotteshaus, Toleranz. // Din: inanç, inanan, ibadet yeri, hoşgörü.',
    r: 'vjernik dzamija crkva obicaj zajednica',
    v: [
      n('vjera', 'f', 'vjere', 'faith|religion // der Glaube|die Religion // inanç|din'),
      n('bogomolja', 'f', 'bogomolje', 'place of worship // das Gotteshaus // ibadethane'),
      n('sinagoga', 'f', 'sinagoge', 'synagogue // die Synagoge // sinagog', { n: 'In Sarajevo also hram (Stari hram). // In Sarajevo auch hram. // Saraybosna’da hram da denir.' }),
      n('katedrala', 'f', 'katedrale', 'cathedral // die Kathedrale // katedral'),
      n('vjerska zajednica', 'f', 'vjerske zajednice', 'religious community // die Religionsgemeinschaft // dinî topluluk'),
      n('tolerancija', 'f', null, 'tolerance // die Toleranz // hoşgörü'),
      n('suživot', 'm', null, 'coexistence|living together // das Zusammenleben // bir arada yaşama'),
      n('predrasuda', 'f', 'predrasude', 'prejudice // das Vorurteil // önyargı'),
      n('ateista', 'm', 'ateisti', 'atheist // der Atheist // ateist', { n: 'Feminine: ateistkinja. // Weiblich: ateistkinja. // Dişil: ateistkinja.' }),
      v('sekularan', 'adjective', 'secular // säkular // laik', { f: { f: 'sekularna', n: 'sekularno' } }),
    ],
    s: [
      s('U krugu od nekoliko stotina metara nalaze se bogomolje četiri vjerske zajednice.', 'Within a few hundred metres there are places of worship of four religious communities. // Im Umkreis von wenigen hundert Metern stehen Gotteshäuser von vier Religionsgemeinschaften. // Birkaç yüz metrelik bir alanda dört dinî topluluğun ibadethaneleri bulunuyor.', 'bogomolje'),
      s('Država je sekularna, ali vjera je za mnoge ljude važan dio identiteta.', 'The state is secular, but religion is an important part of identity for many people. // Der Staat ist säkular, doch für viele Menschen ist der Glaube ein wichtiger Teil der Identität. // Devlet laik ama din birçok insan için kimliğin önemli bir parçası.', 'sekularna'),
      s('Suživot ne znači da nema razlika, nego da ih poštujemo.', 'Coexistence doesn’t mean there are no differences, but that we respect them. // Zusammenleben heißt nicht, dass es keine Unterschiede gibt, sondern dass wir sie achten. // Bir arada yaşamak farklılık olmadığı anlamına gelmez, onlara saygı duyduğumuz anlamına gelir.', 'Suživot'),
    ],
    xa: 'o0 t1 d0',
    x: [
      K('word_categorization', [['places // Orte // yerler', ['sinagoga', 'katedrala', 'džamija', 'bogomolja']], ['attitudes and ideas // Haltungen und Ideen // tutumlar ve fikirler', ['tolerancija', 'predrasuda', 'suživot']]]),
      M('definition_matching', [['predrasuda', 'mišljenje o nekome prije nego što ga upoznamo'], ['bogomolja', 'zgrada u kojoj se vjernici mole'], ['suživot', 'zajednički život različitih ljudi'], ['ateista', 'osoba koja ne vjeruje u Boga']], { i: I2.def }),
      C('vocabulary_in_context', 'Mnogo ___ nestaje kad ljude zaista upoznamo.', ['predrasuda', 'katedrala', 'bogomolja'], 0),
      C('synonym_selection', 'bogomolja = ?', ['hram', 'škola', 'čaršija'], 0, { i: I2.syn }),
    ],
  },
  2: {
    i: 'Read about Sarajevo as “Little Jerusalem”. // Lies über Sarajevo als „Klein-Jerusalem“. // “Küçük Kudüs” olarak Saraybosna hakkında okuyun.',
    v: [
      v('pravoslavni', 'adjective', 'Orthodox // orthodox // Ortodoks', { f: { f: 'pravoslavna', n: 'pravoslavno' } }),
      v('katolički', 'adjective', 'Catholic // katholisch // Katolik', { f: { f: 'katolička', n: 'katoličko' } }),
      v('jevrejski', 'adjective', 'Jewish // jüdisch // Yahudi', { f: { f: 'jevrejska', n: 'jevrejsko' } }),
      v('islamski', 'adjective', 'Islamic // islamisch // İslami', { f: { f: 'islamska', n: 'islamsko' } }),
      n('sefardski Jevreji', 'm', null, 'Sephardic Jews // sephardische Juden // Sefarad Yahudileri'),
      v('na korak od', 'phrase', 'a stone’s throw from // nur einen Schritt von // birkaç adım ötede'),
    ],
    rd: rd2('Mali Jerusalem', 'culture',
      'Sarajevo se ponekad naziva „malim“ ili „evropskim Jerusalemom“. Razlog se vidi već tokom kratke šetnje kroz centar grada: na korak jedna od druge nalaze se džamija, katolička katedrala, pravoslavna saborna crkva i sinagoga.\n\nGazi Husrev-begova džamija sagrađena je u prvoj polovini 16. stoljeća i jedna je od najvažnijih islamskih građevina na Balkanu. Nekoliko minuta dalje stoji katolička katedrala Srca Isusova, sagrađena krajem 19. stoljeća, u austrougarskom periodu. Na drugoj strani čaršije je pravoslavna Saborna crkva, a nedaleko od nje i Stari hram – najstarija sarajevska sinagoga, koju su izgradili sefardski Jevreji. Danas je u njoj Jevrejski muzej.\n\nOvakva blizina nije samo arhitektonska zanimljivost. Ona podsjeća na stoljeća u kojima su ljudi različite vjere živjeli u istim mahalama, trgovali u istoj čaršiji i dijelili radost i tugu. Taj suživot nije uvijek bio idealan; bilo je i perioda napetosti i sukoba. Ipak, mnogi Sarajlije ističu da su upravo komšiluk i međusobno poštovanje najvrjedniji dio naslijeđa njihovog grada.\n\nU podne se, kažu, ponekad u istom trenutku čuju ezan i zvona. Za turiste je to doživljaj, a za mnoge Sarajlije – svakodnevica. (Pojednostavljen opis; detalje treba provjeriti.)',
      [['saborna crkva', 'cathedral (Orthodox) // die (orthodoxe) Kathedrale // (Ortodoks) katedral'], ['građevina', 'building|structure // das Bauwerk // yapı'], ['nedaleko od', 'not far from // unweit von // … -den uzak olmayan'], ['ezan', 'call to prayer // der Gebetsruf // ezan'], ['naslijeđe', 'heritage // das Erbe // miras']],
      [
        qi('Zašto se Sarajevo zove „mali Jerusalem“?', ['jer su bogomolje četiri vjerske zajednice blizu jedna drugoj', 'jer je grad osnovan u Izraelu', 'jer u Sarajevu živi samo jedna vjerska zajednica'], 0),
        qs('Šta se danas nalazi u Starom hramu?', ['Jevrejski muzej', 'biblioteka', 'restoran'], 0),
        qm('Kako tekst opisuje historiju suživota?', ['kao važno naslijeđe, ali ne uvijek idealno', 'kao potpuno bez problema', 'kao nešto što nikad nije postojalo'], 0),
        qt('Katedrala Srca Isusova sagrađena je u osmanskom periodu.', 1),
        qv('„Za mnoge Sarajlije – svakodnevica.“ Riječ „svakodnevica“ znači …', ['nešto obično, dio svakog dana', 'praznik', 'turistička atrakcija'], 0),
      ]),
    x: [
      M('word_matching', [['Gazi Husrev-begova džamija', '16. stoljeće'], ['katedrala Srca Isusova', 'kraj 19. stoljeća'], ['Stari hram', 'Jevrejski muzej'], ['ezan i zvona', 'u isto vrijeme']], { i: 'Match the information. // Ordne die Informationen zu. // Bilgileri eşleştirin.' }),
      C('main_idea', 'What is the main message of paragraph 3? // Was ist die Hauptaussage von Absatz 3? // 3. paragrafın ana mesajı ne?', ['proximity of buildings reflects centuries of shared life, with ups and downs // die Nähe spiegelt Jahrhunderte gemeinsamen Lebens mit Höhen und Tiefen // binaların yakınlığı iniş çıkışlarıyla yüzyıllık ortak yaşamı yansıtır', 'architecture is boring // Architektur ist langweilig // mimari sıkıcı', 'there was never conflict // es gab nie Konflikte // hiç çatışma olmadı'], 0),
      C('contextual_vocabulary', '„Na korak jedna od druge“ znači da su zgrade …', ['vrlo blizu', 'vrlo visoke', 'vrlo stare'], 0),
    ],
  },
  3: {
    i: 'Contrast: dok jedni …, drugi …; dočim; umjesto da; za razliku od. // Gegensatz: während, wohingegen. // Karşıtlık: oysa, iken.',
    r: 'dok-while umjesto-da za-razliku-od',
    v: [
      v('dočim', 'conjunction', 'whereas (formal) // wohingegen // oysa (resmî)', { reg: 'formal' }),
      v('jedni … drugi', 'phrase', 'some … others // die einen … die anderen // kimileri … kimileri'),
    ],
    s: [
      s('Dok jedni praznik provode u bogomolji, drugi ga provode s porodicom za stolom.', 'While some spend the holiday in a place of worship, others spend it with their family at the table. // Während die einen den Feiertag im Gotteshaus verbringen, verbringen ihn die anderen mit der Familie am Tisch. // Kimileri bayramı ibadethanede geçirirken kimileri ailesiyle sofrada geçiriyor.', 'Dok jedni'),
      s('Za razliku od mog djeda, ja nisam vjernik, ali poštujem njegove običaje.', 'Unlike my grandfather, I am not a believer, but I respect his customs. // Im Unterschied zu meinem Großvater bin ich nicht gläubig, aber ich achte seine Bräuche. // Dedemden farklı olarak inançlı değilim ama onun geleneklerine saygı duyuyorum.', 'Za razliku od'),
      s('Pravoslavni vjernici Božić slave sedmog januara, dočim ga katolici slave dvadeset petog decembra.', 'Orthodox believers celebrate Christmas on 7 January, whereas Catholics celebrate it on 25 December. // Orthodoxe Gläubige feiern Weihnachten am 7. Januar, wohingegen Katholiken es am 25. Dezember feiern. // Ortodokslar Noel’i 7 Ocak’ta kutlar, oysa Katolikler 25 Aralık’ta kutlar.', 'dočim', { reg: 'formal' }),
    ],
    g: gn('bs-g-conjunctions-advanced', 'To contrast two groups or facts: dok (while) – neutral and very common: Dok jedni …, drugi …; a – simple contrast: Ja postim, a on ne; dočim (whereas) – formal, written; za razliku od + gen. (unlike); umjesto da + present (instead of). Keep both halves parallel: Dok jedni slave, drugi rade. // Gegensatz: dok (während), a, dočim (formell), za razliku od + Gen., umjesto da + Präsens. Beide Hälften parallel bauen. // Karşıtlık: dok (iken), a, dočim (resmî), za razliku od + -in hali, umjesto da + şimdiki zaman. İki yarıyı paralel kurun.',
      [['Umjesto da se svađamo oko razlika, možemo učiti jedni od drugih.', 'Instead of arguing about differences, we can learn from each other. // Statt über Unterschiede zu streiten, können wir voneinander lernen. // Farklılıklar yüzünden tartışmak yerine birbirimizden öğrenebiliriz.']]),
    xa: 'o0 t1',
    x: [
      Z('multiple_blanks', '___ jedni slave, ___ rade. :: Dok,drugi,Umjesto,dočim', ['Dok', 'drugi'], 'While some celebrate, others work. // Während die einen feiern, arbeiten die anderen. // Kimileri kutlarken kimileri çalışıyor.'),
      C('case_selection', 'Za razliku od ___ (moj brat), ja ne postim.', ['mog brata', 'mom bratu', 'moj brat'], 0),
      I('sentence_transformation', 'Use “za razliku od”: “Moja sestra je vjernica, a ja nisam.” → // Mit „za razliku od“: // “za razliku od” ile:', 'Za razliku od moje sestre, ja nisam vjernica.|Za razliku od moje sestre, ja nisam vjernik.'),
      C('correct_sentence_selection', 'Which connector is most formal? // Welcher Konnektor ist am formellsten? // Hangi bağlaç en resmî?', ['dočim', 'a', 'dok'], 0),
    ],
  },
  4: {
    i: 'Listen to a radio report on interfaith dialogue. The participants are invented. // Hör einen Radiobericht über interreligiösen Dialog. Die Teilnehmer sind erfunden. // Dinlerarası diyalog üzerine bir radyo haberi dinleyin. Katılımcılar uydurmadır.',
    v: [
      n('međureligijski dijalog', 'm', null, 'interfaith dialogue // der interreligiöse Dialog // dinlerarası diyalog'),
      n('svećenik', 'm', 'svećenici', 'priest (Catholic) // der Priester // rahip (Katolik)', { n: 'Orthodox: sveštenik. // Orthodox: sveštenik. // Ortodoks: sveštenik.' }),
      n('imam', 'm', 'imami', 'imam // der Imam // imam', { id: 'imam-b2' }),
      n('rabin', 'm', 'rabini', 'rabbi // der Rabbiner // haham'),
      v('zajednički jezik', 'phrase', 'common ground|shared language // die gemeinsame Sprache // ortak dil'),
    ],
    s: [
      s('Imam, svećenik, sveštenik i rabin zajedno su posjetili školu.', 'An imam, a Catholic priest, an Orthodox priest and a rabbi visited the school together. // Ein Imam, ein katholischer und ein orthodoxer Priester und ein Rabbiner besuchten zusammen die Schule. // Bir imam, bir Katolik rahip, bir Ortodoks rahip ve bir haham okulu birlikte ziyaret etti.', 'rabin'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What was the aim of the visit? // Was war das Ziel des Besuchs? // Ziyaretin amacı neydi?', ['to show pupils that religious leaders can talk and work together // Schülern zeigen, dass religiöse Leiter zusammenarbeiten // öğrencilere din önderlerinin birlikte konuşup çalışabileceğini göstermek', 'to convert pupils // Schüler bekehren // öğrencileri din değiştirmeye ikna etmek', 'to collect money // Geld sammeln // para toplamak'], 0, { i: LISTEN, a: 'Ovo je izmišljena reportaža. U jednoj srednjoj školi u Mostaru danas su gostovali predstavnici četiri vjerske zajednice: imam, katolički svećenik, pravoslavni sveštenik i rabin. Cilj nije bio da učenicima objasne čija je vjera bolja, nego da im pokažu da se može razgovarati. Učenici su pitali o postu, o praznicima, ali i o teškim temama – o ratu i predrasudama. Rabin je na kraju rekao da zajednički jezik ne znači da svi mislimo isto, nego da se trudimo razumjeti jedni druge. Jedna učenica je dodala: „Prvi put sam vidjela da se oni i šale zajedno.“' }),
      C('speaker_intention', 'What does the student’s last remark show? // Was zeigt die Bemerkung der Schülerin? // Öğrencinin son sözü neyi gösteriyor?', ['that she was positively surprised by their relaxed relationship // dass sie positiv überrascht war // rahat ilişkilerine olumlu şaşırdığını', 'that she was bored // dass sie gelangweilt war // sıkıldığını', 'that she disagreed // dass sie widersprach // karşı çıktığını'], 0, { a: 'Prvi put sam vidjela da se oni i šale zajedno.' }),
      C('listen_select', 'What does “zajednički jezik” mean according to the rabbi? // Was bedeutet „zajednički jezik“ laut dem Rabbiner? // Hahama göre “zajednički jezik” ne demek?', ['trying to understand each other // sich bemühen, einander zu verstehen // birbirini anlamaya çalışmak', 'everyone thinks the same // alle denken gleich // herkes aynı düşünür', 'speaking Latin // Latein sprechen // Latince konuşmak'], 0, { a: 'Zajednički jezik ne znači da svi mislimo isto, nego da se trudimo razumjeti jedni druge.' }),
      I('listen_type', I2.listen, 'Imam, svećenik, sveštenik i rabin zajedno su posjetili školu.', { a: 'Imam, svećenik, sveštenik i rabin zajedno su posjetili školu.' }),
    ],
  },
  5: {
    i: 'Culture: the Sarajevo Haggadah. // Kultur: die Sarajevo-Haggada. // Kültür: Saraybosna Hagadası.',
    r: 'rukopis-b1 muzej',
    v: [
      n('hagada', 'f', 'hagade', 'Haggadah // die Haggada // Hagada'),
      v('iluminiran', 'adjective', 'illuminated (manuscript) // illuminiert // tezhipli|minyatürlü', { f: { f: 'iluminirana', n: 'iluminirano' } }),
      vb('sakriti', 'sakrijem,sakriju,sakrio', 'to hide // verstecken // saklamak', { id: 'sakriti-b2' }),
      n('protjerivanje', 'n', null, 'expulsion // die Vertreibung // sürgün|kovulma'),
    ],
    c: 'The Sarajevo Haggadah is an illuminated Jewish manuscript made in the 14th century, probably in Barcelona. A Haggadah is the text read at the Passover (Pesach) meal. After the expulsion of the Jews from Spain in 1492 the manuscript travelled with Sephardic families and eventually reached Sarajevo; in 1894 it was acquired by the National Museum of Bosnia and Herzegovina (Zemaljski muzej), where it is kept today. During the Second World War it was hidden from the occupying forces, and the museum’s Muslim curator Derviš Korkut is credited with saving it. During the war of the 1990s it was again kept in a safe place. Its story inspired the novel “People of the Book” by Geraldine Brooks. For many people the Haggadah has become a symbol of how people of different faiths in BiH have protected each other’s heritage. (Facts to be checked by a reviewer.) // Die Sarajevo-Haggada ist eine illuminierte jüdische Handschrift aus dem 14. Jahrhundert, wahrscheinlich aus Barcelona. Eine Haggada wird beim Pessachmahl gelesen. Nach der Vertreibung der Juden aus Spanien 1492 gelangte sie mit sephardischen Familien schließlich nach Sarajevo; 1894 erwarb sie das Landesmuseum von BiH, wo sie heute aufbewahrt wird. Im Zweiten Weltkrieg wurde sie vor den Besatzern versteckt; dem muslimischen Kurator Derviš Korkut wird ihre Rettung zugeschrieben. Im Krieg der 1990er war sie wieder sicher verwahrt. Ihre Geschichte inspirierte den Roman „Die Hüterin der Geheimnisse“ (People of the Book) von Geraldine Brooks. Für viele ist sie ein Symbol dafür, wie Menschen verschiedenen Glaubens das Erbe der anderen schützten. (Noch zu prüfen.) // Saraybosna Hagadası, 14. yüzyılda büyük olasılıkla Barselona’da yapılmış tezhipli bir Yahudi el yazmasıdır. Hagada, Pesah (Hamursuz Bayramı) yemeğinde okunan metindir. 1492’de Yahudilerin İspanya’dan sürülmesinden sonra Sefarad ailelerle yolculuk ederek sonunda Saraybosna’ya ulaştı; 1894’te Bosna-Hersek Ulusal Müzesi (Zemaljski muzej) tarafından satın alındı ve bugün orada korunuyor. İkinci Dünya Savaşı’nda işgalcilerden saklandı; kurtarılması müzenin Müslüman küratörü Derviš Korkut’a atfedilir. 1990’lardaki savaşta da yine güvenli bir yerde saklandı. Hikâyesi Geraldine Brooks’un “People of the Book” romanına ilham verdi. Birçokları için Hagada, BiH’de farklı inançlardan insanların birbirlerinin mirasını nasıl koruduğunun simgesidir. (Bilgiler gözden geçirilmelidir.)',
    s: [
      s('Sarajevska hagada je iluminirani rukopis iz četrnaestog stoljeća.', 'The Sarajevo Haggadah is an illuminated manuscript from the fourteenth century. // Die Sarajevo-Haggada ist eine illuminierte Handschrift aus dem 14. Jahrhundert. // Saraybosna Hagadası on dördüncü yüzyıldan kalma tezhipli bir el yazmasıdır.', 'iluminirani'),
      s('Za vrijeme Drugog svjetskog rata rukopis je sakriven od okupatora.', 'During the Second World War the manuscript was hidden from the occupiers. // Im Zweiten Weltkrieg wurde die Handschrift vor den Besatzern versteckt. // İkinci Dünya Savaşı sırasında el yazması işgalcilerden saklandı.', 'sakriven'),
    ],
    xa: 'r0 t1',
    x: [
      C('short_reading', 'Kada se čita hagada?', ['za vrijeme pashalne (pesah) večere', 'na Bajram', 'na Božić'], 0, { p: 'Hagada je tekst koji se čita za vrijeme pashalne večere, na praznik Pesah, kada se Jevreji sjećaju izlaska iz Egipta.' }),
      O('sentence_ordering', 'Put the journey of the Haggadah in order. // Ordne den Weg der Haggada. // Hagada’nın yolculuğunu sıralayın.', 'Rukopis nastaje u Španiji u 14. stoljeću. || Nakon protjerivanja 1492. putuje sa sefardskim porodicama. || Zemaljski muzej ga otkupljuje 1894. godine. || U Drugom svjetskom ratu je sakriven od okupatora.'),
      C('true_false', 'The Haggadah is kept today in the National Museum of BiH. // Die Haggada befindet sich heute im Landesmuseum. // Hagada bugün BiH Ulusal Müzesi’nde korunuyor.', ['true // richtig // doğru', 'false // falsch // yanlış'], 0),
    ],
  },
  6: {
    i: 'Neighbours celebrate together: Bajram, Božić, Uskrs. The families are invented. // Nachbarn feiern zusammen. Die Familien sind erfunden. // Komşular birlikte kutluyor. Aileler uydurmadır.',
    r: 'bajram bozic uskrs komsiluk cestitati baklava bajram-serif-mubarek-olsun sretan-bozic cestitka',
    v: [
      v('Hristos se rodi', 'phrase', 'Christ is born (Orthodox Christmas greeting) // Christus ist geboren (orthodoxer Gruß) // Mesih doğdu (Ortodoks Noel selamı)', { n: 'Answer: Vaistinu se rodi. // Antwort: Vaistinu se rodi. // Cevap: Vaistinu se rodi.' }),
    ],
    d: dl('Zajedno slavimo // Wir feiern zusammen // Birlikte kutluyoruz', 'Two neighbours, Fatima and Ljubica, meet on the stairs before Bajram (invented scene). // Zwei Nachbarinnen treffen sich vor Bajram im Treppenhaus (erfunden). // İki komşu, Fatima ve Ljubica, Bayram’dan önce merdivende karşılaşıyor (uydurma).', [
      ['Ljubica', 'Fatima, miriše cijeli haustor! Šta to spremaš?', 'Fatima, the whole stairwell smells! What are you making? // Fatima, das ganze Treppenhaus duftet! Was machst du? // Fatima, bütün apartman kokuyor! Ne hazırlıyorsun?'],
      ['Fatima', 'Baklavu, sutra je Bajram. Prva tepsija je za vas, kao i uvijek – nemoj ni pokušavati odbiti.', 'Baklava, tomorrow is Bajram. The first tray is for you, as always – don’t even try to say no. // Baklava, morgen ist Bajram. Das erste Blech ist für euch, wie immer – versuch gar nicht abzulehnen. // Baklava, yarın Bayram. İlk tepsi her zamanki gibi sizin – reddetmeye kalkma bile.'],
      ['Ljubica', 'Ne bih se usudila! Onda vam ja za Božić opet donosim česnicu, pa smo kvit.', 'I wouldn’t dare! Then I’ll bring you česnica bread again for Christmas, and we’re even. // Würde ich nie wagen! Dann bringe ich euch zu Weihnachten wieder Česnica, und wir sind quitt. // Asla! O zaman ben de Noel’de yine size česnica getiririm, ödeşiriz.'],
      ['Fatima', 'Pa to je kod nas tako već trideset godina. Djeca su odrasla misleći da se svi praznici slave dvaput.', 'Well, it’s been like that with us for thirty years. The kids grew up thinking every holiday is celebrated twice. // Bei uns ist das seit dreißig Jahren so. Die Kinder dachten, man feiert jedes Fest zweimal. // Bizde otuz yıldır böyle. Çocuklar her bayramın iki kez kutlandığını sanarak büyüdü.'],
      ['Ljubica', 'I nisu pogriješili! Bajram šerif mubarek olsun, komšinice, unaprijed.', 'And they weren’t wrong! Blessed Bajram, neighbour, in advance. // Und sie lagen nicht falsch! Gesegneten Bajram im Voraus, Nachbarin. // Yanılmamışlar da! Bayramın şimdiden mübarek olsun komşucuğum.'],
      ['Fatima', 'Allah razi olsun. Hajde sutra na kafu, poslije podne, kad se vratimo od rodbine.', 'Thank you (God bless you). Come for coffee tomorrow afternoon, when we’re back from the relatives. // Danke (Gott vergelte es). Komm morgen nachmittag auf einen Kaffee, wenn wir von der Verwandtschaft zurück sind. // Allah razı olsun. Yarın öğleden sonra akrabalardan dönünce kahveye gel.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What do the neighbours exchange? // Was tauschen die Nachbarinnen aus? // Komşular ne alışverişi yapıyor?', ['holiday food for each other’s holidays // Festessen zu den jeweiligen Festen // birbirlerinin bayramlarında bayram yemekleri', 'money // Geld // para', 'books // Bücher // kitaplar'], 0),
      C('appropriate_response', 'A colleague says “Bajram šerif mubarek olsun!” to a Muslim friend. What does the friend answer? // Was antwortet der Freund? // Arkadaş ne cevap verir?', ['Allah razi olsun!', 'Vaistinu se rodi!', 'Sretan put!'], 0),
      C('appropriate_response', 'An Orthodox neighbour greets you with “Hristos se rodi!” on 7 January. A traditional answer is: // Eine traditionelle Antwort ist: // Geleneksel cevap:', ['Vaistinu se rodi!', 'Allah razi olsun!', 'Dobar tek!'], 0),
      R('roleplay', 'Greet a neighbour of another faith before his/her holiday and accept or return an invitation. // Gratuliere einem Nachbarn anderen Glaubens zum Fest. // Başka bir inançtan bir komşuyu bayramı öncesi tebrik edin.', [
        ['Komšija', 'Dobro jutro! Sutra nam je Uskrs, pa smo ofarbali jaja. Evo, ovo je za tvoju djecu.', 'Good morning! Tomorrow is our Easter, so we’ve dyed eggs. Here, these are for your kids. // Guten Morgen! Morgen ist bei uns Ostern, wir haben Eier gefärbt. Hier, die sind für deine Kinder. // Günaydın! Yarın bizim Paskalya, yumurta boyadık. Al, bunlar çocukların için.'],
        ['Ti', '…', true],
        ['Komšija', 'Ma nema na čemu. Svratite sutra poslije ručka, ako ste slobodni.', 'Don’t mention it. Drop by tomorrow after lunch if you’re free. // Gern geschehen. Kommt morgen nach dem Mittagessen vorbei, wenn ihr Zeit habt. // Ne demek. Boşsanız yarın öğle yemeğinden sonra uğrayın.'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Describing customs with se: posti se, slavi se, ide se u goste. // Bräuche mit se beschreiben. // Gelenekleri se ile anlatmak.',
    r: 'post postiti iftar sehur cesnica',
    v: [
      v('ide se u goste', 'phrase', 'people go visiting // man geht zu Besuch // misafirliğe gidilir'),
      vb('farbati', 'farbam,farbaju,farbao', 'to dye|to paint // färben // boyamak', { n: 'Easter eggs: farbati jaja. // Ostereier färben. // Paskalya yumurtası boyamak.' }),
    ],
    s: [
      s('Za vrijeme ramazana posti se od zore do zalaska sunca, a prije zore jede se sehur.', 'During Ramadan people fast from dawn to sunset, and before dawn sehur is eaten. // Im Ramadan wird von der Morgendämmerung bis Sonnenuntergang gefastet; vor der Dämmerung isst man Sehur. // Ramazanda şafaktan gün batımına kadar oruç tutulur, şafaktan önce sahur yenir.', 'posti se'),
      s('Na Božić se lomi česnica, a onaj ko nađe novčić, ima sreće cijele godine.', 'At Christmas the česnica is broken, and whoever finds the coin is lucky all year. // An Weihnachten wird die Česnica gebrochen; wer die Münze findet, hat das ganze Jahr Glück. // Noel’de česnica bölünür, bozuk parayı bulan bütün yıl şanslı olur.', 'lomi'),
      s('Za Uskrs se farbaju jaja i ide se u goste rodbini.', 'At Easter eggs are dyed and people go to visit relatives. // Zu Ostern werden Eier gefärbt und man besucht Verwandte. // Paskalya’da yumurtalar boyanır ve akrabalara misafirliğe gidilir.', 'farbaju'),
    ],
    g: gn('bs-g-impersonal-se', 'Customs are usually described impersonally, without saying who exactly does something: verb + se in the 3rd person (posti se, slavi se, ide se u goste), or se-passive with a subject (jaja se farbaju, česnica se lomi). This sounds general and neutral: it describes what is done in a community without judging. Compare: Mi postimo (personal) – Posti se (general). // Bräuche unpersönlich: Verb + se (posti se, ide se u goste) oder se-Passiv (jaja se farbaju). Allgemein und neutral. // Gelenekler kişisiz anlatılır: fiil + se (posti se, ide se u goste) ya da se-edilgeni (jaja se farbaju). Genel ve tarafsız.',
      [['Na Bajram se rano ustaje, oblači se nešto novo i obilaze se rodbina i komšije.', 'On Bajram people get up early, put on something new and visit relatives and neighbours. // An Bajram steht man früh auf, zieht etwas Neues an und besucht Verwandte und Nachbarn. // Bayramda erken kalkılır, yeni bir şey giyilir, akrabalar ve komşular ziyaret edilir.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Impersonal: “Ljudi na Bajram obilaze komšije.” → Na Bajram se … // Unpersönlich: // Kişisiz:', 'Na Bajram se obilaze komšije.'),
      Z('affix_exercise', 'Za Uskrs se farba___ jaja. :: ju,mo,te', ['ju'], 'At Easter eggs are dyed. // Zu Ostern werden Eier gefärbt. // Paskalya’da yumurtalar boyanır.'),
      C('correct_sentence_selection', 'Which sentence describes a custom neutrally and impersonally? // Welcher Satz beschreibt einen Brauch neutral und unpersönlich? // Hangi cümle bir geleneği tarafsız ve kişisiz anlatıyor?', ['Na Božić se lomi česnica.', 'Oni na Božić moraju lomiti česnicu.', 'Svi glupo lome česnicu.'], 0),
      W('description', 'Describe a holiday from your culture or religion (or a secular holiday) in 70–90 words, using impersonal se-forms. // Beschreib ein Fest aus deiner Kultur (70–90 Wörter) mit se-Formen. // Kültürünüzden bir bayramı se biçimleriyle anlatın (70–90 kelime).', 70, 90, 'U Turskoj se Nova godina ne slavi vjerski, ali je vrlo popularna. Uveče se okuplja porodica, sprema se bogata večera, a često se igraju društvene igre. U ponoć se gleda vatromet na televiziji ili uživo, a djeci se ponekad daju mali pokloni. U velikim gradovima ide se u restorane ili na koncerte. Prvi januara se dugo spava, a poslije podne ide se u goste baki i djedu.', ck2('Uses at least four impersonal se-forms. // Mindestens vier se-Formen. // En az dört kişisiz se biçimi.', 'len'), { rubric: ['task', 'grammar', 'vocabulary'] }),
    ],
  },
  8: {
    i: 'Write an essay on tolerance. // Schreib einen Essay über Toleranz. // Hoşgörü üzerine bir deneme yazın.',
    v: [
      n('prihvatanje', 'n', null, 'acceptance // die Akzeptanz // kabul'),
      v('podnositi', 'verb', 'to tolerate|to put up with // ertragen|dulden // katlanmak', { f: { '1sg': 'podnosim', '3pl': 'podnose' } }),
      n('raznolikost', 'f', null, 'diversity // die Vielfalt // çeşitlilik'),
    ],
    s: [
      s('Tolerancija nije samo podnositi druge, nego i prihvatiti raznolikost kao bogatstvo.', 'Tolerance is not just putting up with others, but also accepting diversity as a richness. // Toleranz heißt nicht nur, andere zu ertragen, sondern Vielfalt als Reichtum anzunehmen. // Hoşgörü sadece başkalarına katlanmak değil, çeşitliliği bir zenginlik olarak kabul etmektir.', 'raznolikost'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write an essay (200–240 words): “Is tolerance enough, or do we need more than tolerance?” Define the term, give two perspectives, an example (real or clearly invented), and your conclusion. Use contrast connectors (dok, dočim, za razliku od). // Schreib einen Essay (200–240 Wörter): „Reicht Toleranz?“ // Bir deneme yazın (200–240 kelime): “Hoşgörü yeterli mi?”', 200, 240,
        'Da li je tolerancija dovoljna?\n\nRiječ „tolerancija“ dolazi od latinskog glagola koji znači „podnositi“. Već u tom porijeklu krije se problem: ako nekoga samo podnosim, to ne znači da ga poštujem.\n\nS jedne strane, tolerancija je važan prvi korak. U društvu u kojem žive ljudi različitih vjera, nacija i uvjerenja, minimum je da jedni drugima ne zabranjuju da žive kako žele. Dok netolerancija vodi u sukob, tolerancija omogućava barem miran život jednih pored drugih.\n\nS druge strane, mnogi smatraju da „jedni pored drugih“ nije isto što i „jedni s drugima“. Za razliku od tolerancije, prihvatanje znači da se interesujemo za drugoga, da ga upoznajemo i da raznolikost vidimo kao bogatstvo. Primjer za to su komšije koje jedne drugima nose kolače za svoje praznike (izmišljen, ali tipičan primjer): one ne samo da podnose razlike, nego ih slave.\n\nPo mom mišljenju, tolerancija je neophodna, ali nije dovoljna. Ona je pravilo koje nas štiti od najgoreg, dočim je prihvatanje odnos koji nas čini boljima. Zato bi škole, mediji i vjerske zajednice trebali učiti ne samo kako da se podnosimo, nego kako da se upoznamo.',
        ck2('struct', 'both', 'Uses at least two contrast connectors (dok, dočim, za razliku od). // Mindestens zwei Kontrastkonnektoren. // En az iki karşıtlık bağlacı.', 'len'), { rubric: ['task', 'structure', 'coherence', 'vocabulary', 'grammar'] }),
      C('vocabulary_in_context', 'Latinski korijen riječi „tolerancija“ znači „___“.', ['podnositi', 'voljeti', 'zaboraviti'], 0),
    ],
  },
  9: {
    i: 'Discuss coexistence today. // Diskutiere über das Zusammenleben heute. // Bugün bir arada yaşamayı tartışın.',
    v: [
      v('iz mog iskustva', 'phrase', 'from my experience // aus meiner Erfahrung // tecrübelerime göre'),
      v('rekao bih da', 'phrase', 'I would say that // ich würde sagen, dass // … diyebilirim', { id: 'rekao-bih-da-b2' }),
    ],
    s: [
      s('Iz mog iskustva, najviše predrasuda imaju oni koji nikad nisu upoznali drugačije ljude.', 'From my experience, those who have never met different people have the most prejudices. // Aus meiner Erfahrung haben die die meisten Vorurteile, die nie andere Menschen kennengelernt haben. // Tecrübelerime göre en çok önyargıya sahip olanlar farklı insanlarla hiç tanışmamış olanlardır.', 'Iz mog iskustva'),
    ],
    xa: 'r0 t0',
    x: [
      R('free_conversation', 'Discuss with a friend: what helps coexistence in a diverse city or country today? Give examples from your experience (real or marked as invented). // Diskutiere: Was hilft dem Zusammenleben heute? // Tartışın: bugün çeşitli bir şehirde ya da ülkede bir arada yaşamaya ne yardımcı olur?', [
        ['Lejla', 'Misliš li da je suživot danas lakši ili teži nego prije?', 'Do you think coexistence is easier or harder today than before? // Glaubst du, Zusammenleben ist heute leichter oder schwerer als früher? // Sence bir arada yaşamak bugün eskisinden daha mı kolay, daha mı zor?'],
        ['Ti', '…', true],
        ['Lejla', 'A šta bi, po tebi, najviše pomoglo – škole, mediji, sport?', 'And what, in your opinion, would help most – schools, media, sport? // Und was würde deiner Meinung nach am meisten helfen – Schulen, Medien, Sport? // Peki sence en çok ne yardımcı olur – okullar, medya, spor?'],
        ['Ti', '…', true],
        ['Lejla', 'Imaš li neki lični primjer?', 'Do you have a personal example? // Hast du ein persönliches Beispiel? // Kişisel bir örneğin var mı?'],
        ['Ti', '…', true],
      ]),
      P('answer_spoken_question', { q: 'Šta je za Vas suživot? Odgovorite u 4–6 rečenica.', m: 'Za mene suživot znači da ljudi različitih vjera i uvjerenja ne žive samo jedni pored drugih, nego jedni s drugima. Iz mog iskustva, to se najbolje vidi u malim stvarima – kad komšije čuvaju djecu jedni drugima ili si čestitaju praznike. Rekao bih da su škole najvažnije, jer tamo djeca uče da razlika nije prijetnja. Naravno, nije uvijek lako, ali mislim da je vrijedno truda.' }, { rubric: ['task', 'coherence', 'vocabulary'] }),
    ],
  },
  10: {
    i: 'Review: religion and coexistence vocabulary, contrast connectors, impersonal se. // Wiederholung: Wortschatz, Kontrastkonnektoren, unpersönliches se. // Tekrar: kelimeler, karşıtlık bağlaçları, kişisiz se.',
    r: '*', xm: 6,
    s: [
      s('Dok se kod nekih Božić slavi u decembru, kod drugih se slavi u januaru.', 'While some celebrate Christmas in December, others celebrate it in January. // Während bei manchen Weihnachten im Dezember gefeiert wird, feiern es andere im Januar. // Kimilerinde Noel aralıkta kutlanırken kimilerinde ocakta kutlanıyor.', 'Dok se'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Sarajevo zovu „malim Jerusalemom“ zbog blizine ___ različitih zajednica.', ['bogomolja', 'predrasuda', 'čestitki'], 0),
      Z('fill_blank', 'Za vrijeme ramazana ___ se od zore do zalaska sunca. :: posti,slavi,farba', ['posti'], 'During Ramadan people fast from dawn to sunset. // Im Ramadan wird von Morgengrauen bis Sonnenuntergang gefastet. // Ramazanda şafaktan gün batımına kadar oruç tutulur.'),
      I('sentence_transformation', 'Use “dočim”: “Ja sam vjernik, a moj brat je ateista.” → // Mit „dočim“: // “dočim” ile:', 'Ja sam vjernik, dočim je moj brat ateista.'),
      C('listen_select', 'What is the event? // Was ist die Veranstaltung? // Etkinlik ne?', ['an open day at four places of worship // ein Tag der offenen Tür in vier Gotteshäusern // dört ibadethanede açık kapı günü', 'a football match // ein Fußballspiel // bir futbol maçı', 'a book fair // eine Buchmesse // bir kitap fuarı'], 0, { i: LISTEN, a: 'Ovo je izmišljena najava. U subotu su sve četiri bogomolje u centru grada otvorene za posjetioce od deset do četrnaest sati. Vodiči će objasniti historiju zgrada i odgovarati na pitanja. Ulaz je slobodan.' }),
      W('short_message', 'Write a holiday greeting message (40–60 words) to a colleague of a different faith or tradition. // Schreib einen Festgruß (40–60 Wörter) an einen Kollegen anderen Glaubens. // Farklı inançtan bir iş arkadaşınıza bayram tebrik mesajı yazın (40–60 kelime).', 40, 60, 'Dragi Mirza, sretan ti Ramazanski bajram! Neka ti ovi dani budu puni mira, dobrog društva i, naravno, dobre baklave. Hvala ti još jednom što si me prošle sedmice pozvao na iftar – bilo mi je posebno lijepo upoznati tvoju porodicu. Vidimo se u ponedjeljak!', ck2('task', 'len'), { rubric: ['task', 'vocabulary', 'grammar'] }),
    ],
  },
};
