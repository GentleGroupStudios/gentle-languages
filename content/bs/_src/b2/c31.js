// B2 c31 Globalizacija – Globalisation (EU facts hedged and listed for review)
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Globalisation: global market, supply chains, multinationals, free trade. // Globalisierung: Weltmarkt, Lieferketten, Multis, Freihandel. // Küreselleşme: küresel pazar, tedarik zincirleri, çok uluslu şirketler, serbest ticaret.',
    r: 'integracija brend uvozni carina dijaspora nejednakost lanac-snabdijevanja',
    v: [
      n('globalizacija', 'f', null, 'globalisation // die Globalisierung // küreselleşme'),
      n('globalno tržište', 'n', null, 'global market // der Weltmarkt // küresel pazar'),
      n('multinacionalna kompanija', 'f', 'multinacionalne kompanije', 'multinational company // der multinationale Konzern // çok uluslu şirket'),
      n('slobodna trgovina', 'f', null, 'free trade // der Freihandel // serbest ticaret'),
      n('strana investicija', 'f', 'strane investicije', 'foreign investment // die Auslandsinvestition // yabancı yatırım'),
      n('međuzavisnost', 'f', null, 'interdependence // die gegenseitige Abhängigkeit // karşılıklı bağımlılık'),
      n('migracija', 'f', 'migracije', 'migration // die Migration // göç'),
      v('konkurentan', 'adjective', 'competitive // wettbewerbsfähig // rekabetçi', { f: { f: 'konkurentna', n: 'konkurentno' } }),
    ],
    s: [
      s('Pandemija je pokazala koliko su lanci snabdijevanja osjetljivi.', 'The pandemic showed how fragile supply chains are. // Die Pandemie hat gezeigt, wie anfällig Lieferketten sind. // Pandemi tedarik zincirlerinin ne kadar kırılgan olduğunu gösterdi.', 'lanci snabdijevanja'),
      s('Mala domaća preduzeća teško su konkurentna na globalnom tržištu.', 'Small local companies find it hard to be competitive on the global market. // Kleine einheimische Firmen sind auf dem Weltmarkt kaum wettbewerbsfähig. // Küçük yerli işletmelerin küresel pazarda rekabet etmesi zor.', 'konkurentna'),
      s('Globalizacija je stvorila međuzavisnost koju je teško poništiti.', 'Globalisation has created an interdependence that is hard to undo. // Die Globalisierung hat eine schwer rückgängig zu machende Abhängigkeit geschaffen. // Küreselleşme geri alınması zor bir karşılıklı bağımlılık yarattı.', 'međuzavisnost'),
    ],
    xa: 'o0 t1 d2',
    x: [
      M('definition_matching', [['lanac snabdijevanja', 'put robe od sirovine do kupca'], ['strana investicija', 'ulaganje kapitala iz druge zemlje'], ['međuzavisnost', 'kad zemlje ovise jedna o drugoj'], ['slobodna trgovina', 'trgovina bez carina i ograničenja']], { i: I2.def }),
      K('word_categorization', [['economy // Wirtschaft // ekonomi', ['slobodna trgovina', 'strana investicija', 'lanac snabdijevanja']], ['people // Menschen // insanlar', ['migracija', 'dijaspora']]]),
      C('vocabulary_in_context', 'Firma mora sniziti troškove da bi ostala ___.', ['konkurentna', 'multinacionalna', 'globalna'], 0),
      C('antonym_selection', 'globalno ↔ ?', ['lokalno', 'međunarodno', 'svjetsko'], 0, { i: I2.ant }),
    ],
  },
  2: {
    i: 'Read an informative text about BiH’s path towards the EU. // Lies einen Infotext über den EU-Weg von BiH. // BiH’nin AB yolu hakkında bilgilendirici bir metin okuyun.',
    r: 'kandidat reforma uslov',
    v: [
      n('Evropska unija', 'f', null, 'European Union // die Europäische Union // Avrupa Birliği', { n: 'Abbr. EU. // Abk. EU. // Kısaltma: EU.' }),
      n('status kandidata', 'm', null, 'candidate status // der Kandidatenstatus // aday statüsü'),
      n('pristupni pregovori', 'm', null, 'accession negotiations // die Beitrittsverhandlungen // katılım müzakereleri', { n: 'Plural. // Plural. // Çoğul.' }),
      n('punopravno članstvo', 'n', null, 'full membership // die Vollmitgliedschaft // tam üyelik'),
      vb('ispuniti', 'ispunim,ispune,ispunio', 'to fulfil|to meet (conditions) // erfüllen // yerine getirmek', { id: 'ispuniti-b2' }),
    ],
    rd: rd2('Put prema Evropskoj uniji', 'article',
      'Bosna i Hercegovina već dugo ima cilj da postane članica Evropske unije. Taj put je, kao i kod drugih zemalja regiona, dug i sastoji se od više koraka.\n\nBiH je 2008. godine potpisala Sporazum o stabilizaciji i pridruživanju s EU, a on je stupio na snagu 2015. godine. Zahtjev za članstvo podnesen je 2016. godine. Status kandidata Bosna i Hercegovina je dobila u decembru 2022. godine, a 2024. godine Evropsko vijeće odlučilo je da se otvore pristupni pregovori, uz uslov da se ispune određeni koraci.\n\nPristupni pregovori obično traju godinama. Zemlja kandidat mora uskladiti svoje zakone s pravom EU u mnogim oblastima – od zaštite okoliša i sigurnosti hrane do pravosuđa i javne uprave. Mnoge od tih reformi skupe su i zahtjevne, ali njihovi zagovornici ističu da bi donijele korist građanima čak i bez članstva.\n\nU javnosti postoje različita mišljenja. Jedni vide članstvo kao priliku za veća ulaganja, slobodno kretanje i političku stabilnost. Drugi upozoravaju da bi se mala ekonomija teško nosila s konkurencijom ili da proces predugo traje pa ljudi gube strpljenje. O tome kada bi BiH mogla postati punopravna članica, teško je davati prognoze.',
      [['sporazum o stabilizaciji i pridruživanju', 'Stabilisation and Association Agreement // das Stabilisierungs- und Assoziierungsabkommen // İstikrar ve Ortaklık Anlaşması'], ['stupiti na snagu', 'to enter into force // in Kraft treten // yürürlüğe girmek'], ['pravosuđe', 'judiciary // die Justiz // yargı'], ['javna uprava', 'public administration // die öffentliche Verwaltung // kamu yönetimi'], ['nositi se s', 'to cope with // zurechtkommen mit // başa çıkmak']],
      [
        qi('Kakav je ton teksta?', ['informativan i uravnotežen', 'oduševljeno za EU', 'izrazito protiv EU'], 0),
        qs('Kada je BiH dobila status kandidata, prema tekstu?', ['u decembru 2022.', '2008. godine', '2016. godine'], 0),
        qm('Šta zemlja kandidat mora uraditi tokom pregovora?', ['uskladiti zakone s pravom EU', 'promijeniti valutu odmah', 'zatvoriti granice'], 0),
        qt('Tekst tačno navodi godinu kada će BiH ući u EU.', 1),
        qv('„Punopravna članica“ znači …', ['članica sa svim pravima i obavezama', 'kandidat', 'posmatrač bez prava glasa'], 0),
      ]),
    x: [
      O('sentence_ordering', 'Order the steps as given in the text. // Ordne die Schritte. // Adımları sıralayın.', 'Potpisivanje Sporazuma o stabilizaciji i pridruživanju || Stupanje sporazuma na snagu || Podnošenje zahtjeva za članstvo || Dobijanje statusa kandidata || Odluka o otvaranju pregovora'),
      K('word_categorization', [['arguments for // Argumente dafür // lehine argümanlar', ['veća ulaganja', 'slobodno kretanje']], ['concerns // Bedenken // endişeler', ['jaka konkurencija', 'proces predugo traje']]]),
      C('main_idea', 'Why do supporters say reforms are useful even without membership? // Warum seien Reformen auch ohne Mitgliedschaft nützlich? // Destekçiler reformların üyelik olmadan da neden yararlı olduğunu söylüyor?', ['they would benefit citizens anyway // sie nützen den Bürgern ohnehin // vatandaşlara zaten yarar sağlarlar', 'they are cheap // sie sind billig // ucuzlar', 'they are required by NATO // die NATO verlangt sie // NATO istiyor'], 0),
    ],
  },
  3: {
    i: 'Abstract argument: nominal style (proces integracije, jačanje institucija). // Abstrakte Argumentation: Nominalstil. // Soyut tartışma: isim üslubu.',
    r: 'provodjenje',
    v: [
      n('jačanje', 'n', null, 'strengthening // die Stärkung // güçlendirme'),
      n('usklađenost', 'f', null, 'alignment|compliance // die Übereinstimmung|Angleichung // uyum'),
      n('otvaranje', 'n', null, 'opening // die Öffnung|Eröffnung // açılma|açılış', { id: 'otvaranje-b2' }),
    ],
    s: [
      s('Provođenje reformi zahtijeva jačanje institucija i političku volju.', 'Implementing reforms requires strengthening institutions and political will. // Die Umsetzung von Reformen erfordert die Stärkung der Institutionen und politischen Willen. // Reformların uygulanması kurumların güçlendirilmesini ve siyasi irade gerektirir.', 'Provođenje', { reg: 'formal' }),
      s('Otvaranje tržišta donosi i prilike i rizike za domaću proizvodnju.', 'Opening the market brings both opportunities and risks for domestic production. // Die Öffnung des Marktes bringt Chancen und Risiken für die heimische Produktion. // Pazarın açılması yerli üretim için hem fırsatlar hem riskler getirir.', 'Otvaranje', { reg: 'formal' }),
    ],
    g: gn('bs-g-nominal-style', 'Abstract argument often packs actions into nouns: Država treba ojačati institucije → Jačanje institucija je prioritet. Typical patterns: noun + genitive chain (proces usklađivanja zakonodavstva), prepositions with nouns instead of clauses (nakon otvaranja pregovora = nakon što su otvoreni pregovori; radi povećanja konkurentnosti = da bi se povećala konkurentnost). Use it to sound precise and formal, but avoid chains of more than three nouns – split them up for readability. // Abstrakte Argumentation verdichtet Handlungen in Substantive; Genitivketten; Präpositionalgruppen statt Nebensätze; Ketten kurz halten. // Soyut tartışma eylemleri isimlere sıkıştırır; tamlama zincirleri; yan cümle yerine edat grupları; zincirleri kısa tutun.',
      [['Nakon otvaranja pregovora slijedi dugotrajan proces usklađivanja zakonodavstva.', 'After the opening of negotiations comes a long process of aligning legislation. // Nach der Eröffnung der Verhandlungen folgt ein langer Prozess der Rechtsangleichung. // Müzakerelerin açılmasının ardından uzun bir mevzuat uyumu süreci gelir.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Nominal style: “Nakon što su otvoreni pregovori, …” → Nakon … pregovora, … // Nominalstil: // İsim üslubu:', 'Nakon otvaranja pregovora, …|Nakon otvaranja pregovora'),
      I('sentence_transformation', 'Verbal style (clearer): “Radi povećanja konkurentnosti uvedene su olakšice.” → Uvedene su olakšice da bi se … // Verbalstil: // Fiil üslubu:', 'Uvedene su olakšice da bi se povećala konkurentnost.'),
      Z('affix_exercise', 'uskladiti → usklađen ___ (stanje) :: ost,je,ica', ['ost'], 'aligned → alignment // angeglichen → Angleichung // uyumlu → uyum'),
      C('correct_sentence_selection', 'Which sentence is in a clear but formal nominal style? // Welcher Satz ist klar und formell? // Hangisi açık ama resmî bir isim üslubunda?', ['Jačanje institucija preduslov je za provođenje reformi.', 'Proces jačanja provođenja usklađivanja reformi institucija je bitan.', 'Treba nešto uraditi s institucijama, valjda.'], 0),
    ],
  },
  4: {
    i: 'Listen to an (invented) expert panel on globalisation. // Hör ein (erfundenes) Expertenpanel. // (Uydurma) bir uzman panelini dinleyin.',
    r: 'it-sektor',
    v: [
      n('panel', 'm', 'paneli', 'panel discussion // die Podiumsdiskussion // panel'),
      n('panelista', 'm', 'panelisti', 'panellist // der Diskussionsteilnehmer // panelist', { n: 'Feminine: panelistica. // Weiblich: panelistica. // Dişil: panelistica.' }),
      n('jeftina radna snaga', 'f', null, 'cheap labour // billige Arbeitskräfte // ucuz işgücü'),
      n('dodana vrijednost', 'f', null, 'added value // der Mehrwert // katma değer'),
    ],
    s: [
      s('Ne možemo se vječno takmičiti samo jeftinom radnom snagom.', 'We can’t compete forever only with cheap labour. // Wir können nicht ewig nur mit billigen Arbeitskräften konkurrieren. // Sonsuza dek sadece ucuz işgücüyle rekabet edemeyiz.', 'jeftinom radnom snagom'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'On what do the two panellists agree? // Worin sind sich beide einig? // İki panelist neyde hemfikir?', ['the future lies in products and services with higher added value // die Zukunft liegt in Produkten mit höherem Mehrwert // gelecek katma değeri yüksek ürün ve hizmetlerde', 'globalisation should be stopped // Globalisierung sollte gestoppt werden // küreselleşme durdurulmalı', 'all factories should close // alle Fabriken sollten schließen // tüm fabrikalar kapanmalı'], 0, { i: LISTEN, a: 'Ovo je izmišljen panel. Voditelj: Da li je globalizacija za malu zemlju prilika ili prijetnja? Ekonomistica Šehić: Oboje. Strane investicije donose radna mjesta, ali često samo za proizvodnju s malom dodanom vrijednošću. Ne možemo se vječno takmičiti samo jeftinom radnom snagom. Poduzetnik Marić: Slažem se, mada bih bio optimističniji. Pogledajte IT sektor – mali timi rade za klijente iz cijelog svijeta. Uprkos svim problemima, to pokazuje da znanje može biti naš izvozni proizvod. Ekonomistica Šehić: Tačno – ali za to nam trebaju bolje obrazovanje i manje birokratije.' }),
      C('speaker_intention', 'Why does Mr Marić mention the IT sector? // Warum erwähnt Herr Marić den IT-Sektor? // Bay Marić neden BT sektöründen söz ediyor?', ['as an example that knowledge can be exported // als Beispiel, dass Wissen exportiert werden kann // bilginin ihraç edilebileceğine örnek olarak', 'to complain about it // um sich zu beschweren // şikâyet etmek için', 'to advertise his company // um für seine Firma zu werben // şirketinin reklamını yapmak için'], 0, { a: 'Uprkos svim problemima, to pokazuje da znanje može biti naš izvozni proizvod.' }),
      C('listen_select', 'What does the economist say is needed? // Was braucht es laut der Ökonomin? // Ekonomiste göre ne gerekli?', ['better education and less bureaucracy // bessere Bildung und weniger Bürokratie // daha iyi eğitim ve daha az bürokrasi', 'higher taxes // höhere Steuern // daha yüksek vergiler', 'more factories // mehr Fabriken // daha çok fabrika'], 0, { a: 'Tačno – ali za to nam trebaju bolje obrazovanje i manje birokratije.' }),
      I('listen_type', I2.listen, 'Strane investicije donose radna mjesta, ali često s malom dodanom vrijednošću.', { a: 'Strane investicije donose radna mjesta, ali često s malom dodanom vrijednošću.' }),
    ],
  },
  5: {
    i: 'Local or global? Buying domestic products vs. imported ones. // Lokal oder global? // Yerel mi küresel mi?',
    v: [
      n('domaći proizvod', 'm', 'domaći proizvodi', 'local|domestic product // das einheimische Produkt // yerli ürün'),
      v('kupujmo domaće', 'phrase', 'buy local (slogan) // kauft heimisch // yerli malı alalım'),
      v('omjer cijene i kvalitete', 'phrase', 'value for money // das Preis-Leistungs-Verhältnis // fiyat-kalite oranı'),
    ],
    d: dl('Domaće ili strano? // Heimisch oder ausländisch? // Yerli mi yabancı mı?', 'Two flatmates, Asja and Nikola, shopping in a supermarket. // Zwei Mitbewohner im Supermarkt. // İki ev arkadaşı süpermarkette.', [
      ['Asja', 'Uzmi ovaj domaći sir, molim te. Kupujmo domaće – tako pomažemo našim proizvođačima.', 'Take this local cheese, please. Let’s buy local – that’s how we help our producers. // Nimm bitte diesen heimischen Käse. Kaufen wir heimisch – so helfen wir unseren Produzenten. // Şu yerli peyniri al lütfen. Yerli malı alalım – üreticilerimize böyle yardım ederiz.'],
      ['Nikola', 'Slažem se u principu, ali pogledaj cijenu. Uvozni je jeftiniji za trećinu.', 'I agree in principle, but look at the price. The imported one is a third cheaper. // Im Prinzip ja, aber schau auf den Preis. Der importierte ist ein Drittel billiger. // Prensipte katılıyorum ama fiyata bak. İthal olan üçte bir daha ucuz.'],
      ['Asja', 'Bez obzira na cijenu, domaći je svježiji i nije putovao hiljadu kilometara.', 'Regardless of the price, the local one is fresher and hasn’t travelled a thousand kilometres. // Unabhängig vom Preis ist der heimische frischer und ist nicht tausend Kilometer gereist. // Fiyatı ne olursa olsun yerli olan daha taze ve bin kilometre yol gelmedi.'],
      ['Nikola', 'Iako se slažem za svježinu, ne može svako plaćati više. Za mnoge je omjer cijene i kvalitete presudan.', 'Although I agree about freshness, not everyone can pay more. For many people value for money is decisive. // Auch wenn ich bei der Frische zustimme, nicht jeder kann mehr zahlen. Für viele entscheidet das Preis-Leistungs-Verhältnis. // Tazelik konusunda katılsam da herkes daha fazla ödeyemez. Birçokları için fiyat-kalite oranı belirleyici.'],
      ['Asja', 'Fer. Hajde ovako: sir i povrće domaće, a kafa – ionako ne raste kod nas.', 'Fair. Let’s do this: local cheese and vegetables, and coffee – it doesn’t grow here anyway. // Fair. Also: Käse und Gemüse heimisch, und Kaffee – der wächst bei uns sowieso nicht. // Haklısın. Şöyle yapalım: peynir ve sebze yerli, kahve ise – zaten bizde yetişmiyor.'],
      ['Nikola', 'Eto, globalizacija u jednoj korpi.', 'There you go – globalisation in one shopping basket. // Siehe da, Globalisierung in einem Einkaufskorb. // İşte, tek sepette küreselleşme.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What is Nikola’s main argument? // Was ist Nikolas Hauptargument? // Nikola’nın ana argümanı ne?', ['not everyone can afford to pay more // nicht jeder kann mehr zahlen // herkes daha fazla ödeyemez', 'local products are bad // heimische Produkte sind schlecht // yerli ürünler kötü', 'he doesn’t like cheese // er mag keinen Käse // peynir sevmiyor'], 0),
      C('dialogue_comprehension', 'How do they resolve the disagreement? // Wie lösen sie den Streit? // Anlaşmazlığı nasıl çözüyorlar?', ['a compromise: local where it makes sense // Kompromiss: heimisch, wo sinnvoll // uzlaşma: mantıklı olduğu yerde yerli', 'they buy nothing // sie kaufen nichts // hiçbir şey almıyorlar', 'Asja gives up // Asja gibt nach // Asja vazgeçiyor'], 0),
      R('roleplay', 'Discuss with a friend whether to buy local or cheaper imported goods (clothes, food or electronics). Use concessive clauses (iako, uprkos, bez obzira na). // Diskutiere: heimisch oder billiger importiert? // Yerli mi daha ucuz ithal mi tartışın.', [
        ['Prijatelj', 'Ja uvijek kupujem najjeftinije – nemam para za ideologiju.', 'I always buy the cheapest – I don’t have money for ideology. // Ich kaufe immer das Billigste – für Ideologie habe ich kein Geld. // Ben hep en ucuzunu alırım – ideolojiye param yok.'],
        ['Ti', '…', true],
        ['Prijatelj', 'Dobro, a gdje bi ti povukao granicu?', 'OK, and where would you draw the line? // Gut, und wo würdest du die Grenze ziehen? // Peki, sen çizgiyi nerede çekerdin?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  6: {
    i: 'Despite, regardless: uprkos, i pored, bez obzira na, iako, mada. // Trotz, ungeachtet. // Rağmen, bakılmaksızın.',
    r: 'uprkos bez-obzira-na iako mada makar ipak',
    v: [
      v('i pored', 'preposition', 'despite|in spite of // trotz // -e rağmen', { n: '+ genitive. // + Genitiv. // + -in hali.' }),
      v('unatoč', 'preposition', 'despite (more western/formal) // trotz // -e rağmen', { n: '+ dative; also heard in BiH, uprkos is more common. // + Dativ. // + yönelme hali.' }),
      v('pa ipak', 'phrase', 'and yet // und dennoch // yine de'),
    ],
    s: [
      s('I pored svih problema, broj mladih IT stručnjaka raste.', 'Despite all the problems, the number of young IT specialists is growing. // Trotz aller Probleme wächst die Zahl junger IT-Fachleute. // Tüm sorunlara rağmen genç BT uzmanlarının sayısı artıyor.', 'I pored'),
      s('Mnogi su otišli u inostranstvo, pa ipak se veza s domovinom nije prekinula.', 'Many left for abroad, and yet the bond with the homeland hasn’t been broken. // Viele sind ins Ausland gegangen, und dennoch ist die Bindung zur Heimat nicht abgerissen. // Birçoğu yurt dışına gitti, yine de vatanla bağ kopmadı.', 'pa ipak'),
    ],
    g: gn('bs-g-concessive-clauses', 'Concession with a noun: uprkos + dat. (uprkos krizi), i pored + gen. (i pored krize), bez obzira na + acc. (bez obzira na cijenu), unatoč + dat. (also used, more typical of Croatian). With a clause: iako / mada / premda + indicative (Iako je skuplje, kupujem domaće); makar (even if, colloquial): Makar bilo skuplje, … Contrast in the main clause: ipak, pa ipak, svejedno. Formal register prefers uprkos činjenici da … // Konzessiv: uprkos + Dat., i pored + Gen., bez obzira na + Akk.; iako/mada + Indikativ; ipak im Hauptsatz; formell uprkos činjenici da … // Taviz: uprkos + yönelme, i pored + -in hali, bez obzira na + belirtme; iako/mada + bildirme; ana cümlede ipak; resmî uprkos činjenici da …',
      [['Uprkos činjenici da je zemlja mala, njeni ljudi rade širom svijeta.', 'Despite the fact that the country is small, its people work all over the world. // Obwohl das Land klein ist, arbeiten seine Menschen weltweit. // Ülke küçük olmasına rağmen insanları dünyanın her yerinde çalışıyor.']]),
    xa: 'o0 t1',
    x: [
      Z('fill_blank', 'Uprkos ___ (kriza), firma je zaposlila nove ljude. :: krizi,krize,krizu', ['krizi'], 'Despite the crisis, the company hired new people. // Trotz der Krise stellte die Firma ein. // Krize rağmen şirket yeni insanlar işe aldı.'),
      C('case_selection', 'I pored ___ (velika konkurencija), naš proizvod se dobro prodaje.', ['velike konkurencije', 'velikoj konkurenciji', 'veliku konkurenciju'], 0),
      I('sentence_transformation', 'Join with iako: “Cijena je viša. Kupujem domaće.” // Verbinde mit iako. // iako ile birleştirin.', 'Iako je cijena viša, kupujem domaće.|Kupujem domaće iako je cijena viša.'),
      C('correct_sentence_selection', 'Which sentence is correct? // Welcher Satz ist korrekt? // Hangisi doğru?', ['Bez obzira na vrijeme, idemo.', 'Bez obzira na vremena, idemo.', 'Bez obzira vremenu, idemo.'], 0),
    ],
  },
  7: {
    i: 'Culture: Turkish and German influences on language and life in BiH. // Kultur: türkische und deutsche Einflüsse. // Kültür: Türk ve Alman etkileri.',
    r: 'turcizam germanizam gastarbajter',
    v: [
      n('Osmansko carstvo', 'n', null, 'Ottoman Empire // das Osmanische Reich // Osmanlı İmparatorluğu'),
      n('Austro-Ugarska', 'f', null, 'Austria-Hungary // Österreich-Ungarn // Avusturya-Macaristan'),
      n('kulturni sloj', 'm', 'kulturni slojevi', 'cultural layer // die kulturelle Schicht // kültürel katman'),
    ],
    c: 'Bosnia and Herzegovina has been shaped by several cultural layers long before today’s globalisation. During Ottoman rule (from the 15th century until 1878) many Turkish, Persian and Arabic words entered the language (turcizmi such as čaršija, ćuprija, avlija, sevdah, merak), along with architecture, food and customs. During Austro-Hungarian rule (1878–1918) German words (šraf, fajrunt, šlager, šnicla) and Central European architecture arrived, visible for example in Sarajevo’s city centre, where Ottoman and Austro-Hungarian buildings stand side by side. In the 20th century many people from BiH went to work in Germany, Austria and Switzerland as “gastarbajteri”, and the diaspora remains an important link. In recent decades, Turkish TV series and German-speaking countries have again become noticeable influences. (Dates and examples to be checked by a reviewer.) // BiH wurde von mehreren kulturellen Schichten geprägt. Während der osmanischen Herrschaft (vom 15. Jh. bis 1878) kamen viele türkische, persische und arabische Wörter in die Sprache (čaršija, ćuprija, avlija, sevdah, merak), dazu Architektur, Essen, Bräuche. Unter Österreich-Ungarn (1878–1918) kamen deutsche Wörter (šraf, fajrunt, šlager, šnicla) und mitteleuropäische Architektur – in Sarajevo stehen beide nebeneinander. Im 20. Jh. gingen viele als „Gastarbeiter“ nach Deutschland, Österreich, in die Schweiz; die Diaspora bleibt wichtig. (Noch zu prüfen.) // BiH bugünkü küreselleşmeden çok önce birkaç kültürel katmanla şekillendi. Osmanlı yönetimi döneminde (15. yüzyıldan 1878’e) dile birçok Türkçe, Farsça ve Arapça kelime girdi (čaršija, ćuprija, avlija, sevdah, merak), mimari, yemek ve gelenekler de geldi. Avusturya-Macaristan döneminde (1878–1918) Almanca kelimeler (šraf, fajrunt, šlager, šnicla) ve Orta Avrupa mimarisi geldi; Saraybosna merkezinde iki üslup yan yana durur. 20. yüzyılda birçok kişi “gastarbajter” olarak Almanya, Avusturya ve İsviçre’ye çalışmaya gitti; diaspora önemli bir bağ olmaya devam ediyor. (Tarihler ve örnekler gözden geçirilmelidir.)',
    s: [
      s('U centru Sarajeva osmanske i austrougarske zgrade stoje jedna pored druge.', 'In the centre of Sarajevo, Ottoman and Austro-Hungarian buildings stand side by side. // Im Zentrum Sarajevos stehen osmanische und österreichisch-ungarische Gebäude nebeneinander. // Saraybosna merkezinde Osmanlı ve Avusturya-Macaristan binaları yan yana durur.', 'austrougarske'),
      s('Svaki kulturni sloj ostavio je trag u jeziku.', 'Every cultural layer has left a trace in the language. // Jede kulturelle Schicht hat Spuren in der Sprache hinterlassen. // Her kültürel katman dilde iz bıraktı.', 'kulturni sloj'),
    ],
    xa: 'r0 t1',
    x: [
      K('word_categorization', [['from Turkish (and via Turkish) // aus dem Türkischen // Türkçeden', ['čaršija', 'ćuprija', 'avlija', 'sevdah']], ['from German // aus dem Deutschen // Almancadan', ['šraf', 'fajrunt', 'šnicla']]]),
      C('short_reading', 'Kada je, prema tekstu, trajala austrougarska uprava?', ['od 1878. do 1918.', 'od 15. stoljeća do 1878.', 'od 1918. do 1945.'], 0, { p: 'Nakon osmanske vladavine, Bosna i Hercegovina je od 1878. do 1918. bila pod upravom Austro-Ugarske.' }),
      P('answer_spoken_question', { q: 'Which foreign influences can you see in your own language or city? Give 3–4 examples and say how people feel about them. // Welche fremden Einflüsse siehst du in deiner Sprache/Stadt? // Kendi dilinizde ya da şehrinizde hangi yabancı etkileri görüyorsunuz?', m: 'U turskom jeziku ima mnogo riječi iz arapskog i perzijskog, ali i iz francuskog, kao „kuaför“ ili „asansör“. Danas ulazi mnogo engleskih riječi, posebno u poslovnom jeziku. Neki ljudi se zbog toga ljute i kažu da treba koristiti turske riječi, drugi misle da je to prirodno. U mom gradu, Istanbulu, vidi se i bizantski i osmanski sloj. Mislim da su ti slojevi bogatstvo, a ne problem.' }),
    ],
  },
  8: {
    i: 'Write a discursive essay on globalisation. // Schreib einen Erörterungsaufsatz. // Tartışmacı bir deneme yazın.',
    r: 'raznolikost identitet',
    v: [
      v('nije sporno da', 'phrase', 'it is undisputed that // es ist unbestritten, dass // … tartışmasızdır', { reg: 'formal' }),
      v('valja istaknuti', 'phrase', 'it should be emphasised // es ist hervorzuheben // vurgulamak gerekir', { reg: 'formal' }),
    ],
    s: [
      s('Nije sporno da je globalizacija donijela nove mogućnosti, ali valja istaknuti i njenu cijenu.', 'It is undisputed that globalisation has brought new opportunities, but its cost should also be emphasised. // Unbestritten hat die Globalisierung neue Chancen gebracht, hervorzuheben ist aber auch ihr Preis. // Küreselleşmenin yeni fırsatlar getirdiği tartışmasızdır, ama bedelini de vurgulamak gerekir.', 'Nije sporno', { reg: 'formal' }),
    ],
    xa: 't0',
    x: [
      W('essay', 'Discursive essay (220–260 words): “Globalisation threatens local identity – agree or disagree?” Introduction, arguments for and against with examples, at least two concessive constructions, some nominal style, a balanced conclusion with your own view. No invented statistics. // Erörterung (220–260 Wörter). // Tartışmacı deneme (220–260 kelime).', 220, 260,
        'Prijeti li globalizacija lokalnom identitetu?\n\nNije sporno da je globalizacija promijenila način na koji živimo, jedemo i komuniciramo. Pitanje je, međutim, da li ona briše ono što nas čini posebnima.\n\nS jedne strane, mnogi primjećuju da gradovi širom svijeta sve više liče jedni na druge: isti lanci brze hrane, iste trgovine, iste pjesme na radiju. Mladi gledaju iste serije i koriste iste aplikacije. Kritičari upozoravaju da se tako gube lokalni jezici, zanati i običaji, posebno u malim zajednicama koje ne mogu konkurirati velikim kompanijama.\n\nS druge strane, globalizacija lokalnoj kulturi daje i nove mogućnosti. Zahvaljujući internetu, mali proizvođači mogu prodavati tradicionalne proizvode kupcima na drugom kraju svijeta, a muzičari iz malih zemalja dolaze do publike o kojoj ranije nisu mogli ni sanjati. Uprkos strahu od „uniformnog svijeta“, interes za lokalno je, čini se, u nekim oblastima čak porastao.\n\nValja istaknuti i da kultura nikad nije bila zatvorena. Jezik i kuhinja Bosne i Hercegovine nastali su upravo kroz susrete različitih uticaja.\n\nZaključno, iako globalizacija nosi stvarne rizike za lokalni identitet, ne smatram da je ona sama po sebi prijetnja. Odlučujuće je kako se zajednice prema njoj odnose: da li svoju tradiciju samo čuvaju u muzeju ili je razvijaju i dijele sa svijetom.',
        ck2('both', 'Two concessive constructions and some nominal style. // Zwei Konzessivkonstruktionen, etwas Nominalstil. // İki taviz yapısı ve biraz isim üslubu.', 'facts', 'len'), { rubric: ['task', 'structure', 'coherence', 'grammar'] }),
      C('appropriate_response', 'Which sentence is the best thesis for a balanced essay? // Welche These passt für eine ausgewogene Erörterung? // Dengeli bir deneme için en iyi tez hangisi?', ['Globalizacija nosi i rizike i prilike, a ishod ovisi o nama.', 'Globalizacija je potpuno zlo.', 'Globalizacija je savršena.'], 0),
    ],
  },
  9: {
    i: 'Present a global issue in 2 minutes. // Ein globales Thema in 2 Minuten präsentieren. // Küresel bir konuyu 2 dakikada sunmak.',
    v: [
      v('kao što ćemo vidjeti', 'phrase', 'as we will see // wie wir sehen werden // göreceğimiz gibi'),
      v('za kraj', 'phrase', 'finally|to finish // zum Schluss // son olarak'),
    ],
    s: [
      s('Za kraj, postavit ću vam jedno pitanje za diskusiju.', 'To finish, I’ll ask you a question for discussion. // Zum Schluss stelle ich euch eine Frage zur Diskussion. // Son olarak size tartışma için bir soru soracağım.', 'Za kraj'),
    ],
    xa: 'r0 t0',
    x: [
      P('presentation', { q: 'Present a global issue in 2 minutes (e.g. fast fashion, global supply chains, migration of skilled workers, English as a global language): what it is, why it matters, two perspectives, effects on BiH or your country, a question for discussion. No invented statistics. // Präsentiere ein globales Thema (2 Minuten). // Küresel bir konuyu sunun (2 dakika).', m: 'Danas ću govoriti o takozvanoj „brzoj modi“. To je sistem u kojem se odjeća proizvodi vrlo brzo i jeftino, a kolekcije se mijenjaju svakih nekoliko sedmica. Zašto je to važno? Kao što ćemo vidjeti, brza moda utiče na okoliš, ali i na radnike u zemljama gdje se odjeća šije. Postoje dvije perspektive. Jedni kažu da brza moda omogućava i ljudima s manjim primanjima da se lijepo oblače. Drugi ističu da jeftina majica ima visoku cijenu – samo je ne plaćamo mi. Za Bosnu i Hercegovinu tema je zanimljiva jer u njoj postoje i tekstilne fabrike koje rade za strane brendove. Za kraj, pitanje za diskusiju: koliko ste majica kupili prošle godine – i koliko ih zaista nosite?' }, { rubric: ['task', 'structure', 'coherence', 'grammar'] }),
      C('appropriate_response', 'A listener says your topic is “too negative”. A balanced reply: // Ein Zuhörer findet das Thema „zu negativ“. // Bir dinleyici konunun “fazla olumsuz” olduğunu söylüyor.', ['Razumijem – zato sam pokušao prikazati obje strane, i prilike i rizike.', 'Niste ništa razumjeli.', 'Onda nemojte slušati.'], 0),
    ],
  },
  10: {
    i: 'Review: globalisation, EU path, nominal style, concessive clauses. // Wiederholung: Globalisierung, Nominalstil, Konzessivsätze. // Tekrar: küreselleşme, isim üslubu, taviz cümleleri.',
    r: '*', xm: 6,
    s: [
      s('Bez obzira na sve rizike, izolacija nije rješenje za malu zemlju.', 'Regardless of all the risks, isolation is no solution for a small country. // Ungeachtet aller Risiken ist Isolation keine Lösung für ein kleines Land. // Tüm risklere rağmen yalıtılmışlık küçük bir ülke için çözüm değil.', 'Bez obzira na sve rizike'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Put robe od fabrike do kupca zove se lanac ___.', ['snabdijevanja', 'integracije', 'migracije'], 0),
      I('sentence_transformation', 'Concessive: “Bilo je teško. Uspjeli smo.” → Iako … // Konzessiv: // Taviz:', 'Iako je bilo teško, uspjeli smo.'),
      C('synonym_selection', 'uprkos = ?', ['i pored', 'zbog', 'radi'], 0, { i: I2.syn }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Duyduğunuzu yazın.', 'Pristupni pregovori obično traju godinama.', { a: 'Pristupni pregovori obično traju godinama.' }),
      C('listen_select', 'What is the conference about? // Worum geht es bei der Konferenz? // Konferans ne hakkında?', ['the diaspora and investment at home // Diaspora und Investitionen in der Heimat // diaspora ve memlekette yatırım', 'football // Fußball // futbol', 'climate in the Arctic // Klima in der Arktis // Arktik’te iklim'], 0, { i: LISTEN, a: 'Ovo je izmišljena najava. Na konferenciji „Most“ razgovarat će se o tome kako ljudi iz dijaspore mogu ulagati u domovinu i prenositi znanje.' }),
    ],
  },
};
