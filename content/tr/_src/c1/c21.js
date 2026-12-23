const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { fin } = require('./_x');

// C1 c21 — Mizah ve İroni (humor-irony). The satirical story is original (written for the course, inspired by the tradition, not by a specific text); stand-up, anecdotes and jokes are fictional or traditional.
const ch = {
  1: {
    i: 'Humour vocabulary: humour, satire, black humour, sense of humour, to needle, to make a dig, sarcastic, to poke fun at. // Wortschatz Humor. // Rječnik humora.',
    r: 'ironi espri fikra nukte hazircevap',
    v: [
      n('mizah', 'humour // der Humor // humor'),
      n('hiciv', 'satire // die Satire // satira', { n: 'With suffix: hicvi (hiciv → hicvi). // Mit Endung: hicvi. // S nastavkom: hicvi.' }),
      ph('kara mizah', 'black humour // der schwarze Humor // crni humor'),
      ph('espri anlayışı', 'sense of humour // der Sinn für Humor // smisao za humor'),
      vb('iğnelemek', 'iğneliyorum', 'to needle|to make barbed remarks // sticheln // bockati|peckati'),
      ph('laf sokmak', 'to make a dig (at someone) // eine Spitze abschießen // dobaciti nekome|zabosti žaoku'),
      adj('alaycı', 'mocking|sarcastic // spöttisch|sarkastisch // podrugljiv|sarkastičan'),
      ph('tiye almak', 'to poke fun at|to make fun of // auf den Arm nehmen|veralbern // zafrkavati|ismijavati'),
    ],
    s: [
      s('Türk edebiyatında mizahın uzun bir geleneği vardır.', 'Humour has a long tradition in Turkish literature. // Eine lange Tradition. // Humor ima dugu tradiciju u turskoj književnosti.', 'mizahın'),
      s('Yazar, bürokrasiyi keskin bir hicivle eleştiriyor.', 'The author criticises bureaucracy with sharp satire. // Mit scharfer Satire. // Pisac kritikuje birokratiju oštrom satirom.', 'hicivle'),
      s('Kara mizah, en acı konularda bile gülmeyi mümkün kılar.', 'Black humour makes it possible to laugh even about the most painful subjects. // Schwarzer Humor. // Crni humor omogućava smijeh čak i o najbolnijim temama.', 'Kara mizah'),
      s('Espri anlayışı geniş biri; kendisiyle dalga geçilmesine de güler.', 'He has a great sense of humour; he even laughs when people tease him. // Viel Sinn für Humor. // Ima širok smisao za humor; smije se i kad ga zafrkavaju.', 'Espri anlayışı'),
      s('Her fırsatta beni iğneliyor, artık sıkıldım.', 'He needles me at every opportunity; I\'m fed up now. // Er stichelt ständig. // Na svakom koraku me bocka, dosadilo mi je.', 'iğneliyor'),
      s('Toplantıda maaşlar konusunda müdüre laf soktu.', 'At the meeting she made a dig at the manager about salaries. // Eine Spitze gegen den Chef. // Na sastanku je direktoru zabola žaoku u vezi s platama.', 'laf soktu'),
      s('Alaycı bir gülümsemeyle "Tebrikler" dedi.', 'With a sarcastic smile he said "Congratulations". // Mit spöttischem Lächeln. // S podrugljivim osmijehom rekao je „Čestitam“.', 'Alaycı'),
      s('Komedyen, gösterisinde modern iş hayatını tiye aldı.', 'In his show the comedian poked fun at modern working life. // Nahm das Berufsleben auf den Arm. // Komičar je u svom nastupu ismijao moderni poslovni život.', 'tiye aldı'),
    ],
    x: [
      M('word_matching', [['hiciv', 'satire // Satire // satira'], ['kara mizah', 'black humour // schwarzer Humor // crni humor'], ['laf sokmak', 'to make a dig // Spitze abschießen // zabosti žaoku'], ['tiye almak', 'to poke fun at // veralbern // ismijavati'], ['alaycı', 'sarcastic // sarkastisch // sarkastičan']]),
      C('vocabulary_in_context', 'Onun çok geniş bir ___ var; en kötü günde bile güldürmeyi başarır.', ['espri anlayışı', 'kara mizah', 'hiciv'], 0),
      K('word_categorization', [['gentle // sanft // blago', ['espri', 'tebessüm ettirmek', 'tatlı bir şaka']], ['sharp / critical // scharf // oštro', ['hiciv', 'laf sokmak', 'iğnelemek', 'alaycı']]]),
      Z('fill_blank', 'Bu dergi, politikacıları değil gündelik hayatı tiye ___. · Her sözüyle beni ___, çok kırıldım.', ['alıyor :: alıyor,veriyor,ediyor', 'iğneliyor :: iğneliyor,övüyor,seviyor']),
      I('vocabulary_recall', 'Turkish for "sense of humour"? // „Sinn für Humor“? // „smisao za humor“?', 'espri anlayışı|mizah anlayışı|mizah duygusu'),
    ],
  },
  2: {
    i: 'Reading: a satirical story in the tradition of Aziz Nesin – an original story written for this course (not by Aziz Nesin), about a queue nobody understands. // Lesen: eine satirische Geschichte in der Tradition von Aziz Nesin (Originaltext für den Kurs). // Čitanje: satirična priča u tradiciji Aziza Nesina (originalni tekst za kurs).',
    v: [
      vb('hicvetmek', 'hicvediyorum', 'to satirise // satirisch darstellen // satirizirati'),
      adj('absürt', 'absurd // absurd // apsurdan'),
      n('taşlama', 'satirical folk poem|lampoon // das Spottgedicht // rugalica|satirična pjesma'),
      adj('sözde', 'so-called|supposed // sogenannt|angeblich // tobožnji|takozvani'),
    ],
    s: [
      s('Aziz Nesin, öykülerinde bürokrasiyi ve ikiyüzlülüğü hicvetti.', 'In his stories Aziz Nesin satirised bureaucracy and hypocrisy. // Verspottete Bürokratie. // Aziz Nesin je u svojim pričama satirizirao birokratiju i licemjerje.', 'hicvetti'),
      s('Durum o kadar absürttü ki gülmekten kendimizi alamadık.', 'The situation was so absurd that we couldn\'t stop laughing. // So absurd. // Situacija je bila toliko apsurdna da se nismo mogli suzdržati od smijeha.', 'absürttü'),
      s('Halk ozanları, haksızlıkları taşlamalarla eleştirirdi.', 'Folk poets used to criticise injustices with satirical poems. // Mit Spottgedichten. // Narodni pjesnici kritikovali su nepravde rugalicama.', 'taşlamalarla'),
      s('Sözde uzman, en basit soruya bile cevap veremedi.', 'The so-called expert couldn\'t answer even the simplest question. // Der sogenannte Experte. // Tobožnji stručnjak nije mogao odgovoriti ni na najjednostavnije pitanje.', 'Sözde'),
    ],
    rd: rd('Kuyruk', 'story',
      '(Bu öykü bu kurs için yazılmış özgün bir metindir; Aziz Nesin\'e ait değildir, yalnızca onun temsil ettiği hiciv geleneğinden esinlenmiştir. Olaylar ve kişiler kurgusaldır.)\n\nBir sabah, ekmek almak için evden çıkan Hayri Efendi, belediye binasının önünde upuzun bir kuyruk gördü. Merakla en sondaki adama sordu:\n— Hayırdır, bu kuyruk ne için?\n— Bilmem, dedi adam. Ama bu kadar insan boşuna beklemez herhâlde. Önemli bir şey olmalı.\n\nHayri Efendi, ekmeği unutup kuyruğa girdi. "Ne olur ne olmaz," diye düşündü, "sonra herkesin elinde olur da benim olmaz."\n\nBir saat geçti. Arkasına giren genç bir kadın sordu:\n— Beyefendi, burada ne veriyorlar?\nHayri Efendi, bilgili görünmek için boğazını temizledi:\n— Sözde yeni bir belge çıkmış. Kimde yoksa ileride ayvayı yer, diyorlar.\nKadın telaşla telefonunu çıkardı, annesini, kardeşlerini, iki komşusunu aradı: "Hemen gelin, belediyede belge veriyorlar!"\n\nÖğleye doğru kuyruk iki sokak uzamıştı. Bir simitçi tezgâhını kurdu, bir çaycı termosla dolaşmaya başladı. Bir televizyon muhabiri canlı yayın yapıyordu: "Vatandaşlarımız, adı henüz açıklanmayan önemli bir hizmet için sabahın erken saatlerinden beri büyük bir sabırla bekliyor." Muhabire ne beklediklerini soran olmadı; o da sormadı.\n\nAkşamüstü kuyruğun başındaki kapı nihayet açıldı. Bir memur başını uzatıp sordu:\n— Siz kimi bekliyorsunuz?\nKuyruğun en önündeki yaşlı adam şaşırdı:\n— Biz sizi bekliyoruz efendim!\n— Bizi mi? Burası arşiv deposu. Ben de dışarıda neden bu kadar kalabalık var diye merak ettim.\n\nBir sessizlik oldu. Sonra kuyruktan biri bağırdı:\n— Madem bir şey vermiyorsunuz, neden kapınız var?\n\nErtesi gün belediye, halkın yoğun ilgisi üzerine aynı kapının önüne bir "Bekleme Sırası Numaratörü" koydu. Numara almak için ayrı bir kuyruk oluştu. Hayri Efendi bu kez en öndeydi. Ekmeği ise hâlâ almamıştı.',
      null,
      [
        q('main_idea', 'Öykünün hiciv ettiği temel davranış nedir?', ['Neden olduğunu sorgulamadan kalabalığı takip etmek', 'Ekmek fiyatlarının artması', 'Belediyenin çok hızlı çalışması'], 0),
        q('mc_comprehension', 'Hayri Efendi neden kuyruğa giriyor?', ['Başkalarında olup kendisinde olmayan bir şey olmasından korktuğu için', 'Ekmek orada satıldığı için', 'Belediyede çalıştığı için'], 0),
        q('specific_information', 'Kuyruğun başındaki kapı aslında neyin kapısı?', ['Bir arşiv deposunun', 'Bir fırının', 'Bir hastanenin'], 0),
        q('contextual_vocabulary', 'Muhabirin cümlesindeki ironi nedir?', ['Ne beklendiğini bilmeden olayı önemli bir hizmet gibi sunması', 'Muhabirin kuyrukta beklemesi', 'Cümlenin çok kısa olması'], 0),
        q('true_false', 'Öykünün sonunda belediye kuyruğu tamamen ortadan kaldırıyor.', ['Doğru', 'Yanlış'], 1),
        q('mc_comprehension', '"Madem bir şey vermiyorsunuz, neden kapınız var?" cümlesi neden komik?', ['Absürt bir mantıkla, suçu kuyruğu yaratanlara değil kapıya yüklediği için', 'Kapı gerçekten gereksiz olduğu için', 'Memur çok kaba olduğu için'], 0),
      ],
      [['ne olur ne olmaz', 'just in case // für alle Fälle // za svaki slučaj'], ['boğazını temizlemek', 'to clear one\'s throat // sich räuspern // pročistiti grlo'], ['telaşla', 'hastily, in a flurry // hastig // užurbano'], ['tezgâh', 'stall // Stand // tezga'], ['numaratör', 'ticket (queue) machine // Nummernautomat // automat za brojeve'], ['yoğun ilgi', 'great interest // großes Interesse // veliko interesovanje']]),
    x: [
      C('long_reading', 'What does the final sentence ("Ekmeği ise hâlâ almamıştı") add? // Was fügt der letzte Satz hinzu? // Šta dodaje posljednja rečenica?', ['it shows how the absurd system made him forget his real, simple need // er vergaß sein eigentliches Bedürfnis // pokazuje kako je zaboravio stvarnu, jednostavnu potrebu', 'it explains the bread price // erklärt den Brotpreis // objašnjava cijenu hljeba', 'it starts a new story // neue Geschichte // počinje novu priču'], 0),
      K('word_categorization', [['exaggeration // Übertreibung // pretjerivanje', ['kuyruk iki sokak uzamıştı', 'canlı yayın yapıyordu']], ['absurd logic // absurde Logik // apsurdna logika', ['Madem bir şey vermiyorsunuz, neden kapınız var?', 'Numara almak için ayrı bir kuyruk oluştu']]]),
      O('sentence_ordering', 'Order the events. // Ordne die Ereignisse. // Poredaj događaje.', 'Hayri Efendi ekmek almak için evden çıktı. || Belediyenin önündeki kuyruğa girdi. || Genç kadın ailesini ve komşularını çağırdı. || Bir memur kapının arşiv deposu olduğunu söyledi. || Belediye kapının önüne bir numaratör koydu.'),
      W('summarization', 'Summarise the story in 50–70 words and name its satirical target in the last sentence. // Fasse zusammen. // Sažmi priču.', 50, 70, 'Ekmek almak için evden çıkan Hayri Efendi, belediye önündeki uzun bir kuyruğa ne için olduğunu bilmeden girer. Uydurduğu bir söylenti yayılır, kuyruk büyür; satıcılar ve televizyon da olaya katılır. Sonunda kapının bir arşiv deposuna ait olduğu anlaşılır, ama belediye bir numaratör koyar ve yeni bir kuyruk oluşur. Öykü, sorgulamadan sürüye uyan davranışı ve absürt bürokrasiyi hicvediyor.', ['plot // Handlung // radnja', 'satirical target // Ziel der Satire // meta satire'], { rubric: ['task', 'coherence', 'vocabulary'] }),
    ],
  },
  3: {
    i: 'Grammar: irony markers and intonation – Aferin!, Tabii canım!, Hadi canım!, Ne demezsin!, Bir bu eksikti!, güya / sözde / sözüm ona, sanki. // Grammatik: Ironiesignale und Intonation. // Gramatika: signali ironije i intonacija.',
    v: [
      ph('tabii canım', '(ironic) yeah, right // ja klar (ironisch) // ma da, sigurno (ironično)', { reg: 'informal' }),
      ph('hadi canım', 'no way!|you\'re kidding! // ach komm!|nie im Leben! // ma daj!|ma nemoj!', { reg: 'informal' }),
      ph('ne demezsin', '(mock surprise) you don\'t say! // was du nicht sagst! // ma šta kažeš!', { reg: 'informal' }),
      adj('iğneleyici', 'barbed|cutting // spitz|bissig // zajedljiv|bodljikav'),
    ],
    s: [
      s('– Bu akşam erkenden yatacağım. – Tabii canım, her akşam öyle diyorsun!', '– I\'ll go to bed early tonight. – Yeah, right, you say that every evening! // Ja klar! // – Večeras rano idem spavati. – Ma da, sigurno, to kažeš svake večeri!', 'Tabii canım'),
      s('– Ali piyangoyu kazanmış! – Hadi canım, ciddi misin?', '– Ali has won the lottery! – No way, are you serious? // Ach komm! // – Ali je dobio na lutriji! – Ma daj, ozbiljno?', 'Hadi canım'),
      s('– Trafik bu saatte çok yoğun. – Ne demezsin, hiç fark etmemiştim!', '– The traffic is very heavy at this hour. – You don\'t say, I\'d never noticed! // Was du nicht sagst! // – Saobraćaj je u ovo doba jako gust. – Ma šta kažeš, nisam ni primijetio!', 'Ne demezsin'),
      s('Eleştirileri haklıydı, ama üslubu gereksiz derecede iğneleyiciydi.', 'Her criticisms were justified, but her tone was unnecessarily cutting. // Unnötig bissig. // Kritike su joj bile opravdane, ali joj je ton bio nepotrebno zajedljiv.', 'iğneleyiciydi'),
    ],
    g: gn('tr-g-humor-irony', 'Irony markers: Aferin! / Ne güzel! / Çok güzel! after a failure; Tabii canım! (disbelief, "yeah, right"); Hadi canım! (surprise or disbelief); Ne demezsin! (mock surprise at the obvious); Bir bu eksikti! (that\'s all we needed); güya / sözde / sözüm ona (so-called, supposedly – distancing); sanki + clause = "as if": Sanki ben bilmiyorum! Intonation decides: stretched vowels (Çoook güzel!), exaggerated pitch, a pause before the word, or flat delivery. In writing, irony is signalled by quotation marks ("uzman"), (!) in brackets, or context. Avoid irony with strangers and in formal settings. // Ironiesignale: Aferin!, Ne güzel!, Tabii canım!, Hadi canım!, Ne demezsin!, Bir bu eksikti!, güya/sözde/sözüm ona, sanki = als ob. Intonation entscheidet (gedehnte Vokale, Pausen); schriftlich: Anführungszeichen, (!). Keine Ironie mit Fremden/formell. // Signali ironije: Aferin!, Ne güzel!, Tabii canım!, Hadi canım!, Ne demezsin!, Bir bu eksikti!, güya/sözde/sözüm ona, sanki = kao da. Odlučuje intonacija (razvučeni samoglasnici, pauze); u pisanju: navodnici, (!). Bez ironije sa strancima/formalno.', [
      ['Sanki ben her gün geç kalıyorum! Sadece bir kere oldu.', 'As if I were late every day! It only happened once. // Als ob ich jeden Tag zu spät käme! // Kao da ja svaki dan kasnim! Desilo se samo jednom.'],
      ['Güya bu hafta bitecekti; ay sonu geldi, hâlâ bitmedi.', 'It was supposedly going to be finished this week; it\'s the end of the month and it\'s still not done. // Angeblich … // Tobože je trebalo biti gotovo ove sedmice; došao je kraj mjeseca, a još nije gotovo.'],
    ]),
    x: [
      C('mc_comprehension', '– Kahve makinesi yine bozuldu. – Bir bu eksikti! The speaker feels… // Der Sprecher fühlt … // Govornik se osjeća…', ['exasperated // genervt // iznerviran', 'happy // froh // sretan', 'indifferent // gleichgültig // ravnodušan'], 0),
      C('appropriate_response', 'A friend says something completely obvious: "Kışın hava soğuk oluyor." Mock-surprised reply: // Gespielt überrascht: // Lažno iznenađen odgovor:', ['Ne demezsin!', 'Aferin, çok doğru!', 'Hadi canım, kesinlikle hayır!'], 0),
      Z('multiple_blanks', 'Sözüm ___ uzman, ama hiçbir şey bilmiyor. · Sanki ben senin annen ___ gibi konuşuyorsun! · Güya bu ___ bitecekti.', ['ona :: ona,bana,sana', 'mişim :: mişim,yım,sın', 'hafta :: hafta,haftada,haftası']),
      K('word_categorization', [['probably ironic // wahrscheinlich ironisch // vjerovatno ironično', ['Aferin sana, yine kaybettin!', 'Ne güzel, yağmur da başladı!', 'Tabii canım, sen hiç yalan söylemezsin!']], ['probably sincere // wahrscheinlich ehrlich // vjerovatno iskreno', ['Aferin, sınavı geçmişsin!', 'Ne güzel bir manzara!']]]),
      I('sentence_transformation', 'Add distancing irony with "sözde": "Bu bir lüks otel." → Bu … // Mit sözde distanzieren. // Distanciraj sa sözde.', 'sözde lüks bir otel|sözde bir lüks otel|Bu sözde lüks bir otel.'),
    ],
  },
  4: {
    i: 'Listening: a (fictional) stand-up routine about family WhatsApp groups – timing, exaggeration and audience reaction. // Hören: eine fiktive Stand-up-Nummer über Familiengruppen. // Slušanje: izmišljeni stand-up o porodičnim WhatsApp grupama.',
    v: [
      n('kahkaha', 'burst of laughter|guffaw // das schallende Gelächter // grohotan smijeh'),
      ph('gülmekten kırılmak', 'to be in stitches // sich vor Lachen biegen // valjati se od smijeha'),
      ph('makaraya almak', 'to tease|to take the mickey out of // jemanden aufziehen // zafrkavati nekoga', { reg: 'informal' }),
      ph('dalga geçmek', 'to make fun of|to mock // sich lustig machen // sprdati se|rugati se'),
    ],
    s: [
      s('Salondan yükselen kahkahalar sokaktan bile duyuluyordu.', 'The roars of laughter from the hall could be heard even from the street. // Das Gelächter hörte man auf der Straße. // Grohotan smijeh iz sale čuo se i s ulice.', 'kahkahalar'),
      s('Gösteri boyunca gülmekten kırıldık.', 'We were in stitches throughout the show. // Wir bogen uns vor Lachen. // Tokom cijele predstave valjali smo se od smijeha.', 'gülmekten kırıldık'),
      s('Arkadaşları onu yeni saç modeli yüzünden makaraya aldı.', 'His friends teased him about his new haircut. // Zogen ihn auf. // Prijatelji su ga zafrkavali zbog nove frizure.', 'makaraya aldı'),
      s('Kimsenin aksanıyla dalga geçmemek gerekir.', 'One shouldn\'t make fun of anyone\'s accent. // Sich nicht lustig machen. // Ne treba se sprdati s ničijim naglaskom.', 'dalga geçmemek'),
    ],
    x: [
      C('extended_listening', 'What is the main joke about the family group? // Hauptwitz? // Glavna šala?', ['the endless "good morning" pictures and the aunt\'s false news // Guten-Morgen-Bilder und Falschmeldungen der Tante // beskrajne slike „dobro jutro“ i tetkine lažne vijesti', 'nobody writes anything // niemand schreibt // niko ne piše', 'the group is too small // Gruppe zu klein // grupa je premala'], 0, { a: '(Kurgusal bir stand-up gösterisi.) Komedyen: Aranızda aile WhatsApp grubu olmayan var mı? … Yok tabii. Şanslı insanlar onlar, haberleri yok. Bizim grubun adı "Mutlu Aile". İsmi koyan teyzem, ironiyi o bile fark etmedi. (Kahkahalar.) Her sabah saat altıda bir gül resmi geliyor: "Günaydın, hayırlı cumalar." Salı günü! (Kahkahalar.) Sonra eniştem bir video atıyor: "Limonlu su içen kanseri yener!" Teyzem hemen paylaşıyor, altına yazıyor: "Doğru mu bilmiyorum, ama paylaşayım, günah olmasın." Günah olmasın! Yanlış bilgiyi yaymak günah değil de neymiş? (Kahkahalar ve alkış.) Ben bir kere kibarca yazdım: "Teyzeciğim, bu haber yalan." Grupta beş dakika ses çıkmadı. Sonra annem aradı: "Teyzene neden laf sokuyorsun?" Laf sokmuyorum anne, bilgi sokuyorum! (Kahkahalar.) Ertesi sabah yine gül resmi geldi. Altında not: "Bazı bilmişlere selam olsun." O bilmiş benim. Ama olsun, ben de gruptan çıkmıyorum. Neden? Çünkü çıkarsam, bir sonraki bayramda beni masaya oturtmazlar! (Uzun kahkahalar.)' }),
      C('specific_information', 'On which day does the "hayırlı cumalar" message arrive? // An welchem Tag? // Kojeg dana?', ['Tuesday // Dienstag // utorak', 'Friday // Freitag // petak', 'Sunday // Sonntag // nedjelja'], 0, { a: 'Her sabah saat altıda bir gül resmi geliyor: "Günaydın, hayırlı cumalar." Salı günü!' }),
      C('speaker_intention', '"Laf sokmuyorum anne, bilgi sokuyorum!" – the comedian… // Der Komiker … // Komičar…', ['plays with the idiom "laf sokmak" for a punchline // spielt mit „laf sokmak“ // igra se s idiomom „laf sokmak“', 'apologises seriously // entschuldigt sich ernst // ozbiljno se izvinjava', 'insults his mother // beleidigt die Mutter // vrijeđa majku'], 0, { a: 'Laf sokmuyorum anne, bilgi sokuyorum!' }),
      C('listen_select', 'Why doesn\'t the comedian leave the group? // Warum verlässt er die Gruppe nicht? // Zašto ne izlazi iz grupe?', ['he wouldn\'t be welcome at the next holiday dinner // sonst kein Platz beim Festessen // ne bi ga posjeli za bajramsku sofru', 'he loves the rose pictures // liebt die Rosenbilder // voli slike ruža', 'he is the admin // er ist Admin // on je admin'], 0, { a: 'Çünkü çıkarsam, bir sonraki bayramda beni masaya oturtmazlar!' }),
      I('dictation', 'Write the aunt\'s comment. // Schreib den Kommentar der Tante. // Napiši tetkin komentar.', 'Doğru mu bilmiyorum, ama paylaşayım, günah olmasın.|Doğru mu bilmiyorum ama paylaşayım, günah olmasın.', { a: 'Doğru mu bilmiyorum, ama paylaşayım, günah olmasın.' }),
    ],
  },
  5: {
    i: 'Writing: a humorous anecdote – a short true or invented story with a twist, self-irony and a light ending. // Schreiben: eine humorvolle Anekdote. // Pisanje: duhovita anegdota.',
    v: [
      n('tebessüm', 'smile (formal) // das Lächeln (gehoben) // osmijeh (formalno)', { reg: 'formal' }),
      ph('şakaya vurmak', 'to laugh something off|to turn into a joke // etwas ins Lächerliche ziehen|mit Humor nehmen // okrenuti na šalu'),
      n('gülmece', 'humour|comic writing (Turkish purist term) // die Humoristik // humoristika (turski purizam)', { n: 'Purist equivalent of mizah, used by some writers. // Puristisches Wort für mizah. // Puristička riječ za mizah.' }),
    ],
    s: [
      s('Yaşlı adam, hikâyesini hafif bir tebessümle anlattı.', 'The old man told his story with a faint smile. // Mit einem leichten Lächeln. // Starac je svoju priču ispričao s blagim osmijehom.', 'tebessümle'),
      s('Hatasını şakaya vurdu, herkes güldü ve gerginlik dağıldı.', 'He laughed off his mistake, everyone laughed and the tension faded. // Nahm es mit Humor. // Svoju grešku je okrenuo na šalu, svi su se nasmijali i napetost je nestala.', 'şakaya vurdu'),
      s('Bazı yazarlar "mizah" yerine "gülmece" kelimesini tercih eder.', 'Some writers prefer the word "gülmece" to "mizah". // Manche bevorzugen „gülmece“. // Neki pisci umjesto „mizah“ radije koriste riječ „gülmece“.', 'gülmece'),
    ],
    x: [
      O('sentence_ordering', 'Order the anecdote (setup → complication → twist → ending). // Ordne die Anekdote. // Poredaj anegdotu.', 'İlk Türkçe dersimde öğretmene kendimi tanıtmak istedim. || "Tanıştığımıza memnun oldum" yerine "Tanıştığımıza limon oldum" dedim. || Sınıf bir an sessiz kaldı, sonra herkes gülmekten kırıldı. || Öğretmen tebessümle "Limon değil, memnun" diye düzeltti. || O günden beri limonata içerken bile o dersi hatırlıyorum.'),
      C('mc_comprehension', 'What makes self-irony effective in an anecdote? // Was macht Selbstironie wirkungsvoll? // Šta čini samoironiju efektnom?', ['the narrator laughs at himself, so nobody else is hurt // man lacht über sich selbst // pripovjedač se smije sebi, pa niko nije povrijeđen', 'it mocks the listener // verspottet den Zuhörer // ismijava slušaoca', 'it avoids any twist // vermeidet Pointen // izbjegava obrat'], 0),
      C('correct_sentence_selection', 'Which sentence is the best punchline (light, unexpected)? // Beste Pointe? // Najbolja poenta?', ['Sonunda haritayı ters tuttuğumu fark ettim; meğer bir saattir doğru yolda yanlış yöne yürüyormuşum.', 'Sonunda eve gittim.', 'Bu çok kötü bir gündü ve çok üzüldüm.'], 0),
      W('story', 'Write a humorous anecdote (130–160 words), true or invented (say which in the first line), about a language misunderstanding, a travel mishap or a family event. Include a twist and some self-irony; use at least two expressions from this chapter. // Humorvolle Anekdote. // Duhovita anegdota.', 130, 160, '(Gerçek bir olaydan esinlenen, biraz abartılmış bir anı.)\n\nİstanbul\'a ilk geldiğim hafta, ev sahibimin annesi beni yemeğe davet etti. Türkçem o zamanlar devede kulak kadardı, ama kendime güveniyordum. Sofraya oturur oturmaz kadın bana dolma ikram etti. Ben de kibar olmak için "Afiyet olsun!" dedim. Kadın tebessüm etti, bir şey demedi.\n\nYemek boyunca her ikramına "Afiyet olsun" diye cevap verdim. Sonunda ev sahibim dayanamayıp güldü: "O cümleyi yemeği yapan değil, yiyen duyar!" Meğer bir saattir, kendi yediğim yemek için teyzeye afiyet diliyormuşum.\n\nUtançtan yerin dibine girdim, ama durumu şakaya vurdum: "En azından teyzenin iştahı açılmıştır!" Herkes gülmekten kırıldı. O akşamdan beri o aileyle aram çok iyi. Türkçede de bir şey öğrendim: Yanlış cümle bazen doğru dostluğa açılan kapıdır.', ['twist // Pointe // obrat', 'self-irony // Selbstironie // samoironija', 'label true/invented // Hinweis // oznaka'], { rubric: ['structure', 'vocabulary', 'grammar', 'task'] }),
    ],
  },
  6: {
    i: 'Dialogue: "Did you get the joke?" – a learner misses an ironic remark; the friend explains irony, tone and context. // Dialog: Hast du den Witz verstanden? // Dijalog: Jesi li shvatio šalu?',
    v: [
      ph('espriyi kaçırmak', 'to miss the joke // den Witz nicht verstehen // ne shvatiti šalu'),
      ph('anlamamazlıktan gelmek', 'to pretend not to understand // sich dumm stellen // praviti se da ne razumije'),
      ph('laf ebesi', 'a quick-witted talker|someone never lost for words // jemand, der nie um eine Antwort verlegen ist // brzorek|kome riječi nikad ne fale'),
    ],
    s: [
      s('Herkes gülüyordu, bir tek ben espriyi kaçırdım.', 'Everyone was laughing; I was the only one who missed the joke. // Nur ich habe den Witz nicht verstanden. // Svi su se smijali, samo ja nisam shvatio šalu.', 'espriyi kaçırdım'),
      s('Borcunu sorunca anlamamazlıktan geldi.', 'When I asked about his debt, he pretended not to understand. // Er stellte sich dumm. // Kad sam ga pitao za dug, napravio se da ne razumije.', 'anlamamazlıktan geldi'),
      s('Onunla tartışmaya girme, tam bir laf ebesidir.', 'Don\'t get into an argument with her; she\'s never lost for words. // Nie um eine Antwort verlegen. // Ne upuštaj se u raspravu s njom, riječi joj nikad ne fale.', 'laf ebesidir'),
    ],
    d: dl('Espriyi Anladın mı? // Hast du den Witz verstanden? // Jesi li shvatio šalu?', 'Fictional: Damir (from Zenica, an Erasmus student) and his Turkish friend Defne leave a seminar. // Fiktiv. // Izmišljeno.', [
      ['Damir', 'Defne, bir şey sorabilir miyim? Seminerde hoca bana "Aferin, çok erken geldin!" dedi ve herkes güldü. Ben de "Teşekkür ederim" dedim. Neden daha çok güldüler?', 'Defne, can I ask something? In the seminar the professor said to me "Well done, you came very early!" and everyone laughed. I said "Thank you". Why did they laugh even more? // Warum lachten alle noch mehr? // Defne, mogu li nešto pitati? Na seminaru mi je profesor rekao „Bravo, baš si rano došao!“ i svi su se nasmijali. Ja sam rekao „Hvala“. Zašto su se još više smijali?'],
      ['Defne', 'Damir, yirmi dakika geç girdin ya! Hoca ironi yaptı: "Aferin" dedi ama tam tersini kastetti. Sen de teşekkür edince espriyi kaçırdığın belli oldu.', 'Damir, you came in twenty minutes late! The professor was being ironic: he said "well done" but meant the opposite. And when you thanked him, it was obvious you\'d missed the joke. // Er meinte das Gegenteil. // Damire, pa ušao si dvadeset minuta kasnije! Profesor je bio ironičan: rekao je „bravo“, a mislio je suprotno. A kad si se zahvalio, vidjelo se da nisi shvatio šalu.'],
      ['Damir', 'Eyvah! Peki nasıl anlayacağım? Kelimeler aynı.', 'Oh no! So how am I supposed to tell? The words are the same. // Die Wörter sind gleich. // Joj! A kako da prepoznam? Riječi su iste.'],
      ['Defne', 'Ses tonuna ve duruma bakacaksın. "Çoook erken geldin" diye uzatıyorsa, bir de saat ortadaysa, iş bellidir. Bizde "Tabii canım" ya da "Ne demezsin" de çoğu zaman alaycıdır.', 'You have to look at the tone and the situation. If he stretches it – "Sooo early" – and the time is obvious, then it\'s clear. With us "Tabii canım" or "Ne demezsin" are also often sarcastic. // Auf Ton und Situation achten. // Moraš paziti na ton i situaciju. Ako razvlači „Baaaš rano“, a vrijeme je očito, onda je jasno. Kod nas su i „Tabii canım“ ili „Ne demezsin“ često podrugljivi.'],
      ['Damir', 'Bizde de aynısı var aslında: "Ma svaka čast!" deriz, ama bazen "Bravo, harika iş çıkardın" değil, "Nasıl bu kadar kötü yapabildin?" anlamına gelir. Belki de anlamamazlıktan gelmeliydim!', 'We actually have the same: we say "Ma svaka čast!", but sometimes it means not "Bravo, great job" but "How could you do it so badly?" Maybe I should have pretended not to understand! // Bei uns: „Ma svaka čast!“ // I kod nas je zapravo isto: kažemo „Ma svaka čast!“, ali ponekad to ne znači „Bravo, odlično“, nego „Kako si to mogao tako loše uraditi?“ Možda sam se trebao praviti da ne razumijem!'],
      ['Defne', 'Bence daha iyisi var: Bir dahaki sefere sen de şakaya vur. "Hocam, erken kalkan yol alır, ben de yolu biraz uzun aldım!" de. Laf ebesi olursun, hoca da güler.', 'I think there\'s something better: next time, turn it into a joke yourself. Say "Professor, the early bird catches the worm – I just took a rather long route!" You\'ll be quick-witted, and the professor will laugh too. // Mach selbst einen Witz daraus. // Mislim da ima bolje: sljedeći put i ti okreni na šalu. Reci „Profesore, ko rano rani, dvije sreće grabi, a ja sam malo duže išao!“ Bit ćeš duhovit, a i profesor će se nasmijati.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Why did everyone laugh more when Damir said "Teşekkür ederim"? // Warum lachten alle mehr? // Zašto su se svi više smijali?', ['he took ironic praise as real praise // er nahm Ironie wörtlich // ironičnu pohvalu shvatio je doslovno', 'his Turkish was perfect // perfektes Türkisch // turski mu je bio savršen', 'the professor was wrong // der Professor irrte // profesor je pogriješio'], 0),
      C('dialogue_comprehension', 'Which clues to irony does Defne mention? // Welche Hinweise? // Koje znakove ironije Defne spominje?', ['stretched words and an obvious situation // gedehnte Wörter, eindeutige Situation // razvučene riječi i očita situacija', 'only facial expression // nur Mimik // samo izraz lica', 'written quotation marks // Anführungszeichen // navodnici'], 0),
      C('mc_comprehension', 'Which Bosnian expression does Damir compare? // Welcher bosnische Ausdruck? // Koji bosanski izraz Damir poredi?', ['Ma svaka čast! // Ma svaka čast! // Ma svaka čast!', 'Nema problema // Nema problema // Nema problema', 'Hvala lijepa // Hvala lijepa // Hvala lijepa'], 0),
      C('speaker_intention', 'Defne\'s suggested reply ("yolu biraz uzun aldım") works because… // Warum funktioniert es? // Zašto djeluje?', ['it accepts the irony with self-irony // nimmt die Ironie mit Selbstironie an // prihvata ironiju samoironijom', 'it criticises the professor // kritisiert den Professor // kritikuje profesora', 'it denies being late // leugnet die Verspätung // poriče kašnjenje'], 0),
      R('roleplay', 'Your friend burns the dinner and says ironically: "Harika bir şef olduğum belli!" Reply with friendly irony, then offer a practical solution. // Antworte mit freundlicher Ironie. // Odgovori prijateljskom ironijom.', [
        ['Arkadaş', 'Pilav yine dibine yapıştı. Harika bir şef olduğum belli!', 'The rice has stuck to the bottom again. Clearly I\'m a brilliant chef! // Ich bin wohl ein toller Koch! // Riža je opet zagorjela. Očito sam vrhunski kuhar!'],
        ['Sen', '…', true],
        ['Arkadaş', 'Peki şimdi ne yiyeceğiz?', 'So what are we going to eat now? // Was essen wir jetzt? // Pa šta ćemo sad jesti?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Grammar: exaggeration and understatement – bin kere, gülmekten ölmek, bir ton, dünyanın en …; fena değil, ufak bir sorun, ufacık; ironic reduplication. // Grammatik: Übertreibung und Untertreibung. // Gramatika: pretjerivanje i ublažavanje.',
    v: [
      n('mübalağa', 'exaggeration (formal) // die Übertreibung (gehoben) // pretjerivanje (formalno)', { reg: 'formal' }),
      vb('küçümsemek', 'küçümsüyorum', 'to belittle|to underestimate // herabsetzen|unterschätzen // omalovažavati|potcijeniti'),
      ph('yerin dibine geçmek', 'to wish the ground would swallow one up // vor Scham im Boden versinken // propasti u zemlju od stida'),
      ph('kıs kıs gülmek', 'to snigger|to chuckle quietly // kichern // smijuljiti se|cerekati se tiho'),
    ],
    s: [
      s('Hikâyesinde biraz mübalağa var, ama yine de çok eğlenceli.', 'There\'s a bit of exaggeration in his story, but it\'s still very entertaining. // Ein wenig Übertreibung. // U njegovoj priči ima malo pretjerivanja, ali je ipak jako zabavna.', 'mübalağa'),
      s('Rakibini küçümsemek, sporda en büyük hatadır.', 'Underestimating your opponent is the biggest mistake in sport. // Den Gegner unterschätzen. // Potcijeniti protivnika najveća je greška u sportu.', 'küçümsemek'),
      s('Adını yanlış söyleyince utancımdan yerin dibine geçtim.', 'When I said her name wrongly, I wanted the ground to swallow me up. // Ich wäre vor Scham im Boden versunken. // Kad sam joj pogrešno izgovorio ime, propao sam u zemlju od stida.', 'yerin dibine geçtim'),
      s('Arka sıradaki öğrenciler hocanın şapkasına kıs kıs gülüyordu.', 'The students in the back row were sniggering at the teacher\'s hat. // Kicherten über den Hut. // Učenici u zadnjoj klupi smijuljili su se nastavnikovom šeširu.', 'kıs kıs gülüyordu'),
    ],
    g: gn('tr-g-humor-irony', 'Exaggeration (abartma, mübalağa): numbers (bin kere söyledim, kırk kere, milyon tane), death and extremes (gülmekten öldüm, açlıktan ölüyorum, dünyanın en uzun günü), quantity words (bir ton ödev, bir dünya iş), impossibility (kırk yıl düşünsem aklıma gelmezdi). Understatement (hafifletme): fena değil (= very good), pek de kötü değil, ufak bir sorun (= a disaster), biraz gecikti (= very late), ironic diminutives: ufacık bir hata, minicik bir gecikme. Ironic reduplication: Güzel güzel oturuyorduk, sen geldin! / Bir de utanmadan … Both are common in everyday humour; in academic writing use hedged, precise language instead. // Übertreibung: bin kere, gülmekten öldüm, bir ton ödev, kırk yıl düşünsem; Untertreibung: fena değil, ufak bir sorun, biraz gecikti, ufacık bir hata; ironische Verdopplung: Güzel güzel oturuyorduk. Nicht in akademischen Texten. // Pretjerivanje: bin kere, gülmekten öldüm, bir ton ödev, kırk yıl düşünsem; ublažavanje: fena değil, ufak bir sorun, biraz gecikti, ufacık bir hata; ironično ponavljanje: Güzel güzel oturuyorduk. Ne u akademskim tekstovima.', [
      ['Bu soruyu sana bin kere sordum, hâlâ cevap yok!', 'I\'ve asked you this question a thousand times and still no answer! // Tausendmal gefragt! // Hiljadu puta sam te ovo pitao, a odgovora još nema!'],
      ['Ufacık bir sorunumuz var: Gelin henüz gelmedi.', 'We have a teeny-weeny problem: the bride hasn\'t arrived yet. // Ein klitzekleines Problem. // Imamo malecki problem: mlada još nije stigla.'],
    ]),
    x: [
      K('word_categorization', [['exaggeration // Übertreibung // pretjerivanje', ['Açlıktan ölüyorum!', 'Bir dünya işim var.', 'Kırk kere aradım.']], ['understatement // Untertreibung // ublažavanje', ['Ufacık bir hata oldu.', 'Hiç de fena değil.', 'Biraz gecikti (üç saat).']]]),
      I('sentence_transformation', 'Exaggerate: "Çok güldük." → Gülmekten … // Übertreibe. // Pretjeraj.', 'öldük|kırıldık|yerlere yattık|Gülmekten öldük.'),
      I('sentence_transformation', 'Understate ironically: "Proje tamamen başarısız oldu." → Projede … bir aksilik oldu. // Untertreibe. // Ublaži.', 'ufak|küçük|ufacık|minicik'),
      C('scenario_decision', 'You are writing an academic report. Which sentence fits? // Akademischer Bericht? // Akademski izvještaj?', ['Katılımcıların önemli bir bölümü süreyi yetersiz buldu.', 'Katılımcıların bin tanesi süreden öldü bitti.', 'Katılımcılar dünyanın en kötü süresi dedi.'], 0),
      Z('fill_blank', 'Utancımdan yerin dibine ___. · Rakibini ___ hata olur.', ['geçtim :: geçtim,çıktım,düştüm', 'küçümsemek :: küçümsemek,büyütmek,abartmak']),
    ],
  },
  8: {
    i: 'Culture: Karagöz and Hacivat – the traditional shadow theatre, its two characters and its humour of misunderstanding. // Kultur: Karagöz und Hacivat – das Schattentheater. // Kultura: Karađoz i Hadživat – teatar sjenki.',
    v: [
      ph('gölge oyunu', 'shadow play|shadow theatre // das Schattenspiel // teatar sjenki'),
      n('perde', 'screen (of shadow play)|curtain // die Leinwand|der Vorhang // platno|zavjesa'),
      n('muhavere', 'dialogue|repartee (in traditional theatre) // der Dialog (im Volkstheater) // dijalog|prepirka (u tradicionalnom teatru)', { reg: 'formal' }),
      n('ortaoyunu', 'traditional Turkish open-air folk theatre // traditionelles Volkstheater // tradicionalni turski narodni teatar'),
      n('kukla', 'puppet // die Puppe|Marionette // lutka'),
    ],
    s: [
      s('Ramazan akşamlarında çocuklar gölge oyunu izlemeye giderdi.', 'On Ramadan evenings children used to go and watch shadow plays. // Schattenspiele anschauen. // Ramazanskim večerima djeca su išla gledati teatar sjenki.', 'gölge oyunu'),
      s('Işık yanınca figürler perdede canlanır.', 'When the light comes on, the figures come alive on the screen. // Die Figuren werden lebendig. // Kad se upali svjetlo, figure ožive na platnu.', 'perdede'),
      s('Oyunun en komik bölümü, iki karakter arasındaki muhaveredir.', 'The funniest part of the play is the dialogue between the two characters. // Der Dialog der beiden Figuren. // Najsmješniji dio predstave je dijalog između dva lika.', 'muhaveredir'),
      s('Ortaoyunu, sahne yerine meydanda oynanırdı.', 'Ortaoyunu used to be performed in the square rather than on a stage. // Auf dem Platz gespielt. // Ortaoyunu se igrao na trgu umjesto na sceni.', 'Ortaoyunu'),
      s('Karagöz figürleri, deriden yapılmış renkli kuklalardır.', 'Karagöz figures are colourful puppets made of leather. // Lederpuppen. // Karađozove figure su šarene lutke od kože.', 'kuklalardır'),
    ],
    c: 'Karagöz is the traditional Turkish shadow theatre (gölge oyunu). Flat, colourful figures made of leather (usually camel or cattle hide, scraped until translucent) are held against a lit white screen (perde) by a single puppeteer (hayalî or Karagözcü), who voices all the characters. The two main characters are Karagöz and Hacivat. Hacivat is educated, polite and speaks in an elaborate, Ottoman-flavoured style full of Arabic and Persian words; Karagöz is a plain-spoken, quick-tempered man of the people. Much of the humour comes from their misunderstandings: Hacivat uses a learned word, Karagöz mishears it as a similar-sounding everyday word, and the dialogue (muhavere) spirals into comic confusion. A well-known legend places the two in Bursa in the early Ottoman period as workers whose jokes distracted others from building a mosque; this is a legend, and historians discuss the real origins of shadow theatre, which existed in several cultures. Karagöz was traditionally performed in coffeehouses, especially on Ramadan evenings, and also at circumcision feasts. Shadow theatre with Karagöz was known in many parts of the former Ottoman lands, including the Balkans. In 2009 Karagöz was inscribed on UNESCO\'s Representative List of the Intangible Cultural Heritage of Humanity. Today it survives in festivals, museums, schools and television adaptations; the figures of Karagöz and Hacivat remain popular symbols of Turkish humour. Ortaoyunu, a related open-air folk theatre with live actors, shares some character types. // Karagöz ist das traditionelle türkische Schattentheater. Flache, bunte Lederfiguren werden an einen beleuchteten Schirm (perde) gehalten; ein Spieler spricht alle Rollen. Hacivat ist gebildet, höflich und spricht ein blumiges, osmanisch gefärbtes Türkisch; Karagöz ist ein einfacher, aufbrausender Mann aus dem Volk. Humor entsteht aus Missverständnissen: Hacivat benutzt ein gelehrtes Wort, Karagöz versteht ein ähnlich klingendes Alltagswort. Eine Legende verortet beide in Bursa als Bauarbeiter einer Moschee; die wirkliche Herkunft des Schattentheaters wird diskutiert. Gespielt wurde in Kaffeehäusern, besonders an Ramadanabenden. Auch auf dem Balkan war es bekannt. 2009 wurde Karagöz in die UNESCO-Liste des immateriellen Kulturerbes aufgenommen. Ortaoyunu ist ein verwandtes Volkstheater mit Schauspielern. // Karađoz je tradicionalni turski teatar sjenki. Ravne, šarene figure od kože drže se uz osvijetljeno platno (perde); jedan izvođač govori sve uloge. Hadživat je obrazovan, uljudan i govori kitnjastim, osmanskim stilom; Karađoz je prostodušan, plahovit čovjek iz naroda. Humor nastaje iz nesporazuma: Hadživat upotrijebi učenu riječ, a Karađoz čuje sličnu svakodnevnu. Legenda ih smješta u Bursu kao radnike na gradnji džamije; stvarno porijeklo teatra sjenki je predmet rasprave. Igrao se po kafanama, posebno ramazanskim večerima. Bio je poznat i na Balkanu. Karađoz je 2009. upisan na UNESCO-vu listu nematerijalnog kulturnog naslijeđa. Ortaoyunu je srodan narodni teatar sa živim glumcima.',
    x: [
      C('mc_comprehension', 'Where does most of the humour in Karagöz come from? // Woher kommt der Humor? // Odakle dolazi humor?', ['misunderstandings between learned Hacivat and plain Karagöz // Missverständnisse zwischen dem gelehrten Hacivat und Karagöz // nesporazumi između učenog Hadživata i prostodušnog Karađoza', 'slapstick only // nur Slapstick // samo slapstick', 'political speeches // politische Reden // političkih govora'], 0),
      C('true_false', 'According to the text, the Bursa story is a legend, and the real origins are discussed by historians. // Legende, Ursprünge umstritten. // Legenda, porijeklo se raspravlja.', TF, 0),
      M('word_matching', [['perde', 'screen // Schirm // platno'], ['muhavere', 'dialogue // Dialog // dijalog'], ['gölge oyunu', 'shadow play // Schattenspiel // teatar sjenki'], ['ortaoyunu', 'open-air folk theatre // Volkstheater im Freien // narodni teatar na otvorenom']]),
      C('specific_information', 'Where was Karagöz traditionally performed? // Wo wurde gespielt? // Gdje se tradicionalno izvodio?', ['in coffeehouses, especially on Ramadan evenings // in Kaffeehäusern, an Ramadanabenden // u kafanama, posebno ramazanskim večerima', 'only in palaces // nur in Palästen // samo u palačama', 'only on television // nur im Fernsehen // samo na televiziji'], 0),
      W('open_question', 'Write a short (original) Karagöz–Hacivat style dialogue (6–8 lines, 60–90 words) where Hacivat uses a formal word and Karagöz misunderstands it. // Schreibe einen kurzen Dialog im Karagöz-Stil. // Napiši kratki dijalog u stilu Karađoza.', 60, 90, 'Hacivat: Karagözüm, bugün sana bir müjdem var: Mahallemize bir kütüphane inşa edilecekmiş!\nKaragöz: İnşa mı? Ne güzel, ben de inşallah derim!\nHacivat: İnşallah değil, inşa! Yani bina yapılacak.\nKaragöz: Bina mı? Ben binaya değil, bir simide muhtacım.\nHacivat: Ah Karagözüm, ilim irfan midenin önüne geçmeli.\nKaragöz: İrfan mı? Bizim bakkal İrfan mı? O da veresiye vermiyor ki!\nHacivat: Yıktın perdeyi, eyledin viran!', ['formal word // gehobenes Wort // učena riječ', 'misunderstanding // Missverständnis // nesporazum', 'comic ending // komisches Ende // smiješan kraj']),
    ],
  },
  9: {
    i: 'Speaking: telling a joke – setup, timing, the punchline, and reading the audience; traditional Nasreddin Hodja and Temel jokes. // Sprechen: einen Witz erzählen. // Govor: pričanje vica.',
    v: [
      vb('güldürmek', 'güldürüyorum', 'to make (someone) laugh // zum Lachen bringen // nasmijati (nekoga)'),
      ph('can alıcı nokta', 'the crucial point|the punchline // der springende Punkt|die Pointe // ključna tačka|poenta'),
      ph('espri patlatmak', 'to crack a joke // einen Witz reißen // izvaliti šalu|ubaciti foru', { reg: 'informal' }),
    ],
    s: [
      s('İyi bir öğretmen, öğrencilerini düşündürürken güldürmeyi de bilir.', 'A good teacher knows how to make students laugh while making them think. // Zum Lachen bringen. // Dobar nastavnik zna nasmijati učenike dok ih tjera na razmišljanje.', 'güldürmeyi'),
      s('Fıkranın can alıcı noktasını unutursan, kimse gülmez.', 'If you forget the punchline of the joke, nobody laughs. // Die Pointe vergessen. // Ako zaboraviš poentu vica, niko se neće nasmijati.', 'can alıcı noktasını'),
      s('Toplantının en gergin anında bir espri patlattı, herkes rahatladı.', 'At the tensest moment of the meeting he cracked a joke and everyone relaxed. // Er riss einen Witz. // U najnapetijem trenutku sastanka izvalio je šalu i svi su se opustili.', 'espri patlattı'),
    ],
    x: [
      P('presentation', { q: 'Tell a traditional Nasreddin Hodja anecdote (about 45 seconds) with good timing: setup, a short pause, the punchline. Then explain in one sentence why it is funny. Model: the borrowed cauldron ("Kazan doğurdu"). // Erzähle eine Nasreddin-Hodscha-Anekdote. // Ispričaj anegdotu o Nasrudin-hodži.', m: 'Bir gün Nasreddin Hoca komşusundan bir kazan ödünç almış. Birkaç gün sonra kazanı geri götürmüş, ama içine küçük bir tencere koymuş. Komşu şaşırmış: "Hocam, bu tencere ne?" Hoca: "Kazanınız doğurdu" demiş. Komşu sevinmiş, tencereyi almış. Bir süre sonra Hoca yine kazanı istemiş, ama bu sefer geri getirmemiş. Komşu sormuş: "Hocam, kazanım nerede?" Hoca üzgün bir yüzle… (kısa bir duraklama) "Başınız sağ olsun, kazanınız öldü!" Komşu: "Hiç kazan ölür mü?" Hoca: "Doğurduğuna inandın da, öldüğüne neden inanmıyorsun?" Bu fıkra komik, çünkü komşunun kendi işine gelen absürt mantığı Hoca ona geri döndürüyor.', e: ['setup // Aufbau // uvod', 'pause // Pause // pauza', 'punchline // Pointe // poenta'] }),
      C('mc_comprehension', 'Which is the most important element of timing in a joke? // Wichtigstes Timing-Element? // Najvažniji element tajminga?', ['a short pause just before the punchline // kurze Pause vor der Pointe // kratka pauza prije poente', 'speaking as fast as possible // möglichst schnell // govoriti što brže', 'explaining the punchline first // Pointe zuerst erklären // prvo objasniti poentu'], 0),
      P('read_aloud', { t: 'Doğurduğuna inandın da, öldüğüne neden inanmıyorsun?' }),
      C('scenario_decision', 'At a formal business dinner with people you don\'t know, which joke type is safest? // Welcher Witz ist am sichersten? // Koji vic je najsigurniji?', ['a gentle self-ironic story // eine sanfte selbstironische Geschichte // blaga samoironična priča', 'a joke about a group or region // ein Witz über eine Gruppe // vic o nekoj grupi ili regiji', 'black humour about illness // schwarzer Humor über Krankheit // crni humor o bolesti'], 0),
      R('guided_conversation', 'At a friend\'s dinner, someone asks you to tell a joke or a funny story. Tell a short, inoffensive one (traditional or your own), then react to the others\' laughter (or silence!) with humour. // Erzähle einen kurzen, harmlosen Witz. // Ispričaj kratak, bezazlen vic.', [
        ['Ev sahibi', 'Hadi, sen de bir fıkra anlat! Senin ülkende neler anlatırlar?', 'Come on, you tell a joke too! What do they tell in your country? // Erzähl einen Witz! // Ajde, ispričaj i ti neki vic! Šta pričaju u tvojoj zemlji?'],
        ['Sen', '…', true],
        ['Ev sahibi', 'Hahaha! Bizde de buna benzer bir Temel fıkrası var. Ama asıl soru şu: Sen bunu Türkçe nasıl bu kadar güzel anlattın?', 'Hahaha! We have a similar Temel joke. But the real question is: how did you tell it so well in Turkish? // Wie hast du das so gut auf Türkisch erzählt? // Hahaha! I mi imamo sličan vic o Temelu. Ali pravo pitanje je: kako si to tako lijepo ispričao na turskom?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  10: {
    i: 'Chapter review: humour vocabulary, irony markers, exaggeration and understatement, satire, Karagöz, telling jokes. // Kapitelwiederholung. // Ponavljanje poglavlja.',
    v: [],
    s: [
      s('İyi bir mizah, insanı önce güldürür, sonra düşündürür.', 'Good humour first makes you laugh, then makes you think. // Erst lachen, dann denken. // Dobar humor te prvo nasmije, a onda natjera na razmišljanje.', 'mizah'),
    ],
    x: [
      Z('multiple_blanks', 'Komedyen modern iş hayatını tiye ___. · Seminerde herkes güldü, bir tek ben espriyi ___. · Utancımdan yerin dibine ___.', ['aldı :: aldı,verdi,etti', 'kaçırdım :: kaçırdım,yakaladım,attım', 'geçtim :: geçtim,girdim,battım']),
      M('word_matching', [['hiciv', 'satire // Satire // satira'], ['Ne demezsin!', 'You don\'t say! // Was du nicht sagst! // Ma šta kažeš!'], ['gölge oyunu', 'shadow play // Schattenspiel // teatar sjenki'], ['laf ebesi', 'never lost for words // nie um Worte verlegen // brzorek'], ['mübalağa', 'exaggeration // Übertreibung // pretjerivanje']]),
      C('reverse_translation', 'As if I didn\'t know! // Als ob ich das nicht wüsste! // Kao da ja ne znam!', ['Sanki ben bilmiyorum!', 'Belki ben bilmiyorum!', 'Ben bilmiyorum ki sanki mi?'], 0),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'İyi bir mizah, insanı önce güldürür, sonra düşündürür.|İyi bir mizah insanı önce güldürür, sonra düşündürür.', { a: 'İyi bir mizah, insanı önce güldürür, sonra düşündürür.' }),
      C('listen_select', 'Is the speaker sincere or ironic? // Ehrlich oder ironisch? // Iskren ili ironičan?', ['ironic // ironisch // ironičan', 'sincere // ehrlich // iskren'], 0, { a: 'Ooo, harika! Yağmur yağıyor, şemsiyem evde, otobüs de az önce kaçtı. Bugün tam benim günüm!' }),
      W('essay', 'Write an essay (160–190 words): "Should humour have limits?" Discuss satire, black humour and jokes about groups; consider freedom of expression and respect for others; give examples (fictional or traditional) and a balanced conclusion. // Essay: Hat Humor Grenzen? // Esej: treba li humor imati granice?', 160, 190, 'Mizah, insanın en eski ve en güçlü ifade biçimlerinden biridir. Hiciv, güçlüleri eleştirmenin; kara mizah ise acıyla baş etmenin bir yolu olabilir. Karagöz\'ün Hacivat\'la dalga geçmesinden bugünkü stand-up gösterilerine kadar mizah, toplumun kendine ayna tutmasını sağlar. Bu açıdan bakıldığında mizaha sınır koymak, düşünce özgürlüğünü kısıtlamak gibi görünebilir.\n\nNe var ki her güldüren söz masum değildir. Bir grubun dini, kökeni ya da engeli üzerinden yapılan şakalar, o grubu küçümseyen kalıp yargıları güçlendirebilir. Kaldı ki şakanın hedefi olan kişi çoğu zaman gülmez; sadece kıs kıs gülen çoğunluğa katılmak zorunda hisseder.\n\nBence asıl soru "mizahın sınırı var mı?" değil, "mizah kime yöneliyor?" sorusudur. Güçlü olanı, kendimizi ya da absürt durumları hedef alan mizah özgürleştirir; zaten zor durumda olanı hedef alan mizah ise çoğu zaman sadece kırar. Kısacası, iyi mizah sınırları yasaklarla değil, empatiyle çizer.', ['both sides // beide Seiten // obje strane', 'examples // Beispiele // primjeri', 'balanced conclusion // ausgewogenes Fazit // uravnotežen zaključak'], { rubric: ['structure', 'coherence', 'grammar', 'task'] }),
    ],
  },
};
module.exports = fin(ch);
