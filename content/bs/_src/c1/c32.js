// C1 c32 Međunarodni odnosi – International relations: nominalisation, diplomatic language. Officials, statements and meetings are invented; real facts listed in REVIEW_NOTES.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Vocabulary of international relations: bilateral, accession, negotiations, sovereignty, embassy. // Wortschatz internationale Beziehungen. // Uluslararası ilişkiler kelimeleri.',
    r: 'saradnja susjedstvo saopcenje izjava dijaspora',
    v: [
      n('diplomatija', 'f', null, 'diplomacy // die Diplomatie // diplomasi'),
      n('ambasador', 'm', 'ambasadori', 'ambassador // der Botschafter // büyükelçi', { n: 'f. ambasadorica. // f. ambasadorica. // Kadın: ambasadorica.' }),
      n('ambasada', 'f', 'ambasade', 'embassy // die Botschaft // büyükelçilik'),
      v('bilateralni', 'adjective', 'bilateral // bilateral // ikili', { f: { f: 'bilateralna', n: 'bilateralno' } }),
      v('multilateralni', 'adjective', 'multilateral // multilateral // çok taraflı', { f: { f: 'multilateralna', n: 'multilateralno' } }),
      n('pregovori', 'm', null, 'negotiations (pl.) // die Verhandlungen // müzakereler', { n: 'Plural noun. // Plural. // Çoğul.' }),
      n('pristupanje', 'n', null, 'accession // der Beitritt // katılım', { n: 'pristupanje Evropskoj uniji (+ dat.). // + Dativ. // + yönelme hâli.' }),
      n('kandidatski status', 'm', null, 'candidate status // der Kandidatenstatus // aday statüsü'),
      n('suverenitet', 'm', null, 'sovereignty // die Souveränität // egemenlik'),
      n('teritorijalni integritet', 'm', null, 'territorial integrity // die territoriale Integrität // toprak bütünlüğü'),
      n('dobrosusjedski odnosi', 'm', null, 'good-neighbourly relations (pl.) // gutnachbarliche Beziehungen // iyi komşuluk ilişkileri', { n: 'Plural. // Plural. // Çoğul.' }),
    ],
    s: [
      s('Dvije zemlje potpisale su bilateralni sporazum o saradnji u oblasti obrazovanja.', 'The two countries signed a bilateral agreement on cooperation in education. // … ein bilaterales Abkommen … // İki ülke eğitim alanında işbirliğine dair ikili bir anlaşma imzaladı.', 'bilateralni sporazum'),
      s('Pristupanje Evropskoj uniji zahtijeva dugotrajne pregovore i reforme.', 'Accession to the European Union requires lengthy negotiations and reforms. // Der EU-Beitritt erfordert lange Verhandlungen. // Avrupa Birliği’ne katılım uzun müzakereler ve reformlar gerektirir.', 'Pristupanje Evropskoj uniji'),
    ],
    xa: 'o0 t1 d1',
    x: [
      M('definition_matching', [['bilateralni', 'koji se odnosi na dvije strane'], ['multilateralni', 'koji uključuje više država'], ['suverenitet', 'vrhovna i nezavisna vlast države'], ['pristupanje', 'postupak ulaska u organizaciju ili savez']], { i: I3.def }),
      C('vocabulary_in_context', 'Zemlja je dobila ___, ali pregovori o članstvu još nisu završeni.', ['kandidatski status', 'teritorijalni integritet', 'ambasadu'], 0),
      K('word_categorization', [['people & places // Personen & Orte // kişiler ve yerler', ['ambasador', 'ambasada', 'diplomatija']], ['processes // Prozesse // süreçler', ['pregovori', 'pristupanje']], ['principles // Prinzipien // ilkeler', ['suverenitet', 'teritorijalni integritet']]]),
      C('antonym_selection', 'bilateralni ↔ ?', ['multilateralni', 'dobrosusjedski', 'suvereni'], 0, { i: I3.ant }),
    ],
  },
  2: {
    i: 'Read an overview article: BiH and its neighbours. // Lies einen Überblick: BiH und ihre Nachbarn. // Genel bakış: BiH ve komşuları.',
    v: [
      n('regionalna saradnja', 'f', null, 'regional cooperation // die regionale Zusammenarbeit // bölgesel işbirliği'),
      v('otvorena pitanja', 'phrase', 'open (unresolved) issues // offene Fragen // çözülmemiş meseleler'),
    ],
    rd: rd2('Susjedi i otvorena pitanja', 'article',
      'Bosna i Hercegovina graniči s tri države: Hrvatskom, Srbijom i Crnom Gorom. Odnosi sa susjedima obilježeni su bliskim historijskim, ekonomskim i porodičnim vezama, ali i naslijeđem raspada Jugoslavije i rata devedesetih godina. Zbog toga se u analizama često ponavlja da su dobrosusjedski odnosi i regionalna saradnja istovremeno i nužnost i izazov.\n\nEkonomski, susjedne zemlje spadaju među najvažnije trgovinske partnere Bosne i Hercegovine. Ljudi svakodnevno prelaze granice zbog posla, studija, porodice ili kupovine, a jezici su toliko bliski da se sporazumijevanje uglavnom odvija bez prevodioca. Regionalne inicijative u oblasti trgovine, saobraćaja i energetike pokušavaju te veze institucionalno ojačati.\n\nIstovremeno postoje i otvorena pitanja: razgraničenje na pojedinim dionicama granice, imovinsko-pravna pitanja, pitanje nestalih osoba i različita tumačenja prošlosti. Ta pitanja povremeno izazivaju napetosti u javnosti i medijima, iako se o njima vode i stručni razgovori na diplomatskom nivou.\n\nEvropska perspektiva predstavlja zajednički okvir za cijelu regiju. Bosna i Hercegovina je zahtjev za članstvo u Evropskoj uniji podnijela 2016. godine, a kandidatski status dobila je u decembru 2022. godine. Hrvatska je već članica Unije, dok su Srbija i Crna Gora države kandidatkinje. Mnogi analitičari smatraju da bi rješavanje otvorenih pitanja u duhu dijaloga moglo olakšati evropski put cijele regije – ali da to zahtijeva političku volju na svim stranama.',
      [['nužnost', 'necessity // die Notwendigkeit // zorunluluk'], ['razgraničenje', 'demarcation // die Grenzziehung // sınır belirleme'], ['dionica', 'section (of a border, road) // der Abschnitt // kesim|bölüm'], ['imovinsko-pravni', 'property-law (adj.) // vermögensrechtlich // mülkiyet hukukuna ilişkin'], ['napetost', 'tension // die Spannung // gerilim']],
      [
        qi('Šta je glavna ideja teksta?', ['odnosi sa susjedima su bliski, ali opterećeni otvorenim pitanjima, a EU je zajednički okvir', 'BiH nema susjede', 'svi problemi u regiji su riješeni'], 0),
        qs('S kojim državama graniči BiH?', ['s Hrvatskom, Srbijom i Crnom Gorom', 's Austrijom i Mađarskom', 's Albanijom i Grčkom'], 0),
        qs('Kada je BiH dobila kandidatski status?', ['u decembru 2022.', '2016.', '1995.'], 0),
        qt('Prema tekstu, sporazumijevanje među susjedima obično zahtijeva prevodioca.', 1),
        qv('„Otvorena pitanja“ u tekstu su …', ['neriješeni sporovi', 'pitanja na ispitu', 'javne ankete'], 0),
      ]),
    x: [
      M('match_headings', [['1. pasus', 'granice i složenost odnosa'], ['2. pasus', 'ekonomske i ljudske veze'], ['3. pasus', 'otvorena pitanja'], ['4. pasus', 'evropska perspektiva']], { i: I3.head }),
      C('mc_comprehension', 'What do analysts say could help the region’s European path? // Was könnte helfen? // Ne yardımcı olabilir?', ['resolving open issues through dialogue, with political will // Lösung offener Fragen im Dialog // açık meseleleri diyalogla çözmek, siyasi iradeyle', 'closing borders // Grenzen schließen // sınırları kapatmak', 'ignoring the past entirely // Vergangenheit ignorieren // geçmişi tamamen yok saymak'], 0),
    ],
  },
  3: {
    i: 'Diplomatic language: softeners, formulas, euphemisms (konstruktivan razgovor, otvoren i iskren razgovor). // Diplomatische Sprache. // Diplomatik dil.',
    v: [
      v('otvoren i iskren razgovor', 'phrase', 'a frank and open discussion (often = disagreement) // ein offenes und ehrliches Gespräch // açık ve samimi görüşme'),
      v('izraziti zabrinutost', 'phrase', 'to express concern // Besorgnis äußern // endişesini dile getirmek', { reg: 'formal' }),
      v('pozdraviti odluku', 'phrase', 'to welcome a decision // eine Entscheidung begrüßen // kararı memnuniyetle karşılamak', { reg: 'formal' }),
    ],
    s: [
      s('Ministri su imali otvoren i iskren razgovor o pitanjima o kojima postoje različita gledišta.', 'The ministers had a frank and open discussion on issues where views differ. // … ein offenes und ehrliches Gespräch … // Bakanlar farklı görüşlerin olduğu konularda açık ve samimi bir görüşme yaptı.', 'otvoren i iskren razgovor'),
      s('Ambasada izražava zabrinutost zbog najnovijih izjava.', 'The embassy expresses concern over the latest statements. // Die Botschaft äußert Besorgnis … // Büyükelçilik son açıklamalardan dolayı endişesini dile getiriyor.', 'izražava zabrinutost'),
    ],
    g: gn('bs-g-diplomatic-language', 'Diplomatic language avoids direct confrontation through conventional formulas whose meaning insiders decode: konstruktivan razgovor (no agreement yet but contact continues), otvoren i iskren razgovor (serious disagreement), izraziti zabrinutost / duboku zabrinutost (criticism, graded), pozdraviti (approve), pozvati sve strane na suzdržanost (warn), uzeti u obzir / razmotriti (no commitment). Grammatical means: impersonal and passive constructions (Dogovoreno je …), conditional (bilo bi korisno), nominal style (nastavak dijaloga), first person plural of the institution. Intensity is signalled by adjectives: zabrinutost < ozbiljna < duboka zabrinutost. // Diplomatische Formeln: konstruktivan razgovor, otvoren i iskren razgovor (= Dissens), izraziti (duboku) zabrinutost (Kritik), pozdraviti, pozvati na suzdržanost; unpersönlich/Passiv, Konditional, Nominalstil; Abstufung durch Adjektive. // Diplomatik kalıplar: konstruktivan razgovor, otvoren i iskren razgovor (= anlaşmazlık), izraziti (duboku) zabrinutost (eleştiri), pozdraviti, pozvati na suzdržanost; öznesiz/edilgen, şart kipi, isim üslubu; sıfatlarla derecelendirme.',
      [['Pozivamo sve strane na suzdržanost i nastavak dijaloga.', 'We call on all parties to show restraint and continue the dialogue. // Wir rufen alle Seiten zur Zurückhaltung auf. // Tüm tarafları itidale ve diyaloğu sürdürmeye çağırıyoruz.']]),
    xa: 'o0 t1',
    x: [
      M('word_matching', [['konstruktivan razgovor', 'nema dogovora, ali kontakt se nastavlja'], ['otvoren i iskren razgovor', 'ozbiljno neslaganje'], ['izraziti duboku zabrinutost', 'oštra kritika'], ['pozvati na suzdržanost', 'upozoriti na eskalaciju']], { i: 'Decode the diplomatic formula. // Entschlüssle die Formel. // Diplomatik kalıbı çözün.' }),
      I('sentence_transformation', 'Diplomatic version: “Vaša odluka je loša i ljuti nas.” // Diplomatisch umformulieren. // Diplomatik biçimde.', 'Izražavamo zabrinutost zbog ove odluke.|Izražavamo ozbiljnu zabrinutost zbog ove odluke.|Sa zabrinutošću primamo ovu odluku.'),
      C('correct_sentence_selection', 'Which is the strongest criticism? // Welche Kritik ist am stärksten? // En sert eleştiri hangisi?', ['Izražavamo duboku zabrinutost.', 'Izražavamo zabrinutost.', 'Pratimo situaciju.'], 0),
      C('mc_comprehension', 'A statement says the talks were “konstruktivni”. What is most likely implied? // Was ist impliziert? // Muhtemelen ne ima ediliyor?', ['no breakthrough, but contact will continue // kein Durchbruch, Kontakt bleibt // atılım yok ama temas sürecek', 'full agreement was reached // volle Einigung // tam uzlaşı', 'talks broke down // abgebrochen // görüşmeler çöktü'], 0, { i: I3.imp }),
    ],
  },
  4: {
    i: 'Listen to an invented press conference after a bilateral meeting. // Hör eine erfundene Pressekonferenz. // Uydurma bir basın toplantısını dinleyin.',
    r: 'u-narednom-periodu',
    v: [
      v('memorandum o razumijevanju', 'phrase', 'memorandum of understanding // die Absichtserklärung // mutabakat zaptı'),
    ],
    s: [
      s('U narednom periodu radit ćemo na potpisivanju memoranduma o razumijevanju.', 'In the coming period we will work towards signing a memorandum of understanding. // In der kommenden Zeit … // Önümüzdeki dönemde mutabakat zaptının imzalanması üzerinde çalışacağız.', 'memoranduma o razumijevanju'),
    ],
    xa: 'd0 t0',
    x: [
      C('extended_listening', 'What was concretely agreed? // Was wurde konkret vereinbart? // Somut olarak ne kararlaştırıldı?', ['only to work towards a memorandum and form a working group // nur Arbeitsgruppe und Absicht // sadece bir mutabakat zaptı için çalışmak ve çalışma grubu kurmak', 'a full trade agreement // volles Abkommen // tam ticaret anlaşması', 'nothing at all was discussed // nichts // hiçbir şey konuşulmadı'], 0, { i: LISTEN, a: 'Ovo je izmišljena konferencija za medije izmišljenih ministara. – Danas smo imali konstruktivan razgovor o unapređenju saradnje u oblasti saobraćaja i energetike. Dogovoreno je formiranje zajedničke radne grupe, a u narednom periodu radit ćemo na potpisivanju memoranduma o razumijevanju. – Novinarka: Da li ste razgovarali i o graničnom prelazu koji je zatvoren već dvije godine? – Ministar: O tom pitanju imali smo otvoren i iskren razgovor. Obje strane su iznijele svoja gledišta i dogovorile se da se dijalog nastavi.' }),
      C('speaker_intention', 'What does the minister signal by “otvoren i iskren razgovor” about the border crossing? // Was signalisiert er? // Bakan ne işaret ediyor?', ['that there was disagreement and no solution yet // Dissens, noch keine Lösung // anlaşmazlık olduğunu ve henüz çözüm olmadığını', 'that the crossing will open tomorrow // Öffnung morgen // geçidin yarın açılacağını', 'that he did not understand the question // Frage nicht verstanden // soruyu anlamadığını'], 0, { a: 'O tom pitanju imali smo otvoren i iskren razgovor.' }),
      Z('listen_complete', 'Dogovoreno je ___ zajedničke radne grupe.', ['formiranje :: formiranje,formirati,formiran'], 'The formation of a joint working group was agreed. // Vereinbart wurde die Bildung … // Ortak çalışma grubunun kurulması kararlaştırıldı.', { a: 'Dogovoreno je formiranje zajedničke radne grupe.' }),
      I('listen_type', I3.listen, 'Obje strane su iznijele svoja gledišta.', { a: 'Obje strane su iznijele svoja gledišta.' }),
    ],
  },
  5: {
    i: 'Formal nominal chains: u cilju unapređenja saradnje, radi postizanja dogovora; when to unpack them. // Nominalketten. // İsim zincirleri.',
    r: 'unapredjenje',
    v: [
      v('u cilju', 'preposition', 'with the aim of (Bosnian: + gen.) // mit dem Ziel // … amacıyla', { reg: 'formal' }),
    ],
    s: [
      s('U cilju unapređenja saradnje dogovoreno je jačanje razmjene studenata.', 'With the aim of improving cooperation, it was agreed to strengthen student exchange. // Mit dem Ziel der Verbesserung … // İşbirliğini geliştirmek amacıyla öğrenci değişiminin güçlendirilmesi kararlaştırıldı.', 'U cilju unapređenja saradnje'),
      s('Radi postizanja dogovora o otvaranju prelaza potrebno je nastaviti razgovore.', 'To reach an agreement on opening the crossing, talks must continue. // Zur Erzielung einer Einigung … // Geçidin açılması konusunda uzlaşıya varmak için görüşmelerin sürmesi gerekiyor.', 'Radi postizanja dogovora'),
    ],
    g: gn('bs-g-nominalisation', 'Diplomatic and administrative texts build nominal chains: verbal noun + genitive + genitive (unapređenje saradnje u oblasti energetike; postizanje dogovora o otvaranju prelaza). Introducers: u cilju, radi, s ciljem, u svrhu, u vezi s, po pitanju (colloquial-administrative). Each step usually adds a genitive; more than three in a row becomes hard to read. Unpacking: turn the head noun into a verb and add a subject: U cilju unapređenja saradnje → Da bismo unaprijedili saradnju …; Došlo je do potpisivanja → Potpisan je. In press releases a mix is best: one nominal phrase for the frame, verbs for the actions. // Nominalketten mit Genitiven (unapređenje saradnje …); Einleitungen u cilju, radi, s ciljem; mehr als drei Genitive schwer lesbar; auflösen durch Verben (Da bismo unaprijedili …). // Genitif zincirli isim yapıları (unapređenje saradnje …); u cilju, radi, s ciljem; üçten fazla genitif okunmaz; fiile çevirerek çözün (Da bismo unaprijedili …).',
      [['Došlo je do potpisivanja sporazuma. → Sporazum je potpisan.', 'The signing of the agreement took place. → The agreement was signed. // Es kam zur Unterzeichnung → wurde unterzeichnet. // Anlaşmanın imzalanması gerçekleşti → Anlaşma imzalandı.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', '“Da bismo poboljšali saobraćajne veze, osnovat ćemo radnu grupu.” → U cilju …', 'U cilju poboljšanja saobraćajnih veza osnovat ćemo radnu grupu.|U cilju poboljšanja saobraćajnih veza bit će osnovana radna grupa.|U cilju poboljšanja saobraćajnih veza osnovat će se radna grupa.', { i: I3.nom }),
      I('sentence_transformation', '“Došlo je do potpisivanja memoranduma o saradnji.”', 'Potpisan je memorandum o saradnji.|Memorandum o saradnji je potpisan.|Potpisali smo memorandum o saradnji.', { i: I3.verb }),
      Z('affix_exercise', 'unaprijediti → unapređ___ (verbal noun)', ['enje :: enje,ivanje,ost'], 'unaprijediti → unapređenje. // Verbalsubstantiv. // Fiilden isim.', { i: I3.aff }),
      C('case_selection', 'U cilju ___ dijaloga, sastanci će se održavati redovno.', ['nastavka', 'nastavak', 'nastavku'], 0),
    ],
  },
  6: {
    i: 'A diplomatic meeting about a cultural cooperation programme (invented). // Ein diplomatisches Treffen (erfunden). // Diplomatik bir görüşme (uydurma).',
    r: 'uz-duzno-postovanje',
    v: [
      v('razmotriti prijedlog', 'phrase', 'to consider a proposal // einen Vorschlag prüfen // öneriyi değerlendirmek'),
    ],
    d: dl('Sastanak delegacija // Delegationstreffen // Heyetler toplantısı', 'Two invented delegations discuss an exchange programme. // Zwei erfundene Delegationen. // İki uydurma heyet.', [
      ['Ambasadorica', 'Zahvaljujem vam na prijemu. Naša vlada bi željela proširiti program razmjene na srednje škole.', 'Thank you for receiving us. Our government would like to extend the exchange programme to secondary schools. // Danke für den Empfang … Ausweitung auf Schulen. // Kabulünüz için teşekkür ederim. Hükümetimiz değişim programını liselere genişletmek istiyor.'],
      ['Pomoćnik ministra', 'Pozdravljamo tu ideju. Uz dužno poštovanje, moram napomenuti da su budžetska sredstva za ovu godinu već raspoređena.', 'We welcome the idea. With all due respect, I must point out that this year’s budget has already been allocated. // Wir begrüßen die Idee. Bei allem Respekt … Budget schon verteilt. // Fikri memnuniyetle karşılıyoruz. Tüm saygımla, bu yılın bütçesinin zaten dağıtıldığını belirtmeliyim.'],
      ['Ambasadorica', 'Razumijem. Da li bi bilo moguće da prva faza bude pilot-projekat, koji bi naša strana finansirala?', 'I understand. Would it be possible for the first phase to be a pilot project funded by our side? // Wäre ein von uns finanziertes Pilotprojekt möglich? // Anlıyorum. İlk aşamanın bizim tarafımızca finanse edilecek bir pilot proje olması mümkün mü?'],
      ['Pomoćnik ministra', 'To je konstruktivan prijedlog. Razmotrit ćemo ga s nadležnim ministarstvima i odgovoriti vam u narednom periodu.', 'That is a constructive proposal. We will consider it with the competent ministries and reply in the coming period. // Konstruktiver Vorschlag. Wir prüfen ihn … // Yapıcı bir öneri. Yetkili bakanlıklarla değerlendirip önümüzdeki dönemde size cevap vereceğiz.'],
      ['Ambasadorica', 'Hvala. Predlažem da naši timovi do kraja mjeseca razmijene nacrt.', 'Thank you. I suggest our teams exchange a draft by the end of the month. // Ich schlage vor, bis Monatsende einen Entwurf auszutauschen. // Teşekkürler. Ekiplerimizin ay sonuna kadar bir taslak paylaşmasını öneriyorum.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What is the obstacle? // Was ist das Hindernis? // Engel ne?', ['the budget for the year has been allocated // Budget schon verteilt // yılın bütçesi dağıtılmış', 'the schools refuse // Schulen lehnen ab // okullar reddediyor', 'the ambassador is leaving // Botschafterin reist ab // büyükelçi ayrılıyor'], 0),
      C('speaker_intention', 'How does the ambassador react to the obstacle? // Wie reagiert sie? // Büyükelçi engele nasıl tepki veriyor?', ['she proposes a pilot funded by her side and a concrete next step // Pilot + nächster Schritt // kendi tarafınca finanse edilen bir pilot ve somut bir sonraki adım öneriyor', 'she threatens // droht // tehdit ediyor', 'she gives up // gibt auf // vazgeçiyor'], 0),
      R('roleplay', 'You are a delegation head. Your counterpart rejects your proposal for a joint cultural festival “zbog organizacionih razloga”. Respond diplomatically, ask a clarifying question and offer an alternative. // Reagiere diplomatisch. // Diplomatik biçimde cevap verin.', [
        ['Sagovornik', 'Nažalost, iz organizacionih razloga ove godine to neće biti moguće.', 'Unfortunately, for organisational reasons that won’t be possible this year. // Aus organisatorischen Gründen nicht möglich. // Maalesef organizasyonel nedenlerle bu yıl mümkün olmayacak.'],
        ['Ti', '…', true],
        ['Sagovornik', 'Mogli bismo razmotriti manji format, ali tek na jesen.', 'We could consider a smaller format, but only in autumn. // Ein kleineres Format, aber erst im Herbst. // Daha küçük bir format düşünebiliriz ama ancak sonbaharda.'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Culture: BiH, Turkey and Germany – diaspora and ties. // Kultur: BiH, die Türkei und Deutschland. // Kültür: BiH, Türkiye ve Almanya.',
    r: 'gastarbajter',
    v: [
      n('iseljeništvo', 'n', null, 'emigration|émigré community // die Auswanderung|Diaspora // gurbet|göçmen topluluğu'),
    ],
    c: 'Germany and Turkey both have close ties with Bosnia and Herzegovina, partly through people. From the late 1960s many workers from Yugoslavia, including from BiH, went to Germany under labour recruitment arrangements (“gastarbajteri”), and during the war of the 1990s Germany received a large number of refugees from BiH; many later returned or moved on, while others stayed. Germany is also one of BiH’s most important trading partners. In Turkey, many citizens have family roots in Bosnia, linked to emigration during the late Ottoman period and the 20th century; Bosnian cultural associations exist in several Turkish cities, and Turkey has funded the restoration of Ottoman-era monuments in BiH. Both countries host Bosnian-speaking communities that maintain the language through associations, supplementary classes and media. (General statements without figures, for review.) // Deutschland und die Türkei sind eng mit BiH verbunden, auch über Menschen. Ab Ende der 1960er gingen viele Arbeiter aus Jugoslawien, auch aus BiH, im Rahmen von Anwerbeabkommen nach Deutschland („Gastarbeiter“); im Krieg der 1990er nahm Deutschland viele Flüchtlinge aus BiH auf, von denen viele zurückkehrten oder weiterzogen, andere blieben. Deutschland ist zudem ein wichtiger Handelspartner. In der Türkei haben viele Bürger familiäre Wurzeln in Bosnien, verbunden mit Auswanderung in spätosmanischer Zeit und im 20. Jahrhundert; es gibt bosnische Kulturvereine in mehreren Städten, und die Türkei hat die Restaurierung osmanischer Denkmäler in BiH finanziert. (Allgemein, ohne Zahlen; zur Prüfung.) // Almanya ve Türkiye, kısmen insanlar aracılığıyla BiH ile yakın bağlara sahiptir. 1960’ların sonundan itibaren Yugoslavya’dan, BiH dahil, birçok işçi işgücü anlaşmaları çerçevesinde Almanya’ya gitti (“gastarbajteri”); 1990’lardaki savaş sırasında Almanya BiH’den çok sayıda mülteci kabul etti; bunların çoğu sonra döndü ya da başka yere gitti, bir kısmı kaldı. Almanya BiH’nin en önemli ticaret ortaklarından biridir. Türkiye’de birçok vatandaşın Bosna’da aile kökleri vardır; bu, geç Osmanlı dönemi ve 20. yüzyıldaki göçlerle bağlantılıdır. Birçok Türk şehrinde Boşnak kültür dernekleri bulunur ve Türkiye BiH’deki Osmanlı dönemi anıtlarının restorasyonunu finanse etmiştir. (Rakamsız genel bilgiler; kontrol için.)',
    s: [
      s('Mnoge porodice imaju rođake i u Njemačkoj i u Turskoj, pa se ljeti okupljaju „kod kuće“.', 'Many families have relatives in both Germany and Turkey, so in summer they gather “back home”. // Viele Familien haben Verwandte in Deutschland und der Türkei … // Birçok ailenin hem Almanya’da hem Türkiye’de akrabası var, yazın “memlekette” toplanıyorlar.', 'okupljaju „kod kuće“'),
    ],
    xa: 't0 r0',
    x: [
      C('main_idea', 'What links BiH with both Germany and Turkey according to the text? // Was verbindet sie? // Metne göre BiH’yi iki ülkeye ne bağlıyor?', ['people – migration and diaspora communities – as well as economic and cultural ties // Menschen, Migration, Wirtschaft, Kultur // insanlar – göç ve diaspora toplulukları – ile ekonomik ve kültürel bağlar', 'a shared border // gemeinsame Grenze // ortak sınır', 'the same currency // gleiche Währung // aynı para birimi'], 0),
      C('specific_information', 'Since when did many workers go to Germany? // Seit wann? // Ne zamandan beri?', ['from the late 1960s // ab Ende der 1960er // 1960’ların sonundan itibaren', 'from 1918 // ab 1918 // 1918’den', 'only after 2010 // erst nach 2010 // sadece 2010’dan sonra'], 0),
      W('open_question', 'Mediation: explain to a Bosnian-speaking friend how a diaspora community is organised in your country (associations, classes, media) – 80–110 words. // Sprachmittlung: Diaspora in deinem Land. // Aracılık: ülkenizde diaspora.', 80, 110, 'U Njemačkoj, koliko znam, bosanska zajednica nije organizovana centralno, nego kroz mnogo manjih udruženja. U većim gradovima postoje kulturni centri i džematske zajednice, ali i nereligijska udruženja koja organizuju koncerte, folklor i književne večeri. Djeca mogu pohađati dopunsku nastavu na bosanskom jeziku, najčešće subotom. Mnogi prate medije iz BiH preko interneta, a postoje i lokalne stranice i grupe na društvenim mrežama. Mlađa generacija, čini mi se, sve češće govori njemački među sobom, pa udruženja pokušavaju jezik učiniti zanimljivim kroz radionice i sport.', ck3('bal', 'nuance', 'len'), { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  8: {
    i: 'Write a diplomatic statement (180–230 words) about an invented event. // Schreib eine diplomatische Erklärung. // Diplomatik bir açıklama yazın.',
    v: [
      v('s žaljenjem primiti k znanju', 'phrase', 'to take note with regret // mit Bedauern zur Kenntnis nehmen // üzüntüyle not etmek', { reg: 'formal' }),
      v('ostati posvećen', 'phrase', 'to remain committed // verpflichtet bleiben // bağlı kalmak', { reg: 'formal' }),
    ],
    s: [
      s('Ministarstvo s žaljenjem prima k znanju odluku o odgađanju sastanka.', 'The ministry takes note with regret of the decision to postpone the meeting. // … nimmt mit Bedauern zur Kenntnis … // Bakanlık toplantının ertelenmesi kararını üzüntüyle not ediyor.', 's žaljenjem prima k znanju'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write an official statement (180–230 words) of an invented ministry of foreign affairs reacting to an invented neighbouring state’s decision to close a border crossing temporarily. Use graded concern, a welcome of any positive element, a call for dialogue, nominal chains (in moderation) and a commitment formula. Do not refer to real states or events. // Offizielle Erklärung (180–230 Wörter). // Resmî açıklama (180–230 kelime).', 180, 230,
        'Saopćenje Ministarstva vanjskih poslova Republike Ilirije\n(Ovo je izmišljeno saopćenje izmišljenih država.)\n\nMinistarstvo vanjskih poslova s žaljenjem prima k znanju odluku Vlade Republike Panonije o privremenom zatvaranju graničnog prelaza Rijeka – Brod.\n\nIzražavamo ozbiljnu zabrinutost zbog posljedica koje ova odluka može imati na svakodnevni život građana s obje strane granice, posebno na radnike, učenike i porodice koje svakodnevno koriste ovaj prelaz. Odluka je donesena bez prethodnih konsultacija, što nije u skladu s duhom dobrosusjedskih odnosa.\n\nIstovremeno pozdravljamo najavu da će zatvaranje biti vremenski ograničeno i da će hitni slučajevi i dalje moći prelaziti granicu.\n\nU cilju pronalaženja zajedničkog rješenja, pozivamo nadležne organe Republike Panonije na hitan nastavak dijaloga na stručnom nivou. Naša strana je spremna da već naredne sedmice ugosti sastanak radne grupe.\n\nRepublika Ilirija ostaje posvećena unapređenju saradnje i rješavanju svih otvorenih pitanja mirnim putem, uz puno poštovanje suvereniteta i teritorijalnog integriteta obje države.',
        ck3('fic', 'reg', 'nom', 'len'), { rubric: ['task', 'structure', 'formality', 'vocabulary', 'grammar'] }),
    ],
  },
  9: {
    i: 'Give a press statement and handle questions. // Eine Pressestatement abgeben. // Basın açıklaması yapın.',
    v: [
      v('ne bih prejudicirao', 'phrase', 'I wouldn’t want to prejudge // ich möchte nicht vorgreifen // önceden yargıda bulunmak istemem', { reg: 'formal' }),
      v('u ovom trenutku', 'phrase', 'at this moment // zum jetzigen Zeitpunkt // şu an için'),
    ],
    s: [
      s('U ovom trenutku ne bih prejudicirao ishod pregovora.', 'At this moment I wouldn’t want to prejudge the outcome of the negotiations. // Zum jetzigen Zeitpunkt möchte ich nicht vorgreifen. // Şu an için müzakerelerin sonucunu önceden yargılamak istemem.', 'ne bih prejudicirao'),
    ],
    xa: 'r0',
    x: [
      R('interactive_conversation', 'You are an invented ministry spokesperson. Give a short statement on talks with a neighbouring state and answer journalists without revealing confidential details. // Sprecher/in: Statement und Fragen. // Sözcü olarak açıklama ve sorular.', [
        ['Novinar', 'Možete li nam reći da li je postignut dogovor?', 'Can you tell us whether an agreement was reached? // Gibt es eine Einigung? // Anlaşmaya varıldı mı söyleyebilir misiniz?'],
        ['Ti', '…', true],
        ['Novinarka', 'Da li je tačno da je druga strana postavila ultimatum?', 'Is it true that the other side issued an ultimatum? // Stimmt es, dass es ein Ultimatum gab? // Karşı tarafın ültimatom verdiği doğru mu?'],
        ['Ti', '…', true],
      ]),
      C('appropriate_response', 'Journalist: “Hoće li prelaz biti otvoren do ljeta?” Most diplomatic answer: // Diplomatischste Antwort? // En diplomatik cevap?', ['U ovom trenutku ne bih prejudicirao; radimo na tome da rješenje bude pronađeno što prije.', 'Sigurno, za dva dana.', 'Ne znam i ne zanima me.'], 0),
    ],
  },
  10: {
    i: 'Review: international relations – diplomatic language, nominalisation. // Wiederholung. // Tekrar.',
    r: '*', xm: 6,
    s: [
      s('U cilju nastavka dijaloga, delegacije će se ponovo sastati naredne sedmice.', 'With a view to continuing the dialogue, the delegations will meet again next week. // Zur Fortsetzung des Dialogs … // Diyaloğu sürdürmek amacıyla heyetler gelecek hafta yeniden bir araya gelecek.', 'U cilju nastavka dijaloga'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Sporazum između dvije države je ___.', ['bilateralni', 'multilateralni', 'suvereni'], 0),
      C('mc_comprehension', '“Imali smo otvoren i iskren razgovor.” – Likely meaning? // Wahrscheinliche Bedeutung? // Muhtemel anlamı?', ['there was disagreement // es gab Dissens // anlaşmazlık vardı', 'everyone agreed // alle einig // herkes hemfikirdi', 'the talks were cancelled // abgesagt // görüşme iptal edildi'], 0, { i: I3.imp }),
      I('sentence_transformation', '“Došlo je do potpisivanja sporazuma.”', 'Sporazum je potpisan.|Potpisan je sporazum.', { i: I3.verb }),
      Z('fill_blank', 'Ministarstvo ___ duboku zabrinutost zbog najnovijih događaja.', ['izražava :: izražava,pozdravlja,razmatra'], 'The ministry expresses deep concern … // Das Ministerium äußert tiefe Besorgnis … // Bakanlık derin endişesini dile getiriyor …'),
      C('reverse_translation', '“good-neighbourly relations”', ['dobrosusjedski odnosi', 'teritorijalni integritet', 'kandidatski status'], 0),
    ],
  },
};
