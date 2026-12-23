// C1 c19 Analiza medija – Media analysis: framing, loaded language, attribution verbs. All news items are invented.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Media-analysis vocabulary: framing, bias, value judgment, connotation, editorial policy. // Wortschatz der Medienanalyse. // Medya çözümlemesi kelimeleri.',
    r: 'pristrasan senzacionalizam klikbejt dezinformacija naslov podnaslov medijska-pismenost provjera-cinjenica',
    v: [
      n('uokvirivanje', 'n', null, 'framing // das Framing // çerçeveleme'),
      n('pristrasnost', 'f', null, 'bias // die Voreingenommenheit // taraflılık'),
      n('objektivnost', 'f', null, 'objectivity // die Objektivität // nesnellik'),
      n('vrijednosni sud', 'm', 'vrijednosni sudovi', 'value judgment // das Werturteil // değer yargısı'),
      n('konotacija', 'f', 'konotacije', 'connotation // die Konnotation // yan anlam'),
      n('eufemizam', 'm', 'eufemizmi', 'euphemism // der Euphemismus // örtmece'),
      n('uređivačka politika', 'f', null, 'editorial policy|editorial line // die redaktionelle Linie // yayın politikası'),
      n('propaganda', 'f', null, 'propaganda // die Propaganda // propaganda'),
      n('manipulacija', 'f', 'manipulacije', 'manipulation // die Manipulation // manipülasyon'),
      v('izvući iz konteksta', 'phrase', 'to take out of context // aus dem Zusammenhang reißen // bağlamından koparmak'),
    ],
    s: [
      s('Isti događaj može se uokviriti kao „reforma“ ili kao „rezanje prava“.', 'The same event can be framed as a “reform” or as “cutting rights”. // Dasselbe Ereignis kann als „Reform“ oder „Rechteabbau“ geframt werden. // Aynı olay “reform” ya da “hak kesintisi” olarak çerçevelenebilir.', 'uokviriti'),
      s('Izjava je izvučena iz konteksta i dobila je sasvim drugo značenje.', 'The statement was taken out of context and acquired a completely different meaning. // Die Aussage wurde aus dem Zusammenhang gerissen. // Açıklama bağlamından koparıldı ve bambaşka bir anlam kazandı.', 'izvučena iz konteksta'),
    ],
    xa: 'o0 t1 d1',
    x: [
      M('definition_matching', [['uokvirivanje', 'izbor perspektive iz koje se predstavlja događaj'], ['eufemizam', 'blaži izraz za neprijatnu stvar'], ['konotacija', 'dodatno, emocionalno značenje riječi'], ['vrijednosni sud', 'ocjena koja izražava stav, a ne činjenicu']], { i: I3.def }),
      C('vocabulary_in_context', '„Otpuštanje radnika“ nazvati „optimizacijom radne snage“ primjer je ___.', ['eufemizma', 'objektivnosti', 'propagande'], 0),
      K('word_categorization', [['fact // Tatsache // olgu', ['Sjednica je trajala tri sata.', 'Zakon je usvojen s 25 glasova.']], ['value judgment // Werturteil // değer yargısı', ['Sjednica je bila sramotna.', 'Usvojen je loš zakon.']]]),
      C('antonym_selection', 'pristrasnost ↔ ?', ['objektivnost', 'propaganda', 'manipulacija'], 0, { i: I3.ant }),
    ],
  },
  2: {
    i: 'Read three invented reports of the same invented event and compare their framing. // Lies drei erfundene Berichte über dasselbe Ereignis. // Aynı uydurma olay hakkında üç uydurma haberi okuyun.',
    v: [
      v('navodno', 'adverb', 'allegedly // angeblich // iddiaya göre', { id: 'navodno-c1' }),
      n('implikacija', 'f', 'implikacije', 'implication // die Implikation // ima'),
    ],
    rd: rd2('Jedan događaj, tri naslova', 'news',
      'Ovo su izmišljeni primjeri; grad, ljudi i portali ne postoje.\n\nPORTAL A: „Građani rekli NE: hiljade na ulicama protiv zatvaranja bolnice“\nU subotu je, prema procjeni organizatora, više od tri hiljade građana protestovalo ispred općinske zgrade. Demonstranti tvrde da bi zatvaranje odjela značilo da pacijenti moraju putovati sat vremena do najbliže bolnice. Iz općine nije bilo komentara.\n\nPORTAL B: „Nekoliko stotina okupljenih na protestu, općina: reforma neophodna“\nPrema podacima policije, u subotu se okupilo oko osamsto osoba. Načelnik je istakao da se odjel ne zatvara, nego spaja s regionalnim centrom, što će, kako navodi, poboljšati kvalitet usluge. Protest je protekao mirno.\n\nPORTAL C: „HAOS U CENTRU! Ko stoji iza protesta?“\nCentar grada u subotu je bio blokiran satima. Navodno su neki od organizatora povezani s opozicijom. Šta se zaista krije iza „brige za pacijente“?\n\nŠta primjećujemo? Broj učesnika varira od „nekoliko stotina“ do „hiljada“, jer portali biraju različite izvore. Portal A daje glas demonstrantima, portal B općini. Portal A koristi riječ „zatvaranje“, portal B „spajanje“. Portal C ne iznosi nijednu provjerljivu činjenicu, a navodnicima i riječju „navodno“ stvara sumnju bez dokaza. Nijedan naslov nije nužno lažan – ali svaki čitaocu servira drugačiju stvarnost.',
      [['protestovati', 'to protest // protestieren // protesto etmek'], ['spajati', 'to merge // zusammenlegen // birleştirmek'], ['protekao mirno', 'passed off peacefully // verlief friedlich // sakin geçti'], ['servirati', 'to serve (up) // servieren // sunmak'], ['provjerljiv', 'verifiable // überprüfbar // doğrulanabilir']],
      [
        qi('Šta je poenta posljednjeg pasusa?', ['izbor izvora i riječi oblikuje sliku događaja', 'portal A laže', 'proteste treba zabraniti'], 0),
        qs('Koji portal daje podatke policije?', ['portal B', 'portal A', 'portal C'], 0),
        qm('Kako portal C stvara sumnju?', ['navodnicima i riječju „navodno“, bez dokaza', 'citiranjem stručnjaka', 'objavljivanjem dokumenata'], 0),
        qt('Prema tekstu, svi naslovi su sigurno lažni.', 1),
        qv('Riječ „spajanje“ umjesto „zatvaranje“ ima …', ['pozitivniju konotaciju', 'negativniju konotaciju', 'isto značenje i ton'], 0),
      ]),
    x: [
      M('match_headings', [['portal A', 'perspektiva demonstranata'], ['portal B', 'perspektiva općine i policije'], ['portal C', 'senzacionalizam i insinuacije'], ['analiza', 'uporedba uokvirivanja']], { i: I3.head }),
      C('long_reading', 'Which portal is closest to balanced reporting? // Welches Portal berichtet am ausgewogensten? // Hangi portal dengeli habere en yakın?', ['none fully; B and A each show one side, C shows none // keines ganz; A und B je eine Seite // hiçbiri tam değil; A ve B birer tarafı gösteriyor, C hiçbirini', 'C, because it asks questions // C, weil es Fragen stellt // C, çünkü soru soruyor', 'all equally // alle gleich // hepsi eşit'], 0),
    ],
  },
  3: {
    i: 'Loaded language: connotation, euphemism, scare quotes, intensifiers. // Wertende Sprache. // Yüklü dil.',
    v: [
      v('ironijski navodnici', 'phrase', 'scare quotes // ironische Anführungszeichen // ironik tırnak'),
      n('insinuacija', 'f', 'insinuacije', 'insinuation // die Unterstellung // ima|üstü kapalı suçlama'),
    ],
    s: [
      s('Riječ „briga“ u ironijskim navodnicima sugeriše da autor ne vjeruje u iskrenost demonstranata.', 'The word “concern” in scare quotes suggests the author does not believe the protesters are sincere. // „Sorge“ in Anführungszeichen suggeriert Zweifel. // Tırnak içindeki “kaygı” yazarın protestocuların samimiyetine inanmadığını ima ediyor.', 'ironijskim navodnicima'),
      s('Insinuacija nije tvrdnja, pa je teško i opovrgnuti.', 'An insinuation is not a claim, so it is hard to refute. // Eine Unterstellung ist keine Behauptung … // İma bir iddia değildir, bu yüzden çürütmek de zordur.', 'Insinuacija'),
    ],
    g: gn('bs-g-stylistic-devices', 'Loaded language in the media: connotation (režim vs. vlast vs. vlada; borci vs. militanti), euphemism (optimizacija = otpuštanje, kolateralna šteta), dysphemism (pljačka for porez), scare quotes („stručnjaci“), intensifiers (HAOS, šokantno, skandalozno), rhetorical questions that insinuate (Ko stoji iza …?), and vague attribution (kažu, navodno, kako saznajemo). Analysing: quote the word, name the device, state the effect on the reader. // Wertende Mediensprache: Konnotation, Euphemismus, Dysphemismus, ironische Anführungszeichen, Verstärker, insinuierende Fragen, vage Zuschreibung (navodno). Analyse: zitieren, benennen, Wirkung. // Yüklü medya dili: yan anlam, örtmece, kaba söz, ironik tırnak, yoğunlaştırıcılar, ima eden sorular, belirsiz kaynak (navodno). Çözümleme: alıntıla, adlandır, etkiyi belirt.',
      [['Naslov „Šokantno: ovo su skrivali od vas!“ obećava otkriće, ali ne navodi nijednu činjenicu.', 'The headline “Shocking: this is what they hid from you!” promises a revelation but gives no fact. // Die Schlagzeile verspricht eine Enthüllung, nennt aber keine Tatsache. // Başlık bir ifşa vaat ediyor ama tek bir olgu vermiyor.']]),
    xa: 'o1 t0',
    x: [
      K('word_categorization', [['euphemism // Euphemismus // örtmece', ['optimizacija radne snage', 'kolateralna šteta', 'korekcija cijena']], ['intensifier/sensational // Verstärker // yoğunlaştırıcı', ['HAOS', 'šokantno', 'skandalozno']], ['vague attribution // vage Zuschreibung // belirsiz kaynak', ['navodno', 'kako saznajemo', 'priča se']]]),
      I('sentence_transformation', 'Neutralise: “Skandalozna vlast opet je opljačkala građane novim porezom!” // Neutralisieren. // Tarafsızlaştırın.', 'Vlada je uvela novi porez.|Vlada je uvela novi porez za građane.|Vlast je uvela novi porez.'),
      C('correct_sentence_selection', 'Which headline is neutral? // Welche Schlagzeile ist neutral? // Hangi başlık tarafsız?', ['Općina planira spajanje bolničkog odjela s regionalnim centrom', 'Općina ubija zdravstvo!', 'Ko to krade našu bolnicu?'], 0),
      C('contextual_vocabulary', 'In “Grupa tzv. „stručnjaka“ tvrdi …”, the quotation marks … // Die Anführungszeichen … // Tırnak işaretleri …', ['cast doubt on their expertise // zweifeln die Expertise an // uzmanlıklarını sorguluyor', 'mark a direct quote // markieren ein Zitat // doğrudan alıntıyı gösteriyor', 'show respect // zeigen Respekt // saygı gösteriyor'], 0),
    ],
  },
  4: {
    i: 'Listen to an invented lecture on media literacy. // Hör eine erfundene Vorlesung über Medienkompetenz. // Uydurma bir medya okuryazarlığı dersi dinleyin.',
    v: [
      v('obrnuta pretraga slika', 'phrase', 'reverse image search // die umgekehrte Bildersuche // tersine görsel arama'),
      n('primarni izvor', 'm', 'primarni izvori', 'primary source // die Primärquelle // birincil kaynak'),
    ],
    s: [
      s('Prije dijeljenja vijesti, potražite primarni izvor i provjerite datum.', 'Before sharing news, look for the primary source and check the date. // Vor dem Teilen: Primärquelle suchen, Datum prüfen. // Haberi paylaşmadan önce birincil kaynağı arayın ve tarihi kontrol edin.', 'primarni izvor'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What is the lecturer’s first question for any news item? // Erste Frage der Dozentin? // Hocanın ilk sorusu ne?', ['Who is speaking, and how do they know? // Wer spricht und woher weiß er es? // Kim konuşuyor ve nereden biliyor?', 'How many likes does it have? // Wie viele Likes? // Kaç beğeni almış?', 'Is it funny? // Ist es lustig? // Komik mi?'], 0, { i: LISTEN, a: 'Ovo je izmišljeno predavanje. – Kada pročitate neku vijest, prvo pitanje uvijek glasi: ko govori i kako to zna? Je li to svjedok, stručnjak, institucija ili anonimni profil? Drugo pitanje: šta tačno tvrdi, a šta samo sugeriše? Treće: kada je to objavljeno? Mnoge „nove“ vijesti su zapravo stare fotografije s novim opisom – zato koristite obrnutu pretragu slika. I četvrto, najvažnije: kako se osjećam? Ako me vijest jako naljuti ili uplaši, to je znak da zastanem prije nego što je podijelim. Emocija nije dokaz.' }),
      M('listen_match', [['prvo pitanje', 'ko govori i kako zna'], ['drugo pitanje', 'šta tvrdi, a šta sugeriše'], ['treće pitanje', 'kada je objavljeno'], ['četvrto pitanje', 'kako se osjećam']], { i: LISTEN, a: 'Prvo: ko govori i kako to zna. Drugo: šta tvrdi, a šta sugeriše. Treće: kada je objavljeno. Četvrto: kako se osjećam.' }),
      I('listen_type', I3.listen, 'Emocija nije dokaz.', { a: 'Emocija nije dokaz.' }),
      C('speaker_intention', 'Why does she call the fourth question the most important? // Warum ist die vierte Frage die wichtigste? // Dördüncü soru neden en önemlisi?', ['strong emotions make us share without checking // starke Gefühle verleiten zum Teilen // güçlü duygular kontrol etmeden paylaşmamıza yol açar', 'feelings are always right // Gefühle haben immer recht // duygular hep haklıdır', 'it is the easiest // sie ist am leichtesten // en kolayıdır'], 0, { a: 'Ako me vijest jako naljuti ili uplaši, to je znak da zastanem prije nego što je podijelim. Emocija nije dokaz.' }),
    ],
  },
  5: {
    i: 'Attribution verbs and their nuances: tvrdi, navodi, ističe, priznaje, poriče, upozorava, insinuira. // Redeeinleitende Verben. // Aktarma fiilleri.',
    r: 'tvrdnja poricati',
    v: [
      vb('priznati', 'priznam,priznaju,priznao', 'to admit|acknowledge // zugeben|einräumen // kabul etmek', { id: 'priznati-c1' }),
      vb('upozoravati', 'upozoravam,upozoravaju,upozoravao', 'to warn // warnen // uyarmak', { id: 'upozoravati-c1' }),
      vb('insinuirati', 'insinuiram,insinuiraju,insinuirao', 'to insinuate // unterstellen // ima etmek'),
    ],
    s: [
      s('Načelnik poriče da se odjel zatvara, ali priznaje da će neke usluge biti premještene.', 'The mayor denies that the department is closing, but admits that some services will be moved. // Der Bürgermeister bestreitet die Schließung, räumt aber ein … // Belediye başkanı bölümün kapandığını inkâr ediyor ama bazı hizmetlerin taşınacağını kabul ediyor.', 'poriče'),
      s('Stručnjaci upozoravaju da bi nova pravila mogla povećati troškove.', 'Experts warn that the new rules could increase costs. // Experten warnen, die neuen Regeln könnten die Kosten erhöhen. // Uzmanlar yeni kuralların maliyetleri artırabileceği konusunda uyarıyor.', 'upozoravaju'),
    ],
    g: gn('bs-g-reported-speech-academic', 'Attribution verbs carry evaluation: neutral (kaže, navodi, izjavljuje, prenosi), emphatic (ističe, naglašava), concessive (priznaje, dopušta – implies something negative was true), contradicting (poriče, osporava, demantuje), warning (upozorava), claiming with distance (tvrdi – may imply doubt), and insinuating (insinuira, sugeriše). Compare: „Ministar kaže da …“ vs. „Ministar tvrdi da …“ vs. „Ministar priznaje da …“. A fair report uses neutral verbs for all sides and keeps evaluative ones for what was really said. // Redeeinleitende Verben werten: neutral (kaže, navodi), betonend (ističe), einräumend (priznaje), widersprechend (poriče, osporava), warnend (upozorava), distanziert (tvrdi), unterstellend (insinuira). Fair: neutrale Verben für alle Seiten. // Aktarma fiilleri değerlendirme taşır: tarafsız (kaže, navodi), vurgulu (ističe), kabullenici (priznaje), karşı çıkan (poriče, osporava), uyaran (upozorava), mesafeli (tvrdi), ima eden (insinuira). Adil haber: her taraf için tarafsız fiil.',
      [['Opozicija tvrdi da je reforma štetna, dok vlada ističe da je neophodna.', 'The opposition claims the reform is harmful, while the government stresses it is necessary. // Die Opposition behauptet …, die Regierung betont … // Muhalefet reformun zararlı olduğunu iddia ediyor, hükümet ise gerekli olduğunu vurguluyor.']]),
    xa: 'o0 t1',
    x: [
      C('correct_sentence_selection', 'Which verb implies that something negative is true? // Welches Verb impliziert, dass etwas Negatives stimmt? // Hangi fiil olumsuz bir şeyin doğru olduğunu ima eder?', ['Direktor priznaje da je bilo propusta.', 'Direktor kaže da je bilo propusta.', 'Direktor poriče da je bilo propusta.'], 0),
      K('word_categorization', [['neutral // neutral // tarafsız', ['kaže', 'navodi', 'izjavljuje']], ['contradicting // widersprechend // karşı çıkan', ['poriče', 'osporava', 'demantuje']], ['emphatic // betonend // vurgulayan', ['ističe', 'naglašava']]]),
      Z('multiple_blanks', 'Sindikat ___ na moguće štrajkove, a uprava ___ da je bilo kašnjenja s platama.', ['upozorava :: upozorava,poriče,insinuira', 'priznaje :: priznaje,upozorava,naglašava'], 'The union warns of possible strikes, and management admits there were delays with salaries. // Die Gewerkschaft warnt …, die Leitung räumt ein … // Sendika olası grevlere karşı uyarıyor, yönetim maaşlarda gecikme olduğunu kabul ediyor.'),
      I('sentence_transformation', 'Make it neutral: “Ministar insinuira da su novinari plaćeni.” → Ministar … (neutral verb) // Neutral. // Tarafsız.', 'Ministar kaže da su novinari plaćeni.|Ministar navodi da su novinari plaćeni.|Ministar je izjavio da su novinari plaćeni.'),
    ],
  },
  6: {
    i: 'Fact-checking: two journalists check a viral claim (invented). // Faktencheck (erfunden). // Doğruluk kontrolü (uydurma).',
    v: [
      n('raskrinkavanje', 'n', null, 'debunking // die Entlarvung|das Debunking // çürütme', { n: 'Also the name of a known fact-checking platform in BiH. // Auch Name einer Faktencheck-Plattform. // BiH’de bilinen bir doğrulama platformunun adı.' }),
      v('viralan', 'adjective', 'viral // viral // viral', { f: { f: 'viralna', n: 'viralno' } }),
    ],
    d: dl('Provjera // Der Check // Kontrol', 'Two journalists at an invented fact-checking desk. // Zwei Journalistinnen beim Faktencheck. // İki gazeteci doğruluk kontrolü yapıyor.', [
      ['Amina', 'Pogledaj ovu objavu: „Od sutra se ukida besplatan prevoz za penzionere!“ Šest hiljada dijeljenja za dva sata.', 'Look at this post: “From tomorrow free transport for pensioners is abolished!” Six thousand shares in two hours. // Schau: „Ab morgen kein Gratis-Nahverkehr für Rentner!“ 6.000 Shares in zwei Stunden. // Şu gönderiye bak: “Yarından itibaren emeklilere ücretsiz ulaşım kaldırılıyor!” İki saatte altı bin paylaşım.'],
      ['Jasmin', 'Ko je to prvi objavio?', 'Who posted it first? // Wer hat es zuerst gepostet? // İlk kim paylaşmış?'],
      ['Amina', 'Neki anonimni profil, otvoren prošle sedmice. Nema linka, nema dokumenta.', 'Some anonymous profile, opened last week. No link, no document. // Ein anonymes Profil … // Geçen hafta açılmış anonim bir profil. Bağlantı yok, belge yok.'],
      ['Jasmin', 'Onda idemo na primarni izvor. Nazvat ću javno preduzeće, a ti provjeri službeni glasnik i sjednice vijeća.', 'Then we go to the primary source. I’ll call the public company, and you check the official gazette and council sessions. // Dann zur Primärquelle … // O zaman birincil kaynağa gidelim. Ben ulaşım şirketini arayayım, sen resmî gazeteyi ve meclis oturumlarını kontrol et.'],
      ['Amina', 'Evo: vijeće je raspravljalo o novom cjenovniku, ali odluka nije donesena. A besplatan prevoz se u prijedlogu uopće ne spominje.', 'Here: the council discussed a new price list, but no decision was taken. And free transport isn’t mentioned in the proposal at all. // Der Rat hat diskutiert, aber nicht entschieden … // İşte: meclis yeni tarifeyi görüştü ama karar alınmadı. Ücretsiz ulaşım teklifte hiç geçmiyor.'],
      ['Jasmin', 'I preduzeće kaže da nema nikakvih promjena. Dakle: netačno. Napišimo to jasno, ali bez ismijavanja onih koji su podijelili – oni su se samo uplašili.', 'And the company says there are no changes. So: false. Let’s write that clearly, but without mocking those who shared it – they were just scared. // Also: falsch. Klar schreiben, aber ohne Spott … // Şirket de hiçbir değişiklik olmadığını söylüyor. Yani: yanlış. Bunu açıkça yazalım ama paylaşanlarla alay etmeden – sadece korktular.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What did the council actually do? // Was hat der Rat getan? // Meclis gerçekte ne yaptı?', ['discussed a new price list without deciding // eine Preisliste diskutiert, nichts beschlossen // yeni tarifeyi görüştü, karar almadı', 'abolished free transport // Gratisverkehr abgeschafft // ücretsiz ulaşımı kaldırdı', 'nothing at all // gar nichts // hiçbir şey'], 0),
      C('speaker_intention', 'Why does Jasmin say “bez ismijavanja”? // Warum „ohne Spott“? // Jasmin neden “alay etmeden” diyor?', ['to correct the claim without humiliating people who believed it // korrigieren, ohne bloßzustellen // inananları küçük düşürmeden düzeltmek için', 'because the post is true // weil es stimmt // gönderi doğru olduğu için', 'to protect the anonymous profile // um das Profil zu schützen // anonim profili korumak için'], 0),
      O('sentence_ordering', 'Order the fact-checking steps from the dialogue. // Ordne die Schritte. // Adımları sıralayın.', 'Uočena je viralna objava. || Provjeren je autor objave. || Kontaktiran je primarni izvor. || Provjereni su službeni dokumenti. || Objavljena je ocjena: netačno.'),
      R('guided_conversation', 'A relative sends you an unverified alarming message. Respond kindly and suggest how to check it. // Ein Verwandter schickt eine alarmierende Nachricht. // Bir akraba doğrulanmamış bir mesaj gönderiyor.', [
        ['Tetka', 'Jesi vidio? Od sutra nema vode u cijelom gradu! Svi pišu o tome!', 'Have you seen? From tomorrow there’s no water in the whole city! Everyone’s writing about it! // Ab morgen kein Wasser! // Gördün mü? Yarından itibaren bütün şehirde su yok! Herkes bunu yazıyor!'],
        ['Ti', '…', { o: ['Tetka, hajde prvo da provjerimo na stranici vodovoda – ko je to objavio?', 'Ma to su gluposti, nemoj čitati.', 'Joj, idem kupiti sto flaša!'], c: 0 }],
        ['Tetka', 'Pa ne znam, poslala mi komšinica.', 'Well, I don’t know, a neighbour sent it to me. // Eine Nachbarin hat es geschickt. // Bilmiyorum, komşu gönderdi.'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Culture: media in a divided space. // Kultur: Medien in einem geteilten Raum. // Kültür: bölünmüş bir alanda medya.',
    r: 'javni-servis',
    v: [
      n('medijski prostor', 'm', null, 'media landscape|media space // die Medienlandschaft // medya alanı'),
      n('javni RTV servis', 'm', 'javni RTV servisi', 'public broadcaster // die öffentlich-rechtliche Rundfunkanstalt // kamu yayıncısı'),
    ],
    c: 'The media landscape in Bosnia and Herzegovina reflects the country’s complex structure. There are three public broadcasters – BHRT at state level and RTV FBiH and RTRS at entity level – as well as numerous cantonal, municipal and private TV and radio stations, daily newspapers and a very large number of online portals. Researchers and international organisations often describe the media space as fragmented along political and ethnic lines: audiences in different parts of the country may follow different outlets and get differing accounts of the same events. At the same time there are investigative newsrooms, independent portals and fact-checking platforms (such as Raskrinkavanje) that work across these divisions. Media freedom, the financing of public broadcasting and pressure on journalists are frequent topics of public debate. (Names and descriptions to be checked by a reviewer.) // Die Medienlandschaft in BiH spiegelt die komplexe Staatsstruktur: drei öffentlich-rechtliche Sender – BHRT auf Staatsebene, RTV FBiH und RTRS auf Entitätsebene – sowie viele kantonale, kommunale und private Sender, Tageszeitungen und sehr viele Onlineportale. Forschende beschreiben den Medienraum oft als politisch und ethnisch fragmentiert. Zugleich gibt es investigative Redaktionen, unabhängige Portale und Faktencheck-Plattformen (z. B. Raskrinkavanje). Medienfreiheit, Finanzierung des öffentlichen Rundfunks und Druck auf Journalisten sind häufige Themen. (Zu prüfen.) // Bosna-Hersek’teki medya alanı ülkenin karmaşık yapısını yansıtır: üç kamu yayıncısı – devlet düzeyinde BHRT, entite düzeyinde RTV FBiH ve RTRS – ile çok sayıda kanton, belediye ve özel kanal, gazete ve çok sayıda haber portalı vardır. Araştırmacılar medya alanını sıklıkla siyasi ve etnik çizgilerde parçalanmış olarak tanımlar. Aynı zamanda araştırmacı haber merkezleri, bağımsız portallar ve doğrulama platformları (ör. Raskrinkavanje) bu ayrımların ötesinde çalışır. Basın özgürlüğü, kamu yayıncılığının finansmanı ve gazetecilere yönelik baskı sık tartışılan konulardır. (Kontrol edilmelidir.)',
    s: [
      s('Publika u različitim dijelovima zemlje često prati različite medije.', 'Audiences in different parts of the country often follow different media. // Das Publikum in verschiedenen Landesteilen verfolgt oft verschiedene Medien. // Ülkenin farklı bölgelerindeki izleyiciler çoğu zaman farklı medyaları takip eder.', 'prati različite medije'),
    ],
    xa: 't0 r0',
    x: [
      C('specific_information', 'How many public broadcasters are there according to the note? // Wie viele öffentlich-rechtliche Sender? // Kaç kamu yayıncısı var?', ['three // drei // üç', 'one // einer // bir', 'ten // zehn // on'], 0),
      C('main_idea', 'What is the main point of the note? // Hauptpunkt? // Notun ana fikri?', ['the media space is fragmented, but cross-cutting initiatives exist // fragmentiert, aber mit übergreifenden Initiativen // parçalı ama ayrımları aşan girişimler var', 'there is only one opinion // es gibt nur eine Meinung // tek bir görüş var', 'there are no online portals // keine Onlineportale // haber portalı yok'], 0),
      W('open_question', 'Compare the media landscape in your country with the one described (80–110 words). Avoid generalisations. // Vergleiche die Medienlandschaft. // Ülkenizin medya alanını karşılaştırın.', 80, 110, 'U Turskoj je medijski prostor također podijeljen, ali više po političkim nego po regionalnim linijama. Postoji javni servis, TRT, i mnogo privatnih kanala, a velik dio publike informacije dobija preko društvenih mreža. Čini mi se da je i ovdje problem to što ljudi prate uglavnom medije koji potvrđuju njihovo mišljenje. S druge strane, i u Turskoj postoje platforme za provjeru činjenica koje pokušavaju premostiti te podjele.', ck3('bal', 'nuance', 'len'), { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  8: {
    i: 'Write a media analysis (250–300 words) comparing two invented reports. // Schreib eine Medienanalyse. // Bir medya çözümlemesi yazın.',
    v: [
      v('za razliku od', 'phrase', 'in contrast to|unlike // im Unterschied zu // … aksine', { id: 'za-razliku-od-c1' }),
      v('na nivou leksike', 'phrase', 'at the lexical level // auf lexikalischer Ebene // sözcük düzeyinde'),
    ],
    s: [
      s('Za razliku od prvog teksta, drugi na nivou leksike koristi izrazito emotivne riječi.', 'Unlike the first text, the second uses strongly emotional words at the lexical level. // Im Unterschied zum ersten Text … // İlk metnin aksine ikincisi sözcük düzeyinde son derece duygusal kelimeler kullanıyor.', 'na nivou leksike'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write a media analysis (250–300 words) comparing portals A and C from lesson 2: aim and method, headline, sources, word choice (connotation, scare quotes, attribution verbs), effect on the reader, conclusion. Use neutral attribution verbs for your own summary. // Medienanalyse (250–300 Wörter). // Medya çözümlemesi (250–300 kelime).', 250, 300,
        'Analiza izvještavanja o protestu (izmišljeni primjeri)\n\nCilj ove analize je uporediti kako dva izmišljena portala, A i C, izvještavaju o istom protestu protiv promjena u lokalnoj bolnici. Analiziraju se naslov, izvori i izbor riječi.\n\nNaslov portala A – „Građani rekli NE: hiljade na ulicama protiv zatvaranja bolnice“ – uokviruje događaj kao masovan i opravdan otpor. Velika slova u riječi „NE“ i broj „hiljade“ naglašavaju snagu protesta. Za razliku od toga, naslov portala C – „HAOS U CENTRU! Ko stoji iza protesta?“ – usmjerava pažnju na nered i na navodne skrivene motive.\n\nKada je riječ o izvorima, portal A navodi procjenu organizatora i stav demonstranata, ali bilježi da općina nije dala komentar. Portal C ne navodi nijedan izvor; umjesto toga koristi riječ „navodno“ i retoričko pitanje, čime insinuira političku pozadinu bez dokaza.\n\nNa nivou leksike, portal A koristi riječ „zatvaranje“, koja ima negativnu konotaciju, dok portal C stavlja „brigu za pacijente“ u ironijske navodnike, sugerišući da je ta briga neiskrena.\n\nOba teksta, dakle, nude djelimičnu sliku: portal A jednostranu, ali zasnovanu na provjerljivim izjavama, a portal C senzacionalističku i bez činjenične osnove. Čitalac koji bi pročitao samo jedan od njih dobio bi bitno različitu predstavu o istom događaju.\n\nZaključno, analiza pokazuje koliko izbor izvora i pojedinih riječi oblikuje stvarnost koju mediji prenose. Zato je za informisanje potrebno porediti više izvora.',
        ck3('nom', 'src', 'bal', 'len'), { rubric: ['task', 'structure', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  9: {
    i: 'Present a media critique: analyse one (invented) headline in 90 seconds. // Eine Medienkritik präsentieren. // Bir medya eleştirisi sunun.',
    v: [
      v('ono što ovdje upada u oči', 'phrase', 'what stands out here // was hier auffällt // burada göze çarpan'),
      v('čitaocu se sugeriše', 'phrase', 'the reader is led to believe // dem Leser wird suggeriert // okura … ima ediliyor'),
    ],
    s: [
      s('Čitaocu se sugeriše da je odluka već donesena, iako to nigdje ne piše.', 'The reader is led to believe that the decision has already been made, although it says so nowhere. // Dem Leser wird suggeriert … // Okura kararın çoktan alındığı ima ediliyor, oysa hiçbir yerde yazmıyor.', 'Čitaocu se sugeriše'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Analyse this invented headline in 90 seconds: „Nakon skandala: stručnjaci UPOZORAVAJU – vaša djeca su u opasnosti!“ Name the devices (capitals, vague source, fear appeal), what is suggested and what is missing, and propose a neutral alternative. // Analysiere die erfundene Schlagzeile (90 Sekunden). // Uydurma başlığı 90 saniyede çözümleyin.', m: 'Ovaj izmišljeni naslov kombinuje nekoliko tipičnih postupaka. Prvo, ono što ovdje upada u oči su velika slova u riječi „UPOZORAVAJU“, koja stvaraju osjećaj hitnosti. Drugo, izvor je nejasan: koji stručnjaci, iz koje institucije? Treće, riječ „skandal“ nije objašnjena, pa čitaocu se sugeriše da se nešto strašno desilo, a ne zna se šta. Najjače djeluje apel na strah – „vaša djeca“. Nedostaje sve što bi vijest činilo provjerljivom: ko, šta, gdje, kada. Neutralna alternativa bila bi, na primjer: „Pedijatri iz Kliničkog centra upozoravaju na porast slučajeva gripe kod djece.“' }, { rubric: ['task', 'structure', 'vocabulary', 'clarity'] }),
      C('appropriate_response', 'After your talk someone says: “Ali i taj neutralni naslov je nečiji izbor!” Best reply: // Beste Antwort? // En iyi cevap?', ['Tačno, potpuna neutralnost je teško dostižna – ali provjerljivost i jasni izvori su mjerljivi.', 'Ne, moj naslov je savršen.', 'Onda su svi mediji isti.'], 0),
    ],
  },
  10: {
    i: 'Review: media-analysis vocabulary, loaded language, attribution verbs. // Wiederholung. // Tekrar.',
    r: '*', xm: 6,
    s: [
      s('Ministrica priznaje da je bilo propusta, ali poriče da je znala za problem.', 'The minister admits there were failings but denies that she knew about the problem. // Die Ministerin räumt Fehler ein, bestreitet aber … // Bakan ihmaller olduğunu kabul ediyor ama sorundan haberdar olduğunu inkâr ediyor.', 'poriče'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Blaži izraz za neprijatnu stvar zove se ___.', ['eufemizam', 'konotacija', 'insinuacija'], 0),
      C('correct_sentence_selection', 'Which verb suggests doubt about the claim? // Welches Verb drückt Zweifel aus? // Hangi fiil iddiaya şüpheyle bakıyor?', ['Portal tvrdi da je direktor dao ostavku.', 'Portal javlja da je direktor dao ostavku.', 'Portal prenosi da je direktor dao ostavku.'], 0),
      Z('fill_blank', 'Izjava je izvučena iz ___ i dobila je drugo značenje.', ['konteksta :: konteksta,kontekst,kontekstu'], 'The statement was taken out of context. // Aus dem Zusammenhang gerissen. // Bağlamından koparıldı.'),
      I('translate_sentence', 'Translate: “The same event can be framed in different ways.” // Übersetze. // Çevirin.', 'Isti događaj može se uokviriti na različite načine.|Isti događaj se može uokviriti na različite načine.'),
      C('reverse_translation', '“value judgment”', ['vrijednosni sud', 'uređivačka politika', 'primarni izvor'], 0),
    ],
  },
};
