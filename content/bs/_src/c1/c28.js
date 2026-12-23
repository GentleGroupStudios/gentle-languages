// C1 c28 Digitalna kultura – Digital culture: neologisms, anglicisms, online register. Portals, people and comments are invented.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Internet language: hate speech, trolls, moderation, viral content, anonymity. // Internetsprache. // İnternet dili.',
    r: 'komentar algoritam influenser dezinformacija platforma objava privatnost viralan',
    v: [
      n('govor mržnje', 'm', null, 'hate speech // die Hassrede // nefret söylemi'),
      n('trol', 'm', 'trolovi', 'troll // der Troll // trol'),
      n('moderacija', 'f', null, 'moderation (of content) // die Moderation // moderasyon|içerik denetimi'),
      n('moderator', 'm', 'moderatori', 'moderator // der Moderator // moderatör', { n: 'f. moderatorica. // f. moderatorica. // Kadın: moderatorica.' }),
      n('lajk', 'm', 'lajkovi', 'like (on social media) // das Like // beğeni', { reg: 'informal', n: 'Formal: oznaka „sviđa mi se“. // Formell: oznaka „sviđa mi se“. // Resmî: oznaka „sviđa mi se“.' }),
      n('anonimnost', 'f', null, 'anonymity // die Anonymität // anonimlik'),
      n('mim', 'm', 'mimovi', 'meme // das Meme // mim|caps', { reg: 'informal', n: 'Also spelled meme (unadapted). // Auch meme. // meme diye de yazılır.' }),
      n('mamac za klikove', 'm', null, 'clickbait // der Klickköder // tık tuzağı', { n: 'Colloquial anglicism: klikbejt. // Umgangssprachlich: klikbejt. // Halk dilinde: klikbejt.' }),
      n('mjehur od sapunice', 'm', null, 'soap bubble (used for “filter bubble”: informacijski mjehur) // die Seifenblase (Filterblase) // sabun köpüğü (filtre balonu)', { id: 'informacijski-mjehur', n: 'Term: informacijski mjehur = filter bubble. // Begriff: Filterblase. // Terim: filtre balonu.' }),
    ],
    s: [
      s('Anonimnost na mrežama nekima daje hrabrost, a nekima izgovor za govor mržnje.', 'Anonymity online gives some people courage and others an excuse for hate speech. // Anonymität im Netz gibt manchen Mut, anderen eine Ausrede für Hassrede. // Ağdaki anonimlik bazılarına cesaret, bazılarına nefret söylemi için bahane verir.', 'govor mržnje'),
      s('Video je za dva dana postao viralan, iako ga je snimila jedna srednjoškolka.', 'The video went viral in two days, although a secondary-school girl recorded it. // Das Video ging in zwei Tagen viral … // Video iki günde viral oldu, oysa onu bir lise öğrencisi çekmişti.', 'postao viralan'),
    ],
    xa: 'o0 t1 d0',
    x: [
      M('definition_matching', [['trol', 'osoba koja namjerno provocira u komentarima'], ['moderacija', 'pregledanje i uklanjanje neprimjerenog sadržaja'], ['mamac za klikove', 'naslov koji obećava više nego što tekst daje'], ['govor mržnje', 'izražavanje koje podstiče mržnju prema grupi ljudi']], { i: I3.def }),
      K('word_categorization', [['formal // formell // resmî', ['moderacija', 'anonimnost', 'govor mržnje']], ['informal // informell // gayriresmî', ['lajk', 'mim', 'trol']]]),
      C('vocabulary_in_context', 'Naslov „Nećete vjerovati šta se desilo!“ tipičan je ___.', ['mamac za klikove', 'govor mržnje', 'informacijski mjehur'], 0),
      C('synonym_selection', 'mim ≈ ?', ['šaljiva slika koja se širi mrežom', 'zvanično saopćenje', 'naučni članak'], 0, { i: I3.syn }),
    ],
  },
  2: {
    i: 'Read an analytical article about hate speech online. // Lies einen Artikel über Hassrede im Netz. // İnternette nefret söylemi üzerine bir yazı okuyun.',
    v: [
      v('podsticati', 'verb', 'to incite|encourage // anstiften|fördern // kışkırtmak|teşvik etmek', { n: 'Also poticati. // Auch poticati. // poticati da denir.' }),
      n('sloboda izražavanja', 'f', null, 'freedom of expression // die Meinungsfreiheit // ifade özgürlüğü'),
    ],
    rd: rd2('Gdje prestaje sloboda izražavanja?', 'article',
      'Gotovo svaki portal i društvena mreža suočava se s istim problemom: ispod vijesti o osjetljivim temama brzo se pojavljuju komentari koji vrijeđaju, prijete ili podstiču mržnju prema određenim grupama – nacionalnim, vjerskim, etničkim, prema ženama, LGBT osobama, migrantima. Pitanje je ko je za to odgovoran i kako reagovati, a da se ne ugrozi sloboda izražavanja.\n\nSloboda izražavanja nije apsolutna. Međunarodni standardi ljudskih prava dozvoljavaju njeno ograničenje kada je to neophodno, naprimjer radi zaštite prava drugih. Krivični zakoni u Bosni i Hercegovini, kao i u većini evropskih zemalja, sankcionišu izazivanje nacionalne, rasne i vjerske mržnje. Ipak, granica između oštre, pa i uvredljive kritike i govora mržnje nije uvijek jasna, a pravni postupci su spori.\n\nZbog toga se teret u praksi često prebacuje na platforme i redakcije. Neke uvode stroža pravila komentarisanja, obaveznu registraciju ili potpuno ukidaju komentare. Kritičari upozoravaju da tada odluke o tome šta smije biti rečeno donose privatne kompanije i njihovi algoritmi, a ne sudovi. U Evropskoj uniji je zato usvojen Akt o digitalnim uslugama, koji velikim platformama propisuje obaveze transparentnosti i postupanja sa nezakonitim sadržajem.\n\nStručnjaci se uglavnom slažu da samo uklanjanje nije dovoljno. Potrebni su i medijska pismenost, brže reagovanje institucija i, možda najvažnije, kontragovor: javni glasovi koji mirno, argumentovano i bez vrijeđanja odgovaraju na mržnju.',
      [['ugroziti', 'to endanger|jeopardise // gefährden // tehlikeye atmak'], ['sankcionisati', 'to penalise // sanktionieren // yaptırım uygulamak'], ['teret', 'burden // die Last // yük'], ['ukinuti', 'to abolish // abschaffen // kaldırmak'], ['kontragovor', 'counter-speech // die Gegenrede // karşı söylem']],
      [
        qi('Šta je glavna tema članka?', ['kako se boriti protiv govora mržnje bez ugrožavanja slobode izražavanja', 'kako zaraditi na društvenim mrežama', 'historija interneta'], 0),
        qs('Šta krivični zakoni u BiH sankcionišu prema tekstu?', ['izazivanje nacionalne, rasne i vjerske mržnje', 'svaki negativan komentar', 'korištenje nadimaka'], 0),
        qm('Na šta upozoravaju kritičari strožih pravila platformi?', ['da privatne kompanije i algoritmi odlučuju umjesto sudova', 'da su komentari preskupi', 'da niko ne čita vijesti'], 0),
        qt('Prema tekstu, stručnjaci smatraju da je uklanjanje sadržaja sasvim dovoljno.', 1),
        qv('„Kontragovor“ u tekstu znači …', ['miran, argumentovan javni odgovor na mržnju', 'brisanje komentara', 'tužbu protiv portala'], 0),
      ]),
    x: [
      M('match_headings', [['1. pasus', 'problem komentara i pitanje odgovornosti'], ['2. pasus', 'pravne granice slobode izražavanja'], ['3. pasus', 'uloga platformi i regulacija'], ['4. pasus', 'šira rješenja']], { i: I3.head }),
      C('mc_comprehension', 'Why is it hard to apply the law, according to the text? // Warum ist die Rechtsanwendung schwierig? // Yasayı uygulamak neden zor?', ['the line between harsh criticism and hate speech is not always clear, and proceedings are slow // Grenze unklar, Verfahren langsam // sert eleştiri ile nefret söylemi arasındaki çizgi her zaman net değil ve süreçler yavaş', 'there are no laws // keine Gesetze // yasa yok', 'everyone agrees // alle sind sich einig // herkes hemfikir'], 0),
    ],
  },
  3: {
    i: 'Neologisms and anglicisms: adaptation (lajkati, šerovati, guglati), calques (preuzeti, objava) and Bosnian alternatives. // Neologismen und Anglizismen. // Yeni sözcükler ve İngilizce alıntılar.',
    r: 'posudjenica',
    v: [
      vb('lajkati', 'lajkam, lajkaš, lajkaju; lajkao', 'to like (a post) // liken // beğenmek', { id: 'lajkati' }),
      vb('šerovati', 'šerujem, šeruješ, šeruju; šerovao', 'to share (a post) // teilen // paylaşmak', { id: 'serovati' }),
      vb('guglati', 'guglam, guglaš, guglaju; guglao', 'to google // googeln // Google’da aramak', { id: 'guglati' }),
    ],
    s: [
      s('Objavu je za sat vremena lajkalo i šerovalo nekoliko stotina ljudi.', 'Within an hour several hundred people had liked and shared the post. // Innerhalb einer Stunde haben einige hundert Leute den Beitrag geliked und geteilt. // Gönderiyi bir saat içinde birkaç yüz kişi beğendi ve paylaştı.', 'lajkalo i šerovalo'),
      s('U službenom saopćenju umjesto „šerovati“ bolje je napisati „podijeliti“.', 'In an official statement, it is better to write “podijeliti” instead of “šerovati”. // In einer offiziellen Mitteilung besser „podijeliti“. // Resmî açıklamada “šerovati” yerine “podijeliti” yazmak daha iyidir.', 'bolje je napisati'),
    ],
    g: gn('bs-g-neologisms', 'Anglicisms enter Bosnian and are adapted: phonetically and orthographically (share → šer, šerovati; like → lajk, lajkati; google → guglati, selfie → selfi), morphologically (verbs take -ovati/-irati/-ati and full conjugation: šerujem, lajkam; nouns get gender and declension: lajk, lajka, lajkovi). Calques and native alternatives exist and are preferred in formal texts: podijeliti (share), objava (post), pratilac/pratiteljica (follower), sviđa mi se (like), pretraživati (search). Unadapted spellings (like, share) appear in quotes or italics. Choice is a matter of register, not of right vs. wrong. // Anglizismen werden lautlich, orthografisch und morphologisch angepasst (šerovati, lajkati, guglati); einheimische Alternativen und Lehnübersetzungen (podijeliti, objava, pratilac) bevorzugt in formellen Texten; Registerfrage. // İngilizce alıntılar ses, yazım ve biçim olarak uyarlanır (šerovati, lajkati, guglati); resmî metinlerde yerli karşılıklar (podijeliti, objava, pratilac) tercih edilir; bu bir üslup meselesidir.',
      [['Pratiteljice i pratioci stranice mogu podijeliti objavu.', 'The page’s followers can share the post. // Die Follower der Seite können den Beitrag teilen. // Sayfanın takipçileri gönderiyi paylaşabilir.']]),
    xa: 'o0 t1',
    x: [
      M('word_matching', [['šerovati', 'podijeliti'], ['lajk', 'oznaka „sviđa mi se“'], ['guglati', 'pretraživati na internetu'], ['post', 'objava']], { i: 'Match the anglicism with a formal alternative. // Anglizismus ↔ formelle Alternative. // Alıntıyı resmî karşılığıyla eşleştirin.' }),
      Z('verb_conjugation', 'Juče sam ___ (šerovati, 1sg m. perfect) tvoj tekst.', ['šerovao :: šerovao,šerujem,šerovan'], 'Yesterday I shared your text. // Gestern habe ich deinen Text geteilt. // Dün yazını paylaştım.'),
      Z('affix_exercise', 'Od „gugl“ glagol glasi: gugl___ (guglam, guglaš).', ['ati :: ati,ovati,irati'], 'From “gugl” the verb is guglati. // Von „gugl“: guglati. // “gugl”dan fiil: guglati.', { i: I3.aff }),
      I('sentence_transformation', 'Rewrite formally: “Lajkajte i šerujte naš post!” // Formell umschreiben. // Resmî biçimde yazın.', 'Označite objavu sa „sviđa mi se“ i podijelite je!|Podijelite našu objavu!|Označite našu objavu sa „sviđa mi se“ i podijelite je!'),
    ],
  },
  4: {
    i: 'Listen to an invented digital-rights expert. // Hör eine erfundene Expertin für digitale Rechte. // Uydurma bir dijital haklar uzmanını dinleyin.',
    r: 'licni-podaci',
    v: [
      n('digitalna prava', 'n', null, 'digital rights (pl.) // die digitalen Rechte // dijital haklar', { n: 'Plural noun phrase. // Plural. // Çoğul.' }),
    ],
    s: [
      s('Kada je usluga besplatna, često plaćamo ličnim podacima.', 'When a service is free, we often pay with personal data. // Wenn ein Dienst kostenlos ist, zahlen wir oft mit Daten. // Bir hizmet ücretsiz olduğunda çoğu zaman kişisel verilerimizle öderiz.', 'ličnim podacima'),
    ],
    xa: 'd0 t0',
    x: [
      C('extended_listening', 'What is the expert’s main argument? // Was ist ihr Hauptargument? // Uzmanın ana argümanı ne?', ['users should know what data they give and have real choices // Nutzer sollen wissen und wählen können // kullanıcılar hangi verileri verdiklerini bilmeli ve gerçek seçenekleri olmalı', 'the internet should be banned // Internet verbieten // internet yasaklanmalı', 'privacy no longer matters // Privatsphäre egal // gizlilik artık önemsiz'], 0, { i: LISTEN, a: 'Ovo je izmišljeno predavanje izmišljene stručnjakinje. – Često čujem: „Nemam šta kriti, neka gledaju.“ Ali privatnost nije pitanje krivice, nego kontrole. Kad je usluga besplatna, mi često plaćamo ličnim podacima: gdje smo, šta kupujemo, s kim razgovaramo. Problem nije u tome što firme prikupljaju podatke, nego u tome što korisnici najčešće ne znaju koliko i ne mogu stvarno birati. Uslove korištenja niko ne čita – i to nije lijenost, nego dizajn: dugački su i nejasni. Zato se zalažemo za jednostavna pravila: jasno reći šta se prikuplja, tražiti pristanak i omogućiti da se on lako povuče.' }),
      M('listen_match', [['„Nemam šta kriti.“', 'privatnost je pitanje kontrole'], ['besplatna usluga', 'plaćamo podacima'], ['uslovi korištenja', 'dugački i nejasni'], ['pristanak', 'mora se moći lako povući']], { i: LISTEN, a: 'Privatnost nije pitanje krivice, nego kontrole. Kad je usluga besplatna, plaćamo podacima. Uslovi korištenja su dugački i nejasni. Pristanak se mora moći lako povući.' }),
      C('speaker_intention', 'Why does she say “to nije lijenost, nego dizajn”? // Warum „nicht Faulheit, sondern Design“? // Neden “tembellik değil, tasarım” diyor?', ['to shift responsibility from users to the companies designing the terms // Verantwortung auf die Firmen verlagern // sorumluluğu kullanıcılardan şirketlere kaydırmak için', 'to praise the design // das Design loben // tasarımı övmek için', 'to blame users // Nutzer beschuldigen // kullanıcıları suçlamak için'], 0, { a: 'Uslove korištenja niko ne čita – i to nije lijenost, nego dizajn.' }),
      I('dictation', I3.listen, 'Privatnost nije pitanje krivice, nego kontrole.', { a: 'Privatnost nije pitanje krivice, nego kontrole.' }),
    ],
  },
  5: {
    i: 'Online register: abbreviations, emoji, informal syntax vs. formal communication online. // Online-Register. // Çevrim içi üslup.',
    v: [
      n('skraćenica', 'f', 'skraćenice', 'abbreviation // die Abkürzung // kısaltma'),
      v('bez veze', 'phrase', 'pointless|nonsense (colloquial) // sinnlos|Quatsch // saçma|boş', { reg: 'colloquial' }),
    ],
    s: [
      s('U grupnom chatu pisalo je samo „ok, vidimo se sutra, pozz“.', 'In the group chat it just said “ok, see you tomorrow, cheers”. // Im Gruppenchat stand nur „ok, bis morgen, Grüße“. // Grup sohbetinde sadece “tamam, yarın görüşürüz, selam” yazıyordu.', 'pozz'),
      s('Molimo korisnike da se u komentarima suzdrže od vrijeđanja.', 'We ask users to refrain from insults in the comments. // Wir bitten, auf Beleidigungen zu verzichten. // Kullanıcılardan yorumlarda hakaretten kaçınmalarını rica ediyoruz.', 'suzdrže od vrijeđanja'),
    ],
    g: gn('bs-g-colloquial-style', 'Online register ranges from chat to institutional posts. Informal online writing: no diacritics (sta, cao), abbreviations (pozz, nzm = ne znam, msm = mislim), emoji as tone markers, ellipsis and fragments (ok, sutra u 8?), anglicisms (sorry, lol), dialectal or slang forms. Institutional online communication (moderators, public bodies, companies) uses full sentences with diacritics, polite formulas (Molimo korisnike da …, Zahvaljujemo na razumijevanju), the impersonal or first person plural, and neutral vocabulary. Mixing is possible but should be intentional: a casual brand tone can seem friendly, but in a complaint or warning it seems unprofessional. // Online-Register: informell (keine diakritischen Zeichen, Abkürzungen wie pozz, nzm, Emojis, Fragmente, Anglizismen) vs. institutionell (vollständige Sätze, Höflichkeitsformeln, 1. Pl./unpersönlich). Mischung bewusst einsetzen. // Çevrim içi üslup: gayriresmî (aksan işaretsiz yazım, pozz, nzm gibi kısaltmalar, emojiler, eksik cümleler, alıntılar) ve kurumsal (tam cümleler, nezaket kalıpları, 1. çoğul/öznesiz). Karışım bilinçli olmalı.',
      [['Zahvaljujemo na razumijevanju i molimo vas da poštujete pravila zajednice.', 'Thank you for your understanding; please respect the community rules. // Danke für Ihr Verständnis … // Anlayışınız için teşekkür eder, topluluk kurallarına uymanızı rica ederiz.']]),
    xa: 'o1 t0',
    x: [
      I('sentence_transformation', 'Rewrite as a moderator’s formal notice: “ej ljudi, bez vrijeđanja molim vas, inace brisem!!” // Als formelle Moderationsnotiz. // Resmî moderatör uyarısı olarak yazın.', 'Molimo korisnike da se suzdrže od vrijeđanja; u suprotnom ćemo komentare ukloniti.|Molimo korisnike da se suzdrže od vrijeđanja. Komentari s uvredama bit će uklonjeni.|Molimo vas da se suzdržite od vrijeđanja; u suprotnom će komentari biti uklonjeni.'),
      C('correct_sentence_selection', 'Which fits a public institution’s Facebook post? // Was passt für eine Behörde? // Bir kamu kurumunun gönderisine hangisi uyar?', ['Obavještavamo građane i građanke da šalter sutra ne radi.', 'Ljudi, sutra ne radimo, sorry 😅', 'Sutra zatvoreno lol.'], 0),
      M('word_matching', [['nzm', 'ne znam'], ['msm', 'mislim'], ['pozz', 'pozdrav'], ['sta', 'šta']], { i: 'Match the chat abbreviation with the full form. // Chat-Abkürzung ↔ Vollform. // Sohbet kısaltmasını tam biçimiyle eşleştirin.' }),
      C('tense_selection', 'Formal register: Molimo korisnike da se ___ od vrijeđanja.', ['suzdrže', 'suzdržavali su', 'suzdržat će'], 0),
    ],
  },
  6: {
    i: 'Moderating comments: a newsroom meeting (invented portal). // Kommentare moderieren (erfundenes Portal). // Yorum moderasyonu (uydurma portal).',
    v: [
      v('ukloniti komentar', 'phrase', 'to remove a comment // einen Kommentar entfernen // yorumu kaldırmak'),
      n('pravila zajednice', 'n', null, 'community rules (pl.) // die Community-Regeln // topluluk kuralları', { n: 'Plural. // Plural. // Çoğul.' }),
    ],
    d: dl('Šta brišemo? // Was löschen wir? // Neyi siliyoruz?', 'Three editors of the invented portal “Most info” discuss comments under a news story. // Drei Redakteure des erfundenen Portals diskutieren. // Uydurma portalın üç editörü tartışıyor.', [
      ['Lejla', 'Ispod teksta o migrantima imamo tristo komentara. Dio je čista mržnja, to brišem bez razmišljanja.', 'Under the article on migrants we have three hundred comments. Some are pure hatred – I delete those without thinking. // Dreihundert Kommentare … reiner Hass, lösche ich. // Göçmenlerle ilgili yazının altında üç yüz yorum var. Bir kısmı düpedüz nefret, onları düşünmeden siliyorum.'],
      ['Adnan', 'Slažem se za prijetnje i vrijeđanje. Ali neki ljudi samo kritikuju politiku vlasti, oštro, ali bez uvreda. To ne smijemo brisati.', 'I agree about threats and insults. But some people are just criticising government policy – harshly, but without insults. We mustn’t delete that. // Kritik an der Politik dürfen wir nicht löschen. // Tehdit ve hakaret konusunda katılıyorum. Ama bazıları sadece hükümet politikasını sert ama hakaretsiz eleştiriyor. Onları silemeyiz.'],
      ['Marija', 'A šta s ironičnim komentarima? „Baš lijepo, još gostiju.“ To može biti i bezazleno i otrovno.', 'And what about ironic comments? “How lovely, more guests.” That can be harmless or poisonous. // Und ironische Kommentare? … harmlos oder giftig. // Peki ironik yorumlar? “Ne güzel, daha çok misafir.” Bu hem zararsız hem zehirli olabilir.'],
      ['Lejla', 'Gledajmo kontekst. Ako je cijela nit puna mržnje, ironija je dio toga. Ako nije, ostavljamo.', 'Let’s look at the context. If the whole thread is full of hate, the irony is part of it. If not, we leave it. // Kontext beachten … // Bağlama bakalım. Bütün başlık nefretle doluysa ironi de bunun parçası. Değilse bırakıyoruz.'],
      ['Adnan', 'I napišimo jasno pravila zajednice, da ljudi znaju zašto im je komentar uklonjen.', 'And let’s write clear community rules so that people know why their comment was removed. // Und klare Community-Regeln … // Topluluk kurallarını da açıkça yazalım ki insanlar yorumlarının neden kaldırıldığını bilsin.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What does Adnan want to protect? // Was will Adnan schützen? // Adnan neyi korumak istiyor?', ['harsh but non-insulting political criticism // scharfe, nicht beleidigende Kritik // sert ama hakaretsiz siyasi eleştiriyi', 'all comments // alle Kommentare // tüm yorumları', 'anonymous threats // anonyme Drohungen // anonim tehditleri'], 0),
      C('scenario_decision', 'A comment says: “Ovakve kao ti treba protjerati iz grada.” What should a moderator do according to the editors’ logic? // Was tun? // Ne yapmalı?', ['remove it – it is a threat/exclusion aimed at a person // entfernen – Drohung // kaldırmalı – kişiye yönelik bir tehdit/dışlama', 'leave it – it is political criticism // stehen lassen // bırakmalı – siyasi eleştiri', 'reply with an insult // beleidigen // hakaretle cevap vermeli'], 0),
      R('roleplay', 'You are a moderator. A user complains that their comment was deleted. Explain the community rule politely, distinguish criticism from insult and offer a way to repost. // Erkläre die Regel höflich. // Kuralı nazikçe açıklayın.', [
        ['Korisnik', 'Zašto ste mi obrisali komentar? Ovo je cenzura!', 'Why did you delete my comment? This is censorship! // Warum gelöscht? Zensur! // Yorumumu neden sildiniz? Bu sansür!'],
        ['Ti', '…', true],
        ['Korisnik', 'Pa samo sam rekao da je ministar idiot.', 'Well, I only said the minister is an idiot. // Ich habe nur gesagt, der Minister ist ein Idiot. // Sadece bakan aptal dedim.'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Culture: Bosnian internet humour. // Kultur: bosnischer Internethumor. // Kültür: Bosna internet mizahı.',
    v: [
      n('zafrkancija', 'f', null, 'joking around|banter (colloquial) // die Blödelei // dalga geçme|şaka (gündelik)', { reg: 'colloquial', n: 'Colloquial; avoid in formal speech. // Umgangssprachlich; nicht in formellen Texten. // Gündelik; resmî dilde kullanmayın.' }),
      n('sprdnja', 'f', null, 'mockery // der Spott // alay'),
    ],
    c: 'Humour is a prominent part of Bosnian online culture. Memes and short videos often play with dialect, everyday absurdities (bureaucracy, queues, power cuts, politics), the contrast between local and Western habits, and life in the diaspora. Self-irony – laughing at one’s own situation – is especially common and is often linked to an older tradition of black humour and jokes, including the well-known Mujo and Haso jokes. At the same time, humour can slide into mockery of particular groups, so the line between satire and hate speech is also discussed in online communities. (General description; no specific pages or accounts named.) // Humor ist ein wichtiger Teil der bosnischen Online-Kultur: Memes und Kurzvideos spielen mit Dialekt, Alltagsabsurditäten (Bürokratie, Schlangen, Stromausfälle, Politik), dem Gegensatz von lokalen und westlichen Gewohnheiten und dem Leben in der Diaspora. Selbstironie ist besonders verbreitet und knüpft an eine ältere Tradition des schwarzen Humors und der Witze an, darunter die bekannten Mujo-und-Haso-Witze. Humor kann jedoch in Spott über Gruppen abgleiten. (Allgemein; keine Seiten genannt.) // Mizah, Bosna çevrim içi kültürünün önemli bir parçasıdır: mimler ve kısa videolar şive, gündelik saçmalıklar (bürokrasi, kuyruklar, elektrik kesintileri, siyaset), yerel ve Batılı alışkanlıklar arasındaki zıtlık ve gurbet hayatıyla oynar. Özellikle öz-ironi yaygındır ve ünlü Mujo ile Haso fıkraları dahil eski bir kara mizah geleneğine bağlanır. Aynı zamanda mizah belirli gruplarla alay etmeye kayabilir. (Genel açıklama; belirli sayfa adı verilmedi.)',
    s: [
      s('Najbolji mimovi su oni u kojima se smijemo sami sebi.', 'The best memes are the ones in which we laugh at ourselves. // Die besten Memes sind die, in denen wir über uns selbst lachen. // En iyi mimler kendimize güldüğümüz mimlerdir.', 'smijemo sami sebi'),
    ],
    xa: 't0 r0',
    x: [
      C('main_idea', 'Which feature of Bosnian internet humour is highlighted most? // Welches Merkmal wird betont? // En çok hangi özellik vurgulanıyor?', ['self-irony // Selbstironie // öz-ironi', 'politeness // Höflichkeit // nezaket', 'technical jargon // Fachjargon // teknik jargon'], 0),
      C('mc_comprehension', 'A meme shows a queue at an office with the caption “Rekli su da je sistem pao. Prije tri dana.” What does it target? // Worauf zielt es? // Neyi hedefliyor?', ['bureaucratic inefficiency, with irony // Bürokratie, ironisch // bürokratik verimsizliği, ironiyle', 'a particular ethnic group // eine Volksgruppe // belirli bir etnik grubu', 'computer science // Informatik // bilgisayar bilimini'], 0, { i: I3.imp }),
      W('open_question', 'Where is the line between satire and mockery of a group? Give an example of each (invented) and explain (80–110 words). // Grenze zwischen Satire und Spott? // Hiciv ile alay arasındaki sınır nerede?', 80, 110, 'Satira, po mom mišljenju, cilja one koji imaju moć ili ponašanje koje se može promijeniti: političare, institucije, birokratiju, pa i nas same. Kad izmišljeni mim prikazuje ministra koji presijeca vrpcu na mostu koji vodi u ništa, to je satira. Sprdnja s grupom cilja ljude zbog onoga što jesu – porijekla, vjere, izgleda – i ne kritikuje ništa, nego samo ponižava. Mim koji se ruga naglasku neke manjine nije hrabar, nego jeftin. Granica nije uvijek oštra, ali dobro pitanje glasi: ko je meta i ko se smije?', ck3('bal', 'nuance', 'len'), { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  8: {
    i: 'Write an essay on digital ethics (280–330 words). // Essay über digitale Ethik. // Dijital etik üzerine deneme.',
    v: [
      n('digitalna etika', 'f', null, 'digital ethics // die digitale Ethik // dijital etik'),
      v('s jedne strane … s druge strane', 'phrase', 'on the one hand … on the other // einerseits … andererseits // bir yandan … öte yandan', { id: 's-jedne-strane-s-druge-c1' }),
    ],
    s: [
      s('Pitanje nije da li regulisati platforme, nego kako to učiniti, a da se ne ugrozi sloboda izražavanja.', 'The question is not whether to regulate platforms but how to do it without endangering freedom of expression. // Die Frage ist nicht ob, sondern wie … // Soru platformları düzenleyip düzenlememek değil, ifade özgürlüğünü tehlikeye atmadan bunu nasıl yapmak.', 'nego kako to učiniti'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write an argumentative essay (280–330 words): “Treba li zabraniti anonimne komentare na portalima?” Present arguments on both sides, use at least two formal alternatives to anglicisms, hedge your claims and reach a qualified conclusion. No invented statistics. // Essay (280–330 Wörter). // Deneme (280–330 kelime).', 280, 330,
        'Treba li zabraniti anonimne komentare na portalima?\n\nIspod mnogih vijesti na našim portalima komentari su postali mjesto vrijeđanja, prijetnji i govora mržnje. Zato se sve češće predlaže radikalno rješenje: zabraniti anonimnost i obavezati korisnike da komentarišu pod pravim imenom. Takav prijedlog ima određenu logiku, ali i ozbiljne slabosti.\n\nS jedne strane, anonimnost nekima olakšava da govore ono što nikada ne bi rekli licem u lice. Kad bi ime i prezime stajali ispod svakog komentara, vjerovatno bi bilo manje uvreda, a odgovornost bi bila jasnija. Portali bi lakše sarađivali s institucijama u slučajevima prijetnji.\n\nS druge strane, anonimnost štiti i one kojima je potrebna: zviždače, žrtve nasilja, pripadnike manjina ili ljude koji kritikuju lokalne moćnike u malim sredinama, gdje se svi poznaju. Osim toga, iskustva s društvenim mrežama na kojima ljudi pišu pod pravim imenom upućuju na to da ni to ne sprečava mržnju u potpunosti. Na kraju, obavezna registracija znači i prikupljanje ličnih podataka, što otvara nova pitanja privatnosti.\n\nČini mi se da je zabrana prejaka mjera za problem koji se može rješavati i na druge načine: jasnim pravilima zajednice, dosljednom moderacijom, mogućnošću da korisnici prijave sporne komentare i bržim reagovanjem nadležnih organa u slučajevima prijetnji. Portali koji ozbiljno ulažu u moderaciju pokazuju da se ton rasprave može popraviti i bez ukidanja anonimnosti.\n\nZaključno, anonimnost nije uzrok mržnje, nego okolnost koja je olakšava. Umjesto da je zabranimo, trebali bismo graditi kulturu komentarisanja u kojoj se mržnja ne isplati – ni anonimno, ni pod punim imenom.',
        ck3('bal', 'counter', 'nuance', 'len'), { rubric: ['task', 'structure', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  9: {
    i: 'Debate social-media regulation. // Debatte über die Regulierung sozialer Medien. // Sosyal medya düzenlemesi üzerine münazara.',
    v: [
      v('dozvolite mi da se ne složim', 'phrase', 'allow me to disagree // erlauben Sie mir zu widersprechen // izninizle katılmıyorum', { reg: 'formal' }),
      v('to je samo pola priče', 'phrase', 'that’s only half the story // das ist nur die halbe Wahrheit // bu hikâyenin sadece yarısı'),
    ],
    s: [
      s('Dozvolite mi da se ne složim: regulacija nije isto što i cenzura.', 'Allow me to disagree: regulation is not the same as censorship. // Erlauben Sie mir zu widersprechen … // İzninizle katılmıyorum: düzenleme sansürle aynı şey değildir.', 'Dozvolite mi da se ne složim'),
    ],
    xa: 'r0',
    x: [
      R('interactive_conversation', 'TV debate: argue that the state should regulate large platforms more strictly. Rebut the opponent politely. // Fernsehdebatte: für strengere Regulierung. // TV tartışması: daha sıkı düzenleme lehine.', [
        ['Voditeljica', 'Vi zagovarate strožu regulaciju. Zašto?', 'You advocate stricter regulation. Why? // Sie fordern strengere Regulierung. Warum? // Daha sıkı düzenlemeyi savunuyorsunuz. Neden?'],
        ['Ti', '…', true],
        ['Protivnik', 'Svaka regulacija je prvi korak ka cenzuri. Država ne treba odlučivati šta smijemo pisati.', 'Every regulation is the first step to censorship. The state shouldn’t decide what we may write. // Jede Regulierung ist der erste Schritt zur Zensur. // Her düzenleme sansüre ilk adımdır. Ne yazabileceğimize devlet karar vermemeli.'],
        ['Ti', '…', true],
      ]),
      C('appropriate_response', 'Opponent: “Platforme su privatne firme, mogu raditi šta hoće.” Best rebuttal: // Beste Erwiderung? // En iyi karşılık?', ['To je samo pola priče: kad privatna firma oblikuje javnu raspravu milionâ ljudi, ona ima i javnu odgovornost.', 'Vi ste trol.', 'Ne znam, možda.'], 0),
    ],
  },
  10: {
    i: 'Review: digital culture – neologisms, online register. // Wiederholung. // Tekrar.',
    r: '*', xm: 6,
    s: [
      s('Molimo korisnike i korisnice da poštuju pravila zajednice.', 'We ask users to respect the community rules. // Wir bitten die Nutzerinnen und Nutzer … // Kullanıcılardan topluluk kurallarına uymalarını rica ediyoruz.', 'pravila zajednice'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Osoba koja namjerno provocira u komentarima je ___.', ['trol', 'moderator', 'pratilac'], 0),
      C('correct_sentence_selection', 'Which is fully adapted and correctly conjugated? // Was ist korrekt angepasst? // Hangisi doğru uyarlanmış?', ['Juče sam šerovala tvoj tekst.', 'Juče sam shareala tvoj tekst.', 'Juče sam šerujem tvoj tekst.'], 0),
      I('sentence_transformation', 'Formal alternative: “Guglaj to.” // Formelle Alternative. // Resmî karşılık.', 'Potražite to na internetu.|Pretražite to na internetu.|Potraži to na internetu.'),
      C('reverse_translation', '“freedom of expression”', ['sloboda izražavanja', 'govor mržnje', 'pravila zajednice'], 0),
      M('word_matching', [['lajk', 'sviđa mi se'], ['post', 'objava'], ['šerovati', 'podijeliti'], ['follower', 'pratilac']], { i: 'Match. // Zuordnen. // Eşleştirin.' }),
    ],
  },
};
