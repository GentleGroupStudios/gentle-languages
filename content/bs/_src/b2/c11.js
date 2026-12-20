// B2 c11 Književnost I – Literature I
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Literary terms: narrator, character, plot, theme, motif. // Literarische Begriffe: Erzähler, Figur, Handlung, Thema, Motiv. // Edebiyat terimleri: anlatıcı, karakter, olay örgüsü, tema, motif.',
    r: 'pripovjedac lik radnja pripovijetka roman poglavlje',
    v: [
      n('motiv', 'm', 'motivi', 'motif // das Motiv // motif'),
      n('zaplet', 'm', 'zapleti', 'complication|plot twist // die Verwicklung // düğüm|olay düğümü'),
      n('rasplet', 'm', 'raspleti', 'resolution|denouement // die Auflösung // çözüm (olay örgüsünde)'),
      n('junak', 'm', 'junaci', 'hero|protagonist // der Held|die Hauptfigur // kahraman', { id: 'junak-b2', n: 'Feminine: junakinja. // Weiblich: junakinja. // Dişil: junakinja.' }),
      n('pripovijedanje', 'n', null, 'narration // das Erzählen // anlatım'),
      v('prvo lice', 'phrase', 'first person (narrative) // die Ich-Form // birinci tekil şahıs (anlatım)'),
      n('fabula', 'f', 'fabule', 'story line|fabula // die Fabel|der Handlungsverlauf // öykü|fabl (olayların sırası)'),
      n('ironija', 'f', null, 'irony // die Ironie // ironi'),
      v('unutrašnji monolog', 'phrase', 'interior monologue // der innere Monolog // iç monolog'),
      v('sporedni', 'adjective', 'minor|secondary // Neben-|nebensächlich // yan|ikincil', { f: { f: 'sporedna', n: 'sporedno' } }),
    ],
    s: [
      s('Roman je pisan u prvom licu, pa sve vidimo očima glavnog junaka.', 'The novel is written in the first person, so we see everything through the main character’s eyes. // Der Roman ist in der Ich-Form geschrieben, also sehen wir alles mit den Augen der Hauptfigur. // Roman birinci tekil şahısla yazılmış, bu yüzden her şeyi ana kahramanın gözünden görüyoruz.', 'prvom licu'),
      s('Zaplet počinje kad sporedni lik otkrije pismo, a rasplet dolazi tek u posljednjem poglavlju.', 'The complication begins when a minor character discovers a letter, and the resolution comes only in the last chapter. // Die Verwicklung beginnt, als eine Nebenfigur einen Brief entdeckt; die Auflösung kommt erst im letzten Kapitel. // Düğüm bir yan karakterin bir mektup bulmasıyla başlıyor, çözüm ise ancak son bölümde geliyor.', 'Zaplet'),
      s('Motiv rijeke se u pripovijetki ponavlja kao simbol vremena koje prolazi.', 'The motif of the river recurs in the story as a symbol of passing time. // Das Motiv des Flusses wiederholt sich in der Erzählung als Symbol der vergehenden Zeit. // Nehir motifi öyküde geçen zamanın simgesi olarak tekrar ediyor.', 'Motiv'),
    ],
    xa: 'o0 t1 d0',
    x: [
      M('definition_matching', [['zaplet', 'trenutak kad nastaje problem ili sukob'], ['rasplet', 'kraj u kojem se sukob rješava'], ['motiv', 'slika ili ideja koja se ponavlja u djelu'], ['unutrašnji monolog', 'misli lika prenesene kao da ih čujemo']], { i: I2.def }),
      K('word_categorization', [['parts of the plot // Teile der Handlung // olay örgüsünün bölümleri', ['zaplet', 'rasplet', 'fabula']], ['ways of narrating // Erzählweisen // anlatım biçimleri', ['prvo lice', 'unutrašnji monolog', 'ironija']]]),
      C('vocabulary_in_context', 'On nije glavni junak, nego ___ lik koji se pojavljuje samo dvaput.', ['sporedni', 'unutrašnji', 'prvi'], 0),
      C('antonym_selection', 'glavni lik ↔ ?', ['sporedni lik', 'junak', 'pripovjedač'], 0, { i: I2.ant }),
    ],
  },
  2: {
    i: 'Read an original short story about an old watchmaker. The story is invented. // Lies eine Originalkurzgeschichte über einen alten Uhrmacher. Die Geschichte ist erfunden. // Yaşlı bir saatçi hakkında özgün bir kısa öykü okuyun. Öykü uydurmadır.',
    r: 'carsija sat ducan',
    v: [
      n('sajdžija', 'm', 'sajdžije', 'watchmaker (traditional) // der Uhrmacher (traditionell) // saatçi', { n: 'From Turkish saatçi; also urar. // Aus dem Türkischen saatçi; auch urar. // Türkçe saatçi’den; urar da denir.' }),
      n('kazaljka', 'f', 'kazaljke', 'clock hand // der Zeiger // akrep|yelkovan (saat ibresi)'),
      vb('popravljati', 'popravljam,popravljaju,popravljao', 'to repair (repeatedly) // reparieren (wiederholt) // tamir etmek (sürekli)', { id: 'popravljati-b2' }),
      n('šegrt', 'm', 'šegrti', 'apprentice // der Lehrling // çırak'),
      v('ćutke', 'adverb', 'silently|without a word // schweigend // sessizce|tek kelime etmeden'),
    ],
    rd: rd2('Sajdžija iz Kazandžiluka', 'story',
      'Ovo je izmišljen primjer.\n\nU dnu čaršije, između dva dućana koji su odavno prodavali samo suvenire, radio je stari sajdžija Hamid. Niko nije znao koliko mu je godina. Govorilo se da je kao šegrt počeo još prije rata, ali kojeg rata – to niko nije pitao.\n\nSvakog jutra otvarao bi dućan u sedam, kuhao kafu i ćutke slagao satove po stolu. Neki su stajali, neki kucali, a neki su, kako je govorio, „samo čekali svog čovjeka“. Kad bi neko donio sat na popravak, Hamid ga ne bi odmah otvorio. Prvo bi ga dugo slušao, prislonjenog uz uho, kao da sluša nečije srce.\n\nJednog dana uđe u dućan mladić s kutijom u rukama. U kutiji bijaše džepni sat, star, bez jedne kazaljke.\n– Djedov je – reče mladić. – Kažu da ne vrijedi popravljati.\nHamid uze sat, okrenu ga, pa ga prisloni uz uho. Dugo je šutio.\n– Vrijedi – reče napokon. – Ali ne zbog sata.\n\nMladić je dolazio svake sedmice. Sat je bio popravljen za mjesec dana, ali on je nastavio dolaziti. Sjedio bi u uglu, gledao kako Hamid radi i pitao. Na kraju godine u dućanu su bila dva sajdžije.\n\nKad su mnogo kasnije pitali Hamida zašto mu je trebalo toliko da popravi jedan obični sat, on se samo nasmijao:\n– Nisam ja popravljao sat. Ja sam tražio šegrta.',
      [['prisloniti', 'to hold against|to lean against // anlehnen|halten an // dayamak'], ['kucati', 'to tick|to knock // ticken|klopfen // tıklamak (saat)'], ['džepni sat', 'pocket watch // die Taschenuhr // cep saati'], ['napokon', 'at last // endlich // nihayet'], ['vrijediti', 'to be worth // sich lohnen|wert sein // değmek']],
      [
        qi('O čemu govori pripovijetka?', ['o starom majstoru koji je kroz popravak sata pronašao nasljednika', 'o krađi skupocjenog sata', 'o zatvaranju čaršije'], 0),
        qs('Šta je Hamid prvo radio sa satom koji bi mu donijeli?', ['slušao ga je prislonjenog uz uho', 'odmah ga je otvarao', 'slao ga je u drugi grad'], 0),
        qm('Zašto je mladić nastavio dolaziti i kad je sat bio popravljen?', ['Zanimao ga je zanat i učio je od Hamida.', 'Morao je platiti dug.', 'Čekao je drugi sat.'], 0),
        qt('Sat je bio popravljen za jedan dan.', 1),
        qv('Šta u tekstu znači „čekali svog čovjeka“?', ['čekali su nekoga ko će ih znati popraviti ili cijeniti', 'čekali su da ih neko ukrade', 'čekali su na red u banci'], 0),
      ]),
    x: [
      C('main_idea', 'What is the point of Hamid’s last sentence? // Was ist der Sinn von Hamids letztem Satz? // Hamid’in son cümlesinin anlamı ne?', ['the repair was a pretext to pass on his craft // die Reparatur war ein Vorwand, sein Handwerk weiterzugeben // tamir, zanaatını aktarmak için bir bahaneydi', 'he could not repair the watch // er konnte die Uhr nicht reparieren // saati tamir edemedi', 'he wanted more money // er wollte mehr Geld // daha fazla para istedi'], 0),
      O('sentence_ordering', 'Put the events in order (fabula). // Ordne die Ereignisse (Fabel). // Olayları sıraya koyun (fabula).', 'Mladić donosi djedov sat bez kazaljke. || Hamid kaže da popravak vrijedi. || Mladić dolazi svake sedmice i uči. || U dućanu na kraju rade dva sajdžije.'),
      C('contextual_vocabulary', '„Ćutke slagao satove“ – kako je slagao satove?', ['bez riječi', 'vrlo brzo', 'uz muziku'], 0),
    ],
  },
  3: {
    i: 'The aorist in narration: ustade i reče, uđe, uze. // Der Aorist im Erzählen. // Anlatımda aorist.',
    r: 'reci otici',
    v: [
      v('ustade', 'verb', 'he/she stood up (aorist of ustati) // er/sie stand auf (Aorist) // ayağa kalktı (aorist)', { f: { '1sg': 'ustadoh', '3pl': 'ustadoše' } }),
      v('uđe', 'verb', 'he/she came in (aorist of ući) // er/sie trat ein (Aorist) // içeri girdi (aorist)', { f: { '1sg': 'uđoh', '3pl': 'uđoše' } }),
      v('osvrnuti se', 'verb', 'to look back|to glance round // sich umsehen|sich umdrehen // dönüp bakmak', { f: { '3sg-aorist': 'osvrnu se' } }),
      vb('zastati', 'zastanem,zastanu,zastao', 'to pause|to stop for a moment // innehalten // bir an durmak', { f: { 'aorist-3sg': 'zasta' } }),
    ],
    s: [
      s('Ustade, osvrnu se još jednom i izađe bez riječi.', 'He stood up, looked round once more and went out without a word. // Er stand auf, sah sich noch einmal um und ging wortlos hinaus. // Ayağa kalktı, bir kez daha dönüp baktı ve tek kelime etmeden çıktı.', 'Ustade', { reg: 'literary' }),
      s('Na vratima zasta, kao da je nešto zaboravila, pa ipak ode.', 'At the door she paused, as if she had forgotten something, but went anyway. // An der Tür hielt sie inne, als hätte sie etwas vergessen, und ging dann doch. // Kapıda bir an durdu, bir şey unutmuş gibi, ama yine de gitti.', 'zasta', { reg: 'literary' }),
      s('Uđe stranac, sjede za sto i naruči čaj.', 'A stranger came in, sat down at the table and ordered tea. // Ein Fremder trat ein, setzte sich an den Tisch und bestellte Tee. // Bir yabancı girdi, masaya oturdu ve çay ısmarladı.', 'Uđe', { reg: 'literary' }),
    ],
    g: gn('bs-g-aorist', 'In narrative prose the aorist moves the story forward: short, completed actions one after another (Ustade, osvrnu se i izađe). The perfect (je ustao) sounds more neutral and distant; writers often mix both, using the aorist for dramatic moments. Frequent forms: reče, uze, ode, dođe, uđe, izađe, sjede, ustade, pogleda, zasta. // In der Erzählprosa treibt der Aorist die Handlung voran: kurze, abgeschlossene Handlungen nacheinander. Das Perfekt klingt neutraler; Autoren mischen beides. // Anlatı düzyazısında aorist öyküyü ileri taşır: art arda kısa, bitmiş eylemler. Perfekat daha nötr; yazarlar ikisini karıştırır.',
      [['Uze pismo, pročita ga i baci u vatru.', 'He took the letter, read it and threw it into the fire. // Er nahm den Brief, las ihn und warf ihn ins Feuer. // Mektubu aldı, okudu ve ateşe attı.']]),
    xa: 'o0 t1',
    x: [
      M('word_matching', [['ustade', 'ustao je'], ['uđe', 'ušao je'], ['zasta', 'zastao je'], ['sjede', 'sjeo je']], { i: 'Match aorist and perfect. // Aorist und Perfekt zuordnen. // Aorist ve perfekatı eşleştirin.' }),
      I('sentence_transformation', 'Perfect → aorist: “Uzeo je kaput i izašao je.” → // Perfekt → Aorist: // Perfekat → aorist:', 'Uze kaput i izađe.'),
      Z('verb_conjugation', 'Mladić ___ (ući, aorist 3sg) u dućan i ___ (pozdraviti, aorist 3sg) majstora.', ['uđe', 'pozdravi'], 'The young man came into the shop and greeted the master. // Der junge Mann trat in den Laden und grüßte den Meister. // Delikanlı dükkâna girdi ve ustayı selamladı.'),
      C('tense_selection', 'Which version sounds most like literary narration? // Welche Version klingt am literarischsten? // Hangisi en çok edebi anlatıma benziyor?', ['Ustade, pogleda kroz prozor i reče: „Pada snijeg.“', 'Ustao sam i pogledao sam kroz prozor.', 'Ustajem i gledam kroz prozor.'], 0),
    ],
  },
  4: {
    i: 'Recognising the imperfect: bijaše, govoraše, stajaše. // Das Imperfekt erkennen. // İmperfekti tanımak.',
    v: [
      v('bijaše', 'verb', 'was (imperfect of biti, literary) // war (Imperfekt, literarisch) // idi (imperfekt, edebi)', { reg: 'literary', f: { '3pl': 'bijahu' } }),
      v('govoraše', 'verb', 'he/she was saying|used to say (imperfect) // er/sie sagte (Imperfekt) // diyordu|derdi (imperfekt)', { reg: 'literary' }),
      v('stajaše', 'verb', 'he/she/it was standing (imperfect) // stand (Imperfekt) // duruyordu (imperfekt)', { reg: 'literary' }),
      n('arhaizam', 'm', 'arhaizmi', 'archaism // der Archaismus // arkaizm|eski söz'),
    ],
    s: [
      s('Bijaše jednom jedan car koji nije volio pjesme.', 'There was once a king who did not like songs. // Es war einmal ein König, der keine Lieder mochte. // Bir zamanlar şarkı sevmeyen bir padişah varmış.', 'Bijaše', { reg: 'literary' }),
      s('Na brdu stajaše stara kula, a niko ne znaše ko ju je sagradio.', 'On the hill stood an old tower, and nobody knew who had built it. // Auf dem Hügel stand ein alter Turm, und niemand wusste, wer ihn gebaut hatte. // Tepede eski bir kule duruyordu ve onu kimin yaptığını kimse bilmiyordu.', 'stajaše', { reg: 'literary' }),
    ],
    g: gn('bs-g-imperfect-recognition', 'The imperfect (imperfective verbs) describes past states and ongoing or repeated actions; today it appears almost only in literature, folk tales and old songs. You only need to recognise it: 3sg ends in -aše/-ijaše/-jaše (bijaše, govoraše, stajaše, nošaše), 3pl in -ahu/-ijahu (bijahu, govorahu). Translate it with the imperfect perfect: bijaše = bio je, govoraše = govorio je. // Das Imperfekt beschreibt vergangene Zustände und andauernde/wiederholte Handlungen; heute fast nur in Literatur, Märchen, alten Liedern. Nur erkennen: 3sg -aše, 3pl -ahu. Übersetzen mit dem Perfekt. // İmperfekt geçmişteki durumları ve süren/tekrarlanan eylemleri anlatır; bugün neredeyse yalnızca edebiyatta, masallarda, eski şarkılarda. Sadece tanıyın: 3. tekil -aše, 3. çoğul -ahu. Perfekat ile çevirin.',
      [['Starac govoraše polako, a djeca slušahu bez daha.', 'The old man spoke slowly, and the children listened breathlessly. // Der Alte sprach langsam, und die Kinder hörten atemlos zu. // Yaşlı adam yavaşça konuşuyordu, çocuklar da nefeslerini tutarak dinliyordu.']]),
    xa: 'o0',
    x: [
      M('word_matching', [['bijaše', 'bio je'], ['govoraše', 'govorio je'], ['stajaše', 'stajao je'], ['bijahu', 'bili su']], { i: 'Match imperfect and perfect. // Imperfekt und Perfekt zuordnen. // İmperfekt ve perfekatı eşleştirin.' }),
      C('correct_sentence_selection', 'Which sentence contains an imperfect? // Welcher Satz enthält ein Imperfekt? // Hangi cümlede imperfekt var?', ['Pred kućom stajaše stara lipa.', 'Pred kućom stade stara žena.', 'Pred kućom stoji stara lipa.'], 0),
      I('grammar_correction', 'Correct the imperfect form: “Starac govorahu polako.” // Korrigiere die Imperfektform: // İmperfekt biçimini düzeltin:', 'Starac govoraše polako.'),
      I('sentence_transformation', 'Modern Bosnian: “Bijaše hladna zima.” → // Modernes Bosnisch: // Günümüz Boşnakçası:', 'Bila je hladna zima.'),
    ],
  },
  5: {
    i: 'Listen to an extract from a radio drama. The play is invented. // Hör einen Auszug aus einem Hörspiel. Das Stück ist erfunden. // Bir radyo tiyatrosundan bir bölüm dinleyin. Oyun uydurmadır.',
    r: 'glumac',
    v: [
      n('radio-drama', 'f', 'radio-drame', 'radio play // das Hörspiel // radyo tiyatrosu'),
      n('napetost', 'f', null, 'suspense|tension // die Spannung // gerilim'),
      v('iza scene', 'phrase', 'offstage|behind the scenes // hinter der Bühne // sahne arkasında'),
    ],
    s: [
      s('U radio-drami napetost se gradi samo glasom, zvukovima i tišinom.', 'In a radio play suspense is built only with voices, sounds and silence. // Im Hörspiel entsteht Spannung nur durch Stimmen, Geräusche und Stille. // Radyo tiyatrosunda gerilim yalnızca seslerle, efektlerle ve sessizlikle kurulur.', 'napetost'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What happens in the extract? // Was passiert im Auszug? // Bölümde ne oluyor?', ['someone knocks at night and the woman recognises her brother’s voice // nachts klopft jemand, die Frau erkennt die Stimme ihres Bruders // gece biri kapıyı çalıyor ve kadın kardeşinin sesini tanıyor', 'a thief breaks into the house // ein Dieb bricht ein // eve hırsız giriyor', 'a doctor visits a patient // ein Arzt besucht einen Patienten // bir doktor hastayı ziyaret ediyor'], 0, { i: LISTEN, a: 'Ovo je izmišljena radio-drama. (Zvuk kiše. Kucanje na vratima.) Naratorica: Te noći kiša ne prestajaše. Safija sjedaše uz peć i šivaše, kad neko pokuca. Safija: Ko je? Ko kuca u ovo doba? Glas iza vrata: Otvori, sestro. Ja sam. Naratorica: Safija zasta. Taj glas nije čula dvadeset godina. Ustade, priđe vratima, ali ih ne otvori. Safija: Ako si ti, reci mi ono što samo ti znaš.' }),
      C('speaker_intention', 'Why does Safija not open the door immediately? // Warum öffnet Safija nicht sofort? // Safija neden kapıyı hemen açmıyor?', ['she wants proof that it really is her brother // sie will Beweise, dass es wirklich ihr Bruder ist // gerçekten kardeşi olduğuna dair kanıt istiyor', 'she is asleep // sie schläft // uyuyor', 'the door is locked from outside // die Tür ist von außen verschlossen // kapı dışarıdan kilitli'], 0, { a: 'Ako si ti, reci mi ono što samo ti znaš.' }),
      C('listen_select', 'Which form did you hear? // Welche Form hast du gehört? // Hangi biçimi duydunuz?', ['šivaše', 'šivala je', 'šije'], 0, { a: 'Safija sjedaše uz peć i šivaše.' }),
      C('identify_spoken_word', I2.spot, ['napetost', 'naprotiv', 'napokon'], 0, { a: 'napetost' }),
    ],
  },
  6: {
    i: 'Culture: Meša Selimović and “Derviš i smrt”. // Kultur: Meša Selimović und „Der Derwisch und der Tod“. // Kültür: Meša Selimović ve “Derviş ve Ölüm”.',
    r: 'dervis tekija savjest knjizevnik djelo',
    v: [
      n('šejh', 'm', 'šejhovi', 'sheikh (head of a dervish lodge) // der Scheich (Leiter eines Derwischklosters) // şeyh', { id: 'sejh-b2' }),
      n('vlast', 'f', 'vlasti', 'power|authorities // die Macht|die Behörden // iktidar|yetkililer', { id: 'vlast-b2' }),
      n('pobuna', 'f', 'pobune', 'revolt|rebellion // die Auflehnung|die Rebellion // isyan|başkaldırı'),
      v('egzistencijalni', 'adjective', 'existential // existenziell // varoluşsal', { f: { f: 'egzistencijalna', n: 'egzistencijalno' } }),
    ],
    c: 'Meša (Mehmed) Selimović was born in Tuzla in 1910 and died in 1982. His best-known novel, “Derviš i smrt” (The Dervish and Death), was published in 1966. It is narrated in the first person by Ahmed Nurudin, the sheikh of a dervish lodge (tekija) in an Ottoman-era Bosnian town. When his brother is arrested and killed by the authorities, Nurudin is torn between obedience, faith, fear and revolt; the novel becomes a long interior monologue about power, guilt, conscience and human fear. It is often read as a philosophical, existential novel and is considered one of the most important works of South Slavic literature of the 20th century; it has been translated into many languages. Another well-known Selimović novel is “Tvrđava” (The Fortress, 1970). (Facts to be checked by a reviewer.) // Meša (Mehmed) Selimović wurde 1910 in Tuzla geboren und starb 1982. Sein bekanntester Roman „Derviš i smrt“ (Der Derwisch und der Tod) erschien 1966. Ich-Erzähler ist Ahmed Nurudin, Scheich eines Derwischklosters in einer bosnischen Kleinstadt der osmanischen Zeit. Als sein Bruder von den Behörden verhaftet und getötet wird, schwankt Nurudin zwischen Gehorsam, Glauben, Angst und Auflehnung; der Roman wird zu einem langen inneren Monolog über Macht, Schuld, Gewissen und Angst. Er gilt als philosophischer, existenzieller Roman und als eines der wichtigsten Werke der südslawischen Literatur des 20. Jahrhunderts. Ein weiterer bekannter Roman ist „Tvrđava“ (Die Festung, 1970). (Noch zu prüfen.) // Meša (Mehmed) Selimović 1910’da Tuzla’da doğdu, 1982’de öldü. En tanınmış romanı “Derviš i smrt” (Derviş ve Ölüm) 1966’da yayımlandı. Anlatıcı, Osmanlı döneminde bir Bosna kasabasındaki tekkenin şeyhi Ahmed Nurudin’dir. Kardeşi yetkililer tarafından tutuklanıp öldürülünce Nurudin itaat, inanç, korku ve isyan arasında bölünür; roman iktidar, suçluluk, vicdan ve insan korkusu üzerine uzun bir iç monoloğa dönüşür. Felsefi, varoluşçu bir roman olarak okunur ve 20. yüzyıl Güney Slav edebiyatının en önemli eserlerinden sayılır. Selimović’in bir başka tanınmış romanı “Tvrđava”dır (Kale, 1970). (Bilgiler gözden geçirilmelidir.)',
    s: [
      s('Glavni junak romana je šejh jedne tekije čiji je brat uhapšen.', 'The main character of the novel is the sheikh of a dervish lodge whose brother has been arrested. // Die Hauptfigur des Romans ist der Scheich eines Derwischklosters, dessen Bruder verhaftet wurde. // Romanın ana kahramanı, kardeşi tutuklanan bir tekkenin şeyhidir.', 'šejh'),
      s('Roman postavlja egzistencijalna pitanja o vlasti, strahu i savjesti.', 'The novel raises existential questions about power, fear and conscience. // Der Roman stellt existenzielle Fragen über Macht, Angst und Gewissen. // Roman iktidar, korku ve vicdan üzerine varoluşsal sorular soruyor.', 'egzistencijalna'),
    ],
    xa: 'r0 t1',
    x: [
      C('short_reading', 'Ko pripovijeda roman „Derviš i smrt“?', ['sam glavni junak, u prvom licu', 'sveznajući pripovjedač u trećem licu', 'brat glavnog junaka'], 0, { p: '„Derviš i smrt“ ispričan je u prvom licu. Pripovjedač je Ahmed Nurudin, šejh tekije, a roman je velikim dijelom njegov unutrašnji monolog.' }),
      C('true_false', 'The novel was published in 1966. // Der Roman erschien 1966. // Roman 1966’da yayımlandı.', ['true // richtig // doğru', 'false // falsch // yanlış'], 0),
      C('specific_information', 'Where was Meša Selimović born? // Wo wurde Meša Selimović geboren? // Meša Selimović nerede doğdu?', ['Tuzla', 'Mostar', 'Travnik'], 0),
      C('synonym_selection', 'pobuna = ?', ['otpor', 'poslušnost', 'molitva'], 0, { i: I2.syn }),
    ],
  },
  7: {
    i: 'A book club discusses a novel. The club and the novel are invented. // Ein Lesekreis bespricht einen Roman. Club und Roman sind erfunden. // Bir kitap kulübü bir romanı tartışıyor. Kulüp ve roman uydurmadır.',
    r: 'uvjerljiv',
    v: [
      n('čitalački klub', 'm', 'čitalački klubovi', 'book club|reading group // der Lesekreis // kitap kulübü'),
      v('razvučen', 'adjective', 'drawn-out|long-winded // langatmig // uzatılmış|sündürülmüş', { f: { f: 'razvučena', n: 'razvučeno' } }),
      vb('poistovjetiti se', 'poistovjetim,poistovjete,poistovjetio', 'to identify (with) // sich identifizieren (mit) // özdeşleşmek'),
      v('otvoren kraj', 'phrase', 'open ending // das offene Ende // açık uç|açık son'),
    ],
    d: dl('Čitalački klub u biblioteci // Lesekreis in der Bibliothek // Kütüphanede kitap kulübü', 'Members of an (invented) book club discuss an (invented) novel, “Kuća na obali”. // Mitglieder eines (erfundenen) Lesekreises besprechen den (erfundenen) Roman „Kuća na obali“. // (Uydurma) bir kitap kulübünün üyeleri (uydurma) “Kuća na obali” romanını tartışıyor.', [
      ['Merima', 'Dobro, da počnemo. Kako vam se svidio kraj? Meni je otvoren kraj bio pravo iznenađenje.', 'Right, let’s start. How did you like the ending? For me the open ending was a real surprise. // Gut, fangen wir an. Wie fandet ihr das Ende? Für mich war das offene Ende eine echte Überraschung. // Tamam, başlayalım. Sonu nasıl buldunuz? Benim için açık son gerçek bir sürprizdi.'],
      ['Davor', 'Meni nije. Imao sam osjećaj da autorica nije znala kako da završi, pa je jednostavno stala.', 'Not for me. I had the feeling the author didn’t know how to end it, so she simply stopped. // Für mich nicht. Ich hatte das Gefühl, die Autorin wusste nicht, wie sie enden sollte, und hat einfach aufgehört. // Benim için değil. Yazarın nasıl bitireceğini bilmediği, o yüzden öylece durduğu hissine kapıldım.'],
      ['Selma', 'Ja se ne bih složila. Cijeli roman je o tome da se neke stvari ne mogu riješiti. Zatvoren kraj ne bi bio uvjerljiv.', 'I wouldn’t agree. The whole novel is about the fact that some things can’t be resolved. A closed ending wouldn’t be convincing. // Da würde ich nicht zustimmen. Der ganze Roman handelt davon, dass sich manche Dinge nicht lösen lassen. Ein geschlossenes Ende wäre nicht glaubwürdig. // Katılmıyorum. Bütün roman bazı şeylerin çözülemeyeceği hakkında. Kapalı bir son inandırıcı olmazdı.'],
      ['Davor', 'Možda. Ali priznajte da je srednji dio razvučen. Pedeset stranica opisa mora!', 'Maybe. But admit that the middle part is long-winded. Fifty pages describing the sea! // Mag sein. Aber gebt zu, dass der Mittelteil langatmig ist. Fünfzig Seiten Meeresbeschreibung! // Olabilir. Ama ortası uzatılmış, kabul edin. Elli sayfa deniz tasviri!'],
      ['Merima', 'Tu se slažem s Davorom. Ali s glavnom junakinjom sam se potpuno poistovjetila – njena dilema mi je bila jako bliska.', 'There I agree with Davor. But I completely identified with the heroine – her dilemma felt very close to me. // Da stimme ich Davor zu. Aber mit der Heldin habe ich mich völlig identifiziert – ihr Dilemma war mir sehr nah. // Orada Davor’a katılıyorum. Ama kadın kahramanla tamamen özdeşleştim – ikilemi bana çok yakın geldi.'],
      ['Selma', 'Eto, vidite – jedna knjiga, tri čitanja. Zato i postoji čitalački klub.', 'There you are – one book, three readings. That’s why book clubs exist. // Da seht ihr’s – ein Buch, drei Lesarten. Genau deshalb gibt es Lesekreise. // İşte – bir kitap, üç okuma. Kitap kulübü de zaten bunun için var.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What does Davor criticise? // Was kritisiert Davor? // Davor neyi eleştiriyor?', ['the ending and the long middle part // das Ende und den langen Mittelteil // sonu ve uzun orta bölümü', 'the characters’ names // die Namen der Figuren // karakterlerin adlarını', 'the translation // die Übersetzung // çeviriyi'], 0),
      C('speaker_intention', 'What is Selma doing in her last line? // Was macht Selma in ihrem letzten Satz? // Selma son cümlesinde ne yapıyor?', ['summing up and accepting different views // zusammenfassen und verschiedene Meinungen anerkennen // özetliyor ve farklı görüşleri kabul ediyor', 'ending the club // den Club auflösen // kulübü kapatıyor', 'criticising Merima // Merima kritisieren // Merima’yı eleştiriyor'], 0),
      C('appropriate_response', 'You disagree politely with an opinion about a book. // Du widersprichst höflich. // Bir kitap hakkındaki görüşe kibarca karşı çıkıyorsunuz.', ['Razumijem tvoj argument, ali ja sam kraj doživjela drugačije.', 'To je glupost.', 'Šuti, nisi ni pročitao.'], 0),
      R('guided_conversation', 'Take part in the book club: give your opinion on the ending of a book you know. // Nimm am Lesekreis teil. // Kitap kulübüne katılın.', [
        ['Merima', 'A ti? Kako ti se svidio kraj knjige koju si zadnju pročitao?', 'And you? How did you like the ending of the last book you read? // Und du? Wie fandest du das Ende des letzten Buches? // Ya sen? Son okuduğun kitabın sonunu nasıl buldun?'],
        ['Ti', '…', true],
        ['Davor', 'Zanimljivo. A s kojim likom si se najviše poistovjetio?', 'Interesting. And which character did you identify with most? // Interessant. Mit welcher Figur hast du dich am meisten identifiziert? // İlginç. En çok hangi karakterle özdeşleştin?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  8: {
    i: 'Write a character analysis. // Schreib eine Figurenanalyse. // Bir karakter çözümlemesi yazın.',
    r: 'osobina',
    v: [
      n('karakterizacija', 'f', null, 'characterisation // die Charakterisierung // karakterizasyon|karakter çizimi'),
      vb('razvijati se', 'razvijam,razvijaju,razvijao', 'to develop|to evolve // sich entwickeln // gelişmek'),
      n('unutrašnji sukob', 'm', null, 'inner conflict // der innere Konflikt // iç çatışma'),
    ],
    s: [
      s('Lik se kroz roman razvija: od poslušnog čovjeka postaje neko ko se buni.', 'The character develops through the novel: from an obedient man he becomes someone who rebels. // Die Figur entwickelt sich im Roman: vom gehorsamen Mann zu jemandem, der sich auflehnt. // Karakter roman boyunca gelişiyor: itaatkâr bir adamdan başkaldıran birine dönüşüyor.', 'razvija'),
      s('Najvažnija osobina junakinje je upornost, ali ona je i njen unutrašnji sukob.', 'The heroine’s most important trait is persistence, but it is also her inner conflict. // Die wichtigste Eigenschaft der Heldin ist Beharrlichkeit, doch sie ist auch ihr innerer Konflikt. // Kadın kahramanın en önemli özelliği azim, ama bu aynı zamanda iç çatışması.', 'osobina'),
    ],
    xa: 't0 o0',
    x: [
      W('essay', 'Write a character analysis (180–220 words) of a character from a book you know (or of Hamid from the story in this chapter): who he/she is, traits with examples from the text, how he/she develops, inner conflict, what the character means for the whole work. // Schreib eine Figurenanalyse (180–220 Wörter). // Bir karakter çözümlemesi yazın (180–220 kelime).', 180, 220,
        'Sajdžija Hamid iz pripovijetke „Sajdžija iz Kazandžiluka“ (izmišljen tekst)\n\nHamid je stari majstor koji radi u malom dućanu u dnu čaršije. Iako je on glavni lik, o njemu saznajemo vrlo malo: ne znamo ni koliko mu je godina, ni ima li porodicu. Pripovjedač ga ne opisuje direktno, nego kroz ono što radi.\n\nNjegova najvažnija osobina je strpljenje. To vidimo već na početku: svaki sat prvo dugo sluša, „kao da sluša nečije srce“. Druga osobina je mudrost koja se ne pokazuje riječima – Hamid malo govori, a kad govori, rečenice su kratke i važne.\n\nNa prvi pogled lik se ne razvija, ali na kraju shvatamo da je cijelo vrijeme imao plan. Njegov skriveni unutrašnji sukob je strah da će zanat umrijeti s njim. Popravak sata postaje izgovor da mladić ostane i uči.\n\nZa cijelo djelo Hamid je važan jer predstavlja motiv prenošenja znanja s generacije na generaciju. Posljednja rečenica, puna blage ironije, otkriva smisao cijele priče: on nije popravljao sat, nego tražio šegrta.',
        ck2('struct', 'ex', 'Traits are supported with examples or quotations from the text. // Eigenschaften sind mit Beispielen belegt. // Özellikler metinden örneklerle desteklendi.', 'len'), { rubric: ['task', 'structure', 'coherence', 'vocabulary', 'grammar'] }),
      I('complete_sentence', 'Karakterizacija lika u ovoj pripovijetki je ___: pripovjedač ne kaže kakav je lik, nego to pokazuje kroz postupke.', 'indirektna|posredna', { i: 'Complete with one adjective (direct or indirect?). // Ergänze mit einem Adjektiv. // Bir sıfatla tamamlayın.' }),
    ],
  },
  9: {
    i: 'Retell a chapter or a story orally. // Erzähl ein Kapitel oder eine Geschichte nach. // Bir bölümü ya da öyküyü sözlü olarak yeniden anlatın.',
    r: 'prepricati ukratko u-medjuvremenu',
    v: [
    ],
    s: [
      s('Ukratko, radnja se odvija u jednoj kasabi, u toku nekoliko sedmica.', 'In short, the plot takes place in a small town over a few weeks. // Kurz gesagt spielt die Handlung in einer Kleinstadt über einige Wochen. // Kısaca, olaylar birkaç hafta içinde bir kasabada geçiyor.', 'Ukratko'),
      s('U međuvremenu mladić počinje dolaziti svake sedmice.', 'Meanwhile the young man starts coming every week. // Unterdessen kommt der junge Mann jede Woche. // Bu arada delikanlı her hafta gelmeye başlıyor.', 'U međuvremenu'),
    ],
    xa: 'r0 t1',
    x: [
      P('answer_spoken_question', { q: 'Retell (1.5–2 minutes) a chapter of a book you know or the story of the watchmaker from this chapter. Use the present tense for the plot, and say who, where, what happens, how it ends and what you think of it. // Erzähl (1,5–2 Minuten) ein Kapitel oder die Geschichte vom Uhrmacher nach. // Bir bölümü ya da saatçinin öyküsünü yeniden anlatın (1,5–2 dakika).', m: 'Prepričat ću pripovijetku „Sajdžija iz Kazandžiluka“. Ukratko, radnja se odvija u čaršiji, u malom dućanu starog sajdžije Hamida. Jednog dana dolazi mladić s djedovim džepnim satom kojem fali kazaljka. Kaže da mu svi tvrde da ne vrijedi popravljati. Hamid sluša sat i kaže da vrijedi, ali ne zbog sata. U međuvremenu mladić počinje dolaziti svake sedmice, gleda kako Hamid radi i postavlja pitanja. Sat je brzo popravljen, ali mladić ostaje. Na kraju saznajemo da Hamid zapravo nije popravljao sat, nego je tražio šegrta. Meni se priča dopala jer je kratka, a kaže mnogo o tome kako se znanje prenosi.' }, { rubric: ['task', 'structure', 'coherence', 'grammar'] }),
      P('repeat_sentence', { t: 'Ukratko, radnja se odvija u jednoj kasabi, u toku nekoliko sedmica.' }),
      O('sentence_ordering', 'Order the retelling markers. // Ordne die Erzählsignale. // Anlatım işaretlerini sıraya koyun.', 'Na početku Hamid radi sam. || Onda dolazi mladić sa satom. || U međuvremenu mladić uči zanat. || Na kraju u dućanu rade dvojica.'),
    ],
  },
  10: {
    i: 'Review: literary terms, aorist and imperfect, talking about books. // Wiederholung: Literaturbegriffe, Aorist und Imperfekt, über Bücher sprechen. // Tekrar: edebiyat terimleri, aorist ve imperfekt, kitaplar hakkında konuşmak.',
    r: '*', xm: 6,
    s: [
      s('U uvodu bijaše sve mirno, a onda ustade stranac i reče jednu jedinu rečenicu.', 'At the start all was calm, and then the stranger stood up and said one single sentence. // Am Anfang war alles ruhig, dann stand der Fremde auf und sagte einen einzigen Satz. // Başta her şey sakindi, sonra yabancı ayağa kalktı ve tek bir cümle söyledi.', 'ustade', { reg: 'literary' }),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Knjiga se završava bez odgovora – ima ___.', ['otvoren kraj', 'zaplet', 'prvo lice'], 0),
      Z('affix_exercise', 'Imperfect 3sg of govoriti: govor___ :: aše,ila,i', ['aše'], 'he was saying // er sagte // diyordu'),
      C('tense_selection', 'Which form is an aorist? // Welche Form ist ein Aorist? // Hangisi aorist?', ['reče', 'govoraše', 'bijaše'], 0),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Duyduğunuzu yazın.', 'Roman je pisan u prvom licu, pa je pripovjedač ujedno i glavni junak.', { a: 'Roman je pisan u prvom licu, pa je pripovjedač ujedno i glavni junak.' }),
      W('summarization', 'Summarise the story of the watchmaker in 60–80 words (main events only, no opinion). // Fasse die Geschichte vom Uhrmacher in 60–80 Wörtern zusammen. // Saatçinin öyküsünü 60–80 kelimeyle özetleyin.', 60, 80, 'U izmišljenoj pripovijetki stari sajdžija Hamid radi u malom dućanu u čaršiji. Jednog dana mladić mu donosi djedov sat bez kazaljke, za koji drugi kažu da ga ne vrijedi popravljati. Hamid prihvata posao. Mladić počinje dolaziti svake sedmice i, i kad je sat popravljen, ostaje da uči. Na kraju godine u dućanu rade dva sajdžije, a Hamid priznaje da je zapravo tražio šegrta.', ck2('task', 'len'), { rubric: ['task', 'clarity', 'grammar'] }),
    ],
  },
};
