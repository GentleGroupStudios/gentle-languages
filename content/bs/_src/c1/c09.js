// C1 c09 Filozofija – Philosophy: abstract nouns and complex subordination
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Philosophical vocabulary: freedom, truth, conscience, reason, virtue. // Philosophischer Wortschatz. // Felsefe kelimeleri.',
    r: 'savjest etika slobodna-volja odgovornost dostojanstvo mudrost',
    v: [
      n('sloboda', 'f', 'slobode', 'freedom|liberty // die Freiheit // özgürlük'),
      n('razum', 'm', null, 'reason (faculty) // die Vernunft // akıl'),
      n('vrlina', 'f', 'vrline', 'virtue // die Tugend // erdem'),
      n('pravednost', 'f', null, 'justice|righteousness (as a quality) // die Gerechtigkeit // adalet|hakkaniyet'),
      n('zlo', 'n', null, 'evil // das Böse // kötülük'),
      n('sumnja', 'f', 'sumnje', 'doubt // der Zweifel // şüphe'),
      n('bit', 'f', null, 'essence // das Wesen // öz', { reg: 'formal', n: 'Also suština. // Auch suština. // suština da denir.' }),
      n('smisao', 'm', null, 'meaning|sense // der Sinn // anlam', { n: 'Gen. smisla: smisao života – smisla života. // Gen. smisla. // -in hâli smisla.' }),
      v('moralan', 'adjective', 'moral // moralisch // ahlaki', { f: { f: 'moralna', n: 'moralno' } }),
      n('filozofija', 'f', 'filozofije', 'philosophy // die Philosophie // felsefe'),
    ],
    s: [
      s('Sloboda bez odgovornosti lako postaje samovolja.', 'Freedom without responsibility easily becomes arbitrariness. // Freiheit ohne Verantwortung wird leicht zur Willkür. // Sorumluluksuz özgürlük kolayca keyfiliğe dönüşür.', 'Sloboda'),
      s('Za Sokrata je sumnja bila početak mudrosti, a ne njen kraj.', 'For Socrates, doubt was the beginning of wisdom, not its end. // Für Sokrates war der Zweifel der Anfang der Weisheit, nicht ihr Ende. // Sokrates için şüphe bilgeliğin sonu değil, başlangıcıydı.', 'sumnja'),
    ],
    xa: 'o0 t1 d1',
    x: [
      M('definition_matching', [['razum', 'sposobnost logičkog mišljenja'], ['vrlina', 'trajna dobra osobina karaktera'], ['savjest', 'unutrašnji glas koji procjenjuje šta je dobro'], ['bit', 'ono što nešto čini onim što jeste']], { i: I3.def }),
      C('antonym_selection', 'dobro ↔ ?', ['zlo', 'razum', 'smisao'], 0, { i: I3.ant }),
      C('vocabulary_in_context', 'Pitanje o ___ života staro je koliko i čovječanstvo.', ['smislu', 'smisao', 'smisla'], 0),
      K('word_categorization', [['ethics // Ethik // ahlak felsefesi', ['vrlina', 'pravednost', 'savjest', 'zlo']], ['theory of knowledge // Erkenntnistheorie // bilgi kuramı', ['razum', 'sumnja', 'istina', 'spoznaja']]]),
    ],
  },
  2: {
    i: 'Read an original philosophical essay: What is freedom? // Lies einen eigenen philosophischen Essay: Was ist Freiheit? // Özgün bir felsefe denemesi okuyun: Özgürlük nedir?',
    v: [
      n('samovolja', 'f', null, 'arbitrariness|wilfulness // die Willkür // keyfilik'),
      v('negativna sloboda', 'phrase', 'negative freedom (freedom from) // die negative Freiheit // negatif özgürlük'),
      v('pozitivna sloboda', 'phrase', 'positive freedom (freedom to) // die positive Freiheit // pozitif özgürlük'),
    ],
    rd: rd2('Sloboda od i sloboda za', 'essay',
      'Kada kažemo da smo slobodni, šta zapravo mislimo? Najčešće mislimo da nas niko ne sprečava da radimo ono što želimo. Filozofi takvu slobodu nazivaju negativnom: to je sloboda od prisile, zabrane i tuđe volje.\n\nIpak, takvo shvatanje brzo pokazuje svoje granice. Čovjek kojem niko ništa ne zabranjuje, ali koji nema obrazovanje, zdravlje ili sredstva za život, slobodan je samo na papiru. Zato se govori i o pozitivnoj slobodi – slobodi za: za ostvarenje vlastitih mogućnosti, za učešće u zajednici, za život koji sami oblikujemo.\n\nOve dvije ideje nisu uvijek u skladu. Ukoliko država, u ime pozitivne slobode, previše odlučuje šta je za nas dobro, ona lako ugrožava negativnu slobodu. S druge strane, ukoliko ne učini ništa, sloboda postaje privilegija onih koji već imaju moć i novac.\n\nMožda je sloboda zato manje stanje, a više zadatak. Ona ne postoji sama od sebe; treba je stalno braniti, ali i graditi. A između slobode i samovolje stoji jedna stara, nimalo moderna riječ: odgovornost.',
      [['prisila', 'coercion // der Zwang // zorlama'], ['shvatanje', 'understanding|conception // die Auffassung // anlayış'], ['ostvarenje', 'realisation // die Verwirklichung // gerçekleştirme'], ['učešće', 'participation // die Teilnahme // katılım'], ['ugrožavati', 'to endanger|to threaten // gefährden // tehdit etmek']],
      [
        qi('Koja je teza eseja?', ['sloboda nije samo odsustvo prisile, nego i zadatak koji traži odgovornost', 'država treba odlučivati o svemu', 'sloboda je isto što i samovolja'], 0),
        qs('Kako filozofi nazivaju slobodu od prisile?', ['negativnom slobodom', 'pozitivnom slobodom', 'samovoljom'], 0),
        qm('Zašto je čovjek bez obrazovanja i sredstava „slobodan samo na papiru“?', ['jer nema stvarne mogućnosti da ostvari svoje izbore', 'jer mu država zabranjuje putovanje', 'jer ne zna pisati'], 0),
        qt('Autor tvrdi da su dvije vrste slobode uvijek u skladu.', 1),
        qv('„Sloboda postaje privilegija“ znači da …', ['je imaju samo neki', 'je imaju svi jednako', 'nestaje potpuno'], 0),
      ]),
    x: [
      O('sentence_ordering', 'Order the argument. // Ordne die Argumentation. // Argümanı sıralayın.', 'Uobičajeno shvatanje: sloboda od prisile. || Granice tog shvatanja: sloboda samo na papiru. || Napetost između dvije slobode. || Zaključak: sloboda kao zadatak i odgovornost.'),
      C('main_idea', 'Why does the author call responsibility “nimalo moderna riječ”? // Warum „kein bisschen modernes Wort“? // Neden “hiç de modern olmayan bir sözcük” diyor?', ['ironically – an old idea that is still needed // ironisch – eine alte, aber nötige Idee // ironik olarak – eski ama hâlâ gerekli bir fikir', 'because the word is new // weil das Wort neu ist // sözcük yeni olduğu için', 'because he dislikes it // weil er es nicht mag // sevmediği için'], 0, { i: I3.imp }),
      W('summarization', 'Summarise the essay in 50–70 words using at least three abstract nouns. // Fasse den Essay zusammen (50–70 Wörter), mit drei Abstrakta. // Denemeyi en az üç soyut isimle özetleyin (50–70 kelime).', 50, 70, 'Esej razlikuje negativnu slobodu, odsustvo prisile, i pozitivnu slobodu, mogućnost ostvarenja vlastitog života. Autor pokazuje da između njih postoji napetost: previše državne brige ugrožava slobodu pojedinca, a premalo je pretvara u privilegiju. Zaključuje da je sloboda zadatak koji traži odgovornost, jer bez nje prelazi u samovolju.', ck3('nom', 'len'), { rubric: ['task', 'coherence', 'grammar'] }),
    ],
  },
  3: {
    i: 'Conditional conjunctions: ukoliko, ukoliko ne, osim ako, pod uslovom da, u slučaju da. // Konditionale Konjunktionen. // Koşul bağlaçları.',
    r: 'ukoliko pod-uslovom-da u-slucaju-da',
    v: [
      v('osim ako', 'conjunction', 'unless // es sei denn|außer wenn // -medikçe|… olmadıkça'),
      v('samo ukoliko', 'conjunction', 'only if // nur wenn|nur sofern // ancak … ise'),
    ],
    s: [
      s('Ukoliko ne razumijemo pitanje, ne možemo ni tražiti odgovor.', 'If we don’t understand the question, we can’t even look for an answer. // Sofern wir die Frage nicht verstehen, können wir keine Antwort suchen. // Soruyu anlamazsak cevap da arayamayız.', 'Ukoliko ne'),
      s('Ne možemo govoriti o slobodi, osim ako ne govorimo i o odgovornosti.', 'We cannot talk about freedom unless we also talk about responsibility. // Wir können nicht über Freiheit sprechen, es sei denn, wir sprechen auch über Verantwortung. // Sorumluluktan da söz etmedikçe özgürlükten söz edemeyiz.', 'osim ako'),
    ],
    g: gn('bs-g-complex-subordination', 'Conditional and restrictive conjunctions at C1: ukoliko (formal “if”), ukoliko ne (if not), osim ako (ne) (unless; the ne is often added and does not make it negative twice), samo ukoliko / samo ako (only if), pod uslovom da (on condition that), u slučaju da (in case), ako bi / kad bi (hypothetical). Tense: present for real conditions (Ukoliko dođe …), conditional for hypothetical ones (Ukoliko bi došao …). Several clauses can be nested: Ukoliko prihvatimo da je sloboda zadatak, onda moramo pitati ko je odgovoran ukoliko taj zadatak ne bude ispunjen. // Bedingungs-Konjunktionen: ukoliko (formell „wenn“), ukoliko ne, osim ako (ne) (es sei denn), samo ukoliko, pod uslovom da, u slučaju da. Präsens für reale, Konditional für hypothetische Bedingungen; Verschachtelung möglich. // Koşul bağlaçları: ukoliko (resmî “eğer”), ukoliko ne, osim ako (ne) (-medikçe), samo ukoliko, pod uslovom da, u slučaju da. Gerçek koşulda şimdiki zaman, varsayımsalda şart kipi; iç içe yapılar mümkün.',
      [['Prijedlog će biti usvojen samo ukoliko ga podrži većina.', 'The proposal will be adopted only if the majority supports it. // Der Vorschlag wird nur angenommen, sofern die Mehrheit zustimmt. // Öneri ancak çoğunluk desteklerse kabul edilecek.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Use “osim ako”: “Ako ne pada kiša, idemo u šetnju.” → Idemo u šetnju, … // Mit „osim ako“: // “osim ako” ile:', 'Idemo u šetnju, osim ako ne pada kiša.|Idemo u šetnju, osim ako pada kiša.'),
      Z('multiple_blanks', '___ prihvatimo tvoju tezu, moramo prihvatiti i njene posljedice, ___ ne pokažeš da su premise pogrešne.', ['Ukoliko :: Ukoliko,Iako,Dok', 'osim ako :: osim ako,jer,čim'], 'If we accept your thesis, we must accept its consequences too, unless you show the premises are wrong. // Sofern wir deine These annehmen …, es sei denn … // Tezini kabul edersek sonuçlarını da kabul etmeliyiz, öncüllerin yanlış olduğunu göstermedikçe.'),
      C('correct_sentence_selection', 'Which sentence expresses a hypothetical condition? // Welcher Satz ist hypothetisch? // Hangi cümle varsayımsal koşul bildiriyor?', ['Ukoliko bi svi lagali, riječ „istina“ izgubila bi smisao.', 'Ukoliko svi lažu, riječ gubi smisao.', 'Svi lažu, pa riječ gubi smisao.'], 0),
      C('synonym_selection', 'pod uslovom da = ?', ['samo ako', 'iako', 'jer'], 0, { i: I3.syn }),
    ],
  },
  4: {
    i: 'Listen to an invented philosophy lecture on free will. // Hör eine erfundene Philosophievorlesung über den freien Willen. // Özgür irade üzerine uydurma bir felsefe dersi dinleyin.',
    r: 'misaoni-eksperiment',
    v: [
      n('determinizam', 'm', null, 'determinism // der Determinismus // determinizm|belirlenimcilik'),
      v('na prvi pogled', 'phrase', 'at first sight // auf den ersten Blick // ilk bakışta', { id: 'na-prvi-pogled-c1' }),
    ],
    s: [
      s('Na prvi pogled, determinizam ne ostavlja mjesta za odgovornost.', 'At first sight, determinism leaves no room for responsibility. // Auf den ersten Blick lässt der Determinismus keinen Raum für Verantwortung. // İlk bakışta belirlenimcilik sorumluluğa yer bırakmaz.', 'Na prvi pogled'),
    ],
    xa: 'd0 r0',
    x: [
      C('extended_listening', 'What does the thought experiment with the two doors show, according to the lecturer? // Was zeigt das Gedankenexperiment? // Düşünce deneyi neyi gösteriyor?', ['that we may feel responsible even if we could not have acted otherwise // dass wir uns verantwortlich fühlen, auch wenn wir nicht anders konnten // başka türlü davranamasak bile sorumlu hissedebileceğimizi', 'that doors are dangerous // dass Türen gefährlich sind // kapıların tehlikeli olduğunu', 'that free will is proven // dass der freie Wille bewiesen ist // özgür iradenin kanıtlandığını'], 0, { i: I3.lect, a: 'Ovo je izmišljeno predavanje. Profesorica: Danas razmatramo pitanje slobodne volje. Determinizam tvrdi da je svaki događaj, pa i svaka naša odluka, posljedica prethodnih uzroka. Na prvi pogled, to ne ostavlja mjesta za odgovornost. Ali zamislite ovaj misaoni eksperiment: stojite pred dvoja vrata i birate lijeva. Ne znate da su desna bila zaključana. Da li ste slobodno izabrali? Mnogi će reći da jeste, jer ste htjeli izabrati upravo lijeva. Ukoliko je to tačno, onda odgovornost možda ne zavisi od toga da li smo mogli postupiti drugačije, nego od toga da li smo postupili u skladu sa svojom voljom.' }),
      C('speaker_intention', 'Why does the lecturer use “Ukoliko je to tačno …”? // Warum „Ukoliko je to tačno …“? // Neden “Ukoliko je to tačno …” diyor?', ['to draw a careful, conditional conclusion // um vorsichtig eine bedingte Schlussfolgerung zu ziehen // dikkatli, koşullu bir sonuç çıkarmak için', 'to end the lecture // um die Vorlesung zu beenden // dersi bitirmek için', 'to tell a joke // um einen Witz zu erzählen // şaka yapmak için'], 0, { a: 'Ukoliko je to tačno, onda odgovornost možda ne zavisi od toga da li smo mogli postupiti drugačije.', i: I3.tone }),
      C('listen_select', 'What does determinism claim? // Was behauptet der Determinismus? // Belirlenimcilik ne iddia ediyor?', ['every decision is the consequence of earlier causes // jede Entscheidung ist Folge früherer Ursachen // her karar önceki nedenlerin sonucudur', 'people are always free // Menschen sind immer frei // insanlar her zaman özgürdür', 'nothing has a cause // nichts hat eine Ursache // hiçbir şeyin nedeni yoktur'], 0, { a: 'Determinizam tvrdi da je svaki događaj, pa i svaka naša odluka, posljedica prethodnih uzroka.' }),
    ],
  },
  5: {
    i: 'Abstract nouns: postojanje, smisao, bit, čovječnost – forms and collocations. // Abstrakte Nomen. // Soyut isimler.',
    v: [
      n('postojanje', 'n', null, 'existence // die Existenz|das Dasein // varoluş'),
      n('čovječnost', 'f', null, 'humanity|humaneness // die Menschlichkeit // insanlık|insaniyet'),
      n('patnja', 'f', 'patnje', 'suffering // das Leiden // acı|ıstırap'),
      n('apsurd', 'm', null, 'the absurd|absurdity // das Absurde // absürt|saçmalık'),
    ],
    s: [
      s('Camus je pisao o apsurdu ljudskog postojanja, ali i o pobuni protiv njega.', 'Camus wrote about the absurdity of human existence, but also about revolt against it. // Camus schrieb über das Absurde der menschlichen Existenz, aber auch über die Revolte dagegen. // Camus insan varoluşunun absürtlüğünü ama ona karşı başkaldırıyı da yazdı.', 'postojanja'),
      s('Čovječnost se ne mjeri riječima, nego odnosom prema tuđoj patnji.', 'Humanity is measured not in words but in one’s attitude to the suffering of others. // Menschlichkeit misst sich nicht an Worten, sondern am Umgang mit fremdem Leid. // İnsanlık sözlerle değil, başkasının acısına karşı tutumla ölçülür.', 'Čovječnost'),
    ],
    g: gn('bs-g-abstract-nouns', 'Abstract nouns are formed mainly with -ost/-nost (sloboda → slobodnost is rare; pravedan → pravednost, čovječan → čovječnost), -stvo (čovječanstvo, ropstvo), -nje/-enje (postojanje, mišljenje), -ba (borba), -izam (determinizam) or are old roots (bit, smisao, zlo, sreća). Many -ost nouns are feminine and have no plural. Collocations matter: pitanje smisla, osjećaj odgovornosti, granice slobode, u ime pravde, izraz čovječnosti. Watch the gender of smisao (m., gen. smisla) and bit (f., gen. biti). // Abstrakta: -ost/-nost, -stvo, -nje/-enje, -ba, -izam oder alte Wurzeln (bit, smisao). -ost-Nomen sind feminin, oft ohne Plural. Kollokationen: pitanje smisla, osjećaj odgovornosti. Genus: smisao (m., smisla), bit (f., biti). // Soyut isimler: -ost/-nost, -stvo, -nje/-enje, -ba, -izam ya da eski kökler (bit, smisao). -ost isimleri dişil, çoğu zaman çoğulsuz. Eşdizimler: pitanje smisla, osjećaj odgovornosti. Cins: smisao (e., smisla), bit (d., biti).',
      [['U biti, pitanje slobode je pitanje odgovornosti.', 'In essence, the question of freedom is a question of responsibility. // Im Wesen ist die Frage der Freiheit eine der Verantwortung. // Özünde özgürlük sorusu bir sorumluluk sorusudur.']]),
    xa: 'o0 t1',
    x: [
      Z('affix_exercise', 'pravedan → praved___; čovjek → čovječan___ (all humankind); ljudski → ljud___ (humanness)', ['nost :: nost,stvo,ba', 'stvo :: stvo,nost,ost', 'skost :: skost,stvo,ica'], 'justice; humankind; humanness // Gerechtigkeit; Menschheit; Menschlichkeit // adalet; insanlık (bütün insanlar); insanlık (nitelik)', { i: I3.aff }),
      C('case_selection', 'Razgovarali smo o pitanju ___ (smisao) života.', ['smisla', 'smisao', 'smislu'], 0),
      M('word_matching', [['osjećaj', 'odgovornosti'], ['granice', 'slobode'], ['u ime', 'pravde'], ['izraz', 'čovječnosti']], { i: I3.coll }),
      C('correct_sentence_selection', 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru?', ['U biti, problem je jednostavan.', 'U bitu, problem je jednostavan.', 'U bitom, problem je jednostavan.'], 0),
    ],
  },
  6: {
    i: 'A Socratic dialogue: a student and her grandfather on truth and lies. // Ein sokratischer Dialog über Wahrheit und Lüge. // Doğruluk ve yalan üzerine Sokratik bir diyalog.',
    r: 'istina',
    v: [
      n('laž', 'f', 'laži', 'lie // die Lüge // yalan', { id: 'laz-c1' }),
      v('milosrdna laž', 'phrase', 'white lie (lit. merciful lie) // die Notlüge // beyaz yalan'),
      v('dovesti u pitanje', 'phrase', 'to call into question // in Frage stellen // sorgulamak|şüpheye düşürmek'),
    ],
    d: dl('Može li laž biti dobra? // Kann eine Lüge gut sein? // Yalan iyi olabilir mi?', 'Philosophy student Amra and her grandfather Ibrahim after dinner (invented). // Philosophiestudentin Amra und ihr Großvater (erfunden). // Felsefe öğrencisi Amra ve dedesi Ibrahim (uydurma).', [
      ['Amra', 'Dedo, kod Kanta sam pročitala da nikad ne smijemo lagati, čak ni da spasimo nekoga.', 'Grandpa, I read in Kant that we must never lie, not even to save someone. // Opa, bei Kant habe ich gelesen, dass wir nie lügen dürfen, nicht einmal, um jemanden zu retten. // Dede, Kant’ta birini kurtarmak için bile asla yalan söylememeliyiz diye okudum.'],
      ['Ibrahim', 'A šta ti misliš? Kad sam ja tvojoj nani rekao da mi je ručak bio odličan, a bio je preslan – je li to bilo zlo?', 'And what do you think? When I told your grandmother lunch was excellent and it was too salty – was that evil? // Und was meinst du? Als ich deiner Oma sagte, das Essen sei ausgezeichnet, obwohl es versalzen war – war das böse? // Sen ne düşünüyorsun? Nenene yemeğin harika olduğunu söylediğimde, oysa çok tuzluydu – bu kötülük müydü?'],
      ['Amra', 'To je milosrdna laž. Ali ukoliko je dozvolimo jednom, gdje je granica?', 'That’s a white lie. But if we allow it once, where is the limit? // Das ist eine Notlüge. Aber wenn wir sie einmal erlauben, wo ist die Grenze? // Bu beyaz yalan. Ama bir kez izin verirsek sınır nerede?'],
      ['Ibrahim', 'Možda granica nije u riječi, nego u namjeri. Lagao sam da je ne povrijedim, a ne da bih nešto dobio.', 'Perhaps the limit is not in the word but in the intention. I lied so as not to hurt her, not to gain something. // Vielleicht liegt die Grenze nicht im Wort, sondern in der Absicht. // Belki sınır sözde değil, niyettedir. Onu kırmamak için yalan söyledim, bir şey kazanmak için değil.'],
      ['Amra', 'Ali time dovodiš u pitanje njeno pravo da zna istinu. Možda bi ona htjela znati da je ručak preslan.', 'But that calls into question her right to know the truth. Maybe she’d want to know lunch was too salty. // Aber damit stellst du ihr Recht auf Wahrheit in Frage. // Ama böylece onun gerçeği bilme hakkını sorgulamış oluyorsun.'],
      ['Ibrahim', '(smije se) E, sad si me uhvatila. Sutra ću joj reći. Ali ti joj reci da je ideja bila tvoja.', '(laughs) Now you’ve caught me. Tomorrow I’ll tell her. But you tell her it was your idea. // (lacht) Jetzt hast du mich erwischt. Morgen sage ich es ihr. Aber sag du ihr, dass es deine Idee war. // (güler) İşte şimdi yakaladın beni. Yarın ona söyleyeceğim. Ama fikrin senin olduğunu sen söyle.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Where does the grandfather place the moral limit? // Wo zieht der Großvater die Grenze? // Dede ahlaki sınırı nereye koyuyor?', ['in the intention // in der Absicht // niyette', 'in the number of lies // in der Anzahl // yalanların sayısında', 'nowhere // nirgendwo // hiçbir yerde'], 0),
      C('dialogue_comprehension', 'What is Amra’s counter-argument? // Was ist Amras Gegenargument? // Amra’nın karşı argümanı ne?', ['the other person’s right to know the truth // das Recht der anderen Person auf Wahrheit // karşıdakinin gerçeği bilme hakkı', 'lies are always useful // Lügen sind nützlich // yalan her zaman faydalıdır', 'salt is unhealthy // Salz ist ungesund // tuz sağlıksızdır'], 0),
      C('main_idea', 'What is the tone of the ending? // Welchen Ton hat das Ende? // Sonun tonu nasıl?', ['warm and humorous // warm und humorvoll // sıcak ve esprili', 'angry // wütend // öfkeli', 'tragic // tragisch // trajik'], 0, { i: I3.tone }),
      R('roleplay', 'Continue the Socratic method: your partner says “Uvijek treba govoriti istinu.” Ask three questions that test the claim. // Prüfe die Behauptung mit drei Fragen. // İddiayı üç soruyla sınayın.', [
        ['Partner', 'Uvijek treba govoriti istinu, bez izuzetka.', 'One should always tell the truth, without exception. // Man sollte immer die Wahrheit sagen, ohne Ausnahme. // İstisnasız her zaman doğruyu söylemeli.'],
        ['Ti', '…', true],
        ['Partner', 'Pa… u tom slučaju možda ne bih rekao sve.', 'Well… in that case maybe I wouldn’t say everything. // Na ja … dann würde ich vielleicht nicht alles sagen. // Şey… o durumda belki her şeyi söylemezdim.'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Culture: thinkers from Bosnia and Herzegovina across the centuries. // Kultur: Denker aus BiH. // Kültür: Bosna-Hersekli düşünürler.',
    v: [
      n('mislilac', 'm', 'mislioci', 'thinker // der Denker // düşünür', { n: 'Gen. mislioca. // Gen. mislioca. // -in hâli mislioca.' }),
      n('rasprava', 'f', 'rasprave', 'treatise (scholarly work); also debate // die Abhandlung; auch Debatte // risale|inceleme; tartışma', { id: 'rasprava-treatise' }),
    ],
    c: 'Bosnia and Herzegovina has produced thinkers in several traditions. The Franciscan Juraj Dragišić (Georgius Benignus, 15th–16th c.), born in Srebrenica, was a philosopher and theologian active in Italy. Hasan Kafi Pruščak (1544–1615), born in Prusac, wrote in Arabic on law, theology and politics; his treatise on the order of the world (known as “Usuli-l-hikem fi nizami-l-alem”) discusses justice, consultation and good government as foundations of the state. In the 20th century, philosophy was taught at the University of Sarajevo, and the city became known for debates in journals and at conferences. These figures belong to different religious and linguistic traditions, which is itself typical of the intellectual history of the country. (Facts to be checked by a reviewer.) // BiH hat Denker verschiedener Traditionen hervorgebracht. Der Franziskaner Juraj Dragišić (Georgius Benignus, 15./16. Jh.), geboren in Srebrenica, war Philosoph und Theologe in Italien. Hasan Kafi Pruščak (1544–1615), geboren in Prusac, schrieb auf Arabisch über Recht, Theologie und Politik; seine Abhandlung über die Ordnung der Welt (bekannt als „Usuli-l-hikem fi nizami-l-alem“) behandelt Gerechtigkeit, Beratung und gute Regierung als Grundlagen des Staates. Im 20. Jh. wurde Philosophie an der Universität Sarajevo gelehrt. Diese Denker gehören verschiedenen religiösen und sprachlichen Traditionen an – typisch für die Geistesgeschichte des Landes. (Noch zu prüfen.) // Bosna-Hersek farklı geleneklerden düşünürler yetiştirmiştir. Srebrenica doğumlu Fransisken Juraj Dragišić (Georgius Benignus, 15.–16. yy) İtalya’da çalışmış bir filozof ve ilahiyatçıydı. Prusac doğumlu Hasan Kâfi Pruščak (Akhisari, 1544–1615) hukuk, kelam ve siyaset üzerine Arapça yazdı; dünyanın düzeni üzerine risalesi (“Usûlü’l-hikem fî nizâmi’l-âlem”) adaleti, istişareyi ve iyi yönetimi devletin temelleri olarak ele alır. 20. yüzyılda Saraybosna Üniversitesi’nde felsefe okutuldu. Bu düşünürler farklı dinî ve dilsel geleneklere aittir; bu da ülkenin düşünce tarihine özgüdür. (Bilgiler gözden geçirilmelidir.)',
    s: [
      s('Hasan Kafi Pruščak je u svojoj raspravi pravdu i savjetovanje smatrao temeljima države.', 'In his treatise Hasan Kafi Pruščak regarded justice and consultation as the foundations of the state. // In seiner Abhandlung sah Hasan Kafi Pruščak Gerechtigkeit und Beratung als Grundlagen des Staates. // Hasan Kâfi Pruščak risalesinde adalet ve istişareyi devletin temelleri saydı.', 'raspravi'),
    ],
    xa: 'r0 t0',
    x: [
      C('specific_information', 'In which language did Hasan Kafi Pruščak write, according to the note? // In welcher Sprache schrieb er? // Hangi dilde yazdı?', ['Arabic // Arabisch // Arapça', 'German // Deutsch // Almanca', 'Latin // Latein // Latince'], 0),
      C('true_false', 'According to the note, all these thinkers belong to the same tradition. // Alle gehören zur selben Tradition. // Hepsi aynı geleneğe ait.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
      C('vocabulary_in_context', 'Juraj Dragišić je bio ___ i teolog.', ['filozof', 'guslar', 'kadija'], 0),
    ],
  },
  8: {
    i: 'Write a philosophical essay (300–380 words). // Schreib einen philosophischen Essay (300–380 Wörter). // Felsefi bir deneme yazın (300–380 kelime).',
    v: [
      v('postavlja se pitanje', 'phrase', 'the question arises // es stellt sich die Frage // şu soru ortaya çıkıyor', { reg: 'formal' }),
      v('iz toga slijedi', 'phrase', 'it follows from this // daraus folgt // bundan şu çıkar'),
    ],
    s: [
      s('Iz toga slijedi da sloboda nije samo pravo, nego i obaveza.', 'It follows from this that freedom is not only a right but also an obligation. // Daraus folgt, dass Freiheit nicht nur ein Recht, sondern auch eine Pflicht ist. // Bundan özgürlüğün yalnızca hak değil, aynı zamanda yükümlülük olduğu sonucu çıkar.', 'Iz toga slijedi'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write a philosophical essay (300–380 words) on ONE question: “Može li laž biti moralna?”, “Je li sreća cilj života?” or “Šta dugujemo budućim generacijama?” Define your key abstract notion, build an argument with at least one conditional chain (ukoliko …, onda …; osim ako …), consider an objection, and conclude. Quote real philosophers only in paraphrase and only if you are sure of their view. // Schreib einen philosophischen Essay (300–380 Wörter). Philosophen nur paraphrasieren, wenn du dir sicher bist. // Felsefi bir deneme yazın (300–380 kelime). Filozofları yalnızca emin olduğunuzda başka sözcüklerle aktarın.', 300, 380,
        'Može li laž biti moralna?\n\nNa prvi pogled odgovor je jednostavan: laž je loša, istina je dobra. Ipak, svako od nas je barem jednom rekao da mu se sviđa poklon koji mu se nije svidio. Postavlja se pitanje: jesmo li tada postupili nemoralno?\n\nPod laži ću ovdje podrazumijevati svjesno izgovorenu neistinu s namjerom da drugi povjeruje u nju. Takva definicija odmah pokazuje da laž nije samo problem riječi, nego odnosa: lažući, odlučujem umjesto drugog šta on smije znati.\n\nZato se, kako je poznato, Kant protivio svakoj laži: ukoliko bi svako lagao kad mu odgovara, povjerenje među ljudima bi nestalo, a s njim i smisao obećanja. Iz toga slijedi da laž ne šteti samo jednoj osobi, nego zajednici.\n\nS druge strane, moglo bi se prigovoriti da postoje situacije u kojima istina nanosi nepotrebnu patnju. Ako bolesnoj osobi kažem da izgleda dobro, ne činim to iz koristi, nego iz čovječnosti. Ukoliko je namjera milosrdna, a šteta zanemariva, teško je takvu laž nazvati zlom.\n\nIpak, mislim da i milosrdna laž ima cijenu. Ona pretpostavlja da drugi nije dovoljno jak da podnese istinu. Osim ako za to imamo vrlo dobar razlog, takva pretpostavka može biti i oblik nepoštovanja.\n\nZaključno, laž može biti razumljiva, ponekad čak i oprostiva, ali rijetko je zaista moralna. Možda je bolje pitanje ne „smijem li lagati?“, nego „kako reći istinu, a da ne povrijedim?“. Tu, čini mi se, počinje prava etika.',
        ck3('struct', 'counter', 'nuance', 'Defines the key notion; conditional chain. // Begriff definiert; Bedingungskette. // Temel kavram tanımlandı; koşul zinciri.', 'len'), { rubric: R4 }),
    ],
  },
  9: {
    i: 'Speaking: defend a philosophical thesis in a short debate. // Verteidige eine philosophische These. // Felsefi bir tezi savunun.',
    r: 'pod-pretpostavkom-da',
    v: [
      v('to ne znači da', 'phrase', 'that doesn’t mean that // das heißt nicht, dass // bu … anlamına gelmez'),
    ],
    s: [
      s('Pod pretpostavkom da je sreća cilj, to ne znači da je svaki put do nje opravdan.', 'Assuming happiness is the goal, that doesn’t mean every path to it is justified. // Angenommen, Glück ist das Ziel, heißt das nicht, dass jeder Weg dorthin gerechtfertigt ist. // Mutluluğun amaç olduğunu varsaysak bile, bu ona giden her yolun meşru olduğu anlamına gelmez.', 'Pod pretpostavkom da'),
    ],
    xa: 'r0',
    x: [
      R('free_conversation', 'Debate: “Sreća je najviši cilj života.” Take the opposite position, use one conditional (ukoliko …) and one concession (to ne znači da …). // Debatte: Glück als höchstes Ziel. Gegenposition einnehmen. // Tartışma: “Mutluluk hayatın en yüksek amacıdır.” Karşı görüşü savunun.', [
        ['Moderator', 'Teza glasi: sreća je najviši cilj života. Vi ste protiv. Izvolite.', 'The thesis is: happiness is the highest goal of life. You are against. Please. // These: Glück ist das höchste Ziel. Sie sind dagegen. Bitte. // Tez: mutluluk hayatın en yüksek amacıdır. Siz karşısınız. Buyurun.'],
        ['Ti', '…', true],
        ['Oponent', 'Ali zar svi ne želimo biti sretni?', 'But don’t we all want to be happy? // Aber wollen wir nicht alle glücklich sein? // Ama hepimiz mutlu olmak istemez miyiz?'],
        ['Ti', '…', true],
      ]),
      C('appropriate_response', 'Your opponent: “Ako nema slobodne volje, niko nije odgovoran.” A precise reply? // Präzise Antwort? // Kesin bir cevap?', ['To ne znači da odgovornost nestaje; možda samo trebamo drugačije definisati odgovornost.', 'Imaš pravo, idemo kući.', 'To je glupo.'], 0),
    ],
  },
  10: {
    i: 'Review: philosophical vocabulary, abstract nouns, conditional subordination. // Wiederholung: Philosophie, Abstrakta, Bedingungssätze. // Tekrar: felsefe kelimeleri, soyut isimler, koşul cümleleri.',
    r: '*', xm: 6,
    s: [
      s('Ukoliko sumnja vodi do istine, onda je i ona oblik vrline.', 'If doubt leads to truth, then it too is a form of virtue. // Wenn der Zweifel zur Wahrheit führt, ist auch er eine Form der Tugend. // Şüphe gerçeğe götürüyorsa, o da bir erdem biçimidir.', 'Ukoliko'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Neograničena sloboda bez odgovornosti postaje ___.', ['samovolja', 'čovječnost', 'vrlina'], 0),
      I('sentence_transformation', 'Use “osim ako”: “Ako ne postoji dobar razlog, ne treba lagati.” → Ne treba lagati, … // Mit „osim ako“: // “osim ako” ile:', 'Ne treba lagati, osim ako ne postoji dobar razlog.|Ne treba lagati, osim ako postoji dobar razlog.'),
      C('case_selection', 'To je pitanje ___ (bit) problema.', ['biti', 'bita', 'bitu'], 0),
      I('translate_sentence', 'Translate: “It follows from this that we are responsible.” // Übersetze: „Daraus folgt, dass wir verantwortlich sind.“ // Çevirin: “Bundan sorumlu olduğumuz sonucu çıkar.”', 'Iz toga slijedi da smo odgovorni.'),
      C('antonym_selection', 'postojanje ↔ ?', ['nepostojanje', 'patnja', 'smisao'], 0, { i: I3.ant }),
    ],
  },
};
