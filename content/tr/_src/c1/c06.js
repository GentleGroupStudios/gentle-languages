const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { fin } = require('./_x');
const adv = (t, tr, o) => v(t, 'adverb', tr, o);

// C1 c06 — Edebî Dil (casina-cesine). Novel excerpt (l02) and audiobook (l04) are original texts written for the course; Yaşar Kemal facts in REVIEW_NOTES.
const ch = {
  1: {
    i: 'Figures of speech: figure of speech, metaphor, personification, hyperbole, antithesis, simile, descriptive, imagination, association. // Stilfiguren. // Stilske figure.',
    r: 'benzetme mecaz betimleme anlatici',
    v: [
      ph('söz sanatı', 'figure of speech // die Stilfigur // stilska figura'),
      n('eğretileme', 'metaphor // die Metapher // metafora', { reg: 'technical', n: 'Also istiare (older term) or metafor. // Auch istiare, metafor. // Također istiare, metafor.' }),
      n('kişileştirme', 'personification // die Personifikation // personifikacija'),
      n('abartma', 'hyperbole|exaggeration (as a figure) // die Hyperbel // hiperbola'),
      n('tezat', 'antithesis|contrast (figure) // die Antithese // antiteza', { reg: 'technical' }),
      n('teşbih', 'simile (classical term) // der Vergleich (Stilfigur) // poređenje (stilska figura)', { reg: 'technical' }),
      adj('betimleyici', 'descriptive // beschreibend // deskriptivan|opisni'),
      n('imgelem', 'imagination (creative) // die Vorstellungskraft // imaginacija|mašta', { reg: 'literary' }),
      n('çağrışım', 'association|connotation // die Assoziation|Konnotation // asocijacija|konotacija'),
    ],
    s: [
      s('Şair, her dizede en az bir söz sanatı kullanmış.', 'The poet used at least one figure of speech in every line. // In jeder Zeile eine Stilfigur. // Pjesnik je u svakom stihu upotrijebio barem jednu stilsku figuru.', 'söz sanatı'),
      s('"Zamanın nehri" ifadesi güzel bir eğretileme.', 'The expression "the river of time" is a beautiful metaphor. // „Fluss der Zeit“ ist eine schöne Metapher. // Izraz „rijeka vremena“ lijepa je metafora.', 'eğretileme'),
      s('"Rüzgâr ağlıyordu" cümlesinde bir kişileştirme var.', 'There is personification in the sentence "The wind was weeping". // Im Satz „Der Wind weinte“ steckt Personifikation. // U rečenici „Vjetar je plakao“ ima personifikacije.', 'kişileştirme'),
      s('"Bin kere söyledim" bir abartma örneğidir.', '"I\'ve told you a thousand times" is an example of hyperbole. // „Tausendmal gesagt“ ist eine Hyperbel. // „Rekao sam ti hiljadu puta“ primjer je hiperbole.', 'abartma'),
      s('Şiirde gece ile gündüz arasında güçlü bir tezat kuruluyor.', 'The poem builds a strong antithesis between night and day. // Das Gedicht baut eine Antithese auf. // Pjesma gradi snažnu antitezu između noći i dana.', 'tezat'),
      s('Divan şiirinde güzel yüz, ekseriya aya teşbih edilir.', 'In divan poetry a beautiful face is usually likened to the moon. // Ein schönes Gesicht wird mit dem Mond verglichen. // U divanskoj poeziji lijepo lice se obično poredi s mjesecom.', 'teşbih'),
      s('Romanın betimleyici bölümleri biraz uzun ama çok canlı.', 'The novel\'s descriptive passages are a bit long but very vivid. // Die beschreibenden Teile sind lebendig. // Opisni dijelovi romana su malo dugi, ali vrlo živopisni.', 'betimleyici'),
      s('Yazarın imgelemi, sıradan bir köyü masalsı bir dünyaya dönüştürüyor.', 'The writer\'s imagination turns an ordinary village into a fairy-tale world. // Die Vorstellungskraft verwandelt das Dorf. // Piščeva mašta pretvara obično selo u bajkoviti svijet.', 'imgelemi'),
      s('"Ev" kelimesi bende sıcak bir çay kokusu çağrışımı yapıyor.', 'For me the word "home" evokes the smell of hot tea. // „Zuhause“ weckt bei mir Teeduft. // Riječ „kuća“ kod mene budi asocijaciju na miris toplog čaja.', 'çağrışımı'),
    ],
    x: [
      M('word_matching', [['eğretileme', 'metaphor // Metapher // metafora'], ['kişileştirme', 'personification // Personifikation // personifikacija'], ['abartma', 'hyperbole // Hyperbel // hiperbola'], ['tezat', 'antithesis // Antithese // antiteza'], ['çağrışım', 'association // Assoziation // asocijacija']]),
      K('word_categorization', [['kişileştirme', ['Dağlar sustu.', 'Şehir uyandı ve gerindi.']], ['abartma', ['Bir dağ kadar ödev verdiler.', 'Gözyaşları sel oldu.']], ['tezat', ['Ağlarım hatıra gelir güldüklerim.', 'Gece kadar karanlık, gündüz kadar parlak.']]]),
      C('mc_comprehension', 'Which figure is used in "Ayşe\'nin kalbi taştandı"? // Welche Stilfigur? // Koja figura?', ['eğretileme', 'kişileştirme', 'tezat'], 0),
      C('synonym_selection', 'Which word is a synonym of "teşbih" in modern terminology? // Synonym? // Sinonim?', ['benzetme', 'abartma', 'eğretileme'], 0),
      I('vocabulary_recall', 'Turkish term for "personification"? // Türkisch für „Personifikation“? // Turski za „personifikacija“?', 'kişileştirme|teşhis'),
    ],
  },
  2: {
    i: 'Reading: a passage from a novel (written for the course) – a hot afternoon on the steppe; notice similes and -cAsInA. // Lesen: Romanauszug (für den Kurs geschrieben). // Čitanje: odlomak iz romana (napisan za kurs).',
    v: [
      n('bozkır', 'steppe // die Steppe // stepa'),
      adj('kavurucu', 'scorching // sengend // užaren|pržeći'),
      adj('kasvetli', 'gloomy|dreary // düster|trübsinnig // turoban|sumoran'),
      n('ufuk', 'horizon // der Horizont // horizont', { pl: 'ufuklar', n: 'With possessive: ufku. // Mit Possessiv: ufku. // S posvojnim: ufku.' }),
    ],
    s: [
      s('Bozkırda kilometrelerce tek bir ağaç görmedik.', 'On the steppe we didn\'t see a single tree for kilometres. // Kilometerweit kein Baum. // U stepi kilometrima nismo vidjeli nijedno drvo.', 'Bozkırda'),
      s('Ağustosun kavurucu sıcağında tarlada çalışmak çok zor.', 'Working in the fields in the scorching heat of August is very hard. // In der sengenden Augusthitze. // Raditi u polju po užarenoj avgustovskoj vrućini veoma je teško.', 'kavurucu'),
      s('Kasvetli bir kasım akşamıydı; yağmur durmadan yağıyordu.', 'It was a gloomy November evening; rain fell without stopping. // Ein düsterer Novemberabend. // Bila je sumorna novembarska večer; kiša je padala bez prestanka.', 'Kasvetli'),
      s('Güneş ufkun ardında yavaş yavaş kayboldu.', 'The sun slowly disappeared behind the horizon. // Die Sonne verschwand hinter dem Horizont. // Sunce je polako nestalo iza horizonta.', 'ufkun'),
    ],
    rd: rd('Romandan bir bölüm: Sıcak', 'story',
      'SICAK\n(Bu metin ders için yazılmış kurgusal bir roman bölümüdür.)\n\nÖğle sıcağı bozkırın üstüne bir yorgan gibi çökmüştü. Kavurucu güneş, toprağı çatlatırcasına yakıyor, yolun kenarındaki devedikenleri bile boyunlarını bükmüş, susuzluktan ölüyormuşçasına yere eğilmişlerdi. Ufukta titreyen hava, uzaktaki köyü bir serap gibi bir görünür bir kaybolur hâle getiriyordu.\n\nHalil, eşeğinin yularını çekerek yürüyordu. Ayakları toza gömülüyor, her adımda içinden küfrediyordu. Sırtındaki çuval, bir dağ kadar ağırdı sanki. Durup alnının terini sildi, gözlerini kısarak köye baktı. Daha en az iki saatlik yol vardı.\n\nBirden, yolun kıyısındaki tek ağacın, yaşlı bir dut ağacının gölgesinde bir kadın gördü. Kadın, hiçbir şey olmamışçasına oturmuş, bir yandan yün eğiriyor, bir yandan da kendi kendine bir türkü mırıldanıyordu. Sesi, sıcağın içinde serin bir su gibi akıyordu.\n\n"Selamünaleyküm ana," dedi Halil, şaşkınlığını gizlemeye çalışarak. "Bu cehennemde ne işin var senin?"\n\nKadın başını kaldırdı. Yüzü, kurumuş bir elma gibi buruşmuştu ama gözleri bir çocuğunkiler kadar parlaktı. "Ben bu ağacın altında yetmiş yazı geçirdim oğul," dedi, Halil\'i yıllardır tanıyormuşçasına gülümseyerek. "Sıcak bana bir şey yapamaz. Asıl sen otur da biraz soluklan. Yol kaçmaz."\n\nHalil, ne yapacağını bilemeden bir an durdu. Sonra çuvalı yere bıraktı ve gölgeye, kadının yanına çöktü. Uzun zamandır ilk kez acele etmediğini fark etti.',
      null,
      [
        q('main_idea', 'Bu bölümün temel havası nedir?', ['Sert bir doğa içinde beklenmedik bir huzur anı', 'Bir köyde yaşanan büyük bir kavga', 'Bir yolculuğun komik hikâyesi'], 0),
        q('mc_comprehension', '"Devedikenleri … ölüyormuşçasına yere eğilmişlerdi" cümlesinde hangi söz sanatı var?', ['Kişileştirme', 'Tezat', 'Hiçbiri'], 0),
        q('specific_information', 'Kadın ağacın altında ne yapıyordu?', ['Yün eğirip türkü mırıldanıyordu', 'Uyuyordu', 'Halil\'i bekliyordu'], 0),
        q('mc_comprehension', 'Kadının "Yol kaçmaz" sözüyle anlatmak istediği nedir?', ['Acele etmeye gerek olmadığı', 'Yolun kapanacağı', 'Halil\'in kaybolacağı'], 0),
        q('contextual_vocabulary', '"Biraz soluklan" ne demek?', ['Biraz dinlen, nefeslen', 'Biraz koş', 'Biraz su iç'], 0),
        q('true_false', 'Halil kadını eskiden tanıyordu.', ['Doğru', 'Yanlış'], 1, 'The woman smiles "as if" she had known him for years. // Nur „als ob“. // Samo „kao da“.'),
      ],
      [['yorgan', 'quilt // Steppdecke // jorgan'], ['devedikeni', 'thistle // Distel // čičak|bodljika'], ['serap', 'mirage // Fata Morgana // fatamorgana'], ['yular', 'halter // Halfter // ular'], ['yün eğirmek', 'to spin wool // Wolle spinnen // presti vunu'], ['soluklanmak', 'to catch one\'s breath // verschnaufen // predahnuti']]),
    x: [
      K('word_categorization', [['simile (gibi / kadar) // Vergleich // poređenje', ['bir yorgan gibi', 'bir dağ kadar ağır', 'kurumuş bir elma gibi']], ['-cAsInA', ['çatlatırcasına', 'ölüyormuşçasına', 'tanıyormuşçasına']]]),
      C('long_reading', 'What changes in Halil at the end? // Was ändert sich bei Halil? // Šta se mijenja kod Halila?', ['he stops hurrying for the first time in a long while // er hört auf zu hetzen // prvi put nakon dugo vremena prestaje žuriti', 'he decides to stay in the village forever // er bleibt für immer // odlučuje zauvijek ostati', 'he gets angry at the woman // er wird wütend // naljuti se na ženu'], 0),
      M('definition_matching', [['serap', 'gerçekte olmayan, sıcakta görülen hayal'], ['devedikeni', 'kurak yerlerde yetişen dikenli bitki'], ['yular', 'hayvanı çekmek için başına geçirilen ip']]),
      W('open_question', 'Which image in the passage did you find strongest? Quote it and explain in 60–80 Turkish words what it makes you feel and which figure of speech it uses. // Welches Bild war am stärksten? // Koja slika je najjača?', 60, 80, 'Bence en güçlü imge, kadının sesinin "sıcağın içinde serin bir su gibi" akması. Bu bir benzetme; ama aynı zamanda bir tezat da kuruyor: Her şey yanarken kadının sesi serinlik getiriyor. Bu imge bana, zor bir günün ortasında birinin bize nazik bir söz söylemesini hatırlattı. Yazar, kadının iç huzurunu doğrudan anlatmak yerine sesini suya benzeterek okurun bunu hissetmesini sağlıyor.', ['quotation // Zitat // citat', 'figure named // Stilfigur genannt // figura imenovana', 'personal effect // Wirkung // lični utisak']),
    ],
  },
  3: {
    i: 'Grammar: -cAsInA and -mIşçAsInA – "as if", "like", intensifying manner. // Grammatik: -cAsInA und -mIşçAsInA. // Gramatika: -cAsInA i -mIşçAsInA.',
    v: [
      adv('delicesine', 'madly|like crazy // wahnsinnig|wie verrückt // ludo|mahnito'),
      adv('çılgıncasına', 'wildly|frantically // wie wild // ludo|mahnito'),
      adv('ölesiye', 'to death|extremely // zu Tode|äußerst // na smrt|krajnje'),
    ],
    s: [
      s('Onu ilk gördüğü günden beri delicesine seviyordu.', 'He had loved her madly since the first day he saw her. // Er liebte sie wahnsinnig. // Ludo ju je volio od prvog dana kad ju je vidio.', 'delicesine'),
      s('Gol olunca tribünler çılgıncasına bağırmaya başladı.', 'When the goal came, the stands began to shout wildly. // Die Tribünen schrien wie wild. // Kad je pao gol, tribine su počele ludo vikati.', 'çılgıncasına'),
      s('Maratondan sonra ölesiye yorgundum.', 'After the marathon I was dead tired. // Ich war todmüde. // Nakon maratona bila sam umorna na smrt.', 'ölesiye'),
    ],
    g: gn('tr-g-casina-cesine', '-cAsInA turns a word into a manner adverb meaning "as if / like". 1) With adjectives and nouns, manner and intensity: delicesine (madly), çılgıncasına (wildly), aptalcasına (foolishly), dostçasına (in a friendly way). 2) With the aorist: "as if doing": koşarcasına (almost running), yalvarırcasına (as if begging), kırarcasına (as if to break). 3) With -mIş: "as if had …", often unreal or ironic: hiçbir şey olmamışçasına (as if nothing had happened), bizi tanımıyormuşçasına (as if he didn\'t know us). 4) Harmony: -casına / -cesine / -çasına / -çesine (ç after voiceless consonants). 5) Register: literary or emphatic; in neutral prose use -mIş gibi, sanki … gibi, -ArAk. 6) Related intensifiers: ölesiye (to death), deli gibi (colloquial "like crazy"). // -cAsInA bildet Adverbien der Art „als ob / wie“. 1) Mit Adjektiven/Nomen: delicesine, çılgıncasına, aptalcasına, dostçasına. 2) Mit Aorist: koşarcasına, yalvarırcasına, kırarcasına. 3) Mit -mIş: „als hätte …“, oft irreal/ironisch: hiçbir şey olmamışçasına. 4) Harmonie: -casına / -cesine / -çasına / -çesine. 5) Literarisch; neutral: -mIş gibi, sanki … gibi, -ArAk. 6) Verwandt: ölesiye, deli gibi (umgangssprachlich). // -cAsInA gradi priloge načina „kao da / kao“. 1) S pridjevima/imenicama: delicesine, çılgıncasına, aptalcasına, dostçasına. 2) S aoristom: koşarcasına, yalvarırcasına, kırarcasına. 3) S -mIş: „kao da je …“, često nestvarno/ironično: hiçbir şey olmamışçasına. 4) Harmonija: -casına / -cesine / -çasına / -çesine. 5) Književno; neutralno: -mIş gibi, sanki … gibi, -ArAk. 6) Srodno: ölesiye, deli gibi (kolokvijalno).', [
      ['Gözlerimin içine yalvarırcasına baktı.', 'He looked into my eyes as if begging. // Er sah mich flehend an. // Pogledao me u oči kao da moli.'],
      ['Sanki hiçbir şey olmamışçasına işine devam etti.', 'She went on with her work as if nothing had happened. // Sie arbeitete weiter, als wäre nichts gewesen. // Nastavila je s poslom kao da se ništa nije desilo.'],
    ]),
    x: [
      Z('affix_exercise', 'Bize dost___ el uzattı. · Kapıyı kır___ çaldı. · Beni tanımıyormuş___ baktı.', ['çasına :: çasına,casına,cesine', 'arcasına :: arcasına,ırcasına,ercesine', 'çasına :: çasına,casına,çesine']),
      I('sentence_transformation', 'Neutral → literary: Sanki her şeyi biliyormuş gibi konuşuyor. → Her şeyi … // Literarisch. // Književno.', 'Her şeyi biliyormuşçasına konuşuyor.|Her şeyi bilircesine konuşuyor.'),
      I('sentence_transformation', 'Literary → neutral: Yağmur, camları kırarcasına yağıyordu. → Yağmur … (gibi) // Neutral. // Neutralno.', 'Yağmur camları kıracakmış gibi yağıyordu.|Yağmur sanki camları kıracakmış gibi yağıyordu.|Yağmur, camları kıracakmış gibi yağıyordu.'),
      C('correct_sentence_selection', 'Which form is correct? // Welche Form ist korrekt? // Koji oblik je ispravan?', ['olmamışçasına', 'olmamışcasına', 'olmamışçesine'], 0),
      C('appropriate_response', 'Where is "Toplantıya koşarcasına geldim" most appropriate? // Wo passt das? // Gdje to paše?', ['in a lively personal story // in einer lebhaften Erzählung // u živoj ličnoj priči', 'in an official report // im offiziellen Bericht // u službenom izvještaju', 'in a contract // im Vertrag // u ugovoru'], 0),
    ],
  },
  4: {
    i: 'Listening: an audiobook excerpt (written for the course) – a storm at sea read by a narrator. // Hören: Hörbuchausschnitt (für den Kurs geschrieben). // Slušanje: odlomak audioknjige (napisan za kurs).',
    v: [
      n('seslendirmen', 'voice actor|narrator (of an audiobook) // der Sprecher // naratorski glas|spiker'),
      adj('ürpertici', 'chilling|eerie // schaurig // jeziv'),
      adj('büyüleyici', 'enchanting|fascinating // bezaubernd // očaravajući'),
    ],
    s: [
      s('Bu sesli kitabın seslendirmeni ünlü bir tiyatro oyuncusu.', 'The narrator of this audiobook is a famous stage actor. // Der Sprecher ist ein bekannter Schauspieler. // Narator ove audioknjige je poznati pozorišni glumac.', 'seslendirmeni'),
      s('Gece yarısı duyduğumuz ses gerçekten ürperticiydi.', 'The sound we heard at midnight was truly chilling. // Das Geräusch war schaurig. // Zvuk koji smo čuli u ponoć bio je zaista jeziv.', 'ürperticiydi'),
      s('Kapadokya\'da gün doğumu büyüleyici bir manzara sunuyor.', 'Sunrise in Cappadocia offers an enchanting view. // Ein bezaubernder Anblick. // Izlazak sunca u Kapadokiji pruža očaravajući prizor.', 'büyüleyici'),
    ],
    x: [
      C('extended_listening', 'What finally saves the fishermen? // Was rettet die Fischer? // Šta spašava ribare?', ['the light of the lighthouse shows them the way // das Licht des Leuchtturms // svjetlo svjetionika', 'a big ship // ein großes Schiff // veliki brod', 'they swim to the shore // sie schwimmen // plivaju do obale'], 0, { a: '(Ders için yazılmış kurgusal bir metin.) Anlatıcı: Fırtına gece yarısına doğru bastırdı. Dalgalar, küçük kayığı yutarcasına üstüne kapanıyor, rüzgâr direkleri koparırcasına uluyordu. Yaşlı balıkçı Rıza, dümene bir ölü gibi sarılmıştı. Yanındaki çırak Murat ise korkudan dili tutulmuşçasına tek kelime edemiyordu. Gökyüzü kapkaraydı; ne yıldız vardı ne ay. Tam umutlarını yitirmek üzereyken, uzakta, karanlığın içinde küçücük bir ışık belirdi. Fener! Rıza, "Allah\'a şükür," diye fısıldadı, "ev yolu orada." Işık, bir anne kucağı kadar sıcaktı o gece. Kayık, dalgalarla boğuşa boğuşa ışığa doğru ilerledi ve şafak sökerken limana girdi.' }),
      M('listen_match', [['dalgalar', 'kayığı yutarcasına'], ['rüzgâr', 'direkleri koparırcasına'], ['Murat', 'dili tutulmuşçasına']], { a: 'Dalgalar, küçük kayığı yutarcasına üstüne kapanıyor, rüzgâr direkleri koparırcasına uluyordu. Çırak Murat ise korkudan dili tutulmuşçasına tek kelime edemiyordu.' }),
      C('listen_select', 'Which simile describes the lighthouse light? // Welcher Vergleich beschreibt das Licht? // Koje poređenje opisuje svjetlo?', ['as warm as a mother\'s embrace // so warm wie eine Umarmung der Mutter // toplo kao majčin zagrljaj', 'as cold as ice // eiskalt // hladno kao led', 'like a dead man // wie ein Toter // kao mrtvac'], 0, { a: 'Işık, bir anne kucağı kadar sıcaktı o gece.' }),
      Z('listen_complete', 'Kayık, dalgalarla ___ ___ ışığa doğru ilerledi.', ['boğuşa :: boğuşa,boğuşup,boğuştu', 'boğuşa :: boğuşa,boğuşarak,boğuşmuş'], null, { a: 'Kayık, dalgalarla boğuşa boğuşa ışığa doğru ilerledi ve şafak sökerken limana girdi.' }),
      C('true_false', 'The storm ended before midnight. // Der Sturm endete vor Mitternacht. // Oluja je prestala prije ponoći.', TF, 1, { a: 'Fırtına gece yarısına doğru bastırdı.' }),
    ],
  },
  5: {
    i: 'Writing: descriptive writing – senses, similes, -ImsI colours and -cAsInA without overloading the text. // Schreiben: beschreibender Text. // Pisanje: opisni tekst.',
    v: [
      adj('mavimsi', 'bluish // bläulich // plavičast'),
      adj('ekşimsi', 'sourish|tart // säuerlich // kiselkast'),
      ph('buram buram', '(smell) wafting strongly|in waves // intensiv duftend // (miris) širi se snažno'),
    ],
    s: [
      s('Sabahın erken saatlerinde dağlar mavimsi bir sisle örtülüydü.', 'In the early morning the mountains were covered in a bluish mist. // Bläulicher Nebel bedeckte die Berge. // U ranim jutarnjim satima planine su bile prekrivene plavičastom maglom.', 'mavimsi'),
      s('Erik reçelinin ekşimsi tadı çocukluğumu hatırlatıyor.', 'The tart taste of plum jam reminds me of my childhood. // Der säuerliche Geschmack erinnert mich an die Kindheit. // Kiselkast okus pekmeza od šljiva podsjeća me na djetinjstvo.', 'ekşimsi'),
      s('Fırının önünden geçerken taze ekmek buram buram kokuyordu.', 'Passing the bakery, fresh bread smelled intensely. // Frisches Brot duftete intensiv. // Prolazeći pored pekare, svjež hljeb je mirisao na sve strane.', 'buram buram'),
    ],
    x: [
      Z('affix_exercise', 'yeşil___ · tatlı___ · beyaz___ (-ImsI / -ImtIrAk)', ['imsi :: imsi,ımsı,umsu', 'msı :: msı,msi,ımsı', 'ımsı :: ımsı,imsi,umsu']),
      C('correct_sentence_selection', 'Which description is the most effective (not overloaded)? // Welche Beschreibung wirkt am besten? // Koji opis je najefektniji?', ['Çarşıda tarçın buram buram kokuyordu; bakırcıların çekiç sesleri, uzak bir davul gibi yankılanıyordu.', 'Çarşıda delicesine güzel kokular çılgıncasına kokuyor, sesler ölesiye yankılanırcasına yankılanıyordu.', 'Çarşı güzeldi.'], 0),
      M('word_matching', [['görme', 'mavimsi bir sis'], ['koku', 'buram buram kahve'], ['tat', 'ekşimsi bir reçel'], ['ses', 'uzak bir davul gibi']], { i: 'Match each sense with an image. // Ordne Sinne zu. // Poveži čula sa slikama.' }),
      W('description', 'Describe a place you know well (a market, a street, a kitchen) in 150–190 words. Appeal to at least four senses, use two similes, one -ImsI colour, one -cAsInA form and one personification. Keep it natural – don\'t overload. // Beschreibe einen Ort (150–190 Wörter). // Opiši mjesto (150–190 riječi).', 150, 190, 'Nenemin mutfağı, evin en küçük ama en canlı odasıydı. Sabahları güneş, pencerenin kirli camından süzülerek tezgâhın üstüne sarımsı bir ışık dökerdi. Ocakta her zaman bir şey kaynardı; tencerenin kapağı, sabırsız bir çocuk gibi tıkırdar dururdu.\n\nKapıyı açar açmaz insanı buram buram tarçın ve kızarmış soğan kokusu karşılardı. Duvardaki eski saat, nenemi acele ettirircesine yüksek sesle tıklardı; ama nenem ona hiç kulak asmazdı. Bakır cezve rafta bir madalya gibi parlardı.\n\nMasanın örtüsü yumuşacıktı, parmaklarımın altında un tozuyla kaplı kadife gibiydi. Nenem bana hamurdan küçük bir parça koparır, "Al bakalım, tadına bak," derdi. Hamurun ekşimsi tadı dilimde dağılırken radyoda eski bir sevdalinka çalardı ve mutfak, sanki bütün dünyayı unutmuşçasına kendi küçük şarkısını söylerdi.\n\nO mutfak artık yok. Ama ne zaman tarçın kokusu alsam, kendimi yeniden o sarımsı ışığın içinde buluyorum.', ['four senses // vier Sinne // četiri čula', 'two similes // zwei Vergleiche // dva poređenja', '-ImsI + -cAsInA + personification // Personifikation // personifikacija', 'not overloaded // nicht überladen // nije pretrpano'], { rubric: ['vocabulary', 'coherence', 'grammar', 'task'] }),
    ],
  },
  6: {
    i: 'Dialogue: two (fictional) members of a book club argue about a novel\'s style – lush or overwritten? // Dialog: Streit im Lesekreis über den Stil (fiktiv). // Dijalog: rasprava u čitalačkom klubu o stilu (izmišljeno).',
    v: [
      adj('yapay', 'artificial|contrived // künstlich|gekünstelt // vještački|usiljen'),
      n('özenti', 'pretentious imitation|affectation // die Nachäfferei|Affektiertheit // pomodarsko oponašanje|afektacija'),
      ph('ağır gelmek', 'to be too heavy (for someone)|to find hard going // zu schwer sein // biti težak (nekome)'),
    ],
    s: [
      s('Diyaloglar biraz yapay, kimse gerçek hayatta böyle konuşmaz.', 'The dialogue is a bit contrived; nobody talks like that in real life. // Die Dialoge sind gekünstelt. // Dijalozi su malo usiljeni, niko u stvarnom životu tako ne govori.', 'yapay'),
      s('Bazı eleştirmenler romanın üslubunu Batı edebiyatı özentisi olarak gördü.', 'Some critics saw the novel\'s style as an affected imitation of Western literature. // Manche sahen darin Nachahmung westlicher Literatur. // Neki kritičari vidjeli su stil romana kao pomodno oponašanje zapadne književnosti.', 'özentisi'),
      s('Romanın ilk yüz sayfası bana biraz ağır geldi.', 'I found the first hundred pages of the novel a bit hard going. // Die ersten hundert Seiten waren mir zu schwer. // Prvih sto stranica romana bilo mi je malo teško.', 'ağır geldi'),
    ],
    d: dl('Üslup tartışması // Streit um den Stil // Rasprava o stilu', 'Fictional: Nermin and Damir discuss a (fictional) novel at their book club. // Fiktiv: Lesekreis. // Izmišljeno: čitalački klub.', [
      ['Nermin', 'Ben bu romana bayıldım. Her sayfada bir imge var; bozkırı okumuyorsun, sanki yaşıyorsun.', 'I loved this novel. There\'s an image on every page; you don\'t read the steppe, it\'s as if you live it. // Ich habe den Roman geliebt. // Oduševljena sam ovim romanom. Na svakoj stranici je neka slika; ne čitaš o stepi, kao da je proživljavaš.'],
      ['Damir', 'Bence de güzel yerleri var, ama itiraf edeyim, bana ağır geldi. Bir ağacı anlatmak için yarım sayfa benzetme mi gerekir?', 'I think it has beautiful parts too, but I admit it was hard going for me. Do you need half a page of similes to describe one tree? // Halbe Seite Vergleiche für einen Baum? // I ja mislim da ima lijepih dijelova, ali priznajem, bilo mi je teško. Treba li pola stranice poređenja da se opiše jedno drvo?'],
      ['Nermin', 'Ama o ağaç sıradan bir ağaç değil ki! Kadının yetmiş yılını taşıyor. Betimleme orada hikâyenin kendisi.', 'But that tree isn\'t an ordinary tree! It carries the woman\'s seventy years. There the description is the story itself. // Die Beschreibung ist die Geschichte. // Ali to drvo nije obično drvo! Nosi sedamdeset godina te žene. Tu je opis sama priča.'],
      ['Damir', 'Olabilir. Ama bazı benzetmeler bana yapay geldi. "Ay, yalnız bir çoban gibi gökyüzünde dolaşıyordu" – bu biraz özenti değil mi?', 'Could be. But some similes seemed contrived to me. "The moon wandered the sky like a lonely shepherd" – isn\'t that a bit affected? // Ist das nicht affektiert? // Moguće. Ali neka poređenja su mi bila usiljena. „Mjesec je lutao nebom kao usamljeni pastir“ – nije li to malo pretjerano?'],
      ['Nermin', 'Hmm, belki o cümle fazla. Ama kitabın dilinde bir müzik var, kabul et. Sesli okuyunca daha iyi anlaşılıyor.', 'Hmm, maybe that sentence is too much. But there\'s music in the book\'s language, admit it. It\'s clearer when you read it aloud. // Aber die Sprache hat Musik. // Hmm, možda je ta rečenica previše. Ali u jeziku knjige ima muzike, priznaj. Bolje se razumije kad se čita naglas.'],
      ['Damir', 'Bunu kabul ediyorum. Belki sorun kitapta değil, benim okuma hızımda. Hızlı okunacak bir roman değil bu.', 'I accept that. Maybe the problem isn\'t the book but my reading speed. This isn\'t a novel to read fast. // Vielleicht liegt es an meinem Lesetempo. // To prihvatam. Možda problem nije u knjizi, nego u mojoj brzini čitanja. Ovo nije roman za brzo čitanje.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What is Damir\'s main criticism? // Damirs Hauptkritik? // Damirova glavna kritika?', ['too many, sometimes contrived similes // zu viele, teils gekünstelte Vergleiche // previše, ponekad usiljenih poređenja', 'the plot is boring // langweilige Handlung // dosadna radnja', 'the book is too short // zu kurz // prekratka knjiga'], 0),
      C('dialogue_comprehension', 'How does Damir finally soften his criticism? // Wie schwächt Damir ab? // Kako Damir ublažava kritiku?', ['he says the problem may be his own reading speed // es liege an seinem Lesetempo // kaže da je možda problem njegova brzina čitanja', 'he says he never read it // er hat es nie gelesen // kaže da je nije pročitao', 'he praises every simile // er lobt alle Vergleiche // hvali sva poređenja'], 0),
      C('speaker_intention', '"Ama o ağaç sıradan bir ağaç değil ki!" – Nermin… // Nermin … // Nermin…', ['defends the description as essential to the story // verteidigt die Beschreibung // brani opis kao bitan za priču', 'agrees with Damir // stimmt zu // slaže se', 'changes the subject // wechselt das Thema // mijenja temu'], 0),
      I('translate_sentence', 'Translate: I admit it was hard going for me. // Übersetze. // Prevedi.', 'İtiraf edeyim, bana ağır geldi.|İtiraf ediyorum, bana ağır geldi.|İtiraf edeyim, benim için ağırdı.'),
      R('free_conversation', 'Book club: defend or criticise a book you know (or an imaginary one) for its style. Concede one point to the other side. // Lesekreis: verteidige oder kritisiere einen Stil. // Klub: brani ili kritikuj stil.', [
        ['Kulüp üyesi', 'Bu ayki kitabın dili bana çok süslü geldi. Sen ne düşünüyorsun?', 'This month\'s book seemed very ornate to me. What do you think? // Sehr blumig, oder? // Jezik ovomjesečne knjige mi je bio previše kićen. Šta ti misliš?'],
        ['Sen', '…', true],
        ['Kulüp üyesi', 'Peki sence iyi bir betimleme ile gereksiz süs arasındaki fark nedir?', 'So what\'s the difference between good description and unnecessary ornament? // Was ist der Unterschied? // Koja je razlika između dobrog opisa i nepotrebnog ukrasa?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Grammar: simile structures – gibi, kadar, -cA, sanki, adeta, misali, andırmak. // Grammatik: Vergleichsstrukturen. // Gramatika: strukture poređenja.',
    v: [
      v('misali', 'preposition', 'like|in the manner of (literary) // wie|nach Art von // poput|kao', { id: 'misali-postp', reg: 'literary', n: 'Postposition after the noun: deli misali. Tagged as preposition (no postposition category). // Postposition. // Postpozicija.' }),
      vb('andırmak', 'andırıyor', 'to resemble|to call to mind // ähneln|erinnern an // podsjećati na|nalikovati'),
      vb('anımsatmak', 'anımsatıyor', 'to remind (of) // erinnern an // podsjetiti na'),
    ],
    s: [
      s('Çocuk, yavru bir kedi misali annesinin kucağına kıvrıldı.', 'The child curled up in his mother\'s lap like a kitten. // Wie ein Kätzchen rollte es sich ein. // Dijete se poput mačića sklupčalo u majčinom krilu.', 'misali'),
      s('Kayaların şekli uzaktan bir kaleyi andırıyor.', 'From afar the shape of the rocks resembles a castle. // Die Felsen ähneln einer Burg. // Oblik stijena izdaleka podsjeća na tvrđavu.', 'andırıyor'),
      s('Bu melodi bana anneannemin söylediği ninnileri anımsatıyor.', 'This melody reminds me of the lullabies my grandmother sang. // Die Melodie erinnert mich an Wiegenlieder. // Ova melodija me podsjeća na uspavanke koje je pjevala moja nana.', 'anımsatıyor'),
    ],
    g: gn('tr-g-casina-cesine', 'The toolbox of comparison in literary Turkish. 1) gibi (like): kar gibi beyaz; a full clause: -mIş gibi / -(y)AcAkmIş gibi (as if). 2) kadar (as … as): dağ kadar ağır, bir anne kucağı kadar sıcak. 3) -cA (in the manner of): çocukça, aslanca. 4) sanki / adeta + … gibi / -mIş gibi (as if; adeta is more formal): Adeta uçuyordu. 5) -cAsInA (literary "as if"): uçarcasına. 6) misali (literary postposition): deli misali. 7) Verbs: andırmak (resemble), anımsatmak / hatırlatmak (remind), benzemek (-A, resemble). 8) Simile vs. metaphor: Kalbi taş gibiydi (simile) / Kalbi taştandı (metaphor). Style tip: one fresh comparison is stronger than three worn ones (kar gibi beyaz, aslan gibi güçlü are clichés). // Werkzeuge des Vergleichs. 1) gibi; -mIş gibi. 2) kadar (so … wie). 3) -cA (nach Art von). 4) sanki / adeta + gibi. 5) -cAsInA. 6) misali (literarisch). 7) andırmak, anımsatmak / hatırlatmak, benzemek (-A). 8) Vergleich vs. Metapher: taş gibi / taştandı. Stiltipp: ein frischer Vergleich statt drei abgenutzter. // Alati poređenja. 1) gibi; -mIş gibi. 2) kadar (kao … kao). 3) -cA (na način). 4) sanki / adeta + gibi. 5) -cAsInA. 6) misali (književno). 7) andırmak, anımsatmak / hatırlatmak, benzemek (-A). 8) Poređenje vs. metafora: taş gibi / taştandı. Savjet: jedno svježe poređenje umjesto tri otrcana.', [
      ['Sesi, kırık bir kemanı andırıyordu.', 'His voice resembled a broken violin. // Seine Stimme glich einer kaputten Geige. // Glas mu je podsjećao na slomljenu violinu.'],
      ['Kadın, adeta yere değmeden yürüyordu.', 'The woman walked almost as if not touching the ground. // Sie ging, als berühre sie den Boden nicht. // Žena je hodala gotovo ne dodirujući tlo.'],
    ]),
    x: [
      K('word_categorization', [['simile (benzetme)', ['Kalbi taş gibiydi.', 'Sesi bir keman kadar inceydi.']], ['metaphor (eğretileme)', ['Kalbi taştandı.', 'Sesi ince bir keman teliydi.']]]),
      Z('multiple_blanks', 'Bulutlar pamuk ___ beyazdı. · Çanta bir dağ ___ ağırdı. · Kayalar uzaktan bir kaleyi ___.', ['gibi :: gibi,kadar,için', 'kadar :: kadar,gibi,ile', 'andırıyor :: andırıyor,anımsıyor,benziyor']),
      C('case_selection', 'Benzemek requires… "Kız ___ çok benziyor." // Benzemek verlangt … // Benzemek traži…', ['annesine', 'annesini', 'annesinden'], 0),
      I('sentence_transformation', 'Turn the simile into a metaphor: Hayat bir tiyatro sahnesi gibi. → Hayat … // Metapher. // Metafora.', 'Hayat bir tiyatro sahnesi.|Hayat bir tiyatro sahnesidir.'),
      C('correct_sentence_selection', 'Which comparison is fresh rather than a cliché? // Welcher Vergleich ist frisch? // Koje poređenje je svježe?', ['Sessizlik, boş bir okul koridoru kadar uzundu.', 'Kar gibi beyazdı.', 'Aslan gibi güçlüydü.'], 0),
    ],
  },
  8: {
    i: 'Culture: Yaşar Kemal – the Çukurova, oral tradition and the epic novel. // Kultur: Yaşar Kemal. // Kultura: Yaşar Kemal.',
    v: [
      n('destan', 'epic|epic tale // das Epos // ep|epska priča'),
      n('eşkıya', 'bandit|outlaw // der Räuber|Bandit // hajduk|odmetnik'),
      ph('sözlü gelenek', 'oral tradition // die mündliche Überlieferung // usmena predaja'),
    ],
    s: [
      s('Köroğlu destanı Anadolu\'da kuşaktan kuşağa anlatılır.', 'The Köroğlu epic is told from generation to generation in Anatolia. // Das Köroğlu-Epos wird weitererzählt. // Ep o Köroğluu u Anadoliji se prenosi s koljena na koljeno.', 'destanı'),
      s('Romanın kahramanı, haksızlığa isyan edip dağa çıkan bir eşkıya.', 'The novel\'s hero is a bandit who rebels against injustice and takes to the mountains. // Der Held ist ein Bandit. // Junak romana je odmetnik koji se buni protiv nepravde i odlazi u planine.', 'eşkıya'),
      s('Âşıklar, sözlü geleneğin en önemli taşıyıcılarıdır.', 'Folk minstrels are the most important carriers of the oral tradition. // Volkssänger tragen die mündliche Überlieferung. // Narodni pjevači najvažniji su nosioci usmene predaje.', 'sözlü geleneğin'),
    ],
    c: 'Yaşar Kemal (1923–2015) is one of the best-known Turkish novelists of the 20th century. He grew up in the Çukurova region in southern Anatolia, a fertile plain bordered by the Taurus Mountains, and much of his work is set there among peasants, seasonal workers and nomads. Before becoming a novelist he worked in many jobs and as a journalist, and he collected folk songs, laments (ağıt) and stories from the oral tradition; this shows in his style, which mixes long, lyrical descriptions of nature with the rhythm of spoken storytelling and the epic (destan). His first novel, İnce Memed (1955), about a young villager who becomes a bandit (eşkıya) after rebelling against an oppressive landowner, became internationally famous and was later continued in further volumes. Other well-known works include Ağrıdağı Efsanesi. His books have been translated into many languages, and he received numerous national and international awards. For learners, his descriptive passages are a rich source of nature vocabulary and similes, but the sentences are long and dialect words are frequent, so many readers start with an abridged or annotated edition. // Yaşar Kemal (1923–2015) ist einer der bekanntesten türkischen Romanciers des 20. Jahrhunderts. Er wuchs in der Çukurova-Ebene im Süden Anatoliens auf, wo viele seiner Werke unter Bauern, Saisonarbeitern und Nomaden spielen. Er arbeitete in vielen Berufen und als Journalist und sammelte Volkslieder, Klagelieder (ağıt) und Geschichten der mündlichen Überlieferung; sein Stil verbindet lange lyrische Naturbeschreibungen mit dem Rhythmus mündlichen Erzählens und dem Epos (destan). Sein erster Roman İnce Memed (1955) über einen jungen Dorfbewohner, der sich gegen einen Großgrundbesitzer auflehnt und Bandit (eşkıya) wird, wurde international berühmt und später fortgesetzt. Bekannt ist auch Ağrıdağı Efsanesi. Seine Bücher wurden in viele Sprachen übersetzt. Für Lernende eine reiche Quelle für Naturwortschatz, aber mit langen Sätzen und Dialektwörtern – oft beginnt man mit einer gekürzten oder kommentierten Ausgabe. // Yaşar Kemal (1923–2015) jedan je od najpoznatijih turskih romanopisaca 20. vijeka. Odrastao je u ravnici Çukurova na jugu Anadolije, gdje se odvija veliki dio njegovih djela, među seljacima, sezonskim radnicima i nomadima. Radio je mnoge poslove i kao novinar te sakupljao narodne pjesme, tužbalice (ağıt) i priče usmene predaje; njegov stil spaja duge lirske opise prirode s ritmom usmenog pripovijedanja i epa (destan). Njegov prvi roman İnce Memed (1955), o mladom seljaku koji se pobuni protiv zemljoposjednika i postane odmetnik (eşkıya), postao je svjetski poznat i kasnije je nastavljen. Poznato je i djelo Ağrıdağı Efsanesi. Knjige su mu prevedene na mnoge jezike. Za učenike su bogat izvor vokabulara prirode, ali s dugim rečenicama i dijalektizmima – mnogi počinju sa skraćenim ili komentarisanim izdanjem.',
    x: [
      C('specific_information', 'Where are many of Yaşar Kemal\'s novels set? // Wo spielen viele Romane? // Gdje se odvijaju mnogi romani?', ['in the Çukurova region // in der Çukurova // u Çukurovi', 'in Istanbul\'s high society // in der Istanbuler Oberschicht // u istanbulskoj eliti', 'in Europe // in Europa // u Evropi'], 0),
      C('mc_comprehension', 'Which feature of his style comes from the oral tradition? // Welches Stilmerkmal stammt aus der mündlichen Tradition? // Koja osobina stila potiče iz usmene predaje?', ['the rhythm of spoken storytelling and the epic // der Rhythmus des Erzählens und des Epos // ritam usmenog pripovijedanja i epa', 'short academic sentences // kurze akademische Sätze // kratke akademske rečenice', 'English loanwords // englische Lehnwörter // engleske posuđenice'], 0),
      C('true_false', 'İnce Memed was Yaşar Kemal\'s first novel. // İnce Memed war sein erster Roman. // İnce Memed je bio njegov prvi roman.', TF, 0),
      M('word_matching', [['ağıt', 'lament // Klagelied // tužbalica'], ['destan', 'epic // Epos // ep'], ['eşkıya', 'bandit // Bandit // odmetnik'], ['sözlü gelenek', 'oral tradition // mündliche Überlieferung // usmena predaja']]),
      W('open_question', 'Is there an outlaw or folk hero in Bosnian (or your) tradition who resembles İnce Memed? Compare in 70–90 words, or describe what makes such heroes popular. // Gibt es einen ähnlichen Volkshelden? // Postoji li sličan narodni junak?', 70, 90, 'Balkanlarda da haksızlığa karşı dağa çıkan kahramanların hikâyeleri çok yaygın; Boşnakçada onlara "hajduk" denir. Bu hikâyelerde genellikle zengin ve güçlü birine karşı yoksul köylüleri koruyan, cesur ama yalnız bir adam vardır. Bence bu kahramanlar sevilir, çünkü insanlar adaletin her zaman mahkemelerde bulunmadığını düşünür. İnce Memed de böyle bir kahraman; ama Yaşar Kemal onu idealize etmekle kalmıyor, şiddetin bedelini de gösteriyor.', ['comparison // Vergleich // poređenje', 'reason for popularity // Grund für Beliebtheit // razlog popularnosti', 'connector // Konnektor // veznik']),
    ],
  },
  9: {
    i: 'Speaking: bringing a scene to life – retelling a scene with voice, gesture and vivid language. // Sprechen: eine Szene lebendig machen. // Govor: oživljavanje scene.',
    v: [
      vb('sahnelemek', 'sahneliyorum', 'to stage // inszenieren // inscenirati|postaviti na scenu'),
      n('mimik', 'facial expression // die Mimik // mimika'),
      n('jest', 'gesture // die Geste // gest'),
    ],
    s: [
      s('Öğrenciler, romanın son bölümünü okulda sahneledi.', 'The students staged the last chapter of the novel at school. // Die Schüler inszenierten das letzte Kapitel. // Učenici su u školi inscenirali posljednje poglavlje romana.', 'sahneledi'),
      s('Oyuncunun mimikleri, sözlerinden daha çok şey anlatıyordu.', 'The actor\'s facial expressions said more than his words. // Die Mimik sagte mehr als Worte. // Glumčeva mimika govorila je više od njegovih riječi.', 'mimikleri'),
      s('Konuşurken elleriyle büyük jestler yapıyordu.', 'He made big gestures with his hands while talking. // Er gestikulierte stark. // Dok je govorio, pravio je velike geste rukama.', 'jestler'),
    ],
    x: [
      P('spoken_dialogue', { q: 'Retell the scene from lesson 2 (Halil meets the old woman) in your own words in about 1 minute, as if telling it to friends. Use at least two similes and one -cAsInA. // Erzähle die Szene nach (ca. 1 Min.). // Prepričaj scenu (oko 1 min).', m: 'Düşünün, ağustosun ortası, öğle vakti. Güneş tepeden, sanki toprağı çatlatırcasına yakıyor. Halil adında bir adam, eşeğiyle birlikte bozkırda yürüyor; sırtındaki çuval bir dağ kadar ağır. Ter içinde, sinirli, köye daha iki saat var. Birden yolun kenarındaki tek ağacın gölgesinde yaşlı bir kadın görüyor. Kadın, hiçbir şey olmamışçasına oturmuş, yün eğiriyor ve türkü mırıldanıyor. Halil şaşırıyor: "Bu cehennemde ne işin var?" diyor. Kadın gülümsüyor: "Otur da biraz soluklan, yol kaçmaz." Ve Halil, uzun zamandır ilk kez, durup oturuyor.', e: ['sanki', 'kadar', 'olmamışçasına', 'birden'] }),
      P('describe_image', { q: 'Imagine a painting: an old fisherman mending nets on a quay at sunset, gulls above, a cat at his feet. Describe it vividly (about 1 minute) with colours (-ImsI), sounds and one personification. // Beschreibe ein vorgestelltes Gemälde. // Opiši zamišljenu sliku.', m: 'Resimde gün batımında bir rıhtım görüyoruz. Gökyüzü pembemsi, deniz ise turuncu ve morumsu ışıklarla kaplı. Yaşlı bir balıkçı, eski bir tabureye oturmuş, ağlarını onarıyor. Elleri yavaş ama emin; sanki o ağları yüz yıldır örüyormuş gibi. Tepede martılar çığlık atıyor, sabırsız müşteriler gibi akşam yemeğini bekliyorlar. Adamın ayağının dibinde tekir bir kedi kıvrılmış, gözlerini yarı kapatmış. Deniz, rıhtımın taşlarını usulca okşuyor. Bütün sahnede bir yorgunluk ama aynı zamanda derin bir huzur var.', e: ['pembemsi', 'sanki', 'gibi', 'okşuyor'] }),
      C('appropriate_response', 'You are telling a story and your listener looks confused. Best move? // Zuhörer ist verwirrt. // Slušalac je zbunjen.', ['Bir saniye, baştan anlatayım: Yani adam yorgun, kadın ise çok sakin.', 'Devam ederim, anlamasan da olur.', 'Hikâyeyi bırakırım.'], 0),
      P('read_aloud', { t: 'Kadın, hiçbir şey olmamışçasına oturmuş, bir yandan yün eğiriyor, bir yandan da kendi kendine bir türkü mırıldanıyordu.' }),
    ],
  },
  10: {
    i: 'Chapter review: figures of speech, -cAsInA, similes, descriptive writing, Yaşar Kemal. // Kapitelwiederholung. // Ponavljanje poglavlja.',
    v: [],
    s: [
      s('İyi bir benzetme, okurun gözünde bir anda bir resim canlandırır.', 'A good simile instantly brings a picture to life in the reader\'s eye. // Ein guter Vergleich erzeugt sofort ein Bild. // Dobro poređenje u trenu oživi sliku u čitaočevim očima.', 'canlandırır'),
    ],
    x: [
      Z('multiple_blanks', 'Bizi hiç ___ yanımızdan geçti. (as if he hadn\'t seen) · Gol olunca tribünler ___ bağırdı. · Kalbi taş ___ sertti.', ['görmemişçesine :: görmemişçesine,görmemişcesine,görmüyorcasına', 'çılgıncasına :: çılgıncasına,çılgıncesine,çılgın', 'gibi :: gibi,kadar,misal']),
      M('word_matching', [['kişileştirme', 'Rüzgâr ağlıyordu.'], ['abartma', 'Bin kere söyledim!'], ['eğretileme', 'Kalbi taştandı.'], ['tezat', 'Gece ile gündüz kadar farklı.']]),
      C('reverse_translation', 'She smiled as if she had known us for years. // Sie lächelte, als kenne sie uns seit Jahren. // Nasmiješila se kao da nas poznaje godinama.', ['Bizi yıllardır tanıyormuşçasına gülümsedi.', 'Bizi yıllardır tanıdığı için gülümsedi.', 'Bizi yıllardır tanıyacakmış gülümsedi.'], 0),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'İyi bir benzetme, okurun gözünde bir anda bir resim canlandırır.|İyi bir benzetme okurun gözünde bir anda bir resim canlandırır.', { a: 'İyi bir benzetme, okurun gözünde bir anda bir resim canlandırır.' }),
      C('main_idea', 'What is the main point of this short talk? // Hauptaussage? // Glavna poruka?', ['fresh images are better than many clichéd ones // frische Bilder statt Klischees // svježe slike bolje su od mnogo klišeja', 'never use similes // nie Vergleiche // nikad ne koristiti poređenja', 'long sentences are always better // lange Sätze sind besser // duge rečenice su uvijek bolje'], 0, { a: 'Yazı atölyesinde size hep aynı şeyi söylüyorum: Üç tane eskimiş benzetme yerine bir tane taze imge bulun. "Kar gibi beyaz" demeyin; o beyazlığı ilk kez gören biri gibi bakın.' }),
      W('story', 'Write the opening of a short story (150–190 words) set in a landscape (sea, mountain, steppe, city at night). Use at least one metaphor, one personification, one -cAsInA and one -ImsI colour; end with a moment of surprise. // Beginn einer Kurzgeschichte (150–190 Wörter). // Početak kratke priče (150–190 riječi).', 150, 190, 'Dağ, o sabah her zamankinden daha sessizdi. Sis, yamaçlara gri bir şal gibi sarılmış, köyün evlerini birer birer yutmuştu. Ayla, elinde bir fener, patikadan yukarı tırmanıyordu. Ayaklarının altında ıslak yapraklar, sanki onu uyarırcasına hışırdıyordu.\n\nYirmi yıldır bu dağa çıkmamıştı. Babası öldükten sonra şehre taşınmış, dağı aklından silmeye çalışmıştı. Ama dağ unutmamıştı onu. Her rüzgârda adını fısıldıyor, her kar yağışında kapısını çalıyordu.\n\nZirveye yaklaştıkça sis inceldi. Gökyüzü önce kurşunimsi, sonra soluk bir pembeye döndü. Ayla durdu, nefesini toparladı. Babasının yıllar önce yaptığı küçük taş kulübe hâlâ oradaydı; çatısı çökmüş, kapısı yarı açık.\n\nİçeri adım attığında donakaldı. Ocakta taze bir ateş yanıyordu. Ve ateşin yanında, sanki yirmi yıldır onu bekliyormuşçasına, buharı tüten bir bardak çay duruyordu.', ['metaphor + personification // Metapher + Personifikation // metafora + personifikacija', '-cAsInA + -ImsI', 'surprise ending // überraschendes Ende // iznenađujući kraj'], { rubric: ['vocabulary', 'grammar', 'coherence', 'task'] }),
    ],
  },
};
module.exports = fin(ch);
