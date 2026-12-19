// B1 c21 Historija BiH – History of Bosnia and Herzegovina
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF, WHICH, FORM, LISTEN, ck } = require('./x');

module.exports = {
  1: {
    i: 'History words: century, kingdom, empire, ruler, monument … // Geschichtswortschatz: Jahrhundert, Königreich, Reich, Herrscher, Denkmal … // Tarih kelimeleri: yüzyıl, krallık, imparatorluk, hükümdar, anıt …',
    v: [
      n('vijek', 'm', 'vijekovi', 'century // das Jahrhundert // yüzyıl', { n: 'u 15. vijeku = in the 15th century. // im 15. Jh. // 15. yüzyılda.' }),
      n('kraljevstvo', 'n', 'kraljevstva', 'kingdom // das Königreich // krallık'),
      n('carstvo', 'n', 'carstva', 'empire // das Reich|Kaiserreich // imparatorluk'),
      n('vladar', 'm', 'vladari', 'ruler // der Herrscher // hükümdar'),
      vb('vladati', 'vladam,vladaju,vladao', 'to rule // herrschen // hüküm sürmek', { n: '+ instrumental: vladati zemljom. // + Instrumental. // + araç hâli.' }),
      n('srednji vijek', 'm', null, 'the Middle Ages // das Mittelalter // Orta Çağ'),
      n('spomenik', 'm', 'spomenici', 'monument // das Denkmal // anıt'),
      n('baština', 'f', null, 'heritage // das Erbe // miras'),
      n('okupacija', 'f', null, 'occupation (military) // die Besetzung // işgal'),
      n('period', 'm', 'periodi', 'period // die Periode|Zeit // dönem'),
    ],
    s: [
      s('U srednjem vijeku Bosna je bila kraljevstvo.', 'In the Middle Ages Bosnia was a kingdom. // Im Mittelalter war Bosnien ein Königreich. // Orta Çağ’da Bosna bir krallıktı.', 'kraljevstvo'),
      s('Osmansko carstvo je vladalo Bosnom više od četiri vijeka.', 'The Ottoman Empire ruled Bosnia for more than four centuries. // Das Osmanische Reich herrschte über vier Jahrhunderte über Bosnien. // Osmanlı İmparatorluğu Bosna’ya dört yüzyıldan fazla hükmetti.', 'vladalo Bosnom'),
      s('Austro-Ugarska je okupirala Bosnu i Hercegovinu 1878. godine.', 'Austria-Hungary occupied Bosnia and Herzegovina in 1878. // Österreich-Ungarn besetzte Bosnien und Herzegowina 1878. // Avusturya-Macaristan Bosna-Hersek’i 1878’de işgal etti.', 'okupirala'),
      s('Ovi spomenici su dio naše zajedničke baštine.', 'These monuments are part of our shared heritage. // Diese Denkmäler sind Teil unseres gemeinsamen Erbes. // Bu anıtlar ortak mirasımızın bir parçası.', 'baštine'),
    ],
    xa: 'o0 t3 d1',
    x: [
      M('word_matching', [['vijek', 'century // Jahrhundert // yüzyıl'], ['carstvo', 'empire // Reich // imparatorluk'], ['vladar', 'ruler // Herrscher // hükümdar'], ['baština', 'heritage // Erbe // miras']]),
      O('sentence_ordering', 'Put these periods in chronological order. // Bring die Perioden in die richtige Reihenfolge. // Bu dönemleri kronolojik sıraya koyun.', 'Srednjovjekovna bosanska država || Osmanski period || Austro-ugarski period || Jugoslavija || Nezavisna Bosna i Hercegovina'),
      C('case_selection', 'Stari most je izgrađen u 16. ___. // … // …', ['vijeku', 'vijek', 'vijeka'], 0, { i: FORM }),
    ],
  },
  2: {
    i: 'Medieval Bosnia: stećci, bans and kings. // Das mittelalterliche Bosnien: Stećci, Bane und Könige. // Orta Çağ Bosna’sı: stećci, banlar ve krallar.',
    v: [
      n('stećak', 'm', 'stećci', 'stećak (medieval tombstone) // der Stećak (mittelalterlicher Grabstein) // stećak (Orta Çağ mezar taşı)'),
      n('povelja', 'f', 'povelje', 'charter // die Urkunde // ferman|belge'),
      n('ban', 'm', 'banovi', 'ban (medieval ruler) // der Ban (Herrscher) // ban (Orta Çağ yöneticisi)'),
      n('nekropola', 'f', 'nekropole', 'necropolis|old cemetery // die Nekropole // nekropol'),
      vb('krunisati', 'krunišem,krunišu,krunisao', 'to crown // krönen // taç giydirmek'),
      n('natpis', 'm', 'natpisi', 'inscription // die Inschrift // yazıt'),
      v('sačuvan', 'adjective', 'preserved // erhalten // korunmuş'),
      v('uklesan', 'adjective', 'carved (in stone) // eingemeißelt // oyulmuş'),
    ],
    rd: rd('Stećci and kings // Stećci und Könige // Stećci ve krallar', 'academic',
      'Srednjovjekovna bosanska država razvila se u 12. vijeku. Jedan od najpoznatijih vladara tog vremena bio je ban Kulin. Njegova povelja iz 1189. godine, kojom je dubrovačkim trgovcima dozvolio slobodnu trgovinu u Bosni, smatra se jednim od najstarijih sačuvanih dokumenata pisanih narodnim jezikom na ovim prostorima. U narodu se i danas kaže „od Kulina bana“, kad se misli na davna, dobra vremena.\n\nNajmoćniji bosanski vladar bio je Tvrtko I Kotromanić. On je 1377. godine krunisan za kralja, i Bosna je postala kraljevstvo. Kraljevstvo je trajalo do 1463. godine, kad su ga osvojili Osmanlije.\n\nNajposebniji trag tog vremena su stećci – veliki kameni nadgrobni spomenici. Na mnogima su uklesani ukrasi: spirale, ljiljani, lovci, plesači, a na nekima i natpisi. Stećci se nalaze širom Bosne i Hercegovine, ali i u susjednim zemljama. Jedna od najpoznatijih nekropola je Radimlja kod Stoca. Godine 2016. stećci su upisani na UNESCO-ovu listu svjetske baštine.',
      'The medieval Bosnian state developed in the 12th century. One of the best-known rulers of that time was Ban Kulin. His charter of 1189, by which he allowed merchants from Dubrovnik to trade freely in Bosnia, is considered one of the oldest preserved documents written in the vernacular in this region. People still say “since Ban Kulin’s time” today when they mean long-gone, good times.\n\nThe most powerful Bosnian ruler was Tvrtko I Kotromanić. In 1377 he was crowned king, and Bosnia became a kingdom. The kingdom lasted until 1463, when the Ottomans conquered it.\n\nThe most special trace of that time are the stećci – large stone tombstones. Many of them are carved with decorations: spirals, lilies, hunters, dancers, and some with inscriptions. Stećci are found all over Bosnia and Herzegovina, but also in neighbouring countries. One of the best-known necropolises is Radimlja near Stolac. In 2016 the stećci were inscribed on UNESCO’s World Heritage List. // Der mittelalterliche bosnische Staat entwickelte sich im 12. Jahrhundert. Einer der bekanntesten Herrscher dieser Zeit war Ban Kulin. Seine Urkunde von 1189, mit der er Kaufleuten aus Dubrovnik freien Handel in Bosnien erlaubte, gilt als eines der ältesten erhaltenen Dokumente in der Volkssprache in dieser Region. Man sagt bis heute „seit Ban Kulin“, wenn man längst vergangene, gute Zeiten meint.\n\nDer mächtigste bosnische Herrscher war Tvrtko I. Kotromanić. 1377 wurde er zum König gekrönt, und Bosnien wurde ein Königreich. Das Königreich bestand bis 1463, als die Osmanen es eroberten.\n\nDie besondere Spur dieser Zeit sind die Stećci – große steinerne Grabmäler. Viele tragen eingemeißelte Verzierungen: Spiralen, Lilien, Jäger, Tänzer, manche auch Inschriften. Stećci findet man in ganz Bosnien und Herzegowina, aber auch in Nachbarländern. Eine der bekanntesten Nekropolen ist Radimlja bei Stolac. 2016 wurden die Stećci in die UNESCO-Welterbeliste aufgenommen. // Orta Çağ Bosna devleti 12. yüzyılda gelişti. O dönemin en tanınmış yöneticilerinden biri Ban Kulin’di. Dubrovnik’li tüccarlara Bosna’da serbest ticaret izni verdiği 1189 tarihli fermanı, bu bölgede halk diliyle yazılmış, günümüze ulaşan en eski belgelerden biri sayılır. Halk bugün de uzak, güzel günleri kastederken “Ban Kulin’den beri” der.\n\nEn güçlü Bosna hükümdarı I. Tvrtko Kotromanić’ti. 1377’de kral olarak taç giydi ve Bosna bir krallık oldu. Krallık, Osmanlıların fethettiği 1463 yılına kadar sürdü.\n\nO dönemin en özel izi stećci’dir – büyük taş mezar anıtları. Birçoğunun üzerine süslemeler oyulmuştur: spiraller, zambaklar, avcılar, dansçılar, bazılarında da yazıtlar. Stećci bütün Bosna-Hersek’te, ayrıca komşu ülkelerde bulunur. En tanınmış nekropollerden biri Stolac yakınlarındaki Radimlja’dır. 2016’da stećci UNESCO Dünya Mirası Listesi’ne alındı.',
      [
        q('specific_information', 'What did Ban Kulin’s charter allow? // Was erlaubte Kulins Urkunde? // Ban Kulin’in fermanı neye izin veriyordu?', ['free trade for merchants from Dubrovnik // freien Handel für Kaufleute aus Dubrovnik // Dubrovnikli tüccarlara serbest ticaret', 'building a bridge // den Bau einer Brücke // köprü yapımı', 'a new religion // eine neue Religion // yeni bir din'], 0),
        q('specific_information', 'When did Bosnia become a kingdom? // Wann wurde Bosnien Königreich? // Bosna ne zaman krallık oldu?', ['1377 // 1377 // 1377', '1189 // 1189 // 1189', '1463 // 1463 // 1463'], 0),
        q('mc_comprehension', 'What are stećci? // Was sind Stećci? // Stećci nedir?', ['medieval stone tombstones // mittelalterliche Grabsteine // Orta Çağ taş mezar anıtları', 'old bridges // alte Brücken // eski köprüler', 'royal charters // königliche Urkunden // kraliyet fermanları'], 0),
        q('true_false', 'Stećci are only found in Bosnia and Herzegovina. // Stećci gibt es nur in BiH. // Stećci sadece Bosna-Hersek’te bulunur.', TF, 1),
      ],
      [['razviti se', 'to develop // sich entwickeln // gelişmek'], ['sačuvan', 'preserved // erhalten // korunmuş'], ['narodni jezik', 'vernacular // Volkssprache // halk dili'], ['uklesan', 'carved (in stone) // eingemeißelt // oyulmuş'], ['ljiljan', 'lily // die Lilie // zambak'], ['natpis', 'inscription // die Inschrift // yazıt']]),
    x: [
      O('sentence_ordering', 'Put the events in order. // Bring die Ereignisse in Reihenfolge. // Olayları sıraya koyun.', 'Ban Kulin piše povelju Dubrovčanima. || Tvrtko I postaje kralj. || Osmanlije osvajaju Bosnu. || Stećci ulaze na listu UNESCO-a.'),
      C('vocabulary_in_context', 'Radimlja je poznata ___ sa stećcima. // … // …', ['nekropola', 'povelja', 'kruna'], 0),
    ],
  },
  3: {
    i: 'He came and saw: recognising the aorist. // Er kam und sah: den Aorist erkennen. // Geldi ve gördü: aoristi tanımak.',
    v: [
      v('reče', 'verb', 'he/she said (aorist of reći) // er/sie sagte (Aorist) // dedi (aorist)', { id: 'rece-aorist' }),
      v('dođe', 'verb', 'he/she came (aorist of doći) // er/sie kam (Aorist) // geldi (aorist)', { id: 'dodje-aorist', n: 'Also present: (da) dođe. Context decides. // Auch Präsens. // Şimdiki zaman da olabilir.' }),
      v('odoh', 'verb', 'I’m off|I went (aorist of otići) // ich gehe jetzt|ging (Aorist) // gittim|ben kaçtım (aorist)', { reg: 'colloquial' }),
    ],
    s: [
      s('Kralj dođe u grad i reče: „Ovdje ćemo graditi.“', 'The king came to the town and said: “Here we will build.” // Der König kam in die Stadt und sprach: „Hier werden wir bauen.“ // Kral şehre geldi ve dedi ki: “Burada inşa edeceğiz.”', 'dođe'),
      s('Ustadoše rano i krenuše prema Mostaru.', 'They got up early and set off towards Mostar. // Sie standen früh auf und brachen nach Mostar auf. // Erkenden kalkıp Mostar’a doğru yola çıktılar.', 'Ustadoše'),
      s('Odoh ja, kasno je!', 'I’m off, it’s late! // Ich bin weg, es ist spät! // Ben kaçtım, geç oldu!', 'Odoh', { reg: 'colloquial' }),
      s('Vidjesmo stari grad i vratismo se kući.', 'We saw the old town and returned home. // Wir sahen die Altstadt und kehrten heim. // Eski şehri gördük ve eve döndük.', 'Vidjesmo'),
    ],
    g: gn('bs-g-aorist-recognition', 'The aorist (mostly perfective verbs) appears in literature, history, songs and lively speech: rekoh, reče, rekosmo, rekoste, rekoše; dođoh, dođe, dođoše. Typical endings: -h, -smo, -ste, -še. Translate it as a simple past. In speech: Odoh! (I’m off). // Der Aorist erscheint in Literatur, Geschichte, Liedern und lebhafter Rede. Endungen: -h, -smo, -ste, -še. Übersetzen als Präteritum. // Aorist edebiyatta, tarihte, şarkılarda ve canlı konuşmada görülür. Ekler: -h, -smo, -ste, -še. Di’li geçmiş olarak çevrilir.',
      [['Graditelj pogleda most i reče: „Gotovo je.“', 'The builder looked at the bridge and said: “It’s done.” // Der Baumeister sah die Brücke an und sagte: „Es ist vollbracht.“ // Usta köprüye baktı ve “Bitti,” dedi.']]),
    xa: 'o1 t0',
    x: [
      M('word_matching', [['rekoše', 'rekli su'], ['dođosmo', 'došli smo'], ['vidjeh', 'vidio sam|vidjela sam'], ['ode', 'otišao je|otišla je']], { i: 'Match aorist and perfekat. // Ordne Aorist und Perfekt zu. // Aorist ile perfekatı eşleştirin.' }),
      I('sentence_transformation', 'Rewrite in the perfekat: “Sultan osvoji grad i ostavi vojsku.” → // Ins Perfekt: // Perfekata çevirin:', 'Sultan je osvojio grad i ostavio vojsku.'),
      C('tense_selection', '„Pade snijeg!“ (said looking out of the window) means … // … bedeutet … // … anlamı …', ['Snow has (just) fallen! // Es hat (gerade) geschneit! // Kar yağdı!', 'Snow will fall. // Es wird schneien. // Kar yağacak.', 'Snow used to fall. // Früher schneite es. // Eskiden kar yağardı.'], 0),
      C('correct_sentence_selection', 'Which sentence contains an aorist? // Welcher Satz enthält einen Aorist? // Hangi cümlede aorist var?', ['Ustade i ode bez riječi.', 'Ustao je i otišao bez riječi.', 'Ustat će i otići bez riječi.'], 0),
    ],
  },
  4: {
    i: 'The Ottoman period: towns, bridges and endowments. // Die osmanische Zeit: Städte, Brücken und Stiftungen. // Osmanlı dönemi: şehirler, köprüler ve vakıflar.',
    v: [
      n('vakuf', 'm', 'vakufi', 'waqf|religious endowment // die fromme Stiftung (Waqf) // vakıf'),
      n('zadužbina', 'f', 'zadužbine', 'endowment|foundation (building) // die Stiftung // vakıf eseri'),
      n('han', 'm', 'hanovi', 'inn|caravanserai // die Karawanserei|Herberge // han'),
      n('bezistan', 'm', 'bezistani', 'covered market // die Markthalle (Bezistan) // bedesten'),
      n('česma', 'f', 'česme', 'public fountain // öffentlicher Brunnen // çeşme'),
      v('anektirati', 'verb', 'to annex // annektieren // ilhak etmek'),
      v('nastati', 'verb', 'to come into being // entstehen // ortaya çıkmak'),
    ],
    rd: rd('The Ottoman period // Die osmanische Zeit // Osmanlı dönemi', 'academic',
      'Nakon što su Osmanlije 1463. godine osvojile Bosansko kraljevstvo, za Bosnu je počeo period koji će trajati više od četiri stotine godina. U to vrijeme nastali su ili se razvili mnogi gradovi koje danas poznajemo: Sarajevo, Mostar, Travnik, Banja Luka.\n\nVažnu ulogu u razvoju gradova imali su vakufi – zadužbine bogatih ljudi koji su svoj novac ostavljali za opće dobro. Od njih su građene džamije, škole, hanovi za putnike, javna kupatila, česme i mostovi. Najpoznatiji primjer u Sarajevu je Gazi Husrev-beg, koji je u 16. vijeku dao izgraditi džamiju, medresu, bezistan i druge objekte u Baščaršiji. Mnogi od njih se koriste i danas.\n\nIz tog perioda potiču i mnoge riječi turskog porijekla koje su ušle u bosanski jezik: čaršija, avlija, ćuprija, česma, komšija.\n\nOsmanski period završio je 1878. godine, kad je Berlinski kongres dao Austro-Ugarskoj pravo da okupira Bosnu i Hercegovinu. Austro-Ugarska ju je anektirala 1908. godine.',
      'After the Ottomans conquered the Bosnian Kingdom in 1463, a period began for Bosnia that would last more than four hundred years. During this time many of the towns we know today were founded or developed: Sarajevo, Mostar, Travnik, Banja Luka.\n\nAn important role in the development of the towns was played by the waqfs – endowments of wealthy people who left their money for the common good. From them, mosques, schools, inns for travellers, public baths, fountains and bridges were built. The best-known example in Sarajevo is Gazi Husrev-beg, who in the 16th century had a mosque, a medresa, a covered market and other buildings constructed in Baščaršija. Many of them are still in use today.\n\nMany words of Turkish origin that entered the Bosnian language also come from this period: čaršija, avlija, ćuprija, česma, komšija.\n\nThe Ottoman period ended in 1878, when the Congress of Berlin gave Austria-Hungary the right to occupy Bosnia and Herzegovina. Austria-Hungary annexed it in 1908. // Nachdem die Osmanen 1463 das Bosnische Königreich erobert hatten, begann für Bosnien eine Zeit, die über vierhundert Jahre dauern sollte. In dieser Zeit entstanden oder entwickelten sich viele Städte, die wir heute kennen: Sarajevo, Mostar, Travnik, Banja Luka.\n\nEine wichtige Rolle für die Entwicklung der Städte spielten die Waqfs – Stiftungen wohlhabender Menschen, die ihr Geld dem Gemeinwohl hinterließen. Mit ihnen wurden Moscheen, Schulen, Herbergen für Reisende, öffentliche Bäder, Brunnen und Brücken gebaut. Das bekannteste Beispiel in Sarajevo ist Gazi Husrev-beg, der im 16. Jahrhundert in der Baščaršija eine Moschee, eine Medresse, eine Markthalle und andere Bauten errichten ließ. Viele davon werden noch heute genutzt.\n\nAus dieser Zeit stammen auch viele Wörter türkischer Herkunft im Bosnischen: čaršija, avlija, ćuprija, česma, komšija.\n\nDie osmanische Zeit endete 1878, als der Berliner Kongress Österreich-Ungarn das Recht gab, Bosnien und Herzegowina zu besetzen. Österreich-Ungarn annektierte es 1908. // Osmanlılar 1463’te Bosna Krallığı’nı fethettikten sonra Bosna için dört yüz yıldan fazla sürecek bir dönem başladı. Bu dönemde bugün bildiğimiz birçok şehir kuruldu ya da gelişti: Saraybosna, Mostar, Travnik, Banja Luka.\n\nŞehirlerin gelişiminde önemli bir rolü vakıflar oynadı – paralarını kamu yararına bırakan varlıklı insanların vakıfları. Bunlarla camiler, okullar, yolcular için hanlar, hamamlar, çeşmeler ve köprüler yapıldı. Saraybosna’daki en tanınmış örnek, 16. yüzyılda Başçarşı’da bir cami, medrese, bedesten ve başka yapılar inşa ettiren Gazi Hüsrev Bey’dir. Bunların birçoğu bugün hâlâ kullanılıyor.\n\nBoşnakçaya giren Türkçe kökenli birçok kelime de bu döneme dayanır: čaršija, avlija, ćuprija, česma, komšija.\n\nOsmanlı dönemi, Berlin Kongresi’nin Avusturya-Macaristan’a Bosna-Hersek’i işgal etme hakkı tanıdığı 1878’de sona erdi. Avusturya-Macaristan onu 1908’de ilhak etti.',
      [
        q('main_idea', 'What is the text mainly about? // Worum geht es hauptsächlich? // Metin esas olarak ne hakkında?', ['how the Ottoman period shaped Bosnian towns // wie die osmanische Zeit bosnische Städte prägte // Osmanlı döneminin Bosna şehirlerini nasıl şekillendirdiği', 'the medieval kings // die mittelalterlichen Könige // Orta Çağ kralları', 'modern tourism // moderner Tourismus // modern turizm'], 0),
        q('specific_information', 'What were waqfs used for? // Wofür wurden Waqfs genutzt? // Vakıflar ne için kullanıldı?', ['building mosques, schools, inns, baths, bridges // Bau von Moscheen, Schulen, Herbergen, Bädern, Brücken // cami, okul, han, hamam, köprü yapımı', 'paying soldiers // Soldaten bezahlen // asker maaşı', 'trade with Dubrovnik // Handel mit Dubrovnik // Dubrovnik’le ticaret'], 0),
        q('true_false', 'The Ottoman period ended in 1908. // Die osmanische Zeit endete 1908. // Osmanlı dönemi 1908’de bitti.', TF, 1),
      ],
      [['nastati', 'to come into being // entstehen // ortaya çıkmak'], ['opće dobro', 'common good // Gemeinwohl // kamu yararı'], ['česma', 'public fountain // öffentlicher Brunnen // çeşme'], ['poticati (iz)', 'to originate (from) // stammen (aus) // -den gelmek'], ['anektirati', 'to annex // annektieren // ilhak etmek']]),
    x: [
      I('complete_sentence', 'Complete from the text: “Nakon što ___ Osmanlije 1463. godine osvojile Bosansko kraljevstvo …” // Ergänze aus dem Text: // Metinden tamamlayın:', 'su'),
      K('word_categorization', [['buildings from waqfs // Stiftungsbauten // vakıf yapıları', ['džamija', 'han', 'česma', 'most']], ['medieval Bosnia // mittelalterliches Bosnien // Orta Çağ Bosna’sı', ['stećak', 'povelja', 'ban']]]),
    ],
  },
  5: {
    i: 'Listen to a museum guide (fictional guide, real museum). // Hör eine Museumsführung (fiktive Führerin, echtes Museum). // Bir müze rehberini dinleyin (kurgusal rehber, gerçek müze).',
    v: [
      n('eksponat', 'm', 'eksponati', 'exhibit // das Exponat // sergilenen eser'),
      n('rukopis', 'm', 'rukopisi', 'manuscript|handwriting // die Handschrift // el yazması|el yazısı', { id: 'rukopis-b1' }),
      v('izložen', 'adjective', 'exhibited|on display // ausgestellt // sergilenmiş', { f: { f: 'izložena', n: 'izloženo' } }),
      v('fotografisanje zabranjeno', 'phrase', 'no photography // Fotografieren verboten // fotoğraf çekmek yasak'),
    ],
    s: [
      s('U ovoj sali su izloženi predmeti iz srednjeg vijeka.', 'Objects from the Middle Ages are on display in this hall. // In diesem Saal sind Gegenstände aus dem Mittelalter ausgestellt. // Bu salonda Orta Çağ’dan eşyalar sergileniyor.', 'izloženi'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What is special about the manuscript the guide shows? // Was ist an der Handschrift besonders? // Rehberin gösterdiği el yazmasının özelliği ne?', ['It is very old and was saved several times in history. // Sie ist sehr alt und wurde mehrmals in der Geschichte gerettet. // Çok eski ve tarihte birkaç kez kurtarılmış.', 'It was written last year. // Sie wurde letztes Jahr geschrieben. // Geçen yıl yazılmış.', 'It is a copy. // Es ist eine Kopie. // Bir kopya.'], 0, { i: LISTEN, a: 'Dobro došli u Zemaljski muzej Bosne i Hercegovine, koji je osnovan 1888. godine. Sada smo u sali u kojoj se čuva Sarajevska hagada, jevrejski rukopis iz srednjeg vijeka. Hagada je nastala u Španiji, a u Sarajevo je stigla mnogo kasnije. Tokom historije nekoliko puta je bila u opasnosti, ali su je ljudi uvijek iznova spašavali. Molim vas, fotografisanje je ovdje zabranjeno. (Vodičica je izmišljena.)' }),
      C('listen_select', 'When was the museum founded? // Wann wurde das Museum gegründet? // Müze ne zaman kuruldu?', ['1888 // 1888 // 1888', '1878 // 1878 // 1878', '1918 // 1918 // 1918'], 0, { i: LISTEN, a: 'Dobro došli u Zemaljski muzej Bosne i Hercegovine, koji je osnovan 1888. godine.' }),
      C('listen_select', 'Where was the Haggadah made? // Wo entstand die Haggada? // Hagada nerede yapıldı?', ['in Spain // in Spanien // İspanya’da', 'in Sarajevo // in Sarajevo // Saraybosna’da', 'in Istanbul // in Istanbul // İstanbul’da'], 0, { i: LISTEN, a: 'Hagada je nastala u Španiji, a u Sarajevo je stigla mnogo kasnije.' }),
      I('listen_type', 'Write what you hear. // Schreib, was du hörst. // Duyduğunuzu yazın.', 'Molim vas, fotografisanje je ovdje zabranjeno.', { a: 'Molim vas, fotografisanje je ovdje zabranjeno.' }),
    ],
  },
  6: {
    i: 'Stari most in Mostar: built, destroyed, rebuilt. // Die Alte Brücke in Mostar: gebaut, zerstört, wiederaufgebaut. // Mostar’daki Eski Köprü: yapıldı, yıkıldı, yeniden yapıldı.',
    v: [
      n('ćuprija', 'f', 'ćuprije', 'bridge (old, Turkish loan) // die Brücke (alt, Turzismus) // köprü (eski, Türkçe alıntı)'),
      v('srušen', 'adjective', 'destroyed|demolished // zerstört // yıkılmış', { f: { f: 'srušena', n: 'srušeno' } }),
      n('obnova', 'f', null, 'reconstruction|renewal // der Wiederaufbau // yeniden yapım'),
      n('skok s mosta', 'm', 'skokovi s mosta', 'bridge dive|jump from the bridge // der Brückensprung // köprüden atlayış'),
      n('simbol', 'm', 'simboli', 'symbol // das Symbol // simge'),
      n('kamenolom', 'm', 'kamenolomi', 'quarry // der Steinbruch // taş ocağı'),
      n('pomirenje', 'n', null, 'reconciliation // die Versöhnung // barışma'),
      v('spajati', 'verb', 'to connect // verbinden // birleştirmek'),
    ],
    rd: rd('The Old Bridge // Die Alte Brücke // Eski Köprü', 'culture',
      'Stari most u Mostaru izgrađen je 1566. godine, u vrijeme Osmanskog carstva. Graditelj je bio Mimar Hajrudin. Most ima jedan veliki kameni luk preko Neretve i dugo je bio jedan od najvećih takvih mostova na svijetu. Po mostarima – čuvarima mosta – dobio je ime i sam grad Mostar.\n\nViše od četiri stotine godina most je spajao dvije obale rijeke i ljude koji su na njima živjeli. A onda je, 9. novembra 1993. godine, za vrijeme rata, srušen. Mnogi ljudi i danas pamte taj dan kao jedan od najtužnijih u historiji grada.\n\nNakon rata počela je obnova. Kamen je vađen iz rijeke i iz istog kamenoloma kao nekad, a graditelji su koristili stare tehnike. Obnovljeni most svečano je otvoren 2004. godine, a sljedeće godine je područje Starog mosta upisano na UNESCO-ovu listu svjetske baštine.\n\nDanas je most simbol grada i pomirenja. Ljeti mladići skaču s mosta u hladnu Neretvu – tradicija koja je mnogo starija od same obnove. Prije nego što prvi put skoči, skakač mora dugo trenirati, jer je visina oko dvadeset metara.',
      'The Old Bridge in Mostar was built in 1566, at the time of the Ottoman Empire. The builder was Mimar Hayruddin. The bridge has one large stone arch over the Neretva and was for a long time one of the largest bridges of its kind in the world. The town of Mostar itself was named after the mostari – the bridge keepers.\n\nFor more than four hundred years the bridge connected the two banks of the river and the people who lived on them. And then, on 9 November 1993, during the war, it was destroyed. Many people still remember that day as one of the saddest in the town’s history.\n\nAfter the war the reconstruction began. Stone was taken from the river and from the same quarry as before, and the builders used old techniques. The rebuilt bridge was officially opened in 2004, and the following year the Old Bridge area was inscribed on UNESCO’s World Heritage List.\n\nToday the bridge is a symbol of the town and of reconciliation. In summer young men dive from the bridge into the cold Neretva – a tradition much older than the reconstruction itself. Before diving for the first time, a diver has to train for a long time, because the height is about twenty metres. // Die Alte Brücke in Mostar wurde 1566 erbaut, zur Zeit des Osmanischen Reiches. Baumeister war Mimar Hajrudin. Die Brücke hat einen großen Steinbogen über die Neretva und war lange eine der größten Brücken dieser Art der Welt. Nach den Mostari – den Brückenwächtern – erhielt die Stadt Mostar selbst ihren Namen.\n\nÜber vierhundert Jahre verband die Brücke die beiden Ufer und die Menschen, die dort lebten. Dann, am 9. November 1993, während des Krieges, wurde sie zerstört. Viele erinnern sich bis heute an diesen Tag als einen der traurigsten in der Geschichte der Stadt.\n\nNach dem Krieg begann der Wiederaufbau. Stein wurde aus dem Fluss und aus demselben Steinbruch wie früher geholt, und die Baumeister verwendeten alte Techniken. Die wiederaufgebaute Brücke wurde 2004 feierlich eröffnet, und im Jahr darauf wurde der Bereich der Alten Brücke in die UNESCO-Welterbeliste aufgenommen.\n\nHeute ist die Brücke ein Symbol der Stadt und der Versöhnung. Im Sommer springen junge Männer von der Brücke in die kalte Neretva – eine Tradition, die viel älter ist als der Wiederaufbau. Bevor ein Springer zum ersten Mal springt, muss er lange trainieren, denn die Höhe beträgt etwa zwanzig Meter. // Mostar’daki Eski Köprü 1566’da, Osmanlı İmparatorluğu döneminde yapıldı. Mimarı Mimar Hayreddin’di. Köprünün Neretva üzerinde tek büyük bir taş kemeri vardır ve uzun süre dünyanın bu türdeki en büyük köprülerinden biriydi. Mostar şehri de adını köprü bekçileri olan mostarlardan aldı.\n\nDört yüz yıldan fazla köprü nehrin iki kıyısını ve orada yaşayan insanları birbirine bağladı. Sonra 9 Kasım 1993’te, savaş sırasında yıkıldı. Birçok kişi o günü bugün hâlâ şehrin tarihindeki en hüzünlü günlerden biri olarak hatırlıyor.\n\nSavaştan sonra yeniden yapım başladı. Taşlar nehirden ve eskisiyle aynı taş ocağından çıkarıldı, ustalar eski teknikleri kullandı. Yeniden yapılan köprü 2004’te törenle açıldı, ertesi yıl da Eski Köprü bölgesi UNESCO Dünya Mirası Listesi’ne alındı.\n\nBugün köprü şehrin ve barışmanın simgesi. Yazın gençler köprüden soğuk Neretva’ya atlıyor – yeniden yapımdan çok daha eski bir gelenek. İlk kez atlamadan önce atlayıcının uzun süre antrenman yapması gerekir, çünkü yükseklik yaklaşık yirmi metredir.',
      [
        q('specific_information', 'When was the Old Bridge built? // Wann wurde die Alte Brücke gebaut? // Eski Köprü ne zaman yapıldı?', ['1566 // 1566 // 1566', '1463 // 1463 // 1463', '2004 // 2004 // 2004'], 0),
        q('mc_comprehension', 'How was the bridge rebuilt? // Wie wurde die Brücke wiederaufgebaut? // Köprü nasıl yeniden yapıldı?', ['with stone from the same quarry and old techniques // mit Stein aus demselben Steinbruch und alten Techniken // aynı taş ocağından taş ve eski tekniklerle', 'with concrete // mit Beton // betonla', 'as a modern steel bridge // als moderne Stahlbrücke // modern çelik köprü olarak'], 0),
        q('true_false', 'The town got its name from the bridge keepers. // Die Stadt erhielt ihren Namen von den Brückenwächtern. // Şehir adını köprü bekçilerinden aldı.', TF, 0),
        q('contextual_vocabulary', '“pomirenje” means … // „pomirenje“ bedeutet … // “pomirenje” …', ['reconciliation // Versöhnung // barışma', 'war // Krieg // savaş', 'tourism // Tourismus // turizm'], 0),
      ],
      [['luk', 'arch // der Bogen // kemer'], ['spajati', 'to connect // verbinden // birleştirmek'], ['kamenolom', 'quarry // der Steinbruch // taş ocağı'], ['vaditi', 'to take out|to extract // herausholen // çıkarmak'], ['pomirenje', 'reconciliation // die Versöhnung // barışma']]),
    x: [
      O('sentence_ordering', 'Put the history of the bridge in order. // Bring die Geschichte der Brücke in Reihenfolge. // Köprünün tarihini sıraya koyun.', 'Most je izgrađen. || Most je srušen u ratu. || Počela je obnova. || Obnovljeni most je otvoren. || Područje mosta je upisano na listu UNESCO-a.'),
      Z('fill_blank', 'Stari most je ___ 1993. godine, a ___ 2004. godine.', ['srušen', 'obnovljen|otvoren|ponovo otvoren'], 'The Old Bridge was destroyed in 1993 and rebuilt in 2004. // Die Alte Brücke wurde 1993 zerstört und 2004 wiederaufgebaut. // Eski Köprü 1993’te yıkıldı, 2004’te yeniden yapıldı.', { i: FORM }),
    ],
  },
  7: {
    i: 'Had already done: the pluperfect in historical narration. // Hatte schon getan: Plusquamperfekt beim Erzählen von Geschichte. // Zaten yapmıştı: tarih anlatımında pluskvamperfekt.',
    v: [
      v('već bio', 'phrase', 'had already (pluperfect helper) // war schon (Plusquamperfekt) // çoktan (… -mıştı)'),
      vb('sagraditi', 'sagradim,sagrade,sagradio', 'to build // erbauen // inşa etmek'),
      vb('nestati', 'nestanem,nestanu,nestao', 'to disappear // verschwinden // kaybolmak'),
    ],
    s: [
      s('Kad su stigli Austrijanci, grad je već bio sagrađen oko čaršije.', 'When the Austrians arrived, the town had already been built around the čaršija. // Als die Österreicher kamen, war die Stadt schon um die Čaršija gebaut. // Avusturyalılar geldiğinde şehir çoktan çarşının etrafında kurulmuştu.', 'već bio sagrađen'),
      s('Mnogi stari rukopisi bili su nestali prije nego što su ih naučnici pronašli.', 'Many old manuscripts had disappeared before scientists found them. // Viele alte Handschriften waren verschwunden, bevor Wissenschaftler sie fanden. // Birçok eski el yazması, bilim insanları onları bulmadan önce kaybolmuştu.', 'bili su nestali'),
      s('Kad sam prvi put došla u Mostar, most je već bio obnovljen.', 'When I first came to Mostar, the bridge had already been rebuilt. // Als ich zum ersten Mal nach Mostar kam, war die Brücke schon wiederaufgebaut. // Mostar’a ilk geldiğimde köprü çoktan yeniden yapılmıştı.', 'već bio obnovljen', { alt: ['Kad sam prvi put došao u Mostar, most je već bio obnovljen.'] }),
    ],
    g: gn('bs-g-pluperfect-intro', 'Pluperfect = perfekat of biti + l-participle: bio sam sagradio, bila je otišla, bili su nestali. It marks an action before another past action. In everyday speech the perfekat + već is more common: Most je već obnovljen. // Plusquamperfekt = Perfekt von biti + l-Partizip; Vorvergangenheit. Im Alltag eher Perfekt + već. // Pluskvamperfekt = biti’nin perfekatı + l-ortacı; geçmişin geçmişi. Günlük dilde daha çok perfekat + već.',
      [['Kralj je bio umro prije nego što je grad osvojen.', 'The king had died before the town was conquered. // Der König war gestorben, bevor die Stadt erobert wurde. // Kral, şehir fethedilmeden önce ölmüştü.']]),
    xa: 'o2 t0',
    x: [
      Z('verb_conjugation', 'Kad smo stigli u muzej, vodič je već ___ ___ (otići).', ['bio', 'otišao'], 'When we arrived at the museum, the guide had already left. // Als wir im Museum ankamen, war der Führer schon gegangen. // Müzeye vardığımızda rehber çoktan gitmişti.', { i: FORM }),
      C('correct_sentence_selection', WHICH, ['Kad je počeo rat, ona je već bila otišla.', 'Kad je počeo rat, ona je već bio otišla.', 'Kad je počeo rat, ona bila je već otišao.'], 0),
      I('sentence_transformation', 'Everyday style (perfekat + već): “Turisti su bili otišli prije kiše.” → // Alltagsstil: // Günlük üslup:', 'Turisti su već otišli prije kiše.|Turisti su otišli prije kiše.'),
    ],
  },
  8: {
    i: 'Write about a historical figure. // Schreib über eine historische Persönlichkeit. // Tarihî bir kişilik hakkında yazın.',
    v: [
      v('poznat po', 'phrase', 'known for // bekannt für // … ile tanınan', { n: '+ locative: poznat po povelji. // + Lokativ. // + bulunma hâli.' }),
      vb('ostaviti trag', 'ostavim trag,ostave trag,ostavio trag', 'to leave a mark // Spuren hinterlassen // iz bırakmak'),
    ],
    s: [
      s('Ban Kulin je poznat po povelji Dubrovčanima.', 'Ban Kulin is known for his charter to the people of Dubrovnik. // Ban Kulin ist für seine Urkunde an Dubrovnik bekannt. // Ban Kulin, Dubrovniklilara verdiği fermanla tanınır.', 'poznat po'),
    ],
    xa: 't0',
    x: [
      W('description', 'Write a short portrait (110–150 words) of a historical figure from BiH or from your own country. Who, when, what they did, why they are remembered. Use dates (u 14. vijeku, 1377. godine), passive participles and at least one pluperfect or aorist form you recognise. Only write facts you are sure of. // Schreib ein kurzes Porträt (110–150 Wörter) einer historischen Persönlichkeit. Nur sichere Fakten! // Tarihî bir kişiliğin kısa portresini yazın (110–150 kelime). Sadece emin olduğunuz bilgileri yazın.', 110, 150,
        'Tvrtko I Kotromanić bio je najmoćniji vladar srednjovjekovne Bosne. Na vlast je došao kao mladić, kao ban, u vrijeme kad je zemlja bila podijeljena i slaba. Postepeno je ojačao državu i proširio njene granice.\nGodine 1377. Tvrtko je krunisan za kralja, i Bosna je postala kraljevstvo. Prije toga bosanski vladari su nosili titulu bana. Pod njegovom vlašću Bosna je bila jedna od najjačih država na Balkanu.\nKraljevstvo je trajalo do 1463. godine, kad su ga osvojile Osmanlije. Ipak, Tvrtko je ostavio trag: i danas se smatra simbolom srednjovjekovne bosanske države, a ljiljan, znak njegove dinastije, i danas se vidi na mnogim mjestima.',
        ck('Who, when, what, why remembered. // Wer, wann, was, warum. // Kim, ne zaman, ne, neden hatırlanıyor.', 'Dates and centuries correct. // Daten richtig. // Tarihler doğru.', 'Only facts you are sure of. // Nur sichere Fakten. // Sadece emin olunan bilgiler.', 'len'), { rubric: ['task', 'coherence', 'grammar', 'vocabulary'] }),
    ],
  },
  9: {
    i: 'Present a monument to a group of tourists. // Stell einer Touristengruppe ein Denkmal vor. // Bir turist grubuna bir anıtı tanıtın.',
    v: [
      v('ispred vas je', 'phrase', 'in front of you is // vor Ihnen ist // önünüzde … var'),
      v('prema legendi', 'phrase', 'according to legend // der Legende nach // efsaneye göre'),
    ],
    s: [
      s('Ispred vas je Stari most, izgrađen 1566. godine.', 'In front of you is the Old Bridge, built in 1566. // Vor Ihnen ist die Alte Brücke, erbaut 1566. // Önünüzde 1566’da yapılan Eski Köprü var.', 'Ispred vas je'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Present a monument or historic building you know (1–2 minutes), as a tour guide: what it is, when it was built, what happened to it, why it is important. Mark legends as legends (prema legendi …). // Stell ein Denkmal vor (1–2 Minuten) wie ein Reiseführer. // Bir anıtı rehber gibi tanıtın (1–2 dakika).', m: 'Dobar dan i dobro došli! Ispred vas je Sebilj, drvena česma na Baščaršiji. Sebilj u ovom obliku nije iz osmanskog vremena, nego je postavljen kasnije, ali na mjestu gdje su ljudi stoljećima pili vodu. Danas je jedan od simbola Sarajeva. Prema legendi, ko popije vodu sa Sebilja, vratit će se u Sarajevo. Ja sam se vratio već deset puta! Sad možete napraviti slike, a za pet minuta idemo prema Gazi Husrev-begovoj džamiji.' }),
      P('answer_spoken_question', { q: 'Koji historijski period tvoje zemlje te najviše zanima i zašto?', m: 'Najviše me zanima srednji vijek, jer volim dvorce i stare legende.' }),
    ],
  },
  10: {
    i: 'Review: history vocabulary, aorist recognition, pluperfect. // Wiederholung: Geschichte, Aorist, Plusquamperfekt. // Tekrar: tarih kelimeleri, aorist, pluskvamperfekt.',
    r: '*', xm: 6,
    s: [
      s('Kad je most srušen, stari Mostarci rekoše: „Srušiše nam dušu.“', 'When the bridge was destroyed, the old people of Mostar said: “They have destroyed our soul.” // Als die Brücke zerstört wurde, sagten die alten Mostarer: „Sie haben unsere Seele zerstört.“ // Köprü yıkıldığında yaşlı Mostarlılar, “Ruhumuzu yıktılar,” dediler.', 'rekoše'),
    ],
    xa: 't0',
    x: [
      C('tense_selection', 'In “Kralj ustade i reče …”, ustade and reče are … // ustade und reče sind … // ustade ve reče …', ['aorist // Aorist // aorist', 'future // Futur // gelecek zaman', 'imperative // Imperativ // emir kipi'], 0),
      C('case_selection', 'Bosna je bila kraljevstvo u ___ vijeku. // … // …', ['srednjem', 'srednji', 'srednjeg'], 0, { i: FORM }),
      I('translate_sentence', 'Translate: “The bridge was built in the 16th century.” // Übersetze: „Die Brücke wurde im 16. Jahrhundert gebaut.“ // Çevirin: “Köprü 16. yüzyılda yapıldı.”', 'Most je izgrađen u 16. vijeku.|Most je sagrađen u 16. vijeku.|Most je izgrađen u šesnaestom vijeku.|Most je sagrađen u šesnaestom vijeku.'),
      C('listen_select', 'What did the tourist not know? // Was wusste der Tourist nicht? // Turist neyi bilmiyordu?', ['that the stećci are on the UNESCO list // dass die Stećci auf der UNESCO-Liste stehen // stećci’nin UNESCO listesinde olduğunu', 'where Mostar is // wo Mostar liegt // Mostar’ın nerede olduğunu', 'what a bridge is // was eine Brücke ist // köprünün ne olduğunu'], 0, { i: LISTEN, a: 'Nisam znao da su stećci na listi svjetske baštine! Mislio sam da su to samo stari kameni spomenici. Vodička nam je objasnila da su upisani 2016. godine, zajedno sa stećcima u susjednim zemljama.' }),
      R('interactive_conversation', 'A tourist asks you about Bosnian history in a café. Answer their questions simply and correctly. // Ein Tourist fragt dich im Café nach bosnischer Geschichte. // Bir kafede bir turist size Bosna tarihi hakkında soru soruyor.', [
        ['Turistkinja', 'Izvinite, je li Bosna nekad bila kraljevstvo?', 'Excuse me, was Bosnia once a kingdom? // Entschuldigung, war Bosnien einmal ein Königreich? // Affedersiniz, Bosna bir zamanlar krallık mıydı?'],
        ['Ti', '…', true],
        ['Turistkinja', 'Zanimljivo! A odakle toliko turskih riječi u jeziku?', 'Interesting! And where do so many Turkish words in the language come from? // Interessant! Und woher kommen so viele türkische Wörter? // İlginç! Peki dilde bu kadar çok Türkçe kelime nereden geliyor?'],
        ['Ti', '…', true],
        ['Turistkinja', 'Hvala vam! Šta mi preporučujete da pogledam?', 'Thank you! What do you recommend I see? // Danke! Was empfehlen Sie mir anzuschauen? // Teşekkürler! Neyi görmemi önerirsiniz?'],
        ['Ti', '…', true],
      ]),
    ],
  },
};
