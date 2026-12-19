// B1 grammar topics for chapters 3, 6, 7, 12 (formal register, da-clauses, conjunctions, advice, trebati, comparatives)
const { C, Z, I, O, M, K } = require('../x');
const FORM = 'Choose the correct form. // Wähle die richtige Form. // Doğru biçimi seçin.';
const WHICH = 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru?';

module.exports = [
  {
    id: 'bs-g-formal-register', level: 'B1', cat: 'pragmatics',
    t: 'Formal register in speech and writing // Formelles Register in Wort und Schrift // Konuşma ve yazıda resmî üslup',
    e: [
      'Formal Bosnian is used with officials, in business, with older people you don’t know and in letters and emails to institutions.\n\n**Address:** Vi + 2nd person plural verbs (*Da li ste Vi …?*). In letters the pronoun is often capitalised: *Vi, Vas, Vam, Vaš*. Participles after Vi are plural: *Vi ste bili jako ljubazni.*\n\n**Openings:** *Poštovani gospodine Hadžiću, / Poštovana gospođo Hodžić,* (vocative), or simply *Poštovani,*.\n\n**Typical phrases:** *Obraćam Vam se u vezi s …* (I am writing regarding …), *Molim Vas da …*, *Bio/Bila bih Vam zahvalan/zahvalna kada biste …*, *U prilogu Vam šaljem …*, *Unaprijed se zahvaljujem.*\n\n**Closings:** *S poštovanjem,* / *Srdačan pozdrav,* (a bit warmer).\n\nAvoid colloquial words and Turkisms typical of casual speech (*ćao, super, OK, haman, ba*).',
      'Formelles Bosnisch verwendet man mit Behörden, im Geschäftsleben, mit unbekannten Älteren und in Briefen an Institutionen.\n\n**Anrede:** Vi + 2. Person Plural; in Briefen oft groß: *Vi, Vas, Vam, Vaš*.\n\n**Einstieg:** *Poštovani gospodine Hadžiću, / Poštovana gospođo Hodžić,* (Vokativ) oder einfach *Poštovani,*.\n\n**Typische Wendungen:** *Obraćam Vam se u vezi s …* (Ich wende mich an Sie bezüglich …), *Molim Vas da …*, *Bio/Bila bih Vam zahvalan/zahvalna kada biste …*, *U prilogu Vam šaljem …*, *Unaprijed se zahvaljujem.*\n\n**Schluss:** *S poštovanjem,* / *Srdačan pozdrav,*.\n\nUmgangssprachliches (*ćao, super, OK, ba*) vermeiden.',
      'Resmî Boşnakça memurlarla, iş hayatında, tanımadığınız yaşlılarla ve kurumlara yazılan mektup ve e-postalarda kullanılır.\n\n**Hitap:** Vi + ikinci çoğul şahıs; mektuplarda çoğunlukla büyük harfle: *Vi, Vas, Vam, Vaš*.\n\n**Giriş:** *Poštovani gospodine Hadžiću, / Poštovana gospođo Hodžić,* (seslenme hâli) ya da sadece *Poštovani,*.\n\n**Tipik ifadeler:** *Obraćam Vam se u vezi s …* (… ile ilgili olarak size yazıyorum), *Molim Vas da …*, *Bio/Bila bih Vam zahvalan/zahvalna kada biste …*, *U prilogu Vam šaljem …*, *Unaprijed se zahvaljujem.*\n\n**Kapanış:** *S poštovanjem,* / *Srdačan pozdrav,*.\n\nGünlük dil ifadelerinden (*ćao, super, OK, ba*) kaçının.',
    ],
    rules: [
      ['Vocative in the greeting // Vokativ in der Anrede // Hitapta seslenme hâli', 'gospodin → gospodine, Hadžić → Hadžiću; gospođa → gospođo, the surname of a woman does not change. // Männer: gospodine Hadžiću; Frauen: gospođo Hodžić (Nachname unverändert). // Erkek: gospodine Hadžiću; kadın: gospođo Hodžić (soyadı değişmez).', [['Poštovani gospodine Kovačeviću,', 'Dear Mr Kovačević, // Sehr geehrter Herr Kovačević, // Sayın Kovačević Bey,']]],
      ['Polite requests // Höfliche Bitten // Kibar ricalar', 'Molim Vas da + present; conditional: Biste li mogli …? Bio bih Vam zahvalan … // Molim Vas da + Präsens; Konditional. // Molim Vas da + şimdiki zaman; şart kipi.', [['Molim Vas da mi potvrdite termin.', 'Please confirm the appointment. // Bitte bestätigen Sie mir den Termin. // Randevuyu onaylamanızı rica ederim.']]],
    ],
    mist: [
      ['Poštovani gospodin Kovačević,', 'Poštovani gospodine Kovačeviću,', 'Use the vocative in the greeting. // Vokativ in der Anrede verwenden. // Hitapta seslenme hâli kullanılır.'],
      ['Ćao, šaljem Vam dokumente.', 'Poštovani, u prilogu Vam šaljem dokumente.', 'Don’t mix informal greetings with Vi. // Kein informeller Gruß mit Vi. // Samimi selamı Vi ile karıştırmayın.'],
    ],
    x: [
      C('correct_sentence_selection', 'Best closing for a formal email? // Bester Schluss für eine formelle Mail? // Resmî e-posta için en iyi kapanış?', ['S poštovanjem,', 'Ćao ćao!', 'Vidimo se, ba!'], 0),
      Z('fill_blank', 'Poštovana ___ Hodžić, obraćam Vam se u vezi s ugovorom.', ['gospođo :: gospođo,gospođa,gospođu'], 'Dear Ms Hodžić, I am writing to you regarding the contract. // Sehr geehrte Frau Hodžić, ich wende mich bezüglich des Vertrags an Sie. // Sayın Hodžić Hanım, sözleşme ile ilgili olarak size yazıyorum.'),
      I('sentence_transformation', 'Make it formal: “Javi mi do petka.” → // Formell: // Resmî yapın:', 'Molim Vas da mi javite do petka.|Molim vas da mi javite do petka.|Javite mi do petka.|Biste li mi mogli javiti do petka?'),
    ],
    rel: ['bs-g-ti-vi', 'bs-g-vocative', 'bs-g-conditional-polite'],
  },
  {
    id: 'bs-g-subordinate-da-clauses', level: 'B1', cat: 'syntax',
    t: 'Content clauses with da (that) // Inhaltssätze mit da (dass) // da ile içerik cümleleri (-dığını)',
    e: [
      'After verbs of **saying** (reći, kazati, tvrditi), **thinking** (misliti, smatrati, vjerovati), **knowing/perceiving** (znati, čuti, vidjeti, primijetiti) and **feeling** (drago mi je, žao mi je, nadam se, bojim se) the content clause is introduced by **da**.\n\n- *Mislim **da je** to dobra ideja.*\n- *Čula sam **da se** Lejla udala.*\n- *Žao mi je **da** nisi mogao doći.*\n\n**Word order:** clitics come right after *da* (*da je, da sam ga, da se*). **No comma** before *da*. **Tense:** Bosnian keeps the tense of the original thought – there is no backshift: *Rekao je da **je** umoran* (He said he **was** tired).\n\nNote the second function of *da* + present after verbs of wanting (*Želim da dođeš*) – this is the A2 purpose/wish construction.',
      'Nach Verben des **Sagens** (reći, tvrditi), **Denkens** (misliti, smatrati), **Wissens/Wahrnehmens** (znati, čuti, vidjeti) und **Fühlens** (drago mi je, žao mi je, nadam se, bojim se) folgt ein Inhaltssatz mit **da**.\n\n- *Mislim da je to dobra ideja.*\n- *Čula sam da se Lejla udala.*\n\nKlitika direkt nach *da*. **Kein Komma** vor *da*. **Keine Zeitverschiebung:** *Rekao je da je umoran* (Er sagte, er sei müde).\n\nZweite Funktion: *da* + Präsens nach Verben des Wollens (*Želim da dođeš*).',
      '**Söyleme** (reći, tvrditi), **düşünme** (misliti, smatrati), **bilme/algılama** (znati, čuti, vidjeti) ve **duygu** (drago mi je, žao mi je, nadam se, bojim se) fiillerinden sonra içerik cümlesi **da** ile başlar.\n\n- *Mislim da je to dobra ideja.* (Bunun iyi bir fikir olduğunu düşünüyorum.)\n- *Čula sam da se Lejla udala.*\n\nKlitikler hemen *da*’dan sonra gelir. *da*’dan önce **virgül konmaz**. **Zaman kayması yoktur:** *Rekao je da je umoran* (Yorgun olduğunu söyledi).\n\nİkinci işlev: isteme fiillerinden sonra *da* + şimdiki zaman (*Želim da dođeš*).',
    ],
    rules: [
      ['Clitics after da // Klitika nach da // da’dan sonra klitikler', 'da + je/sam/se/ga …: Mislim da sam ga vidjela. // Mislim da sam ga vidjela. // Mislim da sam ga vidjela.', [['Znam da si se trudio.', 'I know you tried hard. // Ich weiß, dass du dich bemüht hast. // Çok çabaladığını biliyorum.']]],
      ['No backshift // Keine Zeitverschiebung // Zaman kayması yok', 'Rekla je da radi u banci = She said she worked (works) at a bank. // Sie sagte, sie arbeite in einer Bank. // Bankada çalıştığını söyledi.', [['Mislio sam da si kod kuće.', 'I thought you were at home. // Ich dachte, du bist zu Hause. // Evde olduğunu sanmıştım.']]],
    ],
    mist: [
      ['Mislim, da je to tačno.', 'Mislim da je to tačno.', 'No comma before da. // Kein Komma vor da. // da’dan önce virgül yok.'],
      ['Mislim da to je tačno.', 'Mislim da je to tačno.', 'The clitic je comes right after da. // je direkt nach da. // je hemen da’dan sonra.'],
    ],
    x: [
      C('correct_sentence_selection', WHICH, ['Čuo sam da se vratila.', 'Čuo sam, da se vratila.', 'Čuo sam da vratila se.'], 0),
      I('sentence_transformation', 'Join with da: “Nadam se. Doći ćeš.” → // Mit da verbinden: // da ile birleştirin:', 'Nadam se da ćeš doći.'),
      Z('fill_blank', 'Bojim se ___ ćemo zakasniti.', ['da :: da,što,kad'], 'I’m afraid we’ll be late. // Ich fürchte, wir kommen zu spät. // Korkarım geç kalacağız.'),
    ],
    rel: ['bs-g-purpose-clauses-da', 'bs-g-reported-speech', 'bs-g-indirect-speech-intro'],
  },
  {
    id: 'bs-g-conjunctions-advanced', level: 'B1', cat: 'syntax',
    t: 'Concession, contrast, consequence: iako, međutim, stoga … // Einräumung, Gegensatz, Folge: iako, međutim, stoga … // Taviz, karşıtlık, sonuç: iako, međutim, stoga …',
    e: [
      '| meaning | joins clauses | links sentences |\n|---|---|---|\n| concession (although) | iako, mada, premda | ipak (still) |\n| contrast (however) | ali, a, nego | međutim, ipak |\n| consequence (so) | pa, tako da | stoga, zato, zbog toga, dakle |\n| cause (because) | jer, zato što, budući da | naime |\n| addition | i, a i | osim toga, štaviše |\n| correlation | ne samo … nego/već i; ili … ili; ni … ni | |\n\n*Iako* introduces a subordinate clause; the main clause often adds *ipak*: *Iako je bio umoran, ipak je došao.* *Međutim* and *stoga* start a new sentence or stand after a semicolon and are followed by a comma when they open the sentence. *Budući da* (since) is formal and usually comes first: *Budući da kasnite, počet ćemo bez vas.*',
      '| Bedeutung | verbindet Teilsätze | verbindet Sätze |\n|---|---|---|\n| Einräumung (obwohl) | iako, mada, premda | ipak (trotzdem) |\n| Gegensatz (jedoch) | ali, a, nego | međutim, ipak |\n| Folge (also) | pa, tako da | stoga, zato, zbog toga, dakle |\n| Grund (weil) | jer, zato što, budući da | naime |\n| Zusatz | i, a i | osim toga, štaviše |\n| Korrelation | ne samo … nego i; ili … ili; ni … ni | |\n\n*Iako* leitet einen Nebensatz ein; im Hauptsatz oft *ipak*. *Međutim* und *stoga* beginnen einen neuen Satz (mit Komma danach). *Budući da* (da, weil) ist formell und steht meist vorn.',
      '| anlam | yan cümleleri bağlar | cümleleri bağlar |\n|---|---|---|\n| taviz (-e rağmen) | iako, mada, premda | ipak (yine de) |\n| karşıtlık (ancak) | ali, a, nego | međutim, ipak |\n| sonuç (bu yüzden) | pa, tako da | stoga, zato, zbog toga, dakle |\n| neden (çünkü) | jer, zato što, budući da | naime |\n| ekleme | i, a i | osim toga, štaviše |\n| ilişki | ne samo … nego i; ili … ili; ni … ni | |\n\n*Iako* yan cümle başlatır; ana cümlede çoğunlukla *ipak* bulunur. *Međutim* ve *stoga* yeni cümle başlatır (ardından virgül). *Budući da* (-diği için) resmîdir ve genellikle başta gelir.',
    ],
    rules: [
      ['iako … ipak // iako … ipak // iako … ipak', 'Iako pada kiša, ipak idemo. // Obwohl es regnet, gehen wir trotzdem. // Yağmur yağsa da yine de gidiyoruz.', [['Iako nije imala vremena, ipak je pomogla.', 'Although she had no time, she still helped. // Obwohl sie keine Zeit hatte, half sie trotzdem. // Vakti olmamasına rağmen yine de yardım etti.']]],
      ['budući da (formal) // budući da (formell) // budući da (resmî)', 'Budući da … = since/as: cause, often at the start. // Grund, meist am Satzanfang. // Neden, genellikle başta.', [['Budući da je ured zatvoren, dođite sutra.', 'Since the office is closed, come tomorrow. // Da das Büro geschlossen ist, kommen Sie morgen. // Ofis kapalı olduğu için yarın gelin.']]],
    ],
    mist: [
      ['Iako je skupo, ali ću kupiti.', 'Iako je skupo, ipak ću kupiti.', 'After iako use ipak, not ali. // Nach iako ipak, nicht ali. // iako’dan sonra ali değil ipak.'],
      ['Međutim je plan dobar …', 'Plan je dobar. Međutim, …', 'međutim contrasts with the previous sentence. // međutim kontrastiert mit dem Vorsatz. // međutim önceki cümleyle karşıtlık kurar.'],
    ],
    x: [
      C('correct_sentence_selection', WHICH, ['Iako sam bolestan, ipak radim.', 'Iako sam bolestan, ali radim.', 'Iako sam bolestan, stoga radim.'], 0),
      Z('multiple_blanks', '___ kasnite, počet ćemo bez vas. Sastanak je važan; ___, molimo vas da dođete.', ['Budući da :: Budući da,Iako,Međutim', 'stoga :: stoga,iako,premda'], 'Since you’re late, we’ll start without you. The meeting is important; therefore please come. // Da Sie spät dran sind, beginnen wir ohne Sie. Das Treffen ist wichtig; daher bitten wir Sie zu kommen. // Geç kaldığınız için sizsiz başlayacağız. Toplantı önemli; bu nedenle gelmenizi rica ediyoruz.'),
      K('word_categorization', [['concession // Einräumung // taviz', ['iako', 'mada', 'premda']], ['consequence // Folge // sonuç', ['stoga', 'zato', 'dakle']], ['cause // Grund // neden', ['jer', 'budući da', 'zato što']]]),
    ],
    rel: ['bs-g-connectors', 'bs-g-conjunctions-jer-ali', 'bs-g-subordinate-clauses'],
  },
  {
    id: 'bs-g-conditional-advice', level: 'B1', cat: 'verbs',
    t: 'Giving advice with the conditional // Ratschläge mit dem Konditional // Şart kipiyle tavsiye vermek',
    e: [
      'Bosnian advice ranges from soft suggestions to strong obligation:\n\n| strength | structure | example |\n|---|---|---|\n| soft | Zašto ne bi(ste) …? | Zašto ne bi probala jogu? |\n| soft | Ja bih na tvom mjestu … | Ja bih na tvom mjestu odmorio. |\n| neutral | Bilo bi dobro da … | Bilo bi dobro da više spavaš. |\n| neutral | Trebao/Trebala bi … / Trebalo bi da … | Trebala bi pitati ljekara. |\n| strong | Moraš … / Nemoj … | Moraš prestati pušiti! |\n\nThe conditional makes advice sound considerate. In formal situations use the plural: *Trebali biste …, Bilo bi dobro da …* With *da sam na tvom mjestu* (if I were you) the result clause is in the conditional: *Da sam na tvom mjestu, ne bih čekala.*',
      'Ratschläge reichen von sanft bis stark:\n\n| Stärke | Struktur | Beispiel |\n|---|---|---|\n| sanft | Zašto ne bi(ste) …? | Zašto ne bi probala jogu? |\n| sanft | Ja bih na tvom mjestu … | Ja bih na tvom mjestu odmorio. |\n| neutral | Bilo bi dobro da … | Bilo bi dobro da više spavaš. |\n| neutral | Trebao/Trebala bi … / Trebalo bi da … | Trebala bi pitati ljekara. |\n| stark | Moraš … / Nemoj … | Moraš prestati pušiti! |\n\nFormell: *Trebali biste …* Mit *da sam na tvom mjestu* folgt der Konditional.',
      'Tavsiye yumuşak önerilerden güçlü zorunluluğa kadar uzanır:\n\n| güç | yapı | örnek |\n|---|---|---|\n| yumuşak | Zašto ne bi(ste) …? | Zašto ne bi probala jogu? |\n| yumuşak | Ja bih na tvom mjestu … | Ja bih na tvom mjestu odmorio. |\n| nötr | Bilo bi dobro da … | Bilo bi dobro da više spavaš. |\n| nötr | Trebao/Trebala bi … / Trebalo bi da … | Trebala bi pitati ljekara. |\n| güçlü | Moraš … / Nemoj … | Moraš prestati pušiti! |\n\nResmî: *Trebali biste …* *da sam na tvom mjestu*’dan sonra şart kipi gelir.',
    ],
    rules: [
      ['Suggestion with zašto ne bi // Vorschlag mit zašto ne bi // zašto ne bi ile öneri', 'Zašto ne bi + l-participle? = Why don’t you …? // Warum … du nicht? // Neden … -mıyorsun?', [['Zašto ne biste uzeli godišnji odmor?', 'Why don’t you take annual leave? // Warum nehmen Sie keinen Urlaub? // Neden yıllık izin almıyorsunuz?']]],
      ['If I were you // An deiner Stelle // Senin yerinde olsam', 'Ja bih na tvom mjestu … / Da sam na tvom mjestu, … // Ja bih na tvom mjestu … / Da sam na tvom mjestu, … // Ja bih na tvom mjestu … / Da sam na tvom mjestu, …', [['Da sam na tvom mjestu, prihvatila bih ponudu.', 'If I were you, I’d accept the offer. // An deiner Stelle würde ich das Angebot annehmen. // Senin yerinde olsam teklifi kabul ederdim.']]],
    ],
    mist: [
      ['Zašto ne bi probaš jogu?', 'Zašto ne bi probao/probala jogu?', 'After bi use the l-participle. // Nach bi das l-Partizip. // bi’den sonra l-ortacı gelir.'],
      ['Na tvom mjestu ću otići.', 'Na tvom mjestu bih otišao/otišla.', 'Advice “in your place” needs the conditional. // „An deiner Stelle“ verlangt den Konditional. // “Senin yerinde” şart kipi ister.'],
    ],
    x: [
      C('tense_selection', 'Zašto ne bi ___ s njim razgovarati? // … // …', ['pokušao', 'pokušaš', 'pokušati'], 0, { i: FORM }),
      K('word_categorization', [['soft // sanft // yumuşak', ['Zašto ne bi …?', 'Ja bih na tvom mjestu …']], ['strong // stark // güçlü', ['Moraš …!', 'Nemoj nikako …!']]]),
      I('sentence_transformation', 'Make it softer: “Moraš više spavati!” → “Ja bih na tvom mjestu …” // Sanfter: // Daha yumuşak:', 'Ja bih na tvom mjestu više spavao.|Ja bih na tvom mjestu više spavala.'),
    ],
    rel: ['bs-g-conditional-present', 'bs-g-trebati-advanced', 'bs-g-should-treba'],
  },
  {
    id: 'bs-g-trebati-advanced', level: 'B1', cat: 'verbs',
    t: 'trebati: should, should have, need // trebati: sollte, hätte sollen, brauchen // trebati: -meli, -meliydi, ihtiyaç',
    e: [
      '**trebati** has several patterns:\n\n1. **Need (something):** the thing needed is the subject: *Treba mi pomoć. Trebaju mi nove cipele.* (dative of the person)\n2. **Have to / should (present):** *Treba da učiš.* (impersonal, very common) or *Trebaš učiti.* (personal)\n3. **Should (advice, conditional):** *Trebalo bi da učiš.* / *Trebao/Trebala bi učiti.*\n4. **Should have (past, regret):** *Trebao si učiti.* / *Trebalo je da učiš.* (You should have studied.)\n5. **Should not:** *Ne bi trebalo da …* / *Ne bi trebao …*; *Ne treba da brineš* (no need to worry).\n\nThe impersonal forms (*treba da, trebalo bi da, trebalo je da*) do not change for the person; the person is shown in the verb after *da*.',
      '**trebati** hat mehrere Muster:\n\n1. **Brauchen:** das Gebrauchte ist Subjekt: *Treba mi pomoć. Trebaju mi cipele.*\n2. **Sollen/müssen (Präsens):** *Treba da učiš.* (unpersönlich) / *Trebaš učiti.*\n3. **Sollte (Rat):** *Trebalo bi da učiš.* / *Trebao bi učiti.*\n4. **Hätte sollen (Bedauern):** *Trebao si učiti.* / *Trebalo je da učiš.*\n5. **Verneint:** *Ne bi trebalo da …*; *Ne treba da brineš* (keine Sorge).\n\nDie unpersönlichen Formen ändern sich nicht; die Person steckt im Verb nach *da*.',
      '**trebati** fiilinin birkaç kalıbı vardır:\n\n1. **İhtiyaç:** ihtiyaç duyulan şey öznedir: *Treba mi pomoć. Trebaju mi cipele.*\n2. **-meli (şimdiki):** *Treba da učiš.* (kişisiz) / *Trebaš učiti.*\n3. **-meli (tavsiye):** *Trebalo bi da učiš.* / *Trebao bi učiti.*\n4. **-meliydi (pişmanlık):** *Trebao si učiti.* / *Trebalo je da učiš.*\n5. **Olumsuz:** *Ne bi trebalo da …*; *Ne treba da brineš* (endişelenmene gerek yok).\n\nKişisiz biçimler değişmez; kişi *da*’dan sonraki fiilde görünür.',
    ],
    rules: [
      ['Need: dative + treba(ju) // Brauchen: Dativ + treba(ju) // İhtiyaç: yönelme + treba(ju)', 'Treba mi … (sg.), Trebaju mi … (pl.). // Treba mi … / Trebaju mi … // Treba mi … / Trebaju mi …', [['Trebaju nam dvije karte.', 'We need two tickets. // Wir brauchen zwei Karten. // İki bilete ihtiyacımız var.']]],
      ['Regret // Bedauern // Pişmanlık', 'Trebao/Trebala sam … = I should have … // Ich hätte … sollen. // … -meliydim.', [['Trebala sam ti ranije reći.', 'I should have told you earlier. // Ich hätte es dir früher sagen sollen. // Sana daha önce söylemeliydim.']]],
    ],
    mist: [
      ['Ja trebam novu jaknu.', 'Treba mi nova jakna.', 'Both are heard, but the standard “need” pattern is dative + treba. // Beides hört man; Standard: Dativ + treba. // İkisi de duyulur; standart: yönelme + treba.'],
      ['Trebam da sam došao.', 'Trebao sam doći. / Trebalo je da dođem.', 'Regret = trebao sam + infinitive. // Bedauern = trebao sam + Infinitiv. // Pişmanlık = trebao sam + mastar.'],
    ],
    x: [
      C('tense_selection', '___ mi nove cipele. // … // …', ['Trebaju', 'Treba', 'Trebam'], 0, { i: FORM }),
      I('sentence_transformation', 'Express regret: “Nisam ponio kišobran.” → // Bedauern ausdrücken: // Pişmanlık bildirin:', 'Trebao sam ponijeti kišobran.|Trebala sam ponijeti kišobran.|Trebalo je da ponesem kišobran.'),
      C('correct_sentence_selection', WHICH, ['Ne treba da brineš.', 'Ne trebaš da brineš se.', 'Ne treba brineš.'], 0),
    ],
    rel: ['bs-g-trebati', 'bs-g-should-treba', 'bs-g-conditional-advice'],
  },
  {
    id: 'bs-g-comparative-advanced', level: 'B1', cat: 'adjectives',
    t: 'Comparisons in depth: mnogo veći, što … to, sve bolje // Vergleiche vertieft: mnogo veći, što … to, sve bolje // Ayrıntılı karşılaştırma: mnogo veći, što … to, sve bolje',
    e: [
      'Beyond the basic comparative (A2: *veći od / veći nego*):\n\n- **Degree:** *mnogo / puno / znatno veći* (much bigger), *malo / nešto veći* (a bit bigger), *daleko bolji* (far better).\n- **Comparison object:** *od* + genitive (*veći od Mostara*) or *nego* + nominative/clause (*veći nego Mostar; bolje nego što sam mislio*).\n- **Equality:** *isto tako … kao (i)*, *jednako … kao*; negative: *nije tako velik kao …*.\n- **Progressive:** *sve* + comparative = more and more: *sve skuplji, sve manje*.\n- **Proportional:** *što + comparative …, to + comparative …* = the more …, the more …: *Što više radiš, to više zaradiš.*\n- **As … as possible:** *što + comparative (+ moguće)*: *što prije (moguće), što više*.',
      'Über den einfachen Komparativ hinaus:\n\n- **Grad:** *mnogo/puno/znatno veći*, *malo/nešto veći*, *daleko bolji*.\n- **Vergleich:** *od* + Genitiv (*veći od Mostara*) oder *nego* (*bolje nego što sam mislio*).\n- **Gleichheit:** *isto tako … kao*, *nije tako velik kao …*.\n- **Steigerung:** *sve* + Komparativ = immer …: *sve skuplji*.\n- **Proportional:** *što …, to …* = je …, desto …\n- **So … wie möglich:** *što prije (moguće)*.',
      'Temel karşılaştırmanın ötesinde:\n\n- **Derece:** *mnogo/puno/znatno veći* (çok daha büyük), *malo/nešto veći* (biraz daha büyük), *daleko bolji* (çok daha iyi).\n- **Karşılaştırma:** *od* + tamlayan (*veći od Mostara*) ya da *nego* (*bolje nego što sam mislio*).\n- **Eşitlik:** *isto tako … kao*, *nije tako velik kao …*.\n- **Artış:** *sve* + karşılaştırma = gittikçe: *sve skuplji*.\n- **Orantı:** *što …, to …* = ne kadar …, o kadar …\n- **Mümkün olduğunca:** *što prije (moguće)*.',
    ],
    rules: [
      ['nego što + clause // nego što + Satz // nego što + cümle', 'Before a clause use nego što: Skuplje je nego što sam očekivao. // Vor einem Satz: nego što. // Cümleden önce nego što.', [['Grad je ljepši nego što sam mislila.', 'The town is nicer than I thought. // Die Stadt ist schöner, als ich dachte. // Şehir sandığımdan daha güzel.']]],
      ['što … to', 'Što duže čekamo, to je gore. // Je länger wir warten, desto schlimmer. // Ne kadar beklersek o kadar kötü.', [['Što je grad veći, to je saobraćaj gori.', 'The bigger the city, the worse the traffic. // Je größer die Stadt, desto schlimmer der Verkehr. // Şehir ne kadar büyükse trafik o kadar kötü.']]],
    ],
    mist: [
      ['Mnogo više veći.', 'Mnogo veći.', 'Don’t add više to a comparative. // Kein više vor dem Komparativ. // Karşılaştırmaya više eklenmez.'],
      ['Skuplje je nego sam mislio.', 'Skuplje je nego što sam mislio.', 'Before a clause: nego što. // Vor einem Satz: nego što. // Cümleden önce: nego što.'],
    ],
    x: [
      Z('fill_blank', 'Sarajevo je mnogo ___ (velik) od Jajca.', ['veće'], 'Sarajevo is much bigger than Jajce. // Sarajevo ist viel größer als Jajce. // Saraybosna Jajce’den çok daha büyük.'),
      C('correct_sentence_selection', WHICH, ['Film je bio bolji nego što sam očekivao.', 'Film je bio bolji nego sam očekivao.', 'Film je bio više bolji od očekivao.'], 0),
      I('sentence_transformation', 'Use što … to: “Ako više vježbaš, bolje sviraš.” → // Mit što … to: // što … to ile:', 'Što više vježbaš, to bolje sviraš.'),
    ],
    rel: ['bs-g-comparative', 'bs-g-superlative'],
  },
];
