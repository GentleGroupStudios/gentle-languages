const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { fin } = require('./_x');

// C1 c26 — Tıp ve Biyoetik (mektedir-formal). Study, consent talk, committee statement and dialogues are fictional; nothing here is medical advice.
const ch = {
  1: {
    i: 'Medical terminology: diagnosis, symptom, chronic, acute, infection, immune system, prognosis, medical tests. (Language practice only – not medical advice.) // Medizinische Fachbegriffe. // Medicinska terminologija.',
    r: 'teshis tedavi belirti yan-etki muayene',
    v: [
      n('tanı', 'diagnosis // die Diagnose // dijagnoza', { n: 'Synonym of teşhis, preferred in modern medical Turkish. // = teşhis. // = teşhis.' }),
      n('semptom', 'symptom // das Symptom // simptom'),
      adj('kronik', 'chronic // chronisch // hroničan'),
      adj('akut', 'acute // akut // akutan'),
      n('enfeksiyon', 'infection // die Infektion // infekcija'),
      ph('bağışıklık sistemi', 'immune system // das Immunsystem // imunološki sistem'),
      n('prognoz', 'prognosis // die Prognose // prognoza'),
      n('tetkik', 'medical test|examination|investigation // die Untersuchung // pretraga|ispitivanje'),
    ],
    s: [
      s('Kesin tanı, ancak bütün sonuçlar geldikten sonra konabilir.', 'A definite diagnosis can only be made once all the results are in. // Die endgültige Diagnose. // Konačna dijagnoza može se postaviti tek kad stignu svi rezultati.', 'tanı'),
      s('Hastanın semptomları üç gün önce başlamış.', 'The patient\'s symptoms apparently began three days ago. // Die Symptome begannen vor drei Tagen. // Pacijentovi simptomi su počeli prije tri dana.', 'semptomları'),
      s('Kronik hastalıklar, uzun süreli takip gerektirir.', 'Chronic diseases require long-term follow-up. // Chronische Krankheiten. // Hronične bolesti zahtijevaju dugoročno praćenje.', 'Kronik'),
      s('Akut ağrı genellikle aniden başlar ve kısa sürer.', 'Acute pain usually starts suddenly and lasts a short time. // Akuter Schmerz. // Akutni bol obično počinje naglo i kratko traje.', 'Akut'),
      s('Ameliyattan sonra enfeksiyon riskini azaltmak için önlemler alındı.', 'Measures were taken after the operation to reduce the risk of infection. // Infektionsrisiko. // Nakon operacije preduzete su mjere da se smanji rizik od infekcije.', 'enfeksiyon'),
      s('Yeterli uyku, bağışıklık sistemini destekler.', 'Enough sleep supports the immune system. // Stärkt das Immunsystem. // Dovoljno sna podržava imunološki sistem.', 'bağışıklık sistemini'),
      s('Erken tanı konduğu için hastalığın prognozu iyi.', 'Because it was diagnosed early, the prognosis is good. // Die Prognose ist gut. // Pošto je bolest rano dijagnosticirana, prognoza je dobra.', 'prognozu'),
      s('Doktor, birkaç ek tetkik istedi.', 'The doctor requested a few additional tests. // Weitere Untersuchungen. // Ljekar je zatražio nekoliko dodatnih pretraga.', 'tetkik'),
    ],
    x: [
      M('word_matching', [['tanı', 'diagnosis // Diagnose // dijagnoza'], ['kronik', 'chronic // chronisch // hroničan'], ['bağışıklık sistemi', 'immune system // Immunsystem // imunološki sistem'], ['prognoz', 'prognosis // Prognose // prognoza'], ['tetkik', 'medical test // Untersuchung // pretraga']]),
      C('antonym_selection', 'Opposite of "akut"? // Gegenteil? // Suprotno?', ['kronik', 'enfeksiyon', 'semptom'], 0),
      K('word_categorization', [['what the patient feels / has // was der Patient hat // šta pacijent osjeća', ['semptom', 'ağrı', 'enfeksiyon']], ['what the doctor does / decides // was der Arzt tut // šta ljekar radi', ['tanı koymak', 'tetkik istemek', 'prognoz belirlemek']]]),
      Z('fill_blank', 'Doktor, kesin ___ koymak için ek tetkik istedi. · Hastalık erken fark edildiği için ___ iyi.', ['tanı :: tanı,semptom,enfeksiyon', 'prognozu :: prognozu,semptomu,tetkiki']),
      C('synonym_selection', 'Synonym of "tanı"? // Synonym? // Sinonim?', ['teşhis', 'tedavi', 'reçete'], 0),
    ],
  },
  2: {
    i: 'Reading: a (fictional) clinical study summary – structure (aim, method, results, conclusion), formal -mAktAdIr style and cautious claims. // Lesen: eine fiktive Studienzusammenfassung. // Čitanje: sažetak izmišljene kliničke studije.',
    v: [
      ph('klinik çalışma', 'clinical study|clinical trial // die klinische Studie // klinička studija'),
      adj('randomize', 'randomised // randomisiert // randomiziran'),
      adj('çift kör', 'double-blind // doppelblind // dvostruko slijep'),
      ph('istatistiksel olarak anlamlı', 'statistically significant // statistisch signifikant // statistički značajan'),
    ],
    s: [
      s('Yeni ilacın etkisi, geniş bir klinik çalışmada incelendi.', 'The effect of the new drug was examined in a large clinical study. // In einer großen klinischen Studie. // Učinak novog lijeka ispitan je u velikoj kliničkoj studiji.', 'klinik çalışmada'),
      s('Katılımcılar iki gruba randomize olarak ayrıldı.', 'The participants were randomly assigned to two groups. // Randomisiert aufgeteilt. // Učesnici su nasumično raspoređeni u dvije grupe.', 'randomize'),
      s('Çift kör bir çalışmada ne hastalar ne de araştırmacılar kimin ilaç aldığını bilir.', 'In a double-blind study, neither patients nor researchers know who receives the drug. // Doppelblind. // U dvostruko slijepoj studiji ni pacijenti ni istraživači ne znaju ko prima lijek.', 'Çift kör'),
      s('İki grup arasındaki fark istatistiksel olarak anlamlı bulunmadı.', 'The difference between the two groups was not found to be statistically significant. // Nicht signifikant. // Razlika između dvije grupe nije se pokazala statistički značajnom.', 'istatistiksel olarak anlamlı'),
    ],
    rd: rd('Düzenli Yürüyüşün Uyku Kalitesine Etkisi: Randomize Bir Çalışmanın Özeti', 'academic',
      '(Bu kurgusal bir çalışma özetidir. Çalışma, kurum ve bütün rakamlar uydurmadır; metin yalnızca dil çalışması amacıyla yazılmıştır ve tıbbi tavsiye niteliği taşımamaktadır.)\n\nAmaç: Bu çalışmada, haftada beş gün yapılan otuz dakikalık tempolu yürüyüşün, uyku sorunu yaşayan yetişkinlerde uyku kalitesi üzerindeki etkisinin değerlendirilmesi amaçlanmıştır.\n\nYöntem: Kurgusal Şehir Üniversitesi\'nde yürütülen çalışmaya 40-65 yaş arasındaki 120 gönüllü katılmıştır. Katılımcılar randomize olarak iki gruba ayrılmıştır. Müdahale grubundaki katılımcılardan on iki hafta boyunca düzenli yürüyüş yapmaları istenmiş; kontrol grubundaki katılımcılar ise olağan yaşamlarını sürdürmüştür. Uyku kalitesi, çalışmanın başında ve sonunda standart bir anketle ölçülmüştür. Yürüyüşün doğası gereği çalışma çift kör olarak tasarlanamamıştır; ancak anketleri değerlendiren araştırmacılar, katılımcıların hangi grupta yer aldığını bilmemektedir.\n\nBulgular: On iki haftanın sonunda müdahale grubunda uyku kalitesi puanlarında istatistiksel olarak anlamlı bir iyileşme gözlenmiştir. Kontrol grubunda ise belirgin bir değişiklik saptanmamıştır. Uykuya dalma süresindeki kısalma iki grup arasında farklılık göstermekle birlikte, bu fark istatistiksel olarak anlamlı bulunmamıştır.\n\nSınırlılıklar: Örneklemin tek bir şehirden seçilmiş olması ve uyku kalitesinin katılımcıların kendi beyanına dayanması, sonuçların genellenebilirliğini sınırlamaktadır. Ayrıca katılımcıların bir kısmının çalışma süresince beslenme alışkanlıklarını da değiştirmiş olabileceği göz ardı edilmemelidir.\n\nSonuç: Elde edilen bulgular, düzenli orta yoğunlukta egzersizin uyku kalitesini olumlu yönde etkileyebileceğini düşündürmektedir. Bununla birlikte, bu ilişkinin farklı yaş gruplarında ve daha uzun sürelerde doğrulanması için kapsamlı çalışmalara ihtiyaç duyulmaktadır.',
      null,
      [
        q('main_idea', 'Çalışmanın amacı nedir?', ['Düzenli yürüyüşün uyku kalitesine etkisini değerlendirmek', 'Yeni bir uyku ilacını test etmek', 'Uyku sorunlarının nedenlerini bulmak'], 0),
        q('specific_information', 'Çalışma ne kadar sürdü?', ['On iki hafta', 'Bir yıl', 'Beş gün'], 0),
        q('mc_comprehension', 'Çalışma neden çift kör olarak tasarlanamadı?', ['Katılımcılar yürüyüş yapıp yapmadıklarını bildiği için', 'Araştırmacılar kör olduğu için', 'Bütçe yetmediği için'], 0),
        q('contextual_vocabulary', '"Genellenebilirlik" ne anlama geliyor?', ['Sonuçların başka gruplar ve koşullar için de geçerli olabilmesi', 'Sonuçların çok genel olması', 'Çalışmanın uzun sürmesi'], 0),
        q('true_false', 'Uykuya dalma süresindeki fark istatistiksel olarak anlamlı bulundu.', ['Doğru', 'Yanlış'], 1),
        q('mc_comprehension', 'Sonuç bölümünde hangi dil özelliği öne çıkıyor?', ['Temkinli ifadeler ("etkileyebileceğini düşündürmektedir")', 'Kesin yargılar ("kesinlikle iyileştirir")', 'Kişisel anılar'], 0),
      ],
      [['tempolu yürüyüş', 'brisk walking // zügiges Gehen // brzo hodanje'], ['müdahale grubu', 'intervention group // Interventionsgruppe // interventna grupa'], ['olağan', 'usual // gewöhnlich // uobičajen'], ['beyan', 'self-report, statement // Angabe // izjava'], ['sınırlılık', 'limitation // Einschränkung // ograničenje'], ['orta yoğunlukta', 'of moderate intensity // mittlerer Intensität // umjerenog intenziteta']]),
    x: [
      O('sentence_ordering', 'Order the sections of the study summary. // Ordne die Abschnitte. // Poredaj dijelove sažetka.', 'Amaç || Yöntem || Bulgular || Sınırlılıklar || Sonuç'),
      K('word_categorization', [['-mAktAdIr / formal // formell // formalno', ['bilmemektedir', 'sınırlamaktadır', 'ihtiyaç duyulmaktadır']], ['passive -mIştIr // Passiv // pasiv', ['amaçlanmıştır', 'ayrılmıştır', 'gözlenmiştir']]]),
      C('long_reading', 'Which limitation does the summary mention? // Welche Einschränkung? // Koje ograničenje?', ['the sample came from one city and sleep was self-reported // eine Stadt, Selbstauskunft // uzorak iz jednog grada i samoprocjena sna', 'there was no control group // keine Kontrollgruppe // nije bilo kontrolne grupe', 'it lasted too long // zu lang // trajala je predugo'], 0),
      M('definition_matching', [['randomize', 'katılımcıların gruplara rastgele ayrılması'], ['kontrol grubu', 'müdahale uygulanmayan karşılaştırma grubu'], ['istatistiksel olarak anlamlı', 'tesadüfle açıklanması pek olası olmayan'], ['sınırlılık', 'sonuçların yorumunu kısıtlayan etken']]),
    ],
  },
  3: {
    i: 'Grammar: formal medical register – -mAktAdIr, -DIr, -mIştIr, impersonal passive, "önerilmektedir", "… ile ilişkilendirilmektedir". // Grammatik: formelles medizinisches Register. // Gramatika: formalni medicinski registar.',
    v: [
      n('hekim', 'physician|doctor (formal) // der Arzt (gehoben) // ljekar (formalno)', { reg: 'formal' }),
      n('iyileşme', 'recovery|improvement // die Genesung|Besserung // oporavak|poboljšanje'),
      n('nüks', 'relapse|recurrence // der Rückfall // recidiv|povratak bolesti'),
      ph('risk faktörü', 'risk factor // der Risikofaktor // faktor rizika'),
    ],
    s: [
      s('İlacın dozunu hekiminize danışmadan değiştirmeyiniz.', 'Do not change the dose of the medicine without consulting your physician. // Ohne Rücksprache mit Ihrem Arzt. // Ne mijenjajte dozu lijeka bez savjetovanja s ljekarom.', 'hekiminize'),
      s('Hastada belirgin bir iyileşme gözlenmektedir.', 'A marked improvement is observed in the patient. // Eine deutliche Besserung. // Kod pacijenta se uočava primjetno poboljšanje.', 'iyileşme'),
      s('Tedavinin erken bırakılması, hastalığın nüksetmesine yol açabilir.', 'Stopping treatment early can lead to the disease recurring. // Kann zu einem Rückfall führen. // Prerano prekidanje liječenja može dovesti do povratka bolesti.', 'nüksetmesine'),
      s('Sigara, pek çok hastalık için önemli bir risk faktörüdür.', 'Smoking is an important risk factor for many diseases. // Ein wichtiger Risikofaktor. // Pušenje je važan faktor rizika za mnoge bolesti.', 'risk faktörüdür'),
    ],
    g: gn('tr-g-mektedir-formal', 'Formal medical Turkish (leaflets, reports, guidelines) prefers: -mAktAdIr for ongoing facts and general statements (Hastalık genellikle yavaş ilerlemektedir); -DIr for definitions (Grip, viral bir enfeksiyondur); -mIştIr for completed findings (Belirgin bir iyileşme saptanmıştır); impersonal passive for recommendations (… önerilmektedir, … tavsiye edilmektedir, … gerekmektedir); formal imperative -(y)InIz (Doktorunuza danışınız; Çocukların ulaşamayacağı yerde saklayınız). Cautious causal language: … ile ilişkilendirilmektedir (is associated with), … riskini artırabilmektedir, … olası görülmektedir. In conversation with patients, switch to simpler, warmer language. // Formelles Medizintürkisch: -mAktAdIr (Allgemeines), -DIr (Definition), -mIştIr (Befund), unpersönliches Passiv (önerilmektedir), formeller Imperativ -(y)InIz (danışınız). Vorsichtig: … ile ilişkilendirilmektedir. Im Patientengespräch einfacher. // Formalni medicinski turski: -mAktAdIr (opće), -DIr (definicija), -mIştIr (nalaz), bezlični pasiv (önerilmektedir), formalni imperativ -(y)InIz (danışınız). Oprezno: … ile ilişkilendirilmektedir. U razgovoru s pacijentom jednostavnije.', [
      ['Düzenli fiziksel aktivite, kalp hastalıkları riskinin azalmasıyla ilişkilendirilmektedir.', 'Regular physical activity is associated with a reduced risk of heart disease. // Wird in Verbindung gebracht mit … // Redovna fizička aktivnost povezuje se sa smanjenim rizikom od srčanih bolesti.'],
      ['Bu ilacın aç karnına alınması önerilmemektedir.', 'Taking this medicine on an empty stomach is not recommended. // Wird nicht empfohlen. // Ne preporučuje se uzimanje ovog lijeka na prazan stomak.'],
    ]),
    x: [
      I('sentence_transformation', 'Make it formal: "Doktorlar bol su içmeyi öneriyor." → Bol su içilmesi … // Formell umformen. // Prepiši formalno.', 'önerilmektedir|tavsiye edilmektedir|Bol su içilmesi önerilmektedir.'),
      Z('multiple_blanks', 'İlacı çocukların ulaşamayacağı yerde saklayı___. · Hastada belirgin bir iyileşme saptan___. · Sigara, akciğer hastalıklarıyla ilişkilendiril___.', ['nız :: nız,n,yor', 'mıştır :: mıştır,dı,acak', 'mektedir :: mektedir,di,miş']),
      C('correct_sentence_selection', 'Which sentence fits a patient information leaflet? // Welcher Satz passt zum Beipackzettel? // Koja rečenica pristaje uputstvu za lijek?', ['Yan etki görülmesi hâlinde doktorunuza başvurunuz.', 'Yan etki olursa doktora git işte.', 'Yan etki görürsen ne yapacağını bilirsin.'], 0),
      M('word_matching', [['hekim', 'physician // Arzt // ljekar'], ['nüks', 'relapse // Rückfall // recidiv'], ['iyileşme', 'recovery // Genesung // oporavak'], ['risk faktörü', 'risk factor // Risikofaktor // faktor rizika']]),
      C('mc_comprehension', '"… ile ilişkilendirilmektedir" signals… // signalisiert … // označava…', ['an association, not necessarily proven causation // Zusammenhang, keine bewiesene Ursache // povezanost, ne nužno dokazanu uzročnost', 'a definite cause // sichere Ursache // siguran uzrok', 'a personal opinion // persönliche Meinung // lično mišljenje'], 0),
    ],
  },
  4: {
    i: 'Listening: a (fictional) doctor explains informed consent before an operation – rights, risks, questions. // Hören: eine fiktive Ärztin erklärt die Einwilligung. // Slušanje: izmišljena ljekarka objašnjava informisani pristanak.',
    v: [
      ph('aydınlatılmış onam', 'informed consent // die informierte Einwilligung // informisani pristanak'),
      ph('hastalık öyküsü', 'medical history // die Krankengeschichte // anamneza'),
      n('cerrah', 'surgeon // der Chirurg // hirurg'),
    ],
    s: [
      s('Ameliyattan önce hastadan aydınlatılmış onam alınması zorunludur.', 'Informed consent must be obtained from the patient before surgery. // Die informierte Einwilligung. // Prije operacije obavezno je dobiti informisani pristanak pacijenta.', 'aydınlatılmış onam'),
      s('Doktor, önce hastanın hastalık öyküsünü dinledi.', 'The doctor first listened to the patient\'s medical history. // Die Krankengeschichte. // Ljekar je prvo saslušao anamnezu pacijenta.', 'hastalık öyküsünü'),
      s('Ameliyatı deneyimli bir cerrah yapacak.', 'An experienced surgeon will perform the operation. // Ein erfahrener Chirurg. // Operaciju će izvesti iskusan hirurg.', 'cerrah'),
    ],
    x: [
      C('extended_listening', 'What does the doctor stress most? // Was betont die Ärztin? // Šta ljekarka najviše naglašava?', ['the patient\'s right to understand, ask and decide freely // Recht zu verstehen, fragen, entscheiden // pravo pacijenta da razumije, pita i slobodno odluči', 'that the operation has no risks // keine Risiken // da operacija nema rizika', 'that the patient must sign quickly // schnell unterschreiben // da pacijent mora brzo potpisati'], 0, { a: '(Kurgusal bir görüşme; tıbbi tavsiye değildir.) Doktor: Ahmet Bey, yarınki ameliyattan önce sizinle bu formu birlikte okumak istiyorum. Buna aydınlatılmış onam diyoruz. Amacı sizi bir imzaya zorlamak değil; neyle karşılaşacağınızı anlamanızı sağlamak. Önce ameliyatın neden gerekli olduğunu konuşalım. Sonra olası riskleri anlatacağım: Her ameliyatta olduğu gibi enfeksiyon ve kanama riski var; bunlar nadir görülür, ama sıfır değildir. Alternatif tedavi yöntemlerini de anlatacağım; ilaç tedavisi bir seçenek, ancak sizin durumunuzda etkisinin sınırlı kalabileceğini düşünüyoruz. Hasta: Peki hayır dersem ne olur? Doktor: Bu sizin hakkınız. Ameliyatı reddedebilir ya da başka bir hekimden ikinci görüş isteyebilirsiniz. Kararınız ne olursa olsun tedavinizi sürdürmeye devam edeceğiz. Hasta: Anladım. Biraz düşünmek istiyorum, eşimle de konuşacağım. Doktor: Elbette. Sorularınızı yazın, akşam viziteye geldiğimde birlikte yanıtlayalım. Bir şeyi anlamadan imzalamanızı istemem.' }),
      C('specific_information', 'Which risks does the doctor mention? // Welche Risiken? // Koje rizike?', ['infection and bleeding // Infektion und Blutung // infekcija i krvarenje', 'none // keine // nikakve', 'losing memory // Gedächtnisverlust // gubitak pamćenja'], 0, { a: 'Her ameliyatta olduğu gibi enfeksiyon ve kanama riski var; bunlar nadir görülür, ama sıfır değildir.' }),
      C('listen_select', 'What options does the patient have if he says no? // Welche Optionen? // Koje opcije?', ['refuse or ask another doctor for a second opinion // ablehnen oder Zweitmeinung // odbiti ili tražiti drugo mišljenje', 'none // keine // nikakve', 'leave the hospital immediately // sofort gehen // odmah napustiti bolnicu'], 0, { a: 'Ameliyatı reddedebilir ya da başka bir hekimden ikinci görüş isteyebilirsiniz.' }),
      C('speaker_intention', '"Bir şeyi anlamadan imzalamanızı istemem." The doctor wants to… // Die Ärztin will … // Ljekarka želi…', ['make sure consent is genuinely informed // echte Einwilligung sichern // osigurati da pristanak bude stvarno informisan', 'delay the operation // verschieben // odgoditi operaciju', 'avoid responsibility // Verantwortung meiden // izbjeći odgovornost'], 0, { a: 'Bir şeyi anlamadan imzalamanızı istemem.' }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Bu sizin hakkınız.', { a: 'Bu sizin hakkınız.' }),
    ],
  },
  5: {
    i: 'Writing: an ethics committee statement – formal, impersonal, structured: subject, assessment, decision, conditions. // Schreiben: Stellungnahme einer Ethikkommission. // Pisanje: mišljenje etičke komisije.',
    v: [
      n('biyoetik', 'bioethics // die Bioethik // bioetika'),
      n('güvenlilik', 'safety (of a treatment) // die Sicherheit (einer Therapie) // sigurnost (terapije)'),
      n('etkinlik', 'efficacy|effectiveness // die Wirksamkeit // djelotvornost'),
    ],
    s: [
      s('Biyoetik, tıptaki yeni gelişmelerin ahlaki boyutlarını inceler.', 'Bioethics studies the moral dimensions of new developments in medicine. // Bioethik. // Bioetika proučava moralne dimenzije novih dostignuća u medicini.', 'Biyoetik'),
      s('İlacın güvenliliği, laboratuvar ve klinik aşamalarda değerlendirilir.', 'The drug\'s safety is assessed in the laboratory and clinical phases. // Die Sicherheit des Medikaments. // Sigurnost lijeka procjenjuje se u laboratorijskoj i kliničkoj fazi.', 'güvenliliği'),
      s('Aşının etkinliği, geniş katılımlı çalışmalarla kanıtlandı.', 'The vaccine\'s efficacy was demonstrated by large-scale studies. // Die Wirksamkeit. // Djelotvornost vakcine dokazana je studijama s velikim brojem učesnika.', 'etkinliği'),
    ],
    x: [
      O('sentence_ordering', 'Order the committee statement. // Ordne die Stellungnahme. // Poredaj mišljenje.', 'Konu: Kurgusal Şehir Hastanesi\'nde yürütülmesi önerilen araştırma projesi || Değerlendirme: Proje, bilimsel gerekçe ve yöntem açısından incelenmiştir. || Katılımcı haklarının korunmasına ilişkin önlemler yeterli bulunmuştur. || Karar: Projenin aşağıdaki koşullarla yürütülmesine oy birliğiyle karar verilmiştir.'),
      C('correct_sentence_selection', 'Which sentence fits a committee statement? // Welcher Satz passt? // Koja rečenica pristaje?', ['Katılımcılardan yazılı aydınlatılmış onam alınması koşuluyla projenin yürütülmesi uygun görülmüştür.', 'Bence proje fena değil, yapsınlar.', 'Proje bize çok ilginç geldi, bayıldık!'], 0),
      Z('fill_blank', 'Tedavinin ___ ve etkinliği ayrı ayrı değerlendirilmiştir. · Araştırma, ___ ilkeleri doğrultusunda yürütülecektir.', ['güvenliliği :: güvenliliği,güvenliği,güvencesi', 'biyoetik :: biyoetik,biyolojik,biyografik']),
      W('formal_email', 'Write a (fictional) ethics committee statement (120–150 words) on a proposed study testing a mobile app that reminds elderly patients to take their medicine. Include: subject, assessment (benefits, risks, privacy), decision and two conditions. Use formal -mIştIr / -mAktAdIr style. // Stellungnahme einer Ethikkommission. // Mišljenje etičke komisije.', 120, 150, 'Kurgusal Şehir Üniversitesi Klinik Araştırmalar Etik Kurulu\n\nKonu: Yaşlı hastalarda ilaç kullanımını hatırlatan bir mobil uygulamanın etkinliğinin değerlendirilmesine yönelik araştırma projesi\n\nDeğerlendirme: Proje, bilimsel gerekçesi ve yöntemi açısından incelenmiş ve uygun bulunmuştur. Uygulamanın, ilaçların düzenli kullanılmasına katkı sağlayarak hastalara yarar sağlayabileceği değerlendirilmektedir. Bununla birlikte, katılımcıların yaş grubu göz önünde bulundurulduğunda, teknolojiye erişim ve kişisel verilerin korunması konularında ek önlemler alınması gerekmektedir.\n\nKarar: Projenin aşağıdaki koşullarla yürütülmesine oy birliğiyle karar verilmiştir:\n1. Katılımcılara projenin sözlü ve yazılı olarak, anlaşılır bir dille açıklanması ve aydınlatılmış onamlarının alınması,\n2. Uygulama aracılığıyla toplanan sağlık verilerinin şifrelenerek saklanması ve üçüncü kişilerle paylaşılmaması.\n\nSaygılarımızla.', ['subject // Betreff // predmet', 'assessment // Bewertung // ocjena', 'decision & conditions // Beschluss & Auflagen // odluka i uslovi', 'formal style // formeller Stil // formalni stil'], { rubric: ['formality', 'structure', 'grammar', 'task'] }),
    ],
  },
  6: {
    i: 'Dialogue: gene editing – yes or no? Two students discuss therapeutic gene editing vs. "designer babies"; balanced arguments. // Dialog: Gentechnik – ja oder nein? // Dijalog: genetsko uređivanje – da ili ne?',
    v: [
      ph('gen düzenleme', 'gene editing // die Genomeditierung // uređivanje gena'),
      n('genom', 'genome // das Genom // genom'),
      adj('kalıtsal', 'hereditary|genetic // erblich // nasljedan'),
      n('embriyo', 'embryo // der Embryo // embrion'),
    ],
    s: [
      s('Gen düzenleme teknikleri, bazı hastalıkların tedavisinde umut veriyor.', 'Gene-editing techniques offer hope in treating some diseases. // Genomeditierung gibt Hoffnung. // Tehnike uređivanja gena daju nadu u liječenju nekih bolesti.', 'Gen düzenleme'),
      s('İnsan genomunun haritası çıkarıldı.', 'The human genome has been mapped. // Das menschliche Genom wurde kartiert. // Mapiran je ljudski genom.', 'genomunun'),
      s('Bazı kalıtsal hastalıklar ailelerde nesilden nesile geçer.', 'Some hereditary diseases pass from generation to generation in families. // Erbkrankheiten. // Neke nasljedne bolesti prenose se s generacije na generaciju.', 'kalıtsal'),
      s('Embriyo üzerinde yapılan değişiklikler, sonraki nesillere aktarılabilir.', 'Changes made to an embryo can be passed on to later generations. // Veränderungen am Embryo. // Promjene na embrionu mogu se prenijeti na sljedeće generacije.', 'Embriyo'),
    ],
    d: dl('Genleri Düzeltmek mi, Tasarlamak mı? // Gene reparieren oder designen? // Popravljati ili dizajnirati gene?', 'Fictional: biology students Deniz and Mirza (from Tuzla) discuss gene editing after a lecture. // Fiktiv. // Izmišljeno.', [
      ['Deniz', 'Bugünkü dersten sonra kafam karıştı. Gen düzenlemeyle ciddi kalıtsal hastalıkları tedavi etmek mümkün olabilirse, buna kim karşı çıkabilir ki?', 'I\'m confused after today\'s lecture. If it becomes possible to treat serious hereditary diseases with gene editing, who could possibly object? // Wer könnte dagegen sein? // Nakon današnjeg predavanja zbunjena sam. Ako uređivanjem gena bude moguće liječiti teške nasljedne bolesti, ko bi mogao biti protiv?'],
      ['Mirza', 'Tedavi konusunda ben de olumlu bakıyorum. Ama hoca iki şeyi ayırdı, hatırlıyor musun? Bir kişinin hücrelerinde yapılan değişiklik başka, embriyoda yapılan değişiklik başka. İkincisi sonraki nesillere geçiyor.', 'I\'m positive about treatment too. But the professor distinguished two things, remember? A change in one person\'s cells is one thing, a change in an embryo is another. The second is passed on to later generations. // Zwei Dinge unterscheiden. // I ja pozitivno gledam na liječenje. Ali profesor je razlikovao dvije stvari, sjećaš se? Promjena u ćelijama jedne osobe je jedno, a promjena na embrionu drugo. Ova druga se prenosi na sljedeće generacije.'],
      ['Deniz', 'Doğru. O zaman henüz doğmamış insanlar adına karar vermiş oluyoruz. Onların onamını alamayız.', 'Right. Then we\'re deciding on behalf of people who haven\'t been born yet. We can\'t get their consent. // Wir können ihre Einwilligung nicht einholen. // Tačno. Onda odlučujemo u ime ljudi koji još nisu rođeni. Ne možemo dobiti njihov pristanak.'],
      ['Mirza', 'Bir de şu var: Bugün hastalığı önlemek için başlayan şey, yarın göz rengi ya da boy seçmeye dönüşebilir. "Tasarım bebek" kaygısı tam da bu.', 'And there\'s this: what starts today to prevent disease could turn into choosing eye colour or height tomorrow. That\'s exactly the "designer baby" concern. // Die Sorge um „Designerbabys“. // I još nešto: ono što danas počinje radi sprečavanja bolesti, sutra se može pretvoriti u biranje boje očiju ili visine. Upravo to je strah od „dizajniranih beba“.'],
      ['Deniz', 'Ama bu bir kaygan zemin argümanı değil mi? Her yeni teknolojiye "kötüye kullanılabilir" diye karşı çıkarsak hiç ilerleyemeyiz.', 'But isn\'t that a slippery-slope argument? If we oppose every new technology because "it could be misused", we\'ll never make progress. // Ein Dammbruchargument? // Ali zar to nije argument klizavog terena? Ako se protivimo svakoj novoj tehnologiji jer „može se zloupotrijebiti“, nikad nećemo napredovati.'],
      ['Mirza', 'Haklısın, yasaklamak tek çözüm değil. Belki de asıl soru "yapılmalı mı?" değil, "hangi sınırlarla, kim denetleyerek ve herkesin eşit erişimiyle yapılmalı?" sorusu. Yoksa bu teknoloji yalnızca zenginlerin ayrıcalığı olur.', 'You\'re right, banning isn\'t the only answer. Maybe the real question isn\'t "should it be done?" but "with what limits, under whose oversight and with equal access for everyone?" Otherwise this technology will become a privilege of the rich. // Mit welchen Grenzen, wer kontrolliert? // U pravu si, zabrana nije jedino rješenje. Možda pravo pitanje nije „treba li to raditi?“, nego „s kojim granicama, pod čijim nadzorom i uz jednak pristup za sve?“ Inače će ta tehnologija postati privilegija bogatih.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Which distinction did the professor make? // Welche Unterscheidung? // Koju razliku je napravio profesor?', ['changes in one person\'s cells vs. changes in an embryo (inherited) // Körperzellen vs. Embryo // promjene u ćelijama osobe i na embrionu', 'cheap vs. expensive treatments // billig vs. teuer // jeftino i skupo liječenje', 'old vs. new hospitals // alt vs. neu // stare i nove bolnice'], 0),
      C('dialogue_comprehension', 'What is Deniz\'s objection to Mirza\'s "designer baby" worry? // Deniz\' Einwand? // Denizin prigovor?', ['it is a slippery-slope argument // ein Dammbruchargument // to je argument klizavog terena', 'designer babies already exist // gibt es schon // već postoje', 'eye colour is not genetic // nicht genetisch // boja očiju nije genetska'], 0),
      K('word_categorization', [['arguments for // dafür // za', ['ciddi kalıtsal hastalıkları tedavi etmek', 'bilimsel ilerleme']], ['concerns // Bedenken // zabrinutosti', ['doğmamış insanların onamı alınamaz', 'tasarım bebek', 'yalnızca zenginlerin ayrıcalığı']]]),
      C('mc_comprehension', 'Where do the two students end up? // Wo landen sie? // Do čega dolaze?', ['at a regulated, fair-access middle position // geregelte Mitte mit gerechtem Zugang // srednji stav: regulisano i pravedno dostupno', 'at a total ban // Totalverbot // potpuna zabrana', 'at "anything goes" // alles erlaubt // sve je dozvoljeno'], 0),
      R('roleplay', 'In a debate club, argue one side ("Embriyoda gen düzenleme yasaklanmalı" or the opposite) for 2 turns, using formal hedged language and responding to a counter-argument. // Argumentiere eine Seite. // Argumentiraj jednu stranu.', [
        ['Moderatör', 'Lütfen pozisyonunuzu ve en güçlü gerekçenizi açıklayın.', 'Please explain your position and your strongest reason. // Ihre Position und Ihr stärkstes Argument. // Molimo objasnite svoj stav i najjači argument.'],
        ['Sen', '…', true],
        ['Rakip', 'Ama bu teknoloji binlerce çocuğu ağır hastalıklardan kurtarabilir. Buna nasıl karşı çıkabilirsiniz?', 'But this technology could save thousands of children from severe diseases. How can you oppose that? // Wie können Sie dagegen sein? // Ali ova tehnologija mogla bi spasiti hiljade djece od teških bolesti. Kako se možete tome protiviti?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Grammar: passive and -mAktAdIr in medical texts – describing procedures, findings and recommendations impersonally; double passive; -mAktA olan. // Grammatik: Passiv und -mAktAdIr in medizinischen Texten. // Gramatika: pasiv i -mAktAdIr u medicinskim tekstovima.',
    v: [
      ph('koruyucu hekimlik', 'preventive medicine // die Präventivmedizin // preventivna medicina'),
      n('salgın', 'epidemic|outbreak // die Epidemie // epidemija'),
      ph('organ nakli', 'organ transplant // die Organtransplantation // transplantacija organa'),
    ],
    s: [
      s('Koruyucu hekimlik, hastalıkları ortaya çıkmadan önlemeyi amaçlar.', 'Preventive medicine aims to prevent diseases before they appear. // Präventivmedizin. // Preventivna medicina ima za cilj spriječiti bolesti prije nego što se pojave.', 'Koruyucu hekimlik'),
      s('Salgın sırasında okullar geçici olarak kapatıldı.', 'During the epidemic, schools were temporarily closed. // Während der Epidemie. // Tokom epidemije škole su privremeno zatvorene.', 'Salgın'),
      s('Organ nakli için bekleyen hasta sayısı her yıl artmaktadır.', 'The number of patients waiting for an organ transplant is increasing every year. // Auf eine Transplantation warten. // Broj pacijenata koji čekaju transplantaciju organa raste svake godine.', 'Organ nakli'),
    ],
    g: gn('tr-g-mektedir-formal', 'Medical texts describe procedures impersonally with the passive: Hastaya lokal anestezi uygulanmıştır. Kan örnekleri alınmış ve laboratuvara gönderilmiştir. Ongoing processes and general findings: -mAktAdIr (Hasta yoğun bakımda takip edilmektedir; Salgının yayılma hızı azalmaktadır). Participle -mAktA olan (currently ongoing): tedavisi sürmekte olan hastalar. Recommendations: … önerilmektedir / … gerekmektedir / … sakıncalıdır (is inadvisable). Combined with modality: … uygulanabilmektedir (can be applied), … görülebilmektedir (may be seen). Avoid piling up too many passives – vary with active forms when the agent matters (Ekibimiz yeni bir yöntem geliştirmiştir). // Passiv für Verfahren (uygulanmıştır, alınmış ve gönderilmiştir), -mAktAdIr für Laufendes, -mAktA olan (laufend), Empfehlungen (önerilmektedir, gerekmektedir, sakıncalıdır), Modalität (uygulanabilmektedir). Nicht zu viele Passive. // Pasiv za postupke (uygulanmıştır, alınmış ve gönderilmiştir), -mAktAdIr za tekuće, -mAktA olan (tekući), preporuke (önerilmektedir, gerekmektedir, sakıncalıdır), modalnost (uygulanabilmektedir). Ne pretjerivati s pasivom.', [
      ['Tedavisi sürmekte olan hastaların ilaçlarını aksatmamaları önem taşımaktadır.', 'It is important that patients whose treatment is ongoing do not miss their medication. // Patienten in laufender Behandlung. // Važno je da pacijenti čije liječenje traje ne preskaču lijekove.'],
      ['Bu yöntem, yalnızca deneyimli merkezlerde uygulanabilmektedir.', 'This method can only be applied in experienced centres. // Kann nur in erfahrenen Zentren angewandt werden. // Ova metoda može se primjenjivati samo u iskusnim centrima.'],
    ]),
    x: [
      I('sentence_transformation', 'Make it a formal passive: "Doktor hastaya ilaç verdi." → Hastaya ilaç … // Formelles Passiv. // Formalni pasiv.', 'verilmiştir|verildi|Hastaya ilaç verilmiştir.'),
      Z('multiple_blanks', 'Kan örnekleri alın___ ve laboratuvara gönderilmiştir. · Hasta yoğun bakımda takip edil___. · Tedavisi sür___ olan hastalar.', ['mış :: mış,dı,ıyor', 'mektedir :: mektedir,di,ecek', 'mekte :: mekte,en,dük']),
      C('correct_sentence_selection', 'Which sentence uses -mAktA olan correctly? // Welcher Satz ist korrekt? // Koja rečenica je ispravna?', ['Araştırması devam etmekte olan ekip, ilk sonuçları paylaştı.', 'Araştırması devam etmekte olur ekip sonuçları paylaştı.', 'Araştırması devam etmektedir ekip paylaştı.'], 0),
      M('word_matching', [['koruyucu hekimlik', 'preventive medicine // Präventivmedizin // preventivna medicina'], ['salgın', 'epidemic // Epidemie // epidemija'], ['organ nakli', 'organ transplant // Organtransplantation // transplantacija organa'], ['sakıncalıdır', 'is inadvisable // ist bedenklich // nije preporučljivo']]),
      O('word_ordering', 'Order: "Regular check-ups are recommended." // Ordne. // Poredaj.', 'Düzenli kontrollerin yapılması önerilmektedir'),
    ],
  },
  8: {
    i: 'Culture: Seljuk and Ottoman hospitals (darüşşifa) – foundations, architecture and care; what is documented and what is told. // Kultur: seldschukische und osmanische Krankenhäuser. // Kultura: seldžučke i osmanske bolnice (darušifa).',
    v: [
      n('darüşşifa', 'historic hospital (lit. "house of healing") // historisches Krankenhaus // darušifa (historijska bolnica)'),
      n('bimarhane', 'historic hospital (esp. for mental illness) // Spital (bes. für psychisch Kranke) // bimarhana (bolnica, posebno za duševne bolesnike)'),
      n('tabip', 'physician (Ottoman/formal) // der Arzt (veraltet) // tabib|ljekar (staro)', { reg: 'formal' }),
      n('vakfiye', 'foundation charter (of a waqf) // die Stiftungsurkunde // vakufnama'),
      ph('müzikle tedavi', 'music therapy // die Musiktherapie // muzikoterapija'),
    ],
    s: [
      s('Darüşşifalar, vakıf gelirleriyle ayakta tutulurdu.', 'Historic hospitals were kept running with foundation income. // Mit Stiftungseinnahmen. // Darušife su se održavale prihodima vakufa.', 'Darüşşifalar'),
      s('Eski kaynaklarda bimarhane kelimesi hastane anlamında da kullanılır.', 'In old sources the word bimarhane is also used in the sense of hospital. // Auch im Sinne von Krankenhaus. // U starim izvorima riječ bimarhana koristi se i u značenju bolnice.', 'bimarhane'),
      s('Saray tabipleri, padişahın sağlığından sorumluydu.', 'The palace physicians were responsible for the sultan\'s health. // Die Hofärzte. // Dvorski ljekari bili su odgovorni za sultanovo zdravlje.', 'tabipleri'),
      s('Vakfiyede, hastalara verilecek yemekler bile ayrıntılı biçimde yazılıydı.', 'In the foundation charter even the meals to be given to patients were written in detail. // In der Stiftungsurkunde. // U vakufnami su čak i obroci za bolesnike bili detaljno opisani.', 'Vakfiyede'),
      s('Bazı kaynaklarda darüşşifalarda müzikle tedavi uygulandığı aktarılır.', 'Some sources report that music therapy was used in historic hospitals. // Musiktherapie wird überliefert. // Neki izvori prenose da se u darušifama primjenjivala muzikoterapija.', 'müzikle tedavi'),
    ],
    c: 'In Seljuk and Ottoman Anatolia, hospitals were called darüşşifa ("house of healing"), şifahane or bimarhane. Most were founded as charitable foundations (vakıf): a founder – often a sultan, a princess or a high official – endowed shops, land or villages whose income paid for doctors, staff, food and medicine; the foundation charter (vakfiye) set out the rules. Several buildings survive. The Gevher Nesibe Darüşşifası in Kayseri (early 13th century) is among the oldest; it is associated with medical teaching and today houses a museum of medical history. The Divriği Great Mosque and Hospital (13th century) in Sivas province, famous for its richly carved stone portals, is on the UNESCO World Heritage List (since 1985). In Edirne, the complex (külliye) of Sultan Bayezid II (late 15th century) included a darüşşifa that today serves as a health museum. Various sources describe the use of music, the sound of water and pleasant scents in the treatment of patients, especially those with mental illness; such accounts are often repeated, and historians discuss how systematically they were applied. Ottoman medicine combined the Greek-Islamic tradition (Hippocrates, Galen, Ibn Sina) with practical experience; from the 19th century onwards, modern medical schools and hospitals on European models were established. In Bosnia, too, Ottoman-era foundations (vakuf) supported public buildings, and words such as vakuf, vakufnama, tabib and hećim belong to the shared vocabulary. // In seldschukischer und osmanischer Zeit hießen Krankenhäuser darüşşifa, şifahane oder bimarhane. Meist waren sie Stiftungen (vakıf); die Stiftungsurkunde (vakfiye) regelte alles. Erhalten sind u. a. die Gevher-Nesibe-Darüşşifa in Kayseri (frühes 13. Jh., heute medizinhistorisches Museum), Moschee und Spital von Divriği (13. Jh., UNESCO-Welterbe seit 1985) und die Darüşşifa im Bayezid-II.-Komplex in Edirne (spätes 15. Jh., heute Gesundheitsmuseum). Quellen beschreiben Musik, Wassergeräusche und Düfte in der Behandlung; wie systematisch das war, wird diskutiert. Osmanische Medizin verband die griechisch-islamische Tradition (Hippokrates, Galen, Ibn Sina) mit Praxis; ab dem 19. Jh. moderne Schulen nach europäischem Vorbild. In Bosnien: vakuf, vakufnama, tabib, hećim. // U seldžučko i osmansko doba bolnice su se zvale darüşşifa, şifahane ili bimarhane. Uglavnom su bile vakufi; vakufnama je propisivala pravila. Sačuvane su npr. darušifa Gevher Nesibe u Kayseriju (rano 13. st., danas muzej historije medicine), džamija i bolnica u Divriğiju (13. st., UNESCO od 1985.) i darušifa u kompleksu Bajazita II. u Edirni (kraj 15. st., danas muzej zdravlja). Izvori opisuju muziku, zvuk vode i mirise u liječenju; koliko je to bilo sistematski, raspravlja se. Osmanska medicina spajala je grčko-islamsku tradiciju (Hipokrat, Galen, Ibn Sina) s praksom; od 19. st. moderne škole po evropskom uzoru. U Bosni: vakuf, vakufnama, tabib, hećim.',
    x: [
      C('mc_comprehension', 'How were most darüşşifas financed? // Wie finanziert? // Kako su finansirane?', ['through charitable foundations (vakıf) // durch Stiftungen // putem vakufa', 'through patient fees // durch Patientengebühren // naplatom od pacijenata', 'through taxes only // nur durch Steuern // samo porezima'], 0),
      M('word_matching', [['Gevher Nesibe', 'Kayseri, early 13th c. // Kayseri, frühes 13. Jh. // Kayseri, rano 13. st.'], ['Divriği', 'UNESCO World Heritage // UNESCO-Welterbe // UNESCO naslijeđe'], ['II. Bayezid Külliyesi', 'Edirne, health museum // Edirne, Gesundheitsmuseum // Edirne, muzej zdravlja'], ['vakfiye', 'foundation charter // Stiftungsurkunde // vakufnama']]),
      C('true_false', 'The text says historians agree that music therapy was applied systematically everywhere. // Historiker sind sich einig? // Historičari se slažu?', TF, 1),
      C('specific_information', 'Which traditions did Ottoman medicine combine? // Welche Traditionen? // Koje tradicije?', ['the Greek-Islamic tradition and practical experience // griechisch-islamische Tradition und Praxis // grčko-islamsku tradiciju i praksu', 'only Chinese medicine // nur chinesische Medizin // samo kinesku medicinu', 'only modern European medicine // nur moderne europäische // samo modernu evropsku'], 0),
      W('open_question', 'Compare a historic darüşşifa with a modern hospital (70–90 words): financing, care, atmosphere. Use at least two formal structures (-mAktAdIr, passive). // Vergleiche alt und neu. // Uporedi staru i modernu bolnicu.', 70, 90, 'Tarihî darüşşifalar çoğunlukla vakıf gelirleriyle finanse edilmekteydi; bu nedenle hastalardan genellikle ücret alınmadığı bilinmektedir. Modern hastaneler ise devlet bütçesi, sigorta sistemleri ya da özel kaynaklarla işletilmektedir. Darüşşifalarda bahçe, su sesi ve müzik gibi unsurlara önem verildiği aktarılmaktadır. Günümüz hastanelerinde teknoloji çok daha gelişmiştir; ne var ki hasta odaklı, sakin bir ortam yaratılması fikri bugün yeniden önem kazanmaktadır.', ['comparison // Vergleich // poređenje', 'formal structures // formelle Strukturen // formalne strukture']),
    ],
  },
  9: {
    i: 'Speaking: explaining a diagnosis – switching from medical register to clear, empathetic language for patients and families (role-play; not medical advice). // Sprechen: eine Diagnose erklären. // Govor: objašnjavanje dijagnoze.',
    v: [
      adj('iyi huylu', 'benign // gutartig // benigni|dobroćudan'),
      vb('rahatlatmak', 'rahatlatıyorum', 'to reassure|to relieve // beruhigen|erleichtern // umiriti|olakšati'),
      ph('tedavi yöntemi', 'treatment method // die Behandlungsmethode // metoda liječenja'),
    ],
    s: [
      s('Tetkik sonuçları, kistin iyi huylu olduğunu gösterdi.', 'The test results showed that the cyst was benign. // Die Zyste ist gutartig. // Rezultati pretraga pokazali su da je cista benigna.', 'iyi huylu'),
      s('Doktorun sakin açıklaması hastayı rahatlattı.', 'The doctor\'s calm explanation reassured the patient. // Beruhigte die Patientin. // Ljekarevo smireno objašnjenje umirilo je pacijenta.', 'rahatlattı'),
      s('Bu hastalık için birkaç farklı tedavi yöntemi var.', 'There are several different treatment methods for this illness. // Mehrere Behandlungsmethoden. // Za ovu bolest postoji nekoliko različitih metoda liječenja.', 'tedavi yöntemi'),
    ],
    x: [
      P('presentation', { q: 'Role-play (fictional, not medical advice): you are a doctor. Explain to a worried patient in clear, warm language (about 60 seconds) that a test shows a benign thyroid nodule that only needs regular check-ups. Avoid jargon, check understanding, invite questions. // Erkläre eine Diagnose verständlich. // Objasni dijagnozu jasno.', m: 'Ayşe Hanım, önce sizi rahatlatmak istiyorum: Sonuçlarınız iyi. Ultrasonda boynunuzdaki tiroit bezinde küçük bir yumru, yani bir nodül görüyoruz. Bu kelime kulağa korkutucu gelebilir, ama yaptığımız tetkikler bu nodülün iyi huylu olduğunu gösteriyor. İyi huylu demek, vücudunuza yayılan ya da tehlikeli bir şey olmadığı anlamına geliyor. Şu an ameliyata ya da ilaca ihtiyacınız yok. Sadece altı ayda bir kontrole gelmenizi istiyorum; nodülün büyüyüp büyümediğine bakacağız. Yutkunmada zorluk ya da boynunuzda şişlik fark ederseniz daha erken gelin. Şimdiye kadar anlattıklarım anlaşılır mıydı? Aklınıza takılan bir soru var mı?', e: ['reassure first // erst beruhigen // prvo umiriti', 'explain jargon // Fachwort erklären // objasniti stručne riječi', 'next steps // nächste Schritte // sljedeći koraci', 'check understanding // Verständnis prüfen // provjeriti razumijevanje'] }),
      C('scenario_decision', 'A patient\'s relative asks: "Kötü bir şey mi var?" Which first sentence is best? // Bester erster Satz? // Najbolja prva rečenica?', ['Anlıyorum, endişelisiniz. Size her şeyi açıkça anlatacağım; önce şunu söyleyeyim: Durum acil değil.', 'Nodüler hiperplazi saptanmıştır, ileri tetkik önerilmektedir.', 'Bilmiyorum, doktor değilim gibi düşünün.'], 0),
      C('mc_comprehension', 'Why should a doctor avoid only using formal medical register with patients? // Warum nicht nur Fachsprache? // Zašto ne samo stručni jezik?', ['patients may not understand and may become more anxious // Patienten verstehen nicht und sorgen sich mehr // pacijenti možda neće razumjeti i bit će zabrinutiji', 'it is grammatically wrong // grammatisch falsch // gramatički pogrešno', 'it is too short // zu kurz // prekratko je'], 0),
      R('guided_conversation', 'Role-play (fictional): you are a pharmacist. A customer asks how to take a newly prescribed medicine and is worried about side effects. Explain clearly, refer to the leaflet and the doctor, and reassure. // Rollenspiel in der Apotheke. // Igra uloga u apoteci.', [
        ['Müşteri', 'Doktor bu ilacı yazdı, ama prospektüsteki yan etkileri okuyunca korktum. Ne yapmalıyım?', 'The doctor prescribed this medicine, but I got scared reading the side effects in the leaflet. What should I do? // Ich habe Angst vor Nebenwirkungen. // Ljekar mi je propisao ovaj lijek, ali kad sam pročitao nuspojave u uputstvu, uplašio sam se. Šta da radim?'],
        ['Sen', '…', true],
        ['Müşteri', 'Peki ilacı yemekten önce mi sonra mı almalıyım?', 'And should I take it before or after meals? // Vor oder nach dem Essen? // A trebam li ga uzimati prije ili poslije jela?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  10: {
    i: 'Chapter review: medical terminology, formal medical register, clinical studies, consent, bioethics, darüşşifa. // Kapitelwiederholung. // Ponavljanje poglavlja.',
    v: [],
    s: [
      s('Bilimsel ilerlemenin insan onuruna saygı çerçevesinde sürdürülmesi gerekmektedir.', 'Scientific progress must be pursued within a framework of respect for human dignity. // Im Rahmen der Achtung der Menschenwürde. // Naučni napredak mora se odvijati u okviru poštovanja ljudskog dostojanstva.', 'gerekmektedir'),
    ],
    x: [
      Z('multiple_blanks', 'Hastada belirgin bir iyileşme gözlen___. · Bu ilacın aç karnına alınması önerilme___. · Kesin ___ için ek tetkik gerekiyor.', ['miştir :: miştir,di,iyor', 'mektedir :: mektedir,miyor,di', 'tanı :: tanı,semptom,salgın']),
      M('word_matching', [['aydınlatılmış onam', 'informed consent // informierte Einwilligung // informisani pristanak'], ['çift kör', 'double-blind // doppelblind // dvostruko slijep'], ['kalıtsal', 'hereditary // erblich // nasljedan'], ['nüks', 'relapse // Rückfall // recidiv'], ['darüşşifa', 'historic hospital // historisches Krankenhaus // darušifa']]),
      C('reverse_translation', 'Regular exercise is associated with better sleep. // Regelmäßiger Sport wird mit besserem Schlaf in Verbindung gebracht. // Redovno vježbanje povezuje se s boljim snom.', ['Düzenli egzersiz, daha iyi uykuyla ilişkilendirilmektedir.', 'Düzenli egzersiz kesinlikle uykuyu iyileştirir.', 'Egzersiz yaparsan uyursun.'], 0),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Bilimsel ilerlemenin insan onuruna saygı çerçevesinde sürdürülmesi gerekmektedir.', { a: 'Bilimsel ilerlemenin insan onuruna saygı çerçevesinde sürdürülmesi gerekmektedir.' }),
      C('listen_select', 'Which register is the speaker using? // Welches Register? // Koji registar?', ['formal medical (leaflet) // formell-medizinisch // formalni medicinski', 'casual conversation // locker // ležeran razgovor', 'poetry // Poesie // poezija'], 0, { a: 'Tedavi süresince alkol kullanılmaması önerilmektedir. Yan etki görülmesi hâlinde doktorunuza başvurunuz.' }),
      W('essay', 'Write a bioethics essay (170–200 words): "Should organ donation be opt-out (everyone is a donor unless they refuse)?" Present arguments on both sides (autonomy, saving lives, trust, family), use formal register and hedging, and conclude with a nuanced position. Avoid invented statistics. // Bioethik-Essay: Widerspruchslösung? // Esej iz bioetike: pretpostavljeni pristanak?', 170, 200, 'Organ nakli bekleyen hasta sayısının yüksekliği, pek çok ülkede bağış sistemlerinin yeniden tartışılmasına yol açmaktadır. Bu tartışmalarda öne çıkan önerilerden biri, açıkça reddetmeyen herkesin bağışçı kabul edildiği "itiraz esaslı" sistemdir.\n\nBu sistemi savunanlar, bağışçı sayısının artmasıyla daha fazla hayat kurtarılabileceğini ileri sürmektedir. Ayrıca pek çok kişinin bağışa olumlu baktığı hâlde kayıt yaptırmadığı, dolayısıyla yeni sistemin bu kişilerin gerçek isteğini daha iyi yansıtabileceği belirtilmektedir.\n\nNe var ki karşı görüştekiler, sessizliğin onam olarak yorumlanmasının kişisel özerkliği zedeleyebileceğini vurgulamaktadır. Bunun yanı sıra, sistemin yeterince anlatılmaması hâlinde sağlık kurumlarına duyulan güvenin azalabileceği ve ailelerin zor bir anda kendilerini dışlanmış hissedebileceği düşünülmektedir.\n\nKanımca itiraz esaslı bir sistem, ancak geniş bir kamu bilgilendirmesi, kolay ve geri alınabilir bir ret mekanizması ve ailelerle saygılı bir iletişimle birlikte uygulandığında etik açıdan savunulabilir hâle gelebilir. Sonuç olarak amaç, hem hayat kurtarmak hem de bireyin kendi bedeni üzerindeki karar hakkını korumak olmalıdır.', ['both sides // beide Seiten // obje strane', 'formal register // formelles Register // formalni registar', 'hedging // Abschwächung // ublažavanje', 'nuanced conclusion // differenziertes Fazit // nijansiran zaključak'], { rubric: ['structure', 'formality', 'coherence', 'task'] }),
    ],
  },
};
module.exports = fin(ch);
