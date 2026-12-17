const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  1: {
    i: 'Agreeing and disagreeing. // Katılmak ve itiraz etmek. // Slaganje i neslaganje.',
    v: [
      vb('zustimmen', 'stimmt zu|stimmte zu|hat zugestimmt', 'to agree // katılmak, onaylamak // složiti se'),
      w('Da haben Sie recht.', 'phrase', 'You\'re right there. // Bu konuda haklısınız. // Tu ste u pravu.', { id: 'da-haben-sie-recht' }),
      w('Das sehe ich anders.', 'phrase', 'I see it differently. // Ben farklı görüyorum. // Ja to vidim drugačije.', { id: 'das-sehe-ich-anders' }),
      w('Da bin ich mir nicht so sicher.', 'phrase', 'I\'m not so sure about that. // Bundan pek emin değilim. // Nisam baš siguran u to.', { id: 'da-bin-ich-mir-nicht-so-sicher' }),
      w('Genau!', 'phrase', 'Exactly! // Aynen! // Tačno!', { id: 'genau-ausruf' }),
      w('Im Gegenteil!', 'phrase', 'On the contrary! // Tam tersine! // Naprotiv!', { id: 'im-gegenteil' }),
      n('Standpunkt', 'm', 'die Standpunkte', 'point of view // bakış açısı // stav|gledište'),
      vb('überzeugen', 'überzeugt|überzeugte|hat überzeugt', 'to convince // ikna etmek // uvjeriti'),
    ],
    r: 'widersprechen meinung argument',
    s: [
      s('Da haben Sie recht, das habe ich nicht bedacht.', 'You\'re right there, I hadn\'t considered that. // Bu konuda haklısınız, bunu düşünmemiştim. // Tu ste u pravu, to nisam uzeo u obzir.', 'recht'),
      s('Das sehe ich anders: Für mich ist Sicherheit wichtiger.', 'I see it differently: for me safety is more important. // Ben farklı görüyorum: Benim için güvenlik daha önemli. // Ja to vidim drugačije: meni je sigurnost važnija.', 'anders'),
      s('Ihre Argumente haben mich nicht überzeugt.', 'Your arguments didn\'t convince me. // Argümanlarınız beni ikna etmedi. // Vaši argumenti me nisu uvjerili.', 'überzeugt'),
    ],
    x: [
      K('word_categorization', [['zustimmen', ['Genau!', 'Da haben Sie recht.', 'Das finde ich auch.']], ['teilweise zustimmen', ['Da ist etwas dran, aber …', 'Im Prinzip ja, aber …', 'Das stimmt zum Teil.']], ['widersprechen', ['Das sehe ich anders.', 'Im Gegenteil!', 'Da bin ich mir nicht so sicher.']]]),
      C('appropriate_response', 'Ihr Kollege sagt: „Meetings am Freitagnachmittag sind sinnlos." Sie sind seiner Meinung. Was sagen Sie?', ['Genau! Da denkt sowieso jeder ans Wochenende.', 'Das sehe ich anders.', 'Im Gegenteil!'], 0),
      M('word_matching', [['zustimmen', 'to agree // katılmak // složiti se'], ['widersprechen', 'to disagree // itiraz etmek // proturječiti'], ['überzeugen', 'to convince // ikna etmek // uvjeriti'], ['der Standpunkt', 'point of view // bakış açısı // stav']]),
    ],
  },
  2: {
    i: 'A family discussion at the dinner table. // Yemek masasında aile tartışması. // Porodična rasprava za stolom.',
    v: [n('Taschengeld', 'n', '(kein Plural)', 'pocket money // harçlık // džeparac'), n('Ausgang', 'm', 'die Ausgänge', 'going out (permission)|exit // dışarı çıkma izni|çıkış // izlazak|izlaz')],
    r: 'das-sehe-ich-anders da-haben-sie-recht im-gegenteil',
    d: dl('Streit am Esstisch // Yemek masasında tartışma // Svađa za stolom', 'Family Hodžić in Munich: Lana (16) wants to go to a festival. // Münih\'teki Hodžić ailesi: Lana (16) bir festivale gitmek istiyor. // Porodica Hodžić u Münchenu: Lana (16) želi ići na festival.', [
      ['Lana', 'Mama, Papa, darf ich im Juli mit Mia und Sara zum Festival an den Chiemsee? Drei Tage, mit Zelt.', 'Mum, Dad, can I go to the festival at Lake Chiemsee in July with Mia and Sara? Three days, with a tent. // Anne, baba, temmuzda Mia ve Sara ile Chiemsee\'deki festivale gidebilir miyim? Üç gün, çadırla. // Mama, tata, smijem li u julu s Mijom i Sarom na festival na Chiemsee? Tri dana, sa šatorom.'],
      ['Vater', 'Drei Tage ohne Erwachsene? Auf keinen Fall. Du bist erst sechzehn.', 'Three days without adults? No way. You\'re only sixteen. // Üç gün yetişkinsiz mi? Asla. Daha on altı yaşındasın. // Tri dana bez odraslih? Nikako. Tek ti je šesnaest.'],
      ['Lana', 'Das sehe ich anders! Mias Eltern haben schon Ja gesagt. Und ich bezahle das Ticket von meinem Taschengeld.', 'I see it differently! Mia\'s parents have already said yes. And I\'ll pay for the ticket from my pocket money. // Ben öyle düşünmüyorum! Mia\'nın ailesi çoktan evet dedi. Bileti de harçlığımdan ödeyeceğim. // Ja to vidim drugačije! Mijini roditelji su već rekli da. A kartu plaćam od svog džeparca.'],
      ['Mutter', 'Moment, statt gleich zu streiten, sollten wir in Ruhe darüber reden. Lana, wer passt auf euch auf?', 'Wait, instead of arguing straight away, we should talk about it calmly. Lana, who will look after you? // Bir dakika, hemen tartışmak yerine sakince konuşalım. Lana, size kim göz kulak olacak? // Čekajte, umjesto da se odmah svađamo, trebali bismo mirno razgovarati. Lana, ko će paziti na vas?'],
      ['Lana', 'Saras großer Bruder kommt mit, er ist zwanzig. Und wir melden uns jeden Abend.', 'Sara\'s big brother is coming, he\'s twenty. And we\'ll check in every evening. // Sara\'nın ağabeyi geliyor, yirmi yaşında. Her akşam da haber veririz. // Sarin stariji brat ide s nama, ima dvadeset godina. I javljat ćemo se svako veče.'],
      ['Vater', 'Hm. Da hast du einen Punkt. Aber du gehst nicht, ohne dass ich vorher mit Saras Bruder gesprochen habe.', 'Hm. You have a point there. But you\'re not going without me having talked to Sara\'s brother first. // Hm. Burada haklısın. Ama ben önce Sara\'nın ağabeyiyle konuşmadan gitmiyorsun. // Hm. Tu imaš poentu. Ali ne ideš a da ja prije toga ne razgovaram sa Sarinim bratom.'],
      ['Lana', 'Deal! Danke, Papa!', 'Deal! Thanks, Dad! // Anlaştık! Sağ ol baba! // Dogovoreno! Hvala, tata!'],
    ]),
    x: [
      C('dialogue_comprehension', 'Was möchte Lana?', ['mit Freundinnen drei Tage auf ein Festival', 'mehr Taschengeld', 'allein in den Urlaub fliegen'], 0),
      C('dialogue_comprehension', 'Unter welcher Bedingung darf Lana gehen?', ['Der Vater spricht vorher mit Saras Bruder.', 'Die Mutter kommt mit.', 'Sie bleibt nur einen Tag.'], 0),
      C('speaker_intention', 'Was will die Mutter mit ihrem Satz erreichen?', ['ein ruhiges Gespräch statt Streit', 'das Thema beenden', 'Lana bestrafen'], 0),
    ],
  },
  3: {
    i: 'ohne … zu and ohne dass. // ohne … zu ve ohne dass. // ohne … zu i ohne dass.',
    g: ['de-g-statt-ohne-zu', 'ohne … zu + infinitive (without doing) is used when both parts have the same subject: Er ging, ohne sich zu verabschieden. With different subjects, use ohne dass + verb at the end: Er ging, ohne dass ich es bemerkte. Separable verbs: ohne anzurufen. Note: the main clause is positive in German even though English uses "without": Sie hat unterschrieben, ohne den Vertrag zu lesen. // ohne … zu + mastar (-meden, -madan) her iki kısmın öznesi aynı olduğunda kullanılır: Er ging, ohne sich zu verabschieden. Özneler farklıysa ohne dass + sonda fiil: Er ging, ohne dass ich es bemerkte. Ayrılabilen fiiller: ohne anzurufen. // ohne … zu + infinitiv (a da ne / bez da) koristi se kad oba dijela imaju isti subjekat: Er ging, ohne sich zu verabschieden. S različitim subjektima: ohne dass + glagol na kraju: Er ging, ohne dass ich es bemerkte. Razdvojivi glagoli: ohne anzurufen.',
      [['Sie hat den Vertrag unterschrieben, ohne ihn zu lesen.', 'She signed the contract without reading it. // Sözleşmeyi okumadan imzaladı. // Potpisala je ugovor a da ga nije pročitala.']]],
    r: 'sich-verabschieden',
    s: [
      s('Er ging, ohne sich zu verabschieden.', 'He left without saying goodbye. // Vedalaşmadan gitti. // Otišao je a da se nije pozdravio.', 'ohne'),
      s('Sie ist ins Kino gegangen, ohne dass ihre Eltern es wussten.', 'She went to the cinema without her parents knowing. // Ailesinin haberi olmadan sinemaya gitti. // Otišla je u kino a da roditelji nisu znali.', 'ohne dass'),
      s('Man sollte nicht diskutieren, ohne vorher zuzuhören.', 'You shouldn\'t argue without listening first. // Önce dinlemeden tartışmamalı. // Ne treba raspravljati bez da se prvo sasluša.', 'zuzuhören'),
    ],
    x: [
      I('sentence_transformation', 'Verbinden Sie mit ohne … zu: Er hat das Handy gekauft. Er hat den Preis nicht verglichen.', ['Er hat das Handy gekauft, ohne den Preis zu vergleichen.']),
      I('sentence_transformation', 'Verbinden Sie mit ohne dass: Die Kinder haben gespielt. Die Eltern haben nicht aufgepasst.', ['Die Kinder haben gespielt, ohne dass die Eltern aufgepasst haben.']),
      Z('multiple_blanks', 'Sie hat meine Meinung kritisiert, ohne mich ___ zu lassen. Er hat das Auto genommen, ___ sein Vater es wusste.', [['ausreden', ['ausreden', 'auszureden', 'ausgeredet']], ['ohne dass', ['ohne dass', 'ohne', 'ohne zu']]]),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Er ist gegangen, ohne anzurufen.', 'Er ist gegangen, ohne zu anrufen.', 'Er ist gegangen, ohne er anruft.'], 0),
    ],
  },
  4: {
    i: '(an)statt … zu and statt dass. // (an)statt … zu ve statt dass. // (an)statt … zu i statt dass.',
    g: ['de-g-statt-ohne-zu', '(an)statt … zu + infinitive (instead of doing) – same subject: Statt zu diskutieren, sollten wir handeln. Different subjects: statt dass + verb at the end: Statt dass die Politik handelt, wird nur geredet. anstatt is a bit more formal than statt. If the statt-clause comes first, the main clause starts with the verb. // (an)statt … zu + mastar (-mek yerine) – aynı özne: Statt zu diskutieren, sollten wir handeln. Farklı özneler: statt dass + sonda fiil: Statt dass die Politik handelt, wird nur geredet. anstatt, statt\'tan biraz daha resmîdir. // (an)statt … zu + infinitiv (umjesto da) – isti subjekat: Statt zu diskutieren, sollten wir handeln. Različiti subjekti: statt dass + glagol na kraju: Statt dass die Politik handelt, wird nur geredet. anstatt je malo formalnije od statt.',
      [['Anstatt sich zu beschweren, könntest du auch helfen.', 'Instead of complaining, you could also help. // Şikâyet etmek yerine yardım da edebilirsin. // Umjesto da se žališ, mogao bi i pomoći.']]],
    v: [vb('handeln', 'handelt|handelte|hat gehandelt', 'to act|to trade // harekete geçmek|ticaret yapmak // djelovati|trgovati')],
    r: 'sich-beschweren diskutieren',
    s: [
      s('Statt zu diskutieren, sollten wir endlich handeln.', 'Instead of discussing, we should finally act. // Tartışmak yerine nihayet harekete geçmeliyiz. // Umjesto da raspravljamo, trebali bismo konačno djelovati.', 'Statt'),
      s('Anstatt mit dem Auto zu fahren, nehme ich das Rad.', 'Instead of driving, I take the bike. // Arabayla gitmek yerine bisiklete biniyorum. // Umjesto da vozim auto, uzimam bicikl.', 'Anstatt'),
      s('Statt dass mein Bruder mir hilft, sitzt er nur am Handy.', 'Instead of my brother helping me, he just sits on his phone. // Kardeşim bana yardım edeceğine sadece telefonla oynuyor. // Umjesto da mi brat pomogne, samo sjedi na mobitelu.', 'Statt dass'),
    ],
    x: [
      I('sentence_transformation', 'Verbinden Sie mit statt … zu: Er schaut fern. Er sollte lernen.', ['Statt zu lernen, schaut er fern.', 'Er schaut fern, statt zu lernen.', 'Anstatt zu lernen, schaut er fern.', 'Er schaut fern, anstatt zu lernen.']),
      Z('multiple_blanks', 'Statt Fast Food ___ (essen), koche ich selbst. Statt ___ die Kinder aufräumen, mache ich es wieder allein.', [['zu essen'], ['dass', ['dass', 'zu', 'ohne']]]),
      K('word_categorization', [['… zu (gleiches Subjekt)', ['Ich gehe, ohne zu essen.', 'Er telefoniert, statt zu arbeiten.']], ['… dass (anderes Subjekt)', ['Ich gehe, ohne dass du es merkst.', 'Er arbeitet, statt dass sein Kollege hilft.']]]),
      I('grammar_correction', 'Korrigieren Sie: Statt zu er hilft, redet er nur.', ['Statt zu helfen, redet er nur.']),
    ],
  },
  5: {
    i: 'Letters to the editor. // Okur mektupları. // Pisma čitatelja.',
    v: [n('Leserbrief', 'm', 'die Leserbriefe', 'letter to the editor // okur mektubu // pismo čitatelja'), n('Fahrverbot', 'n', 'die Fahrverbote', 'driving ban // trafiğe çıkma yasağı // zabrana vožnje'), n('Innenstadt', 'f', 'die Innenstädte', 'city centre // şehir merkezi // centar grada')],
    r: 'standpunkt argument ueberzeugen',
    rd: rd('Leserbriefe', 'message', `
Zum Artikel „Autofreie Innenstadt ab 2027?" vom 3. Mai

Endlich! Ich wohne seit zwanzig Jahren in der Altstadt und kann nachts wegen des Verkehrs kaum schlafen. Statt immer mehr Parkplätze zu bauen, sollte die Stadt Bäume pflanzen und Radwege schaffen. Andere Städte wie Kopenhagen oder Wien zeigen, dass es funktioniert. Ich bin zu hundert Prozent dafür.
Renate Holzer, Altstadt

Typisch! Wieder wird etwas beschlossen, ohne die Geschäftsleute zu fragen. Ich habe ein Schuhgeschäft in der Fußgängerzone. Schon jetzt kommen weniger Kunden, weil die Parkgebühren so hoch sind. Wenn die Innenstadt autofrei wird, fahren die Leute ins Einkaufszentrum am Stadtrand. Statt dass die Politik uns hilft, macht sie uns das Leben schwer.
Senad Begić, Inhaber „Schuh-Eck"

Ich sehe beide Seiten. Als Mutter mit zwei kleinen Kindern finde ich weniger Autos gut. Aber meine Mutter ist 78 und kann nicht mehr gut laufen. Wie kommt sie dann zum Arzt in der Innenstadt? Bevor man ein Fahrverbot beschließt, braucht man gute Lösungen – zum Beispiel kostenlose Kleinbusse.
Aylin Demir, Weststadt`,
      [['beschließen', 'to decide (officially) // karar almak // odlučiti, usvojiti'], ['die Fußgängerzone', 'pedestrian zone // yaya bölgesi // pješačka zona'], ['die Parkgebühr', 'parking fee // otopark ücreti // naknada za parkiranje'], ['der Inhaber', 'owner // sahibi // vlasnik']],
      [
        q('mc_comprehension', 'Wer ist ohne Einschränkung für die autofreie Innenstadt?', ['Renate Holzer', 'Senad Begić', 'Aylin Demir'], 0),
        q('specific_information', 'Was befürchtet Senad Begić?', ['dass die Kunden ins Einkaufszentrum fahren', 'dass es zu viele Bäume gibt', 'dass die Radwege zu schmal sind'], 0),
        q('main_idea', 'Welche Position hat Aylin Demir?', ['Sie sieht Vor- und Nachteile und wünscht sich Lösungen.', 'Sie ist komplett dagegen.', 'Sie interessiert sich nicht für das Thema.'], 0),
        TF('Senad Begić wurde vor der Entscheidung gefragt.', false),
      ]),
    x: [
      M('match_headings', [['Leserbrief 1', 'Endlich mehr Ruhe und Grün'], ['Leserbrief 2', 'Angst um das Geschäft'], ['Leserbrief 3', 'Ja, aber mit Lösungen für alle']]),
      W('short_message', 'Write your own short letter to the editor on the topic (50–70 words). Use statt … zu or ohne … zu. // Konuyla ilgili kısa bir okur mektubu yazın (50–70 sözcük). statt … zu veya ohne … zu kullanın. // Napišite vlastito kratko pismo čitatelja na ovu temu (50–70 riječi). Koristite statt … zu ili ohne … zu.', 50, 70, ['grammar', 'coherence', 'task'],
        'Ich finde die Idee gut, aber man sollte nichts beschließen, ohne vorher alle Bürger zu fragen. Statt das ganze Zentrum sofort zu sperren, könnte die Stadt mit zwei Straßen anfangen und schauen, was passiert. Wichtig sind auch gute Busse für ältere Menschen. Dann wären sicher mehr Leute dafür.\nMehmet Arslan, Nordstadt', []),
    ],
  },
  6: {
    i: 'A talk show. // Bir talk show. // Tok-šou.',
    g: ['de-g-statt-ohne-zu', 'Listen for statt … zu and ohne … zu in the talk show. // Talk show\'da statt … zu ve ohne … zu\'ya dikkat edin. // Obratite pažnju na statt … zu i ohne … zu u tok-šou.',
      [['Statt immer nur zu kritisieren, sollten Sie Vorschläge machen.', 'Instead of always just criticizing, you should make suggestions. // Hep eleştirmek yerine öneriler sunmalısınız. // Umjesto da stalno samo kritikujete, trebali biste davati prijedloge.']]],
    v: [n('Talkshow', 'f', 'die Talkshows', 'talk show // talk show // tok-šou'), n('Vier-Tage-Woche', 'f', 'die Vier-Tage-Wochen', 'four-day week // dört günlük çalışma haftası // četverodnevna radna sedmica')],
    r: 'standpunkt zustimmen widersprechen das-sehe-ich-anders',
    d: dl('In der Talkshow // Talk show\'da // U tok-šou', 'TV talk show "Klartext": Should Germany introduce a four-day week? // "Klartext" TV talk show\'u: Almanya dört günlük çalışma haftasına geçmeli mi? // TV tok-šou "Klartext": Treba li Njemačka uvesti četverodnevnu radnu sedmicu?', [
      ['Moderator', 'Frau Dr. Arnold, Sie sind Arbeitspsychologin. Was spricht für die Vier-Tage-Woche?', 'Dr. Arnold, you\'re an occupational psychologist. What speaks for the four-day week? // Dr. Arnold, siz bir iş psikoloğusunuz. Dört günlük haftanın lehine ne var? // Dr. Arnold, vi ste psihologinja rada. Šta govori u prilog četverodnevnoj sedmici?'],
      ['Dr. Arnold', 'Studien zeigen: Wer erholt ist, arbeitet produktiver. In Pilotprojekten haben Firmen genauso viel geschafft, ohne einen ganzen Tag länger zu arbeiten. Und die Mitarbeitenden waren seltener krank.', 'Studies show: those who are rested work more productively. In pilot projects companies achieved just as much without working a whole day longer. And employees were sick less often. // Araştırmalar gösteriyor: Dinlenmiş olan daha verimli çalışır. Pilot projelerde şirketler bir gün daha fazla çalışmadan aynı işi başardı. Çalışanlar da daha az hasta oldu. // Studije pokazuju: ko je odmoran, radi produktivnije. U pilot-projektima firme su postigle jednako mnogo, a da nisu radile cijeli dan duže. I zaposleni su rjeđe bili bolesni.'],
      ['Herr Krämer', 'Das mag für Büros funktionieren. Aber ich habe einen Handwerksbetrieb. Meine Kunden wollen fünf Tage die Woche bedient werden. Statt über weniger Arbeit zu reden, sollten wir lieber über den Fachkräftemangel sprechen.', 'That may work for offices. But I run a trade business. My customers want to be served five days a week. Instead of talking about less work, we should rather talk about the skills shortage. // Bu ofisler için işe yarayabilir. Ama benim bir zanaat işletmem var. Müşterilerim haftada beş gün hizmet almak istiyor. Daha az çalışmayı konuşmak yerine nitelikli işgücü eksikliğini konuşmalıyız. // To možda funkcioniše za kancelarije. Ali ja imam zanatsku radnju. Moji kupci žele usluge pet dana u sedmici. Umjesto da pričamo o manje posla, trebali bismo radije razgovarati o nedostatku stručne radne snage.'],
      ['Dr. Arnold', 'Da bin ich mir nicht so sicher. Gerade die Vier-Tage-Woche kann helfen, junge Leute für das Handwerk zu gewinnen.', 'I\'m not so sure about that. The four-day week in particular can help attract young people to the trades. // Bundan pek emin değilim. Tam da dört günlük hafta gençleri zanaate çekmeye yardımcı olabilir. // U to nisam baš sigurna. Upravo četverodnevna sedmica može pomoći da se mladi privuku u zanate.'],
      ['Herr Krämer', 'Im Prinzip ja, aber wer bezahlt das? Ohne dass der Staat hilft, können kleine Betriebe das nicht schaffen.', 'In principle yes, but who pays for it? Without the state helping, small businesses can\'t manage it. // Prensipte evet ama bunu kim ödeyecek? Devlet yardım etmeden küçük işletmeler bunu başaramaz. // U principu da, ali ko to plaća? Bez pomoći države male firme to ne mogu.'],
      ['Moderator', 'Ein Kompromiss wäre vielleicht: flexible Modelle statt einer Regel für alle?', 'A compromise might be: flexible models instead of one rule for everyone? // Belki bir uzlaşma: herkes için tek bir kural yerine esnek modeller? // Kompromis bi možda bio: fleksibilni modeli umjesto jednog pravila za sve?'],
      ['Herr Krämer', 'Damit könnte ich leben.', 'I could live with that. // Buna razı olabilirim. // S tim bih mogao živjeti.'],
    ]),
    x: [
      C('extended_listening', 'Welches Argument nennt Dr. Arnold für die Vier-Tage-Woche?', ['Erholte Menschen arbeiten produktiver.', 'Firmen sparen Geld für Strom.', 'Die Kunden wollen es.'], 0),
      C('extended_listening', 'Was ist Herrn Krämers Hauptproblem?', ['Seine Kunden wollen fünf Tage bedient werden.', 'Er arbeitet zu viel.', 'Er hat zu viele Mitarbeiter.'], 0),
      C('speaker_intention', 'Was bedeutet Herrn Krämers letzter Satz „Damit könnte ich leben"?', ['Er akzeptiert den Kompromiss.', 'Er ist dagegen.', 'Er will umziehen.'], 0),
      Z('listen_complete', 'Firmen haben genauso viel geschafft, ___ einen ganzen Tag länger ___ arbeiten.', [['ohne'], ['zu']], null, { audio: 'In Pilotprojekten haben Firmen genauso viel geschafft, ohne einen ganzen Tag länger zu arbeiten.' }),
    ],
  },
  7: {
    i: 'May I interrupt? Taking turns in a discussion. // Araya girebilir miyim? Tartışmada söz almak. // Smijem li prekinuti? Uzimanje riječi u raspravi.',
    v: [
      w('Darf ich kurz unterbrechen?', 'phrase', 'May I interrupt briefly? // Kısaca araya girebilir miyim? // Smijem li kratko prekinuti?', { id: 'darf-ich-kurz-unterbrechen' }),
      w('Lassen Sie mich bitte ausreden.', 'phrase', 'Please let me finish. // Lütfen sözümü bitirmeme izin verin. // Molim vas, pustite me da završim.', { id: 'lassen-sie-mich-bitte-ausreden' }),
      w('Dazu möchte ich etwas sagen.', 'phrase', 'I\'d like to say something about that. // Buna bir şey eklemek istiyorum. // O tome bih htio nešto reći.', { id: 'dazu-moechte-ich-etwas-sagen' }),
      vb('unterbrechen', 'unterbricht|unterbrach|hat unterbrochen', 'to interrupt // sözünü kesmek // prekinuti'),
      w('Wie meinen Sie das?', 'phrase', 'What do you mean by that? // Bununla ne demek istiyorsunuz? // Kako to mislite?', { id: 'wie-meinen-sie-das' }),
    ],
    r: 'zustimmen widersprechen',
    x: [
      R('interactive_conversation', 'Take part in a discussion about a smoking ban in parks. Use phrases to interrupt, ask and disagree. // Parklarda sigara yasağı hakkında bir tartışmaya katılın. Araya girmek, sormak ve itiraz etmek için kalıplar kullanın. // Učestvujte u raspravi o zabrani pušenja u parkovima. Koristite fraze za prekidanje, pitanje i neslaganje.', [
        ['Herr Vogel', 'Also, ich finde ein Rauchverbot in Parks völlig übertrieben. Das ist doch frische Luft, da stört der Rauch niemanden, und außerdem …', 'Well, I find a smoking ban in parks completely exaggerated. That\'s fresh air, the smoke doesn\'t bother anyone, and besides … // Bence parklarda sigara yasağı tamamen abartı. Orası açık hava, duman kimseyi rahatsız etmez, ayrıca… // Pa, meni je zabrana pušenja u parkovima potpuno pretjerana. To je svjež zrak, dim nikome ne smeta, a osim toga …'],
        LT(['Entschuldigung, darf ich kurz unterbrechen? Auf den Spielplätzen liegen sehr viele Zigarettenkippen.', 'Stopp! Sie haben unrecht!', 'Hm.'], 0),
        ['Herr Vogel', 'Lassen Sie mich bitte ausreden. Dafür gibt es Mülleimer.', 'Please let me finish. That\'s what bins are for. // Lütfen sözümü bitirmeme izin verin. Bunun için çöp kutuları var. // Pustite me da završim, molim vas. Za to postoje kante.'],
        LT(['Natürlich, Entschuldigung. Aber dazu möchte ich etwas sagen: Viele benutzen die Mülleimer leider nicht.', 'Nein, ich rede jetzt.', 'Okay, dann bin ich still.'], 0),
        ['Herr Vogel', 'Dann muss man eben mehr kontrollieren statt alles zu verbieten.', 'Then you just need more checks instead of banning everything. // O zaman her şeyi yasaklamak yerine daha çok denetlemek gerekir. // Onda treba više kontrolisati umjesto da se sve zabranjuje.'],
        LT(['Da ist etwas dran. Ein Kompromiss wären vielleicht Raucherzonen weit weg von den Spielplätzen.', 'Das ist dumm.', 'Wie meinen?'], 0),
      ]),
      C('appropriate_response', 'Jemand unterbricht Sie zum dritten Mal. Was sagen Sie höflich, aber bestimmt?', ['Lassen Sie mich bitte ausreden.', 'Halten Sie den Mund!', 'Na gut, dann reden Sie.'], 0),
    ],
  },
  8: {
    i: 'Finding a compromise. // Uzlaşma bulmak. // Pronalaženje kompromisa.',
    v: [
      n('Kompromiss', 'm', 'die Kompromisse', 'compromise // uzlaşma // kompromis'),
      vb('sich einigen', 'einigt sich|einigte sich|hat sich geeinigt', 'to agree (on) // anlaşmak // dogovoriti se'),
      vb('nachgeben', 'gibt nach|gab nach|hat nachgegeben', 'to give in // boyun eğmek, taviz vermek // popustiti'),
      n('Lösung', 'f', 'die Lösungen', 'solution // çözüm // rješenje'),
      w('Damit könnte ich leben.', 'phrase', 'I could live with that. // Buna razı olabilirim. // S tim bih mogao živjeti.', { id: 'damit-koennte-ich-leben' }),
      w('Wie wäre es, wenn wir …?', 'phrase', 'How about if we …? // … yapsak nasıl olur? // Kako bi bilo da mi …?', { id: 'wie-waere-es-wenn-wir' }),
    ],
    r: 'standpunkt zustimmen',
    s: [
      s('Nach langer Diskussion haben wir uns auf einen Kompromiss geeinigt.', 'After a long discussion we agreed on a compromise. // Uzun bir tartışmadan sonra bir uzlaşmada anlaştık. // Nakon duge rasprave dogovorili smo se o kompromisu.', 'Kompromiss'),
      s('Wie wäre es, wenn wir uns die Kosten teilen?', 'How about splitting the costs? // Masrafları paylaşsak nasıl olur? // Kako bi bilo da podijelimo troškove?', 'Wie wäre es'),
      s('Diesmal gebe ich nach, aber nächstes Mal entscheide ich.', 'This time I\'ll give in, but next time I decide. // Bu sefer taviz veriyorum ama bir dahaki sefere ben karar veririm. // Ovaj put popuštam, ali sljedeći put ja odlučujem.', 'gebe'),
    ],
    x: [
      O('sentence_ordering', 'Bringen Sie das Gespräch in eine logische Reihenfolge.', 'Ich möchte im Urlaub ans Meer. || Und ich lieber in die Berge. || Wie wäre es, wenn wir beides machen? || Eine Woche Meer und eine Woche Berge? || Damit könnte ich leben.'),
      M('word_matching', [['sich einigen', 'to agree // anlaşmak // dogovoriti se'], ['nachgeben', 'to give in // taviz vermek // popustiti'], ['der Kompromiss', 'compromise // uzlaşma // kompromis'], ['die Lösung', 'solution // çözüm // rješenje']]),
      C('scenario_decision', 'Sie und Ihr Mitbewohner streiten über das Putzen. Welcher Vorschlag ist ein Kompromiss?', ['Wir machen einen Putzplan: Jeder putzt abwechselnd eine Woche.', 'Ab jetzt putzt du alles.', 'Wir putzen gar nicht mehr.'], 0),
    ],
  },
  9: {
    i: 'Writing an opinion piece. // Bir görüş yazısı yazmak. // Pisanje komentara.',
    g: ['de-g-statt-ohne-zu', 'An opinion piece (Kommentar) clearly shows the author\'s view. statt … zu and ohne … zu help to criticize and suggest alternatives: Statt neue Straßen zu bauen, sollte die Stadt … Man darf nicht entscheiden, ohne die Bürger zu fragen. // Bir görüş yazısı yazarın bakışını açıkça gösterir. statt … zu ve ohne … zu eleştirmeye ve alternatif önermeye yardım eder. // Komentar jasno pokazuje autorov stav. statt … zu i ohne … zu pomažu da se kritikuje i predlože alternative.',
      [['Man darf nicht entscheiden, ohne die Bürger zu fragen.', 'You must not decide without asking the citizens. // Vatandaşlara sormadan karar verilmemeli. // Ne smije se odlučivati a da se ne pitaju građani.']]],
    v: [n('Kommentar', 'm', 'die Kommentare', 'commentary|comment // yorum // komentar')],
    r: 'standpunkt argument kompromiss loesung',
    x: [
      W('argument', 'Write a short opinion piece (110–140 words) for your local newspaper: "Should the school week have only four days?" or another local topic. State your opinion, give arguments, criticize something and propose an alternative. Use statt … zu, ohne … zu or ohne dass at least twice. // Yerel gazeteniz için kısa bir görüş yazısı yazın (110–140 sözcük): "Okul haftası sadece dört gün mü olmalı?" ya da başka bir yerel konu. Görüşünüzü belirtin, argüman verin, bir şeyi eleştirin ve alternatif önerin. En az iki kez statt … zu, ohne … zu veya ohne dass kullanın. // Napišite kratak komentar (110–140 riječi) za lokalne novine: "Treba li školska sedmica imati samo četiri dana?" ili drugu lokalnu temu. Iznesite mišljenje, argumente, kritikujte nešto i predložite alternativu. Bar dva puta koristite statt … zu, ohne … zu ili ohne dass.', 110, 140, ['grammar', 'coherence', 'structure', 'task'],
        'Mehr Busse statt mehr Parkplätze!\n\nDie Stadt plant ein neues Parkhaus im Zentrum für sieben Millionen Euro. Ich halte das für einen Fehler.\n\nSchon heute ist die Innenstadt voller Autos, und die Luft ist schlecht. Statt noch mehr Platz für Autos zu schaffen, sollte die Stadt endlich in den Nahverkehr investieren. Die Busse in die Vororte fahren abends nur jede Stunde, und am Sonntag fast gar nicht. Kein Wunder, dass viele Menschen lieber das Auto nehmen.\n\nBesonders ärgert mich, dass der Stadtrat das Parkhaus beschlossen hat, ohne die Bürgerinnen und Bürger zu fragen. Eine Umfrage hätte wenig gekostet.\n\nMein Vorschlag: Mit sieben Millionen Euro könnte man nicht nur mehr Busse kaufen, sondern auch sichere Radwege bauen. Davon würden alle profitieren – auch die Autofahrer, weil es weniger Stau gäbe.',
        ['headline // başlık // naslov', 'clear opinion // net görüş // jasno mišljenje', 'arguments // argümanlar // argumenti', 'statt/ohne … zu', 'alternative // alternatif // alternativa'].map((x) => (x.includes(' // ') ? x : x + ' // ' + x + ' // ' + x))),
    ],
  },
  10: {
    i: 'Review: opinions, discussions, statt/ohne … zu and infinitives with zu. // Tekrar: görüşler, tartışmalar, statt/ohne … zu ve zu\'lu mastarlar. // Ponavljanje: mišljenja, rasprave, statt/ohne … zu i infinitiv sa zu.',
    g: ['de-g-infinitive-with-zu', 'Remember the infinitive with zu after many verbs and expressions: Ich habe vor, … zu …; Es ist wichtig, … zu …; Ich versuche, … zu … – and with um, ohne, statt. // Birçok fiil ve ifadeden sonra zu\'lu mastarı hatırlayın: Ich habe vor, … zu …; Es ist wichtig, … zu … – ve um, ohne, statt ile. // Zapamtite infinitiv sa zu poslije mnogih glagola i izraza: Ich habe vor, … zu …; Es ist wichtig, … zu … – i s um, ohne, statt.',
      [['Es ist wichtig, zuzuhören, statt nur die eigene Meinung zu sagen.', 'It\'s important to listen instead of just stating your own opinion. // Sadece kendi görüşünü söylemek yerine dinlemek önemli. // Važno je slušati umjesto samo iznositi svoje mišljenje.']]],
    r: 'zustimmen widersprechen ueberzeugen standpunkt kompromiss sich-einigen nachgeben unterbrechen das-sehe-ich-anders da-haben-sie-recht',
    x: [
      Z('multiple_blanks', 'Er hat die Wohnung gemietet, ohne sie vorher ___ (besichtigen). Statt mit dem Vermieter ___ (sprechen), schreibt er nur Mails. Es ist nicht leicht, eine gute Lösung ___ (finden).', [['zu besichtigen'], ['zu sprechen'], ['zu finden']]),
      I('sentence_transformation', 'Verbinden Sie mit ohne dass: Mein Kollege hat das Projekt geändert. Ich wusste nichts davon.', ['Mein Kollege hat das Projekt geändert, ohne dass ich etwas davon wusste.', 'Mein Kollege hat das Projekt geändert, ohne dass ich davon wusste.']),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Anstatt mich anzurufen, hat sie eine SMS geschrieben.', 'Anstatt mich zu anrufen, hat sie eine SMS geschrieben.', 'Anstatt dass mich anzurufen, hat sie eine SMS geschrieben.'], 0),
      K('word_categorization', [['zustimmen', ['Genau!', 'Da haben Sie recht.']], ['widersprechen', ['Das sehe ich anders.', 'Im Gegenteil!']], ['Kompromiss', ['Damit könnte ich leben.', 'Wie wäre es, wenn wir …?']]]),
      P('answer_spoken_question', { q: 'Worüber diskutieren Sie oft mit Ihrer Familie oder Ihren Freunden – und wie finden Sie eine Lösung?', model: 'Wir diskutieren oft darüber, wohin wir im Urlaub fahren. Statt lange zu streiten, machen wir eine Liste mit Vor- und Nachteilen. Am Ende einigen wir uns meistens auf einen Kompromiss.' }),
    ],
  },
};
