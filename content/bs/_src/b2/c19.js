// B2 c19 Sport i društvo – Sport and society
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Sport as business: sponsor, transfer, TV rights, fans. // Sport als Geschäft: Sponsor, Transfer, TV-Rechte, Fans. // İş olarak spor: sponsor, transfer, yayın hakları, taraftarlar.',
    r: 'klub navijac liga reprezentacija ugovor plata',
    v: [
      n('sponzor', 'm', 'sponzori', 'sponsor // der Sponsor // sponsor'),
      n('transfer', 'm', 'transferi', 'transfer (player) // der Transfer|der Wechsel // transfer'),
      n('televizijska prava', 'n', null, 'TV rights // die Fernsehrechte // yayın hakları', { n: 'Plural only. // Nur Plural. // Yalnız çoğul.' }),
      n('menadžer', 'm', 'menadžeri', 'agent|manager // der Manager|der Spielervermittler // menajer'),
      n('omladinska škola', 'f', 'omladinske škole', 'youth academy // die Nachwuchsakademie // altyapı'),
      n('sportista', 'm', 'sportisti', 'athlete // der Sportler // sporcu', { n: 'Feminine: sportistkinja. // Weiblich: sportistkinja. // Dişil: sportistkinja.' }),
      v('profesionalni', 'adjective', 'professional // Profi-|professionell // profesyonel', { f: { f: 'profesionalna', n: 'profesionalno' } }),
      n('odšteta za transfer', 'f', null, 'transfer fee // die Ablösesumme // transfer bedeli'),
      n('huliganizam', 'm', null, 'hooliganism // das Hooligantum // holiganlık'),
    ],
    s: [
      s('Klub živi od sponzora i televizijskih prava, a ne od ulaznica.', 'The club lives from sponsors and TV rights, not from tickets. // Der Verein lebt von Sponsoren und Fernsehrechten, nicht von Eintrittskarten. // Kulüp biletlerden değil, sponsorlardan ve yayın haklarından yaşıyor.', 'televizijskih prava'),
      s('Najbolji igrači iz omladinske škole često odu u inostranstvo već sa osamnaest godina.', 'The best players from the youth academy often go abroad at eighteen already. // Die besten Spieler der Nachwuchsakademie gehen oft schon mit achtzehn ins Ausland. // Altyapının en iyi oyuncuları çoğu zaman daha on sekiz yaşında yurt dışına gidiyor.', 'omladinske škole'),
      s('Menadžer je pregovarao o transferu, ali klub je tražio veću odštetu.', 'The agent negotiated the transfer, but the club wanted a higher fee. // Der Berater verhandelte über den Wechsel, aber der Verein wollte eine höhere Ablöse. // Menajer transferi görüştü ama kulüp daha yüksek bedel istedi.', 'transferu'),
    ],
    xa: 'o0 t1 d0',
    x: [
      M('definition_matching', [['sponzor', 'firma koja finansira klub za reklamu'], ['transfer', 'prelazak igrača u drugi klub'], ['omladinska škola', 'mjesto gdje klub odgaja mlade igrače'], ['huliganizam', 'nasilje navijača']], { i: I2.def }),
      K('word_categorization', [['money // Geld // para', ['sponzor', 'televizijska prava', 'odšteta za transfer']], ['people // Personen // kişiler', ['menadžer', 'sportista', 'navijač']]]),
      C('vocabulary_in_context', 'Mali klubovi zarađuju prodajom igrača iz svoje ___.', ['omladinske škole', 'televizije', 'tribine'], 0),
      C('antonym_selection', 'profesionalni sportista ↔ ?', ['amater', 'sponzor', 'menadžer'], 0, { i: I2.ant }),
    ],
  },
  2: {
    i: 'Read: football and identity. An essay; the author is invented. // Lies: Fußball und Identität. Der Autor ist erfunden. // Okuyun: futbol ve kimlik. Yazar uydurmadır.',
    r: 'derbi identitet tribina podijeliti',
    v: [
      n('pripadnost', 'f', null, 'belonging|affiliation // die Zugehörigkeit // aidiyet'),
      n('rivalstvo', 'n', 'rivalstva', 'rivalry // die Rivalität // rekabet'),
      vb('ujediniti', 'ujedinim,ujedine,ujedinio', 'to unite // vereinen // birleştirmek'),
      v('s koljena na koljeno', 'phrase', 'from generation to generation // von Generation zu Generation // kuşaktan kuşağa'),
    ],
    rd: rd2('Više od igre', 'essay',
      'Ovo je izmišljen esej izmišljenog autora.\n\nMoj djed nije išao u džamiju svake sedmice, ali na Grbavicu jeste. Za njega je klub bio nešto između porodice i vjere: ljubav koja se prenosi s koljena na koljeno, bez pitanja i bez rasprave.\n\nZašto je fudbal tako važan za identitet? Sociolozi često ističu da navijanje daje osjećaj pripadnosti. Na tribini si dio „nas“, s istim bojama, istim pjesmama i istim neprijateljem – a taj neprijatelj je, srećom, najčešće samo rival iz istog grada.\n\nRivalstvo može biti divno. Derbi je praznik, zadirkivanje među komšijama traje sedmicama, a poslije utakmice se zajedno pije kafa. Ali ista snaga koja ujedinjuje može i podijeliti. Kad se pripadnost klubu pomiješa s nacionalnom ili političkom pripadnošću, tribine postaju mjesto gdje se viču poruke koje nemaju veze sa sportom. Tada fudbal prestaje biti igra.\n\nReprezentacija je poseban slučaj. Mnogi se sjećaju 2014. godine, kad su ljudi u različitim gradovima zajedno slavili plasman na Svjetsko prvenstvo. U isto vrijeme, nisu svi građani osjećali istu vezu s tim timom. I to je dio istine o identitetu: on nikad nije jedan, nego složen.\n\nMoj djed bi rekao: „Navijaj srcem, ali misli glavom.“ Teško je smisliti bolje pravilo.',
      [['sociolog', 'sociologist // der Soziologe // sosyolog'], ['zadirkivanje', 'teasing // das Necken // takılma|şakalaşma'], ['plasman', 'qualification|placement // die Qualifikation // katılım hakkı|derece'], ['složen', 'complex // komplex // karmaşık'], ['smisliti', 'to come up with // sich ausdenken // bulmak|uydurmak']],
      [
        qi('Koja je glavna ideja eseja?', ['fudbal stvara osjećaj pripadnosti, koji može i ujediniti i podijeliti', 'fudbal je samo posao', 'derbi treba zabraniti'], 0),
        qs('Šta je za djeda bio klub?', ['nešto između porodice i vjere', 'samo hobi', 'posao'], 0),
        qm('Kada, prema autoru, fudbal „prestaje biti igra“?', ['kad se klupska pripadnost pomiješa s nacionalnom ili političkom', 'kad klub izgubi derbi', 'kad su ulaznice skupe'], 0),
        qt('Autor tvrdi da su svi građani osjećali istu vezu s reprezentacijom.', 1),
        qv('„S koljena na koljeno“ znači …', ['od generacije do generacije', 'veoma brzo', 'od jednog kluba do drugog'], 0),
      ]),
    x: [
      C('main_idea', 'Why does the author end with the grandfather’s saying? // Warum endet der Autor mit dem Spruch des Großvaters? // Yazar neden dedesinin sözüyle bitiriyor?', ['to summarise the balance between passion and reason // um das Gleichgewicht zwischen Leidenschaft und Vernunft zusammenzufassen // tutku ve akıl arasındaki dengeyi özetlemek için', 'to criticise his grandfather // um den Großvater zu kritisieren // dedesini eleştirmek için', 'to advertise a club // um für einen Verein zu werben // bir kulübün reklamını yapmak için'], 0),
      C('contextual_vocabulary', '„Identitet nikad nije jedan, nego složen“ – „složen“ ovdje znači …', ['sastavljen iz više dijelova', 'jednostavan', 'uredno složen u ormar'], 0),
      M('word_matching', [['pripadnost', 'belonging // Zugehörigkeit // aidiyet'], ['rivalstvo', 'rivalry // Rivalität // rekabet'], ['zadirkivanje', 'teasing // Necken // takılma'], ['plasman', 'qualification // Qualifikation // katılım hakkı']]),
    ],
  },
  3: {
    i: 'Verbal adverbs: igrajući, navijajući, pobijedivši. // Adverbialpartizipien. // Zarf-fiiller.',
    v: [
      v('igrajući', 'adverb', 'while playing|by playing // spielend|beim Spielen // oynarken|oynayarak'),
      v('pobijedivši', 'adverb', 'having won // nachdem er/sie gewonnen hatte // kazandıktan sonra', { reg: 'formal' }),
      v('ne gubeći nadu', 'phrase', 'without losing hope // ohne die Hoffnung zu verlieren // umudunu yitirmeden'),
    ],
    s: [
      s('Igrajući za mali klub, naučio je više nego u velikoj akademiji.', 'Playing for a small club, he learned more than in a big academy. // Indem er für einen kleinen Verein spielte, lernte er mehr als in einer großen Akademie. // Küçük bir kulüpte oynayarak büyük bir akademiden daha çok şey öğrendi.', 'Igrajući'),
      s('Pobijedivši u finalu, ekipa se vratila kući kao heroj.', 'Having won the final, the team returned home as heroes. // Nach dem Sieg im Finale kehrte die Mannschaft als Held nach Hause zurück. // Finali kazandıktan sonra takım eve kahraman olarak döndü.', 'Pobijedivši', { reg: 'formal' }),
      s('Navijači su pjevali do kraja, ne gubeći nadu.', 'The fans sang to the end without losing hope. // Die Fans sangen bis zum Ende, ohne die Hoffnung zu verlieren. // Taraftarlar umutlarını yitirmeden sonuna kadar şarkı söyledi.', 'ne gubeći'),
    ],
    g: gn('bs-g-verbal-adverb-present', 'The present verbal adverb (-ći, from imperfective verbs: igrati → igrajući, navijati → navijajući, gubiti → gubeći) expresses a simultaneous action of the same subject: while/by doing. The past verbal adverb (-vši/-avši, from perfective verbs: pobijediti → pobijedivši, završiti → završivši) expresses a completed earlier action: having done. Both are typical of written, especially journalistic and sports reporting style; in speech use dok/kad/nakon što. The subject of both clauses must be the same. // Adverbialpartizip Präsens (-ći, gleichzeitig) und Präteritum (-vši, vorzeitig). Typisch für Schriftsprache und Sportberichte; gleiches Subjekt! // Şimdiki zarf-fiil (-ći, eşzamanlı) ve geçmiş zarf-fiil (-vši, önceki). Yazı dili ve spor haberlerine özgü; özne aynı olmalı.',
      [['Završivši karijeru, postao je trener mladih.', 'Having finished his career, he became a youth coach. // Nach dem Ende seiner Karriere wurde er Jugendtrainer. // Kariyerini bitirdikten sonra altyapı antrenörü oldu.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Verbal adverb: “Dok je trčao, slušao je muziku.” → … , slušao je muziku. // Adverbialpartizip: // Zarf-fiil:', 'Trčeći, slušao je muziku.|Trčeći slušao je muziku.'),
      I('sentence_transformation', 'Past verbal adverb: “Nakon što je postigla gol, potrčala je prema tribini.” → // Adverbialpartizip Präteritum: // Geçmiş zarf-fiil:', 'Postigavši gol, potrčala je prema tribini.'),
      Z('affix_exercise', 'Navija___ za reprezentaciju, upoznao je ljude iz cijele zemlje. :: jući,vši,o', ['jući'], 'Supporting the national team, he met people from all over the country. // Als Fan der Nationalmannschaft lernte er Leute aus dem ganzen Land kennen. // Milli takımı destekleyerek ülkenin her yerinden insanlarla tanıştı.'),
      C('correct_sentence_selection', 'Which sentence is correct (same subject)? // Welcher Satz ist korrekt (gleiches Subjekt)? // Hangi cümle doğru (aynı özne)?', ['Gledajući utakmicu, zaspao sam.', 'Gledajući utakmicu, televizor se pokvario.', 'Gledajući utakmicu, kiša je počela.'], 0),
    ],
  },
  4: {
    i: 'Listen to a sports talk show. The show and guests are invented. // Hör eine Sporttalkshow. Erfunden. // Bir spor programı dinleyin. Uydurma.',
    r: 'komentator emisija',
    v: [
      n('analitičar', 'm', 'analitičari', 'pundit|analyst // der Experte|der Analytiker // yorumcu|analist'),
      n('forma', 'f', null, 'form (sport) // die Form // form', { id: 'forma-sport-b2' }),
      v('na klupi', 'phrase', 'on the bench // auf der Bank // yedek kulübesinde'),
      vb('smijeniti', 'smijenim,smijene,smijenio', 'to dismiss|to sack // entlassen|absetzen // görevden almak'),
    ],
    s: [
      s('Nakon tri poraza uprava je smijenila trenera.', 'After three defeats the management sacked the coach. // Nach drei Niederlagen entließ die Vereinsführung den Trainer. // Üç yenilginin ardından yönetim antrenörü görevden aldı.', 'smijenila'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What do the pundits disagree about? // Worüber sind sich die Experten uneinig? // Yorumcular ne konuda anlaşamıyor?', ['whether sacking the coach was right // ob die Entlassung des Trainers richtig war // antrenörün görevden alınmasının doğru olup olmadığı', 'the weather // das Wetter // hava durumu', 'ticket prices // Ticketpreise // bilet fiyatları'], 0, { i: LISTEN, a: 'Ovo je izmišljena emisija. Voditelj: Dobro veče, sportski prijatelji. Tema večeri: smjena trenera nakon tri poraza. Analitičar Kenan: Mislim da je to bila greška. Trener je radio s mladima, igrajući na njih, i trebalo mu je vremena. Analitičarka Sanja: Ne slažem se. Forma ekipe padala je cijelu sezonu, a najbolji igrači su sjedili na klupi. Pobijedivši samo dvaput u deset kola, klub nije imao izbora. Kenan: Pa kad bismo svakog trenera smijenili nakon loše serije, nijedan ne bi ostao duže od pola godine.' }),
      C('speaker_intention', 'What is Kenan’s last argument? // Was ist Kenans letztes Argument? // Kenan’ın son argümanı ne?', ['coaches need time; frequent sackings prevent long-term work // Trainer brauchen Zeit; häufige Entlassungen verhindern langfristige Arbeit // antrenörlerin zamana ihtiyacı var; sık kovmalar uzun vadeli çalışmayı engeller', 'the coach was bad // der Trainer war schlecht // antrenör kötüydü', 'the players were tired // die Spieler waren müde // oyuncular yorgundu'], 0, { a: 'Pa kad bismo svakog trenera smijenili nakon loše serije, nijedan ne bi ostao duže od pola godine.' }),
      C('listen_select', 'How many wins in ten rounds? // Wie viele Siege in zehn Runden? // On haftada kaç galibiyet?', ['two // zwei // iki', 'three // drei // üç', 'ten // zehn // on'], 0, { a: 'Pobijedivši samo dvaput u deset kola, klub nije imao izbora.' }),
      C('identify_spoken_word', I2.spot, ['smijenila', 'smijala', 'smirila'], 0, { a: 'Uprava je smijenila trenera.' }),
    ],
  },
  5: {
    i: 'Debate: is doping ever justified? Two students argue. // Debatte: Ist Doping je gerechtfertigt? // Tartışma: doping hiç haklı olabilir mi?',
    r: 'fer-plej jednake-sanse',
    v: [
      n('doping', 'm', null, 'doping // das Doping // doping'),
      n('zabranjena supstanca', 'f', 'zabranjene supstance', 'banned substance // die verbotene Substanz // yasaklı madde'),
      n('suspenzija', 'f', 'suspenzije', 'suspension|ban // die Sperre // men cezası'),
    ],
    d: dl('Doping – ima li opravdanja? // Doping – gibt es eine Rechtfertigung? // Doping – mazereti var mı?', 'Two students, Haris and Mia, prepare for a debate class (invented). // Haris und Mia bereiten eine Debatte vor (erfunden). // Haris ve Mia bir münazara dersine hazırlanıyor (uydurma).', [
      ['Haris', 'Ja moram braniti tezu da doping treba legalizirati. Iskreno, ne vjerujem u nju, ali argumente imam.', 'I have to defend the thesis that doping should be legalised. Honestly I don’t believe it, but I have arguments. // Ich muss die These verteidigen, dass Doping legalisiert werden soll. Ehrlich, ich glaube nicht daran, aber ich habe Argumente. // Dopingin yasallaştırılması gerektiği tezini savunmam gerekiyor. Açıkçası inanmıyorum ama argümanlarım var.'],
      ['Mia', 'Hajde, probaj me uvjeriti.', 'Go on, try to convince me. // Na los, versuch mich zu überzeugen. // Hadi, beni ikna etmeye çalış.'],
      ['Haris', 'Prvo, svi znaju da neki ionako koriste zabranjene supstance. Ako bi bilo legalno, bilo bi pod kontrolom ljekara i bilo bi sigurnije.', 'First, everyone knows some people use banned substances anyway. If it were legal, it would be under medical control and safer. // Erstens weiß jeder, dass manche ohnehin verbotene Substanzen nehmen. Wäre es legal, wäre es ärztlich kontrolliert und sicherer. // Birincisi, bazılarının zaten yasaklı maddeler kullandığını herkes biliyor. Yasal olsa doktor kontrolünde ve daha güvenli olurdu.'],
      ['Mia', 'Stani. „Svi znaju“ nije argument, to je generalizacija. I šta je s mladim sportistima koji bi bili pod pritiskom da i oni uzimaju nešto?', 'Wait. “Everyone knows” isn’t an argument, it’s a generalisation. And what about young athletes who would be under pressure to take something too? // Moment. „Jeder weiß“ ist kein Argument, sondern eine Verallgemeinerung. Und was ist mit jungen Sportlern, die unter Druck gerieten, auch etwas zu nehmen? // Dur. “Herkes biliyor” argüman değil, genelleme. Peki bir şey almaları için baskı altında kalacak genç sporcular ne olacak?'],
      ['Haris', 'Dobra poenta. Priznajem, tu je moja teza slaba.', 'Good point. I admit my thesis is weak there. // Guter Punkt. Ich gebe zu, da ist meine These schwach. // İyi nokta. Kabul ediyorum, tezim orada zayıf.'],
      ['Mia', 'Vidiš? Sport ima smisla samo ako svi imaju jednake šanse. Bez fer-pleja to je samo hemija.', 'See? Sport only makes sense if everyone has equal chances. Without fair play it’s just chemistry. // Siehst du? Sport ergibt nur Sinn, wenn alle gleiche Chancen haben. Ohne Fairplay ist es nur Chemie. // Gördün mü? Spor ancak herkesin eşit şansı varsa anlamlıdır. Centilmenlik olmadan sadece kimya.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Why does Mia reject Haris’s first argument? // Warum lehnt Mia das erste Argument ab? // Mia, Haris’in ilk argümanını neden reddediyor?', ['it is a generalisation without evidence // es ist eine Verallgemeinerung ohne Beleg // kanıtsız bir genelleme', 'it is too long // es ist zu lang // çok uzun', 'it is about money // es geht um Geld // parayla ilgili'], 0),
      C('dialogue_comprehension', 'What does Haris admit? // Was gibt Haris zu? // Haris neyi kabul ediyor?', ['that his thesis is weak regarding young athletes // dass seine These bei jungen Sportlern schwach ist // tezinin genç sporcular konusunda zayıf olduğunu', 'that he takes doping // dass er dopt // doping yaptığını', 'that he lost the debate // dass er die Debatte verloren hat // münazarayı kaybettiğini'], 0),
      C('appropriate_response', 'Your opponent makes a good point. How do you react fairly? // Dein Gegner bringt einen guten Punkt. // Rakibiniz iyi bir noktaya değindi.', ['Dobra poenta, priznajem da tu moram bolje argumentovati.', 'To je glupo i netačno.', 'Ne slušam te.'], 0),
    ],
  },
  6: {
    i: 'Arguing for and against: argument, counter-argument, rebuttal. // Für und wider argumentieren. // Lehte ve aleyhte tartışmak.',
    r: 'protuargument na-prvi-pogled',
    v: [
      vb('opovrgnuti', 'opovrgnem,opovrgnu,opovrgnuo', 'to refute // widerlegen // çürütmek'),
      v('istina je da …, ali', 'phrase', 'it is true that …, but // es stimmt, dass …, aber // … doğrudur ama'),
    ],
    s: [
      s('Istina je da sport donosi novac, ali to ne opravdava svaku odluku.', 'It is true that sport brings money, but that doesn’t justify every decision. // Es stimmt, dass Sport Geld bringt, aber das rechtfertigt nicht jede Entscheidung. // Sporun para getirdiği doğru ama bu her kararı haklı çıkarmaz.', 'Istina je da'),
      s('Na prvi pogled argument zvuči logično, ali ga je lako opovrgnuti.', 'At first glance the argument sounds logical, but it is easy to refute. // Auf den ersten Blick klingt das Argument logisch, ist aber leicht zu widerlegen. // İlk bakışta argüman mantıklı görünüyor ama çürütmesi kolay.', 'opovrgnuti'),
    ],
    g: gn('bs-g-argument-structure', 'A strong argument has three steps: claim (tvrdnja) – reason/evidence (razlog, primjer) – conclusion. To answer a counter-argument, first concede, then rebut: Istina je da …, ali …; Na prvi pogled …, međutim …; Iako …, ipak … Signal your structure: kao prvo, nadalje, osim toga, s druge strane, zaključno. Avoid fallacies: generalisations (svi znaju), personal attacks, false dilemmas. // Behauptung – Begründung/Beispiel – Schluss. Gegenargument: erst zugeben, dann widerlegen (Istina je da …, ali …). Struktur signalisieren; Fehlschlüsse vermeiden. // İddia – gerekçe/örnek – sonuç. Karşı argümana: önce kabul, sonra çürütme (Istina je da …, ali …). Yapıyı belirtin; safsatalardan kaçının.',
      [['Iako sponzori finansiraju sport, ipak ne bi trebali odlučivati o pravilima.', 'Although sponsors finance sport, they still shouldn’t decide the rules. // Obwohl Sponsoren den Sport finanzieren, sollten sie nicht über die Regeln entscheiden. // Sponsorlar sporu finanse etse de kurallara karar vermemeliler.']]),
    xa: 'o0 t1',
    x: [
      O('sentence_ordering', 'Order the argument. // Ordne die Argumentation. // Argümanı sıralayın.', 'Tvrdim da bi ulaznice za mlade trebale biti jeftinije. || Kao prvo, mladi navijači su budućnost kluba. || Istina je da klub treba novac, ali prazne tribine donose još manje. || Zaključno, popust za mlade je dugoročna investicija.'),
      C('correct_sentence_selection', 'Which sentence concedes and then rebuts? // Welcher Satz gibt zu und widerlegt dann? // Hangi cümle önce kabul edip sonra çürütüyor?', ['Istina je da je trening težak, ali bez njega nema rezultata.', 'Trening je težak.', 'Svi znaju da je trening besmislen.'], 0),
      K('word_categorization', [['good argument // gutes Argument // iyi argüman', ['primjer iz prakse', 'provjerljiv podatak', 'logičan zaključak']], ['fallacy // Fehlschluss // safsata', ['svi znaju da …', 'napad na osobu', 'ili ovo ili propast']]]),
      W('argument', 'Write a paragraph (80–100 words): “Should clubs pay for youth players’ education?” Claim, reason, counter-argument with concession and rebuttal, conclusion. // Schreib einen Absatz (80–100 Wörter). // Bir paragraf yazın (80–100 kelime).', 80, 100, 'Smatram da bi klubovi trebali finansirati školovanje svojih mladih igrača. Kao prvo, samo mali broj talenata postane profesionalac, pa ostali trebaju plan B. Osim toga, obrazovan igrač bolje razumije taktiku i lakše se snalazi u inostranstvu. Istina je da klubovi imaju ograničene budžete, ali jedan uspješan transfer može pokriti troškove školovanja cijele generacije. Zaključno, ulaganje u obrazovanje nije trošak, nego odgovornost prema mladima.', ck2('struct', 'conn2', 'len'), { rubric: ['task', 'structure', 'coherence', 'grammar'] }),
    ],
  },
  7: {
    i: 'Culture: Željo, Sarajevo and the Sarajevo derby. // Kultur: Željo, Sarajevo und das Derby. // Kültür: Željo, Sarajevo ve Saraybosna derbisi.',
    v: [
      n('Plavi', 'm', null, 'the Blues (nickname of FK Željezničar) // die Blauen // Maviler', { n: 'Željo = FK Željezničar. // Željo = FK Željezničar. // Željo = FK Željezničar.' }),
      n('Bordo', 'm', null, 'the Maroons (nickname of FK Sarajevo) // die Bordeauxroten // Bordolar'),
      n('linija razgraničenja', 'f', null, 'line of separation|front line // die Trennlinie|Frontlinie // ayrım hattı|cephe hattı'),
      v('vječiti rival', 'phrase', 'eternal rival // der ewige Rivale // ezeli rakip'),
    ],
    c: 'Sarajevo has two big football clubs. FK Željezničar (“Željo”), founded in 1921 by railway workers (hence the name, from željeznica – railway), plays in blue at the Grbavica stadium. FK Sarajevo, founded in 1946, plays in maroon (bordo) at the Koševo stadium, officially named after Asim Ferhatović Hase, a famous club player. Both clubs won the championship of Yugoslavia: Željezničar in 1972, FK Sarajevo in 1967 and 1985. The Sarajevo derby between them is one of the biggest sporting events in the city. During the siege, the Grbavica stadium lay on the front line and was badly damaged; after the war it was rebuilt. Like many clubs in the region, both have large fan groups whose choreographies are admired, but incidents of violence have also been criticised. For many Sarajevans the derby is about the city, neighbourhoods and family tradition rather than about politics. (Facts and dates to be checked by a reviewer.) // Sarajevo hat zwei große Fußballvereine. FK Željezničar („Željo“), 1921 von Eisenbahnern gegründet (daher der Name, von željeznica – Eisenbahn), spielt in Blau im Stadion Grbavica. FK Sarajevo, 1946 gegründet, spielt in Bordeauxrot im Koševo-Stadion, offiziell nach dem Klubspieler Asim Ferhatović Hase benannt. Beide wurden jugoslawischer Meister: Željezničar 1972, Sarajevo 1967 und 1985. Das Derby ist eines der größten Sportereignisse der Stadt. Während der Belagerung lag das Grbavica-Stadion an der Frontlinie und wurde schwer beschädigt; nach dem Krieg wurde es wiederaufgebaut. Beide Vereine haben große Fangruppen mit bewunderten Choreografien, aber auch kritisierten Gewaltvorfällen. Für viele Sarajlije geht es beim Derby um Stadt, Viertel und Familientradition, nicht um Politik. (Noch zu prüfen.) // Saraybosna’nın iki büyük futbol kulübü vardır. 1921’de demiryolu işçileri tarafından kurulan (adı željeznica – demiryolu kelimesinden) FK Željezničar (“Željo”) mavi formayla Grbavica stadında oynar. 1946’da kurulan FK Sarajevo bordo formayla, resmî adı ünlü kulüp oyuncusu Asim Ferhatović Hase’den gelen Koševo stadında oynar. İki kulüp de Yugoslavya şampiyonu oldu: Željezničar 1972’de, FK Sarajevo 1967 ve 1985’te. Aralarındaki Saraybosna derbisi şehrin en büyük spor olaylarından biridir. Kuşatma sırasında Grbavica stadı cephe hattında kaldı ve ağır hasar gördü; savaştan sonra yeniden inşa edildi. Bölgedeki birçok kulüp gibi ikisinin de koreografileri beğenilen büyük taraftar grupları var, ama şiddet olayları da eleştirildi. Birçok Saraybosnalı için derbi siyasetten çok şehir, mahalle ve aile geleneğiyle ilgilidir. (Bilgiler gözden geçirilmelidir.)',
    s: [
      s('Željezničar su osnovali željezničari, pa otuda i ime kluba.', 'Željezničar was founded by railway workers, hence the club’s name. // Željezničar wurde von Eisenbahnern gegründet, daher der Name. // Željezničar’ı demiryolu işçileri kurdu, kulübün adı da buradan geliyor.', 'željezničari'),
      s('Za vrijeme opsade stadion Grbavica bio je na liniji razgraničenja.', 'During the siege the Grbavica stadium was on the front line. // Während der Belagerung lag das Stadion Grbavica an der Frontlinie. // Kuşatma sırasında Grbavica stadı cephe hattındaydı.', 'liniji razgraničenja'),
    ],
    xa: 'r0 t1',
    x: [
      M('word_matching', [['Željezničar', 'Grbavica, plava boja'], ['FK Sarajevo', 'Koševo, bordo boja'], ['1921.', 'osnivanje Želje'], ['1946.', 'osnivanje FK Sarajeva']]),
      C('short_reading', 'Po kome se zvanično zove stadion Koševo?', ['po Asimu Ferhatoviću Hasi', 'po Titu', 'po gradu Sarajevu'], 0, { p: 'Stadion Koševo zvanično nosi ime Asima Ferhatovića Hase, jednog od najpoznatijih igrača FK Sarajeva.' }),
      C('true_false', 'According to the text, the derby is mainly about politics for most Sarajevans. // Laut Text geht es beim Derby vor allem um Politik. // Metne göre derbi çoğu Saraybosnalı için esas olarak siyasetle ilgili.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
    ],
  },
  8: {
    i: 'Write an opinion column on sport. // Schreib eine Kolumne über Sport. // Spor üzerine bir köşe yazısı yazın.',
    v: [
      n('kolumna', 'f', 'kolumne', 'column (newspaper) // die Kolumne // köşe yazısı'),
      n('kolumnista', 'm', 'kolumnisti', 'columnist // der Kolumnist // köşe yazarı', { n: 'Feminine: kolumnistica. // Weiblich: kolumnistica. // Dişil: kolumnistica.' }),
      v('ruku na srce', 'phrase', 'hand on heart|honestly // Hand aufs Herz // elimizi vicdanımıza koyalım', { reg: 'colloquial' }),
    ],
    s: [
      s('Ruku na srce, ko od nas još gleda utakmice domaće lige?', 'Hand on heart, which of us still watches domestic league games? // Hand aufs Herz, wer von uns schaut noch Spiele der heimischen Liga? // Elimizi vicdanımıza koyalım, hangimiz hâlâ yerli lig maçlarını izliyor?', 'Ruku na srce', { reg: 'colloquial' }),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write an opinion column (200–240 words) on one of these: “Do top footballers earn too much?”, “Should the state finance professional sport?”, “Are e-sports real sport?”. Catchy title, personal tone, at least one rhetorical question, a counter-argument with concession, a clear conclusion. No invented figures. // Schreib eine Kolumne (200–240 Wörter). Keine erfundenen Zahlen. // Bir köşe yazısı yazın (200–240 kelime). Rakam uydurmayın.', 200, 240,
        'Je li e-sport pravi sport?\n\nKad mi je nećak rekao da trenira šest sati dnevno, pomislio sam na fudbal. „Ne, daidža“, rekao je, „igram igricu.“ I tu je počela naša najduža porodična rasprava.\n\nMoj prvi instinkt bio je jasan: sport znači znoj, svjež zrak i umorne noge. Kako može biti sport nešto što se radi sjedeći u fotelji? Ruku na srce, mnogi u mojoj generaciji tako razmišljaju.\n\nIstina je da e-sport ne traži fizičku snagu kao maraton. Ali da li je šah sport? Međunarodni olimpijski komitet ga je priznao, a šahisti se ne znoje mnogo. Igrajući na profesionalnom nivou, e-sportisti treniraju koncentraciju, brzinu reakcije i timsku taktiku. Imaju trenere, rasporede treninga, pa čak i psihologe.\n\nS druge strane, zabrinjava me koliko vremena mladi provode pred ekranom i koliko je ta industrija vezana za prodaju igara. Ako je e-sport sport, onda bi trebao imati i jasna pravila o zdravlju igrača.\n\nZaključno: ne znam da li je e-sport „pravi“ sport, ali znam da je pravo takmičenje. A moj nećak? Pristao je da sa mnom svake nedjelje igra stoni tenis. Kompromis je, izgleda, ipak najbolji sport.',
        ck2('Catchy title, rhetorical question, personal tone. // Einprägsamer Titel, rhetorische Frage, persönlicher Ton. // Çarpıcı başlık, retorik soru, kişisel ton.', 'both', 'facts', 'len'), { rubric: ['task', 'structure', 'coherence', 'vocabulary', 'grammar'] }),
      C('appropriate_response', 'Which sentence is a fair concession in a column? // Welcher Satz ist ein faires Zugeständnis? // Hangi cümle adil bir kabuldür?', ['Istina je da e-sport ne traži fizičku snagu, ali traži druge sposobnosti.', 'Svi koji igraju igrice su lijeni.', 'E-sport je glup i tačka.'], 0),
    ],
  },
  9: {
    i: 'Discuss: should sport and politics be kept apart? // Diskutiere: Sollten Sport und Politik getrennt sein? // Tartışın: spor ve siyaset ayrı tutulmalı mı?',
    v: [
      v('miješati se u', 'phrase', 'to interfere in // sich einmischen in // karışmak', { n: '+ akuzativ. // + Akkusativ. // + belirtme hali.' }),
      n('bojkot', 'm', 'bojkoti', 'boycott // der Boykott // boykot'),
      v('dvosjekli mač', 'phrase', 'double-edged sword // zweischneidiges Schwert // iki ucu keskin kılıç'),
    ],
    s: [
      s('Sport može zbližiti ljude, ali je i dvosjekli mač kad se u njega miješa politika.', 'Sport can bring people together, but it is also a double-edged sword when politics interferes in it. // Sport kann Menschen verbinden, ist aber ein zweischneidiges Schwert, wenn sich Politik einmischt. // Spor insanları yakınlaştırabilir ama siyaset karıştığında iki ucu keskin bir kılıçtır.', 'dvosjekli mač'),
    ],
    xa: 'r0 t0',
    x: [
      R('interactive_conversation', 'A classroom discussion: “Sport and politics should be completely separate.” Agree or disagree, give an example (general or historical, no invented facts) and respond to the counter-argument. // Unterrichtsdiskussion: Sport und Politik trennen? // Sınıf tartışması: spor ve siyaset tamamen ayrı olmalı mı?', [
        ['Profesorica', 'Šta mislite o tezi da sport i politika moraju biti potpuno odvojeni?', 'What do you think about the thesis that sport and politics must be completely separate? // Was halten Sie von der These, dass Sport und Politik völlig getrennt sein müssen? // Spor ve siyasetin tamamen ayrı olması gerektiği tezi hakkında ne düşünüyorsunuz?'],
        ['Ti', '…', true],
        ['Amar', 'Ali bojkoti su nekad imali smisla – sport je jedino što neke vlade zaista čuju.', 'But boycotts sometimes made sense – sport is the only thing some governments really hear. // Aber Boykotte hatten manchmal Sinn – Sport ist das Einzige, was manche Regierungen wirklich hören. // Ama boykotlar bazen anlamlıydı – spor bazı hükümetlerin gerçekten duyduğu tek şey.'],
        ['Ti', '…', true],
        ['Profesorica', 'Možete li zaključiti u jednoj rečenici?', 'Can you conclude in one sentence? // Können Sie in einem Satz zusammenfassen? // Tek cümleyle sonuca bağlayabilir misiniz?'],
        ['Ti', '…', true],
      ]),
      C('appropriate_response', 'How do you introduce a counter-argument politely? // Wie führst du höflich ein Gegenargument ein? // Karşı argümanı kibarca nasıl sunarsınız?', ['Razumijem tvoju poentu, ali pogledajmo i drugu stranu.', 'Pogrešno, kao i uvijek.', 'Ne zanima me šta misliš.'], 0),
    ],
  },
  10: {
    i: 'Review: sport and business, verbal adverbs, arguing. // Wiederholung: Sport und Geschäft, Adverbialpartizipien, argumentieren. // Tekrar: spor ve iş, zarf-fiiller, tartışma.',
    r: '*', xm: 6,
    s: [
      s('Potpisavši ugovor sa sponzorom, klub je obnovio omladinsku školu.', 'Having signed a contract with a sponsor, the club renovated its youth academy. // Nach der Unterzeichnung eines Sponsorvertrags erneuerte der Verein seine Nachwuchsakademie. // Sponsorla sözleşme imzaladıktan sonra kulüp altyapısını yeniledi.', 'Potpisavši'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Igrač je dobio dvogodišnju ___ zbog dopinga.', ['suspenziju', 'sponzoru', 'formu'], 0),
      I('sentence_transformation', 'Verbal adverb: “Dok je gledao utakmicu, jeo je pitu.” → // Adverbialpartizip: // Zarf-fiil:', 'Gledajući utakmicu, jeo je pitu.|Gledajući utakmicu jeo je pitu.'),
      C('synonym_selection', 'opovrgnuti = ?', ['pobiti', 'potvrditi', 'ponoviti'], 0, { i: I2.syn }),
      C('listen_select', 'What is announced? // Was wird angekündigt? // Ne duyuruluyor?', ['half-price tickets for students at the next game // halbe Preise für Studenten beim nächsten Spiel // bir sonraki maçta öğrencilere yarı fiyatına bilet', 'a new coach // ein neuer Trainer // yeni antrenör', 'a cancelled game // ein abgesagtes Spiel // iptal edilen maç'], 0, { i: LISTEN, a: 'Ovo je izmišljena obavijest. Na sljedećoj domaćoj utakmici studenti i učenici uz indeks ili đačku knjižicu plaćaju pola cijene ulaznice. Dođite i podržite svoj tim!' }),
      W('summarization', SUMM + ' (50–70 words / Wörter / kelime)', 50, 70, 'U izmišljenom eseju autor piše da fudbal daje osjećaj pripadnosti koji se prenosi s koljena na koljeno. Rivalstvo može biti zabavno i povezivati komšije, ali kad se klupska pripadnost pomiješa s nacionalnom ili političkom, sport postaje sredstvo podjele. Zaključuje djedovim savjetom: navijaj srcem, ali misli glavom.', ck2('task', 'len'), { rubric: ['task', 'clarity', 'grammar'] }),
    ],
  },
};
