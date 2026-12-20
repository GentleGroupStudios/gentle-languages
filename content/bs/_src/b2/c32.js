// B2 c32 Književnost II – Literature II (no copyrighted texts quoted; all poems and excerpts are original, written for the course)
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Poetry terms: metaphor, epithet, personification, simile, free verse. // Begriffe der Lyrik: Metapher, Epitheton, Personifikation, Vergleich, freier Vers. // Şiir terimleri: eğretileme, sıfat, kişileştirme, benzetme, serbest nazım.',
    r: 'poezija pjesnik strofa stih rima simbol motiv zbirka',
    v: [
      n('metafora', 'f', 'metafore', 'metaphor // die Metapher // eğretileme|metafor'),
      n('epitet', 'm', 'epiteti', 'epithet // das Epitheton // sıfat|niteleme'),
      n('personifikacija', 'f', 'personifikacije', 'personification // die Personifikation // kişileştirme'),
      n('poređenje', 'n', 'poređenja', 'simile|comparison // der Vergleich // benzetme', { id: 'poredjenje-b2' }),
      n('slobodni stih', 'm', null, 'free verse // der freie Vers // serbest nazım'),
      n('lirski subjekt', 'm', null, 'lyrical I|speaker of a poem // das lyrische Ich // şiirdeki ben'),
      n('kitica', 'f', 'kitice', 'stanza (synonym of strofa) // die Strophe // kıta|bent'),
      v('pjesnički', 'adjective', 'poetic // dichterisch|poetisch // şiirsel', { f: { f: 'pjesnička', n: 'pjesničko' } }),
    ],
    s: [
      s('U stihu „kamen šuti stotinama ljeta“ kamen je personifikacija čovjeka koji čeka.', 'In the line “the stone is silent for hundreds of summers”, the stone is a personification of a waiting person. // Im Vers „der Stein schweigt hunderte Sommer“ ist der Stein eine Personifikation eines Wartenden. // “Taş yüzlerce yaz susar” dizesinde taş, bekleyen bir insanın kişileştirilmesidir.', 'personifikacija'),
      s('Pjesma je napisana slobodnim stihom, bez rime i stalnog ritma.', 'The poem is written in free verse, without rhyme or fixed rhythm. // Das Gedicht ist in freien Versen geschrieben, ohne Reim und festen Rhythmus. // Şiir uyaksız ve sabit ritimsiz serbest nazımla yazılmış.', 'slobodnim stihom'),
      s('Lirski subjekt govori u prvom licu, ali to nije nužno sam pjesnik.', 'The lyrical I speaks in the first person, but it is not necessarily the poet himself. // Das lyrische Ich spricht in der ersten Person, ist aber nicht unbedingt der Dichter. // Şiirdeki ben birinci tekil şahısla konuşur ama mutlaka şairin kendisi değildir.', 'Lirski subjekt'),
    ],
    xa: 'o0 t1 d2',
    x: [
      M('definition_matching', [['metafora', 'skraćeno poređenje bez riječi „kao“'], ['poređenje', 'povezivanje dviju stvari riječju „kao“'], ['personifikacija', 'kad stvar ili životinja dobije ljudske osobine'], ['epitet', 'pridjev koji slikovito opisuje imenicu']], { i: I2.def }),
      K('word_categorization', [['metaphor // Metapher // eğretileme', ['Život je rijeka.', 'Grad je kamena šuma.']], ['simile // Vergleich // benzetme', ['Bijela kao snijeg.', 'Tih kao kamen.']], ['personification // Personifikation // kişileştirme', ['Vjetar plače.', 'Kamen šuti.']]]),
      C('vocabulary_in_context', 'U izrazu „tužna rijeka“ pridjev „tužna“ je ___.', ['epitet', 'rima', 'kitica'], 0),
      C('synonym_selection', 'strofa = ?', ['kitica', 'stih', 'rima'], 0, { i: I2.syn }),
    ],
  },
  2: {
    i: 'Read about Mak Dizdar and “Kameni spavač”, and an original short poem inspired by the stećci. // Lies über Mak Dizdar und „Kameni spavač“. // Mak Dizdar ve “Kameni spavač” hakkında okuyun.',
    r: 'stecak nadgrobni-spomenik srednji-vijek natpis nekropola',
    v: [
      v('zagonetan', 'adjective', 'enigmatic|mysterious // rätselhaft // gizemli', { f: { f: 'zagonetna', n: 'zagonetno' } }),
      n('modernost', 'f', null, 'modernity // die Modernität // modernlik'),
    ],
    rd: rd2('Pjesnik koji je slušao kamen', 'culture',
      'Mak Dizdar (1917–1971), rođen u Stocu, jedan je od najvažnijih bosanskohercegovačkih pjesnika dvadesetog stoljeća. Njegova najpoznatija zbirka, „Kameni spavač“, prvi put je objavljena 1966. godine, a konačno izdanje pojavilo se 1971. godine, godine pjesnikove smrti.\n\nInspiraciju za zbirku Dizdar je pronašao u stećcima – srednjovjekovnim nadgrobnim spomenicima koji su razasuti po cijeloj Bosni i Hercegovini, a nalaze se i u susjednim zemljama. Na nekim stećcima uklesani su kratki natpisi i zagonetni ukrasi: ljudi, životinje, spirale, ruka podignuta prema nebu. Dizdar je u tim kamenima vidio glas ljudi koji su davno živjeli, ali čija pitanja – o smrti, slobodi, vjeri i smislu – nisu zastarjela.\n\nPjesme u zbirci spajaju jezik starih natpisa i molitvi s modernim, sažetim izrazom. Upravo ta kombinacija davnine i modernosti, kažu kritičari, čini „Kameni spavač“ jednim od ključnih djela bosanskohercegovačke poezije.\n\nPošto su Dizdarove pjesme zaštićene autorskim pravom, ovdje ih ne navodimo. Umjesto toga, evo kratke pjesme napisane za ovaj kurs, u duhu stećaka:\n\nKamen\n(pjesma napisana za kurs)\n\nNe pitaj me ko sam.\nMoje ime je pojela kiša.\nOstala je samo ruka\npodignuta prema suncu –\nda zna nebo\nda sam bio.',
      [['razasut', 'scattered // verstreut // dağınık'], ['uklesati', 'to carve (in stone) // einmeißeln // oymak'], ['ukras', 'ornament // die Verzierung // süs'], ['davnina', 'ancient times // die alte Zeit // eski çağ'], ['sažet', 'concise // knapp // özlü']],
      [
        qi('O čemu tekst najviše govori?', ['o Dizdarovoj zbirci i njenoj vezi sa stećcima', 'o arheološkim iskopavanjima', 'o životu u srednjem vijeku'], 0),
        qs('Kada je prvi put objavljen „Kameni spavač“, prema tekstu?', ['1966. godine', '1917. godine', '1971. godine'], 0),
        qm('Zašto u tekstu nema Dizdarovih pjesama?', ['jer su zaštićene autorskim pravom', 'jer su izgubljene', 'jer su na latinskom'], 0),
        qt('Prema tekstu, stećci se nalaze samo u Sarajevu.', 1),
        qv('U pjesmi „Kamen“, stih „Moje ime je pojela kiša“ je primjer …', ['metafore', 'rime', 'poređenja'], 0),
      ]),
    x: [
      C('main_idea', 'What do critics see as special in “Kameni spavač”? // Was sehen Kritiker als besonders an? // Eleştirmenler “Kameni spavač”ta neyi özel buluyor?', ['the combination of the old and the modern // die Verbindung von Alt und Modern // eski ile modernin birleşimi', 'its length // seine Länge // uzunluğu', 'its rhymes // seine Reime // uyakları'], 0),
      C('contextual_vocabulary', 'In the course poem, what does the raised hand express? // Was drückt die erhobene Hand aus? // Ders şiirinde kaldırılmış el neyi ifade ediyor?', ['a wish to be remembered // den Wunsch, erinnert zu werden // hatırlanma isteği', 'anger // Wut // öfke', 'a greeting to a friend // einen Gruß an einen Freund // bir arkadaşa selam'], 0),
    ],
  },
  3: {
    i: 'Literary aorist and imperfect: “Bijaše jednom …”, “reče i ode”. // Literarischer Aorist und Imperfekt. // Edebî aorist ve imperfekt.',
    r: 'bijase rece-aorist',
    v: [
      v('bijaše jednom', 'phrase', 'once upon a time there was // es war einmal // bir varmış bir yokmuş', { reg: 'literary' }),
    ],
    s: [
      s('Bijaše jednom u Bosni jedan kovač koji nikad ne laga.', 'Once upon a time in Bosnia there was a blacksmith who never told a lie. // Es war einmal in Bosnien ein Schmied, der nie log. // Bir varmış bir yokmuş, Bosna’da hiç yalan söylemeyen bir demirci varmış.', 'Bijaše', { reg: 'literary' }),
      s('Starac ustade, pogleda prema rijeci i reče: „Vrijeme je.“', 'The old man stood up, looked towards the river and said: “It is time.” // Der Alte stand auf, blickte zum Fluss und sagte: „Es ist Zeit.“ // Yaşlı adam kalktı, nehre baktı ve “Vakit geldi” dedi.', 'ustade', { reg: 'literary' }),
    ],
    g: gn('bs-g-aorist', 'In literature, chronicles and folk tales you meet the aorist (completed, quick actions: dođe, reče, ustade, odoše) and, more rarely, the imperfect (background, ongoing past: bijaše, govoraše, stajaše, imađaše). Typical pattern: imperfect sets the scene, aorist moves the story: Noć bijaše tiha. Odjednom neko pokuca na vrata. Aorist endings: -h, -, -, -smo, -ste, -še (rekoh, reče, rekosmo, rekoše); imperfect: -ah/-ijah, -aše/-iješe, -ahu (bijah, bijaše, bijahu). In speech the aorist survives in a few verbs (Odoh ja! Rekoh ti!); the imperfect is mostly literary. You need to recognise these forms, not produce them in everyday writing. // In Literatur: Aorist für abgeschlossene, schnelle Handlungen, Imperfekt für Hintergrund. Muster: Imperfekt baut die Szene, Aorist treibt die Handlung. Im Alltag nur Reste (Odoh ja!). Erkennen genügt. // Edebiyatta: aorist tamamlanmış hızlı eylemler, imperfekt arka plan için. İmperfekt sahneyi kurar, aorist olayı ilerletir. Günlük dilde kalıntılar (Odoh ja!). Tanımak yeterli.',
      [['Noć bijaše tiha, a onda odjednom zalaja pas.', 'The night was quiet, and then suddenly a dog barked. // Die Nacht war still, und dann bellte plötzlich ein Hund. // Gece sessizdi, sonra birden bir köpek havladı.']]),
    xa: 'o0 t1',
    x: [
      M('word_matching', [['reče', 'rekao je'], ['dođoše', 'došli su'], ['bijaše', 'bio je'], ['rekoh', 'rekao sam']]),
      K('word_categorization', [['aorist // Aorist // aorist', ['reče', 'ustade', 'odoše', 'rekoh']], ['imperfect // Imperfekt // imperfekt', ['bijaše', 'govoraše', 'stajahu']]]),
      I('sentence_transformation', 'Into everyday perfect: “Ustade i ode.” → … // Ins Perfekt: // Günlük perfect’e:', 'Ustao je i otišao.|Ustala je i otišla.'),
      C('tense_selection', 'Which form sets the background in a tale? // Welche Form bildet den Hintergrund? // Masalda arka planı hangi biçim kurar?', ['bijaše', 'reče', 'ode'], 0),
    ],
  },
  4: {
    i: 'Listen to an (invented) evening of poetry. // Hör einen (erfundenen) Lyrikabend. // (Uydurma) bir şiir akşamı dinleyin.',
    v: [
      n('večer poezije', 'f', 'večeri poezije', 'poetry evening // der Lyrikabend // şiir akşamı'),
      vb('recitovati', 'recitujem,recituju,recitovao', 'to recite // rezitieren|vortragen // ezberden okumak'),
      n('recitacija', 'f', 'recitacije', 'recitation // der Vortrag|die Rezitation // şiir okuma'),
    ],
    s: [
      s('Na večeri poezije mladi autori recituju svoje pjesme pred publikom.', 'At the poetry evening young authors recite their poems to an audience. // Beim Lyrikabend tragen junge Autoren ihre Gedichte vor. // Şiir akşamında genç yazarlar şiirlerini seyirci önünde okuyor.', 'recituju'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What is the poet’s poem about? // Wovon handelt das Gedicht? // Şairin şiiri ne hakkında?', ['her grandmother’s hands // die Hände ihrer Großmutter // büyükannesinin elleri', 'a war // ein Krieg // bir savaş', 'a city at night // eine Stadt bei Nacht // gece bir şehir'], 0, { i: LISTEN, a: 'Ovo je izmišljena večer poezije, a pjesma je napisana za kurs. Voditeljica: Pozdravite našu sljedeću pjesnikinju, Ajnu. Ajna: Hvala. Ova pjesma zove se „Ruke“ i posvećena je mojoj nani. Recitujem: Nanine ruke mirišu na tijesto i na jesen. / Kad ih stavi na moje lice, / svijet postane mali / kao zrno kafe. – Hvala vam.' }),
      C('speaker_intention', 'Which figure of speech is “svijet postane mali kao zrno kafe”? // Welche Stilfigur ist das? // Bu hangi söz sanatı?', ['simile // Vergleich // benzetme', 'rhyme // Reim // uyak', 'personification // Personifikation // kişileştirme'], 0, { a: 'Svijet postane mali kao zrno kafe.' }),
      C('listen_select', 'What do the grandmother’s hands smell of? // Wonach riechen die Hände? // Ellerin kokusu ne?', ['dough and autumn // Teig und Herbst // hamur ve sonbahar', 'flowers // Blumen // çiçekler', 'the sea // Meer // deniz'], 0, { a: 'Nanine ruke mirišu na tijesto i na jesen.' }),
      I('listen_type', I2.listen, 'Ova pjesma zove se Ruke i posvećena je mojoj nani.', { a: 'Ova pjesma zove se Ruke i posvećena je mojoj nani.' }),
    ],
  },
  5: {
    i: 'Culture: Ivo Andrić and “The Bridge on the Drina”. // Kultur: Ivo Andrić und „Die Brücke über die Drina“. // Kültür: Ivo Andrić ve “Drina Köprüsü”.',
    r: 'cuprija nobelova-nagrada knjizevnik roman',
    v: [
      n('hronika', 'f', 'hronike', 'chronicle // die Chronik // vakayiname|kronik'),
      n('nobelovac', 'm', 'nobelovci', 'Nobel laureate // der Nobelpreisträger // Nobel ödüllü', { n: 'Feminine: nobelovka. // Weiblich: nobelovka. // Dişil: nobelovka.' }),
      v('višestoljetni', 'adjective', 'centuries-long // jahrhundertelang // yüzyıllarca süren', { f: { f: 'višestoljetna', n: 'višestoljetno' } }),
    ],
    c: 'Ivo Andrić (1892–1975) was born in Dolac near Travnik and grew up partly in Višegrad. In 1961 he received the Nobel Prize in Literature. His best-known novel, “Na Drini ćuprija” (The Bridge on the Drina, 1945), is a chronicle of the town of Višegrad over several centuries, told through the stone bridge built in the 16th century on the order of Grand Vizier Mehmed Pasha Sokolović. The bridge itself has been on the UNESCO World Heritage List since 2007. Andrić is claimed and read in different ways by different communities in the region; in this course we present him as a writer whose works about Bosnia are widely read and translated, without taking sides in debates about his identity or interpretations. Because his works are still under copyright, we do not quote them here. (Facts to be checked by a reviewer.) // Ivo Andrić (1892–1975) wurde in Dolac bei Travnik geboren und wuchs teils in Višegrad auf. 1961 erhielt er den Literaturnobelpreis. „Die Brücke über die Drina“ (1945) ist eine Chronik Višegrads über Jahrhunderte, erzählt anhand der im 16. Jh. im Auftrag des Großwesirs Mehmed Pascha Sokolović erbauten Steinbrücke (seit 2007 UNESCO-Welterbe). Andrić wird in der Region unterschiedlich beansprucht und gelesen; wir stellen ihn ohne Parteinahme vor. Seine Werke sind urheberrechtlich geschützt und werden nicht zitiert. (Noch zu prüfen.) // Ivo Andrić (1892–1975) Travnik yakınlarındaki Dolac’ta doğdu ve kısmen Višegrad’da büyüdü. 1961’de Nobel Edebiyat Ödülü’nü aldı. En bilinen romanı “Drina Köprüsü” (1945), 16. yüzyılda Sadrazam Sokullu Mehmed Paşa’nın emriyle yapılan taş köprü üzerinden Višegrad’ın yüzyıllık bir kroniğidir; köprü 2007’den beri UNESCO Dünya Mirası Listesi’nde. Andrić bölgedeki farklı topluluklarca farklı biçimlerde sahiplenilir ve okunur; bu kursta onu taraf tutmadan tanıtıyoruz. Eserleri telif hakkıyla korunduğu için alıntı yapmıyoruz. (Gözden geçirilmelidir.)',
    s: [
      s('Roman prati višestoljetnu historiju grada kroz sudbinu jednog mosta.', 'The novel follows the centuries-long history of a town through the fate of a bridge. // Der Roman verfolgt die jahrhundertelange Geschichte einer Stadt anhand einer Brücke. // Roman bir şehrin yüzyıllık tarihini bir köprünün kaderi üzerinden izliyor.', 'višestoljetnu'),
      s('Za svoje djelo Andrić je kao nobelovac postao poznat širom svijeta.', 'As a Nobel laureate, Andrić became known all over the world for his work. // Als Nobelpreisträger wurde Andrić mit seinem Werk weltweit bekannt. // Andrić Nobel ödüllü olarak eseriyle tüm dünyada tanındı.', 'nobelovac'),
    ],
    xa: 'r0 t1',
    x: [
      C('short_reading', 'Šta je, prema tekstu, „Na Drini ćuprija“?', ['hronika grada kroz sudbinu mosta', 'zbirka pjesama', 'putopis kroz Evropu'], 0, { p: 'Roman „Na Drini ćuprija“ hronika je Višegrada kroz nekoliko stoljeća, ispričana kroz kameni most na Drini.' }),
      C('true_false', 'The course quotes long passages from Andrić. // Der Kurs zitiert Andrić ausführlich. // Kurs Andrić’ten uzun alıntılar yapıyor.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
      M('word_matching', [['1961.', 'Nobelova nagrada'], ['Višegrad', 'grad na Drini'], ['Mehmed-paša Sokolović', 'naručilac gradnje mosta'], ['2007.', 'most na listi UNESCO-a']]),
    ],
  },
  6: {
    i: 'Read an original excerpt in a chronicle style, with aorist and imperfect. // Lies einen Originalauszug im Chronikstil. // Kronik üslubunda özgün bir bölüm okuyun.',
    r: 'odlomak pripovjedac predanje legenda kasaba skela',
    v: [
      v('od pamtivijeka', 'phrase', 'since time immemorial // seit Menschengedenken // ezelden beri'),
    ],
    rd: rd2('Skela', 'story',
      'Ovo je odlomak napisan za ovaj kurs, u stilu stare hronike. Mjesto i likovi su izmišljeni.\n\nKasaba bijaše mala i siromašna, a rijeka velika i nemirna. Od pamtivijeka ljudi su prelazili na drugu obalu skelom, koju je vozio stari Huso. Skela bijaše spora, a Huso još sporiji, pa se govoraše da je lakše ispričati sve priče ovoga svijeta nego dočekati da Huso krene.\n\nJedne jeseni rijeka nabuja više nego ikad. Voda odnese pola obale i Husinu kućicu. Ljudi stajahu na obali i gledahu kako mutna voda nosi drveće i krovove. Niko ne progovori.\n\nTada stari Huso skide kapu, pogleda u nebo i reče: „Dok je mene i skele, bit će i prelaza.“ I zaista, čim voda opade, on prvi zaplovi preko rijeke, kao da se ništa nije desilo.\n\nKasnije, kada je napravljen most, skela više nije trebala. Ali stari ljudi u kasabi i danas, kad žele reći da je neko pouzdan, kažu: „Siguran je kao Husina skela.“',
      [['nabujati', 'to swell (river) // anschwellen // kabarmak'], ['mutan', 'muddy|murky // trüb // bulanık'], ['opasti', 'to subside // zurückgehen // çekilmek'], ['zaploviti', 'to set sail // lossegeln // yola çıkmak (suda)'], ['pouzdan', 'reliable // zuverlässig // güvenilir']],
      [
        qi('Koja je glavna tema odlomka?', ['postojanost i pouzdanost jednog čovjeka', 'izgradnja mosta', 'svađa u kasabi'], 0),
        qs('Šta je rijeka odnijela?', ['pola obale i Husinu kućicu', 'skelu', 'most'], 0),
        qm('Kako su ljudi reagovali dok je voda rasla?', ['šutke su gledali s obale', 'bježali su u planine', 'pjevali su'], 0),
        qt('Nakon izgradnje mosta skela je i dalje bila potrebna.', 1),
        qv('„Siguran kao Husina skela“ znači da je neko …', ['potpuno pouzdan', 'vrlo spor', 'vrlo star'], 0),
      ]),
    x: [
      K('word_categorization', [['aorist // Aorist // aorist', ['odnese', 'skide', 'reče', 'progovori']], ['imperfect // Imperfekt // imperfekt', ['bijaše', 'govoraše', 'stajahu', 'gledahu']]]),
      I('sentence_transformation', 'Into perfect: “Huso skide kapu i reče …” → Huso je … // Ins Perfekt: // Perfect’e:', 'Huso je skinuo kapu i rekao …|Huso je skinuo kapu i rekao'),
    ],
  },
  7: {
    i: 'Interpreting a poem: two students discuss what the poet “wants to say”. // Ein Gedicht deuten. // Bir şiiri yorumlamak.',
    r: 'tumaciti',
    v: [
      n('tumačenje', 'n', 'tumačenja', 'interpretation // die Deutung|Interpretation // yorum'),
      v('čitati između redova', 'phrase', 'to read between the lines // zwischen den Zeilen lesen // satır aralarını okumak'),
      v('otvoren za tumačenje', 'adjective', 'open to interpretation // offen für Deutungen // yoruma açık', { f: { f: 'otvorena za tumačenje', n: 'otvoreno za tumačenje' } }),
    ],
    d: dl('Šta pjesnik hoće reći? // Was will der Dichter sagen? // Şair ne demek istiyor?', 'Lana and Emin prepare a seminar on the course poem “Kamen” (lesson 2). // Lana und Emin bereiten ein Seminar vor. // Lana ve Emin bir seminer hazırlıyor.', [
      ['Lana', 'Za mene je pjesma o smrti. Kamen govori umjesto mrtvog čovjeka.', 'For me the poem is about death. The stone speaks instead of the dead person. // Für mich geht es um den Tod. Der Stein spricht für den Toten. // Bana göre şiir ölüm hakkında. Taş ölünün yerine konuşuyor.'],
      ['Emin', 'Slažem se, ali mislim da je više o sjećanju. „Da zna nebo da sam bio“ – on ne želi biti zaboravljen.', 'I agree, but I think it’s more about memory. “So the sky knows I was” – he doesn’t want to be forgotten. // Stimmt, aber ich finde, es geht mehr um Erinnerung. Er will nicht vergessen werden. // Katılıyorum ama bence daha çok hatırlamakla ilgili. “Gök bilsin ki ben vardım” – unutulmak istemiyor.'],
      ['Lana', 'Dobro tumačenje. A „ime je pojela kiša“? Možda je to i o tome da historija zaboravlja obične ljude.', 'Good interpretation. And “the rain ate my name”? Maybe it’s also about history forgetting ordinary people. // Gute Deutung. Und „der Regen hat meinen Namen gefressen“? Vielleicht vergisst die Geschichte gewöhnliche Menschen. // İyi yorum. Peki “adımı yağmur yedi”? Belki tarihin sıradan insanları unutmasıyla da ilgili.'],
      ['Emin', 'Može biti. Pjesma je kratka, pa je otvorena za tumačenje. Treba čitati između redova.', 'Could be. The poem is short, so it’s open to interpretation. You have to read between the lines. // Kann sein. Das Gedicht ist kurz, also offen für Deutungen. Man muss zwischen den Zeilen lesen. // Olabilir. Şiir kısa, yoruma açık. Satır aralarını okumak gerek.'],
      ['Lana', 'Samo da ne pretjeramo. Profesorica kaže da svako tumačenje mora imati osnovu u tekstu.', 'Just so we don’t overdo it. The professor says every interpretation must be grounded in the text. // Nur nicht übertreiben. Die Professorin sagt, jede Deutung braucht eine Grundlage im Text. // Yalnız abartmayalım. Hoca her yorumun metinde bir dayanağı olması gerektiğini söylüyor.'],
    ]),
    x: [
      C('dialogue_comprehension', 'How do Lana and Emin’s interpretations differ? // Wie unterscheiden sich die Deutungen? // Yorumları nasıl farklı?', ['death vs. memory // Tod vs. Erinnerung // ölüm ve hatırlama', 'love vs. hate // Liebe vs. Hass // aşk ve nefret', 'they are identical // sie sind identisch // aynılar'], 0),
      C('dialogue_comprehension', 'What rule does the professor give? // Welche Regel gibt die Professorin? // Hoca hangi kuralı veriyor?', ['every interpretation needs support in the text // jede Deutung braucht Textbelege // her yorumun metinde dayanağı olmalı', 'only the poet knows the meaning // nur der Dichter kennt die Bedeutung // anlamı sadece şair bilir', 'poems have no meaning // Gedichte haben keine Bedeutung // şiirlerin anlamı yok'], 0),
      C('appropriate_response', 'You disagree with a classmate’s interpretation. A polite academic reply: // Du stimmst einer Deutung nicht zu. // Bir sınıf arkadaşınızın yorumuna katılmıyorsunuz.', ['Zanimljivo tumačenje, ali ja u tekstu vidim i drugu mogućnost – evo zašto.', 'To je glupo.', 'Pjesnik sigurno nije to mislio.'], 0),
    ],
  },
  8: {
    i: 'Write a short literary analysis. // Schreib eine kurze literarische Analyse. // Kısa bir edebî inceleme yazın.',
    v: [
      v('pjesma se sastoji od', 'phrase', 'the poem consists of // das Gedicht besteht aus // şiir … oluşur'),
      v('ističe se', 'phrase', 'stands out|is emphasised // tritt hervor // öne çıkar'),
    ],
    s: [
      s('Pjesma se sastoji od jedne kitice od šest stihova.', 'The poem consists of one stanza of six lines. // Das Gedicht besteht aus einer Strophe mit sechs Versen. // Şiir altı dizelik tek bir kıtadan oluşur.', 'sastoji'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write a literary analysis (180–220 words) of the course poem “Kamen” (lesson 2) or “Ruke” (lesson 4): form (stanzas, lines, rhyme, free verse), lyrical I, figures of speech with examples, themes, your interpretation supported by the text, conclusion. Use literary terms from lesson 1. // Schreib eine Analyse (180–220 Wörter). // Bir inceleme yazın (180–220 kelime).', 180, 220,
        'Analiza pjesme „Kamen“ (pjesma napisana za kurs)\n\nPjesma „Kamen“ sastoji se od jedne kitice od šest stihova i napisana je slobodnim stihom, bez rime. Kratki stihovi i jednostavan jezik daju joj ozbiljan, gotovo svečan ton.\n\nLirski subjekt je kamen, odnosno stećak, koji govori u prvom licu. Već u prvom stihu, „Ne pitaj me ko sam“, on se obraća čitaocu, ali odbija dati odgovor. To stvara osjećaj tajne.\n\nIstiče se metafora „Moje ime je pojela kiša“: vrijeme i priroda izbrisali su natpis, pa time i sjećanje na pokojnika. Ipak, ostaje „ruka podignuta prema suncu“ – motiv koji se zaista nalazi na nekim stećcima. Ta ruka je simbol čovjekove želje da ostavi trag.\n\nPosljednja dva stiha, „da zna nebo / da sam bio“, otkrivaju glavnu temu: strah od zaborava i potrebu da se potvrdi vlastito postojanje. Moguće je tumačiti pjesmu i šire, kao komentar o tome kako historija zaboravlja obične ljude.\n\nZaključno, pjesma s malo riječi otvara velika pitanja. Njena snaga je upravo u onome što ne kaže.',
        ck2('Literary terms used correctly with examples. // Fachbegriffe korrekt mit Beispielen. // Edebî terimler örneklerle doğru kullanılmış.', 'Interpretation supported by the text. // Deutung mit Textbelegen. // Metne dayalı yorum.', 'struct', 'len'), { rubric: ['task', 'structure', 'vocabulary', 'grammar'] }),
      C('appropriate_response', 'Which sentence supports an interpretation with the text? // Welcher Satz belegt eine Deutung? // Hangi cümle yorumu metinle destekliyor?', ['Na to ukazuje stih „da zna nebo da sam bio“.', 'Meni se pjesma jako sviđa.', 'Pjesnik je sigurno bio tužan.'], 0),
    ],
  },
  9: {
    i: 'Recite a poem and explain it. // Ein Gedicht vortragen und erklären. // Bir şiiri okumak ve açıklamak.',
    r: 'napamet',
    v: [
      v('naglasiti', 'verb', 'to stress|emphasise // betonen // vurgulamak', { id: 'naglasiti-b2' }),
    ],
    s: [
      s('Pjesmu sam naučila napamet i pokušala naglasiti posljednji stih.', 'I learnt the poem by heart and tried to stress the last line. // Ich habe das Gedicht auswendig gelernt und versucht, den letzten Vers zu betonen. // Şiiri ezberledim ve son dizeyi vurgulamaya çalıştım.', 'napamet'),
    ],
    xa: 'r0 t0',
    x: [
      P('presentation', { q: 'Recite one of the course poems (“Kamen” or “Ruke”), or a short poem in Bosnian you are allowed to share, then explain it in 1 minute: what it is about, one figure of speech, what it means to you. // Trage ein Gedicht vor und erkläre es. // Bir şiiri okuyup açıklayın.', m: 'Recitovat ću pjesmu „Ruke“, koja je napisana za ovaj kurs. „Nanine ruke mirišu na tijesto i na jesen. / Kad ih stavi na moje lice, / svijet postane mali / kao zrno kafe.“ Pjesma govori o nježnosti i sigurnosti koju dijete osjeća kod nane. Najjača slika je poređenje „mali kao zrno kafe“: kada nas neko voli, veliki i strašni svijet odjednom postaje mali i topao. Meni se pjesma sviđa jer me podsjeća na moju baku i miris kolača nedjeljom.' }, { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
      C('appropriate_response', 'After reciting, someone asks what the poem “really” means. You say: // Jemand fragt, was das Gedicht „wirklich“ bedeutet. // Biri şiirin “gerçekte” ne anlama geldiğini soruyor.', ['Za mene znači ovo, ali pjesma je otvorena i za druga tumačenja.', 'Postoji samo jedno pravo značenje.', 'Ne znam, samo sam je naučio.'], 0),
    ],
  },
  10: {
    i: 'Review: poetry terms, literary tenses, Dizdar and Andrić. // Wiederholung: Lyrik, Erzähltempora, Dizdar und Andrić. // Tekrar: şiir terimleri, edebî zamanlar, Dizdar ve Andrić.',
    r: '*', xm: 6,
    s: [
      s('U staroj priči imperfekt slika pozadinu, a aorist pokreće radnju.', 'In an old story the imperfect paints the background and the aorist drives the action. // In alten Erzählungen malt das Imperfekt den Hintergrund, der Aorist treibt die Handlung. // Eski hikâyede imperfekt arka planı çizer, aorist olayı ilerletir.', 'aorist'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', '„Grad je kamena šuma“ je primjer ___.', ['metafore', 'poređenja', 'rime'], 0),
      M('word_matching', [['odoše', 'otišli su'], ['reče', 'rekao je'], ['bijahu', 'bili su'], ['rekoh', 'rekao sam']]),
      C('antonym_selection', 'slobodni stih ↔ ?', ['vezani stih', 'lirski stih', 'dugi stih'], 0, { i: I2.ant }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Duyduğunuzu yazın.', 'Svako tumačenje mora imati osnovu u tekstu.', { a: 'Svako tumačenje mora imati osnovu u tekstu.' }),
      C('listen_select', 'What is announced? // Was wird angekündigt? // Ne duyuruluyor?', ['a poetry competition for students // ein Lyrikwettbewerb für Schüler // öğrenciler için şiir yarışması', 'a new novel // ein neuer Roman // yeni bir roman', 'a closed library // eine geschlossene Bibliothek // kapalı bir kütüphane'], 0, { i: LISTEN, a: 'Ovo je izmišljena obavijest. Gradska biblioteka raspisuje konkurs za najbolju pjesmu učenika srednjih škola. Pjesme se šalju do kraja mjeseca.' }),
    ],
  },
};
