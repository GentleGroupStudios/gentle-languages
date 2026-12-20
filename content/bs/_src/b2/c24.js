// B2 c24 Film – Film and television
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Film terms: shot, editing, camera, director’s work, lead role. // Filmbegriffe: Einstellung, Schnitt, Kamera, Regie, Hauptrolle. // Film terimleri: çekim, kurgu, kamera, yönetmenlik, başrol.',
    r: 'scenarij gluma reziser uloga scena zanr',
    v: [
      n('kadar', 'm', 'kadrovi', 'shot|frame (film) // die Einstellung // çekim|kare', { id: 'kadar-film-b2' }),
      n('montaža', 'f', null, 'editing (film) // der Schnitt|die Montage // kurgu|montaj'),
      n('kamera', 'f', 'kamere', 'camera // die Kamera // kamera'),
      n('režija', 'f', null, 'direction (film) // die Regie // yönetmenlik|reji'),
      n('glavna uloga', 'f', 'glavne uloge', 'lead role // die Hauptrolle // başrol'),
      n('sporedna uloga', 'f', 'sporedne uloge', 'supporting role // die Nebenrolle // yardımcı rol'),
      n('producent', 'm', 'producenti', 'producer // der Produzent // yapımcı', { n: 'Feminine: producentica. // Weiblich: producentica. // Dişil: producentica.' }),
      n('dugometražni film', 'm', 'dugometražni filmovi', 'feature film // der Spielfilm|Langfilm // uzun metrajlı film'),
      n('kratkometražni film', 'm', 'kratkometražni filmovi', 'short film // der Kurzfilm // kısa film'),
      vb('snimiti', 'snimim,snime,snimio', 'to film|to shoot|to record // drehen|aufnehmen // çekmek|kaydetmek', { id: 'snimiti-film-b2' }),
    ],
    s: [
      s('Film je sniman samo jednom kamerom, a montaža je trajala gotovo godinu dana.', 'The film was shot with just one camera, and the editing took almost a year. // Der Film wurde mit nur einer Kamera gedreht, der Schnitt dauerte fast ein Jahr. // Film tek bir kamerayla çekildi, kurgu ise neredeyse bir yıl sürdü.', 'montaža'),
      s('Najjači kadar u filmu je dug, nijem i snimljen iz daljine.', 'The strongest shot in the film is long, silent and filmed from a distance. // Die stärkste Einstellung des Films ist lang, stumm und aus der Ferne gedreht. // Filmdeki en güçlü çekim uzun, sessiz ve uzaktan çekilmiş.', 'kadar'),
      s('Za sporednu ulogu dobila je više pohvala nego glavni glumac.', 'For her supporting role she got more praise than the lead actor. // Für ihre Nebenrolle bekam sie mehr Lob als der Hauptdarsteller. // Yardımcı rolüyle başrol oyuncusundan daha çok övgü aldı.', 'sporednu ulogu'),
    ],
    xa: 'o0 t1 d2',
    x: [
      M('definition_matching', [['montaža', 'spajanje snimljenih kadrova u cjelinu'], ['režija', 'umjetničko vođenje snimanja filma'], ['producent', 'osoba koja organizuje i finansira film'], ['kratkometražni film', 'film koji traje kratko, obično do pola sata']], { i: I2.def }),
      K('word_categorization', [['people // Personen // kişiler', ['producent', 'režiser', 'glumica']], ['techniques // Techniken // teknikler', ['montaža', 'kadar', 'kamera']]]),
      C('vocabulary_in_context', 'On nije glavni junak, ali u ___ ulozi je odličan.', ['sporednoj', 'dugometražnoj', 'montažnoj'], 0),
      Z('affix_exercise', 'Dugo- ___ film traje više od sat vremena. :: metražni,metarski,metrični', ['metražni'], 'A feature film lasts more than an hour. // Ein Spielfilm dauert über eine Stunde. // Uzun metrajlı bir film bir saatten uzun sürer.'),
    ],
  },
  2: {
    i: 'Read about “No Man’s Land” (Ničija zemlja), the Bosnian film that won an Oscar. // Lies über „Niemandsland“, den bosnischen Oscar-Film. // Oscar kazanan Bosna filmi “Ničija zemlja”yı okuyun.',
    r: 'nagrada osvojiti ironija',
    v: [
      n('rov', 'm', 'rovovi', 'trench // der Schützengraben // siper'),
      n('nagazna mina', 'f', 'nagazne mine', 'landmine // die Landmine|Tretmine // kara mayını'),
      n('ratna satira', 'f', null, 'war satire // die Kriegssatire // savaş hicvi'),
      v('apsurdan', 'adjective', 'absurd // absurd // absürt|saçma', { f: { f: 'apsurdna', n: 'apsurdno' } }),
      n('posmatrač', 'm', 'posmatrači', 'observer|onlooker // der Beobachter // gözlemci'),
    ],
    rd: rd2('Ničija zemlja', 'culture',
      'Film „Ničija zemlja“ režisera i scenariste Danisa Tanovića prikazan je 2001. godine i odmah je privukao pažnju. Na festivalu u Cannesu nagrađen je za najbolji scenarij, a 2002. godine osvojio je Oscara za najbolji strani film. Bio je to prvi Oscar za film iz Bosne i Hercegovine.\n\nRadnja se odvija u ljeto 1993. godine, na ničijoj zemlji između dvije linije fronta. U jednom rovu slučajno se nađu dva neprijateljska vojnika, Čiki i Nino. Treći vojnik leži na nagaznoj mini: ako se pomakne, mina će eksplodirati. Vojnici se svađaju, optužuju jedan drugog, a ponekad, gotovo protiv svoje volje, razgovaraju kao obični ljudi.\n\nFilm je često opisivan kao ratna satira. U rov stižu međunarodni vojnici, oficiri i novinari, ali niko ne zna – ili ne želi – stvarno riješiti problem. Kamera se polahko udaljava, a gledalac ostaje s osjećajem da je cijela situacija apsurdna.\n\nKritičari su posebno hvalili to što film ne dijeli likove na dobre i loše, nego pokazuje kako rat ponižava sve koji su u njega uvučeni, uključujući i posmatrače izvana. Upravo ta kombinacija crnog humora i tuge, kažu mnogi, čini film univerzalnim.',
      [['linija fronta', 'front line // die Frontlinie // cephe hattı'], ['neprijateljski', 'enemy (adj.) // feindlich // düşman'], ['eksplodirati', 'to explode // explodieren // patlamak'], ['poniziti', 'to humiliate // erniedrigen // aşağılamak'], ['uvući', 'to drag in // hineinziehen // içine çekmek']],
      [
        qi('Šta tekst najviše naglašava?', ['da film kroz crni humor pokazuje apsurd rata', 'da je film snimljen samo za festival', 'da film jasno dijeli likove na dobre i loše'], 0),
        qs('Koju nagradu je film dobio u Cannesu, prema tekstu?', ['za najbolji scenarij', 'za najbolju glumicu', 'za najbolju montažu'], 0),
        qm('Zašto je situacija u rovu tako napeta?', ['jer treći vojnik leži na mini', 'jer pada snijeg', 'jer vojnici nemaju vode'], 0),
        qt('Prema tekstu, međunarodni vojnici i novinari brzo rješavaju problem.', 1),
        qv('Šta znači „ničija zemlja“?', ['prostor između dvije linije fronta koji niko ne kontroliše', 'zemlja bez stanovnika', 'privatno imanje'], 0),
      ]),
    x: [
      C('main_idea', 'Why do critics call the film universal? // Warum nennen Kritiker den Film universell? // Eleştirmenler filmi neden evrensel buluyor?', ['it mixes black humour and sadness and shows how war humiliates everyone // er mischt schwarzen Humor und Trauer und zeigt, wie Krieg alle erniedrigt // kara mizah ile hüznü karıştırıp savaşın herkesi nasıl aşağıladığını gösteriyor', 'it has famous Hollywood stars // er hat Hollywood-Stars // Hollywood yıldızları var', 'it is very long // er ist sehr lang // çok uzun'], 0),
      I('complete_sentence', 'Complete: Film je osvojio Oscara za najbolji ___ film. // Ergänze. // Tamamlayın.', 'strani'),
      O('sentence_ordering', 'Order the events of the plot. // Ordne die Handlung. // Olayları sıralayın.', 'Dva neprijateljska vojnika nađu se u istom rovu. || Otkriju da treći vojnik leži na mini. || Stižu međunarodni vojnici i novinari. || Problem ostaje neriješen, a kamera se udaljava.'),
    ],
  },
  3: {
    i: 'Summarising a plot: use the present tense and linking words. // Eine Handlung zusammenfassen: Präsens und Verbindungswörter. // Konu özetlemek: şimdiki zaman ve bağlaçlar.',
    r: 'radnja lik prepricati sazeti u-medjuvremenu na-kraju-krajeva',
    v: [
      v('radnja se odvija', 'phrase', 'the story takes place // die Handlung spielt // olay … geçer'),
      n('protagonist', 'm', 'protagonisti', 'protagonist // der Protagonist // başkahraman', { n: 'Feminine: protagonistica. // Weiblich: protagonistica. // Dişil: protagonistica.' }),
    ],
    s: [
      s('Radnja se odvija u malom primorskom gradu tokom jednog ljeta.', 'The story takes place in a small coastal town during one summer. // Die Handlung spielt in einer kleinen Küstenstadt während eines Sommers. // Olay bir yaz boyunca küçük bir sahil kasabasında geçer.', 'Radnja se odvija'),
      s('U međuvremenu, njena sestra otkriva staru porodičnu tajnu.', 'Meanwhile, her sister discovers an old family secret. // Inzwischen entdeckt ihre Schwester ein altes Familiengeheimnis. // Bu arada kız kardeşi eski bir aile sırrını keşfeder.', 'U međuvremenu'),
    ],
    g: gn('bs-g-narrative-tenses', 'Plot summaries are normally in the present tense (Radnja se odvija …, Protagonistica odlazi …), even for past events in the story; earlier background goes into the perfect (… koju je davno napustila). Keep the tense consistent and structure with linkers: na početku, zatim, u međuvremenu, kada …, na kraju (krajeva). Don’t give away the ending without warning. // Inhaltsangaben im Präsens; Vorgeschichte im Perfekt; Zeit konsequent halten; Verbindungswörter. // Konu özetleri şimdiki zamanla; önceki olaylar perfect ile; zamanı tutarlı tutun; bağlaçlar kullanın.',
      [['Na početku filma protagonistica se vraća u selo koje je napustila kao dijete.', 'At the beginning of the film the protagonist returns to the village she left as a child. // Zu Beginn kehrt die Protagonistin in das Dorf zurück, das sie als Kind verlassen hat. // Filmin başında başkahraman çocukken terk ettiği köye döner.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Plot summary (present): “Junak je otputovao u Mostar.” → Junak … // Inhaltsangabe (Präsens): // Özet (şimdiki zaman):', 'Junak putuje u Mostar.|Junak otputuje u Mostar.'),
      Z('verb_conjugation', 'Na kraju protagonistica ___ (shvatiti) da je pogriješila. :: shvata,shvatila je,shvatit će', ['shvata'], 'In the end the protagonist realises she was wrong. // Am Ende erkennt die Protagonistin ihren Fehler. // Sonunda başkahraman hata yaptığını anlar.'),
      C('tense_selection', 'Which sentence breaks the tense of the summary? Radnja se odvija u Tuzli. (A) Ana radi u apoteci. (B) Jednog dana upoznala je starog profesora. (C) On joj pomaže da nađe brata. // Welcher Satz bricht das Tempus? // Hangi cümle zamanı bozuyor?', ['B', 'A', 'C'], 0),
      W('summarization', 'Summarise the plot of a film you know well in 80–100 words, in the present tense, with at least three linking words. Warn before revealing the ending. // Fasse einen Film zusammen (80–100 Wörter, Präsens). // Bildiğiniz bir filmin konusunu özetleyin (80–100 kelime, şimdiki zaman).', 80, 100,
        'Radnja se odvija u Sarajevu, u zimu. Protagonistica, mlada muzičarka Lejla, vraća se iz inostranstva kako bi prodala stan svoje bake. Na početku je hladna prema svima, uključujući i komšije koji je pamte kao dijete. Zatim u stanu pronalazi stara pisma i počinje otkrivati ko je zapravo bila njena baka. U međuvremenu se zbližava sa starim komšijom koji joj pomaže da pročita pisma. (Pažnja, slijedi kraj!) Na kraju krajeva, Lejla odlučuje da ne proda stan, nego da u njemu otvori malu muzičku školu. Ovo je izmišljen film.',
        ck2('Present tense throughout. // Durchgehend Präsens. // Baştan sona şimdiki zaman.', 'conn2', 'len')),
    ],
  },
  4: {
    i: 'Listen to an interview with a young director. She is invented. // Hör ein Interview mit einer jungen Regisseurin (erfunden). // Genç bir yönetmenle röportaj dinleyin (uydurma).',
    r: 'intervju inspiracija',
    v: [
      n('režiserka', 'f', 'režiserke', 'director (female) // die Regisseurin // kadın yönetmen', { n: 'Also: rediteljica. // Auch: rediteljica. // Ayrıca: rediteljica.' }),
      n('naturščik', 'm', 'naturščici', 'non-professional actor // der Laiendarsteller // amatör oyuncu'),
      n('autobiografski elementi', 'm', null, 'autobiographical elements // autobiografische Elemente // otobiyografik öğeler', { n: 'Plural. // Plural. // Çoğul.' }),
      v('niskobudžetni', 'adjective', 'low-budget // Low-Budget- // düşük bütçeli', { f: { f: 'niskobudžetna', n: 'niskobudžetno' } }),
    ],
    s: [
      s('Režiserka je rekla da je u film unijela i neke autobiografske elemente.', 'The director said she had put some autobiographical elements into the film. // Die Regisseurin sagte, sie habe auch autobiografische Elemente eingebracht. // Yönetmen filme bazı otobiyografik öğeler de kattığını söyledi.', 'autobiografske elemente'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'Why did she work with non-professional actors? // Warum arbeitete sie mit Laien? // Neden amatör oyuncularla çalıştı?', ['for authenticity, and because the budget was small // für Authentizität, und weil das Budget klein war // gerçekçilik için ve bütçe küçük olduğu için', 'because professionals refused // weil Profis ablehnten // profesyoneller reddettiği için', 'because it was a school project // weil es ein Schulprojekt war // okul projesi olduğu için'], 0, { i: LISTEN, a: 'Ovo je izmišljen intervju. – Vaš prvi dugometražni film snimljen je s naturščicima. Zašto? – Iskreno, iz dva razloga. Prvi je što sam željela autentičnost: ljudi iz tog sela govore i kreću se onako kako nijedan glumac ne bi mogao naučiti. Drugi je praktičan – film je niskobudžetni, nismo imali novca za poznata imena. – Ima li u filmu autobiografskih elemenata? – Ima, ali manje nego što ljudi misle. Moja baka jeste bila iz tog kraja, ali priča je izmišljena.' }),
      C('speaker_intention', 'How does she react to the question about autobiography? // Wie reagiert sie auf die Frage nach Autobiografie? // Otobiyografi sorusuna nasıl yanıt veriyor?', ['she partly agrees but corrects an exaggeration // sie stimmt teilweise zu, korrigiert aber eine Übertreibung // kısmen katılıyor ama bir abartıyı düzeltiyor', 'she is offended // sie ist beleidigt // alınıyor', 'she refuses to answer // sie verweigert die Antwort // yanıt vermeyi reddediyor'], 0, { a: 'Ima, ali manje nego što ljudi misle. Moja baka jeste bila iz tog kraja, ali priča je izmišljena.' }),
      I('listen_type', I2.listen, 'Film je niskobudžetni, nismo imali novca za poznata imena.', { a: 'Film je niskobudžetni, nismo imali novca za poznata imena.' }),
      I('sentence_transformation', 'Reported speech: Režiserka: „Željela sam autentičnost.“ → Režiserka je rekla da … // Indirekte Rede: // Dolaylı anlatım:', 'Režiserka je rekla da je željela autentičnost.'),
    ],
  },
  5: {
    i: 'After the film: friends disagree about what they just saw. // Nach dem Film: Freunde sind uneinig. // Filmden sonra: arkadaşlar anlaşamıyor.',
    r: 'predvidljiv dirljiv napetost',
    v: [
      v('razvlačiti se', 'verb', 'to drag on // sich in die Länge ziehen // uzayıp gitmek', { reg: 'colloquial' }),
      v('ostaviti bez daha', 'phrase', 'to leave breathless // atemlos machen // nefesini kesmek'),
      v('nije mi legao', 'phrase', 'it didn’t work for me // hat mir nicht zugesagt // bana hitap etmedi', { reg: 'colloquial' }),
      v('pretjerano', 'adverb', 'excessively|over the top // übertrieben // aşırı'),
    ],
    d: dl('Kako ti se svidio? // Wie hat er dir gefallen? // Nasıl buldun?', 'Ajla and Damir leave the cinema. // Ajla und Damir verlassen das Kino. // Ajla ve Damir sinemadan çıkıyor.', [
      ['Ajla', 'I? Kako ti se svidio? Mene je onaj posljednji kadar ostavio bez daha.', 'So? How did you like it? That last shot left me breathless. // Und? Wie hat er dir gefallen? Die letzte Einstellung hat mich sprachlos gemacht. // Eee? Nasıl buldun? O son çekim nefesimi kesti.'],
      ['Damir', 'Kraj je bio jak, slažem se. Ali sredina mi se baš razvlačila – pola sata se ništa ne dešava.', 'The ending was strong, I agree. But the middle really dragged – nothing happens for half an hour. // Das Ende war stark. Aber die Mitte zog sich – eine halbe Stunde passiert nichts. // Son güçlüydü, katılıyorum. Ama ortası çok uzadı – yarım saat hiçbir şey olmuyor.'],
      ['Ajla', 'Pa to je namjerno! Režiserka želi da osjetimo dosadu tog malog mjesta.', 'But that’s deliberate! The director wants us to feel the boredom of that small town. // Das ist doch Absicht! Die Regisseurin will, dass wir die Langeweile des Ortes spüren. // Ama bu bilerek yapılmış! Yönetmen o küçük kasabanın sıkıntısını hissetmemizi istiyor.'],
      ['Damir', 'Možda, ali onda je uspjela malo previše. A muzika mi uopće nije legla, bila je pretjerano dramatična.', 'Maybe, but then she succeeded a bit too well. And the music didn’t work for me at all – it was over-dramatic. // Mag sein, aber dann ist ihr das zu gut gelungen. Und die Musik war übertrieben dramatisch. // Belki, ama o zaman biraz fazla başarmış. Müzik de bana hiç hitap etmedi, aşırı dramatikti.'],
      ['Ajla', 'Tu se ne slažemo. Ali glumica u glavnoj ulozi – to moraš priznati.', 'We disagree there. But the actress in the lead role – you have to admit that. // Da sind wir uneins. Aber die Hauptdarstellerin – das musst du zugeben. // Orada anlaşamıyoruz. Ama başroldeki oyuncu – bunu kabul etmelisin.'],
      ['Damir', 'Priznajem, ona je nosila film. Bez nje bih vjerovatno zaspao.', 'I admit it, she carried the film. Without her I’d probably have fallen asleep. // Gebe ich zu, sie hat den Film getragen. Ohne sie wäre ich wohl eingeschlafen. // Kabul, filmi o taşıdı. O olmasa muhtemelen uyurdum.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What do they both agree on? // Worin sind sich beide einig? // İkisi neyde hemfikir?', ['the ending and the lead actress were strong // das Ende und die Hauptdarstellerin waren stark // son ve başrol oyuncusu güçlüydü', 'the music was perfect // die Musik war perfekt // müzik mükemmeldi', 'the middle was exciting // die Mitte war spannend // ortası heyecanlıydı'], 0),
      C('dialogue_comprehension', 'How does Ajla defend the slow middle? // Wie verteidigt Ajla die langsame Mitte? // Ajla yavaş ortayı nasıl savunuyor?', ['it is a deliberate choice of the director // es ist eine bewusste Entscheidung der Regie // yönetmenin bilinçli bir tercihi', 'she didn’t notice it // sie hat es nicht bemerkt // fark etmedi', 'the cinema had a technical problem // das Kino hatte ein technisches Problem // sinemada teknik sorun vardı'], 0),
      R('roleplay', 'You and a friend have just seen a film. You loved it, your friend didn’t. Discuss politely, concede one point and defend another. // Ihr habt einen Film gesehen. Du mochtest ihn, dein Freund nicht. // Bir film izlediniz. Siz sevdiniz, arkadaşınız sevmedi.', [
        ['Prijatelj', 'Iskreno, meni je film bio predvidljiv od prve scene.', 'Honestly, the film was predictable to me from the first scene. // Ehrlich gesagt war der Film für mich ab der ersten Szene vorhersehbar. // Açıkçası film bana ilk sahneden itibaren tahmin edilebilir geldi.'],
        ['Ti', '…', true],
        ['Prijatelj', 'Dobro, a šta ti je bilo najbolje?', 'OK, and what did you like best? // Gut, und was fandest du am besten? // Peki, en çok neyi beğendin?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  6: {
    i: 'Narrative tenses: the “historical present” in storytelling, and reported speech in reviews. // Erzähltempora: historisches Präsens und indirekte Rede. // Anlatı zamanları: tarihî şimdiki zaman ve dolaylı anlatım.',
    r: 'kriticar prema-rijecima',
    v: [
      v('kako navodi', 'phrase', 'as … states // wie … angibt // … belirttiği üzere', { reg: 'formal' }),
      v('tvrdi se da', 'phrase', 'it is claimed that // es wird behauptet, dass // … iddia ediliyor'),
    ],
    s: [
      s('I tako ja sjedim u kinu, svjetla se gase, a iza mene neko otvara čips.', 'So there I am, sitting in the cinema, the lights go down, and behind me someone opens a bag of crisps. // Da sitze ich also im Kino, das Licht geht aus, und hinter mir öffnet jemand Chips. // İşte sinemada oturuyorum, ışıklar sönüyor ve arkamda biri cips paketi açıyor.', 'sjedim', { reg: 'informal' }),
      s('Prema riječima kritičara, film je najbolji kad ne pokušava biti duhovit.', 'According to the critic, the film is at its best when it doesn’t try to be funny. // Laut dem Kritiker ist der Film am besten, wenn er nicht witzig sein will. // Eleştirmenin sözlerine göre film komik olmaya çalışmadığında en iyisi.', 'Prema riječima'),
    ],
    g: gn('bs-g-narrative-tenses', 'In lively oral storytelling Bosnian often switches from the perfect to the present (historical present) to make the scene vivid: Bio sam u kinu … i tako ja sjedim, svjetla se gase … The switch marks the climax. In reviews, other people’s opinions are reported with: rekao je da …, kako navodi …, prema riječima …, tvrdi se da …; with da the tense of the original is kept (Rekla je da film traje dva sata). Navodno/tobože add distance. // Historisches Präsens macht Erzählungen lebendig. Fremde Meinungen: kako navodi, prema riječima; mit da bleibt das Tempus. // Canlı anlatımda geçmişten şimdiki zamana geçilir. Başkalarının görüşü: kako navodi, prema riječima; da ile zaman korunur.',
      [['Kako navodi autorica kritike, glumci „nose film i kad scenarij posustane“.', 'As the author of the review states, the actors “carry the film even when the script falters”. // Wie die Kritikerin schreibt, „tragen die Schauspieler den Film, auch wenn das Drehbuch schwächelt“. // Eleştiri yazarının belirttiği üzere oyuncular “senaryo aksadığında bile filmi taşıyor”.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Report: Kritičarka: „Film je predug.“ → Kritičarka tvrdi da … // Indirekt: // Dolaylı:', 'Kritičarka tvrdi da je film predug.'),
      I('sentence_transformation', 'Historical present: “Ušao sam i ugledao sam je.” → Uđem i … // Historisches Präsens: // Tarihî şimdiki zaman:', 'Uđem i ugledam je.|Ulazim i ugledam je.|Ulazim i vidim je.'),
      C('correct_sentence_selection', 'Which sentence reports someone else’s claim with distance? // Welcher Satz distanziert sich? // Hangi cümle mesafeli aktarıyor?', ['Navodno je film sniman u samo deset dana.', 'Film je sniman u deset dana.', 'Snimam film deset dana.'], 0),
      Z('multiple_blanks', 'Prema ___ režisera, film ___ snimljen za tri sedmice. :: riječima,je,riječi,bi', ['riječima', 'je'], 'According to the director, the film was shot in three weeks. // Laut dem Regisseur wurde der Film in drei Wochen gedreht. // Yönetmenin sözlerine göre film üç haftada çekildi.'),
    ],
  },
  7: {
    i: 'Culture: the Sarajevo Film Festival and Bosnian cinema. // Kultur: Sarajevo Film Festival und bosnisches Kino. // Kültür: Saraybosna Film Festivali ve Bosna sineması.',
    r: 'festival premijera crveni-tepih ziri opsada',
    v: [
      n('Srce Sarajeva', 'n', null, 'Heart of Sarajevo (festival award) // Herz von Sarajevo (Festivalpreis) // Saraybosna’nın Kalbi (festival ödülü)'),
      n('regionalna kinematografija', 'f', null, 'regional cinema // das regionale Filmschaffen // bölge sineması'),
      v('pod vedrim nebom', 'phrase', 'open-air // unter freiem Himmel // açık havada'),
    ],
    c: 'The Sarajevo Film Festival (Sarajevo Film Festival, SFF) was first held in 1995, while the city was still under siege; screenings took place despite the danger, and the festival is often described as an act of cultural resistance. Today it takes place every August and is regarded as one of the most important film festivals in South-East Europe, with open-air screenings, a red carpet and the main award, the “Heart of Sarajevo” (Srce Sarajeva). Bosnian cinema has gained international recognition: Danis Tanović’s “No Man’s Land” won the Oscar for Best Foreign Language Film (2002), Jasmila Žbanić’s “Grbavica” won the Golden Bear in Berlin (2006), and her “Quo vadis, Aida?” was nominated for an Oscar. (Facts to be checked by a reviewer.) // Das Sarajevo Film Festival fand erstmals 1995 statt, als die Stadt noch belagert war; es gilt oft als Akt kulturellen Widerstands. Heute findet es jeden August statt und zählt zu den wichtigsten Festivals Südosteuropas, mit Open-Air-Vorführungen und dem Hauptpreis „Herz von Sarajevo“. Bosnische Filme wurden international anerkannt: Tanovićs „Niemandsland“ (Oscar 2002), Žbanićs „Grbavica“ (Goldener Bär 2006) und ihr „Quo vadis, Aida?“ (Oscar-Nominierung). (Noch zu prüfen.) // Saraybosna Film Festivali ilk kez 1995’te, şehir hâlâ kuşatma altındayken düzenlendi; tehlikeye rağmen gösterimler yapıldı ve festival sık sık bir kültürel direniş eylemi olarak anılır. Bugün her ağustosta düzenleniyor ve açık hava gösterimleri, kırmızı halısı ve ana ödülü “Saraybosna’nın Kalbi” ile Güneydoğu Avrupa’nın en önemli festivallerinden biri sayılıyor. Bosna sineması uluslararası tanınırlık kazandı: Danis Tanović’in “Ničija zemlja”sı Oscar (2002), Jasmila Žbanić’in “Grbavica”sı Berlin’de Altın Ayı (2006) aldı, “Quo vadis, Aida?” Oscar’a aday gösterildi. (Bilgiler gözden geçirilmelidir.)',
    s: [
      s('Prvi festival održan je za vrijeme opsade, uprkos svim opasnostima.', 'The first festival was held during the siege, despite all the dangers. // Das erste Festival fand während der Belagerung statt, trotz aller Gefahren. // İlk festival tüm tehlikelere rağmen kuşatma sırasında düzenlendi.', 'opsade'),
      s('Ljeti se filmovi prikazuju i pod vedrim nebom, pred hiljadama gledalaca.', 'In summer, films are also shown in the open air in front of thousands of viewers. // Im Sommer werden Filme auch unter freiem Himmel vor Tausenden gezeigt. // Yazın filmler binlerce izleyicinin önünde açık havada da gösteriliyor.', 'pod vedrim nebom'),
    ],
    xa: 'r0 t1',
    x: [
      C('short_reading', 'Kako se zove glavna nagrada festivala?', ['Srce Sarajeva', 'Zlatni medvjed', 'Zlatna palma'], 0, { p: 'Sarajevo Film Festival održava se svakog augusta. Glavna nagrada zove se Srce Sarajeva, a filmovi se prikazuju i na otvorenom.' }),
      C('true_false', 'The first Sarajevo Film Festival was held after the war had ended. // Das erste SFF fand nach Kriegsende statt. // İlk festival savaş bittikten sonra düzenlendi.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
      M('word_matching', [['Ničija zemlja', 'Oscar za najbolji strani film'], ['Grbavica', 'Zlatni medvjed u Berlinu'], ['Srce Sarajeva', 'glavna nagrada SFF-a'], ['august', 'mjesec održavanja festivala']]),
    ],
  },
  8: {
    i: 'Write a film review. // Schreib eine Filmkritik. // Bir film eleştirisi yazın.',
    r: 'kritika ocjena-school preporuciti-b1 vrijedi-pogledati',
    v: [
      v('na trenutke', 'adverb', 'at times // stellenweise // zaman zaman'),
    ],
    s: [
      s('Film na trenutke gubi ritam, ali ga svakako vrijedi pogledati.', 'At times the film loses its rhythm, but it is definitely worth watching. // Stellenweise verliert der Film den Rhythmus, ist aber sehenswert. // Film zaman zaman ritmini kaybediyor ama kesinlikle izlemeye değer.', 'vrijedi pogledati'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write a review (180–220 words) of a film or series for a culture website: short context, plot without spoilers (present tense), strengths and weaknesses (acting, direction, camera, music), one reported opinion of another critic or viewer, recommendation and rating. // Schreib eine Kritik (180–220 Wörter). // Bir eleştiri yazın (180–220 kelime).', 180, 220,
        '„Zima u Bjelašnici“ – tiha priča koja ostaje u glavi (izmišljen film)\n\nPrvi dugometražni film mlade režiserke prikazan je ove godine na jednom regionalnom festivalu. Radnja se odvija u planinskom selu gdje se protagonistica, mlada ljekarka, vraća nakon studija. U početku je sve poznato i dosadno, ali ubrzo otkriva da selo krije više nego što je mislila.\n\nNajveća snaga filma je gluma. Glavna glumica gotovo ništa ne govori, a ipak sve razumijemo. Kamera je strpljiva: dugi kadrovi snijega i praznih puteva stvaraju atmosferu bolje od bilo kakvog dijaloga. Ipak, film na trenutke gubi ritam, posebno u sredini, a neke sporedne uloge ostaju nedovoljno razvijene. Muzika je diskretna, ponekad i previše.\n\nJedna kolegica kritičarka napisala je da je film „spor kao zima, ali topao kao peć“, i teško je ne složiti se.\n\nZaključak: film nije za one koji traže akciju, ali ga svakako vrijedi pogledati. Moja ocjena: četiri od pet.',
        ck2('No spoilers; plot in present tense. // Keine Spoiler; Präsens. // Spoiler yok; şimdiki zaman.', 'both', 'Reported opinion of another person. // Fremde Meinung wiedergegeben. // Başkasının görüşü aktarıldı.', 'len'), { rubric: ['task', 'structure', 'vocabulary', 'grammar'] }),
      C('appropriate_response', 'Which sentence is the most balanced judgement? // Welches Urteil ist am ausgewogensten? // En dengeli yargı hangisi?', ['Gluma je odlična, ali scenarij na trenutke posustaje.', 'Film je katastrofa, nemojte ga gledati.', 'Ovo je najbolji film svih vremena.'], 0),
    ],
  },
  9: {
    i: 'Discuss a series: recommend, argue and avoid spoilers. // Über eine Serie diskutieren. // Bir diziyi tartışmak.',
    r: 'serija epizoda platforma bez-spojlera',
    v: [
      n('sezona', 'f', 'sezone', 'season (series) // die Staffel // sezon'),
      v('progutati seriju', 'phrase', 'to binge a series // eine Serie verschlingen // diziyi bir solukta izlemek', { reg: 'colloquial' }),
    ],
    s: [
      s('Prvu sezonu sam progutao za jedan vikend, druga je slabija.', 'I binged the first season in one weekend; the second is weaker. // Die erste Staffel habe ich an einem Wochenende verschlungen, die zweite ist schwächer. // İlk sezonu bir hafta sonunda bitirdim, ikincisi daha zayıf.', 'progutao', { reg: 'colloquial' }),
    ],
    xa: 'r0 t0',
    x: [
      P('presentation', { q: 'Recommend (or warn against) a series in 1.5–2 minutes: what it is about (no spoilers!), what is good and less good, which season is best, who it is for. Quote one opinion you have heard (“prema riječima …”). // Empfiehl eine Serie (1,5–2 Minuten). // Bir dizi önerin (1,5–2 dakika).', m: 'Želim vam preporučiti jednu seriju – bez spojlera, obećavam. Radi se o porodici koja vodi mali hotel na obali i pokušava preživjeti jednu tešku sezonu. Prva sezona je odlična: likovi su zanimljivi, dijalozi duhoviti, a svaka epizoda završava tako da odmah želite gledati sljedeću. Ja sam je progutao za jedan vikend. Druga sezona je, iskreno, slabija – radnja se razvlači. Prema riječima jedne prijateljice, treća se ponovo popravlja, ali nju još nisam gledao. Seriju bih preporučio svima koji vole tihi humor i ne traže akciju.' }, { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
      C('appropriate_response', 'A friend is about to tell you the ending. You say: // Ein Freund will das Ende verraten. // Bir arkadaşınız sonu anlatmak üzere.', ['Stani, bez spojlera, molim te – još nisam pogledao zadnju epizodu!', 'Super, reci mi sve.', 'Ne zanimaju me serije.'], 0),
    ],
  },
  10: {
    i: 'Review: film vocabulary, plot summary, narrative tenses, reported opinions. // Wiederholung: Film, Inhaltsangabe, Erzähltempora. // Tekrar: film kelimeleri, özet, anlatı zamanları.',
    r: '*', xm: 6,
    s: [
      s('Kako navodi režiser, glavnu ulogu je napisao misleći na svog oca.', 'As the director states, he wrote the lead role with his father in mind. // Wie der Regisseur angibt, schrieb er die Hauptrolle mit seinem Vater im Kopf. // Yönetmenin belirttiği üzere başrolü babasını düşünerek yazmış.', 'Kako navodi'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Snimljene kadrove u cjelinu spaja ___.', ['montaža', 'režiserka', 'sezona'], 0),
      I('sentence_transformation', 'Reported: Glumica: „Bilo je teško.“ → Glumica je rekla da … // Indirekt: // Dolaylı:', 'Glumica je rekla da je bilo teško.'),
      C('synonym_selection', 'režiserka = ?', ['rediteljica', 'producentica', 'glumica'], 0, { i: I2.syn }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Duyduğunuzu yazın.', 'Radnja se odvija na ničijoj zemlji između dvije linije fronta.', { a: 'Radnja se odvija na ničijoj zemlji između dvije linije fronta.' }),
      C('listen_select', 'What is the announcement about? // Worum geht es? // Duyuru ne hakkında?', ['an open-air screening moved indoors because of rain // eine Open-Air-Vorführung wird wegen Regen nach drinnen verlegt // yağmur nedeniyle açık hava gösterimi içeriye alındı', 'a cancelled festival // ein abgesagtes Festival // iptal edilen festival', 'free popcorn // Gratis-Popcorn // bedava patlamış mısır'], 0, { i: LISTEN, a: 'Ovo je izmišljena obavijest. Zbog najavljene kiše, večerašnja projekcija pod vedrim nebom premješta se u veliku salu kina. Ulaznice ostaju važeće.' }),
    ],
  },
};
