const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  1: {
    i: 'Values and behaviour. // Değerler ve davranışlar. // Vrijednosti i ponašanje.',
    v: [
      n('Wert', 'm', 'die Werte', 'value // değer // vrijednost'),
      n('Verhalten', 'n', '(kein Plural)', 'behaviour // davranış // ponašanje'),
      n('Gastfreundschaft', 'f', '(kein Plural)', 'hospitality // misafirperverlik // gostoprimstvo'),
      n('Pünktlichkeit', 'f', '(kein Plural)', 'punctuality // dakiklik // tačnost'),
      n('Respekt', 'm', '(kein Plural)', 'respect // saygı // poštovanje'),
      n('Vorurteil', 'n', 'die Vorurteile', 'prejudice // önyargı // predrasuda'),
      n('Klischee', 'n', 'die Klischees', 'cliché|stereotype // klişe // kliše'),
      n('Gewohnheit', 'f', 'die Gewohnheiten', 'habit|custom // alışkanlık // navika'),
      w('zurückhaltend', 'adjective', 'reserved // çekingen, mesafeli // suzdržan'),
      w('herzlich', 'adjective', 'warm|cordial // içten, sıcak // srdačan'),
    ],
    r: 'puenktlich hoeflich direkt',
    s: [
      s('Gastfreundschaft ist in meiner Familie sehr wichtig.', 'Hospitality is very important in my family. // Misafirperverlik ailemde çok önemli. // Gostoprimstvo je u mojoj porodici jako važno.', 'Gastfreundschaft'),
      s('Am Anfang fand ich die Leute hier ziemlich zurückhaltend.', 'At first I found the people here rather reserved. // Başta buradaki insanları oldukça mesafeli buldum. // Na početku su mi ljudi ovdje bili prilično suzdržani.', 'zurückhaltend'),
      s('Viele Klischees stimmen nur zum Teil.', 'Many stereotypes are only partly true. // Birçok klişe sadece kısmen doğru. // Mnogi klišeji su samo djelimično tačni.', 'Klischees'),
    ],
    x: [
      M('word_matching', [['zurückhaltend', 'herzlich'], ['pünktlich', 'unpünktlich'], ['das Vorurteil', 'die Offenheit'], ['höflich', 'unhöflich']], { ins: 'Match the opposites. // Zıtları eşleştirin. // Spojite suprotnosti.' }),
      C('vocabulary_in_context', 'Sie sagt, alle Deutschen sind kalt. Das ist ein ___.', ['Vorurteil', 'Wert', 'Respekt'], 0),
      K('word_categorization', [['Wert', ['Ehrlichkeit', 'Respekt', 'Gastfreundschaft']], ['Verhalten', ['die Schuhe ausziehen', 'pünktlich kommen', 'Hände schütteln']]]),
    ],
  },
  2: {
    i: 'Between two cultures. // İki kültür arasında. // Između dvije kulture.',
    v: [n('Heimat', 'f', '(kein Plural)', 'homeland // memleket, yurt // domovina'), n('Zugehörigkeit', 'f', '(kein Plural)', 'belonging // aidiyet // pripadnost')],
    r: 'wert gewohnheit klischee',
    rd: rd('Zwischen zwei Kulturen', 'essay', `
„Wo kommst du eigentlich her?" Diese Frage hört Lejla Osmanović (27) ständig. Geboren wurde sie in Ulm, ihre Eltern kamen 1993 als Kriegsflüchtlinge aus Bosnien. „Wenn ich sage ‚aus Ulm', fragen die Leute: ‚Nein, ich meine, wo kommst du wirklich her?'"

In Deutschland ist Lejla oft „die Bosnierin". Im Sommer in Bihać, bei der Familie, ist sie „die Deutsche". „Meine Cousinen lachen, weil ich immer pünktlich bin und Termine im Kalender eintrage", erzählt sie. „Und hier wundern sich meine Kollegen, dass ich bei jedem Besuch Essen mitbringe und dreimal ‚Nein, danke' sage, bevor ich etwas annehme."

Je älter sie wird, desto entspannter sieht sie das. „Früher dachte ich, ich muss mich entscheiden. Heute weiß ich: Ich habe zwei Heimaten. Das ist kein Problem, sondern ein Reichtum."

Ähnlich geht es Murat Kaya (34) aus Wien. Er arbeitet als Lehrer und sagt: „Viele meiner Schüler leben zwischen zwei oder drei Kulturen. Je mehr Sprachen sie sprechen, desto mehr Perspektiven haben sie." Trotzdem kennt auch er das Gefühl, nirgends ganz dazuzugehören. „Wenn ich in Istanbul Türkisch spreche, hört man meinen österreichischen Akzent."

Wissenschaftler sprechen von „hybriden Identitäten". Menschen wie Lejla und Murat mischen Gewohnheiten, Werte und Sprachen aus verschiedenen Kulturen – und schaffen so etwas Neues.`,
      [['der Kriegsflüchtling', 'war refugee // savaş mültecisi // ratna izbjeglica'], ['sich wundern', 'to be surprised // şaşırmak // čuditi se'], ['der Reichtum', 'wealth, richness // zenginlik // bogatstvo'], ['nirgends', 'nowhere // hiçbir yerde // nigdje'], ['dazugehören', 'to belong // ait olmak // pripadati']],
      [
        q('main_idea', 'Worum geht es in dem Text?', ['um Menschen, die zwischen zwei Kulturen leben', 'um die Geschichte Bosniens', 'um eine Schule in Wien'], 0),
        q('specific_information', 'Warum lachen Lejlas Cousinen?', ['weil sie immer pünktlich ist und alles im Kalender einträgt', 'weil sie kein Bosnisch spricht', 'weil sie zu viel Essen mitbringt'], 0),
        TF('Lejla glaubt heute, dass sie sich für eine Kultur entscheiden muss.', false),
        q('mc_comprehension', 'Was sagt Murat über seine Schüler?', ['Je mehr Sprachen sie sprechen, desto mehr Perspektiven haben sie.', 'Sie sprechen nur Deutsch.', 'Sie haben keine Probleme.'], 0),
        q('contextual_vocabulary', '„Das ist kein Problem, sondern ein Reichtum." Lejla meint:', ['Zwei Kulturen zu haben ist etwas Positives.', 'Sie ist reich.', 'Sie hat viele Probleme.'], 0),
      ]),
    x: [
      W('open_question', 'Do you know the feeling of living between two cultures? Write about yourself or someone you know (60–80 words). // İki kültür arasında yaşama duygusunu biliyor musunuz? Kendiniz ya da tanıdığınız biri hakkında yazın (60–80 sözcük). // Poznajete li osjećaj života između dvije kulture? Pišite o sebi ili nekome koga poznajete (60–80 riječi).', 60, 80, ['grammar', 'coherence', 'task'],
        'Ja, das Gefühl kenne ich. Ich lebe seit acht Jahren in Deutschland. Wenn ich in der Türkei bin, sagen meine Freunde, dass ich „deutsch" geworden bin, weil ich immer pünktlich bin. Hier in Deutschland bin ich „der Türke". Je länger ich hier lebe, desto mehr merke ich, dass ich etwas von beiden Kulturen habe. Das finde ich inzwischen schön.', []),
    ],
  },
  3: {
    i: 'je … desto / umso: the more …, the more … // je … desto / umso: ne kadar …, o kadar … // je … desto / umso: što više …, to više …',
    g: ['de-g-je-desto', 'je + comparative … desto/umso + comparative expresses that two things change together. The je-clause is a subordinate clause (verb at the end); the desto-part is followed directly by the verb (inversion): Je länger ich hier lebe, desto besser verstehe ich die Leute. Je mehr du übst, umso sicherer wirst du. With nouns: Je mehr Sprachen man spricht, desto mehr Freunde hat man. // je + üstünlük … desto/umso + üstünlük iki şeyin birlikte değiştiğini anlatır. je-cümlesi yan cümledir (fiil sonda); desto kısmından hemen sonra fiil gelir: Je länger ich hier lebe, desto besser verstehe ich die Leute. Je mehr du übst, umso sicherer wirst du. // je + komparativ … desto/umso + komparativ izražava da se dvije stvari mijenjaju zajedno. je-rečenica je zavisna (glagol na kraju); poslije desto-dijela odmah dolazi glagol: Je länger ich hier lebe, desto besser verstehe ich die Leute. Je mehr du übst, umso sicherer wirst du.',
      [['Je öfter ich Deutsch spreche, desto weniger Angst habe ich.', 'The more often I speak German, the less afraid I am. // Ne kadar sık Almanca konuşursam o kadar az korkuyorum. // Što češće govorim njemački, to se manje bojim.']]],
    r: 'mehr besser',
    s: [
      s('Je länger ich hier lebe, desto besser verstehe ich die Leute.', 'The longer I live here, the better I understand the people. // Burada ne kadar uzun yaşarsam insanları o kadar iyi anlıyorum. // Što duže živim ovdje, to bolje razumijem ljude.', 'desto'),
      s('Je mehr du übst, umso sicherer wirst du.', 'The more you practise, the more confident you become. // Ne kadar çok pratik yaparsan o kadar emin olursun. // Što više vježbaš, to si sigurniji.', 'umso'),
      s('Je früher wir losfahren, desto weniger Stau gibt es.', 'The earlier we leave, the less traffic there is. // Ne kadar erken yola çıkarsak o kadar az trafik olur. // Što ranije krenemo, to je manje gužve.', 'Je früher'),
    ],
    x: [
      I('sentence_transformation', 'Bilden Sie einen Satz mit je … desto: Man liest viel. Der Wortschatz wird groß.', ['Je mehr man liest, desto größer wird der Wortschatz.', 'Je mehr man liest, umso größer wird der Wortschatz.']),
      O('word_ordering', 'The older my grandmother gets, the more she talks about Sarajevo. // Büyükannem yaşlandıkça Saraybosna\'dan daha çok bahsediyor. // Što je baka starija, to više priča o Sarajevu.', 'Je || älter || meine || Oma || wird || , || desto || mehr || erzählt || sie || von || Sarajevo'),
      Z('multiple_blanks', 'Je ___ (gut) das Wetter ist, desto ___ (viel) Leute sind im Park.', [['besser'], ['mehr']]),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Je mehr ich arbeite, desto müder bin ich.', 'Je mehr ich arbeite, desto ich bin müder.', 'Je ich mehr arbeite, desto müder bin ich.'], 0),
    ],
  },
  4: {
    i: 'Invited to dinner at the Webers\'. // Weber ailesine yemeğe davetli. // Pozvani na večeru kod Weberovih.',
    v: [n('Gastgeber', 'm', 'die Gastgeber', 'host // ev sahibi // domaćin', { f: 'Gastgeberin' }), n('Mitbringsel', 'n', 'die Mitbringsel', 'small gift (for host) // küçük hediye // mali poklon (za domaćina)'), w('Greif zu!', 'phrase', 'Help yourself! // Buyur, al! // Posluži se!', { id: 'greif-zu' })],
    r: 'gastfreundschaft puenktlichkeit',
    d: dl('Bei Familie Weber eingeladen // Weber ailesine davetli // Pozvani kod Weberovih', 'Elif and her husband Can are invited to their German neighbours for dinner for the first time. // Elif ve eşi Can ilk kez Alman komşularına akşam yemeğine davetli. // Elif i njen muž Can prvi put su pozvani na večeru kod njemačkih komšija.', [
      ['Frau Weber', 'Ach, wie schön, dass Sie da sind! Pünktlich auf die Minute!', 'Oh, how lovely that you\'re here! On the dot! // Ah, gelmeniz ne güzel! Tam vaktinde! // Ah, kako lijepo da ste došli! Tačno u minut!'],
      ['Elif', 'Guten Abend! Hier, wir haben eine Kleinigkeit mitgebracht – Baklava, selbst gemacht.', 'Good evening! Here, we\'ve brought a little something – homemade baklava. // İyi akşamlar! Buyurun, küçük bir şey getirdik – ev yapımı baklava. // Dobro veče! Evo, donijeli smo sitnicu – domaću baklavu.'],
      ['Herr Weber', 'Oh, vielen Dank! Das sieht fantastisch aus. Kommen Sie rein, Sie können die Schuhe anlassen.', 'Oh, thank you very much! That looks fantastic. Come in, you can keep your shoes on. // Ah, çok teşekkürler! Harika görünüyor. Buyurun, ayakkabılarınızı çıkarmanıza gerek yok. // Oh, hvala vam puno! Izgleda fantastično. Uđite, možete ostati u cipelama.'],
      ['Can', '(leise zu Elif) Schuhe anlassen? In der Wohnung?', '(quietly to Elif) Keep our shoes on? In the flat? // (Elif\'e alçak sesle) Ayakkabılarla mı? Evin içinde? // (tiho Elif) U cipelama? U stanu?'],
      ['Frau Weber', 'Möchten Sie noch etwas Salat? Greifen Sie ruhig zu!', 'Would you like some more salad? Do help yourselves! // Biraz daha salata ister misiniz? Lütfen alın! // Želite li još salate? Slobodno se poslužite!'],
      ['Elif', 'Nein, danke, ich bin satt.', 'No, thank you, I\'m full. // Hayır, teşekkürler, doydum. // Ne, hvala, sita sam.'],
      ['Frau Weber', 'Gut, dann räume ich ab.', 'All right, then I\'ll clear the table. // Tamam, o zaman masayı topluyorum. // Dobro, onda ću skloniti.'],
      ['Can', '(später, auf dem Heimweg) Bei uns hätte die Gastgeberin dreimal gefragt! Ich hatte eigentlich noch Hunger.', '(later, on the way home) At home the hostess would have asked three times! I was actually still hungry. // (sonra, eve dönüş yolunda) Bizde ev sahibi üç kez sorardı! Aslında hâlâ açtım. // (kasnije, na putu kući) Kod nas bi domaćica pitala tri puta! Ja sam zapravo još bio gladan.'],
      ['Elif', 'Je länger wir hier wohnen, desto besser lerne ich: In Deutschland ist ein Nein ein Nein. Nächstes Mal sagst du einfach gleich Ja!', 'The longer we live here, the better I learn: in Germany no means no. Next time just say yes straight away! // Burada ne kadar uzun yaşarsak o kadar iyi öğreniyorum: Almanya\'da hayır hayırdır. Bir dahaki sefere hemen evet de! // Što duže živimo ovdje, to bolje učim: u Njemačkoj ne znači ne. Sljedeći put jednostavno odmah reci da!'],
    ]),
    x: [
      C('dialogue_comprehension', 'Was überrascht Can bei den Webers?', ['dass man die Schuhe anlassen kann', 'dass es Salat gibt', 'dass die Webers pünktlich sind'], 0),
      C('dialogue_comprehension', 'Warum hatte Can am Ende noch Hunger?', ['Er hat aus Höflichkeit Nein gesagt, und Frau Weber hat nicht noch einmal gefragt.', 'Es gab zu wenig Essen.', 'Er mochte das Essen nicht.'], 0),
      C('speaker_intention', 'Was meint Elif mit „In Deutschland ist ein Nein ein Nein"?', ['Man nimmt die Antwort wörtlich und fragt nicht nochmal.', 'Deutsche sagen oft Nein.', 'Man darf nicht Nein sagen.'], 0),
      R('roleplay', 'You are a guest at a German family\'s dinner. // Bir Alman ailesinin akşam yemeğinde misafirsiniz. // Gost ste na večeri kod njemačke porodice.', [
        ['Gastgeberin', 'Herzlich willkommen! Kommen Sie rein.', 'Welcome! Come in. // Hoş geldiniz! Buyurun. // Dobro došli! Uđite.'],
        LT(['Vielen Dank für die Einladung! Hier, ein paar Blumen für Sie.', 'Hallo. Wo ist das Essen?', 'Ja.'], 0),
        ['Gastgeberin', 'Wie lieb! Möchten Sie noch etwas Suppe?', 'How kind! Would you like some more soup? // Ne kadar naziksiniz! Biraz daha çorba ister misiniz? // Kako lijepo! Želite li još supe?'],
        LT(['Ja, gern, sie schmeckt wirklich sehr gut!', 'Nein. Nein. Nein … na gut, ja.', 'Die Suppe ist kalt.'], 0),
      ]),
    ],
  },
  5: {
    i: 'Stereotypes put to the test. // Klişeler test ediliyor. // Klišeji na provjeri.',
    g: ['de-g-je-desto', 'Listen for je … desto in the podcast: Je besser man jemanden kennt, desto weniger stimmen die Klischees. // Podcast\'te je … desto\'ya dikkat edin: Je besser man jemanden kennt, desto weniger stimmen die Klischees. // Obratite pažnju na je … desto u podcastu: Je besser man jemanden kennt, desto weniger stimmen die Klischees.',
      [['Je besser man jemanden kennt, desto weniger stimmen die Klischees.', 'The better you know someone, the less the stereotypes are true. // Birini ne kadar iyi tanırsanız klişeler o kadar az tutar. // Što nekoga bolje poznaješ, to su klišeji manje tačni.']]],
    v: [n('Umfrage', 'f', 'die Umfragen', 'survey // anket // anketa'), w('pauschal', 'adjective', 'sweeping|general // genelleyici // paušalno|uopšteno')],
    r: 'klischee vorurteil',
    d: dl('Klischees im Test // Klişeler testte // Klišeji na testu', 'Podcast "Deutschland verstehen": hosts Ben and Dilara test stereotypes. // "Deutschland verstehen" podcast\'i: sunucular Ben ve Dilara klişeleri test ediyor. // Podcast "Deutschland verstehen": voditelji Ben i Dilara testiraju klišeje.', [
      ['Ben', 'Klischee Nummer eins: Die Deutschen sind immer pünktlich. Dilara, stimmt das?', 'Stereotype number one: Germans are always punctual. Dilara, is that true? // Bir numaralı klişe: Almanlar her zaman dakiktir. Dilara, doğru mu? // Kliše broj jedan: Nijemci su uvijek tačni. Dilara, je li to tačno?'],
      ['Dilara', 'Na ja, bist du schon mal mit der Deutschen Bahn gefahren? (lacht) Aber im Ernst: Bei Terminen ja. In einer Umfrage haben über 80 Prozent gesagt, dass sie Unpünktlichkeit unhöflich finden.', 'Well, have you ever travelled with Deutsche Bahn? (laughs) But seriously: for appointments, yes. In a survey over 80 percent said they find lateness impolite. // Şey, hiç Deutsche Bahn ile yolculuk ettin mi? (güler) Ama ciddi olarak: Randevularda evet. Bir ankette yüzde 80\'den fazlası geç kalmayı kabalık olarak gördüğünü söyledi. // Pa, jesi li se ikad vozio Deutsche Bahnom? (smije se) Ali ozbiljno: kod termina da. U jednoj anketi preko 80 posto je reklo da kašnjenje smatra nepristojnim.'],
      ['Ben', 'Klischee zwei: Türken und Bosnier sind besonders gastfreundlich.', 'Stereotype two: Turks and Bosnians are especially hospitable. // İkinci klişe: Türkler ve Boşnaklar özellikle misafirperverdir. // Kliše dva: Turci i Bosanci su posebno gostoljubivi.'],
      ['Dilara', 'Das ist ein positives Klischee, aber es ist trotzdem ein Klischee. Klar, bei meiner Oma bekommt man immer Tee und viel zu viel Essen. Aber ich kenne auch Deutsche, die unglaublich gastfreundlich sind.', 'That\'s a positive stereotype, but it\'s still a stereotype. Sure, at my grandma\'s you always get tea and far too much food. But I also know Germans who are incredibly hospitable. // Bu olumlu bir klişe ama yine de bir klişe. Tabii, anneannemde her zaman çay ve aşırı fazla yemek olur. Ama inanılmaz misafirperver Almanlar da tanıyorum. // To je pozitivan kliše, ali je ipak kliše. Naravno, kod moje nane uvijek dobiješ čaj i previše hrane. Ali poznajem i Nijemce koji su nevjerovatno gostoljubivi.'],
      ['Ben', 'Und was ist das Problem mit Klischees?', 'And what\'s the problem with stereotypes? // Peki klişelerin sorunu ne? // A u čemu je problem s klišejima?'],
      ['Dilara', 'Sie sind zu pauschal. Je besser man jemanden kennt, desto weniger stimmen die Klischees. Am Ende ist jeder Mensch einfach ein Mensch – mit seinen eigenen Macken.', 'They\'re too sweeping. The better you know someone, the less the stereotypes are true. In the end everyone is simply a person – with their own quirks. // Çok genelleyiciler. Birini ne kadar iyi tanırsanız klişeler o kadar az tutar. Sonunda herkes sadece bir insan – kendi tuhaflıklarıyla. // Previše su uopšteni. Što nekoga bolje poznaješ, to su klišeji manje tačni. Na kraju je svaki čovjek jednostavno čovjek – sa svojim mušicama.'],
    ]),
    x: [
      C('extended_listening', 'Wie viele Deutsche finden Unpünktlichkeit laut Umfrage unhöflich?', ['über 80 Prozent', 'etwa 50 Prozent', 'unter 20 Prozent'], 0),
      C('extended_listening', 'Was sagt Dilara über positive Klischees?', ['Sie sind trotzdem Klischees.', 'Sie stimmen immer.', 'Sie sind kein Problem.'], 0),
      Z('listen_complete', 'Je besser man jemanden kennt, ___ weniger stimmen die Klischees.', ['desto'], null, { audio: 'Je besser man jemanden kennt, desto weniger stimmen die Klischees.' }),
      C('speaker_intention', 'Warum erwähnt Dilara die Deutsche Bahn?', ['als Witz, weil Züge oft Verspätung haben', 'weil sie bei der Bahn arbeitet', 'um die Bahn zu loben'], 0),
    ],
  },
  6: {
    i: 'Speaking plainly: directness in German. // Açık konuşmak: Almancada doğrudanlık. // Govoriti otvoreno: direktnost u njemačkom.',
    v: [w('Klartext reden', 'phrase', 'to speak plainly // açık konuşmak // govoriti otvoreno', { id: 'klartext-reden' }), w('ehrlich', 'adjective', 'honest // dürüst // iskren'), w('taktvoll', 'adjective', 'tactful // nazik, düşünceli // taktičan')],
    r: 'direkt indirekt kritik',
    rd: rd('Klartext reden', 'culture', `
„Dein Kuchen ist zu trocken." – Für viele Menschen aus der Türkei oder vom Balkan wäre so ein Satz bei einem Besuch undenkbar. In Deutschland hört man ihn manchmal sogar unter Freunden. Ist das unhöflich?

Kommunikationswissenschaftler sagen: Nicht unbedingt. In der deutschen Kultur gilt Ehrlichkeit als Zeichen von Respekt. Wer offen sagt, was er denkt, nimmt den anderen ernst. Diplomatische Umwege dagegen können als unehrlich oder sogar als manipulativ empfunden werden.

Ein Beispiel aus dem Büro: Eine bosnische Mitarbeiterin fragt ihren Chef: „Wäre es vielleicht möglich, dass ich am Freitag etwas früher gehe, wenn es nicht stört?" Der Chef antwortet: „Nein, Freitag geht nicht." Für sie klingt das hart. Für ihn ist es einfach eine klare Information.

Allerdings: Auch Deutsche mögen keine Unhöflichkeit. Der Unterschied liegt eher darin, wie man Kritik verpackt. Typisch deutsch ist es, die Sache klar zu benennen, aber freundlich im Ton zu bleiben: „Der Kuchen ist ein bisschen trocken – aber der Geschmack ist toll!"

Und in Österreich? Dort gilt man mit zu viel Klartext schnell als „Piefke" – ein nicht ganz freundliches Wort für Deutsche. Wiener verpacken Kritik gern charmant und mit Humor. Je weiter man nach Süden kommt, desto indirekter wird die Kommunikation, sagen viele.`,
      [['undenkbar', 'unthinkable // düşünülemez // nezamislivo'], ['der Umweg', 'detour // dolambaçlı yol // zaobilaznica'], ['empfinden', 'to perceive, to feel // algılamak, hissetmek // doživjeti'], ['verpacken', 'to wrap, to package // paketlemek, sunmak // upakovati'], ['benennen', 'to name // adlandırmak // imenovati']],
      [
        q('main_idea', 'Was ist die Hauptaussage des Textes?', ['Direkte Kritik ist in Deutschland oft ein Zeichen von Ehrlichkeit, nicht von Unhöflichkeit.', 'Deutsche sind unhöflich.', 'Man darf in Deutschland nie kritisieren.'], 0),
        q('mc_comprehension', 'Wie wirkt die Antwort des Chefs auf die bosnische Mitarbeiterin?', ['hart', 'lustig', 'unehrlich'], 0),
        TF('In Österreich ist man noch direkter als in Deutschland.', false),
        q('specific_information', 'Wie verpacken Wiener Kritik?', ['charmant und mit Humor', 'sehr direkt', 'gar nicht'], 0),
      ]),
    x: [
      K('word_categorization', [['direkt', ['Das ist falsch.', 'Freitag geht nicht.', 'Der Kuchen ist zu trocken.']], ['indirekt', ['Hm, das ist vielleicht nicht ganz ideal …', 'Wir schauen mal.', 'Wäre es eventuell möglich …?']]]),
      I('sentence_transformation', 'Machen Sie diese Kritik taktvoller: „Deine Präsentation war langweilig."', ['Deine Präsentation war interessant, aber vielleicht ein bisschen lang.', 'Die Präsentation könnte etwas lebendiger sein.']),
    ],
  },
  7: {
    i: 'Comparing cultures with comparatives. // Üstünlük yapılarıyla kültürleri karşılaştırmak. // Poređenje kultura komparativom.',
    g: ['de-g-comparison', 'Comparisons: Komparativ + als (In der Türkei isst man später als in Deutschland), so/genauso + Positiv + wie (In Bosnien trinkt man genauso viel Kaffee wie in Österreich), nicht so … wie. Superlativ: am + -sten (Am liebsten esse ich …), der/die/das + -ste (Das ist der wichtigste Feiertag). Irregular: gut – besser – am besten; viel – mehr – am meisten; gern – lieber – am liebsten; hoch – höher – am höchsten. // Karşılaştırma: Komparativ + als (In der Türkei isst man später als in Deutschland), so/genauso + yalın + wie, nicht so … wie. Superlativ: am + -sten, der/die/das + -ste. Düzensiz: gut – besser – am besten; viel – mehr – am meisten; gern – lieber – am liebsten. // Poređenje: komparativ + als (In der Türkei isst man später als in Deutschland), so/genauso + pozitiv + wie, nicht so … wie. Superlativ: am + -sten, der/die/das + -ste. Nepravilno: gut – besser – am besten; viel – mehr – am meisten; gern – lieber – am liebsten.',
      [['In Sarajevo trinkt man genauso viel Kaffee wie in Wien, aber man sitzt länger.', 'In Sarajevo people drink just as much coffee as in Vienna, but they sit longer. // Saraybosna\'da Viyana kadar kahve içilir ama daha uzun oturulur. // U Sarajevu se pije jednako mnogo kafe kao u Beču, ali se duže sjedi.']]],
    r: 'gewohnheit wert',
    s: [
      s('In der Türkei isst man später zu Abend als in Deutschland.', 'In Turkey people have dinner later than in Germany. // Türkiye\'de akşam yemeği Almanya\'dakinden daha geç yenir. // U Turskoj se večera kasnije nego u Njemačkoj.', 'später'),
      s('Familienfeste sind bei uns viel größer als hier.', 'Family celebrations are much bigger at home than here. // Bizde aile kutlamaları buradakinden çok daha büyüktür. // Porodična slavlja su kod nas mnogo veća nego ovdje.', 'größer'),
      s('Der wichtigste Feiertag in Deutschland ist für viele Weihnachten.', 'For many people the most important holiday in Germany is Christmas. // Almanya\'da birçok kişi için en önemli bayram Noel\'dir. // Za mnoge je najvažniji praznik u Njemačkoj Božić.', 'wichtigste'),
    ],
    x: [
      Z('multiple_blanks', 'In Bosnien ist der Kaffee stärker ___ in Deutschland. Die Leute sind genauso freundlich ___ hier. Am ___ (gern) trinke ich Kaffee mit meiner Mutter.', [['als', ['als', 'wie', 'dann']], ['wie', ['wie', 'als', 'so']], ['liebsten']]),
      I('sentence_transformation', 'Vergleichen Sie: Wien hat 2 Millionen Einwohner, Graz 300 000. (groß)', ['Wien ist größer als Graz.', 'Graz ist nicht so groß wie Wien.', 'Graz ist kleiner als Wien.']),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['In Deutschland gibt es mehr Regeln als in meiner Heimat.', 'In Deutschland gibt es mehr Regeln wie in meiner Heimat.', 'In Deutschland gibt es mehrere Regeln als in meiner Heimat als.'], 0),
      M('word_matching', [['gut', 'am besten'], ['viel', 'am meisten'], ['gern', 'am liebsten'], ['hoch', 'am höchsten']]),
    ],
  },
  8: {
    i: 'My culture shock. // Kültür şokum. // Moj kulturološki šok.',
    g: ['de-g-je-desto', 'Use je … desto to describe how your feelings changed over time: Je länger ich hier war, desto mehr habe ich mich daran gewöhnt. // Duygularınızın zamanla nasıl değiştiğini anlatmak için je … desto kullanın: Je länger ich hier war, desto mehr habe ich mich daran gewöhnt. // Koristite je … desto da opišete kako su se vaši osjećaji mijenjali: Je länger ich hier war, desto mehr habe ich mich daran gewöhnt.',
      [['Je besser mein Deutsch wurde, umso wohler habe ich mich gefühlt.', 'The better my German got, the more comfortable I felt. // Almancam iyileştikçe kendimi daha rahat hissettim. // Što mi je njemački bio bolji, to sam se bolje osjećao.']]],
    v: [n('Kulturschock', 'm', 'die Kulturschocks', 'culture shock // kültür şoku // kulturološki šok'), vb('sich gewöhnen an', 'gewöhnt sich an|gewöhnte sich an|hat sich gewöhnt an', 'to get used to // -e alışmak // naviknuti se na', { id: 'sich-gewoehnen-an' })],
    r: 'gewohnheit klischee zurueckhaltend',
    x: [
      P('presentation', { q: 'Talk for 1–2 minutes about a culture shock you experienced (in a German-speaking country or elsewhere): what surprised you, how you felt, how it changed. Use je … desto at least once and two comparisons. // Yaşadığınız bir kültür şokunu 1–2 dakika anlatın (Almanca konuşulan bir ülkede ya da başka bir yerde): sizi ne şaşırttı, nasıl hissettiniz, nasıl değişti. En az bir kez je … desto ve iki karşılaştırma kullanın. // Govorite 1–2 minute o kulturološkom šoku koji ste doživjeli: šta vas je iznenadilo, kako ste se osjećali, kako se to promijenilo. Koristite bar jednom je … desto i dva poređenja.', model: 'Mein größter Kulturschock in Deutschland war der Sonntag. In Istanbul sind am Sonntag alle Geschäfte offen, und die Straßen sind voller als unter der Woche. Hier war am ersten Sonntag alles geschlossen, und es war so still, dass ich dachte, etwas Schlimmes ist passiert. Ich hatte nichts im Kühlschrank und musste zur Tankstelle gehen. Je länger ich hier lebe, desto mehr mag ich den ruhigen Sonntag. Heute gehe ich spazieren oder treffe Freunde – das ist viel entspannter als Einkaufen.' }),
      P('answer_spoken_question', { q: 'Woran haben Sie sich in Deutschland, Österreich oder der Schweiz am schwersten gewöhnt?', model: 'Am schwersten habe ich mich an das Wetter gewöhnt. Im Winter ist es hier viel dunkler als in Mostar.' }),
    ],
  },
  9: {
    i: 'Comparing two countries in writing. // İki ülkeyi yazılı olarak karşılaştırmak. // Pisano poređenje dvije zemlje.',
    g: ['de-g-comparison', 'A comparison text needs Komparativ + als, (genauso) … wie, Superlativ, and connectors like während, im Gegensatz zu, dagegen. Add je … desto for a conclusion. // Bir karşılaştırma metni Komparativ + als, (genauso) … wie, Superlativ ve während, im Gegensatz zu, dagegen gibi bağlaçlar gerektirir. Sonuç için je … desto ekleyin. // Tekst poređenja treba komparativ + als, (genauso) … wie, superlativ i veznike kao während, im Gegensatz zu, dagegen. Za zaključak dodajte je … desto.',
      [['Im Gegensatz zu Deutschland feiert man in der Türkei Hochzeiten mit Hunderten von Gästen.', 'Unlike in Germany, in Turkey weddings are celebrated with hundreds of guests. // Almanya\'nın aksine Türkiye\'de düğünler yüzlerce misafirle kutlanır. // Za razliku od Njemačke, u Turskoj se vjenčanja slave sa stotinama gostiju.']]],
    v: [w('im Gegensatz zu', 'phrase', 'in contrast to // -in aksine // za razliku od', { id: 'im-gegensatz-zu' }), w('dagegen', 'adverb', 'on the other hand|against it // buna karşın // s druge strane|protiv toga')],
    r: 'wert gewohnheit gastfreundschaft',
    x: [
      W('essay', 'Compare your home country with Germany, Austria or Switzerland (110–140 words): choose 2–3 areas (e.g. family, food, work, free time). Use comparatives, superlatives, genauso … wie, and finish with a sentence with je … desto. // Memleketinizi Almanya, Avusturya veya İsviçre ile karşılaştırın (110–140 sözcük): 2–3 alan seçin (örn. aile, yemek, iş, boş zaman). Üstünlük yapıları, en üstünlük, genauso … wie kullanın ve je … desto ile bir cümleyle bitirin. // Uporedite svoju zemlju s Njemačkom, Austrijom ili Švicarskom (110–140 riječi): izaberite 2–3 oblasti (npr. porodica, hrana, posao, slobodno vrijeme). Koristite komparativ, superlativ, genauso … wie i završite rečenicom s je … desto.', 110, 140, ['grammar', 'coherence', 'structure', 'task'],
        'Ich komme aus Bosnien und lebe seit fünf Jahren in Österreich. Die beiden Länder sind Nachbarn, aber es gibt viele Unterschiede.\n\nIn Bosnien ist die Familie wichtiger als fast alles andere. Man sieht die Großeltern, Tanten und Cousins viel öfter als in Österreich, wo die Familien kleiner und die Wege länger sind. Im Gegensatz zu Bosnien ruft man hier vorher an, bevor man jemanden besucht.\n\nBeim Essen sind die Länder sich ähnlicher, als man denkt: Gulasch und Strudel gibt es in beiden Ländern, und der Kaffee ist in Wien genauso wichtig wie in Sarajevo. In Bosnien sitzt man dagegen länger zusammen.\n\nAm meisten vermisse ich die spontanen Besuche. Aber je länger ich hier wohne, desto mehr schätze ich die Ruhe und die Ordnung.',
        ['introduction // giriş // uvod', '2–3 areas // 2–3 alan // 2–3 oblasti', 'comparatives and superlative // üstünlük yapıları // komparativ i superlativ', 'je … desto conclusion // je … desto ile sonuç // zaključak s je … desto', 'paragraphs // paragraflar // pasusi']),
    ],
  },
  10: {
    i: 'Review: cultural differences, je … desto and comparisons. // Tekrar: kültürel farklılıklar, je … desto ve karşılaştırmalar. // Ponavljanje: kulturne razlike, je … desto i poređenja.',
    r: 'wert verhalten gastfreundschaft puenktlichkeit vorurteil klischee zurueckhaltend herzlich kulturschock sich-gewoehnen-an im-gegensatz-zu',
    x: [
      Z('multiple_blanks', 'Je ___ (viel) ich reise, ___ offener werde ich. Österreich ist kleiner ___ Deutschland. Der Kaffee hier ist nicht so stark ___ bei uns.', [['mehr'], ['desto', ['desto', 'als', 'wie']], ['als', ['als', 'wie', 'dann']], ['wie', ['wie', 'als', 'so']]]),
      I('sentence_transformation', 'Bilden Sie einen Satz mit je … umso: Die Kinder werden älter. Sie sprechen besser Deutsch als die Eltern.', ['Je älter die Kinder werden, umso besser sprechen sie Deutsch.', 'Je älter die Kinder werden, desto besser sprechen sie Deutsch.']),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Am liebsten feiere ich mit der ganzen Familie.', 'Am liebste feiere ich mit der ganzen Familie.', 'Am gernsten feiere ich mit der ganzen Familie.'], 0),
      M('definition_matching', [['das Vorurteil', 'eine Meinung über Menschen, ohne sie zu kennen'], ['die Gastfreundschaft', 'Gäste herzlich empfangen und bewirten'], ['zurückhaltend', 'ruhig und nicht sehr offen'], ['der Kulturschock', 'Verwirrung in einer fremden Kultur']]),
      P('answer_spoken_question', { q: 'Welches Klischee über Ihr Herkunftsland hören Sie oft – und stimmt es?', model: 'Ich höre oft, dass Türken immer Tee trinken. Das stimmt eigentlich – aber Deutsche trinken genauso viel Kaffee!' }),
    ],
  },
};
