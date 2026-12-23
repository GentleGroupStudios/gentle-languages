const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { fin } = require('./_x');

// C1 c15 — Dil Düzeyleri (register-variation). The three versions of the event, the overheard conversations and the dialogues are fictional.
const ch = {
  1: {
    i: 'Register markers: slang, jargon, accent, standard language, street language, office jargon, to honour with one\'s presence, to reside. // Registermerkmale. // Oznake registra.',
    r: 'uslup resmiyet samimiyet laubali konusma-dili',
    v: [
      n('argo', 'slang // der Slang|Argot // sleng|žargon'),
      n('jargon', 'jargon // der Fachjargon // stručni žargon'),
      n('şive', 'accent|regional pronunciation // die Mundart|der Akzent // naglasak|izgovor (regionalni)'),
      ph('standart dil', 'standard language // die Standardsprache // standardni jezik'),
      ph('sokak dili', 'street language // die Straßensprache // ulični jezik'),
      ph('plaza dili', '"plaza language" (office Turkish mixed with English) // „Plaza-Sprache“ (Büro-Türkisch mit Englisch) // „plaza jezik“ (kancelarijski turski s engleskim)'),
      ph('teşrif etmek', 'to honour with one\'s presence|to come (very formal) // beehren // udostojiti se doći', { reg: 'formal' }),
      ph('ikamet etmek', 'to reside (formal) // wohnhaft sein // boraviti|prebivati', { reg: 'formal' }),
    ],
    s: [
      s('Gençler arasında kullanılan argo kelimeler çok hızlı değişiyor.', 'Slang words used among young people change very quickly. // Jugendslang ändert sich schnell. // Sleng riječi među mladima mijenjaju se vrlo brzo.', 'argo'),
      s('Doktorlar kendi aralarında tıp jargonuyla konuşuyor.', 'Doctors speak among themselves in medical jargon. // Ärzte sprechen Fachjargon. // Ljekari među sobom govore medicinskim žargonom.', 'jargonuyla'),
      s('Karadenizli şivesini İstanbul\'da yıllarca yaşamasına rağmen kaybetmedi.', 'Despite living in Istanbul for years he didn\'t lose his Black Sea accent. // Er behielt seinen Akzent. // Uprkos godinama u Istanbulu nije izgubio crnomorski naglasak.', 'şivesini'),
      s('Haber spikerleri standart dili kullanmaya özen gösterir.', 'News presenters take care to use the standard language. // Nachrichtensprecher nutzen die Standardsprache. // Voditelji vijesti paze da koriste standardni jezik.', 'standart dili'),
      s('Romanın karakterleri sokak dilini çok doğal kullanıyor.', 'The novel\'s characters use street language very naturally. // Die Figuren sprechen Straßensprache. // Likovi romana vrlo prirodno koriste ulični jezik.', 'sokak dilini'),
      s('"Toplantıyı schedule edelim" gibi cümleler plaza dilinin tipik örnekleridir.', 'Sentences like "Let\'s schedule the meeting" are typical examples of "plaza language". // Typische Plaza-Sprache. // Rečenice poput „Toplantıyı schedule edelim“ tipični su primjeri plaza jezika.', 'plaza dilinin'),
      s('Valimiz de törenimizi teşrif ettiler.', 'Our governor also honoured our ceremony with his presence. // Der Gouverneur beehrte uns. // Naš guverner također je udostojio našu ceremoniju svojim prisustvom.', 'teşrif ettiler'),
      s('Başvuru sahibinin en az iki yıldır şehirde ikamet etmesi gerekir.', 'The applicant must have resided in the city for at least two years. // Mindestens zwei Jahre wohnhaft. // Podnosilac mora najmanje dvije godine boraviti u gradu.', 'ikamet etmesi'),
    ],
    x: [
      M('word_matching', [['argo', 'slang // Slang // sleng'], ['jargon', 'jargon // Fachjargon // žargon'], ['şive', 'accent // Akzent // naglasak'], ['teşrif etmek', 'gelmek (very formal)'], ['ikamet etmek', 'oturmak (formal)']]),
      K('word_categorization', [['formal // formell // formalno', ['teşrif etmek', 'ikamet etmek']], ['informal // informell // neformalno', ['argo', 'sokak dili']]]),
      C('vocabulary_in_context', 'Bilgisayarcıların "deploy etmek, merge etmek" gibi ifadeleri bir tür meslek ___.', ['jargonudur', 'şivesidir', 'argosudur'], 0),
      C('synonym_selection', 'Neutral equivalent of "ikamet etmek": // Neutral: // Neutralno:', ['oturmak', 'teşrif etmek', 'takılmak'], 0),
      I('vocabulary_recall', 'Turkish for "standard language"? // Türkisch für „Standardsprache“? // Turski za „standardni jezik“?', 'standart dil|ölçünlü dil'),
    ],
  },
  2: {
    i: 'Reading: one (fictional) event – a burst water pipe at a library – told in three registers: an official notice, a news report and a text message. // Lesen: ein Ereignis, drei Register. // Čitanje: jedan događaj, tri registra.',
    v: [
      ph('lütfetmek', 'to be so kind as to (honorific) // die Güte haben // biti ljubazan da|udostojiti se', { reg: 'formal' }),
      n('zat', 'person (honorific)|essence // die Person (ehrerbietig) // osoba (počasno)', { reg: 'formal' }),
      vb('buyurmak', 'buyuruyorum', 'to say/come/order (honorific) // geruhen|sagen (ehrerbietig) // izvoljeti|reći (počasno)'),
      adj('kaba', 'rude|coarse // grob|unhöflich // grub|neotesan'),
    ],
    s: [
      s('Hocam, bu kitabı imzalamayı lütfeder misiniz?', 'Professor, would you be so kind as to sign this book? // Hätten Sie die Güte zu signieren? // Profesore, biste li bili ljubazni da potpišete ovu knjigu?', 'lütfeder misiniz'),
      s('Toplantıya katılan zatların listesi ekte sunulmuştur.', 'The list of persons attending the meeting is attached. // Die Liste der Anwesenden liegt bei. // Spisak osoba prisutnih na sastanku nalazi se u prilogu.', 'zatların'),
      s('Buyurun, sizi dinliyorum.', 'Please go ahead, I\'m listening. // Bitte, ich höre. // Izvolite, slušam vas.', 'Buyurun'),
      s('Bu kadar kaba konuşmana gerek yoktu.', 'There was no need for you to speak so rudely. // Du musstest nicht so grob sein. // Nije bilo potrebe da tako grubo govoriš.', 'kaba'),
    ],
    rd: rd('Bir olay, üç üslup', 'article',
      '(Aşağıdaki metinler kurgusaldır; aynı olayın farklı üsluplarla nasıl anlatılabileceğini göstermek için yazılmıştır.)\n\n1) RESMÎ DUYURU\n\nDEĞERLİ KULLANICILARIMIZIN DİKKATİNE\n\nKütüphanemizin zemin katında 12 Mart Salı günü sabah saatlerinde meydana gelen su borusu arızası nedeniyle okuma salonu geçici olarak hizmet dışı kalmıştır. Arızanın giderilmesine yönelik çalışmalar sürmekte olup salonun en geç 19 Mart tarihinde yeniden kullanıma açılması planlanmaktadır. Bu süre zarfında ödünç verme ve iade işlemleri birinci kattaki danışma masasından yürütülecektir. Kullanıcılarımızın anlayışla karşılamalarını rica eder, yaşanan aksaklıktan dolayı özür dileriz.\n\nKütüphane Müdürlüğü\n\n2) HABER METNİ (yerel bir haber sitesi)\n\nKÜTÜPHANEDE SU BASKINI: OKUMA SALONU BİR HAFTA KAPALI\n\nŞehrin en büyük halk kütüphanesinde dün sabah patlayan bir su borusu, zemin kattaki okuma salonunu kullanılamaz hâle getirdi. Görevliler, sabah erken saatlerde salona girdiklerinde zeminin suyla kaplı olduğunu fark etti. Kütüphane yönetimi, kitapların büyük bölümünün zamanında rafların üst katlarına taşındığını ve ciddi bir kayıp yaşanmadığını açıkladı. Salonun önümüzdeki salı gününe kadar kapalı kalması bekleniyor. Sınav dönemine denk gelen kapanış, özellikle öğrencileri zor durumda bıraktı.\n\n3) ARKADAŞA MESAJ\n\nKanka kütüphane suya gömülmüş yaa 😩 boru patlamış sabah. Okuma salonu bi hafta kapalıymış. Napıcaz şimdi, sınav cuma! Kafede mi çalışsak? Sen naptın, notları aldın mı hocadan? Yazsana bi.',
      null,
      [
        q('main_idea', 'Üç metnin ortak konusu nedir?', ['Kütüphanede patlayan bir su borusu ve okuma salonunun kapanması', 'Yeni bir kütüphanenin açılışı', 'Bir sınavın ertelenmesi'], 0),
        q('specific_information', 'Resmî duyuruya göre ödünç verme işlemleri nerede yapılacak?', ['Birinci kattaki danışma masasında', 'Okuma salonunda', 'İnternet üzerinden'], 0),
        q('mc_comprehension', 'Haber metni, duyuruda olmayan hangi bilgiyi veriyor?', ['Kapanışın sınav dönemine denk geldiğini ve öğrencileri zorladığını', 'Salonun açılış tarihini', 'Arızanın sebebini'], 0),
        q('contextual_vocabulary', 'Mesajdaki "suya gömülmüş" ne demek?', ['Su basmış, her yer su olmuş', 'Su içmiş', 'Suya atlamış'], 0),
        q('mc_comprehension', 'Hangi metin edilgen ve "-mAktAdIr" yapılarını en çok kullanıyor?', ['Resmî duyuru', 'Haber metni', 'Arkadaşa mesaj'], 0),
        q('true_false', 'Haber metnine göre pek çok kitap su yüzünden yok oldu.', ['Doğru', 'Yanlış'], 1),
      ],
      [['hizmet dışı kalmak', 'to be out of service // außer Betrieb sein // biti van funkcije'], ['bu süre zarfında', 'during this period // währenddessen // za to vrijeme'], ['aksaklık', 'disruption // Störung // poteškoća'], ['su baskını', 'flooding // Überschwemmung // poplava'], ['denk gelmek', 'to coincide // zusammenfallen // poklopiti se']]),
    x: [
      K('word_categorization', [['official notice // Amtliche Mitteilung // službeno obavještenje', ['hizmet dışı kalmıştır', 'rica eder', 'bu süre zarfında']], ['news // Nachricht // vijest', ['kullanılamaz hâle getirdi', 'bekleniyor']], ['text message // SMS // poruka', ['kanka', 'napıcaz', 'yazsana bi']]]),
      M('word_matching', [['napıcaz', 'ne yapacağız'], ['bi', 'bir'], ['naptın', 'ne yaptın'], ['kapalıymış', 'kapalı imiş (duyulan)']]),
      C('long_reading', 'Why does the message use "-mIş" (gömülmüş, patlamış, kapalıymış)? // Warum -mIş? // Zašto -mIş?', ['the writer heard the news rather than witnessing it // gehört, nicht erlebt // pisac je čuo, nije vidio', 'it is very formal // sehr formell // vrlo formalno', 'it is future tense // Zukunft // budućnost'], 0),
      W('summarization', 'Write a fourth version: a short, polite e-mail (60–80 words) from a student to her professor asking whether the exam could take place elsewhere or be postponed because of the closure. // Vierte Version: E-Mail an die Professorin. // Četvrta verzija: e-mail profesorici.', 60, 80, 'Sayın Hocam,\n\nBildiğiniz gibi kütüphanenin okuma salonu su borusu arızası nedeniyle bir hafta kapalı kalacak. Pek çok arkadaşımız sınava hazırlanmak için bu salonu kullanıyordu. Bu nedenle cuma günkü sınavın bir hafta ertelenmesinin mümkün olup olmadığını öğrenmek istiyorum. Eğer bu mümkün değilse, sınav öncesinde bölümdeki boş derslikleri kullanabilir miyiz?\n\nAnlayışınız için şimdiden teşekkür ederim.\nSaygılarımla,\nElif Kaya', ['polite register // höfliches Register // učtiv registar', 'clear request // klare Bitte // jasna molba']),
    ],
  },
  3: {
    i: 'Grammar: formal vs. colloquial forms – honorific verbs, -mAktAdIr vs. -(I)yor, passive-impersonal style, address and particles. // Grammatik: formell vs. umgangssprachlich. // Gramatika: formalno i kolokvijalno.',
    v: [
      ph('nezaket kuralları', 'rules of politeness|etiquette // die Höflichkeitsregeln // pravila pristojnosti'),
      adj('uygunsuz', 'inappropriate // unangemessen // neprikladan'),
      adj('yerinde', 'appropriate|apt|well-placed // angebracht|treffend // umjestan|prikladan'),
    ],
    s: [
      s('Her kültürün kendine özgü nezaket kuralları vardır.', 'Every culture has its own rules of politeness. // Jede Kultur hat eigene Höflichkeitsregeln. // Svaka kultura ima svoja pravila pristojnosti.', 'nezaket kuralları'),
      s('Bu şaka resmî bir toplantıda biraz uygunsuz kaçtı.', 'This joke was rather inappropriate in a formal meeting. // Der Witz war unangemessen. // Ova šala bila je pomalo neprikladna na službenom sastanku.', 'uygunsuz'),
      s('Bence çok yerinde bir eleştiri yaptın.', 'I think you made a very apt criticism. // Eine sehr treffende Kritik. // Mislim da si iznio vrlo umjesnu kritiku.', 'yerinde'),
    ],
    g: gn('tr-g-register-variation', 'Lexical levels: teşrif etmek / gelmek / uğramak; ikamet etmek / oturmak / takılmak; vefat etmek / ölmek; tedarik etmek / bulmak / ayarlamak; istirahat etmek / dinlenmek / kafa dinlemek. Grammar: -mAktAdIr / -mIştIr and passive-impersonal (… rica olunur, … gerekmektedir) mark official writing; -(I)yor / -DI neutral speech. Honorific verbs: buyurmak (Buyurun! Ne buyurdunuz?), lütfetmek (lütfeder misiniz), zahmet etmek (zahmet olmazsa). Address: Sayın … / Efendim – Hocam / Ali Bey / Ayşe Hanım – Abi / Abla / Kanka. Particles ya, işte, şey, valla, hani belong to speech. Mixing levels can create humour or irony. // Wortebenen: teşrif etmek / gelmek / uğramak; ikamet etmek / oturmak / takılmak; vefat etmek / ölmek. Grammatik: -mAktAdIr/-mIştIr und Passiv = amtlich; -(I)yor/-DI neutral. Ehrenverben: buyurmak, lütfetmek, zahmet etmek. Anrede: Sayın / Hocam / Abi. Partikeln ya, işte, şey, valla = gesprochen. Mischen erzeugt Humor/Ironie. // Leksički nivoi: teşrif etmek / gelmek / uğramak; ikamet etmek / oturmak / takılmak; vefat etmek / ölmek. Gramatika: -mAktAdIr/-mIştIr i pasiv = službeno; -(I)yor/-DI neutralno. Počasni glagoli: buyurmak, lütfetmek, zahmet etmek. Obraćanje: Sayın / Hocam / Abi. Partikule ya, işte, şey, valla = govorno. Miješanje stvara humor/ironiju.', [
      ['Sayın yolcularımız, uçağımız kısa bir süre sonra iniş yapacaktır; lütfen kemerlerinizi bağlayınız.', 'Dear passengers, our plane will be landing shortly; please fasten your seatbelts. // Wir landen in Kürze. // Poštovani putnici, naš avion uskoro slijeće; molimo vežite pojaseve.'],
      ['Ya işte, şey, uçak birazdan iniyomuş, kemerleri bağlayalım diyorlar.', 'Yeah, like, the plane\'s landing soon, they\'re saying fasten your seatbelts. // Na ja, wir landen gleich. // Pa eto, kao, avion uskoro slijeće, kažu da vežemo pojaseve.'],
    ]),
    x: [
      I('sentence_transformation', 'Make it official: Yarın kütüphaneyi açmıyoruz. → Kütüphane yarın hizmet … // Amtlich. // Službeno.', 'vermeyecektir|vermemektedir|dışı olacaktır'),
      C('appropriate_response', 'Your elderly neighbour knocks. Polite, warm response? // Ältere Nachbarin klopft. // Starija komšinica kuca.', ['Buyurun teyzeciğim, hoş geldiniz!', 'Noluyo ya?', 'Teşrifinizi arz ederim.'], 0),
      K('word_categorization', [['honorific // ehrerbietig // počasno', ['buyurmak', 'lütfetmek', 'teşrif etmek']], ['neutral // neutral // neutralno', ['söylemek', 'gelmek', 'yapmak']]]),
      C('mc_comprehension', 'A friend writes "Zatıâlinizin bu akşam teşrifini bekliyorum 😄". The effect is… // Die Wirkung ist … // Učinak je…', ['playful irony through over-formality // spielerische Ironie // razigrana ironija pretjeranom formalnošću', 'a genuine official invitation // echte Einladung // pravi službeni poziv', 'rude // unhöflich // nepristojno'], 0),
      Z('fill_blank', 'Zahmet ___, kapıyı kapatır mısınız? · Hocam, ne ___?', ['olmazsa :: olmazsa,olursa,olmasın', 'buyurdunuz :: buyurdunuz,dediniz be,diyon']),
    ],
  },
  4: {
    i: 'Listening: overheard conversations (fictional) – on a bus, in an office and at a market. Identify the register and the relationship between speakers. // Hören: mitgehörte Gespräche. // Slušanje: slučajno čuti razgovori.',
    v: [
      vb('yuvarlamak', 'yuvarlıyorum', 'to slur|to swallow (words); to round // verschlucken (Wörter); runden // gutati (riječi)|zaokružiti'),
      ph('alay etmek', 'to mock // sich lustig machen // rugati se'),
      vb('incitmek', 'incitiyorum', 'to hurt (feelings) // kränken|verletzen // povrijediti'),
    ],
    s: [
      s('Çok hızlı konuşup kelimeleri yuvarlıyor, anlamak zor.', 'He speaks very fast and swallows his words; it\'s hard to understand. // Er verschluckt Wörter. // Govori vrlo brzo i guta riječi, teško ga je razumjeti.', 'yuvarlıyor'),
      s('Başkalarının şivesiyle alay etmek hoş değil.', 'Mocking other people\'s accents isn\'t nice. // Sich über Akzente lustig machen ist nicht nett. // Nije lijepo rugati se tuđem naglasku.', 'alay etmek'),
      s('Seni incitmek istemedim, özür dilerim.', 'I didn\'t mean to hurt you, I\'m sorry. // Ich wollte dich nicht kränken. // Nisam te htio povrijediti, izvini.', 'incitmek'),
    ],
    x: [
      C('extended_listening', 'Which conversation is between strangers who are being polite? // Welches Gespräch ist höflich zwischen Fremden? // Koji razgovor je učtiv među strancima?', ['the bus (B) // im Bus // u autobusu', 'the office (A) // im Büro // u kancelariji', 'the market (C) // auf dem Markt // na pijaci'], 0, { a: '(Kurgusal konuşmalar.) B – Otobüste: "Affedersiniz, bu otobüs Kadıköy\'e gider mi?" "Gider efendim, üç durak sonra inersiniz." "Çok teşekkür ederim, sağ olun." A – Ofiste: "Ayşe Hanım, raporu cuma gününe kadar bitirebilir misiniz? Müdür bey toplantıda sormuş." "Tabii efendim, perşembe akşamı size iletirim." C – Pazarda: "Abla, domatesler kaç para?" "Kilosu kırk, gel bak, bal gibi domates!" "Valla güzel, iki kilo ver bakalım." "Al canım, afiyet olsun!"' }),
      C('mc_comprehension', 'In the office conversation, what tells you about hierarchy? // Was zeigt die Hierarchie? // Šta pokazuje hijerarhiju?', ['"Ayşe Hanım", "efendim", "Müdür bey" // Anrede und efendim // oslovljavanje i efendim', 'slang words // Slang // sleng', 'shouting // Schreien // vikanje'], 0, { a: '"Ayşe Hanım, raporu cuma gününe kadar bitirebilir misiniz? Müdür bey toplantıda sormuş." "Tabii efendim, perşembe akşamı size iletirim."' }),
      C('speaker_intention', 'Why does the market seller say "Al canım"? // Warum „Al canım“? // Zašto „Al canım“?', ['to be warm and friendly with a customer // warm und freundlich // da bude topla i prijateljska', 'to insult the customer // beleidigen // da uvrijedi', 'because they are relatives // Verwandte // jer su rođaci'], 0, { a: '"Valla güzel, iki kilo ver bakalım." "Al canım, afiyet olsun!"' }),
      M('word_matching', [['efendim', 'polite address // höfliche Anrede // učtivo obraćanje'], ['abla', 'friendly address to a woman // freundliche Anrede // prijateljsko obraćanje ženi'], ['valla', 'honestly (colloquial) // ehrlich // stvarno'], ['bal gibi', 'sweet as honey, excellent // super // odličan']], { a: 'Abla, domatesler kaç para? Gel bak, bal gibi domates! Valla güzel. Tabii efendim.' }),
      I('dictation', 'Write the polite question from the bus. // Schreib die höfliche Frage. // Napiši učtivo pitanje.', 'Affedersiniz, bu otobüs Kadıköy\'e gider mi?|Affedersiniz bu otobüs Kadıköy\'e gider mi?', { a: 'Affedersiniz, bu otobüs Kadıköy\'e gider mi?' }),
    ],
  },
  5: {
    i: 'Writing: rewriting the same content for a different audience – from expert to layperson, from official to friendly, and back. // Schreiben: für ein anderes Publikum umschreiben. // Pisanje: prepisivanje za drugu publiku.',
    rr: 'okur-kitlesi',
    v: [
      vb('uyarlamak', 'uyarlıyorum', 'to adapt // anpassen|bearbeiten // prilagoditi|adaptirati'),
      adj('gündelik', 'everyday|daily // alltäglich // svakodnevni'),
    ],
    s: [
      s('Roman, çocuklar için sadeleştirilerek uyarlandı.', 'The novel was adapted for children by simplifying it. // Für Kinder bearbeitet. // Roman je prilagođen djeci pojednostavljivanjem.', 'uyarlandı'),
      s('Derginin okur kitlesi çoğunlukla üniversite öğrencileri.', 'The magazine\'s readership is mostly university students. // Die Leserschaft sind Studierende. // Čitalačku publiku časopisa uglavnom čine studenti.', 'okur kitlesi'),
      s('Bilimsel kavramları gündelik bir dille anlatmak kolay değil.', 'Explaining scientific concepts in everyday language isn\'t easy. // Wissenschaft in Alltagssprache. // Nije lako objasniti naučne pojmove svakodnevnim jezikom.', 'gündelik'),
    ],
    x: [
      C('correct_sentence_selection', 'Rewrite for a 10-year-old: "Hasta, ameliyat sonrası 48 saat süreyle gözetim altında tutulacaktır." // Für ein Kind. // Za dijete.', ['Ameliyattan sonra doktorlar iki gün boyunca ona yakından bakacak.', 'Hasta 48 saat gözetim altında tutulacaktır.', 'Hastanın gözetimi 48 saattir.'], 0),
      I('sentence_transformation', 'Rewrite the text message formally: "Yarın gelemiyom, hastayım ya." → Yarın hastalığım nedeniyle … // Formell. // Formalno.', 'gelemeyeceğim|katılamayacağım|işe gelemeyeceğim|gelemeyeceğimi bildiririm'),
      K('word_categorization', [['for experts // für Experten // za stručnjake', ['ameliyat sonrası gözetim', 'hipertansiyon']], ['for laypeople // für Laien // za laike', ['ameliyattan sonra yakından bakmak', 'yüksek tansiyon']]]),
      W('essay', 'Take this (fictional) official notice and rewrite it twice (70–90 words each): (a) as a friendly post for the neighbourhood WhatsApp group, (b) as a short explanation for an elderly neighbour who doesn\'t use the internet. Notice: "Mahallemizde 3–5 Nisan tarihleri arasında doğal gaz hattı bakım çalışması yapılacak olup belirtilen tarihlerde 09.00–17.00 saatleri arasında gaz verilemeyecektir. Vatandaşlarımızın gerekli tedbirleri almaları rica olunur." // Zweimal umschreiben. // Dvaput prepiši.', 140, 180, '(a) WhatsApp grubu için:\nMerhaba komşular! 👋 Haber verelim: 3–5 Nisan arasında mahallede doğal gaz hattında bakım var. Bu üç gün sabah 9\'dan akşam 5\'e kadar gaz olmayacak. Yani kombi çalışmayacak, ocakta yemek de pişiremeyeceğiz. Elektrikli ısıtıcısı olan çıkarsın, yemekleri de akşama ya da sabah erkene ayarlayalım. Yardıma ihtiyacı olan olursa yazsın, el birliğiyle hallederiz! 😊\n\n(b) Yaşlı komşu için:\nFatma Teyze, size bir şey söylemek istedim. Nisan\'ın üçünden beşine kadar, yani önümüzdeki perşembeden cumartesiye, belediye gaz borularında çalışma yapacak. Bu günlerde sabahtan akşam beşe kadar gaz olmayacak. Kombiniz ve ocağınız çalışmayacak. İsterseniz bizim elektrikli sobamızı getireyim, öğlen de size sıcak çorba getiririm. Merak etmeyin, akşam olunca gaz yine gelecek.', ['two versions // zwei Versionen // dvije verzije', 'appropriate tone // passender Ton // primjeren ton', 'content preserved // Inhalt erhalten // sadržaj sačuvan'], { rubric: ['task', 'vocabulary', 'formality', 'clarity'] }),
    ],
  },
  6: {
    i: 'Dialogue: a student representative talks first to the (fictional) minister of education at a ceremony, then to a friend about the same topic. // Dialog: mit einem Minister und einem Freund. // Dijalog: s ministrom i s prijateljem.',
    v: [
      n('protokol', 'protocol|official seating/ceremonial order // das Protokoll // protokol'),
      n('hürmet', 'respect|esteem (formal) // die Ehrerbietung // poštovanje', { reg: 'formal' }),
      adj('saygıdeğer', 'esteemed|venerable // ehrwürdig|geschätzt // poštovani|uvaženi'),
    ],
    s: [
      s('Protokol gereği önce vali konuştu.', 'According to protocol, the governor spoke first. // Laut Protokoll sprach zuerst der Gouverneur. // Po protokolu je prvo govorio guverner.', 'Protokol'),
      s('Hocamıza hürmetlerimi sunarım.', 'I offer my respects to our professor. // Meine Ehrerbietung dem Lehrer. // Izražavam poštovanje našem profesoru.', 'hürmetlerimi'),
      s('Saygıdeğer konuklarımız, hoş geldiniz.', 'Esteemed guests, welcome. // Geschätzte Gäste, willkommen. // Uvaženi gosti, dobro došli.', 'Saygıdeğer'),
    ],
    d: dl('Bakanla ve arkadaşla // Mit dem Minister und mit dem Freund // S ministrom i s prijateljem', 'Fictional: student representative Can at a ceremony with the (fictional) minister, then on the phone with his friend Mert. // Fiktiv. // Izmišljeno.', [
      ['Can', 'Sayın Bakanım, öğrenciler adına hoş geldiniz demek istiyorum. Müsaadenizle kısa bir konuya değinmek istiyorum.', 'Honourable Minister, I would like to welcome you on behalf of the students. With your permission, I\'d like to touch on a brief matter. // Mit Ihrer Erlaubnis … // Poštovani ministre, želim vam u ime studenata poželjeti dobrodošlicu. Uz vašu dozvolu, želio bih se kratko osvrnuti na jedno pitanje.'],
      ['Bakan', 'Buyurun, sizi dinliyorum.', 'Please go ahead, I\'m listening. // Bitte, ich höre. // Izvolite, slušam vas.'],
      ['Can', 'Yurtlarımızdaki çalışma salonları, sınav dönemlerinde ihtiyacı karşılamakta zorlanmaktadır. Bu konunun değerlendirilmesini arz ederiz.', 'The study rooms in our dormitories struggle to meet demand during exam periods. We respectfully request that this matter be considered. // Wir bitten um Prüfung. // Čitaonice u našim domovima teško zadovoljavaju potrebe u ispitnom periodu. Molimo da se ovo pitanje razmotri.'],
      ['Bakan', 'Not aldım, ilgili arkadaşlarımız inceleyecek. Teşekkür ederim.', 'Noted, my colleagues concerned will look into it. Thank you. // Notiert. // Zabilježio sam, nadležne kolege će to razmotriti. Hvala.'],
      ['Can', '(Telefonda) Mert, kanka, inanamazsın! Bakana yurt meselesini söyledim ya! "Not aldım" dedi, bakalım n\'olcak.', '(On the phone) Mert, mate, you won\'t believe it! I told the minister about the dorm thing! He said "noted" – let\'s see what happens. // Ich hab\'s dem Minister gesagt! // (Telefonom) Mert, brate, nećeš vjerovati! Rekao sam ministru za dom! Rekao je „zabilježio sam“, da vidimo šta će biti.'],
      ['Mert', 'Oha, cidden mi? Helal olsun ya! Heyecanlandın mı bari?', 'Whoa, seriously? Respect! Were you nervous at least? // Krass, echt? // Ma daj, ozbiljno? Svaka čast! Jesi li bar bio nervozan?'],
      ['Can', 'Elim ayağım titriyodu abi. "Arz ederiz" falan dedim, kendimi memur gibi hissettim!', 'My hands and feet were shaking, man. I said "arz ederiz" and all that – I felt like a civil servant! // Ich fühlte mich wie ein Beamter! // Tresle su mi se i ruke i noge, brate. Rekao sam „arz ederiz“ i to, osjećao sam se kao službenik!'],
    ]),
    x: [
      K('word_categorization', [['to the minister // zum Minister // ministru', ['Sayın Bakanım', 'Müsaadenizle', 'arz ederiz']], ['to the friend // zum Freund // prijatelju', ['kanka', 'n\'olcak', 'titriyodu abi']]]),
      C('dialogue_comprehension', 'What did Can ask the minister to consider? // Worum bat Can? // Šta je Can tražio?', ['insufficient study rooms in dormitories // zu wenige Lernräume // nedovoljno čitaonica u domovima', 'cheaper food // billigeres Essen // jeftiniju hranu', 'longer holidays // längere Ferien // duže praznike'], 0),
      C('speaker_intention', 'Why does Can joke "kendimi memur gibi hissettim"? // Warum dieser Witz? // Zašto ta šala?', ['he noticed how unusually formal his own language was // er bemerkte seine Förmlichkeit // primijetio je koliko je bio formalan', 'he wants to become a civil servant // er will Beamter werden // želi postati službenik', 'the minister insulted him // beleidigt // ministar ga je uvrijedio'], 0),
      M('word_matching', [['Müsaadenizle', 'izninizle'], ['n\'olcak', 'ne olacak'], ['titriyodu', 'titriyordu'], ['Helal olsun', 'tebrikler, aferin (samimi)']]),
      R('roleplay', 'Tell the same news twice: (1) to your company\'s CEO at a reception, (2) to your sister on the phone – you have been accepted for a master\'s programme abroad. // Zweimal erzählen. // Ispričaj dvaput.', [
        ['Genel Müdür', 'Sizi tebrik ettiklerini duydum, hayırdır?', 'I heard people congratulating you – what\'s the occasion? // Was ist der Anlass? // Čuo sam da vam čestitaju, o čemu se radi?'],
        ['Sen', '…', true],
        ['Kız kardeş', 'Alo? Sesin çok heyecanlı geliyor, noldu?', 'Hello? You sound really excited – what happened? // Was ist passiert? // Halo? Zvučiš jako uzbuđeno, šta se desilo?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Grammar: spoken contractions – napıyosun, gelcem, bi, noluyo, -yo – understanding informal speech and messages. // Grammatik: gesprochene Kontraktionen. // Gramatika: govorne kontrakcije.',
    v: [
      ph('ses düşmesi', 'elision|sound dropping // der Lautausfall // ispadanje glasa'),
      ph('yazıya geçirmek', 'to put into writing|to transcribe // verschriftlichen // zapisati|prenijeti u pisani oblik'),
      ph('ağızdan ağıza', 'by word of mouth // mündlich überliefert // od usta do usta'),
    ],
    s: [
      s('"Napıyosun" kelimesinde birkaç ses düşmesi var.', 'There are several elisions in the word "napıyosun". // Mehrere Lautausfälle. // U riječi „napıyosun“ ima nekoliko ispadanja glasova.', 'ses düşmesi'),
      s('Anneannemin anlattığı masalları yazıya geçirdim.', 'I wrote down the tales my grandmother told. // Ich habe die Märchen aufgeschrieben. // Zapisala sam bajke koje je pričala nana.', 'yazıya geçirdim'),
      s('Bu türküler yüzyıllardır ağızdan ağıza aktarılıyor.', 'These folk songs have been passed on by word of mouth for centuries. // Mündlich überliefert. // Ove narodne pjesme stoljećima se prenose od usta do usta.', 'ağızdan ağıza'),
    ],
    g: gn('tr-g-register-variation', 'Common spoken reductions: (1) -yor- before a vowel/consonant → -yo-: geliyor → geliyo, diyorum → diyom / diyorum, bilmiyorum → bilmiyom. (2) Future -AcAk- → -cA(k)-: geleceğim → gelcem / gelicem, yapacağız → yapcaz / yapıcaz. (3) ne + verb: ne yapıyorsun → napıyosun, ne oluyor → noluyo, ne olacak → n\'olcak. (4) bir → bi, şey → şey (filler), değil mi → di mi, bir şey → bişey. (5) imperative -sAnA (gelsene, yazsana) for friendly urging. Understand these in speech, films and chat messages; in formal writing always use full forms. // Häufige Reduktionen: -yor → -yo (geliyo, bilmiyom); Futur → -cA(k) (gelcem, yapcaz); ne + Verb (napıyosun, noluyo, n\'olcak); bir → bi, bir şey → bişey, değil mi → di mi; -sAnA (gelsene). Verstehen, aber formell voll schreiben. // Česte redukcije: -yor → -yo (geliyo, bilmiyom); futur → -cA(k) (gelcem, yapcaz); ne + glagol (napıyosun, noluyo, n\'olcak); bir → bi, bir şey → bişey, değil mi → di mi; -sAnA (gelsene). Razumjeti, ali formalno pisati puno.', [
      ['Akşam napıyosun? Bi kahve içelim mi?', 'What are you doing tonight? Shall we have a coffee? // Was machst du heute Abend? // Šta radiš večeras? Hoćemo li na kafu?'],
      ['Bilmiyom ya, yarın söylicem sana.', 'I dunno, I\'ll tell you tomorrow. // Weiß nicht, sag\'s dir morgen. // Ne znam, reći ću ti sutra.'],
    ]),
    x: [
      M('word_matching', [['söylicem', 'söyleyeceğim'], ['bişey', 'bir şey'], ['di mi', 'değil mi'], ['yapcaz', 'yapacağız'], ['geliyo', 'geliyor']]),
      I('sentence_transformation', 'Write in full standard Turkish: Napıyosun, gelcen mi bugün? → … // In Standardsprache. // Standardno.', 'Ne yapıyorsun, gelecek misin bugün?|Ne yapıyorsun, bugün gelecek misin?|Ne yapıyorsun? Bugün gelecek misin?|Ne yapıyorsun? Gelecek misin bugün?'),
      C('mc_comprehension', 'What does "Yazsana bi!" express? // Was drückt „Yazsana bi!“ aus? // Šta izražava „Yazsana bi!“?', ['friendly, slightly impatient urging: "Come on, write!" // freundliches Drängen // prijateljsko požurivanje', 'a formal order // formeller Befehl // formalnu naredbu', 'a question about the past // Frage zur Vergangenheit // pitanje o prošlosti'], 0),
      C('listen_select', 'What will the speaker do? // Was wird der Sprecher tun? // Šta će govornik uraditi?', ['call later // später anrufen // nazvati kasnije', 'come now // jetzt kommen // doći odmah', 'nothing // nichts // ništa'], 0, { a: 'Şu an toplantıdayım ya, sonra arıcam seni, tamam mı?' }),
      Z('fill_blank', 'Standard: "Noluyo?" = Ne ___? · "Gelcem" = ___.', ['oluyor :: oluyor,olacak,oldu', 'Geleceğim :: Geleceğim,Geliyorum,Geldim']),
    ],
  },
  8: {
    i: 'Culture: Istanbul speech and social identity – the standard language, regional accents, "plaza dili" and attitudes towards ways of speaking. // Kultur: Istanbuler Sprache und soziale Identität. // Kultura: istanbulski govor i društveni identitet.',
    v: [
      adj('şehirli', 'urban|city-dweller // städtisch|Städter // gradski|građanin'),
      adj('taşralı', 'provincial (sometimes pejorative) // provinziell // provincijalac|iz provincije'),
      n('prestij', 'prestige // das Prestige // prestiž'),
      n('stereotip', 'stereotype // das Stereotyp // stereotip'),
      ph('toplumsal kimlik', 'social identity // die soziale Identität // društveni identitet'),
    ],
    s: [
      s('Romanın kahramanı, şehirli bir ailenin tek çocuğu.', 'The novel\'s hero is the only child of an urban family. // Einziges Kind einer Stadtfamilie. // Junak romana jedino je dijete gradske porodice.', 'şehirli'),
      s('"Taşralı" kelimesi bazen küçümseyici bir anlam taşıyabiliyor.', 'The word "taşralı" can sometimes carry a condescending meaning. // „taşralı“ kann abwertend sein. // Riječ „taşralı“ ponekad može imati omalovažavajuće značenje.', 'Taşralı'),
      s('Bazı aksanlar diğerlerinden daha fazla prestij görüyor.', 'Some accents enjoy more prestige than others. // Manche Akzente haben mehr Prestige. // Neki naglasci uživaju veći prestiž od drugih.', 'prestij'),
      s('Diziler bazen bölgesel stereotipleri güçlendiriyor.', 'TV series sometimes reinforce regional stereotypes. // Serien verstärken Stereotype. // Serije ponekad jačaju regionalne stereotipe.', 'stereotipleri'),
      s('Konuşma biçimimiz, toplumsal kimliğimizin bir parçasıdır.', 'The way we speak is part of our social identity. // Teil unserer sozialen Identität. // Način na koji govorimo dio je našeg društvenog identiteta.', 'toplumsal kimliğimizin'),
    ],
    c: 'Standard Turkish (standart Türkçe / ölçünlü dil) is based largely on the educated speech of Istanbul, and it is the variety used in schools, news broadcasts and official life. For decades "İstanbul Türkçesi" carried prestige, and actors, presenters and many professionals trained to speak it. At the same time, Türkiye has rich regional varieties (ağızlar) – for example from the Black Sea, the Aegean, central and eastern Anatolia – with their own pronunciation, vocabulary and grammar, as well as other languages spoken by citizens. Television comedies and series have often used regional accents for humour, which some viewers enjoy and others criticise as reinforcing stereotypes. In big cities, especially in the business world, a mixed register known jokingly as "plaza dili" mixes English into Turkish ("Bu konuyu bir brainstorm edelim"), and youth slang ("kanka", "aynen", "efsane") spreads quickly through social media. Many speakers move between registers and accents depending on the situation – standard Turkish at work, a regional accent with family – which linguists call style- or code-switching. A respectful C1 attitude: notice these differences, understand what they signal socially, and avoid mocking anyone\'s way of speaking. Bosnian speakers may compare the debates about ijekavian/ekavian, urban Sarajevo speech and regional accents in their own region. // Standardtürkisch basiert weitgehend auf der gebildeten Istanbuler Sprache und wird in Schule, Nachrichten und Amtsleben verwendet; „İstanbul Türkçesi“ hatte lange Prestige. Daneben gibt es reiche regionale Varietäten (ağızlar) – etwa Schwarzmeer, Ägäis, Zentral- und Ostanatolien – sowie andere von Bürgern gesprochene Sprachen. Fernsehkomödien nutzen Akzente oft für Humor, was manche kritisieren, weil es Stereotype verstärkt. Im Geschäftsleben gibt es „plaza dili“ mit Englisch, und Jugendslang („kanka“, „aynen“, „efsane“) verbreitet sich über soziale Medien. Viele wechseln je nach Situation das Register (Code-Switching). Respektvolle Haltung: Unterschiede bemerken, ihre soziale Bedeutung verstehen, niemanden verspotten. Bosnischsprachige können an Debatten über ijekavisch/ekavisch, Sarajevoer Stadtsprache und regionale Akzente denken. // Standardni turski uglavnom se zasniva na obrazovanom istanbulskom govoru i koristi se u školi, vijestima i službenom životu; „İstanbul Türkçesi“ dugo je imao prestiž. Postoje i bogati regionalni govori (ağızlar) – npr. crnomorski, egejski, centralnoanadolski i istočnoanadolski – kao i drugi jezici kojima govore građani. Televizijske komedije često koriste naglaske radi humora, što neki kritikuju jer jača stereotipe. U poslovnom svijetu postoji „plaza dili“ s engleskim, a omladinski sleng („kanka“, „aynen“, „efsane“) brzo se širi društvenim mrežama. Mnogi mijenjaju registar ovisno o situaciji (prebacivanje kodova). Primjeren stav: primijetiti razlike, razumjeti njihovo društveno značenje i ne rugati se ničijem govoru. Bosanski govornici mogu se sjetiti rasprava o ijekavici/ekavici, sarajevskom gradskom govoru i regionalnim naglascima.',
    x: [
      C('mc_comprehension', 'Which variety is standard Turkish largely based on? // Worauf basiert das Standardtürkische? // Na čemu se zasniva standardni turski?', ['educated Istanbul speech // gebildete Istanbuler Sprache // obrazovani istanbulski govor', 'the Black Sea dialect // Schwarzmeerdialekt // crnomorski govor', 'Ottoman Turkish // Osmanisch // osmanski'], 0),
      C('specific_information', 'Why do some viewers criticise the use of accents in TV comedies? // Warum Kritik? // Zašto kritika?', ['it can reinforce stereotypes // verstärkt Stereotype // jača stereotipe', 'it is illegal // illegal // nezakonito je', 'nobody understands it // unverständlich // niko ne razumije'], 0),
      C('true_false', 'According to the text, many speakers switch between standard Turkish and a regional accent depending on the situation. // Viele wechseln je nach Situation. // Mnogi mijenjaju ovisno o situaciji.', TF, 0),
      M('word_matching', [['ağız', 'regional variety // regionale Varietät // regionalni govor'], ['plaza dili', 'office Turkish with English // Büro-Türkisch mit Englisch // kancelarijski turski s engleskim'], ['aynen', 'exactly (youth slang) // genau // tačno (sleng)'], ['stereotip', 'stereotype // Stereotyp // stereotip']]),
      W('open_question', 'How do people in your country react to different accents or to mixing English into the language? Give two examples and your own view (80–100 words). Stay respectful. // Wie reagiert man in deinem Land auf Akzente? // Kako se u tvojoj zemlji reaguje na naglaske?', 80, 100, 'Bosna-Hersek\'te farklı şehirlerin ve bölgelerin konuşma biçimleri hemen fark edilir. Örneğin Saraybosna\'da bazı kelimeler kendine özgü bir tonlamayla söylenir; Hersek\'ten gelen biri ise vurguyu farklı yerlere koyabilir. Bu farklar bazen şakalara konu olur, ama çoğu zaman sevgiyle karşılanır. Gençler arasında İngilizce kelimeler kullanmak da çok yaygın: "Chill", "cringe" gibi kelimeleri her gün duyuyorum. Bence dil zaten sürekli değişir; önemli olan, durum gerektirdiğinde standart dili de iyi kullanabilmek ve kimsenin konuşma biçimini küçümsememektir.', ['two examples // zwei Beispiele // dva primjera', 'own view // eigene Meinung // vlastiti stav', 'respectful tone // respektvoll // s poštovanjem']),
    ],
  },
  9: {
    i: 'Speaking: switching registers – explaining the same problem to your boss, a colleague, a customer and a friend. // Sprechen: Register wechseln. // Govor: mijenjanje registra.',
    v: [
      ph('ortama uymak', 'to fit in with the setting|to adapt to the situation // sich anpassen // uklopiti se u okruženje'),
      n('ton', 'tone // der Ton // ton'),
      adj('teklifsiz', 'unceremonious|on familiar terms // ungezwungen|vertraut // neusiljen|prisan'),
    ],
    s: [
      s('Yeni işyerinde ortama uymak biraz zaman aldı.', 'It took some time to fit in at the new workplace. // Es dauerte, sich anzupassen. // Trebalo je vremena da se uklopim na novom poslu.', 'ortama uymak'),
      s('Mesajının tonu biraz sert olmuş.', 'The tone of your message came across a bit harsh. // Der Ton war etwas scharf. // Ton tvoje poruke bio je pomalo oštar.', 'tonu'),
      s('Eski arkadaşlarla teklifsiz konuşmak ne güzel.', 'How nice it is to talk freely with old friends. // Wie schön, ungezwungen zu reden. // Kako je lijepo neusiljeno razgovarati sa starim prijateljima.', 'teklifsiz'),
    ],
    x: [
      P('presentation', { q: 'Your project is two weeks late because a supplier delivered the wrong parts (fictional situation). Explain this in four registers (about 20 seconds each): (1) to your general manager, (2) to a colleague, (3) to a customer, (4) to your best friend. // Erkläre die Verzögerung in vier Registern. // Objasni kašnjenje u četiri registra.', m: '(1) Genel müdüre: Efendim, maalesef tedarikçimizin hatalı parça göndermesi nedeniyle projemiz yaklaşık iki hafta gecikecektir. Doğru parçalar için yeni sipariş verilmiştir; güncel takvimi yarın size sunacağım. (2) Meslektaşa: Ahmet, tedarikçi yanlış parça yollamış, iki hafta kaybettik. Takvimi birlikte yeniden yapalım mı? (3) Müşteriye: Sayın Yılmaz, tedarik sürecinde yaşanan bir aksaklık nedeniyle teslimatımız iki hafta gecikecek. Yaşattığımız aksaklık için özür diler, yeni tarihi en kısa sürede bildireceğimizi belirtmek isteriz. (4) Arkadaşa: Kanka sorma ya, tedarikçi yanlış parça göndermiş, proje iki hafta kaydı. Kafayı yicem!', e: ['Efendim', 'gecikecektir', 'Ahmet', 'Sayın', 'Kanka'] }),
      C('appropriate_response', 'A customer complains angrily on the phone. Best first sentence? // Ein Kunde beschwert sich. // Kupac se ljuti.', ['Yaşadığınız sorun için çok üzgünüm efendim, hemen yardımcı olmaya çalışacağım.', 'Sakin ol ya, noluyo?', 'Bu bizim sorunumuz değil.'], 0),
      P('read_aloud', { t: 'Yaşattığımız aksaklık için özür diler, yeni tarihi en kısa sürede bildireceğimizi belirtmek isteriz.' }),
      R('guided_conversation', 'You meet your former teacher by chance in a café; your friend joins you a minute later. Greet the teacher respectfully, then introduce your friend and switch to a more relaxed tone. // Begrüße deine ehemalige Lehrerin, dann deinen Freund. // Pozdravi bivšu nastavnicu, pa prijatelja.', [
        ['Öğretmen', 'Aaa, sen bizim Elif değil misin? Ne kadar büyümüşsün!', 'Oh, aren\'t you our Elif? How you\'ve grown! // Bist du nicht Elif? // Ooo, zar ti nisi naša Elif? Kako si porasla!'],
        ['Sen', '…', true],
        ['Arkadaş', 'Selam! Pardon, geç kaldım. Kim bu?', 'Hi! Sorry I\'m late. Who\'s this? // Hallo! Wer ist das? // Zdravo! Izvini što kasnim. Ko je ovo?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  10: {
    i: 'Chapter review: register markers, honorifics, contractions, audiences and social meaning. // Kapitelwiederholung. // Ponavljanje poglavlja.',
    v: [],
    s: [
      s('Ne söylediğin kadar nasıl söylediğin de önemlidir.', 'How you say something matters as much as what you say. // Wie man etwas sagt, ist ebenso wichtig. // Jednako je važno kako nešto kažeš kao i šta kažeš.', 'nasıl söylediğin'),
    ],
    x: [
      K('word_categorization', [['formal // formell // formalno', ['ikamet etmek', 'lütfetmek', 'hürmet']], ['neutral // neutral // neutralno', ['oturmak', 'yardım etmek', 'saygı']], ['colloquial // umgangssprachlich // kolokvijalno', ['takılmak', 'kanka', 'napıyosun']]]),
      M('word_matching', [['teşrif etmek', 'to honour with presence // beehren // udostojiti se doći'], ['argo', 'slang // Slang // sleng'], ['ses düşmesi', 'elision // Lautausfall // ispadanje glasa'], ['uyarlamak', 'to adapt // anpassen // prilagoditi'], ['şive', 'accent // Akzent // naglasak']]),
      C('reverse_translation', 'Would you be so kind as to close the window? // Hätten Sie die Güte, das Fenster zu schließen? // Biste li bili ljubazni da zatvorite prozor?', ['Pencereyi kapatmayı lütfeder misiniz?', 'Pencereyi kapatsana bi.', 'Pencere kapatılsın.'], 0),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Ne söylediğin kadar nasıl söylediğin de önemlidir.|Ne söylediğin kadar, nasıl söylediğin de önemlidir.', { a: 'Ne söylediğin kadar nasıl söylediğin de önemlidir.' }),
      C('listen_select', 'Who is most likely speaking? // Wer spricht wahrscheinlich? // Ko vjerovatno govori?', ['a flight attendant // Flugbegleiterin // stjuardesa', 'a teenager to a friend // Teenager // tinejdžer', 'a market seller // Marktverkäufer // prodavač na pijaci'], 0, { a: 'Sayın yolcularımız, kabin ekibimiz kısa bir süre sonra sıcak ve soğuk içecek servisine başlayacaktır.' }),
      W('essay', 'Write a short essay (150–180 words): "Is it a problem that young people write in contractions and slang (napıyosun, kanka, bi) in messages?" Present two views and conclude. Write it in formal, standard Turkish. // Essay über Jugendsprache. // Esej o jeziku mladih.', 150, 180, 'Gençlerin mesajlaşırken kısaltmalar ve argo kullanması, son yıllarda sıkça tartışılan bir konudur.\n\nBazı eğitimciler ve yazarlar, bu alışkanlığın dilin yozlaşmasına yol açtığını ileri sürmektedir. Onlara göre "napıyosun", "bi" gibi biçimler zamanla yazı diline de sızmakta ve gençlerin resmî metin yazma becerisini zayıflatmaktadır. Nitekim bazı öğretmenler, sınav kâğıtlarında bile bu tür kısaltmalarla karşılaştıklarını belirtmektedir.\n\nÖte yandan dilbilimciler, konuşma dilinin her zaman yazı dilinden farklı olduğunu ve mesajlaşmanın da yazıya geçirilmiş bir konuşma olduğunu vurgulamaktadır. Bu görüşe göre önemli olan, gençlerin hangi ortamda hangi üslubu kullanması gerektiğini bilmesidir. Arkadaşına "kanka" diye yazan bir genç, öğretmenine resmî bir e-posta yazabildiği sürece ortada bir sorun yoktur.\n\nBence de asıl mesele, kısaltmaların varlığı değil, gençlerin dil düzeyleri arasında bilinçli geçiş yapabilmesidir. Bu nedenle okulların yasakçı değil, farkındalık yaratan bir yaklaşım benimsemesi daha yararlı olacaktır.', ['two views // zwei Sichtweisen // dva stava', 'formal register // formelles Register // formalni registar', 'conclusion // Schluss // zaključak'], { rubric: ['formality', 'structure', 'coherence', 'task'] }),
    ],
  },
};
module.exports = fin(ch);
