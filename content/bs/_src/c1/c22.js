// C1 c22 Urbana kultura – Urban culture: colloquial style, slang, code-switching. People and texts are invented.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Urban-culture vocabulary: graffiti, mural, subculture, street art, gentrification, public space. // Wortschatz Stadtkultur. // Kent kültürü kelimeleri.',
    r: 'scena haustor klub raja jaran fora stih rima',
    v: [
      n('grafit', 'm', 'grafiti', 'graffiti (one piece) // das Graffiti // grafiti'),
      n('mural', 'm', 'murali', 'mural // das Wandbild // duvar resmi'),
      n('supkultura', 'f', 'supkulture', 'subculture // die Subkultur // altkültür'),
      n('ulična umjetnost', 'f', null, 'street art // die Straßenkunst // sokak sanatı'),
      n('gentrifikacija', 'f', null, 'gentrification // die Gentrifizierung // soylulaştırma'),
      n('javni prostor', 'm', null, 'public space // der öffentliche Raum // kamusal alan'),
      n('kvart', 'm', 'kvartovi', 'neighbourhood|quarter // das Viertel // mahalle|semt', { n: 'Also mahala (traditional). // Auch mahala. // mahala da denir.' }),
      n('andergraund', 'm', null, 'underground (scene) // der Underground // yeraltı (sanat)'),
      n('reper', 'm', 'reperi', 'rapper // der Rapper // rapçi', { n: 'f. reperka. // f. reperka. // Kadın: reperka.' }),
      n('izlazak', 'm', 'izlasci', 'night out // der Ausgang|das Ausgehen // gece dışarı çıkma'),
    ],
    s: [
      s('Stari zid u kvartu pretvoren je u mural koji slavi lokalne legende.', 'An old wall in the neighbourhood has been turned into a mural celebrating local legends. // Eine alte Mauer wurde zu einem Wandbild. // Mahalledeki eski bir duvar yerel efsaneleri kutlayan bir duvar resmine dönüştürüldü.', 'mural'),
      s('Gentrifikacija mijenja izgled starih kvartova, ali i to ko u njima može živjeti.', 'Gentrification changes the look of old neighbourhoods, but also who can afford to live in them. // Gentrifizierung verändert alte Viertel … // Soylulaştırma eski mahallelerin görünüşünü ama aynı zamanda orada kimin yaşayabileceğini de değiştiriyor.', 'Gentrifikacija'),
    ],
    xa: 'o0 t1 d1',
    x: [
      M('definition_matching', [['gentrifikacija', 'proces u kojem siromašniji kvart postaje skup i mijenja stanovnike'], ['supkultura', 'grupa s vlastitim stilom unutar šire kulture'], ['mural', 'velika slika na zidu'], ['javni prostor', 'prostor dostupan svim građanima']], { i: I3.def }),
      K('word_categorization', [['visual // visuell // görsel', ['grafit', 'mural', 'ulična umjetnost']], ['music & night // Musik & Nacht // müzik ve gece', ['reper', 'klub', 'izlazak', 'andergraund']], ['city & space // Stadt & Raum // şehir ve mekân', ['kvart', 'javni prostor', 'gentrifikacija']]]),
      C('vocabulary_in_context', 'Za mnoge mlade grafiti su način da se ___ prostor vrati građanima.', ['javni', 'privatni', 'zatvoreni'], 0),
      C('synonym_selection', 'kvart ≈ ?', ['naselje, mahala', 'grad', 'zgrada'], 0, { i: I3.syn }),
    ],
  },
  2: {
    i: 'Read an essay: the city as a text. // Lies einen Essay: die Stadt als Text. // Bir deneme okuyun: metin olarak şehir.',
    v: [
      n('palimpsest', 'm', null, 'palimpsest (layers written over each other) // das Palimpsest // palimpsest'),
      v('čitati grad', 'phrase', 'to read the city // die Stadt lesen // şehri okumak'),
    ],
    rd: rd2('Grad kao tekst', 'essay',
      'Ovo je izmišljen esej, napisan kao primjer.\n\nSvaki grad možemo čitati kao tekst. Nazivi ulica su njegovi naslovi, fasade su margine, a grafiti – bilješke koje neko piše bez dozvole. Ko zna čitati grad, vidi više od turističke razglednice.\n\nU Sarajevu, na primjer, na jednoj šetnji možete proći pored osmanske čaršije, austrougarskih fasada, socijalističkih nebodera i staklenih tržnih centara. Grad je palimpsest: svaka epoha napisala je svoj sloj preko prethodnog, ali nijedan nije potpuno izbrisan. Zbog toga se i nazivi ulica mijenjaju, a stariji stanovnici često koriste stare nazive – jer grad pamte po svom.\n\nGrafiti i murali su najnoviji sloj. Neki su obični potpisi („tagovi“), neki su politički komentari, neki umjetnička djela koja turisti fotografišu. Gradske vlasti ih ponekad brišu, a ponekad naručuju – pa se granica između vandalizma i umjetnosti stalno pomjera.\n\nČitati grad znači postavljati pitanja: ko ima pravo pisati po zidovima? Čija se historija vidi, a čija je prešućena? Ko može priuštiti stan u kvartu koji je odjednom postao „kul“? Možda je upravo to najvažnija lekcija urbane kulture: grad nije samo kulisa našeg života – on je razgovor koji vodimo jedni s drugima.',
      [['fasada', 'façade // die Fassade // cephe'], ['razglednica', 'postcard // die Postkarte // kartpostal'], ['izbrisati', 'to erase // löschen // silmek'], ['naručivati', 'to commission // in Auftrag geben // sipariş etmek'], ['kulisa', 'backdrop // die Kulisse // dekor']],
      [
        qi('Koja je centralna metafora eseja?', ['grad kao tekst koji se može čitati', 'grad kao mašina', 'grad kao šuma'], 0),
        qs('Koje slojeve Sarajeva navodi autor?', ['osmanski, austrougarski, socijalistički i savremeni', 'samo osmanski', 'rimski i grčki'], 0),
        qm('Zašto se granica između vandalizma i umjetnosti „pomjera“?', ['vlasti grafite nekad brišu, a nekad naručuju', 'zakoni se ne mijenjaju', 'turisti ne fotografišu grafite'], 0),
        qt('Prema autoru, stariji stanovnici uvijek koriste nove nazive ulica.', 1),
        qv('„Palimpsest“ u tekstu znači …', ['površina na kojoj se slojevi pišu jedan preko drugog', 'vrsta grafita', 'stari plan grada'], 0),
      ]),
    x: [
      M('match_headings', [['1. pasus', 'metafora grada kao teksta'], ['2. pasus', 'Sarajevo kao palimpsest'], ['3. pasus', 'grafiti kao najnoviji sloj'], ['4. pasus', 'pitanja koja grad postavlja']], { i: I3.head }),
      C('mc_comprehension', 'Which question about gentrification does the author ask? // Welche Frage zur Gentrifizierung? // Yazar soylulaştırmayla ilgili hangi soruyu soruyor?', ['Who can afford a flat in a neighbourhood that suddenly became “cool”? // Wer kann sich eine Wohnung leisten? // Birden “havalı” olan mahallede kim daire alabilir?', 'Who designs the façades? // Wer entwirft Fassaden? // Cepheleri kim tasarlıyor?', 'How many tourists come? // Wie viele Touristen? // Kaç turist geliyor?'], 0),
    ],
  },
  3: {
    i: 'Youth slang: recognising, interpreting and translating it into neutral language. // Jugendsprache. // Gençlik argosu.',
    v: [
      n('faca', 'f', 'face', 'big shot|cool person (slang) // coole/wichtige Person // havalı/önemli kişi (argo)', { reg: 'colloquial', id: 'faca-slang' }),
      v('kul', 'adjective', 'cool (slang) // cool // havalı', { reg: 'colloquial' }),
      n('smor', 'm', null, 'bore|drag (slang) // Langeweile|öde // sıkıcı şey (argo)', { reg: 'colloquial' }),
      n('lova', 'f', null, 'cash|dough (slang) // Kohle (Geld) // mangır (argo)', { reg: 'colloquial' }),
    ],
    s: [
      s('Kakav smor od predavanja, brate, haman sam zaspao.', 'What a drag of a lecture, man, I almost fell asleep. // Was für eine öde Vorlesung, Alter … // Ne sıkıcı dersti be kanka, neredeyse uyuyordum.', 'smor', { no: true }),
      s('Nemam love za koncert, ali brat mi je faca, ubacit će nas.', 'I’ve got no cash for the concert, but my brother’s a big shot, he’ll get us in. // Keine Kohle, aber mein Bruder ist ein hohes Tier … // Konsere param yok ama abim önemli adamdır, bizi içeri sokar.', 'love', { no: true }),
    ],
    g: gn('bs-g-slang', 'Urban slang (sleng, žargon) builds group identity: raja (friends), jaran (mate), faca (big shot), kul, guba (great – Sarajevo youth), haman (almost), smor (bore), lova/pare (cash), fora (trick, joke), brate/buraz/ba (fillers). Sources: English (kul, sorry, lajk), Turkish/Ottoman (haman, džaba), shortening (profa). Many words are regional and generational – they date quickly. For C1: recognise them, interpret their tone, and render them in neutral or formal language when reporting or translating; keep them in quotation marks in a report. // Slang: raja, jaran, faca, kul, guba, haman, smor, lova, fora; Quellen Englisch, Türkisch, Kürzungen; regional und schnell veraltend. Erkennen, Ton deuten, neutral wiedergeben; in Berichten in Anführungszeichen. // Argo: raja, jaran, faca, kul, guba, haman, smor, lova, fora; kaynaklar İngilizce, Türkçe, kısaltmalar; bölgesel ve çabuk eskir. Tanıyın, tonunu yorumlayın, tarafsız dile aktarın; raporda tırnak içinde.',
      [['„Koncert je bio guba“ → Koncert je bio odličan.', '“The concert was awesome” → The concert was excellent. // „Das Konzert war der Hammer“ → ausgezeichnet. // “Konser harikaydı” → mükemmeldi.']]),
    xa: 'o1 t0',
    x: [
      M('word_matching', [['faca', 'važna ili popularna osoba'], ['smor', 'nešto dosadno'], ['lova', 'novac'], ['haman', 'skoro']], { i: 'Match slang and neutral meaning. // Slang ↔ neutral. // Argo ↔ tarafsız.' }),
      I('sentence_transformation', 'Neutral: “Brate, nemam love, sve je skupo ko sto čuda.” // Neutral: // Tarafsız:', 'Nemam novca, sve je vrlo skupo.|Nemam novca, sve je jako skupo.|Nemam para, sve je jako skupo.'),
      C('scenario_decision', 'A student writes to a professor: “Profa, rok je smor, može produženje?” What is the problem? // Was ist das Problem? // Sorun ne?', ['slang is inappropriate in a formal request // Slang ist unangemessen // resmî bir ricada argo uygunsuzdur', 'there is no problem // kein Problem // sorun yok', 'the spelling of “rok” // Schreibung // yazım'], 0),
      W('open_question', 'Rewrite the student’s message as a polite email (40–70 words). // Schreib die Nachricht höflich um. // Mesajı kibar bir e-postaya çevirin.', 40, 70, 'Poštovani profesore,\n\nželio bih Vas zamoliti za kratko produženje roka za predaju seminarskog rada. Zbog obaveza na drugim ispitima nisam uspio završiti rad na vrijeme. Da li bi bilo moguće da ga predam do ponedjeljka?\n\nUnaprijed se zahvaljujem.\nS poštovanjem,\nAdin Mujić', ck3('reg', 'len'), { rubric: ['task', 'formality', 'grammar'] }),
    ],
  },
  4: {
    i: 'Listen to an invented interview with a hip-hop artist. // Hör ein erfundenes Interview mit einer Rapperin. // Uydurma bir rapçiyle röportaj dinleyin.',
    v: [
      n('flou', 'm', null, 'flow (rap) // der Flow // akış (rap)', { reg: 'colloquial', n: 'Also flow (original spelling). // Auch flow. // flow da yazılır.' }),
      v('pisati iz stomaka', 'phrase', 'to write from the gut // aus dem Bauch schreiben // içinden geldiği gibi yazmak', { reg: 'colloquial' }),
    ],
    s: [
      s('Ne pišem po planu, pišem iz stomaka, a flou dođe sam.', 'I don’t write to a plan, I write from the gut, and the flow comes by itself. // Ich schreibe aus dem Bauch … // Plana göre değil, içimden geldiği gibi yazıyorum; akış kendiliğinden geliyor.', 'iz stomaka'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'Why does the rapper mix Bosnian, English and German? // Warum mischt sie die Sprachen? // Rapçi neden dilleri karıştırıyor?', ['because that’s how her generation and her neighbourhood speak // so spricht ihre Generation // kuşağı ve mahallesi böyle konuştuğu için', 'to confuse the audience // um zu verwirren // dinleyicileri şaşırtmak için', 'because she forgot Bosnian // weil sie Bosnisch vergaß // Boşnakçayı unuttuğu için'], 0, { i: LISTEN, a: 'Ovo je izmišljen intervju s izmišljenom reperkom. – Tvoji tekstovi miješaju bosanski, engleski i njemački. Zašto? – Zato što tako pričamo. Odrasla sam u Beču, ljeta provodila na Grbavici, a na internetu sve ide na engleskom. Kad bih pisala samo „pravilnim“ jezikom, lagala bih. – Neki kažu da kvariš jezik. – Ma jezik se ne kvari, jezik živi. Moja nana priča s turcizmima, ja s anglicizmima – obje pričamo bosanski. Ali pazi, kad idem u banku, ne kažem „brate, daj mi lovu“. Znam kad šta ide.' }),
      C('speaker_intention', 'What does “Znam kad šta ide” show? // Was zeigt „Znam kad šta ide“? // “Znam kad šta ide” neyi gösteriyor?', ['she is aware of register and switches deliberately // Registerbewusstsein // üslup bilinci ve bilinçli geçiş', 'she doesn’t know the rules // sie kennt die Regeln nicht // kuralları bilmiyor', 'she dislikes banks // sie mag keine Banken // bankaları sevmiyor'], 0, { a: 'Ali pazi, kad idem u banku, ne kažem brate, daj mi lovu. Znam kad šta ide.' }),
      Z('listen_complete', 'Ma jezik se ne kvari, jezik ___.', ['živi :: živi,umire,šuti'], 'Language doesn’t get spoiled, language lives. // Sprache verdirbt nicht, Sprache lebt. // Dil bozulmaz, dil yaşar.', { i: LISTEN, a: 'Ma jezik se ne kvari, jezik živi.' }),
      M('listen_match', [['Beč', 'gdje je odrasla'], ['Grbavica', 'gdje je provodila ljeta'], ['nana', 'priča s turcizmima'], ['reperka', 'priča s anglicizmima']], { i: LISTEN, a: 'Odrasla je u Beču, ljeta provodila na Grbavici. Nana priča s turcizmima, a ona s anglicizmima.' }),
    ],
  },
  5: {
    i: 'Code-switching and language mixing: when, why and how speakers switch. // Code-Switching. // Dil değiştirme.',
    v: [
      n('miješanje jezika', 'n', null, 'language mixing|code-switching // die Sprachmischung|das Code-Switching // dil karıştırma'),
      n('anglicizam', 'm', 'anglicizmi', 'Anglicism // der Anglizismus // İngilizce kökenli sözcük'),
      v('prebacivati se', 'verb', 'to switch (language/register) // wechseln // geçiş yapmak'),
    ],
    s: [
      s('Dvojezični govornici se često prebacuju s jezika na jezik u istoj rečenici.', 'Bilingual speakers often switch from one language to another within the same sentence. // Zweisprachige wechseln oft innerhalb eines Satzes. // İki dilliler aynı cümle içinde sıklıkla dilden dile geçer.', 'prebacuju'),
      s('Anglicizmi poput „deadline“ i „meeting“ česti su u kancelarijama.', 'Anglicisms like “deadline” and “meeting” are common in offices. // Anglizismen wie „Deadline“ … // “deadline” ve “meeting” gibi İngilizce kökenli sözcükler ofislerde yaygın.', 'Anglicizmi'),
    ],
    g: gn('bs-g-colloquial-style', 'Code-switching (miješanje jezika) is a normal feature of bilingual and urban speech, not a sign of poor competence. Types: inserting single words (Imam meeting u tri), switching for a whole phrase (Ma, whatever, nema veze), switching for quotation or emphasis (A on meni: „Das geht nicht!“). Functions: group identity, precision (a term has no exact equivalent), humour, distance. Grammar: inserted nouns usually get Bosnian endings (na meetingu, za deadline). Formal style: prefer Bosnian equivalents (sastanak, rok) and explain necessary foreign terms. // Code-Switching ist normal: Einzelwörter, ganze Phrasen, Zitate; Funktionen: Identität, Präzision, Humor; eingefügte Nomen mit bosnischen Endungen (na meetingu); formell bosnische Entsprechungen. // Dil değiştirme normaldir: tek sözcük, tam ifade, alıntı; işlevler: kimlik, kesinlik, mizah; araya giren isimler Boşnakça ek alır (na meetingu); resmî üslupta yerli karşılıklar.',
      [['Imam meeting u tri, pa ću ti poslati mejl poslije.', 'I have a meeting at three, so I’ll send you an email afterwards. // Ich habe um drei ein Meeting … // Üçte toplantım var, sonra sana e-posta atarım.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Formal version: “Imam deadline u petak, pa nemam vremena za meeting.” // Formell: // Resmî:', 'Rok mi je u petak, pa nemam vremena za sastanak.|Imam rok u petak, pa nemam vremena za sastanak.'),
      Z('fill_blank', 'Vidimo se poslije na ___ (meeting, locative).', ['meetingu :: meetingu,meeting,meetinga'], 'See you later at the meeting. // Bis später beim Meeting. // Sonra toplantıda görüşürüz.'),
      K('word_categorization', [['single-word insertion // Einzelwort // tek sözcük', ['Imam meeting u tri.', 'Pošalji mi link.']], ['quotation switch // Zitatwechsel // alıntı geçişi', ['A on meni: „Das geht nicht!“', 'Kaže ona: „No way!“']], ['phrase switch // Phrasenwechsel // ifade geçişi', ['Ma, whatever, nema veze.', 'Ajde, see you.']]]),
      C('correct_sentence_selection', 'Which claim about code-switching is accurate? // Welche Aussage stimmt? // Hangi iddia doğru?', ['Miješanje jezika često ima funkciju i nije znak slabog znanja.', 'Miješanje jezika uvijek pokazuje da neko ne zna nijedan jezik.', 'Miješanje jezika je zabranjeno.'], 0),
    ],
  },
  6: {
    i: 'A night out in Sarajevo: informal planning in a group chat and on the street (invented). // Ein Abend in Sarajevo. // Saraybosna’da bir gece.',
    v: [
      v('ajmo', 'interjection', 'let’s go|come on (colloq.) // los geht’s // hadi', { reg: 'colloquial', id: 'ajmo-c1' }),
      v('đe ste', 'phrase', 'where are you (colloq. đe = gdje) // wo seid ihr // neredesiniz (halk dili)', { reg: 'colloquial' }),
    ],
    d: dl('Izlazak // Der Abend // Gece', 'Friends meet in the old town; slang is intentional. // Freunde treffen sich; Slang ist beabsichtigt. // Arkadaşlar buluşuyor; argo bilinçli kullanılmış.', [
      ['Emir', 'Raja, đe ste? Ja sam kod Sebilja već deset minuta.', 'Guys, where are you? I’ve been at the Sebilj for ten minutes already. // Leute, wo seid ihr? Ich bin seit zehn Minuten am Sebilj. // Millet, neredesiniz? On dakikadır Sebil’in yanındayım.'],
      ['Lejla', 'Evo nas, haman smo stigle. Tramvaj je kasnio, ko i uvijek.', 'Here we are, we’re almost there. The tram was late, as always. // Wir sind fast da. Die Tram war spät. // Geldik sayılır. Tramvay her zamanki gibi gecikti.'],
      ['Emir', 'Gdje ćemo? Ima koncert u onom podrumu, neki novi bend, kažu da je guba.', 'Where shall we go? There’s a concert in that basement, some new band, they say it’s awesome. // Es gibt ein Konzert im Keller … // Nereye gidiyoruz? O bodrumda konser var, yeni bir grup, harikaymış diyorlar.'],
      ['Mia', 'Može, ali ja nemam baš love. Ima li ulaz?', 'OK, but I don’t have much cash. Is there an entrance fee? // Gut, aber ich habe kaum Geld. Eintritt? // Olur ama pek param yok. Giriş ücretli mi?'],
      ['Emir', 'Džaba je do jedanaest. Ajmo odmah, da ne ostanemo vani.', 'It’s free until eleven. Let’s go straight away so we don’t end up outside. // Bis elf gratis. Los, sofort! // On bire kadar bedava. Hemen gidelim, dışarıda kalmayalım.'],
      ['Lejla', 'Ajmo. Samo prvo burek, ne mogu na prazan stomak.', 'Let’s go. Just burek first, I can’t on an empty stomach. // Los. Aber erst Burek. // Hadi. Ama önce börek, aç karnına olmaz.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Why do they want to go straight away? // Warum sofort? // Neden hemen gitmek istiyorlar?', ['entry is free until eleven and they don’t want to stay outside // bis elf gratis // on bire kadar bedava ve dışarıda kalmak istemiyorlar', 'the band is leaving // die Band geht // grup gidiyor', 'it’s raining // es regnet // yağmur yağıyor'], 0),
      M('word_matching', [['haman', 'skoro'], ['džaba', 'besplatno'], ['guba', 'odlično'], ['đe', 'gdje']], { i: 'Match colloquial and standard. // Umgangssprachlich ↔ Standard. // Halk dili ↔ standart.' }),
      W('summarization', 'Report the plan in neutral, standard Bosnian for someone who missed the chat (50–80 words). // Gib den Plan neutral wieder (50–80 Wörter). // Planı tarafsız dille aktarın (50–80 kelime).', 50, 80, 'Emir je čekao ostale kod Sebilja, a Lejla i Mia su malo kasnile jer je tramvaj kasnio. Dogovorili su se da idu na koncert jednog novog benda u jednom podrumu u blizini. Ulaz je besplatan do jedanaest sati, pa su htjeli doći na vrijeme. Prije koncerta Lejla je predložila da pojedu burek.', ck3('reg', 'len'), { rubric: ['task', 'formality', 'grammar'] }),
    ],
  },
  7: {
    i: 'Culture: the New Primitivism movement in 1980s Sarajevo. // Kultur: der Neue Primitivismus. // Kültür: Yeni İlkellik akımı.',
    v: [
      n('novi primitivizam', 'm', null, 'New Primitivism (1980s Sarajevo subculture) // der Neue Primitivismus // Yeni İlkellik'),
      v('sarajevski šeher', 'phrase', 'Sarajevo as a town (from Turkish şehir; affectionate) // die Stadt Sarajevo (liebevoll) // Saraybosna şehri (sevecen)', { reg: 'colloquial' }),
    ],
    c: 'New Primitivism (Novi primitivizam) was a subcultural and artistic movement that emerged in Sarajevo in the early 1980s. It mixed rock music, humour and an ironic celebration of local, everyday Sarajevo life – the language of the streets, the mahala, football and small-town characters – in deliberate contrast to the more cosmopolitan new-wave scenes of Zagreb, Belgrade and Ljubljana. The best-known bands associated with it are Zabranjeno pušenje and Elvis J. Kurtović & His Meteors; the satirical radio and TV show “Top lista nadrealista” came from the same circle (see chapter 31). Their songs and sketches made Sarajevo slang and colloquial speech popular across Yugoslavia. The movement is still a reference point for Sarajevo’s urban identity and humour. (Names and dates to be checked by a reviewer.) // Der Neue Primitivismus war eine Subkultur und Kunstbewegung im Sarajevo der frühen 1980er: Rockmusik, Humor und ironische Feier des lokalen Alltags – Straßensprache, Mahala, Fußball – im bewussten Kontrast zu den kosmopolitischeren New-Wave-Szenen in Zagreb, Belgrad, Ljubljana. Bekannteste Bands: Zabranjeno pušenje, Elvis J. Kurtović & His Meteors; die Satireshow „Top lista nadrealista“ kam aus demselben Kreis. Sie machten Sarajevoer Slang in ganz Jugoslawien populär. (Zu prüfen.) // Yeni İlkellik, 1980’lerin başında Saraybosna’da ortaya çıkan bir altkültür ve sanat akımıydı. Rock müziği, mizahı ve yerel, gündelik Saraybosna hayatının – sokak dili, mahalle, futbol – ironik bir kutlamasını birleştirdi; Zagreb, Belgrad ve Ljubljana’nın daha kozmopolit yeni dalga sahnelerine bilinçli bir karşıtlık oluşturdu. En bilinen grupları Zabranjeno pušenje ve Elvis J. Kurtović & His Meteors’tur; hiciv programı “Top lista nadrealista” da aynı çevreden çıktı. Saraybosna argosunu tüm Yugoslavya’da popüler yaptılar. (Kontrol edilmelidir.)',
    s: [
      s('Pjesme novog primitivizma proslavile su sarajevski sleng širom bivše države.', 'The songs of New Primitivism made Sarajevo slang famous throughout the former country. // Die Lieder machten den Sarajevoer Slang bekannt. // Yeni İlkellik şarkıları Saraybosna argosunu eski ülkenin her yerinde ünlü yaptı.', 'novog primitivizma'),
    ],
    xa: 't0 r0',
    x: [
      C('specific_information', 'In contrast to what did New Primitivism define itself? // Im Gegensatz wozu? // Neye karşıt olarak tanımlandı?', ['the more cosmopolitan new-wave scenes of other cities // kosmopolitischere New-Wave-Szenen // diğer şehirlerin daha kozmopolit yeni dalga sahneleri', 'classical music // Klassik // klasik müzik', 'folk music only // nur Volksmusik // yalnızca halk müziği'], 0),
      C('main_idea', 'What was the movement’s attitude to local life? // Haltung zum lokalen Leben? // Akımın yerel hayata tutumu?', ['ironic celebration // ironische Feier // ironik kutlama', 'rejection // Ablehnung // reddetme', 'indifference // Gleichgültigkeit // kayıtsızlık'], 0),
      W('open_question', 'Is there a music scene in your city that shaped local slang or identity? Describe it in 70–100 words. // Gibt es eine Musikszene, die Slang geprägt hat? // Şehrinizde argoyu etkileyen bir müzik sahnesi var mı?', 70, 100, 'U Berlinu je hip-hop scena devedesetih i dvijehiljaditih snažno uticala na jezik mladih. Mnogi izrazi iz tekstova repera, pa i riječi iz turskog i arapskog, ušli su u svakodnevni govor tinejdžera, bez obzira na njihovo porijeklo. Rekao bih da je, slično novom primitivizmu, i ta scena slavila kvart i „obične“ ljude, ali na drugačiji, ozbiljniji način. Danas se taj jezik može čuti i u filmovima i serijama.', ck3('nuance', 'len'), { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  8: {
    i: 'Write a cultural feature (250–300 words) about an urban phenomenon. // Schreib einen Kulturbeitrag. // Bir kültür yazısı yazın.',
    v: [
      v('ko god je prošao', 'phrase', 'anyone who has walked past // wer auch immer vorbeiging // oradan geçen herkes'),
      v('u posljednje vrijeme', 'phrase', 'lately|recently // in letzter Zeit // son zamanlarda', { id: 'u-posljednje-vrijeme-c1' }),
    ],
    s: [
      s('Ko god je u posljednje vrijeme prošao kroz stari kvart, primijetio je nove murale.', 'Anyone who has walked through the old quarter lately has noticed the new murals. // Wer in letzter Zeit durchs Viertel ging … // Son zamanlarda eski mahalleden geçen herkes yeni duvar resimlerini fark etti.', 'Ko god je'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write a cultural feature (250–300 words) for a city magazine about an urban phenomenon (murals, a new club scene, an old café, a street market). Combine description, voices (quote one invented person, mark as invented), context and your evaluation. Use at least one colloquial quote, but write the article in a neutral-journalistic register. // Schreib einen Kulturbeitrag (250–300 Wörter). // Bir kültür yazısı yazın (250–300 kelime).', 250, 300,
        'Zidovi koji pričaju\n\n(Izmišljeni primjer: kvart i sagovornici su izmišljeni.)\n\nKo god je u posljednje vrijeme prošao kroz Donju mahalu, primijetio je da sivi zidovi starih zgrada više nisu sivi. Na fasadama su se pojavili murali: starica koja hrani golubove, dječak s fudbalskom loptom, portret poznatog lokalnog muzičara.\n\nIza projekta stoji grupa mladih umjetnika koji su, uz dozvolu stanara, za šest mjeseci oslikali jedanaest zidova. „Htjeli smo da kvart sam sebe vidi“, kaže dvadesetsedmogodišnja Dalila, jedna od autorica. „Ovo nisu reklame, ovo smo mi.“\n\nReakcije su uglavnom pozitivne. Stariji stanovnici rado pričaju turistima ko je ko na zidovima, a lokalni kafići bilježe više gostiju. „Prije su ljudi prolazili ovuda brzo, a sad stanu i fotografišu. Baš je kul“, kaže vlasnik jedne prodavnice.\n\nIpak, ne slažu se svi. Neki stanari strahuju da će kvart postati „previše popularan“ i da će rast cijena stanova natjerati mlade porodice da odu – proces koji urbanisti nazivaju gentrifikacijom. Umjetnici kažu da su toga svjesni i da žele da murali ostanu „poklon kvartu, a ne poziv investitorima“.\n\nDa li će u tome uspjeti, ostaje da se vidi. Za sada, Donja mahala ima nešto što mnogi novi dijelovi grada nemaju: zidove koji pričaju priču svojih ljudi. Preporuka: prošetajte u predvečerje, kad zalazeće sunce oboji fasade u narandžasto.',
        ck3('Neutral register with one colloquial quote; balance; mark fiction. // Neutraler Stil, ein umgangssprachliches Zitat. // Tarafsız üslup, bir halk dili alıntısı.', 'bal', 'fic', 'len'), { rubric: ['task', 'structure', 'vocabulary', 'formality', 'grammar'] }),
    ],
  },
  9: {
    i: 'Talk about a scene: present an urban subculture and react to questions. // Über eine Szene sprechen. // Bir sahne hakkında konuşun.',
    r: 'da-se-razumijemo',
    v: [
      v('to je stvar ukusa', 'phrase', 'that’s a matter of taste // das ist Geschmackssache // bu zevk meselesi'),
    ],
    s: [
      s('Da se razumijemo: ne kažem da je ta muzika bolja, samo da je drugačija. To je stvar ukusa.', 'Let’s be clear: I’m not saying that music is better, only that it’s different. It’s a matter of taste. // Damit wir uns verstehen: nicht besser, nur anders. // Açık konuşalım: o müziğin daha iyi olduğunu söylemiyorum, sadece farklı. Bu zevk meselesi.', 'stvar ukusa'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Present an urban scene you know (music, street art, sports fans, gaming, a café culture) in 90 seconds: who, where, style, language, one controversy, your view. Switch register once consciously (e.g. quote slang and then explain it). // Stelle eine Szene vor (90 Sekunden). // Bir kent sahnesini 90 saniyede tanıtın.', m: 'Želim vam predstaviti skejtersku scenu u mom gradu. Okupljaju se uglavnom mladi između petnaest i dvadeset pet godina, i to najčešće ispred stare pošte, gdje su stepenice idealne za trikove. Imaju svoj stil – široke pantalone, kape – i svoj jezik, pun anglicizama: kad neko uspije trik, kažu „sik je bilo, brate“, što bi značilo da je bilo izvanredno. Kontroverza je u tome što se stanari žale na buku, a skejteri kažu da nemaju gdje drugo. Iz moje perspektive, grad bi trebao napraviti skejt park – onda bi svi bili zadovoljni.' }, { rubric: ['task', 'structure', 'vocabulary', 'formality'] }),
      C('appropriate_response', 'Someone says: “Ma to je obična buka, a ne muzika.” A balanced reply: // Ausgewogene Antwort? // Dengeli cevap?', ['Razumijem da vam se ne sviđa, ali za mnoge mlade to je način izražavanja – stvar je ukusa.', 'Vi ništa ne razumijete.', 'Tačno, sve je buka.'], 0),
    ],
  },
  10: {
    i: 'Review: urban vocabulary, slang, code-switching. // Wiederholung. // Tekrar.',
    r: '*', xm: 6,
    s: [
      s('Urbani sleng brzo zastarijeva, ali ostavlja trag u jeziku.', 'Urban slang dates quickly but leaves a trace in the language. // Stadtslang veraltet schnell, hinterlässt aber Spuren. // Kent argosu çabuk eskir ama dilde iz bırakır.', 'zastarijeva'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Proces u kojem kvart postaje skup i mijenja stanovnike zove se ___.', ['gentrifikacija', 'supkultura', 'andergraund'], 0),
      I('sentence_transformation', 'Neutral: “Koncert je bio guba, a ulaz džaba.” // Neutral: // Tarafsız:', 'Koncert je bio odličan, a ulaz besplatan.|Koncert je bio odličan, a ulaz je bio besplatan.'),
      C('correct_sentence_selection', 'Which sentence fits a formal report? // Welcher Satz passt in einen Bericht? // Rapora hangisi uyar?', ['Mladi ispitanici koncert su opisali kao „gubu“, odnosno kao odličan.', 'Koncert je bio guba, raja.', 'Brate, bilo je kul.'], 0),
      Z('fill_blank', 'Imam sastanak, pa ću ti se javiti poslije ___ (sastanak, gen.).', ['sastanka :: sastanka,sastanku,sastanak'], 'I have a meeting, so I’ll get back to you after the meeting. // nach dem Meeting // toplantıdan sonra'),
      C('reverse_translation', '“public space”', ['javni prostor', 'javni servis', 'javna rasprava'], 0),
    ],
  },
};
