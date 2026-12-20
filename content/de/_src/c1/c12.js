const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

const POEM = `Novemberbahnhof

Der Zug ist fort, der Bahnsteig leer,
das Licht fällt gelb auf nassen Stein.
Ich trage deinen Koffer schwer
und gehe doch allein.

Es bedarf nicht vieler Worte,
ein Winken nur, ein halber Blick –
so schließen sich die Pforten
und keine führt zurück.

Doch eines Tages, guten Mutes,
steh ich am selben Gleis und lach,
gedenke alles Schweren, Gutes
kommt leise hinterher. Ganz nach

und nach.`;

module.exports = {
  1: {
    i: "Stanza, verse, rhyme, metre: the vocabulary for describing the form of a poem. // Kıta, dize, uyak, ölçü: bir şiirin biçimini anlatmak için sözcükler. // Strofa, stih, rima, metar: vokabular za opisivanje forme pjesme.",
    v: [
      n('Lyrik', 'f', '(kein Plural)', "poetry (as a genre) // şiir (tür olarak) // lirika|poezija"),
      n('Gedicht', 'n', 'die Gedichte', "poem // şiir // pjesma", { id: 'gedicht-lyrik' }),
      n('Strophe', 'f', 'die Strophen', "stanza // kıta // strofa"),
      n('Vers', 'm', 'die Verse', "line of verse // dize // stih"),
      n('Reim', 'm', 'die Reime', "rhyme // uyak, kafiye // rima"),
      n('Metrum', 'n', 'die Metren', "metre // ölçü, vezin // metar"),
      n('Kreuzreim', 'm', 'die Kreuzreime', "alternate rhyme (abab) // çapraz uyak // ukrštena rima"),
      n('Paarreim', 'm', 'die Paarreime', "rhyming couplet (aabb) // düz uyak // parna rima"),
      n('Enjambement', 'n', 'die Enjambements', "enjambment // dize aşırımı // opkoračenje"),
      n('lyrisches Ich', 'n', '(kein Plural)', "lyrical I, the poem's speaker // şiirsel ben // lirski subjekat", { id: 'lyrisches-ich' }),
    ],
    r: 'metapher betonung',
    s: [
      s('Das Gedicht besteht aus drei Strophen mit je vier Versen.', "The poem consists of three stanzas with four lines each. // Şiir dörder dizelik üç kıtadan oluşuyor. // Pjesma se sastoji od tri strofe sa po četiri stiha.", 'Strophen'),
      s('Durch das Enjambement läuft der Satz über das Versende hinaus.', "Through the enjambment the sentence runs on past the end of the line. // Dize aşırımı sayesinde cümle dize sonunu aşıyor. // Zbog opkoračenja rečenica prelazi preko kraja stiha.", 'Enjambement'),
    ],
    x: [
      M('definition_matching', [['die Strophe', 'Gruppe von Versen in einem Gedicht'], ['der Kreuzreim', 'Reimschema abab'], ['der Paarreim', 'Reimschema aabb'], ['das lyrische Ich', 'die Stimme, die im Gedicht spricht'], ['das Metrum', 'regelmäßige Folge betonter und unbetonter Silben']]),
      C('vocabulary_in_context', 'Man darf das ___ nicht mit dem Autor verwechseln.', ['lyrische Ich', 'Metrum', 'Enjambement'], 0),
      K('word_categorization', [['Form', ['Strophe', 'Vers', 'Metrum']], ['Klang', ['Reim', 'Betonung', 'Rhythmus']]]),
    ],
  },
  2: {
    i: "Reading: an original poem written for this course, and how to approach it. // Okuma: bu kurs için yazılmış özgün bir şiir ve ona nasıl yaklaşılacağı. // Čitanje: originalna pjesma napisana za ovaj kurs i kako joj pristupiti.",
    v: [n('Abschied', 'm', 'die Abschiede', "farewell // veda // rastanak|oproštaj", { id: 'abschied-lyrik' }), n('Rhythmus', 'm', 'die Rhythmen', "rhythm // ritim // ritam"), w('mehrdeutig', 'adjective', "ambiguous // çok anlamlı // višeznačan")],
    r: 'strophe kreuzreim enjambement lyrisches-ich',
    rd: rd('Novemberbahnhof (Gedicht, für diesen Kurs geschrieben)', 'culture', `
Das folgende Gedicht wurde eigens für diesen Kurs geschrieben.

${POEM}

Lesehinweis: Lesen Sie das Gedicht zweimal laut. Achten Sie beim ersten Mal auf den Klang, beim zweiten Mal auf die Bilder. Fragen Sie sich: Wer spricht? In welcher Situation? Was verändert sich von der ersten zur letzten Strophe?`,
      [['der Bahnsteig', "platform // peron // peron"], ['die Pforte', "gate (literary) // kapı (edebî) // kapija|vrata"], ['das Gleis', "track // ray, hat // kolosijek|perón"], ['nach und nach', "gradually // yavaş yavaş // malo-pomalo"]],
      [
        q('main_idea', 'Wovon handelt das Gedicht?', ['von einem Abschied am Bahnhof und der Hoffnung, dass der Schmerz vergeht', 'von einer Zugverspätung', 'von einer Reise in den Urlaub'], 0),
        q('specific_information', 'Welches Reimschema haben die ersten beiden Strophen?', ['Kreuzreim (abab)', 'Paarreim (aabb)', 'kein Reim'], 0),
        q('mc_comprehension', 'Wie verändert sich die Stimmung in der dritten Strophe?', ['Sie wird hoffnungsvoller: Das lyrische Ich stellt sich vor, eines Tages zu lachen.', 'Sie wird noch trauriger.', 'Sie bleibt gleich.'], 0),
        TF('Der letzte Vers „und nach.“ ist durch ein Enjambement vom vorherigen Vers getrennt.', true),
        q('contextual_vocabulary', 'Was bedeutet „Es bedarf nicht vieler Worte“?', ['Man braucht nicht viele Worte.', 'Es gibt keine Worte mehr.', 'Man soll nicht sprechen.'], 0),
      ]),
    x: [
      C('main_idea', 'Welche Wirkung hat die abgetrennte letzte Zeile „und nach.“?', ['Sie verlangsamt das Ende und spiegelt formal, dass die Heilung langsam kommt.', 'Sie ist ein Druckfehler.', 'Sie macht das Gedicht lustig.'], 0),
      P('read_aloud', { text: 'Der Zug ist fort, der Bahnsteig leer, das Licht fällt gelb auf nassen Stein.', model: 'Der Zug ist fort, der Bahnsteig leer, das Licht fällt gelb auf nassen Stein.' }),
    ],
  },
  3: {
    i: "Verbs with genitive objects: Wir gedenken der Opfer. // Genitif nesneli fiiller: Wir gedenken der Opfer. // Glagoli s genitivnim objektom: Wir gedenken der Opfer.",
    g: ['de-g-genitive-objects-archaic', "gedenken, bedürfen, sich annehmen, sich enthalten, sich entsinnen + genitive; legal verbs: jemanden einer Sache beschuldigen. // genitif alan fiiller ve hukuki kalıp. // glagoli s genitivom i pravni obrazac.",
      [['Der Bundestag gedenkt heute der Opfer des Nationalsozialismus.', "Today the Bundestag commemorates the victims of National Socialism. // Federal Meclis bugün Nasyonal Sosyalizmin kurbanlarını anıyor. // Bundestag danas odaje počast žrtvama nacionalsocijalizma."]]],
    v: [
      vb('gedenken', 'gedenkt|gedachte|hat gedacht', "to commemorate, remember (+ Gen.) // anmak // odati počast|sjećati se"),
      vb('bedürfen', 'bedarf|bedurfte|hat bedurft', "to require, need (+ Gen.) // gerektirmek // zahtijevati|trebati"),
      vb('sich annehmen', 'nimmt sich an|nahm sich an|hat sich angenommen', "to take care of (+ Gen.) // ilgilenmek, üstlenmek // pobrinuti se|preuzeti brigu"),
      vb('sich enthalten', 'enthält sich|enthielt sich|hat sich enthalten', "to abstain from (+ Gen.) // kaçınmak, çekimser kalmak // suzdržati se"),
      vb('bezichtigen', 'bezichtigt|bezichtigte|hat bezichtigt', "to accuse (jdn. + Gen.) // itham etmek // okriviti|optužiti"),
    ],
    x: [
      Z('multiple_blanks', 'Die Kommission nahm sich ___ Beschwerde an. Drei Abgeordnete enthielten sich ___ Stimme.', [['der', ['der', 'die', 'den']], ['der', ['der', 'die', 'dem']]]),
      I('grammar_correction', 'Korrigieren Sie: Das Projekt bedarf eine bessere Planung.', ['Das Projekt bedarf einer besseren Planung.']),
      C('case_selection', 'Man bezichtigte den Minister ___.', ['der Lüge', 'die Lüge', 'mit der Lüge'], 0),
      I('sentence_transformation', 'Formell mit „bedürfen“: Diese Frage muss noch geklärt werden.', ['Diese Frage bedarf noch einer Klärung.', 'Diese Frage bedarf noch der Klärung.']),
    ],
  },
  4: {
    i: "Listening: a poetry reading at a literature house (fictional event). // Dinleme: bir edebiyat evinde şiir dinletisi (kurgusal etkinlik). // Slušanje: čitanje poezije u kući književnosti (izmišljeni događaj).",
    v: [n('Lesung', 'f', 'die Lesungen', "(public) reading // okuma etkinliği // čitanje|književna večer", { id: 'lesung-literatur' }), n('Literaturhaus', 'n', 'die Literaturhäuser', "literature house // edebiyat evi // kuća književnosti"), n('Pause', 'f', 'die Pausen', "pause // duraklama // pauza", { id: 'pause-vortrag' })],
    r: 'rhythmus vers lyrisches-ich',
    d: dl("Lesung im Literaturhaus // Edebiyat evinde okuma // Čitanje u kući književnosti", "A fictional poet, Jonas Ebert, talks to the audience after reading. // Kurgusal şair Jonas Ebert okumadan sonra dinleyicilerle konuşuyor. // Izmišljeni pjesnik Jonas Ebert razgovara s publikom nakon čitanja.", [
      ['Moderatorin', 'Herr Ebert, Sie haben eben sehr langsam gelesen, mit langen Pausen. Ist das Absicht?', "Mr Ebert, you just read very slowly, with long pauses. Is that intentional? // Ebert Bey, az önce çok yavaş, uzun duraklamalarla okudunuz. Bu bilinçli mi? // Gospodine Ebert, upravo ste čitali vrlo sporo, s dugim pauzama. Je li to namjerno?"],
      ['Ebert', 'Ja. Ein Gedicht ist für mich eine Partitur. Wo der Vers endet, atme ich – auch wenn der Satz weiterläuft. Diese kleine Unterbrechung ist ein Teil der Bedeutung.', "Yes. For me a poem is a score. Where the line ends, I breathe – even if the sentence continues. This small interruption is part of the meaning. // Evet. Benim için şiir bir partisyondur. Dize nerede biterse orada nefes alırım – cümle devam etse bile. Bu küçük kesinti anlamın bir parçasıdır. // Da. Za mene je pjesma partitura. Gdje stih završi, udahnem – čak i kad rečenica ide dalje. Taj mali prekid dio je značenja."],
      ['Zuhörerin', 'Ihre Gedichte reimen sich kaum. Bedarf ein Gedicht heute keines Reimes mehr?', "Your poems hardly rhyme. Does a poem today no longer need rhyme? // Şiirleriniz neredeyse hiç uyaklı değil. Bugün bir şiirin artık uyağa ihtiyacı yok mu? // Vaše pjesme se jedva rimuju. Zar pjesmi danas više ne treba rima?"],
      ['Ebert', 'Brauchen tut es ihn nicht, nein. Aber ich verzichte nicht aus Prinzip darauf. Der Reim erzeugt eine Erwartung. Manchmal ist es spannender, diese Erwartung zu enttäuschen.', "It doesn't need it, no. But I don't renounce it on principle. Rhyme creates an expectation. Sometimes it's more exciting to disappoint that expectation. // İhtiyacı yok, hayır. Ama ilke olarak vazgeçmiyorum. Uyak bir beklenti yaratır. Bazen bu beklentiyi boşa çıkarmak daha heyecanlıdır. // Ne treba joj, ne. Ali ne odričem se je iz principa. Rima stvara očekivanje. Ponekad je uzbudljivije to očekivanje iznevjeriti."],
      ['Moderatorin', 'Und wer ist das „Ich“ in Ihren Texten?', "And who is the 'I' in your texts? // Peki metinlerinizdeki 'ben' kim? // A ko je 'ja' u vašim tekstovima?"],
      ['Ebert', 'Nicht ich. Oder: nur manchmal ich. Das lyrische Ich ist eine Maske, durch die ich Dinge sagen kann, die ich als Jonas Ebert nie sagen würde.', "Not me. Or: only sometimes me. The lyrical I is a mask through which I can say things I would never say as Jonas Ebert. // Ben değilim. Ya da: sadece bazen ben. Şiirsel ben, Jonas Ebert olarak asla söylemeyeceğim şeyleri söyleyebildiğim bir maskedir. // Nisam ja. Ili: samo ponekad ja. Lirski subjekat je maska kroz koju mogu reći stvari koje kao Jonas Ebert nikad ne bih rekao."],
    ]),
    x: [
      C('dialogue_comprehension', 'Warum liest Ebert mit langen Pausen?', ['Er atmet am Versende, weil die Unterbrechung zur Bedeutung gehört.', 'Er ist nervös.', 'Er kann den Text nicht gut lesen.'], 0),
      C('dialogue_comprehension', 'Wie steht Ebert zum Reim?', ['Er verzichtet nicht grundsätzlich darauf, enttäuscht aber gern die Erwartung.', 'Er hält Reime für altmodisch und verbietet sie.', 'Er reimt immer.'], 0),
      C('speaker_intention', 'Was will Ebert mit dem Bild der „Maske“ ausdrücken?', ['Das lyrische Ich ist nicht identisch mit dem Autor.', 'Er tritt gern verkleidet auf.', 'Er schreibt unter einem Pseudonym.'], 0),
      I('dictation', "Write what you hear. // Duyduğunuzu yazın. // Napišite šta čujete.", ['Der Reim erzeugt eine Erwartung.'], { audio: 'Der Reim erzeugt eine Erwartung.' }),
    ],
  },
  5: {
    i: "Genitive in set phrases: Er ist des Lebens müde. Guten Mutes sein. // Kalıplaşmış ifadelerde genitif. // Genitiv u ustaljenim izrazima.",
    g: ['de-g-genitive-objects-archaic', "Many fixed expressions keep an old genitive: guten Mutes, schweren Herzens, meines Wissens, eines Tages, letzten Endes, unverrichteter Dinge. // Birçok kalıp ifade eski genitifi korur. // Mnogi ustaljeni izrazi čuvaju stari genitiv.",
      [['Schweren Herzens verließ sie ihre Heimatstadt.', "With a heavy heart she left her home town. // Ağır bir yürekle memleketinden ayrıldı. // Teška srca napustila je rodni grad."]]],
    v: [w('guten Mutes', 'phrase', "in good spirits, confident // umutlu, cesur // dobre volje|pun nade", { id: 'guten-mutes' }), w('schweren Herzens', 'phrase', "with a heavy heart // ağır bir yürekle // teška srca", { id: 'schweren-herzens' }), w('unverrichteter Dinge', 'phrase', "without having achieved anything // eli boş, bir şey elde etmeden // neobavljena posla", { id: 'unverrichteter-dinge' }), w('meines Wissens', 'phrase', "to my knowledge // bildiğim kadarıyla // koliko ja znam", { id: 'meines-wissens' })],
    x: [
      Z('multiple_blanks', 'Nach drei Stunden mussten die Reporter ___ Dinge wieder abziehen. ___ Wissens ist der Termin verschoben worden.', [['unverrichteter', ['unverrichteter', 'unverrichtete', 'unverrichteten']], ['Meines', ['Meines', 'Mein', 'Meinem']]]),
      M('word_matching', [['Er ist des Wartens müde.', 'Er will nicht mehr warten.'], ['Sie geht guten Mutes in die Prüfung.', 'Sie ist zuversichtlich.'], ['Schweren Herzens sagte er ab.', 'Er sagte sehr ungern ab.'], ['Letzten Endes zählt das Ergebnis.', 'Schließlich zählt das Ergebnis.']]),
      C('appropriate_response', 'Welche Variante passt in eine Trauerrede?', ['Wir gedenken heute eines Menschen, der vielen ein Freund war.', 'Wir denken heute mal an einen, der echt nett war.', 'Heute geht’s um einen Kumpel von uns.'], 0),
    ],
  },
  6: {
    i: "Act, scene, monologue, direction: the vocabulary of drama and theatre. // Perde, sahne, monolog, yönetmenlik: tiyatro sözcükleri. // Čin, scena, monolog, režija: vokabular drame i pozorišta.",
    v: [
      n('Drama', 'n', 'die Dramen', "drama, play // dram, oyun // drama", { id: 'drama-literatur' }),
      n('Akt', 'm', 'die Akte', "act (of a play) // perde // čin", { id: 'akt-drama' }),
      n('Szene', 'f', 'die Szenen', "scene // sahne // scena"),
      n('Monolog', 'm', 'die Monologe', "monologue // monolog // monolog"),
      n('Regie', 'f', '(kein Plural)', "direction (theatre/film) // yönetmenlik, reji // režija"),
      n('Tragödie', 'f', 'die Tragödien', "tragedy // tragedya // tragedija"),
      n('Dramatikerin', 'f', 'die Dramatikerinnen', "playwright (female) // oyun yazarı (kadın) // dramatičarka"),
      n('Regieanweisung', 'f', 'die Regieanweisungen', "stage direction // sahne yönergesi // scenska uputa|didaskalija"),
      n('Aufführung', 'f', 'die Aufführungen', "performance // gösterim, temsil // izvedba"),
    ],
    r: 'buehne inszenierung regisseur schauspieler komoedie publikum',
    s: [s('In der Regieanweisung steht nur: „Lange Pause. Sie geht ab.“', "The stage direction says only: 'Long pause. She exits.' // Sahne yönergesinde yalnızca 'Uzun duraklama. Çıkar.' yazıyor. // U scenskoj uputi piše samo: 'Duga pauza. Ona izlazi.'", 'Regieanweisung')],
    x: [
      M('definition_matching', [['der Akt', 'größerer Abschnitt eines Theaterstücks'], ['der Monolog', 'eine Figur spricht allein'], ['die Regieanweisung', 'Hinweis im Text, wie gespielt werden soll'], ['die Tragödie', 'Stück mit unglücklichem Ausgang'], ['die Aufführung', 'Vorstellung vor Publikum']]),
      C('vocabulary_in_context', 'Die neue ___ von „Faust“ verlegt die Handlung in ein Großraumbüro.', ['Inszenierung', 'Regieanweisung', 'Strophe'], 0),
      I('write_word', "playwright (female) // oyun yazarı (kadın) // dramatičarka", ['Dramatikerin', 'die Dramatikerin']),
    ],
  },
  7: {
    i: "Reading: a dramatic scene (original text, written for this course). // Okuma: dramatik bir sahne (bu kurs için yazılmış özgün metin). // Čitanje: dramska scena (originalni tekst napisan za ovaj kurs).",
    v: [n('Subtext', 'm', 'die Subtexte', "subtext // alt metin // podtekst"), w('beklemmend', 'adjective', "oppressive, uneasy // boğucu, tedirgin edici // tjeskoban|mučan")],
    r: 'szene akt-drama monolog regie',
    rd: rd('Die Erbschaft – 2. Akt, 3. Szene (Dramenszene, für diesen Kurs geschrieben)', 'story', `
Hinweis: Fiktives Beispiel. Stück und Figuren wurden eigens für diesen Kurs erfunden.

(Küche einer Altbauwohnung. Abend. JULIA sortiert Papiere in Kartons. MARKUS, ihr älterer Bruder, steht in der Tür, den Mantel noch an.)

MARKUS: Du hast schon angefangen.
JULIA: Einer musste ja.
MARKUS: Ich hatte gesagt, ich komme am Samstag.
JULIA: Das hattest du im März auch gesagt.
(Pause. MARKUS zieht den Mantel nicht aus.)
MARKUS: Was ist das?
JULIA: Briefe. Von dir. Sie hat jeden einzelnen aufgehoben.
MARKUS (nimmt einen Brief, liest nicht): Es waren nicht viele.
JULIA: Siebzehn. In zwanzig Jahren. Ich habe sie gezählt.
MARKUS: Natürlich hast du sie gezählt.
(JULIA legt den Stapel in einen Karton und klebt ihn zu. Das Geräusch des Klebebands ist sehr laut.)
JULIA: Willst du sie mitnehmen?
MARKUS: Was soll ich mit meinen eigenen Briefen?
JULIA: Ich dachte, vielleicht willst du wissen, was du ihr geschrieben hast.
(MARKUS setzt sich zum ersten Mal. Lange Pause.)
MARKUS: Hat sie … hat sie nach mir gefragt? Am Ende?
JULIA (hält inne): Jeden Tag.
(Licht langsam aus.)`,
      [['die Erbschaft', "inheritance // miras // nasljedstvo"], ['aufheben', "to keep, preserve // saklamak // sačuvati"], ['innehalten', "to pause, stop // duraksamak // zastati"], ['das Klebeband', "adhesive tape // koli bandı // ljepljiva traka"]],
      [
        q('main_idea', 'Worum geht es in der Szene?', ['Zwei Geschwister räumen nach dem Tod der Mutter die Wohnung auf; alte Vorwürfe und Schuldgefühle kommen hoch.', 'Ein Paar zieht in eine neue Wohnung.', 'Zwei Geschwister streiten um Geld.'], 0),
        q('specific_information', 'Wie viele Briefe hat Markus der Mutter geschrieben?', ['siebzehn in zwanzig Jahren', 'jeden Monat einen', 'keinen'], 0),
        q('mc_comprehension', 'Was zeigt die Regieanweisung „MARKUS zieht den Mantel nicht aus“?', ['Er will nicht bleiben und hält Abstand.', 'Ihm ist kalt.', 'Er will gleich einkaufen gehen.'], 0),
        TF('Julia sagt Markus direkt, dass sie wütend auf ihn ist.', false),
        q('contextual_vocabulary', 'Was ist der Subtext von „Einer musste ja“?', ['ein Vorwurf: Markus hat sich nicht gekümmert', 'eine Bitte um Hilfe beim Tragen', 'ein Kompliment'], 0),
      ]),
    x: [
      C('scenario_decision', 'Sie inszenieren die Szene. Wie sollte Julia das letzte Wort „Jeden Tag“ sprechen?', ['leise, ohne Vorwurf – der Satz trifft auch so', 'laut und triumphierend', 'lachend'], 0),
      W('open_question', "Explain in 60–90 words how the scene creates tension without open conflict (subtext, pauses, stage directions). // Sahnenin açık çatışma olmadan gerilimi nasıl yarattığını 60–90 sözcükle açıklayın. // Objasnite u 60–90 riječi kako scena stvara napetost bez otvorenog sukoba.", 60, 90, ['task', 'vocabulary', 'coherence'],
        'Die Spannung entsteht vor allem durch das, was nicht gesagt wird. Julias kurze Sätze („Einer musste ja“) enthalten Vorwürfe, die nie ausgesprochen werden. Die Regieanweisungen verstärken das: Markus behält den Mantel an, als wolle er jederzeit gehen, und das laute Klebeband ersetzt einen Streit. Erst als er sich setzt, öffnet er sich. Die Pause vor seiner Frage und Julias knappe Antwort „Jeden Tag“ machen den Schluss beklemmend.',
        ["mentions subtext // alt metinden söz ediyor // spominje podtekst", "refers to stage directions // sahne yönergelerine değiniyor // spominje scenske upute"]),
    ],
  },
  8: {
    i: "Culture: Bertolt Brecht and epic theatre. // Kültür: Bertolt Brecht ve epik tiyatro. // Kultura: Bertolt Brecht i epsko pozorište.",
    c: "Brecht's idea of the Verfremdungseffekt still shapes theatre worldwide; the Berliner Ensemble, which he co-founded, still plays in Berlin. // Brecht'in yabancılaştırma etkisi fikri bugün de dünya tiyatrosunu etkiliyor. // Brechtova ideja efekta začudnosti i danas oblikuje svjetsko pozorište.",
    v: [n('Verfremdungseffekt', 'm', 'die Verfremdungseffekte', "alienation effect // yabancılaştırma etkisi // efekat začudnosti|efekat otuđenja"), w('episch', 'adjective', "epic (narrative) // epik // epski"), n('Einfühlung', 'f', '(kein Plural)', "empathy, identification // empati, özdeşleşme // uživljavanje|empatija")],
    rd: rd('Brecht und das epische Theater', 'culture', `
Bertolt Brecht (1898–1956) gehört zu den einflussreichsten Theaterautoren des 20. Jahrhunderts. Bekannt wurde er 1928 mit der „Dreigroschenoper“, die er zusammen mit dem Komponisten Kurt Weill schuf. Nach der Machtübernahme der Nationalsozialisten 1933 ging er ins Exil, unter anderem nach Skandinavien und in die USA. In dieser Zeit entstanden Stücke wie „Mutter Courage und ihre Kinder“. 1949 gründete er gemeinsam mit der Schauspielerin Helene Weigel in Ost-Berlin das Berliner Ensemble.

Brecht wollte ein Theater, das nicht in erster Linie Gefühle weckt, sondern zum Nachdenken anregt. Das Publikum sollte sich nicht vollständig mit den Figuren identifizieren, sondern die gezeigten Verhältnisse kritisch betrachten – und als veränderbar erkennen. Er nannte dies „episches Theater“. Ein zentrales Mittel ist der Verfremdungseffekt: Vertrautes wird so dargestellt, dass es plötzlich fremd und erklärungsbedürftig wirkt. Dazu gehören etwa Songs, die die Handlung unterbrechen, Schauspieler, die sich direkt ans Publikum wenden, oder Schrifttafeln, die vorab verraten, was geschehen wird.

Ob Brechts Theater tatsächlich politisch wirkt oder vor allem als Klassiker bewundert wird, ist bis heute umstritten. Unbestritten ist, dass viele seiner Techniken längst zum Handwerkszeug des Theaters – und sogar von Film und Serie – gehören.`,
      [['die Machtübernahme', "seizure of power // iktidarın ele geçirilmesi // preuzimanje vlasti"], ['anregen', "to stimulate // teşvik etmek // podstaknuti"], ['die Verhältnisse', "(social) conditions // koşullar // prilike|odnosi"], ['die Schrifttafel', "placard, sign // yazı levhası // natpisna tabla"]],
      [
        q('main_idea', 'Was ist das Ziel des epischen Theaters?', ['Das Publikum soll kritisch nachdenken statt sich nur einzufühlen.', 'Das Publikum soll möglichst stark mitweinen.', 'Theater soll ohne Text auskommen.'], 0),
        q('specific_information', 'Mit wem schuf Brecht die „Dreigroschenoper“?', ['mit dem Komponisten Kurt Weill', 'mit Helene Weigel', 'mit Thomas Mann'], 0),
        q('mc_comprehension', 'Welches Beispiel passt zum Verfremdungseffekt?', ['Ein Schauspieler wendet sich mitten in der Szene direkt an das Publikum.', 'Die Bühne ist möglichst realistisch eingerichtet.', 'Das Licht bleibt immer gleich.'], 0),
        TF('Laut Text ist unumstritten, dass Brechts Theater politisch wirkt.', false),
      ]),
    x: [
      K('word_categorization', [['eher episches Theater', ['Songs unterbrechen die Handlung', 'Figuren sprechen das Publikum an', 'Schrifttafeln verraten den Ausgang']], ['eher illusionistisches Theater', ['das Publikum soll völlig mitfühlen', 'die Bühne wirkt wie die Wirklichkeit', 'die vierte Wand bleibt geschlossen']]]),
      P('presentation', { q: 'Stellen Sie in ca. 1 Minute ein Theaterstück, einen Film oder eine Serie vor, in dem/der ein Verfremdungseffekt vorkommt (z. B. eine Figur spricht direkt in die Kamera). Welche Wirkung hat das?', model: 'In manchen Serien wendet sich die Hauptfigur immer wieder direkt an die Zuschauer und kommentiert, was passiert. Das ist eigentlich ein Verfremdungseffekt im Sinne Brechts: Man wird aus der Illusion herausgerissen und merkt, dass man eine Konstruktion sieht. Bei mir hat das bewirkt, dass ich die Figur kritischer betrachtet habe – ich habe ihr nicht mehr alles geglaubt.' }),
    ],
  },
  9: {
    i: "Writing: an analysis of a poem. // Yazma: bir şiir çözümlemesi. // Pisanje: analiza pjesme.",
    g: ['de-g-genitive-objects-archaic', "Analyses use elevated but clear language; genitive phrases (des Weiteren, meines Erachtens) fit well. // Çözümlemeler yüksek ama açık bir dil kullanır. // Analize koriste uzvišen, ali jasan jezik.",
      [['Meines Erachtens bedarf die letzte Strophe einer genaueren Betrachtung.', "In my view the last stanza needs a closer look. // Bence son kıta daha yakından incelenmeyi gerektiriyor. // Po mom mišljenju posljednja strofa zahtijeva pažljivije razmatranje."]]],
    v: [w('meines Erachtens', 'phrase', "in my opinion (formal) // kanımca // po mom mišljenju", { id: 'meines-erachtens' }), n('Reimschema', 'n', 'die Reimschemata', "rhyme scheme // uyak düzeni // shema rime")],
    r: 'gedicht-lyrik strophe kreuzreim enjambement lyrisches-ich mehrdeutig',
    x: [
      W('essay', "Write an analysis (200–250 words) of the poem 'Novemberbahnhof' (lesson 2): introduction (title, topic), form (stanzas, rhyme scheme, enjambment), language and images, development of the mood, interpretation of the ending. Use at least two genitive constructions (e.g. meines Erachtens, bedarf + Gen.). // 'Novemberbahnhof' şiirinin çözümlemesini yazın (200–250 sözcük). En az iki genitif yapı kullanın. // Napišite analizu (200–250 riječi) pjesme 'Novemberbahnhof'. Koristite barem dvije genitivne konstrukcije.", 200, 250, ['structure', 'vocabulary', 'grammar', 'coherence', 'task'],
        'Das Gedicht „Novemberbahnhof“ thematisiert einen Abschied und die Hoffnung, dass der Schmerz mit der Zeit nachlässt.\n\nEs besteht aus drei Strophen zu je vier Versen sowie einem abgetrennten Schlussvers. Die ersten beiden Strophen folgen weitgehend einem Kreuzreim, der Ordnung und Ruhe vermittelt. In der dritten Strophe bricht diese Ordnung auf: Durch das Enjambement „Gutes / kommt leise hinterher“ und den isolierten Vers „und nach.“ gerät der Text ins Stocken.\n\nDie Bilder der ersten Strophe – der leere Bahnsteig, das gelbe Licht auf nassem Stein – erzeugen eine melancholische Novemberstimmung. Auffällig ist der Widerspruch „Ich trage deinen Koffer schwer / und gehe doch allein“: Das lyrische Ich trägt symbolisch die Last des anderen mit. Die zweite Strophe betont die Endgültigkeit des Abschieds; es bedarf „nicht vieler Worte“, und keine Pforte „führt zurück“.\n\nDie dritte Strophe bringt eine Wende. Mit den genitivischen Formeln „eines Tages“ und „guten Mutes“ blickt das lyrische Ich in die Zukunft und stellt sich vor, am selben Ort zu lachen.\n\nMeines Erachtens liegt die Stärke des Gedichts im Schluss: Der abgetrennte Vers „und nach.“ führt formal vor, was er inhaltlich sagt – Heilung geschieht langsam, Schritt für Schritt.',
        ["form described with terms // biçim terimlerle anlatıldı // forma opisana terminima", "quotations // alıntılar // citati", "interpretation of ending // sonun yorumu // tumačenje kraja", "two genitive constructions // iki genitif yapı // dvije genitivne konstrukcije"]),
      O('sentence_ordering', 'Bringen Sie die Teile einer Gedichtanalyse in die richtige Reihenfolge.', 'Einleitung: Titel und Thema || Formale Analyse: Strophen, Reim, Metrum || Sprache und Bilder || Entwicklung der Stimmung || Deutung und Schluss'),
    ],
  },
  10: {
    i: "Review: poetry, drama and genitive constructions. // Tekrar: şiir, tiyatro ve genitif yapılar. // Ponavljanje: poezija, drama i genitivne konstrukcije.",
    g: ['de-g-genitive-case', "Genitive forms: des/eines + -(e)s for masculine/neuter, der/einer for feminine and plural; adjectives end in -en (strong -er in feminine/plural without article). // Genitif biçimleri. // Genitivni oblici.",
      [['Trotz des schlechten Wetters war die Aufführung ausverkauft.', "Despite the bad weather the performance was sold out. // Kötü havaya rağmen gösteri kapalı gişe oynadı. // Uprkos lošem vremenu izvedba je bila rasprodana."]]],
    r: 'lyrik strophe vers reim metrum kreuzreim enjambement lyrisches-ich gedenken beduerfen sich-annehmen guten-mutes schweren-herzens drama-literatur monolog regieanweisung verfremdungseffekt',
    x: [
      Z('multiple_blanks', 'Das Theater gedachte ___ verstorbenen Intendanten. Die Inszenierung bedarf ___ Überarbeitung.', [['des', ['des', 'dem', 'den']], ['einer', ['einer', 'eine', 'einem']]]),
      K('word_categorization', [['Lyrik', ['Strophe', 'Kreuzreim', 'lyrisches Ich']], ['Drama', ['Akt', 'Regieanweisung', 'Monolog']]]),
      C('synonym_selection', 'Welcher Ausdruck bedeutet dasselbe wie „guten Mutes“?', ['zuversichtlich', 'mutlos', 'müde'], 0),
      I('translate_sentence', "Translate: We commemorate the victims. // Çevirin: Kurbanları anıyoruz. // Prevedite: Odajemo počast žrtvama.", ['Wir gedenken der Opfer.']),
      C('antonym_selection', 'Was ist das Gegenteil von „Einfühlung“ im Sinne Brechts?', ['kritische Distanz', 'Mitleid', 'Begeisterung'], 0),
    ],
  },
};
