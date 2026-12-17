const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('./h');

module.exports = {
  1: {
    i: 'Social media words: posting, liking, sharing. // Sosyal medya sözcükleri: paylaşmak, beğenmek. // Riječi društvenih mreža: objaviti, lajkati, podijeliti.',
    v: [
      vb('posten', 'postet|postete|hat gepostet', 'to post // paylaşmak (gönderi) // objaviti'),
      vb('liken', 'likt|likte|hat gelikt', 'to like (on social media) // beğenmek // lajkati'),
      vb('teilen', 'teilt|teilte|hat geteilt', 'to share // paylaşmak|bölmek // podijeliti'),
      vb('folgen', 'folgt|folgte|ist gefolgt', 'to follow // takip etmek // pratiti'),
      n('Beitrag', 'm', 'die Beiträge', 'post|contribution // gönderi|katkı // objava|doprinos'),
      n('Follower', 'm', 'die Follower', 'follower // takipçi // pratilac', { f: 'Followerin' }),
      n('Kommentar', 'm', 'die Kommentare', 'comment // yorum // komentar'),
      n('Netzwerk', 'n', 'die Netzwerke', 'network // ağ // mreža'),
      n('Profil', 'n', 'die Profile', 'profile // profil // profil'),
      vb('blockieren', 'blockiert|blockierte|hat blockiert', 'to block // engellemek // blokirati'),
    ],
    r: 'foto handy app',
    s: [
      s('Sie hat ein Foto vom Urlaub gepostet, und schon hundert Leute haben es gelikt.', 'She posted a holiday photo, and a hundred people have already liked it. // Tatilden bir fotoğraf paylaştı ve yüz kişi şimdiden beğendi. // Objavila je fotografiju s odmora i već ju je lajkalo sto ljudi.', 'gepostet'),
      s('Ich folge vielen Kochkanälen.', 'I follow lots of cooking channels. // Birçok yemek kanalını takip ediyorum. // Pratim mnogo kanala o kuhanju.', 'folge'),
      s('Wer beleidigende Kommentare schreibt, wird blockiert.', 'Anyone who writes insulting comments gets blocked. // Hakaret içeren yorum yazan engellenir. // Ko piše uvredljive komentare, bude blokiran.', 'blockiert'),
    ],
    c: 'German speakers often use English social media verbs with German endings: posten, liken, followen, sharen (rare; teilen is usual). Participles: gepostet, gelikt (also geliked). // Almanca konuşanlar sosyal medyada İngilizce fiilleri Almanca eklerle kullanır: posten, liken, followen. Ortaçlar: gepostet, gelikt (geliked de görülür). // Govornici njemačkog često koriste engleske glagole s njemačkim nastavcima: posten, liken, followen. Participi: gepostet, gelikt (i geliked).',
    x: [
      M('word_matching', [['posten', 'to post // paylaşmak // objaviti'], ['folgen', 'to follow // takip etmek // pratiti'], ['blockieren', 'to block // engellemek // blokirati'], ['teilen', 'to share // paylaşmak // podijeliti']]),
      C('vocabulary_in_context', 'Unter meinem Video hat jemand einen netten ___ geschrieben.', ['Kommentar', 'Follower', 'Netzwerk'], 0),
      Z('verb_conjugation', 'Gestern habe ich ein Rezept ___ (posten), und meine Schwester hat es sofort ___ (teilen).', [['gepostet'], ['geteilt']]),
    ],
  },
  2: {
    i: 'Young people and smartphones. // Gençler ve akıllı telefonlar. // Mladi i pametni telefoni.',
    v: [n('Jugendliche', 'm', 'die Jugendlichen', 'young person|teenager // genç // mlada osoba|tinejdžer', { f: 'Jugendliche' }), n('Bildschirmzeit', 'f', '(kein Plural)', 'screen time // ekran süresi // vrijeme pred ekranom')],
    r: 'handy app netzwerk',
    rd: rd('Jugendliche und das Smartphone', 'article', `
Fast jeder Jugendliche in Deutschland zwischen 12 und 19 Jahren besitzt ein eigenes Smartphone. Laut der JIM-Studie verbringen sie im Durchschnitt mehr als drei Stunden pro Tag online – am Wochenende oft noch mehr.

Was machen sie dort? Am beliebtesten sind Messenger wie WhatsApp, gefolgt von Videoplattformen wie YouTube und TikTok. Instagram nutzen vor allem Mädchen, um Fotos zu teilen und Influencern zu folgen. Viele Jugendliche informieren sich auch über Nachrichten fast nur noch über soziale Medien.

Eltern und Lehrkräfte sehen das oft kritisch. Sie befürchten, dass die Jugendlichen weniger schlafen, sich schlechter konzentrieren und weniger Zeit mit Freunden „in echt" verbringen. Auch Cybermobbing ist ein großes Problem: Etwa jeder fünfte Jugendliche hat schon erlebt, dass falsche oder peinliche Informationen über ihn verbreitet wurden.

Die Jugendlichen selbst sehen es differenzierter. „Ohne Handy wäre ich total isoliert", sagt die 15-jährige Elif aus Bielefeld. „Alles, was in meiner Klasse passiert, wird im Gruppenchat besprochen." Trotzdem hat sie sich eine Grenze gesetzt: Abends um neun kommt das Handy in die Küche – eine Regel, die sie mit ihren Eltern zusammen gemacht hat.

Einige Schulen verbieten Handys inzwischen während des Unterrichts oder sogar in den Pausen. Ob das hilft, ist umstritten.`,
      [['besitzen', 'to own // sahip olmak // posjedovati'], ['befürchten', 'to fear // korkmak, endişe etmek // bojati se'], ['peinlich', 'embarrassing // utandırıcı // neugodan, sramotan'], ['verbreiten', 'to spread // yaymak // širiti'], ['umstritten', 'controversial // tartışmalı // sporan']],
      [
        q('specific_information', 'Wie viele Stunden sind Jugendliche im Durchschnitt pro Tag online?', ['mehr als drei', 'etwa eine', 'mehr als acht'], 0),
        q('mc_comprehension', 'Was befürchten Eltern und Lehrkräfte NICHT?', ['dass Jugendliche zu viel Sport machen', 'dass sie weniger schlafen', 'dass sie sich schlechter konzentrieren'], 0),
        TF('Elif hat mit ihren Eltern eine Handyregel gemacht.', true),
        q('main_idea', 'Welcher Satz fasst den Text am besten zusammen?', ['Smartphones sind für Jugendliche wichtig, bringen aber auch Probleme.', 'Alle Schulen verbieten Handys.', 'Jugendliche nutzen keine sozialen Medien mehr.'], 0),
        q('contextual_vocabulary', '„Ob das hilft, ist umstritten" bedeutet:', ['Die Meinungen dazu sind unterschiedlich.', 'Es hilft sicher.', 'Es hilft sicher nicht.'], 0),
      ]),
    x: [
      W('open_question', 'Should smartphones be banned in schools? Give your opinion with two reasons (60–80 words). // Akıllı telefonlar okullarda yasaklanmalı mı? İki nedenle görüşünüzü belirtin (60–80 sözcük). // Treba li zabraniti pametne telefone u školama? Iznesite mišljenje s dva razloga (60–80 riječi).', 60, 80, ['grammar', 'coherence', 'task'],
        'Ich finde, dass Handys im Unterricht verboten sein sollten. Erstens können sich die Schüler ohne Handy besser konzentrieren. Zweitens gibt es dann weniger Cybermobbing in der Schule. In den Pausen würde ich Handys aber erlauben, weil die Jugendlichen auch mit ihren Eltern kommunizieren müssen. Wichtig ist, dass Schulen den richtigen Umgang mit Medien unterrichten.', []),
    ],
  },
  3: {
    i: 'Relative clauses with prepositions: die App, mit der ich chatte. // Edatlı ilgi cümleleri: die App, mit der ich chatte. // Relativne rečenice s prijedlozima: die App, mit der ich chatte.',
    g: ['de-g-relative-clauses', 'If the verb in the relative clause needs a preposition, the preposition comes first, then the relative pronoun in the case the preposition requires: Das ist die App. Ich chatte mit der App. → Das ist die App, mit der ich chatte. Der Influencer, für den sie schwärmt … / Die Leute, mit denen ich spiele … (dative plural: denen). The verb goes to the end. // İlgi cümlesindeki fiil edat gerektiriyorsa önce edat, sonra edatın istediği hâlde ilgi zamiri gelir: Das ist die App, mit der ich chatte. Der Influencer, für den sie schwärmt … / Die Leute, mit denen ich spiele … (datif çoğul: denen). Fiil sona gider. // Ako glagol u relativnoj rečenici traži prijedlog, prvo dolazi prijedlog, pa relativna zamjenica u padežu koji prijedlog traži: Das ist die App, mit der ich chatte. Der Influencer, für den sie schwärmt … / Die Leute, mit denen ich spiele … (dativ množine: denen). Glagol ide na kraj.',
      [['Das ist die Gruppe, in der wir alle Termine besprechen.', 'That\'s the group in which we discuss all appointments. // Bu, tüm randevuları konuştuğumuz grup. // To je grupa u kojoj dogovaramo sve termine.']]],
    v: [vb('schwärmen für', 'schwärmt für|schwärmte für|hat geschwärmt für', 'to have a crush on|to rave about // hayranı olmak // biti oduševljen|zaljubljen u', { id: 'schwaermen-fuer' })],
    r: 'app follower beitrag',
    s: [
      s('Das ist die App, mit der ich jeden Tag mit meiner Familie chatte.', 'That\'s the app I chat with my family on every day. // Bu, ailemle her gün yazıştığım uygulama. // To je aplikacija preko koje svaki dan dopisujem s porodicom.', 'mit der'),
      s('Der Sänger, für den meine Tochter schwärmt, hat zwei Millionen Follower.', 'The singer my daughter has a crush on has two million followers. // Kızımın hayran olduğu şarkıcının iki milyon takipçisi var. // Pjevač za kojim moja kćerka luduje ima dva miliona pratilaca.', 'für den'),
      s('Die Freunde, mit denen ich online spiele, wohnen in ganz Europa.', 'The friends I play online with live all over Europe. // Çevrimiçi oyun oynadığım arkadaşlar Avrupa\'nın her yerinde yaşıyor. // Prijatelji s kojima igram online žive po cijeloj Evropi.', 'mit denen'),
    ],
    x: [
      Z('multiple_blanks', 'Das ist der Kanal, ___ ich am liebsten schaue. Die Influencerin, ___ ich dir erzählt habe, kommt aus Graz. Die Freunde, ___ ich chatte, sind alle aus dem Deutschkurs.', [['den', ['den', 'dem', 'der']], ['von der', ['von der', 'von die', 'von dem']], ['mit denen', ['mit denen', 'mit den', 'mit die']]]),
      I('sentence_transformation', 'Verbinden Sie: Das ist das Forum. Ich habe in dem Forum eine Frage gestellt.', ['Das ist das Forum, in dem ich eine Frage gestellt habe.']),
      C('case_selection', 'Die Plattform, auf ___ ich meine Fotos poste, ist kostenlos.', ['der', 'die', 'dem'], 0),
      I('grammar_correction', 'Korrigieren Sie: Der Kollege, mit den ich arbeite, ist sehr nett.', ['Der Kollege, mit dem ich arbeite, ist sehr nett.']),
    ],
  },
  4: {
    i: 'was and wo as relative pronouns. // İlgi zamiri olarak was ve wo. // was i wo kao relativne zamjenice.',
    g: ['de-g-relative-clauses-was-wo', 'was is used as a relative pronoun after alles, nichts, etwas, vieles, das (pronoun), after nominalized superlatives (das Beste, was …) and to refer to a whole clause: Er hat mein Foto geteilt, was mich gefreut hat. wo is used for places (and in colloquial German for times): die Stadt, wo ich lebe (= in der ich lebe); in dem Moment, wo … With city and country names, always wo: in Wien, wo ich studiert habe. // was; alles, nichts, etwas, vieles, das sonrası, isimleşmiş üstünlük sıfatları sonrası (das Beste, was …) ve tüm bir cümleye atıf için kullanılır: Er hat mein Foto geteilt, was mich gefreut hat. wo yerler için (ve günlük dilde zaman için): die Stadt, wo ich lebe. Şehir ve ülke adlarından sonra hep wo: in Wien, wo ich studiert habe. // was se koristi kao relativna zamjenica poslije alles, nichts, etwas, vieles, das, poslije poimeničenih superlativa (das Beste, was …) i kad se odnosi na cijelu rečenicu: Er hat mein Foto geteilt, was mich gefreut hat. wo za mjesta (i razgovorno za vrijeme): die Stadt, wo ich lebe. Uz imena gradova i zemalja uvijek wo: in Wien, wo ich studiert habe.',
      [['Nicht alles, was im Internet steht, ist wahr.', 'Not everything that\'s on the internet is true. // İnternette yazan her şey doğru değildir. // Nije sve što piše na internetu istina.']]],
    r: 'posten teilen',
    s: [
      s('Alles, was ich poste, sehen nur meine Freunde.', 'Only my friends see everything I post. // Paylaştığım her şeyi sadece arkadaşlarım görüyor. // Sve što objavim vide samo moji prijatelji.', 'was'),
      s('Ich zeige dir das Café, wo ich immer meine Videos schneide.', 'I\'ll show you the café where I always edit my videos. // Sana videolarımı hep kurguladığım kafeyi göstereyim. // Pokazat ću ti kafić gdje uvijek montiram svoje videe.', 'wo'),
      s('Sie hat sich bei mir bedankt, was ich sehr nett fand.', 'She thanked me, which I found very nice. // Bana teşekkür etti, ki bunu çok nazik buldum. // Zahvalila mi se, što mi je bilo jako lijepo.', 'was ich'),
      s('Das ist das Beste, was mir heute passiert ist.', 'That\'s the best thing that has happened to me today. // Bu, bugün başıma gelen en iyi şey. // To je najbolje što mi se danas desilo.', 'Beste'),
    ],
    x: [
      Z('multiple_blanks', 'Es gibt nichts, ___ sie nicht postet. Sie lebt in Zürich, ___ auch ihr Bruder wohnt. Sie hat 10 000 Follower, ___ ich unglaublich finde.', [['was', ['was', 'das', 'wo']], ['wo', ['wo', 'was', 'die']], ['was', ['was', 'die', 'das']]]),
      K('word_categorization', [['was', ['alles, …', 'nichts, …', 'das Schönste, …']], ['wo', ['in Berlin, …', 'die Stadt, …', 'das Land, …']]]),
      I('sentence_transformation', 'Verbinden Sie mit was: Er antwortet nie auf meine Nachrichten. Das ärgert mich.', ['Er antwortet nie auf meine Nachrichten, was mich ärgert.']),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Das ist etwas, was ich nie machen würde.', 'Das ist etwas, das wo ich nie machen würde.', 'Das ist etwas, wo ich nie machen würde.'], 0),
    ],
  },
  5: {
    i: 'Is that really true? Questioning fake news. // Bu gerçekten doğru mu? Sahte haberleri sorgulamak. // Je li to stvarno istina? Preispitivanje lažnih vijesti.',
    v: [n('Falschmeldung', 'f', 'die Falschmeldungen', 'false report|fake news // yalan haber // lažna vijest'), n('Quelle', 'f', 'die Quellen', 'source|spring // kaynak // izvor'), w('seriös', 'adjective', 'reputable|serious // güvenilir, ciddi // ozbiljan|pouzdan')],
    r: 'teilen beitrag netzwerk',
    d: dl('Stimmt das wirklich? // Bu gerçekten doğru mu? // Je li to stvarno istina?', 'Mother and son at the kitchen table. // Anne ve oğul mutfak masasında. // Majka i sin za kuhinjskim stolom.', [
      ['Mama (Sanela)', 'Hast du das gesehen? In der Familiengruppe steht, dass man ab nächstem Monat für WhatsApp bezahlen muss!', 'Have you seen this? It says in the family group that you\'ll have to pay for WhatsApp from next month! // Bunu gördün mü? Aile grubunda gelecek aydan itibaren WhatsApp için ödeme yapmak gerektiği yazıyor! // Jesi li vidio ovo? U porodičnoj grupi piše da će se od sljedećeg mjeseca morati plaćati WhatsApp!'],
      ['Tarik', 'Mama, das ist eine Falschmeldung. Die gibt es schon seit Jahren. Wer hat das geschickt?', 'Mum, that\'s fake news. It\'s been around for years. Who sent it? // Anne, bu yalan haber. Yıllardır dolaşıyor. Kim gönderdi? // Mama, to je lažna vijest. Kruži već godinama. Ko je to poslao?'],
      ['Mama (Sanela)', 'Tante Mevlida. Und sie hat es von jemandem, der bei einer Telefonfirma arbeitet.', 'Aunt Mevlida. And she got it from someone who works at a phone company. // Mevlida teyzen. O da bir telefon şirketinde çalışan birinden almış. // Tetka Mevlida. A ona je dobila od nekoga ko radi u telefonskoj firmi.'],
      ['Tarik', 'Das sagen sie immer. Schau mal: Gibt es eine Quelle? Einen Link zu einer seriösen Zeitung?', 'That\'s what they always say. Look: is there a source? A link to a reputable newspaper? // Hep öyle derler. Bak: Bir kaynak var mı? Güvenilir bir gazeteye bağlantı? // To uvijek kažu. Pogledaj: ima li izvora? Link na neke ozbiljne novine?'],
      ['Mama (Sanela)', 'Nein … nur viele Ausrufezeichen. Und am Ende steht: „Bitte an alle weiterleiten!"', 'No … just lots of exclamation marks. And at the end it says: "Please forward to everyone!" // Hayır… sadece bir sürü ünlem işareti. Sonunda da "Lütfen herkese iletin!" yazıyor. // Ne … samo puno uskličnika. A na kraju piše: "Molim proslijedite svima!"'],
      ['Tarik', 'Siehst du? Das ist typisch. Alles, was dich unter Druck setzt, ist verdächtig. Am besten googelst du kurz, bevor du etwas teilst.', 'See? That\'s typical. Anything that puts you under pressure is suspicious. Best to google it quickly before you share something. // Gördün mü? Bu tipik. Seni baskı altına alan her şey şüphelidir. En iyisi bir şey paylaşmadan önce kısaca Google\'da arat. // Vidiš? To je tipično. Sve što te stavlja pod pritisak je sumnjivo. Najbolje je da kratko proguglaš prije nego što nešto podijeliš.'],
      ['Mama (Sanela)', 'Du hast recht. Dann schreibe ich Tante Mevlida das jetzt auch – aber nett!', 'You\'re right. Then I\'ll write that to Aunt Mevlida too – but nicely! // Haklısın. O zaman ben de bunu Mevlida teyzene yazayım – ama kibarca! // U pravu si. Onda ću i ja to sad napisati tetki Mevlidi – ali lijepo!'],
    ]),
    x: [
      C('dialogue_comprehension', 'Woran erkennt Tarik die Falschmeldung?', ['keine Quelle, viele Ausrufezeichen, „an alle weiterleiten"', 'Sie kommt von der Tante.', 'Sie ist auf Deutsch.'], 0),
      C('dialogue_comprehension', 'Was rät Tarik seiner Mutter?', ['vor dem Teilen kurz zu recherchieren', 'die Gruppe zu verlassen', 'WhatsApp zu löschen'], 0),
      R('guided_conversation', 'A friend shares a dubious message. React politely. // Bir arkadaşınız şüpheli bir mesaj paylaşıyor. Kibarca tepki verin. // Prijatelj dijeli sumnjivu poruku. Reagujte pristojno.', [
        ['Freundin', 'Hast du gelesen? Zitronenwasser heilt Krebs! Das muss jeder wissen!', 'Have you read it? Lemon water cures cancer! Everyone needs to know! // Okudun mu? Limonlu su kanseri iyileştiriyor! Herkes bilmeli! // Jesi li pročitala? Voda s limunom liječi rak! To svi moraju znati!'],
        LT(['Hm, bist du sicher? Gibt es dafür eine seriöse Quelle?', 'Du bist dumm.', 'Super, ich teile es sofort.'], 0),
        ['Freundin', 'Na ja, es steht auf einer Seite, die viele Leute lesen.', 'Well, it\'s on a site that a lot of people read. // Şey, birçok kişinin okuduğu bir sitede yazıyor. // Pa, piše na stranici koju čita mnogo ljudi.'],
        LT(['Nicht alles, was viele Leute lesen, ist auch wahr. Lass uns mal nachschauen.', 'Nicht alles, das wo viele lesen, wahr.', 'Dann stimmt es bestimmt.'], 0),
      ]),
    ],
  },
  6: {
    i: 'The job of an influencer. // Influencer mesleği. // Posao influenserke.',
    g: ['de-g-relative-clauses-was-wo', 'Listen for was and wo: Alles, was ich zeige …; in Hamburg, wo ich wohne …; das Schönste, was … // was ve wo\'ya dikkat edin: Alles, was ich zeige …; in Hamburg, wo ich wohne … // Obratite pažnju na was i wo: Alles, was ich zeige …; in Hamburg, wo ich wohne …',
      [['Vieles, was man auf Instagram sieht, ist Werbung.', 'Much of what you see on Instagram is advertising. // Instagram\'da görülen şeylerin çoğu reklam. // Mnogo toga što se vidi na Instagramu je reklama.']]],
    v: [n('Influencerin', 'f', 'die Influencerinnen', 'influencer (female) // influencer (kadın) // influenserka'), n('Werbung', 'f', '(kein Plural)', 'advertising // reklam // reklama'), n('Kooperation', 'f', 'die Kooperationen', 'cooperation|partnership // iş birliği // saradnja')],
    r: 'follower posten beitrag',
    d: dl('Beruf: Influencerin // Meslek: Influencer // Zanimanje: influenserka', 'Radio feature: reporter Jan talks to Melis Aydın (28), a food influencer from Hamburg. // Radyo programı: muhabir Jan, Hamburglu yemek influencer\'ı Melis Aydın (28) ile konuşuyor. // Radijska reportaža: reporter Jan razgovara s Melis Aydın (28), food-influenserkom iz Hamburga.', [
      ['Jan', 'Melis, du hast 400 000 Follower. Kannst du davon leben?', 'Melis, you have 400,000 followers. Can you make a living from it? // Melis, 400 bin takipçin var. Bundan geçinebiliyor musun? // Melis, imaš 400.000 pratilaca. Možeš li od toga živjeti?'],
      ['Melis', 'Ja, seit zwei Jahren. Vorher war ich Bürokauffrau. Angefangen hat alles mit den Rezepten meiner Oma, die ich auf Instagram gepostet habe.', 'Yes, for two years now. Before that I was an office clerk. It all started with my grandma\'s recipes, which I posted on Instagram. // Evet, iki yıldır. Önceden büro elemanıydım. Her şey Instagram\'da paylaştığım anneannemin tarifleriyle başladı. // Da, već dvije godine. Prije sam bila uredska službenica. Sve je počelo s receptima moje nane, koje sam objavljivala na Instagramu.'],
      ['Jan', 'Wie verdienst du dein Geld?', 'How do you earn your money? // Paranı nasıl kazanıyorsun? // Kako zarađuješ novac?'],
      ['Melis', 'Vor allem durch Kooperationen mit Firmen. Aber ich mache nur Werbung für Produkte, die ich selbst benutze. Alles, was ich zeige, koche ich auch wirklich. Und Werbung muss man immer klar markieren – das ist Gesetz.', 'Mainly through partnerships with companies. But I only advertise products I use myself. Everything I show, I really cook. And advertising must always be clearly marked – that\'s the law. // Özellikle şirketlerle iş birlikleriyle. Ama sadece kendim kullandığım ürünlerin reklamını yapıyorum. Gösterdiğim her şeyi gerçekten pişiriyorum. Ve reklam her zaman açıkça belirtilmeli – bu yasa. // Prije svega kroz saradnju s firmama. Ali reklamiram samo proizvode koje sama koristim. Sve što pokažem, stvarno i skuham. A reklama se uvijek mora jasno označiti – to je zakon.'],
      ['Jan', 'Klingt nach einem Traumjob.', 'Sounds like a dream job. // Rüya gibi bir iş gibi duruyor. // Zvuči kao posao iz snova.'],
      ['Melis', 'Viele denken das. Aber ich arbeite oft sieben Tage die Woche: kochen, fotografieren, schneiden, Kommentare beantworten. Und es gibt auch Hasskommentare, was am Anfang sehr wehgetan hat.', 'Many people think so. But I often work seven days a week: cooking, taking photos, editing, answering comments. And there are hate comments too, which hurt a lot at the beginning. // Birçok kişi öyle düşünüyor. Ama sık sık haftada yedi gün çalışıyorum: yemek, fotoğraf, kurgu, yorumlara cevap. Bir de nefret yorumları var, ki başta çok canımı yaktı. // Mnogi tako misle. Ali često radim sedam dana u sedmici: kuham, fotografišem, montiram, odgovaram na komentare. A ima i komentara mržnje, što me na početku jako boljelo.'],
      ['Jan', 'Und was ist das Schönste an deinem Job?', 'And what\'s the best thing about your job? // Peki işinin en güzel yanı ne? // A šta je najljepše u tvom poslu?'],
      ['Melis', 'Wenn mir jemand schreibt: „Ich habe das Rezept meiner Mutter wiedergefunden, das ich als Kind gegessen habe." Das ist das Schönste, was ich mir vorstellen kann.', 'When someone writes to me: "I found my mother\'s recipe again that I ate as a child." That\'s the most wonderful thing I can imagine. // Biri bana "Çocukken yediğim annemin tarifini yeniden buldum." diye yazdığında. Hayal edebileceğim en güzel şey bu. // Kad mi neko napiše: "Ponovo sam našao majčin recept koji sam jeo kao dijete." To je najljepše što mogu zamisliti.'],
    ]),
    x: [
      C('extended_listening', 'Womit hat Melis angefangen?', ['mit den Rezepten ihrer Oma', 'mit Modevideos', 'mit Reisefotos'], 0),
      C('extended_listening', 'Was sagt Melis über Werbung?', ['Sie macht nur Werbung für Produkte, die sie selbst benutzt.', 'Sie macht keine Werbung.', 'Werbung muss man nicht markieren.'], 0),
      C('speaker_intention', 'Warum erzählt Melis von ihrer Arbeitswoche?', ['Sie will zeigen, dass der Job viel Arbeit ist.', 'Sie will sich beschweren.', 'Sie sucht eine Assistentin.'], 0),
      Z('listen_complete', 'Alles, ___ ich zeige, koche ich auch wirklich.', ['was'], null, { audio: 'Alles, was ich zeige, koche ich auch wirklich.' }),
    ],
  },
  7: {
    i: 'Privacy and data protection. // Gizlilik ve veri koruma. // Privatnost i zaštita podataka.',
    v: [
      n('Datenschutz', 'm', '(kein Plural)', 'data protection // veri koruma // zaštita podataka'),
      n('Privatsphäre', 'f', '(kein Plural)', 'privacy // özel hayat, mahremiyet // privatnost'),
      n('Einstellung', 'f', 'die Einstellungen', 'setting|attitude // ayar|tutum // postavka|stav'),
      vb('zustimmen', 'stimmt zu|stimmte zu|hat zugestimmt', 'to agree|to consent // onaylamak, kabul etmek // pristati|složiti se'),
      n('Cookie', 'n', 'die Cookies', 'cookie (web) // çerez // kolačić (web)'),
      vb('löschen', 'löscht|löschte|hat gelöscht', 'to delete // silmek // izbrisati'),
      w('öffentlich', 'adjective', 'public // herkese açık, kamusal // javan'),
    ],
    r: 'profil passwort benutzerkonto',
    s: [
      s('Ändere die Einstellungen, damit dein Profil nicht öffentlich ist.', 'Change the settings so that your profile isn\'t public. // Profilin herkese açık olmasın diye ayarları değiştir. // Promijeni postavke da tvoj profil ne bude javan.', 'Einstellungen'),
      s('Ich stimme nicht allen Cookies zu.', 'I don\'t accept all cookies. // Tüm çerezleri kabul etmiyorum. // Ne prihvatam sve kolačiće.', 'stimme'),
      s('Wie kann ich mein Konto endgültig löschen?', 'How can I permanently delete my account? // Hesabımı kalıcı olarak nasıl silebilirim? // Kako mogu trajno izbrisati svoj račun?', 'löschen'),
    ],
    x: [
      M('word_matching', [['der Datenschutz', 'data protection // veri koruma // zaštita podataka'], ['die Privatsphäre', 'privacy // mahremiyet // privatnost'], ['löschen', 'to delete // silmek // izbrisati'], ['öffentlich', 'public // herkese açık // javan']]),
      C('scenario_decision', 'Eine Webseite fragt: „Alle Cookies akzeptieren?" Sie möchten möglichst wenige Daten teilen. Was klicken Sie?', ['„Nur notwendige Cookies"', '„Alle akzeptieren"', 'Ich klicke nichts und schließe den Computer.'], 0),
      K('word_categorization', [['sicher', ['ein starkes Passwort', 'ein privates Profil', 'Zwei-Faktor-Anmeldung']], ['riskant', ['das Geburtsdatum als Passwort', 'die Adresse öffentlich posten', 'allen Cookies zustimmen']]]),
    ],
  },
  8: {
    i: 'Why Germans protect their data. // Almanlar verilerini neden korur. // Zašto Nijemci štite svoje podatke.',
    v: [n('Überwachung', 'f', '(kein Plural)', 'surveillance // gözetim // nadzor')],
    r: 'datenschutz privatsphaere',
    rd: rd('Warum Deutsche ihre Daten schützen', 'culture', `
Als Google 2010 sein Programm „Street View" in Deutschland startete, passierte etwas, was es in keinem anderen Land gab: Fast 250 000 Haushalte verlangten, dass ihr Haus unkenntlich gemacht wird. Auf der Karte sah man plötzlich ganze Straßen mit verpixelten Häusern.

Warum sind viele Deutsche beim Thema Daten so vorsichtig? Historiker nennen zwei Gründe. Im Nationalsozialismus wurden Listen und Daten benutzt, um Menschen zu verfolgen. Und in der DDR sammelte die Staatssicherheit, die „Stasi", Informationen über Millionen Bürger – oft mit Hilfe von Nachbarn, Kollegen und sogar Familienmitgliedern.

Daraus entstand die Idee der „informationellen Selbstbestimmung": Jeder soll selbst entscheiden, wer welche Daten über ihn hat. 1983 hat das Bundesverfassungsgericht dieses Recht offiziell anerkannt. Die europäische Datenschutz-Grundverordnung (DSGVO), die seit 2018 gilt, ist stark von deutschen Ideen beeinflusst.

Im Alltag merkt man das an vielen Stellen: Viele Deutsche zahlen lieber bar, Ärzte dürfen Befunde nicht einfach per E-Mail schicken, und an der Klingel steht oft nur ein Nachname. Kritiker sagen, der strenge Datenschutz macht die Digitalisierung langsamer. Für viele ist er aber ein wichtiger Teil der Freiheit.`,
      [['unkenntlich machen', 'to make unrecognizable // tanınmaz hâle getirmek // učiniti neprepoznatljivim'], ['verfolgen', 'to persecute|to follow // zulmetmek|takip etmek // progoniti'], ['die Selbstbestimmung', 'self-determination // kendi kaderini tayin // samoodređenje'], ['anerkennen', 'to recognize // tanımak, kabul etmek // priznati'], ['der Befund', 'medical result // tetkik sonucu // nalaz']],
      [
        q('specific_information', 'Wie viele Haushalte wollten ihr Haus bei Street View verpixeln lassen?', ['fast 250 000', 'etwa 2 500', 'über 2 Millionen'], 0),
        q('mc_comprehension', 'Welche historischen Gründe nennt der Text?', ['Nationalsozialismus und die Stasi in der DDR', 'die Erfindung des Internets', 'die Fußball-WM'], 0),
        TF('Die DSGVO gilt nur in Deutschland.', false),
        q('main_idea', 'Was ist die Hauptaussage?', ['Der starke Datenschutz in Deutschland hat historische Gründe.', 'Deutsche mögen keine Technik.', 'Google ist in Deutschland verboten.'], 0),
      ]),
    c: 'In Austria and Switzerland data protection is also strict, but the debate is less emotional. In Turkey, the KVKK law (2016) and in Bosnia and Herzegovina the Law on Personal Data Protection regulate privacy. // Avusturya ve İsviçre\'de de veri koruma sıkıdır ama tartışma daha az duygusaldır. Türkiye\'de KVKK (2016), Bosna-Hersek\'te Kişisel Verilerin Korunması Kanunu gizliliği düzenler. // U Austriji i Švicarskoj zaštita podataka je također stroga, ali je rasprava manje emotivna. U Turskoj privatnost uređuje zakon KVKK (2016), a u BiH Zakon o zaštiti ličnih podataka.',
    x: [
      W('argument', 'Is strict data protection more important than fast digitalization? Write your opinion (80–100 words) with arguments for both sides. // Sıkı veri koruma hızlı dijitalleşmeden daha mı önemli? Her iki taraf için argümanlarla görüşünüzü yazın (80–100 sözcük). // Je li stroga zaštita podataka važnija od brze digitalizacije? Napišite mišljenje (80–100 riječi) s argumentima za obje strane.', 80, 100, ['grammar', 'coherence', 'structure', 'task'],
        'Einerseits ist Datenschutz sehr wichtig. Daten, die einmal im Internet sind, kann man kaum löschen, und Firmen verdienen viel Geld mit unseren Informationen. Andererseits macht der strenge Datenschutz vieles kompliziert. In der Türkei kann ich zum Beispiel fast alles bei Behörden online erledigen, was in Deutschland oft noch nicht möglich ist.\n\nMeiner Meinung nach braucht man beides: klare Regeln für den Schutz der Privatsphäre, aber auch moderne digitale Angebote. Das Wichtigste ist, dass jeder selbst entscheiden kann, was mit seinen Daten passiert.',
        ['arguments for // lehte argümanlar // argumenti za', 'arguments against // aleyhte argümanlar // argumenti protiv', 'own opinion // kendi görüşünüz // vlastito mišljenje', 'connectors (einerseits/andererseits) // bağlaçlar // veznici']),
    ],
  },
  9: {
    i: 'Writing a forum comment. // Forum yorumu yazmak. // Pisanje komentara na forumu.',
    g: ['de-g-relative-clauses-was-wo', 'Forum posts often react to what others wrote: Ich stimme allem zu, was Lena geschrieben hat. Das Einzige, was mich stört, ist … In Graz, wo ich wohne, … // Forum gönderileri sık sık başkalarının yazdıklarına tepki verir: Ich stimme allem zu, was Lena geschrieben hat. Das Einzige, was mich stört, ist … // Objave na forumu često reaguju na ono što su drugi napisali: Ich stimme allem zu, was Lena geschrieben hat. Das Einzige, was mich stört, ist …',
      [['Das Einzige, was mich stört, sind die vielen Werbeanzeigen.', 'The only thing that bothers me is all the ads. // Beni rahatsız eden tek şey çok sayıdaki reklam. // Jedino što mi smeta su brojne reklame.']]],
    v: [n('Forum', 'n', 'die Foren', 'forum // forum // forum')],
    r: 'kommentar beitrag datenschutz',
    x: [
      W('short_message', 'Forum question: "Should parents post photos of their children online?" Write a reply (60–80 words). Use at least two relative clauses with was or wo. // Forum sorusu: "Ebeveynler çocuklarının fotoğraflarını internette paylaşmalı mı?" Bir cevap yazın (60–80 sözcük). was veya wo ile en az iki ilgi cümlesi kullanın. // Pitanje na forumu: "Trebaju li roditelji objavljivati fotografije djece na internetu?" Napišite odgovor (60–80 riječi). Koristite bar dvije relativne rečenice s was ili wo.', 60, 80, ['grammar', 'coherence', 'task'],
        'Ich finde, dass Eltern sehr vorsichtig sein sollten. Alles, was einmal im Netz ist, bleibt dort für immer. Kinder können noch nicht entscheiden, was mit ihren Bildern passiert. In meiner Familie, wo es viele kleine Kinder gibt, teilen wir Fotos nur in einer privaten Gruppe. Das Einzige, was ich okay finde, sind Fotos, auf denen man das Gesicht nicht sieht.',
        ['clear opinion // net görüş // jasno mišljenje', 'two relative clauses with was/wo // was/wo ile iki ilgi cümlesi // dvije relativne rečenice s was/wo', 'example // örnek // primjer']),
      Z('multiple_blanks', 'Ich stimme allem zu, ___ Lena geschrieben hat. In Linz, ___ ich wohne, gibt es dazu sogar einen Kurs.', [['was', ['was', 'das', 'wo']], ['wo', ['wo', 'was', 'die']]]),
    ],
  },
  10: {
    i: 'Review: social media and relative clauses. // Tekrar: sosyal medya ve ilgi cümleleri. // Ponavljanje: društvene mreže i relativne rečenice.',
    r: 'posten liken teilen folgen follower kommentar blockieren datenschutz privatsphaere einstellung loeschen falschmeldung quelle werbung',
    x: [
      Z('multiple_blanks', 'Das ist die Influencerin, ___ ich seit Jahren folge. Alles, ___ sie empfiehlt, kaufen ihre Fans. Sie lebt in Köln, ___ auch ihre Firma ist. Die Firma, ___ sie zusammenarbeitet, ist sehr bekannt.', [['der', ['der', 'die', 'den']], ['was', ['was', 'das', 'die']], ['wo', ['wo', 'was', 'in die']], ['mit der', ['mit der', 'mit die', 'mit dem']]]),
      I('sentence_transformation', 'Verbinden Sie: Das ist die Gruppe. Ich habe von der Gruppe viele Tipps bekommen.', ['Das ist die Gruppe, von der ich viele Tipps bekommen habe.']),
      C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Er hat mich blockiert, was ich nicht verstehe.', 'Er hat mich blockiert, das ich nicht verstehe.', 'Er hat mich blockiert, wo ich nicht verstehe.'], 0),
      M('definition_matching', [['die Falschmeldung', 'eine Nachricht, die nicht stimmt'], ['die Quelle', 'woher eine Information kommt'], ['blockieren', 'jemanden aus seinem Profil aussperren'], ['die Privatsphäre', 'der private Bereich eines Menschen']]),
      P('answer_spoken_question', { q: 'Welche sozialen Medien nutzen Sie, und wofür?', model: 'Ich nutze vor allem WhatsApp, mit dem ich mit meiner Familie in Bosnien chatte, und YouTube, wo ich Deutschvideos schaue.' }),
    ],
  },
};
