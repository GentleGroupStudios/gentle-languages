const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { fin } = require('./_x');

// C1 c07 — Ek Yığılması (advanced-suffix-stacking). Article and linguist talk are fictional; the "longest word" examples are well-known language-game words (listed in REVIEW_NOTES).
const ch = {
  1: {
    i: 'Morphology terms: morphology, morpheme, agglutinative, possessive suffix, case suffix, person suffix, copula, derivation, mood. // Begriffe der Morphologie. // Termini morfologije.',
    r: 'kok govde yapim-eki cekim-eki',
    v: [
      ph('biçim bilgisi', 'morphology // die Morphologie // morfologija', { reg: 'technical' }),
      n('biçimbirim', 'morpheme // das Morphem // morfem', { reg: 'technical' }),
      adj('sondan eklemeli', 'agglutinative (suffixing) // agglutinierend // aglutinativan', { reg: 'technical' }),
      ph('iyelik eki', 'possessive suffix // das Possessivsuffix // posvojni nastavak'),
      ph('durum eki', 'case suffix // das Kasussuffix // padežni nastavak'),
      ph('kişi eki', 'person suffix // die Personalendung // lični nastavak'),
      ph('ek fiil', 'copula|auxiliary "be" // die Kopula // pomoćni glagol|kopula'),
      n('türetme', 'derivation (word formation) // die Ableitung // tvorba riječi|derivacija'),
      n('kip', 'mood (grammar) // der Modus // glagolski način'),
    ],
    s: [
      s('Biçim bilgisi, kelimelerin iç yapısını inceler.', 'Morphology studies the internal structure of words. // Die Morphologie untersucht den Wortaufbau. // Morfologija proučava unutrašnju strukturu riječi.', 'Biçim bilgisi'),
      s('"Evlerimizde" kelimesinde dört biçimbirim var.', 'There are four morphemes in the word "evlerimizde". // Das Wort hat vier Morpheme. // U riječi „evlerimizde“ ima četiri morfema.', 'biçimbirim'),
      s('Türkçe, Fince ve Macarca gibi sondan eklemeli bir dildir.', 'Turkish, like Finnish and Hungarian, is an agglutinative language. // Türkisch ist agglutinierend. // Turski je, kao finski i mađarski, aglutinativan jezik.', 'sondan eklemeli'),
      s('İyelik eki, sahibin kim olduğunu gösterir.', 'The possessive suffix shows who the owner is. // Das Possessivsuffix zeigt den Besitzer. // Posvojni nastavak pokazuje ko je vlasnik.', 'İyelik eki'),
      s('Türkçede altı durum eki vardır.', 'Turkish has six case suffixes. // Das Türkische hat sechs Kasussuffixe. // Turski ima šest padežnih nastavaka.', 'durum eki'),
      s('Fiilin sonundaki kişi eki, özneyi gösterir.', 'The person suffix at the end of the verb shows the subject. // Die Personalendung zeigt das Subjekt. // Lični nastavak na kraju glagola pokazuje subjekat.', 'kişi eki'),
      s('"Öğretmendi" kelimesindeki "-di" bir ek fiildir.', 'The "-di" in "öğretmendi" is a copula. // Das „-di“ ist eine Kopula. // „-di“ u riječi „öğretmendi“ je kopula.', 'ek fiil'),
      s('"Gözlük" kelimesi, "göz" kökünden türetme yoluyla oluşmuştur.', 'The word "gözlük" was formed from the root "göz" by derivation. // „gözlük“ ist von „göz“ abgeleitet. // Riječ „gözlük“ nastala je tvorbom od korijena „göz“.', 'türetme'),
      s('Dilek-şart kipi, bir isteği ya da koşulu bildirir.', 'The optative-conditional mood expresses a wish or a condition. // Der Konditional drückt Wunsch oder Bedingung aus. // Želja-uslov način izražava želju ili uslov.', 'kipi'),
    ],
    x: [
      M('word_matching', [['biçimbirim', 'morpheme // Morphem // morfem'], ['iyelik eki', 'possessive suffix // Possessivsuffix // posvojni nastavak'], ['durum eki', 'case suffix // Kasussuffix // padežni nastavak'], ['ek fiil', 'copula // Kopula // kopula'], ['türetme', 'derivation // Ableitung // tvorba']]),
      K('word_categorization', [['iyelik eki', ['-(I)m', '-(I)mIz']], ['durum eki', ['-DA', '-DAn', '-(y)I']], ['kişi eki', ['-(y)Im', '-sInIz']]]),
      C('mc_comprehension', 'How many morphemes does "kitaplarımızdan" have? // Wie viele Morpheme? // Koliko morfema?', ['4 (kitap-lar-ımız-dan)', '3', '5'], 0),
      I('vocabulary_recall', 'Turkish term for "agglutinative (suffixing)"? // Türkisch für „agglutinierend“? // Turski za „aglutinativan“?', 'sondan eklemeli|eklemeli'),
      C('vocabulary_in_context', '"Göz → gözlük" örneğinde bir ___ eki var.', ['türetme / yapım', 'durum', 'kişi'], 0),
    ],
  },
  2: {
    i: 'Reading: "An agglutinative language" – a (fictional) popular linguistics article on how Turkish builds words. // Lesen: „Eine agglutinierende Sprache“ (fiktiver Artikel). // Čitanje: „Aglutinativni jezik“ (izmišljeni članak).',
    v: [
      adj('bükünlü', 'inflecting|fusional (language type) // flektierend // flektivan', { reg: 'technical' }),
      n('tipoloji', 'typology // die Typologie // tipologija', { reg: 'technical' }),
      ph('dil bilimci', 'linguist // der Linguist|Sprachwissenschaftler // lingvista', { id: 'dil-bilimci' }),
      n('katman', 'layer // die Schicht // sloj'),
    ],
    s: [
      s('Boşnakça, Almanca gibi bükünlü bir dildir.', 'Bosnian, like German, is an inflecting language. // Bosnisch ist flektierend. // Bosanski je, kao i njemački, flektivan jezik.', 'bükünlü'),
      s('Dil tipolojisi, dilleri yapılarına göre sınıflandırır.', 'Linguistic typology classifies languages according to their structure. // Die Typologie klassifiziert Sprachen. // Jezička tipologija klasificira jezike prema strukturi.', 'tipolojisi'),
      s('Konferansta tanınmış bir dil bilimci Türkçenin ses yapısını anlattı.', 'At the conference a well-known linguist talked about Turkish phonology. // Eine Linguistin sprach über die Phonologie. // Na konferenciji je poznata lingvistkinja govorila o glasovnoj strukturi turskog.', 'dil bilimci'),
      s('Şehrin tarihi, üst üste binmiş katmanlar hâlinde okunabilir.', 'The city\'s history can be read as layers stacked on top of each other. // Die Geschichte liest sich in Schichten. // Historija grada može se čitati kao slojevi naslagani jedan na drugi.', 'katmanlar'),
    ],
    rd: rd('Eklemeli bir dil', 'article',
      'BİR KELİMEDE BİR CÜMLE: EKLEMELİ BİR DİL OLARAK TÜRKÇE\n(Bu kurgusal bir popüler bilim yazısıdır. Yazar ve örnek kişiler ders için uydurulmuştur.)\n\nBoşnakça konuşan bir arkadaşım bir gün bana şöyle dedi: "Türkçede kelimeler bitmiyor; bir trenin vagonları gibi arka arkaya ekleniyor." Aslında çok güzel bir benzetme bu. Dil bilimciler Türkçeyi "sondan eklemeli" diller arasında sayar: Bir kökün sonuna, her biri tek bir görevi olan ekler sırayla eklenir.\n\nBoşnakça ya da Almanca gibi bükünlü dillerde ise bir ek çoğu zaman birden fazla bilgi taşır. Boşnakçadaki "kućama" kelimesinin sonu hem çoğulu hem de durumu bir arada bildirir. Türkçede bu bilgiler ayrı katmanlardadır: ev-ler-e. Biri çoğul, öteki yönelme.\n\nBu düzen, Türkçe öğrenenler için hem bir zorluk hem de bir kolaylık. Zorluk, ilk bakışta "anlaşılamayacaklarından" gibi kelimelerin bir duvar gibi görünmesi. Kolaylık ise bu duvarın tuğlalarının neredeyse hiç değişmemesi. Bir kez ek sırasını öğrendiniz mi, yüzlerce yeni biçimi kendiniz çözümleyebilirsiniz.\n\nEk sırası rastgele değil. Fiilde önce çatı ekleri (edilgen, ettirgen), sonra olumsuzluk, ardından zaman ve kip, en sonda kişi gelir. İsimde ise önce çoğul, sonra iyelik, sonra durum eki. "Kitabımlar" diyen bir Türk duyamazsınız; bu sıra konuşucuların zihnine o kadar yerleşmiştir.\n\nTabii eklemeli olmak Türkçeye özgü değil. Fince, Macarca, Japonca ve Korece de, farklı ölçülerde, bu tipe yakındır. Dil tipolojisi bize şunu gösteriyor: Diller farklı yollardan aynı amaca ulaşır. Bir Boşnak "u našim kućama" der, bir Türk "evlerimizde". Biri dört kelime kullanır, öteki bir; ama ikisi de tamamen aynı şeyi söyler.',
      null,
      [
        q('main_idea', 'Yazının ana fikri nedir?', ['Türkçe, ekleri belirli bir sırayla ekleyerek kelime kuran eklemeli bir dildir; bu düzen öğrenilebilir.', 'Türkçe, dünyanın en zor dilidir.', 'Boşnakça, Türkçeden daha mantıklı bir dildir.'], 0),
        q('mc_comprehension', 'Yazara göre bükünlü dillerde bir ek neyi yapar?', ['Çoğu zaman birden fazla bilgiyi bir arada taşır', 'Hiçbir bilgi taşımaz', 'Her zaman kelimenin başına gelir'], 0),
        q('specific_information', 'Fiilde hangi ekler en sonda gelir?', ['Kişi ekleri', 'Çatı ekleri', 'Olumsuzluk ekleri'], 0),
        q('mc_comprehension', 'Ek sırasını öğrenmenin öğrenciye faydası nedir?', ['Yeni biçimleri kendi başına çözümleyebilir', 'Hiç sözlük kullanmaz', 'Ünlü uyumunu öğrenmesi gerekmez'], 0),
        q('true_false', 'Yazara göre eklemeli olmak yalnızca Türkçeye özgüdür.', ['Doğru', 'Yanlış'], 1),
        q('contextual_vocabulary', '"Zihnine o kadar yerleşmiştir" ifadesinde "yerleşmek" ne anlama geliyor?', ['Kalıcı olarak yer etmek', 'Taşınmak', 'Unutulmak'], 0),
      ],
      [['vagon', 'railway carriage // Waggon // vagon'], ['yönelme (durumu)', 'dative (case) // Dativ // dativ'], ['tuğla', 'brick // Ziegel // cigla'], ['konuşucu', 'speaker (of a language) // Sprecher // govornik'], ['özgü', 'specific (to), peculiar // eigen, typisch // svojstven']]),
    x: [
      M('match_headings', [['Paragraf 1', 'Trenin vagonları'], ['Paragraf 2', 'Bükünlü dillerle karşılaştırma'], ['Paragraf 4', 'Ek sırasının kuralları'], ['Paragraf 5', 'Başka eklemeli diller']]),
      C('long_reading', 'What does the brick-wall image in paragraph 3 express? // Was drückt das Mauerbild aus? // Šta izražava slika zida?', ['long words look scary, but their parts are regular and stable // lange Wörter wirken bedrohlich, ihre Teile sind regelmäßig // duge riječi izgledaju strašno, ali dijelovi su pravilni', 'Turkish has no rules // keine Regeln // nema pravila', 'Turkish words are made of stone // aus Stein // od kamena'], 0),
      C('specific_information', 'How does the article show the difference between "u našim kućama" and "evlerimizde"? // Wie zeigt der Artikel den Unterschied? // Kako članak pokazuje razliku?', ['four words vs. one word with the same meaning // vier Wörter vs. eins // četiri riječi naspram jedne', 'one is wrong // eines ist falsch // jedno je pogrešno', 'they mean different things // verschiedene Bedeutungen // različita značenja'], 0),
      W('summarization', 'Summarise the article in 50–70 Turkish words for a classmate. // Fasse für eine Mitschülerin zusammen. // Sažmi za kolegu.', 50, 70, 'Yazıya göre Türkçe sondan eklemeli bir dildir: Kökün sonuna her biri tek bir görevi olan ekler belirli bir sırayla eklenir. Boşnakça gibi bükünlü dillerde ise bir ek birden çok bilgi taşır. Uzun Türkçe kelimeler ilk başta zor görünse de ek sırası düzenlidir; fiilde çatı, olumsuzluk, zaman ve kişi, isimde çoğul, iyelik ve durum sırası izlenir. Yazar, dillerin farklı yollardan aynı anlamı ifade ettiğini vurguluyor.', ['agglutinative vs. inflecting // agglutinierend vs. flektierend // aglutinativni vs. flektivni', 'suffix order // Reihenfolge // redoslijed', 'conclusion // Fazit // zaključak']),
    ],
  },
  3: {
    i: 'Grammar: suffix order in the verb – voice, negation, ability, tense, copula, person. // Grammatik: Suffixreihenfolge im Verb. // Gramatika: redoslijed nastavaka u glagolu.',
    v: [
      ph('sıfat-fiil', 'participle (verbal adjective) // das Partizip // glagolski pridjev|particip', { reg: 'technical' }),
      ph('zarf-fiil', 'converb (verbal adverb) // das Konverb // glagolski prilog', { reg: 'technical' }),
      ph('isim-fiil', 'verbal noun // das Verbalnomen // glagolska imenica', { reg: 'technical' }),
    ],
    s: [
      s('"Gelen misafir" ifadesindeki "gelen" bir sıfat-fiildir.', '"Gelen" in "gelen misafir" is a participle. // „gelen“ ist ein Partizip. // „Gelen“ u „gelen misafir“ je particip.', 'sıfat-fiil'),
      s('"-ArAk", "-Ip" ve "-ken" en sık kullanılan zarf-fiil ekleridir.', '"-ArAk", "-Ip" and "-ken" are the most common converb suffixes. // Die häufigsten Konverbsuffixe. // „-ArAk“, „-Ip“ i „-ken“ najčešći su nastavci glagolskih priloga.', 'zarf-fiil'),
      s('"Okumak", "okuma" ve "okuyuş" birer isim-fiildir.', '"Okumak", "okuma" and "okuyuş" are verbal nouns. // Das sind Verbalnomen. // „Okumak“, „okuma“ i „okuyuş“ su glagolske imenice.', 'isim-fiil'),
    ],
    g: gn('tr-g-advanced-suffix-stacking', 'The verb is built in a fixed order. 1) Root: gör- (see). 2) Voice: reciprocal -(I)ş (görüş- meet), causative -DIr (görüştür- make meet), passive -(I)l (görüştürül- be made to meet). Causative comes before passive. 3) Negation -mA or impossibility -(y)AmA: görüştürülme- / görüştürüleme-. 4) Tense/aspect/mood: -DI, -mIş, -(I)yor, -(y)AcAk, -Ar/-Ir, -mAlI, -sA. 5) Copula: past -(y)DI, evidential -(y)mIş, conditional -(y)sA: görüştürülemeyecekti. 6) Person: görüştürülemeyecektik. 7) Question mI is written separately and may stand before the person suffix in some tenses: geliyor musun, gelecek miydiniz. 8) Participles, converbs and verbal nouns (sıfat-fiil, zarf-fiil, isim-fiil) close the verb and turn it into an adjective, adverb or noun, which can then take noun suffixes: görüştürülemeyeceğimizi. Reading trick: underline the root, then circle each suffix and name its slot. // Feste Verbreihenfolge. 1) Wurzel. 2) Diathese: reziprok -(I)ş, kausativ -DIr, passiv -(I)l; Kausativ vor Passiv. 3) Verneinung -mA / Unmöglichkeit -(y)AmA. 4) Tempus/Modus. 5) Kopula -(y)DI / -(y)mIş / -(y)sA. 6) Person. 7) mI getrennt, teils vor der Person: gelecek miydiniz. 8) Partizip, Konverb, Verbalnomen schließen das Verb ab und nehmen Nominalsuffixe: görüştürülemeyeceğimizi. Lesetrick: Wurzel unterstreichen, Suffixe einkreisen und benennen. // Fiksni redoslijed u glagolu. 1) Korijen. 2) Rod: recipročni -(I)ş, kauzativ -DIr, pasiv -(I)l; kauzativ prije pasiva. 3) Negacija -mA / nemogućnost -(y)AmA. 4) Vrijeme/način. 5) Kopula -(y)DI / -(y)mIş / -(y)sA. 6) Lice. 7) mI se piše odvojeno, ponekad prije lica: gelecek miydiniz. 8) Particip, glagolski prilog, glagolska imenica zatvaraju glagol i primaju imeničke nastavke: görüştürülemeyeceğimizi. Trik: podvući korijen, zaokružiti nastavke i imenovati ih.', [
      ['İki tarafın görüştürülemeyeceği anlaşıldı.', 'It became clear that the two sides could not be brought together. // Es zeigte sich, dass man die Seiten nicht zusammenbringen konnte. // Postalo je jasno da se dvije strane ne mogu spojiti.'],
      ['Bu kararı ben vermedim, bana verdirttiler.', 'I didn\'t make this decision; they made me make it. // Man ließ mich entscheiden. // Nisam ja donio ovu odluku, natjerali su me da je donesem.'],
    ]),
    x: [
      O('word_ordering', 'Order the suffixes: "we were not able to be seen" (gör-). // Ordne die Suffixe. // Poredaj nastavke.', 'gör ül eme di k'),
      Z('verb_conjugation', 'Proje zamanında (bitirmek, causative + passive + cannot, past) ___. · Bu yolda yürü___ (cannot, aorist, evidential, 3sg: "apparently one can\'t walk")', ['bitirilemedi :: bitirilemedi,bitiremedi,bitirilmedi', 'nemezmiş :: nemezmiş,mezmiş,nemiyormuş']),
      C('correct_sentence_selection', 'Which form is correct for "it was had cleaned (they had it cleaned)"? // Welche Form ist korrekt? // Koji oblik je ispravan?', ['temizletildi', 'temizlendirildi', 'temizlitdi'], 0),
      I('sentence_transformation', 'Add "apparently" (evidential copula): Toplantı ertelenecekti. → Toplantı … // Evidential. // Evidencijal.', 'Toplantı ertelenecekmiş.'),
      M('word_matching', [['gör-üş-', 'reciprocal // reziprok // recipročno'], ['gör-dür-', 'causative // kausativ // kauzativ'], ['gör-ül-', 'passive // Passiv // pasiv'], ['gör-ün-', 'reflexive/middle // reflexiv // povratno']]),
    ],
  },
  4: {
    i: 'Listening: a (fictional) linguist explains voice in Turkish – passive, causative, reflexive, reciprocal – with everyday examples. // Hören: Eine (fiktive) Linguistin erklärt die Diathesen. // Slušanje: (izmišljena) lingvistkinja objašnjava glagolski rod.',
    v: [
      adj('edilgen', 'passive (voice) // passiv // pasivni', { reg: 'technical' }),
      adj('ettirgen', 'causative // kausativ // kauzativni', { reg: 'technical' }),
      adj('dönüşlü', 'reflexive // reflexiv // povratni', { reg: 'technical' }),
      adj('işteş', 'reciprocal // reziprok // recipročni|uzajamni', { reg: 'technical' }),
    ],
    s: [
      s('"Yazıldı" fiili edilgen çatıdadır.', 'The verb "yazıldı" is in the passive voice. // „yazıldı“ steht im Passiv. // Glagol „yazıldı“ je u pasivu.', 'edilgen'),
      s('"Yaptırmak" ettirgen bir fiildir: işi başkası yapar.', '"Yaptırmak" is a causative verb: someone else does the work. // „yaptırmak“ ist kausativ. // „Yaptırmak“ je kauzativni glagol: posao radi neko drugi.', 'ettirgen'),
      s('"Yıkanmak" dönüşlü olarak "kendini yıkamak" anlamına gelir.', 'Reflexively, "yıkanmak" means "to wash oneself". // Reflexiv: sich waschen. // Povratno, „yıkanmak“ znači „oprati se“.', 'dönüşlü'),
      s('"Bakışmak" işteş bir fiildir; iki kişi birbirine bakar.', '"Bakışmak" is a reciprocal verb; two people look at each other. // reziprok: einander ansehen. // „Bakışmak“ je recipročni glagol; dvije osobe gledaju jedna drugu.', 'işteş'),
    ],
    x: [
      C('extended_listening', 'Why does the speaker say "saçımı kestirdim" is more accurate than "saçımı kestim"? // Warum ist „kestirdim“ genauer? // Zašto je „kestirdim“ tačnije?', ['because a hairdresser cut it, not the speaker // weil der Friseur schnitt // jer je frizer šišao, ne govornik', 'because it is more polite // höflicher // ljubaznije je', 'because it is past tense // Vergangenheit // prošlo vrijeme'], 0, { a: '(Kurgusal bir konuşma.) Dil bilimci: Türkçe öğrenen arkadaşlarımın en sevdiği hata şudur: Kuaförden gelip "Saçımı kestim" derler. Türk arkadaşları da sorar: "Kendin mi kestin? Cesursun!" Çünkü Türkçede işi başkasına yaptırıyorsanız ettirgen eki kullanırsınız: Saçımı kestirdim. Arabamı yıkattım. Bir de edilgen var: Saçım kesildi, kim kestiği önemli değil. Dönüşlü çatıda kişi işi kendine yapar: yıkanmak, giyinmek, taranmak. İşteş çatıda ise iş karşılıklıdır: Sokakta iki eski arkadaş karşılaştı, sarıldılar, bakıştılar, uzun uzun konuştular, sonra vedalaştılar. Ve en güzeli: Bu ekleri üst üste koyabilirsiniz. "Görüştürülmek" ne demek? Biri sizi başka biriyle görüşmeye yönlendiriyor. Üç çatı, tek kelime!' }),
      M('listen_match', [['saçımı kestirdim', 'ettirgen'], ['saçım kesildi', 'edilgen'], ['yıkanmak', 'dönüşlü'], ['bakıştılar', 'işteş']], { a: 'Saçımı kestirdim. Saçım kesildi. Yıkanmak, giyinmek, taranmak. Bakıştılar, vedalaştılar.' }),
      C('identify_spoken_word', 'Which verb do you hear? // Welches Verb hörst du? // Koji glagol čuješ?', ['vedalaştılar', 'vedalaştırdılar', 'vedalandılar'], 0, { a: 'Sonra vedalaştılar.' }),
      C('true_false', 'The speaker says voice suffixes cannot be combined. // Diathesesuffixe sind nicht kombinierbar. // Nastavci roda se ne mogu kombinovati.', TF, 1, { a: 'Ve en güzeli: Bu ekleri üst üste koyabilirsiniz. Üç çatı, tek kelime!' }),
      I('listen_type', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Arabamı yıkattım.', { a: 'Arabamı yıkattım.' }),
    ],
  },
  5: {
    i: 'Writing: analysing long words – a step-by-step morphological breakdown and a short explanatory text. // Schreiben: lange Wörter analysieren. // Pisanje: analiza dugih riječi.',
    v: [
      n('bileşen', 'component // der Bestandteil // sastavni dio|komponenta'),
      adj('türemiş', 'derived // abgeleitet // izveden'),
      ph('ünlü uyumu', 'vowel harmony // die Vokalharmonie // vokalna harmonija'),
    ],
    s: [
      s('Bu bileşik kelimenin bileşenlerini tek tek ayırın.', 'Separate the components of this compound word one by one. // Zerlegen Sie die Bestandteile. // Razdvojite sastavne dijelove ove složenice jedan po jedan.', 'bileşenlerini'),
      s('"Bilgisayar" kelimesi "bilgi" ve "saymak"tan türemiş bir kelimedir.', '"Bilgisayar" is a word derived from "bilgi" and "saymak". // „bilgisayar“ ist abgeleitet. // „Bilgisayar“ je riječ izvedena od „bilgi“ i „saymak“.', 'türemiş'),
      s('Ünlü uyumu, eklerin hangi ünlüyle kullanılacağını belirler.', 'Vowel harmony determines which vowel the suffixes take. // Die Vokalharmonie bestimmt die Vokale. // Vokalna harmonija određuje koji će samoglasnik imati nastavci.', 'Ünlü uyumu'),
    ],
    x: [
      O('sentence_ordering', 'Order the analysis of "anlaşılamayacaklarından". // Ordne die Analyse. // Poredaj analizu.', 'Kök: anla- (anlamak) || -ş-: işteş/türetme → anlaş- || -ıl-: edilgen → anlaşıl- || -ama-: yeterliliğin olumsuzu || -yacak-: gelecek zaman sıfat-fiili || -lar-ı-ndan: çoğul, iyelik ve ayrılma'),
      C('mc_comprehension', '"Avrupalılaştıramadıklarımızdan" – what is the root? // Was ist die Wurzel? // Šta je korijen?', ['Avrupa', 'Avrupalı', 'laştır'], 0),
      Z('affix_exercise', 'göz + -lIk → göz___ · göz + -lIk + -çI → göz___ · göz + -lIk + -çI + -lIk → gözlükçü___', ['lük :: lük,lik,luk', 'lükçü :: lükçü,lükçi,lukçu', 'lük :: lük,lik,luk']),
      W('description', 'Choose one long word (e.g. "güzelleştirebileceklerimizden", "yaptırılmayacakmış" or one you find) and write a clear explanation (100–130 words) for an A2 learner: root, each suffix in order with its function, vowel harmony, and a natural translation. // Erkläre ein langes Wort (100–130 Wörter). // Objasni dugu riječ (100–130 riječi).', 100, 130, '"Güzelleştirebileceklerimizden" kelimesi ilk bakışta korkutucu görünüyor, ama adım adım çözümleyebiliriz. Kök "güzel" (lijep), bir sıfat. "-leş-" eki sıfattan fiil yapar: "güzelleşmek" (postati lijep). "-tir-" ettirgen ekidir: "güzelleştirmek" (uljepšati). "-ebil-" yeterlilik bildirir: "güzelleştirebilmek" (moći uljepšati). "-ecek" gelecek zaman sıfat-fiilidir; "-ler" çoğul, "-imiz" birinci çoğul iyelik, "-den" ise ayrılma durumudur. Bütün eklerde ince ünlüler var, çünkü kökteki ünlüler "ü" ve "e"; bu ünlü uyumunun sonucudur. Doğal bir çeviri: "od onih koje ćemo moći uljepšati". Görüldüğü gibi uzun bir Türkçe kelime, çoğu zaman bütün bir Boşnakça ifadeye karşılık gelir.', ['root + each suffix // Wurzel + jedes Suffix // korijen + svaki nastavak', 'vowel harmony // Vokalharmonie // vokalna harmonija', 'translation // Übersetzung // prijevod'], { rubric: ['clarity', 'structure', 'task'] }),
    ],
  },
  6: {
    i: 'Dialogue: (fictional) friends play with words – puns, tongue-twisters and a long-word challenge. // Dialog: Wortspiele unter Freunden (fiktiv). // Dijalog: igre riječima (izmišljeno).',
    v: [
      ph('kelime oyunu', 'pun|word game // das Wortspiel // igra riječi'),
      n('cinas', 'pun on homonyms (literary) // das Wortspiel mit Homonymen // kalambur s homonimima', { reg: 'literary' }),
      ph('ünsüz yumuşaması', 'consonant softening (p/ç/t/k → b/c/d/ğ) // die Konsonantenerweichung // umekšavanje suglasnika'),
    ],
    s: [
      s('Reklamcılar kelime oyunlarına bayılır.', 'Advertisers love puns. // Werbeleute lieben Wortspiele. // Ljudi iz reklama obožavaju igre riječima.', 'kelime oyunlarına'),
      s('Divan şairleri cinas yaparak aynı kelimeyi iki anlamda kullanırdı.', 'Divan poets used the same word in two meanings by making puns. // Die Dichter nutzten Homonymenspiele. // Divanski pjesnici koristili su istu riječ u dva značenja praveći kalambure.', 'cinas'),
      s('"Kitap → kitabı" örneği, ünsüz yumuşamasını gösterir.', 'The example "kitap → kitabı" shows consonant softening. // Das zeigt die Konsonantenerweichung. // Primjer „kitap → kitabı“ pokazuje umekšavanje suglasnika.', 'ünsüz yumuşamasını'),
    ],
    d: dl('Kelime oyunları // Wortspiele // Igre riječima', 'Fictional: Elif, Tarik and Selin play a word game on a long evening. // Fiktiv: Wortspiele am Abend. // Izmišljeno: igra riječima jedne večeri.', [
      ['Elif', 'Hadi bir oyun oynayalım: Kim en uzun anlamlı kelimeyi kurarsa kazanır. Ben başlıyorum: "Gözlükçülerimizden."', 'Let\'s play a game: whoever builds the longest meaningful word wins. I\'ll start: "Gözlükçülerimizden" (from our opticians). // Wer das längste Wort baut, gewinnt. // Hajmo igrati igru: ko složi najdužu smislenu riječ, pobjeđuje. Ja počinjem: „Gözlükçülerimizden“ (od naših optičara).'],
      ['Tarik', 'Kolay o! Ben: "Gözlükçülerimizdenmişsiniz." Yani öyle görünüyor ki siz bizim gözlükçülerimizdensiniz.', 'That\'s easy! Mine: "Gözlükçülerimizdenmişsiniz" – so it seems you are one of our opticians. // Offenbar sind Sie einer unserer Optiker. // To je lako! Ja: „Gözlükçülerimizdenmişsiniz“ – znači, izgleda da ste vi jedan od naših optičara.'],
      ['Selin', 'Hile yapıyorsun, "-mişsiniz" ile her kelimeyi uzatabilirsin! Ama tamam, kabul. Benimki: "Sağlamlaştırılamayacaklarından."', 'You\'re cheating – you can lengthen any word with "-mişsiniz"! But OK, accepted. Mine: "Sağlamlaştırılamayacaklarından." // Du schummelst! Aber gut. // Varaš, sa „-mişsiniz“ možeš produžiti svaku riječ! Ali dobro, prihvaćam. Moja: „Sağlamlaştırılamayacaklarından.“'],
      ['Elif', 'Vay! Açıkla bakalım, ne demek o?', 'Wow! Explain it then, what does it mean? // Erklär mal! // Vau! Objasni, šta to znači?'],
      ['Selin', '"Sağlam" sağlam demek; "-laş" sağlam olmak; "-tır" sağlam hâle getirmek; "-ıl" edilgen; "-ama" yapılamamak; "-yacak" gelecek; "-lar-ı-ndan"… Yani "güçlendirilemeyecek olanlarından", mesela eski bir binanın duvarlarından söz ediyorsak.', '"Sağlam" means solid; "-laş" become solid; "-tır" make solid; "-ıl" passive; "-ama" cannot be done; "-yacak" future; "-lar-ı-ndan"… So "from those of them that will not be able to be reinforced", for instance if we\'re talking about an old building\'s walls. // Von denen, die nicht verstärkt werden können. // „Sağlam“ znači čvrst; „-laş“ postati čvrst; „-tır“ učiniti čvrstim; „-ıl“ pasiv; „-ama“ ne moći; „-yacak“ budućnost; „-lar-ı-ndan“… Dakle „od onih koji se neće moći ojačati“, npr. kad govorimo o zidovima stare zgrade.'],
      ['Tarik', 'Tamam, sen kazandın. Ama şimdi tekerleme sırası: "Şu köşe yaz köşesi, şu köşe kış köşesi…" Hızlı söyle bakalım!', 'OK, you win. But now it\'s tongue-twister time: "This corner is the summer corner, that corner is the winter corner…" Say it fast! // Jetzt Zungenbrecher! // Dobro, ti si pobijedila. Ali sad su na redu brzalice: „Ovaj ugao je ljetni ugao, onaj ugao je zimski ugao…“ Reci brzo!'],
      ['Elif', 'Ben pes ediyorum. Dilim dolandı bile!', 'I give up. My tongue is already twisted! // Ich gebe auf! // Ja odustajem. Već mi se jezik zapetljao!'],
    ]),
    x: [
      C('dialogue_comprehension', 'Why does Selin say Tarik is cheating? // Warum schummelt Tarik? // Zašto Tarik vara?', ['because "-mişsiniz" can lengthen any word // weil man jedes Wort verlängern kann // jer se sa „-mişsiniz“ svaka riječ može produžiti', 'because his word is not Turkish // nicht türkisch // nije turska riječ', 'because he used a dictionary // Wörterbuch // koristio je rječnik'], 0),
      C('dialogue_comprehension', 'What could "sağlamlaştırılamayacaklarından" refer to? // Worauf könnte es sich beziehen? // Na šta se može odnositi?', ['walls of an old building that cannot be reinforced // Mauern, die nicht verstärkt werden können // zidovi stare zgrade koji se ne mogu ojačati', 'healthy people // gesunde Menschen // zdravi ljudi', 'a new car // ein neues Auto // novi auto'], 0),
      C('identify_spoken_word', 'Which word repeats in the tongue-twister? // Was wiederholt sich? // Šta se ponavlja?', ['köşe', 'yaz', 'kış'], 0, { a: 'Şu köşe yaz köşesi, şu köşe kış köşesi, ortada su şişesi.' }),
      I('complete_sentence', 'Elif gives up: "Ben pes ediyorum. Dilim …" // Elif gibt auf. // Elif odustaje.', 'dolandı|dolandı bile|dolaştı'),
      P('repeat_sentence', { t: 'Şu köşe yaz köşesi, şu köşe kış köşesi, ortada su şişesi.' }),
    ],
  },
  7: {
    i: 'Grammar: suffix order in the noun – plural, possessive, case, -ki and the copula; restarting with -ki. // Grammatik: Suffixreihenfolge im Nomen. // Gramatika: redoslijed nastavaka u imenici.',
    v: [
      ph('çoğul eki', 'plural suffix // das Pluralsuffix // nastavak za množinu'),
      ph('soru eki', 'question particle // die Fragepartikel // upitna rječca'),
      ph('kaynaştırma harfi', 'buffer consonant (y, n, s, ş) // der Bindekonsonant // umetnuti suglasnik'),
    ],
    s: [
      s('Türkçede çoğul eki, iyelik ekinden önce gelir.', 'In Turkish the plural suffix comes before the possessive suffix. // Plural vor Possessiv. // U turskom nastavak za množinu dolazi prije posvojnog.', 'çoğul eki'),
      s('Soru eki ayrı yazılır ama ünlü uyumuna uyar.', 'The question particle is written separately but follows vowel harmony. // Die Fragepartikel steht getrennt. // Upitna rječca piše se odvojeno, ali slijedi vokalnu harmoniju.', 'Soru eki'),
      s('"Arabası" kelimesindeki "s" bir kaynaştırma harfidir.', 'The "s" in "arabası" is a buffer consonant. // Das „s“ ist ein Bindekonsonant. // „s“ u riječi „arabası“ je umetnuti suglasnik.', 'kaynaştırma harfidir'),
    ],
    g: gn('tr-g-advanced-suffix-stacking', 'Noun suffix order. 1) Root + derivation: göz-lük-çü. 2) Plural -lAr: gözlükçüler. 3) Possessive: gözlükçülerimiz. 4) Case: gözlükçülerimizden. 5) -ki (relative "the one(s) in/of") after locative or genitive, which turns the word into a new noun that can take plural, case etc. again: evimizdeki → evimizdekiler → evimizdekilerden. 6) Copula / person: gözlükçülerimizdenmiş (apparently from our opticians), gözlükçülerimizdensiniz (you are one of our opticians). 7) Buffer consonants: y after vowels before vowel suffixes (arabaya), s in 3rd person possessive (arabası), n before case after 3rd person possessive (arabasında). 8) Common learner errors: possessive before plural (*kitabımlar), forgetting n (*arabasıda), adding -ki after the wrong case (*evimizeki). // Nominalreihenfolge. 1) Wurzel + Ableitung. 2) Plural. 3) Possessiv. 4) Kasus. 5) -ki nach Lokativ/Genitiv, das Wort kann neu Plural, Kasus usw. nehmen: evimizdekilerden. 6) Kopula/Person: gözlükçülerimizdenmiş. 7) Bindekonsonanten y, s, n: arabaya, arabası, arabasında. 8) Typische Fehler: *kitabımlar, *arabasıda, *evimizeki. // Redoslijed u imenici. 1) Korijen + tvorba. 2) Množina. 3) Posvojni. 4) Padež. 5) -ki iza lokativa/genitiva; riječ ponovo prima množinu, padež itd.: evimizdekilerden. 6) Kopula/lice: gözlükçülerimizdenmiş. 7) Umetnuti suglasnici y, s, n: arabaya, arabası, arabasında. 8) Česte greške: *kitabımlar, *arabasıda, *evimizeki.', [
      ['Bu fotoğraftakiler senin kuzenlerin mi?', 'Are the people in this photo your cousins? // Sind die Leute auf dem Foto deine Cousins? // Jesu li ovi na fotografiji tvoji rođaci?'],
      ['Annemlerdekiler daha eski kitaplar.', 'The ones at my parents\' are older books. // Die bei meinen Eltern sind älter. // Ove kod mojih roditelja su starije knjige.'],
    ]),
    x: [
      Z('affix_exercise', 'kitap + PL + 1sg POSS → kitap___ · araba + 3sg POSS + LOC → araba___ · ev + 1pl POSS + LOC + ki + PL → ev___', ['larım :: larım,ımlar,lerim', 'sında :: sında,sıda,ında', 'imizdekiler :: imizdekiler,imizkiler,lerimizdeki']),
      C('correct_sentence_selection', 'Which is correct? // Was ist korrekt? // Šta je ispravno?', ['Masadakileri kaldırır mısın?', 'Masakileri kaldırır mısın?', 'Masadakilerleri kaldırır mısın?'], 0),
      I('grammar_correction', 'Correct: Arkadaşımlarla arabasıda konuştuk. // Korrigiere. // Ispravi.', 'Arkadaşlarımla arabasında konuştuk.'),
      O('word_ordering', 'Build: "Are you (pl.) apparently from our village?" // Bilde den Satz. // Složi rečenicu.', 'Siz de bizim köyümüzdenmişsiniz öyle mi?'),
      M('word_matching', [['-lAr', 'plural // Plural // množina'], ['-(I)mIz', '1pl possessive // 1. Pl. Possessiv // posvojni 1. l. mn.'], ['-DAn', 'ablative // Ablativ // ablativ'], ['-ki', 'the one(s) in/of // der/die in // onaj koji je u']]),
    ],
  },
  8: {
    i: 'Culture: "the longest word" – a language game Turks love, and what it tells us about the language. // Kultur: „das längste Wort“. // Kultura: „najduža riječ“.',
    v: [
      n('üretkenlik', 'productivity (of a suffix) // die Produktivität // produktivnost'),
      v('kuramsal olarak', 'adverb', 'theoretically // theoretisch // teorijski', { id: 'kuramsal-olarak' }),
      ph('dil oyunu', 'language game // das Sprachspiel // jezička igra'),
    ],
    s: [
      s('"-lIk" ekinin üretkenliği çok yüksektir; neredeyse her isme eklenebilir.', 'The productivity of "-lIk" is very high; it can be added to almost any noun. // „-lIk“ ist sehr produktiv. // Nastavak „-lIk“ je vrlo produktivan; može se dodati gotovo svakoj imenici.', 'üretkenliği'),
      s('Kuramsal olarak bir kelimeye sonsuz sayıda ek eklenebilir mi?', 'Theoretically, can an infinite number of suffixes be added to a word? // Theoretisch unendlich viele Suffixe? // Može li se teorijski riječi dodati beskonačno mnogo nastavaka?', 'Kuramsal olarak'),
      s('Çocuklar en uzun kelimeyi bulmak için bir dil oyunu oynuyordu.', 'The children were playing a language game to find the longest word. // Die Kinder spielten ein Sprachspiel. // Djeca su igrala jezičku igru tražeći najdužu riječ.', 'dil oyunu'),
    ],
    c: 'Ask Turks about "the longest Turkish word" and many will laugh and quote Çekoslovakyalılaştıramadıklarımızdanmışsınız – roughly "You are apparently one of those whom we could not make Czechoslovakian". It is a schoolyard classic, a joke word rather than something anyone would really say, and it has outlived Czechoslovakia itself. An even longer showpiece that circulates in quizzes and on the internet is Muvaffakiyetsizleştiricileştiriveremeyebileceklerimizdenmişsinizcesine, built on the Arabic loan muvaffakiyet ("success"). Such words show something real: because Turkish suffixes are regular and productive, there is in theory no fixed upper limit to the length of a word, and speakers can understand new combinations they have never heard before. In practice, however, everyday words rarely carry more than four or five suffixes, and very long forms sound playful or bureaucratic. Linguists use such examples to illustrate agglutination, and language teachers use them to show learners that a "monster word" is just a chain of familiar pieces. Bosnian has its own long words and tongue-twisters, but their length usually comes from compounding and prefixes rather than long chains of suffixes. // Fragt man nach dem „längsten türkischen Wort“, zitieren viele lachend Çekoslovakyalılaştıramadıklarımızdanmışsınız – etwa „Sie sind offenbar einer von denen, die wir nicht zu Tschechoslowaken machen konnten“. Ein Schulhofklassiker und Scherzwort, das die Tschechoslowakei überlebt hat. Noch länger ist das in Quizzen kursierende Muvaffakiyetsizleştiricileştiriveremeyebileceklerimizdenmişsinizcesine (Basis: muvaffakiyet „Erfolg“). Solche Wörter zeigen etwas Echtes: Da Suffixe regelmäßig und produktiv sind, gibt es theoretisch keine feste Obergrenze, und Sprecher verstehen neue Kombinationen. Im Alltag tragen Wörter aber selten mehr als vier oder fünf Suffixe; sehr lange Formen wirken verspielt oder bürokratisch. Im Bosnischen entsteht Länge eher durch Komposition und Präfixe. // Upitate li Turke za „najdužu tursku riječ“, mnogi će se nasmijati i navesti Çekoslovakyalılaştıramadıklarımızdanmışsınız – otprilike „Vi ste navodno jedan od onih koje nismo uspjeli pretvoriti u Čehoslovake“. To je školski klasik, šaljiva riječ koja je nadživjela samu Čehoslovačku. Još dužu, Muvaffakiyetsizleştiricileştiriveremeyebileceklerimizdenmişsinizcesine (na osnovi muvaffakiyet „uspjeh“), možete naći u kvizovima i na internetu. Takve riječi pokazuju nešto stvarno: budući da su nastavci pravilni i produktivni, teorijski nema fiksne gornje granice dužine riječi, a govornici razumiju nove kombinacije. U praksi svakodnevne riječi rijetko imaju više od četiri-pet nastavaka; vrlo dugi oblici zvuče razigrano ili birokratski. U bosanskom dužina riječi češće dolazi od slaganja i prefiksa.',
    x: [
      C('mc_comprehension', 'Why is Çekoslovakyalılaştıramadıklarımızdanmışsınız funny today? // Warum ist das Wort heute lustig? // Zašto je riječ danas smiješna?', ['it outlived Czechoslovakia and no one really says it // es hat die Tschechoslowakei überlebt // nadživjela je Čehoslovačku', 'it is a swear word // Schimpfwort // psovka', 'it is in the constitution // in der Verfassung // u ustavu je'], 0),
      C('true_false', 'According to the text, everyday Turkish words often have ten or more suffixes. // Alltagswörter haben oft zehn Suffixe. // Svakodnevne riječi često imaju deset nastavaka.', TF, 1),
      C('specific_information', 'On which loanword is the longer showpiece word built? // Auf welchem Lehnwort beruht das längere Wort? // Na kojoj posuđenici?', ['muvaffakiyet', 'Çekoslovakya', 'göz'], 0),
      O('word_ordering', 'Rebuild the classic word from its parts. // Baue das Wort zusammen. // Sastavi riječ.', 'Çekoslovakya lı laş tır ama dık lar ımız dan mış sınız'),
      W('open_question', 'Invent your own long Turkish word (at least 7 suffixes) on a modern topic, then explain its parts and meaning in 60–80 words. // Erfinde ein langes Wort und erkläre es. // Izmisli dugu riječ i objasni je.', 60, 80, 'Benim kelimem: "Dijitalleştiremediklerimizdenmişsiniz." Kök "dijital" (sıfat). "-leş" sıfattan fiil yapar: dijital olmak. "-tir" ettirgen: dijital hâle getirmek. "-eme" yapamamak; "-dik" sıfat-fiil; "-ler" çoğul; "-imiz" bizim; "-den" ayrılma; "-miş" rivayet; "-siniz" siz. Anlamı: "Görünüşe göre siz, dijital hâle getiremediğimiz kişilerdensiniz." Mesela hâlâ kâğıt fatura isteyen bir müşteriye şakayla söylenebilir.', ['7+ suffixes // 7+ Suffixe // 7+ nastavaka', 'each part explained // jedes Teil erklärt // svaki dio objašnjen', 'context // Kontext // kontekst']),
    ],
  },
  9: {
    i: 'Speaking: explaining word structure aloud – guiding a listener through a long word step by step. // Sprechen: Wortbau mündlich erklären. // Govor: usmeno objašnjavanje strukture riječi.',
    v: [
      ph('birleşik zaman', 'compound tense // die zusammengesetzte Zeit // složeno vrijeme'),
      ph('zaman eki', 'tense suffix // das Tempussuffix // nastavak za vrijeme'),
      vb('çekimlemek', 'çekimliyorum', 'to inflect|to conjugate // flektieren|konjugieren // mijenjati po licima|konjugovati', { reg: 'technical' }),
    ],
    s: [
      s('"Gelecekmiş" bir birleşik zamandır: gelecek zaman ve rivayet.', '"Gelecekmiş" is a compound tense: future plus evidential. // Futur plus Evidential. // „Gelecekmiş“ je složeno vrijeme: budućnost i evidencijal.', 'birleşik zaman'),
      s('Zaman ekinden sonra kişi eki gelir.', 'The person suffix comes after the tense suffix. // Nach dem Tempussuffix kommt die Person. // Nakon nastavka za vrijeme dolazi lični nastavak.', 'Zaman ekinden'),
      s('Bu fiili bütün kişilere göre çekimleyin.', 'Conjugate this verb for all persons. // Konjugieren Sie das Verb. // Konjugujte ovaj glagol u svim licima.', 'çekimleyin'),
    ],
    x: [
      P('presentation', { q: 'Explain the structure of "görüştürülemeyeceklerini" aloud (about 1 minute) as if teaching a classmate: root, each suffix in order, its function, and a natural translation. Use signposting (önce, sonra, ardından, en sonda). // Erkläre das Wort mündlich. // Objasni riječ usmeno.', m: 'Bu kelimeyi birlikte parçalara ayıralım. Önce kökü bulalım: "gör-", yani görmek. Sonra "-üş" geliyor; bu işteş çatı eki, "görüşmek" yani buluşmak, konuşmak. Ardından "-tür" ettirgen eki: "görüştürmek", yani iki kişiyi buluşturmak. Sonra "-ül" edilgen eki: "görüştürülmek", buluşturulmak. "-eme" yeterliliğin olumsuzu: buluşturulamamak. "-yecek" gelecek zaman sıfat-fiili. "-leri" çoğul ve üçüncü kişi iyelik, en sonda da "-ni" belirtme durumu. Yani "görüştürülemeyeceklerini" demek, "onların bir araya getirilemeyeceklerini" demek. Bir cümlede: "Arabulucu, iki tarafın görüştürülemeyeceklerini anladı."', e: ['önce', 'sonra', 'ardından', 'en sonda', 'ettirgen', 'edilgen'] }),
      P('answer_spoken_question', { q: 'Türkçede uzun kelimeler sizi korkutuyor mu? Onlarla nasıl başa çıkıyorsunuz?', m: 'İlk başlarda çok korkutuyordu, itiraf edeyim. Bir kelimeye bakıyordum ve sanki bir tren geçiyordu gözümün önünden. Ama sonra bir yöntem geliştirdim: Önce kökü buluyorum, sonra ekleri sondan başa doğru okuyorum. Kişi eki ve zaman eki genellikle tanıdık; asıl zorluk ortadaki çatı ekleri. Artık uzun kelimeler bana bir bulmaca gibi geliyor ve çözünce ayrı bir zevk alıyorum.', e: ['kökü', 'ekleri', 'bulmaca'] }),
      C('appropriate_response', 'A classmate asks: "Neden \'kitabımlar\' değil de \'kitaplarım\'?" Best explanation? // Beste Erklärung? // Najbolje objašnjenje?', ['Çünkü isimde çoğul eki iyelik ekinden önce gelir.', 'Çünkü kitap kelimesi düzensizdir.', 'İkisi de doğru.'], 0),
      P('read_aloud', { t: 'Önce kökü bulun, sonra ekleri tek tek ayırın; en sonda bütün kelimeyi yeniden birleştirip anlamını söyleyin.' }),
    ],
  },
  10: {
    i: 'Chapter review: morphology terms, verb and noun suffix order, voice, long words. // Kapitelwiederholung. // Ponavljanje poglavlja.',
    v: [],
    s: [
      s('Uzun bir kelime, tanıdık parçalardan oluşan bir zincirdir.', 'A long word is a chain made of familiar pieces. // Ein langes Wort ist eine Kette vertrauter Teile. // Duga riječ je lanac sastavljen od poznatih dijelova.', 'zincirdir'),
    ],
    x: [
      Z('multiple_blanks', 'Saçımı ___. (had it cut) · Bu kapı ___. (cannot be opened, aorist) · Evimiz___ daha büyük. (the ones in our house)', ['kestirdim :: kestirdim,kestim,kesildim', 'açılamaz :: açılamaz,açamaz,açılmaz', 'dekiler :: dekiler,kiler,dekileri']),
      M('word_matching', [['ettirgen', 'causative // kausativ // kauzativ'], ['işteş', 'reciprocal // reziprok // recipročan'], ['bükünlü', 'inflecting // flektierend // flektivan'], ['kaynaştırma harfi', 'buffer consonant // Bindekonsonant // umetnuti suglasnik'], ['üretkenlik', 'productivity // Produktivität // produktivnost']]),
      C('reverse_translation', 'Apparently the meeting will be postponed. // Angeblich wird das Treffen verschoben. // Navodno će sastanak biti odgođen.', ['Toplantı ertelenecekmiş.', 'Toplantı ertelenmişecek.', 'Toplantı ertelemiş olacak.'], 0),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Uzun bir kelime, tanıdık parçalardan oluşan bir zincirdir.|Uzun bir kelime tanıdık parçalardan oluşan bir zincirdir.', { a: 'Uzun bir kelime, tanıdık parçalardan oluşan bir zincirdir.' }),
      C('listen_select', 'Which form do you hear? // Welche Form hörst du? // Koji oblik čuješ?', ['yaptırılamayacakmış', 'yaptırılmayacakmış', 'yapılamayacakmış'], 0, { a: 'Bu iş bu bütçeyle yaptırılamayacakmış.' }),
      W('essay', 'Write a short reflective text (120–150 words): "Türkçenin eklemeli yapısı bir öğrenci olarak beni nasıl etkiliyor?" Compare with Bosnian/German/English, give two long-word examples you analysed and one strategy. // Reflexionstext (120–150 Wörter). // Refleksivni tekst (120–150 riječi).', 120, 150, 'Türkçenin eklemeli yapısı, öğrenciliğimin hem en zor hem de en eğlenceli yanı oldu. Boşnakçada anlamı birçok kelimeyle, edatlarla ve kelime sonlarındaki değişikliklerle kurarız; Türkçede ise çoğu zaman tek bir kelime bütün bir ifadeye karşılık geliyor. Örneğin "evlerimizdeki" kelimesini çevirmek için Boşnakçada "u našim kućama" ve bir ilgi cümlesi gerekiyor.\n\nBaşlangıçta "yaptırılamayacakmış" gibi kelimeler bana okunmaz geliyordu. Şimdi ise onları parçalara ayırıyorum: yap-tır-ıl-ama-yacak-mış. Her parçanın tek bir görevi olduğunu bilmek bana güven veriyor. "Gözlükçülerimizden" gibi kelimeleri de artık kendim kurabiliyorum.\n\nEn faydalı stratejim, kökü bulduktan sonra ekleri sondan başa doğru okumak oldu. Böylece önce kimden, sonra ne zaman, en sonda ne olduğunu anlıyorum. Kısacası eklemeli yapı, korkulacak bir duvar değil, çözülmeyi bekleyen bir bulmaca.', ['comparison // Vergleich // poređenje', 'two analysed examples // zwei Beispiele // dva primjera', 'strategy // Strategie // strategija'], { rubric: ['coherence', 'task', 'grammar'] }),
    ],
  },
};
module.exports = fin(ch);
