// B2 grammar topics for chapters 1–2: register-styles, discourse-markers, nominal-style, passive-biti
const { C, Z, I, O, M, K } = require('../x');
const WHICH = 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru?';
const FORM = 'Choose the correct form. // Wähle die richtige Form. // Doğru biçimi seçin.';

module.exports = [
  {
    id: 'bs-g-register-styles', level: 'B2', cat: 'style',
    t: 'Registers and hedging: formal, neutral, colloquial // Register und Abschwächung: formell, neutral, umgangssprachlich // Üsluplar ve yumuşatma: resmî, nötr, gündelik',
    e: [
      'Bosnian distinguishes clearly between **registers**. The same message can be expressed in very different ways:\n\n| register | example |\n|---|---|\n| colloquial / slang | *Frka je, ne stižem, sorry!* |\n| neutral | *Ne mogu stići na vrijeme, izvini.* |\n| formal | *Nažalost, nisam u mogućnosti stići u dogovoreno vrijeme. Ispričavam se zbog neugodnosti.* |\n\n**Typical features of the formal register**\n- polite **Vi** (written with a capital V in letters: *Vam, Vaš*), titles and the vocative: *gospođo Hodžić, poštovani profesore*;\n- longer, nominal expressions: *biti u mogućnosti* (instead of *moći*), *izvršiti uplatu* (instead of *platiti*);\n- formal connectors: *u vezi s, ukoliko, s obzirom na, naime*;\n- fixed formulas: *Obraćam Vam se …, Unaprijed zahvaljujem, S poštovanjem*.\n\n**Hedging (ublažavanje)** – softening a statement so that it sounds less absolute:\n- conditional of verbs of saying/thinking: *rekao/rekla bih, mislio bih, predložila bih*;\n- impersonal phrases: *čini mi se, izgleda da, moglo bi se reći*;\n- adverbs: *možda, vjerovatno, donekle, uglavnom*;\n- a question instead of a demand: *Da li bi bilo moguće …?*\n\n**Colloquial features** (avoid in formal texts): loanwords and slang (*frka, kontati, haman, jaran*), shortened forms (*đe, ajd’, fala*), *ti* with strangers.',
      'Im Bosnischen unterscheiden sich die **Register** deutlich: umgangssprachlich (*Frka je, ne stižem!*), neutral (*Ne mogu stići na vrijeme.*), formell (*Nažalost, nisam u mogućnosti stići u dogovoreno vrijeme.*).\n\n**Formell:** Vi (in Briefen groß: *Vam, Vaš*), Titel und Vokativ (*gospođo Hodžić*), Nominalausdrücke (*biti u mogućnosti, izvršiti uplatu*), formelle Konnektoren (*u vezi s, ukoliko, s obzirom na*), feste Formeln (*Unaprijed zahvaljujem, S poštovanjem*).\n\n**Abschwächung:** Konditional (*rekao bih, predložila bih*), unpersönliche Wendungen (*čini mi se, izgleda da*), Adverbien (*možda, donekle*), Fragen statt Forderungen (*Da li bi bilo moguće …?*).\n\n**Umgangssprachlich** (in formellen Texten vermeiden): Slang und Lehnwörter (*frka, kontati, haman*), Kurzformen (*đe, ajd’, fala*).',
      'Boşnakçada **üsluplar** belirgin biçimde ayrılır: gündelik (*Frka je, ne stižem!*), nötr (*Ne mogu stići na vrijeme.*), resmî (*Nažalost, nisam u mogućnosti stići u dogovoreno vrijeme.*).\n\n**Resmî üslup:** Vi (mektuplarda büyük harfle: *Vam, Vaš*), unvan ve seslenme hâli (*gospođo Hodžić*), isim ağırlıklı ifadeler (*biti u mogućnosti, izvršiti uplatu*), resmî bağlaçlar (*u vezi s, ukoliko, s obzirom na*), kalıplar (*Unaprijed zahvaljujem, S poštovanjem*).\n\n**Yumuşatma:** şart kipi (*rekao bih, predložila bih*), kişisiz kalıplar (*čini mi se, izgleda da*), zarflar (*možda, donekle*), talep yerine soru (*Da li bi bilo moguće …?*).\n\n**Gündelik** (resmî metinlerde kaçının): argo ve alıntılar (*frka, kontati, haman*), kısaltmalar (*đe, ajd’, fala*).',
    ],
    rules: [
      ['Formal formulas // Formelle Formeln // Resmî kalıplar', 'Letters and emails open and close with fixed formulas. // Briefe beginnen und enden mit festen Formeln. // Mektuplar kalıplarla başlar ve biter.', [['Obraćam Vam se u vezi s Vašim oglasom.', 'I am writing to you regarding your advertisement. // Ich wende mich an Sie bezüglich Ihrer Anzeige. // İlanınızla ilgili olarak size yazıyorum.']]],
      ['Hedging with the conditional // Abschwächung mit Konditional // Şart kipiyle yumuşatma', 'rekao/rekla bih, predložio/predložila bih: I would say / suggest // rekao bih, predložila bih: ich würde sagen / vorschlagen // rekao bih, predložila bih: derim ki / önerirdim', [['Mislila bih da tu ima prostora za kompromis.', 'I would think there is room for compromise here. // Ich würde meinen, dass es hier Raum für einen Kompromiss gibt. // Burada uzlaşmaya yer olduğunu düşünürdüm.']]],
      ['Nominal formal expressions // Formelle Nominalausdrücke // Resmî isim ifadeleri', 'biti u mogućnosti = moći; izvršiti uplatu = platiti; dati saglasnost = složiti se // = können; = zahlen; = zustimmen // = yapabilmek; = ödemek; = onay vermek', [['Nismo u mogućnosti izvršiti povrat novca.', 'We are not in a position to make a refund. // Wir sind nicht in der Lage, das Geld zu erstatten. // Para iadesi yapabilecek durumda değiliz.']]],
    ],
    mist: [
      ['Poštovani gospodin Kovačević,', 'Poštovani gospodine Kovačeviću,', 'Use the vocative in the salutation. // In der Anrede steht der Vokativ. // Hitapta seslenme hâli kullanılır.'],
      ['Ćao, šaljem Vam dokumente. Fala!', 'Poštovani, u prilogu Vam šaljem dokumente. Hvala.', 'Do not mix colloquial words into a formal email. // Keine Umgangssprache in formellen Mails. // Resmî e-postada gündelik kelime kullanmayın.'],
    ],
    x: [
      C('correct_sentence_selection', 'Which sentence fits a letter to an institution? // Welcher Satz passt in einen Brief an eine Behörde? // Hangi cümle bir kuruma mektuba uyar?', ['Molim Vas da mi dostavite traženi obrazac.', 'Pošalji mi taj papir, ajde.', 'Daj mi obrazac, frka je.'], 0),
      I('sentence_transformation', 'Make it formal: “Ne mogu doći.” → nisam u … // Formell: // Resmî yapın:', 'Nisam u mogućnosti doći.|Nažalost, nisam u mogućnosti doći.'),
      K('word_categorization', [['formal // formell // resmî', ['S poštovanjem', 'ukoliko', 'izvršiti uplatu']], ['colloquial // umgangssprachlich // gündelik', ['frka', 'ajd’', 'kontati']]]),
    ],
    rel: ['bs-g-formal-register', 'bs-g-conditional-polite', 'bs-g-discourse-markers'],
  },
  {
    id: 'bs-g-discourse-markers', level: 'B2', cat: 'discourse',
    t: 'Discourse markers: dakle, naime, ustvari, uglavnom, štaviše // Diskursmarker: dakle, naime, ustvari, uglavnom, štaviše // Söylem belirleyicileri: dakle, naime, ustvari, uglavnom, štaviše',
    e: [
      '**Discourse markers** do not change the content of a sentence; they show how it relates to what was said before.\n\n| marker | function | example |\n|---|---|---|\n| **dakle** | conclusion, summary | *Dakle, sastanak je u utorak.* |\n| **naime** | explanation of the previous statement | *Kasnim. Naime, autobus se pokvario.* |\n| **ustvari / zapravo** | correction, “actually” | *Ustvari, nije bilo tako.* |\n| **uglavnom** | (spoken) “anyway”, back to the main point | *Uglavnom, sve je dobro završilo.* |\n| **štaviše** | stronger point, “what is more” | *Nije skupo, štaviše – jeftinije je nego prošle godine.* |\n| **međutim** | contrast, “however” | *Plan je dobar. Međutim, nemamo novca.* |\n| **ipak** | concession, “still” | *Bilo je teško, ali smo ipak uspjeli.* |\n| **naravno** | “of course” | *Naravno, odluka je vaša.* |\n| **elem** | (colloquial, older speakers) “well then” | *Elem, da ti ispričam …* |\n\n**Position:** most markers stand at the beginning of the sentence, followed by a comma. *Naime* never opens a conversation – it always explains something already said. *Ipak* often stands inside the clause: *ipak smo uspjeli*.\n\nNote: *uglavnom* also means “mostly” (*Uglavnom radim od kuće*). Context decides.',
      '**Diskursmarker** zeigen, wie ein Satz mit dem Vorherigen zusammenhängt: *dakle* (also – Schluss), *naime* (nämlich – Erklärung nach einer Aussage, nie am Gesprächsanfang), *ustvari/zapravo* (eigentlich – Korrektur), *uglavnom* (gesprochen: jedenfalls; sonst: meistens), *štaviše* (mehr noch), *međutim* (jedoch), *ipak* (dennoch), *naravno* (natürlich), *elem* (umgangssprachlich: nun denn).\n\nMeist am Satzanfang mit Komma; *ipak* oft im Satz.',
      '**Söylem belirleyicileri** cümlenin öncekiyle ilişkisini gösterir: *dakle* (yani – sonuç), *naime* (şöyle ki – bir ifadeden sonra açıklama, konuşmanın başında asla), *ustvari/zapravo* (aslında – düzeltme), *uglavnom* (konuşmada: neyse; ayrıca: çoğunlukla), *štaviše* (üstelik), *međutim* (ancak), *ipak* (yine de), *naravno* (tabii), *elem* (gündelik: velhasıl).\n\nÇoğunlukla cümle başında, virgülle; *ipak* sıklıkla cümle içinde.',
    ],
    rules: [
      ['naime', 'Explains a previous statement. // Erklärt eine vorherige Aussage. // Önceki ifadeyi açıklar.', [['Ured je danas zatvoren. Naime, praznik je.', 'The office is closed today. You see, it’s a holiday. // Das Büro ist heute geschlossen. Es ist nämlich Feiertag. // Ofis bugün kapalı. Şöyle ki, bugün tatil.']]],
      ['dakle', 'Draws a conclusion. // Zieht einen Schluss. // Sonuç çıkarır.', [['Svi su potpisali. Dakle, ugovor važi.', 'Everyone has signed. So the contract is valid. // Alle haben unterschrieben. Also gilt der Vertrag. // Herkes imzaladı. Yani sözleşme geçerli.']]],
      ['štaviše', 'Adds a stronger argument. // Fügt ein stärkeres Argument hinzu. // Daha güçlü bir gerekçe ekler.', [['Prijedlog nije loš, štaviše, odličan je.', 'The proposal isn’t bad; in fact, it’s excellent. // Der Vorschlag ist nicht schlecht, im Gegenteil, er ist ausgezeichnet. // Öneri kötü değil, hatta mükemmel.']]],
    ],
    mist: [
      ['Naime, dobar dan, imam pitanje.', 'Dobar dan, imam pitanje.', 'Naime cannot open a conversation. // Naime kann kein Gespräch eröffnen. // Naime konuşmayı başlatamaz.'],
      ['Bilo je teško, ali smo uspjeli ipak.', 'Bilo je teško, ali smo ipak uspjeli.', 'Ipak normally comes before the verb. // Ipak steht meist vor dem Verb. // Ipak genellikle fiilden önce gelir.'],
    ],
    x: [
      Z('fill_blank', 'Svi su glasali za. ___, prijedlog je usvojen.', ['Dakle :: Dakle,Naime,Ustvari'], null, { i: FORM }),
      Z('fill_blank', 'Ne mogu doći. ___, sutra radim do osam.', ['Naime :: Naime,Dakle,Štaviše'], null, { i: FORM }),
      M('word_matching', [['dakle', 'so, therefore // also // yani'], ['međutim', 'however // jedoch // ancak'], ['štaviše', 'what is more // mehr noch // üstelik'], ['ustvari', 'actually // eigentlich // aslında']]),
    ],
    rel: ['bs-g-connectors', 'bs-g-conjunctions-advanced', 'bs-g-register-styles'],
  },
  {
    id: 'bs-g-nominal-style', level: 'B2', cat: 'style',
    t: 'Nominal style: povećanje plata, donošenje odluka // Nominalstil: povećanje plata, donošenje odluka // İsim ağırlıklı üslup: povećanje plata, donošenje odluka',
    e: [
      'Newspapers, reports, administration and economics prefer a **nominal style**: actions are expressed with **verbal nouns** instead of verbs.\n\n| verbal style (speech) | nominal style (written) |\n|---|---|\n| *Plate su porasle.* | *Došlo je do **povećanja** plata.* |\n| *Vlada je odlučila …* | ***Odlukom** Vlade …* |\n| *Kad se zakon usvoji …* | *Nakon **usvajanja** zakona …* |\n| *Da bismo smanjili troškove …* | *Radi **smanjenja** troškova …* |\n\n**How verbal nouns are formed** (from the passive participle):\n- *povećan → povećanje*, *smanjen → smanjenje*, *zaposlen → zapošljavanje* (imperfective *zapošljavati*), *donijeti → donošenje* (from *donositi*), *usvojiti → usvajanje* (from *usvajati*).\n- Perfective nouns name a single result (*povećanje*), imperfective ones a process (*povećavanje*, *zapošljavanje*).\n\n**Typical frames**\n- *doći do* + Gen: *došlo je do pada cijena* (prices fell);\n- *vršiti / izvršiti* + Acc: *izvršiti analizu* (= analizirati);\n- prepositions + Gen: *radi, zbog, nakon, prilikom, tokom, u cilju*: *prilikom zapošljavanja*, *u cilju smanjenja nezaposlenosti*.\n- chains of genitives: *povećanje plata radnika javnog sektora*.\n\n**Style advice:** nominal style is precise and impersonal, but heavy. In speech or in a blog, turn it back into verbs.',
      '**Nominalstil** (Zeitung, Verwaltung, Wirtschaft): Handlungen werden mit **Verbalsubstantiven** ausgedrückt: *Plate su porasle* → *Došlo je do povećanja plata*; *Vlada je odlučila* → *Odlukom Vlade*; *radi smanjenja troškova*.\n\nBildung aus dem Passivpartizip: *povećan → povećanje*, *smanjen → smanjenje*; imperfektiv = Prozess (*zapošljavanje, donošenje, usvajanje*).\n\nTypische Rahmen: *doći do* + Gen., *(iz)vršiti* + Akk. (*izvršiti analizu*), Präpositionen + Gen. (*radi, nakon, prilikom, tokom, u cilju*), Genitivketten. Im Gespräch besser Verben verwenden.',
      '**İsim ağırlıklı üslup** (gazete, idare, ekonomi): eylemler **fiilden türemiş isimlerle** anlatılır: *Plate su porasle* → *Došlo je do povećanja plata*; *Vlada je odlučila* → *Odlukom Vlade*; *radi smanjenja troškova*.\n\nEdilgen ortaçtan türetilir: *povećan → povećanje*, *smanjen → smanjenje*; bitmemiş görünüş = süreç (*zapošljavanje, donošenje, usvajanje*).\n\nKalıplar: *doći do* + -in hâli, *(iz)vršiti* + belirtme hâli (*izvršiti analizu*), edatlar + -in hâli (*radi, nakon, prilikom, tokom, u cilju*), -in hâli zincirleri. Konuşmada fiil tercih edin.',
    ],
    rules: [
      ['doći do + genitive', 'Something happened. // Es kam zu … // … meydana geldi.', [['Prošle godine došlo je do rasta izvoza.', 'Last year exports grew. // Letztes Jahr kam es zu einem Anstieg der Exporte. // Geçen yıl ihracatta artış oldu.']]],
      ['prepositions + verbal noun // Präpositionen + Verbalsubstantiv // edat + fiilden isim', 'radi, nakon, prilikom, tokom, u cilju + Gen // radi, nakon, prilikom, tokom, u cilju + Genitiv // radi, nakon, prilikom, tokom, u cilju + -in hâli', [['Prilikom zapošljavanja prednost imaju kandidati s iskustvom.', 'When hiring, candidates with experience have priority. // Bei der Einstellung haben Bewerber mit Erfahrung Vorrang. // İşe alımda deneyimli adaylar önceliklidir.']]],
      ['process vs. result // Prozess vs. Ergebnis // süreç ve sonuç', 'smanjivanje (process) / smanjenje (result) // Prozess / Ergebnis // süreç / sonuç', [['Smanjenje poreza nije dovelo do novog zapošljavanja.', 'The tax cut did not lead to new hiring. // Die Steuersenkung führte nicht zu neuen Einstellungen. // Vergi indirimi yeni istihdama yol açmadı.']]],
    ],
    mist: [
      ['Došlo je do povećanje plata.', 'Došlo je do povećanja plata.', 'do + genitive. // do + Genitiv. // do + -in hâli.'],
      ['Nakon usvojiti zakona …', 'Nakon usvajanja zakona …', 'A preposition needs a noun, not an infinitive. // Präposition + Nomen, nicht Infinitiv. // Edattan sonra mastar değil isim gelir.'],
    ],
    x: [
      I('sentence_transformation', 'Nominal style: “Cijene su pale.” → Došlo je do … // Nominalstil: // İsim üslubu:', 'Došlo je do pada cijena.'),
      C('case_selection', 'U cilju ___ nezaposlenosti, Vlada je usvojila novi program.', ['smanjenja', 'smanjenje', 'smanjiti'], 0, { i: FORM }),
      M('word_matching', [['povećati', 'povećanje'], ['zaposliti', 'zapošljavanje'], ['donijeti', 'donošenje'], ['usvojiti', 'usvajanje']], { i: 'Match the verb with its verbal noun. // Ordne Verb und Verbalsubstantiv zu. // Fiili fiilden ismiyle eşleştirin.' }),
    ],
    rel: ['bs-g-verbal-nouns', 'bs-g-verbal-nouns-advanced', 'bs-g-genitive-advanced', 'bs-g-passive-biti'],
  },
  {
    id: 'bs-g-passive-biti', level: 'B2', cat: 'verbs',
    t: 'The biti-passive: firma je osnovana, pacijent je primljen // Das biti-Passiv: firma je osnovana, pacijent je primljen // biti edilgeni: firma je osnovana, pacijent je primljen',
    e: [
      'Bosnian has two passives. The **se-passive** (*Kuća se gradi*) you know from B1. The **biti-passive** = form of **biti** + **passive participle** (*-n, -en, -jen, -t*), which agrees with the subject in gender and number.\n\n| tense | example |\n|---|---|\n| present (state/result) | *Firma **je osnovana** 2010.* – *Prozori **su zatvoreni**.* |\n| perfect | *Zakon **je bio usvojen** …* (pluperfect-like, rare) / usually: *Zakon **je usvojen** prošle sedmice.* |\n| future | *Odluka **će biti donesena** sutra.* |\n| conditional | *Projekat **bi bio završen** da …* |\n| with biti in present (process, formal) | *Pacijenti **bivaju** primljeni …* (rare, bookish) |\n\n**Agent:** *od strane* + Gen is common in administrative texts (*Odluka je donesena od strane Vijeća*), but stylists prefer avoiding it: *Vijeće je donijelo odluku* or instrumental *Odlukom Vijeća*.\n\n**biti-passive vs. se-passive**\n- biti-passive stresses the **result**, usually of a **perfective** verb: *Most je obnovljen.*\n- se-passive stresses the **process** or general rules: *Most se obnavlja.* *Ovdje se ne puši.*\n\n**Participle forms:** *osnovati → osnovan*, *primiti → primljen*, *uzeti → uzet*, *donijeti → donesen*, *izgraditi → izgrađen*, *zaposliti → zaposlen*, *obnoviti → obnovljen*.',
      'Das **biti-Passiv** = *biti* + **Passivpartizip** (kongruent mit dem Subjekt): *Firma je osnovana 2010.* *Odluka će biti donesena sutra.* *Projekat bi bio završen da …*\n\nAgens: *od strane* + Gen. (amtlich, stilistisch eher vermeiden) oder Instrumental (*Odlukom Vijeća*).\n\nbiti-Passiv betont das **Ergebnis** (meist perfektive Verben: *Most je obnovljen*), se-Passiv den **Vorgang** oder allgemeine Regeln (*Most se obnavlja*).\n\nPartizipien: *osnovan, primljen, uzet, donesen, izgrađen, zaposlen, obnovljen*.',
      '**biti edilgeni** = *biti* + **edilgen ortaç** (özneyle uyumlu): *Firma je osnovana 2010.* *Odluka će biti donesena sutra.* *Projekat bi bio završen da …*\n\nEylemi yapan: *od strane* + -in hâli (resmî, üslupça kaçınılır) ya da araç hâli (*Odlukom Vijeća*).\n\nbiti edilgeni **sonucu** vurgular (çoğunlukla bitmiş görünüş: *Most je obnovljen*), se edilgeni **süreci** ya da genel kuralları (*Most se obnavlja*).\n\nOrtaçlar: *osnovan, primljen, uzet, donesen, izgrađen, zaposlen, obnovljen*.',
    ],
    rules: [
      ['biti + participle (agreement) // biti + Partizip (Kongruenz) // biti + ortaç (uyum)', 'The participle agrees like an adjective. // Das Partizip wird wie ein Adjektiv angeglichen. // Ortaç sıfat gibi uyum gösterir.', [['Biblioteka je obnovljena, a knjige su vraćene na police.', 'The library has been restored and the books have been returned to the shelves. // Die Bibliothek wurde restauriert, und die Bücher wurden in die Regale zurückgestellt. // Kütüphane restore edildi ve kitaplar raflara geri kondu.']]],
      ['future passive // Passiv Futur // gelecek zaman edilgeni', 'će biti + participle // će biti + Partizip // će biti + ortaç', [['Rezultati će biti objavljeni na web-stranici fakulteta.', 'The results will be published on the faculty website. // Die Ergebnisse werden auf der Website der Fakultät veröffentlicht. // Sonuçlar fakültenin internet sitesinde yayımlanacak.']]],
      ['biti vs. se', 'Result vs. process. // Ergebnis vs. Vorgang. // Sonuç ve süreç.', [['Ugovor je potpisan. – Ugovori se potpisuju u sekretarijatu.', 'The contract has been signed. – Contracts are signed in the secretary’s office. // Der Vertrag ist unterschrieben. – Verträge werden im Sekretariat unterschrieben. // Sözleşme imzalandı. – Sözleşmeler sekreterlikte imzalanır.']]],
    ],
    mist: [
      ['Firma je osnovan 2010.', 'Firma je osnovana 2010.', 'Agreement with the feminine subject. // Kongruenz mit dem femininen Subjekt. // Dişil özneyle uyum.'],
      ['Odluka je donijeta od Vijeća.', 'Odluka je donesena od strane Vijeća. / Vijeće je donijelo odluku.', 'Agent with od strane (or use the active). // Agens mit od strane (oder Aktiv). // Eylemi yapan od strane ile (ya da etken çatı).'],
    ],
    x: [
      Z('fill_blank', 'Nova bolnica ___ izgrađena prošle godine.', ['je :: je,se,bi'], null, { i: FORM }),
      Z('affix_exercise', 'Svi kandidati su primlje___ na razgovor.', ['ni'], 'All the candidates were invited to the interview. // Alle Kandidaten wurden zum Gespräch eingeladen. // Bütün adaylar mülakata çağrıldı.'),
      I('sentence_transformation', 'Passive: “Vlada je usvojila zakon.” → Zakon … // Passiv: // Edilgen:', 'Zakon je usvojen.|Zakon je usvojen od strane Vlade.|Zakon je usvojila Vlada.'),
    ],
    rel: ['bs-g-passive-se', 'bs-g-passive-participle', 'bs-g-nominal-style', 'bs-g-verbal-adjectives'],
  },
];
