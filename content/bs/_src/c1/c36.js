// C1 c36 Film i društvo – Cinema and society: analytical language, symbol and metaphor. Critics and podcasts are invented; real film facts are listed in REVIEW_NOTES. No film dialogue is quoted.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Film-analysis vocabulary: shot types, editing, framing, protagonist, open ending. // Wortschatz Filmanalyse. // Film çözümleme kelimeleri.',
    r: 'reziser rezija montaza zaplet rasplet simbol metafora kriticar dokumentarac igrani-film otvoren-kraj',
    v: [
      n('krupni plan', 'm', 'krupni planovi', 'close-up // die Nahaufnahme // yakın çekim'),
      n('totala', 'f', 'totale', 'long shot|wide shot // die Totale // genel çekim'),
      n('kadriranje', 'n', null, 'framing // die Bildgestaltung|Kadrierung // kadraj'),
      n('protagonistkinja', 'f', 'protagonistkinje', 'protagonist (f.) // die Protagonistin // baş kahraman (kadın)', { n: 'm. protagonista. // m. protagonista. // Erkek: protagonista.' }),
      n('filmski jezik', 'm', null, 'film language // die Filmsprache // sinema dili'),
      n('naracija', 'f', null, 'narration // die Erzählweise|Narration // anlatım'),
      n('dugi kadar', 'm', 'dugi kadrovi', 'long take // die Plansequenz|lange Einstellung // uzun plan'),
      n('kontrapunkt', 'm', null, 'counterpoint // der Kontrapunkt // kontrpuan'),
      n('filmski festival', 'm', 'filmski festivali', 'film festival // das Filmfestival // film festivali'),
    ],
    s: [
      s('Režiserka koristi krupne planove kako bi gledalac ostao blizu protagonistkinje.', 'The director uses close-ups so that the viewer stays close to the protagonist. // Die Regisseurin nutzt Nahaufnahmen … // Yönetmen, izleyicinin baş kahramana yakın kalması için yakın çekimler kullanıyor.', 'krupne planove'),
      s('Film ima otvoren kraj, pa gledalac sam odlučuje šta se dalje desilo.', 'The film has an open ending, so the viewer decides what happened next. // Offenes Ende … // Filmin sonu açık, izleyici sonra ne olduğuna kendisi karar veriyor.', 'otvoren kraj'),
    ],
    xa: 'o0 t1 d0',
    x: [
      M('definition_matching', [['krupni plan', 'kadar u kojem se vidi lice ili detalj'], ['totala', 'širok kadar koji prikazuje cijeli prostor'], ['dugi kadar', 'scena snimljena bez reza'], ['otvoren kraj', 'završetak koji ne razrješava sve']], { i: I3.def }),
      K('word_categorization', [['camera // Kamera // kamera', ['krupni plan', 'totala', 'kadriranje', 'dugi kadar']], ['story // Erzählung // hikâye', ['zaplet', 'rasplet', 'otvoren kraj', 'naracija']]]),
      C('vocabulary_in_context', 'Vesela muzika preko tužnih slika djeluje kao ___.', ['kontrapunkt', 'totala', 'protagonista'], 0),
      C('antonym_selection', 'krupni plan ↔ ?', ['totala', 'montaža', 'rasplet'], 0, { i: I3.ant }),
    ],
  },
  2: {
    i: 'Read an essay: Bosnian cinema after the war. // Lies: Bosnisches Kino nach dem Krieg. // Savaş sonrası Bosna sineması.',
    v: [
      n('kinematografija', 'f', null, 'cinematography|national film industry // die Filmkunst|das Filmschaffen // sinema (bir ülkenin)'),
      v('suočiti se s prošlošću', 'phrase', 'to confront the past // sich der Vergangenheit stellen // geçmişle yüzleşmek'),
    ],
    rd: rd2('Kamera poslije rata', 'essay',
      'Bosanskohercegovačka kinematografija nakon rata devedesetih godina razvijala se u izuzetno teškim uslovima: s malo novca, uništenom infrastrukturom i bez stabilnog sistema finansiranja. Ipak, upravo u tom periodu nastali su filmovi koji su stekli međunarodnu pažnju i nagrade na najvažnijim festivalima.\n\nRat i njegove posljedice postali su, razumljivo, jedna od središnjih tema. Međutim, najzanimljiviji filmovi rijetko prikazuju sam rat spektakularno. Češće se bave onim što dolazi poslije: tišinom, traumom, porodicama koje pokušavaju živjeti dalje, ženama koje nose teret neizrečenog, apsurdom poslijeratne svakodnevice. Mnogi reditelji biraju intimnu perspektivu – jednu kuću, jednu porodicu, jedan grad – kroz koju se nazire šira slika društva.\n\nKarakteristična je i upotreba humora, čak i u najtežim temama. Crni humor i ironija omogućavaju distancu, ali i kritiku, naprimjer apsurdnih birokratskih i političkih okolnosti. Kritičari su često isticali da takav spoj tragičnog i komičnog odražava iskustvo samog društva.\n\nVažnu ulogu u razvoju imao je i Sarajevo Film Festival, pokrenut 1995. godine, koji je postao jedan od najznačajnijih festivala u regiji. Danas se mlađi autori sve više okreću i drugim temama – migraciji, klasnim razlikama, generacijskim sukobima, životu u dijaspori – ali pitanje kako ispričati prošlost ostaje prisutno i kada nije u prvom planu.',
      [['izuzetno', 'exceptionally // außergewöhnlich // son derece'], ['središnji', 'central // zentral // merkezî'], ['neizrečeno', 'the unspoken // das Unausgesprochene // söylenmemiş olan'], ['spoj', 'combination|fusion // die Verbindung // birleşim'], ['u prvom planu', 'in the foreground // im Vordergrund // ön planda']],
      [
        qi('Šta je glavna tema eseja?', ['teme i stil bosanskohercegovačkog filma nakon rata', 'tehnika snimanja akcionih filmova', 'historija holivudskog filma'], 0),
        qs('Kada je pokrenut Sarajevo Film Festival?', ['1995. godine', '1984. godine', '2010. godine'], 0),
        qm('Kako najzanimljiviji filmovi prikazuju rat?', ['rijetko spektakularno; češće se bave posljedicama i intimnim pričama', 'kao akcione spektakle', 'uopće ga ne spominju'], 0),
        qt('Prema tekstu, humor se izbjegava u filmovima o teškim temama.', 1),
        qv('„U prvom planu“ znači …', ['najvažnije, najistaknutije', 'na početku filma', 'u krupnom planu kamere'], 0),
      ]),
    x: [
      M('match_headings', [['1. pasus', 'teški uslovi i međunarodni uspjeh'], ['2. pasus', 'rat i ono što dolazi poslije'], ['3. pasus', 'humor i ironija'], ['4. pasus', 'festival i nove teme']], { i: I3.head }),
      C('long_reading', 'According to critics, what does the mix of tragic and comic reflect? // Was spiegelt die Mischung wider? // Trajik ve komik karışımı neyi yansıtır?', ['the experience of society itself // die Erfahrung der Gesellschaft // toplumun kendi deneyimini', 'low budgets // niedrige Budgets // düşük bütçeleri', 'Hollywood influence // Hollywood-Einfluss // Hollywood etkisini'], 0),
    ],
  },
  3: {
    i: 'Analytical language: describing what a film does (prikazuje, sugeriše, problematizuje), interpretation vs. description. // Analytische Sprache. // Çözümleyici dil.',
    r: 'sugerisati',
    v: [
      v('problematizovati', 'verb', 'to problematise|question // problematisieren // sorunsallaştırmak', { reg: 'formal' }),
    ],
    s: [
      s('Film ne osuđuje likove, nego problematizuje okolnosti u kojima žive.', 'The film does not condemn the characters but questions the circumstances in which they live. // Der Film verurteilt nicht, sondern problematisiert … // Film karakterleri yargılamıyor, yaşadıkları koşulları sorunsallaştırıyor.', 'problematizuje'),
      s('Završni kadar sugeriše da se ništa suštinski nije promijenilo.', 'The final shot suggests that nothing has fundamentally changed. // Die letzte Einstellung legt nahe … // Son kare, temelde hiçbir şeyin değişmediğini ima ediyor.', 'sugeriše'),
    ],
    g: gn('bs-g-narrative-perspective', 'Film and literary analysis distinguishes description from interpretation. Description: prikazuje, kamera prati, u kadru vidimo, scena počinje … (present tense for plot and form). Interpretation: sugeriše, ukazuje na, može se čitati kao, problematizuje, otvara pitanje, simbolizuje. Perspective: iz perspektive djeteta, subjektivna kamera, sveznajući pripovjedač, ograničena perspektiva. Hedge interpretations (Može se tumačiti kao …, Čini se da …) and support them with formal evidence (Krupni plan, tišina i spor ritam …). Avoid mere evaluation (dobar, dosadan) without argument. // Analyse: Beschreibung (prikazuje, kamera prati; Präsens) vs. Interpretation (sugeriše, može se čitati kao, problematizuje); Perspektive; Deutungen abschwächen und mit formalen Belegen stützen. // Çözümleme: betimleme (prikazuje, kamera prati; şimdiki zaman) ile yorum (sugeriše, može se čitati kao, problematizuje); bakış açıları; yorumları temkinle, biçimsel kanıtla destekleyin.',
      [['Priča je ispričana iz perspektive djeteta, što gledaocu uskraćuje potpunu sliku.', 'The story is told from a child’s perspective, which denies the viewer the full picture. // aus der Perspektive eines Kindes … // Hikâye bir çocuğun bakış açısından anlatılıyor, bu da izleyiciden tam resmi esirgiyor.']]),
    xa: 'o0 t1',
    x: [
      K('word_categorization', [['description // Beschreibung // betimleme', ['prikazuje', 'kamera prati', 'u kadru vidimo']], ['interpretation // Interpretation // yorum', ['sugeriše', 'može se čitati kao', 'simbolizuje']]]),
      I('sentence_transformation', 'Turn an evaluation into analysis: “Kraj je dosadan.” → (use “sugeriše” or “ostavlja”) // Bewertung → Analyse. // Değerlendirmeyi çözümlemeye çevirin.', 'Spori završni kadar sugeriše zastoj u životu likova.|Kraj ostavlja gledaoca bez razrješenja, što sugeriše da se ništa nije promijenilo.|Spor ritam kraja sugeriše da se ništa nije promijenilo.'),
      C('correct_sentence_selection', 'Which sentence is analysis supported by evidence? // Welcher Satz ist belegte Analyse? // Hangisi kanıtla desteklenen çözümleme?', ['Dugi kadrovi bez muzike pojačavaju osjećaj praznine.', 'Film je super i svima ga preporučujem.', 'Glumica je lijepa.'], 0),
      C('vocabulary_in_context', 'Kamera stalno ostaje u visini dječijih očiju – priča je ispričana iz ___ djeteta.', ['perspektive', 'totale', 'montaže'], 0),
    ],
  },
  4: {
    i: 'Listen to an invented film critics’ podcast. // Hör einen erfundenen Filmkritik-Podcast. // Uydurma bir film eleştirisi podcast’ini dinleyin.',
    v: [
      v('ne slažem se u potpunosti', 'phrase', 'I don’t fully agree // ich stimme nicht ganz zu // tam olarak katılmıyorum'),
      n('suzdržanost', 'f', null, 'restraint // die Zurückhaltung // ölçülülük|çekingenlik'),
    ],
    s: [
      s('Suzdržanost režije je njena najveća snaga – ništa nije naglašeno.', 'The restraint of the direction is its greatest strength – nothing is overemphasised. // Die Zurückhaltung der Regie … // Yönetimin ölçülülüğü en büyük gücü – hiçbir şey abartılmamış.', 'Suzdržanost'),
    ],
    xa: 'd0 t0',
    x: [
      C('extended_listening', 'Where do the two critics disagree? // Worin sind sie uneins? // İki eleştirmen nerede ayrışıyor?', ['on whether the music undermines the restraint // ob die Musik die Zurückhaltung untergräbt // müziğin ölçülülüğü bozup bozmadığında', 'on the actors’ names // Schauspielernamen // oyuncuların adlarında', 'on the length of the film // Filmlänge // filmin süresinde'], 0, { i: LISTEN, a: 'Ovo je izmišljen podcast o izmišljenom filmu. – Lejla: Meni je najjača strana filma suzdržanost. Kamera ne gura emocije, glumci gotovo ne plaču, a ipak osjetiš sve. – Haris: Slažem se za kameru, ali ne slažem se u potpunosti za cijeli film. U zadnjih dvadeset minuta muzika odjednom govori gledaocu šta da osjeća. To mi je razbilo efekat. – Lejla: Može se i tako čitati. Ja sam muziku shvatila kao kontrapunkt: kao da film konačno dozvoljava emociju koju su likovi cijelo vrijeme potiskivali. – Haris: Zanimljivo tumačenje. Možda film jednostavno ostavlja oba čitanja otvorenim.' }),
      C('speaker_intention', 'How does Lejla respond to Haris’s criticism? // Wie antwortet Lejla? // Lejla eleştiriye nasıl cevap veriyor?', ['she offers an alternative interpretation without dismissing him // alternative Deutung, ohne ihn abzutun // onu küçümsemeden alternatif bir yorum sunuyor', 'she insults him // beleidigt // hakaret ediyor', 'she changes the subject // Themenwechsel // konuyu değiştiriyor'], 0, { a: 'Može se i tako čitati. Ja sam muziku shvatila kao kontrapunkt.' }),
      M('listen_match', [['kamera', 'ne gura emocije'], ['muzika na kraju', 'po Harisu, govori šta osjećati'], ['Lejlino tumačenje', 'kontrapunkt potisnutoj emociji'], ['zaključak', 'oba čitanja ostaju otvorena']], { i: LISTEN, a: 'Kamera ne gura emocije. Po Harisu, muzika na kraju govori gledaocu šta da osjeća. Lejla je muziku shvatila kao kontrapunkt. Možda film ostavlja oba čitanja otvorenim.' }),
      I('listen_type', I3.listen, 'Možda film ostavlja oba čitanja otvorenim.', { a: 'Možda film ostavlja oba čitanja otvorenim.' }),
    ],
  },
  5: {
    i: 'Symbol and metaphor in film: recurring motifs, visual metaphors, how to argue an interpretation. // Symbol und Metapher im Film. // Filmde simge ve eğretileme.',
    v: [
      n('motiv koji se ponavlja', 'm', null, 'recurring motif // das wiederkehrende Motiv // tekrar eden motif'),
      n('vizuelna metafora', 'f', 'vizuelne metafore', 'visual metaphor // die visuelle Metapher // görsel eğretileme'),
    ],
    s: [
      s('Zatvorena vrata, motiv koji se ponavlja kroz cijeli film, mogu se čitati kao simbol neizrečenog.', 'The closed door, a motif recurring through the whole film, can be read as a symbol of the unspoken. // Die geschlossene Tür … als Symbol des Unausgesprochenen. // Filmin tamamında tekrar eden kapalı kapı motifi söylenmemiş olanın simgesi olarak okunabilir.', 'motiv koji se ponavlja'),
      s('Most koji se gradi u pozadini scene djeluje kao vizuelna metafora nade.', 'The bridge being built in the background acts as a visual metaphor of hope. // Die Brücke im Hintergrund … // Arka planda inşa edilen köprü umudun görsel eğretilemesi gibi işliyor.', 'vizuelna metafora'),
    ],
    g: gn('bs-g-stylistic-devices', 'Talking about symbols and metaphors: (1) name the element and its recurrence (motiv koji se ponavlja, u tri ključne scene); (2) propose a meaning with hedging (može se čitati kao, simbolizuje, priziva, asocira na); (3) support with form (kadriranje, svjetlo, zvuk, mjesto u strukturi filma); (4) acknowledge alternatives (Drugo moguće čitanje bilo bi …). Distinguish symbol (object standing for an idea: vrata – zatvorenost), metaphor (image transferred: grad kao zatvor), metonymy (part for whole: čizme za vojsku), and irony of situation. Use the instrumental for function: djeluje kao, služi kao. // Symbole/Metaphern: Element und Wiederkehr nennen, Bedeutung vorsichtig vorschlagen, formal belegen, Alternativen nennen; Symbol vs. Metapher vs. Metonymie; djeluje kao, služi kao. // Simge/eğretileme: öğeyi ve tekrarını adlandırın, anlamı temkinle önerin, biçimle destekleyin, alternatif okumaları kabul edin; simge, eğretileme, düzdeğişmece; djeluje kao, služi kao.',
      [['Drugo moguće čitanje bilo bi da vrata simbolizuju zaštitu, a ne zatvorenost.', 'Another possible reading would be that the door symbolises protection rather than closedness. // Eine andere Lesart … // Başka bir olası okuma, kapının kapalılığı değil korumayı simgelediği olurdu.']]),
    xa: 'o0 t1',
    x: [
      M('word_matching', [['simbol', 'predmet koji predstavlja ideju'], ['metafora', 'prenesena slika: grad kao zatvor'], ['metonimija', 'dio za cjelinu: čizme za vojsku'], ['motiv', 'element koji se ponavlja']], { i: 'Match term and example. // Begriff ↔ Beispiel. // Terim ↔ örnek.' }),
      I('sentence_transformation', 'Hedge the interpretation: “Kiša znači tugu.” // Deutung abschwächen. // Yorumu yumuşatın.', 'Kiša se može čitati kao simbol tuge.|Kiša bi se mogla čitati kao simbol tuge.|Čini se da kiša simbolizuje tugu.'),
      C('correct_sentence_selection', 'Which acknowledges an alternative reading? // Welcher Satz nennt eine alternative Lesart? // Hangisi alternatif okumayı kabul ediyor?', ['Drugo moguće čitanje bilo bi da kiša simbolizuje očišćenje.', 'Kiša sigurno znači samo tugu.', 'Kiša je mokra.'], 0),
      C('case_selection', 'Most u pozadini djeluje kao ___ nade.', ['vizuelna metafora', 'vizuelnu metaforu', 'vizuelnoj metafori'], 0),
    ],
  },
  6: {
    i: 'After a screening: an audience discussion (invented film). // Nach der Vorführung (erfundener Film). // Gösterimden sonra (uydurma film).',
    r: 'dirnuti',
    v: [
      v('ostaviti utisak', 'phrase', 'to leave an impression // einen Eindruck hinterlassen // etki bırakmak'),
    ],
    d: dl('Razgovor s publikom // Publikumsgespräch // Seyirciyle söyleşi', 'A moderator, an invented director and audience members. // Moderatorin, erfundene Regisseurin, Publikum. // Moderatör, uydurma yönetmen ve seyirciler.', [
      ['Moderator', 'Hvala vam što ste ostali. Imamo petnaest minuta za pitanja režiserki.', 'Thank you for staying. We have fifteen minutes for questions to the director. // Danke, dass Sie geblieben sind … // Kaldığınız için teşekkürler. Yönetmene sorular için on beş dakikamız var.'],
      ['Gledateljica', 'Film me je duboko dirnuo. Ali zašto nikad ne vidimo lice oca?', 'The film moved me deeply. But why do we never see the father’s face? // Warum sieht man das Gesicht des Vaters nie? // Film beni derinden etkiledi. Ama babanın yüzünü neden hiç görmüyoruz?'],
      ['Režiserka', 'Htjela sam da otac bude prisutan kao odsutnost. Za kćerku je on više sjećanje nego osoba. Ali ne želim vam nametati tumačenje – svako čitanje je legitimno.', 'I wanted the father to be present as an absence. For the daughter he is more a memory than a person. But I don’t want to impose an interpretation – every reading is legitimate. // anwesend als Abwesenheit … jede Lesart ist legitim. // Babanın bir yokluk olarak var olmasını istedim. Kız için o bir kişiden çok bir anı. Ama size yorum dayatmak istemem – her okuma meşrudur.'],
      ['Gledalac', 'Meni je kraj bio previše otvoren. Izašao sam s osjećajem da nešto fali.', 'For me the ending was too open. I left with the feeling that something was missing. // Das Ende war mir zu offen. // Bana göre son fazla açıktı. Bir şeyler eksik hissiyle çıktım.'],
      ['Režiserka', 'Razumijem. Možda je taj osjećaj i namjera – da gledalac ponese pitanje kući.', 'I understand. Perhaps that feeling is also the intention – that the viewer takes a question home. // Vielleicht ist das die Absicht … // Anlıyorum. Belki o his de amaçtır – izleyicinin eve bir soru götürmesi.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Why is the father’s face never shown? // Warum sieht man das Gesicht nie? // Babanın yüzü neden gösterilmiyor?', ['to present him as an absence, a memory // als Abwesenheit, Erinnerung // onu bir yokluk, bir anı olarak sunmak için', 'the actor refused // der Schauspieler lehnte ab // oyuncu reddetti', 'there was no budget // kein Budget // bütçe yoktu'], 0),
      C('speaker_intention', 'What does the director do with the critical comment? // Was macht die Regisseurin mit der Kritik? // Yönetmen eleştirel yorumla ne yapıyor?', ['acknowledges it and reframes it as possibly intended // anerkennen und umdeuten // kabul edip olası bir amaç olarak yeniden çerçeveliyor', 'rejects it angrily // wütend zurückweisen // öfkeyle reddediyor', 'ignores it // ignorieren // görmezden geliyor'], 0),
      C('dialogue_completion', 'Moderator, ending the Q&A politely: // Moderator beendet höflich: // Moderatör nazikçe kapatıyor:', ['Nažalost, vrijeme nam je isteklo. Hvala režiserki i vama na odličnim pitanjima.', 'Dosta je pitanja, idite.', 'Ne znam, možda još jedno, možda ne.'], 0),
    ],
  },
  7: {
    i: 'Culture: Jasmila Žbanić and Danis Tanović. // Kultur: Jasmila Žbanić und Danis Tanović. // Kültür: Jasmila Žbanić ve Danis Tanović.',
    v: [
      n('Zlatni medvjed', 'm', null, 'Golden Bear (Berlinale award) // der Goldene Bär // Altın Ayı'),
      n('nominacija', 'f', 'nominacije', 'nomination // die Nominierung // aday gösterilme'),
    ],
    c: 'Danis Tanović and Jasmila Žbanić are among the best-known directors from Bosnia and Herzegovina internationally. Tanović’s “Ničija zemlja” (No Man’s Land, 2001), a dark comedy set in the war, won the Academy Award for Best Foreign Language Film in 2002, as well as the award for best screenplay at Cannes in 2001; his later film “Epizoda u životu berača željeza” (2013) won the Grand Jury Prize (Silver Bear) at the Berlinale. Žbanić’s “Grbavica” (2006), about a mother and daughter in post-war Sarajevo, won the Golden Bear at the Berlinale in 2006, and her “Quo vadis, Aida?” (2020), about the events in Srebrenica in 1995, was nominated for the Academy Award for Best International Feature Film. Both directors’ work deals with the war and its aftermath, but in different styles. (Facts listed for review.) // Danis Tanović und Jasmila Žbanić gehören zu den international bekanntesten Regisseuren aus BiH. Tanovićs „Ničija zemlja“ (No Man’s Land, 2001), eine schwarze Kriegskomödie, gewann 2002 den Oscar für den besten fremdsprachigen Film sowie 2001 in Cannes den Drehbuchpreis; „Epizoda u životu berača željeza“ (2013) gewann den Großen Preis der Jury (Silberner Bär) der Berlinale. Žbanićs „Grbavica“ (2006) über Mutter und Tochter im Nachkriegs-Sarajevo gewann 2006 den Goldenen Bären, und „Quo vadis, Aida?“ (2020) über die Ereignisse in Srebrenica 1995 war für den Oscar als bester internationaler Film nominiert. (Zur Prüfung.) // Danis Tanović ve Jasmila Žbanić, BiH’nin uluslararası alanda en tanınmış yönetmenleri arasındadır. Tanović’in savaşta geçen kara komedisi “Ničija zemlja” (Kimsenin Toprağı, 2001), 2002’de En İyi Yabancı Dilde Film Oscar’ını ve 2001’de Cannes’da en iyi senaryo ödülünü kazandı; “Epizoda u životu berača željeza” (2013) Berlinale’de Jüri Büyük Ödülü’nü (Gümüş Ayı) aldı. Žbanić’in savaş sonrası Saraybosna’da bir anne ve kızını anlatan “Grbavica”sı (2006) 2006’da Berlinale’de Altın Ayı’yı kazandı; 1995 Srebrenitsa olaylarını anlatan “Quo vadis, Aida?” (2020) En İyi Uluslararası Film Oscar’ına aday gösterildi. (Kontrol için.)',
    s: [
      s('Film je osvojio nagradu, a nekoliko godina kasnije režiserka je dobila i nominaciju za Oscara.', 'The film won an award, and a few years later the director also received an Oscar nomination. // … auch eine Oscar-Nominierung. // Film ödül kazandı, birkaç yıl sonra yönetmen Oscar adaylığı da aldı.', 'nominaciju'),
    ],
    xa: 't0 r0',
    x: [
      M('word_matching', [['Ničija zemlja', 'Oscar 2002'], ['Grbavica', 'Zlatni medvjed 2006'], ['Epizoda u životu berača željeza', 'Srebrni medvjed 2013'], ['Quo vadis, Aida?', 'nominacija za Oscara']], { i: 'Match film and recognition. // Film ↔ Auszeichnung. // Film ↔ ödül.' }),
      C('main_idea', 'What do both directors’ works have in common according to the text? // Gemeinsamkeit? // Ortak nokta?', ['they deal with the war and its aftermath, in different styles // Krieg und Folgen, unterschiedliche Stile // savaşı ve sonrasını farklı üsluplarla ele alırlar', 'they are all comedies // alles Komödien // hepsi komedi', 'they were filmed abroad only // nur im Ausland // sadece yurt dışında çekildi'], 0),
      W('open_question', 'Can a film about real war events be both artistically free and historically responsible? Give a hedged, balanced view (80–110 words). // Künstlerische Freiheit vs. historische Verantwortung? // Sanatsal özgürlük ve tarihsel sorumluluk?', 80, 110, 'Čini mi se da je to moguće, ali zahtijeva veliku pažnju. Igrani film nije dokumentarac: smije izmisliti likove, sažeti vrijeme i birati perspektivu. Upravo tako može gledaocu približiti iskustvo koje brojke i izvještaji ne prenose. S druge strane, kada se radi o stvarnim zločinima i žrtvama, autor ima odgovornost da ne iskrivi utvrđene činjenice i da poštuje dostojanstvo preživjelih. Možda je dobar kriterij pitanje: da li bi se ljudi o kojima film govori u njemu prepoznali? Ako bi, umjetnička sloboda vjerovatno nije zloupotrijebljena.', ck3('bal', 'nuance', 'len'), { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  8: {
    i: 'Write a film essay (280–330 words). // Schreib einen Filmessay. // Film denemesi yazın.',
    v: [
      v('u ključnoj sceni', 'phrase', 'in the key scene // in der Schlüsselszene // kilit sahnede'),
      v('na formalnom planu', 'phrase', 'on the formal level // auf formaler Ebene // biçim düzleminde', { reg: 'formal' }),
    ],
    s: [
      s('Na formalnom planu film se oslanja na duge kadrove i prirodno svjetlo.', 'On the formal level the film relies on long takes and natural light. // Auf formaler Ebene … // Biçim düzleminde film uzun planlara ve doğal ışığa dayanıyor.', 'Na formalnom planu'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write a film essay (280–330 words) on a film you know or an invented one (mark it). Include: a thesis, description vs. interpretation, one recurring motif or symbol supported by form, one alternative reading, and a conclusion about what the film says about society. No long quotations from real films. // Filmessay (280–330 Wörter). // Film denemesi (280–330 kelime).', 280, 330,
        'Vrata koja se ne otvaraju\n(Analiza izmišljenog filma „Kuća na kraju ulice“.)\n\nIzmišljeni film „Kuća na kraju ulice“ priča je o majci i kćerki koje nakon rata žive u napola obnovljenoj kući. Moja teza je da film o traumi ne govori kroz dijalog, nego kroz prostor: kuća je, zapravo, glavni lik.\n\nNa formalnom planu film se oslanja na duge kadrove, prirodno svjetlo i gotovo potpuno odsustvo muzike. Kamera rijetko izlazi iz kuće, a kada izađe, kadrovi su široki i prazni, kao da vanjski svijet ne nudi utočište. Takav izbor stvara osjećaj zatvorenosti koji gledalac fizički osjeća.\n\nNajvažniji motiv koji se ponavlja jesu vrata sobe na spratu, koja majka uvijek drži zatvorena. Vidimo ih u tri ključne scene: na početku, kada kćerka pokušava ući; u sredini, kada majka stoji pred njima bez riječi; i na kraju, kada se vrata konačno odškrinu, ali kamera ne pokaže šta je iza njih. Vrata se mogu čitati kao simbol neizrečenog – prošlosti o kojoj majka ne može govoriti, a kćerka mora znati.\n\nDrugo moguće čitanje bilo bi da vrata ne simbolizuju tajnu, nego zaštitu: majka ne skriva prošlost od kćerke, nego kćerku od prošlosti. Završni kadar ostavlja oba tumačenja otvorenim, što je, čini mi se, i namjera filma.\n\nZaključno, film ne nudi odgovore, nego postavlja pitanje koje prevazilazi jednu porodicu: kako društvo koje je preživjelo rat odlučuje šta će otvoriti, a šta ostaviti zatvorenim. U tome je njegova snaga – i razlog zbog kojeg ga gledalac ponese kući.',
        ck3('fic', 'nuance', 'len'), { rubric: ['task', 'structure', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  9: {
    i: 'Present a film analysis (2–3 minutes). // Eine Filmanalyse präsentieren. // Film çözümlemesi sunun.',
    v: [
      v('obratiti pažnju na', 'phrase', 'to pay attention to // achten auf // dikkat etmek', { id: 'obratiti-paznju-na-c1' }),
      v('kao što ćete vidjeti', 'phrase', 'as you will see // wie Sie sehen werden // göreceğiniz gibi'),
    ],
    s: [
      s('Kao što ćete vidjeti u ovom isječku, kamera nikad ne pokazuje očevo lice.', 'As you will see in this clip, the camera never shows the father’s face. // Wie Sie in diesem Ausschnitt sehen werden … // Bu kesitte göreceğiniz gibi kamera babanın yüzünü hiç göstermiyor.', 'Kao što ćete vidjeti'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Present a film analysis (2–3 minutes) to a film club: introduce the film (real – facts you are sure of – or invented, marked), state a thesis, describe one scene and its form, interpret a symbol with hedging, mention an alternative reading, and end with a question to the audience. // Filmanalyse (2–3 Minuten). // Film çözümlemesi (2–3 dakika).', m: 'Dobro veče. Danas govorim o izmišljenom filmu „Kuća na kraju ulice“. Moja teza je da je glavni lik filma sama kuća. Obratite pažnju na prvu scenu: dug kadar, bez muzike, kamera stoji u hodniku dok kćerka pokušava otvoriti vrata. Ta vrata se ponavljaju kroz cijeli film i mogu se čitati kao simbol neizrečene prošlosti. Ipak, moguće je i drugo čitanje – da majka njima štiti kćerku. Kao što ćete vidjeti na kraju, film ne bira. Moje pitanje za vas: šta biste vi stavili iza tih vrata?' }, { rubric: ['task', 'structure', 'vocabulary', 'clarity'] }),
      C('appropriate_response', 'Audience: “Zar nije to samo slučajnost, a ne simbol?” Best reply: // Beste Antwort? // En iyi cevap?', ['Moguće je, ali vrata se pojavljuju u tri ključne scene, uvijek u istom kadru, što ukazuje na namjeru.', 'Ne, vi ne razumijete film.', 'Možda, nije važno.'], 0),
    ],
  },
  10: {
    i: 'Review: cinema and society – analytical language, symbol, metaphor. // Wiederholung. // Tekrar.',
    r: '*', xm: 6,
    s: [
      s('Završni kadar može se čitati kao vizuelna metafora nade.', 'The final shot can be read as a visual metaphor of hope. // Die letzte Einstellung … als visuelle Metapher der Hoffnung. // Son kare umudun görsel eğretilemesi olarak okunabilir.', 'može se čitati kao'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Kadar u kojem se vidi samo lice glumice zove se ___.', ['krupni plan', 'totala', 'kontrapunkt'], 0),
      C('correct_sentence_selection', 'Which is interpretation, not description? // Interpretation, nicht Beschreibung? // Betimleme değil, yorum hangisi?', ['Kiša u posljednjoj sceni sugeriše očišćenje.', 'U posljednjoj sceni pada kiša.', 'Film traje dva sata.'], 0),
      I('sentence_transformation', 'Hedge: “Vrata simbolizuju prošlost.” // Abschwächen. // Yumuşatın.', 'Vrata se mogu čitati kao simbol prošlosti.|Vrata bi se mogla čitati kao simbol prošlosti.|Čini se da vrata simbolizuju prošlost.'),
      Z('fill_blank', 'Most u pozadini djeluje ___ vizuelna metafora.', ['kao :: kao,poput,nego'], 'The bridge in the background acts as a visual metaphor. // … wirkt als … // … gibi işliyor.'),
      C('reverse_translation', '“open ending”', ['otvoren kraj', 'dugi kadar', 'filmski jezik'], 0),
    ],
  },
};
