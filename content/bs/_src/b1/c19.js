// B1 c19 Odnosi – Relationships
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF, WHICH, FORM, LISTEN, ck } = require('./x');

module.exports = {
  1: {
    i: 'Love and friendship: to fall in love, trust, engagement, to break up … // Liebe und Freundschaft: sich verlieben, Vertrauen, Verlobung, sich trennen … // Aşk ve arkadaşlık: âşık olmak, güven, nişan, ayrılmak …',
    v: [
      vb('zaljubiti se', 'zaljubim se,zaljube se,zaljubio se', 'to fall in love // sich verlieben // âşık olmak', { n: 'zaljubiti se u + accusative: zaljubio se u nju. // + u + Akk. // u + belirtme.' }),
      v('zaljubljen', 'adjective', 'in love // verliebt // âşık', { f: { f: 'zaljubljena', n: 'zaljubljeno' } }),
      n('povjerenje', 'n', null, 'trust // das Vertrauen // güven'),
      n('ljubomora', 'f', null, 'jealousy // die Eifersucht // kıskançlık'),
      vb('raskinuti', 'raskinem,raskinu,raskinuo', 'to break up // Schluss machen|sich trennen // ayrılmak (sevgililer)'),
      n('vjerenica', 'f', 'vjerenice', 'fiancée // die Verlobte // nişanlı (kadın)', { n: 'Male: vjerenik. // Männlich: vjerenik. // Erkek: vjerenik.' }),
      n('bračni par', 'm', 'bračni parovi', 'married couple // das Ehepaar // evli çift'),
      vb('zabavljati se', 'zabavljam se,zabavljaju se,zabavljao se', 'to be going out (with someone)|to date // miteinander gehen|zusammen sein // çıkmak (biriyle)', { n: 'Also: to have fun. Zabavljaju se dvije godine = they have been dating for two years. // Auch: sich amüsieren. // Ayrıca: eğlenmek.' }),
      n('nesporazum', 'm', 'nesporazumi', 'misunderstanding // das Missverständnis // yanlış anlama'),
      n('podrška', 'f', null, 'support // die Unterstützung // destek'),
    ],
    s: [
      s('Zaljubili su se na prvi pogled, na fakultetu.', 'They fell in love at first sight, at university. // Sie verliebten sich auf den ersten Blick, an der Uni. // Üniversitede ilk görüşte âşık oldular.', 'Zaljubili su se'),
      s('Bez povjerenja nema dobre veze.', 'Without trust there’s no good relationship. // Ohne Vertrauen keine gute Beziehung. // Güven olmadan iyi bir ilişki olmaz.', 'povjerenja'),
      s('Amra i Damir se zabavljaju već tri godine.', 'Amra and Damir have been going out for three years. // Amra und Damir sind schon drei Jahre zusammen. // Amra ile Damir üç yıldır çıkıyor.', 'zabavljaju'),
      s('To je bio samo nesporazum, ne ljuti se.', 'That was just a misunderstanding, don’t be angry. // Das war nur ein Missverständnis, sei nicht böse. // Bu sadece bir yanlış anlamaydı, kızma.', 'nesporazum'),
    ],
    xa: 'o0 t1 d3',
    x: [
      M('word_matching', [['povjerenje', 'trust // Vertrauen // güven'], ['ljubomora', 'jealousy // Eifersucht // kıskançlık'], ['raskinuti', 'to break up // Schluss machen // ayrılmak'], ['podrška', 'support // Unterstützung // destek']]),
      O('sentence_ordering', 'Put the stages of a love story in order. // Bring die Phasen einer Liebesgeschichte in Reihenfolge. // Bir aşk hikâyesinin aşamalarını sıraya koyun.', 'Upoznali su se na rođendanu. || Zaljubili su se. || Počeli su se zabavljati. || Zaručili su se. || Vjenčali su se.'),
      C('vocabulary_in_context', 'Njen ___ ju je zaprosio na Vrelu Bosne. // … // …', ['vjerenik', 'nesporazum', 'bračni par'], 0),
    ],
  },
  2: {
    i: 'Each other: reciprocal se and jedan drugog. // Einander: reziprokes se und jedan drugog. // Birbirini: karşılıklı se ve jedan drugog.',
    v: [
      v('jedan drugog', 'phrase', 'each other // einander // birbirini', { n: 'Declines: jedan drugom, jedan s drugim; mixed: jedno drugo. // Dekliniert. // Çekimlenir.' }),
      vb('svađati se', 'svađam se,svađaju se,svađao se', 'to quarrel|to argue // sich streiten // kavga etmek|tartışmak'),
      vb('dopisivati se', 'dopisujem se,dopisuju se,dopisivao se', 'to correspond|to text each other // sich schreiben // yazışmak'),
    ],
    s: [
      s('Volimo se i poštujemo.', 'We love and respect each other. // Wir lieben und respektieren einander. // Birbirimizi seviyor ve sayıyoruz.', 'Volimo se'),
      s('Selma i Lejla se poznaju od vrtića.', 'Selma and Lejla have known each other since nursery. // Selma und Lejla kennen sich seit dem Kindergarten. // Selma ile Lejla anaokulundan beri tanışıyor.', 'se poznaju'),
      s('Brat i sestra se stalno svađaju, ali ne mogu jedno bez drugog.', 'The brother and sister argue all the time, but they can’t live without each other. // Bruder und Schwester streiten ständig, aber können nicht ohne einander. // Kardeşler sürekli kavga ediyor ama birbirleri olmadan yapamıyorlar.', 'jedno bez drugog'),
      s('Godinama smo se dopisivali prije nego što smo se upoznali.', 'We wrote to each other for years before we met. // Wir haben uns jahrelang geschrieben, bevor wir uns kennenlernten. // Tanışmadan önce yıllarca yazıştık.', 'smo se dopisivali'),
    ],
    g: gn('bs-g-reciprocal-se', 'With a plural subject, se can mean “each other”: Volimo se. Poznaju se. When a preposition or another case is needed: jedan drugog / jedni druge / jedno drugo (mixed): razgovaraju jedan s drugim, pomažu jedni drugima, ne mogu jedno bez drugog. // Bei Pluralsubjekt kann se „einander“ bedeuten. Mit Präposition oder anderem Kasus: jedan drugog / jedno drugo. // Çoğul özneyle se “birbirini” anlamına gelebilir. Edatla ya da başka hâlle: jedan drugog / jedno drugo.',
      [['Nakon svađe dugo nisu razgovarali jedno s drugim.', 'After the argument they didn’t talk to each other for a long time. // Nach dem Streit sprachen sie lange nicht miteinander. // Kavgadan sonra uzun süre birbirleriyle konuşmadılar.']]),
    xa: 'o1 t0',
    x: [
      C('correct_sentence_selection', WHICH, ['Često se čujemo telefonom.', 'Često čujemo jedan drugog se telefonom.', 'Često se čujemo jedan drugog.'], 0),
      Z('fill_blank', 'Komšije u našem ulazu pomažu jedni ___.', ['drugima :: drugima,druge,drugim'], 'The neighbours in our entrance help each other. // Die Nachbarn in unserem Eingang helfen einander. // Girişimizdeki komşular birbirine yardım ediyor.', { i: FORM }),
      I('translate_sentence', 'Translate: “We see each other every weekend.” // Übersetze: „Wir sehen uns jedes Wochenende.“ // Çevirin: “Her hafta sonu görüşüyoruz.”', 'Vidimo se svaki vikend.|Viđamo se svaki vikend.|Svaki vikend se vidimo.|Svaki vikend se viđamo.'),
      C('case_selection', 'Ana i Edin misle jedno na ___. // … // …', ['drugo', 'drugog', 'drugom'], 0, { i: FORM, x: 'misliti na + accusative; mixed pair → jedno na drugo. // misliti na + Akk.; gemischt. // misliti na + belirtme; karma.' }),
    ],
  },
  3: {
    i: 'Emir and Lejla argue – and make up. // Emir und Lejla streiten – und versöhnen sich. // Emir ile Lejla tartışıyor – ve barışıyor.',
    v: [
      vb('uvrijediti se', 'uvrijedim se,uvrijede se,uvrijedio se', 'to take offence|to be hurt // beleidigt sein // gücenmek|alınmak'),
      v('nije fer', 'phrase', 'it’s not fair // das ist nicht fair // bu adil değil'),
      v('nisam tako mislio', 'phrase', 'I didn’t mean it like that // so habe ich es nicht gemeint // öyle demek istemedim'),
    ],
    d: dl('An argument // Ein Streit // Bir tartışma', 'Emir forgot that he and Lejla had plans tonight. // Emir hat vergessen, dass er und Lejla heute Abend Pläne hatten. // Emir, Lejla ile bu akşam planları olduğunu unuttu.', [
      ['Lejla', 'Emire, gdje si? Čekam te već sat vremena ispred kina.', 'Emir, where are you? I’ve been waiting for you in front of the cinema for an hour. // Emir, wo bist du? Ich warte seit einer Stunde vor dem Kino auf dich. // Emir, neredesin? Bir saattir sinemanın önünde seni bekliyorum.'],
      ['Emir', 'Joj … potpuno sam zaboravio. Ostao sam duže na poslu.', 'Oh no … I completely forgot. I stayed longer at work. // Oje … ich habe es völlig vergessen. Ich bin länger im Büro geblieben. // Eyvah … tamamen unuttum. İşte geç kaldım.'],
      ['Lejla', 'Opet posao. Nije fer, Emire. Uvijek je posao važniji.', 'Work again. It’s not fair, Emir. Work is always more important. // Schon wieder die Arbeit. Das ist nicht fair, Emir. Die Arbeit ist immer wichtiger. // Yine iş. Bu adil değil Emir. İş hep daha önemli.'],
      ['Emir', 'Nisam tako mislio. Znaš da mi je stalo do tebe.', 'I didn’t mean it like that. You know I care about you. // So habe ich es nicht gemeint. Du weißt, dass du mir wichtig bist. // Öyle demek istemedim. Senin benim için önemli olduğunu biliyorsun.'],
      ['Lejla', 'Onda bi bar mogao poslati poruku. Da sam ja tebe ovako ostavila, ti bi se uvrijedio.', 'Then you could at least send a message. If I had left you like this, you’d be hurt. // Dann könntest du wenigstens eine Nachricht schicken. Hätte ich dich so stehen lassen, wärst du beleidigt. // O zaman en azından mesaj atabilirdin. Ben seni böyle bıraksaydım sen alınırdın.'],
      ['Emir', 'Imaš pravo. Izvini, stvarno. Šta kažeš da sutra odemo na večeru, ja častim? I telefon će biti isključen.', 'You’re right. I’m sorry, really. What do you say we go to dinner tomorrow, my treat? And my phone will be off. // Du hast recht. Entschuldige, wirklich. Was hältst du davon, wenn wir morgen essen gehen, ich lade ein? Und das Handy bleibt aus. // Haklısın. Gerçekten özür dilerim. Yarın yemeğe gitsek, benden? Telefon da kapalı olacak.'],
      ['Lejla', 'Hm … Dobro. Ali ako opet zaboraviš …', 'Hm … OK. But if you forget again … // Hm … Gut. Aber wenn du es wieder vergisst … // Hm … Tamam. Ama yine unutursan …'],
      ['Emir', 'Neću, obećavam. Hajde da se dogovorimo: ja ću staviti podsjetnik, a ti me nazovi ako kasnim.', 'I won’t, I promise. Let’s agree: I’ll set a reminder, and you call me if I’m late. // Werde ich nicht, versprochen. Abgemacht: Ich stelle eine Erinnerung ein, und du rufst an, wenn ich zu spät bin. // Unutmayacağım, söz. Anlaşalım: ben hatırlatıcı kuracağım, sen de geç kalırsam beni ara.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Why is Lejla angry? // Warum ist Lejla wütend? // Lejla neden kızgın?', ['Emir forgot their plans and didn’t call. // Emir hat ihre Pläne vergessen und nicht angerufen. // Emir planlarını unuttu ve aramadı.', 'Emir went to the cinema without her. // Emir ging ohne sie ins Kino. // Emir onsuz sinemaya gitti.', 'Emir lost his job. // Emir hat seinen Job verloren. // Emir işini kaybetti.'], 0),
      C('dialogue_comprehension', 'How does Emir try to make up? // Wie versucht Emir, es wiedergutzumachen? // Emir nasıl telafi etmeye çalışıyor?', ['He invites her to dinner and promises to turn off his phone. // Er lädt sie zum Essen ein und verspricht, das Handy auszuschalten. // Onu yemeğe davet ediyor ve telefonu kapatmaya söz veriyor.', 'He buys her flowers. // Er kauft ihr Blumen. // Ona çiçek alıyor.', 'He blames his boss. // Er gibt dem Chef die Schuld. // Patronunu suçluyor.'], 0),
      C('speaker_intention', '“Da sam ja tebe ovako ostavila, ti bi se uvrijedio.” – Lejla wants Emir to … // Lejla will, dass Emir … // Lejla, Emir’in … istiyor.', ['see the situation from her side // die Lage aus ihrer Sicht sieht // durumu onun açısından görmesini', 'leave // geht // gitmesini', 'call his boss // seinen Chef anruft // patronunu aramasını'], 0),
      C('appropriate_response', '„Nije fer, uvijek kasniš!“ – Best answer to calm the situation: // Beste Antwort zur Beruhigung: // Durumu yatıştırmak için en iyi cevap:', ['Imaš pravo, izvini. Šta mogu uraditi da ti se iskupim?', 'I ti kasniš!', 'Baš me briga.'], 0),
    ],
  },
  4: {
    r: 'na-tvom-mjestu redakcija',
    i: 'Read a letter to an advice column and the answer. // Lies einen Leserbrief an eine Ratgeberkolumne und die Antwort. // Bir tavsiye köşesine gelen mektubu ve cevabını okuyun.',
    v: [
      vb('udaljiti se', 'udaljim se,udalje se,udaljio se', 'to drift apart|to move away // sich entfernen // uzaklaşmak'),
      vb('odustati', 'odustanem,odustanu,odustao', 'to give up // aufgeben // vazgeçmek'),
      v('nerazdvojan', 'adjective', 'inseparable // unzertrennlich // ayrılmaz'),
      v('preživjeti', 'verb', 'to survive // überleben // atlatmak|hayatta kalmak'),
    ],
    rd: rd('Dear advice column // Liebe Redaktion // Sevgili yayın kurulu', 'message',
      'Draga redakcijo,\n\nmoja najbolja prijateljica Merima i ja znamo se od osnovne škole. Bile smo nerazdvojne: zajedno smo išle na fakultet, dijelile stan, pričale jedna drugoj sve. Prije godinu dana Merima se udala i preselila u Mostar. Od tada se sve manje čujemo. Kad je nazovem, kratko razgovara i kaže da je umorna. Na moj rođendan mi je poslala samo poruku. Osjećam se ostavljeno. Da li da joj kažem kako se osjećam ili da pustim da se prijateljstvo samo završi?\n\nTužna iz Sarajeva\n\n—\n\nDraga Tužna,\n\nrazumijem te. Kad se dvoje ljudi koji su bili toliko bliski udalje, to boli kao raskid. Ali na tvom mjestu ne bih odustala tako brzo. Merima je u novom gradu, u novom braku, možda i na novom poslu – možda se i ona osjeća izgubljeno, a ne zna kako da ti to kaže.\n\nPredložila bih ti da je ne zoveš „usput“, nego da joj predložiš da se vidite – da ti odeš kod nje na vikend ili da se nađete na pola puta. Uživo je lakše razgovarati nego telefonom. Reci joj iskreno da ti nedostaje, bez prigovaranja. Ako je prijateljstvo pravo, preživjet će i ovu promjenu. A ako ne – bar ćeš znati da si pokušala.\n\nTvoja Selma\n\n(Pismo i odgovor su izmišljeni.)',
      'Dear editors,\n\nMy best friend Merima and I have known each other since primary school. We were inseparable: we went to university together, shared a flat, told each other everything. A year ago Merima got married and moved to Mostar. Since then we talk less and less. When I call her, she talks briefly and says she is tired. For my birthday she only sent me a message. I feel abandoned. Should I tell her how I feel, or let the friendship just end?\n\nSad from Sarajevo\n\n—\n\nDear Sad,\n\nI understand you. When two people who were so close drift apart, it hurts like a break-up. But in your place I wouldn’t give up so quickly. Merima is in a new city, in a new marriage, maybe in a new job too – maybe she also feels lost and doesn’t know how to tell you.\n\nI would suggest that you don’t call her “in passing”, but propose that you see each other – that you visit her for a weekend or meet halfway. It’s easier to talk in person than on the phone. Tell her honestly that you miss her, without complaining. If the friendship is real, it will survive this change too. And if not – at least you’ll know you tried.\n\nYours, Selma\n\n(The letter and answer are invented.) // Liebe Redaktion,\n\nmeine beste Freundin Merima und ich kennen uns seit der Grundschule. Wir waren unzertrennlich: Wir gingen zusammen zur Uni, teilten eine Wohnung, erzählten einander alles. Vor einem Jahr hat Merima geheiratet und ist nach Mostar gezogen. Seitdem hören wir immer weniger voneinander. Wenn ich sie anrufe, spricht sie kurz und sagt, sie sei müde. Zu meinem Geburtstag hat sie mir nur eine Nachricht geschickt. Ich fühle mich verlassen. Soll ich ihr sagen, wie es mir geht, oder die Freundschaft einfach enden lassen?\n\nTraurig aus Sarajevo\n\n—\n\nLiebe Traurige,\n\nich verstehe dich. Wenn sich zwei Menschen, die sich so nah waren, voneinander entfernen, tut das weh wie eine Trennung. Aber an deiner Stelle würde ich nicht so schnell aufgeben. Merima ist in einer neuen Stadt, in einer neuen Ehe, vielleicht auch in einem neuen Job – vielleicht fühlt sie sich auch verloren und weiß nicht, wie sie es dir sagen soll.\n\nIch würde dir vorschlagen, sie nicht „nebenbei“ anzurufen, sondern ein Treffen vorzuschlagen – dass du sie übers Wochenende besuchst oder ihr euch auf halbem Weg trefft. Persönlich spricht es sich leichter als am Telefon. Sag ihr ehrlich, dass sie dir fehlt, ohne Vorwürfe. Wenn die Freundschaft echt ist, übersteht sie auch diese Veränderung. Und wenn nicht – weißt du wenigstens, dass du es versucht hast.\n\nDeine Selma\n\n(Brief und Antwort sind erfunden.) // Sevgili yayın kurulu,\n\nen yakın arkadaşım Merima ile ilkokuldan beri tanışıyoruz. Ayrılmazdık: üniversiteye birlikte gittik, aynı evi paylaştık, birbirimize her şeyi anlattık. Bir yıl önce Merima evlendi ve Mostar’a taşındı. O zamandan beri giderek daha az konuşuyoruz. Onu aradığımda kısa konuşuyor ve yorgun olduğunu söylüyor. Doğum günümde bana sadece bir mesaj attı. Kendimi terk edilmiş hissediyorum. Ona nasıl hissettiğimi mi söylemeliyim, yoksa arkadaşlığın kendiliğinden bitmesine izin mi vermeliyim?\n\nSaraybosna’dan Üzgün\n\n—\n\nSevgili Üzgün,\n\nseni anlıyorum. Bu kadar yakın iki insan birbirinden uzaklaşınca bu bir ayrılık gibi acıtır. Ama senin yerinde olsam bu kadar çabuk vazgeçmezdim. Merima yeni bir şehirde, yeni bir evlilikte, belki yeni bir işte – belki o da kendini kaybolmuş hissediyor ve bunu sana nasıl söyleyeceğini bilmiyor.\n\nOnu “laf arasında” aramak yerine görüşmeyi önermeni tavsiye ederim – bir hafta sonu ona gitmen ya da yolun yarısında buluşmanız gibi. Yüz yüze konuşmak telefonda konuşmaktan daha kolaydır. Ona sitem etmeden, içtenlikle onu özlediğini söyle. Arkadaşlık gerçekse bu değişikliği de atlatır. Değilse – en azından denediğini bilirsin.\n\nSelma’n\n\n(Mektup ve cevap uydurmadır.)',
      [
        q('main_idea', 'What is the writer’s problem? // Was ist das Problem der Schreiberin? // Yazarın sorunu ne?', ['She and her best friend have drifted apart. // Sie und ihre beste Freundin haben sich entfernt. // En yakın arkadaşıyla uzaklaşmışlar.', 'She wants to move to Mostar. // Sie will nach Mostar ziehen. // Mostar’a taşınmak istiyor.', 'She had an argument with her husband. // Sie hat mit ihrem Mann gestritten. // Kocasıyla tartıştı.'], 0),
        q('specific_information', 'What did Merima do for the writer’s birthday? // Was tat Merima zum Geburtstag? // Merima doğum gününde ne yaptı?', ['She only sent a message. // Sie schickte nur eine Nachricht. // Sadece mesaj attı.', 'She visited her. // Sie besuchte sie. // Onu ziyaret etti.', 'She forgot it. // Sie vergaß ihn. // Unuttu.'], 0),
        q('mc_comprehension', 'What does Selma advise? // Was rät Selma? // Selma ne öneriyor?', ['to meet in person and talk honestly // sich persönlich treffen und ehrlich reden // yüz yüze görüşüp dürüstçe konuşmak', 'to stop calling // nicht mehr anrufen // aramayı bırakmak', 'to write a long angry letter // einen langen wütenden Brief schreiben // uzun, öfkeli bir mektup yazmak'], 0),
        q('true_false', 'Selma thinks Merima may also feel lost. // Selma glaubt, Merima fühle sich vielleicht auch verloren. // Selma, Merima’nın da kendini kaybolmuş hissedebileceğini düşünüyor.', TF, 0),
      ],
      [['nerazdvojan', 'inseparable // unzertrennlich // ayrılmaz'], ['ostavljen', 'abandoned|left // verlassen // terk edilmiş'], ['odustati', 'to give up // aufgeben // vazgeçmek'], ['na pola puta', 'halfway // auf halbem Weg // yolun yarısında'], ['preživjeti', 'to survive // überleben // atlatmak|hayatta kalmak']]),
    x: [
      I('complete_sentence', 'Complete from the answer: “Ali na tvom mjestu ne ___ odustala tako brzo.” // Ergänze aus der Antwort: // Cevaptan tamamlayın:', 'bih'),
      C('vocabulary_in_context', 'Nakon fakulteta smo se ___ – svako ima svoj život. // … // …', ['udaljile', 'zaljubile', 'zabavljale'], 0),
    ],
  },
  5: {
    i: 'Listen to a love song in the style of a sevdalinka (written for this course). // Hör ein Liebeslied im Stil einer Sevdalinka (für diesen Kurs geschrieben). // Sevdalinka tarzında bir aşk şarkısı dinleyin (bu kurs için yazıldı).',
    v: [
      n('dragi', 'm', null, 'darling|beloved (m.) // der Liebste // sevgili (erkek)', { n: 'Female: draga. Very common in songs. // Weiblich: draga. // Kadın: draga.' }),
      n('čekanje', 'n', null, 'waiting // das Warten // bekleyiş'),
      vb('čeznuti', 'čeznem,čeznu,čeznuo', 'to long for|to yearn // sich sehnen // özlemek|hasret çekmek'),
    ],
    s: [
      s('Pjesma govori o djevojci koja čezne za dragim.', 'The song is about a girl who longs for her beloved. // Das Lied handelt von einem Mädchen, das sich nach dem Liebsten sehnt. // Şarkı sevgilisini özleyen bir kızı anlatıyor.', 'čezne'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What is the song about? // Worum geht es im Lied? // Şarkı ne hakkında?', ['a girl waiting by the window for her beloved // ein Mädchen, das am Fenster auf den Liebsten wartet // pencerede sevgilisini bekleyen bir kız', 'a wedding party // eine Hochzeitsfeier // bir düğün', 'a journey to the sea // eine Reise ans Meer // denize bir yolculuk'], 0, { i: LISTEN, a: 'Sjedi draga kraj pendžera, gleda niz sokak. Prošlo ljeto, prošla jesen, a dragog nema. „Da sam ptica, letjela bih preko gora, samo da te vidim, dragi, još jednom.“ (Tekst je napisan za ovaj kurs, u stilu sevdalinke.)' }),
      C('listen_select', 'How long has she been waiting? // Wie lange wartet sie schon? // Ne zamandır bekliyor?', ['a summer and an autumn // einen Sommer und einen Herbst // bir yaz ve bir sonbahar', 'one day // einen Tag // bir gün', 'ten years // zehn Jahre // on yıl'], 0, { i: LISTEN, a: 'Prošlo ljeto, prošla jesen, a dragog nema.' }),
      Z('listen_complete', 'Da sam ___, letjela bih preko gora, samo da te ___, dragi.', ['ptica', 'vidim'], 'If I were a bird, I would fly over the mountains just to see you, my love. // Wär ich ein Vogel, flöge ich über die Berge, nur um dich zu sehen, Liebster. // Kuş olsaydım dağların üstünden uçardım, sadece seni görmek için, sevgilim.', { i: LISTEN, a: 'Da sam ptica, letjela bih preko gora, samo da te vidim, dragi.' }),
      C('contextual_vocabulary', '“pendžer” (in the song) means … // „pendžer“ bedeutet … // “pendžer” …', ['window // Fenster // pencere', 'door // Tür // kapı', 'garden // Garten // bahçe'], 0, { x: 'pendžer is a Turkish loanword used in songs and older speech; neutral: prozor. // Turzismus; neutral: prozor. // Türkçeden alıntı; nötr: prozor.' }),
    ],
  },
  6: {
    r: 'da-sam-na-tvom-mjestu',
    i: 'If I were you …: giving advice with the conditional. // An deiner Stelle …: Ratschläge mit dem Konditional. // Senin yerinde olsam …: şart kipiyle tavsiye.',
    v: [
      v('loša ideja', 'phrase', 'a bad idea // eine schlechte Idee // kötü bir fikir'),
      v('ja bih', 'phrase', 'I would // ich würde // ben … -ardım', { id: 'ja-bih-b1' }),
      vb('iskupiti se', 'iskupim se,iskupe se,iskupio se', 'to make up for something|to make amends // etwas wiedergutmachen // telafi etmek|kendini affettirmek'),
    ],
    s: [
      s('Da sam na tvom mjestu, ja bih mu se prva javila.', 'If I were you, I would get in touch with him first. // An deiner Stelle würde ich mich zuerst bei ihm melden. // Senin yerinde olsam ona ilk ben ulaşırdım.', 'Da sam na tvom mjestu', { alt: ['Da sam na tvom mjestu, ja bih mu se prvi javio.'] }),
      s('Ne bih ništa odlučivala dok si ljuta.', 'I wouldn’t decide anything while you’re angry. // Ich würde nichts entscheiden, solange du wütend bist. // Kızgınken hiçbir şeye karar vermezdim.', 'Ne bih', { alt: ['Ne bih ništa odlučivao dok si ljut.'] }),
      s('Trebao bi joj se izviniti i iskupiti se.', 'You should apologise to her and make up for it. // Du solltest dich bei ihr entschuldigen und es wiedergutmachen. // Ondan özür dileyip gönlünü almalısın.', 'Trebao bi'),
      s('Bilo bi dobro da razgovarate uživo.', 'It would be good for you to talk in person. // Es wäre gut, wenn ihr persönlich redet. // Yüz yüze konuşmanız iyi olur.', 'Bilo bi dobro'),
    ],
    g: gn('bs-g-conditional-present', 'Advice: Da sam na tvom mjestu, ja bih … / Na tvom mjestu ja bih … / Trebao/Trebala bi … / Bilo bi dobro da … The conditional = bih, bi, bi, bismo, biste, bi + l-participle; it agrees in gender: ja bih išao / išla. // Rat: Da sam na tvom mjestu, ja bih … / Trebao bi … / Bilo bi dobro da … Konditional = bih, bi … + l-Partizip. // Tavsiye: Da sam na tvom mjestu, ja bih … / Trebao bi … / Bilo bi dobro da … Şart kipi = bih, bi … + l-ortacı.',
      [['Na tvom mjestu ne bih čekao da se ona prva javi.', 'In your place I wouldn’t wait for her to get in touch first. // An deiner Stelle würde ich nicht warten, bis sie sich zuerst meldet. // Senin yerinde olsam önce onun aramasını beklemezdim.']]),
    xa: 'o0 t2',
    x: [
      C('case_selection', 'Da sam na tvom mjestu, ja ___ joj kupio cvijeće. // … // …', ['bih', 'bi', 'bismo'], 0, { i: FORM }),
      I('sentence_transformation', 'Give advice with “Na tvom mjestu …”: (pozvati je na kahvu) → // Rat mit „Na tvom mjestu …“: // “Na tvom mjestu …” ile tavsiye:', 'Na tvom mjestu ja bih je pozvao na kahvu.|Na tvom mjestu ja bih je pozvala na kahvu.|Na tvom mjestu bih je pozvao na kahvu.|Na tvom mjestu bih je pozvala na kahvu.'),
      C('correct_sentence_selection', WHICH, ['Bilo bi dobro da se izviniš.', 'Bilo bi dobro da se izvinio.', 'Bi bilo dobro da se izviniš.'], 0),
      Z('fill_blank', 'Mi ___ (vi) savjetovali da ne žurite s odlukom.', ['bismo'], 'We would advise you not to rush the decision. // Wir würden Ihnen raten, die Entscheidung nicht zu überstürzen. // Karar vermekte acele etmemenizi tavsiye ederiz.', { i: FORM }),
    ],
  },
  7: {
    i: 'Weddings in BiH: customs and celebrations. // Hochzeiten in BiH: Bräuche und Feiern. // BiH’de düğünler: gelenekler ve kutlamalar.',
    v: [
      n('mlada', 'f', 'mlade', 'bride // die Braut // gelin', { n: 'Declines like an adjective: mlade, mladoj. // Dekliniert wie ein Adjektiv. // Sıfat gibi çekimlenir.' }),
      n('mladoženja', 'm', 'mladoženje', 'groom // der Bräutigam // damat'),
      n('kuma', 'f', 'kume', 'female witness at a wedding|godmother // die Trauzeugin|Patin // nikâh şahidi (kadın)'),
      n('prosidba', 'f', 'prosidbe', 'marriage proposal // der Heiratsantrag // evlenme teklifi'),
      n('kolo', 'n', 'kola', 'kolo (circle dance) // der Kolo (Reigentanz) // kolo (halka dansı)'),
      v('zaprositi', 'verb', 'to propose (marriage) // einen Antrag machen // evlenme teklif etmek'),
      n('daljnja rodbina', 'f', null, 'distant relatives // entfernte Verwandte // uzak akrabalar'),
    ],
    rd: rd('Weddings in Bosnia and Herzegovina // Hochzeiten in Bosnien und Herzegowina // Bosna-Hersek’te düğünler', 'culture',
      'Svadba je u Bosni i Hercegovini mnogo više od jednog dana. Za mnoge porodice to je jedan od najvažnijih događaja u životu, a pripreme znaju trajati mjesecima.\n\nSve počinje prosidbom. Nekad je bilo uobičajeno da mladoženjina porodica dođe kod mladine porodice i „zaprosi“ djevojku. Danas momak obično zaprosi djevojku sam, često na nekom posebnom mjestu, a porodice se upoznaju i dogovaraju poslije.\n\nNa vjenčanju važnu ulogu imaju kum i kuma – svjedoci, ali i bliski prijatelji porodice, koji mladencima ostaju važni cijeli život. Pored građanskog vjenčanja, mnogi parovi imaju i vjerski obred, u zavisnosti od vjere porodica.\n\nSama svadba je obično velika: nije rijetkost da dođe nekoliko stotina gostiju, uključujući daljnju rodbinu i komšije. Svira se uživo, igra se kolo, jede se i pije do kasno u noć. Gosti mladencima često poklanjaju novac, a ne stvari.\n\nOvo je, naravno, samo opća slika: običaji se razlikuju od regije do regije, između vjerskih zajednica, a i od porodice do porodice. Mnogi mladi danas biraju i manje, skromnije svadbe.',
      'In Bosnia and Herzegovina a wedding is much more than a single day. For many families it is one of the most important events in life, and preparations can take months.\n\nEverything begins with the proposal. It used to be common for the groom’s family to visit the bride’s family and “ask for” the girl’s hand. Today the young man usually proposes himself, often in a special place, and the families get to know each other and make arrangements afterwards.\n\nAt the wedding the kum and kuma play an important role – witnesses, but also close friends of the family, who remain important to the couple all their lives. Besides the civil ceremony, many couples also have a religious ceremony, depending on the families’ faith.\n\nThe wedding party itself is usually big: it isn’t unusual for several hundred guests to come, including distant relatives and neighbours. There is live music, people dance the kolo, eat and drink until late at night. Guests often give the couple money rather than objects.\n\nThis is, of course, only a general picture: customs differ from region to region, between religious communities, and from family to family. Many young people today also choose smaller, more modest weddings. // In Bosnien und Herzegowina ist eine Hochzeit viel mehr als ein Tag. Für viele Familien ist sie eines der wichtigsten Ereignisse im Leben, und die Vorbereitungen dauern oft Monate.\n\nAlles beginnt mit dem Antrag. Früher war es üblich, dass die Familie des Bräutigams die Familie der Braut besuchte und um die Hand des Mädchens „anhielt“. Heute macht der junge Mann den Antrag meist selbst, oft an einem besonderen Ort, und die Familien lernen sich danach kennen und sprechen sich ab.\n\nBei der Trauung spielen Kum und Kuma eine wichtige Rolle – Trauzeugen, aber auch enge Freunde der Familie, die dem Paar ein Leben lang wichtig bleiben. Neben der standesamtlichen Trauung haben viele Paare auch eine religiöse Zeremonie, je nach Glauben der Familien.\n\nDie Feier selbst ist meist groß: Nicht selten kommen mehrere hundert Gäste, darunter entfernte Verwandte und Nachbarn. Es gibt Livemusik, man tanzt Kolo, isst und trinkt bis spät in die Nacht. Gäste schenken dem Paar oft Geld statt Gegenständen.\n\nDas ist natürlich nur ein allgemeines Bild: Bräuche unterscheiden sich von Region zu Region, zwischen Religionsgemeinschaften und von Familie zu Familie. Viele junge Leute wählen heute auch kleinere, bescheidenere Hochzeiten. // Bosna-Hersek’te düğün tek bir günden çok daha fazlasıdır. Birçok aile için hayatın en önemli olaylarından biridir ve hazırlıklar aylarca sürebilir.\n\nHer şey evlenme teklifiyle başlar. Eskiden damadın ailesinin gelinin ailesine gidip kızı “istemesi” yaygındı. Bugün genç erkek teklifi genellikle kendisi, çoğu zaman özel bir yerde yapar; aileler sonra tanışır ve anlaşır.\n\nNikâhta kum ve kuma önemli bir rol oynar – şahitlerdir ama aynı zamanda ailenin yakın dostlarıdır ve çift için ömür boyu önemli kalırlar. Resmî nikâhın yanında birçok çift, ailelerin inancına göre dinî bir tören de yapar.\n\nDüğünün kendisi genellikle büyüktür: uzak akrabalar ve komşular dahil birkaç yüz misafirin gelmesi nadir değildir. Canlı müzik çalınır, kolo oynanır, gece geç saatlere kadar yenir içilir. Misafirler çifte genellikle eşya yerine para hediye eder.\n\nBu elbette sadece genel bir tablodur: gelenekler bölgeden bölgeye, dinî topluluklar arasında ve aileden aileye farklılık gösterir. Bugün birçok genç daha küçük, daha mütevazı düğünleri de tercih ediyor.',
      [
        q('main_idea', 'What does the text describe? // Was beschreibt der Text? // Metin neyi anlatıyor?', ['general wedding customs, which vary // allgemeine Hochzeitsbräuche, die variieren // değişkenlik gösteren genel düğün gelenekleri', 'one specific wedding // eine bestimmte Hochzeit // belirli bir düğün', 'the law on marriage // das Eherecht // evlilik yasası'], 0),
        q('specific_information', 'Who are the kum and kuma? // Wer sind Kum und Kuma? // Kum ve kuma kimdir?', ['witnesses and close family friends // Trauzeugen und enge Freunde der Familie // şahitler ve ailenin yakın dostları', 'the bride’s parents // die Eltern der Braut // gelinin anne babası', 'musicians // Musiker // müzisyenler'], 0),
        q('true_false', 'Guests usually give household objects as presents. // Gäste schenken meist Haushaltsgegenstände. // Misafirler genellikle ev eşyası hediye eder.', TF, 1),
      ],
      [['priprema', 'preparation // die Vorbereitung // hazırlık'], ['zaprositi', 'to propose (marriage) // einen Antrag machen // evlenme teklif etmek'], ['svjedok', 'witness // der Zeuge // şahit'], ['obred', 'ceremony|rite // die Zeremonie // tören|ayin'], ['daljnja rodbina', 'distant relatives // entfernte Verwandte // uzak akrabalar']]),
    x: [
      M('word_matching', [['mlada', 'bride // Braut // gelin'], ['mladoženja', 'groom // Bräutigam // damat'], ['kuma', 'female witness // Trauzeugin // kadın şahit'], ['prosidba', 'proposal // Antrag // evlenme teklifi']]),
      C('vocabulary_in_context', 'Na svadbi su svi igrali ___. // … // …', ['kolo', 'kumu', 'prosidbu'], 0),
    ],
  },
  8: {
    i: 'Write an apology letter. // Schreib einen Entschuldigungsbrief. // Bir özür mektubu yazın.',
    v: [
      v('žao mi je što', 'phrase', 'I’m sorry that // es tut mir leid, dass // … için üzgünüm'),
      v('neće se ponoviti', 'phrase', 'it won’t happen again // es wird nicht wieder vorkommen // bir daha olmayacak'),
    ],
    s: [
      s('Žao mi je što sam ti rekao one ružne riječi. Neće se ponoviti.', 'I’m sorry I said those nasty words to you. It won’t happen again. // Es tut mir leid, dass ich dir diese bösen Worte gesagt habe. Es wird nicht wieder vorkommen. // Sana o çirkin sözleri söylediğim için üzgünüm. Bir daha olmayacak.', 'Žao mi je što', { alt: ['Žao mi je što sam ti rekla one ružne riječi. Neće se ponoviti.'] }),
    ],
    xa: 't0',
    x: [
      W('informal_email', 'Write an apology (100–140 words) to a friend whose birthday party you missed without telling them. Explain, apologise, suggest how to make up for it. Use žao mi je što, one reciprocal se (vidimo se, čujemo se …) and the conditional (volio bih, bilo bi lijepo …). // Schreib eine Entschuldigung (100–140 Wörter) an einen Freund, dessen Geburtstagsfeier du verpasst hast. // Doğum günü partisini haber vermeden kaçırdığınız bir arkadaşınıza özür yazın (100–140 kelime).', 100, 140,
        'Draga Lejla,\nstvarno mi je žao što nisam došla na tvoj rođendan i što ti se nisam ni javila. Nema opravdanja. Taj dan mi se pokvario auto na putu iz Mostara, telefon mi se ispraznio i stigla sam kući tek oko ponoći. Znam da si me čekala i da si se sigurno uvrijedila.\nZnamo se petnaest godina i ne želim da zbog ovoga budeš tužna. Voljela bih da ti se iskupim. Šta kažeš da se vidimo u subotu? Ja častim večeru u onom restoranu kod Vijećnice, a tvoj poklon te već čeka.\nNeće se ponoviti, obećavam.\nGrli te tvoja Amra',
        ck('greet', 'Apology + explanation + offer. // Entschuldigung + Erklärung + Angebot. // Özür + açıklama + teklif.', 'žao mi je što, reciprocal se, conditional. // žao mi je što, reziprokes se, Konditional. // žao mi je što, karşılıklı se, şart kipi.', 'Warm, informal tone. // Warmer, informeller Ton. // Sıcak, samimi üslup.', 'len')),
    ],
  },
  9: {
    i: 'Resolve a conflict: let’s agree. // Einen Konflikt lösen: Lass uns einigen. // Bir çatışmayı çözün: anlaşalım.',
    v: [
      v('hajde da se dogovorimo', 'phrase', 'let’s come to an agreement // lass uns einigen // hadi anlaşalım'),
      v('s obje strane', 'phrase', 'on both sides // auf beiden Seiten // iki taraftan'),
    ],
    s: [
      s('Hajde da se dogovorimo: ti kuhaš, a ja perem suđe.', 'Let’s agree: you cook, and I wash the dishes. // Lass uns einigen: Du kochst, ich spüle. // Anlaşalım: sen yemek yap, ben bulaşığı yıkayayım.', 'Hajde da se dogovorimo'),
    ],
    xa: 'r0 o0',
    x: [
      R('free_conversation', 'Your flatmate Tarik is annoyed: you never clean the kitchen. Listen, apologise if needed and agree on a fair plan. // Dein Mitbewohner Tarik ist genervt: Du putzt nie die Küche. Einigt euch auf einen fairen Plan. // Ev arkadaşınız Tarik kızgın: mutfağı hiç temizlemiyorsunuz. Adil bir plan üzerinde anlaşın.', [
        ['Tarik', 'Moramo razgovarati. Opet je kuhinja puna suđa, a ja sam je čistio i prošle sedmice.', 'We need to talk. The kitchen is full of dishes again, and I cleaned it last week too. // Wir müssen reden. Die Küche ist schon wieder voller Geschirr, und ich habe sie letzte Woche auch geputzt. // Konuşmamız lazım. Mutfak yine bulaşık dolu, geçen hafta da ben temizledim.'],
        ['Ti', '…', true],
        ['Tarik', 'Dobro, a kako da to riješimo da se više ne svađamo?', 'OK, and how do we solve it so we don’t argue any more? // Gut, und wie lösen wir das, damit wir uns nicht mehr streiten? // Peki, bir daha tartışmamak için bunu nasıl çözelim?'],
        ['Ti', '…', true],
        ['Tarik', 'To zvuči fer. Dogovoreno.', 'That sounds fair. Agreed. // Das klingt fair. Abgemacht. // Adil görünüyor. Anlaştık.'],
        ['Ti', '…', true],
      ]),
      P('answer_spoken_question', { q: 'Šta je za tebe najvažnije u prijateljstvu?', m: 'Za mene je najvažnije povjerenje – da se možemo osloniti jedni na druge i reći jedni drugima istinu.' }),
    ],
  },
  10: {
    i: 'Review: relationships, reciprocal se, giving advice. // Wiederholung: Beziehungen, reziprokes se, Ratschläge. // Tekrar: ilişkiler, karşılıklı se, tavsiye.',
    r: '*', xm: 6,
    s: [
      s('Da sam na tvom mjestu, ne bih se svađao s njom zbog sitnica.', 'If I were you, I wouldn’t argue with her over trifles. // An deiner Stelle würde ich mich nicht wegen Kleinigkeiten mit ihr streiten. // Senin yerinde olsam onunla ufak şeyler yüzünden kavga etmezdim.', 'ne bih se svađao', { alt: ['Da sam na tvom mjestu, ne bih se svađala s njom zbog sitnica.'] }),
    ],
    xa: 't0 d0',
    x: [
      C('correct_sentence_selection', WHICH, ['Amra i Selma se ne razumiju.', 'Amra i Selma se ne razumije.', 'Amra i Selma ne razumiju se jedna drugu se.'], 0),
      C('case_selection', 'Na tvom mjestu ja ___ mu oprostila. // … // …', ['bih', 'bi', 'sam'], 0, { i: FORM }),
      I('translate_sentence', 'Translate: “They fell in love in Mostar.” // Übersetze: „Sie haben sich in Mostar verliebt.“ // Çevirin: “Mostar’da âşık oldular.”', 'Zaljubili su se u Mostaru.|Oni su se zaljubili u Mostaru.|U Mostaru su se zaljubili.'),
      C('listen_select', 'How did Haris and his wife meet? // Wie haben sich Haris und seine Frau kennengelernt? // Haris ile karısı nasıl tanıştı?', ['On a bus, when she lost her ticket. // Im Bus, als sie ihre Fahrkarte verlor. // Otobüste, o biletini kaybettiğinde.', 'At university. // An der Uni. // Üniversitede.', 'Online. // Online. // İnternette.'], 0, { i: LISTEN, a: 'Upoznali smo se u autobusu za Mostar. Ona je izgubila kartu, a kontrolor je htio da je izbaci. Ja sam joj platio kartu. Od tada se nismo razdvojili – sutra slavimo deset godina braka. (Priča je izmišljena.)' }),
      C('appropriate_response', '„Raskinula sam s momkom.“ – Most supportive answer: // Die unterstützendste Antwort: // En destekleyici cevap:', ['Joj, žao mi je. Hoćeš da se vidimo i popričamo?', 'Super, ionako mi se nije sviđao.', 'Aha. Šta ima novo?'], 0),
    ],
  },
};
