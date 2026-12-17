const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  1: {
    i: 'Politics and society. // Siyaset ve toplum. // Politika i društvo.',
    v: [
      n('Demokratie', 'f', 'die Demokratien', 'democracy // demokrasi // demokratija'),
      n('Wahl', 'f', 'die Wahlen', 'election|choice // seçim // izbori|izbor'),
      vb('wählen', 'wählt|wählte|hat gewählt', 'to vote|to choose // oy vermek|seçmek // glasati|birati'),
      n('Bundestag', 'm', '(kein Plural)', 'German federal parliament // Federal Meclis // Bundestag (savezni parlament)'),
      n('Partei', 'f', 'die Parteien', 'party (political) // parti // stranka'),
      n('Regierung', 'f', 'die Regierungen', 'government // hükümet // vlada'),
      n('Bürger', 'm', 'die Bürger', 'citizen // vatandaş // građanin'),
      n('Staatsangehörigkeit', 'f', 'die Staatsangehörigkeiten', 'citizenship|nationality // vatandaşlık // državljanstvo'),
      n('Pflicht', 'f', 'die Pflichten', 'duty|obligation // görev, yükümlülük // obaveza|dužnost'),
      n('Recht', 'n', 'die Rechte', 'right|law // hak|hukuk // pravo'),
    ],
    r: 'gesetz politik',
    s: [
      s('Alle vier Jahre wird der Bundestag neu gewählt.', 'The Bundestag is re-elected every four years. // Federal Meclis her dört yılda bir yeniden seçilir. // Bundestag se bira svake četiri godine.', 'gewählt'),
      s('Seit 2024 kann man die deutsche Staatsangehörigkeit schon nach fünf Jahren bekommen.', 'Since 2024 you can get German citizenship after just five years. // 2024\'ten beri Alman vatandaşlığı beş yıl sonra alınabiliyor. // Od 2024. njemačko državljanstvo može se dobiti već nakon pet godina.', 'Staatsangehörigkeit'),
      s('In einer Demokratie haben alle Bürger Rechte und Pflichten.', 'In a democracy all citizens have rights and duties. // Bir demokraside tüm vatandaşların hakları ve görevleri vardır. // U demokratiji svi građani imaju prava i obaveze.', 'Rechte'),
    ],
    x: [
      M('word_matching', [['die Wahl', 'election // seçim // izbori'], ['die Regierung', 'government // hükümet // vlada'], ['die Pflicht', 'duty // görev // obaveza'], ['die Staatsangehörigkeit', 'citizenship // vatandaşlık // državljanstvo']]),
      K('word_categorization', [['Rechte', ['wählen gehen', 'seine Meinung sagen', 'eine Religion frei wählen']], ['Pflichten', ['Steuern zahlen', 'Kinder zur Schule schicken', 'Gesetze beachten']]]),
      C('vocabulary_in_context', 'Die CDU, die SPD und die Grünen sind politische ___.', ['Parteien', 'Regierungen', 'Wahlen'], 0),
    ],
  },
  2: {
    i: 'The Basic Law. // Anayasa (Temel Yasa). // Osnovni zakon (Ustav).',
    v: [n('Grundgesetz', 'n', '(kein Plural)', 'Basic Law (German constitution) // Temel Yasa (Alman anayasası) // Osnovni zakon (njemački ustav)'), n('Würde', 'f', '(kein Plural)', 'dignity // onur, insan onuru // dostojanstvo'), w('unantastbar', 'adjective', 'inviolable // dokunulmaz // nepovrediv')],
    r: 'recht pflicht demokratie buerger',
    rd: rd('Das Grundgesetz', 'article', `
„Die Würde des Menschen ist unantastbar." So beginnt das Grundgesetz, die Verfassung der Bundesrepublik Deutschland. Es trat am 23. Mai 1949 in Kraft – vier Jahre nach dem Ende des Zweiten Weltkriegs und der Nazi-Diktatur.

Eigentlich sollte es nur eine Übergangslösung sein, bis Deutschland wieder vereinigt ist. Deshalb nannte man es nicht „Verfassung", sondern bescheiden „Grundgesetz". Als 1990 die DDR der Bundesrepublik beitrat, blieb das Grundgesetz trotzdem gültig – es hatte sich bewährt.

Die ersten 19 Artikel sind die Grundrechte. Dazu gehören zum Beispiel: Alle Menschen sind vor dem Gesetz gleich (Artikel 3). Männer und Frauen sind gleichberechtigt. Niemand darf wegen seiner Herkunft, seiner Sprache oder seines Glaubens benachteiligt werden. Jeder darf seine Meinung frei sagen (Artikel 5), und die Religionsfreiheit ist garantiert (Artikel 4).

Das Grundgesetz legt auch fest, wie der Staat funktioniert: Deutschland ist ein demokratischer und sozialer Bundesstaat. Die Macht ist geteilt – zwischen Bund und Ländern und zwischen Parlament, Regierung und Gerichten. Über allem wacht das Bundesverfassungsgericht in Karlsruhe.

Einige Artikel dürfen nie geändert werden, auch nicht mit großer Mehrheit: die Menschenwürde und die Prinzipien der Demokratie. Die Erfahrungen aus der Nazizeit sollten sich nie wiederholen.`,
      [['in Kraft treten', 'to come into force // yürürlüğe girmek // stupiti na snagu'], ['die Übergangslösung', 'interim solution // geçici çözüm // prelazno rješenje'], ['sich bewähren', 'to prove its worth // kendini kanıtlamak // dokazati se'], ['gleichberechtigt', 'having equal rights // eşit haklara sahip // ravnopravan'], ['benachteiligen', 'to discriminate against // ayrımcılık yapmak, dezavantajlı kılmak // diskriminisati|zapostaviti'], ['wachen über', 'to watch over // gözetmek // bdjeti nad']],
      [
        q('specific_information', 'Wann trat das Grundgesetz in Kraft?', ['am 23. Mai 1949', '1990', '1945'], 0),
        q('mc_comprehension', 'Warum heißt es „Grundgesetz" und nicht „Verfassung"?', ['Es sollte nur bis zur Wiedervereinigung gelten.', 'Es ist nicht so wichtig.', 'Die DDR hat es so genannt.'], 0),
        TF('Die Menschenwürde kann mit einer großen Mehrheit aus dem Grundgesetz gestrichen werden.', false),
        q('main_idea', 'Was steht in den ersten 19 Artikeln?', ['die Grundrechte', 'die Steuergesetze', 'die Namen der Bundesländer'], 0),
        q('contextual_vocabulary', '„Das Grundgesetz hatte sich bewährt" bedeutet:', ['Es hatte gut funktioniert.', 'Es war alt geworden.', 'Es war geändert worden.'], 0),
      ]),
    x: [
      M('match_headings', [['Absatz 1', 'Der erste Satz'], ['Absatz 2', 'Warum „Grundgesetz"?'], ['Absatz 3', 'Die Grundrechte'], ['Absatz 4', 'Wie der Staat funktioniert']]),
      W('open_question', 'Which basic right is most important for you personally, and why? (60–80 words) // Kişisel olarak sizin için en önemli temel hak hangisi ve neden? (60–80 sözcük) // Koje osnovno pravo je za vas lično najvažnije i zašto? (60–80 riječi)', 60, 80, ['grammar', 'coherence', 'task'],
        'Für mich ist Artikel 3 am wichtigsten: Niemand darf wegen seiner Herkunft oder Sprache benachteiligt werden. Als ich nach Deutschland kam, hatte ich Angst, dass man mich wegen meines Akzents schlechter behandelt. Natürlich gibt es auch hier Diskriminierung. Aber ich weiß, dass das Gesetz auf meiner Seite ist, und das gibt mir Sicherheit. Außerdem finde ich die Gleichberechtigung von Männern und Frauen sehr wichtig – vor allem für meine Töchter.', []),
    ],
  },
  3: {
    i: 'The 16 federal states. // 16 eyalet. // 16 saveznih pokrajina.',
    v: [n('Bundesland', 'n', 'die Bundesländer', 'federal state // eyalet // savezna pokrajina'), n('Landeshauptstadt', 'f', 'die Landeshauptstädte', 'state capital // eyalet başkenti // glavni grad pokrajine'), n('Stadtstaat', 'm', 'die Stadtstaaten', 'city-state // şehir devleti // grad-država')],
    r: 'regierung bundestag',
    rd: rd('16 Bundesländer', 'culture', `
Deutschland ist ein Bundesstaat mit 16 Bundesländern. Jedes Land hat eine eigene Regierung, ein eigenes Parlament und eine Landeshauptstadt. Drei Länder sind Stadtstaaten – Berlin, Hamburg und Bremen: Die Stadt ist gleichzeitig ein ganzes Bundesland.

Das größte Bundesland ist Bayern, das bevölkerungsreichste ist Nordrhein-Westfalen mit fast 18 Millionen Einwohnern – mehr als ganz Österreich und die Schweiz zusammen. Das kleinste ist Bremen.

Die Länder sind für viele Dinge im Alltag zuständig: für die Schulen, die Polizei und die Kultur. Deshalb gibt es in jedem Bundesland andere Schulferien, ein anderes Abitur und manchmal sogar andere Feiertage. Wer zum Beispiel von Hamburg nach München umzieht, merkt schnell: Am 6. Januar (Heilige Drei Könige) haben die Bayern frei, die Hamburger nicht.

Auch Österreich ist ein Bundesstaat – mit neun Bundesländern, von Wien bis Vorarlberg. Die Schweiz besteht aus 26 Kantonen, die sehr viel selbst entscheiden dürfen, sogar über die Steuern.

Und die Menschen? Viele fühlen sich zuerst als Bayern, Sachsen oder Hamburger und erst dann als Deutsche. Die regionalen Unterschiede bei Dialekt, Essen und Mentalität sind groß – und für viele ist genau das der Reiz.`,
      [['bevölkerungsreich', 'populous // nüfusu kalabalık // mnogoljudan'], ['zuständig für', 'responsible for // -den sorumlu // nadležan za'], ['der Kanton', 'canton // kanton // kanton'], ['der Reiz', 'appeal|charm // çekicilik // čar|draž']],
      [
        q('specific_information', 'Welches Bundesland hat die meisten Einwohner?', ['Nordrhein-Westfalen', 'Bayern', 'Berlin'], 0),
        q('mc_comprehension', 'Warum gibt es in jedem Bundesland andere Schulferien?', ['Die Länder sind für die Schulen zuständig.', 'Der Bundestag will es so.', 'Wegen des Wetters.'], 0),
        TF('Die Schweiz hat neun Bundesländer.', false),
        q('main_idea', 'Was ist die Hauptaussage des Textes?', ['Die Bundesländer haben viel Eigenständigkeit und sind sehr verschieden.', 'Alle Bundesländer sind gleich.', 'Bayern ist das wichtigste Land.'], 0),
      ]),
    x: [
      M('definition_matching', [['der Stadtstaat', 'Stadt und Bundesland zugleich'], ['die Landeshauptstadt', 'Sitz der Landesregierung'], ['der Kanton', 'Teil der Schweiz'], ['zuständig', 'verantwortlich für eine Aufgabe']]),
      K('word_categorization', [['Deutschland', ['Sachsen', 'Hessen', 'Saarland']], ['Österreich', ['Tirol', 'Kärnten', 'Steiermark']], ['Schweiz', ['Zürich', 'Bern', 'Graubünden']]]),
    ],
  },
  4: {
    i: 'Arrived? Stories of settling in. // Gelindi mi? Yerleşme hikâyeleri. // Stigli? Priče o snalaženju.',
    v: [w('ankommen', 'verb', 'to arrive|to settle in // varmak|alışmak // stići|snaći se', { id: 'ankommen-b1' }), n('Zugehörigkeit', 'f', '(kein Plural)', 'belonging // aidiyet // pripadnost'), n('Einbürgerung', 'f', 'die Einbürgerungen', 'naturalization // vatandaşlığa geçiş // naturalizacija')],
    r: 'staatsangehoerigkeit heimat',
    d: dl('Angekommen? // Gelindi mi? // Stigli?', 'Radio feature: three people talk about when they felt "arrived" in Germany or Austria. // Radyo programı: üç kişi Almanya veya Avusturya\'ya ne zaman "alıştıklarını" anlatıyor. // Radio reportaža: troje ljudi govori o tome kada su se osjetili "stiglima" u Njemačkoj ili Austriji.', [
      ['Moderatorin', 'Wann ist man eigentlich angekommen? Das haben wir drei Menschen gefragt.', 'When has one actually arrived? We asked three people. // İnsan aslında ne zaman yerleşmiş sayılır? Bunu üç kişiye sorduk. // Kada je čovjek zapravo stigao? To smo pitali troje ljudi.'],
      ['Amra', 'Ich kam 1993 als Kind aus Tuzla nach Wien. Lange dachte ich, wir gehen zurück. Angekommen war ich, als ich zum ersten Mal auf Deutsch geträumt habe – da war ich vierzehn.', 'I came from Tuzla to Vienna as a child in 1993. For a long time I thought we\'d go back. I had arrived when I dreamed in German for the first time – I was fourteen. // 1993\'te çocukken Tuzla\'dan Viyana\'ya geldim. Uzun süre geri döneceğimizi düşündüm. İlk kez Almanca rüya gördüğümde yerleşmiştim – on dört yaşındaydım. // Došla sam 1993. kao dijete iz Tuzle u Beč. Dugo sam mislila da ćemo se vratiti. Stigla sam kad sam prvi put sanjala na njemačkom – tad sam imala četrnaest godina.'],
      ['Kemal', 'Bei mir war es der Moment, als ich den Einbürgerungstest bestanden habe. Obwohl ich schon zwanzig Jahre hier lebte, fühlte ich mich erst da wirklich dazugehörig. Trotzdem bleibe ich auch Türke – ich habe jetzt zwei Pässe.', 'For me it was the moment I passed the naturalization test. Although I had already lived here for twenty years, only then did I really feel I belonged. Still, I remain Turkish too – I have two passports now. // Benim için vatandaşlık testini geçtiğim andı. Burada yirmi yıldır yaşamama rağmen ancak o zaman gerçekten ait hissettim. Yine de Türk olarak kalıyorum – artık iki pasaportum var. // Kod mene je to bio trenutak kad sam položio test za naturalizaciju. Iako sam ovdje živio već dvadeset godina, tek tad sam se zaista osjećao kao da pripadam. Ipak ostajem i Turčin – sad imam dva pasoša.'],
      ['Lucía', 'Ich bin erst seit drei Jahren in Leipzig. Ganz angekommen bin ich noch nicht. Aber neulich hat mich jemand auf der Straße nach dem Weg gefragt – und ich konnte helfen! Das war ein schönes Gefühl.', 'I\'ve only been in Leipzig for three years. I haven\'t fully arrived yet. But recently someone asked me for directions on the street – and I could help! That was a nice feeling. // Sadece üç yıldır Leipzig\'deyim. Henüz tam alışmadım. Ama geçenlerde biri sokakta bana yol sordu – ve yardım edebildim! Güzel bir duyguydu. // Tek sam tri godine u Leipzigu. Još nisam sasvim stigla. Ali nedavno me je neko na ulici pitao za put – i mogla sam pomoći! To je bio lijep osjećaj.'],
      ['Moderatorin', 'Ankommen ist also kein Datum, sondern ein Prozess – und für jeden ein anderer.', 'So arriving is not a date but a process – and a different one for everyone. // Demek ki yerleşmek bir tarih değil, bir süreç – ve herkes için farklı. // Dakle, stići nije datum nego proces – i za svakog drugačiji.'],
    ]),
    x: [
      C('extended_listening', 'Woran merkte Amra, dass sie angekommen war?', ['Sie träumte zum ersten Mal auf Deutsch.', 'Sie bekam einen Pass.', 'Sie fand Arbeit.'], 0),
      C('extended_listening', 'Was sagt Kemal über seine Identität?', ['Er fühlt sich dazugehörig und bleibt auch Türke.', 'Er fühlt sich nur noch deutsch.', 'Er will zurück in die Türkei.'], 0),
      C('speaker_intention', 'Warum erzählt Lucía von der Frage nach dem Weg?', ['Es zeigt, dass sie sich langsam zu Hause fühlt.', 'Sie hat sich verlaufen.', 'Sie kritisiert die Leute in Leipzig.'], 0),
      Z('listen_complete', 'Ankommen ist also kein ___, sondern ein ___.', [['Datum'], ['Prozess']], null, { audio: 'Ankommen ist also kein Datum, sondern ein Prozess – und für jeden ein anderer.' }),
    ],
  },
  5: {
    i: 'Word order in complex sentences. // Karmaşık cümlelerde sözcük dizilimi. // Red riječi u složenim rečenicama.',
    g: ['de-g-sentence-structure-b1', 'B1 sentences combine several clauses. Main clause: verb in position 2. Subordinate clause (weil, obwohl, als, dass, wenn, relative clause): verb at the end. If the subordinate clause comes first, it counts as position 1 → the main verb follows immediately: Obwohl ich kaum Deutsch sprach, fand ich schnell Arbeit. A clause can sit inside another: Obwohl ich, als ich ankam, kaum Deutsch sprach, … Modal + infinitive at the end of a subordinate clause: …, weil ich arbeiten musste. // B1 cümleleri birden fazla yan cümle birleştirir. Ana cümle: fiil 2. pozisyonda. Yan cümle (weil, obwohl, als, dass, wenn, ilgi cümlesi): fiil sonda. Yan cümle başta ise 1. pozisyon sayılır → ana fiil hemen gelir: Obwohl ich kaum Deutsch sprach, fand ich schnell Arbeit. Bir yan cümle başka birinin içinde olabilir: Obwohl ich, als ich ankam, kaum Deutsch sprach, … // Rečenice na B1 povezuju više klauza. Glavna rečenica: glagol na 2. mjestu. Zavisna rečenica (weil, obwohl, als, dass, wenn, relativna): glagol na kraju. Ako zavisna rečenica dolazi prva, ona je 1. mjesto → glavni glagol slijedi odmah: Obwohl ich kaum Deutsch sprach, fand ich schnell Arbeit. Klauza može stajati unutar druge: Obwohl ich, als ich ankam, kaum Deutsch sprach, …',
      [['Obwohl ich, als ich ankam, kaum Deutsch sprach, habe ich schnell Freunde gefunden.', 'Although I hardly spoke any German when I arrived, I quickly found friends. // Geldiğimde neredeyse hiç Almanca konuşmamama rağmen çabucak arkadaş buldum. // Iako kad sam stigao gotovo nisam govorio njemački, brzo sam našao prijatelje.']]],
    r: 'ankommen-b1',
    s: [
      s('Als ich nach Deutschland kam, konnte ich nur „Danke" sagen.', 'When I came to Germany I could only say "thank you". // Almanya\'ya geldiğimde sadece "teşekkürler" diyebiliyordum. // Kad sam došao u Njemačku, znao sam reći samo "hvala".', 'konnte'),
      s('Ich glaube, dass man nie ganz aufhört, eine neue Sprache zu lernen.', 'I believe that you never completely stop learning a new language. // Yeni bir dil öğrenmeyi asla tamamen bırakmadığını düşünüyorum. // Mislim da čovjek nikad potpuno ne prestaje učiti novi jezik.', 'aufhört'),
      s('Die Frau, die mir damals geholfen hat, ist heute meine beste Freundin.', 'The woman who helped me back then is my best friend today. // O zaman bana yardım eden kadın bugün en iyi arkadaşım. // Žena koja mi je tada pomogla danas je moja najbolja prijateljica.', 'geholfen hat'),
    ],
    x: [
      O('word_ordering', 'Bilden Sie einen Satz. // Bir cümle kurun. // Napravite rečenicu.', 'Obwohl || ich || müde || war || , || bin || ich || zum || Kurs || gegangen'),
      I('sentence_transformation', 'Beginnen Sie mit „Weil": Ich lerne Deutsch, weil ich hier studieren möchte.', ['Weil ich hier studieren möchte, lerne ich Deutsch.']),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Als ich ankam, habe ich niemanden gekannt.', 'Als ich ankam, ich habe niemanden gekannt.', 'Als ich kam an, habe ich niemanden gekannt.'], 0),
      I('grammar_correction', 'Korrigieren Sie die Wortstellung: Ich weiß nicht, ob ich kann morgen kommen, weil ich muss arbeiten.', ['Ich weiß nicht, ob ich morgen kommen kann, weil ich arbeiten muss.']),
    ],
  },
  6: {
    i: 'What does home mean? // Vatan ne demek? // Šta znači domovina?',
    v: [n('Heimweh', 'n', '(kein Plural)', 'homesickness // sıla hasreti // nostalgija|čežnja za domom'), w('zu Hause', 'adverb', 'at home // evde // kod kuće', { id: 'zu-hause-b1' })],
    r: 'heimat zugehoerigkeit',
    d: dl('Was bedeutet Heimat? // Vatan ne demek? // Šta znači domovina?', 'After the language course: Dario (from Mostar) and Ayşe (from Ankara) talk over coffee. // Dil kursundan sonra: Dario (Mostar\'dan) ve Ayşe (Ankara\'dan) kahve içerken sohbet ediyor. // Poslije kursa jezika: Dario (iz Mostara) i Ayşe (iz Ankare) razgovaraju uz kafu.', [
      ['Ayşe', 'Unsere Lehrerin will, dass wir einen Text über „Heimat" schreiben. Ich weiß gar nicht, was ich schreiben soll.', 'Our teacher wants us to write a text about "home". I have no idea what to write. // Öğretmenimiz "vatan" hakkında bir metin yazmamızı istiyor. Ne yazacağımı hiç bilmiyorum. // Naša nastavnica hoće da napišemo tekst o "domovini". Uopšte ne znam šta da napišem.'],
      ['Dario', 'Für mich ist das einfach: Heimat ist Mostar. Die Brücke, die Neretva, der Geruch von Ćevapi. Wenn ich daran denke, bekomme ich sofort Heimweh.', 'For me it\'s simple: home is Mostar. The bridge, the Neretva, the smell of ćevapi. When I think of it, I immediately get homesick. // Benim için basit: Vatan Mostar. Köprü, Neretva, ćevapi kokusu. Düşününce hemen sıla hasreti çekiyorum. // Meni je to jednostavno: domovina je Mostar. Most, Neretva, miris ćevapa. Kad pomislim na to, odmah me uhvati nostalgija.'],
      ['Ayşe', 'Bei mir ist es komplizierter. Ich bin in Ankara geboren, aber ich lebe seit zwölf Jahren in Stuttgart. Wenn ich in der Türkei bin, sagen alle „die Deutsche" zu mir. Und hier bin ich „die Türkin".', 'For me it\'s more complicated. I was born in Ankara, but I\'ve lived in Stuttgart for twelve years. When I\'m in Turkey, everyone calls me "the German". And here I\'m "the Turk". // Benimki daha karmaşık. Ankara\'da doğdum ama on iki yıldır Stuttgart\'ta yaşıyorum. Türkiye\'deyken herkes bana "Almancı" diyor. Burada da "Türk kadın"ım. // Kod mene je komplikovanije. Rođena sam u Ankari, ali već dvanaest godina živim u Stuttgartu. Kad sam u Turskoj, svi me zovu "Njemica". A ovdje sam "Turkinja".'],
      ['Dario', 'Das kenne ich! Meine Cousins in Mostar sagen, ich spreche schon mit deutschem Akzent. Trotzdem – wo fühlst du dich zu Hause?', 'I know that! My cousins in Mostar say I already speak with a German accent. Still – where do you feel at home? // Bunu bilirim! Mostar\'daki kuzenlerim artık Alman aksanıyla konuştuğumu söylüyor. Yine de – kendini nerede evinde hissediyorsun? // Znam to! Moji rođaci u Mostaru kažu da već govorim s njemačkim akcentom. Ipak – gdje se ti osjećaš kao kod kuće?'],
      ['Ayşe', 'Ehrlich gesagt: überall dort, wo meine Familie ist. Vielleicht ist Heimat kein Ort, sondern ein Gefühl.', 'Honestly: wherever my family is. Maybe home isn\'t a place but a feeling. // Açıkçası: ailem neredeyse orası. Belki de vatan bir yer değil, bir duygudur. // Iskreno: svugdje gdje je moja porodica. Možda domovina nije mjesto, nego osjećaj.'],
      ['Dario', 'Siehst du – da hast du schon deinen ersten Satz für den Text!', 'See – there you already have your first sentence for the text! // Gördün mü – metnin için ilk cümlen hazır! // Vidiš – eto ti već prve rečenice za tekst!'],
    ]),
    x: [
      C('dialogue_comprehension', 'Was ist für Dario Heimat?', ['seine Stadt Mostar', 'Stuttgart', 'seine Familie'], 0),
      C('dialogue_comprehension', 'Welches Problem beschreibt Ayşe?', ['In beiden Ländern sieht man sie als „die andere".', 'Sie hat keine Familie.', 'Sie mag Stuttgart nicht.'], 0),
      P('answer_spoken_question', { q: 'Was bedeutet Heimat für Sie?', model: 'Für mich ist Heimat dort, wo ich Menschen habe, die mich verstehen. Das ist meine Familie in Sarajevo, aber inzwischen auch mein Freundeskreis hier. Deshalb habe ich, glaube ich, zwei Heimaten.' }),
    ],
  },
  7: {
    i: 'außerdem, trotzdem, deshalb, schließlich: connecting adverbs. // außerdem, trotzdem, deshalb, schließlich: bağlaç zarfları. // außerdem, trotzdem, deshalb, schließlich: veznički prilozi.',
    g: ['de-g-sentence-structure-b1', 'Connecting adverbs link two main clauses and take position 1 – so the verb comes right after them (inversion): außerdem (in addition), trotzdem (nevertheless), deshalb/deswegen/darum (therefore), schließlich (after all / finally), dann/danach (then), sonst (otherwise), stattdessen (instead). Compare: Ich war müde, aber ich bin gekommen. (aber = position 0) ↔ Ich war müde. Trotzdem bin ich gekommen. // Bağlaç zarfları iki ana cümleyi bağlar ve 1. pozisyonda durur – bu yüzden fiil hemen arkalarından gelir (devrik): außerdem (ayrıca), trotzdem (yine de), deshalb (bu yüzden), schließlich (sonuçta / nihayet), sonst (aksi hâlde), stattdessen (bunun yerine). Karşılaştırın: Ich war müde, aber ich bin gekommen. ↔ Ich war müde. Trotzdem bin ich gekommen. // Veznički prilozi povezuju dvije glavne rečenice i stoje na 1. mjestu – zato glagol dolazi odmah iza njih (inverzija): außerdem (osim toga), trotzdem (ipak), deshalb (zato), schließlich (na kraju krajeva / konačno), sonst (inače), stattdessen (umjesto toga). Uporedite: Ich war müde, aber ich bin gekommen. ↔ Ich war müde. Trotzdem bin ich gekommen.',
      [['Ich möchte hier bleiben. Schließlich habe ich hier Arbeit und Freunde.', 'I\'d like to stay here. After all, I have work and friends here. // Burada kalmak istiyorum. Sonuçta burada işim ve arkadaşlarım var. // Želim ostati ovdje. Na kraju krajeva, ovdje imam posao i prijatelje.']]],
    r: 'ankommen-b1 heimweh',
    s: [
      s('Die Prüfung war schwer. Trotzdem habe ich bestanden.', 'The exam was hard. Nevertheless I passed. // Sınav zordu. Yine de geçtim. // Ispit je bio težak. Ipak sam položio.', 'Trotzdem'),
      s('Ich spreche jetzt besser Deutsch. Deshalb habe ich mich um eine neue Stelle beworben.', 'I speak better German now. That\'s why I applied for a new job. // Artık daha iyi Almanca konuşuyorum. Bu yüzden yeni bir işe başvurdum. // Sada bolje govorim njemački. Zato sam se prijavio na novo radno mjesto.', 'Deshalb'),
      s('Die Wohnung ist hell. Außerdem liegt sie direkt am Park.', 'The flat is bright. Besides, it\'s right by the park. // Daire aydınlık. Ayrıca parkın hemen yanında. // Stan je svijetao. Osim toga, nalazi se odmah uz park.', 'Außerdem'),
    ],
    x: [
      Z('multiple_blanks', 'Ich hatte Heimweh. ___ bin ich geblieben. Mein Deutsch wurde besser, ___ habe ich mich wohler gefühlt. ___ habe ich viele Freunde gefunden. ___ ist das jetzt meine Stadt!', [['Trotzdem', ['Trotzdem', 'Deshalb', 'Außerdem']], ['deshalb', ['deshalb', 'trotzdem', 'sonst']], ['Außerdem', ['Außerdem', 'Trotzdem', 'Sonst']], ['Schließlich', ['Schließlich', 'Sonst', 'Stattdessen']]]),
      I('sentence_transformation', 'Verbinden Sie mit „deshalb": Es regnet. Wir bleiben zu Hause.', ['Es regnet, deshalb bleiben wir zu Hause.', 'Es regnet. Deshalb bleiben wir zu Hause.']),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Ich war krank. Trotzdem bin ich zur Arbeit gegangen.', 'Ich war krank. Trotzdem ich bin zur Arbeit gegangen.', 'Ich war krank, trotzdem ich zur Arbeit gegangen bin.'], 0),
      M('word_matching', [['deshalb', 'therefore // bu yüzden // zato'], ['trotzdem', 'nevertheless // yine de // ipak'], ['außerdem', 'in addition // ayrıca // osim toga'], ['sonst', 'otherwise // aksi hâlde // inače']]),
    ],
  },
  8: {
    i: 'Exam training: speaking. // Sınav hazırlığı: konuşma. // Priprema za ispit: govor.',
    v: [w('Ich bin der Meinung, dass …', 'phrase', 'I am of the opinion that … // … görüşündeyim // Mišljenja sam da …', { id: 'ich-bin-der-meinung-dass' }), w('Da bin ich anderer Meinung.', 'phrase', 'I disagree. // Bu konuda farklı düşünüyorum. // Tu se ne slažem.', { id: 'da-bin-ich-anderer-meinung' })],
    r: 'vorschlag',
    x: [
      R('roleplay', 'Exam task "plan something together": you and your partner are organizing a farewell party for your course teacher. Discuss date, place, food and present. // Sınav görevi "birlikte bir şey planlamak": siz ve partneriniz kurs öğretmeniniz için bir veda partisi düzenliyorsunuz. Tarih, yer, yemek ve hediyeyi konuşun. // Ispitni zadatak "zajedno nešto isplanirati": vi i partner organizujete oproštajnu zabavu za nastavnicu. Dogovorite datum, mjesto, hranu i poklon.', [
        ['Partner', 'Also, wann wollen wir die Feier machen? Vielleicht am letzten Kurstag?', 'So, when shall we have the party? Maybe on the last day of the course? // Peki, partiyi ne zaman yapalım? Belki kursun son günü? // Dakle, kada ćemo napraviti proslavu? Možda zadnji dan kursa?'],
        LT(['Gute Idee! Dann sind alle da. Außerdem können wir den Kursraum benutzen.', 'Ja.', 'Ich habe keine Zeit, ich mache nichts.'], 0),
        ['Partner', 'Und was machen wir mit dem Essen? Bestellen wir Pizza?', 'And what do we do about food? Shall we order pizza? // Peki yemek? Pizza mı sipariş edelim? // A šta ćemo s hranom? Da naručimo picu?'],
        LT(['Da bin ich anderer Meinung. Ich schlage vor, dass jeder etwas aus seinem Land mitbringt – das ist persönlicher.', 'Pizza schlecht.', 'Essen ist egal.'], 0),
        ['Partner', 'Stimmt, das ist schöner. Und als Geschenk?', 'True, that\'s nicer. And as a present? // Doğru, bu daha güzel. Peki hediye olarak? // Tačno, to je ljepše. A kao poklon?'],
        LT(['Wie wäre es mit einem Fotobuch? Jeder schreibt ein paar Sätze hinein. Deshalb müssen wir aber schnell anfangen.', 'Geld.', 'Ein Geschenk ist nicht nötig, schließlich ist sie nur Lehrerin.'], 0),
      ]),
      P('presentation', { q: 'Exam task "presentation": Present the topic "Living in the city or in the country?" in about 2 minutes: your experience, situation in your home country, advantages and disadvantages, your opinion. // Sınav görevi "sunum": "Şehirde mi, kırsalda mı yaşamak?" konusunu yaklaşık 2 dakikada sunun: deneyiminiz, ülkenizdeki durum, avantajlar ve dezavantajlar, görüşünüz. // Ispitni zadatak "prezentacija": predstavite temu "Život u gradu ili na selu?" za oko 2 minute: vaše iskustvo, situacija u domovini, prednosti i nedostaci, vaše mišljenje.', model: 'Mein Thema heißt „In der Stadt oder auf dem Land leben?". Zuerst erzähle ich von meinen Erfahrungen, danach spreche ich über die Situation in Bosnien und am Ende sage ich meine Meinung. Ich bin in einem kleinen Dorf bei Bihać aufgewachsen, lebe aber seit sechs Jahren in Frankfurt. In Bosnien ziehen viele junge Leute in die Städte, weil es auf dem Land kaum Arbeit gibt. Ein Vorteil der Stadt ist, dass man alles in der Nähe hat. Außerdem gibt es mehr Kultur. Ein Nachteil ist aber, dass die Mieten sehr hoch sind. Auf dem Land ist es ruhiger und günstiger, trotzdem braucht man fast immer ein Auto. Ich bin der Meinung, dass die Stadt für junge Leute besser ist. Wenn ich Kinder habe, möchte ich aber lieber aufs Land ziehen. Vielen Dank fürs Zuhören! Haben Sie Fragen?' }),
      P('answer_spoken_question', { q: 'Prüferin: Sie haben gesagt, dass man auf dem Land ein Auto braucht. Ist das nicht schlecht für die Umwelt?', model: 'Ja, da haben Sie recht. Deshalb finde ich, dass es auf dem Land bessere Busverbindungen geben sollte. Außerdem könnte man mehr Carsharing anbieten.' }),
    ],
  },
  9: {
    i: 'Exam training: writing. // Sınav hazırlığı: yazma. // Priprema za ispit: pisanje.',
    g: ['de-g-sentence-structure-b1', 'In exam texts, show variety: start sentences differently (Zuerst …, Außerdem …, Trotzdem …, Leider …), combine main and subordinate clauses (weil, obwohl, dass, wenn, relative clauses), and finish with a clear conclusion (Insgesamt …, Zum Schluss …). // Sınav metinlerinde çeşitlilik gösterin: cümlelere farklı başlayın (Zuerst …, Außerdem …, Trotzdem …), ana ve yan cümleleri birleştirin (weil, obwohl, dass, wenn, ilgi cümleleri) ve net bir sonuçla bitirin (Insgesamt …, Zum Schluss …). // U ispitnim tekstovima pokažite raznolikost: počinjite rečenice različito (Zuerst …, Außerdem …, Trotzdem …), povezujte glavne i zavisne rečenice (weil, obwohl, dass, wenn, relativne) i završite jasnim zaključkom (Insgesamt …, Zum Schluss …).',
      [['Insgesamt bin ich der Meinung, dass die Vorteile überwiegen.', 'Overall I believe the advantages outweigh the disadvantages. // Genel olarak avantajların ağır bastığı görüşündeyim. // Sve u svemu, mišljenja sam da prednosti prevladavaju.']]],
    r: 'ich-bin-der-meinung-dass',
    x: [
      W('informal_email', 'Exam task 1 (informal, ~80 words): Your friend Jana wants to move to your city. Write to her: what you like about the city, what is difficult (e.g. finding a flat), and offer your help. // Sınav görevi 1 (resmî olmayan, ~80 sözcük): Arkadaşınız Jana şehrinize taşınmak istiyor. Ona yazın: şehirde neyi seviyorsunuz, ne zor (örn. ev bulmak), ve yardım teklif edin. // Ispitni zadatak 1 (neformalno, ~80 riječi): Vaša prijateljica Jana želi se preseliti u vaš grad. Napišite joj: šta vam se sviđa u gradu, šta je teško (npr. naći stan) i ponudite pomoć.', 70, 90, ['grammar', 'coherence', 'task', 'formality'],
        'Liebe Jana,\n\ntoll, dass du nach Hannover ziehen möchtest! Mir gefällt die Stadt sehr, weil es viele Parks gibt und man alles mit dem Fahrrad erreichen kann. Außerdem sind die Leute freundlich. Leider ist es schwer, eine günstige Wohnung zu finden. Deshalb solltest du früh anfangen zu suchen. Wenn du willst, kannst du am Anfang bei mir wohnen – ich habe ein Gästezimmer. Ich kann dir auch die Stadt zeigen.\n\nSchreib mir, wann du kommst!\n\nLiebe Grüße\nEmina',
        ['all three points // üç noktanın hepsi // sve tri tačke', 'greeting and closing // selamlama ve kapanış // pozdrav i završetak', 'connectors: deshalb, außerdem, trotzdem // bağlaçlar // veznici']),
      W('formal_email', 'Exam task 3 (formal, ~40 words): You cannot attend a meeting with your course leader, Ms Hofmann. Apologize, give a reason and suggest a new date. // Sınav görevi 3 (resmî, ~40 sözcük): Kurs sorumlunuz Bayan Hofmann ile bir toplantıya katılamıyorsunuz. Özür dileyin, bir neden belirtin ve yeni bir tarih önerin. // Ispitni zadatak 3 (formalno, ~40 riječi): Ne možete doći na sastanak s voditeljicom kursa, gospođom Hofmann. Izvinite se, navedite razlog i predložite novi termin.', 35, 55, ['grammar', 'formality', 'task'],
        'Sehr geehrte Frau Hofmann,\n\nleider kann ich am Donnerstag nicht zu unserem Termin kommen, weil ich an diesem Tag arbeiten muss. Das tut mir sehr leid. Wäre es vielleicht am Montag um 16 Uhr möglich?\n\nMit freundlichen Grüßen\nKemal Aydın',
        ['apology, reason, new date // özür, neden, yeni tarih // izvinjenje, razlog, novi termin', 'formal greeting and Sie // resmî selamlama ve Sie // formalni pozdrav i Sie']),
      W('argument', 'Exam task 2 (forum, ~80 words): "Should everyone who lives in Germany for five years have the right to vote?" Write your opinion with reasons. // Sınav görevi 2 (forum, ~80 sözcük): "Almanya\'da beş yıl yaşayan herkesin oy hakkı olmalı mı?" Gerekçeli görüşünüzü yazın. // Ispitni zadatak 2 (forum, ~80 riječi): "Treba li svako ko pet godina živi u Njemačkoj imati pravo glasa?" Napišite svoje mišljenje s argumentima.', 70, 90, ['grammar', 'coherence', 'task'],
        'Ich bin der Meinung, dass Menschen, die seit fünf Jahren hier leben, wählen dürfen sollten. Schließlich zahlen sie Steuern, ihre Kinder gehen hier zur Schule, und die Politik betrifft auch sie. Andererseits kann man argumentieren, dass sie sich ja einbürgern lassen können. Das ist seit 2024 auch einfacher geworden. Trotzdem gibt es viele Gründe, warum jemand seinen alten Pass nicht abgeben möchte. Insgesamt finde ich, dass mehr Menschen mitbestimmen sollten.',
        ['clear opinion // net görüş // jasno mišljenje', 'arguments for and against // lehte ve aleyhte argümanlar // argumenti za i protiv', 'conclusion // sonuç // zaključak']),
    ],
  },
  10: {
    i: 'Final B1 test. // B1 bitirme testi. // Završni test B1.',
    r: 'demokratie wahl waehlen bundestag partei regierung buerger staatsangehoerigkeit pflicht recht grundgesetz wuerde bundesland heimweh zugehoerigkeit einbuergerung',
    x: [
      Z('multiple_blanks', 'Wenn ich mehr Zeit ___, würde ich öfter reisen. Das Haus ___ 1910 gebaut. Die Frau, ___ ich geholfen habe, wohnt nebenan. Ich freue mich ___ das Wochenende.', [['hätte', ['hätte', 'habe', 'hatte']], ['wurde', ['wurde', 'wird', 'hat']], ['der', ['der', 'die', 'den']], ['auf', ['auf', 'über', 'für']]]),
      Z('multiple_blanks', 'Ich lerne Deutsch, ___ ich hier arbeiten möchte. ___ es regnete, sind wir spazieren gegangen. Ich habe vergessen, die Tür ___ schließen.', [['weil', ['weil', 'deshalb', 'obwohl']], ['Obwohl', ['Obwohl', 'Trotzdem', 'Weil']], ['zu', ['zu', 'um', 'damit']]]),
      I('sentence_transformation', 'Passiv: Man repariert die Straße.', ['Die Straße wird repariert.']),
      I('sentence_transformation', 'Indirekte Frage: Wann beginnt der Kurs? → Können Sie mir sagen, …', ['Können Sie mir sagen, wann der Kurs beginnt?']),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Nachdem ich gegessen hatte, bin ich spazieren gegangen.', 'Nachdem ich gegessen habe, ich bin spazieren gegangen.', 'Nachdem ich hatte gegessen, bin ich spazieren gegangen.'], 0),
      C('appropriate_response', 'Sie sind im Bürgeramt: „Haben Sie alle Unterlagen dabei?"', ['Ja, hier sind mein Pass und die Meldebescheinigung.', 'Ja, ich bin dabei!', 'Danke, gleichfalls.'], 0),
      M('word_matching', [['das Grundgesetz', 'Basic Law // Temel Yasa // Osnovni zakon'], ['die Einbürgerung', 'naturalization // vatandaşlığa geçiş // naturalizacija'], ['das Heimweh', 'homesickness // sıla hasreti // nostalgija'], ['das Bundesland', 'federal state // eyalet // savezna pokrajina']]),
      P('answer_spoken_question', { q: 'Was haben Sie auf dem Weg zu B1 gelernt – und was ist Ihr nächstes Ziel?', model: 'Ich habe gelernt, dass ich auch über komplizierte Themen auf Deutsch sprechen kann. Am Anfang hatte ich Angst vor Fehlern, trotzdem habe ich viel gesprochen. Mein nächstes Ziel ist B2, weil ich in Deutschland studieren möchte.' }),
    ],
  },
};
