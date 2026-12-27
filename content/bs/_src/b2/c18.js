// B2 c18 Psihologija – Psychology
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Emotions and the mind: frustration, shame, guilt, self-esteem. // Gefühle und Psyche: Frust, Scham, Schuld, Selbstwert. // Duygular ve zihin: hayal kırıklığı, utanç, suçluluk, öz saygı.',
    r: 'osjecaj anksioznost motivacija stres samopouzdanje otpornost',
    v: [
      n('frustracija', 'f', 'frustracije', 'frustration // die Frustration // hayal kırıklığı|engellenmişlik'),
      n('sram', 'm', null, 'shame // die Scham // utanç'),
      n('osjećaj krivice', 'm', null, 'feeling of guilt // das Schuldgefühl // suçluluk duygusu'),
      n('samopoštovanje', 'n', null, 'self-esteem|self-respect // die Selbstachtung|der Selbstwert // öz saygı'),
      n('tjeskoba', 'f', null, 'unease|anxiety // die Beklemmung|die Angst // sıkıntı|kaygı'),
      n('ravnodušnost', 'f', null, 'indifference // die Gleichgültigkeit // kayıtsızlık'),
      v('preopterećen', 'adjective', 'overloaded|overwhelmed // überlastet // aşırı yüklenmiş', { f: { f: 'preopterećena', n: 'preopterećeno' } }),
      v('uznemiren', 'adjective', 'upset|disturbed // beunruhigt|aufgewühlt // tedirgin|huzursuz', { f: { f: 'uznemirena', n: 'uznemireno' } }),
      n('emocionalna inteligencija', 'f', null, 'emotional intelligence // die emotionale Intelligenz // duygusal zekâ'),
    ],
    s: [
      s('Kad sam preopterećen, frustraciju često istresem na ljude koji to ne zaslužuju.', 'When I’m overloaded I often take out my frustration on people who don’t deserve it. // Wenn ich überlastet bin, lasse ich meinen Frust oft an Leuten aus, die es nicht verdienen. // Aşırı yüklendiğimde hayal kırıklığımı çoğu zaman bunu hak etmeyen insanlardan çıkarıyorum.', 'frustraciju', { alt: ['Kad sam preopterećena, frustraciju često istresem na ljude koji to ne zaslužuju.'] }),
      s('Sram i osjećaj krivice nisu isto: krivica se tiče onoga što smo uradili, a sram onoga što mislimo da jesmo.', 'Shame and guilt are not the same: guilt is about what we did, shame about what we think we are. // Scham und Schuld sind nicht dasselbe: Schuld betrifft, was wir getan haben, Scham, was wir zu sein glauben. // Utanç ve suçluluk aynı değil: suçluluk yaptığımızla, utanç ise olduğumuzu düşündüğümüz şeyle ilgili.', 'Sram'),
      s('Otpornost se može vježbati, kao i mišić.', 'Resilience can be trained, just like a muscle. // Resilienz kann man trainieren wie einen Muskel. // Dayanıklılık bir kas gibi çalıştırılabilir.', 'Otpornost'),
    ],
    xa: 'o0 t1 d0',
    x: [
      M('definition_matching', [['ravnodušnost', 'kad nam nešto nije ni važno ni zanimljivo'], ['otpornost', 'sposobnost da se oporavimo nakon teškoća'], ['samopoštovanje', 'odnos poštovanja prema samom sebi'], ['tjeskoba', 'neodređen osjećaj straha i nemira']], { i: I2.def }),
      K('word_categorization', [['unpleasant feelings // unangenehme Gefühle // hoş olmayan duygular', ['sram', 'tjeskoba', 'frustracija', 'osjećaj krivice']], ['strengths // Stärken // güçlü yanlar', ['otpornost', 'samopoštovanje', 'emocionalna inteligencija']]]),
      C('vocabulary_in_context', 'Imam toliko obaveza da sam potpuno ___.', ['preopterećena', 'ravnodušna', 'otporna'], 0),
      C('antonym_selection', 'ravnodušnost ↔ ?', ['zainteresovanost', 'tjeskoba', 'sram'], 0, { i: I2.ant }),
    ],
  },
  2: {
    i: 'Read: why do we procrastinate? A popular-science text; the expert quoted is invented. // Lies: Warum schieben wir auf? Die zitierte Expertin ist erfunden. // Okuyun: neden erteleriz? Alıntılanan uzman uydurmadır.',
    r: 'odgadjati rok izbjegavati nagrada',
    v: [
      n('prokrastinacija', 'f', null, 'procrastination // das Aufschieben|die Prokrastination // erteleme'),
      n('perfekcionizam', 'm', null, 'perfectionism // der Perfektionismus // mükemmeliyetçilik'),
    ],
    rd: rd2('Zašto odgađamo?', 'article',
      'Svi to znamo: rok je za dva dana, a mi peremo prozore, sređujemo ormar i gledamo „samo još jedan“ video. Prokrastinacija, odnosno odgađanje obaveza, nije isto što i lijenost. Lijen čovjek ne želi ništa da radi; onaj ko odgađa često radi mnogo – samo ne ono što bi trebao.\n\n„Odgađanje je u suštini strategija za izbjegavanje neugodnih emocija“, objašnjava izmišljena psihologinja Amra Begić. „Zadatak nas čini nervoznim, dosadno nam je ili se bojimo da ga nećemo dobro uraditi. Odgađanjem dobijamo trenutno olakšanje. Nagrada je odmah, a cijenu plaćamo kasnije.“\n\nPosebno su ugroženi perfekcionisti. Ako mislim da sve mora biti savršeno, lakše mi je ne početi nego početi i vidjeti da nije savršeno.\n\nŠta pomaže? Stručnjaci najčešće savjetuju da veliki zadatak podijelimo na male korake, da prvi korak bude smiješno mali („otvoriću dokument i napisati naslov“) i da budemo blaži prema sebi. Istraživanja koja se često navode u popularnoj literaturi pokazuju da samokritika odgađanje ne smanjuje, nego ga može i pojačati.\n\nDakle, ako ste ovaj tekst čitali umjesto da radite ono što trebate – ništa strašno. Sada zatvorite stranicu i napišite naslov. (Tekst je popularno-naučni; izmišljena psihologinja nije stvarna osoba.)',
      [['lijenost', 'laziness // die Faulheit // tembellik'], ['olakšanje', 'relief // die Erleichterung // rahatlama'], ['ugrožen', 'at risk|endangered // gefährdet // risk altında'], ['samokritika', 'self-criticism // die Selbstkritik // özeleştiri'], ['blag', 'gentle|mild // sanft|mild // yumuşak|nazik']],
      [
        qi('Šta je, prema tekstu, prokrastinacija?', ['strategija izbjegavanja neugodnih emocija', 'obična lijenost', 'bolest koja se liječi lijekovima'], 0),
        qs('Koji savjet tekst NE daje?', ['raditi cijelu noć bez pauze', 'podijeliti zadatak na male korake', 'biti blaži prema sebi'], 0),
        qm('Zašto su perfekcionisti posebno skloni odgađanju?', ['lakše im je ne početi nego vidjeti da rezultat nije savršen', 'nemaju dovoljno vremena', 'ne vole rokove'], 0),
        qt('Prema tekstu, samokritika uvijek pomaže protiv odgađanja.', 1),
        qv('„Nagrada je odmah, a cijenu plaćamo kasnije.“ Riječ „cijena“ ovdje znači …', ['negativne posljedice', 'novac u prodavnici', 'popust'], 0),
      ]),
    x: [
      C('main_idea', 'What tone does the last paragraph have? // Welchen Ton hat der letzte Absatz? // Son paragrafın tonu nasıl?', ['humorous and encouraging // humorvoll und ermutigend // esprili ve cesaretlendirici', 'angry // wütend // öfkeli', 'scientific and dry // wissenschaftlich und trocken // bilimsel ve kuru'], 0),
      C('contextual_vocabulary', '„Posebno su ugroženi perfekcionisti“ – šta znači „ugroženi“ ovdje?', ['izloženi većem riziku', 'zaštićeni', 'nagrađeni'], 0),
      M('word_matching', [['prokrastinacija', 'odgađanje'], ['lijenost', 'ne htjeti ništa raditi'], ['perfekcionizam', 'želja da sve bude savršeno'], ['olakšanje', 'osjećaj kad nestane pritisak']]),
    ],
  },
  3: {
    i: 'Reflexive verbs of the mind: sjetiti se, zabrinuti se, suočiti se, posvetiti se. // Reflexive Verben des Denkens und Fühlens. // Zihin ve duygu dönüşlü fiilleri.',
    r: 'naljutiti-se opustiti-se pomiriti-se osloniti-se',
    v: [
      vb('zabrinuti se', 'zabrinem,zabrinu,zabrinuo', 'to get worried // sich Sorgen machen // endişelenmek'),
      vb('suočiti se', 'suočim,suoče,suočio', 'to face|to confront (s + instr.) // sich stellen|konfrontiert werden // yüzleşmek'),
      vb('posvetiti se', 'posvetim,posvete,posvetio', 'to devote oneself (Bosnian: + dat.) // sich widmen // kendini adamak'),
      vb('prepustiti se', 'prepustim,prepuste,prepustio', 'to give in|to surrender (Bosnian: + dat.) // sich hingeben|sich überlassen // kendini bırakmak|teslim olmak'),
    ],
    s: [
      s('Prije ili kasnije morat ćeš se suočiti sa svojim strahom.', 'Sooner or later you’ll have to face your fear. // Früher oder später musst du dich deiner Angst stellen. // Er ya da geç korkunla yüzleşmek zorunda kalacaksın.', 'suočiti'),
      s('Nemoj se prepustiti panici; osloni se na ljude kojima vjeruješ.', 'Don’t give in to panic; rely on people you trust. // Gib dich nicht der Panik hin; verlass dich auf Menschen, denen du vertraust. // Paniğe kapılma; güvendiğin insanlara dayan.', 'prepustiti'),
      s('Nakon penzije potpuno se posvetila bašti i unucima.', 'After retiring she devoted herself completely to the garden and her grandchildren. // Nach der Pensionierung widmete sie sich ganz dem Garten und den Enkeln. // Emekli olduktan sonra kendini tamamen bahçeye ve torunlarına adadı.', 'posvetila'),
    ],
    g: gn('bs-g-reflexive-verbs-advanced', 'Many verbs of thinking and feeling are reflexive and govern a specific case or preposition: sjetiti se + gen. (sjetila sam se tebe), bojati se + gen., zabrinuti se za + acc., suočiti se s(a) + instr., posvetiti se + dat., prepustiti se + dat., osloniti se na + acc., naviknuti se na + acc. Learn the verb together with its case. In the perfect “se” goes after the auxiliary: Nisam se sjetio. // Viele Verben des Denkens/Fühlens sind reflexiv mit festem Kasus: sjetiti se + Gen., suočiti se s + Instr., posvetiti se + Dat., osloniti se na + Akk. Verb immer mit Kasus lernen. // Birçok düşünce/duygu fiili dönüşlüdür ve belirli bir hal ister: sjetiti se + -in, suočiti se s + araç, posvetiti se + yönelme, osloniti se na + belirtme. Fiili haliyle birlikte öğrenin.',
      [['Zabrinula sam se za tebe kad se nisi javio.', 'I got worried about you when you didn’t get in touch. // Ich habe mir Sorgen um dich gemacht, als du dich nicht gemeldet hast. // Haber vermeyince senin için endişelendim.']]),
    xa: 'o0 t1',
    x: [
      C('case_selection', 'Moraš se suočiti sa ___ (problem).', ['problemom', 'problema', 'problemu'], 0),
      C('case_selection', 'Posvetila se ___ (porodica).', ['porodici', 'porodicu', 'porodicom'], 0),
      Z('multiple_blanks', 'Ne mogu se ___ njegovog imena, a ___ se na tebe da ga zapamtiš. :: sjetiti,oslonila,suočiti,posvetila', ['sjetiti', 'oslonila'], 'I can’t remember his name, and I relied on you to remember it. // Ich erinnere mich nicht an seinen Namen, und ich habe mich darauf verlassen, dass du ihn dir merkst. // Adını hatırlayamıyorum ve onu aklında tutman için sana güvenmiştim.'),
      M('word_matching', [['sjetiti se', '+ genitiv'], ['posvetiti se', '+ dativ'], ['osloniti se', 'na + akuzativ'], ['suočiti se', 's + instrumental']], { i: 'Match verb and case. // Verb und Kasus zuordnen. // Fiil ve hali eşleştirin.' }),
    ],
  },
  4: {
    i: 'Listen: a psychologist answers listeners on the radio. The psychologist is invented. // Hör zu: eine Psychologin im Radio. Erfunden. // Dinleyin: bir psikolog radyoda dinleyicilere cevap veriyor. Uydurma.',
    r: 'psiholog mentalno-zdravlje',
    v: [
      n('slušateljica', 'f', 'slušateljice', 'listener (female) // die Hörerin // dinleyici (kadın)', { id: 'slusateljica-b2' }),
      n('napad panike', 'm', 'napadi panike', 'panic attack // die Panikattacke // panik atak'),
      v('stručna pomoć', 'phrase', 'professional help // professionelle Hilfe // profesyonel yardım'),
      vb('normalizirati', 'normaliziram,normaliziraju,normalizirao', 'to normalise // normalisieren // normalleştirmek'),
    ],
    s: [
      s('Napad panike je zastrašujući, ali nije opasan po život.', 'A panic attack is frightening but not life-threatening. // Eine Panikattacke ist beängstigend, aber nicht lebensgefährlich. // Panik atak korkutucudur ama hayati tehlike oluşturmaz.', 'Napad panike'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What does the psychologist recommend first? // Was empfiehlt die Psychologin zuerst? // Psikolog önce ne öneriyor?', ['to see a doctor to rule out physical causes, then seek professional help // zum Arzt gehen, um körperliche Ursachen auszuschließen, dann Hilfe suchen // fiziksel nedenleri dışlamak için doktora gitmek, sonra profesyonel yardım almak', 'to ignore the symptoms // die Symptome ignorieren // belirtileri görmezden gelmek', 'to drink more coffee // mehr Kaffee trinken // daha çok kahve içmek'], 0, { i: LISTEN, a: 'Ovo je izmišljena emisija. Voditelj: Javila nam se slušateljica iz Zenice. Kaže da je prošle sedmice u tramvaju osjetila lupanje srca, nije mogla disati i mislila je da umire. Psihologinja: Hvala joj što se javila – to je hrabro. Ono što opisuje liči na napad panike. Prvo bih joj savjetovala da ode kod doktora, da se isključe tjelesni uzroci. Ako je sve u redu, vrijedi potražiti stručnu pomoć. Napadi panike su zastrašujući, ali nisu opasni po život i dobro se liječe. Važno je da to normaliziramo: tražiti pomoć nije slabost.' }),
      C('speaker_intention', 'Why does she say “to je hrabro”? // Warum sagt sie „das ist mutig“? // Neden “bu cesurca” diyor?', ['to encourage people to talk about mental health // um Menschen zu ermutigen, über psychische Gesundheit zu sprechen // insanları ruh sağlığı hakkında konuşmaya teşvik etmek için', 'to criticise the listener // um die Hörerin zu kritisieren // dinleyiciyi eleştirmek için', 'to end the show // um die Sendung zu beenden // programı bitirmek için'], 0, { a: 'Hvala joj što se javila – to je hrabro.' }),
      C('listen_select', 'Where did the listener have the attack? // Wo hatte die Hörerin den Anfall? // Dinleyici atağı nerede geçirdi?', ['in a tram // in der Straßenbahn // tramvayda', 'at work // bei der Arbeit // işte', 'at home // zu Hause // evde'], 0, { a: 'Kaže da je prošle sedmice u tramvaju osjetila lupanje srca.' }),
      I('listen_type', I2.listen, 'Tražiti pomoć nije slabost.', { a: 'Tražiti pomoć nije slabost.' }),
    ],
  },
  5: {
    i: 'Talking about stress with a friend. // Mit einer Freundin über Stress sprechen. // Bir arkadaşla stres hakkında konuşmak.',
    r: 'pod-stresom iscrpljen nesanica iskljuciti-se',
    v: [
      v('pucam po šavovima', 'phrase', 'I’m bursting at the seams|I’m at breaking point // ich platze aus allen Nähten // dikiş yerlerimden patlıyorum (çok bunaldım)', { reg: 'colloquial' }),
      v('ne stižem', 'phrase', 'I can’t manage|I don’t have time // ich schaffe es nicht // yetişemiyorum', { reg: 'colloquial' }),
    ],
    d: dl('Pod stresom sam // Ich bin gestresst // Stres altındayım', 'Ajla and her friend Edin meet for coffee (invented). // Ajla und Edin treffen sich auf einen Kaffee (erfunden). // Ajla ve Edin kahve içiyor (uydurma).', [
      ['Edin', 'Ajla, izgledaš umorno. Je li sve u redu?', 'Ajla, you look tired. Is everything OK? // Ajla, du siehst müde aus. Alles in Ordnung? // Ajla, yorgun görünüyorsun. Her şey yolunda mı?'],
      ['Ajla', 'Iskreno? Pucam po šavovima. Posao, ispiti, mama je bolesna… Ne stižem ništa, a noću ne mogu spavati.', 'Honestly? I’m at breaking point. Work, exams, mum is ill… I can’t manage anything, and I can’t sleep at night. // Ehrlich? Ich platze aus allen Nähten. Arbeit, Prüfungen, Mama ist krank … Ich schaffe nichts und nachts kann ich nicht schlafen. // Açıkçası mı? Patlamak üzereyim. İş, sınavlar, annem hasta… Hiçbir şeye yetişemiyorum, geceleri uyuyamıyorum.'],
      ['Edin', 'Žao mi je. Jesi li s nekim pričala o tome?', 'I’m sorry. Have you talked to anyone about it? // Tut mir leid. Hast du mit jemandem darüber gesprochen? // Üzüldüm. Bunu biriyle konuştun mu?'],
      ['Ajla', 'Ne baš. Ne želim nikoga opterećivati. Svi imaju svojih problema.', 'Not really. I don’t want to burden anyone. Everyone has their own problems. // Nicht wirklich. Ich will niemanden belasten. Jeder hat seine Probleme. // Pek değil. Kimseye yük olmak istemiyorum. Herkesin kendi derdi var.'],
      ['Edin', 'Ali zato postoje prijatelji. I nije sramota otići kod psihologa – ja sam išao prošle godine i pomoglo mi je.', 'But that’s what friends are for. And there’s no shame in seeing a psychologist – I went last year and it helped me. // Aber dafür gibt es Freunde. Und es ist keine Schande, zum Psychologen zu gehen – ich war letztes Jahr und es hat mir geholfen. // Ama arkadaşlar bunun için var. Psikoloğa gitmek de ayıp değil – ben geçen yıl gittim ve bana iyi geldi.'],
      ['Ajla', 'Stvarno? Nisam znala. Možda bih i ja trebala… Za početak, hajmo u subotu na Trebević, da se malo isključim.', 'Really? I didn’t know. Maybe I should too… For a start, let’s go up Trebević on Saturday so I can switch off a bit. // Wirklich? Wusste ich nicht. Vielleicht sollte ich auch … Zum Anfang lass uns am Samstag auf den Trebević, damit ich abschalten kann. // Gerçekten mi? Bilmiyordum. Belki ben de gitmeliyim… Başlangıç olarak cumartesi Trebević’e çıkalım da biraz kafamı dağıtayım.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Why hasn’t Ajla talked to anyone? // Warum hat Ajla mit niemandem gesprochen? // Ajla neden kimseyle konuşmadı?', ['she doesn’t want to burden others // sie will niemanden belasten // başkalarına yük olmak istemiyor', 'she has no friends // sie hat keine Freunde // arkadaşı yok', 'she has no time for coffee // sie hat keine Zeit für Kaffee // kahveye vakti yok'], 0),
      C('dialogue_comprehension', 'How does Edin make it easier for her to consider therapy? // Wie erleichtert Edin ihr den Gedanken an Therapie? // Edin terapiyi düşünmesini nasıl kolaylaştırıyor?', ['he shares his own experience // er erzählt von seiner eigenen Erfahrung // kendi deneyimini paylaşıyor', 'he gives her money // er gibt ihr Geld // ona para veriyor', 'he makes an appointment for her // er macht einen Termin für sie // onun için randevu alıyor'], 0),
      C('appropriate_response', 'A friend says: “Pucam po šavovima.” What is a supportive reply? // Was ist eine unterstützende Antwort? // Destekleyici yanıt hangisi?', ['Žao mi je. Hoćeš li da pričamo o tome?', 'Ma svi smo pod stresom, nije to ništa.', 'Onda se saberi.'], 0),
      C('multiple_choice_translation', '“Ne stižem ništa” means … // bedeutet … // anlamı …', ['I can’t manage anything. // Ich schaffe nichts. // Hiçbir şeye yetişemiyorum.', 'Nothing arrives. // Nichts kommt an. // Hiçbir şey gelmiyor.', 'I don’t want anything. // Ich will nichts. // Hiçbir şey istemiyorum.'], 0),
    ],
  },
  6: {
    i: 'Regret: da sam bar …, da nisam …, žao mi je što … // Bedauern: hätte ich doch … // Pişmanlık: keşke …',
    r: 'propustiti',
    v: [
      v('da sam bar', 'phrase', 'if only I had … // hätte ich doch … // keşke … (geçmiş)'),
      vb('kajati se', 'kajem,kaju,kajao', 'to regret|to repent // bereuen // pişman olmak'),
      n('propuštena prilika', 'f', 'propuštene prilike', 'missed opportunity // die verpasste Chance // kaçırılmış fırsat'),
    ],
    s: [
      s('Da sam bar ranije potražila pomoć, ne bih toliko patila.', 'If only I had sought help earlier, I wouldn’t have suffered so much. // Hätte ich doch früher Hilfe gesucht, hätte ich nicht so gelitten. // Keşke daha önce yardım isteseydim, bu kadar acı çekmezdim.', 'Da sam bar', { alt: ['Da sam bar ranije potražio pomoć, ne bih toliko patio.'] }),
      s('Ne kajem se zbog onoga što sam uradio, nego zbog onoga što nisam.', 'I don’t regret what I did, but what I didn’t do. // Ich bereue nicht, was ich getan habe, sondern was ich nicht getan habe. // Yaptıklarıma değil, yapmadıklarıma pişmanım.', 'kajem', { alt: ['Ne kajem se zbog onoga što sam uradila, nego zbog onoga što nisam.'] }),
    ],
    g: gn('bs-g-conditional-past', 'Regret about the past: da sam bar + perfect (Da sam bar učio! – If only I had studied!), da nisam + perfect (Da nisam rekla …), and the full past conditional: Da sam znao, bio bih došao / došao bih (If I had known, I would have come). Also: žao mi je što + perfect (I’m sorry that …), kajem se što/zbog … In speech the simple conditional (došao bih) is far more common than bio bih došao. // Bedauern: da sam bar + Perfekt; da nisam + Perfekt; Da sam znao, došao bih / bio bih došao. Mündlich meist došao bih. // Pişmanlık: da sam bar + perfekat; da nisam + perfekat; Da sam znao, došao bih / bio bih došao. Konuşmada genellikle došao bih.',
      [['Da nisam propustio tu priliku, danas bih radio u inostranstvu.', 'If I hadn’t missed that opportunity, I would be working abroad today. // Hätte ich die Chance nicht verpasst, würde ich heute im Ausland arbeiten. // O fırsatı kaçırmasaydım, bugün yurt dışında çalışıyor olurdum.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Express regret: “Nisam rekla istinu.” → Da sam bar … // Bedauern ausdrücken: // Pişmanlık bildirin:', 'Da sam bar rekla istinu!|Da sam bar rekla istinu.'),
      Z('fill_blank', 'Da sam znao da si bolesna, ___ bih ti. :: došao,dođem,dolazim', ['došao'], 'If I had known you were ill, I would have come to you. // Hätte ich gewusst, dass du krank bist, wäre ich gekommen. // Hasta olduğunu bilseydim, yanına gelirdim.'),
      C('correct_sentence_selection', 'Which sentence expresses regret about the past? // Welcher Satz drückt Bedauern über die Vergangenheit aus? // Hangi cümle geçmişle ilgili pişmanlık bildiriyor?', ['Da sam bar ranije krenuo!', 'Ako krenem ranije, stići ću.', 'Krenut ću ranije.'], 0),
      W('open_question', 'Write 4–5 sentences about a missed opportunity (real or invented): da sam bar …, da nisam …, ali danas … // Schreib 4–5 Sätze über eine verpasste Chance. // Kaçırılmış bir fırsat hakkında 4–5 cümle yazın.', 40, 70, 'Prije pet godina ponudili su mi stipendiju u Japanu, ali sam je odbio jer sam se bojao promjena. Da sam bar tada bio hrabriji! Da nisam slušao samo svoj strah, možda bih danas govorio japanski. Ipak, ne kajem se previše: ostao sam, upoznao suprugu i pokrenuo vlastiti posao. Naučio sam da propuštena prilika nije kraj svijeta.', ck2('task', 'len'), { rubric: ['task', 'grammar', 'coherence'] }),
    ],
  },
  7: {
    i: 'Culture: the stigma around mental health. // Kultur: das Stigma psychischer Erkrankungen. // Kültür: ruh sağlığı damgalanması.',
    v: [
      n('stigma', 'f', null, 'stigma // das Stigma // damga|damgalanma'),
      v('tabu tema', 'phrase', 'taboo subject // das Tabuthema // tabu konu'),
      n('centar za mentalno zdravlje', 'm', 'centri za mentalno zdravlje', 'community mental health centre // das Zentrum für psychische Gesundheit // ruh sağlığı merkezi'),
      vb('stigmatizirati', 'stigmatiziram,stigmatiziraju,stigmatizirao', 'to stigmatise // stigmatisieren // damgalamak'),
    ],
    c: 'In many societies, including BiH and Turkey, mental illness has long been a taboo subject. People were afraid of being labelled “crazy”, and families often kept problems to themselves. After the war of the 1990s the need for psychological support was particularly great, and a network of community mental health centres (centri za mentalno zdravlje) was developed, often within local health centres (domovi zdravlja). Today more and more young people talk openly about anxiety, depression or burnout, also on social media, and well-known people sometimes share their experiences. Experts warn, however, that waiting lists can be long and that private therapy is not affordable for everyone. Language matters too: saying “osoba s depresijom” (a person with depression) instead of calling someone by their diagnosis helps to reduce stigma. (General description; details of the health system to be checked by a reviewer.) // In vielen Gesellschaften, auch in BiH und der Türkei, war psychische Krankheit lange ein Tabu. Man hatte Angst, als „verrückt“ zu gelten, und Familien behielten Probleme für sich. Nach dem Krieg der 1990er war der Bedarf an psychologischer Unterstützung besonders groß; es entstand ein Netz von Zentren für psychische Gesundheit, oft in den Gesundheitszentren (domovi zdravlja). Heute sprechen immer mehr junge Menschen offen über Angst, Depression oder Burnout. Fachleute warnen aber, dass Wartelisten lang und private Therapie nicht für alle bezahlbar ist. Sprache zählt: „osoba s depresijom“ statt Menschen auf ihre Diagnose zu reduzieren. (Allgemein; noch zu prüfen.) // BiH ve Türkiye dahil birçok toplumda ruhsal hastalık uzun süre tabu oldu. İnsanlar “deli” damgası yemekten korktu, aileler sorunları kendine sakladı. 1990’lardaki savaştan sonra psikolojik desteğe ihtiyaç özellikle büyüktü ve çoğu zaman sağlık ocakları (domovi zdravlja) içinde bir ruh sağlığı merkezleri ağı kuruldu. Bugün giderek daha fazla genç kaygı, depresyon ya da tükenmişlik hakkında açıkça konuşuyor. Uzmanlar ise bekleme listelerinin uzun olabileceği ve özel terapinin herkesin karşılayabileceği bir şey olmadığı konusunda uyarıyor. Dil de önemli: birini teşhisiyle anmak yerine “osoba s depresijom” (depresyonu olan kişi) demek damgalanmayı azaltır. (Genel açıklama; gözden geçirilmelidir.)',
    s: [
      s('Mentalno zdravlje više nije tabu tema kao prije, ali stigma još postoji.', 'Mental health is no longer as much of a taboo as before, but stigma still exists. // Psychische Gesundheit ist kein so großes Tabu mehr wie früher, doch das Stigma besteht noch. // Ruh sağlığı eskisi kadar tabu değil ama damgalanma hâlâ var.', 'tabu tema'),
      s('Umjesto „depresivac“ bolje je reći „osoba s depresijom“.', 'Instead of “a depressive” it is better to say “a person with depression”. // Statt „Depressiver“ sagt man besser „Person mit Depression“. // “Depresif” yerine “depresyonu olan kişi” demek daha iyidir.', 'osoba s depresijom'),
    ],
    xa: 'r0 t1',
    x: [
      C('short_reading', 'Zašto je važno reći „osoba s depresijom“?', ['jer osobu ne svodi na dijagnozu', 'jer je kraće', 'jer je to medicinski termin za lijek'], 0, { p: 'Jezik utiče na to kako vidimo druge. Kad kažemo „osoba s depresijom“, naglašavamo da je to prvo čovjek, a tek onda neko ko ima određenu bolest.' }),
      C('true_false', 'According to the text, private therapy is affordable for everyone. // Private Therapie ist für alle bezahlbar. // Metne göre özel terapi herkesin bütçesine uygun.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
      C('synonym_selection', 'stigmatizirati = ?', ['žigosati', 'liječiti', 'pomagati'], 0, { i: I2.syn }),
    ],
  },
  8: {
    i: 'Write an advice article. // Schreib einen Ratgeberartikel. // Bir tavsiye yazısı yazın.',
    v: [
      v('za početak', 'phrase', 'to begin with|for a start // zunächst einmal // başlangıç olarak'),
      v('ne zaboravite', 'phrase', 'don’t forget // vergessen Sie nicht // unutmayın'),
      n('rutina', 'f', 'rutine', 'routine // die Routine // rutin'),
    ],
    s: [
      s('Za početak, uvedite malu večernju rutinu bez ekrana.', 'To begin with, introduce a small evening routine without screens. // Führen Sie zunächst eine kleine Abendroutine ohne Bildschirm ein. // Başlangıç olarak ekransız küçük bir akşam rutini oluşturun.', 'rutinu'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write an advice article (180–220 words) for a student magazine: “Five ways to cope with exam stress.” Introduction, numbered tips with short explanations, a note that serious problems need professional help, conclusion. Polite imperative (Vi-form), no invented statistics or “studies show” without a source. // Schreib einen Ratgeberartikel (180–220 Wörter): „Fünf Wege gegen Prüfungsstress.“ Keine erfundenen Studien. // Bir tavsiye yazısı yazın (180–220 kelime): “Sınav stresiyle başa çıkmanın beş yolu.” Uydurma araştırma yok.', 180, 220,
        'Pet načina da preživite ispitni rok\n\nIspitni rok je za mnoge studente najstresniji dio godine. Malo stresa može biti korisno, jer nas motiviše. Ali kad nas strah blokira, vrijeme je da nešto promijenimo. Evo pet savjeta.\n\n1. Napravite plan. Podijelite gradivo na male dijelove i za svaki dan odredite realan cilj. Veliki zadatak izgleda manje strašno kad ga podijelite.\n\n2. Počnite smiješno malo. Ako vam se ne da učiti, recite sebi: „Samo deset minuta.“ Najteže je početi.\n\n3. Ne zaboravite tijelo. Spavajte dovoljno, jedite redovno i izađite barem na kratku šetnju. Neprospavana noć prije ispita obično šteti više nego što koristi.\n\n4. Razgovarajte. Podijelite brige s prijateljima ili porodicom. Često ćete vidjeti da niste jedini.\n\n5. Budite blagi prema sebi. Jedan loš ispit ne govori ništa o vašoj vrijednosti kao osobe.\n\nI na kraju: ako stres traje dugo, ako ne možete spavati ili imate napade panike, potražite stručnu pomoć. To nije slabost, nego briga o sebi.\n\nSretno!',
        ck2('struct', 'Polite imperative (Vi-form) used consistently. // Höflicher Imperativ (Vi). // Kibar emir kipi (Vi).', 'facts', 'len'), { rubric: ['task', 'structure', 'coherence', 'vocabulary', 'grammar'] }),
      C('appropriate_response', 'Which sentence fits an advice article best? // Welcher Satz passt am besten? // Hangi cümle tavsiye yazısına en çok uyar?', ['Ako stres traje dugo, potražite stručnu pomoć.', 'Svi studenti su lijeni, to je problem.', 'Studije pokazuju da je 97 % studenata u stresu.'], 0),
    ],
  },
  9: {
    i: 'Describe a feeling precisely. // Ein Gefühl genau beschreiben. // Bir duyguyu tam olarak betimlemek.',
    v: [
      v('kao da', 'phrase', 'as if // als ob // sanki', { id: 'kao-da-b2' }),
      v('knedla u grlu', 'phrase', 'lump in the throat // ein Kloß im Hals // boğazda düğüm'),
      v('leptirići u stomaku', 'phrase', 'butterflies in the stomach // Schmetterlinge im Bauch // midede kelebekler'),
    ],
    s: [
      s('Imala sam knedlu u grlu, kao da ću svaki čas zaplakati.', 'I had a lump in my throat, as if I would start crying any moment. // Ich hatte einen Kloß im Hals, als würde ich jeden Moment weinen. // Boğazımda bir düğüm vardı, sanki her an ağlayacakmışım gibi.', 'knedlu u grlu', { alt: ['Imao sam knedlu u grlu, kao da ću svaki čas zaplakati.'] }),
    ],
    xa: 'r0 t0',
    x: [
      P('answer_spoken_question', { q: 'Describe a moment when you felt a strong emotion (joy, fear, nervousness, pride) – where you were, what happened, what you felt in your body, how it ended. Use kao da and at least one idiom. (1.5 minutes) // Beschreib einen Moment mit einem starken Gefühl (1,5 Minuten). // Güçlü bir duygu hissettiğiniz bir anı anlatın (1,5 dakika).', m: 'Sjećam se dana kad sam prvi put držala prezentaciju na bosanskom. Stajala sam pred dvadesetak ljudi i imala sam leptiriće u stomaku – ne one lijepe, nego nervozne. Ruke su mi se tresle, a glas mi je zvučao kao da nije moj. U jednom trenutku sam zaboravila riječ i osjetila sam knedlu u grlu. Onda se jedna djevojka u prvom redu nasmiješila i klimnula glavom. To mi je dalo snagu. Na kraju su svi zapljeskali, a ja sam osjetila ogroman ponos – kao da sam se popela na planinu.' }, { rubric: ['task', 'vocabulary', 'grammar', 'coherence'] }),
      M('word_matching', [['knedla u grlu', 'uskoro plač'], ['leptirići u stomaku', 'nervoza ili zaljubljenost'], ['pucati po šavovima', 'previše stresa'], ['isključiti se', 'odmoriti glavu']], { i: 'Match idiom and meaning. // Redewendung und Bedeutung zuordnen. // Deyim ve anlamı eşleştirin.' }),
    ],
  },
  10: {
    i: 'Review: emotions, reflexive verbs of the mind, regret. // Wiederholung: Gefühle, reflexive Verben, Bedauern. // Tekrar: duygular, dönüşlü fiiller, pişmanlık.',
    r: '*', xm: 6,
    s: [
      s('Da sam se ranije suočila sa strahom, ne bih toliko dugo odgađala.', 'If I had faced my fear earlier, I wouldn’t have procrastinated for so long. // Hätte ich mich früher meiner Angst gestellt, hätte ich nicht so lange aufgeschoben. // Korkumla daha önce yüzleşseydim, bu kadar uzun ertelemezdim.', 'suočila', { alt: ['Da sam se ranije suočio sa strahom, ne bih toliko dugo odgađao.'] }),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Nakon teškog perioda pokazala je veliku ___.', ['otpornost', 'ravnodušnost', 'prokrastinaciju'], 0),
      C('case_selection', 'Uvijek se mogu osloniti na ___ (ti).', ['tebe', 'tebi', 'tobom'], 0),
      I('sentence_transformation', 'Regret: “Nisam ti se javio.” → Da sam ti se bar … // Bedauern: // Pişmanlık:', 'Da sam ti se bar javio!|Da sam ti se bar javio.|Da sam ti se bar javila!|Da sam ti se bar javila.'),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Duyduğunuzu yazın.', 'Odgađanje je strategija za izbjegavanje neugodnih emocija.', { a: 'Odgađanje je strategija za izbjegavanje neugodnih emocija.' }),
      W('informal_email', 'Write an encouraging message (60–80 words) to a friend who is stressed before an important exam. // Schreib eine ermutigende Nachricht (60–80 Wörter) an einen gestressten Freund. // Önemli bir sınav öncesi stresli bir arkadaşınıza cesaretlendirici bir mesaj yazın (60–80 kelime).', 60, 80, 'Draga Lejla,\n\nznam da si sad pod velikim stresom i da ti se čini da ne stižeš ništa. Ali sjeti se koliko si već naučila! Napravi plan za ove dvije sedmice, spavaj dovoljno i ne budi prestroga prema sebi. Ako ti treba pauza, zovi me – idemo na kafu ili kratku šetnju. Vjerujem u tebe!\n\nGrli te,\nMerve', ck2('task', 'len'), { rubric: ['task', 'vocabulary', 'grammar'] }),
    ],
  },
};
