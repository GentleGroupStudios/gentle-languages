// B1 c30 Ponavljanje B1 – B1 review (proverbs, conditional, relative clauses, aspect)
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF, WHICH, FORM, LISTEN, ck } = require('./x');

module.exports = {
  1: {
    i: 'Proverbs: old wisdom in short sentences. // Sprichwörter: alte Weisheit in kurzen Sätzen. // Atasözleri: kısa cümlelerde eski bilgelik.',
    v: [
      n('poslovica', 'f', 'poslovice', 'proverb // das Sprichwort // atasözü'),
      n('izreka', 'f', 'izreke', 'saying // die Redensart|der Spruch // deyiş|söz'),
      n('mudrost', 'f', 'mudrosti', 'wisdom // die Weisheit // bilgelik'),
      v('Ko rano rani, dvije sreće grabi.', 'phrase', 'The early bird catches the worm. (lit. Who rises early grabs two fortunes.) // Morgenstund hat Gold im Mund. // Erken kalkan yol alır.'),
      v('Bez muke nema nauke.', 'phrase', 'No pain, no gain. (lit. Without toil there is no learning.) // Ohne Fleiß kein Preis. // Emek olmadan yemek olmaz.'),
      v('Tiha voda brijeg roni.', 'phrase', 'Still waters run deep. (lit. Quiet water erodes the bank.) // Stille Wasser sind tief. // Sessiz su derin akar.'),
      v('Ko drugome jamu kopa, sam u nju pada.', 'phrase', 'Whoever digs a pit for another falls into it himself. // Wer andern eine Grube gräbt, fällt selbst hinein. // Başkasına kuyu kazan kendisi düşer.'),
      v('Daleko od očiju, daleko od srca.', 'phrase', 'Out of sight, out of mind. // Aus den Augen, aus dem Sinn. // Gözden ırak olan gönülden de ırak olur.'),
    ],
    s: [
      s('Moja nana je za svaku situaciju imala neku poslovicu.', 'My grandma had a proverb for every situation. // Meine Oma hatte für jede Situation ein Sprichwort. // Ninemin her durum için bir atasözü vardı.', 'poslovicu'),
      s('Bez muke nema nauke – zato ponavljam riječi svaki dan.', 'No pain, no gain – that’s why I review words every day. // Ohne Fleiß kein Preis – deshalb wiederhole ich jeden Tag Wörter. // Emek olmadan yemek olmaz – bu yüzden her gün kelime tekrar ediyorum.', 'Bez muke nema nauke'),
      s('U toj izreci ima mnogo mudrosti.', 'There’s a lot of wisdom in that saying. // In diesem Spruch steckt viel Weisheit. // O sözde çok bilgelik var.', 'mudrosti'),
    ],
    xa: 'o0 t1 d1',
    x: [
      M('word_matching', [['Ko rano rani, dvije sreće grabi.', 'Morgenstund hat Gold im Mund. // The early bird catches the worm. // Erken kalkan yol alır.'], ['Tiha voda brijeg roni.', 'Stille Wasser sind tief. // Still waters run deep. // Sessiz su derin akar.'], ['Daleko od očiju, daleko od srca.', 'Aus den Augen, aus dem Sinn. // Out of sight, out of mind. // Gözden ırak, gönülden ırak.'], ['Bez muke nema nauke.', 'Ohne Fleiß kein Preis. // No pain, no gain. // Emek olmadan yemek olmaz.']]),
      C('scenario_decision', 'Your friend is shy, but everybody is surprised how much she knows. Which proverb fits? // Welches Sprichwort passt? // Hangi atasözü uygun?', ['Tiha voda brijeg roni.', 'Ko rano rani, dvije sreće grabi.', 'Daleko od očiju, daleko od srca.'], 0),
      Z('fill_blank', 'Ko drugome jamu ___, sam u nju pada.', ['kopa'], 'Whoever digs a pit for another falls into it himself. // Wer andern eine Grube gräbt … // Başkasına kuyu kazan …'),
      W('open_question', 'Choose one Bosnian proverb and compare it with a proverb from your language. Is the image the same? (40–70 words) // Vergleiche ein bosnisches Sprichwort mit einem aus deiner Sprache (40–70 Wörter). // Bir Boşnak atasözünü kendi dilinizdekiyle karşılaştırın (40–70 kelime).', 40, 70,
        'Poslovica „Ko rano rani, dvije sreće grabi“ u njemačkom glasi „Morgenstund hat Gold im Mund“, što znači da jutarnji sat ima zlato u ustima. Značenje je isto, ali je slika drugačija: u bosanskom čovjek grabi sreću, a u njemačkom jutro nosi zlato. Meni se više sviđa bosanska verzija, jer je dinamičnija.',
        ck('I explained the meaning and the image. // Bedeutung und Bild erklärt. // Anlamı ve imgeyi açıkladım.', 'opin', 'len')),
    ],
  },
  2: {
    i: 'Review: the present conditional – what would you do if …? // Wiederholung: Konditional – was würdest du tun, wenn …? // Tekrar: şart kipi – … olsa ne yapardın?',
    r: 'na-tvom-mjestu',
    v: [
      v('kad bih mogao', 'phrase', 'if I could (m) // wenn ich könnte // yapabilseydim (erkek)', { n: 'f. kad bih mogla // weibl. kad bih mogla // kadın: kad bih mogla' }),
      v('da mi je', 'phrase', 'if only I had|I wish I had (Bosnian: + nom.) // hätte ich doch // keşke … olsa', { n: 'Da mi je više vremena! = If only I had more time! // Hätte ich doch mehr Zeit! // Keşke daha çok vaktim olsa!' }),
    ],
    s: [
      s('Kad bih mogla, živjela bih pola godine u Mostaru.', 'If I could, I would live in Mostar for half the year. // Wenn ich könnte, würde ich ein halbes Jahr in Mostar leben. // Yapabilseydim yılın yarısını Mostar’da yaşardım.', 'Kad bih mogla', { alt: ['Kad bih mogao, živio bih pola godine u Mostaru.'] }),
      s('Da mi je više vremena, naučio bih i turski.', 'If only I had more time, I would learn Turkish too. // Hätte ich mehr Zeit, würde ich auch Türkisch lernen. // Daha çok vaktim olsa Türkçe de öğrenirdim.', 'Da mi je', { alt: ['Da mi je više vremena, naučila bih i turski.'] }),
    ],
    g: gn('bs-g-conditional-present', 'Conditional = bih, bi, bi, bismo, biste, bi + l-participle (agreeing in gender and number): ja bih išao/išla, mi bismo išli/išle. Uses: wishes (Volio bih …), polite requests (Da li biste …?), advice (Na tvom mjestu ja bih …), unreal present conditions with kad / ako (Kad bih imao vremena, putovao bih.), purpose (da bi, kako bi). In the clitic position bih/bi stand second: Rado bih došao. Ja bih rado došao. // Konditional = bih, bi, bi, bismo, biste, bi + l-Partizip (Genus/Numerus). Wünsche, höfliche Bitten, Ratschläge, irreale Bedingungen mit kad/ako, Zweck (da bi, kako bi). bih/bi an zweiter Stelle. // Şart = bih, bi, bi, bismo, biste, bi + l-ortacı (cinsiyet/sayı uyumu). Dilek, kibar rica, tavsiye, kad/ako ile gerçek dışı koşul, amaç (da bi, kako bi). bih/bi ikinci sırada.',
      [['Na tvom mjestu ja bih prihvatio taj posao.', 'If I were you, I would accept that job. // An deiner Stelle würde ich den Job annehmen. // Senin yerinde olsam o işi kabul ederdim.'], ['Kad bismo imali auto, išli bismo češće na selo.', 'If we had a car, we would go to the countryside more often. // Wenn wir ein Auto hätten, würden wir öfter aufs Land fahren. // Arabamız olsa köye daha sık giderdik.']]),
    xa: 'o0 o1 t0',
    x: [
      Z('multiple_blanks', 'Kad ___ imali više novca, ___ kupili kuću na moru.', ['bismo', 'bismo'], 'If we had more money, we would buy a house by the sea. // Wenn wir mehr Geld hätten, würden wir ein Haus am Meer kaufen. // Daha çok paramız olsa deniz kenarında ev alırdık.', { i: FORM }),
      Z('fill_blank', 'Na tvom mjestu, ja ___ (razgovarati) sa šefom.', ['bih razgovarao|bih razgovarala'], 'If I were you, I would talk to the boss. // An deiner Stelle würde ich mit dem Chef reden. // Senin yerinde olsam patronla konuşurdum.', { i: FORM }),
      C('correct_sentence_selection', WHICH, ['Rado bih ti pomogla.', 'Rado bi ti pomogla ja.', 'Bih rado ti pomogla.'], 0, { x: 'bih stands in second position. // bih an zweiter Stelle. // bih ikinci sırada.' }),
      I('translate_sentence', 'Translate: “If I could, I would travel all over Bosnia.” // Übersetze: „Wenn ich könnte, würde ich durch ganz Bosnien reisen.“ // Çevirin: “Yapabilsem bütün Bosna’yı gezerdim.”', 'Kad bih mogao, putovao bih po cijeloj Bosni.|Kad bih mogla, putovala bih po cijeloj Bosni.|Kad bih mogao, proputovao bih cijelu Bosnu.|Kad bih mogla, proputovala bih cijelu Bosnu.|Da mogu, putovao bih po cijeloj Bosni.|Da mogu, putovala bih po cijeloj Bosni.'),
      P('answer_spoken_question', { q: 'Šta biste promijenili u svom gradu kad biste bili gradonačelnik ili gradonačelnica?', m: 'Kad bih bila gradonačelnica, prvo bih napravila više biciklističkih staza. Osim toga, otvorila bih novu biblioteku u svakom naselju.' }),
    ],
  },
  3: {
    i: 'Read: a letter to myself – one year of Bosnian (fictional). // Lies: ein Brief an mich selbst – ein Jahr Bosnisch (fiktiv). // Okuyun: kendime mektup – bir yıllık Boşnakça (kurgusal).',
    v: [
      n('samopouzdanje', 'n', null, 'self-confidence // das Selbstvertrauen // özgüven'),
      n('strpljenje', 'n', null, 'patience // die Geduld // sabır'),
      v('korak po korak', 'phrase', 'step by step // Schritt für Schritt // adım adım'),
      n('trema', 'f', null, 'stage fright|nerves // das Lampenfieber // sahne korkusu|heyecan'),
      n('pokušaj', 'm', 'pokušaji', 'attempt // der Versuch // deneme|çaba'),
      v('cijeniti', 'verb', 'to appreciate|to value // schätzen // takdir etmek'),
      v('mučiti', 'verb', 'to torment // quälen // eziyet etmek'),
    ],
    rd: rd('Dear Anna from one year ago // Liebe Anna von vor einem Jahr // Bir yıl önceki sevgili Anna', 'message',
      'Draga Anna od prije godinu dana,\n\nsjećaš li se kako si se osjećala kad si prvi put ušla u kurs? Nisi znala ni kako se kaže „hvala“ bez akcenta, a kad te profesorica nešto pitala, imala si takvu tremu da si zaboravila i svoje ime.\n\nDanas ti pišem na bosanskom. Možda ima grešaka – sigurno ih ima – ali pišem. Prošle sedmice sam sama nazvala stanodavca kad je procurila cijev u kupatilu. Prije godinu dana bih poslala poruku na engleskom i čekala. A u subotu sam s komšinicom Selmom pričala sat vremena, uz kahvu, o njenom djetinjstvu u Mostaru. Razumjela sam skoro sve.\n\nNije uvijek bilo lako. Padeži su me mučili mjesecima, a vid glagola ni danas nisam do kraja shvatila. Ponekad sam htjela odustati. Ali sjetila sam se poslovice koju mi je rekla Selma: „Bez muke nema nauke.“ I nastavila sam – korak po korak.\n\nŠta sam naučila osim jezika? Strpljenje. Da su greške normalne. Da ljudi cijene svaki pokušaj da govoriš njihov jezik. I da se uz jezik dobiju i prijatelji.\n\nSad imam više samopouzdanja. Moj sljedeći cilj je B2 – i da pročitam „Na Drini ćupriju“ u originalu. Kad bih to uspjela do sljedećeg ljeta, bila bih jako ponosna.\n\nVidimo se za godinu dana!\nTvoja Anna (iz Berlina, sad i pomalo iz Sarajeva)',
      'Dear Anna from one year ago,\n\ndo you remember how you felt when you first walked into the course? You didn’t even know how to say “hvala” without an accent, and when the teacher asked you something, you were so nervous that you forgot your own name.\n\nToday I’m writing to you in Bosnian. Maybe there are mistakes – there certainly are – but I’m writing. Last week I called the landlord myself when a pipe started leaking in the bathroom. A year ago I would have sent a message in English and waited. And on Saturday I talked for an hour with my neighbour Selma, over coffee, about her childhood in Mostar. I understood almost everything.\n\nIt wasn’t always easy. The cases tortured me for months, and I still haven’t fully understood verbal aspect. Sometimes I wanted to give up. But I remembered the proverb Selma told me: “Bez muke nema nauke” (No pain, no gain). And I carried on – step by step.\n\nWhat have I learned besides the language? Patience. That mistakes are normal. That people appreciate every attempt to speak their language. And that with a language you also gain friends.\n\nNow I have more self-confidence. My next goal is B2 – and to read “The Bridge on the Drina” in the original. If I managed that by next summer, I would be very proud.\n\nSee you in a year!\nYour Anna (from Berlin, now also a little bit from Sarajevo) // Liebe Anna von vor einem Jahr,\n\nweißt du noch, wie du dich gefühlt hast, als du zum ersten Mal in den Kurs gekommen bist? Du wusstest nicht einmal, wie man „hvala“ ohne Akzent sagt, und als die Lehrerin dich etwas fragte, hattest du solches Lampenfieber, dass du sogar deinen Namen vergessen hast.\n\nHeute schreibe ich dir auf Bosnisch. Vielleicht gibt es Fehler – ganz sicher gibt es welche –, aber ich schreibe. Letzte Woche habe ich selbst den Vermieter angerufen, als im Bad ein Rohr undicht wurde. Vor einem Jahr hätte ich eine Nachricht auf Englisch geschickt und gewartet. Und am Samstag habe ich mit meiner Nachbarin Selma eine Stunde lang bei Kaffee über ihre Kindheit in Mostar geredet. Ich habe fast alles verstanden.\n\nEs war nicht immer leicht. Die Fälle haben mich monatelang gequält, und den Verbalaspekt habe ich bis heute nicht ganz verstanden. Manchmal wollte ich aufgeben. Aber ich habe mich an das Sprichwort erinnert, das Selma mir gesagt hat: „Bez muke nema nauke“ (Ohne Fleiß kein Preis). Und ich habe weitergemacht – Schritt für Schritt.\n\nWas habe ich außer der Sprache gelernt? Geduld. Dass Fehler normal sind. Dass Menschen jeden Versuch schätzen, ihre Sprache zu sprechen. Und dass man mit einer Sprache auch Freunde gewinnt.\n\nJetzt habe ich mehr Selbstvertrauen. Mein nächstes Ziel ist B2 – und „Die Brücke über die Drina“ im Original zu lesen. Wenn ich das bis nächsten Sommer schaffen würde, wäre ich sehr stolz.\n\nBis in einem Jahr!\nDeine Anna (aus Berlin, jetzt auch ein bisschen aus Sarajevo) // Bir yıl önceki sevgili Anna,\n\nkursa ilk girdiğinde nasıl hissettiğini hatırlıyor musun? “Hvala”yı aksansız söylemeyi bile bilmiyordun; öğretmen sana bir şey sorduğunda öyle heyecanlanıyordun ki kendi adını bile unutuyordun.\n\nBugün sana Boşnakça yazıyorum. Belki hatalar var – kesinlikle var – ama yazıyorum. Geçen hafta banyoda bir boru akıtmaya başlayınca ev sahibini kendim aradım. Bir yıl önce İngilizce mesaj atıp beklerdim. Cumartesi de komşum Selma’yla kahve eşliğinde bir saat onun Mostar’daki çocukluğu hakkında konuştum. Neredeyse her şeyi anladım.\n\nHer zaman kolay olmadı. Hâller aylarca canımı sıktı, fiil görünüşünü bugün bile tam anlamış değilim. Bazen bırakmak istedim. Ama Selma’nın bana söylediği atasözünü hatırladım: “Bez muke nema nauke” (Emek olmadan yemek olmaz). Ve devam ettim – adım adım.\n\nDil dışında ne öğrendim? Sabrı. Hataların normal olduğunu. İnsanların dillerini konuşma yönündeki her çabayı takdir ettiğini. Ve bir dille birlikte arkadaş da kazanıldığını.\n\nArtık daha çok özgüvenim var. Bir sonraki hedefim B2 – ve “Drina Köprüsü”nü orijinalinden okumak. Bunu gelecek yaza kadar başarabilsem çok gururlanırdım.\n\nBir yıl sonra görüşmek üzere!\nSenin Anna’n (Berlin’den, artık biraz da Saraybosna’dan)',
      [
        q('main_idea', 'What is the letter about? // Worum geht es im Brief? // Mektup ne hakkında?', ['Anna’s progress and experiences after a year of learning Bosnian // Annas Fortschritte und Erfahrungen nach einem Jahr Bosnisch // Anna’nın bir yıllık Boşnakça öğreniminden sonraki ilerlemesi ve deneyimleri', 'a holiday in Mostar // ein Urlaub in Mostar // Mostar’da bir tatil', 'a problem with her landlord // ein Problem mit dem Vermieter // ev sahibiyle bir sorun'], 0),
        q('specific_information', 'What was hardest for Anna? // Was war für Anna am schwersten? // Anna için en zoru neydi?', ['the cases and verbal aspect // die Fälle und der Verbalaspekt // hâller ve fiil görünüşü', 'pronunciation // die Aussprache // telaffuz', 'reading the Latin alphabet // das lateinische Alphabet lesen // Latin alfabesini okumak'], 0),
        q('mc_comprehension', 'What would Anna have done a year ago? // Was hätte Anna vor einem Jahr getan? // Anna bir yıl önce ne yapardı?', ['sent a message in English and waited // eine Nachricht auf Englisch geschickt und gewartet // İngilizce mesaj atıp beklerdi', 'called the landlord in Bosnian // den Vermieter auf Bosnisch angerufen // ev sahibini Boşnakça arardı', 'repaired the pipe herself // das Rohr selbst repariert // boruyu kendisi tamir ederdi'], 0),
        q('true_false', 'Anna thinks her letter has no mistakes. // Anna glaubt, ihr Brief hat keine Fehler. // Anna mektubunda hiç hata olmadığını düşünüyor.', TF, 1),
        q('contextual_vocabulary', '„mučiti“ in “padeži su me mučili” means … // bedeutet … // … demektir', ['to torment, give a hard time // quälen // eziyet etmek|zorlamak', 'to help // helfen // yardım etmek', 'to bore // langweilen // sıkmak'], 0),
      ],
      [['procuriti', 'to start leaking // undicht werden // sızdırmaya başlamak'], ['mučiti', 'to torment // quälen // eziyet etmek'], ['pokušaj', 'attempt // der Versuch // deneme|çaba'], ['cijeniti', 'to appreciate|to value // schätzen // takdir etmek'], ['pomalo', 'a little|somewhat // ein bisschen // biraz']]),
    x: [
      C('tense_selection', '“Prije godinu dana ___ poruku na engleskom.” (I would have sent) // (ich hätte geschickt) // (gönderirdim)', ['bih poslala', 'sam poslala', 'ću poslati'], 0, { i: FORM }),
      W('summarization', 'Summarise Anna’s letter in 3–4 sentences (40–70 words), in the third person. // Fasse Annas Brief in 3–4 Sätzen zusammen (3. Person). // Anna’nın mektubunu üçüncü şahısla 3–4 cümlede özetleyin.', 40, 70,
        'Anna piše pismo sebi nakon godinu dana učenja bosanskog. Na početku je imala veliku tremu, a danas sama telefonira stanodavcu i satima priča s komšinicom. Najteži su joj bili padeži i vid glagola, ali nije odustala. Naučila je strpljenje, a sljedeći cilj joj je nivo B2.',
        ck('Third person, past tense. // 3. Person, Vergangenheit. // Üçüncü şahıs, geçmiş zaman.', 'Main points: start, progress, difficulties, goal. // Hauptpunkte: Anfang, Fortschritt, Schwierigkeiten, Ziel. // Ana noktalar: başlangıç, ilerleme, zorluklar, hedef.', 'len'), { rubric: ['task', 'grammar', 'coherence'] }),
    ],
  },
  4: {
    i: 'Review: relative clauses with koji in all cases. // Wiederholung: Relativsätze mit koji in allen Fällen. // Tekrar: tüm hâllerde koji ile ilgi cümleleri.',
    r: 'ono-sto',
    v: [
      v('onaj koji', 'phrase', 'the one who // derjenige, der // … olan kişi'),
    ],
    s: [
      s('Onaj koji ništa ne radi, ništa ni ne griješi.', 'The one who does nothing makes no mistakes either. // Wer nichts tut, macht auch keine Fehler. // Hiçbir şey yapmayan hata da yapmaz.', 'Onaj koji'),
      s('Ono što sam naučila ove godine niko mi ne može uzeti.', 'What I learned this year nobody can take from me. // Was ich dieses Jahr gelernt habe, kann mir niemand nehmen. // Bu yıl öğrendiklerimi kimse benden alamaz.', 'Ono što', { alt: ['Ono što sam naučio ove godine niko mi ne može uzeti.'] }),
    ],
    g: gn('bs-g-relative-koji', 'Review: koji takes gender and number from its noun, case from its role in the clause: čovjek koji dolazi (N), čovjek kojeg/koga čekam (A), čovjek kojem/kome pišem (D), čovjek s kojim radim (I), čovjek o kojem/kome pričamo (L), čovjek čiji sin … (possessive: čiji). Feminine: žena koja / koju / kojoj / s kojom / o kojoj. Plural: ljudi koji / koje / kojima. For “what” as a whole clause use ono što; for “whoever / the one who” use onaj koji / ko. // Wiederholung: koji richtet sich in Genus/Numerus nach dem Nomen, Kasus nach der Funktion im Satz: koji, kojeg, kojem, s kojim, o kojem; fem.: koja, koju, kojoj, s kojom, o kojoj; Pl.: koji, koje, kojima. „Was“ = ono što; „wer“ = onaj koji / ko. // Tekrar: koji cinsiyet/sayıda isme, hâlde cümledeki göreve uyar: koji, kojeg, kojem, s kojim, o kojem; dişil: koja, koju, kojoj, s kojom, o kojoj; çoğul: koji, koje, kojima. “… olan şey” = ono što; “… olan kişi” = onaj koji / ko.',
      [['Ovo je profesorica kojoj dugujem sve.', 'This is the teacher to whom I owe everything. // Das ist die Lehrerin, der ich alles verdanke. // Bu, her şeyimi borçlu olduğum öğretmen.'], ['Prijatelji s kojima sam učila postali su mi kao porodica.', 'The friends I studied with have become like family. // Die Freunde, mit denen ich gelernt habe, sind wie Familie für mich geworden. // Birlikte çalıştığım arkadaşlar benim için aile gibi oldu.']]),
    xa: 'o0 t1',
    x: [
      C('case_selection', 'Profesorica ___ sam poklonila cvijeće bila je jako sretna.', ['kojoj', 'koju', 'koja'], 0, { i: FORM }),
      C('case_selection', 'Grad o ___ sam ti pričao zove se Jajce.', ['kojem', 'koji', 'kojim'], 0, { i: FORM }),
      C('case_selection', 'Ljudi s ___ radim dolaze iz pet zemalja.', ['kojima', 'kojim', 'koje'], 0, { i: FORM }),
      Z('fill_blank', '___ što si rekao nije istina.', ['Ono'], 'What you said isn’t true. // Was du gesagt hast, stimmt nicht. // Söylediğin doğru değil.'),
      I('sentence_transformation', 'Join with koji: “Upoznala sam pisca. Njegove knjige čitam.” → (use čije) // Verbinde: // Birleştirin:', 'Upoznala sam pisca čije knjige čitam.|Upoznao sam pisca čije knjige čitam.'),
    ],
  },
  5: {
    i: 'Review: verbal aspect in requests and stories. // Wiederholung: Verbalaspekt bei Bitten und Erzählungen. // Tekrar: rica ve anlatılarda fiil görünüşü.',
    v: [
      v('nemoj zaboraviti', 'phrase', 'don’t forget // vergiss nicht // unutma'),
      v('dok je …, odjednom', 'phrase', 'while … suddenly // während …, plötzlich // … iken birden', { n: 'Background (impf.) + event (pf.). // Hintergrund (ipf.) + Ereignis (pf.). // Arka plan (bitmemiş) + olay (bitmiş).' }),
    ],
    s: [
      s('Dok sam čitala, odjednom je nestalo struje.', 'While I was reading, the power suddenly went out. // Während ich las, fiel plötzlich der Strom aus. // Ben okurken birden elektrik kesildi.', 'Dok sam čitala', { alt: ['Dok sam čitao, odjednom je nestalo struje.'] }),
      s('Nemoj zaboraviti ključ!', 'Don’t forget the key! // Vergiss den Schlüssel nicht! // Anahtarı unutma!', 'Nemoj zaboraviti'),
    ],
    g: gn('bs-g-aspect-advanced', 'Review of aspect: perfective = one complete action / result (napisati, pročitati, doći), imperfective = process, repetition, background (pisati, čitati, dolaziti). In stories: background imperfective + events perfective (Padala je kiša kad je ušao.). In requests: perfective for one concrete action (Pošaljite mi …), imperfective for general invitations (Sjedite! Uzimajte!). Negative imperative usually imperfective (Ne zaboravljaj!), but nemoj + perfective infinitive for warnings (Nemoj zaboraviti!). After kad / ako / čim / dok ne a perfective present refers to the future: Čim završim, javim ti se. // Wiederholung Aspekt: vollendet = abgeschlossene Handlung; unvollendet = Verlauf, Wiederholung, Hintergrund. Erzählung: Hintergrund ipf. + Ereignisse pf. Bitten: pf. für eine konkrete Handlung, ipf. für allgemeine Einladungen. Verneinter Imperativ meist ipf.; nemoj + pf. Infinitiv bei Warnungen. Nach kad/ako/čim/dok ne: pf. Präsens mit Zukunftsbezug. // Görünüş tekrarı: bitmiş = tamamlanmış eylem; bitmemiş = süreç, tekrar, arka plan. Anlatı: arka plan bitmemiş + olaylar bitmiş. Rica: somut tek eylem için bitmiş, genel davet için bitmemiş. Olumsuz emir çoğunlukla bitmemiş; uyarılarda nemoj + bitmiş mastar. kad/ako/čim/dok ne’den sonra bitmiş şimdiki zaman gelecek anlamı taşır.',
      [['Čitala sam knjigu cijelo veče i konačno sam je pročitala.', 'I was reading the book all evening and finally finished it. // Ich las den ganzen Abend und habe das Buch endlich ausgelesen. // Bütün akşam kitabı okudum ve sonunda bitirdim.'], ['Uzimajte, ima još!', 'Help yourselves, there’s more! // Greift zu, es ist noch mehr da! // Alın, daha var!']]),
    xa: 'o0 t0',
    x: [
      Z('multiple_blanks', 'Dok smo ___ (sjediti) u bašti, odjednom je ___ (početi) kiša.', ['sjedili', 'počela'], 'While we were sitting in the garden, it suddenly started to rain. // Während wir im Garten saßen, fing es plötzlich an zu regnen. // Bahçede otururken birden yağmur başladı.', { i: FORM }),
      C('tense_selection', 'One concrete request: “___ mi, molim Vas, račun.” // Eine konkrete Bitte: // Tek somut rica:', ['Pošaljite', 'Šaljite', 'Slali'], 0, { i: FORM }),
      C('tense_selection', 'Hospitality: “Sjedite, ___ kolače!” // Gastfreundschaft: // Misafirperverlik:', ['uzimajte', 'uzmite jedan put', 'uzeli'], 0, { i: FORM }),
      C('correct_sentence_selection', WHICH, ['Čim završim, javit ću ti se.', 'Čim završavam, javit ću ti se.', 'Čim završim, javim se ti.'], 0),
      O('sentence_ordering', 'Put the story in order (background first). // Ordne die Geschichte (zuerst Hintergrund). // Hikâyeyi sıralayın (önce arka plan).', 'Bilo je hladno jutro i padao je snijeg. || Odjednom je neko pozvonio na vrata. || Otvorila sam i ugledala starog prijatelja. || Zagrlili smo se i skuhala sam kahvu.'),
    ],
  },
  6: {
    i: 'Listen: a radio quiz about Bosnia and Herzegovina (fictional show). // Hör zu: ein Radioquiz über Bosnien und Herzegowina (fiktive Sendung). // Dinleyin: Bosna-Hersek hakkında bir radyo yarışması (kurgusal program).',
    v: [
      n('kviz', 'm', 'kvizovi', 'quiz // das Quiz // bilgi yarışması'),
      n('takmičar', 'm', 'takmičari', 'contestant|competitor // der Teilnehmer|Kandidat // yarışmacı', { n: 'f. takmičarka // weibl. takmičarka // kadın: takmičarka' }),
      n('pitanje za bonus', 'n', 'pitanja za bonus', 'bonus question // die Bonusfrage // bonus sorusu'),
      v('tačan odgovor', 'phrase', 'correct answer // richtige Antwort // doğru cevap'),
      v('za dlaku', 'phrase', 'by a hair|narrowly // um Haaresbreite // kıl payı'),
    ],
    s: [
      s('Za dlaku je pogodila tačan odgovor.', 'She narrowly got the right answer. // Um Haaresbreite hat sie die richtige Antwort getroffen. // Doğru cevabı kıl payı buldu.', 'Za dlaku'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'Which question did Tom get wrong? // Welche Frage hat Tom falsch beantwortet? // Tom hangi soruyu yanlış cevapladı?', ['the year of Prelog’s Nobel Prize // das Jahr von Prelogs Nobelpreis // Prelog’un Nobel ödülü yılı', 'the river in Mostar // der Fluss in Mostar // Mostar’daki nehir', 'the author of “Derviš i smrt” // der Autor von „Derviš i smrt“ // “Derviš i smrt”in yazarı'], 0, { i: LISTEN, a: '– Dobro veče i dobro došli u kviz „Znaš li BiH?“. Naš današnji takmičar je Tom iz Londona. Tome, prvo pitanje: Koja rijeka teče ispod Starog mosta u Mostaru? – Neretva. – Tačno! Drugo pitanje: Ko je napisao roman „Derviš i smrt“? – Meša Selimović. – Bravo! Treće pitanje: Koje godine je Vladimir Prelog dobio Nobelovu nagradu? – Hm … 1961? – Nažalost, nije tačno. 1961. je Nobelovu nagradu dobio Ivo Andrić, a Prelog 1975. Ali za dlaku! I pitanje za bonus: Kako se zove novac u Bosni i Hercegovini? – Konvertibilna marka! – Tačno! Tom ima tri od četiri tačna odgovora. Čestitamo!' }),
      C('listen_select', 'Which river flows under the Old Bridge? // Welcher Fluss fließt unter der Alten Brücke? // Eski Köprü’nün altından hangi nehir akar?', ['Neretva // Neretva // Neretva', 'Drina // Drina // Drina', 'Miljacka // Miljacka // Miljacka'], 0, { i: LISTEN, a: 'Koja rijeka teče ispod Starog mosta u Mostaru? – Neretva. – Tačno!' }),
      C('listen_select', 'How many correct answers did Tom have? // Wie viele richtige Antworten hatte Tom? // Tom’un kaç doğru cevabı var?', ['three out of four // drei von vier // dörtte üç', 'four out of four // vier von vier // dörtte dört', 'two out of four // zwei von vier // dörtte iki'], 0, { i: LISTEN, a: 'Tom ima tri od četiri tačna odgovora. Čestitamo!' }),
      I('listen_type', 'Write what you hear. // Schreib, was du hörst. // Duyduğunuzu yazın.', 'Nažalost, nije tačno, ali za dlaku!', { a: 'Nažalost, nije tačno, ali za dlaku!' }),
    ],
  },
  7: {
    i: 'Dialogue: the end-of-course party. // Dialog: die Abschlussfeier des Kurses. // Diyalog: kurs sonu partisi.',
    v: [
      v('nazdravlje', 'interjection', 'cheers! // Prost!|Zum Wohl! // şerefe!'),
      vb('oprostiti se', 'oprostim se,oproste se,oprostio se', 'to say goodbye|to take leave // sich verabschieden // vedalaşmak'),
      v('ostanimo u kontaktu', 'phrase', 'let’s stay in touch // lass uns in Kontakt bleiben // iletişimde kalalım'),
      n('zahvalnost', 'f', null, 'gratitude // die Dankbarkeit // minnettarlık'),
    ],
    d: dl('The last class // Die letzte Stunde // Son ders', 'The B1 course ends. The teacher, Mrs Hodžić, and the learners Anna, Tom, Mehmet and Elif have a small party in the classroom (fictional). // Der B1-Kurs endet. Die Lehrerin Frau Hodžić und die Lernenden feiern im Kursraum (fiktiv). // B1 kursu bitiyor. Öğretmen Hodžić Hanım ve öğrenciler sınıfta küçük bir parti yapıyor (kurgusal).', [
      ['Hodžić', 'Dragi moji, ne mogu vjerovati da je ovo zadnji čas. Kad ste došli, većina vas nije znala ni koji je dan.', 'My dears, I can’t believe this is the last class. When you came, most of you didn’t even know what day it was. // Meine Lieben, ich kann nicht glauben, dass das die letzte Stunde ist. Als ihr kamt, wusstet ihr meist nicht mal, welcher Tag ist. // Sevgili öğrencilerim, bunun son ders olduğuna inanamıyorum. Geldiğinizde çoğunuz hangi gün olduğunu bile bilmiyordunuz.'],
      ['Mehmet', 'Ja još uvijek ponekad ne znam koji je dan, profesorice. Ali sad to znam reći na bosanskom!', 'I still sometimes don’t know what day it is, teacher. But now I can say it in Bosnian! // Ich weiß manchmal immer noch nicht, welcher Tag ist, Frau Lehrerin. Aber jetzt kann ich es auf Bosnisch sagen! // Hocam, hâlâ bazen hangi gün olduğunu bilmiyorum. Ama artık bunu Boşnakça söyleyebiliyorum!'],
      ['Elif', 'Htjela bih Vam se zahvaliti u ime svih. Bili ste strpljivi s nama čak i kad smo deseti put pogriješili isti padež.', 'I would like to thank you on behalf of everyone. You were patient with us even when we got the same case wrong for the tenth time. // Ich möchte Ihnen im Namen aller danken. Sie waren geduldig mit uns, selbst als wir denselben Fall zum zehnten Mal falsch gemacht haben. // Herkes adına size teşekkür etmek istiyorum. Aynı hâli onuncu kez yanlış yaptığımızda bile bize karşı sabırlıydınız.'],
      ['Tom', 'Ovo je mali poklon od nas – knjiga koju smo svi potpisali. Svako je napisao nešto što je naučio.', 'This is a small present from us – a book we all signed. Everyone wrote something they learned. // Das ist ein kleines Geschenk von uns – ein Buch, das wir alle unterschrieben haben. Jeder hat etwas hineingeschrieben, das er gelernt hat. // Bu bizden küçük bir hediye – hepimizin imzaladığı bir kitap. Herkes öğrendiği bir şeyi yazdı.'],
      ['Hodžić', 'Joj, rasplakat ćete me … Hvala vam. Ovo je najljepši poklon koji sam dobila.', 'Oh, you’ll make me cry … Thank you. This is the most beautiful present I’ve ever received. // Ach, ihr bringt mich zum Weinen … Danke. Das ist das schönste Geschenk, das ich je bekommen habe. // Ay, ağlatacaksınız beni … Teşekkür ederim. Bu aldığım en güzel hediye.'],
      ['Anna', 'Profesorice, hoćete li i dalje voditi B2 kurs? Ja bih se odmah prijavila.', 'Teacher, will you also teach the B2 course? I would sign up straight away. // Frau Lehrerin, leiten Sie auch den B2-Kurs? Ich würde mich sofort anmelden. // Hocam, B2 kursunu da siz mi vereceksiniz? Hemen kaydolurdum.'],
      ['Hodžić', 'Ako se skupi dovoljno ljudi, počinjemo u oktobru. Do tada – čitajte, slušajte, pričajte. I nemojte zaboraviti padeže!', 'If enough people sign up, we start in October. Until then – read, listen, talk. And don’t forget the cases! // Wenn sich genug Leute finden, fangen wir im Oktober an. Bis dahin – lest, hört zu, sprecht. Und vergesst die Fälle nicht! // Yeterli kişi toplanırsa ekimde başlıyoruz. O zamana kadar – okuyun, dinleyin, konuşun. Ve hâlleri unutmayın!'],
      ['Mehmet', 'Nazdravlje – za sve nas i za B2!', 'Cheers – to all of us and to B2! // Prost – auf uns alle und auf B2! // Şerefe – hepimize ve B2’ye!'],
      ['Svi', 'Nazdravlje! Ostanimo u kontaktu!', 'Cheers! Let’s stay in touch! // Prost! Lasst uns in Kontakt bleiben! // Şerefe! İletişimde kalalım!'],
    ]),
    s: [
      s('Htjela bih Vam se zahvaliti u ime svih.', 'I would like to thank you on behalf of everyone. // Ich möchte Ihnen im Namen aller danken. // Herkes adına size teşekkür etmek isterim.', 'u ime svih', { alt: ['Htio bih Vam se zahvaliti u ime svih.'] }),
    ],
    xa: 'r0',
    x: [
      C('dialogue_comprehension', 'What present do the learners give? // Was schenken die Lernenden? // Öğrenciler ne hediye ediyor?', ['a book that everyone signed // ein Buch, das alle unterschrieben haben // herkesin imzaladığı bir kitap', 'flowers // Blumen // çiçek', 'a cake // einen Kuchen // pasta'], 0),
      C('dialogue_comprehension', 'When does the B2 course start? // Wann beginnt der B2-Kurs? // B2 kursu ne zaman başlıyor?', ['in October, if enough people sign up // im Oktober, wenn sich genug Leute anmelden // ekimde, yeterli kişi kaydolursa', 'next week // nächste Woche // gelecek hafta', 'never // nie // hiçbir zaman'], 0),
      C('speaker_intention', '“Ja još uvijek ponekad ne znam koji je dan …” – Mehmet … // Mehmet … // Mehmet …', ['makes a joke // macht einen Witz // şaka yapıyor', 'complains // beschwert sich // şikâyet ediyor', 'is confused // ist verwirrt // kafası karışık'], 0),
      C('appropriate_response', 'Someone raises a glass and says “Nazdravlje!” You answer: // Du antwortest: // Cevabınız:', ['Nazdravlje! Za nas!', 'Hvala, ne pijem vodu.', 'Laku noć!'], 0),
    ],
  },
  8: {
    i: 'Write: my way with Bosnian. // Schreib: mein Weg mit dem Bosnischen. // Yazın: Boşnakçayla yolculuğum.',
    v: [
      v('kad pogledam unazad', 'phrase', 'when I look back // wenn ich zurückblicke // geriye dönüp baktığımda'),
      v('ono što mi je najviše pomoglo', 'phrase', 'what helped me most // was mir am meisten geholfen hat // bana en çok yardım eden şey'),
    ],
    s: [
      s('Kad pogledam unazad, ne mogu vjerovati koliko sam naučio.', 'When I look back, I can’t believe how much I’ve learned. // Wenn ich zurückblicke, kann ich kaum glauben, wie viel ich gelernt habe. // Geriye dönüp baktığımda ne kadar çok öğrendiğime inanamıyorum.', 'Kad pogledam unazad', { alt: ['Kad pogledam unazad, ne mogu vjerovati koliko sam naučila.'] }),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write an essay (150–200 words) “Moj put s bosanskim jezikom”: why you started, what was difficult, what helped you most (tips for other learners), a moment you were proud of, and your next goal. Use at least: one conditional (bih …), one relative clause (koji / ono što), one concessive clause (iako … ipak), the past and the future. // Schreib einen Aufsatz (150–200 Wörter) „Mein Weg mit der bosnischen Sprache“. // “Boşnakçayla yolculuğum” başlıklı bir kompozisyon yazın (150–200 kelime).', 150, 200,
        'Moj put s bosanskim jezikom\n\nBosanski sam počeo učiti prije dvije godine, kad sam dobio posao u jednoj firmi u Sarajevu. U početku sam mislio da će mi engleski biti dovoljan, ali sam brzo shvatio da bez jezika ostajem stranac.\n\nNajteži su mi bili padeži. Iako sam učio tabele napamet, ipak sam u razgovoru stalno griješio. Ono što mi je najviše pomoglo bili su razgovori s kolegama uz kahvu. Oni su me ispravljali, ali uvijek s osmijehom. Drugim učenicima bih savjetovao da ne čekaju da budu „spremni“, nego da odmah počnu pričati.\n\nMoj najljepši trenutak bio je kad sam na svadbi jednog kolege održao kratak govor na bosanskom. Ljudi su aplaudirali, a mlada je zaplakala – nadam se od sreće, a ne zbog mojih grešaka!\n\nSljedeće godine želim položiti ispit za nivo B2 i pročitati roman koji mi je preporučila komšinica. Kad bih mogao, živio bih ovdje još dugo – jer ovaj jezik mi je dao ne samo posao, nego i drugi dom.',
        ck('Why, difficulties, tips, proud moment, goal. // Warum, Schwierigkeiten, Tipps, stolzer Moment, Ziel. // Neden, zorluklar, tavsiyeler, gurur anı, hedef.', 'cond', 'I used a relative and a concessive clause. // Relativ- und Konzessivsatz verwendet. // İlgi ve taviz cümlesi kullandım.', 'Past and future tenses. // Vergangenheit und Zukunft. // Geçmiş ve gelecek zaman.', 'len'), { rubric: ['task', 'coherence', 'grammar', 'vocabulary'] }),
    ],
  },
  9: {
    i: 'Speaking: a B1-style oral exam (simulation). // Sprechen: eine mündliche Prüfung im B1-Stil (Simulation). // Konuşma: B1 tarzı sözlü sınav (simülasyon).',
    r: 'usmeni-ispit nervozan',
    v: [
      n('ispitivač', 'm', 'ispitivači', 'examiner // der Prüfer // sınav görevlisi|sınav yapan', { n: 'f. ispitivačica // weibl. ispitivačica // kadın: ispitivačica' }),
      v('možete li ponoviti pitanje', 'phrase', 'could you repeat the question // könnten Sie die Frage wiederholen // soruyu tekrarlar mısınız'),
      v('dajte da razmislim', 'phrase', 'let me think // lassen Sie mich nachdenken // bir düşüneyim'),
    ],
    s: [
      s('Izvinite, možete li ponoviti pitanje?', 'Sorry, could you repeat the question? // Entschuldigung, könnten Sie die Frage wiederholen? // Pardon, soruyu tekrarlar mısınız?', 'ponoviti pitanje'),
      s('Hm, dajte da razmislim …', 'Hmm, let me think … // Hm, lassen Sie mich nachdenken … // Hmm, bir düşüneyim …', 'dajte da razmislim'),
    ],
    xa: 'r0 r1',
    x: [
      R('guided_conversation', 'An examiner asks you typical B1 questions. Answer in full sentences. // Eine Prüferin stellt typische B1-Fragen. Antworte in ganzen Sätzen. // Sınav görevlisi tipik B1 soruları soruyor. Tam cümlelerle cevap verin.', [
        ['Ispitivačica', 'Dobar dan. Za početak, recite mi nešto o sebi – odakle ste i čime se bavite?', 'Good afternoon. To start, tell me something about yourself – where are you from and what do you do? // Guten Tag. Erzählen Sie zuerst etwas über sich – woher kommen Sie und was machen Sie beruflich? // İyi günler. Önce bana biraz kendinizden bahsedin – nerelisiniz ve ne iş yapıyorsunuz?'],
        ['Ti', '…', { o: ['Ja sam Elif, iz Istanbula sam i studiram historiju umjetnosti.', 'Dobro sam, hvala.', 'Moje ime je Istanbul.'], c: 0 }],
        ['Ispitivačica', 'Zašto učite bosanski?', 'Why are you learning Bosnian? // Warum lernen Sie Bosnisch? // Neden Boşnakça öğreniyorsunuz?'],
        ['Ti', '…', true],
        ['Ispitivačica', 'Opišite jedno putovanje koje Vam je ostalo u lijepom sjećanju.', 'Describe a trip you remember fondly. // Beschreiben Sie eine Reise, an die Sie sich gern erinnern. // Güzel bir anı olarak kalan bir yolculuğunuzu anlatın.'],
        ['Ti', '…', true],
        ['Ispitivačica', 'I za kraj: šta biste uradili da dobijete godinu dana slobodno?', 'And finally: what would you do if you got a year off? // Und zum Schluss: Was würden Sie tun, wenn Sie ein Jahr frei bekämen? // Son olarak: bir yıl izin alsanız ne yapardınız?'],
        ['Ti', '…', true],
      ]),
      P('presentation', { q: 'Exam task (2 minutes): present the topic “Jezik otvara vrata” – why learning languages is important, your own experience, one problem, and your opinion. // Prüfungsaufgabe (2 Minuten): „Sprache öffnet Türen“. // Sınav görevi (2 dakika): “Dil kapıları açar”.', m: 'Želio bih govoriti o temi „Jezik otvara vrata“. Po mom mišljenju, učenje jezika je jedna od najkorisnijih stvari koje čovjek može uraditi. Kad sam počeo učiti bosanski, mislio sam samo na posao. Međutim, jezik mi je otvorio mnogo više vrata: upoznao sam ljude, razumio njihove šale i pjesme, i osjetio se kao kod kuće. Naravno, postoji i problem – učenje traži mnogo vremena i strpljenja, a odrasli često nemaju ni jedno ni drugo. Ipak, mislim da se isplati. Na kraju, rekao bih da svaki novi jezik znači i novi pogled na svijet.' }),
    ],
  },
  10: {
    i: 'Final review of B1. // Abschlusswiederholung B1. // B1 genel tekrar.',
    r: '*', xm: 6,
    s: [
      s('Iako je bilo teško, ipak sam stigla do kraja – i nastavljam dalje.', 'Although it was hard, I still made it to the end – and I’m carrying on. // Obwohl es schwer war, habe ich es bis zum Ende geschafft – und mache weiter. // Zor olsa da sonuna kadar geldim – ve devam ediyorum.', 'ipak', { alt: ['Iako je bilo teško, ipak sam stigao do kraja – i nastavljam dalje.'] }),
    ],
    xa: 'o0 t0',
    x: [
      C('correct_sentence_selection', WHICH, ['Kad bih imala vremena, čitala bih više.', 'Kad bi imala vremena, čitat ću više.', 'Kad imam vremena, čitala bih više.'], 0),
      C('case_selection', 'To je kolegica s ___ sam radila na projektu.', ['kojom', 'kojoj', 'koju'], 0, { i: FORM }),
      Z('fill_blank', 'Molim Vas, ___ (poslati – pf.) mi dokument do petka.', ['pošaljite'], 'Please send me the document by Friday. // Bitte schicken Sie mir das Dokument bis Freitag. // Lütfen belgeyi cumaya kadar bana gönderin.', { i: FORM }),
      I('translate_sentence', 'Translate: “What I learned this year will help me in my new job.” // Übersetze: „Was ich dieses Jahr gelernt habe, wird mir in meiner neuen Arbeit helfen.“ // Çevirin: “Bu yıl öğrendiklerim yeni işimde bana yardım edecek.”', 'Ono što sam naučio ove godine pomoći će mi na novom poslu.|Ono što sam naučila ove godine pomoći će mi na novom poslu.|Ono što sam ove godine naučio pomoći će mi na novom poslu.|Ono što sam ove godine naučila pomoći će mi na novom poslu.|Ono što sam naučio ove godine pomoći će mi u novom poslu.|Ono što sam naučila ove godine pomoći će mi u novom poslu.'),
      C('listen_select', 'What does Selma wish the learners? // Was wünscht Selma den Lernenden? // Selma öğrencilere ne diliyor?', ['to keep speaking and not be afraid of mistakes // weiter zu sprechen und keine Angst vor Fehlern zu haben // konuşmaya devam etmelerini ve hatalardan korkmamalarını', 'to stop learning // aufzuhören // öğrenmeyi bırakmalarını', 'to move to Bosnia // nach Bosnien zu ziehen // Bosna’ya taşınmalarını'], 0, { i: LISTEN, a: 'Dragi moji, želim vam da nastavite pričati bosanski gdje god možete i da se ne bojite grešaka. Ko ne griješi, ne uči. Sretno – i vidimo se na B2!' }),
      K('word_categorization', [['conditional // Konditional // şart', ['bih došao', 'bismo išli', 'biste mogli']], ['relative // Relativ // ilgi', ['koji', 's kojom', 'ono što']], ['concession // Einräumung // taviz', ['iako', 'ipak', 'uprkos']]]),
    ],
  },
};
