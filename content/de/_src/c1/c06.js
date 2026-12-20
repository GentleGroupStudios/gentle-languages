const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Leadership style, delegating, responsibility: vocabulary of leadership. // Liderlik tarzı, yetki devri, sorumluluk: liderlik sözcükleri. // Stil vođenja, delegiranje, odgovornost: vokabular rukovođenja.",
    v: [
      n('Führungsstil', 'm', 'die Führungsstile', "leadership style // liderlik tarzı // stil vođenja|rukovođenja"),
      n('Führungskraft', 'f', 'die Führungskräfte', "manager, executive // yönetici // rukovodilac|menadžer"),
      vb('delegieren', 'delegiert|delegierte|hat delegiert', "to delegate // yetki devretmek // delegirati"),
      n('Eigenverantwortung', 'f', '(kein Plural)', "personal responsibility // öz sorumluluk // lična odgovornost"),
      n('Entscheidungsbefugnis', 'f', 'die Entscheidungsbefugnisse', "decision-making authority // karar yetkisi // ovlast odlučivanja"),
      n('Mikromanagement', 'n', '(kein Plural)', "micromanagement // mikro yönetim // mikromenadžment"),
      w('flache Hierarchie', 'phrase', "flat hierarchy // yatay hiyerarşi // ravna hijerarhija", { id: 'flache-hierarchie' }),
      n('Rückendeckung', 'f', '(kein Plural)', "backing, support // arka çıkma // podrška|zaleđe"),
      n('Zielvereinbarung', 'f', 'die Zielvereinbarungen', "target agreement // hedef anlaşması // dogovor o ciljevima"),
      n('Vertrauensvorschuss', 'm', 'die Vertrauensvorschüsse', "advance of trust // peşin güven // povjerenje unaprijed"),
    ],
    r: 'hierarchie zustaendigkeit anerkennung',
    s: [
      s('Wer delegiert, muss auch Entscheidungsbefugnis abgeben – sonst ist es Mikromanagement.', "Anyone who delegates must also hand over decision-making authority – otherwise it's micromanagement. // Yetki devreden, karar yetkisini de bırakmalıdır – yoksa bu mikro yönetimdir. // Ko delegira, mora prepustiti i ovlast odlučivanja – inače je to mikromenadžment.", 'delegiert'),
      s('Neue Teammitglieder brauchen einen Vertrauensvorschuss und Rückendeckung von oben.', "New team members need an advance of trust and backing from above. // Yeni ekip üyeleri peşin güvene ve yukarıdan arka çıkılmaya ihtiyaç duyar. // Novi članovi tima trebaju povjerenje unaprijed i podršku odozgo.", 'Rückendeckung'),
    ],
    x: [
      M('definition_matching', [['delegieren', 'Aufgaben an andere übertragen'], ['das Mikromanagement', 'alles bis ins kleinste Detail kontrollieren'], ['die Rückendeckung', 'Unterstützung durch Vorgesetzte'], ['die Zielvereinbarung', 'schriftlich festgelegte Ziele zwischen Chef und Mitarbeiter'], ['die flache Hierarchie', 'wenige Leitungsebenen']]),
      K('word_categorization', [['eher autoritär', ['Mikromanagement', 'Anweisungen ohne Begründung', 'alle Entscheidungen oben']], ['eher kooperativ', ['flache Hierarchie', 'Eigenverantwortung', 'Entscheidungen im Team']]]),
      C('vocabulary_in_context', 'Die neue Abteilungsleiterin gibt ihrem Team einen ___: Sie lässt alle selbstständig arbeiten, bevor sie Ergebnisse sieht.', ['Vertrauensvorschuss', 'Vorschussantrag', 'Vertrauensbruch'], 0),
      I('vocabulary_recall', "Write the German noun: leadership style // Almanca ismi yazın: liderlik tarzı // Napišite njemačku imenicu: stil vođenja", ['Führungsstil', 'der Führungsstil']),
    ],
  },
  2: {
    i: "Reading: leading as equals – opportunities and limits of flat hierarchies. // Okuma: eşit düzeyde liderlik – yatay hiyerarşinin fırsatları ve sınırları. // Čitanje: vođenje u ravnopravnom odnosu – mogućnosti i granice ravnih hijerarhija.",
    v: [w('auf Augenhöhe', 'phrase', "as equals, at eye level // eşit düzeyde // ravnopravno|u ravnopravnom odnosu"), n('Machtgefälle', 'n', '(kein Plural)', "power imbalance // güç dengesizliği // neravnoteža moći"), w('verschleiern', 'verb', "to obscure, conceal // örtbas etmek // prikriti|zamagliti", { f: { '3sg': 'verschleiert', perfect: 'hat verschleiert' } })],
    r: 'flache-hierarchie eigenverantwortung fuehrungskraft',
    rd: rd('Führen auf Augenhöhe – Versprechen und Wirklichkeit', 'article', `
Kaum ein Stellenangebot kommt heute ohne das Versprechen aus, man arbeite „auf Augenhöhe“. Gemeint ist eine Führungskultur, in der Vorgesetzte nicht anordnen, sondern begleiten; in der Mitarbeitende Verantwortung übernehmen und Entscheidungen dort getroffen werden, wo das Wissen sitzt. Flache Hierarchien, kurze Wege, Duzen bis zur Geschäftsführung – das klingt nach Fortschritt.

Tatsächlich spricht vieles für diesen Ansatz. Wer an Entscheidungen beteiligt ist, identifiziert sich eher mit ihnen. Fachkräfte, die in ihrem Gebiet mehr wissen als ihre Vorgesetzten, wollen nicht bei jeder Kleinigkeit um Erlaubnis fragen. Und Unternehmen, die schnell auf Veränderungen reagieren müssen, profitieren davon, wenn nicht jede Frage durch fünf Ebenen wandert.

Doch die Formel hat Tücken. Kritikerinnen geben zu bedenken, dass ein Machtgefälle nicht verschwindet, nur weil man es nicht mehr benennt. Wer über Gehalt, Beförderung und Kündigung entscheidet, steht nicht auf derselben Stufe wie die Berufseinsteigerin – auch wenn beide sich duzen. Die Rede von der Augenhöhe könne dieses Gefälle sogar verschleiern und es Beschäftigten erschweren, ihre Interessen offen zu vertreten.

Hinzu kommt: Nicht jeder wünscht sich maximale Eigenverantwortung. Manche Menschen arbeiten besser mit klaren Vorgaben, und auch flache Organisationen brauchen jemanden, der im Konfliktfall entscheidet. Fehlen solche Regeln, entstehen informelle Hierarchien – und die sind oft schwerer zu durchschauen als formale.

Führen auf Augenhöhe ist also kein Selbstläufer. Es gelingt dort, wo Respekt ernst gemeint ist, Rollen dennoch klar sind und Macht transparent ausgeübt wird.`,
      [['anordnen', "to order, decree // emretmek // narediti"], ['die Tücke', "pitfall, snag // tuzak, aksilik // zamka|caka"], ['die Beförderung', "promotion // terfi // unapređenje"], ['durchschauen', "to see through // içyüzünü görmek // prozreti"], ['der Selbstläufer', "something that runs by itself // kendiliğinden yürüyen iş // stvar koja ide sama od sebe"]],
      [
        q('main_idea', 'Welche Position vertritt der Text?', ['Führen auf Augenhöhe hat Vorteile, gelingt aber nur mit klaren Rollen und transparenter Macht.', 'Hierarchien sollten ganz abgeschafft werden.', 'Führen auf Augenhöhe ist reines Marketing ohne Nutzen.'], 0),
        q('specific_information', 'Welchen Vorteil nennt der Text?', ['Wer an Entscheidungen beteiligt ist, identifiziert sich eher mit ihnen.', 'Die Gehälter steigen automatisch.', 'Es gibt keine Konflikte mehr.'], 0),
        q('mc_comprehension', 'Was befürchten Kritikerinnen?', ['Die Rede von Augenhöhe kann ein bestehendes Machtgefälle verschleiern.', 'Mitarbeitende werden zu mächtig.', 'Das Duzen wird verboten.'], 0),
        TF('Laut Text wünschen sich alle Beschäftigten maximale Eigenverantwortung.', false),
        q('contextual_vocabulary', '„kein Selbstläufer“ bedeutet hier:', ['Es funktioniert nicht automatisch, man muss aktiv daran arbeiten.', 'Es ist ein Misserfolg.', 'Es ist sehr teuer.'], 0),
      ]),
    x: [
      C('missing_paragraph', 'Welcher Satz würde gut nach dem dritten Absatz folgen und auf den vierten überleiten?', ['Doch nicht nur die Macht ist ein Problem.', 'Deshalb duzen sich alle.', 'Gehälter sind ein privates Thema.'], 0),
    ],
  },
  3: {
    i: "Conjectures about the past: Sie dürfte die Mail übersehen haben. // Geçmişe dair tahmin: Sie dürfte die Mail übersehen haben. // Pretpostavke o prošlosti: Sie dürfte die Mail übersehen haben.",
    g: ['de-g-modal-verbs-subjective', "Modal verb + perfect infinitive: muss … haben (almost certain), dürfte … haben (probable), kann/könnte … haben (possible). // Kiplik + Perfekt mastar ile geçmişe dair tahmin. // Modalni glagol + perfektni infinitiv za pretpostavke o prošlosti.",
      [['Herr Klein ist nicht da – er dürfte den Zug verpasst haben.', "Mr Klein isn't here – he has probably missed the train. // Bay Klein burada değil – muhtemelen treni kaçırmıştır. // Gospodin Klein nije tu – vjerovatno je propustio voz."]]],
    v: [n('Vermutung', 'f', 'die Vermutungen', "assumption, conjecture // tahmin, varsayım // pretpostavka", { id: 'vermutung-c1' }), w('mit an Sicherheit grenzender Wahrscheinlichkeit', 'phrase', "in all likelihood, almost certainly // neredeyse kesin olarak // s vjerovatnoćom koja graniči sa sigurnošću", { reg: 'formal' })],
    s: [s('Die Kollegin müsste den Bericht inzwischen erhalten haben.', "The colleague should have received the report by now. // Meslektaş raporu şimdiye kadar almış olmalı. // Kolegica bi trebala da je dosad primila izvještaj.", 'müsste')],
    x: [
      I('sentence_transformation', 'Mit „muss“: Ich bin fast sicher, dass sie die Mail gelesen hat.', ['Sie muss die Mail gelesen haben.']),
      I('sentence_transformation', 'Mit „könnte“: Vielleicht ist er schon nach Hause gegangen.', ['Er könnte schon nach Hause gegangen sein.']),
      C('correct_sentence_selection', 'Welcher Satz drückt eine Vermutung über die Vergangenheit aus?', ['Er dürfte die Frist vergessen haben.', 'Er hat die Frist vergessen dürfen.', 'Er durfte die Frist vergessen.'], 0),
      O('word_ordering', 'Bilden Sie einen Satz (Vermutung).', 'Das || Projekt || muss || schon || vor || Wochen || gescheitert || sein'),
      C('listen_select', 'Was haben Sie gehört?', ['Sie kann die Nachricht nicht bekommen haben.', 'Sie konnte die Nachricht nicht bekommen.', 'Sie hat die Nachricht nicht bekommen können.'], 0, { audio: 'Sie kann die Nachricht nicht bekommen haben.' }),
    ],
  },
  4: {
    i: "Dialogue: the annual staff appraisal – feedback, goals and development. // Diyalog: yıllık çalışan görüşmesi – geri bildirim, hedefler ve gelişim. // Dijalog: godišnji razgovor sa zaposlenim – povratna informacija, ciljevi i razvoj.",
    v: [n('Mitarbeitergespräch', 'n', 'die Mitarbeitergespräche', "staff appraisal, employee review // çalışan değerlendirme görüşmesi // razgovor sa zaposlenim|godišnji razgovor"), n('Weiterentwicklung', 'f', '(kein Plural)', "further development // ileri gelişim // daljnji razvoj"), w('selbstkritisch', 'adjective', "self-critical // özeleştirel // samokritičan")],
    r: 'zielvereinbarung eigenverantwortung delegieren',
    d: dl("Das Mitarbeitergespräch // Çalışan görüşmesi // Razgovor sa zaposlenom", "Team lead Mehmet Aydın and his employee Clara Fuchs in their annual appraisal (fictional). // Ekip lideri Mehmet Aydın ve çalışanı Clara Fuchs yıllık değerlendirme görüşmesinde (kurgusal). // Vođa tima Mehmet Aydın i njegova zaposlenica Clara Fuchs na godišnjem razgovoru (izmišljeno).", [
      ['Herr Aydın', 'Frau Fuchs, schauen wir zuerst zurück: Wie bewerten Sie selbst das vergangene Jahr?', "Ms Fuchs, let's look back first: how do you yourself assess the past year? // Fuchs Hanım, önce geriye bakalım: Geçen yılı siz nasıl değerlendiriyorsunuz? // Gospođo Fuchs, pogledajmo prvo unazad: kako vi sami ocjenjujete prošlu godinu?"],
      ['Frau Fuchs', 'Insgesamt gut. Das Kundenportal ist pünktlich online gegangen. Selbstkritisch muss ich sagen: Bei der Abstimmung mit dem Vertrieb hätte ich früher nachhaken sollen.', "Good overall. The customer portal went live on time. To be self-critical: I should have followed up earlier with sales. // Genel olarak iyi. Müşteri portalı zamanında yayına girdi. Özeleştiri yapmam gerekirse: Satış ekibiyle koordinasyonda daha erken üstelemeliydim. // Sve u svemu dobro. Portal za klijente je na vrijeme pušten u rad. Samokritično moram reći: kod usklađivanja s prodajom trebala sam ranije insistirati."],
      ['Herr Aydın', 'Das sehe ich ähnlich. Was mir besonders aufgefallen ist: Sie haben die neuen Kollegen sehr gut eingearbeitet. Das war nicht selbstverständlich.', "I see it similarly. What I particularly noticed: you trained the new colleagues very well. That wasn't a matter of course. // Ben de benzer görüyorum. Özellikle dikkatimi çeken şu oldu: Yeni çalışma arkadaşlarını çok iyi işe alıştırdınız. Bu kendiliğinden olan bir şey değildi. // I ja to slično vidim. Ono što mi je posebno upalo u oči: odlično ste uveli nove kolege u posao. To nije bilo samo po sebi razumljivo."],
      ['Frau Fuchs', 'Danke. Das hat mir auch Spaß gemacht. Für das nächste Jahr würde ich gern mehr Verantwortung übernehmen – etwa ein kleines Projekt eigenständig leiten.', "Thank you. I enjoyed it too. Next year I'd like to take on more responsibility – for example, lead a small project on my own. // Teşekkürler. Bu benim de hoşuma gitti. Gelecek yıl daha fazla sorumluluk almak isterim – örneğin küçük bir projeyi kendi başıma yönetmek. // Hvala. I meni je to bilo zadovoljstvo. Za sljedeću godinu htjela bih preuzeti više odgovornosti – recimo samostalno voditi jedan manji projekat."],
      ['Herr Aydın', 'Das unterstütze ich. Dann halten wir als Ziel fest: Sie übernehmen die Leitung des Archivprojekts, inklusive Budgetverantwortung. Und ich empfehle Ihnen ein Seminar zum Projektmanagement.', "I support that. Then let's note as a goal: you take over the archive project, including budget responsibility. And I recommend a seminar on project management. // Bunu destekliyorum. O hâlde hedef olarak kaydedelim: Arşiv projesinin yönetimini bütçe sorumluluğu dahil siz üstleniyorsunuz. Ayrıca size bir proje yönetimi semineri öneriyorum. // Podržavam to. Onda kao cilj zapišimo: preuzimate vođenje projekta arhive, uključujući odgovornost za budžet. I preporučujem vam seminar o upravljanju projektima."],
      ['Frau Fuchs', 'Sehr gern. Und eine Bitte hätte ich noch: Könnten wir uns während des Projekts alle zwei Wochen kurz abstimmen?', "With pleasure. And I have one more request: could we briefly touch base every two weeks during the project? // Memnuniyetle. Bir de ricam var: Proje boyunca iki haftada bir kısaca görüşebilir miyiz? // Vrlo rado. I imam još jednu molbu: možemo li se tokom projekta svake dvije sedmice kratko usaglasiti?"],
    ]),
    x: [
      C('dialogue_comprehension', 'Was sieht Frau Fuchs selbstkritisch?', ['Sie hätte beim Vertrieb früher nachhaken sollen.', 'Das Portal ging zu spät online.', 'Sie hat die neuen Kollegen nicht eingearbeitet.'], 0),
      C('dialogue_comprehension', 'Welches Ziel wird vereinbart?', ['Sie leitet das Archivprojekt mit Budgetverantwortung.', 'Sie wechselt in den Vertrieb.', 'Sie bekommt sofort eine Gehaltserhöhung.'], 0),
      C('speaker_intention', 'Warum bittet Frau Fuchs um Abstimmungen alle zwei Wochen?', ['Sie möchte Rückendeckung und Feedback, während sie mehr Verantwortung übernimmt.', 'Sie traut sich nichts zu.', 'Sie will den Chef kontrollieren.'], 0),
      C('appropriate_response', 'Ihr Chef fragt im Mitarbeitergespräch: „Was hätten Sie anders machen können?“ Was antworten Sie professionell?', ['Rückblickend hätte ich Risiken früher ansprechen sollen. Daraus habe ich gelernt, …', 'Nichts, ich mache keine Fehler.', 'Das war alles die Schuld der anderen.'], 0),
    ],
  },
  5: {
    i: "Reported claims: Der Chef will davon nichts gewusst haben. Die Firma soll … // Aktarılan iddialar: Der Chef will davon nichts gewusst haben. Die Firma soll … // Prenesene tvrdnje: Der Chef will davon nichts gewusst haben. Die Firma soll …",
    g: ['de-g-modal-verbs-subjective', "wollen + (perfect) infinitive = the subject claims it about themselves; sollen + (perfect) infinitive = others say it. Both express doubt or distance. // wollen = öznenin kendi iddiası; sollen = başkalarının söylediği. // wollen = tvrdnja subjekta o sebi; sollen = drugi tako kažu.",
      [['Der Abteilungsleiter will von den Überstunden nichts gewusst haben.', "The head of department claims not to have known about the overtime. // Bölüm müdürü fazla mesailerden haberi olmadığını iddia ediyor. // Šef odjela tvrdi da nije znao za prekovremene sate."]]],
    v: [n('Gerücht', 'n', 'die Gerüchte', "rumour // söylenti // glasina", { id: 'geruecht-c1' }), n('Schuldzuweisung', 'f', 'die Schuldzuweisungen', "assignment of blame // suçu birine yükleme // prebacivanje krivice")],
    s: [s('Die Geschäftsführung soll den Umzug schon im Frühjahr beschlossen haben.', "Management is said to have decided on the move back in the spring. // Yönetimin taşınmaya daha ilkbaharda karar verdiği söyleniyor. // Navodno je uprava još na proljeće odlučila o preseljenju.", 'soll')],
    x: [
      I('sentence_transformation', 'Mit „wollen“: Er behauptet, er habe die Unterlagen pünktlich abgegeben.', ['Er will die Unterlagen pünktlich abgegeben haben.']),
      I('sentence_transformation', 'Mit „sollen“: Es heißt, dass der Vorstand zurückgetreten ist.', ['Der Vorstand soll zurückgetreten sein.']),
      K('word_categorization', [['wollen (eigene Behauptung)', ['Sie will nichts gesehen haben.', 'Er will es allein geschafft haben.']], ['sollen (Gerücht / Bericht)', ['Die Firma soll verkauft worden sein.', 'Er soll gekündigt haben.']]]),
      C('correct_sentence_selection', '„Sie will den Fehler sofort gemeldet haben.“ Was meint der Sprecher?', ['Sie behauptet das – ob es stimmt, ist unsicher.', 'Sie möchte den Fehler in Zukunft melden.', 'Sie musste den Fehler melden.'], 0),
    ],
  },
  6: {
    i: "Listening: what went wrong in the team? Colleagues speculate about a failed launch. // Dinleme: ekipte ne ters gitti? Meslektaşlar başarısız bir lansman hakkında tahmin yürütüyor. // Slušanje: šta je pošlo po zlu u timu? Kolege nagađaju o neuspjelom lansiranju.",
    v: [w('schieflaufen', 'verb', "to go wrong // ters gitmek // poći po zlu", { reg: 'colloquial', f: { '3sg': 'läuft schief', perfect: 'ist schiefgelaufen' } }), n('Versäumnis', 'n', 'die Versäumnisse', "omission, failure (to do sth.) // ihmal // propust"), n('Sündenbock', 'm', 'die Sündenböcke', "scapegoat // günah keçisi // žrtveno janje")],
    r: 'schuldzuweisung vermutung-c1',
    d: dl("Was ist schiefgelaufen? // Ne ters gitti? // Šta je pošlo po zlu?", "After a (fictional) app launch failed, three colleagues talk in the kitchen. // (Kurgusal) bir uygulama lansmanı başarısız olduktan sonra üç meslektaş mutfakta konuşuyor. // Nakon neuspjelog lansiranja (izmišljene) aplikacije, troje kolega razgovara u kuhinji.", [
      ['Jana', 'Hast du gehört? Die App hatte am ersten Tag über tausend Beschwerden. Der Login soll stundenlang nicht funktioniert haben.', "Did you hear? The app had over a thousand complaints on the first day. The login is said not to have worked for hours. // Duydun mu? Uygulama ilk gün binden fazla şikâyet aldı. Girişin saatlerce çalışmadığı söyleniyor. // Jesi li čuo? Aplikacija je prvog dana imala preko hiljadu pritužbi. Prijava navodno satima nije radila."],
      ['Tobias', 'Das dürfte an den Lasttests gelegen haben. Die müssen viel zu spät gemacht worden sein – wenn überhaupt.', "That probably came down to the load tests. They must have been done far too late – if at all. // Bu muhtemelen yük testlerinden kaynaklanıyordu. Çok geç yapılmış olmalılar – yapıldılarsa tabii. // To je vjerovatno bilo zbog testova opterećenja. Mora da su urađeni prekasno – ako su uopšte urađeni."],
      ['Jana', 'Und der Projektleiter will von den Problemen nichts gewusst haben. Das glaube ich ihm nicht – das Team hat doch zweimal gewarnt.', "And the project lead claims not to have known about the problems. I don't believe him – the team warned twice. // Proje yöneticisi de sorunlardan haberi olmadığını iddia ediyor. Ona inanmıyorum – ekip iki kez uyarmıştı. // A voditelj projekta tvrdi da nije znao za probleme. Ne vjerujem mu – tim je dva puta upozorio."],
      ['Selin', 'Moment. Vielleicht hat er die Warnungen ja nie bekommen. Die Mails könnten im Verteiler hängen geblieben sein. Lasst uns nicht vorschnell einen Sündenbock suchen.', "Hang on. Maybe he never got the warnings. The e-mails could have got stuck in the mailing list. Let's not rush to find a scapegoat. // Bir dakika. Belki uyarıları hiç almadı. E-postalar dağıtım listesinde takılıp kalmış olabilir. Hemen bir günah keçisi aramayalım. // Čekajte. Možda upozorenja nikad nije ni dobio. Mailovi su mogli zapeti u listi primalaca. Nemojmo brzopleto tražiti žrtveno janje."],
      ['Tobias', 'Stimmt schon. Am Ende war es wahrscheinlich eine Kette von Versäumnissen – Zeitdruck, keine Tests, unklare Zuständigkeiten.', "True enough. In the end it was probably a chain of omissions – time pressure, no tests, unclear responsibilities. // Doğru. Sonuçta muhtemelen bir ihmaller zinciriydi – zaman baskısı, test yok, belirsiz sorumluluklar. // Tačno. Na kraju je to vjerovatno bio lanac propusta – vremenski pritisak, bez testova, nejasne nadležnosti."],
      ['Selin', 'Genau deshalb sollten wir eine Fehleranalyse ohne Schuldzuweisungen machen. Sonst passiert beim nächsten Mal dasselbe.', "That's exactly why we should do an error analysis without blaming anyone. Otherwise the same thing will happen next time. // Tam da bu yüzden suçlama yapmadan bir hata analizi yapmalıyız. Yoksa bir dahaki sefere aynısı olur. // Upravo zato trebamo napraviti analizu grešaka bez prebacivanja krivice. Inače će se sljedeći put desiti isto."],
    ]),
    x: [
      C('dialogue_comprehension', 'Was vermutet Tobias als Ursache?', ['Die Lasttests wurden zu spät oder gar nicht gemacht.', 'Die Nutzer waren zu ungeduldig.', 'Der Server wurde gestohlen.'], 0),
      C('dialogue_comprehension', 'Welche alternative Erklärung bietet Selin an?', ['Die Warnmails könnten den Projektleiter nie erreicht haben.', 'Der Projektleiter war im Urlaub.', 'Die Beschwerden waren gefälscht.'], 0),
      M('listen_match', [['Der Login soll nicht funktioniert haben.', 'Gerücht / Bericht'], ['Das dürfte an den Lasttests gelegen haben.', 'wahrscheinliche Vermutung'], ['Er will nichts gewusst haben.', 'Behauptung des Subjekts'], ['Die Mails könnten hängen geblieben sein.', 'vorsichtige Möglichkeit']], { audio: 'Der Login soll nicht funktioniert haben. Das dürfte an den Lasttests gelegen haben. Er will nichts gewusst haben. Die Mails könnten hängen geblieben sein.' }),
      C('speaker_intention', 'Was ist Selins Haltung?', ['Sie warnt vor vorschnellen Schuldzuweisungen und will die Ursachen sachlich klären.', 'Sie verteidigt die App als fehlerfrei.', 'Sie will den Projektleiter entlassen.'], 0),
    ],
  },
  7: {
    i: "Motivating and delegating: verbs and expressions for good leadership. // Motive etmek ve yetki devretmek: iyi liderlik için fiiller ve ifadeler. // Motivisanje i delegiranje: glagoli i izrazi za dobro vođenje.",
    v: [
      w('intrinsisch', 'adjective', "intrinsic // içsel // intrinzičan|unutrašnji"),
      w('extrinsisch', 'adjective', "extrinsic // dışsal // ekstrinzičan|vanjski"),
      n('Ansporn', 'm', '(kein Plural)', "incentive, spur // teşvik, dürtü // podsticaj|poticaj"),
      vb('befähigen', 'befähigt|befähigte|hat befähigt', "to enable, empower // yetkin kılmak // osposobiti"),
      w('kritikfähig', 'adjective', "able to take criticism // eleştiriye açık // sposoban prihvatiti kritiku"),
      n('Fehlerkultur', 'f', '(kein Plural)', "culture of dealing with mistakes // hata kültürü // kultura (odnosa prema) greškama"),
      n('Teamgeist', 'm', '(kein Plural)', "team spirit // takım ruhu // timski duh"),
      n('Reibungsverlust', 'm', 'die Reibungsverluste', "friction, loss of efficiency // sürtünme kaybı, verimsizlik // gubitak zbog trvenja|neefikasnost"),
      w('jemandem den Rücken stärken', 'phrase', "to back someone up // birine arka çıkmak // dati nekome podršku"),
    ],
    s: [
      s('Eine offene Fehlerkultur befähigt Teams, aus Rückschlägen zu lernen.', "An open culture of dealing with mistakes enables teams to learn from setbacks. // Açık bir hata kültürü ekiplerin aksiliklerden ders çıkarmasını sağlar. // Otvorena kultura odnosa prema greškama osposobljava timove da uče iz neuspjeha.", 'befähigt'),
      s('Geld ist ein extrinsischer Ansporn; Sinn und Gestaltungsspielraum motivieren intrinsisch.', "Money is an extrinsic incentive; meaning and room to shape things motivate intrinsically. // Para dışsal bir teşviktir; anlam ve hareket alanı içsel olarak motive eder. // Novac je vanjski podsticaj; smisao i prostor za djelovanje motivišu iznutra.", 'extrinsischer'),
    ],
    x: [
      K('word_categorization', [['intrinsische Motivation', ['Freude an der Aufgabe', 'Gefühl, etwas Sinnvolles zu tun', 'Neugier']], ['extrinsische Motivation', ['Bonus', 'Beförderung', 'Angst vor Strafe']]]),
      C('antonym_selection', 'Gegenteil von „intrinsisch“:', ['extrinsisch', 'intensiv', 'instinktiv'], 0),
      Z('multiple_blanks', 'Eine gute Chefin ___ ihrem Team den Rücken, wenn Kunden sich beschweren. Durch klare Absprachen vermeidet sie ___.', [['stärkt', ['stärkt', 'stützt', 'stellt']], ['Reibungsverluste', ['Reibungsverluste', 'Rückendeckung', 'Teamgeist']]]),
      M('word_matching', [['der Ansporn', 'etwas, das motiviert'], ['kritikfähig', 'kann Kritik annehmen'], ['der Teamgeist', 'Zusammenhalt in der Gruppe'], ['befähigen', 'in die Lage versetzen']]),
    ],
  },
  8: {
    i: "Culture: works councils and co-determination in German companies. // Kültür: Alman şirketlerinde işyeri konseyleri ve ortak karar. // Kultura: radnička vijeća i suodlučivanje u njemačkim firmama.",
    c: "Co-determination (Mitbestimmung) is a key feature of the German economic model: employees have a say through works councils and, in large companies, through seats on the supervisory board. // Ortak karar (Mitbestimmung) Alman ekonomik modelinin temel özelliğidir. // Suodlučivanje je ključna odlika njemačkog ekonomskog modela.",
    v: [n('Betriebsrat', 'm', 'die Betriebsräte', "works council // işyeri temsilciler kurulu // radničko vijeće"), n('Mitbestimmung', 'f', '(kein Plural)', "co-determination // ortak karar hakkı // suodlučivanje"), n('Aufsichtsrat', 'm', 'die Aufsichtsräte', "supervisory board // denetim kurulu // nadzorni odbor")],
    rd: rd('Mitreden erwünscht: Betriebsrat und Mitbestimmung', 'culture', `
Wer in einem deutschen Unternehmen arbeitet, begegnet früher oder später dem Betriebsrat. Grundlage ist das Betriebsverfassungsgesetz. Danach kann in Betrieben mit in der Regel mindestens fünf ständigen wahlberechtigten Beschäftigten ein Betriebsrat gewählt werden. Ob es tatsächlich einen gibt, hängt allerdings von der Initiative der Belegschaft ab – in vielen kleinen Firmen existiert keiner.

Der Betriebsrat vertritt die Interessen der Beschäftigten gegenüber dem Arbeitgeber. In bestimmten Fragen hat er echte Mitbestimmungsrechte, etwa bei der Lage der Arbeitszeit, bei Überstunden oder bei der Einführung technischer Systeme, mit denen das Verhalten der Beschäftigten überwacht werden könnte. Vor jeder Kündigung muss er angehört werden; eine ohne Anhörung ausgesprochene Kündigung ist unwirksam.

Daneben gibt es die Mitbestimmung auf Unternehmensebene. In großen Kapitalgesellschaften mit mehr als 2.000 Beschäftigten ist die Hälfte der Sitze im Aufsichtsrat mit Vertretern der Arbeitnehmerseite besetzt, in Gesellschaften mit mehr als 500 Beschäftigten ein Drittel.

Befürworter sehen in diesem System einen Grund für den vergleichsweise ruhigen sozialen Frieden: Konflikte würden am Verhandlungstisch gelöst, bevor sie eskalierten. Kritiker monieren, die Verfahren seien langwierig und verlangsamten Entscheidungen. Auch in Österreich gibt es Betriebsräte; die Details der Regelungen unterscheiden sich jedoch von Land zu Land.`,
      [['die Belegschaft', "workforce, staff // çalışanlar // radnici|kolektiv"], ['anhören', "to consult, hear // dinlemek, görüşünü almak // saslušati"], ['unwirksam', "invalid, ineffective // geçersiz // nevažeći"], ['die Kapitalgesellschaft', "corporation // sermaye şirketi // društvo kapitala"], ['langwierig', "lengthy, protracted // uzun soluklu // dugotrajan"]],
      [
        q('main_idea', 'Was erklärt der Text?', ['Aufgaben und Rechte von Betriebsrat und Mitbestimmung in Deutschland', 'wie man eine Firma gründet', 'die Geschichte der Gewerkschaften'], 0),
        q('specific_information', 'Was gilt für eine Kündigung ohne Anhörung des Betriebsrats?', ['Sie ist unwirksam.', 'Sie ist besonders schnell wirksam.', 'Sie muss vom Gericht bestätigt werden.'], 0),
        q('mc_comprehension', 'Wie ist der Aufsichtsrat in Gesellschaften mit mehr als 2.000 Beschäftigten besetzt?', ['zur Hälfte mit Vertretern der Arbeitnehmerseite', 'nur mit Arbeitgebervertretern', 'zu einem Drittel mit Arbeitnehmervertretern'], 0),
        TF('Jeder Betrieb in Deutschland hat automatisch einen Betriebsrat.', false),
      ]),
    x: [
      P('answer_spoken_question', { q: 'Gibt es in Ihrem Land eine Form der Mitbestimmung? Welche Vor- und Nachteile sehen Sie im deutschen Modell?', model: 'In meinem Land gibt es Gewerkschaften, aber eine so starke Mitbestimmung im Betrieb kenne ich nicht. Am deutschen Modell gefällt mir, dass Konflikte früh am Verhandlungstisch geklärt werden. Allerdings kann ich mir vorstellen, dass Entscheidungen dadurch länger dauern – gerade wenn ein Unternehmen schnell reagieren muss.' }),
    ],
  },
  9: {
    i: "Writing: a case analysis – describing what happened, assessing causes, recommending solutions. // Yazma: bir vaka analizi – olanı anlatmak, nedenleri değerlendirmek, çözüm önermek. // Pisanje: analiza slučaja – opis, procjena uzroka, preporuke.",
    g: ['de-g-modal-verbs-subjective', "In a case analysis, mark the degree of certainty: Fakt (indicative) vs. Vermutung (dürfte/könnte … haben) vs. Behauptung (will/soll … haben). // Vaka analizinde kesinlik derecesini belirtin. // U analizi slučaja označite stepen sigurnosti.",
      [['Die Teamleiterin dürfte die Belastung unterschätzt haben.', "The team lead probably underestimated the workload. // Ekip lideri iş yükünü muhtemelen hafife almıştır. // Vođa tima je vjerovatno potcijenila opterećenje."]]],
    v: [n('Fallanalyse', 'f', 'die Fallanalysen', "case analysis // vaka analizi // analiza slučaja")],
    r: 'versaeumnis schuldzuweisung fehlerkultur delegieren mikromanagement',
    x: [
      W('essay', "Case (fictional): In a team of six, two experienced employees resigned within three months. In exit interviews one said she 'was never allowed to decide anything herself'; the team lead claims he 'always delegated'. Overtime had risen sharply. Write a case analysis (180–230 words): 1) facts, 2) possible causes (use at least four subjective modal verbs: dürfte/könnte/muss … haben, will/soll …), 3) recommendations. // Vaka (kurgusal): Altı kişilik bir ekipte iki deneyimli çalışan üç ay içinde istifa etti. Bir vaka analizi yazın (180–230 sözcük): olgular, olası nedenler (en az dört öznel kiplik fiil), öneriler. // Slučaj (izmišljen): u timu od šest osoba dvoje iskusnih zaposlenih dalo je otkaz u roku od tri mjeseca. Napišite analizu slučaja (180–230 riječi): činjenice, mogući uzroci (najmanje četiri subjektivna modalna glagola), preporuke.", 180, 230, ['structure', 'grammar', 'coherence', 'task'],
        'Fallanalyse: Kündigungen im Team (fiktiver Fall)\n\n1. Sachverhalt\nInnerhalb von drei Monaten haben zwei erfahrene Mitarbeitende ihr Team verlassen. Gleichzeitig ist die Zahl der Überstunden deutlich gestiegen.\n\n2. Mögliche Ursachen\nIm Austrittsgespräch gab eine Mitarbeiterin an, sie habe nie selbst entscheiden dürfen. Der Teamleiter dagegen will stets delegiert haben. Beide Aussagen müssen sich nicht ausschließen: Er dürfte zwar Aufgaben übertragen, die Entscheidungsbefugnis aber bei sich behalten haben – ein typisches Muster von Mikromanagement. Zudem könnte die hohe Arbeitsbelastung die Unzufriedenheit verstärkt haben. Im Team soll außerdem über unklare Zuständigkeiten geklagt worden sein; dies ließe sich in Gesprächen überprüfen.\n\n3. Empfehlungen\nZunächst sollten mit den verbleibenden Mitarbeitenden vertrauliche Gespräche geführt werden. Darüber hinaus empfiehlt es sich, Zuständigkeiten und Entscheidungsbefugnisse schriftlich festzulegen. Dem Teamleiter sollte ein Coaching zum Thema Delegieren angeboten werden. Mittelfristig wäre zu prüfen, ob eine zusätzliche Stelle die Überstunden reduzieren kann.',
        ["facts separated from conjectures // olgular tahminlerden ayrıldı // činjenice odvojene od pretpostavki", "4+ subjective modal verbs // 4+ öznel kiplik // 4+ subjektivna modalna glagola", "no blaming, balanced tone // suçlama yok, dengeli ton // bez prebacivanja krivice", "concrete recommendations // somut öneriler // konkretne preporuke"]),
      C('scenario_decision', 'Welche Formulierung passt in eine sachliche Fallanalyse?', ['Der Teamleiter dürfte die Belastung unterschätzt haben.', 'Der Teamleiter ist offensichtlich unfähig.', 'Alle wissen doch, dass er schuld ist.'], 0),
    ],
  },
  10: {
    i: "Review: leadership vocabulary and subjective modal verbs. // Tekrar: liderlik sözcükleri ve öznel kiplik fiiller. // Ponavljanje: vokabular vođenja i subjektivni modalni glagoli.",
    g: ['de-g-subjective-modal-verbs', "Present: Er dürfte im Büro sein. Past: Er dürfte im Büro gewesen sein. Claims: Er will / soll … (gewesen sein). // Şimdiki: Er dürfte im Büro sein. Geçmiş: … gewesen sein. // Sadašnjost: Er dürfte im Büro sein. Prošlost: … gewesen sein.",
      [['Sie soll schon wieder befördert worden sein.', "She is said to have been promoted again. // Yine terfi ettiği söyleniyor. // Navodno je opet unaprijeđena."]]],
    r: 'fuehrungsstil delegieren eigenverantwortung mikromanagement rueckendeckung zielvereinbarung mitarbeitergespraech versaeumnis suendenbock ansporn fehlerkultur betriebsrat mitbestimmung',
    x: [
      Z('multiple_blanks', 'Der Bericht ist nicht angekommen. Er ___ im Spamordner gelandet ___. Und der Kollege ___ ihn schon gestern geschickt haben – sagt er jedenfalls.', [['dürfte', ['dürfte', 'durfte', 'soll']], ['sein', ['sein', 'haben', 'werden']], ['will', ['will', 'soll', 'muss']]]),
      C('correct_sentence_selection', 'Welcher Satz bedeutet „Man sagt, dass er entlassen wurde“?', ['Er soll entlassen worden sein.', 'Er will entlassen worden sein.', 'Er hat entlassen werden sollen.'], 0),
      I('translate_sentence', "She must have forgotten the meeting. // Toplantıyı unutmuş olmalı. // Mora da je zaboravila sastanak.", ['Sie muss die Besprechung vergessen haben.', 'Sie muss das Meeting vergessen haben.', 'Sie muss die Sitzung vergessen haben.']),
      C('reverse_translation', "works council // işyeri temsilciler kurulu // radničko vijeće", ['der Betriebsrat', 'der Aufsichtsrat', 'der Beirat'], 0),
      P('pronunciation', { text: 'Er dürfte die Nachricht übersehen haben.' }, { hint: "Stress the participle: Er DÜRFte die Nachricht überSEhen haben. // Ortacı vurgulayın. // Naglasite particip." }),
    ],
  },
};
