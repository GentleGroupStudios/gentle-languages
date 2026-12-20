const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Implicit language: hint, undertone, allusion. // Örtük dil: ima, alt ton, gönderme. // Implicitan jezik: nagovještaj, podton, aluzija.",
    v: [
      n('Unterton', 'm', 'die Untertöne', "undertone // alt ton, ima // podton"),
      n('Anspielung', 'f', 'die Anspielungen', "allusion // gönderme, ima // aluzija"),
      n('Zwischenton', 'm', 'die Zwischentöne', "nuance, shade of meaning // nüans // nijansa|međuton"),
      w('zwischen den Zeilen lesen', 'phrase', "to read between the lines // satır aralarını okumak // čitati između redova"),
      w('durch die Blume sagen', 'phrase', "to say something indirectly // dolaylı söylemek // reći okolišajući|reći uvijeno"),
      w('unverblümt', 'adjective', "blunt, frank // açık sözlü, dobra dobra // otvoreno|bez uvijanja"),
      vb('andeuten', 'deutet an|deutete an|hat angedeutet', "to hint, imply // ima etmek // nagovijestiti"),
    ],
    r: 'andeutung indirekt direktheit taktvoll',
    s: [
      s('Sie hat nur angedeutet, dass sie mit der Entscheidung nicht einverstanden ist.', "She only hinted that she doesn't agree with the decision. // Karara katılmadığını sadece ima etti. // Samo je nagovijestila da se ne slaže s odlukom.", 'angedeutet'),
      s('In seiner Antwort lag ein leicht gereizter Unterton.', "There was a slightly irritated undertone in his answer. // Cevabında hafif sinirli bir ton vardı. // U njegovom odgovoru bio je blago razdražen podton.", 'Unterton'),
    ],
    x: [
      K('word_categorization', [['direkt', ['unverblümt', 'klipp und klar', 'ohne Umschweife']], ['indirekt', ['durch die Blume', 'andeuten', 'eine Anspielung machen']]]),
      C('scenario_decision', 'Ihre Kollegin sagt: „Interessante Krawatte.“ Ihr Ton ist zögernd. Was meint sie vermutlich?', ['Die Krawatte gefällt ihr eher nicht.', 'Sie findet die Krawatte großartig.', 'Sie will die Krawatte kaufen.'], 0),
      M('definition_matching', [['die Anspielung', 'indirekter Hinweis auf etwas'], ['der Unterton', 'Gefühl, das in der Stimme mitschwingt'], ['unverblümt', 'sehr direkt, ohne Rücksicht'], ['zwischen den Zeilen lesen', 'das Nichtgesagte verstehen']]),
    ],
  },
  2: {
    i: "Particles in questions and warnings: etwa, denn, bloß. // Soru ve uyarılarda edatlar. // Čestice u pitanjima i upozorenjima.",
    g: ['de-g-modal-particles-advanced', "denn = friendly interest; etwa = unwelcome suspicion (yes/no questions); bloß = worry (w-questions) or warning (imperative). // denn = ilgi; etwa = istenmeyen şüphe; bloß = endişe ya da uyarı. // denn = zanimanje; etwa = neželjena sumnja; bloß = briga ili upozorenje.",
      [['Hast du etwa schon gegessen? Ich habe extra gekocht!', "You haven't already eaten, have you? I cooked specially! // Yoksa yemek mi yedin? Özellikle yemek yaptım! // Da nisi već jeo? Posebno sam kuhala!"]]],
    v: [w('etwa', 'particle', "(in questions) surely not …? // (soruda) yoksa …? // (u pitanju) da nije …?", { id: 'etwa-partikel' }), w('bloß', 'particle', "(warning) don't you dare; (question) on earth // (uyarı) sakın; (soru) acaba // (upozorenje) nemoj slučajno; (pitanje) li samo", { id: 'bloss-partikel' })],
    x: [
      Z('multiple_blanks', 'Was ist ___ los? Du siehst so blass aus. Bist du ___ krank?', [['denn', ['denn', 'etwa', 'ruhig']], ['etwa', ['etwa', 'denn', 'ruhig']]]),
      C('correct_sentence_selection', 'Welcher Satz drückt Ratlosigkeit aus?', ['Wo habe ich bloß meine Brille hingelegt?', 'Leg bloß die Brille hin!', 'Hast du etwa meine Brille?'], 0),
      I('sentence_transformation', 'Machen Sie daraus eine Warnung mit „bloß“: Vergiss den Termin nicht!', ['Vergiss bloß den Termin nicht!']),
      C('tense_selection', 'Welche Partikel passt? Du hast ___ nicht das ganze Geld ausgegeben?!', ['doch wohl', 'ruhig', 'mal'], 0),
    ],
  },
  3: {
    i: "Listening: what they really mean – attitudes in natural dialogue. // Dinleme: gerçekte ne demek istedikleri. // Slušanje: šta zapravo misle.",
    v: [w('gereizt', 'adjective', "irritated // sinirli // razdražen"), w('beschwichtigen', 'verb', "to appease, calm down // yatıştırmak // smiriti|umiriti")],
    r: 'unterton etwa-partikel bloss-partikel',
    d: dl("Was sie eigentlich meinen // Gerçekte ne demek istedikleri // Šta zapravo misle", "Flatmates Jonas and Aylin before a dinner party; listen for the attitudes behind the particles. // Ev arkadaşları Jonas ve Aylin bir yemek davetinden önce; edatların arkasındaki tutumlara dikkat edin. // Cimeri Jonas i Aylin prije večere; slušajte stavove iza čestica.", [
      ['Aylin', 'Jonas, die Gäste kommen in einer halben Stunde. Hast du etwa noch nicht eingekauft?', "Jonas, the guests are coming in half an hour. You haven't gone shopping yet, have you? // Jonas, misafirler yarım saate gelecek. Yoksa daha alışveriş yapmadın mı? // Jonas, gosti dolaze za pola sata. Da nisi još uvijek kupio namirnice?"],
      ['Jonas', 'Doch, doch, ist ja alles da. Reg dich nicht auf, das wird schon.', "Yes, yes, it's all there. Don't get worked up, it'll be fine. // Yaptım, yaptım, her şey hazır. Sinirlenme, olur o. // Jesam, jesam, sve je tu. Ne nerviraj se, biće to dobro."],
      ['Aylin', 'Und wo ist bloß der Wein? Ich finde ihn nirgends.', "And where on earth is the wine? I can't find it anywhere. // Peki şarap nerede acaba? Hiçbir yerde bulamıyorum. // A gdje je samo vino? Nigdje ga ne mogu naći."],
      ['Jonas', 'Der Wein … Den wollte ich eigentlich noch holen. Ich geh schnell!', "The wine … I actually meant to get that. I'll go quickly! // Şarap … Aslında onu da alacaktım. Hemen gidiyorum! // Vino … Zapravo sam ga još trebao kupiti. Idem brzo!"],
      ['Aylin', 'Das ist ja wohl nicht dein Ernst! … Na gut, geh ruhig, ich mach hier weiter. Aber komm bloß nicht wieder mit dem billigsten!', "You can't be serious! … All right, go ahead, I'll carry on here. But don't you dare come back with the cheapest one! // Ciddi olamazsın! … Peki, git hadi, ben burada devam ederim. Ama sakın en ucuzunu getirme! // Ma nisi valjda ozbiljan! … Dobro, slobodno idi, ja ću nastaviti ovdje. Ali nemoj slučajno opet donijeti najjeftinije!"],
      ['Jonas', 'Würde ich doch nie tun.', "I'd never do that. // Asla yapmam öyle bir şey. // Nikad to ne bih uradio."],
      ['Aylin', 'Mhm. Schon klar.', "Mhm. Sure. // Hı hı. Tabii tabii. // Mhm. Jasno, jasno."],
    ]),
    x: [
      C('speaker_intention', 'Was drückt Aylin mit „Hast du etwa noch nicht eingekauft?“ aus?', ['Sie befürchtet, dass er nicht eingekauft hat, und ist verärgert.', 'Sie ist neugierig, was er gekauft hat.', 'Sie freut sich.'], 0),
      C('speaker_intention', 'Wie ist Aylins „Schon klar.“ am Ende gemeint?', ['ironisch – sie glaubt ihm nicht ganz', 'als echte Zustimmung', 'als Frage'], 0),
      C('dialogue_comprehension', 'Was hat Jonas vergessen?', ['den Wein', 'die Gäste', 'das Kochen'], 0),
      M('listen_match', [['das wird schon', 'Beruhigung'], ['wo ist bloß …', 'Ratlosigkeit'], ['geh ruhig', 'Erlaubnis'], ['komm bloß nicht …', 'Warnung']], { audio: 'Reg dich nicht auf, das wird schon. Und wo ist bloß der Wein? Na gut, geh ruhig. Aber komm bloß nicht wieder mit dem billigsten!' }),
    ],
  },
  4: {
    i: "Particle combinations: Komm doch mal her! Das ist ja wohl die Höhe! // Edat birleşimleri. // Kombinacije čestica.",
    g: ['de-g-modal-particles-advanced', "Order: ja – denn – doch – wohl – mal – schon – ruhig: doch mal, ja wohl, denn eigentlich, doch ruhig. // Sıra: ja – denn – doch – wohl – mal. // Redoslijed: ja – denn – doch – wohl – mal.",
      [['Das kannst du doch ruhig mal sagen, wenn dich etwas stört.', "You can go ahead and say it if something bothers you. // Seni bir şey rahatsız ediyorsa çekinmeden söyleyebilirsin. // Slobodno možeš reći ako ti nešto smeta."]]],
    v: [w('Das ist ja wohl die Höhe!', 'phrase', "That's the last straw! // Bu kadarı da fazla! // To je vrhunac!", { id: 'das-ist-ja-wohl-die-hoehe' }), w('ohne Umschweife', 'phrase', "without beating about the bush // lafı dolandırmadan // bez okolišanja")],
    x: [
      O('word_ordering', 'Bilden Sie den Satz.', 'Ruf || sie || doch || mal || an!'),
      O('word_ordering', 'Bilden Sie den Satz.', 'Das || ist || ja || wohl || nicht || dein Ernst!'),
      I('grammar_correction', 'Korrigieren Sie die Reihenfolge: Erzähl mal doch, wie es war!', ['Erzähl doch mal, wie es war!']),
      C('correct_sentence_selection', 'Welcher Satz ist natürlich?', ['Was machst du denn eigentlich beruflich?', 'Was machst du eigentlich denn beruflich?', 'Was machst du denn ruhig beruflich?'], 0),
    ],
  },
  5: {
    i: "Reading: the job reference – reading between the lines (fictional). // Okuma: iş referans mektubu – satır aralarını okumak. // Čitanje: radna preporuka – čitanje između redova.",
    v: [n('Arbeitszeugnis', 'n', 'die Arbeitszeugnisse', "job reference // iş bonservisi, referans // radna preporuka|potvrda o radu"), w('wohlwollend', 'adjective', "benevolent, favourable // iyi niyetli, olumlu // blagonaklon"), w('stets', 'adverb', "always (formal) // daima // uvijek (formalno)", { id: 'stets' })],
    r: 'zwischen-den-zeilen-lesen floskel',
    rd: rd('Das Arbeitszeugnis', 'professional', `
Fiktives Beispiel – zwei Auszüge aus Arbeitszeugnissen für ausgedachte Personen

Zeugnis A (Frau Lea Brandt, Sachbearbeiterin)
Frau Brandt verfügt über ein umfassendes und fundiertes Fachwissen, das sie stets sicher und zielgerichtet in der Praxis einsetzte. Sie erledigte die ihr übertragenen Aufgaben stets zu unserer vollsten Zufriedenheit. Ihr Verhalten gegenüber Vorgesetzten, Kolleginnen und Kollegen sowie Kunden war stets vorbildlich. Frau Brandt verlässt unser Unternehmen auf eigenen Wunsch. Wir bedauern ihr Ausscheiden sehr, danken ihr für die hervorragende Zusammenarbeit und wünschen ihr für ihre berufliche und private Zukunft alles Gute und weiterhin viel Erfolg.

Zeugnis B (Herr Tom Keller, Sachbearbeiter)
Herr Keller verfügte über das erforderliche Fachwissen. Er war stets bemüht, die ihm übertragenen Aufgaben zu unserer Zufriedenheit zu erledigen. Sein Verhalten gegenüber Kunden war einwandfrei. Durch seine Geselligkeit trug er zur Verbesserung des Betriebsklimas bei. Das Arbeitsverhältnis endet am 31. März. Wir wünschen Herrn Keller für die Zukunft alles Gute.

Auf den ersten Blick klingen beide Zeugnisse freundlich. Wer die Konventionen kennt, liest jedoch sehr Unterschiedliches heraus. Bei Zeugnis A stimmen alle Signale: „stets zu unserer vollsten Zufriedenheit“, „stets vorbildlich“, Bedauern, Dank und Zukunftswünsche. Bei Zeugnis B fehlen dagegen wesentliche Elemente: Das Verhalten gegenüber Vorgesetzten wird nicht erwähnt, Dank und Bedauern fehlen, und „stets bemüht“ gilt allgemein als deutlich negativ – man hat es versucht, aber nicht geschafft. Auch der Hinweis auf die „Geselligkeit“ wird oft eher kritisch gelesen.`,
      [['fundiert', "well-founded // sağlam temelli // utemeljen"], ['das Ausscheiden', "departure (from a company) // ayrılma // odlazak (iz firme)"], ['einwandfrei', "impeccable // kusursuz // besprijekoran"], ['die Geselligkeit', "sociability // sosyallik // druželjubivost"]],
      [
        q('main_idea', 'Was zeigt der Vergleich der beiden Zeugnisse?', ['Freundlich klingende Formulierungen können sehr unterschiedliche Bewertungen ausdrücken.', 'Beide Mitarbeitenden waren gleich gut.', 'Arbeitszeugnisse sind immer negativ.'], 0),
        q('specific_information', 'Welche Formulierung gilt als sehr gute Bewertung?', ['stets zu unserer vollsten Zufriedenheit', 'stets bemüht', 'das erforderliche Fachwissen'], 0),
        q('mc_comprehension', 'Was fehlt in Zeugnis B?', ['das Verhalten gegenüber Vorgesetzten sowie Dank und Bedauern', 'das Datum', 'der Name des Mitarbeiters'], 0),
        TF('Laut Text ist „stets bemüht“ eine positive Bewertung.', false),
      ]),
    x: [
      K('word_categorization', [['positives Signal', ['stets zu unserer vollsten Zufriedenheit', 'Wir bedauern sein Ausscheiden.', 'stets vorbildlich']], ['negatives Signal', ['stets bemüht', 'Verhalten gegenüber Vorgesetzten wird nicht erwähnt', 'kein Dank']]]),
    ],
  },
  6: {
    i: "Understatement and litotes: nicht ganz unproblematisch. // Hafife alma ve litotes. // Ublažavanje i litota.",
    v: [
      n('Untertreibung', 'f', 'die Untertreibungen', "understatement // hafife alma // potcjenjivanje|ublažavanje"),
      w('nicht ganz unproblematisch', 'phrase', "not entirely unproblematic (= problematic) // pek de sorunsuz değil // ne baš bez problema"),
      w('nicht unbedingt', 'phrase', "not necessarily // illa ki değil // ne nužno"),
      w('ausbaufähig', 'adjective', "with room for improvement (euphemism) // geliştirilmeye açık // ima prostora za poboljšanje"),
      w('suboptimal', 'adjective', "less than ideal (euphemism) // ideal olmayan // ne baš optimalan"),
      w('nicht übel', 'phrase', "not bad (= quite good) // fena değil // nije loše"),
    ],
    r: 'beschoenigen',
    s: [
      s('Die Präsentation war, sagen wir, noch ausbaufähig.', "The presentation was, let's say, still open to improvement. // Sunum, diyelim ki, hâlâ geliştirilmeye açıktı. // Prezentacija je, recimo, imala još prostora za poboljšanje.", 'ausbaufähig'),
      s('Dass der Server mitten in der Präsentation abstürzte, war etwas suboptimal.', "The server crashing in the middle of the presentation was a bit less than ideal. // Sunumun ortasında sunucunun çökmesi pek iyi olmadı. // To što je server pao usred prezentacije nije bilo baš optimalno.", 'suboptimal'),
    ],
    x: [
      M('definition_matching', [['nicht ganz unproblematisch', 'ziemlich problematisch'], ['nicht übel', 'ziemlich gut'], ['ausbaufähig', 'noch schwach'], ['nicht unbedingt meine Lieblingsaufgabe', 'eine Aufgabe, die ich nicht mag']]),
      C('scenario_decision', 'Ihr Chef sagt über Ihren Bericht: „Das ist nicht ganz unproblematisch.“ Was sollten Sie tun?', ['nachfragen, welche Punkte problematisch sind, und überarbeiten', 'sich freuen – er ist zufrieden', 'nichts tun'], 0),
      I('sentence_transformation', 'Mit Litotes (doppelter Verneinung) abschwächen: Das Projekt ist riskant.', ['Das Projekt ist nicht ganz ungefährlich.', 'Das Projekt ist nicht ganz risikolos.', 'Das Projekt ist nicht ganz unriskant.']),
    ],
  },
  7: {
    i: "Dialogue: Eigentlich gern, aber … – refusing politely. // Diyalog: Aslında isterim ama … – kibarca reddetmek. // Dijalog: Zapravo rado, ali … – pristojno odbiti.",
    g: ['de-g-modal-particles-advanced', "eigentlich softens a refusal; schon concedes; doch / ruhig reassure: Das ist eigentlich eine schöne Idee, aber … // eigentlich reddi yumuşatır. // eigentlich ublažava odbijanje.",
      [['Ich würde eigentlich gern helfen, aber diese Woche schaffe ich es wirklich nicht.', "I'd actually like to help, but I really can't manage it this week. // Aslında yardım etmek isterdim ama bu hafta gerçekten yetişemiyorum. // Zapravo bih rado pomogao, ali ove sedmice stvarno ne stižem."]]],
    v: [vb('abwimmeln', 'wimmelt ab|wimmelte ab|hat abgewimmelt', "to fob off, get rid of // başından savmak // otkačiti|riješiti se"), n('Ausrede', 'f', 'die Ausreden', "excuse // bahane // izgovor")],
    r: 'absage taktvoll hoeflichkeit',
    d: dl("Eigentlich gern, aber … // Aslında isterim ama … // Zapravo rado, ali …", "Colleague Frank asks Mira to take over organising the office summer party. // Meslektaşı Frank, Mira'dan ofis yaz partisinin organizasyonunu üstlenmesini istiyor. // Kolega Frank traži od Mire da preuzme organizaciju ljetne zabave u uredu.", [
      ['Frank', 'Mira, du hast doch so ein Händchen für sowas. Willst du nicht dieses Jahr das Sommerfest organisieren?', "Mira, you've got such a knack for this sort of thing. Don't you want to organise the summer party this year? // Mira, senin böyle işlere yatkınlığın var. Bu yıl yaz partisini organize etmek istemez misin? // Mira, ti imaš dara za to. Zar ne bi ove godine organizovala ljetnu zabavu?"],
      ['Mira', 'Oh, das ist lieb, dass du an mich denkst. Eigentlich mache ich so etwas ja gern – aber gerade habe ich mit dem Jahresabschluss wirklich alle Hände voll zu tun.', "Oh, that's kind of you to think of me. I actually do like doing that sort of thing – but right now I've really got my hands full with the year-end accounts. // Ah, beni düşünmen çok hoş. Aslında böyle şeyleri severim – ama şu an yıl sonu kapanışıyla gerçekten çok meşgulüm. // Oh, lijepo što misliš na mene. Zapravo to rado radim – ali trenutno imam pune ruke posla sa završnim računom."],
      ['Frank', 'Ach komm, das ist doch nicht so viel Arbeit. Ein paar Mails, ein Caterer …', "Oh come on, it's not that much work. A few emails, a caterer … // Hadi ama, o kadar da iş değil. Birkaç e-posta, bir catering … // Ma daj, nije to toliko posla. Nekoliko mejlova, ketering …"],
      ['Mira', 'Das glaube ich dir schon. Trotzdem möchte ich nichts zusagen, was ich dann nicht ordentlich machen kann. Frag doch mal Selin – die hat letztes Jahr gesagt, dass sie Lust hätte.', "I do believe you. Still, I don't want to agree to something I then can't do properly. Why don't you ask Selin – she said last year she'd like to. // Sana inanıyorum. Yine de düzgün yapamayacağım bir şeye söz vermek istemem. Selin'e sorsana – geçen yıl istekli olduğunu söylemişti. // Vjerujem ti. Ipak ne želim obećati nešto što onda neću moći dobro uraditi. Pitaj Selin – prošle godine je rekla da bi voljela."],
      ['Frank', 'Hm, gute Idee. Und wenn sie Hilfe braucht?', "Hm, good idea. And if she needs help? // Hm, iyi fikir. Peki yardıma ihtiyacı olursa? // Hm, dobra ideja. A ako joj zatreba pomoć?"],
      ['Mira', 'Dann kann sie mich ruhig ansprechen – für ein, zwei Aufgaben finde ich bestimmt Zeit.', "Then she's welcome to ask me – I'll surely find time for one or two tasks. // O zaman bana rahatça sorabilir – bir iki iş için mutlaka zaman bulurum. // Onda slobodno može da me pita – za jedan-dva zadatka sigurno ću naći vremena."],
    ]),
    x: [
      C('dialogue_comprehension', 'Wie lehnt Mira ab?', ['Sie dankt, nennt einen Grund, schlägt jemand anderen vor und bietet begrenzte Hilfe an.', 'Sie sagt einfach Nein.', 'Sie sagt zu und meldet sich dann krank.'], 0),
      C('speaker_intention', 'Welche Funktion hat „Das glaube ich dir schon“?', ['Sie gibt Frank teilweise recht, bevor sie widerspricht.', 'Sie stimmt vollständig zu.', 'Sie zweifelt an Frank.'], 0),
      R('roleplay', "A neighbour asks you to look after their dog for two weeks. Refuse politely with particles, give a reason and offer an alternative. // Komşunuz iki hafta köpeğine bakmanızı istiyor. Kibarca reddedin. // Komšija vas moli da dvije sedmice čuvate psa. Pristojno odbijte.", [
        ['Nachbarin', 'Sie mögen doch Hunde, oder? Könnten Sie vielleicht Bello nehmen, während wir im Urlaub sind? Nur zwei Wochen.', "You like dogs, don't you? Could you maybe take Bello while we're on holiday? Only two weeks. // Köpekleri seviyorsunuz, değil mi? Tatildeyken Bello'ya bakabilir misiniz? Sadece iki hafta. // Vi volite pse, zar ne? Biste li mogli uzeti Bella dok smo na odmoru? Samo dvije sedmice."],
        LT(['Ich mag Hunde eigentlich sehr – aber zwei Wochen schaffe ich mit meinen Arbeitszeiten leider nicht. Fragen Sie doch mal bei der Hundepension am Park; am Wochenende kann ich ihn aber gern mal ausführen.', 'Nein.', 'Ich hasse Hunde.'], 0),
        ['Nachbarin', 'Ach so, schade. Aber das mit dem Wochenende wäre schon eine Hilfe!', "Oh, what a pity. But the weekend thing would be a help! // Ah, yazık. Ama hafta sonu meselesi yine de yardım olur! // Ah, šteta. Ali to za vikend bi već bila pomoć!"],
        LT(['Gern, sagen Sie mir einfach Bescheid, wann es passt.', 'Mal sehen, vielleicht.', 'Hab ich doch nicht gesagt.'], 0),
      ]),
    ],
  },
  8: {
    i: "Culture: coded language in German job references. // Kültür: Alman iş referanslarında şifreli dil. // Kultura: šifrirani jezik u njemačkim radnim preporukama.",
    c: "In Austria and Switzerland employees also have a right to a reference (Dienstzeugnis / Arbeitszeugnis); conventions are similar but not identical. // Avusturya ve İsviçre'de de çalışanların referans hakkı var. // I u Austriji i Švicarskoj zaposleni imaju pravo na preporuku.",
    v: [n('Zeugnissprache', 'f', '(kein Plural)', "coded language of job references // referans mektubu dili // jezik radnih preporuka"), n('Notenskala', 'f', 'die Notenskalen', "grading scale // not ölçeği // skala ocjena"), w('qualifiziert', 'adjective', "detailed, qualified (reference) // nitelikli, ayrıntılı // kvalifikovan|detaljan", { id: 'qualifiziertes-zeugnis' })],
    r: 'arbeitszeugnis wohlwollend stets',
    rd: rd('Zeugnissprache', 'culture', `
Wer in Deutschland ein Arbeitsverhältnis beendet, hat einen gesetzlichen Anspruch auf ein schriftliches Arbeitszeugnis. Auf Wunsch muss es nicht nur Art und Dauer der Tätigkeit nennen („einfaches Zeugnis“), sondern auch Leistung und Verhalten bewerten („qualifiziertes Zeugnis“).

Dabei stehen Arbeitgeber vor einem Dilemma. Nach der Rechtsprechung muss ein Zeugnis einerseits wahr sein, andererseits wohlwollend formuliert, um das berufliche Fortkommen nicht unnötig zu erschweren. Zudem darf es laut Gesetz keine versteckten Botschaften enthalten, die etwas anderes aussagen als der Wortlaut. Aus diesem Spannungsfeld hat sich über Jahrzehnte eine eigene „Zeugnissprache“ entwickelt, in der auch scheinbar positive Sätze eine abgestufte Bewertung ausdrücken.

Am bekanntesten ist die Zufriedenheitsformel, die oft wie eine Schulnote gelesen wird: „stets zu unserer vollsten Zufriedenheit“ entspricht verbreitet einer Eins, „stets zu unserer vollen Zufriedenheit“ einer Zwei, „zu unserer vollen Zufriedenheit“ einer Drei. Auch was fehlt, ist aussagekräftig: Ein Schlusssatz ohne Dank und Bedauern wird häufig als Signal der Unzufriedenheit verstanden.

Kritikerinnen und Kritiker halten das System für überholt. Weil fast alle Zeugnisse gute oder sehr gute Noten enthielten, sei ihr Informationswert gering; Personalabteilungen griffen deshalb eher zum Telefon oder achteten auf Lücken und Formulierungen. Gleichzeitig ist das Zeugnis für viele Beschäftigte ein wichtiges Dokument – und nicht selten Gegenstand von Streit vor dem Arbeitsgericht.

Für Bewerberinnen und Bewerber aus dem Ausland gilt: Ein deutsches Zeugnis sollte man nicht wörtlich lesen. Im Zweifel lohnt es sich, eine Beratungsstelle oder einen Betriebsrat zu fragen, bevor man es akzeptiert.`,
      [['der Anspruch', "entitlement, right // hak, talep // pravo|zahtjev"], ['das Fortkommen', "advancement // ilerleme // napredovanje"], ['abgestuft', "graded // kademeli // stepenovan"], ['überholt', "outdated // modası geçmiş // zastario"]],
      [
        q('main_idea', 'Warum gibt es eine besondere „Zeugnissprache“?', ['Weil Zeugnisse zugleich wahr und wohlwollend sein müssen.', 'Weil Arbeitgeber gern Rätsel schreiben.', 'Weil Zeugnisse geheim sind.'], 0),
        q('specific_information', 'Welche Formulierung entspricht verbreitet einer „Zwei“?', ['stets zu unserer vollen Zufriedenheit', 'stets zu unserer vollsten Zufriedenheit', 'zu unserer vollen Zufriedenheit'], 0),
        q('mc_comprehension', 'Was kritisieren Gegner des Systems?', ['Fast alle Zeugnisse sind gut, daher ist ihr Informationswert gering.', 'Zeugnisse sind zu ehrlich.', 'Zeugnisse sind zu kurz.'], 0),
        TF('Ein Zeugnis darf laut Gesetz versteckte negative Botschaften enthalten.', false),
      ]),
    x: [
      P('answer_spoken_question', { q: 'Gibt es in Ihrem Land Arbeitszeugnisse oder Empfehlungsschreiben? Wie direkt oder indirekt sind sie formuliert? Was halten Sie vom deutschen System?', model: 'In Bosnien und Herzegowina sind ausführliche Arbeitszeugnisse wie in Deutschland meines Wissens nicht üblich; oft bekommt man nur eine Bestätigung über die Dauer der Beschäftigung, und Empfehlungen laufen eher persönlich. Das deutsche System finde ich zwiespältig. Einerseits ist es fair, dass man einen Anspruch auf ein Zeugnis hat. Andererseits ist die Sprache für Ausländer eine Falle: Wer „stets bemüht“ für ein Lob hält, merkt gar nicht, dass er schlecht bewertet wurde.' }),
    ],
  },
  9: {
    i: "Speaking: sounding natural with particles. // Konuşma: edatlarla doğal konuşmak. // Govor: zvučati prirodno uz čestice.",
    g: ['de-g-modal-particles-advanced', "Without particles, spoken German can sound abrupt: Komm her! vs. Komm doch mal her! // Edatsız konuşma sert duyulabilir. // Bez čestica govor može zvučati grubo.",
      [['Setz dich doch! Willst du was trinken? Nimm dir ruhig, was du magst.', "Do sit down! Want something to drink? Help yourself to whatever you like. // Otursana! Bir şey içer misin? Ne istersen al, çekinme. // Sjedi! Hoćeš nešto popiti? Slobodno uzmi šta voliš."]]],
    v: [w('mal eben', 'phrase', "just quickly (colloquial) // hemen bir (gündelik) // samo na brzinu (kolokv.)", { id: 'mal-eben' })],
    r: 'etwa-partikel bloss-partikel das-ist-ja-wohl-die-hoehe',
    x: [
      I('sentence_transformation', 'Freundlicher mit „doch mal“: Hilf mir!', ['Hilf mir doch mal!']),
      I('sentence_transformation', 'Erlaubnis mit „ruhig“: Du kannst das Fenster aufmachen.', ['Du kannst ruhig das Fenster aufmachen.', 'Mach ruhig das Fenster auf.']),
      R('interactive_conversation', "A friend visits you for the first time. Welcome them naturally using particles (doch, mal, ruhig, denn, eigentlich). // Bir arkadaşınız sizi ilk kez ziyaret ediyor. Edatlarla doğal karşılayın. // Prijatelj vas prvi put posjećuje. Dočekajte ga prirodno uz čestice.", [
        ['Freundin', 'Hallo! Wow, schöne Wohnung! Soll ich die Schuhe ausziehen?', "Hi! Wow, nice flat! Should I take my shoes off? // Merhaba! Vay, güzel ev! Ayakkabılarımı çıkarayım mı? // Zdravo! Vau, lijep stan! Da izujem cipele?"],
        LT(['Musst du nicht, behalt sie ruhig an. Komm doch rein!', 'Ja. Rein.', 'Schuhe aus, sofort.'], 0),
        ['Freundin', 'Danke! Seit wann wohnst du denn hier?', "Thanks! How long have you lived here? // Teşekkürler! Ne zamandır burada oturuyorsun? // Hvala! Od kad ti živiš ovdje?"],
        LT(['Seit März eigentlich. Setz dich doch – willst du was trinken?', 'Seit März.', 'Warum fragst du?'], 0),
      ]),
      P('repeat_sentence', { text: 'Komm doch mal her und setz dich ruhig zu uns!' }, { audio: 'Komm doch mal her und setz dich ruhig zu uns!' }),
    ],
  },
  10: {
    i: "Review: shades of meaning. // Tekrar: anlam nüansları. // Ponavljanje: nijanse značenja.",
    g: ['de-g-modal-particles', "Basic particles: doch (contradiction, encouragement), ja (shared knowledge), mal (softening), halt/eben (resignation). // Temel edatlar. // Osnovne čestice.",
      [['Das ist halt so – da kann man nichts machen.', "That's just the way it is – nothing to be done. // Bu böyle işte – yapacak bir şey yok. // Tako je kako je – ništa se ne može."]]],
    r: 'unterton anspielung zwischenton zwischen-den-zeilen-lesen durch-die-blume-sagen unverbluemt andeuten etwa-partikel bloss-partikel ohne-umschweife arbeitszeugnis wohlwollend untertreibung ausbaufaehig suboptimal abwimmeln ausrede',
    x: [
      Z('multiple_blanks', 'Das ist ___ wohl nicht dein Ernst! – Reg dich nicht auf, das wird ___.', [['ja', ['ja', 'denn', 'mal']], ['schon', ['schon', 'etwa', 'bloß']]]),
      M('word_matching', [['etwa (in Fragen)', 'unerwünschter Verdacht'], ['denn (in Fragen)', 'freundliches Interesse'], ['ruhig (Imperativ)', 'Erlaubnis'], ['halt', 'Resignation']]),
      C('scenario_decision', 'In einem Zeugnis steht: „Er war stets bemüht.“ Wie bewerten Sie das?', ['als deutlich negativ', 'als sehr gut', 'als neutral'], 0),
      I('sentence_transformation', 'Unverblümt formulieren: Die Ergebnisse sind noch ausbaufähig.', ['Die Ergebnisse sind schlecht.', 'Die Ergebnisse sind schwach.', 'Die Ergebnisse sind nicht gut.']),
    ],
  },
};
