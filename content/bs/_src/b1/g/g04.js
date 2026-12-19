// B1 grammar topics for chapters 11–15
const { C, Z, I, O, M, K } = require('../x');
const FORM = 'Choose the correct form. // Wähle die richtige Form. // Doğru biçimi seçin.';
const WHICH = 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru?';

module.exports = [
  {
    id: 'bs-g-purpose-clauses', level: 'B1', cat: 'syntax',
    t: 'Purpose clauses: da, da bi, kako bi, radi // Finalsätze: da, da bi, kako bi, radi // Amaç cümleleri: da, da bi, kako bi, radi',
    e: [
      'To say **why / for what purpose** something is done, Bosnian has several options:\n\n| form | example |\n|---|---|\n| **da + present** (very common, neutral) | *Došao sam **da ti pomognem**.* |\n| **da bi / kako bi + l-participle** (a bit more formal) | *Učim svaki dan **da bih položio** ispit.* / *… **kako bih položio** ispit.* |\n| **radi / zbog + genitive** (noun) | *Došla je u Sarajevo **radi studija**.* |\n| **za + accusative** (noun) | *Štedimo **za auto**.* |\n\nAfter verbs of motion (*ići, doći, otići*), Bosnian prefers **da + present**: *Idem **da kupim** hljeb.* The infinitive (*idem kupiti hljeb*) is also heard, but *da + present* sounds more natural in Bosnia.\n\nThe forms of *bi* agree with the subject: *da/kako bih, bi, bi, bismo, biste, bi*.',
      'Um auszudrücken, **wozu** man etwas tut, gibt es mehrere Möglichkeiten:\n\n- **da + Präsens** (sehr häufig): *Došao sam **da ti pomognem**.*\n- **da bi / kako bi + l-Partizip** (etwas formeller): *Učim **da bih položio** ispit.*\n- **radi / zbog + Genitiv** (Nomen): *Došla je **radi studija**.*\n- **za + Akkusativ**: *Štedimo **za auto**.*\n\nNach Bewegungsverben bevorzugt man **da + Präsens**: *Idem **da kupim** hljeb.* Die Formen von *bi* richten sich nach dem Subjekt: *bih, bi, bi, bismo, biste, bi*.',
      '**Ne amaçla** bir şey yapıldığını söylemenin birkaç yolu vardır:\n\n- **da + şimdiki zaman** (çok yaygın): *Došao sam **da ti pomognem**.* (Sana yardım etmek için geldim.)\n- **da bi / kako bi + l-ortacı** (biraz daha resmî): *Učim **da bih položio** ispit.*\n- **radi / zbog + tamlayan** (isimle): *Došla je **radi studija**.*\n- **za + belirtme**: *Štedimo **za auto**.*\n\nHareket fiillerinden sonra **da + şimdiki zaman** tercih edilir: *Idem **da kupim** hljeb.* *bi*’nin biçimleri özneye uyar: *bih, bi, bi, bismo, biste, bi*.',
    ],
    rules: [
      ['da + present', 'Neutral, the most frequent purpose construction. // Neutral, am häufigsten. // Nötr, en sık kullanılan yapı.', [['Zovem te da te pitam nešto.', 'I’m calling you to ask you something. // Ich rufe dich an, um dich etwas zu fragen. // Sana bir şey sormak için arıyorum.']]],
      ['da bi / kako bi', 'bi agrees with the subject: bih, bi, bismo, biste. // bi richtet sich nach dem Subjekt. // bi özneye uyar.', [['Ustali smo rano kako bismo stigli na autobus.', 'We got up early to catch the bus. // Wir sind früh aufgestanden, um den Bus zu erreichen. // Otobüse yetişmek için erken kalktık.']]],
      ['radi + genitive', 'With a noun: radi posla, radi zdravlja. // Mit Nomen. // İsimle.', [['Preselio se u Mostar radi posla.', 'He moved to Mostar for work. // Er ist wegen der Arbeit nach Mostar gezogen. // İş için Mostar’a taşındı.']]],
    ],
    mist: [
      ['Učim da bi položio ispit. (ja)', 'Učim da bih položio ispit.', 'With ja the form is bih. // Bei ja heißt es bih. // ja ile bih.'],
      ['Došao sam da ti pomažem sutra.', 'Došao sam da ti pomognem.', 'For a single goal use the perfective verb. // Für ein einmaliges Ziel perfektives Verb. // Tek seferlik amaç için tamamlanmış fiil.'],
    ],
    x: [
      C('case_selection', 'Ostali smo kod kuće kako ___ odmorili. // … // …', ['bismo', 'bi', 'smo'], 0, { i: FORM }),
      Z('fill_blank', 'Idem u apoteku da ___ (kupiti) lijekove.', ['kupim'], 'I’m going to the pharmacy to buy medicine. // Ich gehe in die Apotheke, um Medikamente zu kaufen. // İlaç almak için eczaneye gidiyorum.', { i: FORM }),
      I('sentence_transformation', 'Rewrite with kako bi: “Učim njemački da mogu raditi u Beču.” (ja, m.) → // Mit kako bi: // kako bi ile:', 'Učim njemački kako bih mogao raditi u Beču.|Učim njemački kako bih mogla raditi u Beču.'),
    ],
    rel: ['bs-g-kako-bi', 'bs-g-conditional-present', 'bs-g-subordinate-da-clauses'],
  },
  {
    id: 'bs-g-kako-bi', level: 'B1', cat: 'syntax',
    t: 'kako bi + l-participle: in order to // kako bi + l-Partizip: damit, um … zu // kako bi + l-ortacı: -mek için',
    e: [
      '**kako bi** introduces a purpose clause in a slightly more formal or written style. It is built exactly like the conditional: **kako + bih/bi/bi/bismo/biste/bi + l-participle**.\n\n*Svaki dan čitam **kako bih** poboljšao rječnik.*\n*Profesorica je govorila polako **kako bi** je svi razumjeli.*\n\nIt works with the **same** subject (*I read so that I improve*) and with a **different** subject (*she spoke slowly so that everyone understood her*).\n\n**da bi** means the same and is equally correct: *Čitam **da bih** poboljšao rječnik.*\n\nThe negative is *kako ne bi* / *da ne bi* = so that not, lest: *Ponio sam kišobran **da ne bih** pokisao.*',
      '**kako bi** leitet einen Finalsatz ein (etwas formeller). Bildung wie der Konditional: **kako + bih/bi/bismo/biste + l-Partizip**.\n\n*Svaki dan čitam **kako bih** poboljšao rječnik.* (… um meinen Wortschatz zu verbessern.)\n*Profesorica je govorila polako **kako bi** je svi razumjeli.* (… damit alle sie verstanden.)\n\nGleiches oder anderes Subjekt möglich. **da bi** bedeutet dasselbe. Verneinung: *kako ne bi / da ne bi* (damit nicht): *Ponio sam kišobran **da ne bih** pokisao.*',
      '**kako bi** biraz daha resmî bir amaç cümlesi başlatır. Şart kipi gibi kurulur: **kako + bih/bi/bismo/biste + l-ortacı**.\n\n*Svaki dan čitam **kako bih** poboljšao rječnik.* (Kelime hazinemi geliştirmek için her gün okuyorum.)\n*Profesorica je govorila polako **kako bi** je svi razumjeli.* (Herkes anlasın diye yavaş konuştu.)\n\nAynı ya da farklı özneyle kullanılabilir. **da bi** aynı anlamdadır. Olumsuz: *kako ne bi / da ne bi* (-memek için): *Ponio sam kišobran **da ne bih** pokisao.*',
    ],
    rules: [
      ['Same subject // Gleiches Subjekt // Aynı özne', 'kako bih/bismo … // … // …', [['Štedimo kako bismo ljeti putovali.', 'We save so that we can travel in summer. // Wir sparen, um im Sommer zu reisen. // Yazın seyahat etmek için tasarruf ediyoruz.']]],
      ['Different subject // Anderes Subjekt // Farklı özne', 'kako bi + other subject // … // …', [['Ugasila sam televizor kako bi djeca zaspala.', 'I turned off the TV so that the children would fall asleep. // Ich habe den Fernseher ausgeschaltet, damit die Kinder einschlafen. // Çocuklar uyusun diye televizyonu kapattım.']]],
      ['kako ne bi / da ne bi', 'so that … not // damit … nicht // -memek için', [['Krenuli smo ranije da ne bismo zakasnili.', 'We set off earlier so as not to be late. // Wir sind früher losgefahren, um nicht zu spät zu kommen. // Geç kalmamak için daha erken yola çıktık.']]],
    ],
    mist: [
      ['Učim kako sam položio ispit.', 'Učim kako bih položio ispit.', 'Purpose needs bi-forms, not sam. // Zweck braucht bi-Formen. // Amaç için bi biçimleri gerekir.'],
      ['Krenuli smo ranije kako ne zakasnimo.', 'Krenuli smo ranije kako ne bismo zakasnili.', 'kako ne bi + l-participle. // … // …'],
    ],
    x: [
      C('case_selection', 'Ona radi dva posla kako ___ platila kiriju. // … // …', ['bi', 'bih', 'bismo'], 0, { i: FORM }),
      Z('multiple_blanks', 'Govorite glasnije kako ___ vas svi ___ (čuti).', ['bi', 'čuli'], 'Speak louder so that everyone can hear you. // Sprechen Sie lauter, damit alle Sie hören. // Herkes duysun diye daha yüksek sesle konuşun.', { i: FORM }),
      C('correct_sentence_selection', WHICH, ['Uzela sam jaknu da ne bih ozebla.', 'Uzela sam jaknu da ne bi ozebla. (ja)', 'Uzela sam jaknu da ne sam ozebla.'], 0),
    ],
    rel: ['bs-g-purpose-clauses', 'bs-g-conditional-present'],
  },
  {
    id: 'bs-g-relative-ciji', level: 'B1', cat: 'pronouns',
    t: 'The relative čiji (whose) // Das Relativpronomen čiji (dessen/deren) // İlgi zamiri čiji (kimin)',
    e: [
      '**čiji** = *whose*. In questions you already know it: *Čija je ovo torba?* As a relative pronoun it links a clause to a noun:\n\n*To je čovjek **čija** kuća stoji pored rijeke.*\n\n**Important:** čiji agrees with the noun that is **owned** (here *kuća*, feminine), not with the owner (*čovjek*). This is different from English *whose* and from German *dessen/deren*, which agree with the owner.\n\n| owned noun | form |\n|---|---|\n| m. sg. | čiji (sin), čijeg (sina), čijem (sinu) |\n| f. sg. | čija (kuća), čiju (kuću), čijoj (kući) |\n| n. sg. | čije (ime), čijem (selu) |\n| plural | čiji / čije / čija |\n\nIt declines like an adjective such as *moj*.',
      '**čiji** = *dessen/deren*. Als Relativpronomen: *To je čovjek **čija** kuća stoji pored rijeke.*\n\n**Wichtig:** čiji richtet sich nach dem **besessenen** Nomen (hier *kuća*, feminin), nicht nach dem Besitzer – anders als im Deutschen (dessen/deren nach dem Besitzer!).\n\n- m.: čiji, čijeg, čijem\n- f.: čija, čiju, čijoj\n- n.: čije, čijem\n- Plural: čiji / čije / čija\n\nDekliniert wie *moj*.',
      '**čiji** = *kimin*. İlgi zamiri olarak: *To je čovjek **čija** kuća stoji pored rijeke.* (Bu, evi nehrin kenarında olan adam.)\n\n**Önemli:** čiji, sahibine değil **sahip olunan** isme (burada dişil *kuća*) uyar.\n\n- eril: čiji, čijeg, čijem\n- dişil: čija, čiju, čijoj\n- nötr: čije, čijem\n- çoğul: čiji / čije / čija\n\n*moj* gibi çekimlenir. Türkçede bunu genellikle iyelik ekiyle karşılarız: *evi nehrin kenarında olan adam*.',
    ],
    rules: [
      ['Agreement with the owned noun // Kongruenz mit dem Besessenen // Sahip olunana uyum', 'žena čiji muž, čovjek čija žena // … // …', [['Znaš li komšinicu čiji muž vozi taksi?', 'Do you know the neighbour whose husband drives a taxi? // Kennst du die Nachbarin, deren Mann Taxi fährt? // Kocası taksi şoförü olan komşuyu tanıyor musun?']]],
      ['Case by function // Kasus nach Funktion // Göreve göre hâl', 'Case depends on the role in the relative clause. // … // …', [['To je student čiji sam rad čitao.', 'That’s the student whose paper I read. // Das ist der Student, dessen Arbeit ich gelesen habe. // Bu, ödevini okuduğum öğrenci.']]],
    ],
    mist: [
      ['To je žena čija sin radi u Njemačkoj.', 'To je žena čiji sin radi u Njemačkoj.', 'sin is masculine → čiji. // sin ist maskulin. // sin eril.'],
      ['To je čovjek koji kuća je velika.', 'To je čovjek čija je kuća velika.', 'Use čiji for possession. // Für Besitz čiji. // Sahiplik için čiji.'],
    ],
    x: [
      C('case_selection', 'Profesor ___ predavanja volim ide u penziju. // … // …', ['čija', 'čiji', 'čije'], 0, { i: FORM, x: 'predavanja = n. plural → čija. // n. Plural. // nötr çoğul.' }),
      C('case_selection', 'To je djevojka s ___ sestrom studiram. // … // …', ['čijom', 'čija', 'čijoj'], 0, { i: FORM }),
      I('sentence_transformation', 'Join: “Ovo je pjevač. Njegove pjesme svi znaju.” → // Verbinde: // Birleştirin:', 'Ovo je pjevač čije pjesme svi znaju.'),
    ],
    rel: ['bs-g-relative-koji', 'bs-g-relative-sto'],
  },
  {
    id: 'bs-g-reported-speech', level: 'B1', cat: 'syntax',
    t: 'Reported speech: statements, questions, requests // Indirekte Rede: Aussagen, Fragen, Bitten // Dolaylı anlatım: ifadeler, sorular, ricalar',
    e: [
      'Reported speech in Bosnian is simple: **the tense of the original sentence stays the same** (no backshift as in English).\n\n| direct | reported |\n|---|---|\n| „Umoran sam.“ | Rekao je **da je** umoran. |\n| „Doći ću sutra.“ | Rekla je **da će doći** sutra. |\n| „Jesi li gladan?“ | Pitala me **da li sam** gladan. / … **jesam li** gladan. |\n| „Gdje živiš?“ | Pitao me **gdje živim**. |\n| „Zatvori prozor!“ | Rekla mi je **da zatvorim** prozor. |\n\n- statements → **da** + same tense\n- yes/no questions → **da li** or **li** after the verb\n- wh-questions → keep the question word\n- commands/requests → **da + present**\n\nPersons and pronouns change logically: *„Volim te“* → *Rekao je da me voli.*\n\nIn news language you often find **kaže da**, **navodi da**, **ističe da**, **prema riječima …**.',
      'Indirekte Rede ist einfach: **Die Zeitform bleibt gleich** (keine Zeitverschiebung, kein Konjunktiv).\n\n- Aussage → **da** + gleiche Zeit: *Rekao je da je umoran.*\n- Ja/Nein-Frage → **da li** / **li**: *Pitala me da li sam gladan.*\n- W-Frage → Fragewort bleibt: *Pitao me gdje živim.*\n- Aufforderung → **da + Präsens**: *Rekla mi je da zatvorim prozor.*\n\nPersonen und Pronomen ändern sich logisch. In Nachrichten: *kaže da, navodi da, ističe da, prema riječima …*.',
      'Dolaylı anlatım kolaydır: **asıl cümlenin zamanı aynı kalır**.\n\n- İfade → **da** + aynı zaman: *Rekao je da je umoran.* (Yorgun olduğunu söyledi.)\n- Evet/hayır sorusu → **da li** / **li**: *Pitala me da li sam gladan.*\n- Soru kelimeli soru → soru kelimesi kalır: *Pitao me gdje živim.*\n- Emir/rica → **da + şimdiki zaman**: *Rekla mi je da zatvorim prozor.*\n\nKişiler ve zamirler mantıklı biçimde değişir. Haberlerde: *kaže da, navodi da, ističe da, prema riječima …*.',
    ],
    rules: [
      ['No backshift // Keine Zeitverschiebung // Zaman kaydırma yok', '„Radim.“ → Rekao je da radi. // … // …', [['Ministar je rekao da će nova cesta biti gotova iduće godine.', 'The minister said the new road would be finished next year. // Der Minister sagte, die neue Straße werde nächstes Jahr fertig sein. // Bakan yeni yolun gelecek yıl biteceğini söyledi.']]],
      ['Questions // Fragen // Sorular', 'da li / question word // da li / Fragewort // da li / soru kelimesi', [['Novinarka ga je pitala zašto je dao ostavku.', 'The journalist asked him why he had resigned. // Die Journalistin fragte ihn, warum er zurückgetreten sei. // Gazeteci ona neden istifa ettiğini sordu.']]],
      ['Requests // Bitten // Ricalar', 'reći / zamoliti + da + present // … // …', [['Zamolio me da mu pošaljem tekst.', 'He asked me to send him the text. // Er bat mich, ihm den Text zu schicken. // Ona metni göndermemi rica etti.']]],
    ],
    mist: [
      ['Rekao je da je bio umoran. (for „Umoran sam.“)', 'Rekao je da je umoran.', 'Keep the original tense. // Zeit beibehalten. // Asıl zamanı koruyun.'],
      ['Pitala me gdje živim li.', 'Pitala me gdje živim.', 'No li with question words. // Kein li bei Fragewörtern. // Soru kelimesiyle li yok.'],
    ],
    x: [
      C('correct_sentence_selection', 'Amra: „Kasnim deset minuta.“ → // … // …', ['Amra je rekla da kasni deset minuta.', 'Amra je rekla da je kasnila deset minuta.', 'Amra je rekla da kasnim deset minuta.'], 0),
      I('sentence_transformation', 'Report: Tarik me pitao: „Gdje radiš?“ → // Indirekt: // Dolaylı:', 'Tarik me pitao gdje radim.'),
      I('sentence_transformation', 'Report: Mama mi je rekla: „Kupi hljeb!“ → // Indirekt: // Dolaylı:', 'Mama mi je rekla da kupim hljeb.'),
    ],
    rel: ['bs-g-indirect-speech-intro', 'bs-g-indirect-questions', 'bs-g-subordinate-da-clauses'],
  },
  {
    id: 'bs-g-conditional-past-intro', level: 'B1', cat: 'verbs',
    t: 'Unreal past: da sam znao, došao bih // Irreale Vergangenheit: da sam znao, došao bih // Gerçekleşmemiş geçmiş: da sam znao, došao bih',
    e: [
      'To talk about **things that did not happen** in the past (*if I had known, I would have come*), Bosnian uses:\n\n**da + perfekat**, **conditional** (*bih + l-participle*):\n\n*Da sam znao, došao bih.* – If I had known, I would have come.\n*Da je padala kiša, ne bismo išli na izlet.* – If it had rained, we wouldn’t have gone on the trip.\n\nThe “if” clause with **da + perfekat** shows that the condition is unreal. The main clause usually uses the **ordinary conditional** – the context makes it clear that we talk about the past.\n\nIn careful or literary style you can also meet the **past conditional**: *bio bih došao* (*I would have come*). You only need to recognise it.\n\nCompare:\n- *Ako imaš vremena, dođi.* (real)\n- *Kad bih imao vremena, došao bih.* (unreal, now)\n- *Da sam imao vremena, došao bih.* (unreal, past)',
      'Für **nicht eingetretene** Ereignisse in der Vergangenheit (*hätte ich gewusst, wäre ich gekommen*):\n\n**da + Perfekt**, **Konditional**:\n\n*Da sam znao, došao bih.* (Hätte ich es gewusst, wäre ich gekommen.)\n\nIm Hauptsatz steht meist der normale Konditional. In gehobenem Stil gibt es auch *bio bih došao* (nur erkennen).\n\nVergleich: *Ako imaš vremena …* (real) – *Kad bih imao vremena …* (irreal, jetzt) – *Da sam imao vremena …* (irreal, Vergangenheit).',
      'Geçmişte **gerçekleşmemiş** olaylar için (*bilseydim gelirdim*):\n\n**da + perfekat**, **şart kipi**:\n\n*Da sam znao, došao bih.* (Bilseydim gelirdim.)\n\nAna cümlede genellikle normal şart kipi kullanılır. Edebî üslupta *bio bih došao* da görülür (tanımanız yeterli).\n\nKarşılaştırın: *Ako imaš vremena …* (gerçek) – *Kad bih imao vremena …* (gerçek dışı, şimdi) – *Da sam imao vremena …* (gerçek dışı, geçmiş).',
    ],
    rules: [
      ['da + perfekat, bih + l-participle', 'Unreal past condition. // Irreale Bedingung in der Vergangenheit. // Geçmişte gerçek dışı koşul.', [['Da smo ranije krenuli, ne bismo zakasnili.', 'If we had set off earlier, we wouldn’t have been late. // Wären wir früher losgefahren, hätten wir uns nicht verspätet. // Daha erken yola çıksaydık geç kalmazdık.']]],
      ['Recognition: bio bih + l-participle', 'Past conditional (formal/literary). // Konditional II (gehoben). // Geçmiş şart kipi (resmî/edebî).', [['Da su tvornicu zatvorili, rijeka bi bila ostala čista.', 'If they had closed the factory, the river would have stayed clean. // Hätte man die Fabrik geschlossen, wäre der Fluss sauber geblieben. // Fabrikayı kapatsalardı nehir temiz kalırdı.']]],
    ],
    mist: [
      ['Ako sam znao, došao bih.', 'Da sam znao, došao bih.', 'Unreal past needs da, not ako. // Irreal: da, nicht ako. // Gerçek dışı için da.'],
      ['Da sam znao, došao sam.', 'Da sam znao, došao bih.', 'Main clause in the conditional. // Hauptsatz im Konditional. // Ana cümle şart kipinde.'],
    ],
    x: [
      C('tense_selection', 'Da si me pitala, ___ ti. // … // …', ['pomogao bih', 'pomogao sam', 'pomoći ću'], 0, { i: FORM }),
      Z('multiple_blanks', 'Da ___ (mi) reciklirali, bilo ___ manje smeća.', ['smo', 'bi'], 'If we had recycled, there would have been less rubbish. // Hätten wir recycelt, gäbe es weniger Müll. // Geri dönüşüm yapsaydık daha az çöp olurdu.', { i: FORM }),
      C('correct_sentence_selection', WHICH, ['Da je padao snijeg, ostali bismo kod kuće.', 'Ako je padao snijeg, ostali bismo kod kuće.', 'Da je padao snijeg, ostali smo kod kuće bi.'], 0),
    ],
    rel: ['bs-g-conditional-present', 'bs-g-conditional-clauses-kad-bi', 'bs-g-conditional-clauses-ako'],
  },
  {
    id: 'bs-g-relative-sto', level: 'B1', cat: 'pronouns',
    t: 'The relative što: sve što, ono što, …, što me iznenadilo // Das Relativpronomen što: alles, was … // İlgi zamiri što: sve što, ono što …',
    e: [
      '**što** as a relative pronoun is used:\n\n1. after **pronouns** like *sve, ono, nešto, ništa, ovo, to*:\n   *Sve **što** znam naučila sam od bake.* – *Ono **što** mi se sviđa je muzika.*\n2. to refer to **a whole clause** (English *which*):\n   *Film je trajao tri sata, **što** je bilo previše.*\n3. in colloquial speech instead of *koji* (only nominative/accusative, **recognition only**):\n   *Čovjek **što** stoji tamo …* = *Čovjek **koji** stoji tamo …* (neutral standard)\n\n**što** declines like a pronoun: *čega, čemu, šta/što, čim*: *Ono **o čemu** pričamo je važno.*\n\nNote: after nouns, use **koji** in standard writing: *film **koji** sam gledao*, not *film što sam gledao*.',
      '**što** als Relativpronomen:\n\n1. nach **Pronomen** wie *sve, ono, nešto, ništa*: *Sve **što** znam … (alles, was ich weiß)*\n2. bezogen auf einen **ganzen Satz** (dt. *was*): *Film je trajao tri sata, **što** je bilo previše.*\n3. umgangssprachlich statt *koji* (nur erkennen): *Čovjek **što** stoji tamo …*\n\nDekliniert: *čega, čemu, čim*: *Ono **o čemu** pričamo …* Nach Nomen im Standard: **koji**.',
      '**što** ilgi zamiri olarak:\n\n1. *sve, ono, nešto, ništa* gibi **zamirlerden** sonra: *Sve **što** znam … (bildiğim her şey)*\n2. **bütün bir cümleye** gönderme için: *Film je trajao tri sata, **što** je bilo previše.* (Film üç saat sürdü, bu da çok fazlaydı.)\n3. konuşma dilinde *koji* yerine (sadece tanıma): *Čovjek **što** stoji tamo …*\n\nÇekimlenir: *čega, čemu, čim*: *Ono **o čemu** pričamo …* Standart dilde isimlerden sonra **koji** kullanılır.',
    ],
    rules: [
      ['sve/ono/nešto što', 'After pronouns. // Nach Pronomen. // Zamirlerden sonra.', [['Nešto što nikad neću zaboraviti je koncert u Zetri.', 'Something I’ll never forget is the concert in Zetra. // Etwas, das ich nie vergessen werde, ist das Konzert in der Zetra. // Asla unutmayacağım bir şey Zetra’daki konser.']]],
      ['… , što + whole clause', 'Refers to the previous clause. // Bezieht sich auf den ganzen Satz. // Önceki cümlenin tamamına gönderme yapar.', [['Karte su bile rasprodate, što nas je jako razočaralo.', 'The tickets were sold out, which disappointed us a lot. // Die Karten waren ausverkauft, was uns sehr enttäuschte. // Biletler tükenmişti, bu da bizi çok hayal kırıklığına uğrattı.']]],
    ],
    mist: [
      ['Sve koje znam …', 'Sve što znam …', 'After sve (= everything) use što. // Nach sve: što. // sve’den sonra što.'],
      ['Ono o što pričamo …', 'Ono o čemu pričamo …', 'o + locative: čemu. // o + Lokativ. // o + bulunma hâli.'],
    ],
    x: [
      C('case_selection', 'To je sve ___ imam. // … // …', ['što', 'koje', 'čije'], 0, { i: FORM }),
      C('case_selection', 'Ono ___ se bojim je trema. // … // …', ['čega', 'što', 'čemu'], 0, { i: FORM, x: 'bojati se + genitive → čega. // + Genitiv. // + tamlayan.' }),
      I('sentence_transformation', 'Join with “, što”: “Predstava je počela kasno. To je publiku naljutilo.” → // Mit „, što“: // “, što” ile:', 'Predstava je počela kasno, što je publiku naljutilo.|Predstava je počela kasno, što je naljutilo publiku.'),
    ],
    rel: ['bs-g-relative-koji', 'bs-g-relative-ciji'],
  },
];
