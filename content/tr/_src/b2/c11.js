const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { rev } = require('./_x');

// B2 c11 — Edebiyat (complex-relative-clauses). The short story and its author are fictional (written for this course).
const ch = {
  1: {
    i: 'Literary terms: novel, short story, poem, line, style, work, translation. // Literarische Begriffe. // Književni pojmovi.',
    r: 'edebiyat yazar okur anlatici kahraman',
    v: [
      n('roman', 'novel // der Roman // roman'),
      n('öykü', 'short story // die Kurzgeschichte|Erzählung // pripovijetka|kratka priča'),
      n('şiir', 'poem|poetry // das Gedicht|die Lyrik // pjesma|poezija'),
      n('şair', 'poet // der Dichter // pjesnik'),
      n('dize', 'line (of a poem) // der Vers // stih'),
      n('üslup', 'style (of writing) // der Stil // stil'),
      n('eser', 'work (of art)|oeuvre // das Werk // djelo'),
      n('çeviri', 'translation // die Übersetzung // prijevod'),
      n('çevirmen', 'translator // der Übersetzer // prevodilac'),
      n('yayınevi', 'publishing house // der Verlag // izdavačka kuća'),
    ],
    s: [
      s('Bu roman üç kuşağın hikâyesini anlatıyor.', 'This novel tells the story of three generations. // Dieser Roman erzählt von drei Generationen. // Ovaj roman priča priču o tri generacije.', 'roman'),
      s('Öykü, bir vapur yolculuğunda geçiyor.', 'The short story takes place on a ferry trip. // Die Erzählung spielt auf einer Fährfahrt. // Priča se odvija na putovanju trajektom.', 'Öykü'),
      s('Bu şiiri lisede ezberlemiştim.', 'I had memorised this poem in high school. // Dieses Gedicht hatte ich im Gymnasium auswendig gelernt. // Ovu pjesmu sam naučio napamet u srednjoj školi.', 'şiiri'),
      s('Şair, köyünü hiç unutmadı.', 'The poet never forgot his village. // Der Dichter vergaß sein Dorf nie. // Pjesnik nikad nije zaboravio svoje selo.', 'Şair'),
      s('Şiirin ilk dizesi herkesin aklında kalıyor.', 'The poem\'s first line stays in everyone\'s mind. // Die erste Zeile bleibt allen im Kopf. // Prvi stih pjesme svima ostaje u glavi.', 'dizesi'),
      s('Yazarın üslubu sade ama etkileyici.', 'The author\'s style is plain but powerful. // Der Stil des Autors ist schlicht, aber eindrucksvoll. // Autorov stil je jednostavan, ali dojmljiv.', 'üslubu'),
      s('Yazarın bütün eserleri yeniden basıldı.', 'All of the author\'s works were reprinted. // Alle Werke des Autors wurden neu aufgelegt. // Sva autorova djela ponovo su objavljena.', 'eserleri'),
      s('Şiir çevirisi neredeyse yeniden yazmak gibidir.', 'Translating poetry is almost like rewriting. // Lyrik zu übersetzen ist fast wie neu schreiben. // Prevođenje poezije je gotovo kao ponovno pisanje.', 'çevirisi'),
      s('Çevirmenin adı kapakta yazmıyor.', 'The translator\'s name isn\'t on the cover. // Der Name des Übersetzers steht nicht auf dem Umschlag. // Ime prevodioca ne piše na koricama.', 'Çevirmenin'),
      s('Küçük bir yayınevi ilk romanını basmayı kabul etti.', 'A small publishing house agreed to print her first novel. // Ein kleiner Verlag nahm ihren ersten Roman an. // Mala izdavačka kuća pristala je objaviti njen prvi roman.', 'yayınevi'),
    ],
    x: [
      M('word_matching', [['roman', 'novel // Roman // roman'], ['öykü', 'short story // Erzählung // pripovijetka'], ['dize', 'line of verse // Vers // stih'], ['üslup', 'style // Stil // stil'], ['çevirmen', 'translator // Übersetzer // prevodilac']]),
      K('word_categorization', [['people // Personen // ljudi', ['şair', 'yazar', 'çevirmen', 'okur']], ['texts // Texte // tekstovi', ['roman', 'öykü', 'şiir', 'çeviri']]]),
      M('definition_matching', [['şair', 'Şiir yazan kişi.'], ['yayınevi', 'Kitap basan ve satan şirket.'], ['eser', 'Bir sanatçının ortaya koyduğu iş: roman, tablo, beste…']]),
      C('vocabulary_in_context', 'Bu ___ İngilizceden Türkçeye çok başarılı bir şekilde çevrilmiş.', ['roman', 'dize', 'şair'], 0),
      I('vocabulary_recall', 'Turkish for "publishing house"? // Türkisch für „Verlag“? // Turski za „izdavačka kuća“?', 'yayınevi'),
    ],
  },
  2: {
    i: 'Reading: a short story written for this course (fictional author). Read for mood and detail. // Lesen: eine für den Kurs geschriebene Kurzgeschichte (fiktive Autorin). // Čitanje: kratka priča napisana za ovaj kurs (izmišljena autorica).',
    r: 'oyku roman uslup anlatici kahraman',
    v: [
      n('anlatım', 'narration|expression // die Darstellung|Erzählweise // pripovijedanje|izraz'),
      n('betimleme', 'description (literary) // die Beschreibung // opis|deskripcija'),
      n('imge', 'image (literary) // das Bild (literarisch) // slika|motiv'),
      n('tema', 'theme // das Thema // tema'),
      n('sahaf', 'second-hand bookseller // das Antiquariat // antikvarijat'),
    ],
    s: [
      s('Yazarın anlatımı çok akıcı.', 'The author\'s narration flows very well. // Die Erzählweise ist sehr flüssig. // Autorovo pripovijedanje je vrlo tečno.', 'anlatımı'),
      s('Romanın başındaki şehir betimlemesi çok canlı.', 'The description of the city at the start of the novel is very vivid. // Die Stadtbeschreibung am Anfang ist sehr lebendig. // Opis grada na početku romana vrlo je živ.', 'betimlemesi'),
      s('Öyküde deniz, özgürlüğün imgesi olarak kullanılıyor.', 'In the story the sea is used as an image of freedom. // Das Meer ist ein Bild der Freiheit. // U priči je more slika slobode.', 'imgesi'),
      s('Kitabın ana teması yalnızlık.', 'The book\'s main theme is loneliness. // Das Hauptthema ist Einsamkeit. // Glavna tema knjige je samoća.', 'teması'),
      s('Bu kitabı bir sahafta, yarı fiyatına buldum.', 'I found this book at a second-hand bookshop for half price. // Ich fand das Buch im Antiquariat zum halben Preis. // Ovu knjigu sam našao u antikvarijatu za pola cijene.', 'sahafta'),
    ],
    rd: rd('Son Vapur', 'story',
      'SON VAPUR\n(Bu öykü bu kurs için yazılmıştır; yazarı ve kişileri kurgusaldır.)\n\nAkşamın dokuzunda Kadıköy iskelesinde bekleyen kalabalık, her zamanki gibi telaşlıydı. Elinde eski bir kitap tutan yaşlı adam ise acele etmiyordu. Vapura en son o bindi ve her zaman oturduğu yere, arka güvertedeki tahta sıraya oturdu.\n\nKitabı otuz yıl önce bir sahaftan almıştı. Kapağı yırtılmış, sayfaları sararmıştı. İlk sayfasında, kurşun kalemle yazılmış birkaç kelime vardı: "Bu kitabı okuyan kişiye: Denizi seyretmeyi unutma." Kim yazmıştı, neden yazmıştı, hiç öğrenememişti. Ama otuz yıldır, her akşam aynı vapurda, aynı sırada oturup kitabın birkaç sayfasını okuyor, sonra da denizi seyrediyordu.\n\nO akşam yanına genç bir kadın oturdu. Kulağında kulaklıklar, elinde telefonu vardı. Vapur iskeleden ayrılırken kadın başını kaldırdı ve adamın elindeki kitaba baktı.\n\n"Bu kitap… Benim büyükannemin en sevdiği kitaptı," dedi şaşkınlıkla.\n\nAdam gülümsedi ve ilk sayfayı açıp ona uzattı. Kadın, kurşun kalemle yazılmış kelimeleri okuyunca bir süre hiçbir şey söyleyemedi. Sonra, sesi titreyerek, "Bu el yazısını tanıyorum," dedi. "Büyükannem bütün kitaplarına böyle notlar yazardı. Öldüğünde kitaplarını bir sahafa satmışlardı."\n\nİkisi de sustu. Vapur, ışıkları suya düşen şehrin ortasında ağır ağır ilerliyordu. Martılar, sanki onları dinliyormuş gibi güvertenin üstünde dönüyordu.\n\nKarşıya vardıklarında adam kitabı kadına uzattı. "Artık sizin," dedi. Kadın itiraz etmek istedi ama adam elini kaldırdı: "Ben yeterince okudum. Otuz yıl boyunca bana denizi hatırlatan birinin torununa vermek, kitabın da hakkı."\n\nErtesi akşam yaşlı adam yine son vapura bindi. Elinde kitap yoktu. Arka güvertedeki tahta sıraya oturdu ve hiç olmadığı kadar uzun süre denizi seyretti.',
      null,
      [
        q('main_idea', 'Öykünün ana teması nedir?', ['İnsanları ve zamanları birbirine bağlayan küçük tesadüfler', 'İstanbul\'da ulaşım sorunları', 'Sahafların ekonomik durumu'], 0),
        q('specific_information', 'Kitabın ilk sayfasında ne yazıyordu?', ['"Denizi seyretmeyi unutma."', 'Yazarın adı', 'Kitabın fiyatı'], 0),
        q('mc_comprehension', 'Genç kadın el yazısını neden tanıyor?', ['Büyükannesi kitaplarına böyle notlar yazardı.', 'Kendisi yazmıştı.', 'Bir okulda görmüştü.'], 0),
        q('true_false', 'Yaşlı adam kitabı kadına satıyor.', ['Doğru', 'Yanlış'], 1, 'He gives it to her as a gift. // Er schenkt es ihr. // Poklanja joj je.'),
        q('contextual_vocabulary', '"Kitabın da hakkı" ifadesi ne anlama geliyor?', ['Kitap da bunu hak ediyor', 'Kitabın yasal hakları var', 'Kitap çok pahalı'], 0),
      ],
      [['iskele', 'pier, ferry landing // Anlegestelle // pristanište'], ['güverte', 'deck // Deck // paluba'], ['sararmak', 'to turn yellow // vergilben // požutjeti'], ['kurşun kalem', 'pencil // Bleistift // grafitna olovka'], ['titremek', 'to tremble // zittern // drhtati'], ['martı', 'seagull // Möwe // galeb'], ['itiraz etmek', 'to object // widersprechen // usprotiviti se']]),
    x: [
      O('sentence_ordering', 'Put the events in order. // Ordne die Ereignisse. // Poredaj događaje.', 'Adam kitabı bir sahaftan aldı. || Otuz yıl boyunca vapurda kitabı okudu. || Genç bir kadın yanına oturdu. || Kadın el yazısını tanıdı. || Adam kitabı kadına verdi. || Ertesi akşam kitapsız denizi seyretti.'),
      C('long_reading', 'Son paragraftaki "Elinde kitap yoktu" cümlesi ne düşündürüyor?', ['Adam kitabın notunu artık kendisi uyguluyor: denizi seyrediyor.', 'Adam kitabı kaybetmiş.', 'Adam artık vapura binmiyor.'], 0),
      M('word_matching', [['iskele', 'pier // Anlegestelle // pristanište'], ['güverte', 'deck // Deck // paluba'], ['martı', 'seagull // Möwe // galeb'], ['sararmak', 'to yellow // vergilben // požutjeti']]),
      W('open_question', 'Which image in the story do you find strongest (the sea, the pencil note, the last ferry…)? Why? (Turkish, 4–6 sentences) // Welches Bild ist am stärksten? // Koja slika je najjača?', 50, 100, 'Bence en güçlü imge, kurşun kalemle yazılmış not. Silinebilecek kadar zayıf bir yazı, otuz yıl boyunca bir insanın hayatını etkiliyor. Ayrıca bu not, iki yabancıyı birbirine bağlıyor. Deniz de önemli, çünkü öykünün başında da sonunda da var.', ['an image // ein Bild // slika', 'reason // Begründung // razlog']),
    ],
  },
  3: {
    i: 'Complex relative clauses: the possessor and postpositions inside a participle: üzerinde çalıştığım proje, babası doktor olan arkadaşım. // Komplexe Relativsätze. // Složene relativne rečenice.',
    r: 'tema imge betimleme',
    v: [
      vb('kaleme almak', 'kaleme alıyorum', 'to write|to pen // verfassen // napisati|staviti na papir'),
      vb('esinlenmek', 'esinleniyorum', 'to be inspired (by) // sich inspirieren lassen // nadahnuti se'),
    ],
    s: [
      s('Yazar bu romanı sürgündeyken kaleme almış.', 'The author wrote this novel while in exile. // Der Autor verfasste den Roman im Exil. // Autor je ovaj roman napisao u izgnanstvu.', 'kaleme almış'),
      s('Şair, çocukken dinlediği türkülerden esinlenmiş.', 'The poet was inspired by folk songs he heard as a child. // Der Dichter ließ sich von Volksliedern inspirieren. // Pjesnik je bio nadahnut narodnim pjesmama koje je slušao kao dijete.', 'esinlenmiş'),
    ],
    g: gn('tr-g-complex-relative-clauses', 'Turkish relative clauses can relativise almost any part of a sentence. 1) Object of a postposition: the postposition stays inside, with a possessive: üzerinde çalıştığım proje (the project I\'m working on), hakkında konuştuğumuz kitap (the book we talked about), birlikte büyüdüğüm arkadaş. 2) The possessor ("whose"): use -An and keep the possessive on the possessed noun: babası doktor olan arkadaşım (my friend whose father is a doctor), kapısı kırık ev, romanları çevrilen yazar (the writer whose novels are translated). 3) Place/time: doğduğum şehir, tanıştığımız gün. 4) Headless: okuduklarım (the things I read), gelenler (those who came). // Relativsätze können fast jedes Satzglied beziehen. 1) Postposition bleibt drin, mit Possessiv: üzerinde çalıştığım proje, hakkında konuştuğumuz kitap. 2) „dessen/deren“: -An + Possessiv am Besitz: babası doktor olan arkadaşım, romanları çevrilen yazar. 3) Ort/Zeit: doğduğum şehir. 4) Ohne Bezugswort: okuduklarım, gelenler. // Relativne rečenice mogu se odnositi na gotovo svaki dio rečenice. 1) Postpozicija ostaje unutra, s posvojnim nastavkom: üzerinde çalıştığım proje, hakkında konuştuğumuz kitap. 2) „čiji“: -An + posvojni na posjedovanom: babası doktor olan arkadaşım, romanları çevrilen yazar. 3) Mjesto/vrijeme: doğduğum şehir. 4) Bez imenice: okuduklarım, gelenler.', [
      ['Hakkında tez yazdığım şair, 1950\'lerde ölmüş.', 'The poet I wrote my thesis about died in the 1950s. // Der Dichter, über den ich meine Arbeit schrieb, starb in den 1950ern. // Pjesnik o kojem sam pisao tezu umro je pedesetih.'],
      ['Kitapları kırk dile çevrilen yazar, bugün bir söyleşi verecek.', 'The writer whose books have been translated into forty languages will give a talk today. // Der Autor, dessen Bücher in vierzig Sprachen übersetzt wurden, spricht heute. // Pisac čije su knjige prevedene na četrdeset jezika danas drži razgovor.'],
    ]),
    x: [
      M('word_matching', [['üzerinde çalıştığım proje', 'the project I\'m working on // das Projekt, an dem ich arbeite // projekat na kojem radim'], ['babası doktor olan arkadaşım', 'my friend whose father is a doctor // mein Freund, dessen Vater Arzt ist // moj prijatelj čiji je otac doktor'], ['birlikte büyüdüğüm kuzenim', 'the cousin I grew up with // die Cousine, mit der ich aufwuchs // rođak s kojim sam odrastao'], ['okuduklarım', 'the things I read // das, was ich lese // ono što čitam']]),
      Z('affix_exercise', 'Hakkında konuş___ kitabı aldım. · Annesi öğretmen ol___ bir çocuk. · Romanlar___ çevrilen yazar geliyor.', ['tuğumuz :: tuğumuz,an,acak', 'an :: an,duğu,du', 'ı :: ı,ın,a']),
      C('correct_sentence_selection', '"the city where I was born" // „die Stadt, in der ich geboren wurde“ // „grad u kojem sam rođen“', ['doğduğum şehir', 'doğan şehrim', 'şehirde doğduğum'], 0),
      I('sentence_transformation', 'Join with a relative clause: Bir yazarla tanıştım. Yazarın kitapları çok satıyor. → … yazarla tanıştım. // Verbinde. // Spoji.', 'Kitapları çok satan bir yazarla tanıştım.|Kitapları çok satan yazarla tanıştım.'),
      I('translate_sentence', 'Translate: the book we talked about // Übersetze. // Prevedi.', 'hakkında konuştuğumuz kitap|hakkında konuştuğumuz kitabı'),
    ],
  },
  4: {
    i: 'Listening: a (fictional) author reads from her new book and answers questions. // Hören: eine (fiktive) Autorin liest. // Slušanje: (izmišljena) autorica čita.',
    r: 'yazar okur kaleme-almak esinlenmek',
    v: [
      n('söyleşi', 'talk|interview|conversation (public) // das Gespräch|Interview // razgovor|intervju'),
      ph('okur kitlesi', 'readership // die Leserschaft // čitalačka publika'),
      ph('çok satan', 'bestselling|bestseller // der Bestseller // bestseler'),
      n('ilham', 'inspiration // die Inspiration // inspiracija|nadahnuće'),
    ],
    s: [
      s('Söyleşiden sonra yazar kitaplarını imzaladı.', 'After the talk the writer signed her books. // Nach dem Gespräch signierte die Autorin. // Nakon razgovora autorica je potpisivala knjige.', 'Söyleşiden'),
      s('Polisiye romanların geniş bir okur kitlesi var.', 'Crime novels have a wide readership. // Krimis haben eine große Leserschaft. // Kriminalistički romani imaju široku čitalačku publiku.', 'okur kitlesi'),
      s('Çok satan kitaplar her zaman iyi kitaplar değildir.', 'Bestsellers aren\'t always good books. // Bestseller sind nicht immer gute Bücher. // Bestseleri nisu uvijek dobre knjige.', 'Çok satan'),
      s('İlham beklemek yerine her sabah yazıyorum.', 'Instead of waiting for inspiration, I write every morning. // Statt auf Inspiration zu warten, schreibe ich jeden Morgen. // Umjesto da čekam inspiraciju, pišem svako jutro.', 'İlham'),
    ],
    x: [
      C('extended_listening', 'Where does the author get her ideas? // Woher hat sie ihre Ideen? // Odakle autorici ideje?', ['from conversations she overhears on public transport // aus belauschten Gesprächen in Bus und Fähre // iz razgovora koje čuje u prevozu', 'from dreams // aus Träumen // iz snova', 'from newspapers only // nur aus Zeitungen // samo iz novina'], 0, { a: '(Kurgusal bir söyleşi.) Sunucu: Yeni kitabınız "Son Vapur" büyük ilgi gördü. Öykülerinizin fikirleri nereden geliyor? Yazar: Çoğunlukla toplu taşımadan! Otobüste, vapurda insanların konuştuklarını dinlerim. Kulağıma çalınan bir cümle bazen bütün bir öykünün başlangıcı oluyor. Sunucu: İlham gelmezse ne yapıyorsunuz? Yazar: İlhama pek güvenmem. Her sabah iki saat yazarım; yazdıklarımın çoğunu sonra silerim ama kalan birkaç sayfa, o güne yeter. Sunucu: Genç yazarlara tavsiyeniz? Yazar: Çok okusunlar. Ve beğendikleri yazarları taklit etmekten korkmasınlar; kendi sesleri zamanla gelir.' }),
      C('listen_select', 'How long does she write each morning? // Wie lange schreibt sie morgens? // Koliko piše svako jutro?', ['two hours // zwei Stunden // dva sata', 'five hours // fünf Stunden // pet sati', 'only when inspired // nur mit Inspiration // samo kad je nadahnuta'], 0, { a: 'İlhama pek güvenmem. Her sabah iki saat yazarım.' }),
      C('speaker_intention', '"Beğendikleri yazarları taklit etmekten korkmasınlar." – what is the advice? // Was ist der Rat? // Koji je savjet?', ['imitation is a normal step towards your own voice // Nachahmen ist ein normaler Schritt // oponašanje je normalan korak', 'never read others // nie andere lesen // nikad ne čitati druge', 'copy famous books // berühmte Bücher kopieren // kopirati poznate knjige'], 0, { a: 'Çok okusunlar. Ve beğendikleri yazarları taklit etmekten korkmasınlar; kendi sesleri zamanla gelir.' }),
      Z('listen_complete', 'Yazdıklarımın çoğunu sonra ___ ama kalan birkaç sayfa, o güne yeter.', ['silerim :: silerim,okurum,satarım'], null, { a: 'Yazdıklarımın çoğunu sonra silerim ama kalan birkaç sayfa, o güne yeter.' }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Kulağıma çalınan bir cümle bazen bütün bir öykünün başlangıcı oluyor.', { a: 'Kulağıma çalınan bir cümle bazen bütün bir öykünün başlangıcı oluyor.' }),
    ],
  },
  5: {
    i: 'Writing: a short scene with dialogue and description. // Schreiben: eine kurze Szene. // Pisanje: kratka scena.',
    r: 'betimleme imge anlatim uslup',
    v: [
      vb('betimlemek', 'betimliyorum', 'to describe (vividly) // beschreiben|schildern // opisati'),
      ph('iç ses', 'inner voice // die innere Stimme // unutrašnji glas'),
      adj('gerçekçi', 'realistic // realistisch // realističan'),
    ],
    s: [
      s('Yazar, mahalleyi o kadar iyi betimliyor ki sokakları görebiliyorsunuz.', 'The writer describes the neighbourhood so well you can see the streets. // Die Autorin schildert das Viertel so gut, dass man die Straßen sieht. // Pisac tako dobro opisuje mahalu da možete vidjeti ulice.', 'betimliyor'),
      s('Karakterin iç sesi italik harflerle yazılmış.', 'The character\'s inner voice is written in italics. // Die innere Stimme steht kursiv. // Unutrašnji glas lika napisan je kurzivom.', 'iç sesi'),
      s('Diyaloglar çok gerçekçi, sanki birini dinliyorsunuz.', 'The dialogues are very realistic, as if you were listening to someone. // Die Dialoge sind sehr realistisch. // Dijalozi su vrlo realistični, kao da nekoga slušate.', 'gerçekçi'),
    ],
    x: [
      K('word_categorization', [['telling // erzählen // govoriti', ['Ali çok üzgündü.', 'Hava soğuktu.']], ['showing // zeigen // pokazivati', ['Ali bardağı masaya bıraktı ve pencereye döndü.', 'Nefesi camda küçük bir bulut bıraktı.']]], { i: 'Show, don\'t tell: which sentences "show"? // Zeigen statt sagen. // Pokaži, ne reci.' }),
      I('sentence_transformation', 'Rewrite with a relative clause to add detail: Kadın bir kitap okuyordu. (kapağı yırtık) → Kadın … // Mit Relativsatz. // S relativnom rečenicom.', 'Kadın kapağı yırtık bir kitap okuyordu.|Kadın kapağı yırtık olan bir kitap okuyordu.'),
      W('story', 'Write a short scene (150–200 words): two people meet in an unexpected place (a ferry, a bookshop, a waiting room). Include description (betimleme), at least 4 lines of dialogue, and two complex relative clauses (e.g. üzerinde oturduğu bank, gözleri yorgun olan adam). // Schreibe eine kurze Szene (150–200 Wörter). // Napiši kratku scenu (150–200 riječi).', 150, 200, 'Bu sahne kurgusaldır.\n\nBekleme salonu, duvarları yıllardır boyanmamış küçük bir odaydı. Köşede, ceketinin düğmeleri eksik olan yaşlı bir adam oturuyordu. Kapı açıldı ve elinde ıslak bir şemsiye tutan genç bir kız içeri girdi.\n\n"Burası boş mu?" diye sordu.\n"Boş," dedi adam. "Ama dikkat edin, sandalyenin bir ayağı sallanıyor."\nKız gülümsedi. "Bu hastanede sallanmayan bir şey var mı ki?"\n"Doktorlar," dedi adam. "Onlar hiç sallanmaz. Taş gibidirler."\n\nİkisi de güldü. Kız, çantasından üzerinde adının yazdığı bir kâğıt çıkardı ve sıkıca tuttu. Adam bunu gördü ama bir şey sormadı. Sadece yanındaki gazeteyi katladı ve kıza uzattı.\n"Bekleme uzun sürer," dedi. "Bulmacayı birlikte çözelim mi?"\n\nKız bir an düşündü. Sonra kalemi aldı.', ['description // Beschreibung // opis', '4+ dialogue lines // 4+ Dialogzeilen // 4+ replike', '2 complex relative clauses // 2 komplexe Relativsätze // 2 složene relativne rečenice'], { rubric: ['task', 'grammar', 'vocabulary', 'coherence'] }),
    ],
  },
  6: {
    i: 'Dialogue: a book club discusses a novel – agreeing, disagreeing politely. // Dialog: ein Buchclub. // Dijalog: čitalački klub.',
    r: 'roman tema uslup karakter okur',
    v: [
      ph('kitap kulübü', 'book club // der Buchclub // čitalački klub'),
      ph('karakter gelişimi', 'character development // die Figurenentwicklung // razvoj lika'),
      n('sembol', 'symbol // das Symbol // simbol'),
      ph('altını çizmek', 'to underline|to emphasise // unterstreichen|betonen // podvući|naglasiti'),
    ],
    s: [
      s('Kitap kulübümüz ayda bir toplanıyor.', 'Our book club meets once a month. // Unser Buchclub trifft sich monatlich. // Naš čitalački klub se sastaje jednom mjesečno.', 'Kitap kulübümüz'),
      s('Romanda karakter gelişimi çok başarılı.', 'The character development in the novel is very successful. // Die Figurenentwicklung ist sehr gelungen. // Razvoj likova u romanu je vrlo uspješan.', 'karakter gelişimi'),
      s('Kırmızı kapı, romanda bir sembol olarak kullanılıyor.', 'The red door is used as a symbol in the novel. // Die rote Tür ist ein Symbol. // Crvena vrata su simbol u romanu.', 'sembol'),
      s('Yazar, yalnızlığın şehir hayatıyla ilişkisinin altını çiziyor.', 'The author emphasises how loneliness relates to city life. // Die Autorin betont den Zusammenhang von Einsamkeit und Stadtleben. // Autorica naglašava vezu samoće i gradskog života.', 'altını çiziyor'),
    ],
    d: dl('Kitap kulübü // Buchclub // Čitalački klub', 'Four friends discuss a (fictional) novel, "Kırmızı Kapı". // Vier Freunde diskutieren einen (fiktiven) Roman. // Četvoro prijatelja razgovara o (izmišljenom) romanu.', [
      ['Defne', 'Evet, başlayalım. Bu ayki kitabımız "Kırmızı Kapı". Kim başlamak ister?', 'Right, let\'s start. This month\'s book is "The Red Door". Who wants to start? // Gut, fangen wir an. Unser Buch diesen Monat ist „Die rote Tür“. Wer beginnt? // Hajde da počnemo. Ovomjesečna knjiga je „Crvena vrata“. Ko želi početi?'],
      ['Okan', 'Ben başlayayım. Açıkçası ilk yüz sayfada zorlandım. Betimlemeler çok uzundu, sanki hiçbir şey olmuyormuş gibi geldi.', 'I\'ll start. Honestly, I struggled with the first hundred pages. The descriptions were very long; it felt as if nothing was happening. // Ich fange an. Ehrlich gesagt hatte ich mit den ersten hundert Seiten Mühe. Die Beschreibungen waren lang, als passiere nichts. // Ja ću početi. Iskreno, mučio sam se s prvih sto stranica. Opisi su bili dugi, kao da se ništa ne dešava.'],
      ['Mina', 'Anlıyorum, ama ben tam tersini düşünüyorum. O sakin başlangıç olmasa, karakter gelişimini bu kadar iyi hissedemezdik. Annesini kaybeden o küçük kızın yavaş yavaş güçlenmesi, bence kitabın kalbi.', 'I understand, but I think quite the opposite. Without that calm beginning we couldn\'t feel the character development so well. The way the little girl who loses her mother slowly grows stronger is, I think, the heart of the book. // Verstehe, aber ich sehe es genau andersherum. Ohne den ruhigen Anfang würden wir die Entwicklung nicht so spüren. Wie das Mädchen, das seine Mutter verliert, langsam stärker wird, ist das Herz des Buches. // Razumijem, ali ja mislim upravo suprotno. Bez tog mirnog početka ne bismo tako dobro osjetili razvoj lika. To kako djevojčica koja izgubi majku polako jača, po meni je srce knjige.'],
      ['Okan', 'Haklı olabilirsin. Ama kırmızı kapının neyi simgelediğini hâlâ tam anlamadım.', 'You may be right. But I still don\'t quite understand what the red door symbolises. // Mag sein. Aber was die rote Tür symbolisiert, verstehe ich immer noch nicht. // Možda si u pravu. Ali još ne razumijem šta crvena vrata simbolizuju.'],
      ['Emre', 'Bence kapı, kızın açmaya korktuğu geçmişin sembolü. Son bölümde kapıyı açtığında, aslında annesinin ölümüyle yüzleşiyor.', 'I think the door is a symbol of the past the girl is afraid to open. When she opens it in the last chapter, she is actually facing her mother\'s death. // Ich glaube, die Tür steht für die Vergangenheit, die sie nicht zu öffnen wagt. Im letzten Kapitel stellt sie sich dem Tod der Mutter. // Mislim da su vrata simbol prošlosti koju se djevojčica boji otvoriti. Kad ih u posljednjem poglavlju otvori, zapravo se suočava s majčinom smrću.'],
      ['Defne', 'Katılıyorum. Yazar bunu hiç açıkça söylemiyor ama sürekli altını çiziyor: Kapının rengi her bölümde biraz daha soluyor.', 'I agree. The author never says it openly, but keeps emphasising it: the colour of the door fades a little more in every chapter. // Stimme zu. Die Autorin sagt es nie offen, betont es aber: Die Farbe verblasst von Kapitel zu Kapitel. // Slažem se. Autorica to nikad ne kaže otvoreno, ali stalno naglašava: boja vrata u svakom poglavlju malo više blijedi.'],
      ['Okan', 'Vay, bunu hiç fark etmemiştim! Galiba kitabı bir daha okumam gerekecek.', 'Wow, I hadn\'t noticed that at all! I guess I\'ll have to read the book again. // Wow, das war mir nicht aufgefallen! Ich muss es wohl nochmal lesen. // Vau, to uopšte nisam primijetio! Izgleda da ću morati ponovo pročitati knjigu.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What was Okan\'s problem with the book? // Was störte Okan? // Šta je Okanu smetalo?', ['the long descriptions at the start // die langen Beschreibungen am Anfang // dugi opisi na početku', 'the ending // das Ende // kraj', 'the translation // die Übersetzung // prijevod'], 0),
      C('dialogue_comprehension', 'According to Emre, what does the red door symbolise? // Was symbolisiert die Tür? // Šta simbolizuju vrata?', ['the past the girl is afraid to face // die Vergangenheit, vor der sie Angst hat // prošlost s kojom se boji suočiti', 'a new house // ein neues Haus // novu kuću', 'love // die Liebe // ljubav'], 0),
      C('speaker_intention', 'Mina: "Anlıyorum, ama ben tam tersini düşünüyorum." – function? // Funktion? // Funkcija?', ['polite disagreement // höflicher Widerspruch // pristojno neslaganje', 'full agreement // volle Zustimmung // potpuno slaganje', 'a question // eine Frage // pitanje'], 0),
      K('word_categorization', [['agreeing // zustimmen // slaganje', ['Katılıyorum.', 'Haklı olabilirsin.', 'Ben de öyle düşünüyorum.']], ['disagreeing politely // höflich widersprechen // pristojno neslaganje', ['Anlıyorum, ama…', 'Ben tam tersini düşünüyorum.', 'Pek emin değilim.']]]),
      R('roleplay', 'Book club: give your opinion on a book everyone read, react to a friend who disagrees. // Buchclub: Meinung äußern. // Čitalački klub: izrazi mišljenje.', [
        ['Arkadaş', 'Bence bu romanın sonu çok kötüydü. Yazar aceleye getirmiş.', 'I think the ending of this novel was really bad. The author rushed it. // Das Ende war schlecht, zu schnell. // Mislim da je kraj ovog romana bio loš. Autor je požurio.'],
        ['Sen', 'Anlıyorum, ama bence açık bir son okura düşünme alanı bırakıyor.', { o: ['Anlıyorum, ama bence açık bir son okura düşünme alanı bırakıyor.', 'Yanlış düşünüyorsun, susmalısın.', 'Hangi roman?'], c: 0 }],
        ['Arkadaş', 'Belki. Peki sana göre en güçlü karakter kimdi?', 'Maybe. And who was the strongest character for you? // Vielleicht. Wer war für dich die stärkste Figur? // Možda. A ko je za tebe bio najjači lik?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Stacked participles: relative clauses inside relative clauses, and long noun phrases in written Turkish. // Gestapelte Partizipien. // Nagomilani participi.',
    r: 'kaleme-almak esinlenmek sembol tema',
    v: [
      n('başyapıt', 'masterpiece // das Meisterwerk // remek-djelo'),
      adj('çağdaş', 'contemporary // zeitgenössisch // savremen'),
      n('mecaz', 'figurative meaning|metaphor // die übertragene Bedeutung // preneseno značenje'),
    ],
    s: [
      s('Herkesin başyapıt dediği kitabı ben pek sevmedim.', 'I didn\'t much like the book everyone calls a masterpiece. // Das Buch, das alle Meisterwerk nennen, mochte ich nicht. // Knjiga koju svi zovu remek-djelom meni se baš nije svidjela.', 'başyapıt'),
      s('Çağdaş Türk edebiyatında kadın yazarların sayısı arttı.', 'The number of women writers in contemporary Turkish literature has increased. // In der zeitgenössischen türkischen Literatur gibt es mehr Autorinnen. // U savremenoj turskoj književnosti povećao se broj spisateljica.', 'Çağdaş'),
      s('"Taş kalpli" ifadesi mecazdır.', 'The expression "stone-hearted" is figurative. // „Herz aus Stein“ ist übertragen gemeint. // Izraz „kamenog srca“ je u prenesenom značenju.', 'mecazdır'),
    ],
    g: gn('tr-g-complex-relative-clauses', 'In literary and formal Turkish, participles can be stacked: a relative clause can contain another one, and everything stands before the noun. Read from right to left: [[annesinin ona hediye ettiği] kitabı okuyan] çocuk = the child who is reading the book that his mother gave him. [[yıllarca üzerinde çalıştığı] romanı nihayet yayımlanan] yazar = the writer whose novel, which she worked on for years, has finally been published. Tips: 1) find the final noun; 2) find the main participle (-An / -DIK / -AcAK) just before it; 3) unpack inner clauses one by one. In speech, long stacks are often split: Çocuk bir kitap okuyordu; kitabı annesi hediye etmişti. // Im Schrift- und Literaturtürkisch werden Partizipien gestapelt; alles steht vor dem Nomen. Von rechts lesen: [[annesinin ona hediye ettiği] kitabı okuyan] çocuk = das Kind, das das Buch liest, das ihm die Mutter schenkte. Tipp: Endnomen finden, Hauptpartizip davor, innere Sätze auflösen. Mündlich oft aufgeteilt. // U književnom i formalnom turskom participi se gomilaju; sve stoji ispred imenice. Čitaj zdesna: [[annesinin ona hediye ettiği] kitabı okuyan] çocuk = dijete koje čita knjigu koju mu je majka poklonila. Savjet: nađi krajnju imenicu, glavni particip ispred nje, pa razloži unutrašnje rečenice. U govoru se često dijeli.', [
      ['Çocukken dedemin bana okuduğu masalları anlatan bu kitap, çok satanlar listesinde.', 'This book, which tells the tales my grandfather read to me as a child, is on the bestseller list. // Dieses Buch, das die Märchen erzählt, die mir mein Großvater vorlas, ist ein Bestseller. // Ova knjiga, koja priča bajke koje mi je djed čitao u djetinjstvu, na listi je bestselera.'],
      ['Yazarın gençken yaşadığı mahallede geçen roman filme uyarlandı.', 'The novel set in the neighbourhood where the author lived when young was adapted into a film. // Der Roman, der im Viertel spielt, in dem der Autor als junger Mann lebte, wurde verfilmt. // Roman koji se odvija u mahali u kojoj je autor živio u mladosti adaptiran je u film.'],
    ]),
    x: [
      O('word_ordering', 'Build: "the student who is reading the book her teacher recommended" // Bilde die Phrase. // Složi frazu.', 'öğretmeninin önerdiği kitabı okuyan öğrenci'),
      C('correct_sentence_selection', 'What does "Babasının yazdığı mektupları saklayan kadın" mean? // Was bedeutet das? // Šta znači?', ['the woman who keeps the letters her father wrote // die Frau, die die Briefe ihres Vaters aufbewahrt // žena koja čuva pisma koja je otac napisao', 'the woman whose father keeps letters // die Frau, deren Vater Briefe aufhebt // žena čiji otac čuva pisma', 'the father who writes to the woman // der Vater, der der Frau schreibt // otac koji piše ženi'], 0),
      I('sentence_transformation', 'Combine into one noun phrase: Yazar bir roman yazdı. Roman yirmi dile çevrildi. Yazar bugün geliyor. → … yazar bugün geliyor. // Verbinde. // Spoji.', 'Yazdığı roman yirmi dile çevrilen yazar bugün geliyor.|Yazdığı romanı yirmi dile çevrilen yazar bugün geliyor.'),
      Z('multiple_blanks', 'Yıllarca üzerinde çalış___ romanı nihayet yayımla___ yazar çok mutlu. Çocukken yaşa___ şehri anlatıyor.', ['tığı :: tığı,an,acak', 'nan :: nan,ndığı,yacak', 'dığı :: dığı,yan,mış']),
      C('mc_comprehension', 'In speech, how might you split "Annesinin ona hediye ettiği kitabı okuyan çocuk"? // Wie aufteilen? // Kako podijeliti?', ['Çocuk bir kitap okuyor; kitabı ona annesi hediye etmiş.', 'Çocuk annesi okuyor.', 'Kitap çocuğu hediye etti.'], 0),
    ],
  },
  8: {
    i: 'Culture: names from Turkish literature – Nazım Hikmet, Sait Faik, Orhan Pamuk – and a bridge to Bosnian literature. // Kultur: Namen der türkischen Literatur. // Kultura: imena turske književnosti.',
    r: 'sair roman oyku eser ceviri basyapit',
    v: [
      ph('serbest şiir', 'free verse // freie Verse // slobodni stih'),
      n('hikâyeci', 'short-story writer|storyteller // der Erzähler|Kurzgeschichtenautor // pripovjedač'),
      ph('edebiyat ödülü', 'literary prize // der Literaturpreis // književna nagrada'),
    ],
    s: [
      s('Nazım Hikmet, Türk şiirinde serbest şiirin öncülerindendir.', 'Nazım Hikmet is one of the pioneers of free verse in Turkish poetry. // Nazım Hikmet gehört zu den Pionieren freier Verse. // Nazım Hikmet je jedan od pionira slobodnog stiha u turskoj poeziji.', 'serbest şiirin'),
      s('Sait Faik, İstanbul\'un sıradan insanlarını anlatan bir hikâyeciydi.', 'Sait Faik was a short-story writer who portrayed the ordinary people of Istanbul. // Sait Faik war ein Erzähler der einfachen Istanbuler. // Sait Faik je bio pripovjedač koji je opisivao obične ljude Istanbula.', 'hikâyeciydi'),
      s('Adına verilen edebiyat ödülü, genç yazarlar için önemli.', 'The literary prize named after him is important for young writers. // Der nach ihm benannte Literaturpreis ist wichtig für junge Autoren. // Književna nagrada nazvana po njemu važna je za mlade pisce.', 'edebiyat ödülü'),
    ],
    c: 'Three names every Turkish learner meets sooner or later: **Nazım Hikmet** (1902–1963) is probably Turkey\'s most famous modern poet. He was a pioneer of free verse (serbest şiir) in Turkish, spent many years in prison for political reasons and died in exile in Moscow. His works, such as "Memleketimden İnsan Manzaraları", are widely read today and many of his poems became songs. **Sait Faik Abasıyanık** (1906–1954) is a master of the Turkish short story. He wrote about fishermen, workers, children and outsiders of Istanbul, especially on Burgazada, one of the Princes\' Islands, where his house is now a museum; a well-known literary prize for short stories carries his name. **Orhan Pamuk** (b. 1952, Istanbul) received the Nobel Prize in Literature in 2006. His novels, such as "Benim Adım Kırmızı" (My Name Is Red), "Kar" (Snow) and "Masumiyet Müzesi" (The Museum of Innocence), have been translated into many languages; there is even a real Museum of Innocence in Istanbul. A bridge to Bosnia: **Ivo Andrić** received the Nobel Prize in 1961; his novel "Na Drini ćuprija" tells the story of the Višegrad bridge built in the Ottoman period by order of Grand Vizier Mehmed Paša Sokolović, and **Meša Selimović\'s** "Derviš i smrt" is set in an Ottoman-era Bosnian town. Both books exist in Turkish translation – "Drina Köprüsü" and "Derviş ve Ölüm". // Drei Namen, die Türkischlernenden begegnen: **Nazım Hikmet** (1902–1963), wohl der bekannteste moderne Dichter der Türkei, Pionier der freien Verse, verbrachte viele Jahre aus politischen Gründen im Gefängnis und starb im Exil in Moskau; Werke wie „Memleketimden İnsan Manzaraları“ werden viel gelesen, viele Gedichte wurden vertont. **Sait Faik Abasıyanık** (1906–1954), Meister der Kurzgeschichte, schrieb über Fischer, Arbeiter, Kinder und Außenseiter Istanbuls, besonders auf Burgazada (Prinzeninseln), wo sein Haus heute ein Museum ist; ein bekannter Erzählpreis trägt seinen Namen. **Orhan Pamuk** (geb. 1952, Istanbul) erhielt 2006 den Literaturnobelpreis; Romane wie „Rot ist mein Name“, „Schnee“ und „Das Museum der Unschuld“ wurden vielfach übersetzt, in Istanbul gibt es sogar ein echtes Museum der Unschuld. Brücke nach Bosnien: **Ivo Andrić** erhielt 1961 den Nobelpreis; „Die Brücke über die Drina“ erzählt die Geschichte der Brücke von Višegrad, die in osmanischer Zeit auf Anordnung des Großwesirs Mehmed Paša Sokolović gebaut wurde, und **Meša Selimovićs** „Der Derwisch und der Tod“ spielt in einer bosnischen Stadt der osmanischen Zeit. Beide gibt es auf Türkisch: „Drina Köprüsü“, „Derviş ve Ölüm“. // Tri imena koja svaki učenik turskog prije ili kasnije sretne: **Nazım Hikmet** (1902–1963), vjerovatno najpoznatiji moderni turski pjesnik, pionir slobodnog stiha, proveo je mnogo godina u zatvoru iz političkih razloga i umro u izgnanstvu u Moskvi; djela poput „Memleketimden İnsan Manzaraları“ i danas se mnogo čitaju, a mnoge pjesme su uglazbljene. **Sait Faik Abasıyanık** (1906–1954), majstor kratke priče, pisao je o ribarima, radnicima, djeci i marginalcima Istanbula, posebno na Burgazadi (Prinčevska ostrva), gdje je njegova kuća danas muzej; poznata nagrada za kratku priču nosi njegovo ime. **Orhan Pamuk** (rođen 1952. u Istanbulu) dobio je Nobelovu nagradu za književnost 2006; romani „Zovem se Crvena“, „Snijeg“ i „Muzej nevinosti“ prevedeni su na mnoge jezike, a u Istanbulu postoji i pravi Muzej nevinosti. Most prema Bosni: **Ivo Andrić** dobio je Nobelovu nagradu 1961; „Na Drini ćuprija“ priča o višegradskom mostu sagrađenom u osmanskom periodu po naredbi velikog vezira Mehmed-paše Sokolovića, a „Derviš i smrt“ **Meše Selimovića** smješten je u bosanski grad osmanskog doba. Obje knjige postoje na turskom: „Drina Köprüsü“ i „Derviş ve Ölüm“.',
    x: [
      M('word_matching', [['Nazım Hikmet', 'poet, free verse // Dichter, freie Verse // pjesnik, slobodni stih'], ['Sait Faik', 'short stories, Burgazada // Erzählungen, Burgazada // pripovijetke, Burgazada'], ['Orhan Pamuk', 'Nobel Prize 2006 // Nobelpreis 2006 // Nobelova nagrada 2006'], ['Ivo Andrić', '"Na Drini ćuprija" // „Die Brücke über die Drina“ // „Na Drini ćuprija“']]),
      C('true_false', 'Sait Faik\'s house on Burgazada is a museum today. // Sait Faiks Haus ist heute ein Museum. // Kuća Saita Faika danas je muzej.', TF, 0),
      C('mc_comprehension', 'What is the Turkish title of "Na Drini ćuprija"? // Türkischer Titel? // Turski naslov?', ['Drina Köprüsü', 'Derviş ve Ölüm', 'Masumiyet Müzesi'], 0),
      W('short_message', 'Write a short social-media post (50–80 words) recommending a book by a Turkish or Bosnian author you know (or would like to read). Use one relative clause with a postposition (hakkında…, üzerine…). // Kurzer Post mit Buchempfehlung. // Kratka objava s preporukom knjige.', 50, 80, 'Bu ay okuduğum kitap: Sait Faik\'in öyküleri. İstanbul\'un balıkçılarını, çocuklarını ve yalnız insanlarını anlatan bu kısa öyküler, sanki bir fotoğraf albümü gibi. Hakkında çok şey duyduğum Burgazada\'yı da merak ettim, yazın gitmeyi düşünüyorum. Kısa ve sade bir dil arıyorsanız tavsiye ederim! #kitapönerisi', ['recommendation // Empfehlung // preporuka', 'relative clause with postposition // Relativsatz mit Postposition // relativna rečenica s postpozicijom']),
    ],
  },
  9: {
    i: 'Speaking: presenting your favourite book. // Sprechen: dein Lieblingsbuch vorstellen. // Govor: predstavljanje omiljene knjige.',
    r: 'roman tema karakter-gelisimi uslup sembol',
    v: [
      ph('arka kapak', 'back cover (blurb) // der Klappentext // poleđina korica'),
      vb('yorumlamak', 'yorumluyorum', 'to interpret // interpretieren|deuten // tumačiti'),
    ],
    s: [
      s('Arka kapaktaki yazı beni hemen yakaladı.', 'The blurb on the back cover hooked me straight away. // Der Klappentext hat mich sofort gepackt. // Tekst na poleđini korica odmah me privukao.', 'Arka kapaktaki'),
      s('Romanın sonunu herkes farklı yorumluyor.', 'Everyone interprets the end of the novel differently. // Jeder deutet das Ende anders. // Svako drugačije tumači kraj romana.', 'yorumluyor'),
    ],
    x: [
      P('presentation', { q: 'Present your favourite book (1–2 min): author, genre, setting, main character, theme, style, and why it matters to you. Use two complex relative clauses. // Stelle dein Lieblingsbuch vor. // Predstavi omiljenu knjigu.', m: 'En sevdiğim kitap, Meša Selimović\'in "Derviş ve Ölüm" romanı. Roman, Osmanlı döneminde bir Bosna kasabasında geçiyor. Ana karakter, kardeşi haksız yere tutuklanan bir derviş, Ahmet Nurettin. Kitabın teması adalet, korku ve insanın kendisiyle hesaplaşması. Üslubu biraz ağır ama çok şiirsel; bazı cümlelerin altını tekrar tekrar çizdim. Bu kitap benim için önemli, çünkü hakkında hiç düşünmediğim soruları sormamı sağladı. Türkçe çevirisi de var, tavsiye ederim.', e: ['kardeşi … tutuklanan', 'hakkında hiç düşünmediğim', 'tema', 'üslup'] }),
      P('answer_spoken_question', { q: 'Çocukken size okunan ya da sizin okuduğunuz hangi kitabı hâlâ hatırlıyorsunuz? Neden?', m: 'Çocukken babamın bana her akşam okuduğu bir masal kitabını hâlâ hatırlıyorum. Resimleri çok renkliydi. Ama asıl hatırladığım, babamın her karakter için farklı bir ses kullanmasıydı.', e: ['okuduğu', 'hatırlıyorum'] }),
      C('appropriate_response', 'After your presentation someone asks: "Sonunu nasıl yorumluyorsunuz?" Best start? // Gute Antwort? // Dobar početak odgovora?', ['Bence son açık bırakılmış; ben onu bir umut işareti olarak yorumluyorum.', 'Son yok.', 'Bilmiyorum, okumadım.'], 0),
      P('read_aloud', { t: 'Yıllarca üzerinde çalıştığı romanı nihayet yayımlanan yazar, söyleşiden sonra okurlarının kitaplarını imzaladı.' }),
    ],
  },
  10: {
    i: 'Chapter review: literature and complex relative clauses. // Kapitelwiederholung: Literatur und komplexe Relativsätze. // Ponavljanje: književnost i složene relativne rečenice.',
    v: [],
    s: [
      s('Hakkında çok şey okuduğum şairin evini sonunda ziyaret ettim.', 'I finally visited the house of the poet I had read so much about. // Endlich besuchte ich das Haus des Dichters, über den ich so viel gelesen hatte. // Konačno sam posjetio kuću pjesnika o kojem sam toliko čitao.', 'Hakkında'),
    ],
    x: [
      Z('multiple_blanks', 'Üzerinde çalış___ çeviri bitmek üzere. Babası şair ol___ bir arkadaşım var. Kitaplar___ yirmi dile çevrilen yazar geldi. Doğ___ şehri hiç unutmadı.', ['tığım :: tığım,an,acak', 'an :: an,duğu,acak', 'ı :: ı,ın,da', 'duğu :: duğu,an,muş']),
      M('word_matching', [['üslup', 'style // Stil // stil'], ['başyapıt', 'masterpiece // Meisterwerk // remek-djelo'], ['dize', 'line of verse // Vers // stih'], ['sahaf', 'second-hand bookshop // Antiquariat // antikvarijat'], ['ilham', 'inspiration // Inspiration // inspiracija']]),
      C('synonym_selection', 'Closest to "kaleme almak"? // Am nächsten? // Najbliže?', ['yazmak', 'okumak', 'çevirmek'], 0),
      C('antonym_selection', 'Opposite of "çağdaş"? // Gegenteil? // Suprotno?', ['eski / klasik', 'gerçekçi', 'çok satan'], 0),
      C('listen_select', 'Who is the speaker\'s favourite writer? // Wer ist der Lieblingsautor? // Ko je omiljeni pisac?', ['a writer whose stories are set on an island // ein Autor, dessen Geschichten auf einer Insel spielen // pisac čije se priče odvijaju na ostrvu', 'a poet who lived in Paris // ein Dichter in Paris // pjesnik iz Pariza', 'a journalist // ein Journalist // novinar'], 0, { a: 'En sevdiğim yazar, öykülerinin çoğu küçük bir adada geçen bir hikâyeci. Onun anlattığı balıkçıları ve çocukları sanki tanıyormuşum gibi hissediyorum.' }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Kitapları kırk dile çevrilen yazar bugün bir söyleşi verecek.', { a: 'Kitapları kırk dile çevrilen yazar bugün bir söyleşi verecek.' }),
      I('translate_sentence', 'Translate: the friend I grew up with // Übersetze. // Prevedi.', 'birlikte büyüdüğüm arkadaş|birlikte büyüdüğüm arkadaşım|beraber büyüdüğüm arkadaş'),
      R('interactive_conversation', 'A bookshop assistant helps you find a book for a friend. Describe your friend and what they like using relative clauses. // Im Buchladen. // U knjižari.', [
        ['Kitapçı', 'Nasıl bir kitap arıyorsunuz?', 'What kind of book are you looking for? // Was für ein Buch suchen Sie? // Kakvu knjigu tražite?'],
        ['Sen', '…', true],
        ['Kitapçı', 'Arkadaşınız daha önce hangi yazarları okumuş?', 'Which authors has your friend read before? // Welche Autoren hat Ihr Freund schon gelesen? // Koje je pisce vaš prijatelj već čitao?'],
        ['Sen', '…', true],
      ]),
    ],
  },
};
ch[10].r = rev(ch);
module.exports = ch;
