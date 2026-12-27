// B2 c26 Civilno društvo – Volunteering and civil society
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Civil society: NGOs, initiatives, fundraising, advocacy. // Zivilgesellschaft: NGOs, Initiativen, Spendensammlung, Lobbyarbeit. // Sivil toplum: STK’lar, girişimler, bağış toplama, savunuculuk.',
    r: 'udruzenje peticija volonter civilno-drustvo kampanja donacija',
    v: [
      n('nevladina organizacija', 'f', 'nevladine organizacije', 'non-governmental organisation (NGO) // die Nichtregierungsorganisation // sivil toplum kuruluşu|STK', { n: 'Abbr. NVO. // Abk. NVO. // Kısaltma: NVO.' }),
      n('inicijativa', 'f', 'inicijative', 'initiative // die Initiative // girişim', { id: 'inicijativa-b2' }),
      n('aktivista', 'm', 'aktivisti', 'activist // der Aktivist // aktivist', { n: 'Feminine: aktivistica. // Weiblich: aktivistica. // Dişil: aktivistica.' }),
      n('prikupljanje sredstava', 'n', null, 'fundraising // die Spendensammlung|Mittelbeschaffung // bağış toplama'),
      n('donator', 'm', 'donatori', 'donor // der Spender // bağışçı', { n: 'Feminine: donatorica. // Weiblich: donatorica. // Dişil: donatorica.' }),
      vb('zagovarati', 'zagovaram,zagovaraju,zagovarao', 'to advocate // sich einsetzen für // savunmak|savunuculuğunu yapmak'),
      n('podizanje svijesti', 'n', null, 'awareness-raising // die Sensibilisierung // farkındalık yaratma'),
      v('humanitarni', 'adjective', 'humanitarian|charity // humanitär|Wohltätigkeits- // insani|yardım amaçlı', { f: { f: 'humanitarna', n: 'humanitarno' } }),
      v('dobrovoljni', 'adjective', 'voluntary // freiwillig // gönüllü', { f: { f: 'dobrovoljna', n: 'dobrovoljno' } }),
    ],
    s: [
      s('Udruženje zagovara bolju pristupačnost javnih zgrada za osobe s invaliditetom.', 'The association advocates better accessibility of public buildings for people with disabilities. // Der Verein setzt sich für bessere Barrierefreiheit öffentlicher Gebäude ein. // Dernek kamu binalarının engelliler için daha erişilebilir olmasını savunuyor.', 'zagovara'),
      s('Humanitarni koncert organizovan je radi prikupljanja sredstava za dječiju bolnicu.', 'The charity concert was organised to raise funds for the children’s hospital. // Das Benefizkonzert wurde organisiert, um Geld für das Kinderkrankenhaus zu sammeln. // Yardım konseri çocuk hastanesi için bağış toplamak amacıyla düzenlendi.', 'prikupljanja sredstava'),
      s('Kampanja ima za cilj podizanje svijesti o nasilju među vršnjacima.', 'The campaign aims to raise awareness of peer violence. // Die Kampagne soll das Bewusstsein für Gewalt unter Gleichaltrigen schärfen. // Kampanya akran şiddeti konusunda farkındalık yaratmayı amaçlıyor.', 'podizanje svijesti'),
    ],
    xa: 'o0 t1 d2',
    x: [
      M('definition_matching', [['donator', 'osoba ili firma koja daje novac ili stvari'], ['aktivista', 'osoba koja se aktivno zalaže za neki cilj'], ['nevladina organizacija', 'organizacija koja ne pripada državi'], ['podizanje svijesti', 'informisanje javnosti o nekom problemu']], { i: I2.def }),
      C('vocabulary_in_context', 'Volontiranje je ___ rad – za njega se ne dobija plata.', ['dobrovoljni', 'humanitarni', 'nevladin'], 0),
      K('word_categorization', [['people // Personen // kişiler', ['donator', 'aktivista', 'volonter']], ['activities // Tätigkeiten // etkinlikler', ['prikupljanje sredstava', 'podizanje svijesti', 'kampanja']]]),
      C('synonym_selection', 'zagovarati = ?', ['zalagati se za', 'zabranjivati', 'zaboraviti'], 0, { i: I2.syn }),
    ],
  },
  2: {
    i: 'Read about an invented youth initiative that turned a neglected yard into a meeting place. // Lies über eine erfundene Jugendinitiative. // Uydurma bir gençlik girişimini okuyun.',
    r: 'mladi opcina akcija-ciscenja zapusten dozvola',
    v: [
      vb('urediti', 'uredim,urede,uredio', 'to do up|to tidy|to arrange // herrichten|gestalten // düzenlemek|elden geçirmek', { id: 'urediti-b2' }),
      n('birokratija', 'f', null, 'bureaucracy // die Bürokratie // bürokrasi'),
    ],
    rd: rd2('Dvorište koje je oživjelo', 'news',
      'Ovo je izmišljena priča, napisana kao primjer novinskog teksta.\n\nIza stare zgrade u jednom bosanskom gradiću godinama se nalazilo zapušteno dvorište: polomljene klupe, smeće i trava do koljena. „Svi smo prolazili pored i govorili da bi neko trebao nešto uraditi“, kaže sedamnaestogodišnja Nejla. „A onda smo shvatili da smo taj neko – mi.“\n\nGrupa od desetak srednjoškolaca osnovala je neformalnu inicijativu kako bi dvorište pretvorila u mjesto za druženje. Najteži dio, kažu, nije bio fizički rad, nego birokratija. Da bi dobili dozvolu općine, morali su napisati projekat, nacrtati plan i skupiti potpise stanara. Trebalo im je tri mjeseca.\n\nZa materijal su organizovali prikupljanje sredstava: prodavali su kolače na pijaci i pozvali lokalne firme da doniraju boju i drvo. Jedna stolarska radionica napravila je nove klupe besplatno.\n\nDvorište je uređeno za dva vikenda. Pomagali su i stariji stanari – jedni su sadili cvijeće, drugi kuhali kafu za volontere. „Najljepše je bilo što smo se upoznali s komšijama koje ranije nismo ni pozdravljali“, kaže Nejla.\n\nInicijativa sada planira ljetno kino na otvorenom. Za to će, priznaju, opet trebati dozvola.',
      [['oživjeti', 'to come to life // aufleben // canlanmak'], ['polomljen', 'broken // kaputt // kırık'], ['stanar', 'resident (of a building) // der Bewohner // sakin|kiracı'], ['stolarska radionica', 'carpentry workshop // die Tischlerei // marangoz atölyesi'], ['neformalan', 'informal // informell // gayriresmî']],
      [
        qi('O čemu govori tekst?', ['o mladima koji su vlastitom akcijom uredili zapušteno dvorište', 'o novoj zgradi koju je izgradila općina', 'o problemima s komšijama'], 0),
        qm('Šta je bio najteži dio projekta?', ['birokratija oko dozvole', 'fizički rad', 'loše vrijeme'], 0),
        qs('Koliko vremena im je trebalo za dozvolu?', ['tri mjeseca', 'dva vikenda', 'godinu dana'], 0),
        qt('Stariji stanari nisu htjeli pomoći.', 1),
        qv('„Shvatili smo da smo taj neko – mi“ znači da su …', ['prestali čekati da drugi nešto urade', 'otkrili ko je zagadio dvorište', 'tražili pomoć od općine'], 0),
      ]),
    x: [
      O('sentence_ordering', 'Order the steps of the initiative. // Ordne die Schritte. // Adımları sıralayın.', 'Osnivanje neformalne inicijative || Pisanje projekta i skupljanje potpisa || Dobijanje dozvole || Prikupljanje sredstava || Uređenje dvorišta'),
      C('main_idea', 'What was, according to Nejla, the most beautiful part? // Was war für Nejla das Schönste? // Nejla’ya göre en güzel kısım neydi?', ['getting to know neighbours // die Nachbarn kennenlernen // komşularla tanışmak', 'the new benches // die neuen Bänke // yeni banklar', 'the summer cinema // das Sommerkino // yaz sineması'], 0),
      I('complete_sentence', 'Complete: Da bi dobili dozvolu, morali su skupiti ___ stanara. // Ergänze. // Tamamlayın.', 'potpise'),
    ],
  },
  3: {
    i: 'Purpose clauses: kako bi, da bi, radi, s ciljem. // Finalsätze: kako bi, da bi, radi, s ciljem. // Amaç cümleleri: kako bi, da bi, radi, s ciljem.',
    r: 'cilj',
    v: [
      v('s ciljem', 'phrase', 'with the aim of // mit dem Ziel // … amacıyla', { reg: 'formal' }),
      v('u svrhu', 'phrase', 'for the purpose of // zum Zweck // … amacıyla', { reg: 'formal' }),
      v('kako se ne bi', 'phrase', 'so that … not // damit nicht // … olmasın diye'),
    ],
    s: [
      s('Akcija se organizuje kako bi se park očistio prije ljeta.', 'The campaign is being organised so that the park is cleaned before summer. // Die Aktion wird organisiert, damit der Park vor dem Sommer gereinigt wird. // Etkinlik, park yazdan önce temizlensin diye düzenleniyor.', 'kako bi se', { reg: 'formal' }),
      s('Plakate smo stavili visoko, kako ih ne bi pokvarila kiša.', 'We put the posters up high so the rain wouldn’t ruin them. // Wir hängten die Plakate hoch, damit der Regen sie nicht ruiniert. // Afişleri yağmur bozmasın diye yükseğe astık.', 'kako ih ne bi'),
    ],
    g: gn('bs-g-purpose-clauses-advanced', 'Purpose: da bi / kako bi + conditional (bih, bi, bismo …) agreeing with the subject: Došli smo da bismo pomogli. Impersonal/passive purpose with se: kako bi se park očistio. Negative: kako se ne bi / da ne bi. In formal texts also nominal purpose: radi + genitive (radi prikupljanja sredstava), s ciljem + genitive/infinitive (s ciljem podizanja svijesti), u svrhu + genitive. Don’t mix: *kako da bi. // Zweck: da bi / kako bi + Konditional; unpersönlich: kako bi se …; verneint: da ne bi; formell: radi + Gen., s ciljem, u svrhu. // Amaç: da bi / kako bi + şart; kişisiz: kako bi se …; olumsuz: da ne bi; resmî: radi + -in hali, s ciljem, u svrhu.',
      [['Udruženje je osnovano s ciljem zaštite starih zanata.', 'The association was founded with the aim of protecting traditional crafts. // Der Verein wurde zum Schutz alter Handwerke gegründet. // Dernek eski zanaatları korumak amacıyla kuruldu.']]),
    xa: 'o0 t1',
    x: [
      Z('multiple_blanks', 'Okupili smo se da ___ pomogli, a ne da ___ se slikali. :: bismo,bi,bi,smo', ['bismo', 'bi'], 'We gathered to help, not so that someone could take photos. // Wir kamen, um zu helfen, nicht für Fotos. // Yardım etmek için toplandık, fotoğraf çektirmek için değil.'),
      I('sentence_transformation', 'Formal (radi + genitive): “Organizujemo koncert da prikupimo sredstva.” → Organizujemo koncert radi … // Formell: // Resmî:', 'Organizujemo koncert radi prikupljanja sredstava.'),
      I('sentence_transformation', 'Negative purpose: “Rano smo krenuli. Nismo htjeli zakasniti.” → Rano smo krenuli da … // Verneinter Zweck: // Olumsuz amaç:', 'Rano smo krenuli da ne bismo zakasnili.|Rano smo krenuli kako ne bismo zakasnili.'),
      C('correct_sentence_selection', 'Which sentence is correct? // Welcher Satz ist korrekt? // Hangisi doğru?', ['Volonteri su došli kako bi pomogli.', 'Volonteri su došli kako da bi pomogli.', 'Volonteri su došli kako bih pomogli.'], 0),
    ],
  },
  4: {
    i: 'Listen to the audio of an invented campaign video about blood donation. // Hör den Ton eines erfundenen Kampagnenvideos zum Blutspenden. // Kan bağışıyla ilgili uydurma bir kampanya videosunun sesini dinleyin.',
    r: 'solidarnost slogan',
    v: [
      n('darivanje krvi', 'n', null, 'blood donation // die Blutspende // kan bağışı'),
      n('davalac krvi', 'm', 'davaoci krvi', 'blood donor // der Blutspender // kan bağışçısı', { n: 'Also: darovatelj krvi; f. davateljica. // Auch: darovatelj krvi. // Ayrıca: darovatelj krvi.' }),
      v('spasiti život', 'phrase', 'to save a life // ein Leben retten // hayat kurtarmak'),
    ],
    s: [
      s('Slogan kampanje je kratak: „Jedan sat za jedan život.“', 'The campaign slogan is short: “One hour for one life.” // Der Slogan ist kurz: „Eine Stunde für ein Leben.“ // Kampanyanın sloganı kısa: “Bir hayat için bir saat.”', 'Slogan'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'Who is the video mainly addressed to? // An wen richtet sich das Video? // Video esas olarak kime sesleniyor?', ['young people who have never given blood // junge Menschen, die noch nie gespendet haben // hiç kan vermemiş gençler', 'doctors // Ärzte // doktorlar', 'pensioners // Rentner // emekliler'], 0, { i: LISTEN, a: 'Ovo je izmišljen kampanjski spot. Ti si mlad, zdrav i stalno nemaš vremena. Razumijemo. Ali da li znaš da darivanje krvi traje manje od sat vremena? Nikad nisi dao krv? Nema problema – osoblje će ti sve objasniti. Svaki davalac krvi može nekome spasiti život, a da nikad ne sazna kome. Jedan sat za jedan život. Dođi u subotu, pridruži nam se.' }),
      C('speaker_intention', 'Why does the speaker say “we understand”? // Warum sagt der Sprecher „wir verstehen“? // Konuşmacı neden “anlıyoruz” diyor?', ['to take the listener’s excuse seriously before answering it // um die Ausrede ernst zu nehmen und dann zu entkräften // dinleyicinin bahanesini ciddiye alıp sonra yanıtlamak için', 'to apologise // um sich zu entschuldigen // özür dilemek için', 'to end the video // um das Video zu beenden // videoyu bitirmek için'], 0, { a: 'Ti si mlad, zdrav i stalno nemaš vremena. Razumijemo.' }),
      I('listen_type', I2.listen, 'Svaki davalac krvi može nekome spasiti život.', { a: 'Svaki davalac krvi može nekome spasiti život.' }),
      C('listen_select', 'How long does donating take? // Wie lange dauert die Spende? // Bağış ne kadar sürüyor?', ['less than an hour // weniger als eine Stunde // bir saatten az', 'a whole day // einen ganzen Tag // bütün bir gün', 'ten minutes // zehn Minuten // on dakika'], 0, { a: 'Darivanje krvi traje manje od sat vremena.' }),
    ],
  },
  5: {
    i: 'Organising a clean-up campaign: tasks, logistics, problems. // Eine Aufräumaktion organisieren. // Bir temizlik etkinliği düzenlemek.',
    r: 'sponzor drustvene-mreze',
    v: [
      n('organizator', 'm', 'organizatori', 'organiser // der Organisator // düzenleyici|organizatör', { n: 'Feminine: organizatorica. // Weiblich: organizatorica. // Dişil: organizatorica.' }),
      n('plakat', 'm', 'plakati', 'affiche // das Plakat // afiş'),
      n('letak', 'm', 'leci', 'flyer|leaflet // das Flugblatt // broşür|el ilanı'),
      v('preuzeti na sebe', 'phrase', 'to take on (a task) // übernehmen // üstlenmek'),
    ],
    d: dl('Organizujemo akciju // Wir organisieren eine Aktion // Bir etkinlik düzenliyoruz', 'Three volunteers plan a riverbank clean-up (invented). // Drei Freiwillige planen eine Uferreinigung (erfunden). // Üç gönüllü nehir kıyısı temizliği planlıyor (uydurma).', [
      ['Selma', 'Dakle, akcija je u subotu u devet. Ko preuzima na sebe plakate i letke?', 'So, the campaign is on Saturday at nine. Who takes on the posters and flyers? // Also, die Aktion ist Samstag um neun. Wer übernimmt Plakate und Flyer? // Evet, etkinlik cumartesi saat dokuzda. Afişleri ve broşürleri kim üstleniyor?'],
      ['Harun', 'Ja ću. Ali iskreno, mladi danas ne čitaju letke – bolje da sve objavimo na društvenim mrežama.', 'I will. But honestly, young people don’t read flyers today – better to post everything on social media. // Ich. Aber ehrlich, junge Leute lesen keine Flyer – besser alles in sozialen Netzwerken. // Ben. Ama açıkçası gençler artık broşür okumuyor – her şeyi sosyal medyada paylaşalım.'],
      ['Ivana', 'Uradimo oboje. Stariji ljudi iz naselja nisu na mrežama, a i oni bi mogli doći.', 'Let’s do both. Older people in the neighbourhood aren’t on social media, and they might come too. // Machen wir beides. Ältere im Viertel sind nicht online, und sie könnten auch kommen. // İkisini de yapalım. Mahalledeki yaşlılar sosyal medyada değil, onlar da gelebilir.'],
      ['Selma', 'Dobro. Što se tiče rukavica i vreća – javila se jedna firma kao sponzor.', 'Good. As for gloves and bags – a company has offered to sponsor them. // Gut. Was Handschuhe und Säcke angeht – eine Firma hat sich als Sponsor gemeldet. // Güzel. Eldiven ve torbalara gelince – bir firma sponsor olmak istedi.'],
      ['Harun', 'A ko odvozi smeće? Prošli put smo skupili sto vreća i niko ih nije odvezao tri dana.', 'And who takes the rubbish away? Last time we collected a hundred bags and nobody picked them up for three days. // Und wer fährt den Müll weg? Letztes Mal lagen hundert Säcke drei Tage herum. // Peki çöpü kim götürecek? Geçen sefer yüz torba topladık, üç gün kimse almadı.'],
      ['Ivana', 'Ja ću danas nazvati komunalno preduzeće i tražiti pismenu potvrdu, kako se to ne bi ponovilo.', 'I’ll call the municipal utility today and ask for written confirmation, so that doesn’t happen again. // Ich rufe heute die Stadtwerke an und bitte um schriftliche Bestätigung, damit das nicht wieder passiert. // Bugün belediye hizmet şirketini arayıp yazılı onay isteyeceğim, bu tekrar olmasın diye.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Why does Ivana want flyers as well as social media? // Warum will Ivana auch Flyer? // Ivana neden broşür de istiyor?', ['to reach older residents who aren’t online // um ältere Anwohner zu erreichen, die nicht online sind // çevrimiçi olmayan yaşlı sakinlere ulaşmak için', 'because flyers are cheaper // weil Flyer billiger sind // broşürler daha ucuz olduğu için', 'because the sponsor wants it // weil der Sponsor es will // sponsor istediği için'], 0),
      C('dialogue_comprehension', 'What went wrong last time? // Was lief letztes Mal schief? // Geçen sefer ne ters gitti?', ['the rubbish bags were not collected for three days // die Säcke wurden drei Tage nicht abgeholt // torbalar üç gün toplanmadı', 'nobody came // niemand kam // kimse gelmedi', 'it rained // es regnete // yağmur yağdı'], 0),
      C('scenario_decision', 'Only five volunteers have signed up, the campaign is in three days. What do you do first? // Nur fünf Freiwillige, Aktion in drei Tagen. // Sadece beş gönüllü kayıtlı, etkinlik üç gün sonra.', ['Lično pozvati prijatelje, škole i udruženja iz naselja.', 'Otkazati akciju.', 'Čekati da se ljudi sami jave.'], 0),
    ],
  },
  6: {
    i: 'Formal appeals: “Pozivamo sve građane …”, “Molimo Vas …”. // Formelle Aufrufe. // Resmî çağrılar.',
    r: 'pozvati pridruziti-se',
    v: [
      n('apel', 'm', 'apeli', 'appeal // der Appell|Aufruf // çağrı', { reg: 'formal' }),
      v('pozivamo sve', 'phrase', 'we invite everyone|we call on everyone // wir rufen alle auf // herkesi davet ediyoruz', { reg: 'formal' }),
      v('najljubaznije molimo', 'phrase', 'we kindly request // wir bitten höflichst // rica ederiz', { reg: 'formal' }),
      v('svojim učešćem', 'phrase', 'by your participation // durch Ihre Teilnahme // katılımınızla', { reg: 'formal' }),
    ],
    s: [
      s('Pozivamo sve građane da svojim učešćem podrže akciju darivanja krvi.', 'We call on all citizens to support the blood donation campaign by taking part. // Wir rufen alle Bürger auf, die Blutspendeaktion durch ihre Teilnahme zu unterstützen. // Tüm vatandaşları katılımlarıyla kan bağışı kampanyasını desteklemeye davet ediyoruz.', 'Pozivamo sve', { reg: 'formal' }),
      s('Najljubaznije molimo posjetioce da ne ostavljaju otpad u parku.', 'We kindly ask visitors not to leave waste in the park. // Wir bitten die Besucher höflichst, keinen Abfall im Park zu hinterlassen. // Ziyaretçilerden parka atık bırakmamalarını rica ederiz.', 'Najljubaznije molimo', { reg: 'formal' }),
    ],
    g: gn('bs-g-formal-register', 'Formal appeals use the 1st person plural of the institution (pozivamo, molimo, obavještavamo), the formal “Vi/Vas” with a capital letter in letters, and da + present after verbs of asking (Molimo Vas da potpišete). Typical elements: addressee (Poštovani građani, Dragi sugrađani), reason, concrete action, time and place, thanks in advance (Unaprijed zahvaljujemo). Nominal style (svojim učešćem, radi zaštite …) increases formality; too much makes it stiff. // Formelle Aufrufe: 1. Pl. der Institution, „Vi/Vas“ groß, da + Präsens; Anrede, Grund, Handlung, Zeit/Ort, Dank im Voraus. // Resmî çağrılar: kurumun 1. çoğul şahsı, büyük harfle “Vi/Vas”, da + şimdiki zaman; hitap, gerekçe, eylem, zaman/yer, şimdiden teşekkür.',
      [['Dragi sugrađani, pozivamo Vas da nam se pridružite u subotu u 9 sati ispred škole.', 'Dear fellow citizens, we invite you to join us on Saturday at 9 a.m. in front of the school. // Liebe Mitbürger, wir laden Sie ein, sich uns am Samstag um 9 Uhr vor der Schule anzuschließen. // Sevgili hemşehrilerimiz, sizi cumartesi saat 9’da okulun önünde bize katılmaya davet ediyoruz.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Formal appeal: “Dođite u subotu!” → Pozivamo Vas da … // Formell: // Resmî:', 'Pozivamo Vas da dođete u subotu.'),
      C('correct_sentence_selection', 'Which sentence fits a municipal notice? // Welcher Satz passt in eine Gemeindemitteilung? // Hangisi belediye duyurusuna uyar?', ['Molimo građane da otpad odlažu isključivo u kontejnere.', 'Ljudi, ne bacajte smeće bilo gdje, molim vas!', 'Ko baci smeće, taj je baš bezveze.'], 0),
      O('sentence_ordering', 'Put the parts of an appeal in order. // Ordne die Teile des Aufrufs. // Çağrının bölümlerini sıralayın.', 'Dragi sugrađani, || u našem naselju park je sve zapušteniji. || Pozivamo Vas da nam se pridružite u akciji čišćenja || u subotu u 9 sati kod fontane. || Unaprijed zahvaljujemo!'),
      Z('fill_blank', 'Unaprijed ___ na podršci! :: zahvaljujemo,hvalimo,zahvaljujete', ['zahvaljujemo'], 'Thank you in advance for your support! // Vielen Dank im Voraus für Ihre Unterstützung! // Desteğiniz için şimdiden teşekkür ederiz!'),
    ],
  },
  7: {
    i: 'Culture: “moba” and other traditions of mutual help. // Kultur: „Moba“ und andere Traditionen gegenseitiger Hilfe. // Kültür: “moba” ve diğer yardımlaşma gelenekleri.',
    r: 'komsiluk solidarnost',
    v: [
      n('moba', 'f', 'mobe', 'moba (traditional collective neighbourly work) // die Moba (gemeinschaftliche Nachbarschaftsarbeit) // moba (geleneksel imece)'),
      n('uzajamna pomoć', 'f', null, 'mutual help // die gegenseitige Hilfe // yardımlaşma'),
      v('dug se vraća', 'phrase', 'a favour is returned // man revanchiert sich // iyilik karşılıksız kalmaz', { reg: 'colloquial' }),
    ],
    c: 'In traditional village life in Bosnia and Herzegovina (as in other parts of the Balkans), “moba” was a form of collective, unpaid neighbourly work: neighbours and relatives gathered to help one family harvest, mow hay, build or roof a house. The host family provided food and drink, and the work often ended with music and socialising; the help was returned when another family needed it. Similar customs are known under other names, and comparable traditions exist in many countries (in Turkish, for example, “imece”). Today moba is rarer, but the idea lives on in neighbourhood help, in collecting money for someone’s medical treatment, and in volunteer campaigns. (Details may vary by region – to be checked by a reviewer.) // Im traditionellen Dorfleben in BiH (wie anderswo auf dem Balkan) war die „Moba“ unbezahlte Gemeinschaftsarbeit: Nachbarn und Verwandte halfen einer Familie bei Ernte, Heuernte oder Hausbau. Die Gastgeber sorgten für Essen und Trinken, oft endete die Arbeit mit Musik; die Hilfe wurde später erwidert. Ähnliches gibt es in vielen Ländern (türkisch „imece“). Heute ist die Moba seltener, aber die Idee lebt in Nachbarschaftshilfe, Spendensammlungen für Behandlungen und Freiwilligenaktionen weiter. (Regional unterschiedlich – noch zu prüfen.) // BiH’deki geleneksel köy yaşamında (Balkanların başka yerlerinde olduğu gibi) “moba”, ücretsiz ortak komşu çalışmasıydı: komşular ve akrabalar bir ailenin hasadına, ot biçmesine, ev yapımına yardım ederdi. Ev sahibi yemek ve içecek sunar, iş çoğu zaman müzikle biterdi; yardım daha sonra karşılık olarak geri verilirdi. Benzer gelenekler birçok ülkede var (Türkçede “imece”). Bugün moba daha seyrek, ama düşüncesi komşu yardımında, birinin tedavisi için para toplamada ve gönüllü etkinliklerde yaşıyor. (Bölgeye göre değişebilir – gözden geçirilmelidir.)',
    s: [
      s('Na mobi se nekad okupljalo pola sela, a domaćini su spremali ručak za sve.', 'In the old days half the village would gather for a moba, and the hosts would cook lunch for everyone. // Früher kam zur Moba das halbe Dorf, und die Gastgeber kochten für alle. // Eskiden mobaya köyün yarısı toplanır, ev sahipleri herkese yemek hazırlardı.', 'mobi'),
      s('Uzajamna pomoć među komšijama i danas je važna, posebno u manjim mjestima.', 'Mutual help among neighbours is still important today, especially in smaller places. // Gegenseitige Hilfe unter Nachbarn ist auch heute wichtig, besonders in kleinen Orten. // Komşular arası yardımlaşma bugün de önemli, özellikle küçük yerlerde.', 'Uzajamna pomoć'),
    ],
    xa: 'r0 t1',
    x: [
      C('short_reading', 'Šta su dobijali oni koji su pomagali na mobi?', ['hranu, piće i pomoć kad njima zatreba', 'platu', 'ništa, i nisu se družili'], 0, { p: 'Na mobi se radilo besplatno. Domaćini su spremali hranu i piće, a kada je drugoj porodici trebala pomoć, i ona je dobijala mobu.' }),
      C('true_false', 'Moba was paid work organised by the municipality. // Die Moba war bezahlte Gemeindearbeit. // Moba belediyenin düzenlediği ücretli bir işti.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
      P('answer_spoken_question', { q: 'Is there a tradition like moba (e.g. imece, Nachbarschaftshilfe) in your country? Describe it in 4–5 sentences and compare. // Gibt es so etwas bei euch? Vergleiche. // Ülkenizde moba gibi bir gelenek var mı? Karşılaştırın.', m: 'Kod nas postoji nešto slično – zove se imece. I kod nas su ljudi na selu nekad zajedno radili, na primjer kod žetve, a domaćin je spremao jelo. Razlika je možda u tome što je danas u gradovima to rijetko. Ali kada nekome izgori kuća ili treba skupiti novac za operaciju, ljudi se i danas brzo organizuju. Mislim da je ideja ista: danas ja tebi, sutra ti meni.' }),
    ],
  },
  8: {
    i: 'Write a petition. // Schreib eine Petition. // Bir dilekçe/kampanya metni yazın.',
    r: 'potpis potpisati peticija',
    v: [
      v('mi, dolje potpisani', 'phrase', 'we, the undersigned // wir, die Unterzeichnenden // biz, aşağıda imzası bulunanlar', { reg: 'formal' }),
      v('zahtijevamo da', 'phrase', 'we demand that // wir fordern, dass // … talep ediyoruz', { reg: 'formal' }),
    ],
    s: [
      s('Mi, dolje potpisani stanari naselja, zahtijevamo da se postavi semafor kod škole.', 'We, the undersigned residents of the neighbourhood, demand that traffic lights be installed by the school. // Wir, die unterzeichnenden Anwohner, fordern eine Ampel an der Schule. // Biz, aşağıda imzası bulunan mahalle sakinleri, okulun yanına trafik ışığı konmasını talep ediyoruz.', 'dolje potpisani', { reg: 'formal' }),
    ],
    xa: 't0',
    x: [
      W('formal_email', 'Write a petition (150–180 words) to your municipality about a local problem (e.g. a dangerous crossing, a neglected park, no bike lanes). Include: addressee, description of the problem, purpose clauses (kako bi …, radi …), a concrete demand, a polite closing and a line for signatures. Use invented but realistic details – no invented statistics. // Schreib eine Petition (150–180 Wörter) an die Gemeinde. // Belediyeye bir dilekçe yazın (150–180 kelime).', 150, 180,
        'Općinskom vijeću Općine (izmišljeno mjesto)\n\nPredmet: Peticija za siguran pješački prelaz kod Osnovne škole „Sunce“\n\nPoštovani,\n\nmi, dolje potpisani roditelji i stanari naselja, obraćamo Vam se zbog sigurnosti djece na putu do škole. Pješački prelaz kod škole nalazi se odmah iza krivine, pa vozači djecu vide tek u posljednjem trenutku. Automobili često voze brže nego što je dozvoljeno, posebno ujutro.\n\nZahtijevamo da se kod škole postavi semafor ili barem uspornik, kao i jasna signalizacija, kako bi se smanjila brzina vozila i kako bi djeca mogla bezbjedno preći cestu. Predlažemo i da se radi bolje vidljivosti ukloni žbunje pored prelaza.\n\nSvjesni smo da Općina ima mnogo obaveza, ali vjerujemo da je sigurnost djece prioritet. Molimo Vas da našu peticiju razmotrite na sljedećoj sjednici.\n\nUnaprijed zahvaljujemo.\n\nIme i prezime | Adresa | Potpis',
        ck2('formal', 'Concrete demand and purpose clauses. // Konkrete Forderung und Finalsätze. // Somut talep ve amaç cümleleri.', 'facts', 'len'), { rubric: ['task', 'structure', 'formality', 'grammar'] }),
      C('appropriate_response', 'Which sentence is the best opening of a petition? // Welcher Satz eröffnet eine Petition am besten? // Hangisi dilekçe için en iyi giriştir?', ['Obraćamo Vam se zbog problema koji svakodnevno pogađa stanare našeg naselja.', 'Hej, imamo jedan problem.', 'Općina ništa ne radi, sramota!'], 0),
    ],
  },
  9: {
    i: 'Motivate people to volunteer: a short speech. // Menschen zum Ehrenamt motivieren: eine kurze Rede. // İnsanları gönüllülüğe teşvik etmek: kısa bir konuşma.',
    r: 'motivacija volontirati',
    v: [
      vb('motivirati', 'motiviram,motiviraju,motivirao', 'to motivate // motivieren // motive etmek'),
      v('pridružite nam se', 'phrase', 'join us // schließen Sie sich uns an // bize katılın'),
    ],
    s: [
      s('Ne treba vam iskustvo, samo dobra volja – pridružite nam se!', 'You don’t need experience, just good will – join us! // Sie brauchen keine Erfahrung, nur guten Willen – machen Sie mit! // Deneyime gerek yok, sadece iyi niyet – bize katılın!', 'pridružite nam se'),
    ],
    xa: 'r0 t0',
    x: [
      P('presentation', { q: 'Give a 1.5-minute speech at a school or university to motivate people to volunteer for an (invented) project: what it is, why it matters, what volunteers get out of it, how to join. Use purpose clauses and a formal or semi-formal appeal. // Halte eine 1,5-minütige Motivationsrede. // 1,5 dakikalık bir motivasyon konuşması yapın.', m: 'Dragi studenti, kratko ću vam predstaviti projekat „Čitam ti“ – izmišljeni primjer jedne volonterske inicijative. Jednom sedmično volonteri posjećuju starije osobe koje žive same i čitaju im novine ili knjige. Zvuči jednostavno, ali za nekoga je to jedini razgovor u sedmici. Zašto bi se pridružili? Prvo, da biste nekome uljepšali dan. Drugo, naučit ćete slušati – a to je vještina koja vam treba u svakom poslu. I treće, upoznat ćete ljude s nevjerovatnim životnim pričama. Ne treba vam iskustvo, samo jedan sat sedmično i dobra volja. Pozivamo vas da se prijavite poslije predavanja – pridružite nam se!' }, { rubric: ['task', 'structure', 'coherence', 'grammar'] }),
      C('appropriate_response', 'A student says: “Nemam vremena za volontiranje.” A motivating reply: // Ein Student hat keine Zeit. Motivierende Antwort: // Bir öğrenci zamanı olmadığını söylüyor. Motive edici cevap:', ['Razumijem – zato tražimo samo jedan sat sedmično, kad tebi odgovara.', 'Onda nisi dobar čovjek.', 'Nema veze, ne trebaš nam.'], 0),
    ],
  },
  10: {
    i: 'Review: civil society, purpose clauses, formal appeals. // Wiederholung: Zivilgesellschaft, Finalsätze, formelle Aufrufe. // Tekrar: sivil toplum, amaç cümleleri, resmî çağrılar.',
    r: '*', xm: 6,
    s: [
      s('Udruženje je osnovano radi zaštite prava starijih osoba.', 'The association was founded to protect the rights of older people. // Der Verein wurde zum Schutz der Rechte älterer Menschen gegründet. // Dernek yaşlıların haklarını korumak amacıyla kuruldu.', 'radi zaštite'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Osoba koja daje novac za humanitarni projekat zove se ___.', ['donator', 'aktivista', 'organizator'], 0),
      I('sentence_transformation', 'Purpose: “Skupljamo potpise. Želimo spasiti park.” → Skupljamo potpise kako bismo … // Zweck: // Amaç:', 'Skupljamo potpise kako bismo spasili park.'),
      C('antonym_selection', 'dobrovoljni ↔ ?', ['obavezni', 'humanitarni', 'slobodni'], 0, { i: I2.ant }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Duyduğunuzu yazın.', 'Pozivamo sve građane da nam se pridruže u akciji čišćenja.', { a: 'Pozivamo sve građane da nam se pridruže u akciji čišćenja.' }),
      C('listen_select', 'What has changed? // Was hat sich geändert? // Ne değişti?', ['the meeting point // der Treffpunkt // buluşma yeri', 'the date // das Datum // tarih', 'the sponsor // der Sponsor // sponsor'], 0, { i: LISTEN, a: 'Ovo je izmišljena obavijest. Akcija sadnje drveća održat će se u subotu, kako je planirano, ali je mjesto okupljanja promijenjeno: nalazimo se kod ulaza u gradski park, a ne kod škole.' }),
    ],
  },
};
