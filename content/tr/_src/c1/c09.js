const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { fin } = require('./_x');

// C1 c09 — Kaynak Göstermek ve Aktarmak (reporting-verbs). Literature review, conference talk, studies and people are fictional and labelled as such.
const ch = {
  1: {
    i: 'Reporting verbs: quote, cite, note, describe as, reiterate, base on, reflect. // Redeeinleitende Verben. // Glagoli prenošenja.',
    r: 'belirtmek vurgulamak iddia-etmek ileri-surmek alinti-yapmak',
    v: [
      vb('alıntılamak', 'alıntılıyorum', 'to quote // zitieren // citirati'),
      n('atıf', 'citation|reference // das Zitat|der Verweis // citat|referenca', { reg: 'formal' }),
      ph('atıfta bulunmak', 'to cite|to refer to // auf etw. verweisen // pozvati se na'),
      vb('kaydetmek', 'kaydediyorum', 'to note|to state (formal)|to record // festhalten|feststellen // navesti|zabilježiti', { id: 'kaydetmek-belirtmek' }),
      vb('nitelendirmek', 'nitelendiriyorum', 'to describe as|to characterise // bezeichnen als // okarakterisati|nazvati', { n: 'X\'i Y olarak nitelendirmek. // X als Y bezeichnen. // X okarakterisati kao Y.' }),
      vb('yinelemek', 'yineliyorum', 'to reiterate|to repeat // wiederholen|bekräftigen // ponoviti', { reg: 'formal' }),
      vb('dayandırmak', 'dayandırıyorum', 'to base (on)|to ground // stützen auf // zasnivati (na)'),
      vb('yansıtmak', 'yansıtıyorum', 'to reflect|to represent // widerspiegeln // odražavati'),
    ],
    s: [
      s('Yazar, ünlü bir şairi alıntılayarak makalesine başlıyor.', 'The author begins her article by quoting a famous poet. // Die Autorin beginnt mit einem Zitat. // Autorica članak počinje citirajući poznatog pjesnika.', 'alıntılayarak'),
      s('Bu makale, son on yılda en çok atıf alan çalışmalardan biri.', 'This article is one of the most cited works of the last ten years. // Einer der meistzitierten Artikel. // Ovaj članak je jedan od najcitiranijih radova u posljednjih deset godina.', 'atıf'),
      s('Konuşmacı, sık sık klasik sosyoloji kuramlarına atıfta bulundu.', 'The speaker frequently referred to classical sociological theories. // Er verwies oft auf klassische Theorien. // Govornik se često pozivao na klasične sociološke teorije.', 'atıfta bulundu'),
      s('Raporda, katılımcıların çoğunun yöntemden memnun olduğu kaydediliyor.', 'The report notes that most participants were satisfied with the method. // Der Bericht hält fest, dass … // U izvještaju se navodi da je većina učesnika bila zadovoljna metodom.', 'kaydediliyor'),
      s('Eleştirmen, filmi "cesur ama dağınık" olarak nitelendirdi.', 'The critic described the film as "bold but messy". // Der Kritiker bezeichnete den Film als … // Kritičar je film okarakterisao kao „hrabar, ali neuredan“.', 'nitelendirdi'),
      s('Bakanlık, açıklamasında önceki kararını yineledi.', 'In its statement the ministry reiterated its earlier decision. // Das Ministerium bekräftigte … // Ministarstvo je u saopćenju ponovilo raniju odluku.', 'yineledi'),
      s('İddialarını hangi verilere dayandırdığını açıklamadı.', 'He did not explain what data he based his claims on. // Er erklärte nicht, worauf er sich stützte. // Nije objasnio na kojim podacima zasniva svoje tvrdnje.', 'dayandırdığını'),
      s('Bu anket yalnızca büyük şehirlerdeki görüşleri yansıtıyor.', 'This survey only reflects opinions in big cities. // Die Umfrage spiegelt nur Großstädte wider. // Ova anketa odražava samo mišljenja u velikim gradovima.', 'yansıtıyor'),
    ],
    x: [
      M('word_matching', [['alıntılamak', 'to quote // zitieren // citirati'], ['nitelendirmek', 'to describe as // bezeichnen als // okarakterisati'], ['yinelemek', 'to reiterate // bekräftigen // ponoviti'], ['dayandırmak', 'to base on // stützen auf // zasnivati na'], ['yansıtmak', 'to reflect // widerspiegeln // odražavati']]),
      C('vocabulary_in_context', 'Yazar, görüşlerini üç farklı araştırmanın bulgularına ___.', ['dayandırıyor', 'yansıtıyor', 'nitelendiriyor'], 0),
      Z('fill_blank', 'Makalede Freud\'a sık sık atıfta ___. · Bakan, aynı sözleri dün de ___.', ['bulunuluyor :: bulunuluyor,yapılıyor,ediliyor', 'yineledi :: yineledi,yansıttı,dayandırdı']),
      C('synonym_selection', 'Closest synonym of "yinelemek": // Synonym: // Sinonim:', ['tekrarlamak', 'reddetmek', 'özetlemek'], 0),
      I('vocabulary_recall', 'Turkish for "to cite / refer to" (two words)? // Türkisch für „verweisen auf“? // Turski za „pozvati se na“?', 'atıfta bulunmak|atıf yapmak'),
    ],
  },
  2: {
    i: 'Reading: part of a literature review on online and face-to-face learning. The studies and authors are fictional – watch how the writer reports and evaluates sources. // Lesen: ein fiktiver Forschungsüberblick. // Čitanje: izmišljeni pregled literature.',
    v: [
      ph('literatür taraması', 'literature review // die Literaturrecherche|der Forschungsüberblick // pregled literature'),
      ph('karşıt görüş', 'opposing view // die Gegenposition // suprotno mišljenje'),
      ph('görüş ayrılığı', 'difference of opinion|disagreement // die Meinungsverschiedenheit // razilaženje u mišljenjima'),
      adj('tartışmalı', 'controversial|disputed // umstritten // sporan|kontroverzan'),
    ],
    s: [
      s('Tezin ilk bölümü kapsamlı bir literatür taramasından oluşuyor.', 'The first chapter of the thesis consists of a comprehensive literature review. // Das erste Kapitel ist ein Forschungsüberblick. // Prvo poglavlje teze čini sveobuhvatan pregled literature.', 'literatür taramasından'),
      s('İyi bir makale, karşıt görüşlere de yer verir.', 'A good article also gives space to opposing views. // Ein guter Artikel berücksichtigt Gegenpositionen. // Dobar članak daje prostor i suprotnim mišljenjima.', 'karşıt görüşlere'),
      s('Toplantıda bütçe konusunda ciddi bir görüş ayrılığı ortaya çıktı.', 'A serious disagreement about the budget emerged at the meeting. // Eine ernste Meinungsverschiedenheit. // Na sastanku je došlo do ozbiljnog razilaženja oko budžeta.', 'görüş ayrılığı'),
      s('Bu yöntemin etkisi hâlâ tartışmalı.', 'The effect of this method is still disputed. // Die Wirkung ist noch umstritten. // Učinak ove metode još je sporan.', 'tartışmalı'),
    ],
    rd: rd('Çevrim içi ve yüz yüze öğrenmede katılım: Bir literatür taraması', 'academic',
      '(Bu kurgusal bir örnektir; metinde adı geçen yazarlar ve çalışmalar gerçek değildir.)\n\n2.1. Çevrim içi ve yüz yüze öğrenmede öğrenci katılımı\n\nÇevrim içi öğrenmenin öğrenci katılımı üzerindeki etkisi, alanyazında uzun süredir tartışmalı bir konudur. Erken dönem çalışmaların bir kısmı, çevrim içi ortamların özellikle çekingen öğrencilere söz alma fırsatı tanıdığını ileri sürmüştür. Örneğin Aydın (2014), yazılı tartışma forumlarında sınıf içinde hiç konuşmayan öğrencilerin de düzenli olarak görüş bildirdiğini kaydetmiş ve bu durumu "sessiz çoğunluğun dijital sesi" olarak nitelendirmiştir.\n\nNe var ki bu iyimser tablo, sonraki çalışmalarda sorgulanmaya başlanmıştır. Kara ve Polat (2018), forumlara yapılan katkıların büyük bölümünün kısa ve yüzeysel olduğunu göstermiş; katılımın niceliği ile niteliği arasında ayrım yapılması gerektiğinin altını çizmiştir. Benzer biçimde Şen (2019), çevrim içi derslerde kamerasını kapatan öğrencilerin oranının yüksekliğine dikkat çekerek, "görünür katılım" kavramının yeniden tanımlanmasını önermiştir.\n\nAlandaki görüş ayrılığının önemli bir kaynağı, kullanılan ölçütlerin farklılığıdır. Bazı araştırmacılar katılımı yazılan mesaj sayısıyla ölçerken, diğerleri öğrencilerin kendi değerlendirmelerine dayanan anketleri tercih etmektedir. Nitekim Demir (2021), aynı öğrenci grubunda iki farklı ölçütün birbiriyle çelişen sonuçlar verdiğini ortaya koymuştur.\n\nKarşıt görüşlerin bir sentezini sunan Yalçın (2022) ise asıl belirleyici olanın ortamdan çok ders tasarımı olduğunu savunmaktadır. Yazara göre iyi tasarlanmış bir çevrim içi ders, kötü tasarlanmış bir yüz yüze dersten daha yüksek katılım sağlayabilir. Ancak bu çalışmanın yalnızca tek bir üniversitede yürütüldüğü ve bulgularının genellenmesinin güç olduğu unutulmamalıdır.\n\nÖzetle, mevcut çalışmalar katılımın tek boyutlu bir kavram olmadığını göstermektedir. Bu çalışma, söz konusu tartışmaya farklı ölçütleri bir arada kullanarak katkıda bulunmayı amaçlamaktadır.',
      null,
      [
        q('main_idea', 'Bu bölümün temel iddiası nedir?', ['Katılım tek boyutlu değildir; çalışmalar farklı ölçütler kullandığı için sonuçlar farklılaşmaktadır.', 'Çevrim içi öğrenme her zaman daha iyidir.', 'Yüz yüze öğrenme her zaman daha iyidir.'], 0),
        q('mc_comprehension', 'Yazar Aydın\'ın (2014) bulgusunu hangi fiille aktarıyor ve bu ne gösteriyor?', ['"ileri sürmüştür" – erken dönem görüşü mesafeli aktarıyor', '"kanıtlamıştır" – kesin doğru kabul ediyor', '"reddetmiştir" – karşı çıkıyor'], 0),
        q('specific_information', 'Kara ve Polat (2018) neyin altını çiziyor?', ['Katılımın niceliği ile niteliği arasında ayrım yapılması gerektiğinin', 'Kameraların açık olması gerektiğinin', 'Ders tasarımının önemsiz olduğunun'], 0),
        q('specific_information', 'Demir (2021) ne ortaya koymuştur?', ['Aynı grupta iki farklı ölçütün çelişen sonuçlar verdiğini', 'Forum mesajlarının uzun olduğunu', 'Anketlerin güvenilir olmadığını'], 0),
        q('mc_comprehension', 'Yazar Yalçın\'ın (2022) çalışmasının hangi sınırlılığına dikkat çekiyor?', ['Tek bir üniversitede yapıldığı için genellenmesinin zor olduğuna', 'Çok eski olduğuna', 'Hiç veri kullanmadığına'], 0),
        q('contextual_vocabulary', '"Nitekim" bu metinde ne işlev görüyor?', ['Önceki iddiayı destekleyen bir örnek getiriyor', 'Bir karşıtlık bildiriyor', 'Bir sonucu reddediyor'], 0),
        q('true_false', 'Metinde adı geçen çalışmalar gerçektir.', ['Doğru', 'Yanlış'], 1),
      ],
      [['alanyazın', 'the literature (of a field) // Fachliteratur // stručna literatura'], ['söz alma', 'taking the floor // das Wort ergreifen // uzeti riječ'], ['yüzeysel', 'superficial // oberflächlich // površan'], ['ölçüt', 'criterion // Kriterium // kriterij'], ['nitekim', 'indeed, as a matter of fact // in der Tat // zaista, uistinu'], ['genellemek', 'to generalise // verallgemeinern // generalizirati']]),
    x: [
      K('word_categorization', [['the writer distances herself // Distanz // distanca', ['ileri sürmüştür', 'savunmaktadır']], ['the writer accepts it // Akzeptanz // prihvatanje', ['göstermiş', 'ortaya koymuştur']]]),
      C('long_reading', 'How is the review organised? // Wie ist der Überblick aufgebaut? // Kako je pregled organizovan?', ['early optimistic view → critical studies → reason for disagreement → synthesis → gap // früh optimistisch → kritisch → Grund → Synthese → Lücke // rano optimistično → kritično → razlog → sinteza → praznina', 'chronological list of authors without evaluation // chronologische Liste // hronološki spisak', 'one study described in detail // eine Studie // jedna studija'], 0),
      M('definition_matching', [['literatür taraması', 'bir konudaki mevcut çalışmaların değerlendirilmesi'], ['karşıt görüş', 'bir iddiaya karşı çıkan görüş'], ['ölçüt', 'bir şeyi ölçmek için kullanılan kural'], ['genellemek', 'bir bulguyu daha geniş bir gruba uygulamak']]),
      W('summarization', 'Summarise the review in 60–80 Turkish words, using at least three different reporting verbs. // Fasse mit drei Redeverben zusammen. // Sažmi s tri glagola prenošenja.', 60, 80, 'Bu kurgusal literatür taraması, çevrim içi öğrenmenin katılıma etkisinin tartışmalı olduğunu belirtiyor. Aydın (2014), çevrim içi forumların çekingen öğrencilere ses verdiğini ileri sürerken, Kara ve Polat (2018) katkıların çoğunun yüzeysel olduğunu göstermiştir. Demir (2021), farklı ölçütlerin çelişen sonuçlar verdiğini ortaya koymuş, Yalçın (2022) ise belirleyici olanın ders tasarımı olduğunu savunmuştur. Yazar, katılımın tek boyutlu olmadığı sonucuna varıyor.', ['three reporting verbs // drei Redeverben // tri glagola', 'key positions // Hauptpositionen // glavni stavovi', 'conclusion // Schluss // zaključak']),
    ],
  },
  3: {
    i: 'Grammar: reporting verbs and stance – the verb you choose shows whether you accept, doubt or reject a source. // Grammatik: Redeverben und Haltung. // Gramatika: glagoli prenošenja i stav.',
    v: [
      ph('kabul görmek', 'to be accepted|to gain acceptance // Anerkennung finden // biti prihvaćen'),
      ph('ana akım', 'mainstream // der Mainstream // glavna struja'),
      ph('öncü çalışma', 'pioneering study // die Pionierarbeit // pionirski rad'),
      ph('çığır açmak', 'to break new ground|to open a new era // bahnbrechend sein // otvoriti novo poglavlje|biti prekretnica'),
    ],
    s: [
      s('Bu kuram, ilk yayımlandığında pek kabul görmemişti.', 'When first published, this theory was not widely accepted. // Die Theorie fand zunächst wenig Anerkennung. // Kad je prvi put objavljena, ova teorija nije bila baš prihvaćena.', 'kabul görmemişti'),
      s('Ana akım ekonomi, bu tür davranışları uzun süre görmezden geldi.', 'Mainstream economics ignored this kind of behaviour for a long time. // Die Mainstream-Ökonomie ignorierte das lange. // Glavna struja ekonomije dugo je zanemarivala takva ponašanja.', 'Ana akım'),
      s('Onun 1990\'lardaki öncü çalışması, alanın yönünü değiştirdi.', 'Her pioneering work in the 1990s changed the direction of the field. // Ihre Pionierarbeit veränderte das Fach. // Njen pionirski rad iz devedesetih promijenio je smjer oblasti.', 'öncü çalışması'),
      s('İnternet, iletişimde yeni bir çığır açtı.', 'The internet opened a new era in communication. // Das Internet war bahnbrechend. // Internet je otvorio novo poglavlje u komunikaciji.', 'çığır açtı'),
    ],
    g: gn('tr-g-reporting-verbs', 'Reporting verbs carry stance. Neutral: belirtmek, ifade etmek, aktarmak, kaydetmek. Writer accepts / strong evidence: göstermek, ortaya koymak, kanıtlamak, vurgulamak, altını çizmek. Distance: ileri sürmek, öne sürmek, iddia etmek. Critical: eleştirmek, sorgulamak, karşı çıkmak, reddetmek. Patterns: X\'e göre …; X\'in belirttiği gibi …; X, … -DIğInI belirtir; impersonal: … olduğu ileri sürülmektedir. Tense: aorist / -mAktAdIr for general positions (Demir … savunur / savunmaktadır), -mIştIr for a specific finding (… göstermiştir). Compare: Şirket ürünün zararsız olduğunu gösterdi (proven) vs. iddia etti (just claimed). // Redeverben tragen Haltung. Neutral: belirtmek, ifade etmek, aktarmak, kaydetmek. Akzeptiert: göstermek, ortaya koymak, kanıtlamak, vurgulamak. Distanz: ileri sürmek, öne sürmek, iddia etmek. Kritisch: eleştirmek, sorgulamak, karşı çıkmak. Muster: X\'e göre …; X\'in belirttiği gibi …; X, … -DIğInI belirtir; unpersönlich … olduğu ileri sürülmektedir. Zeit: Aorist / -mAktAdIr für Positionen, -mIştIr für konkrete Befunde. // Glagoli prenošenja nose stav. Neutralno: belirtmek, ifade etmek, aktarmak, kaydetmek. Prihvaćeno: göstermek, ortaya koymak, kanıtlamak, vurgulamak. Distanca: ileri sürmek, öne sürmek, iddia etmek. Kritično: eleştirmek, sorgulamak, karşı çıkmak. Obrasci: X\'e göre …; X\'in belirttiği gibi …; X, … -DIğInI belirtir; bezlično … olduğu ileri sürülmektedir. Vrijeme: aorist / -mAktAdIr za stavove, -mIştIr za konkretne nalaze.', [
      ['Şen (2019), "görünür katılım" kavramının yeniden tanımlanmasını önermiştir.', 'Şen (2019) proposed redefining the concept of "visible participation". // Şen (2019) schlug vor, … neu zu definieren. // Şen (2019) je predložio da se pojam „vidljivog učešća“ redefiniše.'],
      ['Bazı yorumcular, bu sonucun abartıldığını ileri sürmektedir.', 'Some commentators claim that this result has been exaggerated. // Manche behaupten, das sei übertrieben. // Neki komentatori tvrde da je ovaj rezultat preuveličan.'],
    ]),
    x: [
      C('scenario_decision', 'You think the claim is weak. Which verb do you use? // Du hältst die Behauptung für schwach. // Smatraš tvrdnju slabom.', ['Yazar, bu yöntemin her durumda işe yaradığını ileri sürüyor.', 'Yazar, bu yöntemin her durumda işe yaradığını kanıtlıyor.', 'Yazar, bu yöntemin her durumda işe yaradığını ortaya koyuyor.'], 0),
      I('sentence_transformation', 'Make it impersonal and academic: Bazıları bu verilerin eksik olduğunu söylüyor. → Bu verilerin eksik olduğu … // Unpersönlich. // Bezlično.', 'ileri sürülmektedir|belirtilmektedir|ileri sürülüyor|öne sürülmektedir|iddia edilmektedir'),
      K('word_categorization', [['critical // kritisch // kritički', ['sorgulamak', 'karşı çıkmak', 'eleştirmek']], ['strong support // starke Stütze // snažna podrška', ['kanıtlamak', 'ortaya koymak', 'göstermek']]]),
      Z('fill_blank', 'Kaya\'nın da ___ gibi, veriler yetersiz. · Polat\'a ___, sorun ölçütlerde.', ['belirttiği :: belirttiği,belirttiğini,belirtmesi', 'göre :: göre,kadar,karşı']),
      C('mc_comprehension', 'Which sentence misrepresents a source that only suggested something? // Welcher Satz verfälscht die Quelle? // Koja rečenica iskrivljuje izvor?', ['Araştırmacılar, kahvenin hafızayı kesinlikle güçlendirdiğini kanıtlamıştır. (source: "olabilir")', 'Araştırmacılar, kahvenin hafızayı güçlendirebileceğini ileri sürmüştür.', 'Araştırmacılara göre kahve hafızayı güçlendirebilir.'], 0),
    ],
  },
  4: {
    i: 'Listening: a (fictional) conference talk on citizen science. // Hören: ein fiktiver Konferenzvortrag. // Slušanje: izmišljeno konferencijsko izlaganje.',
    v: [
      n('bildiri', 'conference paper|statement|declaration // der Konferenzbeitrag|die Erklärung // konferencijski rad|saopćenje'),
      n('kongre', 'congress|conference // der Kongress // kongres'),
      ph('anahtar kelime', 'keyword // das Schlüsselwort // ključna riječ'),
    ],
    s: [
      s('Bildirimi kongrenin ikinci gününde sunacağım.', 'I will present my paper on the second day of the congress. // Ich halte meinen Beitrag am zweiten Tag. // Svoj rad ću predstaviti drugog dana kongresa.', 'Bildirimi'),
      s('Bu yılki kongreye kırktan fazla ülkeden katılımcı geldi.', 'Participants from more than forty countries came to this year\'s congress. // Teilnehmer aus über vierzig Ländern. // Na ovogodišnji kongres došli su učesnici iz više od četrdeset zemalja.', 'kongreye'),
      s('Özetin altına en fazla beş anahtar kelime yazılmalı.', 'At most five keywords should be written under the abstract. // Höchstens fünf Schlüsselwörter. // Ispod sažetka treba napisati najviše pet ključnih riječi.', 'anahtar kelime'),
    ],
    x: [
      C('extended_listening', 'What is the speaker\'s main argument? // Hauptargument? // Glavni argument?', ['Citizen-collected data are useful if they are checked and their limits are reported. // Bürgerdaten sind nützlich, wenn geprüft und Grenzen genannt werden. // Podaci građana korisni su ako se provjere i navedu ograničenja.', 'Citizen data are always unreliable. // immer unzuverlässig // uvijek nepouzdani', 'Scientists are no longer needed. // Wissenschaftler unnötig // naučnici više nisu potrebni'], 0, { a: '(Kurgusal bir kongre bildirisi.) Teşekkür ederim, sayın oturum başkanı. Bugün size "vatandaş bilimi" adı verilen bir yaklaşımdan söz edeceğim. Kısaca tanımlamak gerekirse vatandaş bilimi, gönüllülerin veri toplama sürecine katıldığı araştırmalardır. Alanyazında bu konuda iki karşıt görüş var. Bir grup araştırmacı, gönüllülerin topladığı verilerin profesyonel verilere yakın doğrulukta olduğunu ileri sürüyor. Diğerleri ise bu verilerin sistematik hatalar içerdiğinin altını çiziyor. Bizim kurgusal örnek projemizde, bir şehirdeki kuş türlerini gönüllülerle birlikte saydık. Bulgularımız, iki görüşün de kısmen haklı olduğunu gösteriyor: Yaygın türlerde gönüllü verileri oldukça güvenilirdi; nadir türlerde ise ciddi hatalar vardı. Bu nedenle şunu öneriyoruz: Vatandaş verileri kullanılmalı, ancak bir uzman tarafından denetlenmeli ve sınırlılıkları açıkça raporlanmalıdır. Sorularınızı memnuniyetle yanıtlarım.' }),
      C('specific_information', 'Where were volunteer data least reliable? // Wo am wenigsten zuverlässig? // Gdje najmanje pouzdani?', ['for rare species // bei seltenen Arten // kod rijetkih vrsta', 'for common species // bei häufigen Arten // kod čestih vrsta', 'in the morning // morgens // ujutro'], 0, { a: 'Yaygın türlerde gönüllü verileri oldukça güvenilirdi; nadir türlerde ise ciddi hatalar vardı.' }),
      C('speaker_intention', 'Why does the speaker say "iki görüşün de kısmen haklı olduğunu"? // Warum „beide teilweise recht“? // Zašto „obje djelimično u pravu“?', ['to position her findings as a synthesis between the two camps // als Synthese // da svoje nalaze predstavi kao sintezu', 'to avoid answering // um auszuweichen // da izbjegne odgovor', 'to criticise the chair // um den Vorsitz zu kritisieren // da kritikuje predsjedavajućeg'], 0, { a: 'Bulgularımız, iki görüşün de kısmen haklı olduğunu gösteriyor.' }),
      O('sentence_ordering', 'Put the parts of the talk in order. // Ordne die Teile. // Poredaj dijelove.', 'teşekkür ve konu || kavramın tanımı || iki karşıt görüş || kendi projesi ve bulgular || öneri || soruya davet', { a: 'Teşekkür ederim. Bugün vatandaş biliminden söz edeceğim. Kısaca tanımlamak gerekirse … Alanyazında iki karşıt görüş var … Bizim projemizde … Bu nedenle şunu öneriyoruz … Sorularınızı memnuniyetle yanıtlarım.' }),
      I('listen_type', 'Write the recommendation. // Schreib die Empfehlung. // Napiši preporuku.', 'Vatandaş verileri kullanılmalı, ancak bir uzman tarafından denetlenmeli.|Vatandaş verileri kullanılmalı ancak bir uzman tarafından denetlenmeli.', { a: 'Vatandaş verileri kullanılmalı, ancak bir uzman tarafından denetlenmeli.' }),
    ],
  },
  5: {
    i: 'Writing: integrating sources – quoting, paraphrasing and summarising with proper attribution. // Schreiben: Quellen einbinden. // Pisanje: integrisanje izvora.',
    v: [
      ph('tırnak işareti', 'quotation mark // das Anführungszeichen // navodnik'),
      ph('kaynak göstermek', 'to cite one\'s source|to give a reference // die Quelle angeben // navesti izvor'),
      n('künye', 'bibliographic details|credits|identity tag // die bibliografischen Angaben // bibliografski podaci|impresum'),
      n('parafraz', 'paraphrase // die Paraphrase // parafraza', { reg: 'technical' }),
    ],
    s: [
      s('Başkasının cümlesini aynen kullanıyorsan tırnak işareti koymalısın.', 'If you use someone else\'s sentence word for word, you must use quotation marks. // Dann brauchst du Anführungszeichen. // Ako doslovno koristiš tuđu rečenicu, moraš staviti navodnike.', 'tırnak işareti'),
      s('Fikir senin değilse, mutlaka kaynak göstermelisin.', 'If the idea isn\'t yours, you must cite your source. // Dann musst du die Quelle angeben. // Ako ideja nije tvoja, obavezno moraš navesti izvor.', 'kaynak göstermelisin'),
      s('Kaynakçadaki her künyede yazar, yıl ve başlık bulunmalı.', 'Every entry in the bibliography should contain author, year and title. // Jeder Eintrag braucht Autor, Jahr, Titel. // Svaki bibliografski unos treba sadržavati autora, godinu i naslov.', 'künyede'),
      s('İyi bir parafraz, cümle yapısını da değiştirir.', 'A good paraphrase also changes the sentence structure. // Eine gute Paraphrase ändert auch den Satzbau. // Dobra parafraza mijenja i strukturu rečenice.', 'parafraz'),
    ],
    x: [
      C('correct_sentence_selection', 'Original: "Kısa uyku, ertesi günkü dikkat süresini belirgin biçimde azaltır." Which is an acceptable paraphrase with attribution? // Welche Paraphrase ist korrekt? // Koja parafraza je ispravna?', ['Uzun (2020), az uyumanın bir sonraki gün dikkatin daha çabuk dağılmasına yol açtığını belirtir.', 'Kısa uyku, ertesi günkü dikkat süresini belirgin biçimde azaltır.', 'Kısa uyku ertesi günkü dikkat süresini belirgin biçimde azaltır (bunu ben buldum).'], 0),
      K('word_categorization', [['direct quotation // direktes Zitat // direktni citat', ['tırnak işareti', 'aynen aktarmak']], ['paraphrase // Paraphrase // parafraza', ['kendi cümleleriyle anlatmak', 'cümle yapısını değiştirmek']]]),
      I('sentence_transformation', 'Integrate as an indirect report: Demir (2021): "İki ölçüt çelişen sonuçlar veriyor." → Demir (2021), iki ölçütün … // Indirekt. // Indirektno.', 'çelişen sonuçlar verdiğini belirtir|çelişen sonuçlar verdiğini ortaya koymuştur|çelişen sonuçlar verdiğini göstermiştir|çelişen sonuçlar verdiğini belirtmiştir|çelişen sonuçlar verdiğini ileri sürer'),
      W('essay', 'Write a short source-based paragraph (150–180 words) on "Should homework be abolished in primary school?" using three FICTIONAL sources (invent names and years, and state in a first line that they are fictional). Include one direct quotation, one paraphrase and one critical evaluation. // Quellenbasierter Absatz mit drei fiktiven Quellen. // Paragraf zasnovan na tri izmišljena izvora.', 150, 180, '(Aşağıdaki kaynaklar kurgusaldır.)\n\nİlkokulda ev ödevinin gerekliliği, eğitimciler arasında tartışmalı bir konudur. Ödevi savunanlar, düzenli tekrarın kalıcı öğrenmeyi desteklediğini ileri sürmektedir. Örneğin Erdem (2017), "küçük ama düzenli ödevlerin çocuğa çalışma alışkanlığı kazandırdığını" vurgular. Öte yandan Kılıç (2019), yaptığı gözlemlere dayanarak ödevin özellikle ailelerin destek veremediği çocuklar için bir stres kaynağı olduğunu ve fırsat eşitsizliğini derinleştirdiğini belirtmektedir. Bu iki görüşü uzlaştırmaya çalışan Aksoy (2021) ise sorunun ödevin varlığında değil, niteliğinde yattığını savunur; ona göre kısa, oyun temelli ve aile desteği gerektirmeyen ödevler hem öğrenmeyi destekleyebilir hem de eşitsizliği azaltabilir. Ne var ki Aksoy\'un çalışması yalnızca iki okulda yürütülmüştür ve bulgularının genellenmesi için daha geniş örneklemli araştırmalara ihtiyaç vardır. Dolayısıyla eldeki kanıtlar, ödevin tamamen kaldırılmasından çok yeniden tasarlanmasını desteklemektedir.', ['one quotation // ein Zitat // jedan citat', 'one paraphrase // eine Paraphrase // jedna parafraza', 'critical evaluation // kritische Bewertung // kritička ocjena', 'fictional sources labelled // als fiktiv markiert // označeni kao izmišljeni'], { rubric: ['task', 'structure', 'vocabulary', 'formality'] }),
    ],
  },
  6: {
    i: 'Dialogue: two students discover that a "famous quotation" in their paper is probably misattributed and that their "original" idea appeared earlier in a blog. // Dialog: Ein falsch zugeschriebenes Zitat. // Dijalog: pogrešno pripisan citat.',
    v: [
      ph('fikir hırsızlığı', 'theft of ideas|plagiarism (colloq.) // der Ideenklau // krađa ideja'),
      ph('bağlamından koparmak', 'to take out of context // aus dem Zusammenhang reißen // izvući iz konteksta'),
      vb('uydurmak', 'uyduruyorum', 'to make up|to fabricate // erfinden|erdichten // izmisliti'),
    ],
    s: [
      s('Bunu bilerek yapmadıysa bile, bu bir tür fikir hırsızlığı sayılır.', 'Even if he didn\'t do it on purpose, it counts as a kind of theft of ideas. // Auch unabsichtlich ist es Ideenklau. // Čak i ako to nije uradio namjerno, to se smatra vrstom krađe ideja.', 'fikir hırsızlığı'),
      s('Gazeteci, bakanın sözlerini bağlamından kopardığı için eleştirildi.', 'The journalist was criticised for taking the minister\'s words out of context. // Der Journalist riss die Worte aus dem Zusammenhang. // Novinar je kritikovan jer je ministrove riječi izvukao iz konteksta.', 'bağlamından kopardığı'),
      s('İnternetteki pek çok "ünlü söz" sonradan uydurulmuş.', 'Many "famous sayings" on the internet were made up later. // Viele „berühmte Zitate“ sind erfunden. // Mnoge „poznate izreke“ na internetu naknadno su izmišljene.', 'uydurulmuş'),
    ],
    d: dl('Bunu ilk kim söyledi? // Wer hat es zuerst gesagt? // Ko je to prvi rekao?', 'Elif and Kerem are finishing a group paper. (Fictional.) // Elif und Kerem beenden eine Gruppenarbeit. // Elif i Kerem završavaju grupni rad.', [
      ['Elif', 'Kerem, girişe koyduğun şu Einstein sözünü nereden buldun? "Hayal gücü bilgiden önemlidir" diye başlayan değil, öbürü.', 'Kerem, where did you find that Einstein quote you put in the introduction? Not the one that begins "Imagination is more important than knowledge", the other one. // Woher hast du das Einstein-Zitat? // Kerem, odakle ti onaj Einsteinov citat u uvodu? Ne onaj „Mašta je važnija od znanja“, nego onaj drugi.'],
      ['Kerem', 'Bir motivasyon sayfasında gördüm. Binlerce kişi paylaşmış.', 'I saw it on a motivation page. Thousands of people have shared it. // Auf einer Motivationsseite. // Vidio sam ga na jednoj motivacijskoj stranici. Hiljade ljudi ga je podijelilo.'],
      ['Elif', 'Paylaşılması doğru olduğunu göstermez ki. Ben aradım, hiçbir kitabında ya da mektubunda geçmiyor gibi. Büyük ihtimalle uydurulmuş ya da başkasına ait.', 'Being shared doesn\'t prove it\'s genuine. I searched – it doesn\'t seem to appear in any of his books or letters. Most likely it\'s made up or belongs to someone else. // Teilen beweist nichts. Wahrscheinlich erfunden. // To što je podijeljen ne dokazuje da je tačan. Tražila sam – izgleda da se ne pojavljuje ni u jednoj njegovoj knjizi ni pismu. Vjerovatno je izmišljen ili pripada nekom drugom.'],
      ['Kerem', 'Peki, çıkarırım. Asıl beni korkutan başka bir şey var: Bizim "özgün" dediğimiz fikir, yani kütüphanelerin gece açık kalması önerisi… Dün bir öğrencinin blogunda aynısını gördüm. Hem de iki yıl önce yazılmış.', 'OK, I\'ll take it out. But something else scares me more: the idea we called "original" – the proposal that libraries stay open at night… Yesterday I saw exactly the same thing on a student\'s blog. Written two years ago. // Unsere „originelle“ Idee stand schon in einem Blog. // Dobro, izbacit ću ga. Ali nešto drugo me više plaši: ideja koju smo nazvali „originalnom“, prijedlog da biblioteke rade noću… Jučer sam isto to vidio na blogu jednog studenta. I to napisano prije dvije godine.'],
      ['Elif', 'Onu okumamıştık, değil mi? Yani bu fikir hırsızlığı değil; aynı fikre bağımsız olarak varmışız. Ama artık bildiğimize göre, ona atıfta bulunmamız gerekir. "Benzer bir öneri daha önce … tarafından da dile getirilmiştir" diye yazarız.', 'We hadn\'t read it, right? So this isn\'t theft of ideas; we arrived at the same idea independently. But now that we know, we need to cite it. We\'ll write "A similar proposal has previously been made by …". // Jetzt müssen wir darauf verweisen. // Nismo ga čitali, zar ne? Znači, ovo nije krađa ideja; do iste ideje smo došli nezavisno. Ali sad kad znamo, moramo se pozvati na njega. Napisat ćemo „Sličan prijedlog ranije je iznio i …“.'],
      ['Kerem', 'Mantıklı. Hatta bu bizim işimizi güçlendirir: Bizden önce de birinin bu ihtiyacı fark ettiğini gösterir.', 'Makes sense. In fact it strengthens our work: it shows someone noticed this need before us too. // Das stärkt sogar unsere Arbeit. // Logično. Štaviše, to jača naš rad: pokazuje da je i prije nas neko primijetio tu potrebu.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Why does Elif doubt the Einstein quotation? // Warum zweifelt Elif? // Zašto Elif sumnja?', ['she could not find it in his books or letters // nicht in Büchern/Briefen gefunden // nije ga našla u knjigama ni pismima', 'she doesn\'t like Einstein // mag Einstein nicht // ne voli Einsteina', 'it is too long // zu lang // predug je'], 0),
      C('dialogue_comprehension', 'What do they decide about the blog? // Was beschließen sie zum Blog? // Šta odlučuju o blogu?', ['to cite it, because they now know about it // zitieren // da ga citiraju jer sada znaju za njega', 'to delete their idea // Idee löschen // da izbrišu ideju', 'to ignore it // ignorieren // da ga ignorišu'], 0),
      C('speaker_intention', '"Paylaşılması doğru olduğunu göstermez ki." – Elif is… // Elif … // Elif…', ['pointing out that popularity is not evidence // Popularität ist kein Beweis // ukazuje da popularnost nije dokaz', 'agreeing with Kerem // stimmt zu // slaže se', 'asking a question // fragt // postavlja pitanje'], 0),
      I('complete_sentence', 'Complete the attribution: Benzer bir öneri daha önce bir öğrenci blogunda da dile … // Vervollständige. // Dovrši.', 'getirilmiştir|getirilmişti'),
      R('roleplay', 'A friend shares a dramatic quotation by a famous person on social media. Politely question the source, suggest how to check it and explain why it matters. // Hinterfrage höflich ein Zitat. // Učtivo preispitaj citat.', [
        ['Arkadaş', 'Bak, Shakespeare ne güzel söylemiş! Hemen paylaştım.', 'Look how beautifully Shakespeare put it! I shared it straight away. // Schau, wie schön Shakespeare das sagt! // Vidi kako je to lijepo rekao Shakespeare! Odmah sam podijelio.'],
        ['Sen', '…', true],
        ['Arkadaş', 'Ne fark eder ki? Söz güzel ya!', 'What difference does it make? The saying is nice! // Was macht das schon? // Kakve to veze ima? Izreka je lijepa!'],
        ['Sen', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Grammar: direct vs. indirect quotation – shifting persons, time words, questions and commands. // Grammatik: direktes und indirektes Zitat. // Gramatika: direktni i indirektni govor.',
    v: [
      ph('doğrudan aktarım', 'direct speech|direct quotation // die direkte Rede // direktni govor'),
      ph('dolaylı aktarım', 'indirect speech|reported speech // die indirekte Rede // indirektni govor'),
      vb('tahrif etmek', 'tahrif ediyorum', 'to distort|to falsify // verfälschen // iskriviti|falsificirati', { reg: 'formal' }),
    ],
    s: [
      s('Röportajlarda doğrudan aktarım, konuşanın sesini okura taşır.', 'In interviews, direct quotation carries the speaker\'s voice to the reader. // Direkte Rede trägt die Stimme. // U intervjuima direktni govor prenosi govornikov glas čitaocu.', 'doğrudan aktarım'),
      s('Haberlerde çoğunlukla dolaylı aktarım kullanılır.', 'Indirect speech is mostly used in news reports. // In Nachrichten meist indirekte Rede. // U vijestima se uglavnom koristi indirektni govor.', 'dolaylı aktarım'),
      s('Belgenin tarihi sonradan tahrif edilmiş.', 'The date of the document was falsified afterwards. // Das Datum wurde verfälscht. // Datum dokumenta naknadno je falsificiran.', 'tahrif edilmiş'),
    ],
    g: gn('tr-g-reporting-verbs', 'Direct: quotation marks + diye / dedi: Müdür, "Yarın toplantı yok," dedi. Indirect statement: -DIğInI / -(y)AcAğInI + söyledi/belirtti: Müdür, ertesi gün toplantı olmadığını söyledi. Shift persons (ben → o, bizim → onların) and deictics (yarın → ertesi gün, dün → önceki gün, burada → orada, şimdi → o sırada). Yes/no question: -Ip -mAdIğInI sordu (gelip gelmeyeceğimi sordu). Wh-question: ne zaman / nerede + -DIğInI/-AcAğInI sordu. Command/request: -mAsInI istedi / söyledi (geç kalmamamızı söyledi). Informal shortcuts: … diyor (Yarın gelmiyorum diyor), -mIş (Yarın gelmiyormuş). Don\'t mix: *"yarın toplantı olmadığını" dedi is wrong. // Direkt: Anführungszeichen + diye/dedi. Indirekte Aussage: -DIğInI/-(y)AcAğInI + söyledi. Person und Deixis verschieben (yarın → ertesi gün). Ja/Nein-Frage: -Ip -mAdIğInI sordu. W-Frage: ne zaman … -DIğInI sordu. Aufforderung: -mAsInI istedi. Umgangssprachlich: … diyor, -mIş. Nicht mischen. // Direktno: navodnici + diye/dedi. Indirektna izjava: -DIğInI/-(y)AcAğInI + söyledi. Pomjeriti lice i deiksu (yarın → ertesi gün). Da/ne pitanje: -Ip -mAdIğInI sordu. Upitna riječ: ne zaman … -DIğInI sordu. Zahtjev: -mAsInI istedi. Kolokvijalno: … diyor, -mIş. Ne miješati.', [
      ['Kerem, "Ben bu sözü bir sitede gördüm," dedi. → Kerem, o sözü bir sitede gördüğünü söyledi.', 'Kerem said, "I saw this quote on a website." → Kerem said he had seen that quote on a website. // Kerem sagte, er habe … gesehen. // Kerem je rekao: „Vidio sam ovu izreku na jednom sajtu.“ → Kerem je rekao da je tu izreku vidio na jednom sajtu.'],
      ['Elif, Kerem\'e kaynağı kontrol edip etmediğini sordu.', 'Elif asked Kerem whether he had checked the source. // Elif fragte, ob er die Quelle geprüft habe. // Elif je pitala Kerema je li provjerio izvor.'],
    ]),
    x: [
      I('sentence_transformation', 'Make it indirect: Hoca: "Ödevlerinizi yarın getirin." → Hoca, ödevlerimizi ertesi gün … // Indirekt. // Indirektno.', 'getirmemizi istedi|getirmemizi söyledi'),
      I('sentence_transformation', 'Make it indirect: Elif: "Sen kaynağı kontrol ettin mi?" → Elif, Kerem\'e kaynağı … // Indirekt. // Indirektno.', 'kontrol edip etmediğini sordu'),
      Z('fill_blank', 'Bakan, "Yarın açıklama yapacağım," dedi. → Bakan, ertesi gün açıklama ___ söyledi.', ['yapacağını :: yapacağını,yaptığını,yapmasını']),
      M('word_matching', [['yarın', 'ertesi gün'], ['dün', 'önceki gün'], ['burada', 'orada'], ['şimdi', 'o sırada']]),
      C('mc_comprehension', 'Which sentence wrongly mixes direct and indirect speech? // Welcher Satz mischt falsch? // Koja rečenica pogrešno miješa?', ['Müdür, "yarın toplantı olmadığını" dedi.', 'Müdür, "Yarın toplantı yok," dedi.', 'Müdür, ertesi gün toplantı olmadığını söyledi.'], 0),
    ],
  },
  8: {
    i: 'Culture: plagiarism and academic ethics in Turkish universities – similarity reports, ethics committees, and why "everyone shares it" is not a source. // Kultur: Plagiat und akademische Ethik. // Kultura: plagijat i akademska etika.',
    v: [
      ph('akademik dürüstlük', 'academic integrity // die akademische Redlichkeit // akademsko poštenje'),
      ph('etik kurul', 'ethics committee // die Ethikkommission // etička komisija'),
      ph('telif hakkı', 'copyright // das Urheberrecht // autorsko pravo'),
      ph('benzerlik oranı', 'similarity score|similarity rate // der Ähnlichkeitswert // stopa podudarnosti'),
      n('özgünlük', 'originality // die Originalität // originalnost'),
    ],
    s: [
      s('Üniversitenin ilk haftasında akademik dürüstlük üzerine bir seminer var.', 'In the first week of university there is a seminar on academic integrity. // Ein Seminar über akademische Redlichkeit. // U prvoj sedmici fakulteta postoji seminar o akademskom poštenju.', 'akademik dürüstlük'),
      s('İnsanlarla yapılan araştırmalar için genellikle etik kurul onayı gerekir.', 'Research with people usually requires ethics committee approval. // Meist braucht man eine Ethikgenehmigung. // Za istraživanja s ljudima obično je potrebno odobrenje etičke komisije.', 'etik kurul'),
      s('Fotoğrafın telif hakkı fotoğrafçıya aittir.', 'The copyright of the photo belongs to the photographer. // Das Urheberrecht gehört dem Fotografen. // Autorsko pravo na fotografiju pripada fotografu.', 'telif hakkı'),
      s('Yüksek bir benzerlik oranı tek başına intihal anlamına gelmez.', 'A high similarity score does not on its own mean plagiarism. // Ein hoher Wert bedeutet nicht automatisch Plagiat. // Visoka stopa podudarnosti sama po sebi ne znači plagijat.', 'benzerlik oranı'),
      s('Jüri, tezin özgünlüğünü övdü.', 'The jury praised the thesis\'s originality. // Die Jury lobte die Originalität. // Komisija je pohvalila originalnost teze.', 'özgünlüğünü'),
    ],
    c: 'In Türkiye, as in most countries, academic integrity (akademik dürüstlük) is taught explicitly at university. The Council of Higher Education (Yükseköğretim Kurulu, YÖK) and universities have regulations on research and publication ethics, and many universities run theses and articles through similarity-checking software before submission. Students quickly learn the phrase "benzerlik raporu" (similarity report). An important point that teachers stress: a similarity score is not a verdict. Correctly quoted passages, the bibliography and standard phrases also count as "similar"; conversely, a cleverly reworded text can hide plagiarism. Research involving people – surveys, interviews, experiments – usually needs approval from an ethics committee (etik kurul onayı) before data collection, and theses often state this in the methods section. In student slang you may hear "kopyala-yapıştır" (copy-paste) for careless borrowing. A related issue is the culture of quotations: motivational quotes are widely shared on social media in Türkiye, and many are misattributed to famous figures. Academic Turkish has a fixed formula when you only know a source second-hand: "… aktaran …" (e.g. Kaya, 1990, aktaran Demir, 2015). For Bosnian-speaking learners the norms will feel familiar from universities in Bosnia and Herzegovina, which also use similarity checks and ethics approvals. // In der Türkei wird akademische Redlichkeit an der Universität ausdrücklich gelehrt. Der Hochschulrat (YÖK) und die Universitäten haben Regeln zur Forschungs- und Publikationsethik; viele Hochschulen prüfen Abschlussarbeiten mit Ähnlichkeitssoftware („benzerlik raporu“). Wichtig: Der Ähnlichkeitswert ist kein Urteil – korrekte Zitate und das Literaturverzeichnis zählen mit, geschickt umformuliertes Plagiat dagegen nicht. Forschung mit Menschen braucht meist eine Ethikgenehmigung (etik kurul onayı). Studentensprache: „kopyala-yapıştır“. Viele Motivationszitate in sozialen Medien sind falsch zugeschrieben. Sekundärzitat: „… aktaran …“ (Kaya, 1990, aktaran Demir, 2015). Für bosnischsprachige Lernende sind diese Normen vertraut. // U Turskoj se akademsko poštenje na fakultetu eksplicitno uči. Vijeće za visoko obrazovanje (YÖK) i univerziteti imaju propise o etici istraživanja i objavljivanja; mnogi univerziteti provjeravaju radove softverom za podudarnost („benzerlik raporu“). Važno: stopa podudarnosti nije presuda – ispravno citirani dijelovi i literatura se također broje, a vješto preformulisan plagijat se može sakriti. Istraživanja s ljudima obično trebaju odobrenje etičke komisije (etik kurul onayı). Studentski žargon: „kopyala-yapıştır“. Mnogi motivacijski citati na društvenim mrežama pogrešno su pripisani. Citat iz druge ruke: „… aktaran …“ (Kaya, 1990, aktaran Demir, 2015). Bosanskim studentima ove norme bit će poznate.',
    x: [
      C('mc_comprehension', 'Why is a similarity score "not a verdict"? // Warum kein Urteil? // Zašto nije presuda?', ['correct quotations count too, and clever rewording can hide plagiarism // korrekte Zitate zählen mit; Umformulierung kann Plagiat verbergen // ispravni citati se broje, a preformulisanje može sakriti plagijat', 'the software is always wrong // Software irrt immer // softver uvijek griješi', 'only teachers can read it // nur Lehrer können es lesen // samo nastavnici ga mogu čitati'], 0),
      C('specific_information', 'What does "Kaya, 1990, aktaran Demir, 2015" mean? // Was bedeutet …? // Šta znači …?', ['you read Kaya only through Demir\'s text // Kaya nur über Demir gelesen // Kayu si čitao samo preko Demira', 'Kaya and Demir wrote together // gemeinsam geschrieben // pisali su zajedno', 'Demir copied Kaya // Demir hat kopiert // Demir je prepisao Kayu'], 0),
      C('true_false', 'Research with interviews usually needs ethics committee approval before data collection. // Interviews brauchen meist eine Ethikgenehmigung. // Intervjui obično trebaju etičko odobrenje.', TF, 0),
      K('word_categorization', [['acceptable // akzeptabel // prihvatljivo', ['tırnak işaretiyle alıntı yapmak', 'kaynak göstererek parafraz yapmak']], ['academic misconduct // Fehlverhalten // akademski prekršaj', ['kopyala-yapıştır', 'veri uydurmak', 'kaynak göstermeden çeviri yapmak']]]),
      W('open_question', 'Is it plagiarism to translate a foreign article into Turkish without citing it? Answer in 70–90 words using at least two reporting verbs. // Ist Übersetzen ohne Quelle Plagiat? // Je li prevođenje bez izvora plagijat?', 70, 90, 'Bence kesinlikle evet. Bir makaleyi başka bir dile çevirmek, onun fikirlerini ve yapısını olduğu gibi kullanmak demektir. Pek çok etik yönerge de çeviri yoluyla yapılan intihalin, doğrudan kopyalama kadar ciddi olduğunu vurgular. Bazıları, yabancı dildeki bir metnin Türk okuruna ulaşmasının bir hizmet olduğunu ileri sürebilir; ancak bu hizmet, ancak yazarın adı ve künyesi belirtildiğinde dürüst olur. Kısacası dil değişse de fikrin sahibi değişmez.', ['clear position // klare Position // jasan stav', 'two reporting verbs // zwei Redeverben // dva glagola', 'counter-argument // Gegenargument // protuargument']),
    ],
  },
  9: {
    i: 'Speaking: summarising a debate neutrally – who argued what, where they agreed, where they differed. // Sprechen: eine Debatte zusammenfassen. // Govor: sažeti debatu.',
    v: [
      vb('sentezlemek', 'sentezliyorum', 'to synthesise // synthetisieren // sintetizirati', { reg: 'formal' }),
      vb('ayrışmak', 'ayrışıyorum', 'to diverge|to part ways // auseinandergehen // razilaziti se'),
      n('uzlaşı', 'consensus|compromise // der Konsens // konsenzus|kompromis'),
    ],
    s: [
      s('Raporun son bölümünde farklı görüşleri sentezlemeye çalıştık.', 'In the last part of the report we tried to synthesise the different views. // Wir versuchten, die Ansichten zu synthetisieren. // U posljednjem dijelu izvještaja pokušali smo sintetizirati različita mišljenja.', 'sentezlemeye'),
      s('Konuşmacılar hedefte birleşiyor ama yöntemde ayrışıyor.', 'The speakers agree on the goal but diverge on the method. // Einig im Ziel, uneinig in der Methode. // Govornici se slažu oko cilja, ali se razilaze oko metode.', 'ayrışıyor'),
      s('Uzun bir tartışmanın ardından bir uzlaşıya varıldı.', 'After a long discussion, a consensus was reached. // Nach langer Diskussion Konsens. // Nakon duge rasprave postignut je konsenzus.', 'uzlaşıya'),
    ],
    x: [
      P('presentation', { q: 'Summarise this (fictional) debate in about 90 seconds, neutrally: A says a four-day school week would reduce stress; B says working parents would have childcare problems; C says it could work if the fifth day were used for clubs and sport. Say where they agree and where they diverge. // Fasse die Debatte neutral zusammen. // Neutralno sažmi debatu.', m: 'Kurgusal tartışmada dört günlük okul haftası ele alındı. Birinci konuşmacı, bu modelin öğrencilerin stresini azaltacağını ileri sürdü. İkinci konuşmacı ise çalışan aileler açısından ciddi bir bakım sorunu doğacağının altını çizdi. Üçüncü konuşmacı iki görüşü sentezlemeye çalışarak, beşinci günün kulüp ve spor etkinlikleriyle değerlendirilmesi hâlinde modelin işe yarayabileceğini savundu. Özetle konuşmacılar, öğrencilerin yükünün azaltılması gerektiği konusunda hemfikir; ancak bunun nasıl yapılacağı konusunda ayrışıyorlar. Tam bir uzlaşıya varılamadı.', e: ['ileri sürdü', 'altını çizdi', 'savundu', 'hemfikir', 'ayrışıyor'] }),
      C('appropriate_response', 'Which sentence keeps the summary neutral? // Welcher Satz bleibt neutral? // Koja rečenica ostaje neutralna?', ['İkinci konuşmacı, ailelerin bakım sorunu yaşayacağını belirtti.', 'İkinci konuşmacı, saçma bir şekilde ailelerin sorun yaşayacağını iddia etti.', 'İkinci konuşmacı haklıydı, çünkü aileler sorun yaşayacak.'], 0),
      O('sentence_ordering', 'Order a debate summary. // Ordne die Zusammenfassung. // Poredaj sažetak.', 'Tartışmanın konusu dört günlük okul haftasıydı. || İlk konuşmacı modelin stresi azaltacağını savundu. || Buna karşılık ikinci konuşmacı ailelerin yaşayacağı zorluklara dikkat çekti. || Üçüncü konuşmacı ise bir ara çözüm önerdi. || Sonuç olarak hedefte birleşen konuşmacılar yöntemde ayrıştı.'),
      R('guided_conversation', 'Your manager missed a meeting and asks you what was discussed. Summarise two opposing positions neutrally and the outcome. // Fasse ein Meeting für die Chefin zusammen. // Sažmi sastanak za šeficu.', [
        ['Yönetici', 'Toplantıya katılamadım. Ofise dönüş konusunda kim ne dedi?', 'I couldn\'t attend the meeting. Who said what about returning to the office? // Wer hat was gesagt? // Nisam mogla prisustvovati sastanku. Ko je šta rekao o povratku u kancelariju?'],
        ['Sen', '…', true],
        ['Yönetici', 'Peki bir karara varıldı mı?', 'And was a decision reached? // Gab es eine Entscheidung? // A je li donesena odluka?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  10: {
    i: 'Chapter review: reporting verbs, stance, direct and indirect quotation, academic ethics. // Kapitelwiederholung. // Ponavljanje poglavlja.',
    v: [],
    s: [
      s('Kaynağını bilmediğin bir sözü kimseye mal etme.', 'Don\'t attribute a saying to anyone if you don\'t know its source. // Schreib niemandem ein Zitat zu, dessen Quelle du nicht kennst. // Ne pripisuj nikome izreku čiji izvor ne znaš.', 'mal etme'),
    ],
    x: [
      Z('multiple_blanks', 'Aydın, forumların sessiz öğrencilere ses verdiğini ___ sürmüştür. · Hoca, ödevi cumaya kadar teslim ___ istedi. · Elif, kaynağı kontrol edip ___ sordu.', ['ileri :: ileri,öne,geri', 'etmemizi :: etmemizi,ettiğimizi,edeceğimizi', 'etmediğini :: etmediğini,etmesini,etmeyeceğini']),
      C('scenario_decision', 'Which is the most academic? // Am akademischsten? // Najakademskije?', ['Bu bulgunun genellenemeyeceği belirtilmektedir.', 'Bu bulgu genellenemez diyorlar.', 'Bunu genellemek olmaz ya.'], 0),
      M('word_matching', [['atıfta bulunmak', 'to cite // verweisen // pozvati se'], ['uydurmak', 'to fabricate // erfinden // izmisliti'], ['uzlaşı', 'consensus // Konsens // konsenzus'], ['tahrif etmek', 'to distort // verfälschen // iskriviti'], ['özgünlük', 'originality // Originalität // originalnost']]),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Kaynağını bilmediğin bir sözü kimseye mal etme.|Kaynağını bilmediğin bir sözü kimseye mal etme', { a: 'Kaynağını bilmediğin bir sözü kimseye mal etme.' }),
      C('listen_select', 'Which stance does the speaker take toward the claim? // Welche Haltung? // Koji stav?', ['distance – she only reports it as a claim // Distanz // distanca', 'full agreement // volle Zustimmung // potpuno slaganje', 'no stance at all // keine // nikakav'], 0, { a: 'Şirket, yeni ürünün enerji tüketimini yarıya indirdiğini iddia ediyor; ancak bağımsız bir ölçüm henüz yapılmadı.' }),
      W('essay', 'Write a short news-style report (150–180 words) of a FICTIONAL town-hall meeting about a new cycle lane. Report at least four speakers using different reporting verbs (neutral, supportive, distancing, critical) and at least one direct quotation. State at the top that the event is fictional. // Bericht über eine fiktive Bürgerversammlung. // Izvještaj o izmišljenom sastanku građana.', 150, 180, '(Bu haber kurgusaldır.)\n\nBisiklet yolu projesi mahalle toplantısında tartışıldı\n\nDün akşam mahalle evinde düzenlenen toplantıda, ana caddeye yapılması planlanan bisiklet yolu ele alındı. Belediye adına konuşan proje sorumlusu Ayşe Tan, yolun yaklaşık iki kilometre uzunluğunda olacağını ve çalışmaların ilkbaharda başlayacağını belirtti. Tan, "Amacımız hem güvenliği artırmak hem de trafiği rahatlatmak," dedi.\n\nBisiklet derneği temsilcisi Murat Er, benzer projelerin başka şehirlerde kazaları azalttığının altını çizdi. Caddede dükkânı bulunan esnaf ise farklı düşünüyor: Esnaf adına söz alan Hasan Kurt, park yerlerinin kaldırılmasının müşteri kaybına yol açacağını ileri sürdü ve projenin yeniden değerlendirilmesini istedi. Toplantıya katılan bir veli de çocukların okul yolunda güvenliğinin öncelikli olması gerektiğini vurguladı.\n\nToplantının sonunda tam bir uzlaşı sağlanamadı; ancak belediye, esnafın önerilerinin bir sonraki toplantıda yeniden ele alınacağını açıkladı.', ['four speakers // vier Sprecher // četiri govornika', 'varied reporting verbs // verschiedene Redeverben // različiti glagoli', 'direct quotation // direktes Zitat // direktni citat', 'neutral tone // neutraler Ton // neutralan ton'], { rubric: ['task', 'coherence', 'grammar', 'formality'] }),
    ],
  },
};
module.exports = fin(ch);
