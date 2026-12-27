// B1 c16 Generacije – Generations
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF, WHICH, FORM, LISTEN, ck } = require('./x');

module.exports = {
  1: {
    i: 'Family relations: in-laws, grandchildren, relatives. // Familienbeziehungen: Schwiegereltern, Enkel, Verwandte. // Aile ilişkileri: kayın akrabalar, torunlar, akrabalar.',
    v: [
      n('svekrva', 'f', 'svekrve', 'mother-in-law (husband’s mother) // die Schwiegermutter (Mutter des Mannes) // kayınvalide (kocanın annesi)'),
      n('svekar', 'm', 'svekri', 'father-in-law (husband’s father) // der Schwiegervater (Vater des Mannes) // kayınpeder (kocanın babası)'),
      n('punica', 'f', 'punice', 'mother-in-law (wife’s mother) // die Schwiegermutter (Mutter der Frau) // kayınvalide (karının annesi)'),
      n('punac', 'm', 'punci', 'father-in-law (wife’s father) // der Schwiegervater (Vater der Frau) // kayınpeder (karının babası)'),
      n('zet', 'm', 'zetovi', 'son-in-law; sister’s husband // der Schwiegersohn; der Schwager // damat; enişte'),
      n('snaha', 'f', 'snahe', 'daughter-in-law; brother’s wife // die Schwiegertochter; die Schwägerin // gelin; yenge'),
      n('unuka', 'f', 'unuke', 'granddaughter // die Enkelin // kız torun'),
      n('unučad', 'f', null, 'grandchildren // die Enkelkinder // torunlar', { n: 'Collective noun, takes singular agreement: moja unučad. // Sammelnomen, Singular: moja unučad. // Topluluk ismi, tekil uyum: moja unučad.' }),
      n('rodbina', 'f', null, 'relatives|kin // die Verwandtschaft // akrabalar'),
      n('generacija', 'f', 'generacije', 'generation // die Generation // kuşak'),
    ],
    s: [
      s('Moja svekrva pravi najbolju pitu u cijeloj porodici.', 'My mother-in-law makes the best pie in the whole family. // Meine Schwiegermutter macht die beste Pita der ganzen Familie. // Kayınvalidem bütün ailenin en iyi böreğini yapıyor.', 'svekrva'),
      s('Za Bajram nam dolazi sva rodbina.', 'All our relatives come to us for Bajram. // An Bajram kommt die ganze Verwandtschaft zu uns. // Bayramda bütün akrabalar bize geliyor.', 'rodbina'),
      s('Djed ima petero unučadi i dvoje praunučadi.', 'Grandpa has five grandchildren and two great-grandchildren. // Opa hat fünf Enkel und zwei Urenkel. // Dedenin beş torunu ve iki torununun çocuğu var.', 'unučadi'),
      s('U našoj kući žive tri generacije.', 'Three generations live in our house. // In unserem Haus leben drei Generationen. // Evimizde üç kuşak yaşıyor.', 'generacije'),
    ],
    xa: 'o0 t1 d3',
    x: [
      M('definition_matching', [['svekrva', 'husband’s mother // Mutter des Mannes // kocanın annesi'], ['punica', 'wife’s mother // Mutter der Frau // karının annesi'], ['zet', 'daughter’s husband // Mann der Tochter // kızın kocası'], ['snaha', 'son’s wife // Frau des Sohnes // oğlun karısı']]),
      K('word_categorization', [['husband’s side // Seite des Mannes // kocanın tarafı', ['svekrva', 'svekar']], ['wife’s side // Seite der Frau // karının tarafı', ['punica', 'punac']]]),
      C('vocabulary_in_context', 'Moja sestra se udala, pa sad imam ___. // … // …', ['zeta', 'snahu', 'svekra'], 0),
    ],
  },
  2: {
    i: 'Two children, three friends: collective numbers dvoje, troje, dvojica. // Zwei Kinder, drei Freunde: Sammelzahlen. // İki çocuk, üç arkadaş: topluluk sayıları.',
    v: [
      v('dvoje', 'numeral', 'two (mixed group, children) // zwei (gemischt, Kinder) // iki (karma grup, çocuk)'),
      v('troje', 'numeral', 'three (mixed group, children) // drei (gemischt, Kinder) // üç (karma grup, çocuk)'),
      v('dvojica', 'numeral', 'two (men) // zwei (Männer) // iki (erkek)'),
      v('trojica', 'numeral', 'three (men) // drei (Männer) // üç (erkek)'),
      n('blizanci', 'm', null, 'twins // die Zwillinge // ikizler', { n: 'Singular: blizanac / blizankinja. // Singular: blizanac / blizankinja. // Tekil: blizanac / blizankinja.' }),
    ],
    s: [
      s('Imamo dvoje djece, sina i kćerku.', 'We have two children, a son and a daughter. // Wir haben zwei Kinder, einen Sohn und eine Tochter. // İki çocuğumuz var, bir oğul ve bir kız.', 'dvoje djece', { alt: ['Imamo dvoje djece, sina i kćer.'] }),
      s('Nas troje idemo zajedno na more.', 'The three of us are going to the seaside together. // Wir drei fahren zusammen ans Meer. // Üçümüz birlikte denize gidiyoruz.', 'Nas troje'),
      s('Dvojica braće su otišla u Njemačku.', 'Two of the brothers went to Germany. // Zwei der Brüder sind nach Deutschland gegangen. // Kardeşlerden ikisi Almanya’ya gitti.', 'Dvojica', { alt: ['Dvojica braće su otišli u Njemačku.'] }),
      s('Moja sestra ima blizance.', 'My sister has twins. // Meine Schwester hat Zwillinge. // Kız kardeşimin ikizleri var.', 'blizance'),
    ],
    g: gn('bs-g-collective-numbers', 'dvoje, troje, četvero/četvoro … for mixed groups and children (+ gen. pl.: dvoje djece); dvojica, trojica … for men only (dvojica braće). Women only: normal numbers (dvije sestre). nas dvoje = the two of us. // dvoje, troje … für gemischte Gruppen und Kinder; dvojica, trojica … nur Männer; Frauen: normale Zahlen. nas dvoje = wir zwei. // dvoje, troje … karma gruplar ve çocuklar için; dvojica, trojica … yalnızca erkekler; kadınlar: normal sayılar. nas dvoje = ikimiz.',
      [['Na sastanku je bilo troje kolega: Amra, Emir i Selma.', 'There were three colleagues at the meeting: Amra, Emir and Selma. // Bei der Besprechung waren drei Kollegen: Amra, Emir und Selma. // Toplantıda üç meslektaş vardı: Amra, Emir ve Selma.']]),
    xa: 'o1 t0',
    x: [
      C('case_selection', 'Haris i Tarik su prijatelji. Ta ___ se znaju od škole. // … // …', ['dvojica', 'dvoje', 'dvije'], 0, { i: FORM }),
      C('case_selection', 'Lejla i Emir? Vas ___ ste baš lijep par! // … // …', ['dvoje', 'dvojica', 'dva'], 0, { i: FORM }),
      Z('fill_blank', 'Moja baka je imala ___ (5, children) djece.', ['petero|petoro'], 'My grandma had five children. // Meine Oma hatte fünf Kinder. // Büyükannemin beş çocuğu vardı.', { i: FORM }),
      C('correct_sentence_selection', WHICH, ['Imaju troje djece.', 'Imaju tri djeca.', 'Imaju trojica djece.'], 0),
    ],
  },
  3: {
    i: 'Read about three generations of one family (fictional). // Lies über drei Generationen einer Familie (fiktiv). // Bir ailenin üç kuşağını okuyun (kurgusal).',
    v: [
      n('odgoj', 'm', null, 'upbringing // die Erziehung // terbiye|yetiştirme'),
      v('skroman', 'adjective', 'modest // bescheiden // alçakgönüllü|mütevazı', { f: { f: 'skromna', n: 'skromno' } }),
      v('bezbrižan', 'adjective', 'carefree // sorglos // kaygısız', { f: { f: 'bezbrižna', n: 'bezbrižno' } }),
      n('uspomena', 'f', 'uspomene', 'memory|keepsake // die Erinnerung|das Andenken // anı|hatıra'),
      n('stoka', 'f', null, 'livestock // das Vieh // çiftlik hayvanları|büyükbaş hayvanlar'),
      v('viknuti', 'verb', 'to shout // rufen // seslenmek|bağırmak'),
    ],
    rd: rd('Three generations // Drei Generationen // Üç kuşak', 'story',
      'Nana Hajra ima osamdeset godina. Rođena je u jednom selu kod Zenice, kao najstarija od petero djece. „Nekad smo ustajali prije sunca“, priča ona. „Prvo bi se nahranila stoka, pa bismo išli u školu – pješke, sat vremena u jednom pravcu. Nismo imali mnogo, ali smo bili zadovoljni.“\n\nNjena kćerka Mirsada rođena je u Zenici, u stanu u neboderu. „Moje djetinjstvo je bilo bezbrižno“, kaže ona. „Ljeti bismo išli kod nane na selo, a ostatak godine smo se igrali ispred zgrade do mraka. Nije bilo mobitela – mama bi samo viknula kroz prozor kad je ručak gotov.“\n\nMirsadin sin Dino ima dvadeset dvije godine i studira u Sarajevu. Sa nanom razgovara preko video-poziva, a sa prijateljima uglavnom preko poruka. „Nana kaže da mi mladi stalno gledamo u ekran“, smije se Dino. „Možda je u pravu. Ali kad dođem kod nje, telefon ostavim u džepu i slušam njene priče. To su uspomene koje želim sačuvati.“\n\nSve troje se slažu u jednom: odgoj se promijenio, ali porodica je i dalje najvažnija.\n\n(Porodica je izmišljena.)',
      'Grandma Hajra is eighty years old. She was born in a village near Zenica, the eldest of five children. “We used to get up before sunrise,” she says. “First the livestock would be fed, then we would go to school – on foot, an hour each way. We didn’t have much, but we were content.”\n\nHer daughter Mirsada was born in Zenica, in a flat in a high-rise. “My childhood was carefree,” she says. “In summer we would go to Grandma’s in the village, and the rest of the year we played in front of the building until dark. There were no mobile phones – Mum would just shout through the window when lunch was ready.”\n\nMirsada’s son Dino is twenty-two and studies in Sarajevo. He talks to his grandma via video call, and to his friends mostly via messages. “Grandma says we young people are always looking at a screen,” Dino laughs. “Maybe she’s right. But when I visit her, I leave my phone in my pocket and listen to her stories. Those are memories I want to keep.”\n\nAll three agree on one thing: upbringing has changed, but family is still the most important thing.\n\n(The family is invented.) // Oma Hajra ist achtzig Jahre alt. Sie wurde in einem Dorf bei Zenica geboren, als ältestes von fünf Kindern. „Früher standen wir vor Sonnenaufgang auf“, erzählt sie. „Zuerst wurde das Vieh gefüttert, dann gingen wir zur Schule – zu Fuß, eine Stunde pro Weg. Wir hatten nicht viel, aber wir waren zufrieden.“\n\nIhre Tochter Mirsada wurde in Zenica geboren, in einer Wohnung in einem Hochhaus. „Meine Kindheit war sorglos“, sagt sie. „Im Sommer fuhren wir zur Oma aufs Dorf, und den Rest des Jahres spielten wir vor dem Haus, bis es dunkel wurde. Es gab keine Handys – Mama rief einfach aus dem Fenster, wenn das Mittagessen fertig war.“\n\nMirsadas Sohn Dino ist zweiundzwanzig und studiert in Sarajevo. Mit der Oma spricht er per Videoanruf, mit Freunden meist per Nachricht. „Oma sagt, wir Jungen schauen ständig auf einen Bildschirm“, lacht Dino. „Vielleicht hat sie recht. Aber wenn ich zu ihr komme, lasse ich das Handy in der Tasche und höre ihre Geschichten. Das sind Erinnerungen, die ich bewahren will.“\n\nAlle drei sind sich in einem einig: Die Erziehung hat sich verändert, aber die Familie ist immer noch das Wichtigste.\n\n(Die Familie ist erfunden.) // Nine Hajra seksen yaşında. Zenica yakınlarındaki bir köyde, beş çocuğun en büyüğü olarak doğdu. “Eskiden güneş doğmadan kalkardık,” diye anlatıyor. “Önce hayvanlar beslenir, sonra okula giderdik – yürüyerek, gidişi bir saat. Çok şeyimiz yoktu ama halimizden memnunduk.”\n\nKızı Mirsada Zenica’da, yüksek bir binadaki bir dairede doğdu. “Çocukluğum kaygısızdı,” diyor. “Yazın ninemin köyüne giderdik, yılın geri kalanında da hava kararana kadar binanın önünde oynardık. Cep telefonu yoktu – annem öğle yemeği hazır olunca pencereden seslenirdi.”\n\nMirsada’nın oğlu Dino yirmi iki yaşında ve Saraybosna’da okuyor. Ninesiyle görüntülü aramayla, arkadaşlarıyla çoğunlukla mesajla konuşuyor. “Ninem biz gençlerin sürekli ekrana baktığımızı söylüyor,” diye gülüyor Dino. “Belki haklıdır. Ama onun yanına gittiğimde telefonu cebimde bırakıp hikâyelerini dinliyorum. Bunlar saklamak istediğim anılar.”\n\nÜçü de bir konuda hemfikir: terbiye değişti ama aile hâlâ en önemli şey.\n\n(Aile uydurmadır.)',
      [
        q('main_idea', 'What is the text about? // Worum geht es im Text? // Metin ne hakkında?', ['how childhood and family life changed over three generations // wie sich Kindheit und Familie über drei Generationen verändert haben // çocukluğun ve aile hayatının üç kuşakta nasıl değiştiği', 'a village school // eine Dorfschule // bir köy okulu', 'Dino’s studies // Dinos Studium // Dino’nun öğrenimi'], 0),
        q('specific_information', 'How did Hajra get to school? // Wie kam Hajra zur Schule? // Hajra okula nasıl giderdi?', ['on foot, one hour each way // zu Fuß, eine Stunde pro Weg // yürüyerek, gidişi bir saat', 'by bus // mit dem Bus // otobüsle', 'her father drove her // ihr Vater fuhr sie // babası götürürdü'], 0),
        q('true_false', 'Mirsada’s mother called her on the phone when lunch was ready. // Mirsadas Mutter rief sie per Telefon zum Essen. // Mirsada’nın annesi yemek hazır olunca onu telefonla arardı.', TF, 1),
        q('mc_comprehension', 'What does Dino do when he visits his grandma? // Was macht Dino bei seiner Oma? // Dino ninesini ziyaret edince ne yapıyor?', ['He leaves his phone in his pocket and listens to her. // Er lässt das Handy in der Tasche und hört zu. // Telefonu cebinde bırakıp onu dinliyor.', 'He shows her videos. // Er zeigt ihr Videos. // Ona video gösteriyor.', 'He studies. // Er lernt. // Ders çalışıyor.'], 0),
      ],
      [['nana', 'grandma (Bosniak usage) // Oma (bosniakisch) // nine (Boşnak kullanımı)'], ['stoka', 'livestock // das Vieh // çiftlik hayvanları|büyükbaş hayvanlar'], ['u jednom pravcu', 'one way // pro Weg // tek yön'], ['viknuti', 'to shout // rufen // seslenmek|bağırmak'], ['sačuvati', 'to keep|to preserve // bewahren // saklamak|korumak']]),
    x: [
      K('word_categorization', [['Hajra’s childhood // Hajras Kindheit // Hajra’nın çocukluğu', ['selo', 'stoka', 'pješke u školu']], ['Mirsada’s childhood // Mirsadas Kindheit // Mirsada’nın çocukluğu', ['neboder', 'igra ispred zgrade', 'ljeto kod nane']], ['Dino today // Dino heute // bugün Dino', ['video-poziv', 'poruke', 'studij u Sarajevu']]]),
      I('complete_sentence', 'Complete from the text: “Sve ___ se slažu u jednom.” // Ergänze aus dem Text: // Metinden tamamlayın:', 'troje'),
    ],
  },
  4: {
    i: 'We used to …: talking about past habits. // Früher pflegten wir …: Gewohnheiten in der Vergangenheit. // Eskiden …ırdık: geçmiş alışkanlıklar.',
    v: [
      v('u to vrijeme', 'phrase', 'at that time|back then // damals // o zamanlar'),
      v('kao djeca', 'phrase', 'as children // als Kinder // çocukken'),
      vb('okupiti se', 'okupim se,okupe se,okupio se', 'to gather|to get together // sich versammeln // toplanmak'),
    ],
    s: [
      s('Kao djeca smo se igrali vani do mraka.', 'As children we used to play outside until dark. // Als Kinder spielten wir draußen, bis es dunkel wurde. // Çocukken hava kararana kadar dışarıda oynardık.', 'smo se igrali'),
      s('Djed je znao satima pričati o mladosti.', 'Grandpa would talk for hours about his youth. // Opa erzählte oft stundenlang von seiner Jugend. // Dedem saatlerce gençliğini anlatırdı.', 'je znao'),
      s('Nedjeljom bi se cijela porodica okupila kod nane na ručku.', 'On Sundays the whole family would gather at Grandma’s for lunch. // Sonntags versammelte sich die ganze Familie bei Oma zum Mittagessen. // Pazarları bütün aile öğle yemeği için ninemde toplanırdı.', 'bi se'),
      s('U to vrijeme niko nije imao mobitel.', 'Back then nobody had a mobile phone. // Damals hatte niemand ein Handy. // O zamanlar kimsenin cep telefonu yoktu.', 'U to vrijeme'),
    ],
    g: gn('bs-g-habitual-past', 'Past habits: (1) imperfective perfekat + nekad/kao djeca: Igrali smo se vani. (2) znati + infinitive: Djed je znao pričati satima. (3) conditional in storytelling: Nedjeljom bismo išli kod nane. // Gewohnheiten: (1) imperfektives Perfekt; (2) znati + Infinitiv; (3) Konditional beim Erzählen. // Geçmiş alışkanlıklar: (1) bitmemiş görünüşlü perfekat; (2) znati + mastar; (3) anlatımda şart kipi.',
      [['Ljeti bismo spavali na balkonu jer je bilo prevruće.', 'In summer we would sleep on the balcony because it was too hot. // Im Sommer schliefen wir auf dem Balkon, weil es zu heiß war. // Yazın çok sıcak olduğu için balkonda uyurduk.']]),
    xa: 'o0 t2',
    x: [
      C('tense_selection', 'Nekad ___ pisma, a danas šaljemo poruke. // … // …', ['smo pisali', 'smo napisali', 'ćemo pisati'], 0, { i: FORM }),
      Z('multiple_blanks', 'Svako jutro baka bi ___ kahvu, a djed bi ___ novine.', ['skuhala|kuhala', 'čitao|pročitao'], 'Every morning Grandma would make coffee, and Grandpa would read the paper. // Jeden Morgen kochte Oma Kaffee, und Opa las Zeitung. // Her sabah büyükannem kahve pişirir, dedem gazete okurdu.', { i: FORM }),
      I('sentence_transformation', 'Use znati: “Mama je često pjevala dok je kuhala.” → // Mit znati: // znati ile:', 'Mama je znala pjevati dok je kuhala.|Mama je znala pjevati dok kuha.'),
      C('correct_sentence_selection', WHICH, ['Kao djeca smo svako ljeto išli na more.', 'Kao djeca smo svako ljeto otišli na more.', 'Kao djeca bismo svako ljeto idemo na more.'], 0),
    ],
  },
  5: {
    i: 'Grandpa tells Tarik how things used to be. // Opa erzählt Tarik, wie es früher war. // Dede Tarik’e eskiden işlerin nasıl olduğunu anlatıyor.',
    v: [
      v('ma kakvi', 'phrase', 'oh, come on|not at all (colloquial) // ach was // ne gezer|hiç de değil', { reg: 'colloquial' }),
      v('teška vremena', 'phrase', 'hard times // schwere Zeiten // zor zamanlar'),
      vb('prigovarati', 'prigovaram,prigovaraju,prigovarao', 'to complain|to nag // meckern|nörgeln // şikâyet etmek|söylenmek'),
    ],
    d: dl('Grandpa’s stories // Opas Geschichten // Dedenin hikâyeleri', 'Tarik is at his grandpa’s, looking at his phone. // Tarik ist bei seinem Opa und schaut aufs Handy. // Tarik dedesinde, telefonuna bakıyor.', [
      ['Djed', 'Opet taj telefon. Znaš li ti šta smo mi radili u tvojim godinama?', 'That phone again. Do you know what we used to do at your age? // Schon wieder dieses Handy. Weißt du, was wir in deinem Alter gemacht haben? // Yine o telefon. Biz senin yaşındayken ne yapardık biliyor musun?'],
      ['Tarik', 'Znam, dedo, radili ste od jutra do mraka. Pričao si mi već sto puta.', 'I know, Grandpa, you worked from dawn to dusk. You’ve told me a hundred times. // Ich weiß, Opa, ihr habt von früh bis spät gearbeitet. Du hast es mir schon hundertmal erzählt. // Biliyorum dede, sabahtan akşama kadar çalışırdınız. Bana yüz kere anlattın.'],
      ['Djed', 'Ma kakvi, nisam ti pričao o kinu! Subotom bismo nas trojica, ja i dva brata, išli pješke u grad u kino.', 'Oh come on, I haven’t told you about the cinema! On Saturdays the three of us, me and my two brothers, would walk to town to the cinema. // Ach was, vom Kino habe ich dir nicht erzählt! Samstags gingen wir drei, ich und zwei Brüder, zu Fuß in die Stadt ins Kino. // Ne gezer, sana sinemayı anlatmadım! Cumartesileri biz üç kardeş yürüyerek şehre sinemaya giderdik.'],
      ['Tarik', 'Pješke? Koliko je to daleko?', 'On foot? How far is that? // Zu Fuß? Wie weit ist das? // Yürüyerek mi? Ne kadar uzak?'],
      ['Djed', 'Dobrih sat i po. A karta je koštala kao pola hljeba. Brat bi uvijek zaspao na pola filma.', 'A good hour and a half. And a ticket cost about as much as half a loaf of bread. My brother would always fall asleep halfway through the film. // Gut anderthalb Stunden. Und eine Karte kostete etwa so viel wie ein halbes Brot. Mein Bruder schlief immer in der Mitte des Films ein. // Rahat bir buçuk saat. Bilet de yarım ekmek kadardı. Kardeşim hep filmin yarısında uyurdu.'],
      ['Tarik', 'Haha. A jeste li prigovarali?', 'Haha. And did you complain? // Haha. Und habt ihr gemeckert? // Haha. Peki söylenir miydiniz?'],
      ['Djed', 'Nismo. Bila su teška vremena, ali bili smo sretni s malim stvarima. Hajde, ugasi to i dođi da ti pokažem stare slike.', 'No. Times were hard, but we were happy with small things. Come on, turn that off and come so I can show you old photos. // Nein. Es waren schwere Zeiten, aber wir waren mit kleinen Dingen glücklich. Komm, mach das aus, ich zeige dir alte Fotos. // Hayır. Zor zamanlardı ama küçük şeylerle mutluyduk. Hadi, kapat onu da gel sana eski fotoğrafları göstereyim.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Who went to the cinema with Grandpa? // Wer ging mit Opa ins Kino? // Dedeyle sinemaya kim giderdi?', ['his two brothers // seine zwei Brüder // iki erkek kardeşi', 'his parents // seine Eltern // annesi babası', 'Tarik’s grandma // Tariks Oma // Tarik’in ninesi'], 0),
      C('dialogue_comprehension', 'What would the brother always do? // Was machte der Bruder immer? // Kardeşi hep ne yapardı?', ['fall asleep during the film // im Film einschlafen // filmde uyumak', 'buy popcorn // Popcorn kaufen // patlamış mısır almak', 'complain about the walk // über den Weg meckern // yoldan şikâyet etmek'], 0),
      C('speaker_intention', '“Pričao si mi već sto puta.” – Tarik is … // Tarik ist … // Tarik …', ['teasing affectionately // liebevoll neckend // sevgiyle takılıyor', 'very angry // sehr wütend // çok kızgın', 'sad // traurig // üzgün'], 0),
      I('complete_sentence', 'Complete: “Subotom bismo nas ___ išli pješke u grad.” // Ergänze: // Tamamlayın:', 'trojica'),
    ],
  },
  6: {
    i: 'Listen: people talk about family traditions (fictional). // Hör zu: Menschen erzählen von Familientraditionen (fiktiv). // Dinleyin: insanlar aile geleneklerini anlatıyor (kurgusal).',
    v: [
      n('tradicija', 'f', 'tradicije', 'tradition // die Tradition // gelenek'),
      n('nedjeljni ručak', 'm', 'nedjeljni ručkovi', 'Sunday lunch // das Sonntagsessen // pazar öğle yemeği'),
      vb('naslijediti', 'naslijedim,naslijede,naslijedio', 'to inherit // erben // miras almak'),
    ],
    s: [
      s('Recept za baklavu sam naslijedila od nane.', 'I inherited the baklava recipe from my grandma. // Das Baklava-Rezept habe ich von meiner Oma geerbt. // Baklava tarifini nenemden miras aldım.', 'naslijedila', { alt: ['Recept za baklavu sam naslijedio od nane.'] }),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What tradition does the first speaker describe? // Welche Tradition beschreibt die erste Sprecherin? // İlk konuşmacı hangi geleneği anlatıyor?', ['Sunday lunch at her parents’ // Sonntagsessen bei den Eltern // annesigilde pazar öğle yemeği', 'a summer trip // eine Sommerreise // bir yaz gezisi', 'a birthday party // eine Geburtstagsfeier // bir doğum günü partisi'], 0, { i: LISTEN, a: 'Kod nas je tradicija nedjeljni ručak kod mojih roditelja. Dođemo svi – nas troje djece, naši muževi i žene i sva unučad. Mama kuha od jutra, a tata bi uvijek otvorio prozor i rekao: „Ko će sve ovo pojesti?“ Ipak, nikad ništa ne ostane. (Izmišljeno.)' }),
      C('listen_select', 'What would the father always say? // Was sagte der Vater immer? // Babası hep ne derdi?', ['“Who will eat all this?” // „Wer soll das alles essen?“ // “Bunların hepsini kim yiyecek?”', '“Lunch is late.” // „Das Essen ist spät.“ // “Yemek gecikti.”', '“Close the window.” // „Mach das Fenster zu.“ // “Pencereyi kapat.”'], 0, { i: LISTEN, a: 'A tata bi uvijek otvorio prozor i rekao: „Ko će sve ovo pojesti?“' }),
      C('listen_select', 'What does the second speaker do every New Year? // Was macht der zweite Sprecher jedes Neujahr? // İkinci konuşmacı her yılbaşı ne yapıyor?', ['He and his brothers make a photo with their father. // Er und seine Brüder machen ein Foto mit dem Vater. // Kardeşleriyle babalarıyla fotoğraf çektiriyor.', 'He travels abroad. // Er reist ins Ausland. // Yurt dışına gidiyor.', 'He works. // Er arbeitet. // Çalışıyor.'], 0, { i: LISTEN, a: 'Mi imamo jednu malu tradiciju: svake Nove godine nas četvorica, ja, moja tri brata i otac, napravimo fotografiju na istom mjestu, ispred kuće. Imamo već trideset takvih slika. (Izmišljeno.)' }),
      I('listen_type', 'Write what you hear. // Schreib, was du hörst. // Duyduğunuzu yazın.', 'Imamo već trideset takvih slika.', { a: 'Imamo već trideset takvih slika.' }),
    ],
  },
  7: {
    i: 'Visiting relatives: customs of hospitality and family visits in BiH. // Verwandtenbesuche: Gastfreundschaft und Familienbesuche in BiH. // Akraba ziyaretleri: BiH’de misafirlik ve aile ziyaretleri.',
    v: [
      n('posjeta', 'f', 'posjete', 'visit // der Besuch // ziyaret'),
      vb('obići', 'obiđem,obiđu,obišao', 'to visit (several people/places)|to go round // besuchen (mehrere)|abklappern // (birçok kişiyi) ziyaret etmek|dolaşmak', { id: 'obici-b1' }),
      n('starješina', 'm', 'starješine', 'head of the family|elder // das Familienoberhaupt // aile büyüğü', { n: 'Grammatically feminine endings, but refers to a man: naš starješina. // Feminine Endungen, aber männlich. // Dişil ekli ama erkeği belirtir.' }),
      v('red je da', 'phrase', 'it is proper that|one should // es gehört sich, dass // … gerekir|âdettir'),
      v('pristojno', 'adverb', 'polite(ly) // höflich // kibar(ca)'),
      v('obrnuto', 'adverb', 'the other way round // umgekehrt // tersi'),
    ],
    rd: rd('Visiting relatives // Verwandtenbesuche // Akraba ziyaretleri', 'culture',
      'U Bosni i Hercegovini porodica se ne završava na roditeljima i djeci. Rodbina – amidže, daidže, tetke, rođaci i njihova djeca – važan je dio života, a posjete su način da se te veze održe.\n\nPosebno za praznike, kao što su Bajram ili Božić, mnogi obilaze rodbinu: prvo najstarije članove porodice, pa ostale. Red je da mlađi dođu starijima, a ne obrnuto. Kod mnogih porodica djeca za Bajram dobijaju bajramluk – malo novca ili poklon.\n\nKad dođete u posjetu, gotovo sigurno ćete dobiti kahvu, a vrlo često i nešto slatko. Odbiti ponudu nije baš pristojno – bolje je uzeti barem malo. Posjete znaju trajati dugo, jer se priča o svemu: o zdravlju, o djeci, o tome ko se oženio, a ko se preselio.\n\nMlađe generacije, posebno one koje žive u inostranstvu, često nemaju vremena za duge posjete. Ipak, mnogi kažu da im upravo te posjete najviše nedostaju kad su daleko od kuće.',
      'In Bosnia and Herzegovina the family doesn’t end with parents and children. Relatives – uncles, aunts, cousins and their children – are an important part of life, and visits are a way to keep these ties alive.\n\nEspecially for holidays such as Bajram or Christmas, many people go round visiting relatives: first the oldest members of the family, then the others. It is proper for younger people to visit older ones, not the other way round. In many families children get bajramluk for Bajram – a little money or a present.\n\nWhen you come on a visit, you will almost certainly get coffee, and very often something sweet too. Refusing what is offered isn’t very polite – it’s better to take at least a little. Visits can last a long time, because people talk about everything: health, children, who got married and who moved away.\n\nYounger generations, especially those living abroad, often don’t have time for long visits. Still, many say that it’s exactly these visits they miss most when they are far from home. // In Bosnien und Herzegowina endet die Familie nicht bei Eltern und Kindern. Verwandte – Onkel, Tanten, Cousins und deren Kinder – sind ein wichtiger Teil des Lebens, und Besuche sind eine Art, diese Bindungen zu pflegen.\n\nBesonders an Feiertagen wie Bajram oder Weihnachten besuchen viele reihum ihre Verwandten: zuerst die ältesten Familienmitglieder, dann die anderen. Es gehört sich, dass die Jüngeren zu den Älteren kommen, nicht umgekehrt. In vielen Familien bekommen Kinder zu Bajram Bajramluk – etwas Geld oder ein Geschenk.\n\nWenn Sie zu Besuch kommen, bekommen Sie fast sicher Kaffee und sehr oft auch etwas Süßes. Das Angebot abzulehnen ist nicht sehr höflich – besser nimmt man wenigstens ein bisschen. Besuche können lange dauern, weil man über alles redet: Gesundheit, Kinder, wer geheiratet hat und wer weggezogen ist.\n\nJüngere Generationen, besonders die im Ausland, haben oft keine Zeit für lange Besuche. Trotzdem sagen viele, dass ihnen gerade diese Besuche am meisten fehlen, wenn sie weit weg von zu Hause sind. // Bosna-Hersek’te aile anne baba ve çocuklarla bitmez. Akrabalar – amcalar, dayılar, teyzeler, kuzenler ve onların çocukları – hayatın önemli bir parçasıdır ve ziyaretler bu bağları canlı tutmanın bir yoludur.\n\nÖzellikle Bayram ya da Noel gibi bayramlarda birçok kişi akrabalarını sırayla ziyaret eder: önce ailenin en yaşlı üyelerini, sonra diğerlerini. Gençlerin büyüklere gitmesi âdettir, tersi değil. Birçok ailede çocuklar Bayram’da bajramluk – biraz para ya da hediye – alır.\n\nZiyarete gittiğinizde neredeyse kesinlikle kahve, çoğu zaman da tatlı bir şey ikram edilir. İkramı geri çevirmek pek kibar değildir – en azından biraz almak daha iyidir. Ziyaretler uzun sürebilir, çünkü her şeyden konuşulur: sağlıktan, çocuklardan, kimin evlendiğinden, kimin taşındığından.\n\nGenç kuşakların, özellikle yurt dışında yaşayanların, uzun ziyaretlere çoğu zaman vakti olmuyor. Yine de birçoğu evden uzaktayken en çok tam da bu ziyaretleri özlediklerini söylüyor.',
      [
        q('main_idea', 'What is the main topic? // Was ist das Hauptthema? // Ana konu ne?', ['family visits and their customs // Familienbesuche und ihre Bräuche // aile ziyaretleri ve gelenekleri', 'holiday food // Feiertagsessen // bayram yemekleri', 'emigration // Auswanderung // göç'], 0),
        q('specific_information', 'Who visits whom first? // Wer besucht zuerst wen? // Önce kim kimi ziyaret eder?', ['the younger visit the older // die Jüngeren die Älteren // gençler büyükleri', 'the older visit the younger // die Älteren die Jüngeren // büyükler gençleri', 'it doesn’t matter // egal // fark etmez'], 0),
        q('true_false', 'It is polite to refuse coffee. // Es ist höflich, Kaffee abzulehnen. // Kahveyi geri çevirmek kibarlıktır.', TF, 1),
      ],
      [['održati', 'to maintain|to keep up // aufrechterhalten // sürdürmek'], ['obrnuto', 'the other way round // umgekehrt // tersi'], ['pristojno', 'polite(ly) // höflich // kibar(ca)'], ['ponuda', 'offer // das Angebot // ikram|teklif']]),
    x: [
      C('scenario_decision', 'You visit an older relative and they offer you coffee and cake, but you’re not hungry. What do you do? // Du besuchst eine ältere Verwandte, sie bietet Kaffee und Kuchen an, du hast keinen Hunger. // Yaşlı bir akrabayı ziyaret ediyorsunuz, kahve ve pasta ikram ediliyor ama aç değilsiniz.', ['Hvala, popit ću kahvu, a kolač ću samo probati.', 'Ne, hvala, ništa neću.', 'Ne volim kolače.'], 0),
      C('vocabulary_in_context', 'Za Bajram smo ___ svu rodbinu. // … // …', ['obišli', 'naslijedili', 'prigovarali'], 0),
    ],
  },
  8: {
    i: 'Write: then and now – how life has changed. // Schreib: damals und heute – wie sich das Leben verändert hat. // Yazın: o zaman ve şimdi – hayat nasıl değişti.',
    v: [
      v('za razliku od', 'phrase', 'unlike|in contrast to // im Gegensatz zu // … aksine|… -den farklı olarak'),
      v('dok je danas', 'phrase', 'whereas today // während heute // oysa bugün'),
    ],
    s: [
      s('Za razliku od mojih roditelja, ja sam se preselila već sa osamnaest godina.', 'Unlike my parents, I moved out at eighteen. // Im Gegensatz zu meinen Eltern bin ich schon mit achtzehn ausgezogen. // Annemle babamın aksine ben on sekiz yaşında evden ayrıldım.', 'Za razliku od', { alt: ['Za razliku od mojih roditelja, ja sam se preselio već sa osamnaest godina.'] }),
    ],
    xa: 't0 o0',
    x: [
      W('essay', 'Write a text (120–160 words) “Nekad i sad”: compare your childhood (or your parents’/grandparents’ lives) with today. Use habitual past (nekad smo …, znao je …, bismo …), one collective number and za razliku od / dok je danas. // Schreib einen Text (120–160 Wörter) „Damals und heute“. // “O zaman ve şimdi” başlıklı bir metin yazın (120–160 kelime).', 120, 160,
        'Moji roditelji su odrasli u malom gradu u osamdesetim godinama. Kao djeca su se igrali vani cijeli dan, a kući bi dolazili tek kad bi mama zvala na večeru. Moj otac je znao pričati da su ljeti nas troje, on, brat i sestra, svaki dan išli na rijeku.\nZa razliku od njih, ja sam odrastao u Berlinu, u velikom stanu. Moji prijatelji i ja smo se igrali u parku, ali uvijek s nekim odraslim. Nekad smo pisali pisma baki, dok je danas dovoljno poslati poruku.\nMislim da je život danas lakši, ali i brži. Moji roditelji su imali manje stvari, ali više vremena jedni za druge. To je nešto što bih volio da moja djeca jednog dana imaju.',
        ck('past', 'Habitual past (nekad, znao je, bismo). // Gewohnheit (nekad, znao je, bismo). // Geçmiş alışkanlık.', 'One collective number (dvoje, troje …). // Eine Sammelzahl. // Bir topluluk sayısı.', 'Contrast: za razliku od / dok je danas. // Kontrast. // Karşıtlık.', 'len'), { rubric: ['task', 'coherence', 'grammar', 'vocabulary'] }),
    ],
  },
  9: {
    i: 'Compare generations: young and old. // Generationen vergleichen: Jung und Alt. // Kuşakları karşılaştırın: gençler ve yaşlılar.',
    v: [
      n('sukob generacija', 'm', null, 'generation gap|generational conflict // der Generationenkonflikt // kuşak çatışması'),
      n('razumijevanje', 'n', null, 'understanding // das Verständnis // anlayış'),
    ],
    s: [
      s('Malo više razumijevanja s obje strane riješilo bi mnoge sukobe generacija.', 'A bit more understanding on both sides would solve many generational conflicts. // Etwas mehr Verständnis auf beiden Seiten würde viele Generationenkonflikte lösen. // İki taraftan biraz daha anlayış birçok kuşak çatışmasını çözerdi.', 'razumijevanja'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Compare your generation with your parents’ or grandparents’ generation (1–2 minutes): work, free time, technology, values. Say what was better then and what is better now. // Vergleiche deine Generation mit der deiner Eltern oder Großeltern (1–2 Minuten). // Kendi kuşağınızı anne babanızın ya da büyükanne-büyükbabanızın kuşağıyla karşılaştırın (1–2 dakika).', m: 'Moji djed i nana su cijeli život živjeli u istom gradu i radili u istoj firmi. Moja generacija se često seli i mijenja posao. Nekad su ljudi imali manje izbora, ali i manje stresa. Djed je znao reći da su tada svi komšije bili kao jedna porodica. Danas imamo internet i možemo razgovarati s cijelim svijetom, ali ponekad ne znamo ni ko živi u stanu pored. Mislim da su tada odnosi bili bolji, a danas su bolje mogućnosti.' }),
      R('free_conversation', 'Your older neighbour, gospođa Hodžić, says young people today have it too easy. Respond politely and give your view. // Deine ältere Nachbarin sagt, die Jugend habe es heute zu leicht. Antworte höflich. // Yaşlı komşunuz gençlerin bugün işinin çok kolay olduğunu söylüyor. Kibarca karşılık verin.', [
        ['Gospođa Hodžić', 'Vi mladi danas imate sve. Mi nismo imali ni pola toga.', 'You young people have everything today. We didn’t have half of that. // Ihr Jungen habt heute alles. Wir hatten nicht mal die Hälfte. // Siz gençlerin bugün her şeyi var. Bizim yarısı bile yoktu.'],
        ['Ti', '…', true],
        ['Gospođa Hodžić', 'Možda ste u pravu. A šta je vama najteže?', 'Maybe you’re right. And what is hardest for you? // Vielleicht haben Sie recht. Und was ist für Sie am schwersten? // Belki haklısınız. Peki sizin için en zor olan ne?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  10: {
    i: 'Review: family words, collective numbers, habitual past. // Wiederholung: Familie, Sammelzahlen, Gewohnheiten in der Vergangenheit. // Tekrar: aile kelimeleri, topluluk sayıları, geçmiş alışkanlıklar.',
    r: '*', xm: 6,
    s: [
      s('Kad smo bili mali, nas četvero bismo se svako veče tukli oko daljinskog.', 'When we were little, the four of us would fight over the remote every evening. // Als wir klein waren, stritten wir vier uns jeden Abend um die Fernbedienung. // Küçükken dördümüz her akşam kumanda için kavga ederdik.', 'nas četvero', { alt: ['Kad smo bili mali, nas četvoro bismo se svako veče tukli oko daljinskog.'] }),
    ],
    xa: 't0',
    x: [
      C('case_selection', 'U autu su sjedila ___ muškaraca. // … // …', ['dvojica', 'dvoje', 'dva'], 0, { i: FORM, x: 'muškaraca is genitive plural → dvojica (men only). Compare: dva muškarca. // Gen. Pl. → dvojica; vgl. dva muškarca. // Çoğul tamlayan → dvojica; karş. dva muškarca.' }),
      C('tense_selection', 'Djed ___ sjediti u bašti satima. // … // …', ['je znao', 'je znala', 'bi znao je'], 0, { i: FORM }),
      I('translate_sentence', 'Translate: “As children we used to spend summers at our grandma’s.” // Übersetze: „Als Kinder verbrachten wir die Sommer bei der Oma.“ // Çevirin: “Çocukken yazları büyükannemizde geçirirdik.”', 'Kao djeca smo ljeta provodili kod nane.|Kao djeca smo ljeta provodili kod bake.|Kao djeca bismo ljeta provodili kod nane.|Kao djeca bismo ljeta provodili kod bake.'),
      C('listen_select', 'What did Selma’s grandfather do every morning? // Was tat Selmas Opa jeden Morgen? // Selma’nın dedesi her sabah ne yapardı?', ['He went for a walk and bought bread. // Er ging spazieren und kaufte Brot. // Yürüyüşe çıkıp ekmek alırdı.', 'He read the newspaper in bed. // Er las im Bett Zeitung. // Yatakta gazete okurdu.', 'He drove to work. // Er fuhr zur Arbeit. // İşe arabayla giderdi.'], 0, { i: LISTEN, a: 'Moj djed je svako jutro ustajao u šest. Prvo bi popio kahvu, a onda bi otišao u šetnju i usput kupio hljeb za cijelu kuću. Nikad nije propustio nijedan dan.' }),
      R('interactive_conversation', 'Ask an older relative about their childhood. Ask at least three questions. // Frag einen älteren Verwandten nach seiner Kindheit. // Yaşlı bir akrabanıza çocukluğunu sorun.', [
        ['Nana', 'Šta te zanima, dijete?', 'What would you like to know, my child? // Was möchtest du wissen, Kind? // Ne merak ediyorsun, yavrum?'],
        ['Ti', '…', true],
        ['Nana', 'E, to je bilo davno. Igrali smo se na livadi, nismo imali igračke kao vi.', 'Oh, that was long ago. We played in the meadow, we didn’t have toys like you. // Ach, das ist lange her. Wir spielten auf der Wiese, Spielzeug wie ihr hatten wir nicht. // Ah, o çok eskidendi. Çayırda oynardık, sizinki gibi oyuncaklarımız yoktu.'],
        ['Ti', '…', true],
        ['Nana', 'Šta još hoćeš da znaš?', 'What else do you want to know? // Was willst du noch wissen? // Başka ne bilmek istiyorsun?'],
        ['Ti', '…', true],
      ]),
    ],
  },
};
