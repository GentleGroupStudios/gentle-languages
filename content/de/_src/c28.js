const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  1: {
    i: 'Volunteering. // Gönüllülük. // Volontiranje.',
    v: [
      n('Ehrenamt', 'n', 'die Ehrenämter', 'voluntary work // gönüllü iş // volonterski rad'),
      w('ehrenamtlich', 'adjective', 'voluntary|unpaid // gönüllü // volonterski'),
      n('Verein', 'm', 'die Vereine', 'club|association // dernek, kulüp // udruženje|klub'),
      vb('sich engagieren', 'engagiert sich|engagierte sich|hat sich engagiert', 'to get involved // aktif olarak katılmak // angažovati se'),
      vb('spenden', 'spendet|spendete|hat gespendet', 'to donate // bağışlamak // donirati'),
      n('Freiwillige', 'm', 'die Freiwilligen', 'volunteer // gönüllü // volonter'),
      n('Tafel', 'f', 'die Tafeln', 'food bank|board // gıda bankası|yazı tahtası // banka hrane|tabla'),
      n('Mitglied', 'n', 'die Mitglieder', 'member // üye // član'),
      vb('unterstützen', 'unterstützt|unterstützte|hat unterstützt', 'to support // desteklemek // podržati'),
    ],
    r: 'helfen nachbar',
    s: [
      s('Sie engagiert sich seit Jahren ehrenamtlich bei der Tafel.', 'She has been volunteering at the food bank for years. // Yıllardır gıda bankasında gönüllü olarak çalışıyor. // Godinama volontira u banci hrane.', 'engagiert'),
      s('Meine Nachbarin ist seit zwanzig Jahren Mitglied im Kirchenchor.', 'My neighbour has been a member of the church choir for twenty years. // Komşum yirmi yıldır kilise korosunun üyesi. // Moja komšinica je već dvadeset godina članica crkvenog hora.', 'Mitglied'),
      s('Die Freiwilligen helfen beim Sortieren der Spenden.', 'The volunteers help sort the donations. // Gönüllüler bağışları ayırmaya yardım ediyor. // Volonteri pomažu u sortiranju donacija.', 'Freiwilligen'),
    ],
    x: [
      M('word_matching', [['das Ehrenamt', 'voluntary work // gönüllü iş // volonterski rad'], ['der Verein', 'club // dernek // udruženje'], ['spenden', 'to donate // bağışlamak // donirati'], ['das Mitglied', 'member // üye // član']]),
      C('vocabulary_in_context', 'Bei der ___ bekommen Menschen mit wenig Geld günstige Lebensmittel.', ['Tafel', 'Feuerwehr', 'Volkshochschule'], 0),
      K('word_categorization', [['Ehrenamt', ['Trainer im Fußballverein', 'Hausaufgabenhilfe', 'Freiwillige Feuerwehr']], ['bezahlte Arbeit', ['Verkäuferin im Supermarkt', 'Busfahrer', 'Lehrerin an der Schule']]]),
    ],
  },
  2: {
    i: 'Portrait of a volunteer. // Bir gönüllünün portresi. // Portret volonterke.',
    v: [n('Pate', 'm', 'die Paten', 'mentor|godparent // akıl hocası|vaftiz babası // mentor|kum'), vb('begleiten', 'begleitet|begleitete|hat begleitet', 'to accompany // eşlik etmek // pratiti')],
    r: 'ehrenamt ehrenamtlich sich-engagieren',
    rd: rd('Porträt einer Ehrenamtlichen', 'article', `
Jeden Dienstagnachmittag sitzt Gülsen Arslan (58) in der Stadtteilbibliothek in Duisburg-Marxloh und hilft Kindern bei den Hausaufgaben. Seit neun Jahren macht sie das – ehrenamtlich, ohne einen Cent dafür zu bekommen.

„Als ich 1987 aus Izmir hierherkam, hat mir niemand geholfen", erzählt sie. „Meine Kinder hatten in der Schule große Probleme, und ich konnte ihnen nichts erklären, weil mein Deutsch nicht gut genug war. Ich wollte, dass es anderen Familien besser geht."

Heute betreut sie jede Woche etwa acht Kinder – manche kommen aus Syrien, andere aus Rumänien, Bulgarien oder Bosnien. „Jeder bringt etwas anderes mit. Einer kann super rechnen, aber nicht lesen. Eine andere spricht vier Sprachen, aber hat keine Geduld." Gülsen lacht. „Mit Geduld kenne ich mich aus – ich habe vier Enkel."

Außerdem ist sie Patin für zwei junge Frauen, die neu in Deutschland sind. Sie begleitet sie zu Ämtern, zum Arzt und zu Elternabenden. „Manchmal erklärt man etwas, und plötzlich versteht man selbst, wie kompliziert das alles ist", sagt sie.

Warum macht sie das? „Man bekommt so viel zurück. Wenn ein Kind, das am Anfang nichts verstanden hat, plötzlich eine Zwei in Deutsch schreibt – das ist besser als jedes Gehalt."

In Deutschland engagieren sich knapp 29 Millionen Menschen ehrenamtlich – im Sport, in Kirchen und Moscheen, bei der Feuerwehr oder in der Nachbarschaftshilfe.`,
      [['betreuen', 'to look after // ilgilenmek, bakmak // brinuti se o'], ['sich auskennen mit', 'to know about // bir konuda bilgili olmak // razumjeti se u'], ['das Amt', 'public office // resmî daire // ured, institucija'], ['der Elternabend', 'parents\' evening // veli toplantısı // roditeljski sastanak'], ['knapp', 'just under // -e yakın, az farkla // nešto manje od']],
      [
        q('main_idea', 'Warum engagiert sich Gülsen?', ['Sie hatte selbst keine Hilfe und möchte, dass es anderen besser geht.', 'Sie bekommt dafür Geld.', 'Ihre Enkel gehen in die Bibliothek.'], 0),
        q('specific_information', 'Wie viele Kinder betreut Gülsen jede Woche?', ['etwa acht', 'vier', 'neun'], 0),
        TF('Gülsen ist auch Patin für zwei junge Frauen.', true),
        q('mc_comprehension', 'Was ist für Gülsen „besser als jedes Gehalt"?', ['der Erfolg eines Kindes', 'ein Dankesbrief', 'eine Medaille'], 0),
        q('contextual_vocabulary', '„Mit Geduld kenne ich mich aus" bedeutet:', ['Ich weiß, wie man geduldig ist.', 'Ich habe keine Geduld.', 'Ich kenne jemanden mit Namen Geduld.'], 0),
      ]),
    x: [
      W('summarization', 'Summarize Gülsen\'s volunteer work and her motivation in 4–5 sentences (50–70 words). // Gülsen\'in gönüllü çalışmasını ve motivasyonunu 4–5 cümlede özetleyin (50–70 sözcük). // Sažmite Gülseninov volonterski rad i motivaciju u 4–5 rečenica (50–70 riječi).', 50, 70, ['grammar', 'coherence', 'task'],
        'Gülsen Arslan hilft seit neun Jahren jeden Dienstag Kindern bei den Hausaufgaben. Außerdem begleitet sie zwei junge Frauen, die neu in Deutschland sind, zu Ämtern und zum Arzt. Sie macht das, weil sie selbst früher keine Hilfe hatte. Für sie ist der Erfolg der Kinder wichtiger als Geld.', []),
    ],
  },
  3: {
    i: 'jemand, niemand, etwas, nichts. // jemand, niemand, etwas, nichts. // jemand, niemand, etwas, nichts.',
    g: ['de-g-indefinite-pronouns', 'jemand (someone) and niemand (no one) refer to people; etwas (something) and nichts (nothing) to things. jemand/niemand can take case endings: Nom. jemand, Akk. jemand(en), Dat. jemand(em) – in spoken German usually without ending: Ich habe niemand gesehen. etwas/nichts never change. With adjectives: etwas Neues, nichts Besonderes (capitalized, -es); jemand Neues / jemand Nettes. Also: alle (everyone), man (one), jeder (everyone, singular). // jemand (biri) ve niemand (kimse) kişiler için; etwas (bir şey) ve nichts (hiçbir şey) şeyler için. jemand/niemand hâl eki alabilir: Akk. jemand(en), Dat. jemand(em) – konuşmada genelde eksiz. etwas/nichts değişmez. Sıfatla: etwas Neues, nichts Besonderes (büyük harf, -es); jemand Neues. // jemand (neko) i niemand (niko) odnose se na osobe; etwas (nešto) i nichts (ništa) na stvari. jemand/niemand mogu imati padežne nastavke: Akk. jemand(en), Dat. jemand(em) – u govoru obično bez nastavka. etwas/nichts se ne mijenjaju. S pridjevima: etwas Neues, nichts Besonderes (veliko slovo, -es); jemand Neues.',
      [['Hat jemand Zeit, am Samstag beim Fest zu helfen? – Niemand hat sich gemeldet.', 'Does anyone have time to help at the party on Saturday? – No one has volunteered. // Cumartesi şenlikte yardım edecek vakti olan var mı? – Kimse gönüllü olmadı. // Ima li neko vremena da u subotu pomogne na proslavi? – Niko se nije javio.']]],
    r: 'helfen ehrenamt',
    s: [
      s('Hat jemand Zeit, am Samstag zu helfen?', 'Does anyone have time to help on Saturday? // Cumartesi yardım edecek vakti olan var mı? // Ima li neko vremena da pomogne u subotu?', 'jemand'),
      s('Niemand hat etwas gesagt.', 'No one said anything. // Kimse bir şey söylemedi. // Niko nije ništa rekao.', 'Niemand'),
      s('Gibt es etwas Neues vom Verein? – Nein, nichts Besonderes.', 'Is there anything new from the club? – No, nothing special. // Dernekten yeni bir şey var mı? – Hayır, özel bir şey yok. // Ima li nešto novo iz udruženja? – Ne, ništa posebno.', 'etwas Neues'),
    ],
    x: [
      Z('multiple_blanks', 'Ich habe geklingelt, aber ___ hat aufgemacht. Kann mir ___ helfen? Ich habe heute noch ___ gegessen – ich habe Hunger! Hast du ___ Interessantes gehört?', [['niemand', ['niemand', 'nichts', 'jemand']], ['jemand', ['jemand', 'etwas', 'niemand']], ['nichts', ['nichts', 'niemand', 'etwas']], ['etwas', ['etwas', 'jemand', 'nichts']]]),
      K('word_categorization', [['Personen', ['jemand', 'niemand', 'jeder', 'alle']], ['Sachen', ['etwas', 'nichts', 'alles', 'vieles']]]),
      I('sentence_transformation', 'Verneinen Sie: Jemand hat angerufen.', ['Niemand hat angerufen.']),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Im Fernsehen kommt heute nichts Gutes.', 'Im Fernsehen kommt heute nichts gutes.', 'Im Fernsehen kommt heute nicht Gutes.'], 0),
    ],
  },
  4: {
    i: 'Joining a sports club. // Bir spor kulübüne üye olmak. // Učlanjenje u sportski klub.',
    v: [n('Mitgliedsbeitrag', 'm', 'die Mitgliedsbeiträge', 'membership fee // üyelik aidatı // članarina'), n('Probetraining', 'n', 'die Probetrainings', 'trial training // deneme antrenmanı // probni trening'), n('Mannschaft', 'f', 'die Mannschaften', 'team // takım // ekipa|tim')],
    r: 'verein mitglied',
    d: dl('Im Sportverein anmelden // Spor kulübüne kaydolmak // Upis u sportski klub', 'Ivana wants to register her son Luka (9) at a football club in Graz. // Ivana oğlu Luka\'yı (9) Graz\'daki bir futbol kulübüne kaydettirmek istiyor. // Ivana želi upisati sina Luku (9) u fudbalski klub u Grazu.', [
      ['Ivana', 'Grüß Gott! Mein Sohn möchte gern Fußball spielen. Kann er bei Ihnen mitmachen?', 'Hello! My son would like to play football. Can he join you? // Merhaba! Oğlum futbol oynamak istiyor. Sizde oynayabilir mi? // Dobar dan! Moj sin bi želio igrati fudbal. Može li igrati kod vas?'],
      ['Trainer', 'Klar! Wie alt ist er denn? Hat er schon mal in einer Mannschaft gespielt?', 'Sure! How old is he? Has he played in a team before? // Tabii! Kaç yaşında? Daha önce bir takımda oynadı mı? // Naravno! Koliko ima godina? Je li već igrao u nekoj ekipi?'],
      ['Ivana', 'Er ist neun. In einem Verein war er noch nie, aber er spielt jeden Tag im Park.', 'He\'s nine. He\'s never been in a club, but he plays in the park every day. // Dokuz yaşında. Hiç bir kulüpte olmadı ama her gün parkta oynuyor. // Ima devet godina. Nikad nije bio u klubu, ali svaki dan igra u parku.'],
      ['Trainer', 'Perfekt. Er kann am Mittwoch um 17 Uhr zum Probetraining kommen. Wenn es ihm gefällt, füllen Sie das Anmeldeformular aus.', 'Perfect. He can come to trial training on Wednesday at 5 pm. If he likes it, you fill in the registration form. // Harika. Çarşamba saat 17\'de deneme antrenmanına gelebilir. Hoşuna giderse kayıt formunu doldurursunuz. // Savršeno. Može doći na probni trening u srijedu u 17 sati. Ako mu se svidi, popunite formular za upis.'],
      ['Ivana', 'Was kostet der Mitgliedsbeitrag?', 'How much is the membership fee? // Üyelik aidatı ne kadar? // Koliko košta članarina?'],
      ['Trainer', 'Für Kinder 120 Euro im Jahr. Dazu kommen Trikot und Schuhe – aber Fußballschuhe haben wir auch gebrauchte, falls jemand welche braucht.', 'For children 120 euros a year. Plus kit and shoes – but we also have used football boots in case anyone needs some. // Çocuklar için yılda 120 Euro. Buna forma ve ayakkabı ekleniyor – ama ihtiyacı olan olursa ikinci el kramponlarımız da var. // Za djecu 120 eura godišnje. Uz to dres i kopačke – ali imamo i polovne kopačke, ako nekome trebaju.'],
      ['Ivana', 'Super. Und suchen Sie eigentlich noch Eltern, die mithelfen? Ich könnte zum Beispiel beim Kuchenverkauf helfen.', 'Great. And are you actually looking for parents to help? I could help with the cake sale, for example. // Harika. Bir de yardım edecek veli arıyor musunuz? Ben örneğin kek satışında yardım edebilirim. // Super. A tražite li možda roditelje koji bi pomagali? Ja bih npr. mogla pomoći na prodaji kolača.'],
      ['Trainer', 'Da sagen wir nie Nein! Ohne die Eltern läuft bei uns gar nichts.', 'We never say no to that! Without the parents nothing works here. // Buna asla hayır demeyiz! Veliler olmadan bizde hiçbir şey yürümez. // Tome nikad ne kažemo ne! Bez roditelja kod nas ništa ne ide.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Wann ist das Probetraining?', ['Mittwoch, 17 Uhr', 'Montag, 9 Uhr', 'Samstag, 17 Uhr'], 0),
      C('dialogue_comprehension', 'Was bietet Ivana an?', ['beim Kuchenverkauf zu helfen', 'Trainerin zu werden', 'neue Trikots zu kaufen'], 0),
      R('roleplay', 'Ask about joining a club (choir, sports, chess …). // Bir kulübe katılmayı sorun (koro, spor, satranç …). // Raspitajte se o učlanjenju u klub (hor, sport, šah …).', [
        ['Vereinsmitglied', 'Hallo! Interessieren Sie sich für unseren Chor?', 'Hello! Are you interested in our choir? // Merhaba! Koromuzla ilgileniyor musunuz? // Zdravo! Zanima li vas naš hor?'],
        LT(['Ja, ich singe gern. Wann probt der Chor, und muss ich Noten lesen können?', 'Chor? Nein.', 'Ja, ich bin.'], 0),
        ['Vereinsmitglied', 'Wir proben donnerstags um 19 Uhr. Noten lesen ist nicht nötig.', 'We rehearse on Thursdays at 7 pm. Reading music isn\'t necessary. // Perşembe saat 19\'da prova yapıyoruz. Nota okumak gerekmiyor. // Probamo četvrtkom u 19 sati. Čitanje nota nije potrebno.'],
        LT(['Super. Kann ich einfach mal zum Probetraining – äh, zur Probe kommen?', 'Ich kann nichts.', 'Donnerstag nie.'], 0),
      ]),
    ],
  },
  5: {
    i: 'einer, keiner, welche: indefinite pronouns replacing nouns. // einer, keiner, welche: isimlerin yerine geçen belgisiz zamirler. // einer, keiner, welche: neodređene zamjenice umjesto imenica.',
    g: ['de-g-indefinite-pronouns', 'To replace a noun with an indefinite article, use einer/eine/eins (positive) and keiner/keine/keins (negative) with the endings of der/die/das: Hast du einen Stift? – Ja, ich habe einen. / Nein, ich habe keinen. Brauchst du ein Ladekabel? – Ich habe eins. For plural and uncountable nouns use welche: Hast du Briefmarken? – Ja, ich habe welche. Gibt es noch Kaffee? – Ja, da ist noch welcher. // Belirsiz artikelli bir ismin yerine einer/eine/eins (olumlu) ve keiner/keine/keins (olumsuz) der/die/das ekleriyle kullanılır: Hast du einen Stift? – Ja, ich habe einen. / Nein, ich habe keinen. Çoğul ve sayılamayanlar için welche: Hast du Briefmarken? – Ja, ich habe welche. // Za zamjenu imenice s neodređenim članom koriste se einer/eine/eins (pozitivno) i keiner/keine/keins (negativno) s nastavcima der/die/das: Hast du einen Stift? – Ja, ich habe einen. / Nein, ich habe keinen. Za množinu i nebrojive imenice: welche: Hast du Briefmarken? – Ja, ich habe welche.',
      [['Braucht jemand Fußballschuhe? – Wir haben noch welche.', 'Does anyone need football boots? – We still have some. // Krampon isteyen var mı? – Bizde hâlâ var. // Treba li nekome kopački? – Imamo još.']]],
    r: 'stift',
    s: [
      s('Hast du einen Stift? – Ja, ich habe einen.', 'Do you have a pen? – Yes, I have one. // Kalemin var mı? – Evet, var. // Imaš li olovku? – Da, imam jednu.', 'einen'),
      s('Brauchst du eine Tasche? – Nein danke, ich habe schon eine.', 'Do you need a bag? – No thanks, I already have one. // Çantaya ihtiyacın var mı? – Hayır teşekkürler, zaten bir tane var. // Treba li ti torba? – Ne hvala, već imam jednu.', 'eine'),
      s('Gibt es noch Brötchen? – Ja, in der Küche sind noch welche.', 'Are there any rolls left? – Yes, there are still some in the kitchen. // Hâlâ ekmek var mı? – Evet, mutfakta hâlâ var. // Ima li još peciva? – Da, u kuhinji ih još ima.', 'welche'),
    ],
    x: [
      Z('multiple_blanks', 'Hast du ein Fahrrad? – Nein, ich habe ___. Hast du einen Regenschirm? – Ja, ich habe ___. Hast du Kinder? – Ja, ich habe ___.', [['keins', ['keins', 'keinen', 'keine']], ['einen', ['einen', 'eins', 'einer']], ['welche', ['welche', 'eins', 'einen']]]),
      C('case_selection', 'Wir brauchen noch Stühle. – Im Keller stehen noch ___.', ['welche', 'einer', 'keins'], 0),
      I('sentence_transformation', 'Antworten Sie negativ mit Pronomen: Hast du eine Idee?', ['Nein, ich habe keine.']),
      M('word_matching', [['ein Löffel (der)', 'einer / keiner'], ['eine Gabel (die)', 'eine / keine'], ['ein Messer (das)', 'eins / keins'], ['Teller (Plural)', 'welche / keine']]),
    ],
  },
  6: {
    i: 'Club life in Germany. // Almanya\'da dernek hayatı. // Život udruženja u Njemačkoj.',
    v: [n('Vereinsleben', 'n', '(kein Plural)', 'club life // dernek hayatı // život udruženja'), n('Schützenverein', 'm', 'die Schützenvereine', 'shooting club // atıcılık derneği // streljačko društvo'), w('gemeinnützig', 'adjective', 'non-profit // kamu yararına // neprofitni|opšte korisni')],
    r: 'verein mitglied ehrenamt',
    rd: rd('Das Vereinsleben', 'culture', `
„Drei Deutsche, ein Verein" – so lautet ein bekannter Witz. Und tatsächlich: In Deutschland gibt es über 600 000 eingetragene Vereine. Es gibt Sportvereine, Gesangsvereine, Kleingartenvereine, Karnevalsvereine, Schützenvereine und sogar Vereine für Menschen, die gern Gummienten sammeln.

Um einen Verein zu gründen, braucht man nur sieben Personen und eine Satzung. Viele Vereine sind „gemeinnützig", das heißt, sie arbeiten nicht für Gewinn, sondern für das Gemeinwohl. Dafür zahlen sie weniger Steuern.

Der größte Verein Deutschlands ist der FC Bayern München mit über 300 000 Mitgliedern. Aber typischer sind kleine Vereine im Dorf oder im Stadtteil, in denen jeder jeden kennt. Hier trainiert der Bäcker die Kinder, und die Zahnärztin organisiert das Sommerfest.

Für Neuankömmlinge ist ein Verein eine der besten Möglichkeiten, Kontakte zu knüpfen und Deutsch zu sprechen. Viele türkische und bosnische Familien haben eigene Kulturvereine gegründet, in denen Folklore, Sprache und Religion gepflegt werden. Gleichzeitig spielen ihre Kinder im örtlichen Fußballverein – zusammen mit allen anderen.

Allerdings haben viele Vereine heute Nachwuchsprobleme. Junge Menschen engagieren sich lieber spontan und für kurze Projekte als jahrelang im Vorstand.`,
      [['eingetragen', 'registered // tescilli // registrovan'], ['die Satzung', 'statutes // tüzük // statut'], ['das Gemeinwohl', 'common good // kamu yararı // opšte dobro'], ['Kontakte knüpfen', 'to make contacts // bağlantı kurmak // sklapati poznanstva'], ['der Nachwuchs', 'new generation // yeni kuşak // podmladak'], ['der Vorstand', 'board // yönetim kurulu // upravni odbor']],
      [
        q('specific_information', 'Wie viele Personen braucht man, um einen Verein zu gründen?', ['sieben', 'drei', 'hundert'], 0),
        q('mc_comprehension', 'Was bedeutet „gemeinnützig"?', ['Der Verein arbeitet für das Gemeinwohl, nicht für Gewinn.', 'Der Verein ist für alle kostenlos.', 'Der Verein gehört der Stadt.'], 0),
        TF('Der FC Bayern München ist ein typischer kleiner Verein.', false),
        q('main_idea', 'Welches Problem haben viele Vereine heute?', ['Es gibt zu wenig junge Leute, die sich langfristig engagieren.', 'Es gibt zu viele Mitglieder.', 'Sie bekommen kein Geld.'], 0),
      ]),
    x: [
      W('open_question', 'Are you (or would you like to be) a member of a club? Which one and why? (50–70 words) // Bir derneğin üyesi misiniz (veya olmak ister misiniz)? Hangisi ve neden? (50–70 sözcük) // Jeste li (ili biste htjeli biti) član nekog udruženja? Kojeg i zašto? (50–70 riječi)', 50, 70, ['grammar', 'task'],
        'Ich bin seit einem Jahr Mitglied in einem Laufverein. Wir treffen uns zweimal pro Woche im Park. Am Anfang kannte ich niemanden, aber jetzt habe ich dort gute Freunde. Außerdem spreche ich beim Laufen viel Deutsch. Im Herbst möchte ich mit dem Verein meinen ersten Halbmarathon laufen.', []),
    ],
  },
  7: {
    i: 'Neighbourhood help. // Komşu yardımlaşması. // Komšijska pomoć.',
    g: ['de-g-indefinite-pronouns', 'Listen for indefinite pronouns: jemand, niemand, etwas, nichts, einer, keiner, welche, alle, jeder. // Belgisiz zamirlere dikkat edin: jemand, niemand, etwas, nichts, einer, keiner, welche, alle, jeder. // Obratite pažnju na neodređene zamjenice: jemand, niemand, etwas, nichts, einer, keiner, welche, alle, jeder.',
      [['Jeder kann etwas, und keiner kann alles.', 'Everyone can do something, and nobody can do everything. // Herkes bir şey yapabilir ve kimse her şeyi yapamaz. // Svako može nešto, a niko ne može sve.']]],
    v: [n('Nachbarschaftshilfe', 'f', '(kein Plural)', 'neighbourhood help // komşu yardımlaşması // komšijska pomoć'), n('Aushang', 'm', 'die Aushänge', 'notice (on a board) // ilan // oglas (na tabli)')],
    r: 'nachbar helfen ehrenamtlich',
    d: dl('Nachbarschaftshilfe // Komşu yardımlaşması // Komšijska pomoć', 'Local radio: reporter Nina visits a neighbourhood help group in Bremen. // Yerel radyo: muhabir Nina Bremen\'de bir komşu yardımlaşma grubunu ziyaret ediyor. // Lokalni radio: reporterka Nina posjećuje grupu komšijske pomoći u Bremenu.', [
      ['Nina', 'Ich bin hier im Nachbarschaftstreff in Bremen-Gröpelingen. Herr Petrović, Sie haben die Gruppe gegründet. Wie kam es dazu?', 'I\'m here at the neighbourhood centre in Bremen-Gröpelingen. Mr Petrović, you founded the group. How did that come about? // Bremen-Gröpelingen\'deki mahalle buluşma yerindeyim. Bay Petrović, grubu siz kurdunuz. Nasıl oldu? // Ovdje sam u komšijskom centru u Bremen-Gröpelingenu. Gospodine Petroviću, vi ste osnovali grupu. Kako je do toga došlo?'],
      ['Herr Petrović', 'Während Corona haben wir gemerkt: Viele ältere Leute im Haus hatten niemanden, der für sie einkaufen konnte. Also habe ich einen Aushang gemacht: „Braucht jemand Hilfe?" Am ersten Tag haben sich zwölf Leute gemeldet.', 'During Covid we noticed: many older people in the building had no one who could shop for them. So I put up a notice: "Does anyone need help?" On the first day twelve people got in touch. // Korona sırasında fark ettik: Binadaki birçok yaşlının onlar için alışveriş yapacak kimsesi yoktu. Ben de bir ilan astım: "Yardıma ihtiyacı olan var mı?" İlk gün on iki kişi başvurdu. // Za vrijeme korone primijetili smo: mnogi stariji ljudi u zgradi nisu imali nikoga ko bi im išao u kupovinu. Pa sam okačio oglas: "Treba li nekome pomoć?" Prvog dana javilo se dvanaest ljudi.'],
      ['Nina', 'Und heute?', 'And today? // Ya bugün? // A danas?'],
      ['Herr Petrović', 'Heute sind wir über fünfzig. Jeder macht etwas anderes: Einer repariert Fahrräder, eine Studentin hilft bei Formularen, und Frau Yıldız kocht einmal im Monat für alle.', 'Today we\'re over fifty. Everyone does something different: one person repairs bikes, a student helps with forms, and Ms Yıldız cooks for everyone once a month. // Bugün elliyi aştık. Herkes farklı bir şey yapıyor: Biri bisiklet tamir ediyor, bir öğrenci form doldurmaya yardım ediyor, Yıldız Hanım da ayda bir herkese yemek yapıyor. // Danas nas je preko pedeset. Svako radi nešto drugo: jedan popravlja bicikle, jedna studentica pomaže s formularima, a gospođa Yıldız jednom mjesečno kuha za sve.'],
      ['Nina', 'Kostet das etwas?', 'Does it cost anything? // Bir ücreti var mı? // Košta li to nešto?'],
      ['Herr Petrović', 'Nein, nichts. Wer Werkzeug braucht, kann sich bei uns welches leihen. Und wer nichts zurückgeben kann, bekommt trotzdem Hilfe. Bei uns gilt: Jeder kann etwas, und keiner kann alles.', 'No, nothing. Anyone who needs tools can borrow some from us. And anyone who can\'t give anything back still gets help. Our rule is: everyone can do something, and nobody can do everything. // Hayır, hiçbir şey. Alete ihtiyacı olan bizden ödünç alabilir. Karşılığında bir şey veremeyen de yine yardım alır. Bizde kural şu: Herkes bir şey yapabilir ve kimse her şeyi yapamaz. // Ne, ništa. Ko treba alat, može ga posuditi kod nas. A ko ne može ništa vratiti, ipak dobije pomoć. Kod nas važi: svako može nešto, a niko ne može sve.'],
    ]),
    x: [
      C('extended_listening', 'Wie ist die Gruppe entstanden?', ['Während Corona hatten ältere Nachbarn niemanden zum Einkaufen.', 'Die Stadt hat sie gegründet.', 'Ein Verein hat Geld gespendet.'], 0),
      C('extended_listening', 'Wie viele Leute machen heute mit?', ['über fünfzig', 'zwölf', 'etwa zwanzig'], 0),
      Z('listen_complete', 'Jeder kann ___, und ___ kann alles.', [['etwas'], ['keiner']], null, { audio: 'Bei uns gilt: Jeder kann etwas, und keiner kann alles.' }),
      C('speaker_intention', 'Was will Herr Petrović mit dem Motto sagen?', ['Jeder kann helfen, niemand muss perfekt sein.', 'Nur Experten dürfen mitmachen.', 'Man muss für Hilfe bezahlen.'], 0),
    ],
  },
  8: {
    i: 'Who will join in? Asking for volunteers. // Kim katılır? Gönüllü aramak. // Ko će se priključiti? Traženje volontera.',
    v: [w('Wer macht mit?', 'phrase', 'Who\'s joining in? // Kim katılıyor? // Ko se priključuje?', { id: 'wer-macht-mit' }), w('Ich bin dabei!', 'phrase', 'I\'m in! // Ben varım! // Ja sam za!', { id: 'ich-bin-dabei' }), n('Helfer', 'm', 'die Helfer', 'helper // yardımcı // pomagač')],
    r: 'freiwillige sich-engagieren',
    x: [
      R('interactive_conversation', 'You organize a clean-up day in your neighbourhood. Ask your neighbours to join. // Mahallenizde bir temizlik günü düzenliyorsunuz. Komşularınızı katılmaya davet edin. // Organizujete dan čišćenja u komšiluku. Pozovite komšije da se priključe.', [
        LT(['Hallo zusammen! Am Samstag räumen wir den Spielplatz auf. Wer macht mit?', 'Samstag Spielplatz. Alle kommen!', 'Hat jemand nichts zu tun?'], 0),
        ['Nachbarin', 'Gute Idee! Um wie viel Uhr? Und brauchen wir etwas?', 'Good idea! What time? And do we need anything? // İyi fikir! Saat kaçta? Bir şey gerekiyor mu? // Dobra ideja! U koliko sati? Treba li nam nešto?'],
        LT(['Um zehn. Wenn jemand Handschuhe hat, bitte mitbringen. Müllsäcke haben wir schon.', 'Um zehn. Bringt nichts mit, außer alles.', 'Zehn. Ja.'], 0),
        ['Nachbar', 'Ich habe keine Handschuhe, aber ich kann Kaffee für alle mitbringen.', 'I don\'t have gloves, but I can bring coffee for everyone. // Eldivenim yok ama herkese kahve getirebilirim. // Nemam rukavice, ali mogu donijeti kafu za sve.'],
        LT(['Super, danke! Ich habe noch welche übrig, die kann ich dir geben.', 'Super, danke! Ich habe noch einen übrig Handschuhe.', 'Kaffee ist nicht nötig.'], 0),
      ]),
      P('answer_spoken_question', { q: 'Sie suchen Helfer für ein Straßenfest. Wie fragen Sie Ihre Nachbarn?', model: 'Liebe Nachbarn, am 15. Juni feiern wir unser Straßenfest. Wir suchen noch jemanden, der beim Aufbau hilft, und Leute, die einen Kuchen backen. Wer macht mit?' }),
    ],
  },
  9: {
    i: 'A notice for the community. // Topluluk için bir ilan. // Oglas za zajednicu.',
    g: ['de-g-indefinite-pronouns', 'Notices use indefinite pronouns to address everyone: Wer hat Lust …? Jemand, der …? Alle sind herzlich eingeladen. Wer etwas mitbringen möchte, … Falls jemand Fragen hat, … // İlanlar herkese seslenmek için belgisiz zamirler kullanır: Wer hat Lust …? Alle sind herzlich eingeladen. Falls jemand Fragen hat, … // Oglasi koriste neodređene zamjenice da se obrate svima: Wer hat Lust …? Alle sind herzlich eingeladen. Falls jemand Fragen hat, …',
      [['Alle sind herzlich eingeladen – jeder bringt etwas zu essen mit!', 'Everyone is warmly invited – everyone brings something to eat! // Herkes davetlidir – herkes yiyecek bir şey getirsin! // Svi su srdačno pozvani – svako donosi nešto za jelo!']]],
    r: 'aushang nachbarschaftshilfe wer-macht-mit',
    x: [
      W('short_message', 'Write a notice for your building (60–80 words): you want to start something together (e.g. a book exchange, a shared garden, a language café, help for older neighbours). Say what, when, where, and what people can bring. Use at least three indefinite pronouns. // Binanız için bir ilan yazın (60–80 sözcük): birlikte bir şey başlatmak istiyorsunuz (örn. kitap değişimi, ortak bahçe, dil kafesi, yaşlı komşulara yardım). Ne, ne zaman, nerede ve insanların ne getirebileceğini söyleyin. En az üç belgisiz zamir kullanın. // Napišite oglas za svoju zgradu (60–80 riječi): želite pokrenuti nešto zajedno (npr. razmjena knjiga, zajednička bašta, jezički kafić, pomoć starijim komšijama). Recite šta, kada, gdje i šta ljudi mogu donijeti. Koristite bar tri neodređene zamjenice.', 60, 80, ['grammar', 'clarity', 'task'],
        'Bücher-Tausch im Haus!\n\nLiebe Nachbarinnen und Nachbarn,\n\nhat jemand Bücher, die er nicht mehr liest? Ab Mai stellen wir ein Regal im Eingang auf. Jeder kann Bücher hineinstellen und andere mitnehmen – kostenlos! Wer möchte, kann auch Bücher in anderen Sprachen bringen. Am Samstag, 4. Mai, um 15 Uhr gibt es zum Start Kaffee und Kuchen im Hof. Alle sind herzlich eingeladen!\n\nFalls jemand Fragen hat: Familie Begović, 2. Stock.',
        ['what, when, where // ne, ne zaman, nerede // šta, kada, gdje', 'three indefinite pronouns // üç belgisiz zamir // tri neodređene zamjenice', 'friendly tone // samimi üslup // prijateljski ton']),
      Z('multiple_blanks', '___ sind herzlich eingeladen! Falls ___ Fragen hat, klingeln Sie bei uns. Wer ___ Leckeres backen möchte, ist willkommen.', [['Alle', ['Alle', 'Jeder', 'Niemand']], ['jemand', ['jemand', 'niemand', 'etwas']], ['etwas', ['etwas', 'nichts', 'jemand']]]),
    ],
  },
  10: {
    i: 'Review: getting involved, indefinite pronouns. // Tekrar: katılım, belgisiz zamirler. // Ponavljanje: angažman, neodređene zamjenice.',
    r: 'ehrenamt ehrenamtlich verein sich-engagieren spenden freiwillige mitglied tafel mitgliedsbeitrag nachbarschaftshilfe aushang gemeinnuetzig',
    x: [
      Z('multiple_blanks', 'Im Verein kennt ___ jeden. Hast du ein Trikot? – Nein, ich habe ___. Hast du Schienbeinschoner? – Ja, ich habe ___. Gibt es ___ Neues?', [['jeder', ['jeder', 'jemand', 'alle']], ['keins', ['keins', 'keinen', 'keine']], ['welche', ['welche', 'eins', 'einen']], ['etwas', ['etwas', 'jemand', 'nichts']]]),
      I('sentence_transformation', 'Antworten Sie mit Pronomen: Hast du einen Hammer? – Ja, …', ['Ja, ich habe einen.']),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Ich habe mit niemandem darüber gesprochen.', 'Ich habe mit nichts darüber gesprochen.', 'Ich habe mit keine darüber gesprochen.'], 0),
      M('definition_matching', [['das Ehrenamt', 'Arbeit ohne Bezahlung für andere'], ['der Mitgliedsbeitrag', 'Geld, das man jedes Jahr für den Verein zahlt'], ['die Tafel', 'Hier bekommen Bedürftige günstige Lebensmittel.'], ['gemeinnützig', 'nicht für Gewinn, sondern für alle']]),
      P('answer_spoken_question', { q: 'Wo würden Sie sich gern ehrenamtlich engagieren – und warum?', model: 'Ich würde gern bei der Hausaufgabenhilfe mitmachen. Als ich neu hier war, hat mir auch jemand geholfen, und jetzt möchte ich etwas zurückgeben.' }),
    ],
  },
};
