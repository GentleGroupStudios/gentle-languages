const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { fin } = require('./_x');

// C1 c17 — Olumsuzluğun İncelikleri (negation-advanced). Rejection letter, phone call, e-mails and dialogues are fictional.
const ch = {
  1: {
    i: 'Negative expressions: refusal, negative answer, to turn down, in no way, impossible, excuse, evasive answer, vague talk. // Verneinende Ausdrücke. // Negativni izrazi.',
    r: 'reddetmek kibarca bahane imkansiz katiyen',
    v: [
      n('ret', 'refusal|rejection // die Ablehnung // odbijanje', { n: 'With suffixes: reddi, redde (doubling of d). // Mit Endung: reddi. // S nastavkom: reddi.' }),
      ph('olumsuz yanıt', 'negative answer // die Absage // negativan odgovor'),
      ph('geri çevirmek', 'to turn down|to reject // ablehnen|zurückweisen // odbiti'),
      ph('hiçbir surette', 'in no way|under no circumstances (formal) // keinesfalls // ni u kom slučaju', { reg: 'formal' }),
      adj('olanaksız', 'impossible // unmöglich // nemoguć'),
      n('mazeret', 'excuse|valid reason // die Entschuldigung|der triftige Grund // opravdanje|izgovor'),
      ph('kaçamak cevap', 'evasive answer // die ausweichende Antwort // izbjegavajući odgovor'),
      ph('yuvarlak laf', 'vague talk|waffle // vage Worte // neodređena priča|prazne riječi'),
    ],
    s: [
      s('Başvurunun reddi bütün aileyi üzdü.', 'The rejection of the application upset the whole family. // Die Ablehnung traf die Familie. // Odbijanje prijave rastužilo je cijelu porodicu.', 'reddi'),
      s('Bankadan kredi başvurumuza olumsuz yanıt geldi.', 'We received a negative answer to our loan application from the bank. // Eine Absage von der Bank. // Od banke smo dobili negativan odgovor na zahtjev za kredit.', 'olumsuz yanıt'),
      s('Cazip bir iş teklifini geri çevirdi, çünkü şehrinden ayrılmak istemedi.', 'She turned down an attractive job offer because she didn\'t want to leave her city. // Sie lehnte ein Angebot ab. // Odbila je privlačnu ponudu za posao jer nije htjela napustiti svoj grad.', 'geri çevirdi'),
      s('Kişisel verileriniz hiçbir surette üçüncü kişilerle paylaşılmaz.', 'Your personal data will under no circumstances be shared with third parties. // Keinesfalls weitergegeben. // Vaši lični podaci ni u kom slučaju neće se dijeliti s trećim licima.', 'hiçbir surette'),
      s('Bu kadar kısa sürede projeyi bitirmek olanaksız.', 'It\'s impossible to finish the project in such a short time. // Unmöglich in so kurzer Zeit. // Nemoguće je završiti projekat u tako kratkom roku.', 'olanaksız'),
      s('Geçerli bir mazeretiniz yoksa devamsızlık sayılırsınız.', 'If you have no valid reason, you\'ll be counted as absent. // Ohne triftigen Grund gelten Sie als abwesend. // Ako nemate opravdan razlog, računat ćete se kao odsutni.', 'mazeretiniz'),
      s('Gazetecinin sorusuna kaçamak bir cevap verdi.', 'He gave an evasive answer to the journalist\'s question. // Eine ausweichende Antwort. // Na novinarovo pitanje dao je izbjegavajući odgovor.', 'kaçamak'),
      s('Yuvarlak laflarla vakit kaybetmeyelim, net konuşalım.', 'Let\'s not waste time with vague talk; let\'s speak plainly. // Keine vagen Worte. // Ne gubimo vrijeme na prazne riječi, govorimo jasno.', 'Yuvarlak laflarla'),
    ],
    x: [
      M('word_matching', [['geri çevirmek', 'to turn down // ablehnen // odbiti'], ['mazeret', 'valid excuse // triftiger Grund // opravdanje'], ['kaçamak cevap', 'evasive answer // ausweichende Antwort // izbjegavajući odgovor'], ['olanaksız', 'impossible // unmöglich // nemoguć'], ['hiçbir surette', 'under no circumstances // keinesfalls // ni u kom slučaju']]),
      C('vocabulary_in_context', 'Sağlık sorunu gibi geçerli bir ___ olmadan sınav tekrarlanmaz.', ['mazeret', 'ret', 'yuvarlak laf'], 0),
      K('word_categorization', [['clear refusal // klare Ablehnung // jasno odbijanje', ['ret', 'olumsuz yanıt', 'hiçbir surette']], ['vague / evasive // vage // nejasno', ['kaçamak cevap', 'yuvarlak laf']]]),
      Z('fill_blank', 'Komisyon başvurumuzu ___ çevirdi. · Bakan, soruya ___ bir cevap verdi.', ['geri :: geri,ileri,yukarı', 'kaçamak :: kaçamak,olanaksız,mazeret']),
      I('vocabulary_recall', 'Turkish for "to turn down (an offer)"? // Türkisch für „ablehnen“? // Turski za „odbiti ponudu“?', 'geri çevirmek|reddetmek'),
    ],
  },
  2: {
    i: 'Reading: a (fictional) letter of rejection after a job application – read the polite formulas and what lies between the lines. // Lesen: ein fiktives Absageschreiben. // Čitanje: izmišljeno pismo odbijanja.',
    v: [
      ph('değerlendirme süreci', 'evaluation process // das Auswahlverfahren // proces evaluacije'),
      adj('nitelikli', 'qualified|high-quality // qualifiziert // kvalifikovan'),
      ph('aday havuzu', 'candidate pool|talent pool // der Bewerberpool // baza kandidata'),
      ph('şu aşamada', 'at this stage // zum jetzigen Zeitpunkt // u ovoj fazi'),
    ],
    s: [
      s('Değerlendirme süreci yaklaşık üç hafta sürecek.', 'The evaluation process will take about three weeks. // Das Verfahren dauert drei Wochen. // Proces evaluacije trajat će oko tri sedmice.', 'Değerlendirme süreci'),
      s('Şirket, nitelikli çalışan bulmakta zorlandığını söylüyor.', 'The company says it\'s struggling to find qualified staff. // Schwierig, qualifizierte Leute zu finden. // Firma kaže da teško nalazi kvalifikovane radnike.', 'nitelikli'),
      s('Özgeçmişiniz aday havuzumuzda saklanacaktır.', 'Your CV will be kept in our candidate pool. // Ihr Lebenslauf bleibt im Bewerberpool. // Vaš životopis bit će sačuvan u našoj bazi kandidata.', 'aday havuzumuzda'),
      s('Şu aşamada size kesin bir tarih veremiyoruz.', 'At this stage we can\'t give you a definite date. // Zum jetzigen Zeitpunkt kein Datum. // U ovoj fazi ne možemo vam dati tačan datum.', 'Şu aşamada'),
    ],
    rd: rd('Başvurunuz hakkında', 'email',
      '(Bu e-posta kurgusaldır; şirket ve kişiler gerçek değildir.)\n\nKonu: "Proje Asistanı" pozisyonuna yaptığınız başvuru hakkında\n\nSayın Elif Yıldız,\n\nKurgu Teknoloji A.Ş. bünyesindeki "Proje Asistanı" pozisyonu için gösterdiğiniz ilgiye ve değerlendirme sürecinde ayırdığınız zamana teşekkür ederiz.\n\nBu pozisyon için çok sayıda nitelikli başvuru aldık. Özgeçmişinizi ve mülakat performansınızı büyük bir dikkatle inceledik. Deneyiminiz ve motivasyonunuz bizi etkilemedi değil; özellikle gönüllü projelerdeki çalışmalarınız ekibimizin dikkatini çekti. Ancak yapılan değerlendirmeler sonucunda, şu aşamada pozisyonun gereklerine daha yakın bir profile sahip bir adayla ilerlemeye karar verdik.\n\nBu kararın sizin için hayal kırıklığı yaratabileceğinin farkındayız. Lütfen bunu yetkinliklerinize dair olumsuz bir yargı olarak görmeyiniz. Uygun görmeniz hâlinde özgeçmişinizi aday havuzumuzda tutmak ve ileride açılacak benzer pozisyonlar için sizinle yeniden iletişime geçmek isteriz.\n\nKariyerinizde başarılar diler, ilginiz için tekrar teşekkür ederiz.\n\nSaygılarımızla,\nİnsan Kaynakları Ekibi\nKurgu Teknoloji A.Ş.',
      null,
      [
        q('main_idea', 'E-postanın asıl mesajı nedir?', ['Elif bu pozisyon için seçilmedi, ama ileride düşünülebilir.', 'Elif işe alındı.', 'Elif ikinci mülakata çağrıldı.'], 0),
        q('mc_comprehension', '"Deneyiminiz ve motivasyonunuz bizi etkilemedi değil" cümlesi ne anlama geliyor?', ['Deneyiminiz ve motivasyonunuz bizi (bir ölçüde) etkiledi.', 'Hiç etkilenmedik.', 'Çok kötü bulduk.'], 0),
        q('specific_information', 'Şirket özellikle neyi beğenmiş?', ['Gönüllü projelerdeki çalışmalarını', 'Yabancı dil sertifikalarını', 'Önceki maaşını'], 0),
        q('contextual_vocabulary', '"Daha yakın bir profile sahip bir adayla ilerlemeye karar verdik" kibarca ne söylüyor?', ['Başka bir adayı seçtik.', 'Sizi seçtik.', 'Henüz karar vermedik.'], 0),
        q('mc_comprehension', 'Şirket Elif\'in özgeçmişini neden saklamak istiyor?', ['İleride açılacak benzer pozisyonlarda onunla iletişime geçmek için', 'Onu başka bir şirkete önermek için', 'Yasal bir zorunluluk olduğu için'], 0),
        q('true_false', 'E-postada "hayır" kelimesi açıkça geçiyor.', ['Doğru', 'Yanlış'], 1),
      ],
      [['bünyesinde', 'within (an organisation) // innerhalb // u okviru'], ['mülakat', 'job interview // Vorstellungsgespräch // intervju'], ['gerekler', 'requirements // Anforderungen // zahtjevi'], ['yetkinlik', 'competence // Kompetenz // kompetencija'], ['yargı', 'judgement // Urteil // sud, ocjena'], ['iletişime geçmek', 'to get in touch // Kontakt aufnehmen // stupiti u kontakt']]),
    x: [
      K('word_categorization', [['softening // abschwächend // ublažavanje', ['bizi etkilemedi değil', 'şu aşamada', 'olumsuz bir yargı olarak görmeyiniz']], ['the actual "no" // das eigentliche Nein // stvarno „ne“', ['başka bir adayla ilerlemeye karar verdik']]]),
      C('long_reading', 'What is the function of the second paragraph\'s first sentence ("çok sayıda nitelikli başvuru aldık")? // Funktion? // Funkcija?', ['to frame the rejection as a result of strong competition, not failure // Konkurrenz statt Versagen // da odbijanje prikaže kao posljedicu konkurencije', 'to boast // prahlen // da se hvali', 'to ask for more applications // mehr Bewerbungen // da traži više prijava'], 0),
      M('definition_matching', [['mülakat', 'iş başvurusunda yapılan yüz yüze görüşme'], ['yetkinlik', 'bir işi yapabilme becerisi'], ['aday havuzu', 'ileride değerlendirilecek adayların listesi'], ['bünyesinde', 'bir kurumun içinde']]),
      W('open_question', 'Rewrite the key decision sentence of the letter in a blunt, direct way (one sentence), then explain in 40–60 words why companies prefer the indirect version. // Direkt umschreiben und erklären. // Napiši direktno i objasni.', 40, 60, 'Direkt hâli: "Sizi işe almıyoruz." Şirketler dolaylı ifadeyi tercih eder, çünkü ret haberi zaten üzücüdür ve doğrudan bir cümle adayın kendini değersiz hissetmesine yol açabilir. Ayrıca kibar bir dil, şirketin itibarını korur ve adayın ileride yeniden başvurma isteğini canlı tutar. Kısacası dolaylılık hem adaya saygı hem de şirket için bir yatırımdır.', ['blunt version // direkte Version // direktna verzija', 'reasons // Gründe // razlozi']),
    ],
  },
  3: {
    i: 'Grammar: double negation and litotes – -mAmIş değil, -mAyAn yok, -mAdAn edemem, fena değil, az buz değil. // Grammatik: doppelte Verneinung und Litotes. // Gramatika: dvostruka negacija i litota.',
    v: [
      ph('az buz değil', 'no small amount|quite a lot // nicht wenig // nije malo'),
      ph('yabana atılmamak', 'not to be sneezed at|to be worth considering // nicht zu verachten sein // ne biti za odbaciti'),
      adj('abartısız', 'without exaggeration // ohne Übertreibung // bez pretjerivanja'),
    ],
    s: [
      s('Bir yılda biriktirdiği para az buz değil.', 'The money she saved in a year is no small amount. // Nicht wenig Geld. // Novac koji je uštedjela za godinu nije mali.', 'az buz değil'),
      s('Bu teklif yabana atılmaz, iyice düşünmelisin.', 'This offer is not to be sneezed at; you should think it over carefully. // Nicht zu verachten. // Ova ponuda nije za odbaciti, dobro razmisli.', 'yabana atılmaz'),
      s('Abartısız söylüyorum, hayatımın en güzel yemeğiydi.', 'I say it without exaggeration: it was the best meal of my life. // Ohne Übertreibung. // Bez pretjerivanja kažem, bilo je to najbolje jelo u mom životu.', 'Abartısız'),
    ],
    g: gn('tr-g-negation-advanced', 'Double negation gives a cautious positive: -mAmIş değilim (I have in fact …): Bu filmi görmemiş değilim. -mAz değil (it does happen): Haklı olmaz değil. -mAyAn yok (everyone): Bu şarkıyı bilmeyen yok. -mAdAn edememek (can\'t help …): Gülmeden edemedim. -mAmAk elde değil: Kıskanmamak elde değil. yok değil (there are some): Riskleri yok değil. Litotes: fena değil (good), hiç de fena değil (quite good), az buz değil (a lot), yabana atılmaz (worth considering), pek parlak değil (rather poor). Note: with ne … ne the verb is affirmative: Ne aradı ne yazdı. // Doppelte Verneinung = vorsichtige Bejahung: -mAmIş değilim, -mAz değil, -mAyAn yok, -mAdAn edememek, -mAmAk elde değil, yok değil. Litotes: fena değil, az buz değil, yabana atılmaz, pek parlak değil. Bei ne … ne positives Verb. // Dvostruka negacija = oprezna potvrda: -mAmIş değilim, -mAz değil, -mAyAn yok, -mAdAn edememek, -mAmAk elde değil, yok değil. Litota: fena değil, az buz değil, yabana atılmaz, pek parlak değil. Uz ne … ne glagol je potvrdan (za razliku od bos. „ni … ni ne“).', [
      ['Bu planın riskleri yok değil, ama getirisi de az buz değil.', 'This plan does have risks, but its returns are considerable too. // Risiken gibt es, aber auch viel Ertrag. // Ovaj plan ima rizika, ali ni dobit nije mala.'],
      ['Haberi duyunca ağlamadan edemedim.', 'When I heard the news I couldn\'t help crying. // Ich musste weinen. // Kad sam čuo vijest, nisam mogao a da ne zaplačem.'],
    ]),
    x: [
      I('sentence_transformation', 'Make it a cautious affirmative: Bu konuyu düşündüm. → Bu konuyu düşünmemiş … // Vorsichtig bejahen. // Oprezno potvrdi.', 'değilim|Bu konuyu düşünmemiş değilim.'),
      I('sentence_transformation', '"Everyone knows him" with -mAyAn yok: Onu … // Mit -mAyAn yok. // S -mAyAn yok.', 'tanımayan yok|Onu tanımayan yok.'),
      C('mc_comprehension', '"Maaşı pek parlak değil." What is the speaker really saying? // Was meint der Sprecher? // Šta zapravo kaže?', ['The salary is rather low. // Eher niedrig. // Plata je prilično niska.', 'The salary is excellent. // Ausgezeichnet. // Plata je odlična.', 'There is no salary. // Kein Gehalt. // Nema plate.'], 0),
      Z('multiple_blanks', 'Filmin sonunda ağla___ edemedim. · Bu fırsat yabana ___. · Kıskanmamak elde ___.', ['madan :: madan,yıp,arak', 'atılmaz :: atılmaz,atılır,atılsın', 'değil :: değil,var,yok']),
      M('word_matching', [['fena değil', 'quite good // ganz gut // sasvim dobro'], ['az buz değil', 'a lot // eine Menge // mnogo'], ['yok değil', 'there are some // es gibt schon // ima ih'], ['pek parlak değil', 'rather poor // eher schwach // prilično slabo']]),
    ],
  },
  4: {
    i: 'Listening: a candidate turns down a job offer on the phone (fictional) – listen for softeners and how the recruiter reacts. // Hören: ein Jobangebot telefonisch ablehnen. // Slušanje: odbijanje ponude za posao telefonom.',
    v: [
      v('nazikçe', 'adverb', 'politely|gently // höflich|behutsam // ljubazno|nježno'),
      vb('üstelemek', 'üsteliyorum', 'to insist|to press (a point) // nachhaken|drängen // navaljivati|insistirati'),
      ph('gönül koymak', 'to take offence|to feel hurt // gekränkt sein // naljutiti se|uvrijediti se'),
    ],
    s: [
      s('Davetini nazikçe reddettim.', 'I politely declined her invitation. // Ich lehnte höflich ab. // Ljubazno sam odbio njen poziv.', 'nazikçe'),
      s('"Hayır" dedim ama o yine de üsteledi.', 'I said "no", but he still insisted. // Er hakte trotzdem nach. // Rekao sam „ne“, ali on je i dalje navaljivao.', 'üsteledi'),
      s('Düğününe gelemedim diye bana gönül koydu.', 'She was hurt that I couldn\'t come to her wedding. // Sie war gekränkt. // Naljutila se na mene jer nisam mogao doći na njeno vjenčanje.', 'gönül koydu'),
    ],
    x: [
      C('extended_listening', 'Why does Deniz decline the offer? // Warum lehnt Deniz ab? // Zašto Deniz odbija?', ['she has accepted another offer closer to her family // ein anderes Angebot nahe der Familie // prihvatila je drugu ponudu bliže porodici', 'the salary is too low // Gehalt zu niedrig // plata je preniska', 'she doesn\'t like the company // mag die Firma nicht // ne voli firmu'], 0, { a: '(Kurgusal bir telefon görüşmesi.) İK uzmanı: Deniz Hanım merhaba, size güzel bir haberim var: Pozisyon için sizi seçtik! Deniz: Ah, çok teşekkür ederim, gerçekten çok sevindim. Bu teklifi almak benim için büyük bir onur. Yalnız… size söylemem gereken bir şey var. Geçen hafta, ailemin yaşadığı şehirde başka bir tekliften de olumlu yanıt aldım ve dün onu kabul ettim. İK uzmanı: Anlıyorum… Ama isterseniz maaş konusunu bir daha konuşabiliriz. Deniz: Bu çok nazik bir teklif, ama mesele maaş değil. Ailemin yakınında olmam şu dönemde çok önemli. Sizin ekibinizde çalışmayı istemediğimden değil, inanın. İK uzmanı: Tamam, daha fazla üstelemeyeyim. Kararınıza saygı duyuyorum. Deniz: Çok teşekkür ederim. Umarım gönül koymazsınız. İleride yollarımızın yeniden kesişmesini gerçekten isterim. İK uzmanı: Ne gönül koyması, olur mu öyle şey! Size yeni işinizde başarılar.' }),
      C('specific_information', 'What does the recruiter offer to keep her? // Was bietet die Personalerin an? // Šta nudi regruterka?', ['to renegotiate the salary // Gehalt neu verhandeln // ponovo pregovarati o plati', 'a bigger office // größeres Büro // veću kancelariju', 'remote work // Homeoffice // rad od kuće'], 0, { a: 'Ama isterseniz maaş konusunu bir daha konuşabiliriz.' }),
      C('speaker_intention', '"Sizin ekibinizde çalışmayı istemediğimden değil" – Deniz wants to… // Deniz will … // Deniz želi…', ['make clear the refusal is not about the team // klarstellen, dass es nicht am Team liegt // pojasniti da nije zbog tima', 'criticise the team // das Team kritisieren // kritikovati tim', 'ask for more money // mehr Geld // tražiti više novca'], 0, { a: 'Sizin ekibinizde çalışmayı istemediğimden değil, inanın.' }),
      C('speaker_intention', '"Ne gönül koyması, olur mu öyle şey!" means… // bedeutet … // znači…', ['Of course I\'m not offended! // Natürlich nicht gekränkt! // Ma kakvo ljutnja, nikako!', 'I am very offended. // Sehr gekränkt. // Jako sam uvrijeđena.', 'Please reconsider. // Überlegen Sie es sich. // Razmislite ponovo.'], 0, { a: 'Ne gönül koyması, olur mu öyle şey! Size yeni işinizde başarılar.' }),
      I('dictation', 'Write Deniz\'s softened explanation. // Schreib Deniz\' Erklärung. // Napiši Denizino objašnjenje.', 'Bu çok nazik bir teklif, ama mesele maaş değil.|Bu çok nazik bir teklif ama mesele maaş değil.', { a: 'Bu çok nazik bir teklif, ama mesele maaş değil.' }),
    ],
  },
  5: {
    i: 'Writing: a polite refusal e-mail – thank, give a reason (briefly), refuse clearly but softly, keep the door open. // Schreiben: eine höfliche Absage. // Pisanje: učtivo odbijanje.',
    v: [
      ph('teşekkürü borç bilmek', 'to feel obliged to thank (formal) // sich zu Dank verpflichtet fühlen // smatrati dužnošću zahvaliti se', { reg: 'formal' }),
      ph('takdirle karşılamak', 'to appreciate|to welcome with appreciation // anerkennend aufnehmen // primiti s uvažavanjem'),
      ph('başka bir sefere', 'another time // ein anderes Mal // drugi put'),
    ],
    s: [
      s('Gösterdiğiniz misafirperverlik için teşekkürü borç bilirim.', 'I feel obliged to thank you for your hospitality. // Ich bin Ihnen zu Dank verpflichtet. // Smatram svojom dužnošću zahvaliti vam na gostoprimstvu.', 'teşekkürü borç bilirim'),
      s('Önerinizi takdirle karşılıyoruz, ancak bütçemiz buna izin vermiyor.', 'We appreciate your proposal, but our budget doesn\'t allow it. // Wir schätzen Ihren Vorschlag, aber … // Cijenimo vaš prijedlog, ali budžet nam to ne dozvoljava.', 'takdirle karşılıyoruz'),
      s('Bu akşam olmuyor, başka bir sefere inşallah.', 'Tonight doesn\'t work – another time, hopefully. // Heute nicht, ein andermal. // Večeras ne ide, drugi put, ako Bog da.', 'başka bir sefere'),
    ],
    x: [
      O('sentence_ordering', 'Order the refusal e-mail. // Ordne die Absage. // Poredaj odbijanje.', 'Sayın Kaya, || Konferansınızda konuşmacı olarak davet edilmekten büyük onur duydum. || Ne yazık ki aynı tarihlerde yurt dışında önceden planlanmış bir görevim bulunuyor. || Bu nedenle davetinize bu yıl olumlu yanıt veremiyorum. || İlerideki etkinliklerinizde yer almaktan memnuniyet duyarım. || Saygılarımla,'),
      C('correct_sentence_selection', 'Which refusal is clear AND polite? // Welche Absage ist klar und höflich? // Koje odbijanje je jasno i učtivo?', ['Teklifiniz için çok teşekkür ederim; ancak şu dönemde yeni bir projeye başlamam mümkün görünmüyor.', 'Hayır, istemiyorum.', 'Belki, bakarız, bilmiyorum, sonra konuşuruz…'], 0),
      I('sentence_transformation', 'Soften: Toplantıya gelmeyeceğim. → Toplantıya katılmam ne yazık ki … // Abschwächen. // Ublaži.', 'mümkün olmayacak|mümkün değil|mümkün görünmüyor|mümkün olmayacaktır'),
      W('formal_email', 'Write a polite refusal e-mail (100–130 words): a (fictional) former professor invites you to give a talk to her students next month, but you cannot (choose a reason). Thank her, refuse clearly but softly, suggest an alternative. // Höfliche Absage an eine Professorin. // Učtivo odbijanje profesorici.', 100, 130, 'Sayın Prof. Dr. Aydın,\n\nÖğrencilerinize konuşma yapmam için beni davet etmeniz beni çok onurlandırdı. Sizin derslerinizde öğrendiklerimi bugün hâlâ işimde kullandığımı söylemeden edemem.\n\nNe yazık ki önümüzdeki ay, şirketimizin yurt dışındaki bir projesi nedeniyle üç hafta boyunca şehir dışında olacağım. Bu yüzden belirttiğiniz tarihte aranızda olmam mümkün görünmüyor.\n\nBununla birlikte, uygun görürseniz bahar döneminde bir tarih belirleyebiliriz. Ayrıca isterseniz öğrencilerinizle kısa bir çevrim içi görüşme de yapabilirim.\n\nDavetiniz için yeniden teşekkür eder, en içten saygılarımı sunarım.\n\nSelin Demir', ['thanks // Dank // zahvala', 'clear, soft refusal // klare, weiche Absage // jasno, blago odbijanje', 'alternative // Alternative // alternativa'], { rubric: ['formality', 'task', 'structure', 'vocabulary'] }),
    ],
  },
  6: {
    i: 'Dialogue: "Not that I don\'t want to …" – a friend keeps inviting, the other keeps declining, with typical Turkish insistence and softening. // Dialog: „Nicht, dass ich nicht wollte …“ // Dijalog: „Nije da neću…“',
    v: [
      vb('nazlanmak', 'nazlanıyorum', 'to play hard to get|to need persuading // sich zieren // nećkati se'),
      n('naz', 'coyness|feigned reluctance // die Ziererei // nećkanje|naz'),
      vb('darılmak', 'darılıyorum', 'to be offended|to sulk // eingeschnappt sein // naljutiti se|duriti se'),
    ],
    s: [
      s('Nazlanma, gel otur, bir tabak daha ye!', 'Don\'t be shy – come sit down and have another plate! // Zier dich nicht! // Ne nećkaj se, dođi sjedi, pojedi još jedan tanjir!', 'Nazlanma'),
      s('Onun "hayır"ı biraz naz, biraz gerçek.', 'His "no" is partly coyness and partly real. // Halb Ziererei, halb ernst. // Njegovo „ne“ je malo nećkanje, malo stvarno.', 'naz'),
      s('Doğum gününü unuttum diye bana darıldı.', 'She got offended because I forgot her birthday. // Sie war eingeschnappt. // Naljutila se jer sam zaboravio njen rođendan.', 'darıldı'),
    ],
    d: dl('İstemediğimden değil… // Nicht, dass ich nicht wollte … // Nije da neću…', 'Fictional: Mehmet invites his colleague Lejla (from Sarajevo, living in Istanbul) to his family\'s Sunday breakfast. // Fiktiv. // Izmišljeno.', [
      ['Mehmet', 'Lejla, pazar sabahı annemler kahvaltıya bekliyor. Sen de gel, annem senin için börek yapacakmış!', 'Lejla, my parents are expecting us for breakfast on Sunday morning. Come too – apparently my mum is going to make börek for you! // Meine Mutter macht Börek für dich! // Lejla, u nedjelju ujutro moji nas čekaju na doručak. Dođi i ti, mama će navodno praviti pitu za tebe!'],
      ['Lejla', 'Ay, ne kadar tatlı! Gelmek istemediğimden değil, ama pazar günü tez sunumuma hazırlanmam lazım.', 'Oh, how sweet! It\'s not that I don\'t want to come, but on Sunday I have to prepare for my thesis presentation. // Nicht, dass ich nicht wollte … // Joj, kako slatko! Nije da ne želim doći, ali u nedjelju se moram pripremati za odbranu teze.'],
      ['Mehmet', 'Hadi ama, nazlanma! İki saatlik kahvaltı, sonra seni eve bırakırım. Annem darılır sonra, söyleyeyim.', 'Come on, don\'t play hard to get! A two-hour breakfast, then I\'ll drop you home. My mum will be offended, I\'m telling you. // Meine Mutter ist sonst gekränkt. // Ma hajde, ne nećkaj se! Dva sata doručka, pa te vozim kući. Mama će se naljutiti, da znaš.'],
      ['Lejla', 'Naz değil, gerçekten! Bizde de böyledir aslında; Saraybosna\'da da bir kez "hayır" dersen kimse inanmaz, üç kez söylemen gerekir. Ama bu sefer gerçekten olmuyor.', 'It\'s not coyness, really! Actually it\'s the same with us; in Sarajevo too, nobody believes your first "no" – you have to say it three times. But this time it really doesn\'t work. // Bei uns auch: dreimal Nein sagen. // Nije nećkanje, stvarno! I kod nas je zapravo tako; i u Sarajevu ti niko ne vjeruje prvo „ne“, moraš reći tri puta. Ali ovaj put stvarno ne ide.'],
      ['Mehmet', 'Peki, bu üçüncü "hayır" sayılır, kabul ediyorum! Ama sunumdan sonraki pazar kaçış yok, anlaştık mı?', 'All right, that counts as the third "no" – I accept! But the Sunday after your presentation there\'s no escape, deal? // Aber nächsten Sonntag kein Entkommen! // Dobro, to se računa kao treće „ne“, prihvatam! Ali nedjelju poslije odbrane nema bježanja, važi?'],
      ['Lejla', 'Anlaştık! Annene de selamımı söyle, gönül koymasın lütfen. Börek hakkımı saklı tutuyorum!', 'Deal! Give your mum my regards and ask her please not to be hurt. I reserve my right to the börek! // Mein Börek-Recht bleibt vorbehalten! // Dogovoreno! Pozdravi mamu i reci joj da se ne ljuti. Zadržavam pravo na pitu!'],
    ]),
    x: [
      C('dialogue_comprehension', 'Why can\'t Lejla come? // Warum kann Lejla nicht? // Zašto Lejla ne može?', ['she must prepare her thesis presentation // Vorbereitung der Präsentation // mora se pripremati za odbranu', 'she doesn\'t like börek // mag kein Börek // ne voli pitu', 'she is ill // krank // bolesna je'], 0),
      C('dialogue_comprehension', 'What cultural similarity does Lejla mention? // Welche Ähnlichkeit? // Koju sličnost Lejla spominje?', ['in Sarajevo too, a first "no" isn\'t taken seriously // auch in Sarajevo zählt das erste Nein nicht // i u Sarajevu se prvo „ne“ ne shvata ozbiljno', 'in Sarajevo nobody eats breakfast // niemand frühstückt // u Sarajevu niko ne doručkuje', 'Bosnians never refuse // Bosnier lehnen nie ab // Bosanci nikad ne odbijaju'], 0),
      C('speaker_intention', '"Börek hakkımı saklı tutuyorum!" – Lejla is… // Lejla … // Lejla…', ['joking with legal language to keep things warm // scherzt mit Juristensprache // šali se pravnim jezikom da zadrži toplinu', 'making a legal threat // droht juristisch // prijeti pravno', 'refusing forever // lehnt für immer ab // zauvijek odbija'], 0),
      K('word_categorization', [['softening the "no" // Nein abschwächen // ublažavanje „ne“', ['İstemediğimden değil', 'Ama bu sefer gerçekten olmuyor', 'gönül koymasın lütfen']], ['insisting // drängen // navaljivanje', ['Hadi ama, nazlanma!', 'Annem darılır sonra', 'kaçış yok']]]),
      R('roleplay', 'A neighbour insists that you come in for tea, but you are in a hurry. Decline warmly – at least twice – and promise a visit. // Lehne die Teeeinladung herzlich ab. // Toplo odbij poziv na čaj.', [
        ['Komşu', 'Aaa, buyur buyur, içeri gel, çay yeni demlendi!', 'Oh, come in, come in – the tea has just brewed! // Komm rein, der Tee ist frisch! // Ooo, izvoli, uđi, čaj je tek skuhan!'],
        ['Sen', '…', true],
        ['Komşu', 'Olmaz öyle, bir bardak içmeden bırakmam seni!', 'No way, I won\'t let you go without one glass! // Ohne ein Glas lasse ich dich nicht gehen! // Nema šanse, ne puštam te bez jedne čaše!'],
        ['Sen', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Grammar: değil ki, -mAz mI?, -mAsA dA, … şöyle dursun, değil … bile – pragmatic and rhetorical negation. // Grammatik: pragmatische Verneinung. // Gramatika: pragmatička negacija.',
    v: [
      ph('şöyle dursun', 'let alone // geschweige denn // a kamoli|kamoli da'),
      ph('elde değil', 'beyond one\'s control|one can\'t help it // nicht in der eigenen Hand // nije u nečijoj moći'),
    ],
    s: [
      s('Yardım etmek şöyle dursun, bir telefon bile açmadı.', 'Let alone helping, he didn\'t even pick up the phone. // Geschweige denn helfen … // A kamoli da pomogne, nije se ni javio na telefon.', 'şöyle dursun'),
      s('Bu kadar güzel bir manzara karşısında duygulanmamak elde değil.', 'In front of such a beautiful view one can\'t help being moved. // Man kann nicht anders, als gerührt zu sein. // Pred tako lijepim pogledom nemoguće je ne biti dirnut.', 'elde değil'),
      s('Bu işi bir haftada bitiremeyiz; kaldı ki bütçemiz de yok.', 'We can\'t finish this in a week; besides, we have no budget either. // Zumal wir kein Budget haben. // Ovo ne možemo završiti za sedmicu; uostalom, nemamo ni budžet.', 'kaldı ki'),
    ],
    g: gn('tr-g-negation-advanced', 'değil ki = "it\'s not as if …" (justifying): Çocuk değil ki, kendi karar verir. -mAz mI? rhetorical = "of course": – Gelir misin? – Gelmez miyim! / Olmaz mı! -mAsA dA = even if not / although not: Gelemesem de aklım sizde. … şöyle dursun / bırakın … -mAyı = let alone: Teşekkür etmek şöyle dursun, selam bile vermedi. değil … bile = not … not even: Bir ay değil, bir hafta bile sürmedi. kaldı ki = besides / and anyway (strengthens a negative argument). ne … ne (de) + affirmative verb: Ne aradı ne de yazdı. // değil ki = es ist ja nicht so; -mAz mI? = natürlich!; -mAsA dA = auch wenn nicht; … şöyle dursun = geschweige denn; değil … bile = nicht einmal; kaldı ki = zumal; ne … ne + positives Verb. // değil ki = nije da…; -mAz mI? = naravno!; -mAsA dA = čak i ako ne; … şöyle dursun = a kamoli; değil … bile = ni … čak; kaldı ki = uostalom; ne … ne + potvrdan glagol.', [
      ['Her şeyi bilmek zorunda değilsin ki; sor, öğrenirsin.', 'It\'s not as if you have to know everything; ask and you\'ll learn. // Du musst ja nicht alles wissen. // Pa ne moraš znati sve; pitaj, naučit ćeš.'],
      ['Bir yıl değil, bir ay bile dayanamadı.', 'He didn\'t last a year – not even a month. // Nicht einmal einen Monat. // Nije izdržao godinu, ni mjesec dana čak.'],
    ]),
    x: [
      Z('multiple_blanks', 'Çocuk değil ___, kendi karar verir. · – Çay içer misin? – İçmez ___! · Gelemese___ seni arayacak.', ['ki :: ki,mi,de', 'miyim :: miyim,mıyım,misin', 'm de :: m de,k da,n de']),
      I('sentence_transformation', 'Use "şöyle dursun": Teşekkür etmedi. Selam bile vermedi. → Teşekkür etmek … // Mit şöyle dursun. // S şöyle dursun.', 'şöyle dursun, selam bile vermedi|Teşekkür etmek şöyle dursun, selam bile vermedi.'),
      C('mc_comprehension', '– Yardım eder misin? – Etmez miyim! This answer means… // Diese Antwort bedeutet … // Ovaj odgovor znači…', ['Of course I will! // Natürlich! // Naravno da hoću!', 'No, I won\'t. // Nein. // Ne, neću.', 'Maybe. // Vielleicht. // Možda.'], 0),
      C('correct_sentence_selection', 'Which sentence is correct standard Turkish? // Welcher Satz ist korrekt? // Koja rečenica je ispravna?', ['Ne aradı ne de mesaj attı.', 'Ne aramadı ne de mesaj atmadı.', 'Ne aradı ne de mesaj atmadı.'], 0),
      M('word_matching', [['değil ki', 'it\'s not as if // es ist ja nicht so // nije da'], ['şöyle dursun', 'let alone // geschweige denn // a kamoli'], ['-mAsA dA', 'even if not // auch wenn nicht // čak i ako ne'], ['değil … bile', 'not even // nicht einmal // ni čak']]),
    ],
  },
  8: {
    i: 'Culture: why many Turkish speakers rarely say a flat "no" – modesty, insistence, "inşallah / kısmetse", and reading indirect refusals. // Kultur: Warum selten ein klares Nein? // Kultura: zašto se rijetko kaže jasno „ne“?',
    v: [
      n('tevazu', 'modesty|humility // die Bescheidenheit // skromnost'),
      v('kısmetse', 'adverb', 'if fate allows|God willing (lit. if it is one\'s lot) // wenn es das Schicksal will // ako bude suđeno', { n: 'Often a soft way to avoid committing. // Oft weiche Unverbindlichkeit. // Često blago izbjegavanje obaveze.' }),
      ph('dolaylı anlatım', 'indirect expression|indirectness // indirekte Ausdrucksweise // indirektno izražavanje'),
      ph('ağzında gevelemek', 'to mumble|to hum and haw // herumdrucksen // mumljati|okolišati'),
    ],
    s: [
      s('Övgüleri tevazu ile karşıladı ve başarıyı ekibine mal etti.', 'She received the praise with modesty and credited the success to her team. // Mit Bescheidenheit. // Pohvale je primila skromno i uspjeh pripisala timu.', 'tevazu'),
      s('– Yaza bize gelir misiniz? – Kısmetse, bakalım.', '– Will you visit us in the summer? – If it\'s meant to be, we\'ll see. // Mal sehen. // – Hoćete li nam doći ljeti? – Ako bude suđeno, vidjet ćemo.', 'Kısmetse'),
      s('Türkçede dolaylı anlatım, kibarlığın önemli bir parçasıdır.', 'In Turkish, indirectness is an important part of politeness. // Indirektheit ist Teil der Höflichkeit. // U turskom je indirektno izražavanje važan dio učtivosti.', 'dolaylı anlatım'),
      s('Ne istediğini sordum, ama ağzında geveleyip durdu.', 'I asked what she wanted, but she just kept humming and hawing. // Sie druckste herum. // Pitao sam šta želi, ali je samo mumljala.', 'ağzında geveleyip'),
    ],
    c: 'Many learners notice that Turkish speakers – like Bosnians and many Mediterranean and Middle Eastern cultures – often avoid a flat, single "hayır". There are several overlapping reasons. Hospitality norms expect a host to offer food or tea several times and a guest to refuse politely once or twice before accepting ("Yok, sağ olun… peki, madem ısrar ediyorsunuz"); a quick, direct "no" can sound cold. Modesty (tevazu) also plays a role: people often decline praise or offers at first. Indirect refusals are common in everyday life: "Bakarız" (we\'ll see), "Kısmetse" (if fate allows), "İnşallah" (God willing – depending on tone, a sincere hope or a polite non-commitment), "Biraz zor gibi" (seems a bit difficult), "Çok isterdim ama…" (I\'d love to, but…), or simply changing the subject. In business and official life, refusals are wrapped in formulas ("Talebiniz şu aşamada karşılanamamaktadır"). Reading these signals is a C1 skill: tone, hesitation, and words like "ama", "yalnız", "şu aralar" often announce a "no". At the same time, generalisations have limits: younger urban speakers and many professionals are quite direct, and individual style varies widely. A practical rule: refuse gently, give a short reason, show warmth – and accept that a first "no" may be heard as an invitation to insist. // Viele Lernende bemerken, dass Türkischsprachige – wie Bosnier und viele Mittelmeerkulturen – ein glattes „hayır“ oft meiden. Gastfreundschaft: Gastgeber bieten mehrmals an, Gäste lehnen ein-, zweimal ab („Yok, sağ olun… peki, madem ısrar ediyorsunuz“). Bescheidenheit (tevazu) spielt mit. Indirekte Absagen: „Bakarız“, „Kısmetse“, „İnşallah“ (je nach Ton echte Hoffnung oder höfliche Unverbindlichkeit), „Biraz zor gibi“, „Çok isterdim ama…“, Themenwechsel. Im Amtlichen: „Talebiniz şu aşamada karşılanamamaktadır“. Signale wie „ama“, „yalnız“, „şu aralar“ kündigen oft ein Nein an. Aber: Jüngere Städter und viele Berufstätige sind recht direkt; Stile variieren. Regel: sanft ablehnen, kurz begründen, Wärme zeigen. // Mnogi učenici primijete da turski govornici – kao Bosanci i mnoge mediteranske kulture – često izbjegavaju glatko „hayır“. Gostoprimstvo: domaćin nudi više puta, gost jednom-dvaput odbije („Yok, sağ olun… peki, madem ısrar ediyorsunuz“). Skromnost (tevazu) također igra ulogu. Indirektna odbijanja: „Bakarız“, „Kısmetse“, „İnşallah“ (ovisno o tonu iskrena nada ili učtivo neobavezivanje), „Biraz zor gibi“, „Çok isterdim ama…“, promjena teme. Službeno: „Talebiniz şu aşamada karşılanamamaktadır“. Signali poput „ama“, „yalnız“, „şu aralar“ često najavljuju „ne“. Ipak, mlađi gradski govornici i mnogi profesionalci prilično su direktni; stilovi se razlikuju. Pravilo: odbiti blago, kratko obrazložiti, pokazati toplinu.',
    x: [
      C('mc_comprehension', 'Why might a quick, flat "hayır" to a host\'s offer sound impolite? // Warum unhöflich? // Zašto nepristojno?', ['hospitality norms expect offering and refusing several times // Gastfreundschaft erwartet mehrfaches Anbieten // norme gostoprimstva očekuju više ponuda i odbijanja', 'it is grammatically wrong // grammatisch falsch // gramatički pogrešno', 'hosts never offer twice // Gastgeber bieten nie zweimal an // domaćini nikad ne nude dvaput'], 0),
      C('specific_information', 'Which words often announce a refusal? // Welche Wörter kündigen ein Nein an? // Koje riječi najavljuju „ne“?', ['ama, yalnız, şu aralar // aber, nur, zurzeit // ali, samo, ovih dana', 'tabii, kesinlikle, hemen // natürlich, sofort // naravno, odmah', 'evet, tamam // ja, ok // da, u redu'], 0),
      C('true_false', 'The text says all Turkish speakers always avoid direct refusals. // Alle meiden immer direkte Absagen. // Svi uvijek izbjegavaju direktno odbijanje.', TF, 1),
      K('word_categorization', [['probably "no" // wahrscheinlich Nein // vjerovatno „ne“', ['Bakarız.', 'Biraz zor gibi.', 'Çok isterdim ama…']], ['probably "yes" // wahrscheinlich Ja // vjerovatno „da“', ['Olmaz mı!', 'Tabii, memnuniyetle.']]]),
      W('open_question', 'Compare how people refuse invitations or offers in Bosnia (or your country) and in Türkiye (80–100 words). Give one typical phrase from each language. // Vergleiche Absagen. // Uporedi odbijanja.', 80, 100, 'Bosna\'da da Türkiye\'de olduğu gibi bir misafir ilk ikramı genellikle kibarca geri çevirir. Bizde "Ma ne treba, hvala" gibi bir cümle duyarsınız; ev sahibi ise ısrar eder ve sonunda kahve mutlaka içilir. Türkiye\'de de "Yok, sağ olun, zahmet etmeyin" denir, ama bu çoğu zaman gerçek bir ret değildir. İş hayatında ise iki ülkede de gençler daha doğrudan konuşuyor. Bence asıl önemli olan, karşımızdakinin tonunu ve ısrarını doğru okumak.', ['comparison // Vergleich // poređenje', 'two phrases // zwei Wendungen // dva izraza']),
    ],
  },
  9: {
    i: 'Speaking: declining tactfully – an invitation, a request for a favour, a business proposal – with reasons, softeners and alternatives. // Sprechen: taktvoll ablehnen. // Govor: taktično odbijanje.',
    v: [
      ph('hatırı kalmak', 'to feel slighted (by a refusal) // sich zurückgesetzt fühlen // osjetiti se uvrijeđenim (zbog odbijanja)'),
      ph('kusura bakmamak', 'to excuse|not to hold it against someone // nicht übel nehmen // ne zamjeriti'),
      ph('elimden gelse', 'if it were up to me|if I could // wenn ich könnte // kad bih mogao'),
    ],
    s: [
      s('Davetine gidemedim, umarım hatırı kalmamıştır.', 'I couldn\'t go to his invitation; I hope he didn\'t feel slighted. // Hoffentlich ist er nicht gekränkt. // Nisam mogao otići na njegov poziv, nadam se da se nije uvrijedio.', 'hatırı kalmamıştır'),
      s('Kusura bakma, bu hafta hiç vaktim yok.', 'Sorry, I have no time at all this week. // Nimm es mir nicht übel. // Ne zamjeri, ove sedmice uopće nemam vremena.', 'Kusura bakma'),
      s('Elimden gelse seve seve yardım ederdim.', 'If I could, I\'d gladly help. // Wenn ich könnte, würde ich helfen. // Kad bih mogao, rado bih pomogao.', 'Elimden gelse'),
    ],
    x: [
      P('presentation', { q: 'Decline three requests tactfully (about 20 seconds each): (1) a colleague asks you to take over his weekend shift, (2) a relative asks to borrow a large sum of money, (3) a company invites you to an unpaid "trial week". // Lehne drei Bitten taktvoll ab. // Taktično odbij tri molbe.', m: '(1) Ahmet, elimden gelse seve seve alırdım, ama bu hafta sonu annemin doğum günü var ve aylardır söz verdim. İstersen gelecek ay bir vardiyanı alabilirim. (2) Dayıcığım, bana güvendiğin için çok teşekkür ederim. Ama açık konuşayım, şu aralar ben de birikimimi ev için ayırdım; o kadar büyük bir meblağı vermem mümkün değil. Kusura bakma, başka bir şekilde yardımcı olabileceksem söyle. (3) İlginiz ve davetiniz için teşekkür ederim. Ancak ücretsiz bir deneme haftası benim için şu aşamada uygun değil. Ücretli bir deneme süreci düşünürseniz memnuniyetle görüşmek isterim.', e: ['Elimden gelse', 'mümkün değil', 'Kusura bakma', 'şu aşamada', 'memnuniyetle'] }),
      C('appropriate_response', 'Your boss asks you to work late again tonight, but you have an important appointment. Best answer? // Chef will Überstunden. // Šef traži prekovremeni rad.', ['Bu akşam önemli bir randevum var, maalesef kalamıyorum; ama yarın sabah erken gelip tamamlayabilirim.', 'Hayır, kalmam.', 'Bilmem, belki, bakarız…'], 0),
      P('read_aloud', { t: 'Gelmek istemediğimden değil, ama bu sefer gerçekten mümkün olmuyor; umarım hatırın kalmaz.' }),
      R('guided_conversation', 'A friend asks you to be a guarantor (kefil) for his loan. Refuse kindly but firmly, explain why, and suggest another way to help. // Lehne eine Bürgschaft ab. // Odbij da budeš jemac.', [
        ['Arkadaş', 'Senden büyük bir ricam var: Bankadan kredi çekeceğim, kefilim olur musun?', 'I have a big favour to ask: I\'m taking out a bank loan – would you be my guarantor? // Würdest du für mich bürgen? // Imam veliku molbu: dižem kredit, hoćeš li mi biti jemac?'],
        ['Sen', '…', true],
        ['Arkadaş', 'Ama bana güvenmiyor musun yoksa?', 'But don\'t you trust me, or what? // Vertraust du mir nicht? // Zar mi ne vjeruješ?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  10: {
    i: 'Chapter review: negative expressions, double negation, litotes, rhetorical negatives, polite refusals. // Kapitelwiederholung. // Ponavljanje poglavlja.',
    v: [],
    s: [
      s('Bu işin zorluğu az buz değil, ama imkânsız da değil.', 'The difficulty of this task is considerable, but it\'s not impossible either. // Nicht wenig schwer, aber nicht unmöglich. // Težina ovog posla nije mala, ali nije ni nemoguće.', 'imkânsız da değil'),
    ],
    x: [
      Z('multiple_blanks', 'Bu şarkıyı bilme___ yok. · Gülmeden ___. · Teşekkür etmek şöyle ___, selam bile vermedi.', ['yen :: yen,diği,mek', 'edemedim :: edemedim,ettim,etmedim', 'dursun :: dursun,dururken,durunca']),
      M('word_matching', [['geri çevirmek', 'to turn down // ablehnen // odbiti'], ['nazlanmak', 'to play hard to get // sich zieren // nećkati se'], ['tevazu', 'modesty // Bescheidenheit // skromnost'], ['üstelemek', 'to insist // drängen // navaljivati'], ['kaçamak cevap', 'evasive answer // ausweichende Antwort // izbjegavajući odgovor']]),
      C('reverse_translation', 'It\'s not that I haven\'t tried. // Es ist nicht so, dass ich es nicht versucht hätte. // Nije da nisam pokušao.', ['Denememiş değilim.', 'Denemedim değil mi.', 'Denemek değil.'], 0),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Bu işin zorluğu az buz değil, ama imkânsız da değil.|Bu işin zorluğu az buz değil ama imkânsız da değil.', { a: 'Bu işin zorluğu az buz değil, ama imkânsız da değil.' }),
      C('listen_select', 'Is the speaker accepting or refusing? // Zusage oder Absage? // Prihvata ili odbija?', ['refusing, politely // höflich ablehnend // učtivo odbija', 'accepting enthusiastically // begeistert zusagend // oduševljeno prihvata', 'not sure at all // ganz unsicher // potpuno nesiguran'], 0, { a: 'Davetiniz için gerçekten çok teşekkür ederim. Çok isterdim, ama şu aralar işler biraz yoğun; bu sefer kusura bakmayın.' }),
      W('essay', 'Write a short essay (150–180 words): "Is indirect refusal a form of politeness or a source of misunderstanding?" Use at least three structures from this chapter (double negation, litotes, değil ki, -mAsA dA, şöyle dursun …). // Essay über indirekte Absagen. // Esej o indirektnom odbijanju.', 150, 180, 'Dolaylı ret, pek çok kültürde kibarlığın temel taşlarından biri olarak görülür. Türkçede "Bakarız", "Kısmetse" ya da "Çok isterdim ama…" gibi ifadeler, karşımızdakini kırmadan "hayır" demenin yollarıdır. Bu yaklaşımın değerini inkâr etmek mümkün değil; ilişkileri korur, kimsenin hatırının kalmasına izin vermez.\n\nNe var ki dolaylılığın bedeli de az buz değil. Farklı bir kültürden gelen biri, "Bakarız" cevabını gerçek bir umut olarak algılayabilir ve haftalarca bekleyebilir. İş hayatında net bir yanıt vermek şöyle dursun, konuyu sürekli erteleyen bir yönetici, ekibini belirsizlik içinde bırakır. Kibar olmak, belirsiz olmak zorunda değil ki!\n\nBence çözüm, dolaylılığı tamamen bırakmak değil, onu açıklıkla birleştirmektir. "Teklifiniz için çok teşekkür ederim; ancak şu aşamada kabul edemiyorum" gibi bir cümle hem kibar hem de nettir. Kısacası, ret ne kadar yumuşak olursa olsun, mesajın kendisi anlaşılır olmalıdır; aksi hâlde nezaket, bir yanlış anlaşılma kaynağına dönüşür.', ['both sides // beide Seiten // obje strane', 'three structures // drei Strukturen // tri strukture', 'conclusion // Schluss // zaključak'], { rubric: ['structure', 'grammar', 'coherence', 'task'] }),
    ],
  },
};
module.exports = fin(ch);
