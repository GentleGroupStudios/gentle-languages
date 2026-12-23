// C1 grammar topics (chapters 11–40): statistics-language, concessive-advanced, dramatic-dialogue, false-friends,
// slang, neologisms, idioms, diplomatic-language, rhetoric
const { C, Z, I, O, M, K } = require('../x');
const WHICH = 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru?';

module.exports = [
  {
    id: 'bs-g-statistics-language', level: 'C1', cat: 'style',
    t: 'The language of statistics and trends: porast za/na, procentni poen, oko/gotovo/čak // Sprache der Statistik // İstatistik ve eğilim dili',
    e: [
      '**Describing change**\n\n| | noun | verb |\n|---|---|---|\n| up | *porast, rast, povećanje* | *rasti/porasti, povećati se, udvostručiti se* |\n| down | *pad, smanjenje* | *pasti/opasti, smanjiti se, prepoloviti se* |\n| no change | *stagnacija* | *stagnirati, ostati nepromijenjen* |\n| peak | *vrhunac* | *dostići vrhunac* |\n\n**Prepositions:** *za* = the difference (*porastao je **za** 5 %*), *na* = the new level (*porastao je **na** 15 %*), *s(a) … na* = from … to, *u odnosu na* = compared with.\n\n**Percent vs. percentage point:** 10 % → 12 % is *porast za dva procentna poena*, i.e. *za 20 %*. Journalists often confuse the two.\n\n**Approximation and emphasis:** *oko, otprilike, približno* (about), *gotovo, skoro* (almost), *nešto više/manje od*, *tek, samo* (only – disappointing), *čak* (as many as – surprising), *svaki treći* (one in three).\n\n**Degree:** *neznatno < blago < umjereno < znatno < drastično*.\n\n**Agreement:** quantities take the genitive (*pet posto ispitanika, većina građana*); *većina, polovina* usually take a singular verb (*Većina je glasala*).',
      '**Veränderung:** *porast/rast, povećanje* – *pad, smanjenje* – *stagnacija*; Verben *porasti, pasti, udvostručiti se, prepoloviti se, stagnirati*. **Präpositionen:** *za* = Differenz, *na* = neuer Stand, *s … na* = von … auf, *u odnosu na* = im Vergleich zu. **Prozent vs. Prozentpunkt:** 10 % → 12 % = *za dva procentna poena* (= um 20 %). **Annäherung:** *oko, gotovo, nešto više od, tek* (enttäuschend), *čak* (überraschend), *svaki treći*. **Grad:** *neznatno < blago < umjereno < znatno < drastično*. Mengen + Genitiv; *većina* meist mit Singular.',
      '**Değişim:** *porast/rast, povećanje* – *pad, smanjenje* – *stagnacija*; fiiller *porasti, pasti, udvostručiti se, prepoloviti se, stagnirati*. **Edatlar:** *za* = fark, *na* = yeni düzey, *s … na* = …’den …’e, *u odnosu na* = …’e göre. **Yüzde – yüzde puan:** %10 → %12 = *za dva procentna poena* (= %20). **Yaklaşık:** *oko, gotovo, nešto više od, tek* (hayal kırıklığı), *čak* (şaşkınlık), *svaki treći*. **Derece:** *neznatno < blago < umjereno < znatno < drastično*. Miktarlar + -in hâli; *većina* genellikle tekil fiille.',
    ],
    rules: [
      ['za vs. na // za vs. na // za – na', 'za = by (difference), na = to (new level). // za = um, na = auf. // za = kadar (fark), na = …’e (yeni düzey).', [['Izvoz je porastao za trećinu, na 1,2 milijarde.', 'Exports rose by a third, to 1.2 billion. // Der Export stieg um ein Drittel auf 1,2 Milliarden. // İhracat üçte bir artarak 1,2 milyara çıktı.']]],
      ['Percentage points // Prozentpunkte // Yüzde puan', 'Differences between percentages are given in procentni poeni. // Differenzen zwischen Prozentwerten in Prozentpunkten. // Yüzdeler arası fark yüzde puanla verilir.', [['Izlaznost je pala s 54 na 50 posto, odnosno za četiri procentna poena.', 'Turnout fell from 54 to 50 per cent, i.e. by four percentage points. // Die Wahlbeteiligung sank um vier Prozentpunkte. // Katılım yüzde 54’ten 50’ye, yani dört yüzde puan düştü.']]],
    ],
    mist: [
      ['Plate su porasle na 5 % (meaning: by 5 %)', 'Plate su porasle za 5 %.', 'za = difference, na = new level. // za = Differenz. // za = fark.'],
      ['Nezaposlenost je pala za dva posto (from 18 % to 16 %)', 'Nezaposlenost je pala za dva procentna poena.', 'Use percentage points for differences between percentages. // Prozentpunkte verwenden. // Yüzde puan kullanın.'],
    ],
    x: [
      Z('fill_blank', 'Cijena je porasla s 2 ___ 3 KM, dakle za 50 %.', ['na :: na,za,od'], 'The price rose from 2 to 3 KM, i.e. by 50 %. // Der Preis stieg von 2 auf 3 KM. // Fiyat 2’den 3 KM’ye çıktı.'),
      C('correct_sentence_selection', 'Which expresses surprise at a high number? // Was drückt Erstaunen aus? // Hangisi yüksek sayıya şaşkınlık bildirir?', ['Na protest je došlo čak dvadeset hiljada ljudi.', 'Na protest je došlo tek dvadeset ljudi.', 'Na protest je došlo oko dvadeset ljudi.'], 0),
      O('sentence_ordering', 'Order from weakest to strongest. // Von schwach nach stark. // Zayıftan güçlüye.', 'neznatno || blago || umjereno || znatno || drastično'),
    ],
    rel: ['bs-g-numbers-statistics', 'bs-g-nominalisation', 'bs-g-academic-style', 'bs-g-hedging'],
  },
  {
    id: 'bs-g-concessive-advanced', level: 'C1', cat: 'syntax',
    t: 'Advanced concession: ma koliko, ma kako, makar, i pored toga što, bez obzira na // Erweiterte Konzessivsätze // İleri düzey ödünleme',
    e: [
      '**Beyond *iako* and *mada*:**\n\n| form | meaning | example |\n|---|---|---|\n| *ma koliko (god) + present* | however much | *Ma koliko se trudio, ne uspijeva.* |\n| *ma kako / ma ko / ma gdje* | however / whoever / wherever | *Ma kako to zvučalo, istina je.* |\n| *makar (i) + present/perfect* | even if | *Uradit ću to, makar ostao sam.* |\n| *i pored toga što / uprkos tome što* | despite the fact that | *Uprkos tome što je kasno, nastavljamo.* |\n| *bez obzira na + acc. / bez obzira (na to) da li* | regardless of | *Bez obzira na ishod, ponosni smo.* |\n| *pa ipak / ipak / svejedno* | and yet | *Bilo je teško. Pa ipak, uspjeli smo.* |\n\n*Ma* + question word is emphatic and common in essays; *god* can be added (*ma koliko god*). The conditional gives a hypothetical concession: *Ma koliko to bilo skupo, isplatilo bi se.*\n\n**In argumentation**, concession prepares a counter-argument: *Iako je tačno da …, ipak treba imati u vidu …*',
      '**Über *iako/mada* hinaus:** *ma koliko (god)* = wie sehr auch, *ma kako/ko/gdje* = wie/wer/wo auch immer, *makar (i)* = selbst wenn, *i pored toga što / uprkos tome što* = obwohl, trotz der Tatsache, *bez obzira na* = unabhängig von, *pa ipak / svejedno* = und doch. Mit Konditional hypothetisch: *Ma koliko to bilo skupo, isplatilo bi se.* In Argumenten: Einräumen, dann Gegenargument: *Iako je tačno da …, ipak …*',
      '***iako/mada*’nın ötesi:** *ma koliko (god)* = ne kadar … -se de, *ma kako/ko/gdje* = nasıl/kim/nerede olursa olsun, *makar (i)* = … -se bile, *i pored toga što / uprkos tome što* = -e rağmen, *bez obzira na* = … ne olursa olsun, *pa ipak / svejedno* = yine de. Şart kipiyle varsayımsal: *Ma koliko to bilo skupo, isplatilo bi se.* Tartışmada önce kabul, sonra karşı argüman: *Iako je tačno da …, ipak …*',
    ],
    rules: [
      ['ma + question word // ma + Fragewort // ma + soru sözcüğü', 'Emphatic “however / whatever”. // Emphatisch „wie … auch immer“. // Vurgulu “ne … olursa olsun”.', [['Ma ko bio na vlasti, problemi ostaju isti.', 'Whoever is in power, the problems stay the same. // Wer auch immer regiert … // Kim iktidarda olursa olsun sorunlar aynı kalıyor.']]],
      ['Concede, then counter // Einräumen, dann widersprechen // Kabul et, sonra karşı çık', 'Iako je tačno da … , ipak … // Iako … , ipak … // Iako … , ipak …', [['Iako je tačno da je mjera skupa, ipak treba imati u vidu dugoročne uštede.', 'Although it is true that the measure is expensive, the long-term savings should be borne in mind. // Zwar ist die Maßnahme teuer, doch … // Önlemin pahalı olduğu doğru olsa da uzun vadeli tasarruflar göz önünde tutulmalı.']]],
    ],
    mist: [
      ['Uprkos što je kasno …', 'Uprkos tome što je kasno …', 'uprkos needs tome before što. // uprkos tome što. // uprkos tome što şeklinde.'],
      ['Iako je kiša, ali smo izašli.', 'Iako je padala kiša, izašli smo.', 'Do not combine iako with ali. // iako nicht mit ali kombinieren. // iako ile ali birlikte kullanılmaz.'],
    ],
    x: [
      C('correct_sentence_selection', WHICH, ['Ma koliko se trudila, nije mogla zaspati.', 'Ma koliko se trudila, ali nije mogla zaspati.', 'Ma koliko trudila, nije mogla zaspati se.'], 0),
      Z('fill_blank', 'Bez ___ na ishod, ponosni smo na tim.', ['obzira :: obzira,obzir,obzirom'], 'Regardless of the outcome, we are proud of the team. // Unabhängig vom Ergebnis … // Sonuç ne olursa olsun …'),
      I('sentence_transformation', 'Rewrite with “uprkos tome što”: “Iako je bio umoran, nastavio je.” // Umformen. // Dönüştürün.', 'Uprkos tome što je bio umoran, nastavio je.'),
    ],
    rel: ['bs-g-concessive-clauses', 'bs-g-argument-structure', 'bs-g-complex-subordination', 'bs-g-conditional-past'],
  },
  {
    id: 'bs-g-dramatic-dialogue', level: 'C1', cat: 'style',
    t: 'Dramatic text: replika, didaskalija, monolog – language on stage // Dramensprache // Dram dili',
    e: [
      '**The parts of a play text:**\n\n| term | meaning |\n|---|---|\n| *replika* | a character’s line |\n| *didaskalija* (*scenska uputa*) | stage direction, usually in italics or brackets, in the present tense |\n| *monolog / solilokvij* | long speech / speech to oneself |\n| *dijalog* | exchange of lines |\n| *čin, scena / prizor* | act, scene |\n\n**Stage directions** use the present tense and short, often verbless phrases: *(Ulazi Hana. Tišina.)*, *(gleda kroz prozor)*, *(tiho, za sebe)*. Entrances and exits: *ulazi / izlazi*, *odlazi*, *zavjesa pada*.\n\n**Spoken effect in lines:** ellipsis (*– A ti? – Ja ništa.*), interruptions marked with a dash or three dots, vocatives (*Majko!*), particles (*ma, pa, eto, de*), questions answered with questions. Subtext – what is not said – is often more important than what is said.\n\nWhen **analysing** drama, quote briefly and name the effect: *Kratke replike stvaraju napetost.*',
      '**Bestandteile:** *replika* (Replik), *didaskalija / scenska uputa* (Regieanweisung, Präsens, kurz: *(Ulazi Hana. Tišina.)*), *monolog*, *dijalog*, *čin, scena*. Auf- und Abtritte: *ulazi / izlazi*, *zavjesa pada*. In Repliken: Ellipsen, Unterbrechungen (– …), Vokative, Partikeln (*ma, pa, eto*), Subtext. Analyse: kurz zitieren und Wirkung nennen.',
      '**Bölümler:** *replika* (replik), *didaskalija / scenska uputa* (sahne yönergesi, şimdiki zaman, kısa: *(Ulazi Hana. Tišina.)*), *monolog*, *dijalog*, *čin, scena*. Giriş-çıkış: *ulazi / izlazi*, *zavjesa pada*. Repliklerde: eksiltme, kesinti (– …), seslenme, ilgeçler (*ma, pa, eto*), alt metin. Çözümlemede kısa alıntı ve etki.',
    ],
    rules: [
      ['Stage directions in the present // Regieanweisungen im Präsens // Sahne yönergesi şimdiki zamanda', 'Short, present tense, often without subject. // Kurz, Präsens. // Kısa, şimdiki zaman.', [['(Sjeda. Dugo šuti. Onda naglo ustaje.)', '(Sits down. Is silent for a long time. Then suddenly stands up.) // (Setzt sich. Schweigt lange. Steht plötzlich auf.) // (Oturur. Uzun süre susar. Sonra aniden kalkar.)']]],
      ['Ellipsis and interruption // Ellipse und Unterbrechung // Eksiltme ve kesinti', 'Lines are often incomplete. // Repliken oft unvollständig. // Replikler çoğu zaman eksik.', [['– Ti si znao, zar ne? – Ja… nisam… – Znao si!', '– You knew, didn’t you? – I… didn’t… – You knew! // – Du wusstest es, oder? – Ich… nicht… – Du wusstest es! // – Biliyordun, değil mi? – Ben… hayır… – Biliyordun!']]],
    ],
    mist: [
      ['(Hana je ušla i sjela je.) – past tense in a stage direction', '(Hana ulazi i sjeda.)', 'Stage directions use the present tense. // Präsens. // Şimdiki zaman.'],
      ['Writing every line as a full, formal sentence', '– Kad? – Sutra. – Sigurno?', 'Real dialogue is elliptical. // Dialoge sind elliptisch. // Diyalog eksiltilidir.'],
    ],
    x: [
      C('correct_sentence_selection', 'Which is a correct stage direction? // Welche Regieanweisung ist korrekt? // Hangisi doğru sahne yönergesi?', ['(Otvara prozor i dugo gleda van.)', '(Otvorila je prozor i dugo gledala van.)', '(Otvorit će prozor.)'], 0),
      M('word_matching', [['replika', 'rečenica jednog lika'], ['didaskalija', 'scenska uputa'], ['monolog', 'dugačak govor jednog lika'], ['čin', 'veći dio drame']], { i: 'Match. // Ordne zu. // Eşleştirin.' }),
      I('sentence_transformation', 'Make it a stage direction: “Marko je izašao i zalupio vratima.” // Als Regieanweisung: // Sahne yönergesine çevirin:', '(Marko izlazi i zalupi vratima.)|(Marko izlazi, zalupivši vratima.)|Marko izlazi i zalupi vratima.'),
    ],
    rel: ['bs-g-literary-style', 'bs-g-colloquial-style', 'bs-g-register-styles', 'bs-g-narrative-perspective'],
  },
  {
    id: 'bs-g-false-friends', level: 'C1', cat: 'vocabulary',
    t: 'False friends and calques: simpatičan, eventualno, aktuelan, ordinacija … // Falsche Freunde und Lehnübersetzungen // Yanıltıcı benzer sözcükler ve öykünmeler',
    e: [
      '**False friends** look like words in English, German or Turkish but mean something else:\n\n| Bosnian | means | not |\n|---|---|---|\n| *simpatičan* | nice, likeable | sympathetic (= *saosjećajan*) |\n| *eventualno* | possibly, if need be | eventually (= *na kraju*) |\n| *aktuelan* | current, topical | actual (= *stvaran*) |\n| *ordinacija* | doctor’s surgery | ordination |\n| *gimnazija* | academic secondary school | gym (= *teretana*) |\n| *kompozicija (voza)* | train set | only composition |\n| *rezervisan* | reserved (booked) **and** reserved (shy) | — |\n| *dekan* | dean of a faculty | — |\n| *kompletan* | complete, whole | — |\n\n**German traps:** German *Rat* (advice) vs. Bosnian *rat* (war); German *Akademiker* (graduate) vs. Bosnian *akademik* (member of an academy of sciences).\n\n**Calques** (*kalkovi*) copy foreign structures: *napraviti smisla* (← make sense) instead of *imati smisla*; *uzeti mjesto* (← take place) instead of *održati se*; *na kraju dana* (← at the end of the day) instead of *u konačnici*. Some calques are accepted (*neboder* ← skyscraper); in formal texts editors usually correct the newer ones.',
      '**Falsche Freunde:** *simpatičan* = nett (nicht mitfühlend), *eventualno* = möglicherweise (nicht schließlich), *aktuelan* = aktuell (nicht tatsächlich), *ordinacija* = Arztpraxis, *gimnazija* = Gymnasium (nicht Fitnessstudio – *teretana*). Deutsche Fallen: *Gift* ≠ *gift*, *Rat* ≠ *rat* (Krieg). **Lehnübersetzungen:** *napraviti smisla* statt *imati smisla*, *uzeti mjesto* statt *održati se*, *na kraju dana* statt *u konačnici*; manche sind akzeptiert (*neboder*).',
      '**Yanıltıcı benzerler:** *simpatičan* = sevimli (şefkatli değil), *eventualno* = belki, gerekirse (sonunda değil), *aktuelan* = güncel (gerçek değil), *ordinacija* = muayenehane, *gimnazija* = lise (spor salonu değil – *teretana*). Türkçe kökenli sözcüklerde de anlam kayması olabilir: *ćeif/ćejf* = keyif ama daha çok “istek, kapris”; *sevdah* = özlem, aşk acısı. **Öykünmeler:** *napraviti smisla* yerine *imati smisla*, *uzeti mjesto* yerine *održati se*, *na kraju dana* yerine *u konačnici*.',
    ],
    rules: [
      ['eventualno ≠ eventually // eventualno ≠ eventuell? // eventualno', 'eventualno = possibly / if necessary. // eventualno = eventuell, gegebenenfalls. // eventualno = belki, gerekirse.', [['Eventualno možemo pomjeriti sastanak na petak.', 'We could possibly move the meeting to Friday. // Eventuell können wir das Treffen auf Freitag verschieben. // Gerekirse toplantıyı cumaya alabiliriz.']]],
      ['Calques in formal style // Lehnübersetzungen im formellen Stil // Resmî üslupta öykünmeler', 'Prefer the established expression. // Etablierten Ausdruck bevorzugen. // Yerleşik ifadeyi tercih edin.', [['Konferencija će se održati u Mostaru. (not: uzet će mjesto)', 'The conference will take place in Mostar. // Die Konferenz findet in Mostar statt. // Konferans Mostar’da yapılacak.']]],
    ],
    mist: [
      ['On je vrlo simpatičan prema žrtvama. (= sympathetic)', 'On je vrlo saosjećajan prema žrtvama.', 'simpatičan = likeable. // simpatičan = sympathisch. // simpatičan = sevimli.'],
      ['To ne pravi smisla.', 'To nema smisla.', 'Calque of “make sense”. // Lehnübersetzung. // Öykünme.'],
    ],
    x: [
      C('vocabulary_in_context', '“He eventually agreed.” = On je ___ pristao.', ['na kraju', 'eventualno', 'aktuelno'], 0),
      C('correct_sentence_selection', WHICH, ['Sastanak će se održati u ponedjeljak.', 'Sastanak će uzeti mjesto u ponedjeljak.', 'Sastanak će napraviti mjesto u ponedjeljak.'], 0),
      M('word_matching', [['simpatičan', 'drag, prijatan'], ['aktuelan', 'savremen, trenutno važan'], ['ordinacija', 'ljekarska prostorija'], ['gimnazija', 'opća srednja škola']], { i: 'Match the word and its real meaning. // Ordne die wirkliche Bedeutung zu. // Gerçek anlamıyla eşleştirin.' }),
    ],
    rel: ['bs-g-register-styles', 'bs-g-word-formation-advanced', 'bs-g-standard-variants', 'bs-g-idioms'],
  },
  {
    id: 'bs-g-slang', level: 'C1', cat: 'vocabulary',
    t: 'Urban slang: raja, faca, kul, brate, guba, haman – recognising and placing it // Jugend- und Stadtslang // Kent argosu',
    e: [
      '**Slang (*sleng, žargon*) is for recognising first, using second.** Typical Sarajevo / BiH urban words:\n\n| slang | neutral | note |\n|---|---|---|\n| *raja* | društvo, prijatelji | very common, warm |\n| *jaran, jarane* | prijatelj | vocative *jarane* |\n| *faca* | važna / poznata osoba | also “face” |\n| *kul* | super, dobro | from English |\n| *brate, buraz* | (address to a friend) | filler |\n| *guba* | odlično | Sarajevo, youth |\n| *haman* | skoro | Turkish origin |\n| *ćale, keva* | otac, majka | familiar, can sound rough |\n| *lova, pare* | novac | |\n| *fora* | šala, trik | *to je fora* = that’s the trick |\n| *smor* | dosada | *Kakav smor!* |\n\n**Features:** English loans (*kul, sorry, lajk*), Turkish loans (*haman, džaba, merak*), shortening (*profa* ← profesor), vocatives and fillers (*bona, brate, ba*). Slang changes quickly and differs by city and generation.\n\n**Register rule:** slang signals closeness and group identity. In formal writing it is replaced by neutral words; in quotations it is kept and marked with quotation marks.',
      '**Slang erst erkennen, dann vorsichtig benutzen.** Typische Wörter: *raja* (Leute, Freunde), *jaran* (Freund), *faca* (wichtige Person), *kul*, *brate*, *guba* (super), *haman* (fast), *ćale/keva* (Vater/Mutter, familiär), *lova/pare* (Geld), *fora* (Witz, Trick), *smor* (Langeweile). Merkmale: englische und türkische Lehnwörter, Kürzungen (*profa*), Füllwörter (*bona, ba*). Slang ändert sich schnell, regional verschieden. Formell neutral ersetzen; in Zitaten mit Anführungszeichen.',
      '**Argo önce tanınır, sonra dikkatle kullanılır.** Tipik sözcükler: *raja* (arkadaşlar), *jaran* (arkadaş), *faca* (önemli kişi), *kul*, *brate*, *guba* (harika), *haman* (neredeyse – Türkçe *hemen*’den), *ćale/keva* (baba/anne, samimi), *lova/pare* (para), *fora* (şaka, numara), *smor* (can sıkıntısı). Özellikler: İngilizce ve Türkçe alıntılar, kısaltmalar (*profa*), dolgu sözcükleri (*bona, ba*). Argo hızla değişir, bölgeye göre farklıdır. Resmî metinde tarafsız sözcük; alıntıda tırnak içinde.',
    ],
    rules: [
      ['Slang → neutral // Slang → neutral // Argo → tarafsız', 'Translate slang into the standard for formal texts. // In Standardsprache übertragen. // Resmî metin için standarda çevirin.', [['„Raja je bila guba.“ → Društvo je bilo odlično.', '“The crowd was awesome.” → The company was excellent. // „Die Leute waren super.“ // “Ekip harikaydı.”']]],
      ['Quoting slang // Slang zitieren // Argo alıntılama', 'Keep and mark it in reports. // In Berichten markieren. // Raporda işaretleyin.', [['Mladi ispitanici koncert su opisali kao „gubu“.', 'Young respondents described the concert as “awesome”. // Junge Befragte nannten das Konzert „guba“. // Genç katılımcılar konseri “guba” diye tanımladı.']]],
    ],
    mist: [
      ['Poštovani profesore, haman sam završio rad, kul?', 'Poštovani profesore, rad sam skoro završio. Da li Vam odgovara da ga pošaljem sutra?', 'Slang is out of place in formal emails. // Slang passt nicht in formelle E-Mails. // Argo resmî e-postada yersizdir.'],
      ['Using ćale/keva with strangers about their parents', 'Vaš otac / Vaša majka', 'Can sound disrespectful. // Kann respektlos wirken. // Saygısız görünebilir.'],
    ],
    x: [
      M('word_matching', [['raja', 'društvo'], ['haman', 'skoro'], ['lova', 'novac'], ['smor', 'dosada']], { i: 'Match slang and neutral. // Slang ↔ neutral. // Argo ↔ tarafsız.' }),
      C('scenario_decision', 'Where is “Kakav smor, brate!” appropriate? // Wo passt das? // Nerede uygun?', ['chatting with a friend after a boring lecture // mit einem Freund nach einer Vorlesung // sıkıcı bir dersten sonra arkadaşla sohbet', 'in a seminar paper // in einer Seminararbeit // seminer ödevinde', 'in a letter to a ministry // im Brief an ein Ministerium // bakanlığa mektupta'], 0),
      I('sentence_transformation', 'Neutral: “Ćale mi je dao lovu za koncert.” // Neutral: // Tarafsız:', 'Otac mi je dao novac za koncert.|Otac mi je dao novac za koncert.'),
    ],
    rel: ['bs-g-colloquial-style', 'bs-g-register-styles', 'bs-g-neologisms', 'bs-g-vocative'],
  },
  {
    id: 'bs-g-neologisms', level: 'C1', cat: 'vocabulary',
    t: 'Neologisms and digital vocabulary: guglati, lajkati, šerati, onlajn – adaptation of loanwords // Neologismen // Yeni sözcükler',
    e: [
      '**New words enter Bosnian mainly from English** and are adapted to Bosnian grammar:\n\n| loan | adaptation | aspect / forms |\n|---|---|---|\n| google | *guglati* | *guglam, guglaju*; perf. *izguglati* |\n| like | *lajkati / lajkovati* | perf. *lajknuti*; noun *lajk* |\n| share | *šerati / šerovati* | perf. *šerovati*, noun *šer* |\n| post | *postati, postovati* | noun *post, objava* |\n| online | *onlajn* (adj./adv., indeclinable) | *onlajn nastava* |\n| hashtag | *heštag* | |\n| influencer | *influenser / influenserica* | |\n\n**Verb suffixes:** *-ati, -irati, -ovati* (*-ovati/-irati* often feel more formal); single-act perfectives with *-nuti* (*lajknuti*) or prefixes (*izguglati, podijeliti*).\n\n**Spelling:** adapted spelling (*onlajn, mejl, heštag*) is usual in Bosnian; the original spelling (*online, e-mail*) is also seen, especially in technical texts. Be consistent within one text.\n\n**Domestic alternatives** exist and are preferred in formal style: *objava* (post), *podijeliti* (share), *preuzeti* (download), *pretraživati* (search), *korisnički račun* (account).',
      '**Neue Wörter kommen vor allem aus dem Englischen** und werden angepasst: *guglati* (perf. *izguglati*), *lajkati/lajkovati* (perf. *lajknuti*), *šerati/šerovati*, *onlajn* (unveränderlich), *heštag*, *influenser/influenserica*. Suffixe *-ati, -irati, -ovati*; Einmaligkeit mit *-nuti*. Schreibung meist angepasst (*mejl, onlajn*), Original auch möglich – im Text einheitlich. Formell heimische Wörter bevorzugen: *objava, podijeliti, preuzeti, pretraživati*.',
      '**Yeni sözcükler çoğunlukla İngilizceden gelir** ve dilbilgisine uyarlanır: *guglati* (bitmişlik *izguglati*), *lajkati/lajkovati* (*lajknuti*), *šerati/šerovati*, *onlajn* (çekimsiz), *heštag*, *influenser/influenserica*. Ekler *-ati, -irati, -ovati*; tek seferlik *-nuti*. Yazım genellikle uyarlanmış (*mejl, onlajn*), özgün yazım da görülür – metin içinde tutarlı olun. Resmî üslupta yerli karşılıklar: *objava, podijeliti, preuzeti, pretraživati*.',
    ],
    rules: [
      ['Adapting verbs // Verben anpassen // Fiil uyarlama', 'Loan verbs conjugate like native verbs. // Lehnverben werden normal konjugiert. // Alıntı fiiller normal çekimlenir.', [['Izguglala sam adresu i lajknula njihovu stranicu.', 'I googled the address and liked their page. // Ich habe die Adresse gegoogelt und ihre Seite geliked. // Adresi googleladım ve sayfalarını beğendim.']]],
      ['Formal alternatives // Formelle Alternativen // Resmî karşılıklar', 'Prefer native words in official texts. // In Amtstexten heimische Wörter. // Resmî metinlerde yerli sözcükler.', [['Korisnici mogu podijeliti objavu na društvenim mrežama.', 'Users can share the post on social networks. // Nutzer können den Beitrag teilen. // Kullanıcılar gönderiyi sosyal ağlarda paylaşabilir.']]],
    ],
    mist: [
      ['Juče sam lajkala tri postova.', 'Juče sam lajkala tri posta.', 'Loan nouns decline: tri posta (paucal). // Lehnwörter werden dekliniert. // Alıntı isimler çekimlenir.'],
      ['Mixing online and onlajn in one text', 'Choose one spelling and keep it.', 'Be consistent. // Einheitlich schreiben. // Tutarlı olun.'],
    ],
    x: [
      Z('fill_blank', 'Nisam znao odgovor, pa sam ga ___.', ['izguglao :: izguglao,guglam,guglati'], 'I didn’t know the answer, so I googled it. // Ich habe es gegoogelt. // Cevabı bilmiyordum, googleladım.'),
      M('word_matching', [['šerati', 'podijeliti'], ['post', 'objava'], ['daunloudovati', 'preuzeti'], ['guglati', 'pretraživati']], { i: 'Match the loan and the native word. // Lehnwort ↔ heimisch. // Alıntı ↔ yerli.' }),
      C('correct_sentence_selection', 'Which fits an official university notice? // Was passt in eine offizielle Mitteilung? // Resmî bir duyuruya hangisi uyar?', ['Obavijest je objavljena na web-stranici fakulteta.', 'Obavijest je postovana na sajtu, šerajte!', 'Lajknite obavijest, raja.'], 0),
    ],
    rel: ['bs-g-word-formation-advanced', 'bs-g-slang', 'bs-g-colloquial-style', 'bs-g-aspect-advanced'],
  },
  {
    id: 'bs-g-idioms', level: 'C1', cat: 'vocabulary',
    t: 'Idioms at C1: ni luk jeo ni luk mirisao, praviti se lud, prodavati maglu … // Redewendungen // Deyimler',
    e: [
      '**Idioms (*frazemi*) have fixed form and figurative meaning.** A selection of common ones:\n\n| idiom | meaning |\n|---|---|\n| *ni luk jeo ni luk mirisao* | to pretend to have nothing to do with it |\n| *praviti se lud (Englez)* | to play dumb |\n| *prodavati maglu* | to make empty promises |\n| *kupiti mačka u vreći* | to buy a pig in a poke |\n| *nositi vodu na tuđi mlin* | to work for someone else’s benefit |\n| *otići bez traga* | to vanish without trace |\n| *biti na konju* | to be in a good position (to have made it) |\n| *pasti s Marsa* | to be completely out of touch |\n| *ne vidjeti dalje od nosa* | to be short-sighted |\n| *gledati kroz prste* | to turn a blind eye |\n| *ispasti magarac* | to end up looking like a fool |\n\n**Grammar:** idioms conjugate (*pravio se lud, prave se ludi*), but the word order and lexical content stay fixed: not *ni bijeli luk jeo*.\n\n**Style:** idioms enliven journalism, columns and speech; in academic writing they are rare. Irony often relies on idioms: *Baš su nam prodali maglu.*',
      '**Redewendungen (*frazemi*)** haben feste Form und übertragene Bedeutung: *ni luk jeo ni luk mirisao* (so tun, als habe man nichts damit zu tun), *praviti se lud* (sich dumm stellen), *prodavati maglu* (leere Versprechen machen), *kupiti mačka u vreći* (die Katze im Sack kaufen), *nositi vodu na tuđi mlin* (jemandem in die Hände spielen), *gledati kroz prste* (ein Auge zudrücken), *pasti s Marsa* (völlig ahnungslos sein). Sie werden konjugiert, aber Wortlaut fest. Lebendig in Journalismus und Rede, selten in Wissenschaft.',
      '**Deyimler (*frazemi*)** kalıplaşmış ve mecazidir: *ni luk jeo ni luk mirisao* (hiçbir şeyden haberi yokmuş gibi davranmak), *praviti se lud* (aptalı oynamak), *prodavati maglu* (boş vaatlerde bulunmak), *kupiti mačka u vreći* (çuval içinde kedi almak), *nositi vodu na tuđi mlin* (başkasının değirmenine su taşımak), *gledati kroz prste* (göz yummak), *pasti s Marsa* (dünyadan habersiz olmak). Fiil çekimlenir ama sözcükler sabittir. Gazetecilik ve konuşmada canlıdır, akademik dilde nadirdir.',
    ],
    rules: [
      ['Fixed form, variable inflection // Feste Form, flektierbar // Sabit biçim, çekimli', 'The verb changes, the rest does not. // Das Verb ändert sich. // Fiil değişir, gerisi değil.', [['Svi su se pravili ludi kad je stigao račun.', 'Everybody played dumb when the bill came. // Alle stellten sich dumm, als die Rechnung kam. // Hesap gelince herkes aptalı oynadı.']]],
      ['Idioms and irony // Redewendungen und Ironie // Deyim ve ironi', 'Idioms often carry an evaluative tone. // Oft wertend. // Çoğu zaman değerlendirici.', [['Obećali su autoput do kraja godine – prodaju maglu, kao i uvijek.', 'They promised a motorway by the end of the year – selling hot air, as always. // Sie verkaufen leere Versprechen. // Yıl sonuna kadar otoyol sözü verdiler – her zamanki gibi boş vaat.']]],
    ],
    mist: [
      ['Ni bijeli luk jeo ni luk mirisao.', 'Ni luk jeo ni luk mirisao.', 'Do not change the words of an idiom. // Wortlaut nicht ändern. // Deyimin sözcükleri değiştirilmez.'],
      ['Using idioms in a scientific abstract', 'Use neutral wording: Rezultati nisu ispunili očekivanja.', 'Register mismatch. // Registerbruch. // Üslup uyumsuzluğu.'],
    ],
    x: [
      M('word_matching', [['prodavati maglu', 'davati prazna obećanja'], ['gledati kroz prste', 'tolerisati nešto što ne bi trebalo'], ['pasti s Marsa', 'ne znati šta se dešava'], ['kupiti mačka u vreći', 'kupiti nešto bez provjere']], { i: 'Match idiom and meaning. // Ordne zu. // Eşleştirin.' }),
      Z('fill_blank', 'Kad je direktor pitao ko je pokvario printer, Damir se pravio ___.', ['lud :: lud,lukav,lijen'], 'When the director asked who broke the printer, Damir played dumb. // Damir stellte sich dumm. // Damir aptalı oynadı.'),
      C('correct_sentence_selection', WHICH, ['On ni luk jeo ni luk mirisao.', 'On ni luk jede ni luk miriše bijeli.', 'On luk jeo i luk mirisao ni.'], 0),
    ],
    rel: ['bs-g-idioms-intro', 'bs-g-wordplay', 'bs-g-stylistic-devices', 'bs-g-colloquial-style'],
  },
  {
    id: 'bs-g-diplomatic-language', level: 'C1', cat: 'style',
    t: 'Diplomatic language: izražavamo zabrinutost, pozdravljamo, pozivamo sve strane … // Diplomatische Sprache // Diplomatik dil',
    e: [
      '**Diplomatic statements** are impersonal, nominal and carefully graded.\n\n| function | formula |\n|---|---|\n| welcome | *Pozdravljamo odluku …*, *sa zadovoljstvom primamo k znanju …* |\n| concern (mild → strong) | *primamo k znanju* → *izražavamo zabrinutost* → *izražavamo duboku zabrinutost* → *oštro osuđujemo* |\n| appeal | *Pozivamo sve strane da …*, *apelujemo na …* |\n| commitment | *Ostajemo posvećeni …*, *potvrđujemo opredijeljenost …* |\n| cooperation | *jačanje saradnje*, *produbljivanje odnosa*, *dobrosusjedski odnosi* |\n\n**Grammar:** first person plural (*mi* of the institution), verbal nouns (*jačanje, unapređenje, provođenje*), passive and impersonal forms (*dogovoreno je*), present tense for performative acts (*pozdravljamo* = we hereby welcome).\n\n**Reading between the lines:** *otvoren i iskren razgovor* often signals disagreement; *konstruktivan razgovor* – progress without agreement; the absence of a word (e.g. no *pozdravljamo*) is itself a message.',
      '**Diplomatische Erklärungen** sind unpersönlich, nominal und fein abgestuft: *Pozdravljamo …* (wir begrüßen), *primamo k znanju* → *izražavamo (duboku) zabrinutost* → *oštro osuđujemo*; Appelle *Pozivamo sve strane da …*; Bekenntnis *Ostajemo posvećeni …*; *jačanje saradnje, dobrosusjedski odnosi*. Grammatik: institutionelles „wir“, Verbalsubstantive, performatives Präsens. Zwischen den Zeilen: *otvoren i iskren razgovor* = Meinungsverschiedenheit.',
      '**Diplomatik açıklamalar** kişisiz, isim ağırlıklı ve dikkatle derecelendirilmiştir: *Pozdravljamo …* (memnuniyetle karşılıyoruz), *primamo k znanju* → *izražavamo (duboku) zabrinutost* → *oštro osuđujemo*; çağrı *Pozivamo sve strane da …*; bağlılık *Ostajemo posvećeni …*; *jačanje saradnje, dobrosusjedski odnosi*. Dilbilgisi: kurumsal “biz”, fiilden isimler, edimsel şimdiki zaman. Satır arası: *otvoren i iskren razgovor* = görüş ayrılığı.',
    ],
    rules: [
      ['Graded concern // Abgestufte Besorgnis // Derecelendirilmiş endişe', 'Choose the right intensity. // Richtige Intensität wählen. // Doğru yoğunluğu seçin.', [['Izražavamo duboku zabrinutost zbog najnovijih događaja i pozivamo sve strane na uzdržanost.', 'We express deep concern about the latest events and call on all sides to show restraint. // Wir äußern tiefe Besorgnis und rufen alle Seiten zur Zurückhaltung auf. // Son olaylardan derin endişe duyuyor ve tüm tarafları itidale çağırıyoruz.']]],
      ['Performative present // Performatives Präsens // Edimsel şimdiki zaman', 'The statement itself is the act. // Die Äußerung ist die Handlung. // Söz eylemin kendisidir.', [['Pozdravljamo potpisivanje sporazuma.', 'We welcome the signing of the agreement. // Wir begrüßen die Unterzeichnung. // Anlaşmanın imzalanmasını memnuniyetle karşılıyoruz.']]],
    ],
    mist: [
      ['Mi smo jako ljuti na njih!', 'Izražavamo ozbiljnu zabrinutost zbog postupaka …', 'Emotional language is avoided. // Emotionale Sprache vermeiden. // Duygusal dilden kaçınılır.'],
      ['Pozivamo sve strane za dijalog.', 'Pozivamo sve strane na dijalog. / … da nastave dijalog.', 'pozivati na + acc. or da-clause. // pozivati na + Akk. // pozivati na + -i hâli.'],
    ],
    x: [
      O('sentence_ordering', 'Order from mildest to strongest. // Von mild nach stark. // En yumuşaktan en serte.', 'Primamo k znanju … || Izražavamo zabrinutost … || Izražavamo duboku zabrinutost … || Oštro osuđujemo …'),
      Z('fill_blank', 'Pozivamo sve strane ___ dijalog.', ['na :: na,za,u'], 'We call on all sides to engage in dialogue. // Wir rufen zum Dialog auf. // Tüm tarafları diyaloğa çağırıyoruz.'),
      C('contextual_vocabulary', 'After a meeting: “Razgovor je bio otvoren i iskren.” What does it usually suggest? // Was bedeutet das meist? // Genellikle ne anlama gelir?', ['there were disagreements // es gab Differenzen // görüş ayrılıkları vardı', 'everything was agreed // alles war einig // her konuda uzlaşıldı', 'the meeting was cancelled // abgesagt // toplantı iptal edildi'], 0),
    ],
    rel: ['bs-g-nominalisation', 'bs-g-formal-register', 'bs-g-administrative-style', 'bs-g-hedging'],
  },
  {
    id: 'bs-g-rhetoric', level: 'C1', cat: 'style',
    t: 'Rhetoric: ethos, logos, patos; anafora, gradacija, retoričko pitanje, trikolon // Rhetorik // Retorik',
    e: [
      '**Three appeals** (Aristotle): *etos* (credibility of the speaker), *logos* (arguments and evidence), *patos* (emotion).\n\n**Key figures:**\n\n| figure | Bosnian | example |\n|---|---|---|\n| anaphora | *anafora* | *Pamtimo… Pamtimo… Pamtimo…* |\n| climax | *gradacija* | *Molimo, tražimo, zahtijevamo.* |\n| rhetorical question | *retoričko pitanje* | *Zar to nije dovoljno?* |\n| tricolon | *trikolon* | *brže, jeftinije i sigurnije* |\n| antithesis | *antiteza* | *Ne pitajte šta drugi mogu, pitajte šta mi možemo.* |\n| litotes | *litota* | *nije loše* (= quite good) |\n\n**Structure of a speech:** *uvod* (address, hook – *Dame i gospodo…*), *izlaganje* (arguments), *pobijanje* (refuting objections), *zaključak* (appeal, return to the opening image).\n\n**Analysing rhetoric:** name the figure, quote briefly, explain the effect: *Anafora „Pamtimo…“ stvara ritam i naglašava kolektivno sjećanje.*\n\n**Academic presentations** use rhetoric sparingly: clear structure (*Prvo… Drugo… Na kraju…*), signposting (*Kao što je navedeno…*), a memorable final sentence.',
      '**Drei Überzeugungsmittel:** *etos*, *logos*, *patos*. **Figuren:** *anafora*, *gradacija* (Steigerung), *retoričko pitanje*, *trikolon*, *antiteza*, *litota*. **Redeaufbau:** *uvod* (Anrede, Aufhänger), *izlaganje*, *pobijanje* (Widerlegung), *zaključak*. **Analyse:** Figur nennen, kurz zitieren, Wirkung erklären. In wissenschaftlichen Vorträgen sparsam: klare Gliederung, Signalwörter (*Kao što je navedeno…*).',
      '**Üç ikna aracı:** *etos*, *logos*, *patos*. **Söz sanatları:** *anafora* (yineleme), *gradacija* (dereceleme), *retoričko pitanje*, *trikolon* (üçleme), *antiteza* (karşıtlık), *litota*. **Konuşma yapısı:** *uvod* (hitap, dikkat çekme), *izlaganje*, *pobijanje* (çürütme), *zaključak*. **Çözümleme:** sanatı adlandırın, kısa alıntı yapın, etkisini açıklayın. Akademik sunumlarda ölçülü kullanın.',
    ],
    rules: [
      ['Anaphora and climax // Anapher und Steigerung // Yineleme ve dereceleme', 'Repetition at the start; rising intensity. // Wiederholung am Anfang; Steigerung. // Başta tekrar; artan yoğunluk.', [['Tražili smo, molili smo, a na kraju smo zahtijevali.', 'We asked, we begged, and in the end we demanded. // Wir baten, flehten und forderten schließlich. // İstedik, yalvardık, sonunda talep ettik.']]],
      ['Signposting in presentations // Signalwörter im Vortrag // Sunumda yol gösterme', 'Make structure audible. // Struktur hörbar machen. // Yapıyı duyulur kılın.', [['Kao što je navedeno u uvodu, pitanje ima tri dimenzije. Prvo …', 'As stated in the introduction, the question has three dimensions. First … // Wie eingangs erwähnt … // Girişte belirtildiği gibi sorunun üç boyutu var. Birincisi …']]],
    ],
    mist: [
      ['Using five rhetorical questions in a row in an academic talk', 'One well-placed question, then evidence.', 'Overuse weakens credibility (etos). // Übermaß schwächt Glaubwürdigkeit. // Aşırı kullanım güvenilirliği zayıflatır.'],
      ['Naming a figure without explaining its effect', 'Anafora … naglašava …', 'Always state the effect. // Wirkung nennen. // Etkisini belirtin.'],
    ],
    x: [
      M('word_matching', [['anafora', 'ponavljanje riječi na početku rečenica'], ['gradacija', 'postepeno pojačavanje'], ['antiteza', 'suprotstavljanje pojmova'], ['litota', 'izricanje negacijom suprotnog („nije loše“)']], { i: 'Match the figure and its definition. // Ordne zu. // Eşleştirin.' }),
      K('word_categorization', [['etos // Ethos // etos', ['Kao ljekar s dvadeset godina iskustva …', 'Radim u ovoj zajednici cijeli život …']], ['logos // Logos // logos', ['Podaci pokazuju pad od 30 %.', 'Ako je A tačno, onda slijedi B.']], ['patos // Pathos // patos', ['Zamislite lice tog djeteta …', 'Zar nas nije stid?']]]),
      C('correct_sentence_selection', 'Which sentence contains a tricolon? // Welcher Satz enthält einen Trikolon? // Hangi cümlede üçleme var?', ['Rješenje je brže, jeftinije i sigurnije.', 'Rješenje je brže.', 'Rješenje je brže od starog.'], 0),
    ],
    rel: ['bs-g-persuasive-language', 'bs-g-stylistic-devices', 'bs-g-academic-style', 'bs-g-argument-structure'],
  },
];
