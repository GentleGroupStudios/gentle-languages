const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { fin } = require('./_x');

// C1 c11 — Osmanlıca Mirası (ottoman-loan-patterns). The "old document" and the inscription are written for the course (fictional, labelled). Debate is balanced.
const ch = {
  1: {
    i: 'Arabic and Persian loanwords and the world of Ottoman writing: inscription, imperial edict, monogram, calligrapher, etymology, manuscript copy. // Arabische und persische Lehnwörter. // Arapske i perzijske posuđenice.',
    r: 'osmanlica arapca farsca koken alinti-kelime',
    v: [
      n('kitabe', 'inscription (on a building) // die Inschrift // natpis (na građevini)|kitabe'),
      n('ferman', 'imperial edict|firman // der Ferman|das Dekret // ferman'),
      n('tuğra', 'tughra (Sultan\'s monogram) // die Tughra // tugra'),
      n('hattat', 'calligrapher // der Kalligraf // kaligraf|hattat'),
      ph('hat sanatı', 'the art of calligraphy // die Kalligrafie // umjetnost kaligrafije'),
      n('etimoloji', 'etymology // die Etymologie // etimologija'),
      n('lügat', 'dictionary|word (old) // das Wörterbuch (veraltet) // rječnik (staro)|lugat', { reg: 'literary' }),
      n('nüsha', 'copy (of a manuscript/book)|issue // das Exemplar|die Abschrift // primjerak|prijepis'),
    ],
    s: [
      s('Çeşmenin üzerindeki kitabe hâlâ okunabiliyor.', 'The inscription above the fountain can still be read. // Die Inschrift ist noch lesbar. // Natpis iznad česme još se može pročitati.', 'kitabe'),
      s('Müzede padişahın bir fermanı sergileniyor.', 'An edict of the sultan is on display in the museum. // Ein Ferman des Sultans wird ausgestellt. // U muzeju je izložen sultanov ferman.', 'fermanı'),
      s('Her padişahın kendine özgü bir tuğrası vardı.', 'Every sultan had his own tughra. // Jeder Sultan hatte seine Tughra. // Svaki sultan imao je svoju tugru.', 'tuğrası'),
      s('Hattat, tek bir harfi yazmak için saatlerce çalışabilir.', 'A calligrapher may work for hours to write a single letter. // Ein Kalligraf arbeitet stundenlang an einem Buchstaben. // Kaligraf može satima raditi na jednom jedinom slovu.', 'Hattat'),
      s('Hat sanatı bugün de yeni öğrenciler yetiştiriyor.', 'The art of calligraphy still trains new students today. // Die Kalligrafie bildet weiter Schüler aus. // Umjetnost kaligrafije i danas odgaja nove učenike.', 'Hat sanatı'),
      s('Bir kelimenin etimolojisi bazen şaşırtıcı bir hikâye anlatır.', 'A word\'s etymology sometimes tells a surprising story. // Die Etymologie erzählt Geschichten. // Etimologija riječi ponekad priča iznenađujuću priču.', 'etimolojisi'),
      s('Dedem bilmediği kelimeleri eski bir lügatten bakardı.', 'My grandfather used to look up words he didn\'t know in an old dictionary. // Er schlug in einem alten Wörterbuch nach. // Djed je nepoznate riječi tražio u starom rječniku.', 'lügatten'),
      s('Bu eserin dünyada yalnızca üç nüshası kaldı.', 'Only three copies of this work remain in the world. // Nur drei Exemplare sind erhalten. // Od ovog djela na svijetu su ostala samo tri primjerka.', 'nüshası'),
    ],
    x: [
      M('word_matching', [['kitabe', 'inscription // Inschrift // natpis'], ['ferman', 'edict // Dekret // ferman'], ['tuğra', 'sultan\'s monogram // Tughra // tugra'], ['hattat', 'calligrapher // Kalligraf // kaligraf'], ['nüsha', 'copy // Exemplar // primjerak']]),
      K('word_categorization', [['Arabic origin // arabisch // arapsko', ['kitap', 'mektep', 'kalem']], ['Persian origin // persisch // perzijsko', ['pencere', 'bahçe', 'hafta']]]),
      C('vocabulary_in_context', 'Kütüphanede kitabın 15. yüzyıldan kalma el yazması bir ___ bulundu.', ['nüshası', 'tuğrası', 'kitabesi'], 0),
      C('synonym_selection', 'Modern equivalent of "lügat": // Modernes Wort: // Moderna riječ:', ['sözlük', 'mektup', 'defter'], 0),
      I('vocabulary_recall', 'Turkish for "the art of calligraphy"? // Türkisch für Kalligrafie? // Turski za kaligrafiju?', 'hat sanatı|hüsnühat|hüsn-ü hat'),
    ],
  },
  2: {
    i: 'Reading: an "old" newspaper notice in Ottoman-style Turkish, transcribed into Latin letters. It was written for this course (not a real document); a modern Turkish glossary helps. // Lesen: eine im osmanischen Stil geschriebene Zeitungsanzeige (für den Kurs verfasst). // Čitanje: novinski oglas u osmanskom stilu (napisan za kurs).',
    v: [
      n('ahali', 'inhabitants|the populace // die Bevölkerung|Einwohner // stanovništvo|ahali'),
      n('havadis', 'news (Ottoman) // Nachrichten (veraltet) // vijesti (staro)', { reg: 'literary' }),
      n('mecmua', 'journal|magazine (old) // die Zeitschrift (veraltet) // časopis (staro)|medžmua'),
      n('tefrika', 'serial (in a newspaper) // der Fortsetzungsroman // podlistak|nastavci u novinama'),
    ],
    s: [
      s('Köyün ahalisi meydanda toplandı.', 'The village inhabitants gathered in the square. // Die Dorfbewohner versammelten sich. // Seljani su se okupili na trgu.', 'ahalisi'),
      s('Eski gazetelerde "havadis" kelimesi sıkça geçer.', 'The word "havadis" often appears in old newspapers. // „havadis“ in alten Zeitungen. // Riječ „havadis“ često se javlja u starim novinama.', 'havadis'),
      s('Dedemin kütüphanesinde eski mecmualar duruyor.', 'Old journals are kept in my grandfather\'s library. // Alte Zeitschriften stehen dort. // U djedovoj biblioteci stoje stari časopisi.', 'mecmualar'),
      s('Pek çok roman önce gazetede tefrika edilmiş, sonra kitap olarak basılmış.', 'Many novels were first serialised in newspapers, then printed as books. // Viele Romane erschienen zuerst als Fortsetzung. // Mnogi romani prvo su izlazili u nastavcima u novinama, a zatim kao knjige.', 'tefrika edilmiş'),
    ],
    rd: rd('Bir "eski" gazete ilanı', 'news',
      '(Aşağıdaki ilan, bu ders için eski üslupla yazılmış kurgusal bir metindir; gerçek bir belge değildir.)\n\nİLÂN\n\nKasabamız ahalisinin malûmu olduğu üzere, Çarşı Mahallesi\'nde bulunan mektebin binası, senelerdenberi tamire muhtaç bir hâlde bulunmakta idi. Mahalle ahalisinin ve muhterem esnafın hamiyetperverâne teberruatıyla bu kere binanın tamiri hitam bulmuş ve mektep, tedrisata yeniden küşat olunmuştur.\n\nMektebe kaydolunmak arzusunda bulunan etfalin velileri, tafsilat almak üzere her gün öğleden sonra mektep müdürü Efendi\'ye müracaat edebilirler. Fakir ailelerin evlatlarından ücret alınmayacağı ve kitap ile kırtasiyenin meccanen tevzi olunacağı ayrıca ilân olunur.\n\nTeberruatta bulunan zevata alenen arz-ı teşekkür olunur.\n\n— Mektep Encümeni\n\n* * *\n\nSADELEŞTİRİLMİŞ HÂLİ\n\nKasabamız halkının bildiği gibi, Çarşı Mahallesi\'ndeki okulun binası yıllardır onarılmayı bekliyordu. Mahalle halkının ve değerli esnafın cömert bağışlarıyla binanın onarımı tamamlandı ve okul yeniden eğitime açıldı. (Devamını siz sadeleştirin.)',
      null,
      [
        q('main_idea', 'İlanın konusu nedir?', ['Onarılan mahalle okulunun yeniden açılması ve kayıt bilgileri', 'Yeni bir caminin yapılması', 'Bir gazetenin kapanması'], 0),
        q('specific_information', 'Okulun onarımı nasıl finanse edilmiş?', ['Mahalle halkının ve esnafın bağışlarıyla', 'Devlet bütçesiyle', 'Bir yabancı vakıfla'], 0),
        q('contextual_vocabulary', '"Meccanen" ne demektir?', ['Ücretsiz, bedava', 'Pahalı', 'Yavaş yavaş'], 0),
        q('specific_information', 'Fakir ailelerin çocukları için ne söz veriliyor?', ['Ücret alınmayacak ve kitap-kırtasiye ücretsiz dağıtılacak', 'Okula kabul edilmeyecekler', 'Ayrı bir binada okuyacaklar'], 0),
        q('contextual_vocabulary', '"Etfal" kelimesinin bugünkü karşılığı nedir?', ['Çocuklar', 'Öğretmenler', 'Esnaf'], 0),
        q('true_false', 'Bu ilan gerçek bir arşiv belgesidir.', ['Doğru', 'Yanlış'], 1),
      ],
      [['malûm', 'known // bekannt // poznat'], ['muhtaç', 'in need of // bedürftig // potreban'], ['hamiyetperverâne', 'public-spiritedly // gemeinnützig // rodoljubivo, plemenito'], ['teberruat', 'donations // Spenden // prilozi'], ['hitam bulmak', 'to come to an end // enden // završiti se'], ['tedrisat', 'teaching, education // Unterricht // nastava'], ['küşat', 'opening // Eröffnung // otvaranje'], ['etfal', 'children // Kinder // djeca'], ['müracaat etmek', 'to apply // sich wenden an // obratiti se'], ['meccanen', 'free of charge // kostenlos // besplatno'], ['tevzi', 'distribution // Verteilung // podjela'], ['zevat', 'persons (honorific) // Personen // osobe'], ['encümen', 'committee // Ausschuss // odbor']]),
    x: [
      M('word_matching', [['teberruat', 'bağışlar'], ['tedrisat', 'eğitim, öğretim'], ['etfal', 'çocuklar'], ['müracaat etmek', 'başvurmak'], ['tevzi', 'dağıtım']]),
      C('long_reading', '"hamiyetperverâne" contains which Persian suffixes? // Welche persischen Suffixe? // Koji perzijski sufiksi?', ['-perver (loving) and -âne (manner) // -perver und -âne // -perver i -âne', '-hane and -dar // -hane und -dar // -hane i -dar', 'none // keine // nijedan'], 0),
      W('summarization', 'Finish the simplified (sadeleştirilmiş) version of the notice in modern Turkish (60–80 words). // Vereinfache den Rest. // Pojednostavi ostatak.', 60, 80, 'Okula kaydolmak isteyen çocukların velileri, ayrıntılı bilgi almak için her gün öğleden sonra okul müdürüne başvurabilirler. Ayrıca yoksul ailelerin çocuklarından ücret alınmayacağı, kitap ve kırtasiye malzemelerinin de ücretsiz dağıtılacağı duyurulur. Bağışta bulunan herkese açıkça teşekkür ederiz. — Okul Kurulu', ['modern words // moderne Wörter // moderne riječi', 'complete content // vollständig // potpun sadržaj']),
      C('mc_comprehension', 'Why is "Efendi" written with a capital letter after "mektep müdürü"? // Warum „Efendi“? // Zašto „Efendi“?', ['it is an Ottoman honorific title // osmanischer Ehrentitel // osmanska počasna titula', 'it is a surname // Nachname // prezime', 'it is a mistake // Fehler // greška'], 0),
    ],
  },
  3: {
    i: 'Grammar: Persian izafet (Türkiye-i Cedid, Bab-ı Ali, hüsn-ü hat) and fused Ottoman compounds that still live in modern Turkish. // Grammatik: persische Izafet. // Gramatika: perzijski izafet.',
    v: [
      n('izafet', 'izafet (Persian genitive construction) // die Izafet // izafet', { reg: 'technical' }),
      n('terkip', 'compound|construction (Ottoman grammar) // die Verbindung|Zusammensetzung // spoj|konstrukcija', { reg: 'technical' }),
      n('hüsnükuruntu', 'wishful thinking // das Wunschdenken // pusta želja|samozavaravanje'),
      adj('alelade', 'ordinary|run-of-the-mill // gewöhnlich // običan|svakidašnji'),
    ],
    s: [
      s('"Bab-ı Ali" bir Farsça izafet örneğidir.', '"Bab-ı Ali" is an example of a Persian izafet. // Ein Beispiel für eine persische Izafet. // „Bab-ı Ali“ je primjer perzijskog izafeta.', 'izafet'),
      s('Osmanlıcada Arapça ve Farsça terkipler çok yaygındı.', 'Arabic and Persian compounds were very common in Ottoman Turkish. // Arabische und persische Verbindungen waren häufig. // U osmanskom turskom arapski i perzijski spojevi bili su vrlo česti.', 'terkipler'),
      s('Projenin bir ayda biteceğini düşünmek hüsnükuruntudan başka bir şey değil.', 'Thinking the project will be finished in a month is nothing but wishful thinking. // Das ist reines Wunschdenken. // Misliti da će projekat biti gotov za mjesec dana nije ništa drugo nego pusta želja.', 'hüsnükuruntudan'),
      s('Alelade bir gün gibi başladı, ama hayatımı değiştirdi.', 'It began like an ordinary day but it changed my life. // Es begann wie ein gewöhnlicher Tag. // Počeo je kao običan dan, ali mi je promijenio život.', 'Alelade'),
    ],
    g: gn('tr-g-ottoman-loan-patterns', 'Persian izafet = head + -ı/-i/-u/-ü + modifier (reverse of Turkish order): Bab-ı Ali "the High Gate" (Sublime Porte), Türkiye-i Cedid "New Türkiye", hüsn-ü hat "beauty of script" = calligraphy, ehl-i vukuf "expert". After a vowel: -yı/-yi (Kâbe-yi …; in names written as "-yi"). Arabic article al- → -ül-/-üş-/-ün- inside compounds: Darülfünun, Darüşşafaka, Darülaceze. Many izafets are fused into single modern words: hüsnükuruntu, ehlikeyif, alelade (ala\'l-âde). Recognise them; don\'t create new ones. // Persische Izafet = Kopf + -ı/-i/-u/-ü + Attribut (umgekehrte Reihenfolge): Bab-ı Ali, Türkiye-i Cedid, hüsn-ü hat, ehl-i vukuf. Arabischer Artikel -ül-/-üş-: Darülfünun, Darüşşafaka. Viele heute verschmolzen: hüsnükuruntu, ehlikeyif, alelade. Erkennen, nicht neu bilden. // Perzijski izafet = glava + -ı/-i/-u/-ü + atribut (obrnut red): Bab-ı Ali, Türkiye-i Cedid, hüsn-ü hat, ehl-i vukuf. Arapski član -ül-/-üş-: Darülfünun, Darüşşafaka. Mnogi su danas spojeni: hüsnükuruntu, ehlikeyif, alelade. Prepoznati, ne graditi nove.', [
      ['Şehirdeki ilk üniversite, uzun süre "Darülfünun" adıyla anıldı.', 'The first university in the city was for a long time known as "Darülfünun". // Lange „Darülfünun“ genannt. // Prvi univerzitet u gradu dugo je bio poznat kao „Darülfünun“.'],
      ['Mahkeme, konunun bir ehl-i vukuf tarafından incelenmesine karar verdi.', 'The court decided that the matter should be examined by an expert. // Das Gericht ordnete ein Gutachten an. // Sud je odlučio da predmet ispita vještak.'],
    ]),
    x: [
      M('word_matching', [['Bab-ı Ali', 'Sublime Porte // Hohe Pforte // Visoka Porta'], ['hüsn-ü hat', 'calligraphy // Kalligrafie // kaligrafija'], ['ehl-i vukuf', 'expert witness // Gutachter // vještak'], ['Darülfünun', 'university (old) // Universität (alt) // univerzitet (staro)']]),
      I('sentence_transformation', 'Turkish word order: "Türkiye-i Cedid" → Yeni … // Türkische Wortfolge. // Turski red riječi.', 'Yeni Türkiye'),
      C('mc_comprehension', 'In an izafet like "Bab-ı Ali", which word is the head? // Welches Wort ist der Kopf? // Koja riječ je glava?', ['Bab (gate) – first // Bab – zuerst // Bab – prva', 'Ali (high) – last // Ali – zuletzt // Ali – posljednja', 'both equally // beide // obje jednako'], 0),
      Z('fill_blank', 'Seçimi kazanacağına inanması tam bir ___. · Çok ___ bir gün geçirdim, anlatacak bir şey yok.', ['hüsnükuruntu :: hüsnükuruntu,alelade,terkip', 'alelade :: alelade,hüsnükuruntu,izafet']),
      K('word_categorization', [['still used today // heute noch üblich // i danas u upotrebi', ['hüsnükuruntu', 'alelade', 'ehl-i vukuf']], ['historical names // historische Namen // historijski nazivi', ['Bab-ı Ali', 'Darülfünun']]]),
    ],
  },
  4: {
    i: 'Listening: a short (fictional) lecture on Ottoman Turkish – script, the 1928 alphabet change and language reform. // Hören: Vortrag über Osmanisch. // Slušanje: predavanje o osmanskom turskom.',
    v: [
      n('elifba', 'alphabet (Arabic-script, old) // das Alphabet (arabische Schrift) // elifbe|arapsko pismo', { reg: 'literary' }),
      ph('Arap harfleri', 'Arabic letters|Arabic script // die arabischen Buchstaben // arapska slova'),
      n('çeviriyazı', 'transcription|transliteration // die Transkription // transkripcija|transliteracija', { reg: 'technical' }),
      n('aruz', 'aruz (quantitative Arabic–Persian metre) // der Aruz (quantitierendes Versmaß) // aruz (kvantitativni metar)', { reg: 'technical' }),
    ],
    s: [
      s('Dedem çocukken önce elifbayı öğrenmiş.', 'As a child my grandfather first learned the Arabic-script alphabet. // Mein Großvater lernte zuerst das Elifba. // Djed je kao dijete prvo naučio elifbe.', 'elifbayı'),
      s('Osmanlıca, Arap harfleriyle yazılırdı.', 'Ottoman Turkish was written in Arabic letters. // Osmanisch wurde mit arabischen Buchstaben geschrieben. // Osmanski turski pisao se arapskim slovima.', 'Arap harfleriyle'),
      s('Eski belgelerin çeviriyazısını hazırlamak sabır ister.', 'Preparing transcriptions of old documents requires patience. // Transkriptionen erfordern Geduld. // Pripremanje transkripcije starih dokumenata zahtijeva strpljenje.', 'çeviriyazısını'),
      s('Divan şiiri genellikle aruz ölçüsüyle yazılmıştır.', 'Ottoman court poetry was usually written in the aruz metre. // Diwan-Lyrik meist im Aruz. // Divanska poezija uglavnom je pisana aruzom.', 'aruz'),
    ],
    x: [
      C('extended_listening', 'According to the lecturer, what was Ottoman Turkish? // Was war Osmanisch laut Vortrag? // Šta je bio osmanski turski?', ['Turkish written in Arabic script with many Arabic and Persian words // Türkisch in arabischer Schrift mit vielen Lehnwörtern // turski pisan arapskim pismom s mnogo posuđenica', 'a separate language unrelated to Turkish // eine fremde Sprache // poseban jezik nevezan za turski', 'a spoken dialect only // nur ein Dialekt // samo govorni dijalekt'], 0, { a: '(Kurgusal bir derstir.) Arkadaşlar, "Osmanlıca" denince çoğu kişi ayrı bir dil düşünüyor. Oysa Osmanlıca, temelde Türkçedir; ancak Arap harfleriyle yazılmış ve özellikle yazı dilinde çok sayıda Arapça ve Farsça kelime ile terkip barındıran bir Türkçedir. Bir sarayda yazılan resmî bir belge ile bir köylünün konuşması arasında elbette büyük fark vardı; yani Osmanlıcanın da farklı üslupları vardı. 1928\'de kabul edilen yeni harflerle Latin alfabesine geçildi. Bunu izleyen yıllarda Türk Dil Kurumu\'nun da katkısıyla dilde sadeleştirme çalışmaları yapıldı ve pek çok Arapça-Farsça kelimenin yerine Türkçe kökenli kelimeler önerildi. Bugün bu eski metinleri okumak isteyenler ya Arap harflerini öğreniyor ya da çeviriyazılarla çalışıyor. Ama unutmayın: Çeviriyazı, okumayı kolaylaştırır; anlamayı değil. Kelimeleri bilmeden metni anlamak yine zor olacaktır.' }),
      C('specific_information', 'When was the new (Latin) alphabet adopted? // Wann? // Kada?', ['1928', '1923', '1950'], 0, { a: '1928\'de kabul edilen yeni harflerle Latin alfabesine geçildi.' }),
      C('speaker_intention', '"Çeviriyazı, okumayı kolaylaştırır; anlamayı değil." What does the lecturer mean? // Was meint er? // Šta misli?', ['transcription solves the script problem, not the vocabulary problem // Schrift ja, Wortschatz nein // transkripcija rješava pismo, ne rječnik', 'transcriptions are useless // nutzlos // transkripcije su beskorisne', 'reading is harder than understanding // Lesen ist schwerer // čitanje je teže'], 0, { a: 'Çeviriyazı, okumayı kolaylaştırır; anlamayı değil. Kelimeleri bilmeden metni anlamak yine zor olacaktır.' }),
      C('true_false', 'The lecturer says there was only one style of Ottoman Turkish. // Nur ein Stil? // Samo jedan stil?', TF, 1, { a: 'Bir sarayda yazılan resmî bir belge ile bir köylünün konuşması arasında elbette büyük fark vardı; yani Osmanlıcanın da farklı üslupları vardı.' }),
      I('dictation', 'Write the sentence. // Schreib den Satz. // Napiši rečenicu.', 'Osmanlıca, temelde Türkçedir.|Osmanlıca temelde Türkçedir.', { a: 'Osmanlıca, temelde Türkçedir.' }),
    ],
  },
  5: {
    i: 'Writing: modernising (sadeleştirmek) an old-style text – replacing Ottoman words and structures with modern Turkish without losing meaning. // Schreiben: einen alten Text modernisieren. // Pisanje: modernizovati stari tekst.',
    v: [
      n('müessese', 'institution|establishment (formal) // die Einrichtung|Anstalt // ustanova', { reg: 'formal' }),
      n('teferruat', 'details|minutiae // die Einzelheiten // pojedinosti|sitnice'),
      n('malumat', 'information|knowledge (old) // die Kenntnis|Information // obavijest|znanje (staro)'),
      n('ahval', 'circumstances|state of affairs (old) // die Umstände // prilike|stanje (staro)', { reg: 'literary' }),
    ],
    s: [
      s('Bu müessese kırk yıldır yetim çocuklara hizmet veriyor.', 'This institution has served orphaned children for forty years. // Diese Einrichtung dient Waisen. // Ova ustanova četrdeset godina služi djeci bez roditelja.', 'müessese'),
      s('Teferruata boğulmadan ana noktaları anlat.', 'Explain the main points without drowning in details. // Ohne sich in Details zu verlieren. // Objasni glavne tačke a da se ne utapaš u pojedinostima.', 'Teferruata'),
      s('Bu konuda benim hiçbir malumatım yok.', 'I have no information whatsoever on this matter. // Ich habe keinerlei Kenntnis. // O tome nemam nikakvih saznanja.', 'malumatım'),
      s('Mektubunda memleketin ahvalini anlatıyordu.', 'In his letter he described the state of affairs back home. // Er beschrieb die Lage in der Heimat. // U pismu je opisivao prilike u zavičaju.', 'ahvalini'),
    ],
    x: [
      M('word_matching', [['müessese', 'kurum'], ['teferruat', 'ayrıntı'], ['malumat', 'bilgi'], ['ahval', 'durum'], ['müracaat', 'başvuru']]),
      I('sentence_transformation', 'Modernise: Müracaat edenlerin tafsilat almak üzere müdüriyete gelmeleri rica olunur. → … // Modernisiere. // Modernizuj.', 'Başvuranların ayrıntılı bilgi almak için müdürlüğe gelmeleri rica edilir.|Başvuranların ayrıntılı bilgi almak için müdürlüğe gelmesi rica edilir.|Başvuru yapanların ayrıntılı bilgi almak için müdürlüğe gelmeleri rica edilir.'),
      C('correct_sentence_selection', 'Which is the best modern version of "Ahali-i kasaba bu havadisten müteessir oldu"? // Beste moderne Version? // Najbolja moderna verzija?', ['Kasaba halkı bu haberden etkilendi / üzüldü.', 'Kasaba ahalisi bu havadisten müteessir oldu.', 'Kasaba bu havadisi aldı.'], 0),
      W('essay', 'Modernise this (course-written, fictional) old-style letter into natural contemporary Turkish (90–120 words) and add one sentence explaining which words you changed: "Muhterem Efendim, Mektubunuzu aldım, ahvalinizden malumat sahibi olmakla ziyadesiyle memnun oldum. Bizim tarafta ahval-i umumiye eskisi gibidir; ancak kış pek şiddetli geçmekte olup ahali odun tedarikinde müşkülat çekmektedir. Mektebin tamiri hitam bulmuş, etfal tedrisata başlamıştır. Teferruatı bir sonraki mektubumda arz ederim. Hürmetlerimle." // Modernisiere den Brief. // Modernizuj pismo.', 90, 120, 'Sayın Efendim,\n\nMektubunuzu aldım; nasıl olduğunuzu öğrenmek beni çok sevindirdi. Bizim buralarda genel durum eskisi gibi; ancak kış çok sert geçiyor ve halk odun bulmakta zorlanıyor. Okulun onarımı bitti, çocuklar derslere başladı. Ayrıntıları bir sonraki mektubumda anlatacağım.\n\nSaygılarımla.\n\n(Değiştirdiğim kelimeler: ahval → durum, malumat sahibi olmak → öğrenmek, ziyadesiyle → çok, tedarik → bulmak, müşkülat → zorluk, hitam bulmak → bitmek, etfal → çocuklar, tedrisat → ders, teferruat → ayrıntı, arz etmek → anlatmak.)', ['meaning preserved // Sinn erhalten // značenje sačuvano', 'natural modern Turkish // natürliches Türkisch // prirodan savremeni turski', 'list of changes // Liste der Änderungen // spisak promjena'], { rubric: ['vocabulary', 'task', 'clarity', 'grammar'] }),
    ],
  },
  6: {
    i: 'Dialogue: two teachers discuss whether Ottoman Turkish should be taught in schools – a balanced exchange of arguments. // Dialog: Soll Osmanisch unterrichtet werden? // Dijalog: Treba li učiti osmanski turski?',
    v: [
      n('ecdat', 'ancestors|forefathers // die Vorfahren // preci', { reg: 'formal' }),
      n('vesika', 'document|record (formal) // das Dokument|die Urkunde // dokument|isprava', { reg: 'formal' }),
      ph('yazma eser', 'manuscript // die Handschrift // rukopis'),
    ],
    s: [
      s('Ecdadımızın bıraktığı mirası korumak hepimizin görevi.', 'Preserving the heritage our ancestors left is everyone\'s duty. // Das Erbe der Vorfahren bewahren. // Čuvanje naslijeđa koje su nam ostavili preci dužnost je svih nas.', 'Ecdadımızın'),
      s('Arşivde yüzyıllık vesikalar bulunuyor.', 'There are century-old documents in the archive. // Jahrhundertealte Urkunden im Archiv. // U arhivu se nalaze stoljetni dokumenti.', 'vesikalar'),
      s('Kütüphanenin yazma eserler bölümüne yalnızca araştırmacılar girebiliyor.', 'Only researchers can enter the manuscripts section of the library. // Nur Forscher dürfen in die Handschriftenabteilung. // U odjel rukopisa biblioteke mogu ući samo istraživači.', 'yazma eserler'),
    ],
    d: dl('Osmanlıca okutulmalı mı? // Soll Osmanisch gelehrt werden? // Treba li učiti osmanski?', 'Fictional: history teacher Selim Bey and literature teacher Zeynep Hanım in the staff room. // Fiktiv: zwei Lehrer im Lehrerzimmer. // Izmišljeno: dvoje nastavnika u zbornici.', [
      ['Selim Bey', 'Bence lise öğrencileri en azından Osmanlıcanın temellerini öğrenmeli. Arşivlerde milyonlarca vesika var; kendi tarihimizi başkalarının çevirilerinden okumak zorunda kalıyoruz.', 'In my view high-school students should learn at least the basics of Ottoman Turkish. There are millions of documents in the archives; we have to read our own history through other people\'s translations. // Wir lesen unsere Geschichte aus zweiter Hand. // Po meni bi srednjoškolci trebali naučiti barem osnove osmanskog. U arhivima su milioni dokumenata; vlastitu historiju moramo čitati kroz tuđe prijevode.'],
      ['Zeynep Hanım', 'Tarihçiler ve edebiyatçılar için kesinlikle haklısınız. Ama her öğrenci için zorunlu bir ders mi olmalı? Müfredat zaten çok yoğun; çocuklar yabancı dil, kodlama, matematik… Neyi çıkaracağız?', 'For historians and literature specialists you are absolutely right. But should it be a compulsory subject for every student? The curriculum is already very full: foreign languages, coding, maths… What would we drop? // Für Fachleute ja, aber Pflicht für alle? // Za historičare i književnike ste potpuno u pravu. Ali treba li biti obavezan predmet za svakog učenika? Nastavni plan je već prenatrpan. Šta ćemo izbaciti?'],
      ['Selim Bey', 'Zorunlu olması şart değil. Seçmeli bir ders de olabilir. Önemli olan, ilgi duyan bir öğrencinin bu kapıyı açabilmesi. Mezar taşlarını, çeşme kitabelerini okuyabilen bir genç, şehrini başka gözle görür.', 'It doesn\'t have to be compulsory. It could be an elective. What matters is that an interested student can open this door. A young person who can read gravestones and fountain inscriptions sees their city with different eyes. // Wahlfach reicht. // Ne mora biti obavezan. Može biti izborni. Važno je da zainteresovan učenik može otvoriti ta vrata.'],
      ['Zeynep Hanım', 'Seçmeli olmasına itirazım yok. Yalnız bir endişem var: Bu konu bazen bir kültür tartışmasından çok bir kimlik tartışmasına dönüşüyor. Dersin siyasi bir sembol değil, bir beceri olarak öğretilmesi gerekir.', 'I have no objection to an elective. I have only one concern: this topic sometimes turns from a cultural discussion into an identity debate. The subject should be taught as a skill, not as a political symbol. // Als Fähigkeit, nicht als Symbol. // Nemam ništa protiv izbornog predmeta. Brine me samo jedno: ova tema se ponekad pretvara iz kulturne rasprave u raspravu o identitetu. Predmet treba predavati kao vještinu, a ne kao politički simbol.'],
      ['Selim Bey', 'Buna katılıyorum. Bir dili ya da yazıyı öğrenmek, kimseyi bir tarafa ait kılmaz. Ben öğrencilerime Latin harfleriyle yazılmış Tanpınar\'ı da, Arap harfleriyle yazılmış eski bir vakfiyeyi de okuyabilmeyi diliyorum.', 'I agree with that. Learning a language or a script doesn\'t make anyone belong to a side. I wish my students could read both Tanpınar in Latin letters and an old foundation deed in Arabic script. // Eine Schrift zu lernen macht niemanden parteiisch. // Slažem se. Učenje jezika ili pisma nikoga ne svrstava na neku stranu.'],
      ['Zeynep Hanım', 'O zaman ortak noktamız şu: Merak eden herkese imkân, kimseye dayatma yok.', 'Then here\'s our common ground: opportunity for everyone who is curious, imposition on no one. // Gemeinsamer Nenner. // Onda je naša zajednička tačka: prilika za sve koje zanima, nametanje nikome.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What is Zeynep Hanım\'s main concern at first? // Erste Sorge? // Prva briga?', ['an already overloaded curriculum // überladener Lehrplan // prenatrpan nastavni plan', 'the cost of books // Bücherkosten // cijena knjiga', 'a lack of teachers // Lehrermangel // nedostatak nastavnika'], 0),
      C('dialogue_comprehension', 'What compromise do they reach? // Welcher Kompromiss? // Koji kompromis?', ['an elective, taught as a skill, imposed on no one // Wahlfach als Fähigkeit // izborni predmet kao vještina', 'compulsory for all // Pflicht für alle // obavezno za sve', 'no teaching at all // gar nicht // nikakva nastava'], 0),
      C('speaker_intention', '"Dersin siyasi bir sembol değil, bir beceri olarak öğretilmesi gerekir." Zeynep Hanım wants to… // Sie will … // Ona želi…', ['keep the subject out of identity politics // aus Identitätspolitik heraushalten // držati predmet podalje od politike identiteta', 'ban the subject // verbieten // zabraniti predmet', 'make it compulsory // Pflicht machen // učiniti ga obaveznim'], 0),
      I('complete_sentence', 'Complete the shared conclusion: Merak eden herkese imkân, kimseye … // Vervollständige. // Dovrši.', 'dayatma yok|dayatma yok.'),
      W('argument', 'Write a balanced opinion paragraph (120–150 words): Should students learn historical scripts (e.g. Ottoman Turkish, or Bosnian Arebica/Bosančica)? Present one argument for, one against, and your conclusion. // Ausgewogene Stellungnahme. // Uravnoteženo mišljenje.', 120, 150, 'Tarihî yazıların okullarda öğretilmesi, hem kültürel hem de pratik açıdan tartışılmaya değer bir konudur. Bu fikri savunanlar, gençlerin kendi şehirlerinin kitabelerini, mezar taşlarını ve arşiv belgelerini aracısız okuyabilmesinin, geçmişle daha sağlıklı bir bağ kurmalarını sağlayacağını ileri sürer. Bosna-Hersek\'te Arebica ya da Bosančica ile yazılmış belgeler için de aynı şey söylenebilir. Öte yandan eleştirenler, zaten yoğun olan müfredata yeni bir zorunlu ders eklemenin öğrencileri yoracağını ve sınırlı zamanın yabancı diller ya da bilim gibi alanlara ayrılması gerektiğini vurgular. Bana göre en makul çözüm, bu dersleri ilgi duyan öğrencilere seçmeli olarak sunmak ve bunları bir kimlik meselesi değil, bir beceri olarak ele almaktır. Böylece hem merak edenlere kapı açılır hem de kimseye bir şey dayatılmamış olur.', ['argument for // Pro // za', 'argument against // Contra // protiv', 'balanced conclusion // ausgewogener Schluss // uravnotežen zaključak'], { rubric: ['structure', 'coherence', 'vocabulary', 'task'] }),
    ],
  },
  7: {
    i: 'Grammar: Arabic plurals (-At, broken plurals) and -î adjectives (askerî, ilmî, iktisadi) – and the circumflex. // Grammatik: arabische Plurale und -î-Adjektive. // Gramatika: arapske množine i pridjevi na -î.',
    rr: 'evrak',
    v: [
      n('ulema', 'Islamic scholars (pl.) // die Gelehrten (Pl.) // uleme|učenjaci'),
      adj('ilmî', 'scholarly|scientific // wissenschaftlich // naučni', { reg: 'formal' }),
      adj('iktisadi', 'economic // wirtschaftlich // ekonomski', { reg: 'formal' }),
      adj('askerî', 'military // militärisch // vojni'),
    ],
    s: [
      s('Dönemin ulemasının bu konudaki görüşleri farklıydı.', 'The scholars of the period held different views on the matter. // Die Gelehrten waren uneins. // Uleme tog doba imale su različita mišljenja o tome.', 'ulemasının'),
      s('Gerekli evrakı eksiksiz teslim etmeniz gerekiyor.', 'You need to submit the required documents in full. // Die Unterlagen vollständig einreichen. // Potrebne dokumente trebate predati u potpunosti.', 'evrakı'),
      s('Bu dergi yalnızca ilmî makaleler yayımlıyor.', 'This journal publishes only scholarly articles. // Nur wissenschaftliche Artikel. // Ovaj časopis objavljuje samo naučne članke.', 'ilmî'),
      s('Ülke ciddi bir iktisadi kriz yaşıyor.', 'The country is going through a serious economic crisis. // Eine schwere Wirtschaftskrise. // Zemlja prolazi kroz ozbiljnu ekonomsku krizu.', 'iktisadi'),
      s('Bu bölge askerî bölge olduğu için fotoğraf çekmek yasak.', 'Taking photos is forbidden because this is a military zone. // Militärisches Sperrgebiet. // Fotografisanje je zabranjeno jer je ovo vojna zona.', 'askerî'),
    ],
    g: gn('tr-g-ottoman-loan-patterns', 'Arabic plurals: sound feminine -At (edebiyat, tafsilat, malumat, teşkilat, hayvanat), sound masculine -In (memurin – old texts only), broken plurals (hal → ahval, alim → ulema, varak → evrak, cet → ecdat, şey → eşya, sınıf → esnaf, kitap → kütüp). Many are used as singular/collective today: Evrak eksik. Esnaf kepenk kapattı. Don\'t add -lAr to -At plurals (malumat, not *malumatlar). Roots and patterns: k-t-b → kitap, kâtip, mektup, mektep; fâil = doer (kâtip, hâkim), mef\'ul = thing done (mektup, mahkûm), mef\'al = place (mektep, mahkeme). -î adjectives (nisbe): askerî, ilmî, iktisadi, millî, resmî, edebî; the circumflex distinguishes resmî "official" from resmi "his picture", ilmî "scholarly" from ilmi "his knowledge". // Arabische Plurale: -At (edebiyat, malumat), -In (memurin, alt), gebrochene Plurale (ahval, ulema, evrak, ecdat, eşya, esnaf), heute oft kollektiv/singularisch; kein -lAr an -At (malumat). Wurzel und Muster: k-t-b → kitap, kâtip, mektup, mektep. -î-Adjektive: askerî, ilmî, iktisadi, millî, resmî; Zirkumflex unterscheidet resmî/resmi. // Arapske množine: -At (edebiyat, malumat), -In (memurin, staro), prelomljene množine (ahval, ulema, evrak, ecdat, eşya, esnaf), danas često zbirno; bez -lAr na -At (malumat). Korijen i obrazac: k-t-b → kitap, kâtip, mektup, mektep (uporedi bos. kitab, ćatib, mekteb). Pridjevi na -î: askerî, ilmî, iktisadi, millî, resmî; cirkumfleks razlikuje resmî/resmi.', [
      ['Mahkemenin kâtibi bütün evrakı tek tek kontrol etti.', 'The court clerk checked all the documents one by one. // Der Gerichtsschreiber prüfte alle Akten. // Sudski zapisničar provjerio je sve dokumente jedan po jedan.'],
      ['Toplantının resmî tutanağı yarın yayımlanacak.', 'The official minutes of the meeting will be published tomorrow. // Das offizielle Protokoll erscheint morgen. // Službeni zapisnik sastanka bit će objavljen sutra.'],
    ]),
    x: [
      M('word_matching', [['hal', 'ahval'], ['alim', 'ulema'], ['şey', 'eşya'], ['sınıf', 'esnaf'], ['kitap', 'kütüp']]),
      K('word_categorization', [['fâil (doer) // Täter // vršilac', ['kâtip', 'hâkim']], ['mef\'ul (thing done) // Getanes // ono što je učinjeno', ['mektup', 'mahkûm']], ['mef\'al (place) // Ort // mjesto', ['mektep', 'mahkeme']]]),
      C('correct_sentence_selection', 'Which sentence is correct? // Welcher Satz ist korrekt? // Koja rečenica je ispravna?', ['Bu konuda yeterli malumat yok.', 'Bu konuda yeterli malumatlar yok.', 'Bu konuda yeterli malumatlarlar yok.'], 0),
      Z('fill_blank', 'Ülkenin ___ durumu iyileşiyor. (economic) · Bu, ___ bir araştırma değil, bir köşe yazısı. (scholarly)', ['iktisadi :: iktisadi,askerî,edebî', 'ilmî :: ilmî,askerî,iktisadi']),
      C('mc_comprehension', '"Okulun resmi" vs. "resmî okul" – what is the difference? // Unterschied? // Razlika?', ['"the school\'s picture" vs. "official/state school" // „Bild der Schule“ vs. „staatliche Schule“ // „slika škole“ i „državna škola“', 'no difference // kein Unterschied // nema razlike', 'both mean "private school" // beide „Privatschule“ // oba znače „privatna škola“'], 0),
    ],
  },
  8: {
    i: 'Culture: Ottoman-era words in Bosnian (turcizmi) – shared words, false friends and shifts in meaning. // Kultur: osmanische Wörter im Bosnischen. // Kultura: turcizmi u bosanskom jeziku.',
    rr: 'yalanci-esdeger',
    v: [
      n('sefte', 'first sale of the day (that brings luck) // der erste Verkauf des Tages // sefte'),
      n('bereket', 'abundance|blessing|plenty // der Segen|die Fülle // berićet|blagoslov'),
    ],
    s: [
      s('"Merak" kelimesi Türkçe ve Boşnakça arasında bir yalancı eşdeğer sayılabilir.', 'The word "merak" can be considered a false friend between Turkish and Bosnian. // „merak“ ist ein falscher Freund. // Riječ „merak“ može se smatrati lažnim prijateljem između turskog i bosanskog.', 'yalancı eşdeğer'),
      s('Esnaf sabahki ilk satışa "sefte" der ve parayı bazen öper.', 'Shopkeepers call the first sale of the morning "sefte" and sometimes kiss the money. // Der erste Verkauf heißt „sefte“. // Trgovci prvu jutarnju prodaju zovu „sefte“ i ponekad poljube novac.', 'sefte'),
      s('Bu yıl bahçede domates çok bereketli oldu.', 'This year the tomatoes in the garden were very plentiful. // Die Tomaten waren sehr ergiebig. // Ove godine paradajz u bašti bio je vrlo berićetan.', 'bereketli'),
    ],
    c: 'During roughly four centuries of Ottoman rule (from the 15th century until 1878), many Turkish words – including Arabic and Persian words that came through Turkish – entered the language of Bosnia. In Bosnian, Croatian, Serbian and Montenegrin they are called turcizmi; Abdulah Škaljić\'s well-known dictionary of Turkisms lists several thousand of them, and they are especially frequent in Bosnian. Many are everyday words that a Bosnian learner of Turkish recognises at once: avlija (avlu), kapija (kapı), ćuprija (köprü), čaršija (çarşı), sokak (sokak), dućan (dükkân), pendžer (pencere), jastuk (yastık), čarapa (çorap), bašta (bahçe), ćevapi (kebap), kahva (kahve), komšija (komşu), sevdah (sevda), inat (inat), dert (dert), rahat (rahat), hajde (haydi), sefte (sefte), berićet (bereket). Some are false friends or have shifted in meaning: Bosnian merak means pleasure or delight ("s merakom" = with relish), while Turkish merak means curiosity or worry; Bosnian sevdah is a style of song full of longing, while Turkish sevda is simply passionate love; Bosnian jok ("no way") corresponds to Turkish yok ("there isn\'t"); Bosnian akšam often refers to dusk or the evening prayer, Turkish akşam simply means evening. Words of Arabic origin often show the same root–pattern families as in Turkish: kitab, mekteb, ćatib (clerk) ~ kitap, mektep, kâtip. This shared vocabulary is a real advantage for Bosnian speakers: at C1 you can use it to guess Ottoman-style words in Turkish texts – while staying alert to shifts in meaning. // Während etwa vier Jahrhunderten osmanischer Herrschaft (15. Jh. bis 1878) kamen viele türkische Wörter – auch arabische und persische über das Türkische – ins Bosnische. Sie heißen turcizmi; Abdulah Škaljićs bekanntes Wörterbuch verzeichnet mehrere Tausend. Viele Alltagswörter erkennt man sofort: avlija (avlu), kapija (kapı), ćuprija (köprü), čaršija (çarşı), dućan (dükkân), pendžer (pencere), jastuk (yastık), čarapa (çorap), bašta (bahçe), komšija (komşu), sevdah (sevda), inat, dert, rahat, hajde (haydi), sefte, berićet (bereket). Falsche Freunde: bosn. merak = Genuss, türk. merak = Neugier/Sorge; sevdah = sehnsuchtsvolles Lied, sevda = Liebe; jok („keineswegs“) ~ yok („es gibt nicht“); akšam = Dämmerung/Abendgebet, türk. akşam = Abend. Arabische Wurzelfamilien: kitab, mekteb, ćatib ~ kitap, mektep, kâtip. // Tokom otprilike četiri stoljeća osmanske vlasti (od 15. stoljeća do 1878.) mnoge turske riječi – uključujući arapske i perzijske koje su stigle preko turskog – ušle su u jezik Bosne. Zovu se turcizmi; poznati rječnik Abdulaha Škaljića bilježi nekoliko hiljada takvih riječi. Mnoge svakodnevne riječi odmah se prepoznaju: avlija (avlu), kapija (kapı), ćuprija (köprü), čaršija (çarşı), dućan (dükkân), pendžer (pencere), jastuk (yastık), čarapa (çorap), bašta (bahçe), komšija (komşu), sevdah (sevda), inat, dert, rahat, hajde (haydi), sefte, berićet (bereket). Lažni prijatelji: bos. merak = užitak, tur. merak = znatiželja/briga; sevdah = pjesma puna čežnje, sevda = ljubav; jok („nikako“) ~ yok („nema“); akšam = sumrak/akšam-namaz, tur. akşam = veče. Arapske porodice korijena: kitab, mekteb, ćatib ~ kitap, mektep, kâtip.',
    x: [
      M('word_matching', [['ćuprija', 'köprü'], ['pendžer', 'pencere'], ['komšija', 'komşu'], ['čarapa', 'çorap'], ['dućan', 'dükkân']]),
      C('mc_comprehension', 'A Turkish friend says "Çok merak ettim!" What does she mean? // Was meint sie? // Šta misli?', ['I was very curious / worried. // Ich war sehr neugierig/besorgt. // Bila sam jako znatiželjna / zabrinuta.', 'I enjoyed it very much. // Ich habe es sehr genossen. // Jako sam uživala.', 'I was very angry. // Ich war wütend. // Bila sam ljuta.'], 0),
      C('true_false', 'Bosnian "sevdah" and Turkish "sevda" mean exactly the same thing. // Bedeuten genau dasselbe. // Znače potpuno isto.', TF, 1),
      K('word_categorization', [['same meaning // gleiche Bedeutung // isto značenje', ['inat', 'dert', 'rahat']], ['shifted meaning // verschobene Bedeutung // pomjereno značenje', ['merak', 'sevdah', 'jok']]]),
      W('open_question', 'Choose three Turkisms you use in Bosnian (or your language). For each, explain in Turkish whether the meaning is the same in Turkish (70–90 words). // Drei Turzismen erklären. // Objasni tri turcizma.', 70, 90, 'Boşnakçada "komšija" kelimesini her gün kullanıyorum; Türkçedeki "komşu" ile aynı anlama geliyor. "Merak" ise farklı: Boşnakçada bir şeyi zevkle yapmak demek, Türkçede ise daha çok "merak etmek", yani bir şeyi öğrenmek istemek ya da endişelenmek anlamında kullanılıyor. Üçüncü örnek "sevdah": Bizde özel bir müzik türünün adı, Türkçedeki "sevda" ise tutkulu aşk demek. Bu benzerlikler Türkçe öğrenmeyi kolaylaştırıyor ama dikkatli olmak gerekiyor.', ['three words // drei Wörter // tri riječi', 'meaning comparison // Bedeutungsvergleich // poređenje značenja']),
    ],
  },
  9: {
    i: 'Speaking: presenting an Ottoman fountain inscription to a group of visitors. The inscription is written for the course (fictional). // Sprechen: eine Brunneninschrift vorstellen. // Govor: predstaviti natpis na česmi.',
    v: [
      ph('tarih düşürmek', 'to compose a chronogram // ein Chronogramm verfassen // sastaviti hronogram'),
      ph('ebced hesabı', 'abjad numerology (letters as numbers) // die Abdschad-Rechnung // ebdžed (računanje slovima)'),
      n('hayrat', 'charitable works (fountains, wells…) // die frommen Stiftungen // hajrat|dobrotvorna djela'),
    ],
    s: [
      s('Şair, çeşmenin yapılış yılına güzel bir tarih düşürmüş.', 'The poet composed a beautiful chronogram for the year the fountain was built. // Der Dichter verfasste ein Chronogramm. // Pjesnik je sastavio lijep hronogram za godinu izgradnje česme.', 'tarih düşürmüş'),
      s('Ebced hesabında her harfin bir sayı değeri vardır.', 'In abjad numerology each letter has a numerical value. // Jeder Buchstabe hat einen Zahlenwert. // U ebdžed računanju svako slovo ima brojčanu vrijednost.', 'Ebced hesabında'),
      s('Eski şehirlerde çeşmeler ve sebiller birer hayrat olarak yaptırılırdı.', 'In old cities fountains and public drinking kiosks were built as charitable works. // Brunnen als fromme Stiftungen. // U starim gradovima česme i sebilji gradili su se kao hajrat.', 'hayrat'),
    ],
    x: [
      P('presentation', { q: 'Present this (course-written, fictional) fountain inscription to tourists in 60–90 seconds: who had it built, when, why, and what the chronogram is. Text: "Sahibü\'l-hayrat Ayşe Hanım, merhum oğlu Mehmed\'in ruhu için bu çeşmeyi bina ettirdi. Sene 1210." // Stelle die Inschrift vor. // Predstavi natpis.', m: 'Değerli misafirler, karşınızdaki çeşmenin üzerinde Osmanlıca bir kitabe görüyorsunuz. Bu kitabe ders için hazırlanmış kurgusal bir örnek, ama gerçek kitabelerin üslubunu yansıtıyor. Kitabeye göre çeşmeyi Ayşe Hanım adlı bir hayır sahibi, vefat eden oğlu Mehmed\'in ruhu için yaptırmış. "Sahibü\'l-hayrat" ifadesi "hayır işinin sahibi" demek. Tarih, hicrî takvime göre 1210 yılı olarak verilmiş; bu da miladi takvimde yaklaşık 1795 yılına denk geliyor. Pek çok gerçek kitabede ayrıca bir "tarih beyti" bulunur: Son dizedeki harflerin ebced değerleri toplandığında yapılış yılı ortaya çıkar. Yani şairler, tarihi adeta şiirin içine saklarmış. Şimdi isterseniz çeşmenin suyundan bir yudum içebilirsiniz.', e: ['kitabe', 'hayır sahibi', 'hicrî', 'ebced', 'tarih'] }),
      C('mc_comprehension', 'What is a "tarih beyti"? // Was ist ein „tarih beyti“? // Šta je „tarih beyti“?', ['a couplet whose letters add up to the date // ein Vers, dessen Buchstaben das Datum ergeben // stih čija slova daju godinu', 'a history book // ein Geschichtsbuch // historijska knjiga', 'a gravestone // ein Grabstein // nadgrobni spomenik'], 0),
      P('read_aloud', { t: 'Sahibü\'l-hayrat Ayşe Hanım, merhum oğlu Mehmed\'in ruhu için bu çeşmeyi bina ettirdi.' }),
      R('guided_conversation', 'A tourist asks you about an old inscription. Explain what you know, admit what you don\'t, and suggest where to find more. // Erkläre einem Touristen eine Inschrift. // Objasni turistu natpis.', [
        ['Turist', 'Bu yazılar ne anlatıyor? Siz okuyabiliyor musunuz?', 'What do these writings say? Can you read them? // Können Sie das lesen? // Šta pišu ovi natpisi? Možete li ih pročitati?'],
        ['Sen', '…', true],
        ['Turist', 'Peki bunu tam olarak nereden öğrenebilirim?', 'And where could I find out exactly? // Wo erfahre ich mehr? // A gdje mogu tačno saznati?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  10: {
    i: 'Chapter review: Ottoman loanwords, izafet, Arabic plurals, -î adjectives, Turkisms in Bosnian. // Kapitelwiederholung. // Ponavljanje poglavlja.',
    v: [],
    s: [
      s('Eski kelimeler unutulmaz; sadece kılık değiştirir.', 'Old words are not forgotten; they only change their clothes. // Alte Wörter vergehen nicht; sie verkleiden sich. // Stare riječi se ne zaboravljaju; samo mijenjaju ruho.', 'kılık değiştirir'),
    ],
    x: [
      M('word_matching', [['teferruat', 'ayrıntı'], ['ecdat', 'atalar'], ['malumat', 'bilgi'], ['müessese', 'kurum'], ['etfal', 'çocuklar']]),
      Z('multiple_blanks', 'Bu bir ___ yazı, gazete haberi değil. · Gerekli ___ eksiksiz getirin. · Hiçbir ___ sahibi değilim.', ['ilmî :: ilmî,iktisadi,askerî', 'evrakı :: evrakı,ecdadı,ulemayı', 'malumat :: malumat,ahval,hayrat']),
      C('reverse_translation', 'That is nothing but wishful thinking. // Das ist reines Wunschdenken. // To nije ništa drugo nego pusta želja.', ['Bu, hüsnükuruntudan başka bir şey değil.', 'Bu, aleladeden başka bir şey değil.', 'Bu, teferruattan başka bir şey değil.'], 0),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Eski kelimeler unutulmaz; sadece kılık değiştirir.|Eski kelimeler unutulmaz, sadece kılık değiştirir.', { a: 'Eski kelimeler unutulmaz; sadece kılık değiştirir.' }),
      C('listen_select', 'Which modern word replaces the Ottoman one in the sentence? // Welches moderne Wort? // Koja moderna riječ?', ['başvuru', 'evrak', 'ahali'], 0, { a: 'Eskiden "müracaat" denirdi; bugün aynı anlamda daha çok "başvuru" kelimesi kullanılıyor.' }),
      W('essay', 'Write a short article (150–180 words) for a student magazine: "Five Turkish words a Bosnian already knows – and one trap". Explain origins and meanings neutrally; include one false friend. // Artikel für eine Studentenzeitschrift. // Članak za studentski časopis.', 150, 180, 'Bir Boşnağın Zaten Bildiği Beş Türkçe Kelime – ve Bir Tuzak\n\nTürkçe öğrenmeye başlayan Boşnakça konuşanlar, ilk derslerde tanıdık kelimelerle karşılaşınca genellikle şaşırır. Bunun nedeni, Osmanlı döneminde Türkçeden Boşnakçaya geçen ve bugün "turcizm" olarak adlandırılan kelimelerdir.\n\nİlk örnek "kapı": Boşnakçada "kapija" olarak yaşar. İkincisi "köprü"dür; Mostar\'daki ünlü köprüden söz ederken kullanılan "ćuprija" kelimesi buradan gelir. "Pencere" Boşnakçada "pendžer", "komşu" ise "komšija" olmuştur. Beşinci örnek "bahçe"dir: Boşnakçadaki "bašta" ile aynı kökten gelir.\n\nAncak dikkat! Her tanıdık kelime aynı anlamı taşımaz. Boşnakçada "merak", bir şeyi büyük zevkle yapmak anlamına gelir; Türkçede ise "merak" daha çok bir şeyi öğrenme isteği ya da endişe demektir. Bir Türk\'e "Büyük bir merakla yemek yedim" derseniz, sizi biraz tuhaf bulabilir.\n\nKısacası ortak kelimeler büyük bir avantajdır; yeter ki anlam farklarını gözden kaçırmayalım.', ['five words // fünf Wörter // pet riječi', 'one false friend // ein falscher Freund // jedan lažni prijatelj', 'neutral, clear // neutral, klar // neutralno, jasno'], { rubric: ['task', 'structure', 'vocabulary', 'coherence'] }),
    ],
  },
};
module.exports = fin(ch);
