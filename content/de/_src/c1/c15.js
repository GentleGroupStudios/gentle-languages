const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Knowledge, reason, morality: basic philosophical vocabulary. // Bilgi, akıl, ahlak: temel felsefe sözcükleri. // Spoznaja, razum, moral: osnovni filozofski vokabular.",
    v: [
      n('Vernunft', 'f', '(kein Plural)', "reason // akıl // razum"),
      n('Verstand', 'm', '(kein Plural)', "intellect, understanding // anlama yetisi, akıl // razum|um"),
      n('Erkenntnistheorie', 'f', '(kein Plural)', "epistemology // bilgi kuramı // teorija spoznaje|epistemologija"),
      n('Willensfreiheit', 'f', '(kein Plural)', "free will // irade özgürlüğü // slobodna volja"),
      n('Urteilskraft', 'f', '(kein Plural)', "power of judgement // yargı gücü // moć suđenja"),
      n('Sinnfrage', 'f', 'die Sinnfragen', "question of meaning (of life) // anlam sorusu // pitanje smisla"),
      n('Wahrheit', 'f', 'die Wahrheiten', "truth // doğruluk, hakikat // istina", { id: 'wahrheit-philosophie' }),
      w('rational', 'adjective', "rational // rasyonel, akılcı // racionalan"),
    ],
    r: 'erkenntnis moral ethik freiheit',
    s: [
      s('Die Erkenntnistheorie fragt, was wir überhaupt wissen können.', "Epistemology asks what we can know at all. // Bilgi kuramı neyi bilebileceğimizi sorar. // Teorija spoznaje pita šta uopšte možemo znati.", 'Erkenntnistheorie'),
      s('Ob es Willensfreiheit gibt, ist seit Jahrhunderten umstritten.', "Whether free will exists has been disputed for centuries. // İrade özgürlüğünün olup olmadığı yüzyıllardır tartışmalı. // Postoji li slobodna volja, sporno je stoljećima.", 'Willensfreiheit'),
    ],
    x: [
      M('definition_matching', [['die Ethik', 'Lehre vom richtigen Handeln'], ['die Erkenntnistheorie', 'Lehre davon, was und wie wir wissen können'], ['die Willensfreiheit', 'die Fähigkeit, sich frei zu entscheiden'], ['die Urteilskraft', 'Fähigkeit, Einzelfälle richtig zu beurteilen']]),
      K('word_categorization', [['Erkenntnis und Wissen', ['Wahrheit', 'Verstand', 'Erkenntnis']], ['Handeln und Moral', ['Pflicht', 'Tugend', 'Gewissen']]]),
      C('vocabulary_in_context', 'Für Kant ist die ___ die höchste Instanz, an der sich jede Behauptung messen lassen muss.', ['Vernunft', 'Sinnfrage', 'Willensfreiheit'], 0),
    ],
  },
  2: {
    i: "Reading: 'What is Enlightenment?' – Kant's famous answer. // Okuma: 'Aydınlanma nedir?' – Kant'ın ünlü yanıtı. // Čitanje: 'Šta je prosvjetiteljstvo?' – Kantov čuveni odgovor.",
    v: [n('Aufklärung', 'f', '(kein Plural)', "Enlightenment // Aydınlanma // prosvjetiteljstvo", { id: 'aufklaerung-epoche' }), n('Unmündigkeit', 'f', '(kein Plural)', "immaturity, tutelage // ergin olmama, vesayet altında olma // nezrelost|nepunoljetnost"), w('selbstverschuldet', 'adjective', "self-inflicted // kendi suçuyla oluşmuş // samoskrivljen")],
    r: 'vernunft verstand',
    rd: rd('Was ist Aufklärung?', 'academic', `
Im Jahr 1784 erschien in der „Berlinischen Monatsschrift“ ein kurzer Aufsatz des Königsberger Philosophen Immanuel Kant mit dem Titel „Beantwortung der Frage: Was ist Aufklärung?“. Sein erster Satz gehört zu den meistzitierten der deutschen Philosophie: „Aufklärung ist der Ausgang des Menschen aus seiner selbstverschuldeten Unmündigkeit.“

Unmündig ist nach Kant, wer sich seines Verstandes nicht ohne die Leitung eines anderen bedienen kann. Selbstverschuldet ist diese Unmündigkeit, wenn ihre Ursache nicht in einem Mangel an Verstand liegt, sondern in einem Mangel an Mut und Entschlossenheit. Daraus folgt Kants Wahlspruch der Aufklärung: „Sapere aude! Habe Mut, dich deines eigenen Verstandes zu bedienen!“

Warum bleiben so viele Menschen dennoch unmündig? Kant nennt zwei Gründe: Faulheit und Feigheit. Es sei bequem, unmündig zu sein – wenn man ein Buch habe, das für einen Verstand hat, einen Seelsorger, der für einen Gewissen hat, oder einen Arzt, der die Diät beurteilt. Andere übernehmen gern die „Oberaufsicht“ über die Unmündigen.

Entscheidend für den Fortschritt der Aufklärung ist für Kant die Freiheit, „von seiner Vernunft in allen Stücken öffentlichen Gebrauch zu machen“. Lebte man in einem aufgeklärten Zeitalter? Nein, antwortet Kant, wohl aber in einem „Zeitalter der Aufklärung“ – einem Prozess, der nicht abgeschlossen ist.

Bis heute wird der Text zitiert, wenn es um Bildung, Selbstständigkeit und Meinungsfreiheit geht. Kritiker haben allerdings darauf hingewiesen, dass Kants Begriff von „Mündigkeit“ zu seiner Zeit faktisch nicht allen Menschen gleichermaßen zugestanden wurde – etwa nicht Frauen.`,
      [['der Ausgang', "exit, way out // çıkış // izlaz"], ['die Leitung', "guidance // yönlendirme, rehberlik // vodstvo"], ['der Wahlspruch', "motto // düstur, şiar // moto|geslo"], ['die Feigheit', "cowardice // korkaklık // kukavičluk"], ['der Seelsorger', "pastor, spiritual adviser // manevi danışman, papaz // dušobrižnik|svećenik"]],
      [
        q('main_idea', 'Was ist nach Kant Aufklärung?', ['der Ausgang aus der selbstverschuldeten Unmündigkeit durch eigenes Denken', 'eine Epoche, die 1784 endete', 'die Erziehung durch Ärzte und Seelsorger'], 0),
        q('specific_information', 'Welche zwei Gründe nennt Kant für die Unmündigkeit?', ['Faulheit und Feigheit', 'Armut und Krankheit', 'Dummheit und Bosheit'], 0),
        q('mc_comprehension', 'Wann ist Unmündigkeit „selbstverschuldet“?', ['wenn es nicht am Verstand, sondern an Mut und Entschlossenheit fehlt', 'wenn jemand noch ein Kind ist', 'wenn jemand kein Buch besitzt'], 0),
        TF('Kant meint, dass er in einem bereits aufgeklärten Zeitalter lebt.', false),
        q('contextual_vocabulary', '„sich seines Verstandes bedienen“ bedeutet:', ['den eigenen Verstand benutzen', 'den Verstand verlieren', 'jemand anderem dienen'], 0),
      ]),
    x: [
      C('main_idea', 'Welche kritische Anmerkung macht der letzte Absatz?', ['Mündigkeit wurde damals faktisch nicht allen Menschen zugestanden.', 'Kant hat den Text nicht selbst geschrieben.', 'Der Text ist heute vergessen.'], 0),
      I('translate_sentence', "Translate the motto: Have courage to use your own understanding! // Şiarı çevirin: Kendi aklını kullanma cesaretini göster! // Prevedite moto: Imaj hrabrosti služiti se vlastitim razumom!", ['Habe Mut, dich deines eigenen Verstandes zu bedienen!', 'Habe Mut, dich deines eigenen Verstandes zu bedienen']),
    ],
  },
  3: {
    i: "Compounds: Erkenntnistheorie, Willensfreiheit – reading long words from right to left. // Birleşik sözcükler. // Složenice.",
    g: ['de-g-word-formation', "The last element determines gender and core meaning; linking -s- after -heit, -keit, -ung, -schaft, -ion, -tät. // Son öğe cinsiyeti ve anlamı belirler. // Posljednji dio određuje rod i značenje.",
      [['Der Gesellschaftsvertrag ist ein Grundbegriff der politischen Philosophie.', "The social contract is a basic concept of political philosophy. // Toplum sözleşmesi siyaset felsefesinin temel kavramlarından biridir. // Društveni ugovor je osnovni pojam političke filozofije."]]],
    v: [n('Kompositum', 'n', 'die Komposita', "compound (word) // birleşik sözcük // složenica"), n('Fugenelement', 'n', 'die Fugenelemente', "linking element // bağlantı öğesi // spojni element"), n('Gesellschaftsvertrag', 'm', 'die Gesellschaftsverträge', "social contract // toplum sözleşmesi // društveni ugovor")],
    x: [
      C('article_selection', '___ Menschenwürdeprinzip', ['das', 'die', 'der'], 0),
      Z('affix_exercise', 'die Freiheit___strafe, das Bildung___ideal, die Gerechtigkeit___frage', [['s', ['s', 'en', '–']], ['s', ['s', 'es', '–']], ['s', ['s', 'n', '–']]]),
      I('complete_sentence', 'Zerlegen Sie: Erkenntnistheorie = die Theorie der …', ['Erkenntnis']),
      O('word_ordering', 'Bilden Sie die Definition.', 'Ein || Gedankenexperiment || ist || ein || Experiment, || das || nur || in || Gedanken || stattfindet'),
    ],
  },
  4: {
    i: "Listening: a philosophy podcast on everyday questions (fictional). // Dinleme: gündelik sorular üzerine bir felsefe podcast'i (kurgusal). // Slušanje: filozofski podcast o svakodnevnim pitanjima (izmišljen).",
    v: [n('Gedankengang', 'm', 'die Gedankengänge', "line of thought // düşünce akışı // tok misli"), w('stichhaltig', 'adjective', "sound, valid (argument) // sağlam, geçerli // utemeljen|valjan"), w('hinterfragen', 'verb', "to question, scrutinise // sorgulamak // preispitati")],
    r: 'praemisse schluss widerspruch',
    d: dl("Philosophie im Alltag // Gündelik hayatta felsefe // Filozofija u svakodnevici", "Episode of a fictional podcast: philosopher Dr. Lea Brandt and host Max discuss whether lying is ever allowed. // Kurgusal bir podcast bölümü: Filozof Dr. Lea Brandt ve sunucu Max, yalanın hiç caiz olup olmadığını tartışıyor. // Epizoda izmišljenog podcasta: filozofkinja dr. Lea Brandt i voditelj Max raspravljaju je li laž ikad dozvoljena.", [
      ['Max', 'Lea, darf man lügen? Meine Tante hat mir einen schrecklichen Pullover geschenkt, und ich habe gesagt, er gefällt mir.', "Lea, is it OK to lie? My aunt gave me a horrible jumper and I said I liked it. // Lea, yalan söylemek caiz mi? Teyzem bana berbat bir kazak hediye etti ve beğendiğimi söyledim. // Lea, smije li se lagati? Tetka mi je poklonila užasan džemper, a ja sam rekao da mi se sviđa."],
      ['Lea', 'Klassisches Beispiel. Kant würde sagen: nein, niemals. Die Wahrhaftigkeit ist eine Pflicht, unabhängig von den Folgen. Wenn jeder lügen würde, wenn es ihm passt, wäre Vertrauen unmöglich.', "Classic example. Kant would say: no, never. Truthfulness is a duty, independent of the consequences. If everyone lied whenever it suited them, trust would be impossible. // Klasik örnek. Kant 'hayır, asla' derdi. Doğruluk, sonuçlardan bağımsız bir ödevdir. Herkes işine geldiğinde yalan söyleseydi güven imkânsız olurdu. // Klasičan primjer. Kant bi rekao: ne, nikad. Istinoljubivost je dužnost, neovisno o posljedicama. Kad bi svako lagao kad mu odgovara, povjerenje bi bilo nemoguće."],
      ['Max', 'Das klingt ziemlich streng.', "That sounds pretty strict. // Bu oldukça katı geliyor. // To zvuči prilično strogo."],
      ['Lea', 'Ist es auch. Ein Utilitarist würde anders argumentieren: Entscheidend sind die Folgen. Deine Tante freut sich, niemand wird geschädigt – also ist die Notlüge moralisch in Ordnung, vielleicht sogar geboten.', "It is. A utilitarian would argue differently: the consequences are what matters. Your aunt is happy, nobody is harmed – so the white lie is morally fine, perhaps even required. // Öyle. Faydacı biri farklı düşünürdü: Belirleyici olan sonuçlardır. Teyzen mutlu, kimse zarar görmüyor – o hâlde beyaz yalan ahlaken uygundur, belki de gereklidir. // Jeste. Utilitarista bi argumentovao drugačije: odlučujuće su posljedice. Tetka je sretna, niko nije oštećen – dakle bezazlena laž je moralno u redu, možda čak i nužna."],
      ['Max', 'Und was denkst du?', "And what do you think? // Peki sen ne düşünüyorsun? // A šta ti misliš?"],
      ['Lea', 'Ich finde, beide Positionen haben einen stichhaltigen Kern. Aber man sollte den eigenen Gedankengang hinterfragen: Lüge ich wirklich, um die Tante zu schonen – oder um mir ein unangenehmes Gespräch zu ersparen?', "I think both positions have a valid core. But you should question your own line of thought: am I really lying to spare my aunt – or to spare myself an awkward conversation? // Bence iki görüşün de sağlam bir özü var. Ama insan kendi düşünce akışını sorgulamalı: Gerçekten teyzemi korumak için mi yalan söylüyorum – yoksa tatsız bir konuşmadan kaçmak için mi? // Mislim da obje pozicije imaju utemeljenu srž. Ali treba preispitati vlastiti tok misli: lažem li zaista da poštedim tetku – ili da sebi uštedim neugodan razgovor?"],
    ]),
    x: [
      C('dialogue_comprehension', 'Warum lehnt Kant laut Lea jede Lüge ab?', ['Wahrhaftigkeit ist eine Pflicht unabhängig von den Folgen; sonst wäre Vertrauen unmöglich.', 'Weil Lügen verboten sind.', 'Weil Lügen immer schaden.'], 0),
      C('dialogue_comprehension', 'Wonach beurteilt ein Utilitarist die Notlüge?', ['nach ihren Folgen', 'nach dem Motiv allein', 'nach der Religion'], 0),
      C('speaker_intention', 'Was will Lea mit ihrer letzten Frage erreichen?', ['Max soll seine eigenen Motive kritisch prüfen.', 'Max soll den Pullover zurückgeben.', 'Sie will das Thema wechseln.'], 0),
      I('listen_type', "Write what you hear. // Duyduğunuzu yazın. // Napišite šta čujete.", ['Entscheidend sind die Folgen.'], { audio: 'Entscheidend sind die Folgen.' }),
    ],
  },
  5: {
    i: "Derivation and conversion: das Sein, das Nichts, das Dasein. // Türetme ve tür değiştirme. // Izvođenje i konverzija.",
    g: ['de-g-word-formation', "Suffixes form nouns (-heit, -keit, -ung, -nis, -tum, -ismus) and adjectives (-bar, -lich, -los, -sam); conversion turns infinitives, adjectives and pronouns into neuter nouns. // Ekler ad ve sıfat türetir; tür değiştirme nötr adlar üretir. // Sufiksi tvore imenice i pridjeve; konverzija tvori imenice srednjeg roda.",
      [['Das Streben nach dem Guten gehört zum menschlichen Dasein.', "Striving for the good is part of human existence. // İyiye yönelme insan varoluşunun parçasıdır. // Težnja ka dobru dio je ljudskog postojanja."]]],
    v: [n('Dasein', 'n', '(kein Plural)', "existence // varoluş // postojanje|bivstvovanje"), n('Nichts', 'n', '(kein Plural)', "nothingness // hiçlik // ništavilo", { id: 'nichts-nomen' }), n('Irrtum', 'm', 'die Irrtümer', "error, mistake // yanılgı // zabluda"), w('begreifbar', 'adjective', "comprehensible // kavranabilir // shvatljiv")],
    x: [
      Z('affix_exercise', 'die Ehrlich___, die Erfahr___, das Ereig___, der Irr___', [['keit', ['keit', 'heit', 'ung']], ['ung', ['ung', 'heit', 'nis']], ['nis', ['nis', 'ung', 'tum']], ['tum', ['tum', 'nis', 'schaft']]]),
      I('sentence_transformation', 'Substantivieren Sie: Wer schnell denkt, macht Fehler. → Schnelles …', ['Schnelles Denken führt zu Fehlern.', 'Schnelles Denken verursacht Fehler.']),
      K('word_categorization', [['-bar (kann gemacht werden)', ['denkbar', 'begreifbar', 'beweisbar']], ['-los (ohne)', ['grundlos', 'sinnlos', 'zwecklos']]]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt geschrieben?', ['Die Frage nach dem Sein ist alt.', 'Die Frage nach dem sein ist alt.', 'Die Frage nach den Sein ist alt.'], 0),
    ],
  },
  6: {
    i: "Dialogue: is free will an illusion? A debate between two students. // Diyalog: Özgür irade bir yanılsama mı? // Dijalog: Je li slobodna volja iluzija?",
    v: [n('Determinismus', 'm', '(kein Plural)', "determinism // belirlenimcilik // determinizam"), n('Hirnforschung', 'f', '(kein Plural)', "brain research // beyin araştırması // istraživanje mozga"), w('vorherbestimmt', 'adjective', "predetermined // önceden belirlenmiş // predodređen")],
    r: 'willensfreiheit verantwortung',
    d: dl("Ist der freie Wille eine Illusion? // Özgür irade yanılsama mı? // Je li slobodna volja iluzija?", "Two students, Jana and Kerem, discuss free will after a seminar. // İki öğrenci, Jana ve Kerem, seminerden sonra özgür iradeyi tartışıyor. // Dvoje studenata, Jana i Kerem, nakon seminara raspravljaju o slobodnoj volji.", [
      ['Kerem', 'Wenn alles im Gehirn nach Naturgesetzen abläuft, dann ist doch jede Entscheidung vorherbestimmt. Freier Wille wäre dann eine Illusion.', "If everything in the brain follows natural laws, then every decision is predetermined. Free will would then be an illusion. // Beyindeki her şey doğa yasalarına göre işliyorsa her karar önceden belirlenmiştir. O zaman özgür irade bir yanılsama olur. // Ako se sve u mozgu odvija po prirodnim zakonima, onda je svaka odluka predodređena. Slobodna volja bi onda bila iluzija."],
      ['Jana', 'Das setzt voraus, dass Determinismus und Freiheit sich ausschließen. Viele Philosophen bestreiten das. Frei bin ich, wenn ich nach meinen eigenen Gründen handle – nicht, wenn meine Handlung keine Ursache hat.', "That presupposes that determinism and freedom exclude each other. Many philosophers deny that. I'm free when I act on my own reasons – not when my action has no cause. // Bu, belirlenimcilik ile özgürlüğün birbirini dışladığını varsayıyor. Pek çok filozof buna karşı çıkıyor. Kendi gerekçelerime göre davrandığımda özgürüm – eylemimin bir nedeni olmadığında değil. // To pretpostavlja da se determinizam i sloboda isključuju. Mnogi filozofi to osporavaju. Slobodna sam kad djelujem po vlastitim razlozima – ne kad moja radnja nema uzrok."],
      ['Kerem', 'Aber meine Gründe sind doch auch nur Produkte meiner Gene und meiner Erziehung.', "But my reasons are also just products of my genes and my upbringing. // Ama gerekçelerim de genlerimin ve yetiştirilmemin ürünü. // Ali i moji razlozi su samo proizvodi mojih gena i odgoja."],
      ['Jana', 'Mag sein. Trotzdem behandeln wir uns gegenseitig als verantwortlich. Würdest du jemanden, der dich bestiehlt, wie ein Unwetter betrachten – als bloßes Naturereignis?', "Maybe. Still, we treat each other as responsible. Would you regard someone who steals from you like a storm – as a mere natural event? // Olabilir. Yine de birbirimize sorumlu varlıklar gibi davranıyoruz. Senden çalan birini fırtına gibi – sadece bir doğa olayı olarak mı görürdün? // Može biti. Ipak se međusobno tretiramo kao odgovorne. Bi li nekoga ko te okrade posmatrao kao nevrijeme – kao puki prirodni događaj?"],
      ['Kerem', 'Hm. Nein. Aber vielleicht ist genau das der Fehler.', "Hm. No. But maybe that's exactly the mistake. // Hmm. Hayır. Ama belki de hata tam olarak bu. // Hm. Ne. Ali možda je upravo to greška."],
      ['Jana', 'Oder es zeigt, dass der Begriff Freiheit mehr umfasst, als die Hirnforschung messen kann.', "Or it shows that the concept of freedom covers more than brain research can measure. // Ya da özgürlük kavramının beyin araştırmasının ölçebileceğinden fazlasını kapsadığını gösteriyor. // Ili pokazuje da pojam slobode obuhvata više nego što istraživanje mozga može izmjeriti."],
    ]),
    x: [
      C('dialogue_comprehension', 'Was ist Janas zentrales Gegenargument?', ['Freiheit heißt, nach eigenen Gründen zu handeln – das ist auch im Determinismus möglich.', 'Das Gehirn folgt keinen Naturgesetzen.', 'Gene spielen keine Rolle.'], 0),
      C('speaker_intention', 'Warum fragt Jana nach dem Dieb und dem Unwetter?', ['Sie zeigt, dass unsere Praxis der Verantwortung Freiheit voraussetzt.', 'Sie will über das Wetter reden.', 'Sie wurde bestohlen.'], 0),
      R('guided_conversation', "Join the debate: respond to Kerem's arguments with a clear position. // Tartışmaya katılın: Kerem'in argümanlarına net bir tutumla yanıt verin. // Uključite se u raspravu: odgovorite na Keremove argumente jasnim stavom.", [
        ['Kerem', 'Ich bin überzeugt: Freier Wille ist eine Illusion. Was meinst du?', "I'm convinced: free will is an illusion. What do you think? // Eminim: Özgür irade bir yanılsama. Sen ne düşünüyorsun? // Uvjeren sam: slobodna volja je iluzija. Šta ti misliš?"],
        LT(['Ich sehe das anders: Auch wenn Entscheidungen Ursachen haben, können es meine eigenen Gründe sein.', 'Keine Ahnung, ist mir egal.', 'Du hast immer recht.'], 0),
        ['Kerem', 'Aber woher kommen deine Gründe?', "But where do your reasons come from? // Ama gerekçelerin nereden geliyor? // Ali odakle dolaze tvoji razlozi?"],
        LT(['Teilweise aus Erziehung und Erfahrung, klar – aber ich kann sie prüfen und ändern. Darin liegt für mich Freiheit.', 'Aus dem Internet.', 'Das weiß niemand, also hast du recht.'], 0),
      ]),
    ],
  },
  7: {
    i: "Premise, conclusion, contradiction: the language of logical argument. // Öncül, sonuç, çelişki: mantıksal argümanın dili. // Premisa, zaključak, protivrječnost: jezik logičke argumentacije.",
    v: [
      w('folgerichtig', 'adjective', "logical, consistent // tutarlı, mantıklı // dosljedan|logičan"),
      w('widerlegen', 'verb', "to refute // çürütmek // opovrgnuti"),
      n('Trugschluss', 'm', 'die Trugschlüsse', "fallacy // safsata, yanlış çıkarım // pogrešan zaključak"),
      n('Gegenbeispiel', 'n', 'die Gegenbeispiele', "counterexample // karşı örnek // kontraprimjer"),
      w('stringent', 'adjective', "rigorous, cogent // sıkı, tutarlı // strog|dosljedan"),
      w('daraus folgt', 'phrase', "it follows that // buradan çıkar ki // iz toga slijedi", { id: 'daraus-folgt' }),
    ],
    r: 'praemisse schluss schlussfolgerung widerspruch zirkelschluss',
    s: [s('Ein einziges Gegenbeispiel genügt, um eine allgemeine Behauptung zu widerlegen.', "A single counterexample is enough to refute a general claim. // Genel bir iddiayı çürütmek için tek bir karşı örnek yeter. // Jedan jedini kontraprimjer dovoljan je da se opovrgne opća tvrdnja.", 'Gegenbeispiel')],
    x: [
      M('definition_matching', [['die Prämisse', 'Voraussetzung eines Arguments'], ['der Zirkelschluss', 'das zu Beweisende wird schon vorausgesetzt'], ['der Trugschluss', 'Schluss, der richtig aussieht, aber falsch ist'], ['das Gegenbeispiel', 'Fall, der eine allgemeine These widerlegt']]),
      O('sentence_ordering', 'Ordnen Sie das Argument.', 'Prämisse 1: Alle Menschen sind sterblich. || Prämisse 2: Sokrates ist ein Mensch. || Schluss: Daraus folgt, dass Sokrates sterblich ist.'),
      C('scenario_decision', '„Die Zeitung lügt nicht, denn in der Zeitung steht, dass sie die Wahrheit sagt.“ Was ist das?', ['ein Zirkelschluss', 'ein Gegenbeispiel', 'eine stringente Beweisführung'], 0),
      I('vocabulary_recall', "to refute (an argument) // (bir argümanı) çürütmek // opovrgnuti (argument)", ['widerlegen']),
    ],
  },
  8: {
    i: "Culture: 'the land of poets and thinkers' – key German-speaking philosophers. // Kültür: 'şairler ve düşünürler ülkesi'. // Kultura: 'zemlja pjesnika i mislilaca'.",
    c: "The phrase 'Land der Dichter und Denker' is still quoted – often ironically, especially in view of the 20th century. // 'Şairler ve düşünürler ülkesi' ifadesi hâlâ – çoğu zaman ironik biçimde – alıntılanır. // Izraz 'zemlja pjesnika i mislilaca' i danas se citira – često ironično.",
    v: [n('Denker', 'm', 'die Denker', "thinker // düşünür // mislilac"), n('Philosophin', 'f', 'die Philosophinnen', "philosopher (female) // filozof (kadın) // filozofkinja"), n('Werk', 'n', 'die Werke', "work (oeuvre) // eser // djelo", { id: 'werk-oeuvre' })],
    rd: rd('Das Land der Dichter und Denker', 'culture', `
Die Formel vom „Land der Dichter und Denker“ wird bis heute gern zitiert – manchmal stolz, oft ironisch. Tatsächlich haben deutschsprachige Philosophinnen und Philosophen das Denken weit über Europa hinaus geprägt.

Immanuel Kant (1724–1804) aus Königsberg fragte, was wir wissen können, was wir tun sollen und was wir hoffen dürfen. Seine „Kritik der reinen Vernunft“ (1781) gilt als Wendepunkt der Erkenntnistheorie. Georg Wilhelm Friedrich Hegel (1770–1831) verstand Geschichte als Entwicklung des Geistes; an ihn knüpfte – kritisch – Karl Marx (1818–1883) an, der die wirtschaftlichen Verhältnisse in den Mittelpunkt stellte. Friedrich Nietzsche (1844–1900) stellte die überlieferte Moral radikal in Frage.

Im 20. Jahrhundert prägten Ludwig Wittgenstein (1889–1951) aus Wien die Sprachphilosophie und Hannah Arendt (1906–1975) das politische Denken. Arendt, die 1933 aus Deutschland fliehen musste, prägte im Zusammenhang mit dem Prozess gegen Adolf Eichmann den umstrittenen Begriff von der „Banalität des Bösen“. Die sogenannte Frankfurter Schule um Max Horkheimer und Theodor W. Adorno entwickelte die Kritische Theorie, später weitergeführt von Jürgen Habermas.

Gerade die Geschichte des 20. Jahrhunderts zeigt allerdings, dass philosophische Bildung eine Gesellschaft nicht vor Barbarei schützt. Auch das gehört zur Diskussion über das „Land der Dichter und Denker“.`,
      [['prägen', "to shape // biçimlendirmek, damgasını vurmak // oblikovati"], ['anknüpfen an', "to build on // -e dayanmak, sürdürmek // nadovezati se na"], ['überliefert', "traditional, handed down // geleneksel, aktarılmış // tradicionalan|predan"], ['die Barbarei', "barbarism // barbarlık // barbarstvo"]],
      [
        q('main_idea', 'Was ist das Hauptthema?', ['einflussreiche deutschsprachige Philosophen und eine kritische Sicht auf das Klischee', 'die Geschichte der deutschen Literatur', 'Kants Leben in Königsberg'], 0),
        q('specific_information', 'Wer prägte die Formel von der „Banalität des Bösen“?', ['Hannah Arendt', 'Karl Marx', 'Ludwig Wittgenstein'], 0),
        q('mc_comprehension', 'Was ist die Aussage des letzten Absatzes?', ['Philosophische Bildung schützt eine Gesellschaft nicht automatisch vor Barbarei.', 'Philosophie ist nutzlos.', 'Im 20. Jahrhundert gab es keine Philosophen.'], 0),
        TF('Wittgenstein stammte laut Text aus Wien.', true),
      ]),
    x: [
      M('word_matching', [['Immanuel Kant', '„Kritik der reinen Vernunft“'], ['Karl Marx', 'wirtschaftliche Verhältnisse'], ['Hannah Arendt', '„Banalität des Bösen“'], ['Ludwig Wittgenstein', 'Sprachphilosophie']]),
      P('presentation', { q: 'Stellen Sie in ca. einer Minute eine Denkerin oder einen Denker vor, die/der Sie interessiert (aus jedem Land). Was ist ihre/seine zentrale Idee?', model: 'Ich möchte Hannah Arendt vorstellen. Sie hat sich gefragt, wie Menschen an schrecklichen Verbrechen mitwirken können, ohne Monster zu sein. Ihre These war, dass viele einfach nicht selbst gedacht und Befehle ausgeführt haben. Das finde ich bis heute aktuell, weil es zeigt, wie wichtig eigenes Urteilen ist – auch wenn ihre Deutung im Einzelnen umstritten ist.' }),
    ],
  },
  9: {
    i: "Writing: a philosophical essay on a fundamental question. // Yazma: temel bir soru üzerine felsefi deneme. // Pisanje: filozofski esej o temeljnom pitanju.",
    g: ['de-g-word-formation', "Philosophical essays use nominalisations (das Streben, die Freiheit) and compounds – but define your key terms. // Felsefi denemeler adlaştırmalar kullanır; anahtar terimleri tanımlayın. // Filozofski eseji koriste nominalizacije; definišite ključne pojmove.",
      [['Unter „Glück“ verstehe ich hier nicht das kurze Hochgefühl, sondern ein gelingendes Leben.', "By 'happiness' I mean here not the brief high, but a fulfilling life. // 'Mutluluk' derken burada kısa bir coşkuyu değil, başarılı bir yaşamı kastediyorum. // Pod 'srećom' ovdje ne podrazumijevam kratki zanos, nego uspješan život."]]],
    v: [w('unter etwas verstehen', 'phrase', "to understand by sth., mean by sth. // bir şeyden ... anlamak // pod nečim podrazumijevati", { id: 'unter-etwas-verstehen' }), n('Begriffsbestimmung', 'f', 'die Begriffsbestimmungen', "definition of a term // kavram tanımı // određenje pojma")],
    r: 'praemisse widerlegen gegenbeispiel folgerichtig willensfreiheit vernunft',
    x: [
      W('essay', "Write a philosophical essay (220–280 words) on ONE question: 'Darf man lügen?' or 'Ist der Mensch frei?' Define the key term, present two positions (e.g. Kant vs. utilitarianism; determinism vs. compatibilism), test them with an example or counterexample, and reach a reasoned conclusion. // Bir soru üzerine felsefi deneme yazın (220–280 sözcük). Anahtar terimi tanımlayın, iki görüş sunun, örnekle sınayın, gerekçeli sonuca varın. // Napišite filozofski esej (220–280 riječi) o jednom pitanju. Definišite ključni pojam, predstavite dvije pozicije, provjerite ih primjerom i izvedite obrazložen zaključak.", 220, 280, ['structure', 'coherence', 'vocabulary', 'grammar', 'task'],
        'Darf man lügen?\n\nUnter einer Lüge verstehe ich eine Aussage, die man selbst für falsch hält und mit der man einen anderen täuschen will. Ein Irrtum ist demnach keine Lüge.\n\nDie strengste Antwort gibt Immanuel Kant: Lügen sei niemals erlaubt. Wahrhaftigkeit sei eine unbedingte Pflicht, denn wenn jeder lügen dürfte, sobald es ihm nützt, wäre Vertrauen und damit jede Verständigung unmöglich. Die Stärke dieser Position liegt in ihrer Klarheit; man kann sich nicht herausreden.\n\nDer Utilitarismus urteilt dagegen nach den Folgen. Eine Notlüge, die niemandem schadet und jemanden glücklich macht, sei erlaubt oder sogar geboten. Diese Sicht entspricht unseren Alltagsintuitionen eher.\n\nPrüft man beide Positionen an einem extremen Fall, zeigt sich ihr Problem. Versteckt jemand einen Verfolgten und wird gefragt, wo dieser sei, erscheint Kants Verbot unmenschlich. Umgekehrt öffnet der Utilitarismus der Selbsttäuschung Tür und Tor: Fast jede Lüge lässt sich mit angeblich guten Folgen rechtfertigen.\n\nDaraus folgt meines Erachtens, dass die Wahrhaftigkeit eine sehr starke, aber keine absolute Pflicht ist. Wer lügt, trägt die Begründungslast: Er muss zeigen können, dass ein höheres Gut – etwa ein Menschenleben – auf dem Spiel steht. Bloße Bequemlichkeit genügt dafür nicht.',
        ["key term defined // anahtar terim tanımlandı // ključni pojam definisan", "two positions // iki görüş // dvije pozicije", "example/counterexample // örnek/karşı örnek // primjer/kontraprimjer", "reasoned conclusion // gerekçeli sonuç // obrazložen zaključak"]),
    ],
  },
  10: {
    i: "Review: philosophy and word formation. // Tekrar: felsefe ve sözcük türetme. // Ponavljanje: filozofija i tvorba riječi.",
    g: ['de-g-noun-suffixes', "Noun suffixes determine gender: -heit, -keit, -ung, -schaft, -ion, -tät → feminine; -ismus, -ling → masculine; -tum, -chen → neuter (mostly). // Ad ekleri cinsiyeti belirler. // Imenički sufiksi određuju rod.",
      [['Die Möglichkeit des Irrtums gehört zu jeder Erkenntnis.', "The possibility of error is part of all knowledge. // Yanılma olasılığı her bilginin parçasıdır. // Mogućnost zablude dio je svake spoznaje."]]],
    r: 'vernunft verstand erkenntnistheorie willensfreiheit urteilskraft aufklaerung-epoche unmuendigkeit kompositum fugenelement dasein irrtum determinismus trugschluss widerlegen gegenbeispiel',
    x: [
      C('article_selection', '___ Determinismus', ['der', 'die', 'das'], 0),
      C('article_selection', '___ Irrtum', ['der', 'die', 'das'], 0),
      Z('affix_exercise', 'die Gerecht___, die Mensch___, die Wissen___', [['igkeit', ['igkeit', 'ung', 'nis']], ['heit', ['heit', 'keit', 'ung']], ['schaft', ['schaft', 'heit', 'tum']]]),
      I('sentence_transformation', 'Nominalisieren Sie: Dass der Mensch frei ist, wird bezweifelt. → Die …', ['Die Freiheit des Menschen wird bezweifelt.']),
      C('synonym_selection', 'Welches Wort bedeutet ungefähr „folgerichtig“?', ['logisch konsequent', 'zufällig', 'widersprüchlich'], 0),
    ],
  },
};
