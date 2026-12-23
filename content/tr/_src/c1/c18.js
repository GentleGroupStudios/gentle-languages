const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { fin } = require('./_x');

// C1 c18 — İleri Düzey Karşıtlık (concessive-advanced). Op-ed, panel, dialogues and statements are fictional.
const ch = {
  1: {
    i: 'Concessive connectors and conceding vocabulary: despite, this being so, even if (literary), a share of truth, up to a point, to agree with, to accept, to overlook. // Konzessive Konnektoren. // Dopusni veznici.',
    r: 'her-ne-kadar bununla-birlikte gerci ne-var-ki buna-karsin',
    v: [
      v('karşın', 'preposition', 'despite|in spite of (with dative/-mAsInA) // trotz // uprkos', { n: 'Bütün çabalarına karşın … = rağmen, more formal. // = rağmen, formeller. // = rağmen, formalnije.' }),
      ph('hâl böyleyken', 'this being so|and yet // und trotzdem|obwohl dem so ist // a ipak|uprkos tome', { reg: 'formal' }),
      v('velev ki', 'conjunction', 'even if|supposing that (archaic) // selbst wenn|gesetzt den Fall // pa makar|čak i da', { reg: 'formal', n: 'Literary/old-fashioned; recognise rather than use. // Veraltet. // Zastarjelo, prepoznati.' }),
      ph('haklılık payı', 'a share of truth|a degree of justification // ein Körnchen Wahrheit // dio istine|određena opravdanost'),
      ph('bir noktaya kadar', 'up to a point // bis zu einem gewissen Punkt // do određene tačke'),
      ph('hak vermek', 'to concede that someone is right // jemandem recht geben // dati nekome za pravo'),
      vb('kabullenmek', 'kabulleniyorum', 'to come to accept|to resign oneself to // sich abfinden|akzeptieren // prihvatiti|pomiriti se'),
      ph('göz ardı etmek', 'to overlook|to disregard // übersehen|außer Acht lassen // zanemariti|previdjeti'),
    ],
    s: [
      s('Bütün uyarılara karşın yola çıktılar.', 'Despite all the warnings they set off. // Trotz aller Warnungen. // Uprkos svim upozorenjima, krenuli su na put.', 'karşın'),
      s('Sorunu herkes biliyor; hâl böyleyken kimse bir adım atmıyor.', 'Everyone knows about the problem; and yet nobody takes a step. // Und trotzdem tut niemand etwas. // Svi znaju za problem; a ipak niko ne pravi korak.', 'hâl böyleyken'),
      s('Velev ki bütçe artırılsın, süre yine de yetmez.', 'Even supposing the budget were increased, the time still wouldn\'t be enough. // Selbst wenn … // Pa makar se budžet i povećao, vremena opet ne bi bilo dovoljno.', 'Velev ki'),
      s('Eleştirilerinde bir haklılık payı olduğunu kabul etmeliyiz.', 'We must admit there is a share of truth in his criticism. // Ein Körnchen Wahrheit. // Moramo priznati da u njegovim kritikama ima dio istine.', 'haklılık payı'),
      s('Bir noktaya kadar size katılıyorum, ama sonuca katılmıyorum.', 'I agree with you up to a point, but I don\'t agree with the conclusion. // Bis zu einem gewissen Punkt. // Do određene tačke se slažem s vama, ali se ne slažem sa zaključkom.', 'Bir noktaya kadar'),
      s('Bu konuda sana hak veriyorum; ben de aynı hatayı yaptım.', 'I grant you\'re right on this; I made the same mistake. // Da gebe ich dir recht. // U ovome ti dajem za pravo; i ja sam napravio istu grešku.', 'hak veriyorum'),
      s('Yenilgiyi kabullenmek zaman aldı.', 'It took time to come to terms with the defeat. // Es dauerte, die Niederlage zu akzeptieren. // Trebalo je vremena da se prihvati poraz.', 'kabullenmek'),
      s('Bu verileri göz ardı ederek doğru bir karar veremeyiz.', 'We can\'t make the right decision by disregarding this data. // Wenn wir die Daten übersehen … // Ne možemo donijeti ispravnu odluku zanemarujući ove podatke.', 'göz ardı ederek'),
    ],
    x: [
      M('word_matching', [['hak vermek', 'to concede someone is right // recht geben // dati za pravo'], ['göz ardı etmek', 'to overlook // übersehen // zanemariti'], ['bir noktaya kadar', 'up to a point // bis zu einem Punkt // do određene tačke'], ['kabullenmek', 'to come to accept // sich abfinden // pomiriti se'], ['haklılık payı', 'a share of truth // ein Körnchen Wahrheit // dio istine']]),
      C('vocabulary_in_context', 'Uzmanlar defalarca uyardı; ___ hiçbir önlem alınmadı.', ['hâl böyleyken', 'kaldı ki', 'üstelik'], 0),
      Z('fill_blank', 'Bütün çabalarımıza ___ sonuç değişmedi. · Riskleri göz ___ etmemeliyiz.', ['karşın :: karşın,göre,kadar', 'ardı :: ardı,önü,dışı']),
      C('synonym_selection', 'Closest meaning to "karşın"? // Nächste Bedeutung? // Najbliže značenje?', ['rağmen', 'için', 'gibi'], 0),
      I('vocabulary_recall', 'Turkish phrase for "up to a point"? // „bis zu einem gewissen Punkt“? // „do određene tačke“?', 'bir noktaya kadar|bir yere kadar'),
    ],
  },
  2: {
    i: 'Reading: a balanced (fictional) op-ed on the four-day working week – how a columnist concedes and counters. // Lesen: ein ausgewogener (fiktiver) Kommentar zur Vier-Tage-Woche. // Čitanje: uravnotežen (izmišljen) komentar o četverodnevnoj radnoj sedmici.',
    v: [
      adj('tek yanlı', 'one-sided // einseitig // jednostran'),
      ph('pilot uygulama', 'pilot scheme|trial run // das Pilotprojekt // pilot-projekat'),
      ph('aşırı genelleme', 'overgeneralisation // die Übergeneralisierung // pretjerana generalizacija'),
      n('sağduyu', 'common sense|good judgement // der gesunde Menschenverstand // zdrav razum'),
    ],
    s: [
      s('Haberin tek yanlı olduğu, karşı tarafın görüşüne hiç yer verilmemesinden belli.', 'That the report is one-sided is clear from the fact that the other side\'s view isn\'t given any space. // Einseitig. // Da je vijest jednostrana vidi se po tome što stav druge strane uopće nije predstavljen.', 'tek yanlı'),
      s('Belediye, yeni sistemi önce iki mahallede pilot uygulama olarak deneyecek.', 'The municipality will first test the new system in two neighbourhoods as a pilot scheme. // Als Pilotprojekt. // Općina će novi sistem najprije isprobati u dvije mahale kao pilot-projekat.', 'pilot uygulama'),
      s('"Gençler hiç kitap okumuyor" demek aşırı bir genellemedir.', 'Saying "young people never read books" is an overgeneralisation. // Eine Übergeneralisierung. // Reći „mladi uopće ne čitaju knjige“ je pretjerana generalizacija.', 'aşırı bir genellemedir'),
      s('Bu tartışmada sağduyunun sesine kulak vermeliyiz.', 'In this debate we should listen to the voice of common sense. // Auf den gesunden Menschenverstand hören. // U ovoj raspravi trebamo poslušati glas zdravog razuma.', 'sağduyunun'),
    ],
    rd: rd('Dört Gün Çalışmak: Ütopya mı, Gerçekçi Bir Hedef mi?', 'essay',
      '(Bu kurgusal bir köşe yazısıdır; yazar ve sözü edilen şirket gerçek değildir. Metinde rakam verilmemiştir.)\n\nSon yıllarda dört günlük çalışma haftası, kahve molalarının da gazete sütunlarının da gözde konusu oldu. Bazı ülkelerde ve şirketlerde pilot uygulamalar yapıldığını, katılımcıların önemli bir kısmının memnuniyetini dile getirdiğini okuyoruz. Ben de itiraf edeyim: Cuma sabahını işe gitmeden, ağır ağır kahvemi içerek geçirme fikri bana da cazip geliyor.\n\nHer ne kadar fikir cazip olsa da, tartışmanın çoğu zaman tek yanlı yürütüldüğünü düşünüyorum. Savunucular, daha dinlenmiş çalışanların daha verimli olacağını söylüyor. Bunda bir haklılık payı olduğunu kabul etmek gerekir; tükenmişliğin hem bireye hem de işverene maliyeti göz ardı edilemez. Ne var ki "herkes dört gün çalışabilir" demek aşırı bir genellemedir. Bir yazılım ekibi için mümkün olan, bir hastanenin acil servisi, bir fırın ya da bir belediye otobüsü için aynı kolaylıkla geçerli değildir.\n\nKarşı çıkanlar ise maliyetlerin artacağını, müşteri hizmetlerinin aksayacağını öne sürüyor. Bu kaygılar da yersiz değil. Gelgelelim, mevcut düzenin kusursuz olduğunu varsaymak da bir o kadar gerçekdışı. Haftanın beş günü masa başında olup verimli çalıştığı saat sayısı sınırlı kalan kaç kişi tanıyoruz?\n\nKanımca doğru soru "dört gün mü, beş gün mü?" değil, "hangi işte, hangi koşulda, hangi esneklikle?" sorusudur. Kurgusal örneğimizdeki Mavi Liman Lojistik, dört günlük haftayı tüm şirkete dayatmak yerine önce tek bir departmanda denedi. Sonuçlar karışık çıktı: Bazı ekipler memnun kaldı, bazıları ise işi dört güne sığdırmanın stresini yaşadı. Bununla birlikte şirket, deneyden vazgeçmek yerine modeli ekip bazında uyarlamayı seçti.\n\nKısacası, dört günlük çalışma haftası ne her derde deva bir mucize ne de hayalperestlerin ütopyasıdır. Sağduyulu bir yaklaşım, hem çalışanın ihtiyaçlarını hem de işin doğasını hesaba katmayı gerektiriyor. Kaldı ki çalışma saatlerinin tarih boyunca defalarca değiştiğini unutmamak gerekir; bugün "olmaz" dediğimiz şey, yarının olağanı olabilir.',
      null,
      [
        q('main_idea', 'Yazarın temel görüşü nedir?', ['Dört günlük hafta her iş için değil; koşullara göre esnek bir yaklaşım gerekir.', 'Dört günlük hafta hemen her yerde zorunlu olmalı.', 'Dört günlük hafta tamamen gerçekdışı bir fikirdir.'], 0),
        q('mc_comprehension', 'Yazar, savunucuların hangi iddiasında "haklılık payı" görüyor?', ['Dinlenmiş çalışanların daha verimli olacağı iddiasında', 'Maliyetlerin artacağı iddiasında', 'Müşteri hizmetlerinin aksayacağı iddiasında'], 0),
        q('specific_information', 'Mavi Liman Lojistik dört günlük haftayı nasıl denedi?', ['Önce tek bir departmanda', 'Bütün şirkette aynı anda', 'Sadece yöneticilerle'], 0),
        q('contextual_vocabulary', '"Gelgelelim" kelimesi metinde hangi işlevi görüyor?', ['Karşıtlık bildiriyor (ancak, ne var ki).', 'Bir örnek veriyor.', 'Zaman sırası bildiriyor.'], 0),
        q('true_false', 'Yazar, mevcut beş günlük düzenin kusursuz olduğunu düşünüyor.', ['Doğru', 'Yanlış'], 1),
        q('mc_comprehension', 'Son paragraftaki "kaldı ki" ile başlayan cümle neyi destekliyor?', ['Bugünkü düzenin de değişebileceği fikrini', 'Fikrin imkânsız olduğunu', 'Şirketin deneyden vazgeçtiğini'], 0),
      ],
      [['gözde', 'favourite, popular // beliebt // omiljen'], ['dile getirmek', 'to express // äußern // izraziti'], ['yersiz', 'unfounded, misplaced // unbegründet // neosnovan'], ['dayatmak', 'to impose // aufzwingen // nametnuti'], ['her derde deva', 'cure-all // Allheilmittel // lijek za sve'], ['hayalperest', 'daydreamer // Träumer // sanjar'], ['olağan', 'ordinary, normal // gewöhnlich // uobičajen']]),
    x: [
      K('word_categorization', [['conceding // einräumen // priznavanje', ['Bunda bir haklılık payı olduğunu kabul etmek gerekir', 'Bu kaygılar da yersiz değil', 'Ben de itiraf edeyim']], ['countering // widersprechen // osporavanje', ['Ne var ki', 'Gelgelelim', 'Her ne kadar fikir cazip olsa da']]]),
      C('long_reading', 'Why does the author mention an emergency room, a bakery and a city bus? // Warum Notaufnahme, Bäckerei, Bus? // Zašto hitna, pekara i autobus?', ['to show that the model can\'t be applied equally to all jobs // nicht für alle Berufe gleich // da pokaže da model nije jednako primjenjiv na sve poslove', 'to praise these workers // diese Berufe loben // da pohvali te radnike', 'to give statistics // Statistiken // da da statistiku'], 0),
      M('definition_matching', [['tek yanlı', 'yalnızca bir tarafı gösteren'], ['her derde deva', 'her sorunu çözdüğü sanılan'], ['dayatmak', 'birine bir şeyi zorla kabul ettirmek'], ['yersiz', 'gereksiz, dayanaksız']]),
      W('summarization', 'Summarise the op-ed in 50–70 words in Turkish, keeping its balanced tone. // Fasse zusammen. // Sažmi.', 50, 70, 'Yazar, dört günlük çalışma haftası tartışmasının çoğu zaman tek yanlı yürütüldüğünü savunuyor. Dinlenmiş çalışanların daha verimli olabileceğini kabul etmekle birlikte, modelin her iş koluna aynı biçimde uygulanamayacağını vurguluyor. Karşı çıkanların kaygılarını da yersiz bulmuyor. Ona göre asıl mesele, hangi işte ve hangi koşullarda esnekliğin mümkün olduğunu sorgulamaktır.', ['main claim // Hauptthese // glavna teza', 'both sides // beide Seiten // obje strane', 'neutral tone // neutraler Ton // neutralan ton'], { rubric: ['task', 'coherence', 'vocabulary'] }),
    ],
  },
  3: {
    i: 'Grammar: her ne kadar … -sA dA, -mAklA birlikte, -mAsInA karşın, -sA bile, ne kadar … -sA dA. // Grammatik: formelle Konzessivsätze. // Gramatika: formalne dopusne rečenice.',
    v: [
      vb('yadsımak', 'yadsıyorum', 'to deny|to reject (formal) // leugnen|bestreiten // poricati|negirati', { reg: 'formal' }),
      ph('inkâr etmek', 'to deny // leugnen // poreći'),
      v('gelgelelim', 'conjunction', 'however|but then (written, narrative) // jedoch|allerdings // međutim|ali eto'),
    ],
    s: [
      s('Bilimsel verileri yadsımak, sorunu ortadan kaldırmaz.', 'Denying scientific data doesn\'t make the problem disappear. // Leugnen beseitigt das Problem nicht. // Negiranje naučnih podataka ne uklanja problem.', 'yadsımak'),
      s('Hatasını inkâr etmek yerine özür diledi.', 'Instead of denying his mistake, he apologised. // Statt zu leugnen … // Umjesto da porekne grešku, izvinio se.', 'inkâr etmek'),
      s('Plan kâğıt üzerinde mükemmeldi; gelgelelim uygulamada işler değişti.', 'The plan was perfect on paper; however, things changed in practice. // Jedoch in der Praxis … // Plan je na papiru bio savršen; međutim, u praksi su se stvari promijenile.', 'gelgelelim'),
    ],
    g: gn('tr-g-concessive-advanced', 'her ne kadar + -sA dA (although, formal): Her ne kadar yorgun olsa da devam etti. V-mAklA birlikte (although, written): Kapsamlı olmakla birlikte eksikleri var. V-mAsInA karşın/rağmen (despite): Yağmur yağmasına karşın maç oynandı. -sA bile (even if): Kazansak bile yetmez. ne kadar … -sA dA (however much): Ne kadar çalışsa da yetişemedi. -DIğI hâlde (even though, often reproach): Söz verdiği hâlde gelmedi. Don\'t add ama after these – the suffix already carries the contrast. // her ne kadar … -sA dA (obwohl, formell), -mAklA birlikte (obgleich), -mAsInA karşın (trotz), -sA bile (selbst wenn), ne kadar … -sA dA (so sehr … auch), -DIğI hâlde (obwohl – Vorwurf). Kein zusätzliches ama! // her ne kadar … -sA dA (iako, formalno), -mAklA birlikte (premda), -mAsInA karşın (uprkos), -sA bile (čak i ako), ne kadar … -sA dA (koliko god), -DIğI hâlde (iako – prijekor). Bez dodatnog ama!', [
      ['Her ne kadar sonuçlar umut verici olsa da örneklem küçüktü.', 'Although the results were promising, the sample was small. // Obwohl vielversprechend … // Iako su rezultati bili obećavajući, uzorak je bio mali.'],
      ['Ne kadar anlatsam da beni dinlemedi.', 'However much I explained, he didn\'t listen to me. // So sehr ich auch erklärte … // Koliko god da sam objašnjavao, nije me slušao.'],
    ]),
    x: [
      I('sentence_transformation', 'Rewrite with "her ne kadar … -sA dA": Bina eski, ama sağlam. → Her ne kadar … // Mit her ne kadar. // S her ne kadar.', 'bina eski olsa da sağlam|Her ne kadar bina eski olsa da sağlam.'),
      I('sentence_transformation', 'Rewrite with -mAsInA karşın: Çok çalıştı, ama sınavı geçemedi. → Çok … // Mit -mAsInA karşın. // S -mAsInA karşın.', 'çalışmasına karşın sınavı geçemedi|Çok çalışmasına karşın sınavı geçemedi.'),
      Z('multiple_blanks', 'Ne kadar acele ___ da treni kaçırdık. · Teklif cazip ___ birlikte riskli. · Para olsa ___ o evi almam.', ['etsek :: etsek,ettik,edelim', 'olmakla :: olmakla,olunca,olarak', 'bile :: bile,ki,mi']),
      C('correct_sentence_selection', 'Which sentence is correct? // Welcher Satz ist korrekt? // Koja je rečenica ispravna?', ['Her ne kadar zengin olsa da mutlu değil.', 'Her ne kadar zengin, ama mutlu değil.', 'Her ne kadar zengin olmakla da mutlu değil.'], 0),
      C('tense_selection', 'Söz ___ hâlde gelmedi. (reproach) // (Vorwurf) // (prijekor)', ['verdiği', 'verse', 'vermekle'], 0),
    ],
  },
  4: {
    i: 'Listening: a (fictional) panel disagreement on banning phones in schools – identify concessions, counter-arguments and interruptions. // Hören: eine fiktive Paneldiskussion über Handyverbote an Schulen. // Slušanje: izmišljena panel-rasprava o zabrani mobitela u školama.',
    v: [
      ph('söz kesmek', 'to interrupt (someone speaking) // ins Wort fallen // prekinuti (nekoga u govoru)'),
      n('itiraz', 'objection // der Einwand // prigovor'),
      n('dayanak', 'basis|grounds|support (for a claim) // die Grundlage // osnova|uporište'),
    ],
    s: [
      s('Sözünüzü kesmek istemem, ama bir düzeltme yapmam gerekiyor.', 'I don\'t want to interrupt you, but I need to make a correction. // Ich will Sie nicht unterbrechen … // Ne želim vas prekidati, ali moram nešto ispraviti.', 'Sözünüzü kesmek'),
      s('Toplantıda kararımıza kimse itiraz etmedi.', 'Nobody objected to our decision at the meeting. // Niemand erhob Einwand. // Na sastanku niko nije uložio prigovor na našu odluku.', 'itiraz'),
      s('Bu iddianın bilimsel bir dayanağı yok.', 'This claim has no scientific basis. // Keine wissenschaftliche Grundlage. // Ova tvrdnja nema naučnu osnovu.', 'dayanağı'),
    ],
    x: [
      C('extended_listening', 'What is the moderator\'s final summary? // Zusammenfassung der Moderatorin? // Završni sažetak moderatorke?', ['both agree on the problem but disagree on a full ban // einig über das Problem, uneinig über ein Verbot // slažu se oko problema, ne oko potpune zabrane', 'both support a total ban // beide für Verbot // oboje podržavaju potpunu zabranu', 'both see no problem // kein Problem // ne vide problem'], 0, { a: '(Kurgusal bir panel.) Moderatör: Bugün okullarda cep telefonu yasağını konuşuyoruz. Ayşe Hanım, siz bir öğretmen olarak yasağı savunuyorsunuz. Ayşe (öğretmen): Evet. Her ne kadar telefonun bir öğrenme aracı olabileceğini kabul etsem de, sınıfta dikkat dağınıklığına yol açtığını her gün görüyorum. Kaldı ki teneffüslerde de öğrenciler birbirleriyle konuşmak yerine ekrana bakıyor. Kerem (veli derneği): Bir noktaya kadar size hak veriyorum, Ayşe Hanım. Ne var ki tam bir yasak, sorunu çözmek yerine yer değiştirmesine neden olabilir. Çocuklar telefonu okulda kullanmasa bile— Ayşe: Pardon, sözünüzü kesiyorum ama— Kerem: Bir saniye, lütfen bitireyim. Okulda kullanmasa bile evde aynı alışkanlığı sürdürecek. Bence asıl çözüm, bilinçli kullanım eğitimi. Ayşe: Eğitim önemli, buna itirazım yok. Gelgelelim on iki yaşındaki bir çocuktan bütün gün bildirimlere direnmesini beklemek gerçekçi mi? Moderatör: Görünen o ki ikiniz de sorunun varlığında hemfikirsiniz; ayrıştığınız nokta, çözümün yasak mı yoksa eğitim mi olacağı.' }),
      C('specific_information', 'What does Ayşe concede? // Was räumt Ayşe ein? // Šta Ayşe priznaje?', ['that phones can be a learning tool // Handys können Lernwerkzeug sein // da mobitel može biti alat za učenje', 'that bans never work // Verbote nie wirksam // da zabrane nikad ne djeluju', 'that parents are right // Eltern haben recht // da su roditelji u pravu'], 0, { a: 'Her ne kadar telefonun bir öğrenme aracı olabileceğini kabul etsem de, sınıfta dikkat dağınıklığına yol açtığını her gün görüyorum.' }),
      C('speaker_intention', '"Bir saniye, lütfen bitireyim." – Kerem is… // Kerem … // Kerem…', ['politely resisting an interruption // wehrt eine Unterbrechung höflich ab // učtivo se opire prekidanju', 'ending the discussion // beendet die Diskussion // završava raspravu', 'agreeing with Ayşe // stimmt zu // slaže se s Ayşe'], 0, { a: 'Pardon, sözünüzü kesiyorum ama— Bir saniye, lütfen bitireyim.' }),
      C('listen_select', 'What is Kerem\'s proposed solution? // Keremens Lösung? // Keremovo rješenje?', ['education in conscious use // Erziehung zum bewussten Umgang // edukacija o svjesnoj upotrebi', 'a total ban // Totalverbot // potpuna zabrana', 'no phones at home // keine Handys zu Hause // bez mobitela kod kuće'], 0, { a: 'Bence asıl çözüm, bilinçli kullanım eğitimi.' }),
      I('dictation', 'Write the moderator\'s summary sentence (first part). // Schreib den Satz. // Napiši rečenicu.', 'İkiniz de sorunun varlığında hemfikirsiniz.', { a: 'İkiniz de sorunun varlığında hemfikirsiniz.' }),
    ],
  },
  5: {
    i: 'Writing: a nuanced argument – concede the other side\'s strongest point, then counter it with evidence and qualify your own claim. // Schreiben: ein nuanciertes Argument. // Pisanje: nijansiran argument.',
    v: [
      n('nüans', 'nuance // die Nuance // nijansa'),
      ph('mantıklı gelmek', 'to make sense (to someone) // einleuchten // činiti se logičnim'),
      ph('buna mukabil', 'in return|on the other hand (formal) // dagegen|im Gegenzug // s druge strane|zauzvrat', { reg: 'formal' }),
    ],
    s: [
      s('İki kelime arasındaki nüansı çevirmek kolay değil.', 'Translating the nuance between the two words isn\'t easy. // Die Nuance zu übersetzen ist schwer. // Nije lako prevesti nijansu između te dvije riječi.', 'nüansı'),
      s('Açıklaman bana mantıklı geldi, ama yine de emin değilim.', 'Your explanation makes sense to me, but I\'m still not sure. // Leuchtet mir ein. // Tvoje objašnjenje mi se čini logičnim, ali ipak nisam siguran.', 'mantıklı geldi'),
      s('Maliyet artacak; buna mukabil hizmet kalitesi de yükselecek.', 'Costs will rise; on the other hand, service quality will improve too. // Dagegen steigt die Qualität. // Troškovi će porasti; s druge strane, porast će i kvalitet usluge.', 'buna mukabil'),
    ],
    x: [
      O('sentence_ordering', 'Order the paragraph (concede → counter → qualify). // Ordne den Absatz. // Poredaj pasus.', 'Turizmin bölge ekonomisine katkısı tartışılmaz. || Gerçekten de pek çok aile geçimini bu sektörden sağlıyor. || Ne var ki kontrolsüz büyüme, kıyıları ve su kaynaklarını tehdit ediyor. || Bu nedenle sorun turizmin kendisi değil, nasıl yönetildiğidir.'),
      C('correct_sentence_selection', 'Which sentence concedes BEFORE countering? // Welcher Satz räumt erst ein? // Koja rečenica prvo priznaje?', ['Haklı oldukları noktalar olmakla birlikte, önerileri uygulanabilir değil.', 'Önerileri tamamen saçma.', 'Önerileri uygulanabilir ve haklılar.'], 0),
      I('sentence_transformation', 'Add a qualification: "Sosyal medya gençlere zarar veriyor." → Sosyal medya … gençlere zarar verebiliyor. // Einschränken. // Ograniči tvrdnju.', 'bazı durumlarda|kimi durumlarda|aşırı kullanıldığında|belirli koşullarda'),
      W('argument', 'Write a nuanced argument (130–160 words): "Should museums be free for everyone?" Concede the strongest opposing point, counter it, and qualify your own position. Use at least two of: her ne kadar … -sA dA, -mAklA birlikte, ne var ki, kaldı ki, hâl böyleyken. // Nuanciertes Argument: Freier Museumseintritt? // Nijansiran argument: besplatni muzeji?', 130, 160, 'Müzelerin herkese ücretsiz olması fikri ilk bakışta adil görünüyor. Her ne kadar karşı çıkanlar, bilet gelirlerinin koleksiyonların korunması için gerekli olduğunu haklı olarak hatırlatsa da, bence ücretsiz giriş toplumsal faydası daha yüksek bir yatırımdır.\n\nBilet ücreti, özellikle dar gelirli aileler ve öğrenciler için gerçek bir engel olabiliyor. Kültüre erişim bir ayrıcalık değil, bir hak olarak görülmelidir. Kaldı ki ziyaretçi sayısının artması, kafe, mağaza ve bağış gibi başka gelirleri de artırabilir.\n\nBununla birlikte, ücretsiz girişin her müze için aynı biçimde uygulanması gerçekçi olmayabilir. Kamu desteği yetersizse, örneğin haftanın belirli günlerinde ya da belirli gruplar için ücretsiz giriş daha akılcı bir orta yol olabilir.\n\nKısacası hedef, müzeleri gelir kaynağı olmaktan çıkarmak değil, kapılarını mümkün olduğunca geniş kitlelere açmaktır.', ['concession // Einräumung // priznanje', 'counter-argument // Gegenargument // protuargument', 'qualification // Einschränkung // ograničenje'], { rubric: ['structure', 'coherence', 'grammar', 'task'] }),
    ],
  },
  6: {
    i: 'Dialogue: agreeing in part – two flatmates discuss whether to get a dog; partial agreement, reservations, compromise. // Dialog: teilweise zustimmen. // Dijalog: djelimično slaganje.',
    v: [
      ph('fikir değiştirmek', 'to change one\'s mind // seine Meinung ändern // promijeniti mišljenje'),
      ph('haksızlık etmek', 'to be unfair (to someone) // jemandem Unrecht tun // biti nepravedan prema nekome'),
      ph('hakkını vermek', 'to give someone their due|to do justice to // jemandem Gerechtigkeit widerfahren lassen // odati priznanje|dati nekome za pravo'),
    ],
    s: [
      s('Belgeseli izledikten sonra fikrimi değiştirdim.', 'After watching the documentary I changed my mind. // Ich änderte meine Meinung. // Nakon što sam pogledao dokumentarac, promijenio sam mišljenje.', 'fikrimi değiştirdim'),
      s('Ona haksızlık etme; elinden geleni yaptı.', 'Don\'t be unfair to him; he did his best. // Tu ihm kein Unrecht. // Nemoj biti nepravedan prema njemu; dao je sve od sebe.', 'haksızlık etme'),
      s('Hakkını vermek lazım, sunumu çok iyi hazırlamış.', 'You have to give her her due: she prepared the presentation very well. // Man muss ihr lassen … // Mora joj se priznati, prezentaciju je jako dobro pripremila.', 'Hakkını vermek'),
    ],
    d: dl('Köpek Meselesi // Die Hundefrage // Pitanje psa', 'Fictional: flatmates Zeynep and Amar (from Mostar, studying in Ankara) discuss adopting a dog. // Fiktiv. // Izmišljeno.', [
      ['Zeynep', 'Amar, barınaktaki o köpeği düşünmeden edemiyorum. Sahiplenelim mi?', 'Amar, I can\'t stop thinking about that dog at the shelter. Shall we adopt it? // Sollen wir ihn adoptieren? // Amare, ne mogu prestati misliti o onom psu iz azila. Hoćemo li ga udomiti?'],
      ['Amar', 'Hakkını vermek lazım, çok tatlı bir köpekti. Bir noktaya kadar sana katılıyorum: Ev daha neşeli olur. Ne var ki ikimiz de bütün gün dışarıdayız.', 'You have to give it its due – it was a very sweet dog. I agree with you up to a point: the flat would be more cheerful. However, we\'re both out all day. // Bis zu einem gewissen Punkt … // Mora se priznati, bio je jako sladak pas. Do neke mjere se slažem s tobom: stan bi bio veseliji. Međutim, oboje smo cijeli dan vani.'],
      ['Zeynep', 'Haklısın, ama benim salı ve perşembe derslerim öğleden sonra bitiyor. Kaldı ki köpek gezdirmek bize de iyi gelir, sen de sürekli spor yapamıyorum diye şikâyet ediyorsun!', 'You\'re right, but my Tuesday and Thursday classes end in the afternoon. Besides, walking a dog would do us good too – you keep complaining you can\'t exercise! // Zumal es uns guttun würde … // U pravu si, ali utorkom i četvrtkom mi predavanja završavaju poslijepodne. Uostalom, šetanje psa bi i nama prijalo, a ti se stalno žališ da ne stigneš vježbati!'],
      ['Amar', 'Tamam, orada haksızlık etmeyeyim, haklısın. Yalnız ev sahibimiz ne der? Sözleşmede evcil hayvanla ilgili bir madde vardı galiba.', 'OK, I won\'t be unfair there – you\'re right. But what will our landlord say? I think the contract had a clause about pets. // Was sagt der Vermieter? // Dobro, tu ne bih bio nepravedan, u pravu si. Samo, šta će reći naš stanodavac? Mislim da je u ugovoru bila klauzula o kućnim ljubimcima.'],
      ['Zeynep', 'Doğru, onu göz ardı etmişim. Önce ev sahibine soralım; izin verirse bir hafta sonu geçici olarak alıp deneyelim. Olmazsa da en azından gönüllü olarak barınakta gezdiririz.', 'True, I\'d overlooked that. Let\'s ask the landlord first; if he allows it, let\'s foster it for a weekend as a trial. And if not, we can at least walk dogs at the shelter as volunteers. // Erst den Vermieter fragen … // Tačno, to sam previdjela. Prvo pitajmo stanodavca; ako dozvoli, uzmimo ga privremeno za jedan vikend da probamo. Ako ne, barem ćemo kao volonteri šetati pse u azilu.'],
      ['Amar', 'İşte bu mantıklı geldi. Gerçi ben yine kedi taraftarıyım, ama bu orta yola itirazım yok!', 'Now that makes sense. Admittedly I\'m still on Team Cat, but I have no objection to this compromise! // Zwar bin ich Katzenfan, aber … // E, to mi zvuči logično. Doduše, ja sam i dalje za mačke, ali na ovaj kompromis nemam prigovora!'],
    ]),
    x: [
      C('dialogue_comprehension', 'What is Amar\'s first reservation? // Amars erster Einwand? // Amarova prva rezerva?', ['they are both out all day // beide den ganzen Tag weg // oboje su cijeli dan vani', 'he is allergic // allergisch // alergičan je', 'dogs are expensive // Hunde sind teuer // psi su skupi'], 0),
      C('dialogue_comprehension', 'What compromise do they reach? // Welcher Kompromiss? // Kakav kompromis?', ['ask the landlord, then foster for a weekend; otherwise volunteer // Vermieter fragen, dann Probewochenende // pitati stanodavca, pa probni vikend; inače volontiranje', 'adopt a cat instead // eine Katze // udomiti mačku', 'adopt the dog immediately // sofort adoptieren // odmah udomiti psa'], 0),
      K('word_categorization', [['partial agreement // teilweise Zustimmung // djelimično slaganje', ['Bir noktaya kadar sana katılıyorum', 'Hakkını vermek lazım', 'orada haksızlık etmeyeyim']], ['reservation // Vorbehalt // rezerva', ['Ne var ki ikimiz de bütün gün dışarıdayız', 'Yalnız ev sahibimiz ne der?']]]),
      C('appropriate_response', 'Your friend says: "Bence uzaktan çalışma herkes için daha iyi." You partly agree. Best reply? // Teilweise zustimmen. // Djelimično se složi.', ['Birçok iş için öyle, ama herkes için demek biraz fazla; bazı işler yüz yüze daha iyi yürüyor.', 'Kesinlikle haklısın, başka bir şey yok.', 'Saçmalama.'], 0),
      R('roleplay', 'Your colleague wants to move the team meeting to 8 a.m. You agree in part (more focused mornings) but have reservations (commute, parents with children). Propose a compromise. // Teilweise zustimmen und Kompromiss vorschlagen. // Djelimično se složi i predloži kompromis.', [
        ['Meslektaş', 'Haftalık toplantıyı sabah sekize çekelim diyorum; herkes daha dinç olur.', 'I suggest we move the weekly meeting to 8 a.m.; everyone will be fresher. // Auf 8 Uhr verlegen. // Predlažem da sedmični sastanak pomjerimo na osam ujutro; svi će biti svježiji.'],
        ['Sen', '…', true],
        ['Meslektaş', 'Ama öğleden sonra herkesin konsantrasyonu düşüyor, bunu sen de biliyorsun.', 'But everyone\'s concentration drops in the afternoon – you know that too. // Nachmittags sinkt die Konzentration. // Ali poslijepodne svima pada koncentracija, i ti to znaš.'],
        ['Sen', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Grammar: kaldı ki, üstelik, hâl böyleyken, ne var ki, gelgelelim, buna mukabil – connecting sentences in argument. // Grammatik: argumentative Satzverbindungen. // Gramatika: povezivanje rečenica u argumentaciji.',
    v: [
      v('ne ki', 'conjunction', 'however|but (literary) // jedoch (literarisch) // međutim (književno)', { reg: 'formal' }),
      ph('karşılıklı saygı', 'mutual respect // gegenseitiger Respekt // međusobno poštovanje'),
      adj('takdire şayan', 'praiseworthy|commendable // lobenswert // hvalevrijedan', { reg: 'formal' }),
    ],
    s: [
      s('Yazar romanı bitirmek istiyordu; ne ki ömrü yetmedi.', 'The author wanted to finish the novel; however, his life was not long enough. // Jedoch reichte sein Leben nicht. // Pisac je želio završiti roman; međutim, život mu nije bio dovoljno dug.', 'ne ki'),
      s('Bu tartışmayı ancak karşılıklı saygı çerçevesinde sürdürebiliriz.', 'We can only continue this debate within a framework of mutual respect. // Im Rahmen gegenseitigen Respekts. // Ovu raspravu možemo nastaviti samo u okviru međusobnog poštovanja.', 'karşılıklı saygı'),
      s('Gönüllülerin gösterdiği özveri gerçekten takdire şayan.', 'The dedication shown by the volunteers is truly commendable. // Wirklich lobenswert. // Požrtvovanost volontera zaista je hvalevrijedna.', 'takdire şayan'),
    ],
    g: gn('tr-g-concessive-advanced', 'Sentence connectors in argument: Ne var ki / Gelgelelim / Ne ki = however (contrast; ne ki is literary). Bununla birlikte / Buna karşın / Yine de = nevertheless. Hâl böyleyken = this being so, (and) yet – highlights a contradiction between facts and actions. Kaldı ki = besides, and in any case – adds a stronger point in the SAME direction (often after a negative claim). Üstelik = moreover (simple addition). Buna mukabil (formal) = on the other hand / in return. Gerçi … (ama) = admittedly … (but). // Ne var ki / Gelgelelim / Ne ki = jedoch; Bununla birlikte / Buna karşın / Yine de = dennoch; Hâl böyleyken = und trotzdem (Widerspruch); Kaldı ki = zumal, außerdem (stärkeres Argument in DIESELBE Richtung); Üstelik = überdies; Buna mukabil = dagegen; Gerçi … ama = zwar … aber. // Ne var ki / Gelgelelim / Ne ki = međutim; Bununla birlikte / Buna karşın / Yine de = ipak; Hâl böyleyken = a ipak (protivrječnost); Kaldı ki = uostalom, k tome (jači argument u ISTOM smjeru); Üstelik = štaviše; Buna mukabil = s druge strane; Gerçi … ama = doduše … ali.', [
      ['Bu yol çok tehlikeli; kaldı ki kış aylarında tamamen kapanıyor.', 'This road is very dangerous; besides, it closes completely in the winter months. // Zumal sie im Winter gesperrt ist. // Ovaj put je jako opasan; uostalom, zimi se potpuno zatvara.'],
      ['Herkes tasarruftan söz ediyor; hâl böyleyken ışıklar bütün gece açık kalıyor.', 'Everyone talks about saving energy, and yet the lights stay on all night. // Und trotzdem brennt das Licht. // Svi govore o štednji, a ipak svjetla ostaju upaljena cijelu noć.'],
    ]),
    x: [
      Z('multiple_blanks', 'Bu teklif pahalı; ___ ihtiyacımız da yok. · Bütün uyarılar yapıldı; ___ kimse dikkate almadı. · Fiyatı yüksek, ___ kalitesi de çok iyi.', ['kaldı ki :: kaldı ki,hâl böyleyken,gerçi', 'hâl böyleyken :: hâl böyleyken,kaldı ki,üstelik', 'buna mukabil :: buna mukabil,kaldı ki,üstelik']),
      C('mc_comprehension', 'Which connector adds a STRONGER argument in the same direction? // Welcher Konnektor verstärkt? // Koji veznik pojačava argument?', ['kaldı ki', 'ne var ki', 'buna karşın'], 0),
      O('word_ordering', 'Order: "Admittedly it is expensive, but it lasts a long time." // Ordne. // Poredaj.', 'Gerçi pahalı ama uzun süre dayanıyor'),
      M('word_matching', [['gelgelelim', 'however // jedoch // međutim'], ['üstelik', 'moreover // überdies // štaviše'], ['buna mukabil', 'on the other hand // dagegen // s druge strane'], ['gerçi', 'admittedly // zwar // doduše']]),
      I('translate_sentence', 'Translate: "He had promised; and yet he didn\'t come." (use hâl böyleyken) // Übersetze. // Prevedi.', 'Söz vermişti; hâl böyleyken gelmedi.|Söz vermişti, hâl böyleyken gelmedi.'),
    ],
  },
  8: {
    i: 'Culture: diplomatic language – the vocabulary of official statements (concern, regret, restraint, dialogue) and how concession softens positions. // Kultur: diplomatische Sprache. // Kultura: diplomatski jezik.',
    v: [
      adj('diplomatik', 'diplomatic // diplomatisch // diplomatski'),
      n('teessüf', 'regret (formal) // das Bedauern // žaljenje (formalno)', { reg: 'formal', n: 'teessüfle karşılamak = to note with regret. // mit Bedauern zur Kenntnis nehmen. // primiti sa žaljenjem.' }),
      adj('endişe verici', 'worrying|alarming // besorgniserregend // zabrinjavajući'),
      n('temenni', 'wish|hope (formal) // der Wunsch // želja|nada (formalno)', { reg: 'formal' }),
      n('itidal', 'restraint|moderation // die Zurückhaltung|Mäßigung // suzdržanost|umjerenost', { reg: 'formal' }),
      n('gerginlik', 'tension // die Spannung // napetost'),
      n('diyalog', 'dialogue // der Dialog // dijalog'),
      ph('ortak açıklama', 'joint statement // die gemeinsame Erklärung // zajednička izjava'),
    ],
    s: [
      s('Bakan, soruyu diplomatik bir dille yanıtladı.', 'The minister answered the question in diplomatic language. // In diplomatischer Sprache. // Ministar je na pitanje odgovorio diplomatskim jezikom.', 'diplomatik'),
      s('Toplantının ertelenmesi teessüfle karşılandı.', 'The postponement of the meeting was received with regret. // Mit Bedauern aufgenommen. // Odgađanje sastanka primljeno je sa žaljenjem.', 'teessüfle'),
      s('Bölgedeki gelişmeler endişe verici bir hâl aldı.', 'Developments in the region have taken a worrying turn. // Besorgniserregend. // Događaji u regiji poprimili su zabrinjavajući tok.', 'endişe verici'),
      s('Temennimiz, sorunun diyalog yoluyla çözülmesidir.', 'Our hope is that the problem is solved through dialogue. // Unser Wunsch ist … // Naša je nada da se problem riješi putem dijaloga.', 'Temennimiz'),
      s('Taraflar itidale ve sükûnete davet edildi.', 'The parties were called upon to exercise restraint and calm. // Zur Zurückhaltung aufgerufen. // Strane su pozvane na suzdržanost i smirenost.', 'itidale'),
      s('İki şehir arasındaki gerginlik maçtan sonra azaldı.', 'The tension between the two cities decreased after the match. // Die Spannung ließ nach. // Napetost između dva grada smanjila se nakon utakmice.', 'gerginlik'),
      s('Toplantının sonunda iki bakanlık ortak bir açıklama yayımladı.', 'At the end of the meeting the two ministries published a joint statement. // Eine gemeinsame Erklärung. // Na kraju sastanka dva ministarstva objavila su zajedničku izjavu.', 'ortak bir açıklama'),
    ],
    c: 'Diplomatic and official statements in Turkish – like in most languages – use a recognisable, highly conventional vocabulary. Concern is graded: "kaygıyla izliyoruz" (we are following with concern), "endişe verici" (worrying), "derin endişe" (deep concern). Regret is often expressed with the formal Arabic-origin "teessüf": "teessüfle karşılıyoruz" (we note with regret) – noticeably stronger and colder than "üzüntüyle". Calls for calm use "itidal" and "sükûnet": "tarafları itidale davet ediyoruz". Hopes are "temenni" ("temennimiz … yönündedir"), and cooperation is "diyalog", "iş birliği", "karşılıklı saygı". Concessive structures are central: a statement may first acknowledge the other side ("… kaygılarını anlamakla birlikte"), then state its position ("ne var ki …"). The order and strength of these formulas is a signal: diplomats and journalists read them as carefully as the content. "Kınamak" (to condemn) is a much stronger step than "teessüf". In everyday conversation, "diplomatik konuşmak" means to speak tactfully and avoid commitment – sometimes a compliment, sometimes a criticism. Note: this lesson describes general conventions of official language; it does not quote or evaluate any real government statement. // Diplomatische und amtliche Erklärungen nutzen konventionelles Vokabular. Besorgnis ist abgestuft: „kaygıyla izliyoruz“, „endişe verici“, „derin endişe“. Bedauern: das formelle „teessüf“ („teessüfle karşılıyoruz“) – stärker und kühler als „üzüntüyle“. Aufruf zur Ruhe: „itidal“, „sükûnet“. Hoffnung: „temenni“. Zusammenarbeit: „diyalog“, „iş birliği“, „karşılıklı saygı“. Konzessive Strukturen sind zentral: erst anerkennen („… kaygılarını anlamakla birlikte“), dann Position („ne var ki …“). „Kınamak“ (verurteilen) ist viel stärker als „teessüf“. Im Alltag bedeutet „diplomatik konuşmak“ taktvoll und unverbindlich reden. Die Lektion beschreibt allgemeine Konventionen, keine realen Erklärungen. // Diplomatske i službene izjave koriste konvencionalan rječnik. Zabrinutost je stepenovana: „kaygıyla izliyoruz“, „endişe verici“, „derin endişe“. Žaljenje: formalno „teessüf“ („teessüfle karşılıyoruz“) – jače i hladnije od „üzüntüyle“. Poziv na smirenost: „itidal“, „sükûnet“. Nada: „temenni“. Saradnja: „diyalog“, „iş birliği“, „karşılıklı saygı“. Dopusne strukture su ključne: prvo se priznaje („… kaygılarını anlamakla birlikte“), pa stav („ne var ki …“). „Kınamak“ (osuditi) mnogo je jače od „teessüf“. U svakodnevici „diplomatik konuşmak“ znači govoriti taktično i neobavezujuće. Lekcija opisuje opće konvencije, a ne stvarne izjave.',
    x: [
      O('sentence_ordering', 'Order from weakest to strongest reaction. // Ordne von schwach nach stark. // Poredaj od najslabije do najjače reakcije.', 'Gelişmeleri yakından takip ediyoruz. || Gelişmeleri kaygıyla izliyoruz. || Yaşananları teessüfle karşılıyoruz. || Bu saldırıyı şiddetle kınıyoruz.'),
      C('mc_comprehension', 'What is typical of the structure of a diplomatic statement, according to the text? // Typische Struktur? // Tipična struktura?', ['first acknowledge the other side, then state one\'s position // erst anerkennen, dann Position // prvo priznati drugu stranu, pa iznijeti stav', 'first condemn, then threaten // erst verurteilen, dann drohen // prvo osuditi, pa prijetiti', 'avoid any position // keine Position // izbjeći svaki stav'], 0),
      M('word_matching', [['itidal', 'restraint // Zurückhaltung // suzdržanost'], ['teessüf', 'regret // Bedauern // žaljenje'], ['temenni', 'hope, wish // Wunsch // nada'], ['kınamak', 'to condemn // verurteilen // osuditi']]),
      C('true_false', '"Diplomatik konuşmak" can be a criticism in everyday speech. // Kann Kritik sein. // Može biti kritika.', TF, 0),
      W('short_message', 'You are the spokesperson of a (fictional) city council. Two neighbourhood associations are in a heated dispute over a park project. Write a short, diplomatic statement (60–80 words): acknowledge both sides, express concern, call for calm and dialogue. // Diplomatische Erklärung schreiben. // Napiši diplomatsku izjavu.', 60, 80, 'Kurgusal Belediye Meclisi Açıklaması: Park projesi konusunda iki mahalle derneği arasında yaşanan tartışmayı kaygıyla izliyoruz. Her iki tarafın da mahallesinin geleceği için duyduğu hassasiyeti anlamakla birlikte, son günlerde artan gerginliği teessüfle karşılıyoruz. Tarafları itidale ve karşılıklı saygıya davet ediyoruz. Temennimiz, önümüzdeki hafta düzenleyeceğimiz ortak toplantıda sorunun diyalog yoluyla çözülmesidir.', ['both sides acknowledged // beide Seiten // obje strane', 'diplomatic formulas // diplomatische Formeln // diplomatske formule', 'call for dialogue // Aufruf zum Dialog // poziv na dijalog'], { rubric: ['formality', 'vocabulary', 'task'] }),
    ],
  },
  9: {
    i: 'Speaking: conceding gracefully – admitting you were wrong, granting a good point, changing your position without losing face. // Sprechen: elegant einräumen. // Govor: elegantno priznavanje.',
    v: [
      ph('yanıldığımı kabul ediyorum', 'I admit I was wrong // ich gebe zu, dass ich mich geirrt habe // priznajem da sam pogriješio'),
      ph('yerinde bir tespit', 'a pertinent observation|a fair point // eine treffende Feststellung // umjesno zapažanje'),
      ph('gönül rahatlığıyla', 'with a clear conscience|wholeheartedly // guten Gewissens // mirne savjesti'),
    ],
    s: [
      s('Rakamlara yeniden baktım; yanıldığımı kabul ediyorum.', 'I looked at the figures again; I admit I was wrong. // Ich gebe zu, mich geirrt zu haben. // Ponovo sam pogledao brojke; priznajem da sam pogriješio.', 'yanıldığımı kabul ediyorum'),
      s('Bu çok yerinde bir tespit; bunu hiç düşünmemiştim.', 'That\'s a very fair point; I hadn\'t thought of it at all. // Eine sehr treffende Feststellung. // To je vrlo umjesno zapažanje; o tome uopće nisam razmišljao.', 'yerinde bir tespit'),
      s('Bu öneriyi gönül rahatlığıyla destekleyebilirim.', 'I can support this proposal with a clear conscience. // Guten Gewissens. // Ovaj prijedlog mogu podržati mirne savjesti.', 'gönül rahatlığıyla'),
    ],
    x: [
      P('presentation', { q: 'You argued in a team meeting that a new app feature was unnecessary. A colleague shows user feedback proving the opposite. Concede gracefully (about 45 seconds): thank, admit, explain what convinced you, and propose the next step. // Räume elegant ein. // Elegantno priznaj grešku.', m: 'Öncelikle bu verileri paylaştığın için teşekkür ederim, Elif. Açık konuşmam gerekirse, geçen hafta bu özelliğin gereksiz olduğunu savunmuştum. Ne var ki kullanıcı yorumlarını görünce yanıldığımı kabul ediyorum. Özellikle yaşlı kullanıcıların bu özelliği talep etmesi çok yerinde bir tespit; ben konuya yalnızca teknik açıdan bakmıştım. Her ne kadar geliştirme maliyeti konusundaki kaygım sürse de, bu öneriyi artık gönül rahatlığıyla destekleyebilirim. Önerim şu: Önce küçük bir kullanıcı grubuyla test edelim, sonra maliyeti birlikte değerlendirelim.', e: ['yanıldığımı kabul ediyorum', 'yerinde bir tespit', 'Her ne kadar … -sA dA', 'gönül rahatlığıyla'] }),
      C('appropriate_response', 'In a debate your opponent makes a strong point you can\'t refute. Most graceful response? // Elegante Reaktion? // Najelegantniji odgovor?', ['Bu konuda size hak veriyorum; ne var ki bu, genel sonucu değiştirmiyor bence.', 'Bu tamamen yanlış.', 'Bu konuyu konuşmak istemiyorum.'], 0),
      P('read_aloud', { t: 'Bir noktaya kadar size hak veriyorum; kaldı ki bu tespitiniz benim de aklıma yatıyor.' }),
      R('guided_conversation', 'A friend criticises a decision you made (you booked an expensive hotel). Concede what is fair, defend what you still believe, and end on a friendly note. // Räume ein, verteidige, ende freundlich. // Priznaj, odbrani, završi prijateljski.', [
        ['Arkadaş', 'Bence o otel için o kadar para vermek hata oldu. Merkezde daha ucuz yerler vardı.', 'I think paying that much for that hotel was a mistake. There were cheaper places in the centre. // Ein Fehler. // Mislim da je bila greška platiti toliko za taj hotel. U centru je bilo jeftinijih mjesta.'],
        ['Sen', '…', true],
        ['Arkadaş', 'Yine de bir dahaki sefere birlikte bakalım, olur mu?', 'Still, next time let\'s look together, OK? // Nächstes Mal zusammen? // Ipak, sljedeći put pogledajmo zajedno, može?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  10: {
    i: 'Chapter review: concessive structures, argumentative connectors, diplomatic language, conceding gracefully. // Kapitelwiederholung. // Ponavljanje poglavlja.',
    v: [],
    s: [
      s('Haklılık payınızı kabul etmekle birlikte, sonuca katılamıyorum.', 'While acknowledging the merit in your view, I can\'t agree with the conclusion. // Bei aller Anerkennung … // Iako priznajem da ste djelimično u pravu, ne mogu se složiti sa zaključkom.', 'kabul etmekle birlikte'),
    ],
    x: [
      Z('multiple_blanks', 'Her ne kadar zor ___ da başaracağız. · Uyarılmasına ___ hızını düşürmedi. · Bu iş pahalı; ___ gereksiz.', ['olsa :: olsa,oldu,olur', 'karşın :: karşın,göre,doğru', 'kaldı ki :: kaldı ki,hâl böyleyken,gerçi']),
      M('word_matching', [['göz ardı etmek', 'to overlook // übersehen // zanemariti'], ['itidal', 'restraint // Zurückhaltung // suzdržanost'], ['hak vermek', 'to concede // recht geben // dati za pravo'], ['takdire şayan', 'commendable // lobenswert // hvalevrijedan'], ['tek yanlı', 'one-sided // einseitig // jednostran']]),
      C('reverse_translation', 'Although the report is detailed, it lacks a conclusion. // Obgleich ausführlich … // Iako je detaljan, izvještaju nedostaje zaključak.', ['Rapor ayrıntılı olmakla birlikte bir sonuç bölümü eksik.', 'Rapor ayrıntılı olduğu için sonuç eksik.', 'Rapor ayrıntılı olsa bile sonuç var.'], 0),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Haklılık payınızı kabul etmekle birlikte, sonuca katılamıyorum.|Haklılık payınızı kabul etmekle birlikte sonuca katılamıyorum.', { a: 'Haklılık payınızı kabul etmekle birlikte, sonuca katılamıyorum.' }),
      C('listen_select', 'What does the speaker do? // Was tut der Sprecher? // Šta govornik radi?', ['concedes a point, then disagrees with the conclusion // räumt ein, widerspricht dann // priznaje poentu, pa se ne slaže sa zaključkom', 'fully agrees // stimmt voll zu // potpuno se slaže', 'refuses to discuss // verweigert // odbija raspravu'], 0, { a: 'Bir noktaya kadar size hak veriyorum. Gelgelelim, vardığınız sonuç verilerle desteklenmiyor.' }),
      W('essay', 'Write a balanced essay (170–200 words): "Should cities ban private cars from historic centres?" Present both sides fairly, concede the strongest counter-argument, then give a qualified conclusion. Use at least four structures from this chapter. // Ausgewogener Essay. // Uravnotežen esej.', 170, 200, 'Tarihî şehir merkezlerinde özel araç trafiğinin yasaklanması, son yıllarda pek çok şehirde tartışılan bir konu. Savunucular, araçsız sokakların hem havayı hem de tarihî dokuyu koruyacağını, yayalar için daha güvenli bir ortam yaratacağını söylüyor. Bu görüşün haklılık payı göz ardı edilemez; dar sokaklarda trafik hem gürültüye hem de binalarda hasara yol açabiliyor.\n\nNe var ki karşı çıkanların kaygıları da yersiz değil. Merkezde yaşayan yaşlılar, engelliler ve küçük esnaf, yasağın günlük hayatlarını zorlaştıracağından endişe ediyor. Kaldı ki toplu taşıma yetersizse, yasak sorunu çözmek yerine trafiği çevre mahallelere taşıyabilir.\n\nHer ne kadar araçsız bir merkez fikri cazip olsa da, bence ani ve kesin bir yasak doğru değil. Yasağın, güçlü bir toplu taşıma ağıyla birlikte, kademeli olarak uygulanması ve sakinler, engelliler ile teslimat araçları için istisnalar tanınması gerekir.\n\nKısacası amaç, arabayı düşman ilan etmek değil, şehrin tarihî kalbini herkes için yaşanabilir kılmaktır. Bu dengeyi kuran şehirler, hem sakinlerinin hem de ziyaretçilerin takdirini kazanacaktır.', ['both sides // beide Seiten // obje strane', 'concession // Einräumung // priznanje', 'qualified conclusion // eingeschränktes Fazit // ograničen zaključak', 'four structures // vier Strukturen // četiri strukture'], { rubric: ['structure', 'coherence', 'grammar', 'task'] }),
    ],
  },
};
module.exports = fin(ch);
