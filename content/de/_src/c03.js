const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  1: {
    i: 'Types of relationships and family forms. // İlişki türleri ve aile biçimleri. // Vrste odnosa i oblici porodice.',
    v: [
      n('Beziehung', 'f', 'die Beziehungen', 'relationship // ilişki // veza|odnos', { ex: ['Sie sind seit drei Jahren in einer Beziehung.', 'They have been in a relationship for three years. // Üç yıldır bir ilişkileri var. // Tri godine su u vezi.'] }),
      n('Partnerin', 'f', 'die Partnerinnen', 'partner (female) // kadın partner|eş // partnerica'),
      n('Ehe', 'f', 'die Ehen', 'marriage // evlilik // brak'),
      n('Hochzeit', 'f', 'die Hochzeiten', 'wedding // düğün // vjenčanje|svadba'),
      n('Scheidung', 'f', 'die Scheidungen', 'divorce // boşanma // razvod'),
      w('verheiratet', 'adjective', 'married // evli // oženjen|udata'),
      w('geschieden', 'adjective', 'divorced // boşanmış // razveden|razvedena'),
      w('ledig', 'adjective', 'single (unmarried) // bekâr // neoženjen|neudata', { n: 'Used on forms. In speech: Single sein. // Formlarda kullanılır. Konuşmada: Single sein. // Na formularima. U govoru: Single sein.' }),
      n('Alleinerziehende', 'f', 'die Alleinerziehenden', 'single parent // yalnız ebeveyn // samohrani roditelj', { n: 'Adjective noun: ein Alleinerziehender, eine Alleinerziehende. // Sıfattan isim. // Poimeničeni pridjev.' }),
      n('Patchworkfamilie', 'f', 'die Patchworkfamilien', 'blended family // üvey ebeveynli aile // spojena porodica (s djecom iz ranijih veza)'),
      vb('sich trennen', 'trennt sich|trennte sich|hat sich getrennt', 'to separate|to split up // ayrılmak // rastati se', { n: 'sich trennen von + D. // sich trennen von + D (-den ayrılmak). // sich trennen von + D (rastati se od).' }),
      vb('zusammenleben', 'lebt zusammen|lebte zusammen|hat zusammengelebt', 'to live together // birlikte yaşamak // živjeti zajedno'),
    ],
    r: 'heiraten freund freundin familie kind',
    s: [
      s('Meine Eltern sind seit dreißig Jahren verheiratet.', 'My parents have been married for thirty years. // Annemle babam otuz yıldır evli. // Moji roditelji su u braku trideset godina.', 'verheiratet'),
      s('Viele Paare leben heute zusammen, ohne zu heiraten.', 'Many couples live together today without getting married. // Bugün birçok çift evlenmeden birlikte yaşıyor. // Mnogi parovi danas žive zajedno bez vjenčanja.', 'leben'),
      s('Nach der Scheidung blieben die Kinder bei der Mutter.', 'After the divorce the children stayed with their mother. // Boşanmadan sonra çocuklar annede kaldı. // Nakon razvoda djeca su ostala kod majke.', 'Scheidung'),
      s('Sie haben sich letztes Jahr getrennt.', 'They split up last year. // Geçen yıl ayrıldılar. // Prošle godine su se rastali.', 'getrennt'),
      s('In einer Patchworkfamilie gibt es oft „deine, meine und unsere" Kinder.', 'In a blended family there are often "your, my and our" children. // Üvey ebeveynli bir ailede çoğu zaman "senin, benim ve bizim" çocuklar vardır. // U spojenoj porodici često ima "tvoje, moje i naše" djece.', 'Patchworkfamilie'),
    ],
    x: [
      K('word_categorization', [['Familienstand', ['ledig', 'verheiratet', 'geschieden', 'verwitwet']], ['Ereignis', ['die Hochzeit', 'die Scheidung', 'die Trennung', 'die Geburt']]]),
      M('word_matching', [['die Ehe', 'marriage // evlilik // brak'], ['sich trennen', 'to split up // ayrılmak // rastati se'], ['zusammenleben', 'to live together // birlikte yaşamak // živjeti zajedno'], ['Alleinerziehende', 'single parent // yalnız ebeveyn // samohrani roditelj']]),
      C('vocabulary_in_context', 'Auf dem Formular steht „Familienstand". Lena ist nicht verheiratet. Sie kreuzt an:', ['ledig', 'geschieden', 'verwitwet'], 0),
      I('vocabulary_recall', 'German for "wedding" (with article): // "Düğün" Almancada (artikelle): // "Vjenčanje" na njemačkom (s članom):', ['die Hochzeit']),
    ],
  },
  2: {
    i: 'Verbs with prepositions + accusative: denken an, warten auf, sich freuen über/auf, sich kümmern um. // Edat + Akkusativ alan fiiller. // Glagoli s prijedlogom + akuzativ.',
    g: ['de-g-verbs-with-prepositions', 'Many verbs have a fixed preposition. With these the preposition takes the accusative: denken an, sich erinnern an, warten auf, sich freuen auf (future) / über (now, past), sich ärgern über, sich interessieren für, sich kümmern um, sich verlieben in, sprechen über. Learn verb + preposition + case together. // Birçok fiilin sabit bir edatı vardır. Bunlarda edat Akkusativ alır: denken an, sich erinnern an, warten auf, sich freuen auf (gelecek) / über (şimdi, geçmiş), sich ärgern über, sich interessieren für, sich kümmern um, sich verlieben in, sprechen über. Fiil + edat + hâli birlikte öğrenin. // Mnogi glagoli imaju fiksan prijedlog. Kod ovih prijedlog traži akuzativ: denken an, sich erinnern an, warten auf, sich freuen auf (budućnost) / über (sadašnjost, prošlost), sich ärgern über, sich interessieren für, sich kümmern um, sich verlieben in, sprechen über. Učite glagol + prijedlog + padež zajedno.',
      [['Ich denke jeden Tag an dich.', 'I think of you every day. // Seni her gün düşünüyorum. // Svaki dan mislim na tebe.']]],
    v: [
      vb('sich ärgern über', 'ärgert sich über|ärgerte sich über|hat sich geärgert über', 'to be annoyed about // -e kızmak // ljutiti se zbog', { id: 'sich-aergern-ueber' }),
      vb('sich kümmern um', 'kümmert sich um|kümmerte sich um|hat sich gekümmert um', 'to take care of|to look after // ilgilenmek|bakmak // brinuti se o', { id: 'sich-kuemmern-um' }),
      vb('sich verlieben in', 'verliebt sich in|verliebte sich in|hat sich verliebt in', 'to fall in love with // -e âşık olmak // zaljubiti se u', { id: 'sich-verlieben-in' }),
    ],
    r: 'denken warten sich-freuen sich-interessieren-fuer sich-erinnern-an',
    s: [
      s('Er wartet schon seit einer Stunde auf seine Freundin.', 'He has been waiting for his girlfriend for an hour. // Bir saattir kız arkadaşını bekliyor. // Već sat vremena čeka svoju djevojku.', 'auf seine Freundin'),
      s('Sie ärgert sich über ihren Mitbewohner.', 'She is annoyed with her flatmate. // Ev arkadaşına kızıyor. // Ljuti se na svog cimera.', 'über ihren Mitbewohner'),
      s('Wer kümmert sich um die Kinder, wenn ihr arbeitet?', 'Who looks after the children when you are at work? // Siz çalışırken çocuklarla kim ilgileniyor? // Ko se brine o djeci kad radite?', 'um die Kinder'),
      s('Ich freue mich schon auf unseren Urlaub.', 'I\'m already looking forward to our holiday. // Tatilimizi şimdiden dört gözle bekliyorum. // Već se radujem našem odmoru.', 'auf unseren Urlaub'),
      s('Sie hat sich in einen Kollegen verliebt.', 'She has fallen in love with a colleague. // Bir iş arkadaşına âşık oldu. // Zaljubila se u kolegu.', 'in einen Kollegen'),
    ],
    x: [
      Z('multiple_blanks', 'Amra freut sich sehr ___ das Wochenende. Ihr Freund hat sich ___ den Besuch organisiert. Nur über eins ärgert sie sich: ___ das Wetter.', [['auf', ['auf', 'über', 'an']], ['um', ['um', 'für', 'auf']], ['über', ['über', 'auf', 'um']]]),
      C('case_selection', 'Ich denke oft an ___ ersten Freund.', ['meinen', 'meinem', 'meiner'], 0),
      C('correct_sentence_selection', 'You got a present yesterday. Which is right? // Dün bir hediye aldınız. Hangisi doğru? // Jučer ste dobili poklon. Šta je tačno?', ['Ich habe mich sehr über das Geschenk gefreut.', 'Ich habe mich sehr auf das Geschenk gefreut.', 'Ich habe mich sehr an das Geschenk gefreut.'], 0),
      I('grammar_correction', 'Korrigieren Sie: Ich warte für dich vor dem Kino.', ['Ich warte auf dich vor dem Kino.', 'Ich warte vor dem Kino auf dich.']),
      M('word_matching', [['warten', 'auf'], ['sich kümmern', 'um'], ['sich interessieren', 'für'], ['sich verlieben', 'in'], ['denken', 'an']]),
    ],
  },
  3: {
    i: 'Verbs with prepositions + dative: träumen von, Angst haben vor, teilnehmen an, sich trennen von. // Edat + Dativ alan fiiller. // Glagoli s prijedlogom + dativ.',
    g: ['de-g-verbs-with-prepositions', 'These verbs take a preposition with the dative: träumen von, erzählen von, sich trennen von, Angst haben vor, sich fürchten vor, teilnehmen an, zweifeln an, sprechen mit, sich streiten mit, sich verabreden mit, fragen nach, gehören zu, passen zu. mit, von, nach, zu always take the dative; an and vor take the dative with these verbs. // Bu fiillerin edatı Dativ alır: träumen von, erzählen von, sich trennen von, Angst haben vor, teilnehmen an, zweifeln an, sprechen mit, sich streiten mit, sich verabreden mit, fragen nach, gehören zu, passen zu. mit, von, nach, zu her zaman Dativ alır; an ve vor bu fiillerle Dativ alır. // Ovi glagoli imaju prijedlog s dativom: träumen von, erzählen von, sich trennen von, Angst haben vor, teilnehmen an, zweifeln an, sprechen mit, sich streiten mit, sich verabreden mit, fragen nach, gehören zu, passen zu. mit, von, nach, zu uvijek traže dativ; an i vor uz ove glagole traže dativ.',
      [['Wir haben uns mit Freunden zum Essen verabredet.', 'We arranged to have dinner with friends. // Arkadaşlarla yemek için sözleştik. // Dogovorili smo se s prijateljima za večeru.']]],
    v: [
      vb('sich streiten', 'streitet sich|stritt sich|hat sich gestritten', 'to argue|to quarrel // tartışmak|kavga etmek // svađati se', { n: 'sich streiten mit + D über + A. // sich streiten mit + D über + A. // sich streiten mit + D über + A.' }),
      vb('sich verabreden', 'verabredet sich|verabredete sich|hat sich verabredet', 'to arrange to meet // buluşmak için sözleşmek // dogovoriti se (za susret)'),
      vb('zweifeln an', 'zweifelt an|zweifelte an|hat gezweifelt an', 'to doubt // -den şüphe etmek // sumnjati u', { id: 'zweifeln-an' }),
      vb('passen zu', 'passt zu|passte zu|hat gepasst zu', 'to suit|to go well with // -e uymak|yakışmak // pristajati|odgovarati', { id: 'passen-zu' }),
    ],
    r: 'traeumen teilnehmen angst sich-trennen',
    s: [
      s('Sie träumt von einem eigenen Café.', 'She dreams of her own café. // Kendi kafesinin hayalini kuruyor. // Sanja o vlastitom kafiću.', 'von einem eigenen Café'),
      s('Hast du Angst vor dem ersten Treffen mit seinen Eltern?', 'Are you afraid of the first meeting with his parents? // Ailesiyle ilk görüşmeden korkuyor musun? // Bojiš li se prvog susreta s njegovim roditeljima?', 'vor dem ersten Treffen'),
      s('Ich streite mich nie mit meiner Schwester über Geld.', 'I never argue with my sister about money. // Kız kardeşimle asla para yüzünden tartışmam. // Nikad se ne svađam sa sestrom oko novca.', 'mit meiner Schwester'),
      s('Er passt wirklich gut zu dir.', 'He really suits you well. // Sana gerçekten çok uygun. // Stvarno ti dobro odgovara.', 'zu dir'),
    ],
    x: [
      Z('fill_blank', 'Mein Bruder hat sich ___ seiner Freundin getrennt. Jetzt zweifelt er ___ allem.', [['von', ['von', 'mit', 'an']], ['an', ['an', 'über', 'von']]]),
      C('case_selection', 'Viele Menschen haben Angst vor ___ Einsamkeit.', ['der', 'die', 'den'], 0),
      K('word_categorization', [['+ Akkusativ', ['warten auf', 'denken an', 'sich ärgern über']], ['+ Dativ', ['träumen von', 'Angst haben vor', 'teilnehmen an']]]),
      I('translate_sentence', 'Translate: We take part in a course. // Çevirin: Bir kursa katılıyoruz. // Prevedite: Učestvujemo u jednom kursu.', ['Wir nehmen an einem Kurs teil.']),
    ],
  },
  4: {
    i: 'A magazine article about online dating. // Çevrimiçi tanışma hakkında bir dergi makalesi. // Članak iz časopisa o upoznavanju preko interneta.',
    v: [n('Dating-App', 'f', 'die Dating-Apps', 'dating app // tanışma uygulaması // aplikacija za upoznavanje'), n('Profil', 'n', 'die Profile', 'profile // profil // profil')],
    r: 'beziehung sich-verlieben-in sich-verabreden zweifeln-an',
    rd: rd('Liebe im Netz', 'article', `
Früher lernte man sich bei der Arbeit, im Verein oder auf einer Party kennen. Heute beginnt fast jede dritte Beziehung in Deutschland im Internet. Besonders beliebt sind Dating-Apps: Man sieht ein Foto, liest ein paar Sätze und wischt nach rechts oder links.

Die Psychologin Dr. Sabine Hartmann beschäftigt sich seit Jahren mit dem Thema. „Viele Menschen freuen sich über die große Auswahl", sagt sie. „Aber genau das ist auch das Problem. Wer immer denkt, dass es noch jemand Besseren gibt, kann sich schwer auf eine Person einlassen."

Auch die 29-jährige Krankenpflegerin Julia aus Hannover kennt das. „Ich habe mich mit vielen Männern verabredet, aber oft war nach dem ersten Treffen Schluss. Manche sahen ganz anders aus als auf dem Foto!" Trotzdem hat sie die Hoffnung nicht aufgegeben: Seit einem halben Jahr ist sie mit Daniel zusammen, den sie über eine App kennengelernt hat. „Wir haben uns über Bücher unterhalten. Er war der Erste, der mein Profil wirklich gelesen hatte."

Experten raten: Ehrlich sein, sich nicht zu lange nur schreiben und sich beim ersten Treffen an einem öffentlichen Ort verabreden. Und: Nicht an sich selbst zweifeln, wenn es nicht sofort klappt. Liebe braucht auch im Netz Zeit.`,
      [['wischen', 'to swipe // kaydırmak // prevući (prstom)'], ['die Auswahl', 'choice, selection // seçenek // izbor'], ['sich einlassen auf', 'to commit to, get involved with // kendini kaptırmak, bağlanmak // upustiti se u'], ['Schluss sein', 'to be over // bitmek // biti gotovo'], ['raten', 'to advise // tavsiye etmek // savjetovati']],
      [
        q('main_idea', 'Worum geht es im Artikel?', ['um Chancen und Probleme beim Online-Dating', 'um eine neue Dating-App aus Hannover', 'um Scheidungen in Deutschland'], 0),
        TF('Laut Text beginnt etwa jede dritte Beziehung online.', true),
        q('specific_information', 'Was ist laut Dr. Hartmann das Problem der großen Auswahl?', ['Man denkt, es gibt immer noch jemand Besseren.', 'Die Apps sind zu teuer.', 'Man hat keine Zeit für Treffen.'], 0),
        q('mc_comprehension', 'Warum gefiel Julia Daniel?', ['Er hatte ihr Profil wirklich gelesen.', 'Er sah genau wie auf dem Foto aus.', 'Er arbeitete auch im Krankenhaus.'], 0),
        TF('Experten empfehlen, sich zuerst bei jemandem zu Hause zu treffen.', false),
      ]),
    x: [
      Z('fill_blank', 'Viele Menschen freuen sich ___ die große Auswahl. Julia hat sich ___ vielen Männern verabredet.', [['über', ['über', 'auf', 'an']], ['mit', ['mit', 'von', 'zu']]]),
      W('summarization', 'Summarize the expert tips from the last paragraph in 2–3 German sentences. // Son paragraftaki uzman tavsiyelerini 2–3 Almanca cümleyle özetleyin. // Sažmite savjete stručnjaka iz posljednjeg pasusa u 2–3 rečenice na njemačkom.', 20, 50, ['grammar', 'task'],
        'Man soll ehrlich sein und sich bald persönlich treffen. Das erste Treffen soll an einem öffentlichen Ort sein. Wenn es nicht sofort klappt, soll man nicht an sich zweifeln.', []),
    ],
  },
  5: {
    i: 'Talking about an argument and making up (reflexive verbs). // Bir tartışma ve barışma hakkında konuşmak (dönüşlü fiiller). // Razgovor o svađi i pomirenju (povratni glagoli).',
    g: ['de-g-reflexive-verbs', 'Reflexive verbs are everywhere in relationship talk: sich streiten, sich vertragen, sich entschuldigen (bei + D, für + A), sich versöhnen, sich trennen, sich verlieben. Reciprocal "each other" also uses sich: Wir haben uns gestritten = We argued (with each other). Dative reflexive with an object: Ich habe mir Sorgen gemacht. // İlişki konuşmalarında dönüşlü fiiller her yerdedir: sich streiten, sich vertragen, sich entschuldigen (bei + D, für + A), sich versöhnen. Karşılıklılık da sich ile: Wir haben uns gestritten = Tartıştık (birbirimizle). Nesneyle Dativ dönüşlü: Ich habe mir Sorgen gemacht. // Povratni glagoli su svuda u razgovoru o odnosima: sich streiten, sich vertragen, sich entschuldigen (bei + D, für + A), sich versöhnen. Uzajamnost se također izražava sa sich: Wir haben uns gestritten = Posvađali smo se. Dativ s objektom: Ich habe mir Sorgen gemacht.',
      [['Habt ihr euch wieder vertragen?', 'Have you made up again? // Yine barıştınız mı? // Jeste li se opet pomirili?']]],
    v: [
      vb('sich vertragen', 'verträgt sich|vertrug sich|hat sich vertragen', 'to get on|to make up // anlaşmak|barışmak // slagati se|pomiriti se', { f: { '2sg': 'verträgst' } }),
      vb('sich entschuldigen', 'entschuldigt sich|entschuldigte sich|hat sich entschuldigt', 'to apologize // özür dilemek // izviniti se'),
      vb('sich Sorgen machen', 'macht sich Sorgen|machte sich Sorgen|hat sich Sorgen gemacht', 'to worry // endişelenmek // brinuti se'),
      w('beleidigt', 'adjective', 'offended|hurt // alınmış|kırgın // uvrijeđen'),
      n('Missverständnis', 'n', 'die Missverständnisse', 'misunderstanding // yanlış anlama // nesporazum'),
    ],
    r: 'sich-streiten sich-aergern-ueber',
    d: dl('Wir haben uns gestritten. // Tartıştık. // Posvađali smo se.', 'Lena talks to her friend Anna. // Lena arkadaşı Anna ile konuşuyor. // Lena razgovara s prijateljicom Annom.', [
      ['Anna', 'Was ist los? Du siehst traurig aus.', 'What\'s wrong? You look sad. // Ne oldu? Üzgün görünüyorsun. // Šta je bilo? Izgledaš tužno.'],
      ['Lena', 'Tom und ich haben uns gestern gestritten. Er hatte meinen Geburtstag vergessen!', 'Tom and I had an argument yesterday. He had forgotten my birthday! // Tom\'la dün tartıştık. Doğum günümü unutmuştu! // Tom i ja smo se jučer posvađali. Zaboravio je moj rođendan!'],
      ['Anna', 'Oh nein. Hat er sich entschuldigt?', 'Oh no. Did he apologize? // Eyvah. Özür diledi mi? // O ne. Je li se izvinio?'],
      ['Lena', 'Ja, aber erst am Abend. Ich habe mich so über ihn geärgert, dass ich einfach aufgelegt habe.', 'Yes, but only in the evening. I was so angry with him that I just hung up. // Evet ama ancak akşam. Ona o kadar kızdım ki telefonu kapattım. // Jeste, ali tek uveče. Toliko sam se naljutila na njega da sam jednostavno spustila slušalicu.'],
      ['Anna', 'Vielleicht war es ein Missverständnis? Er hatte doch diese wichtige Prüfung.', 'Maybe it was a misunderstanding? He did have that important exam. // Belki bir yanlış anlamadır? Onun o önemli sınavı vardı ya. // Možda je bio nesporazum? Imao je onaj važan ispit.'],
      ['Lena', 'Stimmt. Er hat sich wahrscheinlich nur auf die Prüfung konzentriert. Jetzt bin ich nicht mehr beleidigt, sondern mache mir Sorgen, wie sie gelaufen ist.', 'True. He was probably just concentrating on the exam. Now I\'m not offended anymore, I\'m worried about how it went. // Doğru. Muhtemelen sadece sınava odaklanmıştı. Artık kırgın değilim, sınavın nasıl geçtiği için endişeleniyorum. // Tačno. Vjerovatno se samo koncentrisao na ispit. Sad više nisam uvrijeđena, nego se brinem kako je prošao.'],
      ['Anna', 'Dann ruf ihn doch an! Ihr vertragt euch doch sonst immer so gut.', 'Then call him! You always get on so well otherwise. // O zaman ara onu! Siz normalde hep çok iyi anlaşırsınız. // Onda ga nazovi! Inače se uvijek tako dobro slažete.'],
      ['Lena', 'Du hast recht. Ich lade ihn heute Abend zum Essen ein – dann feiern wir meinen Geburtstag eben nach.', 'You\'re right. I\'ll invite him for dinner tonight – then we\'ll just celebrate my birthday belatedly. // Haklısın. Bu akşam onu yemeğe davet edeceğim – doğum günümü sonradan kutlarız. // U pravu si. Pozvat ću ga večeras na večeru – onda ćemo naknadno proslaviti moj rođendan.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Warum haben sich Lena und Tom gestritten?', ['Tom hatte Lenas Geburtstag vergessen.', 'Tom hatte die Prüfung nicht bestanden.', 'Lena hatte aufgelegt.'], 0),
      C('dialogue_comprehension', 'Was macht Lena am Ende?', ['Sie lädt Tom zum Essen ein.', 'Sie trennt sich von Tom.', 'Sie geht mit Anna aus.'], 0),
      C('speaker_intention', 'Was möchte Anna mit „Vielleicht war es ein Missverständnis?" erreichen?', ['Sie will Lena beruhigen.', 'Sie will Tom kritisieren.', 'Sie will das Thema wechseln.'], 0),
      Z('fill_blank', 'Wir haben ___ gestritten, aber jetzt vertragen wir ___ wieder. Ich habe ___ Sorgen gemacht.', [['uns', ['uns', 'sich', 'euch']], ['uns', ['uns', 'sich', 'mich']], ['mir', ['mir', 'mich', 'uns']]]),
      R('roleplay', 'You forgot a friend\'s birthday. Apologize. // Bir arkadaşınızın doğum gününü unuttunuz. Özür dileyin. // Zaboravili ste prijateljev rođendan. Izvinite se.', [
        ['Max', 'Du hast gestern nicht angerufen …', 'You didn\'t call yesterday … // Dün aramadın … // Jučer nisi nazvao …'],
        LT(['Es tut mir wirklich leid! Ich habe deinen Geburtstag total vergessen.', 'Das ist mir egal.', 'Du hast auch nicht angerufen!'], 0, 'Du'),
        ['Max', 'Na ja, ich war schon ein bisschen beleidigt.', 'Well, I was a bit hurt. // Şey, biraz kırılmıştım. // Pa, bio sam malo uvrijeđen.'],
        LT(['Das verstehe ich. Darf ich dich zum Essen einladen?', 'Warum bist du beleidigt?', 'Das ist ein Missverständnis von dir.'], 0, 'Du'),
      ]),
    ],
  },
  6: {
    i: 'Character traits and feelings in relationships. // İlişkilerde karakter özellikleri ve duygular. // Osobine karaktera i osjećanja u odnosima.',
    v: [
      w('zuverlässig', 'adjective', 'reliable // güvenilir // pouzdan'),
      w('eifersüchtig', 'adjective', 'jealous // kıskanç // ljubomoran', { n: 'eifersüchtig auf + A. // eifersüchtig auf + A (-i kıskanmak). // eifersüchtig auf + A.' }),
      w('treu', 'adjective', 'faithful|loyal // sadık // vjeran'),
      w('ehrlich', 'adjective', 'honest // dürüst // iskren|pošten'),
      w('rücksichtsvoll', 'adjective', 'considerate // düşünceli|saygılı // obziran'),
      w('egoistisch', 'adjective', 'selfish // bencil // sebičan'),
      w('verständnisvoll', 'adjective', 'understanding // anlayışlı // pun razumijevanja'),
      n('Vertrauen', 'n', '(kein Plural)', 'trust // güven // povjerenje', { n: 'Vertrauen haben zu + D. // Vertrauen haben zu + D (-e güvenmek). // Vertrauen haben zu + D.' }),
      n('Eifersucht', 'f', '(kein Plural)', 'jealousy // kıskançlık // ljubomora'),
      n('Respekt', 'm', '(kein Plural)', 'respect // saygı // poštovanje'),
    ],
    r: 'geduldig lustig nett',
    s: [
      s('Für mich ist Vertrauen das Wichtigste in einer Beziehung.', 'For me trust is the most important thing in a relationship. // Benim için bir ilişkide en önemli şey güvendir. // Za mene je povjerenje najvažnije u vezi.', 'Vertrauen'),
      s('Er ist eifersüchtig auf ihren besten Freund.', 'He is jealous of her best friend. // Onun en iyi arkadaşını kıskanıyor. // Ljubomoran je na njenog najboljeg prijatelja.', 'eifersüchtig'),
      s('Meine Freundin ist sehr zuverlässig: Sie kommt nie zu spät.', 'My friend is very reliable: she\'s never late. // Arkadaşım çok güvenilirdir: asla geç kalmaz. // Moja prijateljica je vrlo pouzdana: nikad ne kasni.', 'zuverlässig'),
      s('Es ist egoistisch, nur an sich selbst zu denken.', 'It\'s selfish to think only of yourself. // Sadece kendini düşünmek bencilliktir. // Sebično je misliti samo na sebe.', 'egoistisch'),
    ],
    x: [
      M('word_matching', [['ehrlich', 'unehrlich'], ['egoistisch', 'rücksichtsvoll'], ['zuverlässig', 'unzuverlässig'], ['treu', 'untreu']], { ins: 'Match the opposites. // Zıt anlamlıları eşleştirin. // Spojite suprotnosti.' }),
      C('vocabulary_in_context', 'Max hört immer zu und versteht meine Probleme. Er ist sehr ___.', ['verständnisvoll', 'eifersüchtig', 'egoistisch'], 0),
      K('word_categorization', [['positiv', ['treu', 'ehrlich', 'zuverlässig']], ['negativ', ['egoistisch', 'eifersüchtig', 'unhöflich']]]),
      P('answer_spoken_question', { q: 'Welche drei Eigenschaften sind Ihnen bei einem Freund oder einer Partnerin besonders wichtig? Warum?', model: 'Mir sind Ehrlichkeit, Humor und Zuverlässigkeit wichtig. Ohne Vertrauen funktioniert keine Beziehung, und mit Humor löst man viele Probleme leichter.' }),
    ],
  },
  7: {
    i: 'An advice podcast: listen to problems and advice. // Bir tavsiye podcast\'i: sorunları ve tavsiyeleri dinleyin. // Podkast sa savjetima: slušajte probleme i savjete.',
    r: 'eifersuechtig vertrauen sich-streiten sich-kuemmern-um sich-sorgen-machen',
    d: dl('Ein Beratungspodcast: „Herz und Kopf" // Bir tavsiye podcast\'i: "Kalp ve Akıl" // Podkast sa savjetima: "Srce i glava"', 'A listener calls the podcast host, Frau Neumann. // Bir dinleyici podcast sunucusu Neumann Hanım\'ı arıyor. // Slušalac zove voditeljicu podkasta, gospođu Neumann.', [
      ['Frau Neumann', 'Herzlich willkommen bei „Herz und Kopf". Heute ist Kerem bei uns. Kerem, worüber möchtest du sprechen?', 'Welcome to "Heart and Head". Today Kerem is with us. Kerem, what would you like to talk about? // "Kalp ve Akıl"a hoş geldiniz. Bugün Kerem bizimle. Kerem, ne hakkında konuşmak istersin? // Dobro došli u "Srce i glava". Danas je s nama Kerem. Kerem, o čemu želiš razgovarati?'],
      ['Kerem', 'Es geht um meine Freundin. Sie ist sehr eifersüchtig. Wenn ich mich mit Kollegen verabrede, schreibt sie mir alle zehn Minuten.', 'It\'s about my girlfriend. She is very jealous. When I meet up with colleagues, she texts me every ten minutes. // Kız arkadaşımla ilgili. Çok kıskanç. İş arkadaşlarımla buluştuğumda bana on dakikada bir mesaj atıyor. // Radi se o mojoj djevojci. Jako je ljubomorna. Kad se dogovorim s kolegama, piše mi svakih deset minuta.'],
      ['Frau Neumann', 'Das klingt anstrengend. Habt ihr schon darüber gesprochen?', 'That sounds exhausting. Have you talked about it yet? // Yorucu görünüyor. Bunu hiç konuştunuz mu? // To zvuči naporno. Jeste li već razgovarali o tome?'],
      ['Kerem', 'Ja, aber dann streiten wir uns immer. Sie sagt, ich kümmere mich nicht genug um sie.', 'Yes, but then we always argue. She says I don\'t pay enough attention to her. // Evet ama sonra hep tartışıyoruz. Onunla yeterince ilgilenmediğimi söylüyor. // Jesmo, ali onda se uvijek posvađamo. Kaže da se ne brinem dovoljno o njoj.'],
      ['Frau Neumann', 'Eifersucht hat oft mit Angst zu tun – Angst davor, verlassen zu werden. Wichtig ist, dass ihr nicht über Schuld sprecht, sondern über Gefühle.', 'Jealousy often has to do with fear – fear of being left. It\'s important that you don\'t talk about blame but about feelings. // Kıskançlık çoğu zaman korkuyla ilgilidir – terk edilme korkusuyla. Önemli olan suçtan değil, duygulardan konuşmanız. // Ljubomora često ima veze sa strahom – strahom da ćeš biti ostavljen. Važno je da ne pričate o krivici, nego o osjećanjima.'],
      ['Kerem', 'Und wie mache ich das konkret?', 'And how do I do that concretely? // Peki bunu somut olarak nasıl yapacağım? // A kako to konkretno da uradim?'],
      ['Frau Neumann', 'Sag zum Beispiel: „Ich fühle mich kontrolliert, wenn …" statt „Du kontrollierst mich immer!" Und plant feste Zeiten nur für euch zwei. Wenn das nicht hilft, kann auch eine Paarberatung sinnvoll sein.', 'Say for example: "I feel controlled when …" instead of "You always control me!" And plan fixed times just for the two of you. If that doesn\'t help, couples counselling can also make sense. // Örneğin "Beni hep kontrol ediyorsun!" yerine "… olduğunda kendimi kontrol edilmiş hissediyorum" de. Ve sadece ikiniz için sabit zamanlar planlayın. Bu işe yaramazsa çift danışmanlığı da mantıklı olabilir. // Reci na primjer: "Osjećam se kontrolisano kad …" umjesto "Uvijek me kontrolišeš!" I planirajte stalno vrijeme samo za vas dvoje. Ako to ne pomogne, i savjetovanje za parove može imati smisla.'],
    ]),
    x: [
      C('extended_listening', 'Was ist Kerems Problem?', ['Seine Freundin ist sehr eifersüchtig.', 'Er hat keine Zeit für Kollegen.', 'Seine Freundin will sich trennen.'], 0),
      C('extended_listening', 'Was rät Frau Neumann NICHT?', ['sich sofort zu trennen', 'über Gefühle zu sprechen', 'feste Zeiten zu zweit zu planen'], 0),
      C('speaker_intention', 'Warum soll Kerem „Ich fühle mich …" sagen?', ['damit die Freundin sich nicht angegriffen fühlt', 'damit er recht hat', 'damit das Gespräch kürzer wird'], 0),
      I('dictation', 'Schreiben Sie den Satz.', ['Eifersucht hat oft mit Angst zu tun.'], { audio: 'Eifersucht hat oft mit Angst zu tun.' }),
    ],
  },
  8: {
    i: 'Family forms in Germany, Austria and Switzerland compared with your culture. // Almanya, Avusturya ve İsviçre\'de aile biçimleri ve kendi kültürünüzle karşılaştırma. // Oblici porodice u Njemačkoj, Austriji i Švicarskoj u poređenju s vašom kulturom.',
    v: [n('Großfamilie', 'f', 'die Großfamilien', 'extended family // geniş aile // velika porodica'), n('Kleinfamilie', 'f', 'die Kleinfamilien', 'nuclear family // çekirdek aile // uža porodica')],
    r: 'patchworkfamilie alleinerziehende ehe zusammenleben',
    rd: rd('Familie heute', 'culture', `
In Deutschland, Österreich und der Schweiz hat sich das Familienleben in den letzten fünfzig Jahren stark verändert. Die klassische Kleinfamilie – Vater, Mutter, zwei Kinder – gibt es zwar noch, aber sie ist längst nicht mehr die einzige Form.

Etwa jede fünfte Familie mit Kindern ist heute eine Einelternfamilie, meistens leben die Kinder bei der Mutter. Viele Paare leben zusammen, ohne zu heiraten, und auch Patchworkfamilien sind normal geworden. Seit 2017 dürfen in Deutschland auch gleichgeschlechtliche Paare heiraten, in Österreich seit 2019 und in der Schweiz seit 2022.

Typisch ist auch: Die Großeltern wohnen oft nicht im selben Haus, sondern in einer anderen Stadt. Viele Kinder gehen schon mit einem Jahr in die Kita, weil beide Eltern arbeiten. In der Türkei oder in Bosnien und Herzegowina spielen Großeltern im Alltag dagegen oft eine größere Rolle – sie kümmern sich um die Enkel, und man besucht sich häufig.

Trotz aller Veränderungen zeigen Umfragen: Für die meisten Menschen ist die Familie das Wichtigste im Leben – egal, wie sie aussieht.`,
      [['längst nicht mehr', 'by no means any longer // artık kesinlikle değil // odavno više ne'], ['die Einelternfamilie', 'single-parent family // tek ebeveynli aile // jednoroditeljska porodica'], ['gleichgeschlechtlich', 'same-sex // eşcinsel // istospolni'], ['die Kita', 'day-care centre // kreş // vrtić, jaslice'], ['die Umfrage', 'survey // anket // anketa']],
      [
        TF('Die klassische Kleinfamilie gibt es heute nicht mehr.', false),
        q('specific_information', 'Wo leben die Kinder in Einelternfamilien meistens?', ['bei der Mutter', 'bei den Großeltern', 'beim Vater'], 0),
        q('mc_comprehension', 'Warum gehen viele Kinder früh in die Kita?', ['weil beide Eltern arbeiten', 'weil die Großeltern im selben Haus wohnen', 'weil es Pflicht ist'], 0),
        q('main_idea', 'Was ist die Hauptaussage des letzten Absatzes?', ['Familie bleibt sehr wichtig, egal in welcher Form.', 'Familien werden immer kleiner.', 'Umfragen sind nicht zuverlässig.'], 0),
      ]),
    c: 'In Germany parents can take up to 14 months of parental leave (Elternzeit) with Elterngeld, shared between both parents. In Austria it is called Karenz. // Almanya\'da ebeveynler Elterngeld ile 14 aya kadar ebeveyn izni (Elternzeit) alabilir; izin iki ebeveyn arasında paylaşılır. Avusturya\'da buna Karenz denir. // U Njemačkoj roditelji mogu uzeti do 14 mjeseci roditeljskog odsustva (Elternzeit) uz Elterngeld, podijeljeno između oba roditelja. U Austriji se to zove Karenz.',
    x: [
      W('open_question', 'Compare family life in your country with Germany (60–90 words). Use obwohl, aber, dagegen or während. // Ülkenizdeki aile hayatını Almanya ile karşılaştırın (60–90 sözcük). // Uporedite porodični život u svojoj zemlji s Njemačkom (60–90 riječi).', 60, 90, ['grammar', 'vocabulary', 'coherence', 'task'],
        'In Bosnien leben die Großeltern oft in der Nähe und kümmern sich um die Kinder. In Deutschland wohnen sie dagegen häufig weit weg, deshalb gehen viele Kinder in die Kita. Bei uns besucht man sich fast jedes Wochenende, aber hier muss man Besuche oft planen. Ich finde beide Modelle gut: Die deutsche Familie ist unabhängiger, die bosnische Familie ist näher zusammen.',
        ['at least two differences // en az iki fark // najmanje dvije razlike', 'your own opinion // kendi görüşünüz // vaše mišljenje']),
      P('answer_spoken_question', { q: 'Wer gehört für Sie zur Familie?', model: 'Für mich gehören nicht nur meine Eltern und Geschwister zur Familie, sondern auch meine Tanten, Onkel und Cousinen. Und meine beste Freundin ist wie eine Schwester.' }),
    ],
  },
  9: {
    i: 'Write a letter to an advice column about a relationship problem. // Bir tavsiye köşesine ilişki sorunu hakkında mektup yazın. // Napišite pismo rubrici sa savjetima o problemu u vezi.',
    r: 'beziehung sich-streiten eifersuechtig vertrauen sich-aergern-ueber sich-kuemmern-um sich-sorgen-machen',
    x: [
      W('informal_email', 'Write to the advice column "Frag Frau Neumann" (120–150 words): describe a problem with a friend, partner or family member, say how you feel and ask for advice. Use at least four verbs with prepositions. // "Frag Frau Neumann" köşesine yazın (120–150 sözcük): bir arkadaş, partner ya da aile üyesiyle yaşadığınız sorunu anlatın, nasıl hissettiğinizi söyleyin ve tavsiye isteyin. En az dört edatlı fiil kullanın. // Pišite rubrici "Frag Frau Neumann" (120–150 riječi): opišite problem s prijateljem, partnerom ili članom porodice, recite kako se osjećate i tražite savjet. Koristite najmanje četiri glagola s prijedlogom.', 120, 150, ['grammar', 'vocabulary', 'coherence', 'task'],
        'Liebe Frau Neumann,\nich habe ein Problem mit meiner besten Freundin Sara. Wir kennen uns seit der Schule und haben früher alles zusammen gemacht. Seit sie einen neuen Freund hat, hat sie kaum noch Zeit für mich. Wenn ich mich mit ihr verabreden will, sagt sie fast immer ab. Letzte Woche hatte ich Geburtstag, und sie hat nicht einmal angerufen. Ich habe mich sehr darüber geärgert, aber ich habe nichts gesagt. Jetzt denke ich ständig an unseren Streit vom letzten Sommer und frage mich, ob sie noch meine Freundin sein will. Ich habe Angst vor einem Gespräch, weil ich sie nicht verlieren möchte. Was soll ich tun? Soll ich mit ihr sprechen oder einfach warten?\nIch freue mich auf Ihre Antwort.\nViele Grüße\nMelisa',
        ['greeting and closing for a letter // mektup selamlaması ve kapanışı // pozdrav i završetak pisma', 'problem, feelings and a question // sorun, duygular ve bir soru // problem, osjećanja i pitanje', 'four verbs with prepositions (correct case) // dört edatlı fiil (doğru hâl) // četiri glagola s prijedlogom (tačan padež)']),
      Z('multiple_blanks', 'Liebe Frau Neumann, ich ärgere mich oft ___ meinen Mann, weil er sich nicht ___ den Haushalt kümmert. Ich habe schon oft ___ ihm darüber gesprochen.', [['über', ['über', 'auf', 'an']], ['um', ['um', 'für', 'über']], ['mit', ['mit', 'zu', 'von']]]),
    ],
  },
  10: {
    i: 'Review: relationships, prepositional verbs, reflexive verbs. // Tekrar: ilişkiler, edatlı fiiller, dönüşlü fiiller. // Ponavljanje: odnosi, glagoli s prijedlozima, povratni glagoli.',
    r: 'beziehung ehe scheidung sich-trennen zusammenleben sich-vertragen sich-entschuldigen eifersuechtig vertrauen zuverlaessig',
    x: [
      M('word_matching', [['träumen', 'von + D'], ['sich freuen', 'auf + A'], ['Angst haben', 'vor + D'], ['sich kümmern', 'um + A'], ['sich streiten', 'mit + D']]),
      Z('multiple_blanks', 'Wir haben ___ gestern gestritten. Heute hat er sich ___ mir entschuldigt, und wir haben ___ wieder vertragen.', [['uns', ['uns', 'sich', 'euch']], ['bei', ['bei', 'mit', 'zu']], ['uns', ['uns', 'sich', 'mich']]]),
      C('case_selection', 'Sie hat sich in ___ Nachbarn verliebt.', ['ihren', 'ihrem', 'ihr'], 0),
      I('grammar_correction', 'Korrigieren Sie: Ich interessiere mich an Psychologie.', ['Ich interessiere mich für Psychologie.']),
      C('vocabulary_in_context', 'Er kontrolliert ständig ihr Handy. Er ist sehr ___.', ['eifersüchtig', 'zuverlässig', 'verständnisvoll'], 0),
      P('answer_spoken_question', { q: 'Worüber streiten Sie sich manchmal mit Ihrer Familie oder mit Freunden?', model: 'Mit meinem Bruder streite ich mich manchmal über Politik. Aber wir vertragen uns immer schnell wieder.' }),
    ],
  },
};
