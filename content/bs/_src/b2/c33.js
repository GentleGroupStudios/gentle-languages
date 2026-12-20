// B2 c33 Budućnost – The future (scenarios are imagined and marked; no forecasts presented as fact)
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Future trends: demography, ageing, birth rate, uncertainty. // Zukunftstrends: Demografie, Alterung, Geburtenrate, Unsicherheit. // Gelecek eğilimleri: demografi, yaşlanma, doğum oranı, belirsizlik.',
    r: 'trend stanovnistvo iseljavanje automatizacija klimatske-promjene digitalizacija',
    v: [
      n('demografija', 'f', null, 'demography // die Demografie // demografi'),
      n('starenje stanovništva', 'n', null, 'population ageing // die Alterung der Bevölkerung // nüfusun yaşlanması'),
      n('natalitet', 'm', null, 'birth rate // die Geburtenrate // doğum oranı'),
      n('predviđanje', 'n', 'predviđanja', 'prediction // die Vorhersage // öngörü|tahmin'),
      n('neizvjesnost', 'f', null, 'uncertainty // die Ungewissheit // belirsizlik'),
      v('izvjestan', 'adjective', 'certain|likely // gewiss|absehbar // kesin|muhtemel', { f: { f: 'izvjesna', n: 'izvjesno' } }),
      n('pametni grad', 'm', 'pametni gradovi', 'smart city // die Smart City // akıllı şehir'),
      v('kratkoročno', 'adverb', 'in the short term // kurzfristig // kısa vadede'),
    ],
    s: [
      s('Starenje stanovništva jedan je od najvećih izazova za penzioni sistem.', 'Population ageing is one of the biggest challenges for the pension system. // Die Alterung der Bevölkerung ist eine der größten Herausforderungen für das Rentensystem. // Nüfusun yaşlanması emeklilik sistemi için en büyük zorluklardan biri.', 'Starenje stanovništva'),
      s('Kratkoročno se ništa neće promijeniti, ali dugoročno je promjena izvjesna.', 'In the short term nothing will change, but in the long term change is certain. // Kurzfristig ändert sich nichts, langfristig ist der Wandel gewiss. // Kısa vadede hiçbir şey değişmeyecek ama uzun vadede değişim kesin.', 'izvjesna'),
      s('Svako predviđanje budućnosti nosi veliku dozu neizvjesnosti.', 'Every prediction of the future carries a large dose of uncertainty. // Jede Zukunftsvorhersage ist sehr ungewiss. // Her gelecek tahmini büyük ölçüde belirsizlik taşır.', 'neizvjesnosti'),
    ],
    xa: 'o0 t1 d2',
    x: [
      M('definition_matching', [['natalitet', 'broj rođenih u odnosu na broj stanovnika'], ['demografija', 'nauka o stanovništvu'], ['pametni grad', 'grad koji koristi tehnologiju za bolje usluge'], ['neizvjesnost', 'stanje kad ne znamo šta će biti']], { i: I2.def }),
      C('antonym_selection', 'kratkoročno ↔ ?', ['dugoročno', 'izvjesno', 'brzo'], 0, { i: I2.ant }),
      K('word_categorization', [['demography // Demografie // demografi', ['natalitet', 'starenje stanovništva', 'iseljavanje']], ['technology // Technologie // teknoloji', ['pametni grad', 'automatizacija', 'digitalizacija']]]),
      C('vocabulary_in_context', 'Niko ne zna šta će biti – budućnost je puna ___.', ['neizvjesnosti', 'nataliteta', 'demografije'], 0),
    ],
  },
  2: {
    i: 'Read an imagined scenario: one day in 2050. It is fiction, not a forecast. // Lies ein erdachtes Szenario: ein Tag im Jahr 2050. Fiktion, keine Prognose. // Hayalî bir senaryo okuyun: 2050’de bir gün. Kurgu, tahmin değil.',
    r: 'povratnik obnovljiva-energija na-daljinu',
    v: [
      n('zamišljeni scenarij', 'm', null, 'imagined scenario // das erdachte Szenario // hayalî senaryo'),
      n('samovozeći autobus', 'm', 'samovozeći autobusi', 'self-driving bus // der selbstfahrende Bus // sürücüsüz otobüs'),
    ],
    rd: rd2('Jedan dan 2050. godine', 'story',
      'Ovo je zamišljeni scenarij, a ne prognoza. Likovi i događaji su izmišljeni.\n\nAmina ima trideset osam godina i živi u Mostaru. Jutro joj počinje kao i njenoj baki – kafom na balkonu. Ali umjesto novina, čita vijesti koje joj kućni asistent naglas prepričava.\n\nRadi na daljinu za firmu iz Kopenhagena, a dva dana sedmično odlazi u lokalni coworking prostor u staroj zgradi duhanske stanice. Tamo sjedi s ljudima koji su, kao i ona, otišli u inostranstvo, a onda se vratili. „Kad sam odlazila, mislila sam da se nikad neću vratiti“, kaže. „Do tada nisam ni slutila da ću moći raditi za Dansku iz Mostara.“\n\nU grad je stigao samovozeći autobus, ali stari ljudi ga ne vole. Njen djed i dalje vozi bicikl i ponosno govori da je „jedini vozač u porodici koji ne treba softver“.\n\nNa krovovima su solarni paneli, a ljeta su toplija nego kad je Amina bila dijete. Navečer s komšijama sadi drveće uz rijeku, jer je hlad u gradu postao važan kao i voda.\n\nDa li će tako zaista biti? Niko to ne zna. Ali, kako kaže Aminin djed, „budućnost ne dolazi sama – pravimo je svaki dan“.',
      [['naglas', 'aloud // laut // yüksek sesle'], ['duhanska stanica', 'tobacco station (old tobacco factory/warehouse) // die Tabakstation // tütün istasyonu'], ['slutiti', 'to suspect|have a feeling // ahnen // sezmek'], ['hlad', 'shade // der Schatten // gölge'], ['softver', 'software // die Software // yazılım']],
      [
        qi('Šta je glavna poruka teksta?', ['budućnost nije unaprijed zadana – oblikujemo je svakim danom', 'za 2050. sve je već sigurno', 'tehnologija će riješiti sve probleme'], 0),
        qm('Kako Amina radi?', ['na daljinu za stranu firmu, uz dva dana u coworking prostoru', 'u fabrici duhana', 'kao vozačica autobusa'], 0),
        qs('Zašto Amina i komšije sade drveće?', ['zbog hlada, jer su ljeta toplija', 'zbog voća', 'zbog takmičenja'], 0),
        qt('Tekst tvrdi da će Mostar 2050. sigurno izgledati ovako.', 1),
        qv('„Do tada nisam ni slutila“ znači da …', ['ranije nije ni pomišljala na to', 'je to oduvijek znala', 'joj je neko rekao'], 0),
      ]),
    x: [
      C('main_idea', 'Why does the text begin with “Ovo je zamišljeni scenarij, a ne prognoza”? // Warum dieser erste Satz? // Metin neden bu cümleyle başlıyor?', ['so readers don’t take fiction for a prediction // damit Fiktion nicht als Prognose gilt // okur kurguyu tahmin sanmasın diye', 'because it is a news report // weil es eine Nachricht ist // haber olduğu için', 'to advertise Mostar // um für Mostar zu werben // Mostar’ın reklamını yapmak için'], 0),
      K('word_categorization', [['what changes // was sich ändert // değişenler', ['samovozeći autobus', 'rad na daljinu', 'solarni paneli']], ['what stays // was bleibt // kalanlar', ['kafa na balkonu', 'djedov bicikl', 'komšije']]]),
    ],
  },
  3: {
    i: 'When I have finished: the future perfect (futur II) – kad budem završio. // Futur II: kad budem završio. // İkinci gelecek zaman: kad budem završio.',
    v: [
      v('kad budem', 'phrase', 'when I (will) have … // wenn ich … habe // … dığımda', { n: 'Future perfect: budem + l-participle, in time/conditional clauses. // Futur II. // İkinci gelecek zaman.' }),
      v('ako bude potrebno', 'phrase', 'if necessary // falls nötig // gerekirse'),
      v('čim budemo', 'phrase', 'as soon as we (will) have // sobald wir … haben // … ır … ırmaz'),
    ],
    s: [
      s('Kad budem završila fakultet, vratit ću se u svoj grad.', 'When I have finished university, I will return to my town. // Wenn ich das Studium abgeschlossen habe, kehre ich in meine Stadt zurück. // Üniversiteyi bitirdiğimde kendi şehrime döneceğim.', 'Kad budem završila'),
      s('Čim budemo dobili rezultate, javit ćemo vam se.', 'As soon as we have got the results, we will get in touch with you. // Sobald wir die Ergebnisse haben, melden wir uns. // Sonuçları alır almaz size haber vereceğiz.', 'Čim budemo dobili'),
    ],
    g: gn('bs-g-future-exact', 'The future perfect (futur II) = present of budem, budeš, bude, budemo, budete, budu + l-participle. It is used only in subordinate clauses about the future, after kad, ako, čim, dok, ukoliko: Kad budem imao vremena, … ; Ako bude padala kiša, … ; Čim budeš stigla, javi se. The main clause is in the future I or imperative. Common mistake: *Kad ću završiti, vratit ću se → Kad budem završio/završim, vratit ću se. With perfective verbs the present is also possible (Kad završim, …). // Futur II = budem + l-Partizip, nur in Nebensätzen (kad, ako, čim); Hauptsatz Futur I/Imperativ. Fehler: *Kad ću … // İkinci gelecek = budem + l-ortaç, yalnızca yan cümlede (kad, ako, čim); ana cümle gelecek zaman/emir. Hata: *Kad ću …',
      [['Ako bude potrebno, ostat ćemo duže.', 'If necessary, we will stay longer. // Falls nötig, bleiben wir länger. // Gerekirse daha uzun kalırız.']]),
    xa: 'o0 t1',
    x: [
      Z('verb_conjugation', 'Kad ___ (ti, stići) kući, pošalji mi poruku. :: budeš stigao,ćeš stići,si stigao', ['budeš stigao'], 'When you get home, send me a message. // Wenn du zu Hause bist, schreib mir. // Eve vardığında bana mesaj at.'),
      I('grammar_correction', 'Correct: “Kad ću završiti posao, idem na odmor.” // Korrigiere. // Düzeltin.', 'Kad budem završio posao, idem na odmor.|Kad završim posao, idem na odmor.|Kad budem završila posao, idem na odmor.|Kad budem završio posao, ići ću na odmor.'),
      Z('multiple_blanks', 'Ako ___ padala kiša, ___ ostati kod kuće. :: bude,ćemo,će,smo', ['bude', 'ćemo'], 'If it rains, we will stay at home. // Wenn es regnet, bleiben wir zu Hause. // Yağmur yağarsa evde kalacağız.'),
      C('correct_sentence_selection', 'Which sentence is correct? // Welcher Satz ist korrekt? // Hangisi doğru?', ['Čim budu objavili rezultate, znat ćemo više.', 'Čim će objaviti rezultate, znat ćemo više.', 'Čim budu objaviti rezultate, znat ćemo više.'], 0),
    ],
  },
  4: {
    i: 'Listen to an (invented) futurologist. // Hör einen (erfundenen) Zukunftsforscher. // (Uydurma) bir fütüristi dinleyin.',
    r: 'umjetna-inteligencija',
    v: [
      n('futurolog', 'm', 'futurolozi', 'futurologist // der Zukunftsforscher // fütürist', { n: 'Feminine: futurologinja. // Weiblich: futurologinja. // Dişil: futurologinja.' }),
      v('niko ne može sa sigurnošću reći', 'phrase', 'nobody can say for sure // niemand kann sicher sagen // kimse kesin olarak söyleyemez'),
      n('crni labud', 'm', null, 'black swan (unexpected event) // der schwarze Schwan // kara kuğu (beklenmedik olay)'),
    ],
    s: [
      s('Niko ne može sa sigurnošću reći kako će izgledati tržište rada za deset godina.', 'Nobody can say for sure what the labour market will look like in ten years. // Niemand kann sicher sagen, wie der Arbeitsmarkt in zehn Jahren aussieht. // On yıl sonra iş piyasasının nasıl olacağını kimse kesin olarak söyleyemez.', 'Niko ne može sa sigurnošću reći'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What is the futurologist’s main message? // Was ist die Hauptbotschaft? // Fütüristin ana mesajı ne?', ['we can’t predict the future, but we can prepare for several scenarios // wir können die Zukunft nicht vorhersagen, aber uns auf Szenarien vorbereiten // geleceği tahmin edemeyiz ama birkaç senaryoya hazırlanabiliriz', 'robots will take all jobs // Roboter nehmen alle Jobs // robotlar tüm işleri alacak', 'nothing will change // nichts wird sich ändern // hiçbir şey değişmeyecek'], 0, { i: LISTEN, a: 'Ovo je izmišljeno predavanje. Ljudi me često pitaju: „Kakva će biti budućnost?“ Iskreno – niko ne može sa sigurnošću reći. Prije trideset godina malo ko je predvidio pametne telefone, a prije pet godina malo ko je govorio o umjetnoj inteligenciji u svakoj kancelariji. Uvijek dođe neki „crni labud“ – događaj koji niko nije očekivao. Zato ja ne pravim jednu prognozu, nego nekoliko scenarija: optimistični, pesimistični i onaj najvjerovatniji. Pitanje nije šta će biti, nego da li ćemo biti spremni kad bude došlo.' }),
      C('speaker_intention', 'Why does he mention smartphones? // Warum erwähnt er Smartphones? // Akıllı telefonlardan neden söz ediyor?', ['as an example of something few people predicted // als Beispiel für etwas kaum Vorhergesehenes // pek az kişinin öngördüğü bir şeye örnek olarak', 'to advertise them // als Werbung // reklam için', 'to criticise young people // um Junge zu kritisieren // gençleri eleştirmek için'], 0, { a: 'Prije trideset godina malo ko je predvidio pametne telefone.' }),
      C('listen_select', 'What is a “black swan” in his talk? // Was ist ein „schwarzer Schwan“? // “Kara kuğu” ne demek?', ['an unexpected event // ein unerwartetes Ereignis // beklenmedik bir olay', 'a rare bird // ein seltener Vogel // nadir bir kuş', 'a company // eine Firma // bir şirket'], 0, { a: 'Uvijek dođe neki crni labud – događaj koji niko nije očekivao.' }),
      I('listen_type', I2.listen, 'Pitanje nije šta će biti, nego da li ćemo biti spremni.', { a: 'Pitanje nije šta će biti, nego da li ćemo biti spremni.' }),
    ],
  },
  5: {
    i: 'Optimists and pessimists: two friends argue about the future. // Optimisten und Pessimisten. // İyimserler ve kötümserler.',
    r: 'prilika',
    v: [
      n('optimista', 'm', 'optimisti', 'optimist // der Optimist // iyimser', { n: 'Feminine: optimistica. // Weiblich: optimistica. // Dişil: optimistica.' }),
      n('pesimista', 'm', 'pesimisti', 'pessimist // der Pessimist // kötümser', { n: 'Feminine: pesimistica. // Weiblich: pesimistica. // Dişil: pesimistica.' }),
      v('gledati kroz ružičaste naočale', 'phrase', 'to look through rose-tinted glasses // durch die rosarote Brille sehen // pembe gözlüklerle bakmak'),
      v('crno gledati', 'phrase', 'to see everything in black // schwarzsehen // her şeye karamsar bakmak', { reg: 'informal' }),
    ],
    d: dl('Optimista ili pesimista? // Optimist oder Pessimist? // İyimser mi kötümser mi?', 'Edin and Maja after a lecture about the future. // Edin und Maja nach einem Vortrag. // Edin ve Maja bir konferanstan sonra.', [
      ['Edin', 'Iskreno, ja crno gledam. Mladi odlaze, klima se mijenja, roboti će nam uzeti poslove.', 'Honestly, I see everything in black. Young people are leaving, the climate is changing, robots will take our jobs. // Ehrlich, ich sehe schwarz. Junge gehen weg, das Klima ändert sich, Roboter nehmen uns die Jobs. // Açıkçası her şeye karamsar bakıyorum. Gençler gidiyor, iklim değişiyor, robotlar işlerimizi alacak.'],
      ['Maja', 'A ja mislim da preuveličavaš. Neki se i vraćaju, a nove tehnologije stvaraju i nove poslove.', 'And I think you’re exaggerating. Some are coming back, and new technologies create new jobs too. // Ich finde, du übertreibst. Manche kommen zurück, und neue Technologien schaffen auch neue Jobs. // Bence abartıyorsun. Bazıları dönüyor da, yeni teknolojiler yeni işler de yaratıyor.'],
      ['Edin', 'Ti gledaš kroz ružičaste naočale. Koliko se njih stvarno vratilo?', 'You’re looking through rose-tinted glasses. How many have really come back? // Du siehst durch die rosarote Brille. Wie viele sind wirklich zurückgekommen? // Pembe gözlüklerle bakıyorsun. Gerçekten kaç kişi döndü?'],
      ['Maja', 'Ne znam tačan broj i ne bih izmišljala. Ali poznajem troje ljudi koji su se vratili – to mi je dovoljno da imam nade.', 'I don’t know the exact number and I won’t make one up. But I know three people who came back – that’s enough for me to have hope. // Die genaue Zahl kenne ich nicht, und ich erfinde keine. Aber ich kenne drei Rückkehrer – das reicht für Hoffnung. // Kesin sayıyı bilmiyorum, uydurmayacağım da. Ama dönen üç kişi tanıyorum – umut etmem için yeterli.'],
      ['Edin', 'Dobro, priznajem: možda sam ja pesimista, a ti optimistica. A istina je vjerovatno negdje između.', 'OK, I admit it: maybe I’m a pessimist and you’re an optimist. And the truth is probably somewhere in between. // Gut, ich gebe zu: Vielleicht bin ich Pessimist und du Optimistin. Die Wahrheit liegt wohl dazwischen. // Peki, kabul: belki ben kötümserim, sen iyimser. Gerçek muhtemelen ikisinin arasında.'],
      ['Maja', 'Eto vidiš – kad budeš završio s kukanjem, možemo zajedno nešto i promijeniti.', 'There you go – when you’re done complaining, we can change something together. // Siehst du – wenn du mit dem Jammern fertig bist, können wir gemeinsam etwas ändern. // Gördün mü – sızlanmayı bitirdiğinde birlikte bir şeyleri değiştirebiliriz.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Why does Maja refuse to give a number? // Warum nennt Maja keine Zahl? // Maja neden sayı vermiyor?', ['she doesn’t know it and won’t invent one // sie kennt sie nicht und erfindet keine // bilmiyor ve uydurmak istemiyor', 'it is secret // sie ist geheim // gizli', 'she forgot // sie hat es vergessen // unuttu'], 0),
      C('dialogue_comprehension', 'Where do they end up? // Wo landen sie am Ende? // Sonunda nereye varıyorlar?', ['the truth is probably in between // die Wahrheit liegt wohl dazwischen // gerçek muhtemelen arada', 'Edin is right // Edin hat recht // Edin haklı', 'they stop talking // sie reden nicht mehr // konuşmayı kesiyorlar'], 0),
      I('sentence_transformation', 'Futur II: “Završit ćeš s kukanjem. Onda ćemo nešto promijeniti.” → Kad budeš … // Futur II: // İkinci gelecek:', 'Kad budeš završio s kukanjem, nešto ćemo promijeniti.|Kad budeš završio s kukanjem, onda ćemo nešto promijeniti.'),
    ],
  },
  6: {
    i: 'Probability and prediction: vjerovatno će, malo je vjerovatno da, sva je prilika da. // Wahrscheinlichkeit und Vorhersage. // Olasılık ve tahmin.',
    v: [
      v('malo je vjerovatno da', 'phrase', 'it is unlikely that // es ist unwahrscheinlich, dass // … olması pek olası değil'),
      v('sva je prilika da', 'phrase', 'in all likelihood // aller Wahrscheinlichkeit nach // büyük ihtimalle'),
      v('postoje izgledi da', 'phrase', 'there is a prospect that // es gibt Aussichten, dass // … olasılığı var'),
    ],
    s: [
      s('Malo je vjerovatno da će se stanje promijeniti preko noći.', 'It is unlikely that the situation will change overnight. // Es ist unwahrscheinlich, dass sich die Lage über Nacht ändert. // Durumun bir gecede değişmesi pek olası değil.', 'Malo je vjerovatno'),
      s('Sva je prilika da će rad na daljinu ostati dio svakodnevice.', 'In all likelihood remote work will remain part of everyday life. // Aller Wahrscheinlichkeit nach bleibt Homeoffice Teil des Alltags. // Büyük ihtimalle uzaktan çalışma gündelik hayatın parçası olarak kalacak.', 'Sva je prilika'),
    ],
    g: gn('bs-g-future-exact', 'Predictions on a scale: sigurno će / izvjesno je da će (very likely, only with good reasons); sva je prilika da će / vjerovatno će (likely); postoje izgledi da / moguće je da će (possible); malo je vjerovatno da će / teško da će (unlikely); sigurno neće (very unlikely). Conditions: ako se nastavi ovaj trend, … ; ukoliko bude došlo do …, … (future perfect in the condition). Responsible predictions name the condition and avoid invented numbers. // Vorhersagen abstufen; Bedingungen nennen (ako se nastavi …, ukoliko bude …); keine erfundenen Zahlen. // Tahminleri derecelendirin; koşulu belirtin (ako se nastavi …, ukoliko bude …); uydurma rakam yok.',
      [['Ako se nastavi ovaj trend, sva je prilika da će gradovi rasti, a sela se prazniti.', 'If this trend continues, in all likelihood cities will grow and villages will empty. // Wenn dieser Trend anhält, werden Städte wachsen und Dörfer sich leeren. // Bu eğilim sürerse büyük ihtimalle şehirler büyüyecek, köyler boşalacak.']]),
    xa: 'o0 t1',
    x: [
      O('word_ordering', 'Order from most to least likely. // Ordne von wahrscheinlich zu unwahrscheinlich. // En olasıdan en az olasıya sıralayın.', ['sigurno će', 'vjerovatno će', 'moguće je da će', 'malo je vjerovatno da će']),
      I('sentence_transformation', 'Hedge the prediction: “Svi će voziti električne automobile.” → Sva je prilika da … // Abschwächen: // Yumuşatın:', 'Sva je prilika da će mnogi voziti električne automobile.|Sva je prilika da će svi voziti električne automobile.|Sva je prilika da će većina voziti električne automobile.'),
      C('correct_sentence_selection', 'Which prediction is the most responsible? // Welche Vorhersage ist am verantwortungsvollsten? // En sorumlu tahmin hangisi?', ['Ako se nastavi ovaj trend, vjerovatno će biti manje učenika u selima.', 'Za deset godina u selima neće biti nijednog učenika.', 'Sela će sigurno nestati do 2030.'], 0),
      Z('fill_blank', '___ je vjerovatno da će cijene pasti – sve upućuje na rast. :: Malo,Mnogo,Sigurno', ['Malo'], 'It is unlikely that prices will fall – everything points to growth. // Unwahrscheinlich, dass die Preise fallen. // Fiyatların düşmesi pek olası değil.'),
    ],
  },
  7: {
    i: 'Culture: what young people in BiH say about the future. // Kultur: Was junge Menschen in BiH über die Zukunft sagen. // Kültür: BiH’deki gençler gelecek hakkında ne diyor.',
    r: 'mladi povratak iseljavanje perspektiva ostati-remain',
    v: [
      v('ostati ili otići', 'phrase', 'to stay or to leave // bleiben oder gehen // kalmak ya da gitmek'),
    ],
    c: 'Questions about the future come up often in conversations among young people in Bosnia and Herzegovina. Many talk about the dilemma “ostati ili otići” (stay or leave): emigration to EU countries is a frequent topic in families, the media and research, and many young people know someone who has left. At the same time, there are young people who stay or return and start businesses, work remotely for foreign companies, get involved in civil society or move to the countryside. Surveys by various organisations regularly ask young people about their plans, and the results are often discussed in public – check current sources rather than quoting numbers from memory. In this course we do not give figures. (General description – to be checked by a reviewer.) // Unter jungen Menschen in BiH kommt die Zukunft oft zur Sprache, besonders das Dilemma „bleiben oder gehen“: Auswanderung ist häufiges Thema, viele kennen jemanden, der gegangen ist. Zugleich bleiben oder kehren manche zurück und gründen Firmen, arbeiten remote, engagieren sich. Umfragen werden oft diskutiert – aktuelle Quellen prüfen. Wir nennen keine Zahlen. (Noch zu prüfen.) // BiH’deki gençler arasında gelecek sık konuşulur, özellikle “kalmak ya da gitmek” ikilemi: göç ailelerde, medyada ve araştırmalarda sık bir konudur. Öte yandan kalan ya da dönüp iş kuran, uzaktan çalışan, sivil topluma katılan gençler de var. Çeşitli kuruluşların anketleri sık tartışılır – sayıları ezberden aktarmak yerine güncel kaynaklara bakın. Bu kursta rakam vermiyoruz. (Gözden geçirilmelidir.)',
    s: [
      s('Za mnoge mlade pitanje „ostati ili otići“ nije teorija, nego svakodnevica.', 'For many young people the question “stay or leave” isn’t theory but everyday life. // Für viele Junge ist „bleiben oder gehen“ keine Theorie, sondern Alltag. // Birçok genç için “kalmak ya da gitmek” teori değil, gündelik hayat.', 'ostati ili otići'),
      s('Neki ostaju jer ovdje vide perspektivu koju drugi ne vide.', 'Some stay because they see prospects here that others don’t. // Manche bleiben, weil sie hier eine Perspektive sehen, die andere nicht sehen. // Bazıları başkalarının görmediği bir geleceği burada gördükleri için kalıyor.', 'perspektivu'),
    ],
    xa: 'r0 t1',
    x: [
      C('short_reading', 'Zašto tekst ne navodi brojeve?', ['da ne bi davao netačne podatke; treba provjeriti aktuelne izvore', 'jer brojevi ne postoje', 'jer mladi ne odgovaraju na ankete'], 0, { p: 'Ankete o planovima mladih često se objavljuju i komentarišu. U ovom kursu ne navodimo brojeve – za to je najbolje provjeriti aktuelne izvore.' }),
      P('answer_spoken_question', { q: 'Would you rather stay in your home town or leave? Give reasons, mention one advantage of the other option and use a futur II clause (kad budem …). // Bleiben oder gehen? // Kalmak mı gitmek mi?', m: 'Iskreno, voljela bih ostati u svom gradu, ali ne po svaku cijenu. Ovdje su moja porodica i prijatelji, a život je mirniji. S druge strane, razumijem one koji odlaze – vani su plate veće i lakše je naći posao u struci. Moj plan je da odem na nekoliko godina, da naučim nešto novo. Kad budem stekla iskustvo, vjerovatno ću se vratiti i pokušati otvoriti vlastitu firmu.' }),
      C('true_false', 'According to the note, all young people in BiH want to leave. // Alle Jungen wollen gehen. // Nota göre BiH’deki tüm gençler gitmek istiyor.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
    ],
  },
  8: {
    i: 'Write a vision essay: my town (or country) in 20 years. // Schreib einen Zukunftsessay. // Bir gelecek denemesi yazın.',
    r: 'odrziv dugorocno pod-uslovom-da',
    v: [
      v('zamišljam', 'phrase', 'I imagine // ich stelle mir vor // hayal ediyorum'),
    ],
    s: [
      s('Zamišljam grad u kojem djeca mogu sama ići u školu, pod uslovom da ulice budu sigurne.', 'I imagine a town where children can walk to school alone, provided the streets are safe. // Ich stelle mir eine Stadt vor, in der Kinder allein zur Schule gehen können, vorausgesetzt, die Straßen sind sicher. // Sokaklar güvenli olmak şartıyla çocukların okula yalnız gidebildiği bir şehir hayal ediyorum.', 'Zamišljam'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Vision essay (200–240 words): “My town (or country) in 20 years.” Describe a desirable but realistic future, what must happen for it (conditions, futur II), what might go wrong (probability expressions), and what you will do. Mark it as a vision, not a forecast; no invented statistics. // Zukunftsessay (200–240 Wörter). // Gelecek denemesi (200–240 kelime).', 200, 240,
        'Moj grad za dvadeset godina (vizija, ne prognoza)\n\nZamišljam Tuzlu za dvadeset godina kao grad u kojem se dobro diše. Umjesto dima iz dimnjaka, iznad krovova su solarni paneli, a u centru je više drveća nego parking mjesta.\n\nDa bi se to ostvarilo, mnogo toga mora se promijeniti. Kad budu izgrađene bolje biciklističke staze i kad javni prevoz bude pouzdan, ljudi će rjeđe koristiti automobile. Grad bi trebao ulagati u obnovljivu energiju i u obrazovanje, jer bez stručnjaka nema ni novih ideja.\n\nNaravno, postoje i rizici. Malo je vjerovatno da će se sve promijeniti bez političke volje, a ako se nastavi iseljavanje, neće imati ko provoditi planove. Sva je prilika da će neke stvari ići sporije nego što bismo željeli.\n\nŠta ću ja uraditi? Kad budem završila studij arhitekture, voljela bih raditi na projektima javnih prostora u svom gradu. Možda ću neko vrijeme provesti vani, ali planiram se vratiti.\n\nOva vizija možda zvuči optimistično. Ali vjerujem da budućnost ne dolazi sama – ona je zbir malih odluka koje donosimo danas.',
        ck2('Marked as a vision, conditions named, no invented numbers. // Als Vision markiert, Bedingungen, keine erfundenen Zahlen. // Vizyon olarak işaretli, koşullar belirtilmiş, uydurma rakam yok.', 'Futur II and probability expressions. // Futur II und Wahrscheinlichkeit. // İkinci gelecek ve olasılık ifadeleri.', 'struct', 'len'), { rubric: ['task', 'structure', 'coherence', 'grammar'] }),
      C('appropriate_response', 'Which sentence fits a responsible vision essay? // Welcher Satz passt in einen verantwortungsvollen Essay? // Sorumlu bir vizyon denemesine hangisi uyar?', ['Ako se ispune ovi uslovi, vjerovatno će grad biti zeleniji.', 'Za 20 godina 90 % ljudi vozit će bicikl.', 'Sigurno će sve biti savršeno.'], 0),
    ],
  },
  9: {
    i: 'Present a forecast with scenarios. // Eine Prognose mit Szenarien vorstellen. // Senaryolarla bir tahmin sunmak.',
    v: [
      v('u najboljem slučaju', 'phrase', 'in the best case // im besten Fall // en iyi ihtimalle'),
      v('u najgorem slučaju', 'phrase', 'in the worst case // im schlimmsten Fall // en kötü ihtimalle'),
    ],
    s: [
      s('U najboljem slučaju projekat će biti završen do ljeta, a u najgorem tek za godinu.', 'In the best case the project will be finished by summer, in the worst case only in a year. // Im besten Fall ist das Projekt bis zum Sommer fertig, im schlimmsten erst in einem Jahr. // En iyi ihtimalle proje yaza kadar, en kötü ihtimalle ancak bir yıl sonra bitecek.', 'U najboljem slučaju'),
    ],
    xa: 'r0 t0',
    x: [
      P('presentation', { q: 'Present a forecast for one topic (e.g. how we will work, travel, learn languages or shop in 15 years) in 2 minutes with three scenarios: best case, worst case, most likely. Use futur II and probability expressions; say clearly that these are scenarios, not facts. // Präsentiere eine Prognose mit drei Szenarien. // Üç senaryolu bir tahmin sunun.', m: 'Moja tema je: kako ćemo učiti jezike za petnaest godina. Naglašavam da su ovo scenariji, a ne činjenice. U najboljem slučaju, aplikacije i umjetna inteligencija pomoći će nam da vježbamo svaki dan, ali ćemo i dalje putovati i razgovarati s ljudima. U najgorem slučaju, ljudi će prestati učiti jezike jer će sve prevoditi mašine – i izgubit ćemo nešto važno: susret s drugom kulturom. Najvjerovatniji scenarij je negdje između: tehnologija će olakšati početak, ali kad budemo htjeli zaista razumjeti nekoga, morat ćemo naučiti njegov jezik. Šta vi mislite?' }, { rubric: ['task', 'structure', 'coherence', 'grammar'] }),
      C('appropriate_response', 'Someone asks: “Jeste li sigurni u to?” about your forecast. You say: // Jemand fragt: „Sind Sie sicher?“ // Biri “Bundan emin misiniz?” diye soruyor.', ['Nisam – zato sam i predstavio tri scenarija, a ne jednu prognozu.', 'Apsolutno, tako će biti.', 'To nije vaša stvar.'], 0),
    ],
  },
  10: {
    i: 'Review: future trends, futur II, probability. // Wiederholung: Zukunft, Futur II, Wahrscheinlichkeit. // Tekrar: gelecek, ikinci gelecek zaman, olasılık.',
    r: '*', xm: 6,
    s: [
      s('Kad budemo naučili slušati jedni druge, mnogi problemi bit će lakši.', 'When we have learnt to listen to each other, many problems will be easier. // Wenn wir gelernt haben, einander zuzuhören, werden viele Probleme leichter. // Birbirimizi dinlemeyi öğrendiğimizde birçok sorun kolaylaşacak.', 'Kad budemo naučili'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Broj rođenih u odnosu na broj stanovnika zove se ___.', ['natalitet', 'demografija', 'neizvjesnost'], 0),
      I('sentence_transformation', 'Futur II: “Stići ćeš. Nazovi me.” → Kad … // Futur II: // İkinci gelecek:', 'Kad budeš stigao, nazovi me.|Kad budeš stigla, nazovi me.'),
      C('synonym_selection', 'sva je prilika da = ?', ['vjerovatno', 'nikako', 'sigurno ne'], 0, { i: I2.syn }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Duyduğunuzu yazın.', 'Budućnost ne dolazi sama, pravimo je svaki dan.', { a: 'Budućnost ne dolazi sama, pravimo je svaki dan.' }),
      C('listen_select', 'What is the workshop about? // Worum geht es im Workshop? // Atölye ne hakkında?', ['planning your career for the next ten years // Karriereplanung für zehn Jahre // önümüzdeki on yılın kariyer planı', 'cooking // Kochen // yemek pişirme', 'astronomy // Astronomie // astronomi'], 0, { i: LISTEN, a: 'Ovo je izmišljena najava. Radionica „Ja za deset godina“ pomoći će vam da napravite plan karijere – kad budete završili, imat ćete jasne korake za prvu godinu.' }),
    ],
  },
};
