const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Political processes: coalition, opposition, draft bill. // Siyasi süreçler: koalisyon, muhalefet, yasa tasarısı. // Politički procesi: koalicija, opozicija, nacrt zakona.",
    v: [
      n('Koalition', 'f', 'die Koalitionen', "coalition // koalisyon // koalicija"),
      n('Opposition', 'f', 'die Oppositionen', "opposition // muhalefet // opozicija"),
      n('Gesetzentwurf', 'm', 'die Gesetzentwürfe', "draft bill // yasa tasarısı // nacrt zakona"),
      n('Abgeordnete', 'm', 'die Abgeordneten', "member of parliament // milletvekili // poslanik|zastupnik", { n: "Adjectival noun: der/die Abgeordnete, ein Abgeordneter. // Sıfattan türeme isim. // Pridjevska imenica." }),
      n('Gesetz', 'n', 'die Gesetze', "law // yasa, kanun // zakon"),
      vb('verabschieden', 'verabschiedet|verabschiedete|hat verabschiedet', "to pass (a law) // (yasa) kabul etmek // usvojiti (zakon)", { id: 'verabschieden-law' }),
      n('Ministerium', 'n', 'die Ministerien', "ministry // bakanlık // ministarstvo"),
      n('Haushalt', 'm', 'die Haushalte', "budget (public) // bütçe // budžet", { id: 'haushalt-budget' }),
      w('umstritten', 'adjective', "controversial // tartışmalı // sporan|kontroverzan"),
      n('Abstimmung', 'f', 'die Abstimmungen', "vote // oylama // glasanje"),
    ],
    r: 'regierung partei bundestag mehrheit',
    s: [
      s('Die Koalition hat sich auf einen Gesetzentwurf geeinigt.', "The coalition has agreed on a draft bill. // Koalisyon bir yasa tasarısı üzerinde anlaştı. // Koalicija se dogovorila o nacrtu zakona.", 'Gesetzentwurf'),
      s('Die Opposition kritisiert den Haushalt als unsozial.', "The opposition criticizes the budget as socially unfair. // Muhalefet bütçeyi sosyal açıdan adaletsiz diye eleştiriyor. // Opozicija kritikuje budžet kao socijalno nepravedan.", 'Opposition'),
      s('Das Gesetz wurde nach langer Debatte verabschiedet.', "The law was passed after a long debate. // Yasa uzun bir tartışmanın ardından kabul edildi. // Zakon je usvojen nakon duge rasprave.", 'verabschiedet'),
    ],
    x: [
      O('sentence_ordering', 'Wie entsteht ein Gesetz? Ordnen Sie (vereinfacht).', 'Ein Ministerium schreibt einen Gesetzentwurf. || Der Entwurf wird im Parlament beraten. || Die Abgeordneten stimmen ab. || Das Gesetz wird verabschiedet. || Das Gesetz tritt in Kraft.', { unit: 'sentence' }),
      M('word_matching', [['die Koalition', "coalition // koalisyon // koalicija"], ['die Opposition', "opposition // muhalefet // opozicija"], ['der Haushalt', "budget // bütçe // budžet"], ['verabschieden', "to pass (a law) // kabul etmek // usvojiti"]]),
      C('vocabulary_in_context', 'Die Parteien, die nicht in der Regierung sind, bilden die ___.', ['Opposition', 'Koalition', 'Abstimmung'], 0),
      C('reverse_translation', "controversial // tartışmalı // sporan", ['umstritten', 'umständlich', 'unbestritten'], 0),
    ],
  },
  2: {
    i: "Background: a (fictional) municipal reform – an analytical news article. // Arka plan: (kurgusal) bir belediye reformu – analitik bir haber. // Pozadina: (izmišljena) općinska reforma – analitički članak.",
    v: [n('Reform', 'f', 'die Reformen', "reform // reform // reforma"), vb('umsetzen', 'setzt um|setzte um|hat umgesetzt', "to implement // uygulamak, hayata geçirmek // provesti|realizovati"), n('Bürgerbeteiligung', 'f', '(kein Plural)', "citizen participation // vatandaş katılımı // učešće građana")],
    r: 'gesetzentwurf umstritten haushalt-budget massnahme',
    rd: rd('Hintergrund: Was die Parkreform in Talstadt bedeutet (fiktiv)', 'news', `
(Fiktives Beispiel: Die Stadt Talstadt und alle Personen sind erfunden.)

Talstadt. Nach monatelangem Streit hat der Stadtrat am Donnerstag die umstrittene Parkreform beschlossen. Ab Januar sollen in der Innenstadt deutlich höhere Gebühren gelten; Anwohnerparkausweise werden teurer. Mit den Einnahmen sollen Busse und Radwege finanziert werden.

Die Befürworter argumentieren, der öffentliche Raum müsse gerechter verteilt werden. Ein Auto stehe im Durchschnitt mehr als 23 Stunden am Tag still, sagte Bürgermeisterin Kerstin Albers. Kritiker halten dagegen, die Reform belaste vor allem Menschen, die auf das Auto angewiesen seien – etwa Pflegekräfte im Schichtdienst oder Handwerker.

Tatsächlich zeigt die Debatte ein typisches Problem: Viele Bürgerinnen und Bürger fühlen sich übergangen. Die Opposition bemängelt, die Bürgerbeteiligung habe zu spät begonnen. „Die Anwohner hätten von Anfang an einbezogen werden müssen“, so der Fraktionsvorsitzende Max Kühn. Die Verwaltung räumt ein, die Kommunikation hätte besser sein können.

Wie die Reform umgesetzt werden kann, ist noch offen. Ausnahmen für soziale Berufe sollen geprüft werden. Ob die Einnahmen tatsächlich in den Nahverkehr fließen, muss der Haushalt des nächsten Jahres zeigen.`,
      [['der Anwohner', "resident // bölge sakini // stanovnik (ulice/kvarta)"], ['der Befürworter', "supporter // destekçi // pobornik"], ['angewiesen sein auf', "to depend on // -e muhtaç olmak // zavisiti od"], ['übergehen', "to pass over, to ignore // görmezden gelmek // zaobići|prenebregnuti"], ['bemängeln', "to criticize, to find fault with // kusur bulmak // zamjeriti"], ['einbeziehen', "to include, to involve // dahil etmek // uključiti"]],
      [
        q('main_idea', 'Worum geht es in dem Artikel?', ['um eine beschlossene, aber umstrittene Parkreform und ihre Probleme', 'um den Bau einer neuen Autobahn', 'um die Wahl einer neuen Bürgermeisterin'], 0),
        q('mc_comprehension', 'Wofür sollen die Einnahmen verwendet werden?', ['für Busse und Radwege', 'für neue Parkhäuser', 'für die Verwaltung'], 0),
        q('mc_comprehension', 'Welches Argument bringen die Kritiker?', ['Die Reform trifft Menschen, die auf das Auto angewiesen sind.', 'Die Gebühren sind zu niedrig.', 'Es gibt zu viele Radwege.'], 0),
        TF('Die Verwaltung behauptet, die Kommunikation sei perfekt gewesen.', false),
        q('specific_information', 'Was soll noch geprüft werden?', ['Ausnahmen für soziale Berufe', 'ein Verbot aller Autos', 'eine neue Wahl'], 0),
      ]),
    x: [
      C('contextual_vocabulary', '„Die Anwohner hätten von Anfang an einbezogen werden müssen“ – was meint Kühn?', ['Man hat die Anwohner zu spät beteiligt; das war ein Fehler.', 'Die Anwohner wurden von Anfang an beteiligt.', 'Die Anwohner wollen nicht beteiligt werden.'], 0),
      I('sentence_transformation', 'Aktiv: Man muss die Ausnahmen noch prüfen. → Passiv:', ['Die Ausnahmen müssen noch geprüft werden.']),
    ],
  },
  3: {
    i: "Present passive with modal verbs: Das Problem muss schnell gelöst werden. // Kiplik fiillerle şimdiki zaman edilgen. // Prezent pasiva s modalnim glagolima.",
    g: ['de-g-passive-modal', "Modal verb (conjugated) + participle + werden (at the end): Das Gesetz muss geändert werden. Der Antrag kann online gestellt werden. In the Präteritum: musste … geprüft werden. In subordinate clauses the modal goes to the very end: …, weil das Gesetz geändert werden muss. // Kiplik fiil (çekimli) + ortaç + werden (sonda): Das Gesetz muss geändert werden. Präteritum'da: musste … geprüft werden. Yan cümlede kiplik fiil en sona gider: …, weil das Gesetz geändert werden muss. // Modalni glagol (konjugiran) + particip + werden (na kraju): Das Gesetz muss geändert werden. U Präteritumu: musste … geprüft werden. U zavisnoj rečenici modalni glagol ide na sam kraj: …, weil das Gesetz geändert werden muss.",
      [['Der Antrag kann ab sofort online gestellt werden.', "The application can be submitted online with immediate effect. // Başvuru artık çevrimiçi yapılabilir. // Zahtjev se od sada može podnijeti online."]]],
    s: [
      s('Die Steuer soll im nächsten Jahr gesenkt werden.', "The tax is to be lowered next year. // Verginin gelecek yıl düşürülmesi planlanıyor. // Porez bi sljedeće godine trebao biti smanjen.", 'gesenkt werden'),
      s('Die Sitzung musste wegen eines Feueralarms unterbrochen werden.', "The session had to be interrupted because of a fire alarm. // Oturum yangın alarmı nedeniyle kesilmek zorunda kaldı. // Sjednica je morala biti prekinuta zbog požarnog alarma.", 'unterbrochen werden'),
    ],
    x: [
      Z('multiple_blanks', 'Der Gesetzentwurf muss noch vom Parlament ___ ___. Erst dann kann er ___ ___.', [['beschlossen', ['beschlossen', 'beschließen', 'beschloss']], ['werden', ['werden', 'worden', 'wird']], ['umgesetzt', ['umgesetzt', 'umsetzen', 'setzt um']], ['werden', ['werden', 'worden', 'sein']]]),
      I('sentence_transformation', 'Passiv: Man darf den Raum nicht betreten.', ['Der Raum darf nicht betreten werden.']),
      I('sentence_transformation', 'Passiv im Präteritum: Man konnte das Problem nicht lösen.', ['Das Problem konnte nicht gelöst werden.']),
      O('word_ordering', 'Nebensatz: Die Opposition fordert, dass …', 'dass || die Bürger || besser || informiert || werden || müssen', { distractors: ['worden'] }),
      I('grammar_correction', 'Korrigieren Sie: Die Straße muss repariert worden.', ['Die Straße muss repariert werden.']),
    ],
  },
  4: {
    i: "An interview with an MP: identify positions and evasions (fictional). // Bir milletvekiliyle röportaj: tutumları ve kaçamak yanıtları belirleyin (kurgusal). // Intervju s poslanicom: prepoznajte stavove i izbjegavanja (izmišljeno).",
    v: [vb('ausweichen', 'weicht aus|wich aus|ist ausgewichen', "to evade, to dodge // kaçamak cevap vermek, kaçınmak // izbjeći|izmaknuti"), n('Zusage', 'f', 'die Zusagen', "commitment, promise // söz, taahhüt // obećanje|pristanak"), vb('einräumen', 'räumt ein|räumte ein|hat eingeräumt', "to concede // kabul etmek // priznati")],
    r: 'abgeordnete reform haushalt-budget opposition',
    d: dl("Interview mit einer Abgeordneten // Bir milletvekiliyle röportaj // Intervju s poslanicom", "A (fictional) radio interview. Journalist Jan Peters talks to MP Dr. Sabine Roth about funding for public transport. // (Kurgusal) bir radyo röportajı. Gazeteci Jan Peters, milletvekili Dr. Sabine Roth ile toplu taşıma finansmanı hakkında konuşuyor. // (Izmišljeni) radijski intervju. Novinar Jan Peters razgovara s poslanicom dr. Sabine Roth o finansiranju javnog prevoza.", [
      ['Jan Peters', 'Frau Roth, Ihre Partei hat im Wahlkampf ein günstiges Nahverkehrsticket versprochen. Jetzt fehlt im Haushalt das Geld. Wird das Versprechen gebrochen?', "Ms Roth, your party promised a cheap public transport ticket during the election campaign. Now the money is missing from the budget. Is the promise being broken? // Roth Hanım, partiniz seçim kampanyasında ucuz bir toplu taşıma bileti vaat etti. Şimdi bütçede para yok. Söz tutulmayacak mı? // Gospođo Roth, vaša stranka je u kampanji obećala jeftinu kartu za javni prevoz. Sada u budžetu nedostaje novca. Hoće li obećanje biti prekršeno?"],
      ['Dr. Roth', 'Zunächst einmal: Wir stehen zu unseren Zielen. Klimaschutz im Verkehr ist uns sehr wichtig.', "First of all: we stand by our goals. Climate protection in transport is very important to us. // Her şeyden önce: Hedeflerimizin arkasındayız. Ulaşımda iklimin korunması bizim için çok önemli. // Prije svega: stojimo iza svojih ciljeva. Zaštita klime u saobraćaju nam je jako važna."],
      ['Jan Peters', 'Das war nicht meine Frage. Kommt das Ticket im nächsten Jahr – ja oder nein?', "That wasn't my question. Is the ticket coming next year – yes or no? // Sorum bu değildi. Bilet gelecek yıl geliyor mu – evet mi, hayır mı? // To nije bilo moje pitanje. Dolazi li karta sljedeće godine – da ili ne?"],
      ['Dr. Roth', 'Es muss natürlich solide finanziert werden. Darüber wird gerade intensiv verhandelt. Ich will den Gesprächen nicht vorgreifen.', "Of course it has to be soundly financed. That is currently being intensively negotiated. I don't want to anticipate the talks. // Elbette sağlam şekilde finanse edilmesi gerekiyor. Bu konu şu anda yoğun biçimde müzakere ediliyor. Görüşmelerin sonucunu önceden söylemek istemem. // Naravno, mora biti solidno finansirano. O tome se upravo intenzivno pregovara. Ne želim prejudicirati razgovore."],
      ['Jan Peters', 'Kritiker sagen, man hätte die Finanzierung vor der Wahl klären müssen.', "Critics say the financing should have been clarified before the election. // Eleştirmenler finansmanın seçimden önce netleştirilmesi gerektiğini söylüyor. // Kritičari kažu da je finansiranje trebalo razjasniti prije izbora."],
      ['Dr. Roth', 'Im Nachhinein ist man immer klüger. Ich räume ein, dass einige Zahlen zu optimistisch waren. Aber das Ziel bleibt richtig.', "Hindsight is always twenty-twenty. I admit that some figures were too optimistic. But the goal remains right. // Sonradan herkes akıllı olur. Bazı rakamların fazla iyimser olduğunu kabul ediyorum. Ama hedef doğru olmaya devam ediyor. // Naknadno je čovjek uvijek pametniji. Priznajem da su neke brojke bile preoptimistične. Ali cilj ostaje ispravan."],
      ['Jan Peters', 'Also keine Zusage für nächstes Jahr?', "So no commitment for next year? // Yani gelecek yıl için bir söz yok mu? // Dakle, nema obećanja za sljedeću godinu?"],
      ['Dr. Roth', 'Ich gebe heute keine Zusage, die ich morgen vielleicht nicht halten kann. Das wäre unseriös.', "I'm not giving a commitment today that I may not be able to keep tomorrow. That would be irresponsible. // Bugün yarın tutamayabileceğim bir söz vermiyorum. Bu ciddiyetsizlik olur. // Danas ne dajem obećanje koje sutra možda neću moći održati. To bi bilo neozbiljno."],
    ]),
    x: [
      C('speaker_intention', 'Wie reagiert Dr. Roth auf die erste Frage?', ['Sie weicht aus und spricht allgemein über Ziele.', 'Sie antwortet klar mit Ja.', 'Sie beendet das Interview.'], 0),
      C('speaker_intention', 'Was räumt Dr. Roth ein?', ['Einige Zahlen waren zu optimistisch.', 'Ihre Partei hat die Wahl verloren.', 'Das Ticket war eine schlechte Idee.'], 0),
      C('extended_listening', 'Was ist das Ergebnis des Interviews?', ['Es gibt keine feste Zusage für das Ticket im nächsten Jahr.', 'Das Ticket kommt sicher im Januar.', 'Das Ticket wird abgeschafft.'], 0),
      C('dialogue_comprehension', 'Was meint „Ich will den Gesprächen nicht vorgreifen“?', ['Sie will das Ergebnis der Verhandlungen nicht vorwegnehmen.', 'Sie will nicht mehr verhandeln.', 'Sie will die Gespräche beschleunigen.'], 0),
    ],
  },
  5: {
    i: "Criticizing past decisions: Das hätte früher entschieden werden müssen. // Geçmiş kararları eleştirmek. // Kritika prošlih odluka.",
    g: ['de-g-passive-modal', "Konjunktiv II past passive with a modal: hätte + participle + werden + modal infinitive. Das hätte verhindert werden können (= it could have been prevented, but wasn't). Perfekt indicative: hat … umgesetzt werden können. In subordinate clauses hätte/hat stands before the three verbs. // Kiplikli Konjunktiv II geçmiş edilgen: hätte + ortaç + werden + kiplik mastar. Das hätte verhindert werden können (= önlenebilirdi ama önlenmedi). Yan cümlede hätte/hat üç fiilin önünde durur. // Konjunktiv II prošli pasiv s modalnim glagolom: hätte + particip + werden + modalni infinitiv. Das hätte verhindert werden können (= moglo se spriječiti, ali nije). U zavisnoj rečenici hätte/hat stoji ispred tri glagola.",
      [['Der Stau hätte durch eine bessere Planung vermieden werden können.', "The traffic jam could have been avoided with better planning. // Trafik sıkışıklığı daha iyi bir planlamayla önlenebilirdi. // Gužva se mogla izbjeći boljim planiranjem."], ['Es ist ärgerlich, dass die Anwohner nicht früher hätten gefragt werden können.', "It's annoying that the residents couldn't have been asked earlier. // Bölge sakinlerine daha önce sorulamamış olması can sıkıcı. // Ljuti me što stanovnici nisu mogli biti ranije pitani."]]],
    v: [vb('verhindern', 'verhindert|verhinderte|hat verhindert', "to prevent // önlemek // spriječiti"), w('im Nachhinein', 'phrase', "in hindsight // sonradan bakınca // naknadno|retrospektivno", { id: 'im-nachhinein' })],
    s: [
      s('Der Fehler hätte schon im Frühjahr bemerkt werden müssen.', "The mistake should have been noticed back in spring. // Hatanın daha ilkbaharda fark edilmesi gerekirdi. // Greška je morala biti primijećena još u proljeće.", 'bemerkt werden müssen'),
      s('Im Nachhinein ist klar, dass das Projekt besser hätte geplant werden sollen.', "In hindsight it's clear that the project should have been planned better. // Sonradan bakınca projenin daha iyi planlanması gerektiği açık. // Retrospektivno je jasno da je projekat trebalo bolje planirati.", 'Im Nachhinein'),
    ],
    x: [
      I('sentence_transformation', 'Kritik: Man hat die Brücke zu spät repariert. → Die Brücke hätte früher …', ['Die Brücke hätte früher repariert werden müssen.', 'Die Brücke hätte früher repariert werden sollen.']),
      O('word_ordering', 'Bilden Sie den Satz.', 'Der Unfall || hätte || durch || eine Ampel || verhindert || werden || können.'),
      C('mc_comprehension', '„Die Daten hätten besser geschützt werden müssen.“ Was ist passiert?', ['Die Daten wurden nicht gut genug geschützt.', 'Die Daten wurden sehr gut geschützt.', 'Die Daten werden in Zukunft geschützt.'], 0),
      Z('verb_conjugation', 'Viele kritisieren, dass die Entscheidung nicht öffentlich ___ diskutiert werden ___.', [['hat', ['hat', 'ist', 'wird']], ['können', ['können', 'gekonnt', 'konnte']]], null, { hint: "Perfekt with double infinitive in a subordinate clause. // Yan cümlede çift mastarlı Perfekt. // Perfekt s dvostrukim infinitivom u zavisnoj rečenici." }),
      W('short_message', "Write a short comment (40–60 words) for a local news site about a problem in your town that should have been solved earlier. Use at least two passive forms with modal verbs. // Kasabanızda daha önce çözülmesi gereken bir sorun hakkında yerel bir haber sitesi için kısa bir yorum yazın (40–60 sözcük). En az iki kiplikli edilgen kullanın. // Napišite kratak komentar (40–60 riječi) za lokalni portal o problemu u vašem gradu koji je trebalo ranije riješiti. Koristite barem dva pasiva s modalnim glagolom.", 40, 60, ['grammar', 'task'],
        'Die Ampel an der Schulstraße hätte schon vor Jahren gebaut werden müssen. Jeden Morgen laufen hier Kinder über eine gefährliche Kreuzung. Der Unfall im Mai hätte verhindert werden können. Jetzt muss endlich gehandelt werden: Die Ampel sollte noch vor den Sommerferien installiert werden.', []),
    ],
  },
  6: {
    i: "Discussing current events with friends: different views. // Arkadaşlarla güncel olayları tartışmak: farklı görüşler. // Razgovor s prijateljima o aktuelnim događajima: različita mišljenja.",
    v: [vb('mitbekommen', 'bekommt mit|bekam mit|hat mitbekommen', "to catch, to hear about // haberdar olmak, duymak // čuti|saznati", { reg: 'informal' }), w('übertrieben', 'adjective', "exaggerated, over the top // abartılı // pretjeran")],
    r: 'reform umstritten buergerbeteiligung',
    d: dl("Hast du das mit der Reform mitbekommen? // Reformu duydun mu? // Jesi li čuo za reformu?", "Lena and Tom talk in a café about the (fictional) parking reform from lesson 2. // Lena ve Tom bir kafede 2. dersteki (kurgusal) park reformu hakkında konuşuyor. // Lena i Tom u kafiću razgovaraju o (izmišljenoj) reformi parkiranja iz lekcije 2.", [
      ['Tom', 'Hast du das mit der Parkreform mitbekommen? Anwohnerparken soll fast dreimal so teuer werden. Das ist doch übertrieben!', "Did you hear about the parking reform? Resident parking is going to be almost three times as expensive. That's way over the top! // Park reformunu duydun mu? Bölge sakinleri için park neredeyse üç kat pahalı olacakmış. Bu abartı! // Jesi li čula za reformu parkiranja? Parkiranje za stanare bit će skoro tri puta skuplje. To je pretjerano!"],
      ['Lena', 'Ich weiß nicht. Ich finde, der Platz in der Stadt muss neu verteilt werden. Warum soll ein Parkplatz billiger sein als ein Fahrradständer?', "I don't know. I think space in the city has to be redistributed. Why should a parking space be cheaper than a bike rack? // Bilmiyorum. Bence şehirdeki alanın yeniden dağıtılması gerekiyor. Bir park yeri neden bir bisiklet park yerinden ucuz olsun? // Ne znam. Mislim da prostor u gradu treba iznova raspodijeliti. Zašto bi parking mjesto bilo jeftinije od stalka za bicikle?"],
      ['Tom', 'Du hast leicht reden, du hast kein Auto. Meine Mutter ist Pflegerin und fängt um sechs an. Da fährt noch kein Bus.', "That's easy for you to say, you don't have a car. My mother is a nurse and starts at six. There's no bus at that time. // Sana söylemesi kolay, araban yok. Annem hemşire ve altıda işe başlıyor. O saatte otobüs bile yok. // Lako je tebi govoriti, nemaš auto. Moja mama je medicinska sestra i počinje u šest. Tada još ne vozi nijedan autobus."],
      ['Lena', 'Okay, das ist ein Punkt. Für solche Fälle müssten Ausnahmen gemacht werden. Steht ja auch im Artikel, dass das geprüft werden soll.', "Okay, that's a point. Exceptions would have to be made for such cases. It also says in the article that it's going to be looked into. // Tamam, bu bir nokta. Böyle durumlar için istisnalar yapılmalı. Haberde de bunun inceleneceği yazıyor zaten. // Dobro, to je argument. Za takve slučajeve trebalo bi napraviti izuzetke. I u članku piše da će se to provjeriti."],
      ['Tom', 'Geprüft, geprüft … Das hätte man vorher klären müssen, nicht hinterher.', "Looked into, looked into … That should have been sorted out beforehand, not afterwards. // İncelenecek, incelenecek … Bunun önceden netleştirilmesi gerekirdi, sonradan değil. // Provjerit će se, provjerit će se … To je trebalo razjasniti prije, a ne poslije."],
      ['Lena', 'Da hast du recht. Die Kommunikation war echt schlecht. Aber grundsätzlich halte ich die Idee trotzdem für richtig.', "You're right there. The communication was really bad. But in principle I still think the idea is right. // Orada haklısın. İletişim gerçekten kötüydü. Ama prensipte fikri yine de doğru buluyorum. // Tu si u pravu. Komunikacija je bila stvarno loša. Ali u principu i dalje smatram da je ideja ispravna."],
    ]),
    x: [
      C('dialogue_comprehension', 'Warum ist Tom gegen die Reform?', ['Seine Mutter braucht das Auto, weil früh morgens kein Bus fährt.', 'Er hat selbst kein Auto.', 'Er findet Busse zu teuer.'], 0),
      C('dialogue_comprehension', 'Worin sind sich Lena und Tom am Ende einig?', ['Die Kommunikation war schlecht.', 'Die Reform ist völlig falsch.', 'Parken sollte kostenlos sein.'], 0),
      C('speaker_intention', 'Was meint Tom mit „Du hast leicht reden“?', ['Lena ist von dem Problem nicht selbst betroffen.', 'Lena spricht zu leise.', 'Lena redet zu viel.'], 0),
      R('free_conversation', "Discuss a current issue in your town or country with a friend. Give your opinion, react to counter-arguments and find one point of agreement. // Kasabanızda ya da ülkenizde güncel bir konuyu bir arkadaşınızla tartışın. Görüşünüzü söyleyin, karşı argümanlara tepki verin ve bir ortak nokta bulun. // Razgovarajte s prijateljem o aktuelnoj temi u vašem gradu ili zemlji. Iznesite mišljenje, reagujte na protuargumente i nađite jednu tačku slaganja.", [
        ['Freund', 'Hast du schon gehört? Die Stadt will die Bibliothek sonntags öffnen.', "Have you heard? The city wants to open the library on Sundays. // Duydun mu? Belediye kütüphaneyi pazar günleri açmak istiyor. // Jesi li čuo? Grad želi otvoriti biblioteku nedjeljom."],
        { learner: true, speaker: 'Sie', t: 'Ja, habe ich mitbekommen. Ich finde das gut, weil viele Leute unter der Woche keine Zeit haben.' },
        ['Freund', 'Aber dann müssen die Angestellten am Sonntag arbeiten.', "But then the staff have to work on Sundays. // Ama o zaman çalışanlar pazar günü çalışmak zorunda. // Ali onda zaposleni moraju raditi nedjeljom."],
        { learner: true, speaker: 'Sie', t: 'Das ist ein Punkt. Das müsste fair geregelt werden, zum Beispiel mit Zuschlägen oder freiwilligen Diensten.' },
      ]),
    ],
  },
  7: {
    i: "First and second vote: the German electoral system for the Bundestag. // Birinci ve ikinci oy: Federal Meclis için Alman seçim sistemi. // Prvi i drugi glas: njemački izborni sistem za Bundestag.",
    v: [n('Erststimme', 'f', 'die Erststimmen', "first vote (for a constituency candidate) // birinci oy (seçim bölgesi adayı için) // prvi glas (za kandidata izborne jedinice)"), n('Zweitstimme', 'f', 'die Zweitstimmen', "second vote (for a party list) // ikinci oy (parti listesi için) // drugi glas (za stranačku listu)"), n('Wahlkreis', 'm', 'die Wahlkreise', "constituency // seçim bölgesi // izborna jedinica"), n('Sperrklausel', 'f', 'die Sperrklauseln', "electoral threshold // seçim barajı // izborni prag"), n('Mandat', 'n', 'die Mandate', "seat, mandate // milletvekilliği, sandalye // mandat")],
    r: 'wahl waehlen bundestag partei abgeordnete',
    rd: rd('Zwei Kreuze auf einem Zettel', 'culture', `
Wer in Deutschland den Bundestag wählt, macht auf dem Stimmzettel zwei Kreuze. Mit der Erststimme wählt man eine Person aus dem eigenen Wahlkreis. Deutschland ist dafür in 299 Wahlkreise eingeteilt. Mit der Zweitstimme wählt man die Liste einer Partei.

Die Zweitstimme ist die wichtigere: Sie entscheidet darüber, wie viele Sitze eine Partei insgesamt im Bundestag bekommt. Eine Partei muss in der Regel mindestens fünf Prozent der Zweitstimmen erreichen, um in den Bundestag einzuziehen. Diese Sperrklausel soll verhindern, dass das Parlament in sehr viele kleine Gruppen zerfällt.

Mit einer Wahlrechtsreform wurde die Größe des Bundestags auf 630 Abgeordnete begrenzt. Seitdem gilt: Wer einen Wahlkreis gewinnt, bekommt das Mandat nur, wenn es durch das Zweitstimmenergebnis seiner Partei gedeckt ist. Die Reform war politisch sehr umstritten und wurde auch vor dem Bundesverfassungsgericht verhandelt.

Viele Wählerinnen und Wähler nutzen die zwei Stimmen bewusst unterschiedlich: Sie geben die Erststimme einer Person, die sie für kompetent halten, und die Zweitstimme einer anderen Partei. Das nennt man Stimmensplitting.`,
      [['der Stimmzettel', "ballot paper // oy pusulası // glasački listić"], ['einteilen', "to divide // bölmek // podijeliti"], ['einziehen in', "to enter (parliament) // (meclise) girmek // ući u (parlament)"], ['zerfallen', "to break up, to disintegrate // parçalanmak // raspasti se"], ['decken', "to cover // karşılamak, kapsamak // pokriti"]],
      [
        q('main_idea', 'Was erklärt der Text?', ['wie die Wahl zum Bundestag mit zwei Stimmen funktioniert', 'wie man Bürgermeister wird', 'warum viele nicht wählen gehen'], 0),
        q('mc_comprehension', 'Wofür ist die Zweitstimme entscheidend?', ['für die Zahl der Sitze einer Partei', 'für die Wahl des Bundespräsidenten', 'nur für den eigenen Wahlkreis'], 0),
        q('specific_information', 'Wie viele Abgeordnete hat der Bundestag nach der Reform höchstens?', ['630', '299', '598'], 0),
        TF('Beim Stimmensplitting gibt man beide Stimmen derselben Partei.', false),
      ]),
    c: "This text describes federal elections after the electoral reform of 2023, first applied in the 2025 federal election. Some details (e.g. exceptions to the 5 % threshold) are simplified. Austria and Switzerland have different systems. // Bu metin, ilk kez 2025 federal seçiminde uygulanan 2023 seçim reformundan sonraki federal seçimleri anlatır. Bazı ayrıntılar (ör. %5 barajının istisnaları) basitleştirilmiştir. Avusturya ve İsviçre'nin sistemleri farklıdır. // Tekst opisuje savezne izbore nakon izborne reforme iz 2023., prvi put primijenjene na saveznim izborima 2025. Neki detalji (npr. izuzeci od praga od 5 %) su pojednostavljeni. Austrija i Švicarska imaju drugačije sisteme.",
    x: [
      M('definition_matching', [['die Erststimme', 'Stimme für eine Person aus dem Wahlkreis'], ['die Zweitstimme', 'Stimme für die Liste einer Partei'], ['die Sperrklausel', 'Mindestanteil, um ins Parlament zu kommen'], ['das Stimmensplitting', 'Erst- und Zweitstimme gehen an verschiedene Parteien']]),
      W('open_question', "Explain the German system of two votes to a friend from your country and compare it with an election system you know (70–90 words). // Almanya'daki iki oy sistemini ülkenizden bir arkadaşınıza açıklayın ve bildiğiniz bir seçim sistemiyle karşılaştırın (70–90 sözcük). // Objasnite prijatelju iz svoje zemlje njemački sistem dva glasa i uporedite ga s izbornim sistemom koji poznajete (70–90 riječi).", 70, 90, ['clarity', 'vocabulary', 'grammar'],
        'In Deutschland hat man bei der Bundestagswahl zwei Stimmen. Mit der ersten wählt man eine Person aus dem eigenen Wahlkreis, mit der zweiten eine Partei. Die zweite Stimme ist wichtiger, weil sie bestimmt, wie viele Sitze eine Partei bekommt. Außerdem muss eine Partei normalerweise fünf Prozent erreichen. Bei uns in der Türkei wählt man bei der Parlamentswahl nur eine Partei, und die Hürde war lange sehr hoch. Das deutsche System finde ich etwas komplizierter, aber persönlicher.', [], { hint: "If you mention facts about another country's system, check them first. // Başka bir ülkenin sistemi hakkında bilgi verirseniz önce kontrol edin. // Ako navodite činjenice o sistemu druge zemlje, prvo ih provjerite." }),
    ],
  },
  8: {
    i: "Taking measures: talking about political action. // Önlem almak: siyasi eylemler hakkında konuşmak. // Preduzimanje mjera: govor o političkom djelovanju.",
    v: [
      w('Maßnahmen ergreifen', 'phrase', "to take measures // önlem almak // preduzeti mjere", { id: 'massnahmen-ergreifen' }),
      vb('fordern', 'fordert|forderte|hat gefordert', "to demand // talep etmek // zahtijevati"),
      vb('ankündigen', 'kündigt an|kündigte an|hat angekündigt', "to announce // duyurmak // najaviti"),
      vb('zurücktreten', 'tritt zurück|trat zurück|ist zurückgetreten', "to resign // istifa etmek // podnijeti ostavku"),
      n('Förderung', 'f', 'die Förderungen', "funding, support // destek, teşvik // podsticaj|podrška"),
      n('Verbot', 'n', 'die Verbote', "ban, prohibition // yasak // zabrana"),
      vb('einführen', 'führt ein|führte ein|hat eingeführt', "to introduce // getirmek, uygulamaya koymak // uvesti"),
      vb('abschaffen', 'schafft ab|schaffte ab|hat abgeschafft', "to abolish // kaldırmak // ukinuti"),
    ],
    r: 'massnahme beschliessen gesetz',
    s: [
      s('Die Regierung hat angekündigt, die Förderung für Wärmepumpen zu erhöhen.', "The government has announced that it will increase funding for heat pumps. // Hükümet ısı pompalarına yönelik desteği artıracağını duyurdu. // Vlada je najavila da će povećati podsticaje za toplotne pumpe.", 'angekündigt'),
      s('Die Opposition fordert, dass schneller Maßnahmen ergriffen werden.', "The opposition demands that measures be taken more quickly. // Muhalefet önlemlerin daha hızlı alınmasını talep ediyor. // Opozicija zahtijeva da se mjere brže preduzmu.", 'Maßnahmen'),
      s('Nach dem Skandal ist der Minister zurückgetreten.', "After the scandal the minister resigned. // Skandalın ardından bakan istifa etti. // Nakon skandala ministar je podnio ostavku.", 'zurückgetreten'),
    ],
    x: [
      C('antonym_selection', 'Was ist das Gegenteil von „eine Regel einführen“?', ['eine Regel abschaffen', 'eine Regel ankündigen', 'eine Regel fordern'], 0),
      M('word_matching', [['Maßnahmen', 'ergreifen'], ['ein Verbot', 'aussprechen'], ['vom Amt', 'zurücktreten'], ['eine Förderung', 'beantragen']]),
      I('sentence_transformation', 'Passiv mit Modalverb: Die Stadt soll neue Radwege bauen.', ['Neue Radwege sollen gebaut werden.', 'Neue Radwege sollen von der Stadt gebaut werden.']),
      C('vocabulary_in_context', 'Nach dem Hochwasser ___ die Regierung schnelle Hilfe für die Betroffenen ___.', ['kündigte … an', 'schaffte … ab', 'trat … zurück'], 0),
    ],
  },
  9: {
    i: "A reader's comment on a current issue, with demands. // Güncel bir konuda talepler içeren okur yorumu. // Komentar čitaoca o aktuelnoj temi, sa zahtjevima.",
    v: [n('Leserkommentar', 'm', 'die Leserkommentare', "reader's comment // okur yorumu // komentar čitaoca"), w('längst', 'adverb', "long since, a long time ago // çoktan // odavno")],
    r: 'fordern massnahmen-ergreifen verhindern im-nachhinein',
    x: [
      W('argument', "Write a reader's comment (130–160 words) on the (fictional) parking reform in Talstadt or on a current issue in your town. State your opinion, criticise what went wrong in the past (hätte … werden müssen) and make two concrete demands (muss/sollte … werden). // Talstadt'taki (kurgusal) park reformu ya da kasabanızdaki güncel bir konu hakkında bir okur yorumu yazın (130–160 sözcük). Görüşünüzü belirtin, geçmişteki hataları eleştirin (hätte … werden müssen) ve iki somut talepte bulunun (muss/sollte … werden). // Napišite komentar čitaoca (130–160 riječi) o (izmišljenoj) reformi parkiranja u Talstadtu ili o aktuelnoj temi u vašem gradu. Iznesite mišljenje, kritikujte prošle greške (hätte … werden müssen) i postavite dva konkretna zahtjeva (muss/sollte … werden).", 130, 160, ['structure', 'grammar', 'coherence', 'task'],
        'Richtiges Ziel, schlechter Weg\n\nAls Anwohnerin der Talstädter Innenstadt unterstütze ich die Parkreform grundsätzlich. Der öffentliche Raum gehört allen, nicht nur parkenden Autos.\n\nTrotzdem ärgert mich, wie die Reform zustande gekommen ist. Wir Anwohner hätten viel früher informiert und beteiligt werden müssen. Eine Bürgerversammlung hätte problemlos organisiert werden können – stattdessen haben viele von der Reform aus der Zeitung erfahren. Kein Wunder, dass das Misstrauen groß ist.\n\nDeshalb stelle ich zwei Forderungen: Erstens müssen für Menschen im Schichtdienst sofort Ausnahmen geschaffen werden. Eine Pflegerin, die um sechs Uhr anfängt, kann nicht auf einen Bus warten, der erst um halb sieben fährt. Zweitens sollte jedes Jahr öffentlich gezeigt werden, wie viel Geld tatsächlich in Busse und Radwege fließt.\n\nNur so kann aus einer umstrittenen Entscheidung eine akzeptierte werden.',
        ["title // başlık // naslov", "clear opinion // net görüş // jasno mišljenje", "criticism with hätte … werden müssen // hätte … werden müssen ile eleştiri // kritika s hätte … werden müssen", "two demands with modal passive // kiplikli edilgenle iki talep // dva zahtjeva s modalnim pasivom", "conclusion // sonuç // zaključak"]),
      C('scenario_decision', 'Welcher Schlusssatz passt am besten zu einem sachlichen Leserkommentar?', ['Nur wenn alle Seiten gehört werden, kann die Reform gelingen.', 'Die Politiker sind sowieso alle gleich.', 'Ich ziehe weg, tschüss.'], 0),
    ],
  },
  10: {
    i: "Review: current affairs and the modal passive. // Tekrar: güncel olaylar ve kiplikli edilgen. // Ponavljanje: aktuelna dešavanja i modalni pasiv.",
    r: 'koalition opposition gesetzentwurf abgeordnete verabschieden-law umstritten reform umsetzen erststimme zweitstimme sperrklausel massnahmen-ergreifen fordern ankuendigen abschaffen',
    x: [
      Z('multiple_blanks', 'Der Gesetzentwurf ___ im Herbst verabschiedet werden. Kritiker meinen, er hätte früher ___ werden ___.', [['soll', ['soll', 'wird', 'ist']], ['beschlossen', ['beschlossen', 'beschließen', 'beschloss']], ['müssen', ['müssen', 'gemusst', 'muss']]]),
      I('sentence_transformation', 'Passiv: Man konnte den Streit nicht beilegen.', ['Der Streit konnte nicht beigelegt werden.']),
      I('sentence_transformation', 'Kritik im Passiv (Konj. II Vergangenheit): Man hätte die Bürger informieren müssen.', ['Die Bürger hätten informiert werden müssen.']),
      C('multiple_choice_translation', 'Maßnahmen ergreifen', ["to take measures // önlem almak // preduzeti mjere", "to measure something // ölçmek // mjeriti nešto", "to grab something // bir şey kapmak // zgrabiti nešto"], 0),
      C('listen_select', 'Was haben Sie gehört?', ['Das hätte verhindert werden können.', 'Das hat verhindert werden können.', 'Das wird verhindert werden können.'], 0, { audio: 'Das hätte verhindert werden können.' }),
      P('answer_spoken_question', { q: 'Welche politische Entscheidung der letzten Jahre hätte Ihrer Meinung nach anders getroffen werden müssen? Warum?', model: 'Meiner Meinung nach hätte der Ausbau der Bahn viel früher beschlossen werden müssen. Heute sind viele Strecken überlastet, und Reparaturen können nur langsam durchgeführt werden.' }),
    ],
  },
};
