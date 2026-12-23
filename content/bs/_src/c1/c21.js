// C1 c21 Retorika – Rhetoric: figures, persuasion, addressing an audience. The speeches are original and invented.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Rhetoric vocabulary: ethos, pathos, logos, anaphora, climax, antithesis, rhetorical question. // Wortschatz der Rhetorik. // Retorik kelimeleri.',
    r: 'govornik publika uvjerljiv argument nastup trema obracanje retoricko-pitanje',
    v: [
      n('retorika', 'f', null, 'rhetoric // die Rhetorik // retorik|hitabet'),
      n('anafora', 'f', 'anafore', 'anaphora (repetition at the start) // die Anapher // söz başı yinelemesi'),
      n('gradacija', 'f', 'gradacije', 'climax|gradation // die Steigerung|Klimax // dereceleme'),
      n('antiteza', 'f', 'antiteze', 'antithesis // die Antithese // karşıtlık'),
      n('etos', 'm', null, 'ethos (speaker’s credibility) // das Ethos // etos (inandırıcılık)'),
      n('patos', 'm', null, 'pathos (emotional appeal) // das Pathos // patos (duygusal çağrı)'),
      n('logos', 'm', null, 'logos (appeal to reason) // der Logos // logos (akla çağrı)'),
      n('govornica', 'f', 'govornice', 'lectern|podium // das Rednerpult // kürsü'),
      vb('obratiti se', 'obratim se,obrate se,obratio se', 'to address (someone) // sich wenden an // hitap etmek', { id: 'obratiti-se-c1' }),
    ],
    s: [
      s('Profesorica je stala za govornicu i obratila se publici bez papira.', 'The professor stepped up to the lectern and addressed the audience without notes. // Die Professorin trat ans Pult und sprach frei. // Profesör kürsüye çıktı ve kâğıtsız biçimde dinleyicilere hitap etti.', 'obratila se'),
      s('Dobar govor spaja logos i patos, a etos govornika daje mu težinu.', 'A good speech combines logos and pathos, and the speaker’s ethos gives it weight. // Eine gute Rede verbindet Logos und Pathos … // İyi bir konuşma logos ile patosu birleştirir, konuşmacının etosu ona ağırlık verir.', 'patos'),
    ],
    xa: 'o0 t1 d1',
    x: [
      M('definition_matching', [['anafora', 'ponavljanje riječi na početku više rečenica'], ['gradacija', 'postepeno pojačavanje izraza'], ['antiteza', 'suprotstavljanje dva pojma ili misli'], ['retoričko pitanje', 'pitanje na koje se ne očekuje odgovor']], { i: I3.def }),
      K('word_categorization', [['etos // Ethos // etos', ['Kao ljekarka s dvadeset godina iskustva …', 'Ovdje sam rođen i ovdje ostajem.']], ['logos // Logos // logos', ['Podaci pokazuju pad od trideset posto.', 'Ako je to tačno, onda slijedi …']], ['patos // Pathos // patos', ['Zamislite lice svog djeteta.', 'Zar nas nije stid?']]]),
      C('vocabulary_in_context', '„Molimo, tražimo, zahtijevamo!“ primjer je ___.', ['gradacije', 'antiteze', 'etosa'], 0),
      C('synonym_selection', 'retorika ≈ ?', ['vještina govorništva', 'pravopis', 'gramatika'], 0, { i: I3.syn }),
    ],
  },
  2: {
    i: 'Read an original, invented speech at the reopening of a rebuilt library, then its analysis. // Lies eine erfundene Rede. // Uydurma bir konuşma okuyun.',
    v: [
      n('svečano otvaranje', 'n', null, 'official opening // die feierliche Eröffnung // resmî açılış'),
      v('dragi sugrađani', 'phrase', 'dear fellow citizens // liebe Mitbürger // sevgili hemşehrilerim', { reg: 'formal' }),
    ],
    rd: rd2('Knjige se vraćaju kući', 'essay',
      'Ovo je izmišljen govor izmišljene načelnice, napisan kao primjer.\n\nDragi sugrađani, dragi čitaoci, dragi prijatelji ove kuće,\n\nprije trideset godina ova zgrada bila je prazna. Prazne police, prazne čitaonice, prazni prozori. Danas stojimo u istoj zgradi – i ona je puna.\n\nPamtimo dan kada su knjige nestale. Pamtimo ruke koje su ih spašavale. Pamtimo bibliotekarku koja je katalog nosila kući, list po list, da ne izgori. Ali ne okupili smo se danas samo da pamtimo, nego da počnemo.\n\nNeki su govorili da je obnova preskupa. Da ima važnijih stvari od knjiga. Pitam vas: šta je važnije od mjesta na kojem dijete prvi put otkrije da svijet nije veći od njegove mašte? Biblioteka nije luksuz. Biblioteka je dokaz da vjerujemo u budućnost.\n\nZato vas molim – ne, zato vas pozivam – dođite. Dovedite djecu. Dovedite komšije. Posudite knjigu, vratite je, posudite drugu. Neka ova kuća nikad više ne bude prazna.\n\nHvala vam.\n\n*\n\nKratka analiza: Govor počinje antitezom „prazna – puna“, koja odmah postavlja okvir: od gubitka ka obnovi. Anafora „Pamtimo…“ stvara ritam i kolektivno „mi“. Govornica unaprijed pobija protivargument („preskupa je“) retoričkim pitanjem. Gradacija „molim – ne, pozivam“ pretvara molbu u poziv na akciju. Završni dio vraća se slici prazne kuće, pa govor ima kružnu kompoziciju.',
      [['čitaonica', 'reading room // der Lesesaal // okuma salonu'], ['katalog', 'catalogue // der Katalog // katalog'], ['pobijati', 'to refute // widerlegen // çürütmek'], ['protivargument', 'counter-argument // das Gegenargument // karşı argüman'], ['kružna kompozicija', 'circular structure // die Ringkomposition // döngüsel yapı']],
      [
        qi('Koja je glavna poruka govora?', ['biblioteka je simbol vjere u budućnost; građani su pozvani da je koriste', 'obnova je bila preskupa', 'knjige više nisu važne'], 0),
        qs('Koju antitezu koristi uvod?', ['prazna – puna', 'staro – novo', 'grad – selo'], 0),
        qm('Kako govornica pobija protivargument o cijeni?', ['retoričkim pitanjem o značaju biblioteke za djecu', 'navođenjem tačnih troškova', 'ignorisanjem'], 0),
        qt('Prema analizi, govor nema jasnu kompoziciju.', 1),
        qv('„Molim – ne, pozivam“ je primjer …', ['gradacije', 'eufemizma', 'oksimorona'], 0),
      ]),
    x: [
      M('match_headings', [['uvod', 'antiteza prazno – puno'], ['drugi dio', 'anafora i sjećanje'], ['treći dio', 'pobijanje protivargumenta'], ['završetak', 'poziv na akciju i kružni kraj']], { i: I3.head }),
      C('long_reading', 'Why does the speaker use “mi” (pamtimo, okupili smo se)? // Warum „wir“? // Konuşmacı neden “biz” kullanıyor?', ['to create a shared identity with the audience // gemeinsame Identität // dinleyicilerle ortak kimlik yaratmak için', 'because she is shy // weil sie schüchtern ist // utangaç olduğu için', 'it is a grammatical rule // eine Grammatikregel // dilbilgisi kuralı olduğu için'], 0),
    ],
  },
  3: {
    i: 'Rhetorical figures in practice: anaphora, tricolon, antithesis, climax, rhetorical question. // Rhetorische Figuren. // Söz sanatları.',
    v: [
      n('trikolon', 'm', null, 'tricolon (rule of three) // das Trikolon // üçleme'),
      n('ponavljanje', 'n', null, 'repetition // die Wiederholung // tekrar', { id: 'ponavljanje-c1' }),
    ],
    s: [
      s('Trebamo škole koje su otvorene, sigurne i besplatne.', 'We need schools that are open, safe and free. // Wir brauchen offene, sichere und kostenlose Schulen. // Açık, güvenli ve ücretsiz okullara ihtiyacımız var.', 'otvorene, sigurne i besplatne'),
      s('Ne pitajmo šta grad može dati nama, nego šta mi možemo dati gradu.', 'Let us not ask what the city can give us, but what we can give the city. // Fragen wir nicht, was die Stadt uns geben kann … // Şehrin bize ne verebileceğini değil, bizim şehre ne verebileceğimizi soralım.', 'nego šta mi možemo'),
    ],
    g: gn('bs-g-rhetoric', 'Key figures: anafora (Pamtimo… Pamtimo…), trikolon (otvorene, sigurne i besplatne), antiteza (nije luksuz – nego dokaz), gradacija (molim – tražim – zahtijevam), retoričko pitanje (Šta je važnije od …?), hijazam (Ne živimo da bismo radili, nego radimo da bismo živjeli). Each figure needs a purpose: rhythm, emphasis, contrast, emotional rise. In analysis: quote – name – effect. Too many figures in a short speech sound pompous (pompezno). // Figuren: Anapher, Trikolon, Antithese, Klimax, rhetorische Frage, Chiasmus; jede mit Zweck; Analyse: zitieren – benennen – Wirkung. // Söz sanatları: anafora, üçleme, karşıtlık, dereceleme, retorik soru, hiazm; her biri bir amaçla; çözümleme: alıntı – adlandırma – etki.',
      [['Ne živimo da bismo radili, nego radimo da bismo živjeli.', 'We don’t live to work, we work to live. // Wir leben nicht, um zu arbeiten … // Çalışmak için yaşamıyoruz, yaşamak için çalışıyoruz.']]),
    xa: 'o1 t0',
    x: [
      K('word_categorization', [['anaphora // Anapher // anafora', ['Pamtimo dan… Pamtimo ruke… Pamtimo ljude…']], ['antithesis // Antithese // karşıtlık', ['Biblioteka nije luksuz, nego dokaz.', 'Prije prazna, danas puna.']], ['tricolon // Trikolon // üçleme', ['brže, jeftinije i sigurnije', 'dođite, slušajte, učestvujte']]]),
      I('sentence_transformation', 'Make a tricolon: “Novi park je zelen i siguran.” (add a third adjective) // Dreierfigur. // Üçleme yapın.', 'Novi park je zelen, siguran i dostupan.|Novi park je zelen, siguran i besplatan.|Novi park je zelen, siguran i otvoren.'),
      C('correct_sentence_selection', 'Which sentence contains a chiasmus? // Welcher Satz enthält einen Chiasmus? // Hangisinde hiazm var?', ['Ne živimo da bismo radili, nego radimo da bismo živjeli.', 'Radimo mnogo i živimo dobro.', 'Živimo, radimo, spavamo.'], 0),
      Z('fill_blank', 'Molimo, tražimo, a na kraju ___!', ['zahtijevamo :: zahtijevamo,šutimo,odustajemo'], 'We ask, we demand, and finally we insist! // Wir bitten, fordern und verlangen schließlich! // Rica ediyoruz, istiyoruz ve sonunda talep ediyoruz!'),
    ],
  },
  4: {
    i: 'Listen to an invented analysis of a speech on a radio programme. // Hör eine erfundene Redeanalyse. // Uydurma bir konuşma çözümlemesi dinleyin.',
    v: [
      n('pompeznost', 'f', null, 'pomposity // die Schwülstigkeit // tumturak', { n: 'adj. pompezan. // Adj. pompezan. // Sıfat: pompezan.' }),
      v('pogoditi ton', 'phrase', 'to strike the right tone // den richtigen Ton treffen // doğru tonu tutturmak'),
    ],
    s: [
      s('Govornik nije pogodio ton: za tužnu priliku bio je previše pompezan.', 'The speaker didn’t strike the right tone: he was too pompous for a sad occasion. // Der Redner traf nicht den richtigen Ton. // Konuşmacı doğru tonu tutturamadı: üzücü bir durum için fazla tumturaklıydı.', 'pogodio ton'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What does the analyst praise in the speech? // Was lobt der Analyst? // Analist neyi övüyor?', ['the concrete personal example at the start // das konkrete persönliche Beispiel // baştaki somut kişisel örnek', 'the length // die Länge // uzunluğu', 'the jokes // die Witze // şakaları'], 0, { i: LISTEN, a: 'Ovo je izmišljena emisija. – Govor ministrice na otvaranju sajma trajao je dvadeset minuta. Najjači dio bio je početak: umjesto statistike, ispričala je priču o svojoj baki, koja je na pijaci prodavala sir. To je odmah izgradilo etos – publika je osjetila da govori iz iskustva. Problem je nastao u sredini, kada je nabrojala četrnaest mjera u jednom dahu. Niko ne pamti četrnaest stvari; pamtimo tri. Na kraju je pokušala gradaciju – „radimo, gradimo, pobjeđujemo“ – ali poslije onolikog nabrajanja to je zvučalo pomalo pompezno. Moja ocjena: odličan uvod, preopterećena sredina, kraj koji nije pogodio ton.' }),
      M('listen_match', [['uvod', 'priča o baki – jak etos'], ['sredina', 'četrnaest mjera – previše'], ['kraj', 'gradacija – pomalo pompezno'], ['ukupna ocjena', 'odličan uvod, slabija sredina']], { i: LISTEN, a: 'Uvod s pričom o baki izgradio je etos. U sredini je nabrojano četrnaest mjera – previše. Kraj s gradacijom zvučao je pomalo pompezno. Ukupno: odličan uvod, preopterećena sredina.' }),
      C('speaker_intention', 'What rule does the analyst imply with “pamtimo tri”? // Welche Regel? // Analist hangi kurala işaret ediyor?', ['the rule of three – limit key points // Dreierregel // üç kuralı – ana noktaları sınırlayın', 'speeches should last three minutes // drei Minuten // konuşmalar üç dakika sürmeli', 'use three languages // drei Sprachen // üç dil kullanın'], 0, { a: 'Niko ne pamti četrnaest stvari; pamtimo tri.' }),
      I('listen_type', I3.listen, 'Niko ne pamti četrnaest stvari.', { a: 'Niko ne pamti četrnaest stvari.' }),
    ],
  },
  5: {
    i: 'Addressing an audience: forms of address, opening and closing formulas, vocative. // Publikum anreden. // Dinleyicilere hitap.',
    v: [
      v('dame i gospodo', 'phrase', 'ladies and gentlemen // meine Damen und Herren // bayanlar baylar', { reg: 'formal' }),
      v('uvaženi gosti', 'phrase', 'distinguished guests // verehrte Gäste // değerli konuklar', { reg: 'formal' }),
      v('na kraju, dozvolite mi', 'phrase', 'finally, allow me // abschließend erlauben Sie mir // son olarak, izin verirseniz', { reg: 'formal' }),
    ],
    s: [
      s('Uvaženi gosti, dame i gospodo, dozvolite mi da vas pozdravim u ime organizatora.', 'Distinguished guests, ladies and gentlemen, allow me to greet you on behalf of the organisers. // Verehrte Gäste, meine Damen und Herren … // Değerli konuklar, bayanlar baylar, organizatörler adına sizi selamlamama izin verin.', 'dame i gospodo'),
      s('Na kraju, dozvolite mi da se zahvalim svima koji su ovo omogućili.', 'Finally, allow me to thank everyone who made this possible. // Abschließend möchte ich allen danken … // Son olarak, bunu mümkün kılan herkese teşekkür etmeme izin verin.', 'Na kraju, dozvolite mi'),
    ],
    g: gn('bs-g-persuasive-language', 'Addressing an audience: protocol order (Uvaženi gospodine predsjedniče, ekselencije, dame i gospodo, dragi prijatelji), vocative in titles (gospodine načelniče, profesorice Hadžić), inclusive openings (Drage kolegice i kolege – gender-inclusive pairing), framing formulas (Dozvolite mi da …, Čast mi je …, Želio/Željela bih na početku …), transitions (Prelazim na …, To me dovodi do …), and closings (Na kraju, dozvolite mi …, Hvala vam na pažnji). Register ranges from ceremonial (Čast mi je i zadovoljstvo …) to warm (Dragi moji …). // Anrede: Protokollreihenfolge, Vokativ in Titeln, geschlechtergerechte Paare (kolegice i kolege), Rahmenformeln (Dozvolite mi …, Čast mi je …), Übergänge, Schlussformeln. // Hitap: protokol sırası, unvanlarda seslenme hâli, cinsiyet kapsayıcı çiftler (kolegice i kolege), çerçeve kalıpları (Dozvolite mi …, Čast mi je …), geçişler, kapanış kalıpları.',
      [['Čast mi je i zadovoljstvo otvoriti ovogodišnju konferenciju.', 'It is an honour and a pleasure to open this year’s conference. // Es ist mir eine Ehre und Freude … // Bu yılki konferansı açmak benim için bir onur ve zevk.']]),
    xa: 'o0 t1',
    x: [
      Z('multiple_blanks', 'Poštovani ___ načelniče, drage kolegice ___ kolege …', ['gospodine :: gospodine,gospodin,gospodina', 'i :: i,ili,a'], 'Dear Mr Mayor, dear colleagues … // Sehr geehrter Herr Bürgermeister, liebe Kolleginnen und Kollegen … // Sayın Belediye Başkanı, sevgili meslektaşlarım …'),
      O('sentence_ordering', 'Order the parts of a ceremonial speech. // Ordne die Teile. // Bölümleri sıralayın.', 'Uvaženi gosti, dame i gospodo, || čast mi je otvoriti ovaj skup. || Prije svega, želim istaći … || To me dovodi do drugog pitanja … || Na kraju, dozvolite mi da se zahvalim … || Hvala vam na pažnji.'),
      C('scenario_decision', 'Which opening fits a wedding toast among friends? // Welche Eröffnung passt zu einem Hochzeitstoast? // Düğün kadeh konuşmasına hangisi uyar?', ['Dragi moji, ne mogu vjerovati da stojim ovdje …', 'Uvaženi gospodine predsjedniče, ekselencije …', 'Prema članu 12. stav 2. …'], 0),
      C('correct_sentence_selection', 'Which vocative is correct? // Welcher Vokativ ist korrekt? // Hangi seslenme doğru?', ['Poštovana profesorice Hadžić,', 'Poštovana profesorica Hadžić,', 'Poštovani profesor Hadžić, (to a woman)'], 0),
    ],
  },
  6: {
    i: 'Preparing a wedding toast (zdravica) with a friend (invented). // Eine Hochzeitsrede vorbereiten. // Düğün konuşması hazırlamak.',
    r: 'zdravica anegdota',
    v: [
      v('podići čašu', 'phrase', 'to raise a glass // das Glas erheben // kadeh kaldırmak'),
    ],
    d: dl('Zdravica // Der Toast // Kadeh konuşması', 'Ajla helps her brother Haris prepare a toast for his best friend’s wedding. // Ajla hilft Haris. // Ajla, kardeşi Haris’e yardım ediyor.', [
      ['Haris', 'Imam tri stranice. Počinjem od toga kad smo se upoznali u prvom razredu…', 'I’ve got three pages. I start with when we met in first grade… // Ich habe drei Seiten … // Üç sayfam var. Birinci sınıfta tanıştığımız günden başlıyorum…'],
      ['Ajla', 'Tri stranice? Ljudi će ti zaspati u supi. Zdravica treba trajati dvije, najviše tri minute.', 'Three pages? People will fall asleep in their soup. A toast should last two, three minutes at most. // Drei Seiten? Die Leute schlafen ein. // Üç sayfa mı? İnsanlar çorbanın içinde uyuyakalır. Kadeh konuşması en fazla iki üç dakika sürmeli.'],
      ['Haris', 'Dobro, šta da izbacim?', 'OK, what should I cut? // Was soll ich streichen? // Peki, neyi çıkarayım?'],
      ['Ajla', 'Zadrži jednu anegdotu, onu s biciklom – smiješna je, a niko se ne osramoti. Onda par riječi o mladoj, da ne ispadne da je govor samo o vama dvojici.', 'Keep one anecdote, the one with the bike – it’s funny and nobody is embarrassed. Then a few words about the bride, so it doesn’t seem the speech is only about you two. // Eine Anekdote, die mit dem Fahrrad … dann ein paar Worte über die Braut. // Bir anekdot bırak, bisikletli olanı – komik ve kimse utanmıyor. Sonra gelin hakkında birkaç söz, konuşma sadece ikiniz hakkındaymış gibi olmasın.'],
      ['Haris', 'I kako da završim?', 'And how do I finish? // Und wie schließe ich? // Peki nasıl bitireyim?'],
      ['Ajla', 'Kratko i toplo. Pozoveš sve da podignu čaše: „Za Dženana i Lanu – da im kuća uvijek bude puna smijeha!“', 'Short and warm. You invite everyone to raise their glasses: “To Dženan and Lana – may their home always be full of laughter!” // Kurz und herzlich … // Kısa ve sıcak. Herkesi kadeh kaldırmaya davet edersin: “Dženan ve Lana’ya – evleri hep kahkahayla dolsun!”'],
    ]),
    x: [
      C('dialogue_comprehension', 'Which anecdote does Ajla recommend keeping, and why? // Welche Anekdote und warum? // Hangi anekdot ve neden?', ['the bike story – funny and embarrassing nobody // die Fahrradgeschichte – lustig, niemand blamiert // bisiklet hikâyesi – komik ve kimseyi utandırmıyor', 'all of them // alle // hepsi', 'none // keine // hiçbiri'], 0),
      C('speaker_intention', 'Why should Haris mention the bride? // Warum die Braut erwähnen? // Haris neden gelinden bahsetmeli?', ['to keep the speech balanced and inclusive // ausgewogen und einschließend // konuşmayı dengeli ve kapsayıcı tutmak için', 'because she wrote it // sie hat sie geschrieben // gelin yazdığı için', 'to make it longer // um sie zu verlängern // uzatmak için'], 0),
      W('open_question', 'Write a two-minute toast (130–170 words) for a friend’s wedding, birthday or graduation: address, one anecdote, a compliment to both/all, a wish, raising the glass. // Schreib einen Toast (130–170 Wörter). // Bir kadeh konuşması yazın (130–170 kelime).', 130, 170, 'Dragi moji,\n\nza one koji me ne znaju – ja sam Haris, Dženanov najbolji prijatelj još od prvog razreda. Kad smo imali deset godina, Dženan je odlučio da nas dvojica biciklom idemo do mora. Stigli smo do Ilidže, a onda nas je pokupio njegov babo. Od tada znam dvije stvari: Dženan uvijek ima velike planove – i uvijek treba nekoga ko će ga sačekati na pola puta.\n\nLana, ti si ta osoba. Od kad si u njegovom životu, njegovi planovi stižu do cilja, a on je mirniji i sretniji nego ikad. Hvala ti na tome.\n\nNeću dugo, jer vidim da nas čeka baklava. Molim vas da podignete čaše: za Dženana i Lanu – da im kuća uvijek bude puna smijeha, a putovanja uvijek stignu dalje od Ilidže! Živjeli!', ck3('reg', 'len'), { rubric: ['task', 'structure', 'vocabulary', 'grammar'] }),
    ],
  },
  7: {
    i: 'Culture: speech traditions in Bosnia and Herzegovina. // Kultur: Redetraditionen. // Kültür: konuşma gelenekleri.',
    v: [
      n('govorništvo', 'n', null, 'oratory // die Redekunst // hitabet'),
      n('nobelovski govor', 'm', null, 'Nobel lecture|acceptance speech // die Nobelrede // Nobel konuşması'),
    ],
    c: 'Public speaking in Bosnia and Herzegovina draws on several traditions. Religious communities have their own forms of address – for example the Friday sermon (hutba) in mosques and sermons (propovijedi) in churches. At family celebrations, toasts and speeches by an experienced speaker are common, especially at weddings. In political life, parliamentary debates are broadcast and often quoted, sometimes for their rhetoric rather than their content. A well-known literary speech is Ivo Andrić’s Nobel lecture of 1961, usually known in Bosnian as “O priči i pričanju” (On the story and storytelling), in which he reflects on the role of the storyteller. In schools and universities, debating clubs and public-speaking competitions have become popular. (Details to be checked by a reviewer; no quotations used.) // Öffentliches Reden in BiH speist sich aus mehreren Traditionen: Freitagspredigt (hutba) in Moscheen, Predigten in Kirchen, Trinksprüche bei Familienfesten, Parlamentsdebatten, die oft zitiert werden. Eine bekannte literarische Rede ist Ivo Andrićs Nobelvortrag von 1961, auf Bosnisch meist „O priči i pričanju“, über die Rolle des Erzählers. Debattierclubs und Redewettbewerbe sind an Schulen und Unis beliebt. (Zu prüfen; keine Zitate.) // Bosna-Hersek’te topluluk önünde konuşma birkaç geleneğe dayanır: camilerde cuma hutbesi, kiliselerde vaaz, aile kutlamalarında kadeh konuşmaları, sıkça alıntılanan meclis tartışmaları. Bilinen bir edebî konuşma Ivo Andrić’in 1961 Nobel konuşmasıdır; Boşnakçada genellikle “O priči i pričanju” (Hikâye ve hikâye anlatımı üzerine) olarak bilinir ve anlatıcının rolünü ele alır. Okul ve üniversitelerde münazara kulüpleri ve hitabet yarışmaları yaygınlaştı. (Kontrol edilmelidir; alıntı kullanılmadı.)',
    s: [
      s('U svom nobelovskom govoru Andrić razmišlja o ulozi pripovjedača.', 'In his Nobel lecture Andrić reflects on the role of the storyteller. // In seiner Nobelrede denkt Andrić über den Erzähler nach. // Andrić Nobel konuşmasında anlatıcının rolü üzerine düşünür.', 'nobelovskom govoru'),
    ],
    xa: 't0 r0',
    x: [
      C('specific_information', 'In which year did Andrić give his Nobel lecture? // In welchem Jahr? // Hangi yıl?', ['1961', '1945', '1984'], 0),
      C('main_idea', 'What does the note mainly describe? // Was beschreibt der Text? // Not esas olarak neyi anlatıyor?', ['different settings and traditions of public speaking // verschiedene Redetraditionen // farklı konuşma gelenekleri', 'one famous politician // einen Politiker // ünlü bir politikacıyı', 'grammar rules // Grammatikregeln // dilbilgisi kurallarını'], 0),
      C('true_false', 'The note quotes Andrić’s speech at length. // Der Text zitiert Andrić ausführlich. // Not Andrić’in konuşmasından uzun alıntı yapıyor.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
    ],
  },
  8: {
    i: 'Write a speech (250–300 words) for a public occasion. // Schreib eine Rede. // Bir konuşma yazın.',
    v: [
      v('pozivam vas da', 'phrase', 'I invite/urge you to // ich lade Sie ein|fordere Sie auf // sizi … davet ediyorum', { reg: 'formal' }),
      v('zajedno možemo', 'phrase', 'together we can // gemeinsam können wir // birlikte yapabiliriz'),
    ],
    s: [
      s('Pozivam vas da se pridružite, jer zajedno možemo više nego svako za sebe.', 'I urge you to join, because together we can do more than each on our own. // Ich lade Sie ein mitzumachen … // Sizi katılmaya davet ediyorum, çünkü birlikte tek başımıza olduğumuzdan fazlasını yapabiliriz.', 'zajedno možemo'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write a speech (250–300 words) for one occasion: opening of a community garden, a school graduation, or a campaign for blood donation. Include: protocol address, a concrete story (ethos), at least one fact or argument (logos – invented figures must be marked), three figures of speech (anaphora, tricolon, rhetorical question, antithesis…), refutation of one objection, a call to action, a circular ending. // Schreib eine Rede (250–300 Wörter). // Bir konuşma yazın (250–300 kelime).', 250, 300,
        'Dragi sugrađani, drage komšinice i komšije,\n\nprije godinu dana na ovom mjestu bio je beton. Siv, prazan, zaboravljen. Danas ovdje rastu paradajz, bosiljak i – nadam se – nova prijateljstva.\n\nSjećam se prvog sastanka. Bilo nas je sedmero, u hodniku zgrade, s jednom skicom na papiru. Neko je rekao: „Ovo nikad neće proći.“ Pitam vas danas: da smo tada odustali, gdje bi naša djeca učila odakle dolazi hrana?\n\nZnam da neki misle da je bašta luksuz, da grad ima preča posla. Ali ova bašta ne košta grad ništa – izgradili smo je volonterskim radom i donacijama. A daje mnogo: hladovinu ljeti, mjesto za druženje starijih i učionicu na otvorenom za djecu.\n\nOva bašta nije samo zemlja. Ona je mjesto susreta. Ona je mjesto učenja. Ona je mjesto na kojem komšije ponovo postaju komšije.\n\nZato vas pozivam: dođite subotom ujutro, donesite rukavice, donesite djecu, donesite dobru volju. Ne treba vam znanje – treba vam samo malo vremena. Zajedno možemo od jedne bašte napraviti deset.\n\nPrije godinu dana ovdje je bio beton. Neka za deset godina niko i ne vjeruje da je ikad bilo tako.\n\nHvala vam.',
        ck3('Address, story, argument, refutation, figures, call to action, circular ending. // Anrede, Geschichte, Argument, Widerlegung, Figuren, Aufruf, Ringschluss. // Hitap, hikâye, argüman, çürütme, söz sanatları, çağrı, döngüsel son.', 'len'), { rubric: ['task', 'structure', 'vocabulary', 'grammar', 'coherence'] }),
    ],
  },
  9: {
    i: 'Deliver a persuasive two-minute speech and get feedback. // Halte eine zweiminütige Überzeugungsrede. // İki dakikalık ikna edici bir konuşma yapın.',
    v: [
      v('kontakt očima', 'phrase', 'eye contact // der Blickkontakt // göz teması'),
      v('napraviti pauzu', 'phrase', 'to pause // eine Pause machen // duraklamak'),
    ],
    s: [
      s('Napravite pauzu prije ključne rečenice i održavajte kontakt očima s publikom.', 'Pause before the key sentence and keep eye contact with the audience. // Machen Sie vor dem Kernsatz eine Pause … // Anahtar cümleden önce duraklayın ve dinleyicilerle göz temasını sürdürün.', 'kontakt očima'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Deliver a two-minute persuasive speech: “Zašto bi svaki grad trebao imati besplatnu javnu biblioteku otvorenu i vikendom.” Use protocol address, one story, one argument, a rhetorical question, a tricolon and a call to action. // Halte eine zweiminütige Rede. // İki dakikalık bir konuşma yapın.', m: 'Dame i gospodo, dragi prijatelji, kada sam bila dijete, subotom su sve biblioteke bile zatvorene – a upravo subotom sam imala vremena da čitam. Pitam vas: kome služi biblioteka koja je otvorena samo dok smo svi na poslu i u školi? Biblioteka otvorena vikendom znači više čitanja, više susreta i više jednakih šansi za djecu čiji roditelji ne mogu kupovati knjige. Neko će reći da je to skupo. Ali znanje je jedina investicija koja nikad ne gubi vrijednost. Zato vas pozivam: potpišite peticiju, dođite na javnu raspravu i recite gradu da su nam knjige važne. Hvala vam.' }, { rubric: ['task', 'structure', 'vocabulary', 'clarity'] }),
      C('appropriate_response', 'Feedback after a speech: which is constructive? // Konstruktives Feedback? // Yapıcı geri bildirim?', ['Uvod je bio jak; možda bi pauza prije poziva na akciju pojačala efekat.', 'Bilo je dosadno.', 'Super, ništa ne mijenjaj.'], 0),
    ],
  },
  10: {
    i: 'Review: rhetoric vocabulary, figures of speech, address. // Wiederholung. // Tekrar.',
    r: '*', xm: 6,
    s: [
      s('Anafora i gradacija daju govoru ritam, ali ih ne treba pretjerano koristiti.', 'Anaphora and climax give a speech rhythm, but they should not be overused. // Anapher und Klimax geben Rhythmus, aber nicht übertreiben. // Anafora ve dereceleme konuşmaya ritim verir ama aşırı kullanılmamalı.', 'Anafora'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Pozivanje na vlastito iskustvo i kredibilitet govornika zove se ___.', ['etos', 'patos', 'logos'], 0),
      C('correct_sentence_selection', 'Which sentence contains an antithesis? // Welcher Satz enthält eine Antithese? // Hangisinde karşıtlık var?', ['Biblioteka nije luksuz, nego potreba.', 'Biblioteka je velika i lijepa.', 'Biblioteka je otvorena.'], 0),
      Z('fill_blank', 'Uvaženi gosti, dame i ___, dobro došli!', ['gospodo :: gospodo,gospode,gospodi'], 'Distinguished guests, ladies and gentlemen, welcome! // … meine Damen und Herren … // … bayanlar baylar …'),
      I('translate_sentence', 'Translate: “Allow me to thank all the organisers.” // Übersetze. // Çevirin.', 'Dozvolite mi da se zahvalim svim organizatorima.|Dozvolite mi da zahvalim svim organizatorima.'),
      C('reverse_translation', '“rhetorical question”', ['retoričko pitanje', 'otvoreno pitanje', 'pitanje dana'], 0),
    ],
  },
};
