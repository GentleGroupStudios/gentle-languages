const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  1: {
    i: 'Important types of insurance. // Önemli sigorta türleri. // Važne vrste osiguranja.',
    v: [
      n('Versicherung', 'f', 'die Versicherungen', 'insurance|insurance company // sigorta|sigorta şirketi // osiguranje|osiguravajuća kuća'),
      n('Krankenversicherung', 'f', 'die Krankenversicherungen', 'health insurance // sağlık sigortası // zdravstveno osiguranje', { n: 'Compulsory in Germany, Austria and Switzerland. // Almanya, Avusturya ve İsviçre\'de zorunludur. // Obavezno u Njemačkoj, Austriji i Švicarskoj.' }),
      n('Haftpflichtversicherung', 'f', 'die Haftpflichtversicherungen', 'personal liability insurance // sorumluluk sigortası // osiguranje od odgovornosti'),
      n('Hausratversicherung', 'f', 'die Hausratversicherungen', 'home contents insurance // ev eşyası sigortası // osiguranje pokućstva'),
      n('Kfz-Versicherung', 'f', 'die Kfz-Versicherungen', 'car insurance // araç sigortası // osiguranje vozila'),
      n('Rechtsschutzversicherung', 'f', 'die Rechtsschutzversicherungen', 'legal expenses insurance // hukuki koruma sigortası // osiguranje pravne zaštite'),
      n('Beitrag', 'm', 'die Beiträge', 'contribution|premium // prim|aidat // premija|doprinos', { id: 'beitrag-premium', n: 'Also: article (in a newspaper/forum). // Ayrıca: yazı (gazete/forum). // Također: prilog (u novinama/forumu).' }),
      n('Versicherungsnehmer', 'm', 'die Versicherungsnehmer', 'policyholder // sigortalı (poliçe sahibi) // osiguranik|ugovarač osiguranja'),
      n('Schadensfall', 'm', 'die Schadensfälle', 'case of damage|claim // hasar durumu // slučaj štete'),
      w('versichert', 'adjective', 'insured // sigortalı // osiguran'),
      vb('abschließen', 'schließt ab|schloss ab|hat abgeschlossen', 'to take out (insurance)|to conclude (a contract) // (sigorta/sözleşme) yapmak // sklopiti (osiguranje/ugovor)', { id: 'abschliessen-contract' }),
    ],
    r: 'schaden vertrag',
    s: [
      s('Eine Haftpflichtversicherung ist in Deutschland sehr wichtig.', 'Personal liability insurance is very important in Germany. // Almanya\'da sorumluluk sigortası çok önemlidir. // Osiguranje od odgovornosti je u Njemačkoj vrlo važno.', 'Haftpflichtversicherung'),
      s('Ich habe letztes Jahr eine Hausratversicherung abgeschlossen.', 'Last year I took out home contents insurance. // Geçen yıl ev eşyası sigortası yaptırdım. // Prošle godine sam sklopio osiguranje pokućstva.', 'abgeschlossen'),
      s('Der monatliche Beitrag beträgt 6,50 Euro.', 'The monthly premium is 6.50 euros. // Aylık prim 6,50 euro. // Mjesečna premija iznosi 6,50 eura.', 'Beitrag'),
      s('Sind Sie gegen Wasserschäden versichert?', 'Are you insured against water damage? // Su hasarına karşı sigortalı mısınız? // Jeste li osigurani od štete od vode?', 'versichert'),
    ],
    x: [
      M('word_matching', [['Krankenversicherung', 'Arztbesuch, Krankenhaus'], ['Haftpflichtversicherung', 'Sie machen etwas bei anderen kaputt'], ['Hausratversicherung', 'Einbruch, Feuer in der Wohnung'], ['Kfz-Versicherung', 'Unfall mit dem Auto']]),
      C('vocabulary_in_context', 'Ihr Kind wirft beim Freund eine teure Vase um. Welche Versicherung zahlt?', ['die Haftpflichtversicherung', 'die Kfz-Versicherung', 'die Krankenversicherung'], 0),
      K('word_categorization', [['Pflicht', ['Krankenversicherung', 'Kfz-Haftpflicht (für Autobesitzer)']], ['freiwillig', ['Hausratversicherung', 'Rechtsschutzversicherung', 'Reiseversicherung']]]),
      I('vocabulary_recall', 'German for "to take out insurance": eine Versicherung … // "Sigorta yaptırmak" Almancada: eine Versicherung … // "Sklopiti osiguranje" na njemačkom: eine Versicherung …', ['abschließen']),
    ],
  },
  2: {
    i: 'An explanatory text about liability insurance. // Sorumluluk sigortası hakkında açıklayıcı bir metin. // Objašnjavajući tekst o osiguranju od odgovornosti.',
    r: 'haftpflichtversicherung schadensfall beitrag versicherungsnehmer',
    rd: rd('Was ist eine Haftpflichtversicherung?', 'article', `
In Deutschland gilt: Wer einem anderen einen Schaden verursacht, muss dafür bezahlen – und zwar in unbegrenzter Höhe. Das steht im Bürgerlichen Gesetzbuch. Ein kleiner Moment der Unaufmerksamkeit kann deshalb sehr teuer werden.

Ein Beispiel: Sie fahren mit dem Fahrrad und übersehen einen Fußgänger. Er stürzt, bricht sich das Bein und kann monatelang nicht arbeiten. Dann müssen Sie nicht nur die Behandlung bezahlen, sondern unter Umständen auch seinen Verdienstausfall. Schnell kommen Kosten von mehreren Hunderttausend Euro zusammen.

Hier hilft die private Haftpflichtversicherung. Sie zahlt, wenn Sie anderen Personen aus Versehen einen Schaden zufügen. Sie ist nicht gesetzlich vorgeschrieben, aber Verbraucherschützer empfehlen sie dringend. Mit einem Beitrag von etwa 50 bis 100 Euro im Jahr ist sie relativ günstig. Oft sind auch Ehepartner und Kinder mitversichert.

Wichtig: Die Versicherung zahlt nicht, wenn Sie einen Schaden absichtlich verursachen. Auch Schäden an Ihren eigenen Sachen sind nicht versichert – dafür gibt es die Hausratversicherung. Und Schäden mit dem Auto übernimmt die Kfz-Haftpflicht, die für jedes Auto Pflicht ist.`,
      [['verursachen', 'to cause // neden olmak // prouzrokovati'], ['unbegrenzt', 'unlimited // sınırsız // neograničen'], ['übersehen', 'to overlook // gözden kaçırmak // previdjeti'], ['der Verdienstausfall', 'loss of earnings // kazanç kaybı // gubitak zarade'], ['aus Versehen', 'by mistake // yanlışlıkla // greškom'], ['absichtlich', 'on purpose // kasıtlı // namjerno']],
      [
        q('main_idea', 'Was erklärt der Text?', ['warum eine private Haftpflichtversicherung sinnvoll ist', 'wie man ein Fahrrad versichert', 'welche Versicherungen Pflicht sind'], 0),
        TF('Die private Haftpflichtversicherung ist gesetzlich Pflicht.', false),
        q('specific_information', 'Was kostet eine Haftpflichtversicherung ungefähr?', ['50 bis 100 Euro im Jahr', '50 bis 100 Euro im Monat', 'mehrere Hunderttausend Euro'], 0),
        q('mc_comprehension', 'Wann zahlt die Versicherung NICHT?', ['wenn man den Schaden absichtlich verursacht', 'wenn man einen Fußgänger übersieht', 'wenn ein Kind etwas kaputt macht'], 0),
        q('contextual_vocabulary', '„aus Versehen" bedeutet:', ['ohne Absicht', 'mit Absicht', 'mit Versicherung'], 0),
      ]),
    x: [
      C('missing_paragraph', 'Which sentence could follow "Schnell kommen Kosten von mehreren Hunderttausend Euro zusammen."? // Hangi cümle gelebilir? // Koja rečenica bi mogla slijediti?', ['Ohne Versicherung kann das das finanzielle Ende bedeuten.', 'Fahrradfahren ist sehr gesund.', 'Die Hausratversicherung ist günstiger.'], 0),
      W('summarization', 'Summarize in 3 sentences: What is liability insurance, why is it useful, what does it not cover? // 3 cümleyle özetleyin. // Sažmite u 3 rečenice.', 30, 60, ['grammar', 'task'],
        'Die Haftpflichtversicherung zahlt, wenn man anderen aus Versehen einen Schaden verursacht. Sie ist sinnvoll, weil solche Schäden sehr teuer werden können. Sie zahlt aber nicht für absichtliche Schäden und nicht für eigene Sachen.', []),
    ],
  },
  3: {
    i: 'wegen, trotz, während + genitive. // wegen, trotz, während + Genitiv. // wegen, trotz, während + genitiv.',
    g: ['de-g-genitive-prepositions', 'wegen (because of), trotz (despite) and während (during) take the genitive in standard written German: wegen des Unfalls, trotz des Regens, während der Fahrt. In speech you often hear the dative (wegen dem Unfall) – that is informal. Equivalent clauses: wegen → weil, trotz → obwohl, während (prep.) → während (conj.). // wegen (-den dolayı), trotz (-e rağmen) ve während (sırasında) standart yazı dilinde Genitiv alır: wegen des Unfalls, trotz des Regens, während der Fahrt. Konuşmada sıkça Dativ duyulur (wegen dem Unfall) – bu gayriresmîdir. Yan cümle karşılıkları: wegen → weil, trotz → obwohl. // wegen (zbog), trotz (uprkos) i während (tokom) u standardnom pisanom jeziku traže genitiv: wegen des Unfalls, trotz des Regens, während der Fahrt. U govoru se često čuje dativ (wegen dem Unfall) – to je razgovorno. Ekvivalentne rečenice: wegen → weil, trotz → obwohl.',
      [['Wegen des Sturms wurde das Dach beschädigt.', 'The roof was damaged because of the storm. // Fırtına yüzünden çatı hasar gördü. // Krov je oštećen zbog oluje.']]],
    v: [w('wegen', 'preposition', 'because of // -den dolayı|yüzünden // zbog'), w('trotz', 'preposition', 'despite|in spite of // -e rağmen // uprkos'), w('während', 'preposition', 'during|while // sırasında|-ken // tokom|dok')],
    r: 'unfall regen schaden',
    s: [
      s('Trotz der Versicherung mussten wir 150 Euro selbst bezahlen.', 'Despite the insurance we had to pay 150 euros ourselves. // Sigortaya rağmen 150 euroyu kendimiz ödemek zorunda kaldık. // Uprkos osiguranju morali smo sami platiti 150 eura.', 'Trotz der Versicherung'),
      s('Während der Fahrt darf man nicht telefonieren.', 'You may not phone while driving. // Sürüş sırasında telefonla konuşulmaz. // Tokom vožnje ne smije se telefonirati.', 'Während der Fahrt'),
      s('Wegen eines Wasserschadens ist die Küche gesperrt.', 'The kitchen is closed off because of water damage. // Su hasarı yüzünden mutfak kapalı. // Kuhinja je zatvorena zbog štete od vode.', 'Wegen eines Wasserschadens'),
    ],
    x: [
      Z('multiple_blanks', '___ des Glatteises hatte ich einen Unfall. ___ der Reparatur musste ich mit dem Bus fahren. ___ der hohen Kosten bin ich froh, dass ich versichert bin.', [['Wegen', ['Wegen', 'Trotz', 'Während']], ['Während', ['Während', 'Trotz', 'Wegen']], ['Trotz', ['Trotz', 'Wegen', 'Während']]]),
      I('sentence_transformation', 'Mit wegen: Weil das Wetter schlecht war, fiel der Flug aus.', ['Wegen des schlechten Wetters fiel der Flug aus.']),
      I('sentence_transformation', 'Mit trotz: Obwohl er Fieber hatte, ging er arbeiten.', ['Trotz des Fiebers ging er arbeiten.', 'Trotz seines Fiebers ging er arbeiten.']),
      C('case_selection', 'Während ___ Urlaubs wurde bei uns eingebrochen.', ['des', 'dem', 'den'], 0),
    ],
  },
  4: {
    i: 'innerhalb, außerhalb, statt, aufgrund in formal texts. // Resmî metinlerde innerhalb, außerhalb, statt, aufgrund. // innerhalb, außerhalb, statt, aufgrund u formalnim tekstovima.',
    g: ['de-g-genitive-prepositions', 'More genitive prepositions typical of contracts and official letters: innerhalb (within: innerhalb einer Woche), außerhalb (outside: außerhalb der Geschäftszeiten), (an)statt (instead of: statt eines Briefes), aufgrund (due to: aufgrund des Schadens), laut (according to: laut des Vertrags – also dative: laut Vertrag). Without an article: innerhalb von zwei Wochen. // Sözleşme ve resmî yazılara özgü diğer Genitiv edatları: innerhalb (içinde: innerhalb einer Woche), außerhalb (dışında), (an)statt (yerine), aufgrund (nedeniyle), laut (-e göre). Artikelsiz: innerhalb von zwei Wochen. // Još prijedloga s genitivom tipičnih za ugovore i službena pisma: innerhalb (u roku od: innerhalb einer Woche), außerhalb (izvan), (an)statt (umjesto), aufgrund (zbog, na osnovu), laut (prema). Bez člana: innerhalb von zwei Wochen.',
      [['Bitte melden Sie den Schaden innerhalb einer Woche.', 'Please report the damage within one week. // Lütfen hasarı bir hafta içinde bildirin. // Molimo prijavite štetu u roku od sedmice dana.']]],
    v: [w('innerhalb', 'preposition', 'within|inside // içinde|zarfında // unutar|u roku od'), w('außerhalb', 'preposition', 'outside // dışında // izvan'), w('aufgrund', 'preposition', 'due to|on the basis of // nedeniyle // zbog|na osnovu'), w('statt', 'preposition', 'instead of // yerine // umjesto')],
    r: 'kuendigungsfrist vertrag',
    s: [
      s('Außerhalb der Geschäftszeiten erreichen Sie uns über die Notfallnummer.', 'Outside business hours you can reach us via the emergency number. // Çalışma saatleri dışında bize acil numaradan ulaşabilirsiniz. // Izvan radnog vremena možete nas dobiti na broj za hitne slučajeve.', 'Außerhalb der Geschäftszeiten'),
      s('Aufgrund des hohen Schadens prüfen wir den Fall genau.', 'Due to the high damage we are examining the case carefully. // Hasarın yüksek olması nedeniyle durumu dikkatle inceliyoruz. // Zbog velike štete pažljivo provjeravamo slučaj.', 'Aufgrund des hohen Schadens'),
      s('Statt eines Briefes können Sie uns auch eine E-Mail schicken.', 'Instead of a letter you can also send us an email. // Mektup yerine bize e-posta da gönderebilirsiniz. // Umjesto pisma možete nam poslati i e-mail.', 'Statt eines Briefes'),
    ],
    x: [
      Z('fill_blank', 'Die Kündigung muss ___ der Frist bei uns eingehen. ___ von 14 Tagen erhalten Sie eine Bestätigung.', [['innerhalb', ['innerhalb', 'außerhalb', 'statt']], ['Innerhalb', ['Innerhalb', 'Außerhalb', 'Aufgrund']]]),
      M('word_matching', [['innerhalb', 'within // içinde // u roku od'], ['außerhalb', 'outside // dışında // izvan'], ['aufgrund', 'due to // nedeniyle // zbog'], ['statt', 'instead of // yerine // umjesto']]),
      C('correct_sentence_selection', 'Which is correct? // Hangisi doğru? // Šta je tačno?', ['Innerhalb von drei Tagen', 'Innerhalb drei Tagen', 'Innerhalb den drei Tagen'], 0),
      I('sentence_transformation', 'Formell mit aufgrund: Weil das Wetter schlecht war, … → … des schlechten Wetters', ['Aufgrund des schlechten Wetters']),
    ],
  },
  5: {
    i: 'Advice at the insurance company. // Sigorta şirketinde danışmanlık. // Savjetovanje u osiguravajućoj kući.',
    v: [n('Selbstbeteiligung', 'f', 'die Selbstbeteiligungen', 'excess|deductible // muafiyet (sigortalının ödediği kısım) // učešće u šteti|franšiza'), n('Laufzeit', 'f', 'die Laufzeiten', 'term|duration (of a contract) // süre (sözleşme) // trajanje (ugovora)')],
    r: 'hausratversicherung beitrag abschliessen-contract versichert kuendigungsfrist',
    d: dl('Beratung bei der Versicherung // Sigortada danışmanlık // Savjetovanje u osiguranju', 'Amra wants home contents insurance for her new flat. // Amra yeni dairesi için ev eşyası sigortası istiyor. // Amra želi osiguranje pokućstva za novi stan.', [
      ['Berater', 'Guten Tag, Frau Hodžić. Sie interessieren sich für eine Hausratversicherung?', 'Hello, Ms Hodžić. You\'re interested in home contents insurance? // İyi günler Hodžić Hanım. Ev eşyası sigortasıyla mı ilgileniyorsunuz? // Dobar dan, gospođo Hodžić. Zanima vas osiguranje pokućstva?'],
      ['Amra', 'Ja. Ich bin gerade umgezogen. Was genau ist versichert?', 'Yes. I\'ve just moved. What exactly is insured? // Evet. Yeni taşındım. Tam olarak neler sigortalı? // Da. Upravo sam se preselila. Šta je tačno osigurano?'],
      ['Berater', 'Alles, was in Ihrer Wohnung ist: Möbel, Kleidung, Elektrogeräte. Und zwar bei Feuer, Leitungswasser, Sturm und Einbruch.', 'Everything in your flat: furniture, clothes, electrical appliances. In the event of fire, tap water, storm and burglary. // Dairenizdeki her şey: mobilya, giysiler, elektrikli aletler. Yangın, su borusu, fırtına ve hırsızlık durumunda. // Sve što je u vašem stanu: namještaj, odjeća, električni uređaji. I to kod požara, vode iz instalacija, oluje i provale.'],
      ['Amra', 'Und auch mein Fahrrad? Das steht meistens im Hof.', 'And my bike too? It\'s usually in the courtyard. // Bisikletim de mi? Genellikle avluda duruyor. // A i moj bicikl? Obično stoji u dvorištu.'],
      ['Berater', 'Fahrräder außerhalb der Wohnung kann man gegen einen kleinen Zusatzbeitrag mitversichern. Das empfehle ich Ihnen – in München werden viele Räder gestohlen.', 'Bikes outside the flat can be included for a small extra premium. I recommend it – many bikes are stolen in Munich. // Daire dışındaki bisikletler küçük bir ek primle sigortaya dahil edilebilir. Tavsiye ederim – Münih\'te çok bisiklet çalınıyor. // Bicikli izvan stana mogu se osigurati uz malu dodatnu premiju. To vam preporučujem – u Münchenu se ukrade mnogo bicikala.'],
      ['Amra', 'Wie hoch ist der Beitrag, und gibt es eine Selbstbeteiligung?', 'How high is the premium, and is there an excess? // Prim ne kadar, muafiyet var mı? // Kolika je premija i postoji li učešće u šteti?'],
      ['Berater', 'Für 60 Quadratmeter zahlen Sie 7,80 Euro im Monat, ohne Selbstbeteiligung. Die Laufzeit ist ein Jahr, danach können Sie jederzeit mit einer Frist von drei Monaten kündigen.', 'For 60 square metres you pay 7.80 euros a month, without excess. The term is one year; after that you can cancel at any time with three months\' notice. // 60 metrekare için ayda 7,80 euro ödüyorsunuz, muafiyetsiz. Süre bir yıl, sonrasında üç ay önceden bildirerek istediğiniz zaman iptal edebilirsiniz. // Za 60 kvadratnih metara plaćate 7,80 eura mjesečno, bez učešća. Ugovor traje godinu dana, nakon toga možete otkazati bilo kada uz otkazni rok od tri mjeseca.'],
      ['Amra', 'Klingt gut. Ich würde das Angebot gern in Ruhe lesen, bevor ich unterschreibe.', 'Sounds good. I\'d like to read the offer in peace before I sign. // Kulağa iyi geliyor. İmzalamadan önce teklifi sakin sakin okumak isterim. // Zvuči dobro. Htjela bih na miru pročitati ponudu prije nego što potpišem.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Was ist bei der Hausratversicherung NICHT automatisch versichert?', ['das Fahrrad im Hof', 'die Möbel', 'die Kleidung'], 0),
      C('dialogue_comprehension', 'Was macht Amra am Ende?', ['Sie möchte das Angebot erst lesen.', 'Sie unterschreibt sofort.', 'Sie lehnt das Angebot ab.'], 0),
      R('guided_conversation', 'Ask an insurance advisor questions. // Sigorta danışmanına sorular sorun. // Postavite pitanja savjetniku za osiguranje.', [
        ['Beraterin', 'Haben Sie noch Fragen zur Haftpflichtversicherung?', 'Do you have any more questions about liability insurance? // Sorumluluk sigortasıyla ilgili başka sorunuz var mı? // Imate li još pitanja o osiguranju od odgovornosti?'],
        LT(['Ja: Ist meine Familie auch mitversichert?', 'Ja: Ist meine Familie auch mitversichern?', 'Nein, ich habe keine Haftung.'], 0),
        ['Beraterin', 'Ja, Ehepartner und Kinder sind inklusive.', 'Yes, spouses and children are included. // Evet, eş ve çocuklar dahil. // Da, supružnik i djeca su uključeni.'],
        LT(['Und wie lange ist die Kündigungsfrist?', 'Und wie lang kündigt die Frist?', 'Und wann ist die Frist kündigen?'], 0),
      ]),
    ],
  },
  6: {
    i: 'An accident report: understand what happened. // Bir kaza raporu: ne olduğunu anlayın. // Izvještaj o nesreći: razumjeti šta se desilo.',
    v: [n('Unfallbericht', 'm', 'die Unfallberichte', 'accident report // kaza raporu // izvještaj o nesreći'), n('Zeuge', 'm', 'die Zeugen', 'witness // tanık // svjedok', { n: 'n-noun: den Zeugen. // n-ismi: den Zeugen. // n-imenica: den Zeugen.' })],
    r: 'unfall wegen waehrend trotz versicherung',
    x: [
      C('extended_listening', 'Was ist passiert?', ['Ein Auto ist beim Ausparken gegen Toms Fahrrad gefahren.', 'Tom ist mit dem Fahrrad gegen ein Auto gefahren.', 'Toms Fahrrad wurde gestohlen.'], 0, { audio: 'Am Montag, dem 4. März, gegen 8 Uhr morgens fuhr ich mit dem Fahrrad auf dem Radweg der Bergstraße. Während der Fahrt parkte plötzlich ein Auto rückwärts aus und fuhr gegen mein Fahrrad. Wegen des Zusammenstoßes stürzte ich. Trotz des Helms habe ich mich am Arm verletzt. Das Vorderrad meines Fahrrads ist kaputt. Eine Zeugin, Frau Lange, hat den Unfall gesehen. Der Autofahrer hat sich sofort entschuldigt und mir die Daten seiner Versicherung gegeben.' }),
      C('extended_listening', 'Wo wurde Tom verletzt?', ['am Arm', 'am Kopf', 'am Bein'], 0, { audio: 'Trotz des Helms habe ich mich am Arm verletzt.' }),
      Z('listen_complete', '___ der Fahrt parkte plötzlich ein Auto aus. ___ des Zusammenstoßes stürzte ich.', ['Während', 'Wegen'], null, { audio: 'Während der Fahrt parkte plötzlich ein Auto rückwärts aus und fuhr gegen mein Fahrrad. Wegen des Zusammenstoßes stürzte ich.' }),
      I('dictation', 'Schreiben Sie den Satz.', ['Eine Zeugin hat den Unfall gesehen.'], { audio: 'Eine Zeugin hat den Unfall gesehen.' }),
    ],
  },
  7: {
    i: 'Contracts and cancellations: terms and deadlines. // Sözleşmeler ve iptaller: koşullar ve süreler. // Ugovori i otkazi: uslovi i rokovi.',
    v: [
      n('Vertrag', 'm', 'die Verträge', 'contract // sözleşme // ugovor'),
      n('Kündigung', 'f', 'die Kündigungen', 'cancellation|notice (of termination) // fesih|iptal // otkaz|raskid'),
      n('Sonderkündigungsrecht', 'n', 'die Sonderkündigungsrechte', 'special right of termination // özel fesih hakkı // pravo na vanredni otkaz'),
      vb('sich verlängern', 'verlängert sich|verlängerte sich|hat sich verlängert', 'to renew automatically|to be extended // kendiliğinden uzamak // automatski se produžiti', { id: 'sich-verlaengern' }),
      w('fristgerecht', 'adjective', 'within the deadline|in due time // süresi içinde // u roku', { n: 'Typical: Hiermit kündige ich fristgerecht zum … // Tipik: Hiermit kündige ich fristgerecht zum … // Tipično: Hiermit kündige ich fristgerecht zum …' }),
      n('Kündigungsbestätigung', 'f', 'die Kündigungsbestätigungen', 'confirmation of cancellation // fesih onayı // potvrda otkaza'),
      n('Widerrufsrecht', 'n', '(kein Plural)', 'right of withdrawal // cayma hakkı // pravo na odustajanje', { n: 'Usually 14 days for contracts concluded online or by phone. // İnternetten ya da telefonla yapılan sözleşmelerde genellikle 14 gün. // Obično 14 dana za ugovore sklopljene online ili telefonom.' }),
      n('Kleingedruckte', 'n', '(kein Plural)', 'small print // ince yazı (sözleşme detayları) // sitna slova (u ugovoru)'),
    ],
    r: 'kuendigen kuendigungsfrist laufzeit unterschreiben',
    s: [
      s('Der Vertrag verlängert sich automatisch um ein Jahr.', 'The contract renews automatically for one year. // Sözleşme otomatik olarak bir yıl uzar. // Ugovor se automatski produžava za godinu dana.', 'verlängert sich'),
      s('Hiermit kündige ich fristgerecht zum 31. Dezember.', 'I hereby give notice effective 31 December. // İşbu yazıyla 31 Aralık itibarıyla süresi içinde feshediyorum. // Ovim otkazujem u roku na dan 31. decembra.', 'fristgerecht'),
      s('Lesen Sie immer auch das Kleingedruckte!', 'Always read the small print too! // Her zaman ince yazıları da okuyun! // Uvijek pročitajte i sitna slova!', 'Kleingedruckte'),
      s('Nach einer Beitragserhöhung haben Sie ein Sonderkündigungsrecht.', 'After a premium increase you have a special right of termination. // Prim artışından sonra özel fesih hakkınız vardır. // Nakon povećanja premije imate pravo na vanredni otkaz.', 'Sonderkündigungsrecht'),
    ],
    x: [
      M('definition_matching', [['Widerrufsrecht', 'Man kann einen neuen Vertrag innerhalb von 14 Tagen ohne Grund beenden.'], ['Kündigungsfrist', 'So lange vorher muss man kündigen.'], ['Laufzeit', 'So lange dauert der Vertrag mindestens.'], ['Kündigungsbestätigung', 'Die Firma bestätigt schriftlich das Ende des Vertrags.']]),
      C('vocabulary_in_context', 'Ich habe gestern am Telefon einen Handyvertrag abgeschlossen, aber ich will ihn nicht mehr. Ich nutze mein ___.', ['Widerrufsrecht', 'Kleingedruckte', 'Sonderkündigungsrecht'], 0),
      I('vocabulary_recall', 'German for "contract" (with article): // "Sözleşme" Almancada (artikelle): // "Ugovor" na njemačkom (s članom):', ['der Vertrag']),
    ],
  },
  8: {
    i: 'Writing a damage claim report. // Hasar bildirimi yazmak. // Pisanje prijave štete.',
    v: [n('Schadensmeldung', 'f', 'die Schadensmeldungen', 'damage report|claim // hasar bildirimi // prijava štete'), n('Versicherungsnummer', 'f', 'die Versicherungsnummern', 'policy number // poliçe numarası // broj police')],
    r: 'schaden schadensfall waehrend wegen trotz innerhalb aufgrund zeuge',
    x: [
      W('formal_email', 'Write a damage report (120–150 words) to your home contents insurance: during your holiday, a pipe burst in the flat above and water damaged your sofa, carpet and laptop. Give date, what happened, the damage and costs, and what you attach. Use at least three genitive prepositions. // Ev eşyası sigortanıza bir hasar bildirimi yazın (120–150 sözcük): tatiliniz sırasında üst kattaki dairede bir boru patladı ve su kanepenize, halınıza ve dizüstü bilgisayarınıza zarar verdi. Tarih, olay, hasar ve maliyetler ile eklediğiniz belgeleri belirtin. En az üç Genitiv edatı kullanın. // Napišite prijavu štete (120–150 riječi) osiguranju pokućstva: tokom vašeg odmora pukla je cijev u stanu iznad i voda je oštetila kauč, tepih i laptop. Navedite datum, šta se desilo, štetu i troškove te šta prilažete. Koristite najmanje tri prijedloga s genitivom.', 120, 150, ['grammar', 'formality', 'structure', 'task'],
        'Betreff: Schadensmeldung – Versicherungsnummer HR-4471-22\n\nSehr geehrte Damen und Herren,\n\nhiermit melde ich einen Wasserschaden in meiner Wohnung in der Lindenstraße 12, 80331 München.\n\nWährend meines Urlaubs vom 2. bis 16. August ist in der Wohnung über mir ein Wasserrohr geplatzt. Als ich am 16. August zurückkam, war der Boden im Wohnzimmer nass. Aufgrund des Wassers sind mein Sofa, der Teppich und mein Laptop beschädigt. Trotz sofortiger Trocknung funktioniert der Laptop nicht mehr.\n\nDie Kosten schätze ich auf etwa 2.300 Euro (Sofa 1.200 €, Teppich 300 €, Laptop 800 €). Fotos des Schadens, die Rechnungen und die Bestätigung des Hausmeisters habe ich beigefügt.\n\nIch bitte Sie, den Schaden innerhalb der nächsten Wochen zu prüfen.\n\nMit freundlichen Grüßen\nAmra Hodžić',
        ['policy number and address // poliçe numarası ve adres // broj police i adresa', 'clear chronology // net kronoloji // jasna hronologija', 'list of damage with costs // maliyetli hasar listesi // spisak štete s troškovima', 'three genitive prepositions // üç Genitiv edatı // tri prijedloga s genitivom', 'attachments mentioned // ekler belirtilmiş // navedeni prilozi']),
      O('sentence_ordering', 'Ordnen Sie den Aufbau einer Schadensmeldung.', 'Betreff mit Versicherungsnummer || Anrede || Was, wann und wo ist passiert? || Welcher Schaden ist entstanden? || Welche Unterlagen sind beigefügt? || Bitte und Gruß'),
    ],
  },
  9: {
    i: 'Insured against everything? Germans and insurance. // Her şeye karşı sigortalı mı? Almanlar ve sigorta. // Osigurani od svega? Nijemci i osiguranje.',
    r: 'versicherung haftpflichtversicherung krankenversicherung beitrag',
    rd: rd('Versichert gegen alles?', 'culture', `
Die Deutschen gelten als Weltmeister im Versichern. Ein durchschnittlicher Haushalt hat fünf bis sechs Versicherungen und gibt dafür mehrere Tausend Euro im Jahr aus. Es gibt Versicherungen für Brillen, Handys, Haustiere, Hochzeiten und sogar für die Zähne von Hunden.

Woher kommt dieses Sicherheitsbedürfnis? Eine Erklärung ist historisch: Deutschland war das erste Land mit einer gesetzlichen Sozialversicherung. Bismarck führte in den 1880er-Jahren die Kranken-, Unfall- und Rentenversicherung ein. Seitdem ist die Idee, dass man sich gemeinsam gegen Risiken absichert, tief in der Kultur verankert.

Kritiker sagen allerdings, dass viele Menschen überversichert sind. Verbraucherschützer raten: Wichtig sind vor allem die Versicherungen gegen Risiken, die die eigene Existenz bedrohen – also Haftpflicht, Kranken- und Berufsunfähigkeitsversicherung. Eine Handyversicherung braucht dagegen kaum jemand.

In vielen anderen Ländern verlässt man sich eher auf die Familie: Wenn etwas passiert, helfen Eltern, Geschwister oder Nachbarn.`,
      [['gelten als', 'to be regarded as // … olarak kabul edilmek // smatrati se'], ['das Sicherheitsbedürfnis', 'need for security // güvenlik ihtiyacı // potreba za sigurnošću'], ['verankert', 'anchored // kök salmış // ukorijenjen'], ['bedrohen', 'to threaten // tehdit etmek // ugrožavati'], ['sich verlassen auf', 'to rely on // -e güvenmek // osloniti se na']],
      [
        TF('Bismarck führte die erste gesetzliche Sozialversicherung ein.', true),
        q('specific_information', 'Welche Versicherungen sind laut Verbraucherschützern besonders wichtig?', ['Haftpflicht, Kranken- und Berufsunfähigkeitsversicherung', 'Handy- und Brillenversicherung', 'Hochzeitsversicherung'], 0),
        q('main_idea', 'Was ist die Kritik im dritten Absatz?', ['Viele Menschen haben zu viele Versicherungen.', 'Versicherungen sind zu billig.', 'Es gibt zu wenige Versicherungen.'], 0),
      ]),
    x: [
      P('answer_spoken_question', { q: 'Welche Versicherungen finden Sie wichtig? Welche brauchen Sie nicht?', model: 'Ich finde die Krankenversicherung und die Haftpflichtversicherung am wichtigsten. Eine Handyversicherung brauche ich nicht, weil ich gut auf mein Handy aufpasse.' }),
      W('argument', 'Is it better to rely on insurance or on family? Give your opinion with two reasons (80–100 words). // Sigortaya mı yoksa aileye mi güvenmek daha iyi? İki gerekçeyle görüşünüzü yazın (80–100 sözcük). // Je li bolje osloniti se na osiguranje ili na porodicu? Dajte mišljenje s dva razloga (80–100 riječi).', 80, 100, ['grammar', 'coherence', 'task'],
        'Meiner Meinung nach braucht man beides. Einerseits kann die Familie bei kleinen Problemen schnell helfen, zum Beispiel wenn das Auto kaputt ist. Andererseits können große Schäden, etwa ein schwerer Unfall, sehr teuer werden. Wegen solcher Risiken ist eine Haftpflicht- und Krankenversicherung wichtig. Außerdem möchte ich meine Familie nicht finanziell belasten. Deshalb habe ich die wichtigsten Versicherungen – aber keine Versicherung für mein Handy.',
        ['clear opinion // net görüş // jasno mišljenje', 'two reasons // iki gerekçe // dva razloga', 'conclusion // sonuç // zaključak']),
    ],
  },
  10: {
    i: 'Review: insurance and genitive prepositions. // Tekrar: sigorta ve Genitiv edatları. // Ponavljanje: osiguranje i prijedlozi s genitivom.',
    r: 'versicherung haftpflichtversicherung hausratversicherung beitrag selbstbeteiligung vertrag kuendigung widerrufsrecht schadensmeldung wegen trotz waehrend innerhalb',
    x: [
      Z('multiple_blanks', '___ des Sturms fiel ein Baum auf mein Auto. ___ der Versicherung muss ich 300 Euro Selbstbeteiligung zahlen. Den Schaden muss ich ___ einer Woche melden.', [['Wegen', ['Wegen', 'Trotz', 'Statt']], ['Trotz', ['Trotz', 'Wegen', 'Während']], ['innerhalb', ['innerhalb', 'außerhalb', 'während']]]),
      C('case_selection', 'Statt ___ Anrufs schicke ich lieber eine E-Mail.', ['eines', 'einem', 'einen'], 0),
      M('word_matching', [['die Selbstbeteiligung', 'excess // muafiyet // učešće u šteti'], ['das Widerrufsrecht', 'right of withdrawal // cayma hakkı // pravo na odustajanje'], ['die Kündigung', 'cancellation // fesih // otkaz'], ['der Beitrag', 'premium // prim // premija']]),
      I('sentence_transformation', 'Mit während: Als wir im Urlaub waren, wurde eingebrochen.', ['Während des Urlaubs wurde eingebrochen.', 'Während unseres Urlaubs wurde eingebrochen.']),
      C('scenario_decision', 'Ihre Versicherung erhöht den Beitrag um 20 %. Was können Sie tun?', ['vom Sonderkündigungsrecht Gebrauch machen', 'nichts, man kann nie kündigen', 'den Schaden melden'], 0),
    ],
  },
};
