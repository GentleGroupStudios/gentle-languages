const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { fin } = require('./_x');

// C1 c24 — Felsefe ve Etik (hedging-modality). Essay, seminar, dialogues are original/fictional; Yunus Emre & Mevlana facts listed in REVIEW_NOTES.
const ch = {
  1: {
    i: 'Philosophical terms: virtue, conscience, free will, relativism, absolute, value judgement, existence, moral. // Philosophische Begriffe. // Filozofski pojmovi.',
    r: 'etik ikilem oznel nesnel evrensel',
    v: [
      n('erdem', 'virtue // die Tugend // vrlina'),
      n('vicdan', 'conscience // das Gewissen // savjest'),
      ph('özgür irade', 'free will // der freie Wille // slobodna volja'),
      n('görecelik', 'relativism|relativity // der Relativismus|die Relativität // relativizam|relativnost'),
      adj('mutlak', 'absolute // absolut // apsolutan'),
      ph('değer yargısı', 'value judgement // das Werturteil // vrijednosni sud'),
      n('varoluş', 'existence (philosophical) // die Existenz|das Dasein // egzistencija|postojanje'),
      adj('ahlaki', 'moral|ethical // moralisch // moralni'),
    ],
    s: [
      s('Antik filozoflara göre cesaret ve ölçülülük temel erdemlerdendir.', 'According to the ancient philosophers, courage and moderation are among the basic virtues. // Grundtugenden. // Prema antičkim filozofima, hrabrost i umjerenost spadaju u osnovne vrline.', 'erdemlerdendir'),
      s('Vicdanım, bu durumu görmezden gelmeme izin vermiyor.', 'My conscience doesn\'t allow me to ignore this situation. // Mein Gewissen erlaubt es nicht. // Savjest mi ne dozvoljava da ignorišem ovu situaciju.', 'Vicdanım'),
      s('İnsanın gerçekten özgür iradesi var mı, yoksa her şey önceden belirlenmiş mi?', 'Do humans really have free will, or is everything predetermined? // Freier Wille oder Vorherbestimmung? // Ima li čovjek zaista slobodnu volju ili je sve unaprijed određeno?', 'özgür iradesi'),
      s('Ahlaki görecelik, doğru ve yanlışın kültüre göre değiştiğini savunur.', 'Moral relativism holds that right and wrong vary by culture. // Moralischer Relativismus. // Moralni relativizam tvrdi da se ispravno i pogrešno mijenja od kulture do kulture.', 'görecelik'),
      s('Bu konuda mutlak bir doğru olduğunu düşünmüyorum.', 'I don\'t think there is an absolute truth on this matter. // Eine absolute Wahrheit. // Ne mislim da o tome postoji apsolutna istina.', 'mutlak'),
      s('"Bu film kötü" demek bir olgu değil, bir değer yargısıdır.', 'Saying "this film is bad" is not a fact but a value judgement. // Ein Werturteil. // Reći „ovaj film je loš“ nije činjenica, nego vrijednosni sud.', 'değer yargısıdır'),
      s('Varoluşçu düşünürler, insanın varoluşunun özünden önce geldiğini ileri sürer.', 'Existentialist thinkers claim that human existence precedes essence. // Existenz vor Essenz. // Egzistencijalistički mislioci tvrde da čovjekovo postojanje prethodi njegovoj suštini.', 'varoluşunun'),
      s('Bu karar hukuki olarak doğru olabilir, ama ahlaki olarak tartışmalı.', 'This decision may be legally correct but is morally debatable. // Moralisch umstritten. // Ova odluka može biti pravno ispravna, ali je moralno sporna.', 'ahlaki'),
    ],
    x: [
      M('word_matching', [['erdem', 'virtue // Tugend // vrlina'], ['vicdan', 'conscience // Gewissen // savjest'], ['özgür irade', 'free will // freier Wille // slobodna volja'], ['değer yargısı', 'value judgement // Werturteil // vrijednosni sud'], ['mutlak', 'absolute // absolut // apsolutan']]),
      C('vocabulary_in_context', '"Bu şehir çok güzel" cümlesi bir olgu değil, bir ___.', ['değer yargısıdır', 'erdemdir', 'vicdandır'], 0),
      K('word_categorization', [['ethics // Ethik // etika', ['erdem', 'vicdan', 'ahlaki']], ['metaphysics / epistemology // Metaphysik // metafizika', ['varoluş', 'özgür irade', 'görecelik']]]),
      Z('fill_blank', 'Ahlaki ___, evrensel değerlerin varlığını sorgular. · Hiçbir bilgi ___ değildir; hepsi gözden geçirilebilir.', ['görecelik :: görecelik,erdem,vicdan', 'mutlak :: mutlak,ahlaki,özgür']),
      C('antonym_selection', 'Opposite of "mutlak"? // Gegenteil? // Suprotno?', ['göreceli', 'ahlaki', 'evrensel'], 0),
    ],
  },
  2: {
    i: 'Reading: an original essay on freedom and responsibility – hedged claims, abstract nouns, and a balanced conclusion. // Lesen: ein Originalessay über Freiheit und Verantwortung. // Čitanje: originalni esej o slobodi i odgovornosti.',
    v: [
      n('irade', 'will|willpower // der Wille // volja'),
      n('özerklik', 'autonomy // die Autonomie // autonomija'),
      n('belirlenimcilik', 'determinism // der Determinismus // determinizam'),
      n('bilinç', 'consciousness|awareness // das Bewusstsein // svijest'),
    ],
    s: [
      s('Sigarayı bırakmak güçlü bir irade gerektirir.', 'Quitting smoking requires strong willpower. // Starken Willen. // Ostaviti cigarete zahtijeva jaku volju.', 'irade'),
      s('Üniversiteler akademik özerkliklerini korumak istiyor.', 'Universities want to protect their academic autonomy. // Akademische Autonomie. // Univerziteti žele zaštititi svoju akademsku autonomiju.', 'özerkliklerini'),
      s('Belirlenimcilik, her olayın önceki nedenlerin zorunlu sonucu olduğunu savunur.', 'Determinism holds that every event is the necessary result of prior causes. // Determinismus. // Determinizam tvrdi da je svaki događaj nužna posljedica prethodnih uzroka.', 'Belirlenimcilik'),
      s('Çevre bilinci son yıllarda belirgin biçimde arttı.', 'Environmental awareness has clearly increased in recent years. // Umweltbewusstsein. // Ekološka svijest se posljednjih godina primjetno povećala.', 'bilinci'),
    ],
    rd: rd('Özgürlüğün Bedeli', 'essay',
      '(Bu metin kurs için yazılmış özgün bir denemedir; belirli bir filozofun görüşlerini özetlemez.)\n\n"Özgürüm" dediğimizde ne kastediyoruz? İlk bakışta cevap basit görünebilir: İstediğimizi yapabilmek. Ne var ki biraz düşününce bu tanımın yetersiz kaldığı anlaşılıyor. Sabahtan akşama kadar telefonunda vakit geçiren biri de "istediğini yapıyor", ama acaba gerçekten özgür mü?\n\nFelsefe tarihinde özgürlük çoğu zaman iki farklı biçimde ele alınmıştır. Birincisi, dış engellerin yokluğudur: Kimse bizi zorlamıyorsa özgürüz. İkincisi ise iç özgürlüktür, yani insanın kendi iradesiyle, aklıyla ve vicdanıyla seçim yapabilmesi. Bu ikinci anlamda özgürlük, bir durum olmaktan çok bir beceri gibi görünüyor; öğrenilmesi ve geliştirilmesi gereken bir özerklik.\n\nBelirlenimciliği savunanlar ise bu tartışmaya farklı bir soru ekler: Seçimlerimiz gerçekten bize mi ait, yoksa genlerimizin, ailemizin ve toplumun bir ürünü mü? Bu soruya kesin bir yanıt vermek kolay değildir. Bununla birlikte, nedenlerin varlığının sorumluluğu tamamen ortadan kaldırdığını söylemek de pek ikna edici görünmüyor. Yetiştirilme biçimimiz bizi etkiliyor olabilir; ama bu etkinin bilincine vardığımız anda, ona nasıl tepki vereceğimiz konusunda bir seçim alanı açılıyor gibidir.\n\nBelki de özgürlüğün en önemli bedeli budur: sorumluluk. Seçebilen bir varlık, seçimlerinin sonuçlarını da üstlenmek durumundadır. "Başka çarem yoktu" demek bazen doğrudur; ancak çoğu zaman bu cümle, zor bir seçimin yükünden kaçmanın bir yoludur.\n\nSonuç olarak, özgürlük ile sorumluluk birbirinin karşıtı değil, aynı madalyonun iki yüzüdür denebilir. Sorumluluktan kaçan bir özgürlük, kısa süre sonra keyfiliğe; özgürlüğü olmayan bir sorumluluk ise boyun eğmeye dönüşme eğilimindedir. İnsan olmanın zorluğu da güzelliği de belki bu ikisi arasında bir denge kurmaya çalışmaktır.',
      null,
      [
        q('main_idea', 'Denemenin temel savı nedir?', ['Özgürlük ile sorumluluk birbirinden ayrılamaz.', 'İnsan hiçbir zaman özgür değildir.', 'Özgürlük, istediğini yapmaktan ibarettir.'], 0),
        q('mc_comprehension', 'Yazara göre "iç özgürlük" nedir?', ['İnsanın kendi iradesi, aklı ve vicdanıyla seçim yapabilmesi', 'Dış engellerin olmaması', 'Hiç sorumluluk almamak'], 0),
        q('specific_information', 'Belirlenimcilik hangi soruyu gündeme getiriyor?', ['Seçimlerimizin gerçekten bize ait olup olmadığını', 'Telefonun ne kadar kullanılacağını', 'Hangi mesleğin seçileceğini'], 0),
        q('contextual_vocabulary', 'Metinde "keyfilik" ne anlama geliyor?', ['Hiçbir kurala ve sorumluluğa bağlı olmadan davranma', 'Mutluluk ve keyif', 'Dikkatli düşünme'], 0),
        q('mc_comprehension', 'Yazar iddialarını nasıl dile getiriyor?', ['Temkinli ifadelerle ("gibi görünüyor", "denebilir", "belki")', 'Kesin ve mutlak ifadelerle', 'İstatistiklerle'], 0),
        q('true_false', 'Yazara göre "Başka çarem yoktu" cümlesi her zaman yanlıştır.', ['Doğru', 'Yanlış'], 1),
      ],
      [['yetersiz kalmak', 'to fall short // nicht ausreichen // biti nedovoljan'], ['bir ürünü olmak', 'to be a product of // ein Produkt sein von // biti proizvod nečega'], ['bilincine varmak', 'to become aware of // sich bewusst werden // postati svjestan'], ['üstlenmek', 'to take on, assume // übernehmen // preuzeti'], ['keyfilik', 'arbitrariness // Willkür // samovolja'], ['boyun eğmek', 'to submit // sich beugen // pokoriti se']]),
    x: [
      K('word_categorization', [['hedged claim // abgeschwächte Aussage // ublažena tvrdnja', ['bir beceri gibi görünüyor', 'pek ikna edici görünmüyor', 'denebilir', 'dönüşme eğilimindedir']], ['abstract noun // Abstraktum // apstraktna imenica', ['özerklik', 'sorumluluk', 'keyfilik', 'özgürlük']]]),
      C('long_reading', 'How does the author answer the determinist challenge? // Wie antwortet der Autor auf den Determinismus? // Kako autor odgovara na determinizam?', ['becoming aware of influences opens a space for choice // Bewusstsein öffnet Spielraum // svijest o utjecajima otvara prostor za izbor', 'determinism is completely right // Determinismus hat recht // determinizam je potpuno u pravu', 'the question is meaningless // die Frage ist sinnlos // pitanje je besmisleno'], 0),
      M('definition_matching', [['özerklik', 'kendi kurallarıyla, bağımsız karar verebilme'], ['belirlenimcilik', 'her olayın önceki nedenlerce belirlendiği görüşü'], ['bilinç', 'insanın kendini ve çevresini fark etmesi'], ['irade', 'bir şeyi isteme ve seçme gücü']]),
      W('open_question', 'Do you agree with the essay\'s conclusion? Answer in 70–90 words, using at least two hedging expressions (gibi görünüyor, denebilir, olabilir, sanırım …). // Stimmst du zu? // Slažeš li se?', 70, 90, 'Denemenin sonucuna büyük ölçüde katılıyorum. Özgürlük ile sorumluluğun birbirinden ayrılamayacağı bana da makul görünüyor. Ne var ki yazarın, insanın her durumda bir seçim alanı olduğunu varsayması biraz iyimser olabilir. Ağır yoksulluk ya da savaş gibi koşullarda seçeneklerin son derece daraldığı söylenebilir. Bu nedenle sorumluluğu değerlendirirken, kişinin içinde bulunduğu koşulları da hesaba katmamız gerektiğini düşünüyorum.', ['position // Position // stav', 'two hedges // zwei Abschwächungen // dva ublažavanja']),
    ],
  },
  3: {
    i: 'Grammar: abstract nouns with -lIk, -sAl, -cIlIk, -sIzlIk and hedging in philosophical prose. // Grammatik: Abstrakta mit -lIk/-sAl und abschwächende Ausdrücke. // Gramatika: apstraktne imenice s -lIk/-sAl i ublažavanje.',
    v: [
      n('faydacılık', 'utilitarianism // der Utilitarismus // utilitarizam'),
      n('akılcılık', 'rationalism // der Rationalismus // racionalizam'),
      n('deneycilik', 'empiricism // der Empirismus // empirizam'),
    ],
    s: [
      s('Faydacılık, en fazla sayıda insana en fazla mutluluğu sağlayan eylemi doğru kabul eder.', 'Utilitarianism considers right the action that brings the greatest happiness to the greatest number. // Utilitarismus. // Utilitarizam smatra ispravnim djelovanje koje najvećem broju ljudi donosi najviše sreće.', 'Faydacılık'),
      s('Akılcılığa göre bilginin asıl kaynağı akıldır.', 'According to rationalism, the main source of knowledge is reason. // Rationalismus. // Prema racionalizmu, glavni izvor znanja je razum.', 'Akılcılığa'),
      s('Deneycilik ise bilginin deneyimden geldiğini savunur.', 'Empiricism, on the other hand, argues that knowledge comes from experience. // Empirismus. // Empirizam, s druge strane, tvrdi da znanje dolazi iz iskustva.', 'Deneycilik'),
    ],
    g: gn('tr-g-hedging-modality', 'Abstract nouns in philosophical Turkish: -lIk turns adjectives/nouns into qualities or states (özgür → özgürlük, sorumlu → sorumluluk, insan → insanlık, keyfî → keyfilik); -cIlIk forms "-isms" (fayda → faydacılık, akıl → akılcılık, deney → deneycilik, varoluş → varoluşçuluk); -sIzlIk = lack (anlamsızlık, adaletsizlik); -sAl forms adjectives from nouns (toplum → toplumsal, kavram → kavramsal, bilim → bilimsel, ahlak → ahlaki/ahlakî from Arabic). Hedging is essential in this register: … gibi görünüyor, … denebilir, … söylenebilir, … olabilir, … eğilimindedir, kanımca, büyük ölçüde, belli bir ölçüde. Avoid absolute claims (kesinlikle, asla) unless you mean them. // Abstrakta: -lIk (özgürlük), -cIlIk = -ismus (faydacılık), -sIzlIk (anlamsızlık), -sAl Adjektiv (toplumsal). Abschwächung: gibi görünüyor, denebilir, söylenebilir, eğilimindedir, kanımca, büyük ölçüde. // Apstraktne imenice: -lIk (özgürlük), -cIlIk = -izam (faydacılık), -sIzlIk (anlamsızlık), -sAl pridjev (toplumsal). Ublažavanje: gibi görünüyor, denebilir, söylenebilir, eğilimindedir, kanımca, büyük ölçüde.', [
      ['Bu yaklaşım, toplumsal adaletsizliği göz ardı ediyor gibi görünüyor.', 'This approach seems to overlook social injustice. // Scheint soziale Ungerechtigkeit zu übersehen. // Čini se da ovaj pristup zanemaruje društvenu nepravdu.'],
      ['Varoluşçuluk, belli bir ölçüde anlamsızlık duygusuna verilmiş bir yanıt olarak görülebilir.', 'Existentialism can to some extent be seen as a response to a sense of meaninglessness. // Kann gewissermaßen als Antwort gesehen werden. // Egzistencijalizam se donekle može posmatrati kao odgovor na osjećaj besmisla.'],
    ]),
    x: [
      Z('multiple_blanks', 'Akıl → akılcı___ · Toplum → toplum___ · Adalet → adalet___', ['lık :: lık,sal,sız', 'sal :: sal,lık,cı', 'sizlik :: sizlik,sel,çilik']),
      M('word_matching', [['faydacılık', 'utilitarianism // Utilitarismus // utilitarizam'], ['akılcılık', 'rationalism // Rationalismus // racionalizam'], ['deneycilik', 'empiricism // Empirismus // empirizam'], ['varoluşçuluk', 'existentialism // Existentialismus // egzistencijalizam']]),
      I('sentence_transformation', 'Hedge the claim: "Bu teori yanlıştır." → Bu teori … // Abschwächen. // Ublaži.', 'yanlış gibi görünüyor|yanlış olabilir|yanlış görünüyor|yanlış olduğu söylenebilir|bazı açılardan yanlıştır'),
      Z('affix_exercise', 'Hayatın anlam___ duygusu (meaninglessness). · Bilim___ bir yöntem (scientific).', ['sızlığı :: sızlığı,sallığı,cılığı', 'sel :: sel,lik,siz']),
      C('correct_sentence_selection', 'Which sentence is suitably hedged for a philosophy essay? // Welcher Satz ist angemessen abgeschwächt? // Koja je rečenica primjereno ublažena?', ['Bu argüman, belli bir ölçüde ikna edici görünse de bazı varsayımlara dayanıyor.', 'Bu argüman kesinlikle ve tamamen doğrudur.', 'Bu argüman saçma.'], 0),
    ],
  },
  4: {
    i: 'Listening: a (fictional) philosophy seminar – a lecturer and students discuss whether lying is ever justified. // Hören: ein fiktives Philosophieseminar über das Lügen. // Slušanje: izmišljeni seminar iz filozofije o laganju.',
    v: [
      n('önerme', 'proposition|premise // die Aussage|Prämisse // propozicija|premisa'),
      n('çıkarım', 'inference|deduction // die Schlussfolgerung // zaključak|izvod'),
      n('çelişki', 'contradiction // der Widerspruch // protivrječnost|kontradikcija'),
      n('paradoks', 'paradox // das Paradox // paradoks'),
    ],
    s: [
      s('Bu argümanın ilk önermesi tartışmaya açık.', 'The first premise of this argument is open to debate. // Die erste Prämisse. // Prva premisa ovog argumenta je diskutabilna.', 'önermesi'),
      s('Verilerden böyle bir çıkarım yapmak doğru olmaz.', 'It would be wrong to draw such an inference from the data. // Eine solche Schlussfolgerung. // Iz podataka ne bi bilo ispravno izvući takav zaključak.', 'çıkarım'),
      s('Söyledikleriyle yaptıkları arasında açık bir çelişki var.', 'There\'s a clear contradiction between what he says and what he does. // Ein klarer Widerspruch. // Postoji očita protivrječnost između onoga što govori i onoga što radi.', 'çelişki'),
      s('"Bu cümle yalandır" cümlesi ünlü bir paradokstur.', 'The sentence "this sentence is false" is a famous paradox. // Ein berühmtes Paradox. // Rečenica „ova rečenica je laž“ je poznat paradoks.', 'paradokstur'),
    ],
    x: [
      C('extended_listening', 'What is the lecturer\'s conclusion at the end? // Fazit der Dozentin? // Zaključak predavačice?', ['the question is open; both views have strong arguments // offen, beide Seiten stark // pitanje je otvoreno, obje strane imaju jake argumente', 'lying is always wrong // Lügen ist immer falsch // laganje je uvijek pogrešno', 'lying is always right // Lügen ist immer richtig // laganje je uvijek ispravno'], 0, { a: '(Kurgusal bir seminer.) Hoca: Bugünkü sorumuz şu: Yalan söylemek her zaman yanlış mıdır? Bir düşünce deneyiyle başlayalım. Kapınıza bir arkadaşınız geliyor, onu takip eden ve ona zarar vermek isteyen biri de arkasından. O kişi size "Arkadaşın içeride mi?" diye soruyor. Ne yaparsınız? Mert: Yalan söylerim tabii, "Hayır" derim. Bir hayat kurtarmak, doğruyu söylemekten daha önemli. Hoca: Bu, sonuçlara bakan bir yaklaşım; faydacılığa yakın. Elif, sen ne düşünüyorsun? Elif: Ben biraz farklı düşünüyorum. Eğer "duruma göre yalan söylenebilir" önermesini kabul edersek, kimin hangi durumda yalan söyleyeceğine nasıl karar vereceğiz? Bu bir çelişki doğurmuyor mu? Herkes kendi yalanını haklı çıkarabilir. Hoca: Çok yerinde bir itiraz. Ödev etiğini savunan düşünürler de benzer bir çıkarım yapar: Ahlaki kurallar, istisnalarla zayıflatılırsa güvenilirliğini kaybeder. Mert: Ama hocam, kurala sadık kalmak uğruna birinin zarar görmesine izin vermek de paradoksal değil mi? Ahlak insanları korumak için var. Hoca: İşte felsefenin güzelliği burada. İkinizin de güçlü argümanları var ve bu soru yüzyıllardır tartışılıyor. Kesin bir cevap vermek yerine, haftaya her biriniz kendi pozisyonunuzu iki sayfalık bir metinle savunmanızı istiyorum.' }),
      C('specific_information', 'Which approach does Mert\'s answer resemble, according to the lecturer? // Welchem Ansatz ähnelt Merts Antwort? // Kojem pristupu je sličan Mertov odgovor?', ['utilitarianism (looking at consequences) // Utilitarismus // utilitarizam', 'duty ethics // Pflichtethik // etika dužnosti', 'determinism // Determinismus // determinizam'], 0, { a: 'Bu, sonuçlara bakan bir yaklaşım; faydacılığa yakın.' }),
      C('listen_select', 'What is Elif\'s main objection? // Elifs Einwand? // Elifin glavni prigovor?', ['if exceptions are allowed, everyone can justify their own lies // jeder rechtfertigt seine Lügen // svako može opravdati svoju laž', 'lying is illegal // Lügen ist illegal // laganje je nezakonito', 'friends don\'t matter // Freunde zählen nicht // prijatelji nisu važni'], 0, { a: 'Herkes kendi yalanını haklı çıkarabilir.' }),
      C('speaker_intention', '"İşte felsefenin güzelliği burada." The lecturer… // Die Dozentin … // Predavačica…', ['avoids giving a single answer and values the debate // gibt keine einzige Antwort, schätzt die Debatte // izbjegava jedan odgovor i cijeni raspravu', 'criticises both students // kritisiert beide // kritikuje oba studenta', 'ends the course // beendet den Kurs // završava kurs'], 0, { a: 'İşte felsefenin güzelliği burada. İkinizin de güçlü argümanları var.' }),
      I('dictation', 'Write Elif\'s question. // Schreib Elifs Frage. // Napiši Elifino pitanje.', 'Bu bir çelişki doğurmuyor mu?', { a: 'Bu bir çelişki doğurmuyor mu?' }),
    ],
  },
  5: {
    i: 'Writing: an ethical argument – define the question, present a principle, test it with an example and a counter-example, conclude carefully. // Schreiben: ein ethisches Argument. // Pisanje: etički argument.',
    v: [
      vb('temellendirmek', 'temellendiriyorum', 'to substantiate|to ground (an argument) // begründen|fundieren // utemeljiti|obrazložiti'),
      n('hakkaniyet', 'equity|fairness // die Billigkeit|Fairness // pravičnost'),
      ph('insan onuru', 'human dignity // die Menschenwürde // ljudsko dostojanstvo'),
      n('sonuççuluk', 'consequentialism // der Konsequentialismus // konsekvencijalizam'),
    ],
    s: [
      s('İddianızı somut örneklerle temellendirmeniz gerekiyor.', 'You need to substantiate your claim with concrete examples. // Begründen Sie Ihre Behauptung. // Svoju tvrdnju morate obrazložiti konkretnim primjerima.', 'temellendirmeniz'),
      s('Mahkeme, kararında hakkaniyet ilkesini gözetti.', 'In its decision the court observed the principle of equity. // Prinzip der Billigkeit. // Sud je u svojoj odluci vodio računa o načelu pravičnosti.', 'hakkaniyet'),
      s('İnsan onuru, hiçbir koşulda pazarlık konusu yapılamaz.', 'Human dignity can never be a matter for bargaining. // Die Menschenwürde ist unverhandelbar. // O ljudskom dostojanstvu se ni pod kojim uslovima ne može pregovarati.', 'İnsan onuru'),
      s('Sonuççuluk, bir eylemin değerini yalnızca sonuçlarına göre ölçer.', 'Consequentialism measures the value of an action only by its consequences. // Konsequentialismus. // Konsekvencijalizam mjeri vrijednost djelovanja samo po njegovim posljedicama.', 'Sonuççuluk'),
    ],
    x: [
      O('sentence_ordering', 'Order the ethical argument. // Ordne das Argument. // Poredaj argument.', 'Soru şu: Hayvanlar üzerinde ilaç denemeleri ahlaken kabul edilebilir mi? || Bir ilke olarak, gereksiz acıya yol açmanın yanlış olduğunu kabul edebiliriz. || Ne var ki bazı denemeler, milyonlarca insanın hayatını kurtaran ilaçların geliştirilmesini sağlamıştır. || Bu nedenle sorun, denemelerin tamamen yasaklanması değil, acının en aza indirilmesi ve alternatiflerin geliştirilmesi olabilir.'),
      C('mc_comprehension', 'What is the purpose of a counter-example in an ethical argument? // Zweck eines Gegenbeispiels? // Svrha protuprimjera?', ['to test whether the principle holds in all cases // Prinzip prüfen // provjeriti vrijedi li načelo u svim slučajevima', 'to confuse the reader // verwirren // zbuniti čitaoca', 'to make the text longer // verlängern // produžiti tekst'], 0),
      Z('fill_blank', 'Görüşünüzü sağlam kanıtlarla ___ gerekir. · Her insan, yalnızca insan olduğu için ___ onuruna sahiptir.', ['temellendirmeniz :: temellendirmeniz,yadsımanız,kaçırmanız', 'insan :: insan,hukuk,ahlak']),
      W('essay', 'Write an ethical argument (150–180 words): "Is it acceptable to break a promise to help a stranger?" Present a principle, an example, a counter-example, and a hedged conclusion. // Ethisches Argument. // Etički argument.', 150, 180, 'Söz tutmak, toplumsal güvenin temel taşlarından biri olarak görülür. Verdiğimiz sözü tutmazsak, insanlar bize güvenmemeye başlar; bu da ilişkilerin zayıflamasına yol açar. Bu açıdan bakıldığında sözünü bozmak ilke olarak yanlıştır.\n\nNe var ki şu durumu düşünelim: Bir arkadaşıma saat altıda buluşacağımıza söz verdim. Yolda, yere düşmüş ve yardıma ihtiyacı olan yaşlı birini görüyorum. Ona yardım edersem randevuya geç kalacağım. Böyle bir durumda sözümü tutmak için yardım etmemek, insan onurunu hiçe saymak gibi görünüyor.\n\nKarşı bir örnek de verilebilir: Eğer "daha önemli bir şey çıkarsa söz bozulabilir" ilkesini kabul edersek, herkes kendi önceliklerini bahane edebilir. Bu da sözün değerini azaltabilir.\n\nKanımca çözüm, istisnayı açık ve sınırlı tutmaktır: Ciddi bir zarar ya da tehlike söz konusuysa söz bozulabilir; ama bu durumda karşı tarafa açıklama yapmak ve özür dilemek de bir sorumluluktur.', ['principle // Prinzip // načelo', 'example & counter-example // Beispiel & Gegenbeispiel // primjer i protuprimjer', 'hedged conclusion // abgeschwächtes Fazit // ublažen zaključak'], { rubric: ['structure', 'coherence', 'grammar', 'task'] }),
    ],
  },
  6: {
    i: 'Dialogue: the trolley problem – two friends discuss the famous thought experiment and a modern version with self-driving cars. // Dialog: das Trolley-Problem. // Dijalog: problem tramvaja.',
    v: [
      ph('ahlaki ikilem', 'moral dilemma // das moralische Dilemma // moralna dilema'),
      ph('düşünce deneyi', 'thought experiment // das Gedankenexperiment // misaoni eksperiment'),
      ph('feda etmek', 'to sacrifice // opfern // žrtvovati'),
      n('makas', 'railway switch|points (also scissors) // die Weiche (auch Schere) // skretnica (i makaze)'),
    ],
    s: [
      s('Doktor, iki hastadan hangisini önce tedavi edeceği konusunda ahlaki bir ikilemle karşılaştı.', 'The doctor faced a moral dilemma about which of two patients to treat first. // Ein moralisches Dilemma. // Ljekar se suočio s moralnom dilemom koga od dvoje pacijenata da prvo liječi.', 'ahlaki bir ikilemle'),
      s('Filozoflar, sezgilerimizi sınamak için düşünce deneyleri kullanır.', 'Philosophers use thought experiments to test our intuitions. // Gedankenexperimente. // Filozofi koriste misaone eksperimente da testiraju naše intuicije.', 'düşünce deneyleri'),
      s('Kariyerini ailesi için feda etti.', 'She sacrificed her career for her family. // Opferte ihre Karriere. // Žrtvovala je karijeru zbog porodice.', 'feda etti'),
      s('Makasçı, treni yan hatta yönlendirmek için makası değiştirdi.', 'The pointsman changed the switch to send the train onto the side track. // Stellte die Weiche um. // Skretničar je prebacio skretnicu da preusmjeri voz na sporedni kolosijek.', 'makası'),
    ],
    d: dl('Tramvay Sorunu // Das Trolley-Problem // Problem tramvaja', 'Fictional: philosophy students Kaan and Amina (from Sarajevo) discuss the trolley problem over coffee. // Fiktiv. // Izmišljeno.', [
      ['Kaan', 'Amina, dünkü derste anlatılan tramvay sorununu düşündün mü? Freni bozuk bir tramvay beş kişiye doğru gidiyor. Makası değiştirirsen yan hatta tek bir kişiye çarpacak. Değiştirir miydin?', 'Amina, have you thought about the trolley problem from yesterday\'s class? A trolley with broken brakes is heading towards five people. If you change the switch, it will hit a single person on the side track. Would you change it? // Würdest du die Weiche umstellen? // Amina, jesi li razmišljala o problemu tramvaja s jučerašnjeg predavanja? Tramvaj s pokvarenim kočnicama ide prema petero ljudi. Ako prebaciš skretnicu, udarit će jednu osobu na sporednom kolosijeku. Bi li prebacila?'],
      ['Amina', 'Sanırım değiştirirdim. Beş hayat bir hayattan fazla, bu açık gibi görünüyor. Ama itiraf edeyim, emin değilim. O bir kişiyi ben seçmiş olurum.', 'I think I would. Five lives are more than one; that seems obvious. But I admit I\'m not sure. I\'d be the one choosing that one person. // Ich hätte ihn gewählt. // Mislim da bih prebacila. Pet života je više od jednog, to se čini očitim. Ali priznajem, nisam sigurna. Ja bih bila ta koja bira tu jednu osobu.'],
      ['Kaan', 'İşte ahlaki ikilem tam burada. Peki ikinci versiyon: Makas yok. Tramvayı durdurmanın tek yolu, köprüdeki iri bir adamı rayların üzerine itmek. Sayılar aynı: bir kişi feda edilir, beş kişi kurtulur.', 'That\'s exactly where the moral dilemma lies. Now the second version: there\'s no switch. The only way to stop the trolley is to push a large man off a bridge onto the tracks. The numbers are the same: one is sacrificed, five are saved. // Gleiche Zahlen. // Upravo tu je moralna dilema. A druga verzija: nema skretnice. Jedini način da se tramvaj zaustavi je gurnuti krupnog čovjeka s mosta na šine. Brojke su iste: jedan se žrtvuje, petero se spašava.'],
      ['Amina', 'Hayır, onu asla yapmazdım! Ama neden? Sonuç aynı… Galiba fark şu: Birini bilerek bir araç gibi kullanmak, insan onuruna aykırı geliyor.', 'No, I\'d never do that! But why? The result is the same… I suppose the difference is this: deliberately using someone as a tool feels contrary to human dignity. // Gegen die Menschenwürde. // Ne, to nikad ne bih uradila! Ali zašto? Rezultat je isti… Valjda je razlika u tome što namjerno koristiti nekoga kao sredstvo izgleda suprotno ljudskom dostojanstvu.'],
      ['Kaan', 'Hoca da bunu söyledi: Bu düşünce deneyi, sadece sonuca bakmadığımızı, eylemin biçimini de önemsediğimizi gösteriyor. Bugün aynı soru sürücüsüz arabalar için soruluyor. Bir kaza kaçınılmazsa yazılım kimi korumalı?', 'That\'s what the professor said: this thought experiment shows that we don\'t only look at the result but also care about the form of the action. Today the same question is asked about self-driving cars. If an accident is unavoidable, whom should the software protect? // Selbstfahrende Autos. // To je i profesor rekao: ovaj misaoni eksperiment pokazuje da ne gledamo samo rezultat, nego nam je važan i oblik djelovanja. Danas se isto pitanje postavlja za samovozeće automobile. Ako je nesreća neizbježna, koga softver treba zaštititi?'],
      ['Amina', 'Bu artık bir düşünce deneyi değil, bir mühendislik sorusu. Belki de en dürüst cevap şu: Bu kararı tek bir şirketin değil, toplumun birlikte, şeffaf biçimde tartışması gerekiyor.', 'That\'s no longer a thought experiment; it\'s an engineering question. Maybe the most honest answer is this: society as a whole, not a single company, needs to discuss this decision transparently. // Die Gesellschaft muss das diskutieren. // To više nije misaoni eksperiment, nego inženjersko pitanje. Možda je najiskreniji odgovor ovo: o toj odluci treba transparentno da raspravlja cijelo društvo, a ne jedna firma.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Why does Amina refuse to push the man, even though the numbers are the same? // Warum stößt Amina den Mann nicht? // Zašto Amina ne bi gurnula čovjeka?', ['using someone as a tool seems contrary to human dignity // gegen die Menschenwürde // korištenje nekoga kao sredstva suprotno je dostojanstvu', 'she doesn\'t care about the five // die fünf sind egal // nije joj stalo do petero', 'the bridge is too high // die Brücke ist zu hoch // most je previsok'], 0),
      C('dialogue_comprehension', 'What modern version do they mention? // Welche moderne Version? // Koju modernu verziju spominju?', ['software decisions in self-driving cars // Software in selbstfahrenden Autos // softver u samovozećim automobilima', 'train timetables // Fahrpläne // redovi vožnje', 'medical tests // medizinische Tests // medicinski testovi'], 0),
      K('word_categorization', [['hedging // Abschwächung // ublažavanje', ['Sanırım değiştirirdim', 'açık gibi görünüyor', 'Galiba fark şu', 'Belki de en dürüst cevap']], ['firm statement // feste Aussage // čvrst stav', ['onu asla yapmazdım', 'Bu artık bir düşünce deneyi değil']]]),
      C('mc_comprehension', 'What does the comparison of the two versions show, according to Kaan\'s professor? // Was zeigt der Vergleich? // Šta pokazuje poređenje?', ['we judge not only results but also how an action is done // nicht nur Ergebnisse zählen // ne sudimo samo po rezultatu, nego i po načinu', 'numbers are all that matter // nur Zahlen zählen // samo brojke su važne', 'philosophy is useless // Philosophie ist nutzlos // filozofija je beskorisna'], 0),
      R('roleplay', 'A friend presents you with a dilemma: "A doctor can save five patients by using the organs of one healthy visitor. Should she?" Give your view with hedges, explain your reasoning, and respond to the counter-argument. // Antworte auf ein Dilemma. // Odgovori na dilemu.', [
        ['Arkadaş', 'Sana bir ikilem: Bir doktor, sağlıklı bir ziyaretçinin organlarıyla beş hastayı kurtarabilir. Bunu yapmalı mı?', 'A dilemma for you: a doctor could save five patients with the organs of one healthy visitor. Should she do it? // Sollte sie es tun? // Dilema za tebe: ljekarka može spasiti pet pacijenata organima jednog zdravog posjetioca. Treba li to uraditi?'],
        ['Sen', '…', true],
        ['Arkadaş', 'Ama tramvay sorununda makası değiştirirdin. Bu çelişki değil mi?', 'But you\'d change the switch in the trolley problem. Isn\'t that a contradiction? // Ist das kein Widerspruch? // Ali u problemu tramvaja bi prebacio skretnicu. Zar to nije protivrječnost?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Grammar: hypothetical reasoning – diyelim ki, farz edelim ki, -sAydI … -Ir/-IrdI, -mIş olsaydı, and hedged conclusions. // Grammatik: hypothetisches Denken. // Gramatika: hipotetičko rasuđivanje.',
    v: [
      ph('farz etmek', 'to suppose|to assume // annehmen // pretpostaviti'),
      ph('diyelim ki', 'let\'s say|suppose // sagen wir|angenommen // recimo da|uzmimo da'),
      n('olgu', 'fact|phenomenon // die Tatsache|das Phänomen // činjenica|pojava'),
      n('hakikat', 'truth (formal) // die Wahrheit // istina (formalno)', { reg: 'formal' }),
    ],
    s: [
      s('Farz edelim ki bütün insanlar aynı dili konuşuyor; çeviri sorunu ortadan kalkar mıydı?', 'Let\'s suppose all humans spoke the same language; would the problem of translation disappear? // Angenommen … // Pretpostavimo da svi ljudi govore isti jezik; bi li problem prevođenja nestao?', 'Farz edelim ki'),
      s('Diyelim ki bir milyon liran var; ilk olarak ne yapardın?', 'Let\'s say you had a million lira; what would you do first? // Sagen wir … // Recimo da imaš milion lira; šta bi prvo uradio?', 'Diyelim ki'),
      s('İklimin değiştiği bir olgudur; tartışılan, ne yapılacağıdır.', 'That the climate is changing is a fact; what is debated is what to do. // Eine Tatsache. // Da se klima mijenja je činjenica; o tome šta učiniti se raspravlja.', 'olgudur'),
      s('Filozof, hayatını hakikati aramaya adadı.', 'The philosopher devoted his life to the search for truth. // Der Suche nach der Wahrheit. // Filozof je život posvetio traženju istine.', 'hakikati'),
    ],
    g: gn('tr-g-hedging-modality', 'Hypothetical reasoning: introduce a scenario with Diyelim ki / Farz edelim ki / Varsayalım ki (+ present or -sA): Diyelim ki herkes vergi ödemiyor. Present unreal: -sA + -Ir/-IrdI (Herkes yalan söylese, güven kalmazdı). Past unreal: -sAydI / -mIş olsaydı + -IrdI / -mIş olurdu (O gün gitseydim, onu görürdüm). Thought-experiment questions: Ne yapardın? Bu durumda ne olurdu? Then draw hedged conclusions: Bu durumda … olurdu diye düşünüyorum; … gibi bir sonuca varılabilir; … ihtimali yüksek görünüyor. Distinguish facts (olgu) from hypotheses (varsayım) and value judgements (değer yargısı). // Szenario: Diyelim ki / Farz edelim ki / Varsayalım ki. Irreal Gegenwart: -sA + -IrdI; irreal Vergangenheit: -sAydI / -mIş olsaydı + -IrdI. Vorsichtige Schlüsse: … diye düşünüyorum, … sonucuna varılabilir. Fakt vs. Hypothese vs. Werturteil. // Scenarij: Diyelim ki / Farz edelim ki / Varsayalım ki. Nestvarna sadašnjost: -sA + -IrdI; nestvarna prošlost: -sAydI / -mIş olsaydı + -IrdI. Oprezni zaključci: … diye düşünüyorum, … sonucuna varılabilir. Činjenica vs. hipoteza vs. vrijednosni sud.', [
      ['Farz edelim ki ölümsüzüz; o zaman hayatın anlamı değişir miydi?', 'Let\'s suppose we were immortal; would the meaning of life change then? // Angenommen, wir wären unsterblich … // Pretpostavimo da smo besmrtni; bi li se onda smisao života promijenio?'],
      ['O kararı vermemiş olsaydık, bugün çok farklı bir yerde olurduk.', 'If we hadn\'t made that decision, we would be somewhere very different today. // Wenn wir nicht entschieden hätten … // Da nismo donijeli tu odluku, danas bismo bili na sasvim drugom mjestu.'],
    ]),
    x: [
      Z('multiple_blanks', '___ ki herkes aynı maaşı alıyor; ne olurdu? · Herkes doğruyu söyle___, dünya daha güvenli olurdu. · O gün gel___, onu görürdün.', ['Diyelim :: Diyelim,Gerçi,Hatta', 'se :: se,di,miş', 'seydin :: seydin,din,irsin']),
      K('word_categorization', [['fact (olgu) // Tatsache // činjenica', ['Su yüz derecede kaynar (deniz seviyesinde).', 'Türkiye\'nin başkenti Ankara\'dır.']], ['hypothesis // Hypothese // hipoteza', ['Farz edelim ki para olmasaydı.', 'Diyelim ki herkes aynı dili konuşuyor.']], ['value judgement // Werturteil // vrijednosni sud', ['En güzel şehir İstanbul\'dur.']]]),
      I('sentence_transformation', 'Make it a past unreal conditional: "Erken kalkmadım, treni kaçırdım." → Erken … // Irrealis der Vergangenheit. // Nestvarna prošlost.', 'kalksaydım treni kaçırmazdım|kalkmış olsaydım treni kaçırmazdım|kalksaydım, treni kaçırmazdım|Erken kalksaydım treni kaçırmazdım.'),
      C('mc_comprehension', 'Which sentence draws a hedged conclusion from a thought experiment? // Welcher Satz zieht einen vorsichtigen Schluss? // Koja rečenica izvodi oprezan zaključak?', ['Bu durumda insanların kuralları daha az önemseyeceği sonucuna varılabilir.', 'Bu durumda kesinlikle herkes kuralları çiğner.', 'Bu durum hiçbir şey ifade etmez.'], 0),
      W('open_question', 'Answer a thought experiment (60–80 words): "Diyelim ki bir hap, size hiç acı çekmeden mutlu bir hayat sunuyor, ama hayatınızın geri kalanını bir makineye bağlı geçireceksiniz. Kabul eder miydiniz?" Use hypothetical forms and hedges. // Antworte auf das Gedankenexperiment. // Odgovori na misaoni eksperiment.', 60, 80, 'Sanırım bu teklifi kabul etmezdim. Hiç acı çekmeden yaşamak ilk bakışta cazip görünse de, gerçek ilişkilerin ve gerçek başarıların yerini hiçbir yapay mutluluk tutamazmış gibi geliyor bana. Eğer bir makineye bağlı yaşasaydım, mutlu olsam bile bu mutluluğun bana ait olmadığını hissederdim. Belki de insan için önemli olan sadece mutlu olmak değil, hakikatle temas hâlinde olmaktır.', ['hypothetical forms // hypothetische Formen // hipotetički oblici', 'hedges // Abschwächung // ublažavanja']),
    ],
  },
  8: {
    i: 'Culture: Yunus Emre and Mevlana – two great figures of Anatolian Sufi poetry and humanism. // Kultur: Yunus Emre und Mevlana. // Kultura: Yunus Emre i Mevlana.',
    v: [
      n('tasavvuf', 'Sufism // der Sufismus // tesavvuf|sufizam'),
      n('mutasavvıf', 'Sufi (thinker/poet) // der Sufi // sufija|tesavvufski mislilac'),
      n('mesnevi', 'mathnawi (long poem in rhyming couplets) // das Mathnawi // mesnevija'),
      n('derviş', 'dervish // der Derwisch // derviš'),
      ph('kâmil insan', 'the perfect / mature human being (Sufi ideal) // der vollkommene Mensch // savršen čovjek (insan-i kamil)'),
    ],
    s: [
      s('Tasavvuf, Tanrı\'ya sevgi yoluyla yaklaşmayı öğütleyen mistik bir gelenektir.', 'Sufism is a mystical tradition that advises approaching God through love. // Eine mystische Tradition. // Tesavvuf je mistična tradicija koja savjetuje približavanje Bogu putem ljubavi.', 'Tasavvuf'),
      s('Yunus Emre, Anadolu\'nun en sevilen mutasavvıf şairlerinden biridir.', 'Yunus Emre is one of Anatolia\'s most beloved Sufi poets. // Einer der beliebtesten Sufi-Dichter. // Yunus Emre je jedan od najomiljenijih sufijskih pjesnika Anadolije.', 'mutasavvıf'),
      s('Mevlana\'nın Mesnevi\'si, kısa hikâyeler aracılığıyla derin düşünceler aktarır.', 'Rumi\'s Mathnawi conveys deep ideas through short stories. // Das Mathnawi. // Mevlanina Mesnevija prenosi duboke misli kroz kratke priče.', 'Mesnevi'),
      s('Dervişler, sema töreninde beyaz tennureleriyle dönerler.', 'In the sema ceremony the dervishes whirl in their white robes. // Derwische drehen sich. // Derviši se u semi okreću u bijelim tenurama.', 'Dervişler'),
      s('Tasavvufta amaç, nefsini terbiye ederek kâmil insan olmaktır.', 'In Sufism the aim is to become a perfect human being by disciplining the self. // Der vollkommene Mensch. // U tesavvufu je cilj postati savršen čovjek odgajajući svoj nefs.', 'kâmil insan'),
    ],
    c: 'Yunus Emre (c. 13th–14th century; exact dates are uncertain) is a folk poet of Anatolia whose poems, written in simple, clear Turkish rather than the Persian or Arabic preferred by many contemporary scholars, are still widely known and sung as hymns (ilahi). His central themes are divine love, human equality and humility; a famous line, "Yaratılanı severiz, Yaratan\'dan ötürü" (We love the created for the sake of the Creator), is often quoted as a summary of Anatolian humanism. He is also valued in the history of the Turkish language as an early master of literary Turkish. Mevlana Celaleddin Rumi (1207–1273) was born in Balkh (in today\'s Afghanistan), and after long travels his family settled in Konya, where he taught and died. He wrote mainly in Persian; his best-known work is the Mesnevi (Masnavi), a vast poem of stories and reflections. His followers founded the Mevlevi order, known for the sema ceremony of the whirling dervishes, which was inscribed on UNESCO\'s Intangible Cultural Heritage list in 2008. The famous invitation "Gel, gel, ne olursan ol yine gel" is widely attributed to Mevlana, but scholars point out that it is not found in his authenticated works – a good example of why sources should be checked. Both figures are honoured today well beyond religious circles, as symbols of tolerance and love; at the same time, their works are part of a religious tradition, and people relate to them in different ways – devotionally, culturally or literarily. Sufi orders also left traces in Bosnia (tekke in Blagaj, for example), and words like derviş, tekke and ilahi are familiar to Bosnian speakers. // Yunus Emre (ca. 13./14. Jh., Daten unsicher) dichtete in schlichtem Türkisch; Themen: göttliche Liebe, Gleichheit, Demut. Bekannt: „Yaratılanı severiz, Yaratan\'dan ötürü“. Wichtig für die Geschichte des literarischen Türkisch. Mevlana Celaleddin Rumi (1207–1273), geboren in Balch, lebte und starb in Konya, schrieb meist persisch; Hauptwerk Mesnevi. Mevlevi-Orden, Sema-Zeremonie (UNESCO 2008). „Gel, gel, ne olursan ol yine gel“ wird ihm zugeschrieben, findet sich aber nicht in seinen gesicherten Werken. Beide gelten als Symbole von Toleranz und Liebe; zugleich Teil einer religiösen Tradition. Sufi-Spuren auch in Bosnien (z. B. Tekke in Blagaj). // Yunus Emre (oko 13/14. st., datumi nesigurni) pisao je jednostavnim turskim; teme: božanska ljubav, jednakost, skromnost. Poznat stih: „Yaratılanı severiz, Yaratan\'dan ötürü“. Važan za historiju književnog turskog. Mevlana Dželaluddin Rumi (1207–1273), rođen u Balhu, živio i umro u Konyi, pisao uglavnom na perzijskom; glavno djelo Mesnevija. Mevlevijski red, sema (UNESCO 2008). „Gel, gel, ne olursan ol yine gel“ mu se pripisuje, ali se ne nalazi u njegovim provjerenim djelima. Obojica su simboli tolerancije i ljubavi; istovremeno dio vjerske tradicije. Sufijski tragovi i u Bosni (npr. tekija u Blagaju).',
    x: [
      C('mc_comprehension', 'Why is Yunus Emre important for the Turkish language? // Warum wichtig für das Türkische? // Zašto je važan za turski jezik?', ['he wrote in simple, clear Turkish // in schlichtem Türkisch // pisao je jednostavnim, jasnim turskim', 'he wrote only in Persian // nur persisch // pisao samo na perzijskom', 'he invented the alphabet // erfand das Alphabet // izmislio je alfabet'], 0),
      C('true_false', 'According to the text, "Gel, gel, ne olursan ol yine gel" is definitely found in Mevlana\'s authenticated works. // In seinen gesicherten Werken? // U provjerenim djelima?', TF, 1),
      M('word_matching', [['Mesnevi', 'Mevlana\'s major work // Mevlanas Hauptwerk // Mevlanino glavno djelo'], ['sema', 'ceremony of the whirling dervishes // Zeremonie der Derwische // ceremonija derviša'], ['ilahi', 'hymn // Hymne // ilahija'], ['Konya', 'where Mevlana lived and died // wo Mevlana lebte // gdje je Mevlana živio']]),
      C('specific_information', 'In which language did Mevlana mainly write? // In welcher Sprache? // Na kojem jeziku?', ['Persian // Persisch // perzijski', 'Turkish // Türkisch // turski', 'Arabic only // nur Arabisch // samo arapski'], 0),
      W('open_question', 'Explain in 60–80 words what the line "Yaratılanı severiz, Yaratan\'dan ötürü" means to you, or how a similar idea is expressed in your culture. Use at least one hedge. // Erkläre die Zeile. // Objasni stih.', 60, 80, 'Bu dize bana, sevginin ayrım gözetmemesi gerektiğini anlatıyor gibi geliyor. Yunus Emre, insanları kökenlerine ya da inançlarına göre değil, yalnızca var oldukları için sevmeyi öğütlüyor olabilir. Bosna\'da da komşuluk ve misafirperverlik, farklı inançlardan insanları bir arada tutan değerler olarak görülür. Belki de bu dizenin bugün hâlâ sevilmesinin nedeni, her dönemde ihtiyaç duyduğumuz bir hoşgörüyü dile getirmesidir.', ['interpretation // Deutung // tumačenje', 'hedge // Abschwächung // ublažavanje']),
    ],
  },
  9: {
    i: 'Speaking: defending a position – stating a thesis, giving reasons, anticipating objections, staying objective and fair. // Sprechen: eine Position verteidigen. // Govor: odbrana stava.',
    v: [
      adj('savunulabilir', 'defensible|tenable // vertretbar // odbranjiv|održiv'),
      n('nesnellik', 'objectivity // die Objektivität // objektivnost'),
      n('tarafsızlık', 'impartiality|neutrality // die Unparteilichkeit // nepristrasnost'),
    ],
    s: [
      s('Bu görüş savunulabilir, ama tek doğru değil.', 'This view is defensible, but it\'s not the only correct one. // Vertretbar. // Ovo gledište je odbranjivo, ali nije jedino ispravno.', 'savunulabilir'),
      s('Bilimsel araştırmada nesnellik temel bir ilkedir.', 'Objectivity is a basic principle in scientific research. // Objektivität. // Objektivnost je osnovno načelo u naučnom istraživanju.', 'nesnellik'),
      s('Hakemin tarafsızlığı maç boyunca tartışıldı.', 'The referee\'s impartiality was debated throughout the match. // Unparteilichkeit. // O nepristrasnosti sudije raspravljalo se tokom cijele utakmice.', 'tarafsızlığı'),
    ],
    x: [
      P('presentation', { q: 'Defend a position (about 90 seconds): "Hayvanların da hakları olmalı mı?" State your thesis, give two reasons, anticipate one objection and answer it, and conclude with a hedge. // Verteidige eine Position. // Odbrani stav.', m: 'Bence hayvanların da belirli hakları olmalı. Bu görüşü iki nedenle savunuyorum. Birincisi, hayvanların acı çekebildiği bilimsel bir olgu. Acı çekebilen bir varlığa gereksiz yere acı vermek, ahlaki açıdan savunulabilir görünmüyor. İkincisi, hayvanlara nasıl davrandığımız, insanlara nasıl davrandığımızı da etkileyebilir; şiddete alışmak, empatiyi zayıflatabilir. Elbette şöyle bir itiraz gelebilir: "Hak, sorumluluk alabilen varlıklar içindir; hayvanlar sorumluluk alamaz." Bu itirazın bir haklılık payı var. Ne var ki bebeklerin de sorumluluk alamadığını, ama onlara haklar tanıdığımızı unutmamak gerekir. Dolayısıyla hak, sorumluluktan çok korunma ihtiyacına dayanabilir. Kanımca hayvanlara insanlarla aynı hakları vermek gerekmiyor; ama en azından acıdan korunma hakkının tanınması, adil bir başlangıç olur.', e: ['thesis // These // teza', 'two reasons // zwei Gründe // dva razloga', 'objection & answer // Einwand & Antwort // prigovor i odgovor', 'hedged conclusion // abgeschwächtes Fazit // ublažen zaključak'] }),
      C('appropriate_response', 'Someone says your argument is "completely subjective". The most objective reply: // Objektivste Antwort: // Najobjektivniji odgovor:', ['Haklı olabilirsiniz; bu yüzden görüşümü desteklemek için verilere dayalı şu iki nedeni sunmak istiyorum.', 'Hayır, siz subjektifsiniz!', 'Bu konuyu konuşmak istemiyorum.'], 0),
      P('read_aloud', { t: 'Bu itirazın bir haklılık payı var; ne var ki vardığı sonuç bana savunulabilir görünmüyor.' }),
      R('guided_conversation', 'In a seminar, defend the position that "lying to protect someone\'s feelings is sometimes acceptable". The lecturer challenges you twice. // Verteidige eine Position im Seminar. // Odbrani stav na seminaru.', [
        ['Hoca', 'Birinin duygularını korumak için yalan söylemenin bazen kabul edilebilir olduğunu düşünüyorsunuz. Gerekçeniz nedir?', 'You think lying to protect someone\'s feelings is sometimes acceptable. What\'s your reasoning? // Ihre Begründung? // Smatrate da je laganje radi zaštite nečijih osjećanja ponekad prihvatljivo. Kako to obrazlažete?'],
        ['Sen', '…', true],
        ['Hoca', 'Peki bu "küçük yalanlar" güveni zamanla zedelemez mi?', 'But don\'t these "white lies" damage trust over time? // Schaden kleine Lügen dem Vertrauen? // Ali zar te „male laži“ s vremenom ne narušavaju povjerenje?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  10: {
    i: 'Chapter review: philosophical terms, abstract nouns, hedging, hypothetical reasoning, Yunus Emre and Mevlana. // Kapitelwiederholung. // Ponavljanje poglavlja.',
    v: [],
    s: [
      s('Felsefe, kesin cevaplar vermekten çok, doğru soruları sormayı öğretir.', 'Philosophy teaches us to ask the right questions rather than give definite answers. // Die richtigen Fragen stellen. // Filozofija uči postavljati prava pitanja, više nego davati konačne odgovore.', 'doğru soruları'),
    ],
    x: [
      Z('multiple_blanks', 'Akıl → akılcı___ · ___ edelim ki herkes ölümsüz. · Bu görüş savunul___ ama tek doğru değil.', ['lık :: lık,sal,sız', 'Farz :: Farz,Fark,Fayda', 'abilir :: abilir,amaz,mış']),
      M('word_matching', [['vicdan', 'conscience // Gewissen // savjest'], ['özerklik', 'autonomy // Autonomie // autonomija'], ['çıkarım', 'inference // Schlussfolgerung // zaključak'], ['hakkaniyet', 'equity // Billigkeit // pravičnost'], ['tasavvuf', 'Sufism // Sufismus // tesavvuf']]),
      C('reverse_translation', 'This seems to lead to a contradiction. // Das scheint zu einem Widerspruch zu führen. // Čini se da ovo vodi u protivrječnost.', ['Bu, bir çelişkiye yol açıyor gibi görünüyor.', 'Bu kesinlikle bir çelişkidir.', 'Bu bir paradoks değil mi ki?'], 0),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Felsefe, kesin cevaplar vermekten çok, doğru soruları sormayı öğretir.|Felsefe kesin cevaplar vermekten çok doğru soruları sormayı öğretir.', { a: 'Felsefe, kesin cevaplar vermekten çok, doğru soruları sormayı öğretir.' }),
      C('listen_select', 'Is the speaker stating a fact or a value judgement? // Fakt oder Werturteil? // Činjenica ili vrijednosni sud?', ['a value judgement // Werturteil // vrijednosni sud', 'a fact // Tatsache // činjenica'], 0, { a: 'Bence dürüstlük, bütün erdemlerin en önemlisidir.' }),
      W('essay', 'Write a philosophical essay (170–200 words): "Can a good end justify bad means?" Define key terms, present a consequentialist and a duty-based view, use a thought experiment, and reach a hedged conclusion. // Philosophischer Essay. // Filozofski esej.', 170, 200, '"Amaç, aracı meşru kılar mı?" sorusu, etiğin en eski sorularından biridir. Burada "iyi amaç" ile çok sayıda insanın yararına olan bir sonucu, "kötü araç" ile ise yalan, şiddet ya da haksızlık gibi yöntemleri kastediyorum.\n\nSonuççu bir bakış açısına göre bir eylemin değeri, sonuçlarıyla ölçülür. Bu yaklaşım, örneğin bir salgında birkaç kişinin özgürlüğünü kısıtlamanın, binlerce kişinin hayatını kurtarabileceğini savunur. Ödev etiği ise bazı eylemlerin, sonuçları ne olursa olsun yanlış olduğunu ileri sürer; insanı yalnızca bir araç olarak kullanmak bunlardan biridir.\n\nŞöyle bir düşünce deneyi yapalım: Diyelim ki bir yalanla bir savaşı önleyebilirsiniz. Çoğumuz bu yalanı söylerdik. Ama yalanın sistematik hâle geldiği bir toplumda güvenin nasıl korunacağı da belirsizdir.\n\nKanımca iyi bir amaç, kötü bir aracı her zaman meşru kılmaz; ancak bazı istisnai durumlarda daha az kötü olanı seçmek kaçınılmaz görünebilir. Önemli olan, bu istisnaları sınırlı tutmak ve gerekçelerini açıkça tartışmaktır.', ['definitions // Definitionen // definicije', 'two views // zwei Ansichten // dva gledišta', 'thought experiment // Gedankenexperiment // misaoni eksperiment', 'hedged conclusion // vorsichtiges Fazit // oprezan zaključak'], { rubric: ['structure', 'coherence', 'vocabulary', 'task'] }),
    ],
  },
};
module.exports = fin(ch);
