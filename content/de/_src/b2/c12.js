const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Vocabulary of demographic change: birth rate, life expectancy, pension. // Demografik değişim sözcükleri: doğum oranı, yaşam beklentisi, emeklilik. // Vokabular demografskih promjena: stopa rađanja, očekivani životni vijek, penzija.",
    v: [
      n('Geburtenrate', 'f', 'die Geburtenraten', "birth rate // doğum oranı // stopa rađanja|natalitet"),
      n('Lebenserwartung', 'f', '(kein Plural)', "life expectancy // yaşam beklentisi // očekivani životni vijek"),
      n('Überalterung', 'f', '(kein Plural)', "ageing (of a population) // nüfusun yaşlanması // starenje stanovništva"),
      w('demografisch', 'adjective', "demographic // demografik // demografski"),
      n('Ruhestand', 'm', '(kein Plural)', "retirement // emeklilik // penzija|mirovina", { n: "in den Ruhestand gehen = in Rente gehen (more formal). // in den Ruhestand gehen = emekli olmak (daha resmî). // in den Ruhestand gehen = otići u penziju (formalnije)." }),
      n('Jahrgang', 'm', 'die Jahrgänge', "age group (born in a year), year // doğum yılı grubu, kuşak // godište"),
      vb('schrumpfen', 'schrumpft|schrumpfte|ist geschrumpft', "to shrink // küçülmek // smanjivati se"),
      n('Erwerbsbevölkerung', 'f', '(kein Plural)', "working-age population // çalışan nüfus // radno sposobno stanovništvo"),
      w('kinderreich', 'adjective', "with many children // çok çocuklu // s mnogo djece|višečlan"),
      n('Altersarmut', 'f', '(kein Plural)', "poverty in old age // yaşlılıkta yoksulluk // siromaštvo u starosti"),
    ],
    r: 'rente rentenversicherung generationenvertrag',
    s: [
      s('Die geburtenstarken Jahrgänge gehen jetzt nach und nach in den Ruhestand.', "The baby-boom cohorts are now gradually retiring. // Doğumun yüksek olduğu kuşaklar şimdi yavaş yavaş emekli oluyor. // Brojna godišta sada postepeno odlaze u penziju.", 'Jahrgänge'),
      s('Wenn die Erwerbsbevölkerung schrumpft, fehlen Beitragszahler.', "When the working-age population shrinks, there are not enough contributors. // Çalışan nüfus küçülünce prim ödeyenler eksik kalıyor. // Kad se radno sposobno stanovništvo smanjuje, nedostaje uplatilaca doprinosa.", 'schrumpft'),
    ],
    x: [
      M('definition_matching', [['die Geburtenrate', 'wie viele Kinder pro Frau geboren werden'], ['die Lebenserwartung', 'wie alt Menschen durchschnittlich werden'], ['die Altersarmut', 'zu wenig Geld im Alter'], ['der Ruhestand', 'die Zeit nach dem Berufsleben']]),
      C('vocabulary_in_context', 'Weil immer weniger Kinder geboren werden und die Menschen länger leben, spricht man von ___.', ['Überalterung', 'Altersarmut', 'Geburtenrate'], 0),
      C('antonym_selection', 'Gegenteil von „schrumpfen“:', ['wachsen', 'sinken', 'altern'], 0),
      K('word_categorization', [['steigt in Deutschland (Tendenz)', ['die Lebenserwartung', 'das Rentenalter', 'die Zahl der Rentner']], ['sinkt / niedrig', ['die Erwerbsbevölkerung', 'die Geburtenrate']]]),
    ],
  },
  2: {
    i: "An article about the ageing society. Facts are general; no invented figures. // Yaşlanan toplum hakkında bir makale. Bilgiler geneldir; uydurma rakam yok. // Članak o društvu koje stari. Činjenice su opće; nema izmišljenih brojki.",
    v: [n('Umlageverfahren', 'n', '(kein Plural)', "pay-as-you-go system // dağıtım (pay-as-you-go) sistemi // sistem tekućeg finansiranja"), n('Beitragszahler', 'm', 'die Beitragszahler', "contributor (to social insurance) // prim ödeyen // uplatilac doprinosa", { f: 'Beitragszahlerin' }), vb('ausgleichen', 'gleicht aus|glich aus|hat ausgeglichen', "to compensate, to balance // dengelemek // nadoknaditi|izravnati")],
    r: 'geburtenrate lebenserwartung ueberalterung demografisch',
    rd: rd('Weniger Junge, mehr Alte – was nun?', 'article', `
Deutschland altert. Das hat zwei Hauptgründe: Die Menschen leben deutlich länger als früher, und es werden seit Jahrzehnten weniger Kinder geboren, als nötig wären, damit die Bevölkerung ohne Zuwanderung stabil bliebe. Dieser Wert liegt bei etwa 2,1 Kindern pro Frau; die Geburtenrate in Deutschland liegt schon lange deutlich darunter.

Besonders spürbar wird der Wandel jetzt, weil die geburtenstarken Jahrgänge der 1950er- und 1960er-Jahre – die sogenannten Babyboomer – in den Ruhestand gehen. Ihnen folgen kleinere Jahrgänge. Für den Arbeitsmarkt bedeutet das: In vielen Branchen fehlen schon heute Fachkräfte, etwa in der Pflege, im Handwerk oder in Schulen.

Auch die gesetzliche Rente ist betroffen. Sie funktioniert im Umlageverfahren: Die Beiträge der heute Beschäftigten werden direkt für die Renten der heutigen Rentnerinnen und Rentner verwendet. Wenn auf immer weniger Beitragszahler immer mehr Rentner kommen, gerät das System unter Druck. Die Politik hat darauf unter anderem reagiert, indem sie das Rentenalter schrittweise auf 67 Jahre anhebt.

Ob Zuwanderung, eine höhere Erwerbsbeteiligung von Frauen und Älteren oder private Vorsorge die Lücke ausgleichen können, ist umstritten. Einig sind sich die meisten Fachleute nur in einem Punkt: Der demografische Wandel lässt sich nicht aufhalten – aber man kann ihn gestalten.`,
      [['spürbar', "noticeable // hissedilir // primjetan"], ['die Branche', "sector, industry // sektör // branša|sektor"], ['anheben', "to raise // yükseltmek // podići"], ['die Erwerbsbeteiligung', "labour-force participation // işgücüne katılım // učešće u radnoj snazi"], ['umstritten', "controversial // tartışmalı // sporan"]],
      [
        q('main_idea', 'Was ist die Hauptaussage des Textes?', ['Der demografische Wandel stellt Arbeitsmarkt und Rente vor Herausforderungen, lässt sich aber gestalten.', 'Die Geburtenrate in Deutschland steigt stark.', 'Die Rente wird abgeschafft.'], 0),
        q('specific_information', 'Welche zwei Gründe nennt der Text für die Alterung?', ['längeres Leben und wenige Geburten', 'Kriege und Krankheiten', 'Auswanderung und Arbeitslosigkeit'], 0),
        q('mc_comprehension', 'Was bedeutet „Umlageverfahren“?', ['Die Beiträge der Beschäftigten finanzieren direkt die heutigen Renten.', 'Jeder spart für seine eigene Rente.', 'Der Staat zahlt alle Renten aus Steuern.'], 0),
        TF('Laut Text sind sich alle Fachleute einig, dass Zuwanderung das Problem allein löst.', false),
        q('contextual_vocabulary', '„Das System gerät unter Druck“ bedeutet:', ['Es bekommt Probleme.', 'Es wird gedruckt.', 'Es wird schneller.'], 0),
      ]),
    x: [
      I('sentence_transformation', 'Formen Sie um mit „sich lassen“: Der Wandel kann nicht aufgehalten werden.', ['Der Wandel lässt sich nicht aufhalten.']),
      W('summarization', "Summarize the article in 3–4 sentences (50–70 words). // Makaleyi 3–4 cümlede özetleyin (50–70 sözcük). // Sažmite članak u 3–4 rečenice (50–70 riječi).", 50, 70, ['task', 'coherence', 'grammar'],
        'Die Gesellschaft in Deutschland altert, weil die Menschen länger leben und wenige Kinder geboren werden. Da die Babyboomer jetzt in Rente gehen, fehlen Fachkräfte, und die Rente, die im Umlageverfahren finanziert wird, gerät unter Druck. Mögliche Lösungen wie Zuwanderung oder private Vorsorge sind umstritten. Den Wandel kann man nicht stoppen, aber gestalten.', []),
    ],
  },
  3: {
    i: "Ordering adverbials in the middle field: time – cause – manner – place. // Orta alanda zarf tümleçlerinin sırası: zaman – neden – durum – yer. // Redoslijed priloških odredbi u srednjem polju: vrijeme – uzrok – način – mjesto.",
    g: ['de-g-word-order-midfield', "Tendency te-ka-mo-lo: temporal → causal → modal → local. New or emphasized information moves right. // Eğilim te-ka-mo-lo: zaman → neden → durum → yer. Yeni ya da vurgulanan bilgi sağa kayar. // Tendencija te-ka-mo-lo: vrijeme → uzrok → način → mjesto. Nova ili naglašena informacija ide udesno.",
      [['Ich fahre morgen wegen des Streiks mit dem Rad zur Arbeit.', "Tomorrow I'm cycling to work because of the strike. // Yarın grev yüzünden işe bisikletle gidiyorum. // Sutra zbog štrajka idem biciklom na posao."]]],
    v: [n('Streik', 'm', 'die Streiks', "strike // grev // štrajk"), w('schweren Herzens', 'phrase', "with a heavy heart // ağır bir yürekle // teška srca")],
    s: [
      s('Meine Großeltern sind vor zwei Jahren aus Altersgründen schweren Herzens in eine kleinere Wohnung gezogen.', "Two years ago, because of their age, my grandparents moved into a smaller flat with a heavy heart. // Büyükannemle büyükbabam iki yıl önce yaşları nedeniyle ağır bir yürekle daha küçük bir daireye taşındılar. // Moji djed i nana su se prije dvije godine zbog starosti teška srca preselili u manji stan.", 'schweren Herzens'),
    ],
    x: [
      O('word_ordering', 'Bilden Sie den Satz.', 'Meine Tante || geht || nächstes Jahr || aus gesundheitlichen Gründen || vorzeitig || in den Ruhestand.'),
      O('word_ordering', 'Bilden Sie den Satz.', 'Wir || haben || gestern || wegen des Regens || gemütlich || zu Hause || gefrühstückt.'),
      C('correct_sentence_selection', 'Welcher Satz folgt der üblichen Reihenfolge?', ['Sie fährt heute wegen der Baustelle mit dem Bus ins Büro.', 'Sie fährt ins Büro heute mit dem Bus wegen der Baustelle.', 'Sie fährt mit dem Bus ins Büro wegen der Baustelle heute.'], 0),
      I('grammar_correction', 'Korrigieren Sie die Reihenfolge: Ich gehe in den Park jeden Morgen trotz der Kälte.', ['Ich gehe jeden Morgen trotz der Kälte in den Park.']),
    ],
  },
  4: {
    i: "Pronouns and objects in the middle field: es ihm, dem Großvater das Handy. // Orta alanda zamirler ve nesneler: es ihm, dem Großvater das Handy. // Zamjenice i dopune u srednjem polju: es ihm, dem Großvater das Handy.",
    g: ['de-g-word-order-midfield', "Pronouns come directly after the verb (Nom → Akk → Dat). Noun objects: dative before accusative; a pronoun object always precedes noun objects. // Zamirler fiilden hemen sonra (Nom → Akk → Dat). İsim nesneler: datif akkusatiften önce; zamir nesne her zaman isimlerden önce. // Zamjenice odmah iza glagola (Nom → Akk → Dat). Imenice: dativ prije akuzativa; zamjenica uvijek ispred imenica.",
      [['Ich habe es ihm gestern gegeben.', "I gave it to him yesterday. // Onu ona dün verdim. // Dao sam mu to juče."], ['Hat der Enkel dem Großvater das neue Handy schon erklärt?', "Has the grandson already explained the new phone to his grandfather? // Torun yeni telefonu dedesine açıkladı mı? // Je li unuk već objasnio djedu novi mobitel?"]]],
    v: [vb('beibringen', 'bringt bei|brachte bei|hat beigebracht', "to teach (sb sth) // (birine bir şey) öğretmek // naučiti (nekoga nešto)")],
    r: 'erklaeren schenken',
    s: [
      s('Meine Tochter hat es mir dreimal erklärt, aber ich habe es immer noch nicht verstanden.', "My daughter explained it to me three times, but I still haven't understood it. // Kızım bunu bana üç kez anlattı ama hâlâ anlamadım. // Kćerka mi je to tri puta objasnila, ali još uvijek nisam shvatila.", 'es mir'),
    ],
    x: [
      Z('fill_blank', 'Hast du deiner Oma das Foto geschickt? – Ja, ich habe ___ gestern geschickt.', [['es ihr', ['es ihr', 'ihr es', 'sie ihm']]]),
      I('sentence_transformation', 'Ersetzen Sie beide Objekte durch Pronomen: Der Enkel bringt dem Opa das Videotelefonieren bei.', ['Der Enkel bringt es ihm bei.']),
      O('word_ordering', 'Bilden Sie den Satz.', 'Kannst || du || es || mir || morgen || noch einmal || zeigen?'),
      C('correct_sentence_selection', 'Ich habe ___ gestern gegeben.', ['meinem Bruder den Schlüssel', 'den Schlüssel meinem Bruder gestern', 'ihm ihn'], 0),
    ],
  },
  5: {
    i: "Generation Z at work: understanding opinions in a radio discussion. // İş hayatında Z kuşağı: bir radyo tartışmasında görüşleri anlamak. // Generacija Z na poslu: razumijevanje mišljenja u radio-diskusiji.",
    v: [n('Wertvorstellung', 'f', 'die Wertvorstellungen', "value, idea of what matters // değer yargısı // vrijednosti|predodžba o vrijednostima"), n('Sinnhaftigkeit', 'f', '(kein Plural)', "meaningfulness // anlamlılık // smislenost"), w('pauschal', 'adjective', "sweeping, generalized; flat-rate // genelleyici; götürü // paušalan|uopćen")],
    d: dl("Generation Z im Job // İş hayatında Z kuşağı // Generacija Z na poslu", "A radio discussion with a HR manager (Frau Kessler, 58) and a trainee (Jonas, 22). Both persons are fictional. // Bir insan kaynakları müdürü (Bayan Kessler, 58) ve bir stajyerle (Jonas, 22) radyo tartışması. İki kişi de kurgusaldır. // Radio-diskusija s menadžericom ljudskih resursa (gđa Kessler, 58) i pripravnikom (Jonas, 22). Obje osobe su izmišljene.", [
      ['Moderatorin', 'Frau Kessler, man hört oft, die Generation Z wolle nicht mehr richtig arbeiten. Stimmt das?', "Ms Kessler, you often hear that Generation Z doesn't want to work properly any more. Is that true? // Bayan Kessler, Z kuşağının artık doğru dürüst çalışmak istemediği sık sık duyuluyor. Doğru mu? // Gospođo Kessler, često se čuje da generacija Z više ne želi pravo raditi. Je li to tačno?"],
      ['Frau Kessler', 'Das halte ich für zu pauschal. Die jungen Leute arbeiten nicht weniger, sie stellen andere Fragen: Warum mache ich das? Kann ich auch von zu Hause arbeiten? Früher hat man solche Fragen im Vorstellungsgespräch nicht gestellt.', "I think that's too sweeping. Young people don't work less, they ask different questions: why am I doing this? Can I also work from home? In the past, people didn't ask such questions in a job interview. // Bunu fazla genelleyici buluyorum. Gençler daha az çalışmıyor, başka sorular soruyorlar: Bunu neden yapıyorum? Evden de çalışabilir miyim? Eskiden iş görüşmesinde böyle sorular sorulmazdı. // To smatram previše paušalnim. Mladi ne rade manje, oni postavljaju druga pitanja: Zašto ovo radim? Mogu li raditi i od kuće? Ranije se takva pitanja nisu postavljala na razgovoru za posao."],
      ['Jonas', 'Genau. Mir ist die Sinnhaftigkeit wichtig. Ich bin bereit, viel zu leisten, aber nicht für eine Firma, deren Wertvorstellungen ich nicht teile.', "Exactly. Meaningfulness matters to me. I'm willing to work hard, but not for a company whose values I don't share. // Kesinlikle. Benim için anlamlılık önemli. Çok çalışmaya hazırım ama değerlerini paylaşmadığım bir şirket için değil. // Upravo tako. Meni je važna smislenost. Spreman sam mnogo dati, ali ne za firmu čije vrijednosti ne dijelim."],
      ['Moderatorin', 'Und die Work-Life-Balance?', "And work-life balance? // Peki iş-yaşam dengesi? // A ravnoteža između posla i privatnog života?"],
      ['Jonas', 'Die ist mir auch wichtig. Ich habe bei meinen Eltern gesehen, wie sie sich kaputtgearbeitet haben. Das will ich anders machen.', "That's important to me too. I saw how my parents worked themselves into the ground. I want to do it differently. // O da benim için önemli. Ailemin kendini nasıl yıprattığını gördüm. Ben bunu farklı yapmak istiyorum. // I to mi je važno. Vidio sam kako su se moji roditelji ubijali od posla. To želim drugačije."],
      ['Frau Kessler', 'Und die Unternehmen müssen sich darauf einstellen. Wer heute Nachwuchs sucht, kann sich nicht mehr leisten, nur auf Gehalt zu setzen. Allerdings erwarte ich auch Verlässlichkeit – das gilt für jede Generation.', "And companies have to adapt to that. Anyone looking for young talent today can no longer afford to rely only on salary. However, I also expect reliability – that applies to every generation. // Şirketler de buna uyum sağlamalı. Bugün genç eleman arayan sadece maaşa güvenemez. Ancak güvenilirlik de beklerim – bu her kuşak için geçerli. // A i firme se moraju na to prilagoditi. Ko danas traži podmladak, ne može si više priuštiti da se oslanja samo na platu. Međutim, očekujem i pouzdanost – to važi za svaku generaciju."],
    ]),
    x: [
      C('extended_listening', 'Wie bewertet Frau Kessler das Vorurteil über die Generation Z?', ['Sie findet es zu pauschal.', 'Sie stimmt völlig zu.', 'Sie hat davon nie gehört.'], 0),
      C('extended_listening', 'Was ist Jonas besonders wichtig?', ['dass seine Arbeit einen Sinn hat', 'ein möglichst hohes Gehalt', 'lange Arbeitszeiten'], 0),
      C('speaker_intention', 'Warum erwähnt Jonas seine Eltern?', ['um zu erklären, warum er auf seine Work-Life-Balance achtet', 'um seine Eltern zu loben', 'weil seine Eltern in derselben Firma arbeiten'], 0),
      C('listen_select', 'Frau Kessler erwartet von jungen Mitarbeitenden keine Verlässlichkeit.', ['richtig', 'falsch'], 1),
    ],
  },
  6: {
    i: "Grandma learns WhatsApp: explaining technology patiently. // Büyükanne WhatsApp öğreniyor: teknolojiyi sabırla açıklamak. // Nana uči WhatsApp: strpljivo objašnjavanje tehnologije.",
    v: [w('geduldig', 'adjective', "patient // sabırlı // strpljiv"), vb('antippen', 'tippt an|tippte an|hat angetippt', "to tap (on a screen) // dokunmak (ekrana) // dodirnuti (na ekranu)"), vb('wischen', 'wischt|wischte|hat gewischt', "to swipe; to wipe // kaydırmak; silmek // prevući; brisati")],
    r: 'sprachnachricht herunterladen bildschirm',
    d: dl("Oma lernt WhatsApp // Büyükanne WhatsApp öğreniyor // Nana uči WhatsApp", "Lena visits her grandmother, who has a new smartphone. // Lena, yeni bir akıllı telefonu olan büyükannesini ziyaret ediyor. // Lena posjećuje nanu koja ima novi pametni telefon.", [
      ['Oma', 'Lena, kannst du mir zeigen, wie ich deinem Onkel ein Foto schicke? Ich habe es schon zweimal versucht.', "Lena, can you show me how to send your uncle a photo? I've already tried twice. // Lena, dayına nasıl fotoğraf göndereceğimi gösterebilir misin? İki kez denedim bile. // Lena, možeš li mi pokazati kako da tvom ujaku pošaljem fotografiju? Već sam dvaput pokušala."],
      ['Lena', 'Klar, Oma. Schau mal: Du öffnest den Chat mit Onkel Peter und tippst unten auf die Büroklammer.', "Sure, Grandma. Look: you open the chat with Uncle Peter and tap the paper clip at the bottom. // Tabii, babaanne. Bak: Peter amcayla sohbeti açıyorsun ve alttaki ataşa dokunuyorsun. // Naravno, nana. Pogledaj: otvoriš chat s ujkom Peterom i dodirneš spajalicu dolje."],
      ['Oma', 'Die Büroklammer? Ach, dieses kleine Ding. Und dann?', "The paper clip? Oh, this little thing. And then? // Ataş mı? Ha, şu küçük şey. Sonra? // Spajalicu? Aha, ta mala stvarčica. I onda?"],
      ['Lena', 'Dann wählst du „Galerie“, suchst das Foto und tippst es an. Lass dir ruhig Zeit.', "Then you choose 'Gallery', look for the photo and tap it. Take your time. // Sonra 'Galeri'yi seçiyorsun, fotoğrafı bulup ona dokunuyorsun. Acele etme. // Onda izabereš 'Galerija', potražiš fotografiju i dodirneš je. Polako, ne žuri."],
      ['Oma', 'Ich wische und wische, aber ich finde es nicht. Ach, da ist es! Und jetzt?', "I swipe and swipe but I can't find it. Oh, there it is! And now? // Kaydırıp duruyorum ama bulamıyorum. Ah, işte orada! Şimdi ne yapıyorum? // Prevlačim i prevlačim, ali ne mogu naći. Ah, evo je! I sad?"],
      ['Lena', 'Jetzt nur noch auf den grünen Pfeil. Siehst du? Zwei Häkchen – er hat es bekommen.', "Now just the green arrow. See? Two ticks – he's received it. // Şimdi sadece yeşil oka. Görüyor musun? İki tik – almış. // Sad samo još na zelenu strelicu. Vidiš? Dvije kvačice – primio je."],
      ['Oma', 'Du bist so geduldig mit mir. Deine Mutter hat es mir einmal erklärt, und zwar in einem Tempo …', "You're so patient with me. Your mother explained it to me once, and at such a speed … // Bana karşı çok sabırlısın. Annen bir kez anlatmıştı, hem de öyle bir hızla ki… // Tako si strpljiva sa mnom. Tvoja mama mi je to jednom objasnila, i to takvim tempom …"],
      ['Lena', 'Schreib dir die Schritte doch auf. Dann kannst du es nächste Woche alleine. Und wenn nicht, rufst du mich einfach an.', "Why don't you write the steps down? Then you'll be able to do it alone next week. And if not, just call me. // Adımları bir yere yaz. O zaman gelecek hafta tek başına yapabilirsin. Olmazsa beni ararsın. // Zapiši sebi korake. Onda ćeš sljedeće sedmice moći sama. A ako ne, samo me nazovi."],
    ]),
    x: [
      O('sentence_ordering', 'In welcher Reihenfolge schickt man das Foto?', 'den Chat öffnen || auf die Büroklammer tippen || „Galerie“ wählen || das Foto antippen || auf den grünen Pfeil tippen', { unit: 'sentence' }),
      C('dialogue_comprehension', 'Woran erkennt man, dass der Onkel das Foto bekommen hat?', ['an zwei Häkchen', 'an einem Anruf', 'an einem grünen Pfeil'], 0),
      C('appropriate_response', 'Ihr Opa sagt: „Ich verstehe das nicht, das ist mir alles zu kompliziert.“ Was ist eine geduldige Antwort?', ['Kein Problem, wir machen es Schritt für Schritt zusammen.', 'Das ist doch ganz einfach!', 'Dann lass es halt.'], 0),
      R('roleplay', "Explain to an older neighbour how to make a video call. Be patient and go step by step. // Yaşlı bir komşuya görüntülü aramanın nasıl yapıldığını açıklayın. Sabırlı olun ve adım adım ilerleyin. // Objasnite starijem susjedu kako se obavlja video-poziv. Budite strpljivi i idite korak po korak.", [
        ['Nachbar', 'Meine Enkelin wohnt in Kanada. Kann ich sie mit dem Handy sehen?', "My granddaughter lives in Canada. Can I see her with my phone? // Torunum Kanada'da yaşıyor. Onu telefonla görebilir miyim? // Moja unuka živi u Kanadi. Mogu li je vidjeti preko mobitela?"],
        { learner: true, speaker: 'Sie', t: 'Ja, natürlich. Öffnen Sie zuerst den Chat mit Ihrer Enkelin. Oben sehen Sie eine kleine Kamera – die tippen Sie an.' },
        ['Nachbar', 'Und wenn sie nicht rangeht?', "And if she doesn't answer? // Ya açmazsa? // A ako se ne javi?"],
        { learner: true, speaker: 'Sie', t: 'Dann schreiben Sie ihr einfach eine kurze Nachricht und versuchen es später noch einmal.' },
      ]),
    ],
  },
  7: {
    i: "Care and pensions: talking about the care system and old-age provision. // Bakım ve emeklilik: bakım sistemi ve yaşlılık güvencesi hakkında konuşmak. // Njega i penzija: govor o sistemu njege i penzijskom osiguranju.",
    v: [
      w('pflegebedürftig', 'adjective', "in need of care // bakıma muhtaç // kojem je potrebna njega"),
      n('Pflegeheim', 'n', 'die Pflegeheime', "care home, nursing home // bakım evi // dom za njegu|dom za starije"),
      n('Pflegekraft', 'f', 'die Pflegekräfte', "care worker, nurse // bakım personeli // njegovatelj|medicinsko osoblje za njegu"),
      n('Pflegeversicherung', 'f', '(kein Plural)', "long-term care insurance // bakım sigortası // osiguranje za njegu"),
      n('Altersvorsorge', 'f', '(kein Plural)', "provision for old age, pension planning // yaşlılık güvencesi // penzijska štednja|osiguranje za starost"),
      n('Rentenalter', 'n', '(kein Plural)', "retirement age // emeklilik yaşı // starosna granica za penziju"),
      vb('vorsorgen', 'sorgt vor|sorgte vor|hat vorgesorgt', "to make provision // önlem almak, ileriyi düşünmek // osigurati se unaprijed"),
      w('ambulant', 'adjective', "outpatient, at home (care) // ayakta, evde (bakım) // ambulantni|kućni (njega)"),
      vb('entlasten', 'entlastet|entlastete|hat entlastet', "to relieve, to ease the burden // yükünü hafifletmek // rasteretiti"),
    ],
    r: 'angehoerige rente beitrag',
    s: [
      s('Viele Pflegebedürftige werden zu Hause von Angehörigen gepflegt, oft mit Unterstützung eines ambulanten Dienstes.', "Many people in need of care are looked after at home by relatives, often with support from a home-care service. // Bakıma muhtaç birçok kişi evde yakınları tarafından, çoğu zaman bir evde bakım servisinin desteğiyle bakılıyor. // Mnoge osobe kojima je potrebna njega njeguju kod kuće članovi porodice, često uz podršku službe kućne njege.", 'ambulanten'),
      s('Wer früh privat vorsorgt, ist im Alter weniger von der gesetzlichen Rente abhängig.', "Those who make private provision early are less dependent on the state pension in old age. // Erken yaşta özel birikim yapan, yaşlılıkta yasal emekliliğe daha az bağımlı olur. // Ko se rano privatno osigura, u starosti manje zavisi od državne penzije.", 'vorsorgt'),
    ],
    x: [
      M('word_matching', [['in Rente', 'gehen'], ['Angehörige', 'entlasten'], ['privat', 'vorsorgen'], ['das Rentenalter', 'anheben']]),
      C('vocabulary_in_context', 'Herr Weber kann sich nicht mehr selbst waschen und anziehen. Er ist ___.', ['pflegebedürftig', 'ambulant', 'vorsorglich'], 0),
      Z('multiple_blanks', 'In vielen ___ fehlen ___. Die ___ zahlt einen Teil der Kosten.', [['Pflegeheimen', ['Pflegeheimen', 'Pflegekräfte', 'Pflegeversicherung']], ['Pflegekräfte', ['Pflegeheimen', 'Pflegekräfte', 'Pflegeversicherung']], ['Pflegeversicherung', ['Pflegeheimen', 'Pflegekräfte', 'Pflegeversicherung']]]),
    ],
  },
  8: {
    i: "Multi-generation houses: forms of living together across generations. // Çok kuşaklı evler: kuşaklar arası birlikte yaşam biçimleri. // Višegeneracijske kuće: oblici zajedničkog života generacija.",
    v: [n('Mehrgenerationenhaus', 'n', 'die Mehrgenerationenhäuser', "multi-generation house/centre // çok kuşaklı ev/merkez // višegeneracijska kuća|centar"), n('Begegnungsstätte', 'f', 'die Begegnungsstätten', "meeting place, community centre // buluşma yeri // mjesto susreta"), w('gegenseitig', 'adjective', "mutual // karşılıklı // uzajaman")],
    r: 'einsamkeit nachbarschaft gemeinschaft',
    rd: rd('Jung und Alt unter einem Dach', 'culture', `
Früher lebten in vielen Familien drei Generationen unter einem Dach. Heute wohnen Großeltern, Eltern und Kinder oft in verschiedenen Städten. Viele ältere Menschen leben allein, und junge Familien vermissen die Unterstützung der Großeltern.

Hier setzen Mehrgenerationenhäuser an. Der Begriff ist etwas irreführend: Meist wohnt dort niemand. Es handelt sich vielmehr um offene Begegnungsstätten, die vom Bund und den Kommunen gefördert werden. Im offenen Café trinken Rentner Kaffee, während nebenan eine Krabbelgruppe spielt. Schülerinnen erklären Senioren das Smartphone, ehemalige Handwerker reparieren Fahrräder, und eine pensionierte Lehrerin hilft bei den Hausaufgaben.

Daneben gibt es echte Wohnprojekte, in denen sich mehrere Generationen bewusst für ein gemeinsames Haus entscheiden. Jede Partei hat ihre eigene Wohnung, aber es gibt Gemeinschaftsräume und Absprachen zur gegenseitigen Hilfe: Die Familie kauft für die ältere Nachbarin ein, diese passt dafür nachmittags auf die Kinder auf.

Solche Modelle lösen nicht alle Probleme des demografischen Wandels. Sie zeigen aber, dass Einsamkeit im Alter und Stress im Familienalltag keine unvermeidlichen Schicksale sind.`,
      [['ansetzen', "to start, to tackle (a problem) // ele almak // pristupiti|krenuti od"], ['irreführend', "misleading // yanıltıcı // obmanjujući"], ['fördern', "to fund, to support // desteklemek // podržati|finansirati"], ['die Krabbelgruppe', "toddler group // bebek oyun grubu // grupa za bebe"], ['das Schicksal', "fate // kader // sudbina"]],
      [
        q('main_idea', 'Was zeigt der Text?', ['Es gibt verschiedene Modelle, in denen Generationen sich gegenseitig unterstützen.', 'Alte Menschen wollen nicht mit Jungen zusammenleben.', 'Mehrgenerationenhäuser sind Pflegeheime.'], 0),
        q('mc_comprehension', 'Warum ist der Begriff „Mehrgenerationenhaus“ irreführend?', ['Meist wohnt dort niemand; es ist eine Begegnungsstätte.', 'Dort leben nur alte Menschen.', 'Es ist kein Haus, sondern ein Park.'], 0),
        q('specific_information', 'Was macht die ältere Nachbarin im Wohnprojekt für die Familie?', ['Sie passt nachmittags auf die Kinder auf.', 'Sie kauft ein.', 'Sie repariert Fahrräder.'], 0),
        TF('Laut Text lösen solche Modelle alle Probleme des demografischen Wandels.', false),
      ]),
    x: [
      W('short_message', "Write a short notice (60–80 words) for the noticeboard of a multi-generation centre: offer help (e.g. tutoring, repairs) and ask for something in return. // Çok kuşaklı bir merkezin ilan panosu için kısa bir ilan yazın (60–80 sözcük): yardım teklif edin ve karşılığında bir şey isteyin. // Napišite kratak oglas (60–80 riječi) za oglasnu ploču višegeneracijskog centra: ponudite pomoć i zatražite nešto zauzvrat.", 60, 80, ['task', 'grammar', 'formality'],
        'Hilfe gegen Hilfe!\nIch bin Studentin (Informatik) und erkläre Ihnen gern geduldig Ihr Smartphone oder Ihren Laptop – zum Beispiel jeden Dienstagnachmittag im Café. Im Gegenzug suche ich jemanden, der mir beim Nähen hilft: Ich möchte endlich lernen, wie man eine Hose kürzt. Wenn Sie Lust haben, sprechen Sie mich einfach an oder hinterlassen Sie eine Nachricht an der Theke. Ich freue mich auf Sie! Sara', []),
    ],
  },
  9: {
    i: "Writing proposals: how can pensions be secured? // Öneriler yazmak: emeklilik nasıl güvence altına alınır? // Pisanje prijedloga: kako osigurati penzije?",
    v: [n('Lösungsansatz', 'm', 'die Lösungsansätze', "approach to a solution // çözüm yaklaşımı // pristup rješenju"), vb('umsetzen', 'setzt um|setzte um|hat umgesetzt', "to implement // uygulamak // provesti|realizovati")],
    r: 'altersvorsorge umlageverfahren beitragszahler rentenalter',
    x: [
      W('essay', "Write an essay (160–200 words): 'How can we secure pensions for future generations?' Describe the problem briefly, present at least two concrete proposals with advantages and disadvantages, and conclude. Pay attention to word order in the middle field. Do not invent statistics. // Bir deneme yazın (160–200 sözcük): 'Gelecek kuşaklar için emekliliği nasıl güvence altına alabiliriz?' Sorunu kısaca anlatın, en az iki somut öneriyi artıları ve eksileriyle sunun ve bir sonuca varın. İstatistik uydurmayın. // Napišite esej (160–200 riječi): 'Kako možemo osigurati penzije za buduće generacije?' Ukratko opišite problem, predstavite barem dva konkretna prijedloga s prednostima i nedostacima i zaključite. Ne izmišljajte statistike.", 160, 200, ['structure', 'clarity', 'grammar', 'vocabulary'],
        'Wie sichern wir die Rente?\n\nDie gesetzliche Rente beruht auf dem Umlageverfahren: Die heute Beschäftigten bezahlen mit ihren Beiträgen die heutigen Renten. Da immer mehr Menschen in den Ruhestand gehen und weniger junge nachkommen, gerät dieses System unter Druck.\n\nEin erster Lösungsansatz wäre, mehr Menschen in Arbeit zu bringen. Wenn Eltern dank guter Kinderbetreuung mehr arbeiten können und Zuwanderer ihre Berufe schneller ausüben dürfen, gibt es mehr Beitragszahler. Das lässt sich allerdings nicht von heute auf morgen umsetzen.\n\nEin zweiter Vorschlag ist, das Rentenalter an die Lebenserwartung zu koppeln. Das wäre zwar logisch, aber für Menschen mit körperlich harten Berufen kaum zumutbar. Hier bräuchte man Ausnahmen.\n\nDrittens sollte die private und betriebliche Altersvorsorge gestärkt werden, zum Beispiel durch staatliche Zuschüsse für Geringverdiener.\n\nMeiner Meinung nach gibt es keine einfache Lösung. Nur eine Kombination dieser Maßnahmen kann die Rente langfristig sichern, ohne eine Generation einseitig zu belasten.',
        ["problem in 2–3 sentences // sorun 2–3 cümlede // problem u 2–3 rečenice", "at least two proposals // en az iki öneri // barem dva prijedloga", "pros and cons // artı ve eksiler // prednosti i nedostaci", "connectors (erstens, zwar … aber, allerdings) // bağlaçlar // veznici", "conclusion with own opinion // kendi görüşüyle sonuç // zaključak s vlastitim mišljenjem"]),
    ],
  },
  10: {
    i: "Review: generations, demographics and word order in the middle field. // Tekrar: kuşaklar, demografi ve orta alanda sözcük sırası. // Ponavljanje: generacije, demografija i red riječi u srednjem polju.",
    r: 'geburtenrate lebenserwartung ueberalterung ruhestand jahrgang schrumpfen altersarmut pflegebeduerftig pflegekraft altersvorsorge entlasten gegenseitig geduldig',
    x: [
      O('word_ordering', 'Bilden Sie den Satz.', 'Ich || habe || sie || letzte Woche || aus Zeitgründen || nur kurz || im Pflegeheim || besucht.'),
      I('sentence_transformation', 'Ersetzen Sie die Objekte durch Pronomen: Ich habe meinem Opa die Fotos gezeigt.', ['Ich habe sie ihm gezeigt.']),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Sie hat es ihrer Mutter gestern nicht erzählt.', 'Sie hat ihrer Mutter es gestern nicht erzählt.', 'Sie hat gestern nicht es ihrer Mutter erzählt.'], 0),
      Z('multiple_blanks', 'Weil die ___ niedrig ist und die ___ steigt, altert die Gesellschaft.', [['Geburtenrate', ['Geburtenrate', 'Lebenserwartung', 'Altersarmut']], ['Lebenserwartung', ['Geburtenrate', 'Lebenserwartung', 'Altersarmut']]]),
      P('answer_spoken_question', { q: 'Beschreiben Sie, wie in Ihrem Herkunftsland ältere Menschen meistens leben – bei der Familie, allein oder im Heim? Vergleichen Sie mit Deutschland.', model: 'In Bosnien leben viele ältere Menschen bei ihren Kindern oder in der Nähe der Familie. Pflegeheime gibt es zwar, aber sie haben keinen besonders guten Ruf. In Deutschland leben dagegen viele Senioren allein, und wenn sie pflegebedürftig werden, ziehen manche in ein Heim.' }, { hint: 'zwar … aber, dagegen, te-ka-mo-lo // zwar … aber, dagegen // zwar … aber, dagegen' }),
    ],
  },
};
