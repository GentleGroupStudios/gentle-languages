// B1 c06 Mišljenja – Opinions
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF, WHICH, FORM, LISTEN, CORR, RESP, ck } = require('./x');

module.exports = {
  1: {
    i: 'Opinion phrases: in my opinion, I believe, I doubt, I’m convinced … // Meinungsäußerungen: meiner Meinung nach, ich glaube, ich bezweifle … // Görüş bildirme: bence, inanıyorum, şüpheliyim, eminim …',
    v: [
      v('po mom mišljenju', 'phrase', 'in my opinion // meiner Meinung nach // bence|bana göre'),
      n('mišljenje', 'n', 'mišljenja', 'opinion // die Meinung // görüş|fikir'),
      vb('smatrati', 'smatram,smatraju,smatrao', 'to consider|to believe // halten für|meinen // düşünmek|saymak', { ex: ['Smatram da je to dobra ideja.', 'I believe it’s a good idea. // Ich halte das für eine gute Idee. // Bunun iyi bir fikir olduğunu düşünüyorum.'] }),
      vb('tvrditi', 'tvrdim,tvrde,tvrdio', 'to claim|to assert // behaupten // iddia etmek'),
      vb('sumnjati', 'sumnjam,sumnjaju,sumnjao', 'to doubt // zweifeln|bezweifeln // şüphe etmek'),
      v('uvjeren', 'adjective', 'convinced // überzeugt // emin|ikna olmuş'),
      n('stav', 'm', 'stavovi', 'attitude|position|view // die Einstellung|der Standpunkt // tutum|görüş'),
      n('argument', 'm', 'argumenti', 'argument (reason) // das Argument // argüman|gerekçe'),
      v('u pravu si', 'phrase', 'you’re right // du hast recht // haklısın'),
      v('nisam baš siguran', 'phrase', 'I’m not so sure (m.) // da bin ich nicht so sicher // pek emin değilim', { n: 'Female: nisam baš sigurna. // Weiblich: nisam baš sigurna. // Kadın: nisam baš sigurna.' }),
    ],
    s: [
      s('Po mom mišljenju, javni prevoz bi trebao biti besplatan.', 'In my opinion, public transport should be free. // Meiner Meinung nach sollte der öffentliche Verkehr kostenlos sein. // Bence toplu taşıma ücretsiz olmalı.', 'Po mom mišljenju'),
      s('Sumnjam da će to riješiti problem.', 'I doubt that will solve the problem. // Ich bezweifle, dass das das Problem löst. // Bunun sorunu çözeceğinden şüpheliyim.', 'Sumnjam'),
      s('Uvjerena sam da imamo dobar argument.', 'I’m convinced we have a good argument. // Ich bin überzeugt, dass wir ein gutes Argument haben. // İyi bir argümanımız olduğuna eminim.', 'Uvjerena', { alt: ['Uvjeren sam da imamo dobar argument.'] }),
      s('Poštujem tvoj stav, ali se ne slažem.', 'I respect your view, but I don’t agree. // Ich respektiere deinen Standpunkt, aber ich stimme nicht zu. // Görüşüne saygı duyuyorum ama katılmıyorum.', 'stav'),
    ],
    xa: 'o0 t3',
    x: [
      K('word_categorization', [['agree // zustimmen // katılmak', ['U pravu si.', 'Slažem se s tobom.', 'Potpuno se slažem.']], ['disagree // widersprechen // karşı çıkmak', ['Ne slažem se.', 'Nisam baš siguran.', 'Sumnjam u to.']], ['give an opinion // Meinung sagen // görüş bildirmek', ['Po mom mišljenju …', 'Smatram da …', 'Mislim da …']]]),
      C('synonym_selection', 'Smatram da … ≈ ? // Smatram da … ≈ ? // Smatram da … ≈ ?', ['Mislim da …', 'Sumnjam da …', 'Tvrdim da nije …'], 0),
      M('word_matching', [['tvrditi', 'to claim // behaupten // iddia etmek'], ['sumnjati', 'to doubt // zweifeln // şüphe etmek'], ['stav', 'view // Standpunkt // tutum'], ['uvjeren', 'convinced // überzeugt // emin']]),
    ],
  },
  2: {
    i: 'I think that …: clauses with da after verbs of saying, thinking and feeling. // Ich denke, dass …: da-Sätze nach Verben des Sagens und Denkens. // … olduğunu düşünüyorum: söyleme ve düşünme fiillerinden sonra da’lı cümleler.',
    r: 'nadati-se',
    v: [
      v('mislim da', 'phrase', 'I think that // ich denke, dass // bence … -dığını düşünüyorum'),
      v('ne mislim da', 'phrase', 'I don’t think that // ich glaube nicht, dass // … olduğunu sanmıyorum'),
    ],
    s: [
      s('Mislim da je ovaj prijedlog dobar.', 'I think this proposal is good. // Ich denke, dass dieser Vorschlag gut ist. // Bu önerinin iyi olduğunu düşünüyorum.', 'Mislim da'),
      s('Ne mislim da imaš pravo.', 'I don’t think you’re right. // Ich glaube nicht, dass du recht hast. // Haklı olduğunu sanmıyorum.', 'Ne mislim da'),
      s('Čula sam da se Lejla vratila iz Beča.', 'I heard that Lejla came back from Vienna. // Ich habe gehört, dass Lejla aus Wien zurückgekommen ist. // Lejla’nın Viyana’dan döndüğünü duydum.', 'da se', { alt: ['Čuo sam da se Lejla vratila iz Beča.'] }),
      s('Drago mi je da si došao.', 'I’m glad you came. // Ich freue mich, dass du gekommen bist. // Gelmene sevindim.', 'da si'),
    ],
    g: gn('bs-g-subordinate-da-clauses', 'After verbs of saying, thinking, knowing and feeling the content clause starts with da (= that): Mislim da …, Znam da …, Kaže da …, Drago mi je da … The clause has normal word order with clitics right after da: Mislim da je to tačno. Mislim da ga nisam vidio. Negation usually goes in the main verb: Ne mislim da … Unlike English “that”, da can never be left out, and no comma is needed before it. // Nach Verben des Sagens, Denkens, Wissens und Fühlens beginnt der Inhaltssatz mit da (= dass). Klitika direkt nach da: Mislim da je to tačno. Kein Komma vor da (außer bei Voranstellung). // Söyleme, düşünme, bilme ve duygu fiillerinden sonra içerik cümlesi da ile başlar (= -dığını). Klitikler hemen da’dan sonra gelir: Mislim da je to tačno.',
      [['Svi kažu da je film odličan.', 'Everyone says the film is excellent. // Alle sagen, dass der Film ausgezeichnet ist. // Herkes filmin mükemmel olduğunu söylüyor.']]),
    xa: 'o0 t2',
    x: [
      I('sentence_transformation', 'Join with da: “Znam. Ti si u pravu.” → // Mit da verbinden: // da ile birleştirin:', 'Znam da si u pravu.|Znam da imaš pravo.'),
      O('word_ordering', 'Put in order: “I think I’ve already seen him.” // Ordne: „Ich glaube, ich habe ihn schon gesehen.“ // Sıralayın: “Sanırım onu daha önce gördüm.”', 'Mislim da sam ga već vidio.', { alts: [['Mislim', 'da', 'sam', 'ga', 'već', 'vidjela.']] }),
      C('correct_sentence_selection', WHICH, ['Mislim da je to tačno.', 'Mislim da to je tačno.', 'Mislim je da to tačno.'], 0),
      Z('fill_blank', 'Nadam se ___ ćeš brzo ozdraviti.', ['da :: da,što,ako'], 'I hope you’ll get well soon. // Ich hoffe, dass du bald gesund wirst. // Umarım çabuk iyileşirsin.'),
    ],
  },
  3: {
    i: 'Emir and Amra discuss whether cars should be banned from the city centre. // Emir und Amra diskutieren, ob Autos aus dem Zentrum verbannt werden sollen. // Emir ve Amra şehir merkezinde arabaların yasaklanıp yasaklanmaması gerektiğini tartışıyor.',
    r: 's-jedne-strane-s-druge-strane',
    v: [
      n('pješačka zona', 'f', 'pješačke zone', 'pedestrian zone // die Fußgängerzone // yaya bölgesi'),
      v('potpuno se slažem', 'phrase', 'I completely agree // ich stimme völlig zu // tamamen katılıyorum'),
      v('ipak mislim', 'phrase', 'I still think // ich finde trotzdem // yine de düşünüyorum'),
    ],
    d: dl('Agree or disagree? // Einverstanden oder nicht? // Katılıyor musun?', 'Emir and Amra are reading a news portal in a café in Sarajevo. // Emir und Amra lesen in einem Café in Sarajevo ein Nachrichtenportal. // Emir ve Amra Saraybosna’da bir kafede haber portalı okuyor.', [
      ['Amra', 'Vidi, opet pišu o tome da bi cijeli centar trebao postati pješačka zona.', 'Look, they’re writing again that the whole centre should become a pedestrian zone. // Schau, sie schreiben wieder, dass das ganze Zentrum Fußgängerzone werden soll. // Bak, yine bütün merkezin yaya bölgesi olması gerektiğini yazıyorlar.'],
      ['Emir', 'Potpuno se slažem. Previše je buke i smoga, a na trotoarima se ne može hodati od auta.', 'I completely agree. There’s too much noise and smog, and you can’t walk on the pavements because of the cars. // Ich stimme völlig zu. Es gibt zu viel Lärm und Smog, und auf den Gehwegen kann man wegen der Autos nicht gehen. // Tamamen katılıyorum. Çok fazla gürültü ve duman var, kaldırımlarda arabalardan yürünmüyor.'],
      ['Amra', 'S jedne strane si u pravu. S druge strane, šta je sa starijim ljudima? Moja nana ne može pješačiti dva kilometra do doktora.', 'On the one hand you’re right. On the other hand, what about older people? My grandma can’t walk two kilometres to the doctor. // Einerseits hast du recht. Andererseits, was ist mit älteren Menschen? Meine Oma kann nicht zwei Kilometer zum Arzt laufen. // Bir yandan haklısın. Öte yandan yaşlılar ne olacak? Ninem doktora iki kilometre yürüyemez.'],
      ['Emir', 'Zato bi trebalo više tramvaja i autobusa, i to češće. Iako to košta, mislim da se isplati.', 'That’s why there should be more trams and buses, and more frequent ones. Although it costs money, I think it’s worth it. // Deshalb bräuchte es mehr Straßenbahnen und Busse, und zwar häufiger. Obwohl es Geld kostet, lohnt es sich meiner Meinung nach. // Bu yüzden daha çok ve daha sık tramvay ve otobüs olmalı. Masraflı olsa da bence buna değer.'],
      ['Amra', 'Nisam baš sigurna. Ljudi su navikli na auta. Sumnjam da će se to brzo promijeniti.', 'I’m not so sure. People are used to cars. I doubt that will change quickly. // Da bin ich nicht so sicher. Die Leute sind an Autos gewöhnt. Ich bezweifle, dass sich das schnell ändert. // Pek emin değilim. İnsanlar arabaya alışkın. Bunun çabuk değişeceğinden şüpheliyim.'],
      ['Emir', 'Možda ne brzo, ali negdje se mora početi. U mnogim evropskim gradovima su to uradili.', 'Maybe not quickly, but you have to start somewhere. Many European cities have done it. // Vielleicht nicht schnell, aber irgendwo muss man anfangen. In vielen europäischen Städten hat man es gemacht. // Belki çabuk değil ama bir yerden başlamak lazım. Birçok Avrupa şehrinde bunu yaptılar.'],
      ['Amra', 'Dobro, dogovorimo se ovako: pješačka zona da, ali s dobrim prevozom za starije. Može?', 'OK, let’s agree like this: a pedestrian zone yes, but with good transport for older people. Deal? // Gut, einigen wir uns so: Fußgängerzone ja, aber mit gutem Verkehr für Ältere. Einverstanden? // Peki, şöyle anlaşalım: yaya bölgesi evet ama yaşlılar için iyi ulaşımla. Olur mu?'],
      ['Emir', 'Može. Vidiš da se možemo složiti!', 'Deal. You see we can agree! // Abgemacht. Siehst du, wir können uns einigen! // Olur. Gördün mü, anlaşabiliyoruz!'],
    ]),
    x: [
      C('dialogue_comprehension', 'What is Amra’s main concern? // Was ist Amras Hauptbedenken? // Amra’nın asıl kaygısı ne?', ['older people who can’t walk far // ältere Menschen, die nicht weit gehen können // uzağa yürüyemeyen yaşlılar', 'the cost of trams // die Kosten der Straßenbahnen // tramvayların maliyeti', 'tourists // Touristen // turistler'], 0),
      C('dialogue_comprehension', 'What compromise do they reach? // Auf welchen Kompromiss einigen sie sich? // Hangi uzlaşmaya varıyorlar?', ['a pedestrian zone with good transport for older people // Fußgängerzone mit gutem Verkehr für Ältere // yaşlılar için iyi ulaşımlı yaya bölgesi', 'no pedestrian zone // keine Fußgängerzone // yaya bölgesi yok', 'more parking // mehr Parkplätze // daha çok otopark'], 0),
      C('speaker_intention', '“S jedne strane si u pravu …” – Amra … // Amra … // Amra …', ['partly agrees before giving a counter-argument // stimmt teilweise zu, bevor sie widerspricht // karşı argüman vermeden önce kısmen katılıyor', 'fully agrees // stimmt völlig zu // tamamen katılıyor', 'changes the subject // wechselt das Thema // konuyu değiştiriyor'], 0),
      R('roleplay', 'Discuss with Emir: should shops be open on Sundays? Give your opinion, react to his argument, find a compromise. // Diskutiere mit Emir: Sollen Geschäfte sonntags offen sein? // Emir’le tartışın: dükkânlar pazar günü açık olmalı mı?', [
        ['Emir', 'Ja mislim da bi prodavnice nedjeljom trebale biti zatvorene. Radnici trebaju odmor.', 'I think shops should be closed on Sundays. Workers need rest. // Ich finde, Geschäfte sollten sonntags geschlossen sein. Die Angestellten brauchen Ruhe. // Bence dükkânlar pazar günleri kapalı olmalı. Çalışanların dinlenmeye ihtiyacı var.'],
        ['Ti', '…', true],
        ['Emir', 'Hm, ali šta je s porodicama koje rade cijelu sedmicu?', 'Hmm, but what about families who work all week? // Hm, aber was ist mit Familien, die die ganze Woche arbeiten? // Hmm, peki bütün hafta çalışan aileler ne olacak?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  4: {
    i: 'Although, however, therefore: iako, međutim, stoga, ipak, zbog toga. // Obwohl, jedoch, daher: iako, međutim, stoga. // -e rağmen, ancak, bu nedenle: iako, međutim, stoga.',
    r: 'iako',
    v: [
      v('bez obzira na', 'phrase', 'regardless of // unabhängig von|trotz // … -e bakmaksızın'),
      v('naime', 'adverb', 'namely|you see (explaining) // nämlich // şöyle ki|zira', { reg: 'formal' }),
      v('dakle', 'conjunction', 'so|therefore|thus // also // demek ki|yani'),
    ],
    s: [
      s('Iako je kasno, još uvijek radi.', 'Although it’s late, he’s still working. // Obwohl es spät ist, arbeitet er noch. // Geç olmasına rağmen hâlâ çalışıyor.', 'Iako'),
      s('Plan je dobar. Međutim, nemamo dovoljno novca.', 'The plan is good. However, we don’t have enough money. // Der Plan ist gut. Allerdings haben wir nicht genug Geld. // Plan iyi. Ancak yeterli paramız yok.', 'Međutim'),
      s('Cijene su porasle, stoga moramo štedjeti.', 'Prices have gone up, therefore we must save. // Die Preise sind gestiegen, daher müssen wir sparen. // Fiyatlar arttı, bu nedenle tasarruf etmeliyiz.', 'stoga'),
      s('Bez obzira na vrijeme, idemo na izlet.', 'Regardless of the weather, we’re going on the trip. // Unabhängig vom Wetter machen wir den Ausflug. // Havaya bakmaksızın geziye gidiyoruz.', 'Bez obzira na'),
    ],
    g: gn('bs-g-conjunctions-advanced', 'Concession: iako / mada (+ clause) … ipak (Iako je skupo, ipak ću kupiti). Contrast between sentences: međutim, ali, a (Plan je dobar. Međutim, …). Consequence: stoga, zato, zbog toga, dakle (formal: stoga, dakle). Explanation: naime, jer, budući da. bez obzira na + accusative = regardless of. // Einräumung: iako/mada … ipak. Gegensatz: međutim, ali, a. Folge: stoga, zato, zbog toga, dakle. Erklärung: naime, jer, budući da. bez obzira na + Akk. // Taviz: iako/mada … ipak. Karşıtlık: međutim, ali, a. Sonuç: stoga, zato, zbog toga, dakle. Açıklama: naime, jer, budući da. bez obzira na + belirtme hâli.',
      [['Iako sam umorna, ipak ću doći.', 'Although I’m tired, I’ll still come. // Obwohl ich müde bin, komme ich trotzdem. // Yorgun olsam da yine de geleceğim.']]),
    xa: 'o0 t2',
    x: [
      C('vocabulary_in_context', '___ pada kiša, idemo u šetnju. // … // …', ['Iako', 'Stoga', 'Dakle'], 0),
      C('vocabulary_in_context', 'Nisam spavao cijelu noć, ___ sam umoran. // … // …', ['stoga', 'iako', 'međutim'], 0),
      Z('multiple_blanks', '___ je stan mali, ___ nam se sviđa. Cijena je dobra. ___, nema balkona.', ['Iako', 'ipak', 'Međutim'], 'Although the flat is small, we still like it. The price is good. However, there’s no balcony. // Obwohl die Wohnung klein ist, gefällt sie uns trotzdem. Der Preis ist gut. Allerdings gibt es keinen Balkon. // Daire küçük olsa da yine de hoşumuza gidiyor. Fiyat iyi. Ancak balkon yok.'),
      I('sentence_transformation', 'Join with iako: “Bolestan je. Došao je na posao.” → // Mit iako verbinden: // iako ile birleştirin:', 'Iako je bolestan, došao je na posao.|Došao je na posao iako je bolestan.|Iako je bio bolestan, došao je na posao.|Došao je na posao iako je bio bolestan.'),
    ],
  },
  5: {
    i: 'Read three letters to a local newspaper (fictional). // Lies drei Leserbriefe an eine Lokalzeitung (fiktiv). // Yerel bir gazeteye yazılan üç okur mektubunu okuyun (kurgusal).',
    v: [
      n('čitalac', 'm', 'čitaoci', 'reader // der Leser // okur', { n: 'Female: čitateljica. // Weiblich: čitateljica. // Kadın: čitateljica.' }),
      n('redakcija', 'f', 'redakcije', 'editorial office // die Redaktion // yazı işleri'),
      vb('podržati', 'podržim,podrže,podržao', 'to support // unterstützen // desteklemek'),
      vb('protiviti se', 'protivim se,protive se,protivio se', 'to oppose // sich widersetzen|dagegen sein // karşı çıkmak'),
      v('zapušten', 'adjective', 'neglected // verwahrlost // bakımsız'),
      v('dugoročno', 'adverb', 'long-term // langfristig // uzun vadeli'),
      n('podzemna garaža', 'f', 'podzemne garaže', 'underground garage // die Tiefgarage // yer altı otoparkı'),
    ],
    rd: rd('Letters from readers: a park or a car park? // Leserbriefe: Park oder Parkplatz? // Okur mektupları: park mı otopark mı?', 'article',
      'Općina planira na mjestu starog parka u našem naselju napraviti parking. Pitali smo čitaoce šta misle.\n\n1. „Potpuno podržavam plan. Naime, svako veče kružim po pola sata dok ne nađem mjesto za auto. Park je ionako zapušten i niko ga ne koristi.“ – Edin, 45\n\n2. „Protivim se tom planu! Iako je park zapušten, to je jedino zeleno mjesto gdje se djeca mogu igrati. Umjesto parkinga, općina bi trebala urediti park i postaviti klupe. Stoga pozivam sve komšije na sastanak u petak.“ – Dženana, 34\n\n3. „S jedne strane, parking nam treba. S druge strane, mislim da ne treba uništiti park. Zašto ne napraviti podzemnu garažu ispod parka? Bez obzira na cijenu, to bi bilo dugoročno rješenje.“ – Mirza, 61\n\n(Pisma i imena su izmišljeni.)',
      'The municipality plans to build a car park in place of the old park in our neighbourhood. We asked readers what they think.\n\n1. “I fully support the plan. You see, every evening I drive around for half an hour until I find a parking space. The park is neglected anyway and nobody uses it.” – Edin, 45\n\n2. “I oppose this plan! Although the park is neglected, it is the only green place where children can play. Instead of a car park, the municipality should renovate the park and put up benches. Therefore I invite all neighbours to a meeting on Friday.” – Dženana, 34\n\n3. “On the one hand, we need parking. On the other hand, I don’t think the park should be destroyed. Why not build an underground garage under the park? Regardless of the price, that would be a long-term solution.” – Mirza, 61\n\n(The letters and names are fictional.) // Die Gemeinde plant, anstelle des alten Parks in unserem Viertel einen Parkplatz zu bauen. Wir haben die Leser gefragt, was sie denken.\n\n1. „Ich unterstütze den Plan voll. Ich fahre nämlich jeden Abend eine halbe Stunde herum, bis ich einen Parkplatz finde. Der Park ist sowieso verwahrlost und niemand nutzt ihn.“ – Edin, 45\n\n2. „Ich bin gegen diesen Plan! Obwohl der Park verwahrlost ist, ist er der einzige grüne Ort, an dem Kinder spielen können. Statt eines Parkplatzes sollte die Gemeinde den Park herrichten und Bänke aufstellen. Deshalb lade ich alle Nachbarn am Freitag zu einem Treffen ein.“ – Dženana, 34\n\n3. „Einerseits brauchen wir Parkplätze. Andererseits finde ich nicht, dass man den Park zerstören sollte. Warum nicht eine Tiefgarage unter dem Park bauen? Unabhängig vom Preis wäre das eine langfristige Lösung.“ – Mirza, 61\n\n(Briefe und Namen sind erfunden.) // Belediye, mahallemizdeki eski parkın yerine otopark yapmayı planlıyor. Okurlarımıza ne düşündüklerini sorduk.\n\n1. “Planı tamamen destekliyorum. Zira her akşam park yeri bulana kadar yarım saat dolaşıyorum. Park zaten bakımsız ve kimse kullanmıyor.” – Edin, 45\n\n2. “Bu plana karşıyım! Park bakımsız olsa da çocukların oynayabildiği tek yeşil alan. Belediye otopark yerine parkı düzenlemeli ve banklar koymalı. Bu nedenle bütün komşuları cuma günkü toplantıya davet ediyorum.” – Dženana, 34\n\n3. “Bir yandan otoparka ihtiyacımız var. Öte yandan parkın yok edilmesi gerektiğini düşünmüyorum. Neden parkın altına yer altı otoparkı yapılmasın? Maliyeti ne olursa olsun, bu uzun vadeli bir çözüm olur.” – Mirza, 61\n\n(Mektuplar ve isimler kurgusaldır.)',
      [
        q('main_idea', 'What is the topic? // Worum geht es? // Konu ne?', ['a plan to turn a park into a car park // ein Plan, einen Park in einen Parkplatz umzuwandeln // bir parkı otoparka çevirme planı', 'a new school // eine neue Schule // yeni bir okul', 'public transport prices // Fahrpreise // toplu taşıma fiyatları'], 0),
        q('mc_comprehension', 'Who is against the plan? // Wer ist gegen den Plan? // Plana kim karşı?', ['Dženana // Dženana // Dženana', 'Edin // Edin // Edin', 'nobody // niemand // kimse'], 0),
        q('specific_information', 'What does Mirza suggest? // Was schlägt Mirza vor? // Mirza ne öneriyor?', ['an underground garage // eine Tiefgarage // yer altı otoparkı', 'more buses // mehr Busse // daha çok otobüs', 'a new park elsewhere // einen neuen Park woanders // başka yerde yeni park'], 0),
        q('true_false', 'Edin says that many people use the park. // Edin sagt, viele Leute nutzen den Park. // Edin parkı çok kişinin kullandığını söylüyor.', TF, 1),
      ],
      [['zapušten', 'neglected // verwahrlost // bakımsız'], ['kružiti', 'to drive around // herumfahren // dolaşmak'], ['urediti', 'to renovate|to tidy up // herrichten // düzenlemek'], ['podzemna garaža', 'underground garage // die Tiefgarage // yer altı otoparkı'], ['dugoročno', 'long-term // langfristig // uzun vadeli']]),
    x: [
      M('match_headings', [['Edin', 'For the plan – lack of parking // Für den Plan – Parkplatzmangel // Plan lehine – park yeri eksikliği'], ['Dženana', 'Against – the only green space // Dagegen – der einzige Grünraum // Karşı – tek yeşil alan'], ['Mirza', 'A compromise – both // Ein Kompromiss – beides // Uzlaşma – ikisi birden']]),
    ],
  },
  6: {
    i: 'A street survey in Mostar: should young people do a year of community service? // Eine Straßenumfrage in Mostar // Mostar’da sokak anketi',
    r: 'anketa',
    v: [
      n('prolaznik', 'm', 'prolaznici', 'passer-by // der Passant // yoldan geçen'),
      v('ne bih rekao', 'phrase', 'I wouldn’t say so (m.) // würde ich nicht sagen // öyle demezdim', { n: 'Female: ne bih rekla. // Weiblich: ne bih rekla. // Kadın: ne bih rekla.' }),
    ],
    s: [
      s('Pitali smo prolaznike šta misle o tome.', 'We asked passers-by what they think about it. // Wir haben Passanten gefragt, was sie darüber denken. // Yoldan geçenlere bu konuda ne düşündüklerini sorduk.', 'prolaznike'),
    ],
    xa: 'd0',
    x: [
      M('listen_match', [['Jasmin (19)', 'against – wants to start studying right away // dagegen – will sofort studieren // karşı – hemen okumak istiyor'], ['Mersiha (52)', 'for – it builds responsibility // dafür – schafft Verantwortung // lehine – sorumluluk kazandırır'], ['Davor (30)', 'partly – only if it is voluntary // teils – nur freiwillig // kısmen – sadece gönüllüyse']], { i: LISTEN, a: '– Šta mislite, da li bi mladi trebali godinu dana raditi za zajednicu?\n– Jasmin, devetnaest godina: Ne bih rekao. Ja želim odmah upisati fakultet, ne želim gubiti godinu.\n– Mersiha, pedeset dvije: Mislim da bi to bilo odlično. Mladi bi naučili šta znači odgovornost.\n– Davor, trideset: Iako je ideja dobra, mislim da bi trebalo biti dobrovoljno. Ako je obavezno, niko neće raditi sa srcem.' }),
      C('listen_select', 'Why is Davor only partly for it? // Warum ist Davor nur teilweise dafür? // Davor neden kısmen destekliyor?', ['If it’s compulsory, nobody will do it wholeheartedly. // Wenn es Pflicht ist, macht es niemand mit Herz. // Zorunlu olursa kimse gönülden yapmaz.', 'It costs too much. // Es kostet zu viel. // Çok pahalı.', 'He is too old. // Er ist zu alt. // Çok yaşlı.'], 0, { i: LISTEN, a: 'Iako je ideja dobra, mislim da bi trebalo biti dobrovoljno. Ako je obavezno, niko neće raditi sa srcem.' }),
      Z('listen_complete', 'Mladi bi naučili šta znači ___.', ['odgovornost'], 'Young people would learn what responsibility means. // Die Jugend würde lernen, was Verantwortung bedeutet. // Gençler sorumluluğun ne demek olduğunu öğrenirdi.', { i: LISTEN, a: 'Mislim da bi to bilo odlično. Mladi bi naučili šta znači odgovornost.' }),
      P('answer_spoken_question', { q: 'A šta vi mislite: da li bi mladi trebali godinu dana raditi za zajednicu? Zašto?', m: 'Po mom mišljenju, to bi bila dobra ideja, ali samo ako je dobrovoljno. Iako gubiš godinu, stekneš puno iskustva.' }),
    ],
  },
  7: {
    i: 'Write an opinion paragraph with arguments and counter-arguments. // Schreib einen Meinungsabsatz mit Argumenten und Gegenargumenten. // Argüman ve karşı argümanlarla bir görüş paragrafı yazın.',
    v: [
      n('prednost i mana', 'f', null, 'pro and con // Vor- und Nachteil // artı ve eksi', { id: 'prednost-i-mana' }),
      v('zaključno', 'adverb', 'in conclusion // abschließend // sonuç olarak', { reg: 'formal' }),
      v('prije svega', 'phrase', 'first of all|above all // vor allem|zuallererst // her şeyden önce'),
    ],
    s: [
      s('Prije svega, treba reći da problem nije nov.', 'First of all, it must be said that the problem is not new. // Zuallererst muss man sagen, dass das Problem nicht neu ist. // Her şeyden önce sorunun yeni olmadığını söylemek gerekir.', 'Prije svega'),
      s('Zaključno, smatram da su prednosti veće od mana.', 'In conclusion, I believe the advantages outweigh the disadvantages. // Abschließend finde ich, dass die Vorteile die Nachteile überwiegen. // Sonuç olarak artıların eksilerden fazla olduğunu düşünüyorum.', 'Zaključno'),
    ],
    xa: 't1',
    x: [
      W('argument', 'Write an opinion text (120–160 words): “Mobiteli bi trebali biti zabranjeni u školama.” Introduce the topic, give two arguments, one counter-argument and a conclusion. Use iako, međutim, stoga and at least two da-clauses. // Schreib einen Meinungstext (120–160 Wörter): „Handys sollten in Schulen verboten sein.“ Einleitung, zwei Argumente, ein Gegenargument, Schluss. // Bir görüş yazısı yazın (120–160 kelime): “Cep telefonları okullarda yasaklanmalı.” Giriş, iki argüman, bir karşı argüman ve sonuç.', 120, 160,
        'Danas skoro svako dijete ima mobitel, pa se često postavlja pitanje da li bi mobiteli trebali biti zabranjeni u školama.\nPrije svega, mislim da mobiteli ometaju nastavu. Učenici gledaju poruke umjesto da slušaju nastavnika. Osim toga, smatram da su odmori važni za druženje, a djeca za vrijeme odmora često samo gledaju u ekran.\nMeđutim, neki roditelji tvrde da djeca moraju biti dostupna u hitnim slučajevima. Taj argument razumijem, ali škola uvijek ima telefon, a roditelji mogu zvati sekretarijat.\nIako mobitel može biti koristan za učenje, mislim da su mane veće od prednosti. Zaključno, smatram da bi mobiteli trebali ostati u torbi, isključeni, sve do kraja nastave. Stoga podržavam zabranu, ali uz jasna pravila za izuzetke.',
        ck('Introduction, two arguments, a counter-argument, conclusion. // Einleitung, zwei Argumente, Gegenargument, Schluss. // Giriş, iki argüman, karşı argüman, sonuç.', 'I used iako, međutim and stoga. // iako, međutim und stoga verwendet. // iako, međutim ve stoga kullandım.', 'At least two da-clauses. // Mindestens zwei da-Sätze. // En az iki da’lı cümle.', 'len'), { rubric: ['task', 'coherence', 'grammar', 'vocabulary'] }),
      O('sentence_ordering', 'Put the paragraph in a logical order. // Bring den Absatz in eine logische Ordnung. // Paragrafı mantıklı sıraya koyun.', 'Mnogi ljudi danas rade od kuće. || Prije svega, to štedi vrijeme jer nema putovanja na posao. || Međutim, neki se osjećaju usamljeno. || Zaključno, mislim da je najbolje kombinovati rad od kuće i u kancelariji.'),
    ],
  },
  8: {
    i: 'Take part in a short discussion: give your opinion, interrupt politely, react. // An einer kurzen Diskussion teilnehmen. // Kısa bir tartışmaya katılın.',
    v: [
      v('mogu li nešto reći', 'phrase', 'may I say something // darf ich etwas sagen // bir şey söyleyebilir miyim'),
      v('to je tačno, ali', 'phrase', 'that’s true, but // das stimmt, aber // doğru ama'),
      v('kako to misliš', 'phrase', 'what do you mean // wie meinst du das // ne demek istiyorsun'),
    ],
    s: [
      s('Izvini što te prekidam, ali mogu li nešto reći?', 'Sorry to interrupt, but may I say something? // Entschuldige, dass ich dich unterbreche, aber darf ich etwas sagen? // Sözünü kestiğim için kusura bakma ama bir şey söyleyebilir miyim?', 'prekidam'),
      s('To je tačno, ali ne smijemo zaboraviti cijenu.', 'That’s true, but we mustn’t forget the price. // Das stimmt, aber wir dürfen den Preis nicht vergessen. // Doğru ama fiyatı unutmamalıyız.', 'To je tačno, ali'),
    ],
    xa: 'r0 r1',
    x: [
      R('free_conversation', 'Discussion with Selma and Tarik: “Should tourists pay a city tax in Sarajevo?” Give your opinion, react to theirs, use at least one connector. // Diskussion mit Selma und Tarik: „Sollen Touristen in Sarajevo eine Kurtaxe zahlen?“ // Selma ve Tarik’le tartışma: “Turistler Saraybosna’da şehir vergisi ödemeli mi?”', [
        ['Selma', 'Ja mislim da je to fer. Turisti koriste grad, a grad treba novac za čišćenje i održavanje.', 'I think it’s fair. Tourists use the city, and the city needs money for cleaning and maintenance. // Ich finde das fair. Touristen nutzen die Stadt, und die Stadt braucht Geld für Reinigung und Instandhaltung. // Bence bu adil. Turistler şehri kullanıyor, şehrin de temizlik ve bakım için paraya ihtiyacı var.'],
        ['Tarik', 'A ja sumnjam da će taj novac stvarno ići za to. Osim toga, turisti će otići negdje drugo.', 'And I doubt the money will really go to that. Besides, tourists will go somewhere else. // Und ich bezweifle, dass das Geld wirklich dafür verwendet wird. Außerdem gehen die Touristen woandershin. // Ben de bu paranın gerçekten oraya gideceğinden şüpheliyim. Ayrıca turistler başka yere gider.'],
        ['Ti', '…', true],
        ['Selma', 'Kako to misliš? Objasni malo.', 'What do you mean? Explain a bit. // Wie meinst du das? Erklär mal. // Ne demek istiyorsun? Biraz açıkla.'],
        ['Ti', '…', true],
      ]),
      C('appropriate_response', RESP('Mislim da su svi političari isti.'), ['Kako to misliš? Ne bih rekla da su svi isti.', 'Hvala, i tebi.', 'Mislim da je sutra ponedjeljak.'], 0),
    ],
  },
  9: {
    i: 'Coffee-table debates: talking about politics and society over coffee. // Debatten beim Kaffee: Politik und Gesellschaft beim Kaffee. // Kahve sohbetleri: kahve eşliğinde siyaset ve toplum.',
    v: [
      n('rasprava', 'f', 'rasprave', 'debate|discussion // die Debatte|die Diskussion // tartışma'),
      vb('raspravljati', 'raspravljam,raspravljaju,raspravljao', 'to debate|to discuss // diskutieren // tartışmak'),
      v('svako ima pravo na svoje mišljenje', 'phrase', 'everyone has a right to their opinion // jeder hat das Recht auf seine Meinung // herkesin kendi fikrine hakkı var'),
    ],
    c: 'In Bosnia and Herzegovina people often discuss politics, football and everyday problems at length over coffee – in cafés, at work or at home. Such conversations can be lively and loud without anyone being offended. As a newcomer, it is wise to listen first, ask questions and avoid strong statements about sensitive topics such as the war of the 1990s, ethnic identity or religion until you know people better. Humour is often used to defuse tension. // In Bosnien und Herzegowina wird beim Kaffee oft ausgiebig über Politik, Fußball und Alltagsprobleme diskutiert – im Café, bei der Arbeit oder zu Hause. Solche Gespräche können lebhaft und laut sein, ohne dass jemand beleidigt ist. Als Neuling ist es klug, zuerst zuzuhören, Fragen zu stellen und starke Aussagen zu heiklen Themen wie dem Krieg der 1990er-Jahre, ethnischer Identität oder Religion zu vermeiden, bis man die Leute besser kennt. Humor entschärft oft die Spannung. // Bosna-Hersek’te insanlar kahve eşliğinde – kafede, işte ya da evde – siyaseti, futbolu ve günlük sorunları uzun uzun konuşur. Bu sohbetler kimse kırılmadan canlı ve yüksek sesli olabilir. Yeni gelen biri olarak önce dinlemek, soru sormak ve insanları daha iyi tanıyana kadar 1990’lardaki savaş, etnik kimlik ya da din gibi hassas konularda kesin ifadelerden kaçınmak akıllıcadır. Gerginliği azaltmak için sık sık mizah kullanılır.',
    s: [
      s('Svako ima pravo na svoje mišljenje, hajmo popiti kahvu.', 'Everyone has a right to their opinion, let’s drink our coffee. // Jeder hat das Recht auf seine Meinung, lass uns Kaffee trinken. // Herkesin kendi fikrine hakkı var, hadi kahvemizi içelim.', 'Svako ima pravo', { alt: ['Svako ima pravo na svoje mišljenje, hajmo popiti kafu.'] }),
    ],
    xa: 'r0',
    x: [
      C('scenario_decision', 'At a coffee with new acquaintances someone starts talking about the war. You don’t know them well. What is wise? // Beim Kaffee mit neuen Bekannten spricht jemand über den Krieg. // Yeni tanıdıklarla kahvede biri savaştan söz etmeye başlıyor.', ['Listen, ask questions carefully and avoid strong judgements. // Zuhören, vorsichtig fragen, keine starken Urteile. // Dinlemek, dikkatlice soru sormak, kesin yargılardan kaçınmak.', 'Explain who was guilty. // Erklären, wer schuld war. // Kimin suçlu olduğunu açıklamak.', 'Leave immediately. // Sofort gehen. // Hemen gitmek.'], 0),
      C('short_reading', 'What helps when a debate gets tense? // Was hilft, wenn die Debatte angespannt wird? // Tartışma gerginleşince ne yardımcı olur?', ['humour // Humor // mizah', 'shouting // Schreien // bağırmak', 'silence // Schweigen // susmak'], 0, { p: 'Rasprave uz kahvu znaju biti glasne, ali rijetko se neko stvarno naljuti. Kad postane napeto, neko obično ispriča šalu i svi se nasmiju.' }),
      W('open_question', 'Which topics do people like to discuss in your country, and which are taboo at first meetings? (50–70 words) // Welche Themen diskutiert man in deinem Land gern, welche sind tabu? // Ülkenizde hangi konular sevilerek tartışılır, hangileri ilk tanışmada tabudur?', 50, 70,
        'U Njemačkoj ljudi rado raspravljaju o ekologiji, saobraćaju i fudbalu. O politici se priča, ali obično mirno. Na prvom susretu nije pristojno pitati koliko neko zarađuje ili za koga glasa. Iako smo direktni, rijetko vičemo u raspravi.', ck('task', 'conn', 'len'), { rubric: ['task', 'vocabulary', 'coherence'] }),
    ],
  },
  10: {
    i: 'Review: opinions, da-clauses, iako/međutim/stoga, discussion. // Wiederholung: Meinungen, da-Sätze, iako/međutim/stoga, Diskussion. // Tekrar: görüşler, da’lı cümleler, iako/međutim/stoga, tartışma.',
    r: '*', xm: 6,
    s: [
      s('Iako se ne slažemo, poštujem tvoje argumente.', 'Although we don’t agree, I respect your arguments. // Obwohl wir uns nicht einig sind, respektiere ich deine Argumente. // Anlaşamasak da argümanlarına saygı duyuyorum.', 'Iako'),
    ],
    xa: 'o0 t0',
    x: [
      C('vocabulary_in_context', 'Grad nema novca, ___ neće graditi novi most. // … // …', ['stoga', 'iako', 'naime'], 0),
      C('correct_sentence_selection', WHICH, ['Ne mislim da je to dobra ideja.', 'Ne mislim da to je dobra ideja.', 'Mislim ne da je to dobra ideja.'], 0),
      I('translate_sentence', 'Translate: “I doubt that he’s right.” // Übersetze: „Ich bezweifle, dass er recht hat.“ // Çevirin: “Haklı olduğundan şüpheliyim.”', 'Sumnjam da je u pravu.|Sumnjam da ima pravo.'),
      C('listen_select', 'What is Lejla’s opinion about the new bridge? // Was meint Lejla zur neuen Brücke? // Lejla yeni köprü hakkında ne düşünüyor?', ['Useful, but too expensive. // Nützlich, aber zu teuer. // Yararlı ama çok pahalı.', 'Beautiful and cheap. // Schön und billig. // Güzel ve ucuz.', 'Unnecessary. // Unnötig. // Gereksiz.'], 0, { i: LISTEN, a: 'Mislim da nam novi most treba, jer je stari pretijesan. Međutim, sumnjam da je morao koštati toliko. Za taj novac smo mogli obnoviti i dvije škole.' }),
      R('interactive_conversation', 'Lejla thinks everyone should learn to cook at school. Discuss. // Lejla meint, alle sollten in der Schule kochen lernen. Diskutiere. // Lejla herkesin okulda yemek yapmayı öğrenmesi gerektiğini düşünüyor. Tartışın.', [
        ['Lejla', 'Po mom mišljenju, kuhanje bi trebalo biti obavezan predmet u školi.', 'In my opinion, cooking should be a compulsory school subject. // Meiner Meinung nach sollte Kochen ein Pflichtfach sein. // Bence yemek yapma okulda zorunlu ders olmalı.'],
        ['Ti', '…', true],
        ['Lejla', 'Ali mladi danas ne znaju ni jaje skuhati!', 'But young people today can’t even boil an egg! // Aber junge Leute können heute nicht mal ein Ei kochen! // Ama bugünün gençleri yumurta bile haşlayamıyor!'],
        ['Ti', '…', true],
        ['Lejla', 'Dobro, a šta predlažeš?', 'OK, so what do you suggest? // Gut, und was schlägst du vor? // Peki, sen ne öneriyorsun?'],
        ['Ti', '…', true],
      ]),
    ],
  },
};
