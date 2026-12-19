// B1 c15 Kultura i zabava – Free time and culture
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF, WHICH, FORM, LISTEN, ck } = require('./x');

module.exports = {
  1: {
    i: 'Film and theatre: performance, director, actor, role, premiere … // Film und Theater: Aufführung, Regisseur, Schauspieler, Rolle, Premiere … // Film ve tiyatro: oyun, yönetmen, oyuncu, rol, gala …',
    v: [
      n('predstava', 'f', 'predstave', 'performance|play // die Aufführung|das Stück // oyun|gösteri'),
      n('režiser', 'm', 'režiseri', 'director (film, theatre) // der Regisseur // yönetmen', { n: 'Female: režiserka. // Weiblich: režiserka. // Kadın: režiserka.' }),
      n('glumac', 'm', 'glumci', 'actor // der Schauspieler // oyuncu|aktör'),
      n('glumica', 'f', 'glumice', 'actress // die Schauspielerin // kadın oyuncu|aktris'),
      n('uloga', 'f', 'uloge', 'role|part // die Rolle // rol'),
      n('premijera', 'f', 'premijere', 'premiere|opening night // die Premiere // gala|prömiyer'),
      n('scena', 'f', 'scene', 'stage|scene // die Bühne|die Szene // sahne'),
      n('igrani film', 'm', 'igrani filmovi', 'feature film // der Spielfilm // uzun metrajlı film'),
      n('dokumentarni film', 'm', 'dokumentarni filmovi', 'documentary // der Dokumentarfilm // belgesel'),
      n('titlovi', 'm', null, 'subtitles // die Untertitel // altyazı', { n: 'Usually plural. // Meist Plural. // Genellikle çoğul.' }),
    ],
    s: [
      s('Premijera nove predstave je u subotu u Narodnom pozorištu.', 'The premiere of the new play is on Saturday at the National Theatre. // Die Premiere des neuen Stücks ist am Samstag im Nationaltheater. // Yeni oyunun galası cumartesi Ulusal Tiyatro’da.', 'Premijera'),
      s('Glavnu ulogu igra jedna mlada glumica iz Mostara.', 'The leading role is played by a young actress from Mostar. // Die Hauptrolle spielt eine junge Schauspielerin aus Mostar. // Başrolü Mostarlı genç bir kadın oyuncu oynuyor.', 'Glavnu ulogu'),
      s('Gledam strane filmove s titlovima.', 'I watch foreign films with subtitles. // Ich schaue ausländische Filme mit Untertiteln. // Yabancı filmleri altyazılı izliyorum.', 'titlovima'),
      s('Režiser je poslije projekcije razgovarao s publikom.', 'After the screening the director talked to the audience. // Nach der Vorführung sprach der Regisseur mit dem Publikum. // Gösterimden sonra yönetmen seyircilerle konuştu.', 'Režiser'),
    ],
    xa: 'o2 t1 d0',
    x: [
      M('word_matching', [['predstava', 'performance // Aufführung // oyun'], ['režiser', 'director // Regisseur // yönetmen'], ['uloga', 'role // Rolle // rol'], ['titlovi', 'subtitles // Untertitel // altyazı']]),
      K('word_categorization', [['cinema // Kino // sinema', ['projekcija', 'titlovi', 'dokumentarni film']], ['theatre // Theater // tiyatro', ['scena', 'predstava', 'aplauz']]]),
      C('vocabulary_in_context', 'Ko igra glavnu ___ u tom filmu? // … // …', ['ulogu', 'scenu', 'premijeru'], 0),
    ],
  },
  2: {
    i: 'The Sarajevo Film Festival – how it began and what it is today. // Das Sarajevo Film Festival – Anfänge und heute. // Saraybosna Film Festivali – nasıl başladı, bugün ne?',
    v: [
      n('žiri', 'm', null, 'jury // die Jury // jüri'),
      n('crveni tepih', 'm', null, 'red carpet // der rote Teppich // kırmızı halı'),
      n('projekcija', 'f', 'projekcije', 'screening // die Vorführung // gösterim'),
      v('na otvorenom', 'phrase', 'open-air|outdoors // unter freiem Himmel // açık havada'),
      v('zaustaviti', 'verb', 'to stop // aufhalten // durdurmak'),
      v('dodijeliti', 'verb', 'to award // verleihen // vermek (ödül)'),
    ],
    rd: rd('The Sarajevo Film Festival // Das Sarajevo Film Festival // Saraybosna Film Festivali', 'culture',
      'Sarajevo Film Festival (SFF) održan je prvi put 1995. godine, dok je grad još bio pod opsadom. Uprkos ratu, ljudi su dolazili da gledaju filmove, što je mnogima bio znak da život i kultura ne mogu biti zaustavljeni.\n\nDanas je SFF jedan od najvećih filmskih festivala u ovom dijelu Evrope. Održava se svakog ljeta, obično u augustu. Za vrijeme festivala grad je pun gostiju iz cijelog svijeta: režisera, glumaca, novinara i, naravno, publike. Filmovi se prikazuju u kinima, ali i na otvorenom, a navečer se šeta po crvenom tepihu.\n\nNajvažnija nagrada festivala zove se „Srce Sarajeva“. Žiri je dodjeljuje u više kategorija, između ostalog za igrani i dokumentarni film.\n\nZa mnoge Sarajlije festival je i nešto više od filmova: to je vrijeme kad se sreću stari prijatelji, kad su kafići puni do kasno u noć i kad se grad osjeća kao centar svijeta. Sve što vam treba je karta – i malo strpljenja za redove.',
      'The Sarajevo Film Festival (SFF) was held for the first time in 1995, while the city was still under siege. Despite the war, people came to watch films, which for many was a sign that life and culture cannot be stopped.\n\nToday SFF is one of the largest film festivals in this part of Europe. It takes place every summer, usually in August. During the festival the city is full of guests from all over the world: directors, actors, journalists and, of course, audiences. Films are shown in cinemas but also open-air, and in the evenings people walk the red carpet.\n\nThe festival’s most important award is called the “Heart of Sarajevo”. The jury awards it in several categories, among others for feature and documentary film.\n\nFor many Sarajevans the festival is something more than films: it is the time when old friends meet, when cafés are full until late at night and when the city feels like the centre of the world. All you need is a ticket – and a bit of patience for the queues. // Das Sarajevo Film Festival (SFF) fand 1995 zum ersten Mal statt, als die Stadt noch belagert war. Trotz des Krieges kamen die Menschen, um Filme zu sehen, was für viele ein Zeichen war, dass Leben und Kultur nicht aufzuhalten sind.\n\nHeute ist das SFF eines der größten Filmfestivals in diesem Teil Europas. Es findet jeden Sommer statt, meist im August. Während des Festivals ist die Stadt voller Gäste aus aller Welt: Regisseure, Schauspieler, Journalisten und natürlich Publikum. Filme werden in Kinos, aber auch unter freiem Himmel gezeigt, und abends flaniert man über den roten Teppich.\n\nDer wichtigste Preis des Festivals heißt „Herz von Sarajevo“. Die Jury vergibt ihn in mehreren Kategorien, unter anderem für Spiel- und Dokumentarfilm.\n\nFür viele Sarajevoer ist das Festival mehr als Filme: Es ist die Zeit, in der sich alte Freunde treffen, die Cafés bis spät in die Nacht voll sind und sich die Stadt wie der Mittelpunkt der Welt anfühlt. Alles, was man braucht, ist eine Karte – und etwas Geduld für die Schlangen. // Saraybosna Film Festivali (SFF) ilk kez 1995’te, şehir hâlâ kuşatma altındayken düzenlendi. Savaşa rağmen insanlar film izlemeye geldi; bu da birçokları için hayatın ve kültürün durdurulamayacağının bir işaretiydi.\n\nBugün SFF, Avrupa’nın bu bölgesindeki en büyük film festivallerinden biri. Her yaz, genellikle ağustosta düzenleniyor. Festival süresince şehir dünyanın her yerinden konuklarla dolu oluyor: yönetmenler, oyuncular, gazeteciler ve tabii ki seyirciler. Filmler sinemalarda ama aynı zamanda açık havada gösteriliyor, akşamları da kırmızı halıda yürünüyor.\n\nFestivalin en önemli ödülünün adı “Saraybosna’nın Kalbi”. Jüri bu ödülü aralarında uzun metrajlı ve belgesel filmin de bulunduğu birkaç kategoride veriyor.\n\nBirçok Saraybosnalı için festival filmlerden daha fazlası: eski dostların buluştuğu, kafelerin gece geç saatlere kadar dolu olduğu ve şehrin kendini dünyanın merkezi gibi hissettiği zaman. İhtiyacınız olan tek şey bir bilet – ve kuyruklar için biraz sabır.',
      [
        q('specific_information', 'When was SFF held for the first time? // Wann fand das SFF zum ersten Mal statt? // SFF ilk kez ne zaman düzenlendi?', ['in 1995, during the siege // 1995, während der Belagerung // 1995’te, kuşatma sırasında', 'in 2005 // 2005 // 2005’te', 'in 1984 // 1984 // 1984’te'], 0),
        q('mc_comprehension', 'What is the “Srce Sarajeva”? // Was ist das „Srce Sarajeva“? // “Srce Sarajeva” nedir?', ['the festival’s main award // der Hauptpreis des Festivals // festivalin ana ödülü', 'a cinema // ein Kino // bir sinema', 'a café // ein Café // bir kafe'], 0),
        q('true_false', 'Films are only shown in cinemas. // Filme werden nur in Kinos gezeigt. // Filmler sadece sinemalarda gösteriliyor.', TF, 1),
        q('main_idea', 'What does the last paragraph say? // Was sagt der letzte Absatz? // Son paragraf ne diyor?', ['The festival is also a social event for the city. // Das Festival ist auch ein gesellschaftliches Ereignis. // Festival şehir için aynı zamanda sosyal bir olay.', 'Tickets are very expensive. // Karten sind sehr teuer. // Biletler çok pahalı.', 'Sarajevans don’t like the festival. // Sarajevoer mögen das Festival nicht. // Saraybosnalılar festivali sevmiyor.'], 0),
      ],
      [['opsada', 'siege // die Belagerung // kuşatma'], ['uprkos', 'despite // trotz // -e rağmen'], ['zaustaviti', 'to stop // aufhalten // durdurmak'], ['dodijeliti', 'to award // verleihen // vermek (ödül)'], ['strpljenje', 'patience // die Geduld // sabır']]),
    x: [
      I('complete_sentence', 'Complete from the text: “Sve ___ vam treba je karta.” // Ergänze aus dem Text: // Metinden tamamlayın:', 'što'),
      C('vocabulary_in_context', 'Ljeti volim gledati filmove ___. // … // …', ['na otvorenom', 'na crvenom tepihu', 'u žiriju'], 0),
    ],
  },
  3: {
    i: 'Everything I saw: the relative što after sve, ono, nešto and for whole clauses. // Alles, was ich sah: relatives što. // Gördüğüm her şey: ilgi zamiri što.',
    v: [
      v('ono što', 'phrase', 'what (= the thing that) // das, was // … olan şey'),
      v('sve što', 'phrase', 'everything (that) // alles, was // … olan her şey'),
      vb('razočarati', 'razočaram,razočaraju,razočarao', 'to disappoint // enttäuschen // hayal kırıklığına uğratmak'),
    ],
    s: [
      s('Sve što sam vidio na festivalu bilo je odlično.', 'Everything I saw at the festival was excellent. // Alles, was ich auf dem Festival gesehen habe, war ausgezeichnet. // Festivalde gördüğüm her şey mükemmeldi.', 'Sve što', { alt: ['Sve što sam vidjela na festivalu bilo je odlično.'] }),
      s('Ono što me najviše iznenadilo je kraj filma.', 'What surprised me most is the end of the film. // Was mich am meisten überrascht hat, ist das Ende des Films. // Beni en çok şaşırtan şey filmin sonu.', 'Ono što'),
      s('Glumci su kasnili pola sata, što je publiku razočaralo.', 'The actors were half an hour late, which disappointed the audience. // Die Schauspieler kamen eine halbe Stunde zu spät, was das Publikum enttäuschte. // Oyuncular yarım saat geç kaldı, bu da seyircileri hayal kırıklığına uğrattı.', 'što je publiku'),
      s('To je nešto o čemu ću još dugo razmišljati.', 'That’s something I’ll be thinking about for a long time. // Das ist etwas, worüber ich noch lange nachdenken werde. // Bu, daha uzun süre düşüneceğim bir şey.', 'o čemu'),
    ],
    g: gn('bs-g-relative-sto', 'što after pronouns: sve što, ono što, nešto što, ništa što; referring to a whole clause: …, što me iznenadilo. It declines: čega, čemu, čim (ono o čemu pričamo). After nouns, standard uses koji: film koji sam gledao. // što nach Pronomen: sve što, ono što, nešto što; bezogen auf einen ganzen Satz: …, što me iznenadilo. Dekliniert: čega, čemu, čim. Nach Nomen: koji. // Zamirlerden sonra što: sve što, ono što, nešto što; bütün cümleye gönderme: …, što me iznenadilo. Çekimlenir: čega, čemu, čim. İsimden sonra: koji.',
      [['Ništa što su rekli nije bilo novo.', 'Nothing they said was new. // Nichts, was sie sagten, war neu. // Söyledikleri hiçbir şey yeni değildi.']]),
    xa: 'o0 t1',
    x: [
      C('case_selection', 'Ovo je film ___ sam ti pričala. // … // …', ['o kojem', 'što', 'o čemu'], 0, { i: FORM, x: 'After a noun (film) use koji. // Nach Nomen koji. // İsimden sonra koji.' }),
      C('case_selection', 'Ono ___ mi se nije svidjelo je muzika. // … // …', ['što', 'koje', 'čega'], 0, { i: FORM }),
      I('sentence_transformation', 'Join with “, što”: “Predstava je bila rasprodana. To me jako naljutilo.” → // Mit „, što“: // “, što” ile:', 'Predstava je bila rasprodana, što me jako naljutilo.'),
      Z('fill_blank', 'Hvala ti za sve ___ si uradio za mene.', ['što :: što,koje,čije'], 'Thank you for everything you’ve done for me. // Danke für alles, was du für mich getan hast. // Benim için yaptığın her şey için teşekkürler.'),
    ],
  },
  4: {
    i: 'Read a film review (fictional film). // Lies eine Filmkritik (fiktiver Film). // Bir film eleştirisi okuyun (kurgusal film).',
    v: [
      n('kritičar', 'm', 'kritičari', 'critic // der Kritiker // eleştirmen', { n: 'Female: kritičarka. // Weiblich: kritičarka. // Kadın: kritičarka.' }),
      n('scenarij', 'm', 'scenariji', 'screenplay|script // das Drehbuch // senaryo'),
      v('napet', 'adjective', 'tense|suspenseful // spannend|angespannt // gerilimli|heyecanlı', { f: { f: 'napeta', n: 'napeto' } }),
      v('predvidljiv', 'adjective', 'predictable // vorhersehbar // tahmin edilebilir', { f: { f: 'predvidljiva', n: 'predvidljivo' } }),
      n('gluma', 'f', null, 'acting // das Schauspiel // oyunculuk'),
      n('mana', 'f', 'mane', 'flaw // die Schwäche|der Mangel // kusur'),
      v('aplaudirati', 'verb', 'to applaud // applaudieren // alkışlamak'),
      v('neuspješan', 'adjective', 'unsuccessful // erfolglos // başarısız'),
    ],
    rd: rd('Review: “The Last Tram” // Kritik: „Die letzte Straßenbahn“ // Eleştiri: “Son Tramvay”', 'article',
      'POSLJEDNJI TRAMVAJ – film koji vrijedi pogledati\n\n„Posljednji tramvaj“ prati jednu noć u životu Zlatana, starijeg vozača tramvaja koji za dvije sedmice odlazi u penziju. Te noći u njegov tramvaj ulaze ljudi čije priče zajedno čine sliku cijelog grada: studentica koja se sutra seli u Kanadu, muzičar koji se vraća s neuspješnog koncerta, baka koja ne može spavati.\n\nOno što film čini posebnim je gluma. Glavni glumac igra Zlatana tiho, gotovo bez riječi, ali mu se u očima vidi sve što misli. Dijalozi su kratki i prirodni, a muzika – samo harmonika i zvuk tramvaja – savršeno prati atmosferu.\n\nFilm ipak nije bez mana. Srednji dio je predugačak, a neke scene su predvidljive, što smanjuje napetost. Kraj je, s druge strane, iznenađujući i dirljiv – publika je na projekciji kojoj sam prisustvovala aplaudirala još dugo nakon odjavne špice.\n\nOcjena: 4 od 5. Preporuka za sve koji vole tihe, ljudske priče.\n\n(Film, likovi i recenzija su izmišljeni.)',
      'THE LAST TRAM – a film worth seeing\n\n“The Last Tram” follows one night in the life of Zlatan, an older tram driver who retires in two weeks. That night people get on his tram whose stories together make up a picture of the whole city: a student who is moving to Canada tomorrow, a musician coming back from an unsuccessful concert, a grandmother who can’t sleep.\n\nWhat makes the film special is the acting. The lead actor plays Zlatan quietly, almost without words, but everything he thinks can be seen in his eyes. The dialogues are short and natural, and the music – just an accordion and the sound of the tram – fits the atmosphere perfectly.\n\nThe film is not without flaws, though. The middle part is too long, and some scenes are predictable, which reduces the tension. The ending, on the other hand, is surprising and moving – the audience at the screening I attended applauded long after the end credits.\n\nRating: 4 out of 5. Recommended for everyone who likes quiet, human stories.\n\n(The film, characters and review are invented.) // DIE LETZTE STRASSENBAHN – ein sehenswerter Film\n\n„Die letzte Straßenbahn“ begleitet eine Nacht im Leben von Zlatan, einem älteren Straßenbahnfahrer, der in zwei Wochen in Rente geht. In dieser Nacht steigen Menschen in seine Bahn, deren Geschichten zusammen ein Bild der ganzen Stadt ergeben: eine Studentin, die morgen nach Kanada zieht, ein Musiker, der von einem erfolglosen Konzert zurückkommt, eine Großmutter, die nicht schlafen kann.\n\nWas den Film besonders macht, ist das Schauspiel. Der Hauptdarsteller spielt Zlatan leise, fast ohne Worte, aber in seinen Augen sieht man alles, was er denkt. Die Dialoge sind kurz und natürlich, und die Musik – nur ein Akkordeon und das Geräusch der Straßenbahn – passt perfekt zur Atmosphäre.\n\nDer Film ist aber nicht ohne Schwächen. Der Mittelteil ist zu lang, und manche Szenen sind vorhersehbar, was die Spannung mindert. Das Ende dagegen ist überraschend und berührend – das Publikum in der Vorführung, die ich besuchte, applaudierte noch lange nach dem Abspann.\n\nBewertung: 4 von 5. Empfehlung für alle, die leise, menschliche Geschichten mögen.\n\n(Film, Figuren und Kritik sind erfunden.) // SON TRAMVAY – izlemeye değer bir film\n\n“Son Tramvay”, iki hafta sonra emekli olacak yaşlı tramvay sürücüsü Zlatan’ın hayatından bir geceyi anlatıyor. O gece tramvayına, hikâyeleri bir araya gelince bütün şehrin resmini oluşturan insanlar biniyor: ertesi gün Kanada’ya taşınacak bir öğrenci, başarısız bir konserden dönen bir müzisyen, uyuyamayan bir büyükanne.\n\nFilmi özel kılan şey oyunculuk. Başrol oyuncusu Zlatan’ı sessizce, neredeyse hiç konuşmadan oynuyor ama düşündüğü her şey gözlerinden okunuyor. Diyaloglar kısa ve doğal, müzik ise – sadece bir akordeon ve tramvay sesi – atmosfere mükemmel uyuyor.\n\nYine de film kusursuz değil. Orta bölüm fazla uzun, bazı sahneler tahmin edilebilir, bu da gerilimi azaltıyor. Öte yandan son şaşırtıcı ve dokunaklı – katıldığım gösterimde seyirciler jenerikten sonra da uzun süre alkışladı.\n\nPuan: 5 üzerinden 4. Sakin, insani hikâyeleri seven herkese tavsiye edilir.\n\n(Film, karakterler ve eleştiri uydurmadır.)',
      [
        q('main_idea', 'What is the critic’s overall opinion? // Was ist die Gesamtmeinung der Kritikerin? // Eleştirmenin genel görüşü ne?', ['positive, with some weaknesses // positiv, mit einigen Schwächen // olumlu, bazı zayıflıklarla', 'very negative // sehr negativ // çok olumsuz', 'she didn’t see the film // sie hat den Film nicht gesehen // filmi izlemedi'], 0),
        q('specific_information', 'What is the main strength of the film? // Was ist die größte Stärke des Films? // Filmin en güçlü yanı ne?', ['the acting // das Schauspiel // oyunculuk', 'the special effects // die Spezialeffekte // özel efektler', 'the length // die Länge // uzunluğu'], 0),
        q('mc_comprehension', 'What does the critic criticise? // Was kritisiert die Kritikerin? // Eleştirmen neyi eleştiriyor?', ['The middle part is too long and some scenes are predictable. // Der Mittelteil ist zu lang, manche Szenen vorhersehbar. // Orta bölüm çok uzun ve bazı sahneler tahmin edilebilir.', 'The ending is boring. // Das Ende ist langweilig. // Sonu sıkıcı.', 'The music is too loud. // Die Musik ist zu laut. // Müzik çok yüksek.'], 0),
        q('contextual_vocabulary', '“odjavna špica” means … // „odjavna špica“ bedeutet … // “odjavna špica” …', ['end credits // Abspann // jenerik', 'ticket office // Kasse // gişe', 'trailer // Trailer // fragman'], 0),
      ],
      [['pratiti', 'to follow // begleiten|folgen // takip etmek'], ['neuspješan', 'unsuccessful // erfolglos // başarısız'], ['mana', 'flaw // die Schwäche|der Mangel // kusur'], ['iznenađujući', 'surprising // überraschend // şaşırtıcı'], ['aplaudirati', 'to applaud // applaudieren // alkışlamak'], ['odjavna špica', 'end credits // der Abspann // jenerik']]),
    x: [
      K('word_categorization', [['positive in the review // positiv // olumlu', ['gluma', 'muzika', 'kraj']], ['negative // negativ // olumsuz', ['srednji dio', 'predvidljive scene']]]),
      C('synonym_selection', 'dirljiv ≈ ? // dirljiv ≈ ? // dirljiv ≈ ?', ['emotivan', 'dosadan', 'smiješan'], 0),
    ],
  },
  5: {
    i: 'Tarik buys theatre tickets at the box office. // Tarik kauft Theaterkarten an der Kasse. // Tarik gişeden tiyatro bileti alıyor.',
    v: [
      n('blagajna', 'f', 'blagajne', 'box office|ticket office // die Kasse // gişe'),
      n('parter', 'm', null, 'stalls (theatre) // das Parkett // salon (tiyatroda alt kat)'),
      n('garderoba', 'f', 'garderobe', 'cloakroom // die Garderobe // vestiyer'),
      v('ima li još', 'phrase', 'are there still … // gibt es noch … // hâlâ … var mı'),
    ],
    d: dl('Tickets for the play // Karten für das Stück // Oyun için bilet', 'Tarik is at the box office of the Kamerni teatar 55. // Tarik ist an der Kasse des Kamerni teatar 55. // Tarik Kamerni teatar 55’in gişesinde.', [
      ['Tarik', 'Dobro veče. Ima li još karata za subotnju predstavu?', 'Good evening. Are there still tickets for Saturday’s performance? // Guten Abend. Gibt es noch Karten für die Vorstellung am Samstag? // İyi akşamlar. Cumartesi oyunu için hâlâ bilet var mı?'],
      ['Blagajnica', 'Za subotu je, nažalost, sve rasprodano. Ostalo je samo nekoliko mjesta za nedjelju.', 'For Saturday everything is sold out, unfortunately. Only a few seats are left for Sunday. // Für Samstag ist leider alles ausverkauft. Für Sonntag gibt es nur noch ein paar Plätze. // Cumartesi için ne yazık ki her şey tükendi. Pazar için sadece birkaç yer kaldı.'],
      ['Tarik', 'Šteta. A gdje su ta mjesta za nedjelju?', 'Pity. And where are those seats for Sunday? // Schade. Und wo sind die Plätze für Sonntag? // Yazık. Pazar için yerler nerede?'],
      ['Blagajnica', 'Dva u parteru, u devetom redu, i jedno na balkonu.', 'Two in the stalls, in the ninth row, and one on the balcony. // Zwei im Parkett, in der neunten Reihe, und einer auf dem Balkon. // İkisi salonda, dokuzuncu sırada, biri de balkonda.'],
      ['Tarik', 'Uzet ću ova dva u parteru. Da li studenti imaju popust?', 'I’ll take the two in the stalls. Do students get a discount? // Ich nehme die zwei im Parkett. Gibt es Studentenrabatt? // Salondaki ikisini alayım. Öğrencilere indirim var mı?'],
      ['Blagajnica', 'Imaju, uz indeks. Inače, predstava traje dva sata, s pauzom. Kaput možete ostaviti u garderobi.', 'Yes, with a student card. By the way, the performance lasts two hours, with an interval. You can leave your coat in the cloakroom. // Ja, mit Studentenausweis. Übrigens dauert das Stück zwei Stunden, mit Pause. Den Mantel können Sie an der Garderobe abgeben. // Evet, öğrenci belgesiyle. Bu arada oyun arayla iki saat sürüyor. Paltonuzu vestiyere bırakabilirsiniz.'],
      ['Tarik', 'Odlično. Evo indeksa. To je sve što mi treba.', 'Great. Here’s my student card. That’s all I need. // Prima. Hier ist mein Studentenausweis. Das ist alles, was ich brauche. // Harika. İşte öğrenci belgem. İhtiyacım olan her şey bu.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Why can’t Tarik go on Saturday? // Warum kann Tarik nicht am Samstag gehen? // Tarik neden cumartesi gidemiyor?', ['It’s sold out. // Es ist ausverkauft. // Biletler tükenmiş.', 'He works. // Er arbeitet. // Çalışıyor.', 'There’s no performance. // Es gibt keine Vorstellung. // Oyun yok.'], 0),
      C('dialogue_comprehension', 'Which seats does he buy? // Welche Plätze kauft er? // Hangi yerleri alıyor?', ['two in the stalls, row 9 // zwei im Parkett, Reihe 9 // salonda iki yer, 9. sıra', 'one on the balcony // einen auf dem Balkon // balkonda bir yer', 'two on the balcony // zwei auf dem Balkon // balkonda iki yer'], 0),
      C('appropriate_response', 'Blagajnica: „Za subotu je sve rasprodano.“ – Best answer: // Beste Antwort: // En iyi cevap:', ['Šteta. A imate li nešto za nedjelju?', 'Super, uzet ću dvije.', 'Hvala, i vama.'], 0),
      R('roleplay', 'Buy two tickets for a concert. Ask about seats, price and discounts. // Kauf zwei Konzertkarten. Frag nach Plätzen, Preis und Rabatt. // İki konser bileti alın. Yerleri, fiyatı ve indirimi sorun.', [
        ['Blagajnik', 'Izvolite?', 'Can I help you? // Bitte? // Buyurun?'],
        ['Ti', '…', true],
        ['Blagajnik', 'Imamo još mjesta u trećem i u petnaestom redu. Koja želite?', 'We still have seats in the third and fifteenth row. Which would you like? // Wir haben noch Plätze in der dritten und fünfzehnten Reihe. // Üçüncü ve on beşinci sırada yer var. Hangisini istersiniz?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  6: {
    i: 'Listen to a radio announcement of a festival programme (fictional). // Hör eine Radioankündigung eines Festivalprogramms (fiktiv). // Bir festival programının radyo duyurusunu dinleyin (kurgusal).',
    v: [
      n('program', 'm', 'programi', 'programme|schedule // das Programm // program', { id: 'program-b1' }),
      v('besplatan ulaz', 'phrase', 'free admission // freier Eintritt // ücretsiz giriş'),
      vb('nastupiti', 'nastupim,nastupe,nastupio', 'to perform (on stage) // auftreten // sahneye çıkmak'),
    ],
    s: [
      s('Na trgu će nastupiti nekoliko lokalnih bendova, a ulaz je besplatan.', 'Several local bands will perform on the square, and admission is free. // Auf dem Platz treten mehrere lokale Bands auf, und der Eintritt ist frei. // Meydanda birkaç yerel grup sahneye çıkacak ve giriş ücretsiz.', 'nastupiti'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What kind of festival is it? // Was für ein Festival ist es? // Bu nasıl bir festival?', ['a summer festival with film, music and theatre // ein Sommerfestival mit Film, Musik und Theater // film, müzik ve tiyatrolu bir yaz festivali', 'a food festival // ein Essensfestival // bir yemek festivali', 'a sports event // ein Sportereignis // bir spor etkinliği'], 0, { i: LISTEN, a: 'Dragi slušaoci, i ove godine počinje Ljetni festival u našem gradu! U petak u osam navečer na otvorenom prikazuje se dokumentarni film o historiji grada. U subotu na glavnom trgu nastupaju tri lokalna benda – ulaz je besplatan. U nedjelju u pozorištu igra predstava za djecu, a karte se mogu kupiti na blagajni ili online. Sve što vam treba je dobro raspoloženje! (Festival je izmišljen.)' }),
      M('listen_match', [['petak // Freitag // cuma', 'documentary film // Dokumentarfilm // belgesel'], ['subota // Samstag // cumartesi', 'three local bands // drei lokale Bands // üç yerel grup'], ['nedjelja // Sonntag // pazar', 'children’s play // Kinderstück // çocuk oyunu']], { i: LISTEN, a: 'U petak u osam navečer na otvorenom prikazuje se dokumentarni film o historiji grada. U subotu na glavnom trgu nastupaju tri lokalna benda. U nedjelju u pozorištu igra predstava za djecu.' }),
      C('listen_select', 'Where can you buy tickets for Sunday? // Wo kann man Karten für Sonntag kaufen? // Pazar için biletler nereden alınabilir?', ['at the box office or online // an der Kasse oder online // gişeden ya da internetten', 'only online // nur online // sadece internetten', 'you don’t need tickets // man braucht keine Karten // bilet gerekmiyor'], 0, { i: LISTEN, a: 'U nedjelju u pozorištu igra predstava za djecu, a karte se mogu kupiti na blagajni ili online.' }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Duyduğunuzu yazın.', 'Sve što vam treba je dobro raspoloženje.', { a: 'Sve što vam treba je dobro raspoloženje.' }),
    ],
  },
  7: {
    i: 'An exciting, boring, readable film: adjectives formed from verbs. // Ein spannender, langweiliger Film: Adjektive aus Verben. // Heyecanlı, sıkıcı bir film: fiillerden türeyen sıfatlar.',
    r: 'zabavan',
    v: [
      v('uzbudljiv', 'adjective', 'exciting // aufregend|spannend // heyecan verici', { f: { f: 'uzbudljiva', n: 'uzbudljivo' } }),
      v('razumljiv', 'adjective', 'understandable // verständlich // anlaşılır', { f: { f: 'razumljiva', n: 'razumljivo' } }),
      v('iznenađujući', 'adjective', 'surprising // überraschend // şaşırtıcı', { f: { f: 'iznenađujuća', n: 'iznenađujuće' } }),
    ],
    s: [
      s('Film je bio uzbudljiv od početka do kraja.', 'The film was exciting from beginning to end. // Der Film war von Anfang bis Ende spannend. // Film baştan sona heyecanlıydı.', 'uzbudljiv'),
      s('Predstava je bila na engleskom, ali sasvim razumljiva.', 'The play was in English, but completely understandable. // Das Stück war auf Englisch, aber völlig verständlich. // Oyun İngilizceydi ama tamamen anlaşılırdı.', 'razumljiva'),
      s('Kraj je bio iznenađujući.', 'The ending was surprising. // Das Ende war überraschend. // Son şaşırtıcıydı.', 'iznenađujući'),
      s('Karte su rasprodane već prvog dana.', 'The tickets were sold out on the very first day. // Die Karten waren schon am ersten Tag ausverkauft. // Biletler daha ilk gün tükendi.', 'rasprodane'),
    ],
    g: gn('bs-g-verbal-adjectives-intro', 'Many adjectives come from verbs: -ljiv/-iv (uzbuditi → uzbudljiv, razumjeti → razumljiv, predvidjeti → predvidljiv), -ći (iznenađivati → iznenađujući, sljedeći, leteći), and the passive participle used as an adjective (rasprodan, zatvoren, poznat). -ći adjectives describe what something does (a surprising end = an end that surprises). // Viele Adjektive kommen von Verben: -ljiv/-iv (uzbudljiv, razumljiv), -ći (iznenađujući) und das Partizip Passiv als Adjektiv (rasprodan, zatvoren). // Birçok sıfat fiilden türer: -ljiv/-iv (uzbudljiv, razumljiv), -ći (iznenađujući) ve sıfat olarak edilgen ortaç (rasprodan, zatvoren).',
      [['Ovo je predvidljiv, ali zabavan film.', 'This is a predictable but entertaining film. // Das ist ein vorhersehbarer, aber unterhaltsamer Film. // Bu, tahmin edilebilir ama eğlenceli bir film.']]),
    xa: 'o3 t1',
    x: [
      M('word_matching', [['uzbuditi', 'uzbudljiv'], ['razumjeti', 'razumljiv'], ['predvidjeti', 'predvidljiv'], ['iznenaditi', 'iznenađujući']], { i: 'Match verb and adjective. // Ordne Verb und Adjektiv zu. // Fiil ile sıfatı eşleştirin.' }),
      Z('affix_exercise', 'Tekst je kratak i lako čit___.', ['ljiv :: ljiv,an,ajući'], 'The text is short and easily readable. // Der Text ist kurz und gut lesbar. // Metin kısa ve kolay okunur.', { i: 'Complete the adjective (čitati → ?). // Ergänze das Adjektiv. // Sıfatı tamamlayın.' }),
      Z('fill_blank', 'Muzej je ponedjeljkom ___ (zatvoriti).', ['zatvoren'], 'The museum is closed on Mondays. // Das Museum ist montags geschlossen. // Müze pazartesileri kapalı.', { i: FORM }),
      C('correct_sentence_selection', WHICH, ['To je bila uzbudljiva utakmica.', 'To je bila uzbudljivo utakmica.', 'To je bila uzbuđujuća utakmici.'], 0),
    ],
  },
  8: {
    i: 'Write your own review of a film, play or concert. // Schreib eine eigene Kritik zu einem Film, Stück oder Konzert. // Bir film, oyun ya da konser için kendi eleştirinizi yazın.',
    r: 'po-mom-misljenju',
    v: [
      v('vrijedi pogledati', 'phrase', 'worth seeing // sehenswert // izlemeye değer'),
    ],
    s: [
      s('Po mom mišljenju, ovo je najbolji film godine i svakako ga vrijedi pogledati.', 'In my opinion, this is the best film of the year and definitely worth seeing. // Meiner Meinung nach ist das der beste Film des Jahres und auf jeden Fall sehenswert. // Bence bu yılın en iyi filmi ve kesinlikle izlemeye değer.', 'vrijedi pogledati'),
    ],
    xa: 't0',
    x: [
      W('description', 'Review (120–160 words) of a film, play or concert you have seen. Include: what it is about (no spoilers!), what you liked, what you didn’t like, a rating and a recommendation. Use at least one sve što / ono što and two verbal adjectives (uzbudljiv, predvidljiv …). // Kritik (120–160 Wörter) zu einem Film, Stück oder Konzert. // Gördüğünüz bir film, oyun ya da konser için eleştiri (120–160 kelime).', 120, 160,
        'Prošle sedmice sam gledala film „Grbavica“ režiserke Jasmile Žbanić. Film prati majku i kćerku u poslijeratnom Sarajevu i odnos koji se mijenja kad kćerka počne postavljati pitanja o ocu.\nOno što me najviše dojmilo je gluma. Glavna glumica igra tiho, ali vrlo snažno, a svaka scena djeluje stvarno. Dijalozi su jednostavni i razumljivi, pa sam mogla pratiti i bez titlova.\nFilm nije lak za gledanje i nije zabavan u običnom smislu, ali nije ni predvidljiv. Neke scene su mi bile malo spore, što je jedina mana.\nSve u svemu, ovo je dirljiv i važan film koji vrijedi pogledati. Moja ocjena: 4,5 od 5.',
        ck('Content without spoilers. // Inhalt ohne Spoiler. // Spoiler vermeden içerik.', 'Positive and negative points. // Positives und Negatives. // Olumlu ve olumsuz noktalar.', 'Rating and recommendation. // Bewertung und Empfehlung. // Puan ve öneri.', 'sve što / ono što + 2 verbal adjectives. // sve što / ono što + 2 Verbaladjektive. // sve što / ono što + 2 fiilden sıfat.', 'len'), { rubric: ['task', 'structure', 'grammar', 'vocabulary'] }),
    ],
  },
  9: {
    i: 'Recommend a film or a show to a friend. // Empfiehl einem Freund einen Film oder eine Serie. // Bir arkadaşınıza film ya da dizi önerin.',
    v: [
      v('moraš pogledati', 'phrase', 'you have to watch // das musst du sehen // mutlaka izlemelisin'),
      v('nije moj fazon', 'phrase', 'not my thing (colloquial) // nicht mein Ding // bana göre değil', { reg: 'colloquial' }),
    ],
    s: [
      s('Moraš pogledati tu seriju, ne možeš prestati gledati!', 'You have to watch that series, you can’t stop watching! // Die Serie musst du sehen, man kann nicht aufhören! // O diziyi mutlaka izlemelisin, izlemeyi bırakamıyorsun!', 'Moraš pogledati'),
      s('Horori baš nisu moj fazon.', 'Horror films are really not my thing. // Horrorfilme sind echt nicht mein Ding. // Korku filmleri hiç bana göre değil.', 'nisu moj fazon', { reg: 'colloquial' }),
    ],
    xa: 'r0 r1',
    x: [
      P('presentation', { q: 'Recommend a film or series you love (about 1 minute): genre, story (no spoilers), why you love it, who would like it. // Empfiehl einen Film oder eine Serie (ca. 1 Minute). // Sevdiğiniz bir film ya da diziyi önerin (yaklaşık 1 dakika).', m: 'Moraš pogledati seriju koju sam gledao prošlog mjeseca. To je kriminalistička serija, ali nije tipična. Radnja je napeta, a likovi su vrlo zanimljivi. Ono što mi se najviše sviđa je to što ne znaš ko je dobar, a ko loš. Svaka epizoda završava iznenađujuće. Mislim da bi ti se svidjela ako voliš priče koje nisu predvidljive.' }),
      R('free_conversation', 'You and Lejla choose a film for tonight. You have different tastes – find a compromise. // Du und Lejla wählt einen Film für heute Abend. Ihr habt verschiedene Geschmäcker – findet einen Kompromiss. // Lejla ile bu akşam için film seçiyorsunuz. Zevkleriniz farklı – bir orta yol bulun.', [
        ['Lejla', 'Hajde da gledamo neki horor večeras!', 'Let’s watch a horror film tonight! // Lass uns heute Abend einen Horrorfilm schauen! // Bu akşam korku filmi izleyelim!'],
        ['Ti', '…', true],
        ['Lejla', 'Komedija? Ma to je tako predvidljivo. Šta još predlažeš?', 'A comedy? That’s so predictable. What else do you suggest? // Eine Komödie? Das ist so vorhersehbar. Was schlägst du noch vor? // Komedi mi? Çok tahmin edilebilir. Başka ne önerirsin?'],
        ['Ti', '…', true],
        ['Lejla', 'Dobro, može. Ali sljedeći put ja biram!', 'OK, fine. But next time I choose! // Na gut. Aber nächstes Mal wähle ich! // Tamam, olur. Ama bir dahaki sefere ben seçerim!'],
        ['Ti', '…', true],
      ]),
    ],
  },
  10: {
    i: 'Review: culture vocabulary, relative što, verbal adjectives. // Wiederholung: Kulturwortschatz, relatives što, Verbaladjektive. // Tekrar: kültür kelimeleri, ilgi što, fiilden sıfatlar.',
    r: '*', xm: 6,
    s: [
      s('Sve što je režiser rekao poslije projekcije bilo je zanimljivije od samog filma.', 'Everything the director said after the screening was more interesting than the film itself. // Alles, was der Regisseur nach der Vorführung sagte, war interessanter als der Film selbst. // Yönetmenin gösterimden sonra söylediği her şey filmin kendisinden daha ilginçti.', 'Sve što'),
    ],
    xa: 'o0 d0',
    x: [
      C('case_selection', 'Ono ___ se najviše radujem je koncert. // … // …', ['čemu', 'što', 'čega'], 0, { i: FORM, x: 'radovati se + dative → čemu. // + Dativ. // + yönelme.' }),
      Z('affix_exercise', 'Kraj filma je bio previše predvid___.', ['ljiv :: ljiv,an,eći'], 'The ending of the film was too predictable. // Das Ende des Films war zu vorhersehbar. // Filmin sonu fazla tahmin edilebilirdi.', { i: 'Complete the adjective (predvidjeti → ?). // Ergänze das Adjektiv. // Sıfatı tamamlayın.' }),
      I('translate_sentence', 'Translate: “The concert was sold out, which surprised everyone.” // Übersetze: „Das Konzert war ausverkauft, was alle überraschte.“ // Çevirin: “Konser tükendi, bu da herkesi şaşırttı.”', 'Koncert je bio rasprodan, što je sve iznenadilo.|Koncert je bio rasprodan, što je iznenadilo sve.|Koncert je rasprodan, što je sve iznenadilo.'),
      C('listen_select', 'Why didn’t Emir like the play? // Warum hat Emir das Stück nicht gefallen? // Emir oyunu neden beğenmedi?', ['It was too long and predictable. // Es war zu lang und vorhersehbar. // Çok uzun ve tahmin edilebilirdi.', 'He didn’t understand the language. // Er hat die Sprache nicht verstanden. // Dili anlamadı.', 'The seats were bad. // Die Plätze waren schlecht. // Yerler kötüydü.'], 0, { i: LISTEN, a: 'Iskreno, predstava mi se nije svidjela. Trajala je skoro tri sata, a već poslije prvog čina sam znao kako će se završiti. Glumci su bili dobri, ali to nije bilo dovoljno.' }),
      R('interactive_conversation', 'Call a friend and invite them to the Sarajevo Film Festival. Agree on a day and a film. // Ruf einen Freund an und lade ihn zum SFF ein. // Bir arkadaşınızı arayıp SFF’ye davet edin.', [
        ['Selma', 'Halo? Šta ima?', 'Hello? What’s up? // Hallo? Was gibt’s? // Alo? Ne var ne yok?'],
        ['Ti', '…', true],
        ['Selma', 'Festival? Super! Koji dan ti odgovara?', 'The festival? Great! Which day suits you? // Das Festival? Super! Welcher Tag passt dir? // Festival mi? Süper! Hangi gün uygun?'],
        ['Ti', '…', true],
        ['Selma', 'A šta ćemo gledati?', 'And what will we watch? // Und was schauen wir? // Peki ne izleyeceğiz?'],
        ['Ti', '…', true],
      ]),
    ],
  },
};
