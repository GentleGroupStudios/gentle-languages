// B1 c02 Želje i mogućnosti – Wishes and possibilities
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF, WHICH, FORM, LISTEN, CORR, RESP, ck } = require('./x');

module.exports = {
  1: {
    i: 'Dreams and wishes: to dream, to come true, opportunity, one day … // Träume und Wünsche: träumen, sich erfüllen, Gelegenheit, eines Tages … // Hayaller ve dilekler: hayal kurmak, gerçekleşmek, fırsat, bir gün …',
    v: [
      n('želja', 'f', 'želje', 'wish|desire // der Wunsch // dilek|istek'),
      vb('sanjati', 'sanjam,sanjaju,sanjao', 'to dream // träumen // rüya görmek|hayal etmek'),
      vb('maštati', 'maštam,maštaju,maštao', 'to daydream|to fantasise // tagträumen|schwärmen // hayal kurmak', { ex: ['Maštam o kući na selu.', 'I daydream about a house in the country. // Ich träume von einem Haus auf dem Land. // Köyde bir ev hayal ediyorum.'] }),
      vb('ostvariti', 'ostvarim,ostvare,ostvario', 'to realise|to achieve // verwirklichen // gerçekleştirmek'),
      vb('ostvariti se', 'ostvari se,ostvare se,ostvario se', 'to come true // in Erfüllung gehen // gerçekleşmek'),
      n('mogućnost', 'f', 'mogućnosti', 'possibility|option // die Möglichkeit // olasılık|imkân'),
      v('vlastiti', 'adjective', 'own // eigen // kendi', { n: 'Also: svoj (A2), sopstveni. // Auch: svoj, sopstveni. // Ayrıca: svoj, sopstveni.' }),
      v('makar', 'particle', 'at least|even if // wenigstens|auch wenn // hiç değilse|bile', { ex: ['Volio bih makar jednom vidjeti Pariz.', 'I’d like to see Paris at least once. // Ich würde gern wenigstens einmal Paris sehen. // Hiç değilse bir kez Paris’i görmek isterdim.'] }),
      v('jednog dana', 'phrase', 'one day (future) // eines Tages // bir gün', { id: 'jednog-dana-future' }),
      n('san snova', 'm', 'snovi', 'dream of dreams|dream come true // der Traum aller Träume // hayallerin hayali', { id: 'san-snova' }),
    ],
    s: [
      s('Moja najveća želja je da otvorim vlastiti kafić.', 'My biggest wish is to open my own café. // Mein größter Wunsch ist es, ein eigenes Café zu eröffnen. // En büyük dileğim kendi kafemi açmak.', 'želja'),
      s('Nadam se da će mi se želja ostvariti.', 'I hope my wish will come true. // Ich hoffe, dass mein Wunsch in Erfüllung geht. // Umarım dileğim gerçekleşir.', 'ostvariti'),
      s('Kao dijete sam maštala da postanem pilotkinja.', 'As a child I dreamt of becoming a pilot. // Als Kind träumte ich davon, Pilotin zu werden. // Çocukken pilot olmayı hayal ederdim.', 'maštala', { alt: ['Kao dijete sam maštao da postanem pilot.'] }),
      s('Jednog dana ću putovati oko svijeta.', 'One day I’ll travel around the world. // Eines Tages werde ich um die Welt reisen. // Bir gün dünyayı dolaşacağım.', 'Jednog dana'),
    ],
    xa: 'o0 t3 r1',
    x: [
      M('word_matching', [['želja', 'wish // Wunsch // dilek'], ['maštati', 'to daydream // tagträumen // hayal kurmak'], ['ostvariti se', 'to come true // in Erfüllung gehen // gerçekleşmek'], ['mogućnost', 'possibility // Möglichkeit // olasılık']]),
      C('vocabulary_in_context', 'Nakon deset godina rada, njegov san se konačno ___. // … // …', ['ostvario', 'maštao', 'sanjao'], 0),
      I('vocabulary_recall', 'Bosnian word: “own” (e.g. own flat) // Bosnisch: „eigen“ // Boşnakça: “kendi” (ör. kendi dairesi)', 'vlastiti|vlastit|svoj|sopstveni'),
    ],
  },
  2: {
    i: 'The conditional: išao bih, išla bih, išli bismo. // Der Konditional: išao bih, išla bih, išli bismo. // Şart kipi: išao bih, išla bih, išli bismo.',
    r: 'preseliti-se',
    v: [
      v('rado bih', 'phrase', 'I would gladly // ich würde gern // memnuniyetle …-ardım'),
      v('ne bih', 'phrase', 'I wouldn’t // ich würde nicht // …-mezdim', { ex: ['Ne bih tamo živio.', 'I wouldn’t live there. // Ich würde dort nicht leben. // Orada yaşamazdım.'] }),
    ],
    s: [
      s('Rado bih živjela pored mora.', 'I’d gladly live by the sea. // Ich würde gern am Meer leben. // Deniz kenarında seve seve yaşardım.', 'Rado bih', { alt: ['Rado bih živio pored mora.'] }),
      s('Šta biste vi uradili s tim novcem?', 'What would you do with that money? // Was würden Sie mit dem Geld machen? // O parayla siz ne yapardınız?', 'biste', { reg: 'formal' }),
      s('Mi bismo se preselili u Mostar.', 'We would move to Mostar. // Wir würden nach Mostar ziehen. // Biz Mostar’a taşınırdık.', 'bismo'),
      s('Ne bih volio raditi noću.', 'I wouldn’t like to work at night. // Ich würde nicht gern nachts arbeiten. // Gece çalışmak istemezdim.', 'Ne bih', { alt: ['Ne bih voljela raditi noću.'] }),
    ],
    g: gn('bs-g-conditional-present', 'Conditional = bih, bi, bi, bismo, biste, bi + l-participle: išao/išla bih, išli bismo, išle biste. bih/bi are clitics (second position): Ja bih išao / Išao bih. Questions: Bi li …? Biste li …? Negation: ne bih. // Konditional = bih, bi, bi, bismo, biste, bi + l-Partizip. Klitika an zweiter Stelle. Frage: Bi li …? Verneinung: ne bih. // Şart kipi = bih, bi, bi, bismo, biste, bi + l-ortacı. Klitikler ikinci sırada. Soru: Bi li …? Olumsuz: ne bih.',
      [['Išli bismo na koncert, ali nemamo karte.', 'We would go to the concert, but we don’t have tickets. // Wir würden zum Konzert gehen, aber wir haben keine Karten. // Konsere giderdik ama biletimiz yok.']]),
    xa: 'o2 t0',
    x: [
      Z('verb_conjugation', 'Ti ___ (biti) dobar ljekar. Selma i Lejla ___ (doći) rado.', ['bi bio', 'bi došle'], 'You would be a good doctor. Selma and Lejla would come gladly. // Du wärst ein guter Arzt. Selma und Lejla würden gern kommen. // Sen iyi bir doktor olurdun. Selma ve Lejla seve seve gelirdi.', { i: FORM }),
      C('tense_selection', 'Vi ___ mogli sutra? // … // …', ['biste li', 'bismo li', 'bih li'], 0, { i: FORM }),
      I('grammar_correction', CORR('Mi bi išli u kino.'), 'Mi bismo išli u kino.|Išli bismo u kino.'),
      I('grammar_correction', CORR('Bih volio doći.'), 'Volio bih doći.|Ja bih volio doći.|Voljela bih doći.'),
      K('word_categorization', [['ja // ich // ben', ['radio bih', 'radila bih']], ['mi // wir // biz', ['radili bismo', 'radile bismo']], ['vi // ihr/Sie // siz', ['radili biste', 'radile biste']]]),
    ],
  },
  3: {
    i: 'If I had time …: kad bih imao, da imam. // Wenn ich Zeit hätte …: kad bih imao, da imam. // Vaktim olsa …: kad bih imao, da imam.',
    v: [
      v('kad bih', 'phrase', 'if I (were to) // wenn ich (würde) // -sem (şart)'),
      v('da sam na tvom mjestu', 'phrase', 'if I were you // an deiner Stelle // senin yerinde olsam'),
      n('slobodan dan', 'm', 'slobodni dani', 'day off // der freie Tag // izin günü'),
    ],
    s: [
      s('Kad bih imao više vremena, učio bih gitaru.', 'If I had more time, I’d learn the guitar. // Wenn ich mehr Zeit hätte, würde ich Gitarre lernen. // Daha çok vaktim olsa gitar öğrenirdim.', 'Kad bih', { alt: ['Kad bih imala više vremena, učila bih gitaru.'] }),
      s('Da imam slobodan dan, išla bih na Bjelašnicu.', 'If I had a day off, I’d go to Bjelašnica. // Wenn ich einen freien Tag hätte, würde ich auf die Bjelašnica fahren. // Bir izin günüm olsa Bjelašnica’ya giderdim.', 'Da imam', { alt: ['Da imam slobodan dan, išao bih na Bjelašnicu.'] }),
      s('Da sam na tvom mjestu, ne bih prihvatio taj posao.', 'If I were you, I wouldn’t accept that job. // An deiner Stelle würde ich den Job nicht annehmen. // Senin yerinde olsam o işi kabul etmezdim.', 'Da sam na tvom mjestu', { alt: ['Da sam na tvom mjestu, ne bih prihvatila taj posao.'] }),
      s('Kad bismo živjeli bliže, viđali bismo se češće.', 'If we lived closer, we’d see each other more often. // Wenn wir näher wohnten, würden wir uns öfter sehen. // Daha yakın otursak daha sık görüşürdük.', 'Kad bismo'),
    ],
    g: gn('bs-g-conditional-clauses-kad-bi', 'Unreal present conditions: kad bih + conditional, … conditional (Kad bih imao vremena, učio bih) or da + present, … conditional (Da imam vremena, učio bih). Real conditions keep ako + present/future: Ako imam vremena, doći ću. // Irreale Bedingung: kad bih + Konditional oder da + Präsens; Folge im Konditional. Reale Bedingung: ako + Präsens/Futur. // Gerçek dışı şart: kad bih + şart kipi ya da da + şimdiki zaman; sonuç şart kipinde. Gerçek şart: ako + şimdiki/gelecek zaman.',
      [['Da znam odgovor, rekla bih ti.', 'If I knew the answer, I’d tell you. // Wenn ich die Antwort wüsste, würde ich sie dir sagen. // Cevabı bilsem sana söylerdim.']]),
    xa: 'o3 t2',
    x: [
      C('correct_sentence_selection', WHICH, ['Kad bih imala auto, vozila bih se na posao.', 'Kad imam auto, vozila bih se na posao.', 'Kad bih imala auto, vozim se na posao.'], 0),
      Z('fill_blank', 'Da ___ (ja, znati) njen broj, nazvao bih je.', ['znam :: znam,znao bih,znati'], 'If I knew her number, I’d call her. // Wenn ich ihre Nummer wüsste, würde ich sie anrufen. // Numarasını bilsem onu arardım.'),
      I('sentence_transformation', 'Make it unreal (kad bih): “Ako dobijem posao, preselit ću se.” → // Irreal machen (kad bih): // Gerçek dışı yapın (kad bih):', 'Kad bih dobio posao, preselio bih se.|Kad bih dobila posao, preselila bih se.|Preselio bih se kad bih dobio posao.|Preselila bih se kad bih dobila posao.'),
      C('tense_selection', 'Real or unreal? “___ sutra pada kiša, ostat ćemo kod kuće.” // Real oder irreal? // Gerçek mi, değil mi?', ['Ako', 'Kad bi', 'Da bih'], 0, { x: 'A real possibility with the future → ako. // Reale Möglichkeit mit Futur → ako. // Gelecekte gerçek olasılık → ako.' }),
    ],
  },
  4: {
    i: 'Emir and Lejla play a game: “What would you do if …?” // Emir und Lejla spielen „Was würdest du tun, wenn …?“ // Emir ve Lejla “Ne yapardın, eğer …?” oyununu oynuyor.',
    v: [
      v('zamisli', 'phrase', 'imagine // stell dir vor // düşünsene|hayal et', { ex: ['Zamisli da možeš letjeti.', 'Imagine you could fly. // Stell dir vor, du könntest fliegen. // Uçabildiğini hayal et.'] }),
      vb('odlučiti se', 'odlučim se,odluče se,odlučio se', 'to make up one’s mind // sich entscheiden // karar vermek'),
      v('svejedno', 'adverb', 'all the same|it doesn’t matter // egal|trotzdem // fark etmez|yine de'),
    ],
    d: dl('What would you do? // Was würdest du tun? // Ne yapardın?', 'Emir and Lejla are waiting for a delayed bus in Mostar. // Emir und Lejla warten in Mostar auf einen verspäteten Bus. // Emir ve Lejla Mostar’da geciken bir otobüsü bekliyor.', [
      ['Lejla', 'Dosadno mi je. Hajde da igramo igru: šta bi uradio kad bi sutra dobio milion maraka?', 'I’m bored. Let’s play a game: what would you do if you won a million marks tomorrow? // Mir ist langweilig. Lass uns ein Spiel spielen: Was würdest du tun, wenn du morgen eine Million Mark gewinnen würdest? // Canım sıkıldı. Hadi bir oyun oynayalım: yarın bir milyon mark kazansan ne yapardın?'],
      ['Emir', 'Hm, prvo bih otplatio kredit za stan. Onda bih kupio kuću na selu, kod Konjica.', 'Hmm, first I’d pay off the flat loan. Then I’d buy a house in the countryside, near Konjic. // Hm, zuerst würde ich den Wohnungskredit abbezahlen. Dann würde ich ein Haus auf dem Land kaufen, bei Konjic. // Hmm, önce ev kredisini öderdim. Sonra Konjic yakınlarında köyde bir ev alırdım.'],
      ['Lejla', 'Samo to? Ne bi putovao?', 'Just that? You wouldn’t travel? // Nur das? Du würdest nicht reisen? // Bu kadar mı? Seyahat etmez miydin?'],
      ['Emir', 'Bih, naravno. Išao bih u Japan, to mi je san snova. A ti?', 'I would, of course. I’d go to Japan, that’s my dream of dreams. And you? // Doch, natürlich. Ich würde nach Japan fahren, das ist mein Traum aller Träume. Und du? // Ederdim tabii. Japonya’ya giderdim, hayallerimin hayali. Ya sen?'],
      ['Lejla', 'Ja bih pola novca dala za dječiju bolnicu. A s drugom polovinom bih otvorila malu galeriju u Starom gradu.', 'I’d give half the money to the children’s hospital. And with the other half I’d open a small gallery in the Old Town. // Ich würde die Hälfte des Geldes dem Kinderkrankenhaus geben. Mit der anderen Hälfte würde ich eine kleine Galerie in der Altstadt eröffnen. // Paranın yarısını çocuk hastanesine verirdim. Diğer yarısıyla da Eski Şehir’de küçük bir galeri açardım.'],
      ['Emir', 'Ti si bolja osoba od mene! Dobro, moje pitanje: kad bi mogla živjeti u bilo kojem vremenu, koje bi izabrala?', 'You’re a better person than me! OK, my question: if you could live in any time, which would you choose? // Du bist ein besserer Mensch als ich! Gut, meine Frage: Wenn du in jeder beliebigen Zeit leben könntest, welche würdest du wählen? // Sen benden daha iyi bir insansın! Peki, benim sorum: herhangi bir zamanda yaşayabilsen hangisini seçerdin?'],
      ['Lejla', 'Teško pitanje… Svejedno, ostala bih ovdje i sada. Ali bez autobusa koji kasni!', 'Hard question… All the same, I’d stay here and now. But without a bus that’s late! // Schwierige Frage … Trotzdem würde ich hier und jetzt bleiben. Aber ohne einen Bus, der Verspätung hat! // Zor soru… Yine de burada ve şimdi kalırdım. Ama geciken bir otobüs olmadan!'],
    ]),
    x: [
      C('dialogue_comprehension', 'What would Emir do first? // Was würde Emir zuerst tun? // Emir ilk önce ne yapardı?', ['pay off his flat loan // den Wohnungskredit abbezahlen // ev kredisini ödemek', 'travel to Japan // nach Japan reisen // Japonya’ya gitmek', 'open a gallery // eine Galerie eröffnen // galeri açmak'], 0),
      C('dialogue_comprehension', 'What would Lejla do with half of the money? // Was würde Lejla mit der Hälfte des Geldes machen? // Lejla paranın yarısıyla ne yapardı?', ['give it to a children’s hospital // einem Kinderkrankenhaus geben // çocuk hastanesine vermek', 'buy a house // ein Haus kaufen // ev almak', 'save it // sparen // biriktirmek'], 0),
      C('true_false', 'Lejla would like to live in another time. // Lejla würde gern in einer anderen Zeit leben. // Lejla başka bir zamanda yaşamak isterdi.', TF, 1),
      R('roleplay', 'Play the game with Haris. Answer his questions with the conditional and ask one back. // Spiel das Spiel mit Haris. Antworte im Konditional und stell eine Gegenfrage. // Oyunu Haris’le oynayın. Şart kipiyle cevap verin ve bir soru sorun.', [
        ['Haris', 'Šta bi uradio/uradila kad ne bi morao/morala raditi?', 'What would you do if you didn’t have to work? // Was würdest du tun, wenn du nicht arbeiten müsstest? // Çalışmak zorunda olmasan ne yapardın?'],
        ['Ti', '…', true],
        ['Haris', 'Zanimljivo! A gdje bi živio/živjela?', 'Interesting! And where would you live? // Interessant! Und wo würdest du leben? // İlginç! Peki nerede yaşardın?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  5: {
    i: 'Read a letter to an advice column and Selma’s answer. // Lies einen Leserbrief an eine Ratgeberkolumne und Selmas Antwort. // Bir tavsiye köşesine gelen mektubu ve Selma’nın cevabını okuyun.',
    v: [
      n('savjetnica', 'f', 'savjetnice', 'advisor (female)|agony aunt // die Ratgeberin // danışman (kadın)'),
      vb('dvoumiti se', 'dvoumim se,dvoume se,dvoumio se', 'to hesitate|to be undecided // schwanken|unschlüssig sein // tereddüt etmek|kararsız kalmak'),
      vb('riskirati', 'riskiram,riskiraju,riskirao', 'to risk // riskieren // risk almak', { n: 'Also riskovati. // Auch riskovati. // riskovati da denir.' }),
      n('sigurnost', 'f', null, 'security|safety // die Sicherheit // güvenlik|güvence'),
      n('rizik', 'm', 'rizici', 'risk // das Risiko // risk'),
      v('dati otkaz', 'phrase', 'to quit one’s job // kündigen // istifa etmek'),
    ],
    rd: rd('Ask Selma // Fragen Sie Selma // Selma’ya Sorun', 'article',
      'Draga Selma,\n\nimam 32 godine i radim u banci. Plata je dobra, posao je siguran, ali nisam sretna. Moja najveća želja je da otvorim malu pekaru, kao što je imao moj djed. Muž kaže da bi to bio prevelik rizik jer imamo dijete. Ja se dvoumim već dvije godine. Šta biste vi uradili na mom mjestu?\n\nAida iz Zenice\n\nDraga Aida,\n\nrazumijem vas. Sigurnost je važna, ali je važna i sreća. Na vašem mjestu ne bih odmah dala otkaz. Prvo bih napravila plan: koliko novca vam treba, gdje bi pekara mogla biti, ko bi vam pomogao. Možda biste mogli početi vikendom, na pijaci ili preko interneta. Tako biste vidjeli da li ljudi vole vaš hljeb, a ne biste riskirali sve odjednom. I razgovarajte s mužem još jednom – s planom na papiru razgovor bi bio lakši.\n\nSretno!\nSelma\n\n(Pisma su izmišljena.)',
      'Dear Selma,\n\nI’m 32 and I work at a bank. The salary is good, the job is secure, but I’m not happy. My greatest wish is to open a small bakery, like the one my grandfather had. My husband says it would be too big a risk because we have a child. I’ve been hesitating for two years. What would you do in my place?\n\nAida from Zenica\n\nDear Aida,\n\nI understand you. Security is important, but so is happiness. In your place I wouldn’t hand in my notice right away. First I’d make a plan: how much money you need, where the bakery could be, who would help you. Maybe you could start at weekends, at the market or online. That way you’d see whether people like your bread, and you wouldn’t risk everything at once. And talk to your husband once more – with a plan on paper the conversation would be easier.\n\nGood luck!\nSelma\n\n(The letters are fictional.) // Liebe Selma,\n\nich bin 32 und arbeite in einer Bank. Das Gehalt ist gut, die Stelle sicher, aber ich bin nicht glücklich. Mein größter Wunsch ist es, eine kleine Bäckerei zu eröffnen, wie sie mein Großvater hatte. Mein Mann sagt, das wäre ein zu großes Risiko, weil wir ein Kind haben. Ich schwanke schon seit zwei Jahren. Was würden Sie an meiner Stelle tun?\n\nAida aus Zenica\n\nLiebe Aida,\n\nich verstehe Sie. Sicherheit ist wichtig, aber Glück auch. An Ihrer Stelle würde ich nicht sofort kündigen. Zuerst würde ich einen Plan machen: wie viel Geld Sie brauchen, wo die Bäckerei sein könnte, wer Ihnen helfen würde. Vielleicht könnten Sie am Wochenende anfangen, auf dem Markt oder online. So würden Sie sehen, ob die Leute Ihr Brot mögen, und Sie würden nicht alles auf einmal riskieren. Und sprechen Sie noch einmal mit Ihrem Mann – mit einem Plan auf Papier wäre das Gespräch leichter.\n\nViel Glück!\nSelma\n\n(Die Briefe sind erfunden.) // Sevgili Selma,\n\n32 yaşındayım ve bir bankada çalışıyorum. Maaş iyi, iş güvenceli ama mutlu değilim. En büyük dileğim, dedemin olduğu gibi küçük bir fırın açmak. Kocam, bir çocuğumuz olduğu için bunun çok büyük bir risk olacağını söylüyor. İki yıldır kararsızım. Benim yerimde olsanız ne yapardınız?\n\nZenica’dan Aida\n\nSevgili Aida,\n\nsizi anlıyorum. Güvence önemli ama mutluluk da önemli. Sizin yerinizde olsam hemen istifa etmezdim. Önce bir plan yapardım: ne kadar paraya ihtiyacınız var, fırın nerede olabilir, size kim yardım eder. Belki hafta sonları pazarda ya da internet üzerinden başlayabilirsiniz. Böylece insanların ekmeğinizi sevip sevmediğini görür, her şeyi birden riske atmamış olursunuz. Kocanızla bir kez daha konuşun – kâğıt üzerinde bir planla konuşma daha kolay olur.\n\nBol şans!\nSelma\n\n(Mektuplar kurgusaldır.)',
      [
        q('main_idea', 'What is Aida’s problem? // Was ist Aidas Problem? // Aida’nın sorunu ne?', ['She wants to change her job but is afraid of the risk. // Sie möchte den Beruf wechseln, hat aber Angst vor dem Risiko. // İşini değiştirmek istiyor ama riskten korkuyor.', 'She lost her job at the bank. // Sie hat ihre Stelle bei der Bank verloren. // Bankadaki işini kaybetti.', 'Her grandfather is ill. // Ihr Großvater ist krank. // Dedesi hasta.'], 0),
        q('mc_comprehension', 'What does Selma advise first? // Was rät Selma zuerst? // Selma önce ne öneriyor?', ['to make a plan // einen Plan zu machen // bir plan yapmak', 'to quit immediately // sofort zu kündigen // hemen istifa etmek', 'to forget the idea // die Idee zu vergessen // fikri unutmak'], 0),
        q('true_false', 'Selma suggests starting at weekends. // Selma schlägt vor, am Wochenende anzufangen. // Selma hafta sonları başlamayı öneriyor.', TF, 0),
        q('contextual_vocabulary', '“dati otkaz” in this text means … // „dati otkaz“ bedeutet hier … // Bu metinde “dati otkaz” … demek.', ['to resign // kündigen // istifa etmek', 'to give a present // ein Geschenk geben // hediye vermek', 'to get a loan // einen Kredit bekommen // kredi almak'], 0),
      ],
      [['plata', 'salary // das Gehalt // maaş'], ['rizik', 'risk // das Risiko // risk'], ['dati otkaz', 'to quit one’s job // kündigen // istifa etmek'], ['odjednom', 'all at once // auf einmal // birden'], ['na papiru', 'on paper // auf Papier // kâğıt üzerinde']]),
    x: [
      C('appropriate_response', RESP('Ne znam da li da prihvatim posao u Njemačkoj.'), ['Na tvom mjestu bih prvo razgovarao s porodicom.', 'Da, bio sam u Njemačkoj.', 'Ne bih znao njemački.'], 0),
    ],
  },
  6: {
    i: 'Listen to people in Tuzla saying what they would do with a lottery win. // Hör, was Leute in Tuzla mit einem Lottogewinn machen würden. // Tuzla’da insanların piyangodan para çıksa ne yapacaklarını dinleyin.',
    v: [
      n('loto', 'm', null, 'lottery|lotto // das Lotto // loto|piyango'),
      v('dobiti na lotu', 'phrase', 'to win the lottery // im Lotto gewinnen // lotoda kazanmak'),
      vb('pokloniti', 'poklonim,poklone,poklonio', 'to give (as a gift)|to donate // schenken // hediye etmek|bağışlamak', { id: 'pokloniti-b1' }),
      vb('uložiti', 'uložim,ulože,uložio', 'to invest // investieren|anlegen // yatırım yapmak'),
    ],
    s: [
      s('Da dobijem na lotu, uložio bih novac u stanove.', 'If I won the lottery, I’d invest the money in flats. // Wenn ich im Lotto gewinnen würde, würde ich das Geld in Wohnungen anlegen. // Lotoda kazansam parayı dairelere yatırırdım.', 'uložio', { alt: ['Da dobijem na lotu, uložila bih novac u stanove.'] }),
    ],
    xa: 'd0',
    x: [
      M('listen_match', [['Mirela', 'travel with her mother // mit der Mutter reisen // annesiyle seyahat'], ['Dino', 'invest in a business // in ein Geschäft investieren // bir işe yatırım'], ['gospođa Fata', 'give it to her grandchildren // den Enkeln schenken // torunlarına vermek']], { i: LISTEN, a: 'Mirela: Da dobijem na lotu, prvo bih s mamom otputovala u Egipat. Ona to sanja cijeli život.\nDino: Ja bih uložio novac u svoj mali biznis, možda servis za bicikle.\nGospođa Fata: Ja? Ja sam stara, šta će meni novac. Sve bih poklonila unucima.' }),
      C('listen_select', 'Why would Mirela go to Egypt? // Warum würde Mirela nach Ägypten fahren? // Mirela neden Mısır’a giderdi?', ['Her mother has always dreamed of it. // Ihre Mutter träumt ihr ganzes Leben davon. // Annesi bunu hep hayal etmiş.', 'She works there. // Sie arbeitet dort. // Orada çalışıyor.', 'It is cheap. // Es ist billig. // Ucuz.'], 0, { i: LISTEN, a: 'Da dobijem na lotu, prvo bih s mamom otputovala u Egipat. Ona to sanja cijeli život.' }),
      Z('listen_complete', 'Ja bih ___ novac u svoj mali ___.', ['uložio', 'biznis'], 'I’d invest the money in my own small business. // Ich würde das Geld in mein eigenes kleines Geschäft stecken. // Parayı kendi küçük işime yatırırdım.', { i: LISTEN, a: 'Ja bih uložio novac u svoj mali biznis.' }),
      P('answer_spoken_question', { q: 'A šta bi ti uradio/uradila da dobiješ na lotu?', m: 'Da dobijem na lotu, kupila bih stan i pola novca bih poklonila porodici.' }),
    ],
  },
  7: {
    i: 'Polite requests with the conditional: Biste li mogli …? Da li bi bilo moguće …? // Höfliche Bitten: Biste li mogli …? Da li bi bilo moguće …? // Kibar ricalar: Biste li mogli …? Da li bi bilo moguće …?',
    r: 'zamoliti',
    v: [
      v('biste li mogli', 'phrase', 'could you (polite) // könnten Sie // … -bilir misiniz (kibar)'),
      v('da li bi bilo moguće', 'phrase', 'would it be possible // wäre es möglich // mümkün olur mu'),
      v('bio bih vam zahvalan', 'phrase', 'I would be grateful (m.) // ich wäre Ihnen dankbar (m.) // size minnettar olurum (erkek)', { n: 'Female: bila bih vam zahvalna. // Weiblich: bila bih vam zahvalna. // Kadın: bila bih vam zahvalna.', reg: 'formal' }),
    ],
    s: [
      s('Biste li mogli malo utišati muziku?', 'Could you turn the music down a little? // Könnten Sie die Musik etwas leiser machen? // Müziğin sesini biraz kısabilir misiniz?', 'Biste li mogli', { reg: 'formal' }),
      s('Da li bi bilo moguće dobiti sobu s pogledom na rijeku?', 'Would it be possible to get a room with a view of the river? // Wäre es möglich, ein Zimmer mit Blick auf den Fluss zu bekommen? // Nehir manzaralı bir oda almak mümkün olur mu?', 'Da li bi bilo moguće'),
      s('Bila bih vam zahvalna kad biste mi poslali račun.', 'I’d be grateful if you sent me the invoice. // Ich wäre Ihnen dankbar, wenn Sie mir die Rechnung schicken würden. // Faturayı gönderirseniz minnettar olurum.', 'zahvalna', { alt: ['Bio bih vam zahvalan kad biste mi poslali račun.'], reg: 'formal' }),
    ],
    g: gn('bs-g-conditional-polite', 'The conditional softens requests: Možete li …? → Biste li mogli …? Hoćete li …? → Biste li htjeli …? Bio/Bila bih vam zahvalan/zahvalna kad biste … is very polite (letters, emails). // Der Konditional macht Bitten höflicher: Biste li mogli …? Biste li htjeli …? Bio/Bila bih vam zahvalan/zahvalna kad biste … (sehr höflich). // Şart kipi ricaları yumuşatır: Biste li mogli …? Biste li htjeli …? Bio/Bila bih vam zahvalan/zahvalna kad biste … (çok kibar).',
      [['Biste li mi mogli pomoći s koferom?', 'Could you help me with my suitcase? // Könnten Sie mir mit dem Koffer helfen? // Bavulumla bana yardım edebilir misiniz?']]),
    xa: 'r0 t1',
    x: [
      I('sentence_transformation', 'Make it more polite: “Možete li zatvoriti prozor?” → // Höflicher machen: // Daha kibar yapın:', 'Biste li mogli zatvoriti prozor?|Da li biste mogli zatvoriti prozor?|Biste li mogli da zatvorite prozor?'),
      C('scenario_decision', 'You want your neighbour to move his car from your parking space. What do you say? // Dein Nachbar soll sein Auto von deinem Parkplatz wegfahren. // Komşunuzun arabasını park yerinizden çekmesini istiyorsunuz.', ['Izvinite, biste li mogli pomjeriti auto? To je moje mjesto.', 'Pomjeri auto!', 'Auto je tvoj problem.'], 0),
      K('word_categorization', [['very polite // sehr höflich // çok kibar', ['Biste li mogli …?', 'Bio bih vam zahvalan …', 'Da li bi bilo moguće …?']], ['direct // direkt // doğrudan', ['Daj mi …', 'Hoću …', 'Zatvori prozor!']]]),
    ],
  },
  8: {
    i: 'Give advice in writing: Na tvom mjestu bih … Trebao bi … Bilo bi dobro da … // Schriftlich Rat geben // Yazılı tavsiye vermek',
    v: [
      v('na tvom mjestu', 'phrase', 'in your place|if I were you // an deiner Stelle // senin yerinde'),
      v('bilo bi dobro da', 'phrase', 'it would be good to/if // es wäre gut, wenn // … iyi olurdu'),
      vb('savjetovati', 'savjetujem,savjetuju,savjetovao', 'to advise // raten|beraten // tavsiye etmek'),
    ],
    s: [
      s('Na tvom mjestu bih prvo razgovarao sa šefom.', 'If I were you, I’d talk to the boss first. // An deiner Stelle würde ich zuerst mit dem Chef sprechen. // Senin yerinde olsam önce şefle konuşurdum.', 'Na tvom mjestu', { alt: ['Na tvom mjestu bih prvo razgovarala sa šefom.'] }),
      s('Bilo bi dobro da više spavaš.', 'It would be good if you slept more. // Es wäre gut, wenn du mehr schlafen würdest. // Daha çok uyusan iyi olur.', 'Bilo bi dobro'),
    ],
    xa: 'o1',
    x: [
      W('informal_email', 'Your friend Tarik writes: “I’ve been offered a job in Vienna, but my girlfriend wants to stay in Sarajevo.” Answer him (80–110 words): show understanding, give at least three pieces of advice with the conditional (Na tvom mjestu bih …, Bilo bi dobro da …, Mogao bi …). // Tarik schreibt: „Ich habe ein Jobangebot in Wien, aber meine Freundin will in Sarajevo bleiben.“ Antworte (80–110 Wörter): Verständnis zeigen, mindestens drei Ratschläge im Konditional. // Tarik yazıyor: “Viyana’da bir iş teklifi aldım ama kız arkadaşım Saraybosna’da kalmak istiyor.” Cevap verin (80–110 kelime): anlayış gösterin, şart kipiyle en az üç tavsiye verin.', 80, 110,
        'Dragi Tariče,\nrazumijem te, to nije laka odluka. Na tvom mjestu ne bih ništa odlučio na brzinu. Prvo bih s Amilom iskreno razgovarao: šta ona želi, a šta ti? Bilo bi dobro da zajedno odete u Beč na vikend, pa da vidi grad. Mogao bi i pitati firmu da li bi mogao raditi djelimično od kuće. Ako ništa od toga ne pomogne, ja bih izabrao ljubav, ali to je samo moje mišljenje.\nJavi se kad odlučiš!\nPozdrav,\nTom',
        ck('greet', 'Three pieces of advice with the conditional. // Drei Ratschläge im Konditional. // Şart kipiyle üç tavsiye.', 'I showed understanding. // Ich habe Verständnis gezeigt. // Anlayış gösterdim.', 'len'), { rubric: ['task', 'grammar', 'vocabulary', 'coherence'] }),
      I('complete_sentence', 'Complete with advice: “Stalno sam umorna.” – “Na tvom mjestu bih …” // Ergänze mit einem Rat. // Bir tavsiyeyle tamamlayın.', 'Na tvom mjestu bih više spavao.|Na tvom mjestu bih više spavala.|Na tvom mjestu bih ranije išao na spavanje.|Na tvom mjestu bih ranije išla na spavanje.|Na tvom mjestu bih otišao kod doktora.|Na tvom mjestu bih otišla kod doktora.|Na tvom mjestu bih manje radila.|Na tvom mjestu bih manje radio.'),
    ],
  },
  9: {
    i: 'Talk about your ideal life: where, with whom, what you would do. // Sprich über dein ideales Leben. // İdeal hayatınızdan söz edin.',
    v: [
      v('idealan', 'adjective', 'ideal // ideal // ideal', { f: { f: 'idealna', n: 'idealno' } }),
      v('bez stresa', 'phrase', 'stress-free|without stress // stressfrei // stressiz'),
      v('u miru', 'phrase', 'in peace // in Ruhe // huzur içinde'),
    ],
    s: [
      s('Moj idealan dan počeo bi kahvom na balkonu.', 'My ideal day would start with coffee on the balcony. // Mein idealer Tag würde mit einem Kaffee auf dem Balkon beginnen. // İdeal günüm balkonda bir kahveyle başlardı.', 'idealan', { alt: ['Moj idealan dan počeo bi kafom na balkonu.'] }),
      s('Živjela bih u miru, bez stresa i bez budilnika.', 'I’d live in peace, without stress and without an alarm clock. // Ich würde in Ruhe leben, ohne Stress und ohne Wecker. // Huzur içinde, stressiz ve çalar saatsiz yaşardım.', 'u miru', { alt: ['Živio bih u miru, bez stresa i bez budilnika.'] }),
    ],
    xa: 'r0 r1',
    x: [
      P('presentation', { q: 'Moj idealan život: gdje bih živio/živjela, s kim, čime bih se bavio/bavila, kako bi izgledao moj dan.', m: 'U idealnom životu živjela bih u kući blizu mora, možda u Neumu ili na nekom ostrvu. Živjela bih s porodicom i dva psa. Radila bih samo četiri dana sedmično, kao prevoditeljica. Ujutro bih plivala, a navečer bih kuhala za prijatelje. Ne bih imala auto, nego bicikl. Ukratko, živjela bih polako i u miru.' }, { i: 'Speak for about one minute; use at least five conditional forms. // Sprich etwa eine Minute; mindestens fünf Konditionalformen. // Yaklaşık bir dakika konuşun; en az beş şart kipi biçimi kullanın.' }),
      R('guided_conversation', 'Lejla asks about your ideal life. Answer with the conditional. // Lejla fragt nach deinem idealen Leben. Antworte im Konditional. // Lejla ideal hayatınızı soruyor. Şart kipiyle cevap verin.', [
        ['Lejla', 'Gdje bi najradije živio/živjela?', 'Where would you most like to live? // Wo würdest du am liebsten leben? // En çok nerede yaşamak isterdin?'],
        ['Ti', 'Najradije bih živio/živjela …', { o: ['Najradije bih živjela na selu, blizu rijeke.', 'Najradije živim na selu.', 'Najradije ću živjeti na selu.'], c: 0 }],
        ['Lejla', 'A čime bi se bavio/bavila?', 'And what would you do for a living? // Und womit würdest du dich beschäftigen? // Peki ne iş yapardın?'],
        ['Ti', '…', { o: ['Bavila bih se fotografijom.', 'Bavim se bih fotografijom.', 'Bih se bavila fotografijom.'], c: 0 }],
      ]),
    ],
  },
  10: {
    i: 'Review: wishes, the conditional, unreal conditions, polite requests. // Wiederholung: Wünsche, Konditional, irreale Bedingungen, höfliche Bitten. // Tekrar: dilekler, şart kipi, gerçek dışı şartlar, kibar ricalar.',
    r: '*', xm: 6,
    s: [
      s('Kad bih mogao birati, radio bih samo četiri dana sedmično.', 'If I could choose, I’d work only four days a week. // Wenn ich wählen könnte, würde ich nur vier Tage pro Woche arbeiten. // Seçebilsem haftada sadece dört gün çalışırdım.', 'Kad bih mogao', { alt: ['Kad bih mogla birati, radila bih samo četiri dana sedmično.'] }),
    ],
    xa: 'o0 d0',
    x: [
      C('correct_sentence_selection', WHICH, ['Da imam psa, šetala bih više.', 'Da bih imala psa, šetam više.', 'Ako bih imam psa, šetala bih.'], 0),
      Z('multiple_blanks', 'Kad ___ (mi) imali vremena, ___ (mi, ići) u planine.', ['bismo', 'išli bismo|išle bismo'], 'If we had time, we would go to the mountains. // Wenn wir Zeit hätten, würden wir in die Berge fahren. // Vaktimiz olsa dağlara giderdik.'),
      C('appropriate_response', RESP('Biste li mi mogli reći gdje je pošta?'), ['Naravno, odmah iza ugla.', 'Bih, hvala.', 'Ne bih išao.'], 0),
      C('listen_select', 'What would Selma change? // Was würde Selma ändern? // Selma neyi değiştirirdi?', ['her job // ihren Job // işini', 'her flat // ihre Wohnung // evini', 'nothing // nichts // hiçbir şeyi'], 0, { i: LISTEN, a: 'Kad bih mogla promijeniti jednu stvar u životu, promijenila bih posao. Stan volim, grad volim, ali u kancelariji nisam sretna.' }),
      R('interactive_conversation', 'Discuss with Emir what you would do with a free year. // Besprich mit Emir, was du mit einem freien Jahr machen würdest. // Emir’le bir yıllık izinle ne yapacağınızı konuşun.', [
        ['Emir', 'Zamisli da imaš godinu dana slobodno i dovoljno novca. Šta bi radio/radila?', 'Imagine you had a year off and enough money. What would you do? // Stell dir vor, du hättest ein Jahr frei und genug Geld. Was würdest du machen? // Bir yıl izinli olduğunu ve yeterince paran olduğunu düşün. Ne yapardın?'],
        ['Ti', '…', true],
        ['Emir', 'A ne bi ti bilo dosadno?', 'And wouldn’t you get bored? // Und wäre dir nicht langweilig? // Sıkılmaz mıydın?'],
        ['Ti', '…', true],
        ['Emir', 'Ja bih, mislim, učio japanski. Da li bi ti išao/išla sa mnom u Japan?', 'I think I’d learn Japanese. Would you come with me to Japan? // Ich würde, glaube ich, Japanisch lernen. Würdest du mit mir nach Japan kommen? // Sanırım Japonca öğrenirdim. Benimle Japonya’ya gelir miydin?'],
        ['Ti', '…', true],
      ]),
    ],
  },
};
