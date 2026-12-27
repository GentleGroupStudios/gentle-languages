const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Meeting vocabulary: agenda, minutes, motions and decisions. // Toplantı sözcükleri: gündem, tutanak, öneriler ve kararlar. // Vokabular za sastanke: dnevni red, zapisnik, prijedlozi i odluke.",
    v: [
      n('Sitzung', 'f', 'die Sitzungen', "meeting, session // toplantı, oturum // sjednica|sastanak"),
      n('Tagesordnungspunkt', 'm', 'die Tagesordnungspunkte', "agenda item // gündem maddesi // tačka dnevnog reda", { n: "Abbreviation: TOP // Kısaltma: TOP // Skraćenica: TOP" }),
      n('Wortmeldung', 'f', 'die Wortmeldungen', "request to speak // söz isteme // javljanje za riječ"),
      n('Beschluss', 'm', 'die Beschlüsse', "decision, resolution // karar // odluka|zaključak"),
      vb('abstimmen', 'stimmt ab|stimmte ab|hat abgestimmt', "to vote // oylamak // glasati"),
      n('Mehrheit', 'f', 'die Mehrheiten', "majority // çoğunluk // većina"),
      vb('vertagen', 'vertagt|vertagte|hat vertagt', "to postpone, to adjourn // ertelemek // odgoditi"),
      vb('moderieren', 'moderiert|moderierte|hat moderiert', "to chair, to moderate // yönetmek (toplantı), moderatörlük yapmak // moderirati|voditi"),
      n('Einwand', 'm', 'die Einwände', "objection // itiraz // prigovor"),
      n('Anliegen', 'n', 'die Anliegen', "concern, request // talep, mesele // zahtjev|pitanje koje nekoga zanima"),
    ],
    r: 'tagesordnung protokoll antrag besprechung',
    s: [
      s('Gibt es noch Wortmeldungen zu diesem Tagesordnungspunkt?', "Are there any more requests to speak on this agenda item? // Bu gündem maddesiyle ilgili başka söz isteyen var mı? // Ima li još javljanja za riječ o ovoj tački dnevnog reda?", 'Wortmeldungen'),
      s('Der Antrag wurde mit großer Mehrheit angenommen.', "The motion was passed by a large majority. // Öneri büyük çoğunlukla kabul edildi. // Prijedlog je usvojen velikom većinom.", 'Mehrheit'),
      s('Wir vertagen diesen Punkt auf die nächste Sitzung.', "We'll postpone this item to the next meeting. // Bu maddeyi bir sonraki toplantıya erteliyoruz. // Ovu tačku odgađamo za sljedeću sjednicu.", 'vertagen'),
    ],
    x: [
      O('sentence_ordering', 'Bringen Sie den Ablauf einer Sitzung in die richtige Reihenfolge.', 'Die Leiterin begrüßt alle und stellt die Tagesordnung vor. || Die Teilnehmenden diskutieren den ersten Tagesordnungspunkt. || Es gibt einen Antrag, und alle stimmen ab. || Ein schwieriger Punkt wird auf die nächste Sitzung vertagt. || Die Protokollführerin verschickt das Protokoll.', { unit: 'sentence' }),
      C('vocabulary_in_context', 'Frau Arslan ist dagegen. Sie hat einen ___ gegen den Vorschlag.', ['Einwand', 'Beschluss', 'Tagesordnungspunkt'], 0),
      M('word_matching', [['abstimmen', "to vote // oylamak // glasati"], ['vertagen', "to postpone // ertelemek // odgoditi"], ['der Beschluss', "decision // karar // odluka"], ['die Wortmeldung', "request to speak // söz isteme // javljanje za riječ"]]),
      C('reverse_translation', "majority // çoğunluk // većina", ['die Mehrheit', 'die Meinung', 'die Menge'], 0),
    ],
  },
  2: {
    i: "A team meeting: follow the discussion and notice the particles. // Bir ekip toplantısı: tartışmayı izleyin ve ilgeçlere dikkat edin. // Timski sastanak: pratite diskusiju i obratite pažnju na čestice.",
    r: 'sitzung tagesordnungspunkt einwand abstimmen',
    d: dl("Die Teamsitzung // Ekip toplantısı // Timski sastanak", "Monday meeting in Emre's engineering team at Rheintech in Cologne. Herr Weber chairs. // Köln'deki Rheintech'te Emre'nin mühendislik ekibinin pazartesi toplantısı. Toplantıyı Bay Weber yönetiyor. // Sastanak ponedjeljkom u Emreovom inženjerskom timu u firmi Rheintech u Kölnu. Vodi gospodin Weber.", [
      ['Herr Weber', 'Guten Morgen zusammen. Wir haben heute drei Punkte: den Stand beim Schulprojekt, die Urlaubsplanung und die neue Software. Frau Schmidt, Sie schreiben ja heute das Protokoll, oder?', "Good morning, everyone. We have three items today: the status of the school project, holiday planning and the new software. Ms Schmidt, you're taking the minutes today, aren't you? // Herkese günaydın. Bugün üç maddemiz var: okul projesinin durumu, izin planlaması ve yeni yazılım. Schmidt Hanım, bugün tutanağı siz tutuyorsunuz, değil mi? // Dobro jutro svima. Danas imamo tri tačke: stanje projekta za školu, planiranje godišnjih odmora i novi softver. Gospođo Schmidt, vi danas pišete zapisnik, zar ne?"],
      ['Frau Schmidt', 'Genau.', "That's right. // Evet. // Tako je."],
      ['Herr Weber', 'Gut. Herr Kaya, erzählen Sie doch mal, wie es bei der Gesamtschule läuft.', "Good. Mr Kaya, why don't you tell us how things are going at the comprehensive school. // Güzel. Bay Kaya, ortaokulda işlerin nasıl gittiğini bir anlatsanıza. // Dobro. Gospodine Kaya, recite nam kako ide u školi."],
      ['Emre', 'Die Module sind montiert, aber der Netzbetreiber hat den Anschluss noch nicht freigegeben. Das dauert halt immer etwas länger.', "The modules are installed, but the grid operator hasn't approved the connection yet. That just always takes a bit longer. // Modüller monte edildi ama şebeke işletmecisi bağlantıyı henüz onaylamadı. Bu işler hep biraz uzun sürüyor işte. // Moduli su montirani, ali operater mreže još nije odobrio priključak. To ti uvijek malo duže traje."],
      ['Herr Weber', 'Wann rechnen Sie denn mit der Freigabe?', "So when do you expect the approval? // Onayı ne zaman bekliyorsunuz peki? // A kada očekujete odobrenje?"],
      ['Emre', 'Wohl Ende des Monats. Ich habe schon zweimal nachgefragt.', "Probably at the end of the month. I've already followed up twice. // Herhalde ay sonunda. İki kez sordum bile. // Vjerovatno krajem mjeseca. Već sam dva puta pitao."],
      ['Frau Schmidt', 'Darf ich kurz etwas einwerfen? Die Schule möchte zur Eröffnung eine kleine Feier machen. Das sollten wir doch unterstützen.', "May I quickly add something? The school would like to have a small celebration for the opening. We really should support that. // Kısaca bir şey ekleyebilir miyim? Okul açılış için küçük bir kutlama yapmak istiyor. Bunu desteklemeliyiz, değil mi? // Smijem li nešto kratko dodati? Škola bi za otvaranje htjela organizovati malu proslavu. To bismo ipak trebali podržati."],
      ['Herr Weber', 'Gute Idee. Können Sie das mal mit der Schulleitung klären? Dann stimmen wir nächste Woche darüber ab.', "Good idea. Could you sort that out with the school management? Then we'll vote on it next week. // İyi fikir. Bunu okul yönetimiyle bir netleştirebilir misiniz? Sonra gelecek hafta oylarız. // Dobra ideja. Možete li to razjasniti s upravom škole? Onda ćemo o tome glasati sljedeće sedmice."],
      ['Emre', 'Ich habe allerdings einen Einwand: Wenn die Freigabe später kommt, müssen wir die Feier eben verschieben.', "I do have one objection, though: if the approval comes later, we'll just have to postpone the celebration. // Ancak bir itirazım var: Onay daha geç gelirse kutlamayı ertelemek zorunda kalırız, ne yapalım. // Ipak imam jedan prigovor: ako odobrenje stigne kasnije, morat ćemo jednostavno odgoditi proslavu."],
      ['Herr Weber', 'Klar. Das wird schon klappen. Dann zum nächsten Punkt: der Urlaubsplan.', "Sure. It'll work out. Then on to the next item: the holiday plan. // Elbette. Olur o. O zaman sonraki maddeye geçelim: izin planı. // Naravno. Biće to dobro. Onda prelazimo na sljedeću tačku: plan godišnjih odmora."],
    ]),
    x: [
      C('dialogue_comprehension', 'Warum ist die Anlage an der Schule noch nicht in Betrieb?', ['Der Netzbetreiber hat den Anschluss noch nicht freigegeben.', 'Die Module fehlen noch.', 'Die Schule hat nicht bezahlt.'], 0),
      C('dialogue_comprehension', 'Was soll Frau Schmidt klären?', ['die Feier zur Eröffnung mit der Schulleitung', 'den Urlaubsplan', 'die neue Software'], 0),
      M('listen_match', [['Das dauert halt immer etwas länger.', 'Resignation'], ['Wohl Ende des Monats.', 'Vermutung'], ['Das wird schon klappen.', 'Beruhigung'], ['Sie schreiben ja heute das Protokoll.', 'Erinnerung an Bekanntes']], { audio: 'Das dauert halt immer etwas länger. Wohl Ende des Monats. Das wird schon klappen. Sie schreiben ja heute das Protokoll.' }),
    ],
  },
  3: {
    i: "Modal particles ja, doch, mal, denn: friendly requests, shared knowledge and interest. // Kiplik ilgeçler ja, doch, mal, denn: samimi ricalar, ortak bilgi ve ilgi. // Modalne čestice ja, doch, mal, denn: ljubazne molbe, zajedničko znanje i zanimanje.",
    g: ['de-g-modal-particles', "ja = we both know it (Das wissen Sie ja). doch / mal / doch mal soften requests and invitations (Kommen Sie doch mal vorbei). denn shows interest in questions (Wie war es denn?). Particles stand unstressed in the middle field, never in position 1. // ja = ikimiz de biliyoruz (Das wissen Sie ja). doch / mal / doch mal rica ve davetleri yumuşatır (Kommen Sie doch mal vorbei). denn sorularda ilgi gösterir (Wie war es denn?). İlgeçler orta alanda vurgusuz durur, asla 1. konumda değil. // ja = obojica znamo (Das wissen Sie ja). doch / mal / doch mal ublažavaju molbe i pozive (Kommen Sie doch mal vorbei). denn u pitanjima pokazuje zanimanje (Wie war es denn?). Čestice stoje nenaglašene u srednjem polju, nikad na prvom mjestu.",
      [['Das haben wir ja letzte Woche besprochen.', "We discussed that last week, as you know. // Bunu zaten geçen hafta konuştuk. // To smo već prošle sedmice raspravili."], ['Setzen Sie sich doch!', "Do sit down! // Otursanıza! // Pa sjednite!"]]],
    v: [w('ja', 'particle', "(particle) as you know, after all // (vurgu edatı) ya, zaten // (čestica) pa, ionako|ionako", { id: 'ja-particle' }), w('doch', 'particle', "(softens a request); after all // -sana/-senize; ya // (čestica) pa, ipak|ipak", { id: 'doch-particle' }), w('mal', 'particle', "(particle) just (softens a request) // (rica edatı) bir, -sana // (čestica u molbi) de|deder", { id: 'mal-particle' }), w('denn', 'particle', "(interest in questions) // ki, peki (sorularda) // pa (u pitanjima)", { id: 'denn-particle' })],
    s: [
      s('Schauen Sie sich die Zahlen doch mal genauer an.', "Why don't you take a closer look at the figures. // Rakamlara bir daha yakından baksanıza. // Pogledajte malo bolje brojke.", 'doch mal'),
      s('Wie ist das Gespräch mit dem Kunden denn gelaufen?', "So how did the conversation with the client go? // Müşteriyle görüşme nasıl geçti peki? // Pa kako je prošao razgovor s klijentom?", 'denn'),
      s('Sie kennen das Problem ja schon aus dem letzten Projekt.', "You already know the problem from the last project, after all. // Sorunu zaten son projeden biliyorsunuz. // Problem već znate iz posljednjeg projekta.", 'ja'),
    ],
    x: [
      Z('multiple_blanks', 'Kommen Sie ___ ___ in mein Büro, dann können wir das in Ruhe besprechen. Sie wissen ___, dass ich morgen nicht da bin.', [['doch', ['doch', 'denn', 'wohl']], ['mal', ['mal', 'ja', 'halt']], ['ja', ['ja', 'denn', 'mal']]]),
      O('word_ordering', 'Bilden Sie eine freundliche Bitte.', 'Können || Sie || mir || die Datei || mal || schicken?', { distractors: ['doch mal'] }),
      C('appropriate_response', 'Eine Kollegin sieht sehr gestresst aus. Was fragen Sie?', ['Was ist denn los?', 'Was ist ja los?', 'Was ist mal los?'], 0),
      I('sentence_transformation', 'Machen Sie die Aufforderung freundlicher (doch mal): Rufen Sie Herrn Brandl an.', ['Rufen Sie doch mal Herrn Brandl an.', 'Rufen Sie Herrn Brandl doch mal an.']),
      P('repeat_sentence', { text: 'Kommen Sie doch mal vorbei, wenn Sie Zeit haben.' }, { hint: "The particles are unstressed; stress VORbei and ZEIT. // İlgeçler vurgusuzdur; VORbei ve ZEIT vurgulanır. // Čestice su nenaglašene; naglasite VORbei i ZEIT." }),
    ],
  },
  4: {
    i: "Chairing a meeting: opening, steering, interrupting politely, closing. // Toplantı yönetmek: açılış, yönlendirme, kibarca söz kesme, kapanış. // Vođenje sastanka: otvaranje, usmjeravanje, ljubazno prekidanje, zatvaranje.",
    v: [
      w('zum Punkt kommen', 'phrase', "to get to the point // sadede gelmek // preći na stvar", { id: 'zum-punkt-kommen' }),
      vb('zusammenfassen', 'fasst zusammen|fasste zusammen|hat zusammengefasst', "to summarize // özetlemek // sažeti"),
      w('Wie verbleiben wir?', 'expression', "What have we agreed?|Where do we go from here? // Ne üzerinde anlaştık?|Nasıl devam ediyoruz? // Na čemu smo ostali?", { id: 'wie-verbleiben-wir' }),
      n('Zeitrahmen', 'm', 'die Zeitrahmen', "time frame // zaman çerçevesi // vremenski okvir"),
    ],
    r: 'sitzung moderieren tagesordnungspunkt wortmeldung vertagen',
    s: [
      s('Ich schlage vor, dass wir zum Punkt kommen, wir haben nur eine Stunde.', "I suggest we get to the point; we only have an hour. // Sadede gelmeyi öneriyorum, sadece bir saatimiz var. // Predlažem da pređemo na stvar, imamo samo sat vremena.", 'zum Punkt kommen'),
      s('Darf ich Sie kurz unterbrechen? Wir sind etwas vom Thema abgekommen.', "May I interrupt you for a moment? We've drifted off the topic a bit. // Sizi kısaca bölebilir miyim? Konudan biraz uzaklaştık. // Smijem li vas nakratko prekinuti? Malo smo se udaljili od teme.", 'unterbrechen'),
      s('Lassen Sie mich die Ergebnisse kurz zusammenfassen.', "Let me briefly summarize the results. // Sonuçları kısaca özetleyeyim. // Dozvolite da ukratko sažmem rezultate.", 'zusammenfassen'),
    ],
    x: [
      K('word_categorization', [['eröffnen', ['Ich begrüße Sie herzlich zu unserer Sitzung.', 'Heute haben wir drei Punkte auf der Tagesordnung.']], ['steuern', ['Darf ich Sie kurz unterbrechen?', 'Kommen wir zum nächsten Punkt.']], ['abschließen', ['Lassen Sie mich kurz zusammenfassen.', 'Vielen Dank für Ihre Beiträge.']]]),
      R('guided_conversation', "You chair a meeting. A colleague talks too long about a side topic. Steer the meeting. // Bir toplantıyı yönetiyorsunuz. Bir meslektaş yan bir konuda çok uzun konuşuyor. Toplantıyı yönlendirin. // Vodite sastanak. Kolega predugo priča o sporednoj temi. Usmjerite sastanak.", [
        ['Herr Lorenz', '… und deshalb finde ich, dass auch die Kantine dringend renoviert werden müsste, das Essen ist ja …', "… and that's why I think the canteen urgently needs renovating too, the food is … // … ve bu yüzden kantinin de acilen yenilenmesi gerektiğini düşünüyorum, yemekler de … // … i zato mislim da bi i kantinu hitno trebalo renovirati, hrana je …"],
        LT(['Entschuldigung, darf ich Sie kurz unterbrechen? Die Kantine ist heute nicht auf der Tagesordnung. Können wir das beim nächsten Mal besprechen?', 'Hören Sie auf, das interessiert niemanden.', 'Ja, die Kantine ist schrecklich.'], 0),
        ['Herr Lorenz', 'Natürlich, Entschuldigung.', "Of course, sorry. // Tabii, kusura bakmayın. // Naravno, izvinite."],
        LT(['Kein Problem. Dann kommen wir zurück zu Punkt zwei: dem Budget.', 'Gut, dann ist die Sitzung zu Ende.', 'Das macht nichts, erzählen Sie weiter.'], 0),
      ]),
      P('presentation', { q: 'Eröffnen Sie eine Sitzung (ca. 1 Minute): Begrüßung, Ziel, drei Tagesordnungspunkte, Zeitrahmen, Protokoll.', model: 'Guten Morgen, ich begrüße Sie herzlich zu unserer Abteilungssitzung. Ziel ist heute, über das neue Bestellsystem zu entscheiden. Wir haben drei Tagesordnungspunkte: erstens den Stand der Testphase, zweitens die Kosten und drittens die Schulungen. Wir haben eine Stunde Zeit, also bis elf Uhr. Frau Yilmaz schreibt freundlicherweise das Protokoll. Gibt es noch Ergänzungen zur Tagesordnung? Gut, dann fangen wir an.' }),
    ],
  },
  5: {
    i: "halt, eben, wohl, schon: resignation, assumption and reassurance. // halt, eben, wohl, schon: kabullenme, tahmin ve güvence. // halt, eben, wohl, schon: rezignacija, pretpostavka i umirivanje.",
    g: ['de-g-modal-particles', "eben / halt = it can't be changed (Das ist halt so. Dann warten wir eben.). wohl = probably (Er hat es wohl vergessen.). schon = reassurance (Das wird schon klappen.) or concession (Das ist schon richtig, aber …). // eben / halt = değiştirilemez (Das ist halt so.). wohl = herhalde (Er hat es wohl vergessen.). schon = güvence (Das wird schon klappen.) ya da kabul (Das ist schon richtig, aber … — Doğru, ama …). // eben / halt = ne može se promijeniti (Das ist halt so.). wohl = vjerovatno (Er hat es wohl vergessen.). schon = umirivanje (Das wird schon klappen.) ili ustupak (Das ist schon richtig, aber … — Jeste tačno, ali …).",
      [['Die Bahn hat Verspätung – dann fangen wir eben später an.', "The train is late – well, then we'll just start later. // Tren rötarlı – o zaman daha geç başlarız artık. // Voz kasni – onda ćemo jednostavno početi kasnije."], ['Das ist schon ein gutes Argument, aber es ist zu teuer.', "It's certainly a good argument, but it's too expensive. // İyi bir argüman, doğru, ama çok pahalı. // To jeste dobar argument, ali preskupo je."]]],
    v: [w('halt', 'particle', "just, simply (resignation) // işte, ne yapalım // eto|šta ćeš", { id: 'halt-particle', region: 'southern Germany, Austria (also widespread elsewhere)' }), w('eben', 'particle', "just, simply (resignation) // işte, artık // eto|jednostavno", { id: 'eben-particle' }), w('wohl', 'particle', "probably // herhalde // valjda|vjerovatno", { id: 'wohl-particle' }), vb('klappen', 'klappt|klappte|hat geklappt', "to work out // yolunda gitmek, olmak // uspjeti|ispasti dobro", { reg: 'informal' })],
    s: [
      s('Keine Sorge, das wird schon klappen.', "Don't worry, it'll work out. // Merak etme, olur o. // Ne brini, biće to dobro.", 'schon'),
      s('Der Drucker ist schon wieder kaputt – das ist halt so bei alten Geräten.', "The printer is broken again – that's just how it is with old machines. // Yazıcı yine bozuk – eski cihazlarda hep böyle işte. // Printer je opet pokvaren – šta ćeš, tako je sa starim uređajima.", 'halt'),
      s('Frau Arslan ist noch nicht da. Sie steht wohl im Stau.', "Ms Arslan isn't here yet. She's probably stuck in traffic. // Arslan Hanım henüz gelmedi. Herhalde trafikte. // Gospođa Arslan još nije tu. Vjerovatno je u gužvi.", 'wohl'),
    ],
    x: [
      C('scenario_decision', 'Ihr Kollege ist nervös vor seiner ersten Präsentation. Was sagen Sie?', ['Das schaffst du schon!', 'Das schaffst du wohl.', 'Das schaffst du halt.'], 0),
      Z('fill_blank', 'Der Chef ist heute nicht im Büro. Er ist ___ krank.', [['wohl', ['wohl', 'schon', 'mal']]]),
      I('sentence_transformation', 'Drücken Sie Resignation aus (eben): Wir müssen noch einmal von vorn anfangen.', ['Wir müssen eben noch einmal von vorn anfangen.', 'Dann müssen wir eben noch einmal von vorn anfangen.']),
      C('mc_comprehension', 'Was bedeutet „schon“ in: „Das ist schon richtig, aber wir haben kein Budget.“?', ['Der Sprecher gibt dem anderen teilweise recht, widerspricht dann aber.', 'Etwas ist bereits passiert.', 'Der Sprecher ist sich sicher, dass es klappt.'], 0),
      M('word_matching', [['Er hat wohl verschlafen.', "He probably overslept. // Herhalde uyuya kalmış. // Valjda je zaspao."], ['Dann eben nicht.', "Well, then not. // O zaman olmasın. // Pa onda ništa."], ['Das wird schon.', "It'll be fine. // Olur o. // Biće dobro."], ['Das ist halt so.', "That's just how it is. // Durum bu işte. // Tako je kako je."]]),
    ],
  },
  6: {
    i: "A difficult meeting: what do the particles reveal about the speakers? // Zor bir toplantı: ilgeçler konuşanlar hakkında ne söylüyor? // Težak sastanak: šta čestice otkrivaju o govornicima?",
    v: [w('genervt', 'adjective', "annoyed // sinirli, bıkmış // iznerviran", { reg: 'informal' }), n('Kompromissvorschlag', 'm', 'die Kompromissvorschläge', "proposed compromise // uzlaşma önerisi // kompromisni prijedlog")],
    r: 'einwand abstimmen sitzung',
    d: dl("Eine schwierige Besprechung // Zor bir toplantı // Težak sastanak", "In a hospital, ward staff discuss a new shift plan. Amra speaks for the nurses; Dr. Neumann represents the management. // Bir hastanede servis personeli yeni bir vardiya planını tartışıyor. Amra hemşireler adına konuşuyor; Dr. Neumann yönetimi temsil ediyor. // U bolnici osoblje odjela raspravlja o novom planu smjena. Amra govori u ime medicinskih sestara; dr. Neumann predstavlja upravu.", [
      ['Dr. Neumann', 'Der neue Schichtplan gilt ab März. Das haben wir ja schon im Januar angekündigt.', "The new shift plan applies from March. We announced that back in January, as you know. // Yeni vardiya planı marttan itibaren geçerli. Bunu zaten ocakta duyurmuştuk. // Novi plan smjena važi od marta. To smo već u januaru najavili."],
      ['Amra', 'Angekündigt schon, aber mit uns hat doch niemand gesprochen. Zwölf-Stunden-Dienste am Wochenende sind für viele Kolleginnen mit Kindern nicht machbar.', "Announced, yes, but nobody actually talked to us. Twelve-hour shifts at weekends aren't feasible for many colleagues with children. // Duyurulmuştu, evet, ama bizimle kimse konuşmadı ki. Hafta sonu on iki saatlik nöbetler çocuklu birçok meslektaşım için yapılabilir değil. // Najavljeno jeste, ali s nama niko nije razgovarao. Smjene od dvanaest sati vikendom nisu izvodljive za mnoge kolegice s djecom."],
      ['Dr. Neumann', 'Ich verstehe Sie ja, aber wir haben halt zu wenig Personal. Irgendwie müssen wir die Dienste besetzen.', "I do understand you, but we simply don't have enough staff. Somehow we have to cover the shifts. // Sizi anlıyorum ama personelimiz yetersiz işte. Nöbetleri bir şekilde doldurmamız gerekiyor. // Razumijem vas, ali eto, imamo premalo osoblja. Nekako moramo popuniti smjene."],
      ['Pfleger Lukas', 'Und was passiert denn, wenn noch mehr Leute kündigen? Dann haben wir noch weniger Personal.', "And what happens if even more people quit? Then we'll have even fewer staff. // Peki daha fazla kişi istifa ederse ne olacak? O zaman daha da az personelimiz olur. // A šta će biti ako još ljudi da otkaz? Onda ćemo imati još manje osoblja."],
      ['Amra', 'Ich hätte einen Kompromissvorschlag: Wer möchte, macht lange Dienste, und wer Kinder hat, bleibt bei acht Stunden. Wir probieren das drei Monate aus.', "I'd have a compromise proposal: whoever wants does long shifts, and whoever has children stays at eight hours. We try it out for three months. // Bir uzlaşma önerim var: İsteyen uzun nöbet tutsun, çocuğu olan sekiz saatte kalsın. Bunu üç ay deneyelim. // Imala bih kompromisni prijedlog: ko želi, radi duge smjene, a ko ima djecu, ostaje na osam sati. Probamo to tri mjeseca."],
      ['Dr. Neumann', 'Hm. Das wäre wohl organisatorisch schwierig … aber gut, schicken Sie mir mal einen konkreten Plan.', "Hm. That would probably be difficult to organize … but all right, send me a concrete plan. // Hmm. Bu organizasyon açısından herhalde zor olur … ama peki, bana somut bir plan gönderin. // Hm. To bi vjerovatno bilo organizaciono teško … ali dobro, pošaljite mi konkretan plan."],
      ['Amra', 'Mache ich. Das kriegen wir schon hin.', "Will do. We'll manage it. // Yaparım. Hallederiz. // Hoću. Snaći ćemo se mi."],
    ]),
    x: [
      C('speaker_intention', 'Dr. Neumann sagt: „Das haben wir ja schon im Januar angekündigt.“ Was will sie damit sagen?', ['Alle hätten es wissen müssen.', 'Sie hat es vergessen.', 'Sie fragt, ob alle es wissen.'], 0),
      C('speaker_intention', 'Wie klingt Amras „aber mit uns hat doch niemand gesprochen“?', ['vorwurfsvoll', 'erfreut', 'unsicher'], 0),
      C('speaker_intention', '„Wir haben halt zu wenig Personal.“ – Dr. Neumann klingt …', ['resigniert', 'begeistert', 'ironisch'], 0),
      C('dialogue_comprehension', 'Worauf einigen sich die beiden am Ende?', ['Amra schickt einen konkreten Plan für einen Test von drei Monaten.', 'Der alte Schichtplan bleibt.', 'Alle müssen lange Dienste machen.'], 0),
      I('listen_type', "Write what you hear. // Duyduğunuzu yazın. // Napišite šta čujete.", ['Das kriegen wir schon hin.'], { audio: 'Das kriegen wir schon hin.' }),
    ],
  },
  7: {
    i: "Results minutes: structure and typical language. // Sonuç tutanağı: yapı ve tipik dil. // Zapisnik s rezultatima: struktura i tipičan jezik.",
    v: [
      n('Ergebnisprotokoll', 'n', 'die Ergebnisprotokolle', "results minutes // sonuç tutanağı // zapisnik s rezultatima"),
      n('Verlaufsprotokoll', 'n', 'die Verlaufsprotokolle', "detailed (verbatim) minutes // ayrıntılı tutanak // detaljan zapisnik"),
      n('Protokollführer', 'm', 'die Protokollführer', "minute-taker // tutanak tutan kişi // zapisničar", { f: { feminine: 'die Protokollführerin' } }),
      w('anwesend', 'adjective', "present // hazır, mevcut // prisutan"),
      w('entschuldigt', 'adjective', "excused (absent with apology) // mazeretli // opravdano odsutan", { id: 'entschuldigt-absent' }),
      w('verantwortlich', 'adjective', "responsible // sorumlu // odgovoran"),
    ],
    r: 'beschluss tagesordnungspunkt protokoll',
    rd: rd('Ergebnisprotokoll der Teambesprechung', 'professional', `
Ergebnisprotokoll – Teambesprechung Abteilung Projekte (Fiktives Beispiel)
Datum: Montag, 3. März, 9:00–9:50 Uhr
Ort: Besprechungsraum 2
Anwesend: Herr Weber (Leitung), Herr Kaya, Frau Lang, Herr Lorenz
Entschuldigt: Frau Yilmaz
Protokoll: Frau Schmidt

TOP 1: Stand Schulprojekt
Die Module sind montiert. Die Freigabe durch den Netzbetreiber steht noch aus und wird für Ende März erwartet.
Ergebnis: Herr Kaya fragt wöchentlich beim Netzbetreiber nach.

TOP 2: Eröffnungsfeier an der Schule
Die Schule wünscht eine kleine Feier. Das Team unterstützt die Idee grundsätzlich. Herr Kaya weist darauf hin, dass der Termin von der Freigabe abhängt.
Ergebnis: Frau Schmidt klärt bis 10. März mit der Schulleitung Termin und Umfang. Beschluss in der nächsten Sitzung.

TOP 3: Urlaubsplanung Sommer
Bis 15. März tragen alle ihre Wünsche in den gemeinsamen Kalender ein. Bei Überschneidungen entscheidet Herr Weber nach Rücksprache.

TOP 4: Neue Software
Vertagt auf die nächste Sitzung.

Nächste Sitzung: Montag, 10. März, 9:00 Uhr`,
      [['ausstehen', "to be pending, outstanding // beklemede olmak // biti na čekanju"], ['grundsätzlich', "in principle // prensipte // u principu"], ['hinweisen auf', "to point out // dikkat çekmek // ukazati na"], ['der Umfang', "scope, size // kapsam // obim"], ['die Überschneidung', "overlap // çakışma // preklapanje"], ['die Rücksprache', "consultation // danışma, görüşme // dogovor|konsultacija"]],
      [
        q('main_idea', 'Was ist das Besondere an einem Ergebnisprotokoll?', ['Es hält vor allem Ergebnisse und Aufgaben fest, nicht den ganzen Gesprächsverlauf.', 'Es gibt jede Wortmeldung wörtlich wieder.', 'Es enthält die persönliche Meinung der Protokollführerin.'], 0),
        q('specific_information', 'Wer war nicht bei der Sitzung?', ['Frau Yilmaz', 'Frau Schmidt', 'Herr Lorenz'], 0),
        TF('Über die Eröffnungsfeier wurde schon endgültig entschieden.', false),
        q('specific_information', 'Bis wann sollen die Urlaubswünsche eingetragen werden?', ['bis 15. März', 'bis 10. März', 'bis Ende März'], 0),
        q('contextual_vocabulary', '„Die Freigabe steht noch aus“ bedeutet:', ['Die Freigabe ist noch nicht erfolgt.', 'Die Freigabe wurde abgelehnt.', 'Die Freigabe steht im Protokoll.'], 0),
      ]),
    x: [
      C('missing_paragraph', 'Welcher Eintrag passt zu „TOP 4: Neue Software“ in einem Ergebnisprotokoll?', ['Vertagt auf die nächste Sitzung.', 'Herr Lorenz sagte, dass er die alte Software eigentlich ganz gut findet, aber …', 'Ich finde die neue Software super.'], 0),
      C('vocabulary_in_context', 'Frau Yilmaz war krank und hat sich vorher abgemeldet. Im Protokoll steht sie unter: ___', ['Entschuldigt', 'Anwesend', 'Verantwortlich'], 0),
    ],
  },
  8: {
    i: "Meeting culture in Germany: punctuality, agendas and direct feedback. // Almanya'da toplantı kültürü: dakiklik, gündem ve doğrudan geri bildirim. // Kultura sastanaka u Njemačkoj: tačnost, dnevni red i direktna povratna informacija.",
    v: [w('sachlich', 'adjective', "objective, matter-of-fact // nesnel, konuya odaklı // činjeničan|objektivan"), w('ergebnisorientiert', 'adjective', "results-oriented // sonuç odaklı // usmjeren na rezultat"), n('Hierarchie', 'f', 'die Hierarchien', "hierarchy // hiyerarşi // hijerarhija")],
    r: 'puenktlich tagesordnung protokoll',
    rd: rd('Pünktlich, sachlich, ergebnisorientiert?', 'culture', `
Wer zum ersten Mal an einer Besprechung in einem deutschen Unternehmen teilnimmt, bemerkt oft drei Dinge: Die Sitzung beginnt pünktlich, es gibt eine Tagesordnung, und am Ende wird festgehalten, wer was bis wann erledigt. Für viele gilt eine Besprechung ohne klares Ergebnis als Zeitverschwendung.

Auch der Ton ist oft sachlicher als in anderen Ländern. Kritik wird relativ direkt geäußert – „Das funktioniert so nicht“ – und ist meistens nicht persönlich gemeint. Wer aus einer Kultur kommt, in der man Widerspruch eher indirekt ausdrückt, empfindet das manchmal als unhöflich.

Gleichzeitig sind die Unterschiede zwischen Branchen und Generationen groß. In vielen jungen Firmen duzen sich alle, die Hierarchien sind flach, und Besprechungen finden im Stehen oder per Video statt. In traditionellen Betrieben, in Behörden oder in Österreich spielen Titel und formelle Anrede dagegen oft noch eine größere Rolle („Frau Magister“, „Herr Doktor“).

Ein Tipp: Wenn Sie unsicher sind, beobachten Sie in den ersten Sitzungen, wie die anderen sprechen – und fragen Sie im Zweifel lieber einmal nach.`,
      [['festhalten', "to record, to note down // kayda geçirmek // zabilježiti"], ['die Zeitverschwendung', "waste of time // zaman kaybı // gubljenje vremena"], ['äußern', "to express // dile getirmek // izraziti"], ['der Widerspruch', "contradiction, objection // itiraz // proturječje|neslaganje"], ['empfinden als', "to perceive as // olarak algılamak // doživjeti kao"], ['flach', "flat // düz, yassı // ravan|plitak"]],
      [
        q('main_idea', 'Welche Aussage fasst den Text am besten zusammen?', ['Deutsche Sitzungen sind oft strukturiert und direkt, aber es gibt große Unterschiede.', 'In Deutschland gibt es keine Hierarchien mehr.', 'Kritik ist in deutschen Firmen verboten.'], 0),
        TF('Direkte Kritik ist in Deutschland meistens persönlich gemeint.', false),
        q('mc_comprehension', 'Wo spielen Titel laut Text oft eine größere Rolle?', ['in traditionellen Betrieben, Behörden und in Österreich', 'in jungen Start-ups', 'in Videokonferenzen'], 0),
      ]),
    x: [
      C('scenario_decision', 'Sie kommen zehn Minuten zu spät zu einer Sitzung. Was tun Sie?', ['Ich entschuldige mich kurz und setze mich leise dazu.', 'Ich erkläre ausführlich, warum der Bus Verspätung hatte.', 'Ich frage, ob man noch einmal von vorn anfangen kann.'], 0),
      W('short_message', "A new colleague from abroad asks you for three tips for their first meeting in a German company. Write a short chat message (50–70 words) using at least two modal particles. // Yurt dışından yeni bir meslektaş Alman bir şirketteki ilk toplantısı için üç ipucu istiyor. En az iki kiplik ilgeç kullanarak kısa bir sohbet mesajı yazın (50–70 sözcük). // Nova kolegica iz inostranstva traži od vas tri savjeta za svoj prvi sastanak u njemačkoj firmi. Napišite kratku poruku (50–70 riječi) s barem dvije modalne čestice.", 50, 70, ['vocabulary', 'task', 'formality'],
        'Hi Sara, keine Sorge, das wird schon! Drei Tipps: Sei pünktlich, die Sitzungen fangen hier wirklich um neun an. Lies dir die Tagesordnung vorher mal durch, dann kannst du dich gut vorbereiten. Und wenn jemand direkt Kritik äußert, ist das meistens nicht persönlich gemeint – das ist halt so üblich. Frag mich doch einfach, wenn du etwas nicht verstehst!', []),
    ],
  },
  9: {
    i: "Writing results minutes. // Sonuç tutanağı yazmak. // Pisanje zapisnika s rezultatima.",
    v: [vb('festlegen', 'legt fest|legte fest|hat festgelegt', "to determine, to set // belirlemek // utvrditi|odrediti"), n('Zuständigkeit', 'f', 'die Zuständigkeiten', "responsibility, competence // yetki alanı, sorumluluk // nadležnost")],
    r: 'ergebnisprotokoll beschluss verantwortlich vertagen anwesend',
    x: [
      I('sentence_transformation', 'Schreiben Sie im Protokollstil (Präsens, sachlich): Lukas hat gesagt: „Ich mache die Liste bis Freitag.“', ['Lukas erstellt die Liste bis Freitag.', 'Herr Lukas erstellt die Liste bis Freitag.', 'Lukas macht die Liste bis Freitag.']),
      C('correct_sentence_selection', 'Welcher Satz passt in ein Ergebnisprotokoll?', ['Frau Lang übernimmt die Planung der Schulung bis 20. Mai.', 'Frau Lang hat dann, glaube ich, gesagt, dass sie das vielleicht machen kann.', 'Frau Lang war doch mal wieder total motiviert!'], 0),
      W('description', "Write results minutes (100–130 words) for this meeting: Team of four, topic 'summer party'. Decisions: date 12 July, budget €600, Ms Arslan books the location by 1 June; the music question is postponed. One person absent (excused). Use a clear structure (date, present, TOPs, results, next meeting). // Bu toplantı için sonuç tutanağı yazın (100–130 sözcük): Dört kişilik ekip, konu 'yaz partisi'. Kararlar: tarih 12 Temmuz, bütçe 600 €, Arslan Hanım mekânı 1 Haziran'a kadar ayarlıyor; müzik meselesi erteleniyor. Bir kişi mazeretli. Net bir yapı kullanın. // Napišite zapisnik s rezultatima (100–130 riječi) za ovaj sastanak: tim od četiri osobe, tema 'ljetna zabava'. Odluke: datum 12. juli, budžet 600 €, gđa Arslan rezerviše prostor do 1. juna; pitanje muzike se odgađa. Jedna osoba opravdano odsutna. Koristite jasnu strukturu.", 100, 130, ['structure', 'formality', 'task', 'clarity'],
        'Ergebnisprotokoll – Teambesprechung Sommerfest\nDatum: 14. Mai, 14:00–14:40 Uhr\nAnwesend: Frau Arslan, Herr Kaya, Frau Lang (Leitung), Herr Lorenz\nEntschuldigt: Frau Yilmaz\nProtokoll: Herr Lorenz\n\nTOP 1: Termin\nDas Sommerfest findet am 12. Juli statt.\n\nTOP 2: Budget und Ort\nDas Budget beträgt 600 Euro. Frau Arslan reserviert bis 1. Juni einen geeigneten Ort und informiert das Team per E-Mail.\n\nTOP 3: Musik\nVertagt auf die nächste Sitzung. Alle sammeln bis dahin Ideen.\n\nNächste Sitzung: 28. Mai, 14:00 Uhr',
        ["header with date, present, excused // tarih, katılanlar, mazeretliler // zaglavlje s datumom, prisutnima, odsutnima", "results, not discussion // tartışma değil sonuçlar // rezultati, ne diskusija", "who does what by when // kim neyi ne zamana kadar yapıyor // ko šta radi do kada", "present tense, neutral style // şimdiki zaman, nesnel üslup // prezent, neutralan stil"]),
    ],
  },
  10: {
    i: "Review: meetings and modal particles. // Tekrar: toplantılar ve kiplik ilgeçler. // Ponavljanje: sastanci i modalne čestice.",
    r: 'sitzung tagesordnungspunkt wortmeldung beschluss abstimmen mehrheit vertagen einwand ergebnisprotokoll zusammenfassen ja-particle doch-particle halt-particle wohl-particle',
    x: [
      Z('multiple_blanks', 'A: Wo ist ___ Herr Lorenz? B: Der ist ___ noch beim Kunden. A: Na gut, dann fangen wir ___ ohne ihn an. Er kennt die Tagesordnung ___.', [['denn', ['denn', 'halt', 'schon']], ['wohl', ['wohl', 'doch', 'mal']], ['eben', ['eben', 'denn', 'wohl']], ['ja', ['ja', 'denn', 'mal']]]),
      C('appropriate_response', 'Die Sitzungsleiterin fragt: „Gibt es noch Wortmeldungen?“ Sie möchten etwas sagen.', ['Ja, ich hätte noch eine kurze Anmerkung zu Punkt zwei.', 'Nein, ich will nach Hause.', 'Was ist eine Wortmeldung?'], 0),
      M('word_matching', [['einen Punkt', 'vertagen'], ['über einen Antrag', 'abstimmen'], ['einen Einwand', 'erheben'], ['die Ergebnisse', 'zusammenfassen'], ['das Protokoll', 'führen']]),
      I('grammar_correction', 'Korrigieren Sie die Wortstellung: Doch kommen Sie mal herein!', ['Kommen Sie doch mal herein!']),
      C('identify_spoken_word', 'Welche Partikel hören Sie?', ['halt', 'mal', 'wohl'], 0, { audio: 'Das ist halt so, da kann man nichts machen.' }),
      R('roleplay', "Role play: you are the team lead. Close the meeting: summarize, assign tasks, set the next date. // Rol oyunu: Ekip liderisiniz. Toplantıyı kapatın: özetleyin, görev verin, sonraki tarihi belirleyin. // Igra uloga: vi ste vođa tima. Zatvorite sastanak: sažmite, podijelite zadatke, odredite sljedeći termin.", [
        ['Kollegin', 'Ich glaube, wir haben alles besprochen.', "I think we've discussed everything. // Sanırım her şeyi konuştuk. // Mislim da smo sve raspravili."],
        LT(['Gut, dann fasse ich kurz zusammen: Frau Lang kümmert sich um das Angebot, Herr Kaya um den Zeitplan.', 'Dann gehen wir jetzt.', 'Hat jemand Hunger?'], 0),
        ['Kollegin', 'Und wann sehen wir uns wieder?', "And when do we meet again? // Peki tekrar ne zaman görüşüyoruz? // A kada se ponovo vidimo?"],
        LT(['Ich schlage Donnerstag um zehn vor. Passt das allen? Dann vielen Dank für die konstruktive Sitzung!', 'Irgendwann.', 'Das ist halt so.'], 0),
      ]),
    ],
  },
};
