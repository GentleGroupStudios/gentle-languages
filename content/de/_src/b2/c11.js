const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Precise migration vocabulary: immigration, residence permit, naturalization. // Kesin göç sözcükleri: göç, oturma izni, vatandaşlığa geçiş. // Precizan vokabular migracije: doseljavanje, boravišna dozvola, naturalizacija.",
    v: [
      n('Zuwanderung', 'f', '(kein Plural)', "immigration // göç (ülkeye gelen) // doseljavanje"),
      n('Einwanderungsland', 'n', 'die Einwanderungsländer', "country of immigration // göç alan ülke // useljenička zemlja"),
      n('Staatsangehörigkeit', 'f', 'die Staatsangehörigkeiten', "citizenship, nationality // vatandaşlık // državljanstvo"),
      n('Mehrstaatigkeit', 'f', '(kein Plural)', "multiple citizenship // çok vatandaşlık // višestruko državljanstvo"),
      n('Geflüchtete', 'm', 'die Geflüchteten', "refugee // mülteci // izbjeglica", { n: "Adjectival noun: der/die Geflüchtete. Also: der Flüchtling. // Sıfattan türeme isim; ayrıca: der Flüchtling. // Pridjevska imenica; i: der Flüchtling." }),
      n('Asyl', 'n', '(kein Plural)', "asylum // sığınma // azil"),
      n('Fachkräfteeinwanderung', 'f', '(kein Plural)', "immigration of skilled workers // nitelikli işgücü göçü // useljavanje stručnjaka"),
      n('Herkunftsland', 'n', 'die Herkunftsländer', "country of origin // menşe ülke // zemlja porijekla"),
      w('ausländerfeindlich', 'adjective', "xenophobic // yabancı düşmanı // ksenofobičan"),
      n('Migrationshintergrund', 'm', '(kein Plural)', "migrant background // göçmen kökeni // migrantsko porijeklo", { n: "Statistical term; many people find it problematic. Alternative: Eingewanderte und ihre Nachkommen. // İstatistiksel terim; birçok kişi sorunlu buluyor. // Statistički pojam; mnogi ga smatraju problematičnim." }),
    ],
    r: 'aufenthaltstitel einbuergerung integrationskurs heimat',
    s: [
      s('Nach der Einbürgerung darf sie ihre bisherige Staatsangehörigkeit behalten.', "After naturalization she may keep her previous citizenship. // Vatandaşlığa geçtikten sonra önceki vatandaşlığını koruyabilir. // Nakon naturalizacije smije zadržati dosadašnje državljanstvo.", 'Staatsangehörigkeit'),
      s('Deutschland hat lange bestritten, ein Einwanderungsland zu sein.', "Germany long denied being a country of immigration. // Almanya uzun süre bir göç ülkesi olduğunu inkâr etti. // Njemačka je dugo poricala da je useljenička zemlja.", 'Einwanderungsland'),
      s('Viele Geflüchtete aus Bosnien kamen in den Neunzigerjahren nach Deutschland.', "Many refugees from Bosnia came to Germany in the nineties. // Bosna'dan birçok mülteci doksanlarda Almanya'ya geldi. // Mnogo izbjeglica iz Bosne došlo je u Njemačku devedesetih.", 'Geflüchtete'),
    ],
    x: [
      M('definition_matching', [['die Einbürgerung', 'Man bekommt die Staatsangehörigkeit eines neuen Landes.'], ['das Asyl', 'Schutz für Menschen, die verfolgt werden'], ['das Herkunftsland', 'das Land, aus dem man stammt'], ['die Mehrstaatigkeit', 'Man hat mehr als eine Staatsangehörigkeit.']]),
      C('vocabulary_in_context', 'Ein Land, in das viele Menschen dauerhaft ziehen, nennt man ___.', ['Einwanderungsland', 'Herkunftsland', 'Ausland'], 0),
      K('word_categorization', [['Gründe für Migration', ['Arbeit', 'Studium', 'Krieg', 'Familie']], ['rechtlicher Status', ['Aufenthaltstitel', 'Asyl', 'Staatsangehörigkeit']]]),
      C('multiple_choice_translation', 'die Fachkräfteeinwanderung', ["immigration of skilled workers // nitelikli işgücü göçü // useljavanje stručnjaka", "emigration of experts // uzmanların göçü (dışarı) // iseljavanje stručnjaka", "vocational training // mesleki eğitim // stručno obrazovanje"], 0),
    ],
  },
  2: {
    i: "The 1961 recruitment agreement with Turkey: a historical text on labour migration. // 1961 Türkiye ile işgücü anlaşması: işçi göçü üzerine tarihî bir metin. // Sporazum o vrbovanju radne snage s Turskom iz 1961.: historijski tekst o radnoj migraciji.",
    v: [n('Anwerbeabkommen', 'n', 'die Anwerbeabkommen', "recruitment agreement // işgücü alım anlaşması // sporazum o vrbovanju radne snage"), n('Anwerbestopp', 'm', '(kein Plural)', "recruitment ban // işçi alımının durdurulması // zabrana vrbovanja"), n('Nachzug', 'm', '(kein Plural)', "(family) reunification // aile birleşimi // spajanje porodice", { id: 'familiennachzug', n: "Usually: der Familiennachzug. // Genellikle: der Familiennachzug. // Obično: der Familiennachzug." })],
    r: 'gastarbeiter heimat zuwanderung',
    rd: rd('Gekommen, um zu bleiben – das Anwerbeabkommen mit der Türkei', 'article', `
Am 30. Oktober 1961 unterzeichneten die Bundesrepublik Deutschland und die Türkei ein Abkommen über die Anwerbung von Arbeitskräften. Die westdeutsche Wirtschaft wuchs schnell, und in Bergbau, Industrie und Landwirtschaft fehlten Arbeiter. Ähnliche Abkommen gab es bereits mit Italien, Spanien und Griechenland; später folgten unter anderem Marokko, Portugal, Tunesien und Jugoslawien.

Die Männer und Frauen, die kamen, nannte man „Gastarbeiter“. Der Name zeigt, was man damals erwartete: Sie sollten einige Jahre arbeiten und dann zurückkehren. Zwar gingen tatsächlich viele zurück, aber zahlreiche blieben, holten ihre Familien nach und bauten sich ein Leben in Deutschland auf. Ihre Arbeit war oft hart und schlecht bezahlt; untergebracht waren viele zunächst in Wohnheimen.

1973 verhängte die Bundesregierung einen Anwerbestopp. Zuwanderung fand danach vor allem über den Familiennachzug statt. Lange wollte die Politik nicht anerkennen, dass Deutschland ein Einwanderungsland geworden war; Integrationsangebote wie Sprachkurse gab es erst spät.

Heute leben in Deutschland Millionen Menschen mit Wurzeln in den früheren Anwerbeländern, viele davon in der dritten oder vierten Generation. Sie sind Unternehmerinnen, Ärzte, Abgeordnete, Schauspielerinnen – und ihre Geschichten sind ein Teil der deutschen Geschichte geworden.`,
      [['unterzeichnen', "to sign // imzalamak // potpisati"], ['der Bergbau', "mining // madencilik // rudarstvo"], ['unterbringen', "to accommodate // barındırmak // smjestiti"], ['verhängen', "to impose // (yasak) koymak // izreći|uvesti"], ['die Wurzel', "root // kök // korijen"]],
      [
        q('main_idea', 'Worum geht es im Text?', ['um die Geschichte der Arbeitsmigration aus der Türkei nach Deutschland', 'um aktuelle Asylgesetze', 'um den Tourismus in der Türkei'], 0),
        q('specific_information', 'Wann wurde das Abkommen mit der Türkei unterzeichnet?', ['am 30. Oktober 1961', 'im Jahr 1973', 'im Jahr 1955'], 0),
        q('mc_comprehension', 'Was zeigt der Begriff „Gastarbeiter“?', ['Man erwartete, dass die Menschen wieder zurückkehren.', 'Die Arbeiter waren Touristen.', 'Die Arbeiter arbeiteten in Hotels.'], 0),
        TF('Nach dem Anwerbestopp 1973 kamen gar keine Menschen mehr aus der Türkei nach Deutschland.', false),
        q('contextual_vocabulary', '„Integrationsangebote gab es erst spät“ bedeutet:', ['Lange gab es kaum Sprachkurse und ähnliche Angebote.', 'Die Kurse fanden abends statt.', 'Die Kurse waren zu früh.'], 0),
      ]),
    x: [
      O('sentence_ordering', 'Ordnen Sie die Ereignisse chronologisch.', 'Die Wirtschaft wächst, es fehlen Arbeitskräfte. || Das Abkommen mit der Türkei wird unterzeichnet. || Viele holen ihre Familien nach. || Die Regierung verhängt einen Anwerbestopp. || Die dritte und vierte Generation wächst in Deutschland auf.', { unit: 'sentence' }),
      I('sentence_transformation', 'Verbinden Sie mit „zwar … aber“: Viele wollten zurückkehren. Sie blieben in Deutschland.', ['Viele wollten zwar zurückkehren, aber sie blieben in Deutschland.', 'Zwar wollten viele zurückkehren, aber sie blieben in Deutschland.']),
    ],
  },
  3: {
    i: "Conceding and contrasting in one sentence: zwar … aber. // Tek cümlede kabul ve karşıtlık: zwar … aber. // Dopuštanje i suprotnost u jednoj rečenici: zwar … aber.",
    g: ['de-g-zwar-aber', "zwar … aber (doch/jedoch): first admit something, then contrast it. zwar stands in the middle field or in position 1; aber starts the second main clause without inversion. Formal variant: wohl … aber. // zwar … aber (doch/jedoch): önce bir şeyi kabul edin, sonra karşı çıkın. zwar orta alanda ya da 1. konumda; aber ikinci ana cümleyi devrik yapı olmadan başlatır. Resmî biçim: wohl … aber. // zwar … aber (doch/jedoch): prvo nešto priznajte, a onda suprotstavite. zwar stoji u srednjem polju ili na prvom mjestu; aber počinje drugu glavnu rečenicu bez inverzije. Formalno: wohl … aber.",
      [['Die Integration ist zwar schwierig, aber sie gelingt oft.', "Integration is admittedly difficult, but it often succeeds. // Uyum gerçi zor ama çoğu zaman başarılı oluyor. // Integracija je doduše teška, ali često uspije."]]],
    v: [w('zwar', 'adverb', "admittedly, it's true that // gerçi // doduše|istina"), vb('gelingen', 'gelingt|gelang|ist gelungen', "to succeed // başarılı olmak // uspjeti")],
    s: [
      s('Ich spreche zwar Bosnisch mit meinen Kindern, aber sie antworten meistens auf Deutsch.', "I do speak Bosnian with my children, but they mostly answer in German. // Çocuklarımla gerçi Boşnakça konuşuyorum ama çoğunlukla Almanca cevap veriyorlar. // Ja doduše s djecom govorim bosanski, ali oni uglavnom odgovaraju na njemačkom.", 'zwar'),
      s('Zwar war der Anfang hart, doch heute fühle ich mich hier zu Hause.', "The beginning was admittedly hard, but today I feel at home here. // Başlangıç gerçi zordu ama bugün kendimi burada evimde hissediyorum. // Početak je doduše bio težak, ali danas se ovdje osjećam kao kod kuće.", 'Zwar'),
    ],
    x: [
      I('sentence_transformation', 'Verbinden Sie: Das Leben hier ist teuer. Die Löhne sind höher. (zwar … aber)', ['Das Leben hier ist zwar teuer, aber die Löhne sind höher.', 'Zwar ist das Leben hier teuer, aber die Löhne sind höher.']),
      I('grammar_correction', 'Korrigieren Sie: Zwar ist der Kurs teuer, aber ist er sehr gut.', ['Zwar ist der Kurs teuer, aber er ist sehr gut.']),
      Z('fill_blank', 'Mein Vater lebt ___ seit vierzig Jahren in Köln, aber er träumt immer noch von Izmir.', [['zwar', ['zwar', 'aber', 'obwohl']]]),
      C('mc_comprehension', '„Es gibt wohl Fortschritte, aber keine Lösung.“ Was bedeutet „wohl“ hier?', ['zwar (Einräumung)', 'wahrscheinlich', 'gut'], 0),
    ],
  },
  4: {
    i: "Three generations, three stories: comparing migration experiences (fictional family). // Üç kuşak, üç hikâye: göç deneyimlerini karşılaştırmak (kurgusal aile). // Tri generacije, tri priče: poređenje iskustava migracije (izmišljena porodica).",
    v: [vb('nachholen', 'holt nach|holte nach|hat nachgeholt', "to bring over (family) later; to catch up on // (aileyi) sonradan getirmek; telafi etmek // dovesti (porodicu) naknadno; nadoknaditi"), w('fremd', 'adjective', "foreign, strange // yabancı // stran|tuđ"), n('Wurzel', 'f', 'die Wurzeln', "root // kök // korijen")],
    r: 'gastarbeiter heimat zugehoerigkeit',
    d: dl("Drei Generationen, drei Geschichten // Üç kuşak, üç hikâye // Tri generacije, tri priče", "A (fictional) podcast. Grandmother Ayşe, her son Murat and her granddaughter Elif from a family in Duisburg tell their stories. // (Kurgusal) bir podcast. Duisburg'daki bir aileden büyükanne Ayşe, oğlu Murat ve torunu Elif hikâyelerini anlatıyor. // (Izmišljeni) podcast. Baka Ayşe, njen sin Murat i unuka Elif iz jedne porodice u Duisburgu pričaju svoje priče.", [
      ['Ayşe', 'Ich kam 1971 nach Duisburg, um in einer Fabrik zu arbeiten. Wir wohnten zu sechst in einem Zimmer. Wir dachten alle, nach drei, vier Jahren gehen wir zurück.', "I came to Duisburg in 1971 to work in a factory. Six of us lived in one room. We all thought we'd go back after three or four years. // 1971'de bir fabrikada çalışmak için Duisburg'a geldim. Bir odada altı kişi kalıyorduk. Hepimiz üç dört yıl sonra döneriz diye düşünüyorduk. // Došla sam u Duisburg 1971. da radim u fabrici. Živjeli smo šestero u jednoj sobi. Svi smo mislili da ćemo se vratiti nakon tri, četiri godine."],
      ['Moderator', 'Und dann?', "And then? // Sonra? // I onda?"],
      ['Ayşe', 'Dann habe ich meinen Mann und später die Kinder nachgeholt. Deutsch habe ich zwar in der Fabrik ein bisschen gelernt, aber einen richtigen Kurs gab es für uns damals nicht.', "Then I brought my husband over and later the children. I did learn a bit of German in the factory, but there was no proper course for us back then. // Sonra kocamı, daha sonra da çocukları getirdim. Fabrikada gerçi biraz Almanca öğrendim ama o zaman bizim için doğru dürüst bir kurs yoktu. // Onda sam dovela muža, a kasnije i djecu. Njemački sam doduše malo naučila u fabrici, ali pravog kursa za nas tada nije bilo."],
      ['Murat', 'Ich bin mit acht Jahren gekommen. In der Schule war ich der einzige Türke in der Klasse. Ich habe schnell Deutsch gelernt, allerdings haben mich manche Lehrer trotzdem auf die Hauptschule geschickt. Später habe ich meinen Meister nachgeholt.', "I came at the age of eight. At school I was the only Turk in my class. I learned German quickly; however, some teachers still sent me to the lowest secondary school track. Later I caught up and got my master craftsman's qualification. // Sekiz yaşında geldim. Okulda sınıftaki tek Türk bendim. Almancayı çabuk öğrendim, ancak bazı öğretmenler yine de beni Hauptschule'ye gönderdi. Sonradan ustalık belgemi aldım. // Došao sam s osam godina. U školi sam bio jedini Turčin u razredu. Brzo sam naučio njemački, međutim neki nastavnici su me ipak poslali u Hauptschule. Kasnije sam naknadno položio majstorski ispit."],
      ['Elif', 'Ich bin hier geboren, studiere Jura und habe zwei Pässe. Trotzdem werde ich manchmal gefragt, wo ich „wirklich“ herkomme. Das nervt, ehrlich gesagt.', "I was born here, I'm studying law and I have two passports. Nevertheless I'm sometimes asked where I 'really' come from. Honestly, that gets on my nerves. // Burada doğdum, hukuk okuyorum ve iki pasaportum var. Yine de bazen 'aslında' nereli olduğum soruluyor. Açıkçası bu sinirimi bozuyor. // Rođena sam ovdje, studiram pravo i imam dva pasoša. Ipak me ponekad pitaju odakle sam 'zapravo'. Iskreno, to me nervira."],
      ['Moderator', 'Fühlst du dich manchmal fremd?', "Do you sometimes feel like a stranger? // Bazen kendini yabancı hissediyor musun? // Osjećaš li se ponekad strano?"],
      ['Elif', 'In Deutschland selten, in der Türkei öfter – da bin ich „die Deutsche“. Meine Wurzeln sind zwar in Anatolien, aber zu Hause bin ich in Duisburg.', "Rarely in Germany, more often in Turkey – there I'm 'the German'. My roots are admittedly in Anatolia, but I'm at home in Duisburg. // Almanya'da nadiren, Türkiye'de daha sık – orada 'Alman olan' benim. Köklerim gerçi Anadolu'da ama evim Duisburg. // U Njemačkoj rijetko, u Turskoj češće – tamo sam 'Njemica'. Korijeni su mi doduše u Anadoliji, ali kod kuće sam u Duisburgu."],
    ]),
    x: [
      M('listen_match', [['Ayşe', 'kam zum Arbeiten und wollte zurück'], ['Murat', 'kam als Kind, wurde in der Schule benachteiligt'], ['Elif', 'ist in Deutschland geboren und hat zwei Pässe']]),
      C('extended_listening', 'Was ärgert Elif?', ['dass sie gefragt wird, woher sie „wirklich“ kommt', 'dass sie Jura studieren muss', 'dass sie keinen Pass hat'], 0),
      C('extended_listening', 'Was sagt Murat über die Schule?', ['Er lernte schnell Deutsch, wurde aber trotzdem auf die Hauptschule geschickt.', 'Er hatte keine Probleme.', 'Er ging nie zur Schule.'], 0),
      C('speaker_intention', 'Was drückt Elif mit „da bin ich ‚die Deutsche‘“ aus?', ['Auch in der Türkei wird sie als anders wahrgenommen.', 'Sie ist stolz, Deutsche zu sein.', 'Sie möchte in die Türkei ziehen.'], 0),
    ],
  },
  5: {
    i: "Adverbial connectors of contrast: allerdings, jedoch, dennoch, dagegen. // Karşıtlık zarf bağlaçları: allerdings, jedoch, dennoch, dagegen. // Priloški veznici suprotnosti: allerdings, jedoch, dennoch, dagegen.",
    g: ['de-g-zwar-aber', "allerdings (however, restriction), jedoch (however, formal), dennoch/trotzdem (nevertheless), dagegen/hingegen (on the other hand). In position 1 the verb follows directly: Allerdings fehlt die Umsetzung. They can also stand in the middle field: Die Umsetzung fehlt allerdings. // allerdings (ancak), jedoch (ne var ki, resmî), dennoch/trotzdem (yine de), dagegen/hingegen (buna karşılık). 1. konumda hemen fiil gelir: Allerdings fehlt die Umsetzung. Orta alanda da durabilirler. // allerdings (međutim), jedoch (ipak, formalno), dennoch/trotzdem (ipak, uprkos tome), dagegen/hingegen (nasuprot tome). Na prvom mjestu odmah slijedi glagol: Allerdings fehlt die Umsetzung. Mogu stajati i u srednjem polju.",
      [['Das Gesetz ist neu, allerdings fehlt die Umsetzung.', "The law is new; however, implementation is lacking. // Yasa yeni, ancak uygulaması eksik. // Zakon je nov, međutim nedostaje provedba."], ['In Großstädten gibt es viele Integrationskurse, auf dem Land dagegen nur wenige.', "There are many integration courses in big cities, but only a few in the countryside. // Büyük şehirlerde çok sayıda uyum kursu var, kırsalda ise sadece birkaç tane. // U velikim gradovima ima mnogo integracijskih kurseva, a na selu nasuprot tome tek nekoliko."]]],
    v: [w('dennoch', 'adverb', "nevertheless // yine de // ipak|uprkos tome"), w('hingegen', 'adverb', "on the other hand, whereas // buna karşılık // nasuprot tome|međutim")],
    s: [
      s('Die Wartezeit für einen Termin ist lang, dennoch lohnt sich der Antrag.', "The waiting time for an appointment is long; nevertheless the application is worth it. // Randevu için bekleme süresi uzun, yine de başvuruya değer. // Čekanje na termin je dugo, ipak se zahtjev isplati.", 'dennoch'),
      s('Mein Bruder spricht perfekt Deutsch, meine Mutter hingegen fast gar nicht.', "My brother speaks perfect German, my mother on the other hand hardly at all. // Erkek kardeşim mükemmel Almanca konuşuyor, annem ise neredeyse hiç konuşamıyor. // Moj brat govori savršeno njemački, a moja majka nasuprot tome skoro nikako.", 'hingegen'),
    ],
    x: [
      Z('multiple_blanks', 'Die Anerkennung hat ein Jahr gedauert. ___ habe ich in der Zeit Deutsch gelernt. In Bayern ging es schnell, in Berlin ___ dauerte es länger.', [['Dennoch', ['Dennoch', 'Obwohl', 'Zwar']], ['dagegen', ['dagegen', 'trotzdem', 'aber']]]),
      I('sentence_transformation', 'Beginnen Sie mit „Allerdings“: Die Kurse sind kostenlos. Die Plätze sind knapp.', ['Die Kurse sind kostenlos. Allerdings sind die Plätze knapp.']),
      K('word_categorization', [['Gegensatz / Einschränkung', ['allerdings', 'jedoch', 'dagegen', 'hingegen']], ['Gegengrund (trotz)', ['dennoch', 'trotzdem', 'obwohl']]]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Es regnete stark. Trotzdem fand das Fest statt.', 'Es regnete stark. Trotzdem das Fest fand statt.', 'Es regnete stark, trotzdem dass das Fest stattfand.'], 0),
    ],
  },
  6: {
    i: "Raising children bilingually: a discussion between parents. // Çocukları iki dilli yetiştirmek: ebeveynler arasında bir tartışma. // Dvojezični odgoj djece: razgovor roditelja.",
    v: [w('zweisprachig', 'adjective', "bilingual // iki dilli // dvojezičan"), n('Familiensprache', 'f', 'die Familiensprachen', "family language, heritage language // aile dili // jezik porodice"), vb('vermischen', 'vermischt|vermischte|hat vermischt', "to mix // karıştırmak // miješati")],
    r: 'muttersprache mehrsprachigkeit zwar dennoch',
    d: dl("Zweisprachig aufwachsen // İki dilli büyümek // Odrastati dvojezično", "Amra and Emre meet at a playground. Amra's son is four; Emre and his wife are expecting a baby. // Amra ve Emre bir oyun parkında karşılaşıyor. Amra'nın oğlu dört yaşında; Emre ve eşi bebek bekliyor. // Amra i Emre se sreću na igralištu. Amrin sin ima četiri godine; Emre i njegova supruga čekaju bebu.", [
      ['Emre', 'Sprichst du mit Damir eigentlich Bosnisch oder Deutsch?', "Do you actually speak Bosnian or German with Damir? // Damir'le aslında Boşnakça mı Almanca mı konuşuyorsun? // Govoriš li ti s Damirom bosanski ili njemački?"],
      ['Amra', 'Ich spreche nur Bosnisch mit ihm, mein Mann Deutsch. Im Kindergarten hört er natürlich auch Deutsch.', "I only speak Bosnian with him, my husband German. At kindergarten he hears German too, of course. // Ben onunla sadece Boşnakça konuşuyorum, eşim Almanca. Anaokulunda da tabii ki Almanca duyuyor. // Ja s njim govorim samo bosanski, moj muž njemački. U vrtiću naravno čuje i njemački."],
      ['Emre', 'Und klappt das? Meine Schwiegermutter meint, zwei Sprachen würden das Kind verwirren.', "And does it work? My mother-in-law thinks two languages would confuse the child. // Peki işe yarıyor mu? Kayınvalidem iki dilin çocuğun kafasını karıştıracağını düşünüyor. // I funkcioniše li to? Moja svekrva misli da bi dva jezika zbunila dijete."],
      ['Amra', 'Das hört man oft. Damir vermischt zwar manchmal die Sprachen – „Mama, ich will noch ein Stück jabuka“ – aber das ist ganz normal, sagt die Kinderärztin.', "You hear that a lot. Damir does sometimes mix the languages – 'Mama, I want another piece of jabuka' – but that's completely normal, the paediatrician says. // Bunu çok duyarsın. Damir gerçi bazen dilleri karıştırıyor – 'Anne, bir parça daha jabuka istiyorum' – ama çocuk doktoruna göre bu tamamen normal. // To se često čuje. Damir doduše ponekad miješa jezike – 'Mama, ich will noch ein Stück jabuka' – ali to je sasvim normalno, kaže pedijatrica."],
      ['Emre', 'Wir überlegen, ob wir zu Hause Türkisch sprechen. Allerdings ist das Deutsch meiner Frau besser als ihr Türkisch.', "We're considering speaking Turkish at home. However, my wife's German is better than her Turkish. // Evde Türkçe konuşup konuşmamayı düşünüyoruz. Ancak eşimin Almancası Türkçesinden daha iyi. // Razmišljamo da li da kod kuće govorimo turski. Međutim, njemački moje supruge je bolji od njenog turskog."],
      ['Amra', 'Dann sollte jeder die Sprache sprechen, in der er sich am wohlsten fühlt. Wichtig ist, dass es natürlich klingt – Kinder merken das.', "Then everyone should speak the language they feel most comfortable in. What matters is that it sounds natural – children notice that. // O zaman herkes kendini en rahat hissettiği dili konuşmalı. Önemli olan doğal gelmesi – çocuklar bunu fark eder. // Onda bi svako trebao govoriti jezik u kojem se najugodnije osjeća. Važno je da zvuči prirodno – djeca to primijete."],
    ]),
    x: [
      C('dialogue_comprehension', 'Wie machen es Amra und ihr Mann?', ['Amra spricht Bosnisch, ihr Mann Deutsch.', 'Beide sprechen nur Deutsch.', 'Beide sprechen nur Bosnisch.'], 0),
      C('dialogue_comprehension', 'Was rät Amra Emre?', ['Jeder soll die Sprache sprechen, in der er sich am wohlsten fühlt.', 'Nur Türkisch zu sprechen.', 'Mit dem Kind gar nicht zu sprechen.'], 0),
      C('speaker_intention', 'Warum erzählt Amra das Beispiel mit „jabuka“?', ['um zu zeigen, dass Sprachmischung normal ist', 'um sich über ihren Sohn lustig zu machen', 'weil sie Äpfel kaufen will'], 0),
      P('answer_spoken_question', { q: 'Würden Sie Ihre Kinder zweisprachig erziehen? Warum oder warum nicht?', model: 'Ja, auf jeden Fall. Meine Familiensprache ist zwar nicht Deutsch, aber sie gehört zu meiner Identität. Außerdem können meine Kinder dann mit ihren Großeltern sprechen.' }),
    ],
  },
  7: {
    i: "The German passport: debates on naturalization. // Alman pasaportu: vatandaşlığa geçiş tartışmaları. // Njemački pasoš: rasprave o naturalizaciji.",
    v: [n('Einbürgerungstest', 'm', 'die Einbürgerungstests', "citizenship test // vatandaşlık testi // test za naturalizaciju"), n('Bekenntnis', 'n', 'die Bekenntnisse', "commitment, declaration (of belief) // bağlılık beyanı // opredjeljenje|izjava"), vb('aufgeben', 'gibt auf|gab auf|hat aufgegeben', "to give up // vazgeçmek, bırakmak // odreći se|odustati")],
    r: 'einbuergerung staatsangehoerigkeit mehrstaatigkeit',
    rd: rd('Ein Pass, zwei Herzen?', 'culture', `
Wer in Deutschland eingebürgert werden möchte, muss einige Voraussetzungen erfüllen: einen rechtmäßigen Aufenthalt über mehrere Jahre, ausreichende Deutschkenntnisse, die Fähigkeit, den eigenen Lebensunterhalt in der Regel selbst zu sichern, und ein Bekenntnis zur freiheitlichen demokratischen Grundordnung. Außerdem muss man meist einen Einbürgerungstest mit Fragen zu Politik, Geschichte und Gesellschaft bestehen.

Lange war eine der größten Hürden, dass man die alte Staatsangehörigkeit aufgeben musste – es sei denn, man kam aus einem EU-Land oder es gab eine Ausnahme. Für viele Menschen aus der Türkei oder aus Bosnien und Herzegowina war das ein schwerer Schritt: Der alte Pass bedeutete Verbindung zur Familie, manchmal auch Erbrecht oder Eigentum.

Mit einer Reform, die 2024 in Kraft trat, wurde Mehrstaatigkeit grundsätzlich erlaubt, und die nötige Aufenthaltszeit wurde verkürzt. Befürworter sagen, das sei überfällig gewesen: Wer seit Jahrzehnten hier lebt, solle auch wählen dürfen. Kritiker meinen dagegen, die Staatsangehörigkeit solle am Ende einer gelungenen Integration stehen, nicht am Anfang.

Die Debatte zeigt: Beim Pass geht es zwar um Rechte und Formulare, aber auch um eine Frage, die sehr persönlich ist – wohin gehöre ich?`,
      [['die Voraussetzung', "requirement // ön koşul // preduslov"], ['rechtmäßig', "lawful // yasal // zakonit"], ['der Lebensunterhalt', "livelihood // geçim // izdržavanje"], ['die Grundordnung', "basic order (constitutional) // temel düzen // osnovni poredak"], ['überfällig', "overdue // çoktan yapılması gereken // davno potreban"]],
      [
        q('main_idea', 'Worum geht es im Text?', ['um Voraussetzungen, Reformen und Debatten zur Einbürgerung', 'um die Kosten eines Reisepasses', 'um Reisen ohne Pass in der EU'], 0),
        q('mc_comprehension', 'Warum war die alte Regel für viele schwierig?', ['Man musste meist die alte Staatsangehörigkeit aufgeben.', 'Der Test war auf Englisch.', 'Man durfte nicht mehr reisen.'], 0),
        TF('Seit der Reform von 2024 ist Mehrstaatigkeit grundsätzlich erlaubt.', true),
        q('mc_comprehension', 'Was meinen die Kritiker der Reform?', ['Die Einbürgerung solle am Ende der Integration stehen.', 'Niemand solle eingebürgert werden.', 'Der Test sei zu leicht.'], 0),
      ]),
    c: "Rules on naturalization change from time to time (and differ in Austria and Switzerland, which are generally stricter). Always check the current rules with the responsible authority (Einbürgerungsbehörde). // Vatandaşlık kuralları zaman zaman değişir (Avusturya ve İsviçre'de farklıdır, genelde daha katıdır). Güncel kuralları her zaman yetkili makamdan (Einbürgerungsbehörde) öğrenin. // Pravila o naturalizaciji se s vremena na vrijeme mijenjaju (i razlikuju se u Austriji i Švicarskoj, koje su uglavnom strože). Uvijek provjerite aktuelna pravila kod nadležnog organa (Einbürgerungsbehörde).",
    x: [
      W('open_question', "Would you like to have the citizenship of the country you live in (or would like to live in)? Give a nuanced answer with zwar … aber and one more contrast connector (70–90 words). // Yaşadığınız (ya da yaşamak istediğiniz) ülkenin vatandaşlığını almak ister misiniz? zwar … aber ve bir karşıtlık bağlacı daha kullanarak incelikli bir cevap verin (70–90 sözcük). // Biste li željeli imati državljanstvo zemlje u kojoj živite (ili biste željeli živjeti)? Dajte nijansiran odgovor sa zwar … aber i još jednim veznikom suprotnosti (70–90 riječi).", 70, 90, ['grammar', 'coherence', 'vocabulary'],
        'Ich lebe zwar erst seit vier Jahren in Deutschland, aber ich könnte mir eine Einbürgerung gut vorstellen. Ich möchte hier wählen dürfen, weil die Entscheidungen auch mein Leben betreffen. Meinen bosnischen Pass möchte ich allerdings behalten, denn er verbindet mich mit meiner Familie und mit Sarajevo. Dass das inzwischen möglich ist, finde ich richtig. Dennoch verstehe ich, dass manche Menschen die Frage anders sehen.', []),
      C('scenario_decision', 'Eine Bekannte fragt Sie, ob sie für die Einbürgerung ihren alten Pass abgeben muss. Was ist die beste Antwort?', ['Das hängt von den aktuellen Regeln ab – frag am besten direkt bei der Einbürgerungsbehörde nach.', 'Ja, immer.', 'Nein, nie.'], 0),
    ],
  },
  8: {
    i: "Participation and opportunities: talking about integration measures. // Katılım ve fırsatlar: uyum önlemleri hakkında konuşmak. // Učešće i šanse: govor o mjerama integracije.",
    v: [
      n('Teilhabe', 'f', '(kein Plural)', "participation, inclusion // katılım // učešće|participacija"),
      n('Diskriminierung', 'f', 'die Diskriminierungen', "discrimination // ayrımcılık // diskriminacija"),
      n('Vielfalt', 'f', '(kein Plural)', "diversity // çeşitlilik // raznolikost"),
      vb('ausgrenzen', 'grenzt aus|grenzte aus|hat ausgegrenzt', "to exclude, to marginalize // dışlamak // isključiti|marginalizovati"),
      n('Anlaufstelle', 'f', 'die Anlaufstellen', "point of contact, advice centre // başvuru noktası // kontaktna tačka|savjetovalište"),
      n('Ehrenamt', 'n', 'die Ehrenämter', "voluntary work // gönüllü görev // volonterski rad"),
      w('gleichberechtigt', 'adjective', "with equal rights // eşit haklara sahip // ravnopravan"),
    ],
    r: 'integrationskurs vorurteil zugehoerigkeit',
    s: [
      s('Teilhabe bedeutet, dass alle gleichberechtigt mitbestimmen können.', "Participation means that everyone can have an equal say. // Katılım, herkesin eşit haklarla söz sahibi olabilmesi demektir. // Učešće znači da svi mogu ravnopravno suodlučivati.", 'Teilhabe'),
      s('Bei der Wohnungssuche erleben viele Menschen mit ausländischem Namen Diskriminierung.', "Many people with foreign names experience discrimination when looking for a flat. // Yabancı isimli birçok kişi ev ararken ayrımcılığa uğruyor. // Mnogi ljudi sa stranim imenom doživljavaju diskriminaciju pri traženju stana.", 'Diskriminierung'),
      s('Die Beratungsstelle ist eine wichtige Anlaufstelle für Neuangekommene.', "The advice centre is an important point of contact for newcomers. // Danışma merkezi yeni gelenler için önemli bir başvuru noktası. // Savjetovalište je važan kontakt punkt za novopridošle.", 'Anlaufstelle'),
    ],
    x: [
      C('antonym_selection', 'Was ist das Gegenteil von „ausgrenzen“?', ['einbeziehen', 'einbürgern', 'einwandern'], 0),
      M('word_matching', [['Teilhabe', 'ermöglichen'], ['Vorurteile', 'abbauen'], ['Diskriminierung', 'bekämpfen'], ['ein Ehrenamt', 'übernehmen']]),
      C('vocabulary_in_context', 'In unserem Team arbeiten Menschen aus zwölf Ländern. Diese ___ ist eine Stärke.', ['Vielfalt', 'Anlaufstelle', 'Teilhabe'], 0),
      I('translate_sentence', "Integration is admittedly a long process, but it's worth it. // Uyum gerçi uzun bir süreç ama buna değer. // Integracija je doduše dug proces, ali se isplati.", ['Integration ist zwar ein langer Prozess, aber es lohnt sich.', 'Die Integration ist zwar ein langer Prozess, aber sie lohnt sich.', 'Integration ist zwar ein langer Prozess, aber sie lohnt sich.']),
    ],
  },
  9: {
    i: "Writing a nuanced statement on integration. // Uyum hakkında incelikli bir görüş yazısı yazmak. // Pisanje nijansiranog stava o integraciji.",
    v: [n('Stellungnahme', 'f', 'die Stellungnahmen', "statement (of position) // görüş bildirimi // stav|izjava"), w('abwägen', 'verb', "to weigh up // tartmak, değerlendirmek // odvagnuti", { f: { '3sg': 'wägt ab', perfect: 'hat abgewogen' } })],
    r: 'zwar dennoch hingegen teilhabe integrationskurs',
    x: [
      W('argument', "Your town council asks residents: 'Should integration courses be compulsory for all new immigrants?' Write a nuanced statement (140–170 words): acknowledge arguments on both sides (zwar … aber, allerdings, dennoch, dagegen) and give your conclusion. // Belediye meclisiniz sakinlere soruyor: 'Uyum kursları tüm yeni göçmenler için zorunlu olmalı mı?' İncelikli bir görüş yazısı yazın (140–170 sözcük). // Općinsko vijeće pita stanovnike: 'Trebaju li integracijski kursevi biti obavezni za sve nove doseljenike?' Napišite nijansiran stav (140–170 riječi).", 140, 170, ['structure', 'coherence', 'grammar', 'task'],
        'Stellungnahme: Pflicht zum Integrationskurs?\n\nDie Frage, ob Integrationskurse für alle Neuangekommenen verpflichtend sein sollten, ist nicht leicht zu beantworten.\n\nZwar spricht vieles für eine Pflicht: Wer früh Deutsch lernt, findet leichter Arbeit und kann seine Kinder in der Schule unterstützen. Außerdem vermitteln die Kurse Wissen über Rechte und Pflichten, das im Alltag wichtig ist.\n\nAllerdings passt ein starres System nicht zu allen. Eine Ärztin, die bereits gut Deutsch spricht, braucht keinen Anfängerkurs. Für Eltern kleiner Kinder oder Menschen im Schichtdienst sind feste Kurszeiten dagegen oft kaum machbar. Eine Pflicht ohne passende Angebote führt nur zu Frust.\n\nDennoch halte ich eine gewisse Verbindlichkeit für sinnvoll. Mein Vorschlag: eine Pflicht zur Beratung und zum Sprachnachweis, aber flexible Wege dorthin – Abendkurse, Online-Angebote und Kinderbetreuung während des Unterrichts. So wird aus einer Pflicht eine echte Chance.',
        ["question in the introduction // girişte soru // pitanje u uvodu", "arguments for (zwar …) // lehte argümanlar // argumenti za", "arguments against (allerdings, dagegen) // aleyhte argümanlar // argumenti protiv", "nuanced conclusion (dennoch) + proposal // incelikli sonuç + öneri // nijansiran zaključak + prijedlog"]),
    ],
  },
  10: {
    i: "Review: migration, integration, concession and contrast. // Tekrar: göç, uyum, kabul ve karşıtlık. // Ponavljanje: migracija, integracija, dopuštanje i suprotnost.",
    r: 'zuwanderung einwanderungsland staatsangehoerigkeit mehrstaatigkeit gefluechtete anwerbeabkommen teilhabe diskriminierung vielfalt ausgrenzen zweisprachig zwar dennoch hingegen',
    x: [
      Z('multiple_blanks', 'Elif ist ___ in Duisburg geboren, ___ wird sie manchmal als Ausländerin gesehen. Ihre Großmutter ___ spricht bis heute wenig Deutsch.', [['zwar', ['zwar', 'trotzdem', 'aber']], ['trotzdem', ['trotzdem', 'obwohl', 'zwar']], ['hingegen', ['hingegen', 'obwohl', 'zwar']]]),
      I('sentence_transformation', 'Formulieren Sie mit „sowohl … als auch“: Die Kurse helfen den Neuangekommenen. Sie helfen auch den Betrieben.', ['Die Kurse helfen sowohl den Neuangekommenen als auch den Betrieben.']),
      I('sentence_transformation', 'Formulieren Sie mit „nicht nur … sondern auch“: Mehrsprachigkeit ist ein Vorteil für Kinder und für die Gesellschaft.', ['Mehrsprachigkeit ist nicht nur ein Vorteil für Kinder, sondern auch für die Gesellschaft.']),
      C('correct_sentence_selection', 'Welcher Satz drückt eine Einräumung aus?', ['Der Kurs war zwar anstrengend, aber sehr hilfreich.', 'Der Kurs war anstrengend und hilfreich.', 'Weil der Kurs anstrengend war, war er hilfreich.'], 0),
      R('free_conversation', "Talk with a colleague about what helps people settle in a new country. Use zwar … aber at least once. // Bir meslektaşınızla insanların yeni bir ülkeye alışmasına neyin yardımcı olduğunu konuşun. En az bir kez zwar … aber kullanın. // Razgovarajte s kolegom o tome šta ljudima pomaže da se snađu u novoj zemlji. Barem jednom koristite zwar … aber.", [
        ['Kollegin', 'Was hat dir am meisten geholfen, als du neu hier warst?', "What helped you most when you were new here? // Buraya yeni geldiğinde sana en çok ne yardımcı oldu? // Šta ti je najviše pomoglo kad si bio nov ovdje?"],
        { learner: true, speaker: 'Sie', t: 'Der Sprachkurs war zwar wichtig, aber am meisten haben mir meine Nachbarn geholfen. Sie haben mich einfach zum Grillen eingeladen.' },
        ['Kollegin', 'Und was war am schwierigsten?', "And what was the hardest? // Peki en zoru neydi? // A šta je bilo najteže?"],
        { learner: true, speaker: 'Sie', t: 'Die Behörden. Allerdings ist es mit der Zeit leichter geworden, weil ich die Abläufe kenne.' },
      ]),
    ],
  },
};
