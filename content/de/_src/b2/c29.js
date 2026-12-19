const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R } = require('../h');

module.exports = {
  1: {
    i: "Legal vocabulary: contract, notice, deadline, lawsuit. // Hukuk sözcükleri: sözleşme, fesih, süre, dava. // Pravni vokabular: ugovor, otkaz, rok, tužba.",
    v: [
      n('Klage', 'f', 'die Klagen', "lawsuit, legal action // dava // tužba"),
      vb('verklagen', 'verklagt|verklagte|hat verklagt', "to sue // dava açmak // tužiti"),
      n('Urteil', 'n', 'die Urteile', "verdict, judgement // karar, hüküm // presuda", { id: 'urteil-gericht' }),
      n('Richterin', 'f', 'die Richterinnen', "(female) judge // (kadın) hâkim // sutkinja"),
      n('Rechtsanwalt', 'm', 'die Rechtsanwälte', "lawyer, attorney // avukat // advokat"),
      n('Beweis', 'm', 'die Beweise', "proof, evidence // kanıt // dokaz"),
      n('Schadensersatz', 'm', '(kein Plural)', "damages, compensation // tazminat // naknada štete"),
      vb('einhalten', 'hält ein|hielt ein|hat eingehalten', "to comply with, to keep (a deadline) // uymak (süreye) // poštovati|ispoštovati (rok)"),
      n('Rechtsschutzversicherung', 'f', 'die Rechtsschutzversicherungen', "legal expenses insurance // hukuki koruma sigortası // osiguranje pravne zaštite"),
      w('rechtskräftig', 'adjective', "final, legally binding // kesinleşmiş // pravosnažan"),
    ],
    r: 'vertrag kuendigung frist gericht recht gesetz',
    s: [
      s('Wer die Kündigungsfrist nicht einhält, muss unter Umständen weiter Miete zahlen.', "Anyone who does not keep to the notice period may have to continue paying rent. // Fesih süresine uymayan kişi bazı durumlarda kira ödemeye devam etmek zorunda kalabilir. // Ko ne ispoštuje otkazni rok, pod određenim okolnostima mora i dalje plaćati stanarinu.", 'einhält'),
      s('Ohne Beweise wird es schwierig, den Vermieter zu verklagen.', "Without evidence it will be difficult to sue the landlord. // Kanıt olmadan ev sahibine dava açmak zor olacak. // Bez dokaza će biti teško tužiti stanodavca.", 'Beweise'),
    ],
    x: [
      M('definition_matching', [['die Klage', 'man bringt einen Streit vor Gericht'], ['das Urteil', 'die Entscheidung des Gerichts'], ['der Schadensersatz', 'Geld als Ausgleich für einen Schaden'], ['rechtskräftig', 'kann nicht mehr angefochten werden']]),
      O('sentence_ordering', 'Ordnen Sie einen typischen Ablauf.', 'Es gibt einen Streit. || Man lässt sich von einem Rechtsanwalt beraten. || Man reicht Klage ein. || Das Gericht verhandelt. || Die Richterin spricht ein Urteil.', { unit: 'sentence' }),
      C('vocabulary_in_context', 'Zum Glück habe ich eine ___ – sie zahlt die Anwaltskosten.', ['Rechtsschutzversicherung', 'Kündigung', 'Klage'], 0),
      I('vocabulary_recall', 'Ein Verb: jemanden vor Gericht bringen = jemanden ___', ['verklagen']),
    ],
  },
  2: {
    i: "Tenancy law: what is allowed? A general information text (not legal advice). // Kira hukuku: neye izin var? Genel bilgi metni (hukuki danışmanlık değildir). // Stanarsko pravo: šta je dozvoljeno? Opći informativni tekst (nije pravni savjet).",
    g: ['de-g-zustandspassiv', "Legal texts describe states with sein + participle: Die Kaution ist getrennt anzulegen… Die Wohnung ist übergeben. Der Vertrag ist unterschrieben. // Hukuki metinler durumları sein + ortaçla anlatır. // Pravni tekstovi opisuju stanja sa sein + particip.",
      [['Sobald der Mietvertrag unterschrieben ist, sind beide Seiten daran gebunden.', "As soon as the tenancy agreement is signed, both parties are bound by it. // Kira sözleşmesi imzalanır imzalanmaz iki taraf da ona bağlıdır. // Čim je ugovor o najmu potpisan, obje strane su njime vezane."]]],
    v: [
      n('Eigenbedarf', 'm', '(kein Plural)', "personal use (landlord needs the flat himself) // kişisel ihtiyaç (ev sahibinin kendi kullanımı) // vlastite potrebe (stanodavca)"),
      w('gebunden', 'adjective', "bound // bağlı // vezan"),
      vb('anlegen', 'legt an|legte an|hat angelegt', "to invest, to deposit (money) // (para) yatırmak // uložiti (novac)", { id: 'anlegen-geld' }),
      n('Kaltmiete', 'f', 'die Kaltmieten', "basic rent (without heating/service charges) // ısıtma ve yan giderler hariç kira // osnovna stanarina (bez režija)"),
    ],
    r: 'mieter vermieter kaution mietvertrag nebenkosten mieterhoehung mangel mietminderung',
    rd: rd('Mietrecht: Was ist erlaubt?', 'professional', `
Ein allgemeiner Überblick über einige Grundregeln des deutschen Mietrechts. Er ersetzt keine Rechtsberatung; im Einzelfall können Ausnahmen gelten.

Kaution: Der Vermieter darf eine Sicherheit verlangen, die höchstens drei Monatskaltmieten betragen darf. Mieter dürfen die Kaution in drei monatlichen Raten zahlen. Der Vermieter muss das Geld getrennt von seinem eigenen Vermögen anlegen. Nach dem Auszug wird die Kaution zurückgezahlt, sofern keine Ansprüche mehr bestehen – etwa wegen Schäden oder offener Nebenkosten.

Kündigung durch Mieter: Bei einem unbefristeten Mietvertrag können Mieter in der Regel mit einer Frist von drei Monaten kündigen, ohne einen Grund zu nennen. Die Kündigung muss schriftlich erfolgen und unterschrieben sein; eine E-Mail oder WhatsApp-Nachricht genügt nicht.

Kündigung durch Vermieter: Vermieter dürfen dagegen nicht ohne Weiteres kündigen. Sie brauchen ein berechtigtes Interesse, zum Beispiel Eigenbedarf – wenn sie die Wohnung selbst oder für nahe Angehörige benötigen – oder erhebliche Pflichtverletzungen des Mieters, etwa wiederholt nicht gezahlte Miete. Die Kündigungsfrist für Vermieter verlängert sich mit der Dauer des Mietverhältnisses.

Mängel: Ist die Heizung im Winter ausgefallen oder die Wohnung durch einen Wasserschaden beeinträchtigt, sollten Mieter den Mangel sofort melden – am besten schriftlich. Ist der Mangel erheblich, kann die Miete unter Umständen gemindert werden. Wie viel, hängt vom Einzelfall ab; im Zweifel sollte man sich beraten lassen, zum Beispiel bei einem Mieterverein.`,
      [['die Sicherheit', "security (deposit) // teminat // osiguranje|garancija"], ['das Vermögen', "assets, wealth // mal varlığı // imovina"], ['unbefristet', "open-ended, permanent // süresiz // na neodređeno vrijeme"], ['der Angehörige', "relative // yakın akraba // član porodice|srodnik"], ['mindern', "to reduce // azaltmak // umanjiti"]],
      [
        q('main_idea', 'Was ist das Ziel des Textes?', ['einen allgemeinen Überblick über Grundregeln des Mietrechts geben', 'einen konkreten Rechtsstreit entscheiden', 'Wohnungen anbieten'], 0),
        q('specific_information', 'Wie hoch darf die Kaution höchstens sein?', ['drei Monatskaltmieten', 'eine Monatsmiete', 'sechs Monatsmieten'], 0),
        q('mc_comprehension', 'Was brauchen Vermieter für eine Kündigung?', ['ein berechtigtes Interesse, z. B. Eigenbedarf', 'keinen Grund', 'die Zustimmung der Nachbarn'], 0),
        TF('Laut Text kann ein Mieter per WhatsApp wirksam kündigen.', false),
        q('contextual_vocabulary', '„nicht ohne Weiteres“ bedeutet hier:', ['nicht einfach so, nur unter Bedingungen', 'überhaupt nie', 'sehr schnell'], 0),
      ]),
    x: [
      C('tense_selection', 'Die Kündigung muss schriftlich erfolgen und unterschrieben ___.', ['sein', 'werden', 'haben'], 0),
    ],
  },
  3: {
    i: "The contract is signed: Zustandspassiv vs. Vorgangspassiv. // Sözleşme imzalı: durum edilgeni ve süreç edilgeni. // Ugovor je potpisan: pasiv stanja i pasiv radnje.",
    g: ['de-g-zustandspassiv', "werden + participle = the action (Der Vertrag wird unterschrieben.); sein + participle = the result (Der Vertrag ist unterschrieben.). // werden + ortaç = eylem; sein + ortaç = sonuç. // werden + particip = radnja; sein + particip = rezultat.",
      [['Das Büro wird um 18 Uhr geschlossen. – Jetzt ist es geschlossen.', "The office is closed (= is being closed) at 6 p.m. – Now it is closed. // Ofis saat 18'de kapatılır. – Şimdi kapalı. // Kancelarija se zatvara u 18 sati. – Sad je zatvorena."]]],
    v: [
      w('untersagt', 'adjective', "prohibited // yasak // zabranjeno"),
      w('gestattet', 'adjective', "permitted // izin verilen // dozvoljeno"),
      vb('genehmigen', 'genehmigt|genehmigte|hat genehmigt', "to approve, to authorize // onaylamak // odobriti"),
    ],
    r: 'unterschreiben bescheid',
    s: [
      s('Das Parken ist hier nur für Anwohner gestattet.', "Parking here is permitted for residents only. // Burada park etmek yalnızca bölge sakinlerine serbesttir. // Parkiranje je ovdje dozvoljeno samo stanarima.", 'gestattet'),
      s('Ihr Antrag ist genehmigt; der Bescheid wird Ihnen zugeschickt.', "Your application is approved; the notice will be sent to you. // Başvurunuz onaylandı; karar yazısı size gönderilecek. // Vaš zahtjev je odobren; rješenje će Vam biti poslano.", 'ist genehmigt'),
    ],
    x: [
      C('tense_selection', 'Keine Sorge, die Rechnung ___ schon bezahlt.', ['ist', 'wird', 'hat'], 0),
      C('tense_selection', 'Der Antrag ___ zurzeit noch geprüft.', ['wird', 'ist', 'war'], 0),
      K('word_categorization', [['Vorgang (werden)', ['Die Straße wird gerade gesperrt.', 'Der Vertrag wird morgen unterschrieben.']], ['Zustand (sein)', ['Die Straße ist gesperrt.', 'Der Vertrag ist unterschrieben.', 'Das Rauchen ist untersagt.']]]),
      I('sentence_transformation', 'Zustandspassiv: Man hat den Antrag genehmigt. → Der Antrag …', ['Der Antrag ist genehmigt.']),
      I('sentence_transformation', 'Zustandspassiv: Man hat die Tür abgeschlossen. → Die Tür …', ['Die Tür ist abgeschlossen.']),
      C('correct_sentence_selection', 'Sie stehen vor dem Laden und können nicht hinein. Was sagen Sie?', ['Schade, der Laden ist schon geschlossen.', 'Schade, der Laden wird schon geschlossen.', 'Schade, der Laden hat geschlossen worden.'], 0),
    ],
  },
  4: {
    i: "The flat was already let: Zustandspassiv in the past and with modal verbs. // Daire çoktan kiralanmıştı: geçmişte ve modal fiillerle durum edilgeni. // Stan je već bio iznajmljen: pasiv stanja u prošlosti i s modalnim glagolima.",
    g: ['de-g-zustandspassiv', "Past: war + participle (Die Wohnung war bereits vermietet.). Modal: muss/soll + participle + sein (Der Antrag muss bis Montag gestellt sein.). // Geçmiş: war + ortaç. Modal: muss + ortaç + sein. // Prošlost: war + particip. Modal: muss + particip + sein.",
      [['Bei der Übergabe muss die Wohnung gereinigt sein.', "At the handover the flat must be cleaned. // Teslimde dairenin temizlenmiş olması gerekir. // Pri primopredaji stan mora biti očišćen."]]],
    v: [
      n('Übergabe', 'f', 'die Übergaben', "handover // teslim // primopredaja"),
      n('Protokoll', 'n', 'die Protokolle', "record, minutes, report // tutanak // zapisnik"),
      w('renoviert', 'adjective', "renovated // yenilenmiş // renoviran"),
    ],
    r: 'kaution vermieter',
    s: [
      s('Als wir zur Besichtigung kamen, war die Wohnung leider schon vermietet.', "When we came to the viewing, the flat was unfortunately already let. // Görmeye geldiğimizde daire maalesef çoktan kiralanmıştı. // Kad smo došli na razgledanje, stan je nažalost već bio iznajmljen.", 'war'),
    ],
    x: [
      Z('fill_blank', 'Bei meinem Einzug ___ die Küche noch nicht renoviert.', [['war', ['war', 'wurde', 'hatte']]]),
      Z('multiple_blanks', 'Bis zur Übergabe muss alles ___ ___ (reparieren).', [['repariert', ['repariert', 'reparieren', 'gerepariert']], ['sein', ['sein', 'werden', 'haben']]]),
      I('sentence_transformation', 'Präteritum Zustandspassiv: Die Fenster sind geputzt. → Gestern …', ['Gestern waren die Fenster geputzt.']),
      C('correct_sentence_selection', 'Welcher Satz beschreibt einen Zustand in der Vergangenheit?', ['Die Wände waren frisch gestrichen.', 'Die Wände wurden frisch gestrichen.', 'Die Wände werden frisch gestrichen.'], 0),
      M('word_matching', [['Bei der Übergabe …', '… wird ein Protokoll geschrieben.'], ['Im Protokoll steht, …', '… dass der Boden beschädigt war.'], ['Bis Montag muss …', '… die Wohnung geräumt sein.']]),
    ],
  },
  5: {
    i: "At the lawyer's: listening to a consultation (fictional case). // Avukatta: bir danışmayı dinlemek (kurgusal vaka). // Kod advokata: slušanje konsultacije (izmišljen slučaj).",
    v: [
      n('Erstberatung', 'f', 'die Erstberatungen', "initial consultation // ilk danışma // prvo savjetovanje"),
      n('Sachverhalt', 'm', 'die Sachverhalte', "facts of the case // olayın özü // činjenično stanje"),
      n('Vergleich', 'm', 'die Vergleiche', "settlement (legal) // sulh, uzlaşma // poravnanje", { id: 'vergleich-gericht' }),
      w('außergerichtlich', 'adjective', "out of court // mahkeme dışı // vansudski"),
    ],
    r: 'rechtsanwalt beweis klage rechtsschutzversicherung',
    d: dl("Beim Anwalt // Avukatta // Kod advokata", "Mr Petrović had a minor accident with a rental car and is being asked to pay a lot. He goes to a lawyer for an initial consultation. Fictional case; not legal advice. // Bay Petrović kiralık bir arabayla küçük bir kaza yaptı ve ondan çok para isteniyor. İlk danışma için avukata gidiyor. Kurgusal vaka; hukuki danışmanlık değildir. // Gospodin Petrović je imao manju nezgodu s rent-a-car vozilom i traže od njega mnogo novca. Ide advokatici na prvo savjetovanje. Izmišljen slučaj; nije pravni savjet.", [
      ['Anwältin', 'Herr Petrović, schildern Sie mir bitte zuerst den Sachverhalt.', "Mr Petrović, please first describe the facts to me. // Bay Petrović, lütfen önce bana olayı anlatın. // Gospodine Petroviću, molim Vas, najprije mi opišite činjenično stanje."],
      ['Petrović', 'Ich habe beim Einparken einen Poller gestreift. Ein kleiner Kratzer an der Stoßstange. Jetzt verlangt die Autovermietung fast zweitausend Euro für eine neue Stoßstange.', "When parking I scraped a bollard. A small scratch on the bumper. Now the rental company is demanding almost two thousand euros for a new bumper. // Park ederken bir babaya sürttüm. Tamponda küçük bir çizik. Şimdi araç kiralama şirketi yeni tampon için yaklaşık iki bin avro istiyor. // Pri parkiranju sam okrznuo stubić. Mala ogrebotina na braniku. Sad rent-a-car traži skoro dvije hiljade eura za novi branik."],
      ['Anwältin', 'Haben Sie den Schaden bei der Rückgabe dokumentiert? Fotos, ein Rückgabeprotokoll?', "Did you document the damage when you returned the car? Photos, a return report? // Aracı iade ederken hasarı belgelediniz mi? Fotoğraf, iade tutanağı? // Jeste li dokumentovali štetu pri vraćanju? Fotografije, zapisnik o vraćanju?"],
      ['Petrović', 'Ja, ich habe Fotos gemacht. Und im Protokoll ist nur ein „leichter Kratzer“ eingetragen. Unterschrieben ist es auch.', "Yes, I took photos. And in the report only a 'light scratch' is recorded. It's signed, too. // Evet, fotoğraf çektim. Tutanakta da sadece 'hafif çizik' yazıyor. İmzalı da. // Da, slikao sam. A u zapisniku je upisana samo 'lagana ogrebotina'. I potpisan je."],
      ['Anwältin', 'Das ist gut. Dann haben Sie einen wichtigen Beweis. Ich würde zunächst versuchen, die Sache außergerichtlich zu klären. Wir verlangen ein Gutachten und eine genaue Aufstellung der Kosten.', "That's good. Then you have an important piece of evidence. I would first try to settle the matter out of court. We'll demand an expert report and an exact breakdown of the costs. // Bu iyi. O zaman önemli bir kanıtınız var. Önce meseleyi mahkeme dışında çözmeye çalışırdım. Bir bilirkişi raporu ve masrafların ayrıntılı dökümünü isteriz. // To je dobro. Onda imate važan dokaz. Ja bih najprije pokušala stvar riješiti vansudski. Tražit ćemo vještačenje i tačan pregled troškova."],
      ['Petrović', 'Und wenn die nicht einlenken?', "And if they don't back down? // Ya geri adım atmazlarsa? // A ako ne popuste?"],
      ['Anwältin', 'Dann kann man immer noch über eine Klage nachdenken. Oft einigt man sich aber vorher auf einen Vergleich. Haben Sie eine Rechtsschutzversicherung?', "Then you can still think about a lawsuit. But often a settlement is reached beforehand. Do you have legal expenses insurance? // O zaman hâlâ dava açmayı düşünebiliriz. Ama çoğu zaman öncesinde bir uzlaşmaya varılır. Hukuki koruma sigortanız var mı? // Onda se još uvijek može razmisliti o tužbi. Ali često se prije toga postigne poravnanje. Imate li osiguranje pravne zaštite?"],
      ['Petrović', 'Ja, zum Glück.', "Yes, luckily. // Evet, neyse ki. // Da, srećom."],
    ]),
    x: [
      C('dialogue_comprehension', 'Was verlangt die Autovermietung?', ['fast 2000 Euro für eine neue Stoßstange', 'eine Entschuldigung', 'nichts'], 0),
      C('listen_select', 'Was steht im Rückgabeprotokoll?', ['ein „leichter Kratzer“', 'ein „schwerer Unfall“', 'gar nichts'], 0),
      C('speaker_intention', 'Was schlägt die Anwältin als Erstes vor?', ['die Sache zunächst außergerichtlich zu klären', 'sofort zu klagen', 'die Rechnung zu bezahlen'], 0),
      Z('listen_complete', 'Im Protokoll ist nur ein „leichter Kratzer“ ___.', [['eingetragen', ['eingetragen', 'eintragen', 'eingetragt']]]),
      C('true_false', 'Herr Petrović hat keine Fotos vom Schaden gemacht.', ['richtig', 'falsch'], 1),
    ],
  },
  6: {
    i: "Trouble over the deposit: a dispute with the landlord. // Depozito yüzünden sorun: ev sahibiyle anlaşmazlık. // Problem s kaucijom: spor sa stanodavcem.",
    v: [
      vb('einbehalten', 'behält ein|behielt ein|hat einbehalten', "to withhold, to retain // alıkoymak // zadržati"),
      n('Abnutzung', 'f', '(kein Plural)', "wear and tear // aşınma, yıpranma // habanje|trošenje"),
      w('üblich', 'adjective', "usual, normal // olağan // uobičajen", { id: 'ueblich-normal' }),
    ],
    r: 'belegen kaution vermieter uebergabe protokoll beweis',
    d: dl("Ärger um die Kaution // Depozito yüzünden sorun // Problem s kaucijom", "Lejla moved out two months ago and still hasn't got her deposit back. She calls her former landlord, Mr Kurz. // Lejla iki ay önce taşındı ve depozitosunu hâlâ geri alamadı. Eski ev sahibi Bay Kurz'u arıyor. // Lejla se iselila prije dva mjeseca i još nije dobila kauciju nazad. Zove bivšeg stanodavca, gospodina Kurza.", [
      ['Lejla', 'Guten Tag, Herr Kurz, hier ist Lejla Begić. Ich rufe wegen meiner Kaution an. Ich bin jetzt seit zwei Monaten ausgezogen.', "Good afternoon, Mr Kurz, this is Lejla Begić. I'm calling about my deposit. I moved out two months ago now. // İyi günler Bay Kurz, ben Lejla Begić. Depozitom için arıyorum. Taşınalı iki ay oldu. // Dobar dan, gospodine Kurz, ovdje Lejla Begić. Zovem zbog kaucije. Iselila sam se prije dva mjeseca."],
      ['Herr Kurz', 'Ja, Frau Begić. Ich muss einen Teil einbehalten. Im Wohnzimmer ist der Boden zerkratzt, das muss abgeschliffen werden.', "Yes, Ms Begić. I have to keep part of it. In the living room the floor is scratched; it needs to be sanded. // Evet Bayan Begić. Bir kısmını alıkoymam gerekiyor. Oturma odasında zemin çizilmiş, zımparalanması lazım. // Da, gospođo Begić. Moram zadržati dio. U dnevnoj sobi je pod izgreban, mora se brusiti."],
      ['Lejla', 'Das sind aber ganz normale Gebrauchsspuren nach sechs Jahren. Und bei der Übergabe ist im Protokoll nichts davon vermerkt.', "But those are completely normal signs of use after six years. And nothing about it was noted in the report at the handover. // Ama bunlar altı yıldan sonra tamamen normal kullanım izleri. Üstelik teslim tutanağında bununla ilgili hiçbir şey yazılı değil. // Ali to su sasvim normalni tragovi korištenja nakon šest godina. A u zapisniku pri primopredaji o tome ništa nije zabilježeno."],
      ['Herr Kurz', 'Das ist mir erst später aufgefallen.', "I only noticed it later. // Bunu ancak sonra fark ettim. // To sam primijetio tek kasnije."],
      ['Lejla', 'Das verstehe ich, aber das Protokoll ist von uns beiden unterschrieben. Übliche Abnutzung muss ich nach meinem Kenntnisstand nicht bezahlen. Können Sie den Schaden denn belegen?', "I understand, but the report is signed by both of us. As far as I know I don't have to pay for normal wear and tear. Can you document the damage? // Anlıyorum ama tutanak ikimiz tarafından imzalandı. Bildiğim kadarıyla olağan yıpranmayı ödemek zorunda değilim. Hasarı belgeleyebilir misiniz? // Razumijem, ali zapisnik smo oboje potpisali. Koliko znam, ne moram plaćati uobičajeno habanje. Možete li dokazati štetu?"],
      ['Herr Kurz', 'Hm. Also gut, ich schaue mir das noch mal an. Ich überweise Ihnen erst mal den größten Teil, und wegen des Bodens melde ich mich.', "Hm. All right, I'll take another look. I'll transfer most of it to you for now, and I'll get back to you about the floor. // Hmm. Peki, bir daha bakayım. Şimdilik büyük kısmını size havale ederim, zemin konusunda size dönerim. // Hm. Dobro, pogledat ću još jednom. Za sada ću Vam uplatiti veći dio, a zbog poda ću Vam se javiti."],
      ['Lejla', 'Danke. Ich würde Sie bitten, mir das bis Ende des Monats schriftlich zu bestätigen.', "Thank you. I would ask you to confirm that to me in writing by the end of the month. // Teşekkürler. Bunu ay sonuna kadar yazılı olarak teyit etmenizi rica ederim. // Hvala. Zamolila bih Vas da mi to potvrdite pismeno do kraja mjeseca."],
    ]),
    x: [
      C('dialogue_comprehension', 'Warum will Herr Kurz einen Teil der Kaution einbehalten?', ['Der Boden im Wohnzimmer ist zerkratzt.', 'Lejla hat die Miete nicht bezahlt.', 'Die Fenster sind kaputt.'], 0),
      C('dialogue_comprehension', 'Welches Argument von Lejla ist am stärksten?', ['Im unterschriebenen Übergabeprotokoll ist nichts vermerkt.', 'Sie braucht das Geld.', 'Sie mag den Boden nicht.'], 0),
      C('speaker_intention', 'Warum bittet Lejla um eine schriftliche Bestätigung?', ['Sie möchte einen Beweis für die Vereinbarung haben.', 'Sie mag keine Telefonate.', 'Sie möchte einen Brief sammeln.'], 0),
      C('appropriate_response', 'Ihr Vermieter sagt: „Die Kaution bekommen Sie, wenn ich Zeit habe.“ Was antworten Sie sachlich?', ['Ich würde Sie bitten, mir einen konkreten Termin für die Rückzahlung zu nennen.', 'Sie sind ein Betrüger!', 'Okay, kein Problem, irgendwann.'], 0),
    ],
  },
  7: {
    i: "Consumer protection: right of withdrawal and statutory warranty. // Tüketicinin korunması: cayma hakkı ve yasal garanti. // Zaštita potrošača: pravo na odustanak i zakonska garancija.",
    v: [
      n('Widerruf', 'm', 'die Widerrufe', "withdrawal, revocation // cayma // odustanak|opoziv"),
      vb('widerrufen', 'widerruft|widerrief|hat widerrufen', "to withdraw (from a contract), to revoke // caymak // odustati (od ugovora)|opozvati"),
      n('Händler', 'm', 'die Händler', "retailer, dealer // satıcı // trgovac"),
      w('mangelhaft', 'adjective', "defective // kusurlu // manjkav|neispravan"),
      n('Nachbesserung', 'f', 'die Nachbesserungen', "repair (as remedy), rectification // onarım // popravka (kao pravni lijek)"),
      n('Ersatzlieferung', 'f', 'die Ersatzlieferungen', "replacement delivery // yenisiyle değişim // zamjenska isporuka"),
      w('ohne Angabe von Gründen', 'phrase', "without giving reasons // gerekçe göstermeden // bez navođenja razloga"),
    ],
    r: 'widerrufsrecht gewaehrleistung garantie verbraucher verbraucherschutz reklamation',
    s: [
      s('Bei Online-Käufen können Verbraucher in der EU in der Regel innerhalb von 14 Tagen ohne Angabe von Gründen widerrufen.', "For online purchases, consumers in the EU can usually withdraw within 14 days without giving reasons. // AB'de tüketiciler çevrim içi alışverişlerde genellikle 14 gün içinde gerekçe göstermeden cayabilir. // Kod online kupovine potrošači u EU po pravilu mogu odustati u roku od 14 dana bez navođenja razloga.", 'widerrufen'),
      s('Die Garantie ist freiwillig, die Gewährleistung ist gesetzlich vorgeschrieben.', "The guarantee is voluntary; the statutory warranty is required by law. // Garanti gönüllüdür, yasal garanti ise kanunen zorunludur. // Garancija proizvođača je dobrovoljna, a zakonska garancija je propisana zakonom.", 'gesetzlich vorgeschrieben'),
    ],
    x: [
      M('definition_matching', [['das Widerrufsrecht', 'innerhalb einer Frist vom Vertrag zurücktreten'], ['die Gewährleistung', 'gesetzliche Haftung des Händlers für Mängel'], ['die Garantie', 'freiwilliges Versprechen, oft vom Hersteller'], ['die Nachbesserung', 'der Händler repariert die mangelhafte Ware']]),
      C('scenario_decision', 'Sie haben vor fünf Tagen online eine Jacke gekauft. Sie gefällt Ihnen nicht. Was können Sie in der Regel tun?', ['Vom Kauf zurücktreten – ohne Angabe von Gründen innerhalb der Widerrufsfrist.', 'Nichts – gekauft ist gekauft.', 'Den Händler sofort verklagen.'], 0),
      C('vocabulary_in_context', 'Die Waschmaschine ist nach drei Monaten kaputt – sie ist offenbar ___.', ['mangelhaft', 'gestattet', 'rechtskräftig'], 0),
      K('word_categorization', [['Widerruf (online, ohne Grund)', ['Die Farbe gefällt mir nicht.', 'Ich habe es mir anders überlegt.']], ['Gewährleistung (Mangel)', ['Das Display ist defekt.', 'Die Naht ist nach einer Woche gerissen.']]]),
    ],
  },
  8: {
    i: "The court system: local court, regional court, constitutional court. // Mahkeme sistemi: sulh mahkemesi, bölge mahkemesi, anayasa mahkemesi. // Sudski sistem: općinski sud, zemaljski sud, ustavni sud.",
    v: [
      n('Amtsgericht', 'n', 'die Amtsgerichte', "local court // sulh/asliye mahkemesi (yerel mahkeme) // općinski sud"),
      n('Landgericht', 'n', 'die Landgerichte', "regional court // bölge mahkemesi // zemaljski sud|okružni sud"),
      n('Bundesverfassungsgericht', 'n', '(kein Plural)', "Federal Constitutional Court // Federal Anayasa Mahkemesi // Savezni ustavni sud"),
      n('Instanz', 'f', 'die Instanzen', "instance (court level) // derece (mahkeme) // instanca"),
      n('Berufung', 'f', 'die Berufungen', "appeal // istinaf, itiraz // žalba", { id: 'berufung-gericht' }),
      n('Grundrecht', 'n', 'die Grundrechte', "fundamental right // temel hak // osnovno pravo"),
    ],
    r: 'gericht urteil-gericht klage richterin',
    rd: rd('Amtsgericht, Landgericht, Verfassungsgericht', 'culture', `
Wer in Deutschland einen Rechtsstreit hat, landet nicht automatisch beim höchsten Gericht. Die Gerichte sind in mehrere Ebenen, sogenannte Instanzen, gegliedert. Der folgende Überblick ist stark vereinfacht.

Viele alltägliche Streitigkeiten beginnen beim Amtsgericht. Hier werden zum Beispiel kleinere Zivilsachen verhandelt, also Streitigkeiten zwischen Privatpersonen oder Firmen. Streitigkeiten aus Mietverhältnissen über Wohnraum gehören unabhängig vom Streitwert vor das Amtsgericht. Auch Familiensachen und kleinere Strafsachen werden dort entschieden.

Bei höheren Streitwerten oder schwereren Straftaten ist in erster Instanz das Landgericht zuständig. Gleichzeitig kann es als zweite Instanz entscheiden, wenn jemand gegen ein Urteil des Amtsgerichts Berufung einlegt. Darüber stehen die Oberlandesgerichte und schließlich der Bundesgerichtshof in Karlsruhe.

Eine besondere Rolle spielt das Bundesverfassungsgericht, das ebenfalls in Karlsruhe sitzt. Es ist kein weiteres „Superrevisionsgericht“, sondern wacht darüber, dass das Grundgesetz eingehalten wird. Jede Person kann eine Verfassungsbeschwerde einlegen, wenn sie sich durch den Staat in ihren Grundrechten verletzt sieht – in der Regel aber erst, nachdem sie den normalen Rechtsweg ausgeschöpft hat. Nur ein kleiner Teil der Beschwerden hat Erfolg.

Daneben gibt es Fachgerichte, etwa Arbeitsgerichte für Streit mit dem Arbeitgeber, Sozialgerichte und Verwaltungsgerichte für Streit mit Behörden. In Österreich und der Schweiz sind die Gerichtssysteme anders aufgebaut, folgen aber ebenfalls dem Prinzip mehrerer Instanzen.`,
      [['der Streitwert', "amount in dispute // dava değeri // vrijednost spora"], ['zuständig', "responsible, competent // yetkili // nadležan"], ['wachen über', "to watch over, to guard // gözetmek // bdjeti nad"], ['den Rechtsweg ausschöpfen', "to exhaust legal remedies // tüm hukuki yolları tüketmek // iscrpiti pravne lijekove"], ['das Fachgericht', "specialized court // ihtisas mahkemesi // specijalizirani sud"]],
      [
        q('main_idea', 'Was beschreibt der Text?', ['den vereinfachten Aufbau des deutschen Gerichtssystems', 'einen bekannten Prozess', 'wie man Richter wird'], 0),
        q('specific_information', 'Wo werden Streitigkeiten über Mietwohnungen verhandelt?', ['beim Amtsgericht, unabhängig vom Streitwert', 'immer beim Bundesverfassungsgericht', 'beim Arbeitsgericht'], 0),
        q('mc_comprehension', 'Wann kann man in der Regel Verfassungsbeschwerde einlegen?', ['wenn man sich in Grundrechten verletzt sieht und den normalen Rechtsweg ausgeschöpft hat', 'bei jedem Streit mit dem Nachbarn', 'nur als Politiker'], 0),
        TF('Laut Text sitzen der Bundesgerichtshof und das Bundesverfassungsgericht in Karlsruhe.', true),
        q('contextual_vocabulary', '„zuständig sein“ bedeutet hier:', ['die Aufgabe und das Recht haben, über etwas zu entscheiden', 'zufrieden sein', 'anwesend sein'], 0),
      ]),
    x: [
      M('word_matching', [['Streit mit dem Arbeitgeber', 'Arbeitsgericht'], ['Streit mit einer Behörde', 'Verwaltungsgericht'], ['Streit über die Mietwohnung', 'Amtsgericht'], ['Verletzung von Grundrechten durch den Staat', 'Bundesverfassungsgericht']]),
    ],
  },
  9: {
    i: "Lodging a formal objection against an official decision. // Resmî bir karara itiraz etmek. // Ulaganje formalnog prigovora na službenu odluku.",
    g: ['de-g-zustandspassiv', "In objections, states are described with sein + participle: Die Unterlagen waren vollständig eingereicht. Der Antrag ist fristgerecht gestellt. // İtirazlarda durumlar sein + ortaçla anlatılır. // U prigovorima se stanja opisuju sa sein + particip.",
      [['Die geforderten Unterlagen waren bereits am 3. März vollständig eingereicht.', "The required documents had already been submitted in full on 3 March. // İstenen belgeler 3 Mart'ta eksiksiz teslim edilmişti. // Traženi dokumenti su već 3. marta bili u potpunosti predani."]]],
    v: [
      n('Rechtsbehelfsbelehrung', 'f', 'die Rechtsbehelfsbelehrungen', "information on legal remedies // kanun yolu bildirimi // pouka o pravnom lijeku"),
      n('Aktenzeichen', 'n', 'die Aktenzeichen', "file number, reference // dosya numarası // broj predmeta"),
      w('vorsorglich', 'adverb', "as a precaution // tedbiren // iz predostrožnosti"),
    ],
    r: 'widerspruch bescheid behoerde frist fristgerecht',
    x: [
      W('formal_email', "Your application for housing benefit (Wohngeld) was rejected because documents were supposedly missing. In fact you submitted them. Write a formal objection letter (130–170 words): reference (Aktenzeichen, date of the notice), statement that you object, reasons (documents were submitted, when and how), request to review the decision, list of enclosures. Use at least three Zustandspassiv forms. Fictional situation; deadline usually stated in the Rechtsbehelfsbelehrung. // Konut yardımı başvurunuz eksik belge gerekçesiyle reddedildi. Resmî bir itiraz mektubu yazın (130–170 sözcük). // Vaš zahtjev za stambeni dodatak odbijen je jer navodno nedostaju dokumenti. Napišite formalni prigovor (130–170 riječi).", 130, 170, ['task', 'formality', 'grammar', 'structure'],
        'Amina Selimović\nLindenstraße 12\n12345 Musterstadt\n\nStadt Musterstadt – Wohngeldstelle\n\nWiderspruch gegen den Bescheid vom 14. April, Aktenzeichen WG-2041\n\nSehr geehrte Damen und Herren,\n\nhiermit lege ich fristgerecht Widerspruch gegen den oben genannten Bescheid ein.\n\nIhr Bescheid begründet die Ablehnung damit, dass meine Einkommensnachweise fehlten. Diese Unterlagen waren jedoch bereits am 3. März vollständig eingereicht. Ich habe sie persönlich abgegeben; der Empfang ist auf meiner Kopie mit Datum und Stempel bestätigt.\n\nIch bitte Sie daher, meinen Antrag erneut zu prüfen und den Bescheid aufzuheben. Vorsorglich füge ich die Nachweise noch einmal bei.\n\nFür Rückfragen stehe ich Ihnen gern zur Verfügung.\n\nMit freundlichen Grüßen\nAmina Selimović\n\nAnlagen: Kopie der Einkommensnachweise, Kopie der Eingangsbestätigung',
        ["sender, recipient, subject with file number // gönderen, alıcı, dosya numaralı konu // pošiljalac, primalac, predmet s brojem", "clear objection statement // açık itiraz ifadesi // jasna izjava o prigovoru", "reasons with dates // tarihlerle gerekçeler // razlozi s datumima", "request to review // yeniden inceleme talebi // zahtjev za preispitivanje", "three Zustandspassiv forms // üç durum edilgeni // tri oblika pasiva stanja", "enclosures // ekler // prilozi"]),
      O('sentence_ordering', 'Ordnen Sie die Teile eines Widerspruchs.', 'Betreff mit Aktenzeichen || Hiermit lege ich Widerspruch ein. || Begründung || Bitte um erneute Prüfung || Gruß und Unterschrift || Anlagen', { unit: 'sentence' }),
    ],
  },
  10: {
    i: "Review: law in everyday life and the two passives. // Tekrar: günlük hayatta hukuk ve iki edilgen. // Ponavljanje: pravo u svakodnevici i dva pasiva.",
    g: ['de-g-passive-past', "Vorgangspassiv in the past: wurde + participle (Der Vertrag wurde gestern unterschrieben.), Perfekt: ist + participle + worden (Der Vertrag ist unterschrieben worden.). Compare Zustandspassiv: Der Vertrag war unterschrieben. // Geçmişte süreç edilgeni: wurde + ortaç; Perfekt: ist + ortaç + worden. // Pasiv radnje u prošlosti: wurde + particip; perfekt: ist + particip + worden.",
      [['Der Antrag wurde im Mai gestellt und war im Juni genehmigt.', "The application was submitted in May and was approved by June. // Başvuru mayısta yapıldı ve haziranda onaylanmıştı. // Zahtjev je podnesen u maju i u junu je bio odobren."]]],
    r: 'klage verklagen urteil-gericht beweis schadensersatz einhalten rechtskraeftig eigenbedarf kaltmiete untersagt gestattet genehmigen uebergabe protokoll sachverhalt vergleich-gericht aussergerichtlich einbehalten abnutzung widerruf widerrufen mangelhaft amtsgericht instanz berufung-gericht grundrecht aktenzeichen',
    x: [
      C('tense_selection', 'Gestern ___ der Vertrag unterschrieben. (Vorgang)', ['wurde', 'war', 'ist'], 0),
      C('tense_selection', 'Als ich ankam, ___ der Vertrag schon unterschrieben. (Zustand)', ['war', 'wurde', 'wird'], 0),
      Z('multiple_blanks', 'Die Wohnung ___ gestern übergeben ___. Jetzt ___ sie leer.', [['ist', ['ist', 'wird', 'hat']], ['worden', ['worden', 'geworden', 'gewesen']], ['ist', ['ist', 'wird', 'war']]]),
      M('definition_matching', [['einbehalten', 'nicht zurückgeben'], ['außergerichtlich', 'ohne Gericht'], ['die Instanz', 'Ebene im Gerichtssystem'], ['das Aktenzeichen', 'Nummer eines Vorgangs bei einer Behörde']]),
      C('scenario_decision', 'Sie bekommen einen Bescheid, mit dem Sie nicht einverstanden sind. Was sollten Sie zuerst prüfen?', ['die Frist in der Rechtsbehelfsbelehrung', 'die Farbe des Briefpapiers', 'ob der Bescheid lang ist'], 0),
      I('translate_sentence', 'Übersetzen Sie (Zustandspassiv): The contract is signed.', ['Der Vertrag ist unterschrieben.']),
    ],
  },
};
