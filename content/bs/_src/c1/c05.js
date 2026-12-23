// C1 c05 Klasici – The classics (Andrić, Selimović, Kulenović). No quotations from the works: all texts are original course texts.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Talking about literature at C1: allegory, leitmotif, transience, fate. // Über Literatur sprechen: Allegorie, Leitmotiv, Vergänglichkeit, Schicksal. // Edebiyat üzerine konuşmak: alegori, ana motif, geçicilik, kader.',
    r: 'motiv simbol roman hronika lik protagonist unutrasnji-monolog egzistencijalni',
    v: [
      n('alegorija', 'f', 'alegorije', 'allegory // die Allegorie // alegori'),
      n('lajtmotiv', 'm', 'lajtmotivi', 'leitmotif // das Leitmotiv // ana motif'),
      n('prolaznost', 'f', null, 'transience|impermanence // die Vergänglichkeit // geçicilik'),
      n('vječnost', 'f', null, 'eternity // die Ewigkeit // sonsuzluk'),
      n('sudbina', 'f', 'sudbine', 'fate|destiny // das Schicksal // kader|yazgı'),
      n('epoha', 'f', 'epohe', 'epoch|era // die Epoche // çağ|dönem'),
      n('hroničar', 'm', 'hroničari', 'chronicler // der Chronist // vakanüvis|tarihçi', { n: 'Croatian: kroničar. // Kroatisch: kroničar. // Hırvatçada kroničar.' }),
      n('spoznaja', 'f', 'spoznaje', 'realisation|insight|cognition // die Erkenntnis // idrak|kavrayış'),
    ],
    s: [
      s('Most je u romanu simbol trajanja nasuprot prolaznosti ljudskih života.', 'In the novel the bridge is a symbol of permanence against the transience of human lives. // Die Brücke ist im Roman ein Symbol der Dauer gegenüber der Vergänglichkeit menschlichen Lebens. // Romanda köprü, insan hayatlarının geçiciliğine karşı kalıcılığın simgesidir.', 'prolaznosti'),
      s('Unutrašnji monolog omogućava čitaocu da prati junakovu spoznaju korak po korak.', 'The interior monologue lets the reader follow the hero’s realisation step by step. // Der innere Monolog lässt den Leser die Erkenntnis des Helden Schritt für Schritt verfolgen. // İç monolog okurun kahramanın idrakini adım adım izlemesini sağlar.', 'Unutrašnji monolog'),
    ],
    xa: 'o0 t1 d0',
    x: [
      M('definition_matching', [['alegorija', 'priča koja u prenesenom smislu govori o nečem drugom'], ['lajtmotiv', 'motiv koji se ponavlja kroz djelo'], ['hroničar', 'onaj koji bilježi događaje redom kako su se dešavali'], ['unutrašnji monolog', 'tok misli lika prikazan iznutra']], { i: I3.def }),
      C('antonym_selection', 'prolaznost ↔ ?', ['trajnost', 'sudbina', 'spoznaja'], 0, { i: I3.ant }),
      C('vocabulary_in_context', 'Roman obuhvata nekoliko stoljeća i više historijskih ___.', ['epoha', 'monologa', 'spoznaja'], 0),
      K('word_categorization', [['narrative technique // Erzähltechnik // anlatım tekniği', ['unutrašnji monolog', 'hronika', 'alegorija']], ['theme // Thema // tema', ['prolaznost', 'sudbina', 'vječnost']]]),
    ],
  },
  2: {
    i: 'Read an original essay about Ivo Andrić’s novel “Na Drini ćuprija” (no quotations from the novel). // Lies einen eigenen Essay über Andrićs Roman „Die Brücke über die Drina“. // Andrić’in “Drina Köprüsü” romanı üzerine özgün bir deneme okuyun.',
    r: 'cuprija kasaba nobelova-nagrada',
    v: [
      n('kapija', 'f', 'kapije', 'gate; here: the raised terrace in the middle of the Višegrad bridge // das Tor; hier: die Terrasse in der Brückenmitte // kapı; burada: köprü ortasındaki seki', { n: 'From Turkish kapı. // Aus dem Türkischen kapı. // Türkçe kapı’dan.' }),
      n('naraštaj', 'm', 'naraštaji', 'generation // die Generation // kuşak|nesil', { reg: 'literary', n: 'Neutral synonym: generacija. // Neutral: generacija. // Tarafsız eşanlamlısı: generacija.' }),
    ],
    rd: rd2('Most koji pamti', 'essay',
      'Roman „Na Drini ćuprija“ Ive Andrića objavljen je 1945. godine, a pisac je 1961. godine dobio Nobelovu nagradu za književnost. Djelo se često naziva hronikom, jer ne prati jednog junaka, nego jedno mjesto – most u Višegradu – kroz gotovo četiri stoljeća, od njegove izgradnje u 16. stoljeću do Prvog svjetskog rata.\n\nUmjesto jednog protagoniste, u središtu romana su naraštaji kasabe: ljudi koji se na mostu sastaju, svađaju, zaljubljuju i rastaju. Posebno mjesto u tom životu ima kapija, proširenje na sredini mosta, gdje se sjedi, priča i gleda rijeka. Pojedinačne sudbine nižu se jedna za drugom, kratke i često tragične, dok most ostaje.\n\nUpravo u tom kontrastu leži jedan od glavnih motiva djela: prolaznost čovjeka nasuprot trajanju onoga što su ljudi stvorili. Most je istovremeno i simbol povezivanja – dvije obale, dva svijeta, Istoka i Zapada – ali i svjedok sukoba i nasilja kroz različite epohe. Andrić ne nudi jednostavne odgovore; on pripovijeda smireno, gotovo kao hroničar, a čitaocu ostavlja da sam izvodi zaključke.\n\nČitajući roman danas, teško je ne misliti na pitanje šta jedno mjesto pamti kada ljudi zaborave. Možda je i zato ovo djelo ostalo živo: ne zato što daje odgovore, nego zato što svaki naraštaj čitalaca u njemu pronalazi svoja pitanja.',
      [['nizati se', 'to follow one another // aufeinanderfolgen // birbirini izlemek'], ['svjedok', 'witness // der Zeuge // tanık'], ['smireno', 'calmly // gelassen|ruhig // sakince'], ['izvoditi zaključke', 'to draw conclusions // Schlüsse ziehen // sonuç çıkarmak'], ['obala', 'bank|shore // das Ufer // kıyı']],
      [
        qi('Šta je glavna misao eseja?', ['roman suprotstavlja prolaznost ljudi i trajanje mosta, ostavljajući čitaocu pitanja', 'roman je biografija jednog graditelja', 'roman govori samo o Prvom svjetskom ratu'], 0),
        qs('Zašto se djelo često naziva hronikom?', ['jer prati jedno mjesto kroz stoljeća, a ne jednog junaka', 'jer je kratko', 'jer je pisano u stihu'], 0),
        qm('Šta je kapija prema eseju?', ['proširenje na sredini mosta gdje se sjedi i priča', 'gradska vrata kasabe', 'ime glavnog junaka'], 0),
        qt('Prema eseju, Andrić čitaocu nudi jasne i jednostavne odgovore.', 1),
        qv('„Naraštaji kasabe“ su …', ['generacije stanovnika malog grada', 'zgrade u kasabi', 'putevi oko kasabe'], 0),
      ]),
    x: [
      O('sentence_ordering', 'Order the essay’s argument. // Ordne die Argumentation. // Denemenin akışını sıralayın.', 'Osnovni podaci o romanu i zašto je hronika. || Naraštaji kasabe i kapija. || Glavni motiv: prolaznost nasuprot trajanju. || Zašto je djelo i danas živo.'),
      C('true_false', 'The essay quotes passages from the novel. // Der Essay zitiert Romanstellen. // Deneme romandan alıntı yapıyor.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
      C('contextual_vocabulary', '„Svjedok sukoba“: most je svjedok jer …', ['je prisutan dok se događaji odvijaju kroz vrijeme', 'svjedoči na sudu', 'piše knjigu'], 0),
    ],
  },
  3: {
    i: 'Recognising and using aorist and imperfect in literary narration: pisaše, reče, bijaše. // Aorist und Imperfekt in literarischer Erzählung. // Edebî anlatıda aorist ve imperfekt.',
    r: 'bijase',
    v: [
      vb('nestati', 'nestanem,nestanu,nestao', 'to disappear|to vanish // verschwinden // kaybolmak', { id: 'nestati-c1', f: { aorist: 'nestade' } }),
      v('reče', 'verb', 'said (aorist 3sg of reći) // sagte (Aorist) // dedi (aorist)', { reg: 'literary' }),
    ],
    s: [
      s('Bijaše kasna jesen kad starac stiže na most i sjede na kapiju.', 'It was late autumn when the old man reached the bridge and sat down on the terrace. // Es war Spätherbst, als der Alte die Brücke erreichte und sich auf die Terrasse setzte. // Yaşlı adam köprüye varıp sekiye oturduğunda geç sonbahardı.', 'Bijaše'),
      s('Pisaše noćima, a ujutro ne reče nikome ni riječi.', 'He would write at night, and in the morning he said not a word to anyone. // Nächtelang schrieb er, und am Morgen sagte er niemandem ein Wort. // Geceleri yazar, sabah kimseye tek kelime söylemezdi.', 'Pisaše'),
    ],
    g: gn('bs-g-imperfect', 'In literary narration the aorist (perfective, completed, sudden: reče, stiže, sjede, nestade) moves the plot forward; the imperfect (imperfective, background, duration or repetition: pisaše, bijaše, govorahu) paints the background. Imperfect endings: -ah, -aše, -aše, -asmo, -aste, -ahu (pisah, pisaše, pisahu); bijah/bijaše/bijahu for biti. In modern speech both are replaced by the perfekat; in writing the imperfect is now mainly literary or archaic, the aorist is still used for vividness. // Literarisch: Aorist (perfektiv, plötzlich: reče, stiže) treibt die Handlung, Imperfekt (imperfektiv, Hintergrund: pisaše, bijaše) malt den Hintergrund. Endungen -ah, -aše, -asmo, -aste, -ahu. Heute meist durch Perfekt ersetzt. // Edebî anlatı: aorist (tamamlanmış, ani: reče, stiže) olayı ilerletir, imperfekt (süreklilik, arka plan: pisaše, bijaše) arka planı çizer. Ekler -ah, -aše, -asmo, -aste, -ahu. Bugün çoğunlukla perfekat kullanılır.',
      [['Kiša padaše cijelu noć, a pred zoru odjednom prestade.', 'Rain fell all night, and just before dawn it suddenly stopped. // Die ganze Nacht fiel Regen, und vor dem Morgengrauen hörte er plötzlich auf. // Bütün gece yağmur yağdı, şafaktan hemen önce birden durdu.']]),
    xa: 'o0 t1',
    x: [
      K('word_categorization', [['aorist (event) // Aorist (Ereignis) // aorist (olay)', ['reče', 'stiže', 'nestade', 'sjede']], ['imperfect (background) // Imperfekt (Hintergrund) // imperfekt (arka plan)', ['pisaše', 'bijaše', 'govorahu', 'padaše']]]),
      I('sentence_transformation', 'Modern style: “Bijaše tiho, a onda neko pokuca.” → // Moderner Stil: // Günümüz üslubu:', 'Bilo je tiho, a onda je neko pokucao.'),
      C('tense_selection', 'Dok starac ___ (pričati – background), djeca slušahu bez riječi.', ['pričaše', 'ispriča', 'priča'], 0),
      Z('verb_conjugation', 'Oni ___ (govoriti, imperfect) tiho, da ih niko ne čuje.', ['govorahu :: govorahu,rekoše,govoriše'], 'They were speaking quietly so that nobody would hear them. // Sie sprachen leise, damit niemand sie höre. // Kimse duymasın diye sessizce konuşuyorlardı.'),
      C('correct_sentence_selection', 'Which sentence uses the aorist for a sudden event? // Welcher Satz hat den Aorist für ein plötzliches Ereignis? // Hangi cümle ani bir olay için aorist kullanıyor?', ['Vrata se odjednom otvoriše.', 'Vrata se otvarahu svako jutro.', 'Vrata su bila otvorena.'], 0),
    ],
  },
  4: {
    i: 'Read an original essay about Meša Selimović’s “Derviš i smrt” (no quotations from the novel). // Lies einen eigenen Essay über Selimovićs „Der Derwisch und der Tod“. // Selimović’in “Derviş ve Ölüm” romanı üzerine özgün bir deneme okuyun.',
    r: 'tekija dervis sejh-b2 pobuna',
    v: [
      n('kadija', 'm', 'kadije', 'kadi (judge in the Ottoman legal system) // der Kadi // kadı', { n: 'Masculine noun in -a: taj kadija. // Maskulinum auf -a. // -a ile biten eril isim.' }),
      n('teskoba', 'f', null, 'anguish|oppressive unease // die Beklemmung|die Angst // sıkıntı|daralma', { reg: 'literary' }),
    ],
    rd: rd2('Šutnja koja više ne pomaže', 'essay',
      'Roman „Derviš i smrt“ Meše Selimovića objavljen je 1966. godine i brzo je postao jedno od najčitanijih djela južnoslavenske književnosti. Radnja je smještena u Bosnu osmanskog perioda, ali tema romana nije vezana ni za jedno vrijeme ni mjesto.\n\nGlavni lik i pripovjedač je Ahmed Nurudin, šejh jedne tekije. On je čovjek reda i vjere koji je godinama vjerovao da je mir moguće sačuvati šutnjom i povlačenjem iz svijeta. Kada mu vlast uhapsi brata, a on ne uspije saznati ni za što je optužen, njegov mir se ruši. Iz tog trenutka roman prati njegovu teskobu, sumnju i, na kraju, pobunu.\n\nZa razliku od Andrićevog smirenog hroničara, Selimovićev pripovjedač govori u prvom licu i stalno preispituje sam sebe. Dugi unutrašnji monolozi čine da čitalac ne zna uvijek da li mu Nurudin govori istinu ili se pravda. Upravo ta nesigurnost čini roman modernim.\n\nGlavna pitanja djela su egzistencijalna: Šta je pravda? Može li pojedinac ostati čist u nepravednom sistemu? I šta se dešava s čovjekom kad pobuna protiv nepravde i sama postane nepravda? Selimović ne nudi utjehu, ali nudi nešto možda vrednije – spoznaju da šutnja nije uvijek nevinost.',
      [['povlačenje', 'withdrawal // der Rückzug // geri çekilme'], ['uhapsiti', 'to arrest // verhaften // tutuklamak'], ['preispitivati', 'to question|to re-examine // hinterfragen // sorgulamak'], ['pravdati se', 'to justify oneself // sich rechtfertigen // kendini haklı çıkarmaya çalışmak'], ['utjeha', 'consolation // der Trost // teselli']],
      [
        qi('Koje je osnovno pitanje romana prema eseju?', ['odnos pojedinca prema nepravdi i vlasti', 'kako izgraditi tekiju', 'putovanje kroz Bosnu'], 0),
        qs('Šta ruši Nurudinov mir?', ['hapšenje njegovog brata', 'smrt njegovog oca', 'požar u tekiji'], 0),
        qm('Po čemu se pripovjedač razlikuje od Andrićevog prema eseju?', ['govori u prvom licu i preispituje sebe', 'ne govori uopće', 'piše samo o mostovima'], 0),
        qt('Esej tvrdi da je roman vezan isključivo za osmansko doba.', 1),
        qv('„Pravdati se“ znači …', ['pokušavati opravdati svoje postupke', 'tražiti pravdu na sudu', 'biti pravedan'], 0),
      ]),
    x: [
      C('main_idea', 'What does the last sentence suggest? // Was legt der letzte Satz nahe? // Son cümle ne ima ediyor?', ['silence in the face of injustice is not innocent // Schweigen angesichts von Unrecht ist nicht unschuldig // haksızlık karşısında susmak masum değildir', 'one should always be silent // man sollte immer schweigen // insan hep susmalı', 'the novel has a happy ending // der Roman endet glücklich // roman mutlu bitiyor'], 0, { i: I3.imp }),
      W('description', 'Compare the two narrators (Andrić’s chronicler and Selimović’s first-person narrator) in 80–110 words, based on the two essays. // Vergleiche die beiden Erzähler (80–110 Wörter). // İki anlatıcıyı karşılaştırın (80–110 kelime).', 80, 110, 'Andrićev pripovjedač u romanu „Na Drini ćuprija“ stoji po strani, kao hroničar koji smireno bilježi sudbine mnogih ljudi kroz stoljeća. On rijetko komentariše i čitaocu prepušta zaključke. Selimovićev pripovjedač, naprotiv, govori u prvom licu i stalno preispituje vlastite postupke. Njegovi unutrašnji monolozi čine roman intimnim, ali i nesigurnim, jer čitalac ne zna uvijek da li mu govori istinu. Dok je kod Andrića u središtu mjesto, kod Selimovića je to svijest jednog čovjeka.', ck3('coh', 'Uses dok, naprotiv, za razliku od. // Kontrastmittel. // Karşıtlık bağlaçları.', 'len'), { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  5: {
    i: 'Listen to an invented literary critic on the radio. // Hör einen erfundenen Literaturkritiker im Radio. // Radyoda uydurma bir edebiyat eleştirmenini dinleyin.',
    v: [
      n('kanon', 'm', 'kanoni', 'canon (literary) // der Kanon // kanon (edebî)'),
      v('školska lektira', 'phrase', 'set school reading // die Schullektüre // okul okuma listesi kitabı', { n: 'lektira = required reading // Pflichtlektüre // zorunlu okuma' }),
    ],
    s: [
      s('Klasici često postanu školska lektira, pa ih mladi čitaju iz obaveze, a ne iz radoznalosti.', 'Classics often become set school reading, so young people read them out of obligation, not curiosity. // Klassiker werden oft Schullektüre, also lesen Junge sie aus Pflicht, nicht aus Neugier. // Klasikler çoğu zaman okul okuması olur, gençler de onları meraktan değil zorunluluktan okur.', 'školska lektira'),
    ],
    xa: 'd0 r0',
    x: [
      C('extended_listening', 'What is the critic’s main argument? // Was ist das Hauptargument des Kritikers? // Eleştirmenin ana argümanı ne?', ['classics should be read with today’s questions // Klassiker mit heutigen Fragen lesen // klasikler bugünün sorularıyla okunmalı', 'classics should be removed from schools // aus der Schule entfernen // okullardan çıkarılmalı', 'only experts can understand them // nur Experten verstehen sie // yalnızca uzmanlar anlayabilir'], 0, { i: I3.lect, a: 'Ovo je izmišljena emisija. Voditeljica: Da li su naši klasici još živi ili su samo dio kanona? Kritičar: Problem nije u knjigama, nego u načinu čitanja. Kad roman postane školska lektira, učenik ga često čita da bi napisao sastav, a ne da bi postavio pitanje. A pitanja su tu: šta znači šutjeti pred nepravdom, šta jedno mjesto pamti. To su pitanja i današnjih osamnaestogodišnjaka. Ako ih tako čitamo, klasici nisu muzej, nego razgovor.' }),
      C('speaker_intention', 'What does the critic mean by “klasici nisu muzej, nego razgovor”? // Was meint er mit „kein Museum, sondern ein Gespräch“? // “Müze değil, sohbet” ile ne kastediyor?', ['classics are alive when we engage with them // Klassiker leben, wenn wir uns auf sie einlassen // klasikler onlarla ilgilendiğimizde yaşar', 'classics belong in museums // gehören ins Museum // müzeye aittir', 'one should only talk, not read // nur reden, nicht lesen // okumamalı, konuşmalı'], 0, { a: 'Ako ih tako čitamo, klasici nisu muzej, nego razgovor.', i: I3.tone }),
      I('listen_type', I3.listen, 'Problem nije u knjigama, nego u načinu čitanja.', { a: 'Problem nije u knjigama, nego u načinu čitanja.' }),
    ],
  },
  6: {
    i: 'Archaisms and Turkisms in literary style: why Bosnian classics sound the way they do. // Archaismen und Turzismen im literarischen Stil. // Edebî üslupta arkaizmler ve Türkçe alıntılar.',
    r: 'arhaizam turcizam',
    v: [
      n('orijentalizam', 'm', 'orijentalizmi', 'orientalism (loanword from Turkish/Arabic/Persian) // der Orientalismus (Lehnwort) // doğu kökenli alıntı sözcük'),
      n('lokalni kolorit', 'm', null, 'local colour // das Lokalkolorit // yerel renk'),
      v('stilski obilježen', 'adjective', 'stylistically marked // stilistisch markiert // üslup açısından işaretli', { f: { f: 'stilski obilježena', n: 'stilski obilježeno' } }),
    ],
    s: [
      s('Turcizmi poput „avlija“ i „sokak“ daju tekstu lokalni kolorit.', 'Turkisms such as “avlija” (courtyard) and “sokak” (lane) give the text local colour. // Turzismen wie „avlija“ und „sokak“ geben dem Text Lokalkolorit. // “Avlija” ve “sokak” gibi Türkçe sözcükler metne yerel renk katar.', 'lokalni kolorit'),
      s('Riječ „čeljade“ danas je stilski obilježena i zvuči arhaično.', 'The word “čeljade” (person, soul) is stylistically marked today and sounds archaic. // Das Wort „čeljade“ ist heute stilistisch markiert und klingt archaisch. // “Čeljade” sözcüğü bugün üslup açısından işaretlidir ve eski görünür.', 'stilski obilježena'),
    ],
    g: gn('bs-g-literary-style', 'Literary style draws on registers that everyday speech avoids: archaisms (čeljade, pendžer, bijaše), aorist/imperfect, Turkisms and orientalisms (avlija, sokak, merak, sevdah, ćepenak, akšam) for local colour, inversion (Tiha bijaše noć) and epithets. Many Turkisms are neutral in Bosnian (čarapa, boja, šećer), others are marked as old, regional or emotional (akšam vs. veče). The stylistic effect depends on contrast with the neutral word. // Literarischer Stil: Archaismen, Aorist/Imperfekt, Turzismen für Lokalkolorit (avlija, akšam), Inversion, Epitheta. Viele Turzismen sind neutral (čarapa, boja), andere markiert (akšam vs. veče). // Edebî üslup: arkaizmler, aorist/imperfekt, yerel renk için Türkçe alıntılar (avlija, akšam), devrik yapı, sıfatlar. Birçok alıntı tarafsızdır (čarapa, boja), bazıları işaretlidir (akšam – veče).',
      [['Pade akšam, a u avliji zamirisa jorgovan.', 'Dusk fell, and in the courtyard the lilac began to smell. // Die Dämmerung brach herein, im Hof duftete der Flieder. // Akşam çöktü, avluda leylak kokmaya başladı.']]),
    xa: 'o0 t1',
    x: [
      M('word_matching', [['akšam', 'veče'], ['pendžer', 'prozor'], ['avlija', 'dvorište'], ['čeljade', 'osoba']], { i: 'Match the marked word with its neutral equivalent. // Ordne das markierte Wort dem neutralen zu. // İşaretli sözcüğü tarafsız karşılığıyla eşleştirin.' }),
      C('correct_sentence_selection', 'Which sentence is in a neutral modern register? // Welcher Satz ist neutral modern? // Hangi cümle tarafsız, çağdaş üslupta?', ['Uveče je u dvorištu mirisao jorgovan.', 'Pade akšam, u avliji zamirisa jorgovan.', 'Bijaše akšam i jorgovan mirisaše.'], 0, { i: I3.reg3 }),
      I('sentence_transformation', 'Neutral style: “Otvori pendžer, čeljade božije!” → // Neutral: // Tarafsız:', 'Otvori prozor, čovječe!|Otvori prozor, dragi čovječe!'),
      C('scenario_decision', 'You translate a 19th-century Bosnian story. How do you treat Turkisms like “avlija”? // Wie übersetzt du Turzismen? // Türkçe alıntıları nasıl çevirirsiniz?', ['Keep the local colour where possible, e.g. a slightly old-fashioned or explained word. // Lokalkolorit möglichst bewahren. // Yerel rengi mümkün olduğunca koruyun.', 'Always replace them with the most modern word. // Immer modernisieren. // Her zaman en modern sözcükle değiştirin.', 'Delete them. // Streichen. // Silin.'], 0),
    ],
  },
  7: {
    i: 'Culture: Skender Kulenović’s poem “Stojanka majka Knežopoljka” and the memory of World War II. // Kultur: Kulenovićs Poem „Stojanka majka Knežopoljka“. // Kültür: Kulenović’in “Stojanka majka Knežopoljka” şiiri.',
    r: 'opsada',
    v: [
      n('poema', 'f', 'poeme', 'long narrative poem // das Poem|das längere Gedicht // uzun anlatı şiiri'),
      n('tužbalica', 'f', 'tužbalice', 'lament (traditional mourning song) // die Totenklage // ağıt'),
    ],
    c: 'Skender Kulenović (1910–1978), born in Bosanski Petrovac, wrote the long poem “Stojanka majka Knežopoljka” in 1942, during World War II, when he was with the Partisans. The poem gives voice to a mother from the Knežopolje area near Kozara who has lost her sons in the war; its rhythm and repetitions recall the oral lament (tužbalica) and folk epic. It is regarded as one of the most important poems written in the region during the war and was long part of the school curriculum. Kulenović also wrote sonnets and the novel “Ponornica”. Because the poem is protected by copyright, this course does not quote it; read it in an edition or anthology. (Facts to be checked by a reviewer.) // Skender Kulenović (1910–1978), geboren in Bosanski Petrovac, schrieb das Poem „Stojanka majka Knežopoljka“ 1942 im Zweiten Weltkrieg bei den Partisanen. Es lässt eine Mutter aus Knežopolje bei Kozara sprechen, die ihre Söhne im Krieg verloren hat; Rhythmus und Wiederholungen erinnern an die Totenklage und das Volksepos. Es gilt als eines der wichtigsten Gedichte der Region aus dem Krieg und war lange Schullektüre. Kulenović schrieb auch Sonette und den Roman „Ponornica“. Urheberrechtlich geschützt – hier nicht zitiert. (Noch zu prüfen.) // Skender Kulenović (1910–1978), Bosanski Petrovac doğumlu, “Stojanka majka Knežopoljka” adlı uzun şiiri 1942’de, İkinci Dünya Savaşı sırasında partizanlarla birlikteyken yazdı. Şiir, savaşta oğullarını kaybetmiş, Kozara yakınlarındaki Knežopolje’den bir anneyi konuşturur; ritmi ve tekrarları ağıtı ve halk destanını hatırlatır. Savaş döneminde bölgede yazılmış en önemli şiirlerden biri sayılır ve uzun süre okul müfredatında yer aldı. Kulenović soneler ve “Ponornica” romanını da yazdı. Telif hakkı nedeniyle burada alıntılanmıyor. (Bilgiler gözden geçirilmelidir.)',
    s: [
      s('Ritam poeme podsjeća na narodnu tužbalicu.', 'The rhythm of the poem recalls a traditional folk lament. // Der Rhythmus des Poems erinnert an die Totenklage. // Şiirin ritmi geleneksel halk ağıtını hatırlatır.', 'tužbalicu'),
    ],
    xa: 'r0 t0',
    x: [
      C('specific_information', 'When was the poem written? // Wann entstand das Poem? // Şiir ne zaman yazıldı?', ['1942, during World War II // 1942, im Zweiten Weltkrieg // 1942, İkinci Dünya Savaşı sırasında', 'after 1995 // nach 1995 // 1995’ten sonra', 'in the 19th century // im 19. Jh. // 19. yüzyılda'], 0),
      C('true_false', 'The course quotes the poem in full. // Der Kurs zitiert das Poem vollständig. // Kurs şiiri tam olarak alıntılıyor.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
      W('open_question', 'Why might a war poem use the form of a traditional lament? Answer in 50–80 words. // Warum könnte ein Kriegsgedicht die Form der Totenklage nutzen? 50–80 Wörter. // Bir savaş şiiri neden ağıt biçimini kullanabilir? 50–80 kelime.', 50, 80, 'Tužbalica je oblik koji svi u zajednici poznaju i koji je vezan za stvarnu žalost. Kada pjesnik koristi njen ritam i ponavljanja, pjesma ne zvuči kao lična izmišljotina, nego kao glas cijelog naroda. Tako individualna bol jedne majke postaje kolektivno sjećanje, a čitalac je doživljava neposrednije.', ck3('coh', 'len'), { rubric: ['task', 'coherence', 'grammar'] }),
    ],
  },
  8: {
    i: 'Write a literary interpretation (280–350 words). // Schreib eine literarische Interpretation (280–350 Wörter). // Edebî bir yorum yazın (280–350 kelime).',
    r: 'u-prvom-planu',
    v: [
      v('nameće se tumačenje', 'phrase', 'an interpretation suggests itself // eine Deutung drängt sich auf // bir yorum kendini dayatıyor', { reg: 'formal' }),
    ],
    s: [
      s('U prvom planu nije radnja, nego unutrašnji svijet junaka.', 'In the foreground is not the plot but the hero’s inner world. // Im Vordergrund steht nicht die Handlung, sondern die Innenwelt des Helden. // Ön planda olay örgüsü değil, kahramanın iç dünyası var.', 'U prvom planu'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write an interpretation (280–350 words) of a literary work you know well (any language), or of one of the two novels discussed in this chapter based on the essays. Structure: context, theme and motifs, narrator and style, one passage or scene you describe in your own words (no long quotations), your interpretation, conclusion. // Schreib eine Interpretation (280–350 Wörter) eines Werks, das du gut kennst. Keine langen Zitate. // İyi bildiğiniz bir eser üzerine yorum yazın (280–350 kelime). Uzun alıntı yok.', 280, 350,
        'Most kao svjedok vremena\n\nRoman „Na Drini ćuprija“ Ive Andrića prati život jednog mjesta kroz gotovo četiri stoljeća. U prvom planu nije pojedinac, nego zajednica i most koji je povezuje sa svijetom.\n\nGlavni motiv djela je odnos prolaznosti i trajanja. Ljudi se u romanu rađaju, vole, pate i umiru, a most ostaje. Ipak, nameće se tumačenje da ni most nije potpuno vječan: na kraju romana i on je ranjen, što pokazuje da ništa što je ljudsko nije sigurno od historije.\n\nPripovjedač je smiren i gotovo nevidljiv. On ne sudi likovima, nego bilježi njihove sudbine, kao hroničar. Taj mirni ton čini da strašni događaji djeluju još jače, jer ih čitalac mora sam procijeniti.\n\nPosebno mi je ostala u sjećanju scena u kojoj se na kapiji, proširenju na sredini mosta, okupljaju ljudi iz kasabe da razgovaraju i gledaju rijeku. Ta scena pokazuje most ne samo kao građevinu, nego kao mjesto susreta, gdje svakodnevica izgleda jača od politike.\n\nMoje tumačenje je da roman govori o pamćenju. Most pamti ono što ljudi zaborave, ali od čitaoca zavisi hoće li to pamćenje postati upozorenje ili samo lijepa priča.\n\nZaključno, Andrićev roman i danas je aktuelan jer nas pita šta će ostati iza nas i na koji način ćemo biti zapamćeni.',
        ck3('struct', 'reg', 'No long quotations from copyrighted works. // Keine langen Zitate. // Uzun alıntı yok.', 'coh', 'len'), { rubric: ['task', 'structure', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  9: {
    i: 'Discussion: Should the classics stay compulsory reading? // Diskussion: Sollen Klassiker Pflichtlektüre bleiben? // Tartışma: Klasikler zorunlu okuma olarak kalmalı mı?',
    r: 'sto-se-mene-tice s-pravom',
    v: [
    ],
    s: [
      s('Što se mene tiče, lektira je dobra samo ako se o njoj razgovara.', 'As far as I’m concerned, set reading is good only if it is discussed. // Was mich betrifft, ist Lektüre nur gut, wenn man darüber spricht. // Bana kalırsa okuma listesi ancak üzerine konuşulursa iyidir.', 'Što se mene tiče'),
      s('Mnogi s pravom kažu da su neki klasici preteški za četrnaestogodišnjake.', 'Many rightly say that some classics are too difficult for fourteen-year-olds. // Viele sagen zu Recht, manche Klassiker seien für Vierzehnjährige zu schwer. // Birçokları haklı olarak bazı klasiklerin on dört yaşındakiler için çok zor olduğunu söylüyor.', 's pravom'),
    ],
    xa: 'r0',
    x: [
      R('interactive_conversation', 'Debate with a classmate whether classics should stay compulsory. Take a position, concede one point, propose a compromise. // Diskutiere mit einem Mitschüler. // Bir sınıf arkadaşınızla tartışın.', [
        ['Kolegica', 'Ja mislim da klasike treba izbaciti iz lektire. Djeca ih mrze.', 'I think classics should be taken off the reading list. Kids hate them. // Ich finde, Klassiker sollten raus aus der Lektüre. Kinder hassen sie. // Bence klasikler okuma listesinden çıkarılmalı. Çocuklar onlardan nefret ediyor.'],
        ['Ti', '…', { o: ['S pravom kažeš da ih mnogi ne vole, ali problem je možda u načinu na koji ih čitamo, a ne u knjigama.', 'Tako je, izbaciti sve.', 'Djeca ne znaju ništa.'], c: 0 }],
        ['Kolegica', 'Dobro, a šta onda predlažeš?', 'All right, so what do you suggest? // Gut, und was schlägst du vor? // Peki, o zaman ne öneriyorsun?'],
        ['Ti', '…', true],
      ]),
      P('answer_spoken_question', { q: 'Answer in 4–5 sentences: Koji klasik iz vaše kulture biste preporučili bosanskim čitaocima i zašto? // Welchen Klassiker deiner Kultur würdest du empfehlen? // Kendi kültürünüzden hangi klasiği önerirsiniz?', m: 'Preporučila bih „Budenbrokove“ Thomasa Manna. To je porodična hronika kroz četiri generacije, pa bi se čitaocima koji vole Andrića mogla svidjeti. Tema je propadanje jedne bogate porodice i promjena vremena. Stil je spor, ali pun ironije. Mislim da bi bosanski čitaoci prepoznali mnogo toga iz vlastite historije.' }, { a: 'Koji klasik iz vaše kulture biste preporučili bosanskim čitaocima i zašto?' }),
    ],
  },
  10: {
    i: 'Review: literary vocabulary, aorist and imperfect, literary style. // Wiederholung: Literaturwortschatz, Aorist und Imperfekt, literarischer Stil. // Tekrar: edebiyat kelimeleri, aorist ve imperfekt, edebî üslup.',
    r: '*', xm: 6,
    s: [
      s('Pripovjedač govoraše tiho, a onda odjednom zašutje.', 'The narrator was speaking quietly, and then suddenly fell silent. // Der Erzähler sprach leise, und dann verstummte er plötzlich. // Anlatıcı sessizce konuşuyordu, sonra birden sustu.', 'zašutje'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Motiv koji se ponavlja kroz cijeli roman zove se ___.', ['lajtmotiv', 'epilog', 'kanon'], 0),
      C('tense_selection', 'Which form is aorist? // Welche Form ist Aorist? // Hangi biçim aorist?', ['dođoše', 'dolažahu', 'dolazili su'], 0),
      I('sentence_transformation', 'Modern style: “Starac reče da ga niko ne slušaše.” → // Modern: // Çağdaş:', 'Starac je rekao da ga niko nije slušao.'),
      C('synonym_selection', 'naraštaj = ?', ['generacija', 'narod', 'nastavak'], 0, { i: I3.syn }),
      M('word_matching', [['alegorija', 'allegory // Allegorie // alegori'], ['teskoba', 'anguish // Beklemmung // sıkıntı'], ['pobuna', 'rebellion // Auflehnung // isyan'], ['tužbalica', 'lament // Totenklage // ağıt']]),
    ],
  },
};
