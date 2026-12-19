// B1 c20 Sport i takmičenje – Sport and competition
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF, WHICH, FORM, LISTEN, ck } = require('./x');

module.exports = {
  1: {
    i: 'Competition: league, final, win, defeat, table, title … // Wettkampf: Liga, Finale, Sieg, Niederlage, Tabelle, Titel … // Rekabet: lig, final, galibiyet, mağlubiyet, puan tablosu, şampiyonluk …',
    v: [
      n('liga', 'f', 'lige', 'league // die Liga // lig'),
      n('finale', 'n', 'finala', 'final // das Finale // final', { n: 'Also m.: finale (finala). // Auch m. // Eril de kullanılır.' }),
      n('pobjeda', 'f', 'pobjede', 'victory|win // der Sieg // galibiyet|zafer'),
      n('poraz', 'm', 'porazi', 'defeat // die Niederlage // mağlubiyet'),
      n('bod', 'm', 'bodovi', 'point (in sport) // der Punkt // puan'),
      n('tabela', 'f', 'tabele', 'league table // die Tabelle // puan tablosu'),
      n('protivnik', 'm', 'protivnici', 'opponent // der Gegner // rakip'),
      vb('osvojiti', 'osvojim,osvoje,osvojio', 'to win (a title, medal)|to conquer // gewinnen (Titel)|erobern // kazanmak (unvan, madalya)|fethetmek'),
      vb('plasirati se', 'plasiram se,plasiraju se,plasirao se', 'to qualify // sich qualifizieren // katılmaya hak kazanmak'),
      n('reprezentacija', 'f', 'reprezentacije', 'national team // die Nationalmannschaft // millî takım'),
    ],
    s: [
      s('Nakon tri pobjede zaredom, klub je prvi na tabeli.', 'After three wins in a row, the club is top of the table. // Nach drei Siegen in Folge ist der Klub Tabellenführer. // Üst üste üç galibiyetten sonra kulüp puan tablosunda birinci.', 'tabeli'),
      s('Poraz u finalu je teško prihvatiti.', 'A defeat in the final is hard to accept. // Eine Niederlage im Finale ist schwer zu akzeptieren. // Finalde yenilgiyi kabullenmek zor.', 'Poraz'),
      s('Reprezentacija se plasirala na Evropsko prvenstvo.', 'The national team qualified for the European Championship. // Die Nationalmannschaft hat sich für die Europameisterschaft qualifiziert. // Millî takım Avrupa Şampiyonası’na katılmaya hak kazandı.', 'plasirala'),
      s('Za pobjedu se dobijaju tri boda.', 'You get three points for a win. // Für einen Sieg gibt es drei Punkte. // Galibiyet için üç puan alınır.', 'boda'),
    ],
    xa: 'o0 t1 d3',
    x: [
      M('word_matching', [['pobjeda', 'victory // Sieg // galibiyet'], ['poraz', 'defeat // Niederlage // mağlubiyet'], ['protivnik', 'opponent // Gegner // rakip'], ['tabela', 'league table // Tabelle // puan tablosu']]),
      C('antonym_selection', 'pobjeda ↔ ? // pobjeda ↔ ? // pobjeda ↔ ?', ['poraz', 'bod', 'finale'], 0),
      C('vocabulary_in_context', 'Naša odbojkašica je ___ zlatnu medalju. // … // …', ['osvojila', 'plasirala', 'izgubila'], 0),
    ],
  },
  2: {
    r: 'cim nakon-sto',
    i: 'As soon as, until, before, after: time clauses. // Sobald, bis, bevor, nachdem: Temporalsätze. // -ir -mez, -e kadar, önce, sonra: zaman cümleleri.',
    v: [
      v('sve dok', 'conjunction', 'as long as // solange // -dığı sürece'),
      v('dok ne', 'conjunction', 'until // bis // -e kadar'),
      v('otkako', 'conjunction', 'since (time) // seit(dem) // -diğinden beri'),
    ],
    s: [
      s('Čim sudija odsvira kraj, navijači će utrčati na teren.', 'As soon as the referee blows the final whistle, the fans will run onto the pitch. // Sobald der Schiedsrichter abpfeift, laufen die Fans aufs Feld. // Hakem bitiş düdüğünü çalar çalmaz taraftarlar sahaya koşacak.', 'Čim'),
      s('Trenirat ćemo dok ne budemo spremni.', 'We’ll train until we’re ready. // Wir trainieren, bis wir bereit sind. // Hazır olana kadar antrenman yapacağız.', 'dok ne'),
      s('Otkako ima novog trenera, tim igra mnogo bolje.', 'Since it has had a new coach, the team plays much better. // Seit es einen neuen Trainer hat, spielt das Team viel besser. // Yeni antrenörü geldiğinden beri takım çok daha iyi oynuyor.', 'Otkako'),
      s('Prije nego što počneš trčati, dobro se istegni.', 'Before you start running, stretch well. // Bevor du anfängst zu laufen, dehn dich gut. // Koşmaya başlamadan önce iyice esne.', 'Prije nego što'),
    ],
    g: gn('bs-g-time-clauses', 'čim = as soon as, dok = while, dok ne = until, prije nego što = before, nakon što = after, otkako = since. For the future use the perfective present after čim/kad (not ću): Čim dođeš, krećemo. // čim = sobald, dok = während, dok ne = bis, prije nego što = bevor, nakon što = nachdem, otkako = seit. Zukunft: perfektives Präsens nach čim/kad: Čim dođeš … // čim = -ir -mez, dok = -ken, dok ne = -e kadar, prije nego što = -meden önce, nakon što = -dikten sonra, otkako = -diğinden beri. Gelecek için čim/kad’dan sonra bitmiş şimdiki zaman.',
      [['Nakon što je postigao gol, skinuo je dres.', 'After he scored, he took off his shirt. // Nachdem er das Tor geschossen hatte, zog er das Trikot aus. // Golü attıktan sonra formasını çıkardı.']]),
    xa: 'o1 t0',
    x: [
      C('case_selection', 'Igrači ne smiju napustiti teren ___ sudija ne odsvira kraj. // … // …', ['dok', 'čim', 'otkako'], 0, { i: FORM }),
      Z('fill_blank', 'Čim ___ (početi) utakmica, ugasi telefon.', ['počne'], 'As soon as the match starts, turn off your phone. // Sobald das Spiel beginnt, mach das Handy aus. // Maç başlar başlamaz telefonunu kapat.', { i: FORM }),
      C('correct_sentence_selection', WHICH, ['Prije nego što je počela utakmica, svirala je himna.', 'Prije nego je počela utakmica što, svirala je himna.', 'Prije što nego je počela utakmica, svirala je himna.'], 0),
      I('sentence_transformation', 'Join with “otkako”: “Trenira plivanje. Od tada bolje spava.” → // Mit „otkako“: // “otkako” ile:', 'Otkako trenira plivanje, bolje spava.'),
    ],
  },
  3: {
    i: 'Read the portrait of a sports legend (fictional athlete). // Lies das Porträt einer Sportlegende (fiktive Sportlerin). // Bir spor efsanesinin portresini okuyun (kurgusal sporcu).',
    v: [
      n('legenda', 'f', 'legende', 'legend // die Legende // efsane'),
      n('rekord', 'm', 'rekordi', 'record // der Rekord // rekor'),
      vb('oboriti', 'oborim,obore,oborio', 'to break (a record)|to knock down // brechen (Rekord)|umwerfen // kırmak (rekor)|devirmek'),
      v('uprkos', 'preposition', 'despite // trotz // -e rağmen', { n: '+ dative: uprkos povredi. // + Dativ. // + yönelme hâli.' }),
      n('krivina', 'f', 'krivine', 'bend|curve // die Kurve // viraj'),
      n('koljeno', 'n', 'koljena', 'knee // das Knie // diz'),
      n('krug', 'm', 'krugovi', 'lap|circle // die Runde // tur'),
    ],
    rd: rd('The legend from Konjic // Die Legende aus Konjic // Konjic’li efsane', 'story',
      'Kad je Lejla Avdić kao desetogodišnjakinja prvi put došla na atletsku stazu u Konjicu, trener je pomislio da je premala za trčanje. „Ostani dok ne završi trening, pa ćemo vidjeti“, rekao je. Trčeći krug za krugom, djevojčica je ostavila iza sebe i starije djevojčice.\n\nOd tada je prošlo trideset godina. Lejla je u međuvremenu osvojila desetine medalja, a državni rekord na 800 metara oborila je tri puta. Ipak, najviše je pamte po jednoj trci. Na jednom međunarodnom takmičenju pala je na posljednjoj krivini. Ustavši brzo, nastavila je trčati, smijući se kroz bol – i stigla prva.\n\n„Ljudi misle da je to bila sreća“, priča ona danas. „Ali čim sam pala, znala sam da imam samo dvije sekunde da odlučim. Godinama sam trenirala upravo za takve trenutke.“\n\nUprkos ozbiljnoj povredi koljena, nikad nije odustala. Otkako se penzionisala, trenira djecu u istom klubu u kojem je počela. „Ne tražim šampione“, kaže. „Tražim djecu koja ustanu kad padnu.“\n\n(Lejla Avdić je izmišljena sportistkinja.)',
      'When Lejla Avdić came to the athletics track in Konjic for the first time as a ten-year-old, the coach thought she was too small for running. “Stay until training is over, then we’ll see,” he said. Running lap after lap, the little girl left even the older girls behind.\n\nThirty years have passed since then. In the meantime Lejla has won dozens of medals and broken the national record for the 800 metres three times. Still, she is remembered most for one race. At an international competition she fell on the last bend. Getting up quickly, she kept running, laughing through the pain – and finished first.\n\n“People think it was luck,” she says today. “But as soon as I fell, I knew I had only two seconds to decide. I had trained for years precisely for moments like that.”\n\nDespite a serious knee injury, she never gave up. Since she retired, she has been coaching children at the same club where she started. “I’m not looking for champions,” she says. “I’m looking for children who get up when they fall.”\n\n(Lejla Avdić is an invented athlete.) // Als Lejla Avdić als Zehnjährige zum ersten Mal auf die Leichtathletikbahn in Konjic kam, dachte der Trainer, sie sei zu klein zum Laufen. „Bleib, bis das Training vorbei ist, dann sehen wir“, sagte er. Runde um Runde laufend ließ das Mädchen sogar die älteren Mädchen hinter sich.\n\nSeitdem sind dreißig Jahre vergangen. Inzwischen hat Lejla Dutzende Medaillen gewonnen und den Landesrekord über 800 Meter dreimal gebrochen. Am meisten erinnert man sich aber an ein Rennen. Bei einem internationalen Wettkampf stürzte sie in der letzten Kurve. Schnell aufgestanden, lief sie weiter, lachend trotz des Schmerzes – und kam als Erste an.\n\n„Die Leute denken, es war Glück“, erzählt sie heute. „Aber sobald ich gefallen war, wusste ich, dass ich nur zwei Sekunden zum Entscheiden hatte. Ich hatte jahrelang genau für solche Momente trainiert.“\n\nTrotz einer schweren Knieverletzung gab sie nie auf. Seit sie im Ruhestand ist, trainiert sie Kinder im selben Klub, in dem sie angefangen hat. „Ich suche keine Champions“, sagt sie. „Ich suche Kinder, die aufstehen, wenn sie fallen.“\n\n(Lejla Avdić ist eine erfundene Sportlerin.) // Lejla Avdić on yaşındayken Konjic’teki atletizm pistine ilk kez geldiğinde antrenör koşmak için fazla küçük olduğunu düşündü. “Antrenman bitene kadar kal, sonra bakarız,” dedi. Tur üstüne tur koşan küçük kız, büyük kızları bile geride bıraktı.\n\nO zamandan bu yana otuz yıl geçti. Bu arada Lejla onlarca madalya kazandı ve 800 metrede ulusal rekoru üç kez kırdı. Yine de en çok bir yarışla hatırlanıyor. Uluslararası bir yarışmada son virajda düştü. Hızla kalkıp acının içinden gülerek koşmaya devam etti – ve birinci geldi.\n\n“İnsanlar şans olduğunu düşünüyor,” diye anlatıyor bugün. “Ama düşer düşmez karar vermek için sadece iki saniyem olduğunu biliyordum. Yıllarca tam da böyle anlar için antrenman yapmıştım.”\n\nCiddi bir diz sakatlığına rağmen asla vazgeçmedi. Emekli olduğundan beri başladığı kulüpte çocuklara antrenörlük yapıyor. “Şampiyon aramıyorum,” diyor. “Düştüğünde kalkan çocuklar arıyorum.”\n\n(Lejla Avdić uydurma bir sporcudur.)',
      [
        q('main_idea', 'What is the main message of the portrait? // Was ist die Hauptaussage? // Portrenin ana mesajı ne?', ['Persistence matters more than talent alone. // Ausdauer zählt mehr als Talent allein. // Azim, tek başına yetenekten daha önemli.', 'Athletics is dangerous. // Leichtathletik ist gefährlich. // Atletizm tehlikelidir.', 'Konjic has the best stadium. // Konjic hat das beste Stadion. // En iyi stadyum Konjic’te.'], 0),
        q('specific_information', 'What happened in her most famous race? // Was passierte in ihrem berühmtesten Rennen? // En ünlü yarışında ne oldu?', ['She fell, got up and still won. // Sie stürzte, stand auf und gewann trotzdem. // Düştü, kalktı ve yine de kazandı.', 'She broke the world record. // Sie stellte einen Weltrekord auf. // Dünya rekoru kırdı.', 'She gave up. // Sie gab auf. // Pes etti.'], 0),
        q('true_false', 'After her career she became a coach in a different town. // Nach der Karriere wurde sie Trainerin in einer anderen Stadt. // Kariyerinden sonra başka bir şehirde antrenör oldu.', TF, 1),
        q('contextual_vocabulary', '“penzionisala se” means … // „penzionisala se“ bedeutet … // “penzionisala se” …', ['she retired // sie ging in Rente // emekli oldu', 'she got injured // sie verletzte sich // sakatlandı', 'she won // sie gewann // kazandı'], 0),
      ],
      [['atletska staza', 'athletics track // die Laufbahn // atletizm pisti'], ['krug', 'lap|circle // die Runde // tur'], ['desetine', 'dozens (lit. tens) // Dutzende // onlarca'], ['krivina', 'bend|curve // die Kurve // viraj'], ['koljeno', 'knee // das Knie // diz']]),
    x: [
      K('word_categorization', [['time clause // Temporalsatz // zaman cümlesi', ['dok ne završi trening', 'čim sam pala', 'otkako se penzionisala']], ['verbal adverb // Adverbialpartizip // zarf-fiil', ['trčeći krug za krugom', 'smijući se kroz bol', 'ustavši brzo']]]),
      I('complete_sentence', 'Complete from the text: “Tražim djecu koja ustanu kad ___.” // Ergänze aus dem Text: // Metinden tamamlayın:', 'padnu'),
    ],
  },
  4: {
    i: 'Friends watch a football match together. // Freunde schauen zusammen ein Fußballspiel. // Arkadaşlar birlikte futbol maçı izliyor.',
    v: [
      n('penal', 'm', 'penali', 'penalty // der Elfmeter // penaltı'),
      n('golman', 'm', 'golmani', 'goalkeeper // der Torwart // kaleci'),
      n('žuti karton', 'm', 'žuti kartoni', 'yellow card // die Gelbe Karte // sarı kart'),
      v('ma daj', 'interjection', 'oh come on! // ach komm! // hadi ama!', { reg: 'colloquial' }),
    ],
    d: dl('Watching the match // Das Spiel schauen // Maç izlemek', 'Haris, Tarik and Selma watch the national team on TV. // Haris, Tarik und Selma schauen die Nationalmannschaft im Fernsehen. // Haris, Tarik ve Selma televizyonda millî takımı izliyor.', [
      ['Haris', 'Ajmo, ajmo! Šuti! … Ma daj! Kako je to promašio?', 'Come on, come on! Shoot! … Oh come on! How did he miss that? // Los, los! Schieß! … Ach komm! Wie hat er den verschossen? // Hadi, hadi! Vur! … Hadi ama! Bunu nasıl kaçırdı?'],
      ['Selma', 'Smiri se, Harise. Tek je dvadeseta minuta.', 'Calm down, Haris. It’s only the twentieth minute. // Beruhige dich, Haris. Es ist erst die zwanzigste Minute. // Sakin ol Haris. Daha yirminci dakika.'],
      ['Tarik', 'Čekaj, čekaj … faul u šesnaestercu! Sudija pokazuje na bijelu tačku – penal!', 'Wait, wait … a foul in the box! The referee is pointing to the spot – penalty! // Warte, warte … Foul im Strafraum! Der Schiedsrichter zeigt auf den Punkt – Elfmeter! // Bekle, bekle … ceza sahasında faul! Hakem beyaz noktayı gösteriyor – penaltı!'],
      ['Haris', 'Ne mogu gledati. Javite mi čim bude gotovo.', 'I can’t watch. Tell me as soon as it’s over. // Ich kann nicht hinschauen. Sagt mir Bescheid, sobald es vorbei ist. // İzleyemiyorum. Biter bitmez bana haber verin.'],
      ['Selma', 'Gooool! Jedan-nula!', 'Goooal! One-nil! // Toooor! Eins zu null! // Goooool! Bir-sıfır!'],
      ['Tarik', 'Golman je skočio na pogrešnu stranu. A gledaj protivničkog trenera – dobija žuti karton jer se svađa sa sudijom!', 'The goalkeeper dived the wrong way. And look at the opposing coach – he’s getting a yellow card because he’s arguing with the referee! // Der Torwart ist in die falsche Ecke gesprungen. Und schau dir den gegnerischen Trainer an – er bekommt Gelb, weil er mit dem Schiri streitet! // Kaleci yanlış tarafa atladı. Rakip antrenöre bak – hakemle tartıştığı için sarı kart görüyor!'],
      ['Haris', 'Dobro, sad mogu opet gledati. Ali ne slavimo dok sudija ne odsvira kraj!', 'OK, now I can watch again. But we don’t celebrate until the referee blows the final whistle! // Gut, jetzt kann ich wieder hinschauen. Aber wir feiern nicht, bis der Schiri abpfeift! // Tamam, şimdi yine izleyebilirim. Ama hakem bitiş düdüğünü çalana kadar kutlama yok!'],
    ]),
    x: [
      C('dialogue_comprehension', 'Why does the team get a penalty? // Warum gibt es Elfmeter? // Takım neden penaltı kazanıyor?', ['a foul in the penalty area // ein Foul im Strafraum // ceza sahasında faul', 'a handball // ein Handspiel // el ile oynama', 'a red card // eine Rote Karte // kırmızı kart'], 0),
      C('dialogue_comprehension', 'Who gets a yellow card? // Wer bekommt Gelb? // Kim sarı kart görüyor?', ['the opposing coach // der gegnerische Trainer // rakip antrenör', 'the goalkeeper // der Torwart // kaleci', 'Haris // Haris // Haris'], 0),
      C('speaker_intention', '“Javite mi čim bude gotovo.” – Haris is … // Haris ist … // Haris …', ['too nervous to watch // zu nervös zum Zuschauen // izleyemeyecek kadar gergin', 'bored // gelangweilt // sıkılmış', 'angry with Selma // wütend auf Selma // Selma’ya kızgın'], 0),
      I('complete_sentence', 'Complete: “Ne slavimo dok sudija ___ odsvira kraj.” // Ergänze: // Tamamlayın:', 'ne'),
    ],
  },
  5: {
    i: 'Listen to live radio commentary (fictional match). // Hör einen Live-Radiokommentar (fiktives Spiel). // Canlı radyo anlatımını dinleyin (kurgusal maç).',
    v: [
      n('komentator', 'm', 'komentatori', 'commentator // der Kommentator // spiker|yorumcu'),
      n('udarac', 'm', 'udarci', 'kick|shot|blow // der Schuss|Schlag // vuruş|şut'),
      n('ugao', 'm', 'uglovi', 'corner (kick) // der Eckball|die Ecke // korner|köşe', { id: 'ugao-b1', n: 'In football also korner. // Im Fußball auch korner. // Futbolda korner de denir.' }),
    ],
    s: [
      s('Udarac iz ugla, lopta u šesnaestercu, i … gol!', 'Corner kick, the ball in the box, and … goal! // Eckball, Ball im Strafraum, und … Tor! // Korner vuruşu, top ceza sahasında ve … gol!', 'Udarac iz ugla'),
    ],
    xa: 'r0',
    x: [
      C('extended_listening', 'What is the score at the end of the commentary? // Wie steht es am Ende? // Anlatımın sonunda skor ne?', ['2:1 for the home team // 2:1 für die Heimmannschaft // ev sahibi lehine 2-1', '1:1 // 1:1 // 1-1', '0:2 // 0:2 // 0-2'], 0, { i: LISTEN, a: 'Dobro veče, dragi slušaoci, javljamo se uživo sa stadiona. Osamdeset osma minuta, rezultat je jedan-jedan. Domaći napadaju … dodavanje po desnoj strani, udarac iz ugla … lopta u šesnaestercu, skok, glava – i gol! Dva-jedan za domaće! Stadion je eksplodirao! Igrači slave trčeći prema navijačima. Još dvije minute do kraja. (Utakmica je izmišljena.)' }),
      C('listen_select', 'How was the goal scored? // Wie fiel das Tor? // Gol nasıl atıldı?', ['with a header after a corner // per Kopfball nach einer Ecke // kornerden sonra kafayla', 'from a penalty // per Elfmeter // penaltıdan', 'with a long shot // mit einem Fernschuss // uzaktan şutla'], 0, { i: LISTEN, a: 'Udarac iz ugla … lopta u šesnaestercu, skok, glava – i gol!' }),
      C('listen_select', 'What are the players doing? // Was machen die Spieler? // Oyuncular ne yapıyor?', ['celebrating, running towards the fans // feiern und laufen zu den Fans // kutluyor, taraftarlara doğru koşuyor', 'arguing with the referee // streiten mit dem Schiedsrichter // hakemle tartışıyor', 'leaving the pitch // verlassen das Feld // sahadan çıkıyor'], 0, { i: LISTEN, a: 'Igrači slave trčeći prema navijačima.' }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Duyduğunuzu yazın.', 'Igrači slave trčeći prema navijačima.', { a: 'Igrači slave trčeći prema navijačima.' }),
    ],
  },
  6: {
    i: 'Running, he fell: the present verbal adverb (-ći) and the past verbal adverb (-vši). // Laufend fiel er: Adverbialpartizipien (-ći, -vši). // Koşarken düştü: zarf-fiiller (-ći, -vši).',
    v: [
      v('trčeći', 'adverb', 'running|while running // laufend // koşarken'),
      v('ustavši', 'adverb', 'having got up // nachdem er/sie aufgestanden war // kalkıp|kalktıktan sonra', { reg: 'literary' }),
      vb('izdržati', 'izdržim,izdrže,izdržao', 'to hold out|to endure // durchhalten|aushalten // dayanmak'),
    ],
    s: [
      s('Trčeći prema golu, napadač se okliznuo i pao.', 'Running towards the goal, the striker slipped and fell. // Aufs Tor laufend rutschte der Stürmer aus und fiel. // Kaleye doğru koşarken forvet kaydı ve düştü.', 'Trčeći'),
      s('Slušajući navijače, igrači su dobili novu snagu.', 'Listening to the fans, the players got new strength. // Als sie die Fans hörten, bekamen die Spieler neue Kraft. // Taraftarları dinleyerek oyuncular yeniden güç buldu.', 'Slušajući'),
      s('Ustavši brzo, nastavila je trčati.', 'Getting up quickly, she kept running. // Schnell aufgestanden, lief sie weiter. // Hızla kalkıp koşmaya devam etti.', 'Ustavši', { reg: 'literary' }),
      s('Izdržali smo do kraja, braneći se cijelo poluvrijeme.', 'We held out to the end, defending the whole half. // Wir hielten bis zum Ende durch und verteidigten die ganze Halbzeit. // Bütün devre savunma yaparak sonuna kadar dayandık.', 'braneći se'),
    ],
    g: gn('bs-g-verbal-adverb-present', 'Present verbal adverb (-ći, from imperfective verbs) = while doing, same subject: trčeći, slušajući, braneći se. Past verbal adverb (-vši/-avši, perfective) = having done: ustavši, rekavši (formal/literary). In speech, a clause is more common: Dok je trčao … / Kad je ustala … // -ći (imperfektiv) = während man tut; -vši (perfektiv) = nachdem man getan hat (gehoben). Im Gespräch eher Nebensätze. // -ći (bitmemiş) = yaparken; -vši (bitmiş) = yaptıktan sonra (resmî). Konuşmada daha çok yan cümle.',
      [['Gledajući utakmicu, zaboravio je na večeru.', 'Watching the match, he forgot about dinner. // Beim Spielschauen vergaß er das Abendessen. // Maçı izlerken akşam yemeğini unuttu.']]),
    xa: 'o0 t1',
    x: [
      C('case_selection', '___ himnu, igrači su stajali mirno. // … // …', ['Slušajući', 'Saslušavši', 'Slušati'], 0, { i: FORM }),
      I('sentence_transformation', 'Use a verbal adverb (-ći): “Dok je vozio bicikl, slušao je muziku.” → // Mit -ći: // -ći ile:', 'Vozeći bicikl, slušao je muziku.'),
      Z('affix_exercise', 'Navijači su napustili stadion pjevaj___.', ['ući :: ući,avši,anje'], 'The fans left the stadium singing. // Die Fans verließen singend das Stadion. // Taraftarlar şarkı söyleyerek stadyumdan çıktı.'),
      C('correct_sentence_selection', WHICH, ['Čekajući autobus, pročitala sam vijesti.', 'Čekajući autobus, vijesti su bile zanimljive.', 'Čekavši autobus, pročitala sam vijesti dok čekam.'], 0),
    ],
  },
  7: {
    i: 'Football clubs and fans in BiH. // Fußballklubs und Fans in BiH. // BiH’de futbol kulüpleri ve taraftarlar.',
    v: [
      n('rival', 'm', 'rivali', 'rival // der Rivale // rakip|ezeli rakip'),
      n('tribina', 'f', 'tribine', 'stand (stadium) // die Tribüne // tribün'),
      n('dres', 'm', 'dresovi', 'kit|team shirt // das Trikot // forma'),
      v('fer-plej', 'noun', 'fair play // das Fairplay // centilmenlik', { g: 'm' }),
      n('zastava', 'f', 'zastave', 'flag // die Fahne // bayrak'),
      n('nasilje', 'n', null, 'violence // die Gewalt // şiddet'),
      v('vjeran', 'adjective', 'loyal|faithful // treu // sadık'),
      v('zadirkivati', 'verb', 'to tease // necken // takılmak'),
    ],
    rd: rd('Fans in BiH // Fans in BiH // BiH’de taraftarlar', 'culture',
      'Fudbal je u Bosni i Hercegovini, kao i u većem dijelu Evrope, najpopularniji sport. U Sarajevu postoje dva velika kluba, FK Sarajevo i FK Željezničar, a utakmice između njih zovu se sarajevski derbi. Za vrijeme derbija grad je podijeljen na dvije boje: bordo i plavu. Navijači se rado zadirkuju, a u mnogim porodicama otac navija za jedan, a sin za drugi klub.\n\nVelika rivalstva postoje i u drugim gradovima, a mnogi klubovi imaju dugu historiju i vjerne navijače, od Mostara do Banje Luke i Tuzle.\n\nReprezentacija, koju navijači zovu „Zmajevi“, posebno je važna. Kad se 2014. godine prvi put plasirala na Svjetsko prvenstvo, u Brazil, slavilo se na ulicama cijele zemlje.\n\nNavijačka atmosfera zna biti fantastična: pjesme, zastave, koreografije na tribinama. Nažalost, ponekad se desi i nasilje, pa klubovi i policija stalno rade na sigurnosti stadiona. Većina navijača, ipak, dolazi sa samo jednim ciljem – da gleda dobru utakmicu i navija za svoj tim, poštujući fer-plej.',
      'In Bosnia and Herzegovina, as in most of Europe, football is the most popular sport. In Sarajevo there are two big clubs, FK Sarajevo and FK Željezničar, and the matches between them are called the Sarajevo derby. During the derby the city is divided into two colours: maroon and blue. Fans like to tease each other, and in many families the father supports one club and the son the other.\n\nBig rivalries also exist in other cities, and many clubs have a long history and loyal fans, from Mostar to Banja Luka and Tuzla.\n\nThe national team, which fans call the “Dragons”, is especially important. When it qualified for the World Cup for the first time in 2014, in Brazil, people celebrated in the streets all over the country.\n\nThe fan atmosphere can be fantastic: songs, flags, choreographies in the stands. Unfortunately, violence sometimes happens too, so clubs and police are constantly working on stadium safety. Most fans, however, come with just one goal – to watch a good match and support their team, respecting fair play. // Fußball ist in Bosnien und Herzegowina, wie in den meisten Teilen Europas, der beliebteste Sport. In Sarajevo gibt es zwei große Klubs, FK Sarajevo und FK Željezničar, und die Spiele zwischen ihnen heißen Sarajevoer Derby. Während des Derbys ist die Stadt in zwei Farben geteilt: Bordeaux und Blau. Die Fans necken sich gern, und in vielen Familien ist der Vater für den einen und der Sohn für den anderen Klub.\n\nGroße Rivalitäten gibt es auch in anderen Städten, und viele Klubs haben eine lange Geschichte und treue Fans, von Mostar bis Banja Luka und Tuzla.\n\nDie Nationalmannschaft, die die Fans „Drachen“ nennen, ist besonders wichtig. Als sie sich 2014 zum ersten Mal für eine Weltmeisterschaft qualifizierte, in Brasilien, wurde im ganzen Land auf den Straßen gefeiert.\n\nDie Fanatmosphäre kann fantastisch sein: Gesänge, Fahnen, Choreografien auf den Tribünen. Leider kommt es manchmal auch zu Gewalt, deshalb arbeiten Klubs und Polizei ständig an der Sicherheit in den Stadien. Die meisten Fans kommen aber mit nur einem Ziel – ein gutes Spiel zu sehen und ihr Team anzufeuern, mit Respekt vor dem Fairplay. // Futbol, Avrupa’nın büyük kısmında olduğu gibi Bosna-Hersek’te de en popüler spordur. Saraybosna’da iki büyük kulüp var: FK Sarajevo ve FK Željezničar; aralarındaki maçlara Saraybosna derbisi denir. Derbi sırasında şehir iki renge bölünür: bordo ve mavi. Taraftarlar birbirine takılmayı sever; birçok ailede baba bir kulübü, oğul diğerini tutar.\n\nBüyük rekabetler başka şehirlerde de var; Mostar’dan Banja Luka’ya ve Tuzla’ya kadar birçok kulübün uzun bir tarihi ve sadık taraftarları bulunuyor.\n\nTaraftarların “Ejderhalar” dediği millî takım özellikle önemlidir. 2014’te ilk kez Dünya Kupası’na, Brezilya’ya katılmaya hak kazandığında bütün ülkede sokaklarda kutlama yapıldı.\n\nTaraftar atmosferi harika olabiliyor: şarkılar, bayraklar, tribünlerde koreografiler. Ne yazık ki bazen şiddet de yaşanıyor, bu yüzden kulüpler ve polis stadyum güvenliği üzerinde sürekli çalışıyor. Yine de taraftarların çoğu tek bir amaçla geliyor – iyi bir maç izlemek ve centilmenliğe saygı göstererek takımını desteklemek.',
      [
        q('specific_information', 'What is the Sarajevo derby? // Was ist das Sarajevoer Derby? // Saraybosna derbisi nedir?', ['a match between FK Sarajevo and FK Željezničar // ein Spiel zwischen FK Sarajevo und FK Željezničar // FK Sarajevo ile FK Željezničar arasındaki maç', 'a race through the city // ein Lauf durch die Stadt // şehir içi bir koşu', 'a national team match // ein Länderspiel // millî maç'], 0),
        q('mc_comprehension', 'Why was 2014 special? // Warum war 2014 besonders? // 2014 neden özeldi?', ['The national team played its first World Cup. // Die Nationalmannschaft spielte ihre erste WM. // Millî takım ilk Dünya Kupası’nı oynadı.', 'A new stadium opened. // Ein neues Stadion wurde eröffnet. // Yeni bir stadyum açıldı.', 'The derby was cancelled. // Das Derby wurde abgesagt. // Derbi iptal edildi.'], 0),
        q('true_false', 'According to the text, most fans come to fight. // Laut Text kommen die meisten Fans, um zu kämpfen. // Metne göre taraftarların çoğu kavga için geliyor.', TF, 1),
      ],
      [['podijeljen', 'divided // geteilt // bölünmüş'], ['zadirkivati', 'to tease // necken // takılmak'], ['vjeran', 'loyal|faithful // treu // sadık'], ['nasilje', 'violence // die Gewalt // şiddet'], ['zastava', 'flag // die Fahne // bayrak']]),
    x: [
      C('vocabulary_in_context', 'Kupio sam ___ s imenom svog omiljenog igrača. // … // …', ['dres', 'rivala', 'tribinu'], 0),
      C('scenario_decision', 'You’re at a derby; a fan near you starts insulting the other team’s fans. What do you say? // Beim Derby beleidigt ein Fan die Gegner. Was sagst du? // Derbide yanınızdaki bir taraftar rakip taraftarlara hakaret etmeye başlıyor. Ne dersiniz?', ['Hajde, polako, došli smo gledati fudbal.', 'Super, i ja ću!', 'Idem ja na teren.'], 0),
    ],
  },
  8: {
    i: 'Write a short match report. // Schreib einen kurzen Spielbericht. // Kısa bir maç raporu yazın.',
    v: [
      vb('izjednačiti', 'izjednačim,izjednače,izjednačio', 'to equalise // ausgleichen // beraberliği sağlamak'),
      n('preokret', 'm', 'preokreti', 'turnaround|comeback // die Wende // geri dönüş|ters köşe'),
    ],
    s: [
      s('Gosti su izjednačili u posljednjoj minuti.', 'The visitors equalised in the last minute. // Die Gäste glichen in der letzten Minute aus. // Konuk takım son dakikada beraberliği sağladı.', 'izjednačili'),
    ],
    xa: 't0 d0',
    x: [
      W('description', 'Write a match report (100–140 words) for a club website (real or invented match – write “izmišljeno” if invented). Include the score, key moments, one quote. Use at least two time clauses (čim, nakon što, dok …) and one verbal adverb (-ći). // Schreib einen Spielbericht (100–140 Wörter) für eine Vereinswebsite. // Bir kulüp sitesi için maç raporu yazın (100–140 kelime).', 100, 140,
        'POBJEDA U POSLJEDNJIM MINUTAMA\nNaš ženski rukometni klub pobijedio je u subotu ekipu iz Zenice rezultatom 28:26. Utakmica je počela loše: nakon što su gošće povele s pet golova razlike, trener je zatražio tajm-aut. Čim je počelo drugo poluvrijeme, naše igračice su zaigrale mnogo brže. Golmanka Amina odbranila je tri udarca zaredom, a navijači su je pozdravili pjevajući njeno ime. Dok je do kraja bilo još dvije minute, rezultat je bio izjednačen, ali smo na kraju bili bolji.\n„Ponosna sam na djevojke jer nisu odustale“, rekla je trenerica poslije utakmice.\n(Izmišljeno.)',
        ck('Score, key moments, quote. // Ergebnis, Schlüsselmomente, Zitat. // Skor, önemli anlar, alıntı.', 'Two time clauses. // Zwei Temporalsätze. // İki zaman cümlesi.', 'One verbal adverb (-ći). // Ein Adverbialpartizip. // Bir zarf-fiil.', 'len'), { rubric: ['task', 'structure', 'grammar', 'vocabulary'] }),
    ],
  },
  9: {
    i: 'Commentate a scene like a sports reporter. // Kommentiere eine Szene wie ein Sportreporter. // Bir sahneyi spor spikeri gibi anlatın.',
    v: [
      v('neviđeno', 'adverb', 'incredible|unprecedented // unglaublich|noch nie gesehen // görülmemiş', { n: 'Commentator style: Neviđeno! // Kommentatorenstil. // Spiker üslubu.' }),
      v('kakav potez', 'phrase', 'what a move! // was für ein Spielzug! // ne hareket!'),
    ],
    s: [
      s('Kakav potez! Prolazeći pored dvojice igrača, šutira i … gol!', 'What a move! Passing two players, he shoots and … goal! // Was für ein Spielzug! An zwei Spielern vorbei, er schießt und … Tor! // Ne hareket! İki oyuncuyu geçerek şut çekiyor ve … gol!', 'Kakav potez'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Commentate a sports scene (any sport, 45–60 seconds) as if live on radio. Use the present tense, time clauses (čim, dok) and verbal adverbs (-ći). // Kommentiere eine Sportszene (45–60 Sekunden) live wie im Radio. // Bir spor sahnesini radyoda canlı yayındaymış gibi anlatın (45–60 saniye).', m: 'Dobro veče iz Skenderije! Do kraja je još trideset sekundi, rezultat je izjednačen. Lopta je kod našeg plejmejkera. Driblajući, prolazi pored jednog igrača, pa drugog … dodaje centru … šut … ne ulazi! Skok uzima naš krilni igrač i, čim dobije loptu, šutira za tri poena … i koš! Neviđeno! Publika skače, igrači se grle. Kakva utakmica!' }),
      P('answer_spoken_question', { q: 'Koji sport najradije gledaš ili treniraš i zašto?', m: 'Najradije gledam košarku, jer je brza i do posljednje sekunde ne znaš ko će pobijediti.' }),
    ],
  },
  10: {
    i: 'Review: sport vocabulary, time clauses, verbal adverbs. // Wiederholung: Sport, Temporalsätze, Adverbialpartizipien. // Tekrar: spor, zaman cümleleri, zarf-fiiller.',
    r: '*', xm: 6,
    s: [
      s('Čim je sudija odsvirao kraj, navijači su počeli pjevati, mašući zastavama.', 'As soon as the referee blew the final whistle, the fans started singing, waving flags. // Sobald der Schiedsrichter abpfiff, begannen die Fans fahnenschwenkend zu singen. // Hakem bitiş düdüğünü çalar çalmaz taraftarlar bayrak sallayarak şarkı söylemeye başladı.', 'Čim'),
    ],
    xa: 'o0 t0',
    x: [
      C('case_selection', 'Ne mogu se smiriti ___ ne vidim rezultat. // … // …', ['dok', 'čim', 'nakon što'], 0, { i: FORM }),
      C('case_selection', 'Navijači su ušli na stadion ___. // … // …', ['pjevajući', 'pjevavši', 'pjevati'], 0, { i: FORM }),
      I('translate_sentence', 'Translate: “Call me as soon as the match ends.” // Übersetze: „Ruf mich an, sobald das Spiel endet.“ // Çevirin: “Maç biter bitmez beni ara.”', 'Nazovi me čim završi utakmica.|Nazovi me čim se završi utakmica.|Nazovi me čim utakmica završi.|Nazovi me čim se utakmica završi.|Zovi me čim završi utakmica.'),
      C('listen_select', 'Why didn’t Emir run the marathon? // Warum ist Emir den Marathon nicht gelaufen? // Emir neden maratonu koşmadı?', ['He injured his knee during training. // Er hat sich beim Training am Knie verletzt. // Antrenmanda dizini sakatladı.', 'It was cancelled. // Er wurde abgesagt. // İptal edildi.', 'He overslept. // Er hat verschlafen. // Uyuyakaldı.'], 0, { i: LISTEN, a: 'Pripremao sam se šest mjeseci, ali sedmicu prije trke, trčeći po kiši, povrijedio sam koljeno. Doktor je rekao da ne smijem trčati dok se potpuno ne oporavim. Iduće godine sigurno!' }),
      R('interactive_conversation', 'A friend asks you to join a five-a-side football (or another) team. Ask about training times and level, and decide. // Ein Freund fragt, ob du in seinem Team mitspielst. Frag nach Trainingszeiten und Niveau. // Bir arkadaşınız sizi takımına çağırıyor. Antrenman saatlerini ve seviyeyi sorun, karar verin.', [
        ['Emir', 'Fali nam jedan igrač za mali fudbal. Hoćeš li s nama?', 'We’re one player short for five-a-side. Do you want to join us? // Uns fehlt ein Spieler fürs Kleinfeld. Machst du mit? // Halı saha için bir oyuncumuz eksik. Bize katılır mısın?'],
        ['Ti', '…', true],
        ['Emir', 'Igramo utorkom i četvrtkom od osam. Nismo profesionalci, ne brini.', 'We play Tuesdays and Thursdays from eight. We’re not professionals, don’t worry. // Wir spielen dienstags und donnerstags ab acht. Wir sind keine Profis, keine Sorge. // Salı ve perşembe sekizden itibaren oynuyoruz. Profesyonel değiliz, merak etme.'],
        ['Ti', '…', true],
      ]),
    ],
  },
};
