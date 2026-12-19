// B1 grammar topics, chapters 1–5
const { C, Z, I, O, M, K } = require('../x');
const FORM = 'Choose the correct form. // Wähle die richtige Form. // Doğru biçimi seçin.';

module.exports = [
  {
    id: 'bs-g-conditional-present', level: 'B1', cat: 'verbs',
    t: 'The present conditional (bih, bi, bismo …) // Der Konditional I (bih, bi, bismo …) // Şimdiki şart kipi (bih, bi, bismo …)',
    e: [
      'The conditional = the aorist of **biti** (bih, bi, bi, bismo, biste, bi) + the **l-participle** of the main verb (radio, radila, radili …). It expresses wishes, polite requests, advice and imagined situations (English *would*).\n\n| person | m. | f. |\n|---|---|---|\n| ja | išao bih | išla bih |\n| ti | išao bi | išla bi |\n| on/ona/ono | išao bi | išla bi / išlo bi |\n| mi | išli bismo | išle bismo |\n| vi | išli biste | išle biste |\n| oni/one/ona | išli bi | išle bi / išla bi |\n\nThe forms of **biti** are clitics: in second position (*Ja bih išao*, *Išao bih*), never first. In questions: *Bi li išao? Biste li mogli …?* Negation: *ne bih*, *ne bi* (written separately): *Ne bih to radila.*\n\nIn colloquial speech you also hear *bi* for all persons (*ja bi*), but the standard forms are bih / bismo / biste.',
      'Der Konditional = Aorist von **biti** (bih, bi, bi, bismo, biste, bi) + **l-Partizip** (radio, radila …). Er drückt Wünsche, höfliche Bitten, Ratschläge und gedachte Situationen aus (dt. *würde/hätte*).\n\n| Person | m. | f. |\n|---|---|---|\n| ja | išao bih | išla bih |\n| ti | išao bi | išla bi |\n| on/ona | išao bi | išla bi |\n| mi | išli bismo | išle bismo |\n| vi | išli biste | išle biste |\n| oni/one | išli bi | išle bi |\n\nDie Formen von biti sind Klitika (zweite Stelle): *Ja bih išao / Išao bih*. Frage: *Bi li išao? Biste li mogli …?* Verneinung: *ne bih* (getrennt). Umgangssprachlich hört man oft *ja bi*; Standard ist *bih*.',
      'Şart kipi = **biti** fiilinin aoristi (bih, bi, bi, bismo, biste, bi) + asıl fiilin **l-ortacı** (radio, radila …). Dilek, kibar rica, tavsiye ve hayalî durumları anlatır (Türkçe *-ardı/-erdi, -mak isterdim*).\n\n| kişi | eril | dişil |\n|---|---|---|\n| ja | išao bih | išla bih |\n| ti | išao bi | išla bi |\n| on/ona | išao bi | išla bi |\n| mi | išli bismo | išle bismo |\n| vi | išli biste | išle biste |\n| oni/one | išli bi | išle bi |\n\nbiti biçimleri klitiktir (ikinci sırada): *Ja bih išao / Išao bih*. Soru: *Bi li išao? Biste li mogli …?* Olumsuz: *ne bih* (ayrı yazılır). Günlük dilde *ja bi* duyulur; standart biçim *bih*’tir.',
    ],
    rules: [
      ['Form // Bildung // Yapılış', 'bih/bi/bismo/biste/bi + l-participle agreeing in gender and number. // bih/bi/bismo/biste/bi + l-Partizip (Genus, Numerus). // bih/bi/bismo/biste/bi + cinsiyet ve sayıca uyumlu l-ortacı.', [['Rado bismo došli.', 'We would gladly come. // Wir würden gern kommen. // Memnuniyetle gelirdik.'], ['Šta biste vi uradili?', 'What would you do? // Was würden Sie tun? // Siz ne yapardınız?']]],
      ['Uses // Gebrauch // Kullanım', 'Wishes (Volio bih …), polite requests (Biste li mogli …?), advice (Ja bih na tvom mjestu …), hypotheses (Kupila bih kuću). // Wünsche, Bitten, Ratschläge, Hypothesen. // Dilek, rica, tavsiye, varsayım.', [['Ja bih na tvom mjestu više spavala.', 'If I were you I’d sleep more. // An deiner Stelle würde ich mehr schlafen. // Senin yerinde olsam daha çok uyurdum.']]],
      ['Clitic position // Stellung der Klitika // Klitiğin yeri', 'bih/bi stand in second position, before se, mu, ga, je: Ja bih se javio. Javio bih mu se. // bih/bi an zweiter Stelle, vor se, mu, ga: Javio bih mu se. // bih/bi ikinci sırada, se, mu, ga’dan önce: Javio bih mu se.', [['Ne bih mu to rekao.', 'I wouldn’t tell him that. // Ich würde ihm das nicht sagen. // Ona bunu söylemezdim.']]],
    ],
    mist: [
      ['Ja bi išao.', 'Ja bih išao.', 'In the standard language the 1st person singular is bih. // Standard: 1. Person Singular bih. // Standart dilde birinci tekil şahıs bih’tir.'],
      ['Bih volio doći.', 'Volio bih doći.', 'bih is a clitic and cannot start a sentence. // bih ist ein Klitikon und steht nie am Satzanfang. // bih klitiktir, cümle başında olamaz.'],
      ['Mi bi išli.', 'Mi bismo išli.', '1st person plural: bismo. // 1. Person Plural: bismo. // Birinci çoğul şahıs: bismo.'],
    ],
    x: [
      C('tense_selection', 'Vi ___ to uradili? // Vi ___ to uradili? // Vi ___ to uradili?', ['biste li', 'bismo li', 'bi li'], 0, { i: FORM }),
      Z('verb_conjugation', 'Mi ___ rado išli s vama, ali nemamo vremena.', ['bismo :: bismo,biste,bih'], 'We would gladly go with you, but we don’t have time. // Wir würden gern mit euch gehen, aber wir haben keine Zeit. // Sizinle seve seve giderdik ama vaktimiz yok.'),
      I('sentence_transformation', 'Make it a wish (ja, f.): “Putujem u Japan.” → // Als Wunsch (ja, f.): // Dilek yapın (ja, kadın):', 'Putovala bih u Japan.|Ja bih putovala u Japan.|Voljela bih putovati u Japan.|Voljela bih da putujem u Japan.'),
      C('correct_sentence_selection', 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru?', ['Ne bih mu to rekla.', 'Ne bi mu to rekla ja.', 'Bih mu to ne rekla.'], 0),
    ],
    rel: ['bs-g-conditional-wishes', 'bs-g-conditional-polite', 'bs-g-conditional-clauses-kad-bi'],
  },
  {
    id: 'bs-g-conditional-clauses-kad-bi', level: 'B1', cat: 'syntax',
    t: 'Unreal conditions: kad bih … bih / da imam … // Irreale Bedingungen: kad bih … bih / da imam … // Gerçek dışı şart: kad bih … bih / da imam …',
    e: [
      'For imagined (unreal or unlikely) conditions in the present, Bosnian has two common patterns:\n\n1. **kad(a) bih / ako bih + conditional, … conditional**: *Kad bih imao vremena, putovao bih više.* (If I had time, I would travel more.) **kad** takes the conditional forms directly: kad bih, kad bi, kad bismo, kad biste.\n2. **da + present tense, … conditional** (very common in speech): *Da imam vremena, putovao bih više.* *Da sam na tvom mjestu, ne bih to kupila.*\n\nCompare with a **real** condition (A2): *Ako imam vremena, doći ću.* (If I have time, I’ll come.)\n\nThe clauses can swap places: *Putovao bih više kad bih imao vremena.* A comma separates them when the condition comes first.',
      'Für gedachte (irreale) Bedingungen in der Gegenwart gibt es zwei Muster:\n\n1. **kad bih / ako bih + Konditional, … Konditional**: *Kad bih imao vremena, putovao bih više.* (Wenn ich Zeit hätte, würde ich mehr reisen.) kad verbindet sich mit den Konditionalformen: kad bih, kad bi, kad bismo, kad biste.\n2. **da + Präsens, … Konditional** (sehr häufig): *Da imam vremena, putovao bih više.* *Da sam na tvom mjestu, ne bih to kupila.*\n\nVergleiche die **reale** Bedingung: *Ako imam vremena, doći ću.* Die Sätze können die Reihenfolge tauschen; steht die Bedingung vorn, folgt ein Komma.',
      'Hayalî (gerçek dışı) şimdiki zaman şartları için iki kalıp vardır:\n\n1. **kad bih / ako bih + şart kipi, … şart kipi**: *Kad bih imao vremena, putovao bih više.* (Vaktim olsa daha çok seyahat ederdim.) kad, şart biçimleriyle birleşir: kad bih, kad bi, kad bismo, kad biste.\n2. **da + şimdiki zaman, … şart kipi** (konuşmada çok yaygın): *Da imam vremena, putovao bih više.* *Da sam na tvom mjestu, ne bih to kupila.*\n\n**Gerçek** şartla karşılaştırın: *Ako imam vremena, doći ću.* (Vaktim olursa gelirim.) Cümleler yer değiştirebilir; şart önde ise virgül konur.',
    ],
    rules: [
      ['kad bih … bih // kad bih … bih // kad bih … bih', 'Both clauses use the conditional. // Beide Teilsätze im Konditional. // İki yan cümle de şart kipinde.', [['Kad bismo imali auto, išli bismo na more.', 'If we had a car, we’d go to the seaside. // Wenn wir ein Auto hätten, würden wir ans Meer fahren. // Arabamız olsa denize giderdik.']]],
      ['da + present // da + Präsens // da + şimdiki zaman', 'Condition in the present tense after da, result in the conditional. // Bedingung im Präsens nach da, Folge im Konditional. // Şart da’dan sonra şimdiki zamanda, sonuç şart kipinde.', [['Da znam njen broj, nazvao bih je.', 'If I knew her number, I’d call her. // Wenn ich ihre Nummer wüsste, würde ich sie anrufen. // Numarasını bilsem onu arardım.'], ['Da sam bogata, kupila bih kuću na moru.', 'If I were rich, I’d buy a house by the sea. // Wenn ich reich wäre, würde ich ein Haus am Meer kaufen. // Zengin olsam deniz kenarında ev alırdım.']]],
      ['Real vs. unreal // Real vs. irreal // Gerçek ve gerçek dışı', 'ako + present/future = real possibility; kad bi / da + present = imagined. // ako = reale Möglichkeit; kad bi / da = gedacht. // ako = gerçek olasılık; kad bi / da = hayalî.', [['Ako pada kiša, ostat ćemo kući. / Kad bi padala kiša, ostali bismo kući.', 'If it rains, we’ll stay home. / If it were raining, we’d stay home. // Wenn es regnet, bleiben wir zu Hause. / Wenn es regnen würde, blieben wir zu Hause. // Yağmur yağarsa evde kalacağız. / Yağmur yağsa evde kalırdık.']]],
    ],
    mist: [
      ['Kad imam vremena, putovao bih.', 'Kad bih imao vremena, putovao bih. / Da imam vremena, putovao bih.', 'An imagined condition needs kad bih or da + present. // Irreale Bedingung: kad bih oder da + Präsens. // Hayalî şart için kad bih ya da da + şimdiki zaman.'],
      ['Kad ja bi imao novca …', 'Kad bih imao novca …', 'kad + bih are written as two words but bih comes right after kad. // bih folgt direkt auf kad. // bih doğrudan kad’dan sonra gelir.'],
    ],
    x: [
      C('correct_sentence_selection', 'If I had a dog, I’d walk more. // Wenn ich einen Hund hätte, würde ich mehr spazieren gehen. // Köpeğim olsa daha çok yürürdüm.', ['Da imam psa, više bih šetao.', 'Ako imam psa, više bih šetao.', 'Da imam psa, više šetam.'], 0),
      Z('fill_blank', 'Kad ___ imali više novca, kupili bismo veći stan.', ['bismo :: bismo,biste,bi'], 'If we had more money, we’d buy a bigger flat. // Wenn wir mehr Geld hätten, würden wir eine größere Wohnung kaufen. // Daha çok paramız olsa daha büyük bir daire alırdık.'),
      I('sentence_transformation', 'Make it unreal with da: “Ako imam vremena, doći ću.” → // Irreal mit da: // da ile gerçek dışı yapın:', 'Da imam vremena, došao bih.|Da imam vremena, došla bih.|Došao bih da imam vremena.|Došla bih da imam vremena.'),
      O('word_ordering', 'Put in order: “If I were you, I’d go.” // Ordne: „An deiner Stelle würde ich gehen.“ // Sıralayın: “Senin yerinde olsam giderdim.”', 'Da sam na tvom mjestu, išao bih.', { alts: [['Išao', 'bih', 'da', 'sam', 'na', 'tvom', 'mjestu,']]}),
    ],
    rel: ['bs-g-conditional-present', 'bs-g-conditional-clauses-ako'],
  },
  {
    id: 'bs-g-passive-se', level: 'B1', cat: 'syntax',
    t: 'The se-passive: Plaća se na šalteru // Das se-Passiv: Plaća se na šalteru // se edilgeni: Plaća se na šalteru',
    e: [
      'The most frequent passive in Bosnian is **se + active verb form**. The thing affected becomes the subject, and the verb agrees with it. The doer is not mentioned.\n\n- *Taksa se plaća na šalteru.* (The fee is paid at the counter.)\n- *Obrasci se preuzimaju na internetu.* (Forms are downloaded online.)\n- *Kuća se gradila dvije godine.* (The house was being built for two years.)\n\nIn the perfekat, the participle agrees with the subject: *Zahtjev se predao* → more often *Zahtjev je predan* (participle passive, chapter 9). With modal verbs: *To se mora uraditi danas.* *Ovdje se ne smije pušiti.*\n\nWithout a subject, se + 3rd sg. neuter is impersonal (A2): *Ovdje se dobro jede.*',
      'Das häufigste Passiv ist **se + aktive Verbform**. Das Betroffene wird Subjekt, das Verb richtet sich danach; der Handelnde wird nicht genannt.\n\n- *Taksa se plaća na šalteru.* (Die Gebühr wird am Schalter bezahlt.)\n- *Obrasci se preuzimaju na internetu.* (Formulare werden online heruntergeladen.)\n- *Kuća se gradila dvije godine.*\n\nMit Modalverben: *To se mora uraditi danas.* *Ovdje se ne smije pušiti.* Ohne Subjekt ist se + 3. Sg. neutrum unpersönlich: *Ovdje se dobro jede* (vgl. dt. „man“).',
      'Boşnakçada en sık edilgen yapı **se + etken fiil**dir. Etkilenen şey özne olur, fiil ona uyar; eylemi yapan söylenmez.\n\n- *Taksa se plaća na šalteru.* (Harç gişede ödenir.)\n- *Obrasci se preuzimaju na internetu.* (Formlar internetten indirilir.)\n- *Kuća se gradila dvije godine.* (Ev iki yıl boyunca yapıldı.)\n\nKiplik fiillerle: *To se mora uraditi danas.* *Ovdje se ne smije pušiti.* Öznesiz kullanımda se + 3. tekil nötr kişisizdir: *Ovdje se dobro jede.* Türkçedeki *-ilir/-ınır* ekine benzer.',
    ],
    rules: [
      ['Agreement // Kongruenz // Uyum', 'The verb agrees with the new subject: Prodaje se stan. / Prodaju se stanovi. // Das Verb richtet sich nach dem Subjekt. // Fiil yeni özneyle uyuşur.', [['Ovdje se prodaju karte.', 'Tickets are sold here. // Hier werden Karten verkauft. // Biletler burada satılır.']]],
      ['With modals // Mit Modalverben // Kiplik fiillerle', 'se goes with the modal: Mora se platiti. Ne smije se parkirati. // se beim Modalverb. // se kiplik fiille: Mora se platiti.', [['Zahtjev se može predati i poštom.', 'The application can also be submitted by post. // Der Antrag kann auch per Post eingereicht werden. // Başvuru posta ile de yapılabilir.']]],
    ],
    mist: [
      ['Ovdje se prodaje karte.', 'Ovdje se prodaju karte.', 'karte is plural, so the verb is plural. // karte ist Plural → Verb im Plural. // karte çoğul, fiil de çoğul.'],
      ['Se plaća na šalteru.', 'Plaća se na šalteru.', 'se cannot start the sentence. // se nie am Satzanfang. // se cümle başında olmaz.'],
    ],
    x: [
      C('tense_selection', 'Na ovom šalteru se ___ lične karte. // … // …', ['izdaju', 'izdaje', 'izdajem'], 0, { i: FORM }),
      I('sentence_transformation', 'Make it se-passive: “Ljudi plaćaju račune u banci.” → // Ins se-Passiv: // se edilgenine çevirin:', 'Računi se plaćaju u banci.|U banci se plaćaju računi.'),
      C('correct_sentence_selection', 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru?', ['Formular se mora popuniti latinicom.', 'Formular se moraju popuniti latinicom.', 'Se formular mora popuniti latinicom.'], 0),
    ],
    rel: ['bs-g-impersonal-se', 'bs-g-passive-participle'],
  },
  {
    id: 'bs-g-aspect-advanced', level: 'B1', cat: 'verbs',
    t: 'Aspect in depth: requests, narration, negation // Aspekt vertieft: Bitten, Erzählen, Verneinung // Ayrıntılı görünüş: rica, anlatı, olumsuzluk',
    e: [
      'Almost every Bosnian verb has a pair: **imperfective** (process, repetition, background) and **perfective** (one complete action, result). At B1 aspect matters in four areas:\n\n1. **Requests and instructions**: the perfective imperative asks for one concrete action (*Pošaljite mi mejl.*), the imperfective is more general, inviting or urgent (*Šaljite prijave do petka. Sjedite, izvolite!*).\n2. **Negative imperative** mostly uses the imperfective: *Nemojte zaboraviti → Ne zaboravljajte* (both possible; *nemoj* + perfective infinitive is common for warnings: *Nemoj zaboraviti ključ!*).\n3. **Narration**: perfective verbs move the story forward (*ušao je, sjeo, naručio*), imperfective verbs paint the background (*padala je kiša, ljudi su žurili*).\n4. **Present tense**: perfective verbs normally do not stand alone in the present; they appear after *da, ako, kad, čim*: *Kad završim, javit ću se.*',
      'Fast jedes Verb hat ein Paar: **unvollendet** (Verlauf, Wiederholung, Hintergrund) und **vollendet** (eine abgeschlossene Handlung, Ergebnis). Auf B1 wichtig:\n\n1. **Bitten**: vollendeter Imperativ = eine konkrete Handlung (*Pošaljite mi mejl.*), unvollendeter = allgemein, einladend oder dringlich (*Šaljite prijave do petka. Sjedite!*).\n2. **Verneinter Imperativ** meist unvollendet; *nemoj* + vollendeter Infinitiv bei Warnungen: *Nemoj zaboraviti ključ!*\n3. **Erzählen**: vollendete Verben treiben die Handlung voran (*ušao, sjeo, naručio*), unvollendete malen den Hintergrund (*padala je kiša*).\n4. **Präsens**: vollendete Verben stehen im Präsens normalerweise nicht allein, sondern nach *da, ako, kad, čim*: *Kad završim, javit ću se.*',
      'Hemen her fiilin bir çifti vardır: **bitmemiş** (süreç, tekrar, arka plan) ve **bitmiş** (tek ve tamamlanmış eylem, sonuç). B1’de dört alan önemlidir:\n\n1. **Rica ve talimat**: bitmiş emir tek somut eylem ister (*Pošaljite mi mejl.*), bitmemiş daha genel, davetkâr ya da acildir (*Šaljite prijave do petka. Sjedite!*).\n2. **Olumsuz emir** çoğunlukla bitmemiştir; uyarılarda *nemoj* + bitmiş mastar yaygındır: *Nemoj zaboraviti ključ!*\n3. **Anlatı**: bitmiş fiiller olayı ilerletir (*ušao, sjeo, naručio*), bitmemiş fiiller arka planı çizer (*padala je kiša*).\n4. **Şimdiki zaman**: bitmiş fiiller şimdiki zamanda tek başına kullanılmaz; *da, ako, kad, čim*’den sonra gelir: *Kad završim, javit ću se.*',
    ],
    rules: [
      ['Background vs. event // Hintergrund vs. Ereignis // Arka plan ve olay', 'Dok je ona čitala (impf.), zazvonio je telefon (pf.). // Während sie las, klingelte das Telefon. // O okurken telefon çaldı.', [['Šetali smo pored rijeke kad smo sreli Harisa.', 'We were walking by the river when we met Haris. // Wir gingen am Fluss spazieren, als wir Haris trafen. // Nehir kenarında yürürken Haris’le karşılaştık.']]],
      ['Perfective present after conjunctions // Vollendetes Präsens nach Konjunktionen // Bağlaçlardan sonra bitmiş şimdiki zaman', 'Čim stignem, nazvat ću te. Ako dobijem posao, preselit ću se. // Sobald ich ankomme, rufe ich dich an. // Varır varmaz seni ararım.', [['Molim vas da popunite ovaj obrazac.', 'Please fill in this form. // Bitte füllen Sie dieses Formular aus. // Lütfen bu formu doldurun.']]],
      ['Repeated actions // Wiederholte Handlungen // Tekrarlanan eylemler', 'Repetition → imperfective: Svaki dan šaljem izvještaj. Once → perfective: Danas sam poslala izvještaj. // Wiederholung → unvollendet, einmal → vollendet. // Tekrar → bitmemiş, bir kez → bitmiş.', [['Svaki petak pišem izvještaj, a danas sam ga napisao ranije.', 'Every Friday I write a report, and today I wrote it earlier. // Jeden Freitag schreibe ich einen Bericht, heute habe ich ihn früher geschrieben. // Her cuma rapor yazarım, bugün daha erken yazdım.']]],
    ],
    mist: [
      ['Sutra pošaljem mejl.', 'Sutra ću poslati mejl. / Sutra šaljem mejl.', 'A perfective present cannot stand alone for the future; use the future tense. // Vollendetes Präsens steht nicht allein; Futur verwenden. // Bitmiş şimdiki zaman tek başına gelecek bildirmez; gelecek zaman kullanın.'],
      ['Svaki dan sam napisao pismo.', 'Svaki dan sam pisao pismo.', 'Repetition needs the imperfective. // Wiederholung braucht unvollendeten Aspekt. // Tekrar bitmemiş görünüş ister.'],
    ],
    x: [
      C('tense_selection', 'Dok sam ___ večeru, nestalo je struje. // … // …', ['kuhala', 'skuhala', 'kuham'], 0, { i: FORM }),
      C('tense_selection', 'Čim ___ posao, javit ću ti se. // … // …', ['završim', 'završavam', 'završit ću'], 0, { i: FORM }),
      Z('multiple_blanks', 'Svako jutro ___ (piti/popiti) kahvu, ali danas sam ___ (piti/popiti) samo čaj.', ['pijem', 'popila|popio'], 'Every morning I drink coffee, but today I only drank tea. // Jeden Morgen trinke ich Kaffee, aber heute habe ich nur Tee getrunken. // Her sabah kahve içerim ama bugün sadece çay içtim.'),
    ],
    rel: ['bs-g-aspect-pairs', 'bs-g-aspect-future', 'bs-g-verbal-prefixes'],
  },
  {
    id: 'bs-g-verbal-prefixes', level: 'B1', cat: 'word formation',
    t: 'Verbal prefixes: pisati, potpisati, prepisati … // Verbpräfixe: pisati, potpisati, prepisati … // Fiil önekleri: pisati, potpisati, prepisati …',
    e: [
      'Prefixes make a verb **perfective** and often add a meaning. From **pisati** (write, impf.):\n\n| prefix | verb | meaning |\n|---|---|---|\n| na- | napisati | write (complete) |\n| pot- | potpisati | sign |\n| pre- | prepisati | copy / transcribe |\n| za- | zapisati | write down |\n| o- | opisati | describe |\n| u- | upisati (se) | enrol, enter |\n| is- | ispisati (se) | write out; deregister |\n| do- | dopisati | add (in writing) |\n\nThe same prefixes work with other verbs: **pre-** (across, again: preći, prepričati), **do-** (to, up to: doći, dodati), **od-** (away: otići, odnijeti), **za-** (start, behind: zapjevati, zaključati), **iz-/is-** (out: izaći), **pri-** (near: prići). To make the new perfective verb imperfective again, Bosnian adds a suffix: *potpisati → potpisivati, prepisati → prepisivati, opisati → opisivati*.',
      'Präfixe machen ein Verb **vollendet** und fügen oft eine Bedeutung hinzu. Von **pisati** (schreiben, ipf.): na- napisati (fertig schreiben), pot- potpisati (unterschreiben), pre- prepisati (abschreiben), za- zapisati (aufschreiben), o- opisati (beschreiben), u- upisati (se) (einschreiben), is- ispisati (se) (abmelden), do- dopisati (hinzuschreiben).\n\nDieselben Präfixe bei anderen Verben: **pre-** (hinüber, erneut: preći, prepričati), **do-** (heran: doći, dodati), **od-** (weg: otići), **za-** (Beginn: zapjevati), **iz-** (hinaus: izaći), **pri-** (heran: prići). Mit Suffix wird das neue Verb wieder unvollendet: *potpisati → potpisivati*. Vergleiche dt. *schreiben – unterschreiben – abschreiben*.',
      'Önekler fiili **bitmiş** yapar ve çoğu zaman anlam katar. **pisati** (yazmak, bitmemiş) fiilinden: na- napisati (yazıp bitirmek), pot- potpisati (imzalamak), pre- prepisati (kopya etmek), za- zapisati (not almak), o- opisati (betimlemek), u- upisati (se) (kaydolmak), is- ispisati (se) (kaydını sildirmek), do- dopisati (ekleyerek yazmak).\n\nAynı önekler başka fiillerde de vardır: **pre-** (öteye, yeniden: preći, prepričati), **do-** (-e kadar: doći, dodati), **od-** (uzağa: otići), **za-** (başlama: zapjevati), **iz-** (dışarı: izaći), **pri-** (yaklaşma: prići). Bitmiş yeni fiil bir ekle yeniden bitmemiş olur: *potpisati → potpisivati*.',
    ],
    rules: [
      ['Prefix + meaning // Präfix + Bedeutung // Önek + anlam', 'pre- = across/again, za- = begin/close, od- = away, do- = arrive/add. // pre- = über/erneut, za- = Beginn, od- = weg, do- = an/hinzu. // pre- = öte/yeniden, za- = başlama, od- = uzaklaşma, do- = varma/ekleme.', [['Prepričaj mi film ukratko.', 'Retell the film to me briefly. // Erzähl mir den Film kurz nach. // Filmi bana kısaca anlat.'], ['Zapjevala je pjesmu iz djetinjstva.', 'She started singing a song from her childhood. // Sie stimmte ein Lied aus ihrer Kindheit an. // Çocukluğundan bir şarkı söylemeye başladı.']]],
      ['Back to imperfective // Zurück zum Unvollendeten // Yeniden bitmemiş', '-ivati/-avati: potpisivati, prepričavati, zaključavati. // Suffix -ivati/-avati. // -ivati/-avati ekiyle.', [['Svaki dan potpisujem desetine dokumenata.', 'Every day I sign dozens of documents. // Jeden Tag unterschreibe ich Dutzende Dokumente. // Her gün onlarca belge imzalıyorum.']]],
    ],
    mist: [
      ['Molim vas, pišite ovdje (= sign).', 'Molim vas, potpišite ovdje.', 'To sign = potpisati. // Unterschreiben = potpisati. // İmzalamak = potpisati.'],
      ['Svaki dan potpišem dokumente.', 'Svaki dan potpisujem dokumente.', 'Repetition → imperfective form potpisivati. // Wiederholung → potpisivati. // Tekrar → potpisivati.'],
    ],
    x: [
      M('word_matching', [['potpisati', 'to sign // unterschreiben // imzalamak'], ['prepisati', 'to copy // abschreiben // kopya etmek'], ['opisati', 'to describe // beschreiben // betimlemek'], ['zapisati', 'to write down // aufschreiben // not almak']]),
      C('vocabulary_in_context', 'Molim vas, ___ ugovor na dnu stranice. // … // …', ['potpišite', 'opišite', 'prepišite'], 0),
      Z('affix_exercise', 'Učenik je ___pisao zadaću od druga, i učiteljica je to primijetila.', ['pre :: pre,za,pot'], 'The pupil copied the homework from a friend, and the teacher noticed. // Der Schüler hat die Hausaufgabe vom Freund abgeschrieben. // Öğrenci ödevi arkadaşından kopya etti ve öğretmen fark etti.'),
    ],
    rel: ['bs-g-aspect-advanced', 'bs-g-motion-verbs-prefixes', 'bs-g-word-formation-intro'],
  },
];
