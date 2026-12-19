// B1 grammar topics for chapters 8–10
const { C, Z, I, O, M, K } = require('../x');
const FORM = 'Choose the correct form. // Wähle die richtige Form. // Doğru biçimi seçin.';
const WHICH = 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru?';

module.exports = [
  {
    id: 'bs-g-pluperfect-intro', level: 'B1', cat: 'verbs',
    t: 'The pluperfect (recognition): bio sam otišao // Das Plusquamperfekt (Erkennen): bio sam otišao // Pluskvamperfekat (tanıma): bio sam otišao',
    e: [
      'The **pluperfect** (pluskvamperfekat) describes an action that had been completed **before** another past action.\n\n**Form:** perfekat of *biti* + l-participle of the main verb:\n\n| | m. | f. |\n|---|---|---|\n| ja | bio sam otišao | bila sam otišla |\n| ti | bio si otišao | bila si otišla |\n| on/ona | bio je otišao | bila je otišla |\n| mi | bili smo otišli | bile smo otišle |\n| vi | bili ste otišli | bile ste otišle |\n| oni/one | bili su otišli | bile su otišle |\n\n*Kad smo stigli, voz je već **bio otišao**.*\n\nIn everyday speech the pluperfect is not very frequent: people usually say *voz je već otišao*. You will meet it in narratives, literature and careful speech. A literary variant uses the imperfect of *biti*: *bijaše otišao* – you only need to recognise it.',
      'Das **Plusquamperfekt** beschreibt eine Handlung, die **vor** einer anderen vergangenen Handlung abgeschlossen war.\n\n**Bildung:** Perfekt von *biti* + l-Partizip: *bio sam otišao / bila sam otišla, bili smo otišli*.\n\n*Kad smo stigli, voz je već **bio otišao**.* (Als wir ankamen, war der Zug schon abgefahren.)\n\nIm Alltag selten – meist sagt man *voz je već otišao*. Häufig in Erzählungen und Literatur. Literarische Variante: *bijaše otišao* (nur erkennen).',
      '**Pluskvamperfekat**, geçmişteki başka bir eylemden **önce** tamamlanmış bir eylemi anlatır (Türkçe *-mişti*).\n\n**Yapılış:** *biti*’nin perfekatı + asıl fiilin l-ortacı: *bio sam otišao / bila sam otišla, bili smo otišli*.\n\n*Kad smo stigli, voz je već **bio otišao**.* (Vardığımızda tren çoktan gitmişti.)\n\nGünlük dilde pek sık değildir – genellikle *voz je već otišao* denir. Anlatılarda ve edebiyatta karşınıza çıkar. Edebî bir biçim: *bijaše otišao* (sadece tanımanız yeterli).',
    ],
    rules: [
      ['Earlier past // Vorvergangenheit // Geçmişin geçmişi', 'Two past events: the earlier one can be in the pluperfect. // Zwei vergangene Ereignisse: das frühere im Plusquamperfekt. // İki geçmiş olay: önceki pluskvamperfekat’ta olabilir.', [['Bila sam zaboravila ključeve, pa sam zvonila komšinici.', 'I had forgotten my keys, so I rang my neighbour’s bell. // Ich hatte die Schlüssel vergessen, also klingelte ich bei der Nachbarin. // Anahtarlarımı unutmuştum, bu yüzden komşunun zilini çaldım.']]],
      ['Everyday alternative // Alltagsvariante // Günlük alternatif', 'perfekat + već: Voz je već otišao. // Perfekt + već. // perfekat + već.', [['Kad sam ga nazvao, već je bio zaspao. / … već je zaspao.', 'When I called him, he had already fallen asleep. // Als ich ihn anrief, war er schon eingeschlafen. // Onu aradığımda çoktan uyumuştu.']]],
    ],
    mist: [
      ['Bio sam otići.', 'Bio sam otišao.', 'Use the l-participle, not the infinitive. // l-Partizip, nicht Infinitiv. // Mastar değil, l-ortacı.'],
      ['Sam bio otišao.', 'Bio sam otišao. / Ja sam bio otišao.', 'sam cannot stand first. // sam nie am Satzanfang. // sam cümle başında olmaz.'],
    ],
    x: [
      Z('verb_conjugation', 'Kad je Selma stigla, mi smo već ___ ___ (večerati).', ['bili', 'večerali'], 'When Selma arrived, we had already had dinner. // Als Selma ankam, hatten wir schon zu Abend gegessen. // Selma geldiğinde biz çoktan akşam yemeğini yemiştik.', { i: FORM }),
      C('correct_sentence_selection', WHICH, ['Film je već bio počeo.', 'Film je već bio počnem.', 'Film bio je već počeo je.'], 0),
      I('sentence_transformation', 'Everyday style: “Bili smo zaboravili kartu.” → (perfekat) // Alltagsstil (Perfekt): // Günlük üslup (perfekat):', 'Zaboravili smo kartu.|Bili smo zaboravili kartu.'),
    ],
    rel: ['bs-g-perfekat-review', 'bs-g-aorist-recognition'],
  },
  {
    id: 'bs-g-passive-participle', level: 'B1', cat: 'verbs',
    t: 'Passive participle and passive: plaćen, otvoren, napisan // Passivpartizip und Passiv: plaćen, otvoren, napisan // Edilgen ortaç ve edilgen çatı: plaćen, otvoren, napisan',
    e: [
      'The **passive participle** (trpni pridjev) is a verbal adjective meaning “done, made”. It is formed mostly from **perfective transitive** verbs:\n\n| verb type | ending | examples |\n|---|---|---|\n| -ati | -an | napisati → napisan, poslati → poslan |\n| -iti / -jeti | -en (with consonant change) | platiti → plaćen, zatvoriti → zatvoren, oštetiti → oštećen, vidjeti → viđen |\n| some short verbs | -t | uzeti → uzet, početi → počet, zauzeti → zauzet |\n\nConsonant changes before -en: t → ć (platiti → plaćen), d → đ (roditi → rođen), s → š (nositi → nošen), z → ž, st → šć, p/b/m/v → plj/blj/mlj/vlj (kupiti → kupljen, praviti → pravljen).\n\nIt declines like an adjective: *plaćen račun, plaćena karta, plaćeno parkiranje, plaćeni računi*.\n\n**Passive:** *biti* + passive participle: *Most **je otvoren** prošle godine.* (The bridge was opened last year.) *Karte **su prodane**.* Future: *Most **će biti otvoren** u maju.*\n\nThe agent (*od strane* + genitive) exists in official style but is avoided in good Bosnian; prefer an active sentence.',
      'Das **Passivpartizip** ist ein Verbaladjektiv („gemacht, getan“), meist von vollendeten transitiven Verben: -ati → -an (napisan, poslan); -iti/-jeti → -en mit Konsonantenwechsel (plaćen, zatvoren, oštećen, viđen, kupljen, rođen); einige -t (uzet).\n\nKonsonantenwechsel: t → ć, d → đ, s → š, p/b/m/v → plj/blj/mlj/vlj.\n\nDekliniert wie ein Adjektiv: *plaćen račun, plaćena karta*.\n\n**Passiv:** *biti* + Partizip: *Most je otvoren prošle godine.* Futur: *Most će biti otvoren u maju.* Der Handelnde (*od strane* + Gen.) ist amtlich, wird aber besser vermieden.',
      '**Edilgen ortaç** “yapılmış” anlamında fiilden türeyen bir sıfattır; çoğunlukla bitmiş geçişli fiillerden yapılır: -ati → -an (napisan, poslan); -iti/-jeti → ünsüz değişimiyle -en (plaćen, zatvoren, oštećen, viđen, kupljen, rođen); bazıları -t (uzet).\n\nÜnsüz değişimi: t → ć, d → đ, s → š, p/b/m/v → plj/blj/mlj/vlj.\n\nSıfat gibi çekimlenir: *plaćen račun, plaćena karta*.\n\n**Edilgen çatı:** *biti* + ortaç: *Most je otvoren prošle godine.* (Köprü geçen yıl açıldı.) Gelecek: *Most će biti otvoren u maju.* Eylemi yapanı belirten *od strane* + tamlayan resmî dilde vardır ama iyi Boşnakçada kaçınılır.',
    ],
    rules: [
      ['Agreement // Kongruenz // Uyum', 'The participle agrees with the subject: Prozor je zatvoren. Vrata su zatvorena. Škola je zatvorena. // Das Partizip richtet sich nach dem Subjekt. // Ortaç özneyle uyuşur.', [['Pisma su poslana juče.', 'The letters were sent yesterday. // Die Briefe wurden gestern verschickt. // Mektuplar dün gönderildi.']]],
      ['In signs and rules // In Schildern und Regeln // Tabelalarda ve kurallarda', 'Neuter impersonal: Zabranjeno pušenje. Ulaz zabranjen. Otvoreno 0–24. // Neutrum unpersönlich. // Nötr, kişisiz.', [['Zabranjeno je parkiranje ispred ulaza.', 'Parking in front of the entrance is forbidden. // Parken vor dem Eingang ist verboten. // Girişin önüne park etmek yasaktır.']]],
    ],
    mist: [
      ['Račun je platen.', 'Račun je plaćen.', 't + en → ćen. // t + en → ćen. // t + en → ćen.'],
      ['Vrata je zatvoren.', 'Vrata su zatvorena.', 'vrata is neuter plural. // vrata ist Neutrum Plural. // vrata nötr çoğul.'],
    ],
    x: [
      M('word_matching', [['kupiti', 'kupljen'], ['roditi', 'rođen'], ['napisati', 'napisan'], ['uzeti', 'uzet']], { i: 'Match the verb and the participle. // Ordne zu. // Eşleştirin.' }),
      Z('fill_blank', 'Novi most će biti ___ (otvoriti) sljedeće godine.', ['otvoren'], 'The new bridge will be opened next year. // Die neue Brücke wird nächstes Jahr eröffnet. // Yeni köprü gelecek yıl açılacak.', { i: FORM }),
      C('tense_selection', 'Karte su već ___. // … // …', ['prodane', 'prodan', 'prodano'], 0, { i: FORM }),
    ],
    rel: ['bs-g-passive-se', 'bs-g-verbal-adjectives-intro'],
  },
  {
    id: 'bs-g-indirect-speech-intro', level: 'B1', cat: 'syntax',
    t: 'Reporting what others said: rekao je da …, pitala je da li … // Wiedergeben, was andere sagten // Başkalarının söylediklerini aktarmak',
    e: [
      '**Statements** → *da* + **same tense** as the original (no backshift as in English or German):\n- „Umorna sam.“ → *Rekla je **da je** umorna.*\n- „Doći ću.“ → *Rekao je **da će** doći.*\n\n**Yes/no questions** → *da li* + verb, or verb + *li*:\n- „Imate li račun?“ → *Pitala je **da li** imam račun.* / *… **imam li** račun.*\n\n**Wh-questions** → keep the question word:\n- „Gdje radiš?“ → *Pitao me **gdje** radim.*\n\n**Commands and requests** → *da* + present:\n- „Sjedite!“ → *Rekao nam je **da sjednemo**.*\n- „Nemoj kasniti!“ → *Rekla mi je **da ne kasnim**.*\n\nChange pronouns and verb persons logically (ja → on/ona, moj → njegov/njen or svoj).',
      '**Aussagen** → *da* + **gleiche Zeit** wie im Original (keine Zeitverschiebung, kein Konjunktiv): „Umorna sam.“ → *Rekla je da je umorna.*\n\n**Ja/Nein-Fragen** → *da li* + Verb oder Verb + *li*: *Pitala je da li imam račun / imam li račun.*\n\n**W-Fragen** → Fragewort bleibt: *Pitao me gdje radim.*\n\n**Aufforderungen** → *da* + Präsens: „Sjedite!“ → *Rekao nam je da sjednemo.*\n\nPronomen und Personen logisch anpassen.',
      '**Bildirme cümleleri** → *da* + orijinaldekiyle **aynı zaman** (zaman kayması yok): „Umorna sam.“ → *Rekla je da je umorna.* (Yorgun olduğunu söyledi.)\n\n**Evet/hayır soruları** → *da li* + fiil ya da fiil + *li*: *Pitala je da li imam račun / imam li račun.*\n\n**Soru kelimeli sorular** → soru kelimesi kalır: *Pitao me gdje radim.*\n\n**Emir ve ricalar** → *da* + şimdiki zaman: „Sjedite!“ → *Rekao nam je da sjednemo.*\n\nZamirleri ve şahısları mantığa göre değiştirin.',
    ],
    rules: [
      ['No backshift // Keine Zeitverschiebung // Zaman kayması yok', '„Živim u Tuzli.“ → Rekao je da živi u Tuzli. // Er sagte, er lebe in Tuzla. // Tuzla’da yaşadığını söyledi.', [['Rekla je da radi u bolnici.', 'She said she worked at a hospital. // Sie sagte, sie arbeite im Krankenhaus. // Hastanede çalıştığını söyledi.']]],
      ['Commands with da // Aufforderungen mit da // da ile emirler', '„Javi se!“ → Rekao mi je da se javim. // Er sagte, ich solle mich melden. // Haber vermemi söyledi.', [['Mama mi je rekla da ponesem jaknu.', 'Mum told me to take a jacket. // Mama sagte, ich solle eine Jacke mitnehmen. // Annem mont almamı söyledi.']]],
    ],
    mist: [
      ['Rekao je da je bio umoran. (for „Umoran sam.“)', 'Rekao je da je umoran.', 'Keep the original tense. // Ursprüngliche Zeit beibehalten. // Orijinal zamanı koruyun.'],
      ['Pitao me da li gdje radim.', 'Pitao me gdje radim.', 'With a question word, no da li. // Mit Fragewort kein da li. // Soru kelimesiyle da li kullanılmaz.'],
    ],
    x: [
      I('sentence_transformation', 'Report: Emir: „Sutra idem u Mostar.“ → Emir je rekao da … // Indirekt: // Dolaylı:', 'Emir je rekao da sutra ide u Mostar.|da sutra ide u Mostar|Emir je rekao da ide sutra u Mostar.'),
      I('sentence_transformation', 'Report the command: Doktorica: „Pijte puno vode!“ → Doktorica mi je rekla da … // Aufforderung: // Emir:', 'Doktorica mi je rekla da pijem puno vode.|da pijem puno vode'),
      C('correct_sentence_selection', WHICH, ['Pitala sam ga da li je gladan.', 'Pitala sam ga da li gladan je.', 'Pitala sam ga da je li gladan.'], 0),
    ],
    rel: ['bs-g-reported-speech', 'bs-g-subordinate-da-clauses', 'bs-g-indirect-questions'],
  },
  {
    id: 'bs-g-instructions-imperative-infinitive', level: 'B1', cat: 'verbs',
    t: 'Instructions: imperative, infinitive, se-passive // Anleitungen: Imperativ, Infinitiv, se-Passiv // Talimatlar: emir kipi, mastar, se edilgeni',
    e: [
      'Instructions (recipes, manuals, rules, signs) use one of three styles:\n\n| style | example | where |\n|---|---|---|\n| imperative ti | Dodaj so i miješaj. | friends, blogs |\n| imperative Vi | Dodajte so i miješajte. | cookbooks, manuals, polite |\n| infinitive | Dodati so i miješati. | recipes, packaging, notices |\n| se-passive | So se dodaje na kraju. | descriptions, explanations |\n\nKeep one style throughout a text. **Aspect:** single completed steps take the perfective (*dodati, staviti, uključiti*), ongoing or repeated actions the imperfective (*miješati, kuhati, pritiskati*). **Negative** instructions use the imperfective: *Ne otvarati vrata tokom pečenja. Ne dirajte!*',
      'Anleitungen verwenden einen von drei Stilen: Imperativ ti (*Dodaj so*), Imperativ Vi (*Dodajte so*), Infinitiv (*Dodati so* – Rezepte, Verpackungen, Aushänge) oder se-Passiv (*So se dodaje na kraju*). Einen Stil beibehalten. **Aspekt:** Einzelschritte vollendet (*dodati, staviti*), andauernde Tätigkeiten unvollendet (*miješati, kuhati*). **Verneint** unvollendet: *Ne otvarati vrata tokom pečenja.*',
      'Talimatlar üç üsluptan birini kullanır: ti emir kipi (*Dodaj so*), Vi emir kipi (*Dodajte so*), mastar (*Dodati so* – tarifler, ambalajlar, duyurular) ya da se edilgeni (*So se dodaje na kraju*). Metin boyunca tek üslup kullanın. **Görünüş:** tek adımlar bitmiş (*dodati, staviti*), süren işler bitmemiş (*miješati, kuhati*). **Olumsuz** talimatlar bitmemiş: *Ne otvarati vrata tokom pečenja.*',
    ],
    rules: [
      ['Infinitive style // Infinitivstil // Mastar üslubu', 'Impersonal, short: Uključiti aparat. Sačekati dva minuta. // Unpersönlich, kurz. // Kişisiz, kısa.', [['Čuvati na suhom i hladnom mjestu.', 'Store in a dry, cool place. // Trocken und kühl lagern. // Serin ve kuru yerde saklayın.']]],
      ['Negative = imperfective // Verneint = unvollendet // Olumsuz = bitmemiş', 'Ne otvarati! Ne bacajte smeće! // Nicht öffnen! // Açmayın!', [['Ne ostavljajte djecu bez nadzora.', 'Do not leave children unattended. // Lassen Sie Kinder nicht unbeaufsichtigt. // Çocukları gözetimsiz bırakmayın.']]],
    ],
    mist: [
      ['Dodajte so i miješati.', 'Dodajte so i miješajte. / Dodati so i miješati.', 'Don’t mix styles. // Stile nicht mischen. // Üslupları karıştırmayın.'],
      ['Ne otvoriti vrata!', 'Ne otvarati vrata!', 'Negative instructions take the imperfective. // Verneinte Anweisungen unvollendet. // Olumsuz talimat bitmemiş fiille.'],
    ],
    x: [
      I('sentence_transformation', 'Infinitive style: “Uključite aparat i sačekajte.” → // Infinitivstil: // Mastar üslubu:', 'Uključiti aparat i sačekati.'),
      C('correct_sentence_selection', WHICH, ['Ne otvarati prije upotrebe.', 'Ne otvoriti prije upotrebe.', 'Ne otvorite se prije upotrebe.'], 0),
      O('sentence_ordering', 'Put the instructions in order. // Ordne die Anweisungen. // Talimatları sıralayın.', 'Uključiti aparat za kahvu. || Sipati vodu u posudu. || Staviti kapsulu. || Pritisnuti dugme.'),
    ],
    rel: ['bs-g-imperative', 'bs-g-imperative-negative', 'bs-g-passive-se'],
  },
  {
    id: 'bs-g-verbal-adverb-present', level: 'B1', cat: 'verbs',
    t: 'Present verbal adverb: radeći, idući, pjevajući // Adverbialpartizip der Gleichzeitigkeit: radeći, idući // Şimdiki zaman ulacı: radeći, idući',
    e: [
      'The **present verbal adverb** (glagolski prilog sadašnji) is formed from the **3rd person plural present** of an **imperfective** verb + **-ći**:\n\n| 3rd pl. | adverb |\n|---|---|\n| rade | radeći |\n| pjevaju | pjevajući |\n| idu | idući |\n| pišu | pišući |\n| znaju | znajući |\n| čitaju | čitajući |\n\nIt is **invariable** and expresses an action **simultaneous** with the main verb, with the **same subject**:\n- *Šetajući gradom, fotografisali smo sve.* (While walking …)\n- *Učio je slušajući muziku.* (manner)\n- *Znajući da kasni, uzela je taksi.* (cause)\n\nIt is more typical of writing; in speech people often prefer *dok …* or *tako što …*. Some forms became ordinary adjectives or adverbs: *idući* (next: *iduće sedmice*), *sljedeći*, *leteći tanjir*.',
      'Das **Adverbialpartizip der Gleichzeitigkeit** = 3. Person Plural Präsens eines **unvollendeten** Verbs + **-ći**: rade → radeći, pjevaju → pjevajući, idu → idući, pišu → pišući.\n\n**Unveränderlich**, Gleichzeitigkeit mit dem Hauptverb, **gleiches Subjekt**:\n- *Šetajući gradom, fotografisali smo sve.*\n- *Učio je slušajući muziku.* (Art und Weise)\n- *Znajući da kasni, uzela je taksi.* (Grund)\n\nEher schriftsprachlich; mündlich oft *dok …*. Manche Formen sind Adjektive geworden: *idući* (nächst-: *iduće sedmice*).',
      '**Şimdiki zaman ulacı**, **bitmemiş** bir fiilin **3. çoğul şimdiki zaman** biçimi + **-ći** ile yapılır: rade → radeći, pjevaju → pjevajući, idu → idući, pišu → pišući.\n\n**Değişmez**; ana fiille **aynı anda** olan ve **aynı özneye** ait eylemi anlatır (Türkçe *-erek, -ırken*):\n- *Šetajući gradom, fotografisali smo sve.*\n- *Učio je slušajući muziku.* (tarz)\n- *Znajući da kasni, uzela je taksi.* (neden)\n\nDaha çok yazı dilindedir; konuşmada çoğunlukla *dok …* tercih edilir. Bazı biçimler sıfat olmuştur: *idući* (gelecek: *iduće sedmice*).',
    ],
    rules: [
      ['Same subject // Gleiches Subjekt // Aynı özne', 'The adverb’s subject = the main subject. // Subjekt des Partizips = Hauptsubjekt. // Ulacın öznesi = ana cümlenin öznesi.', [['Čekajući autobus, Amra je čitala knjigu.', 'While waiting for the bus, Amra read a book. // Während sie auf den Bus wartete, las Amra ein Buch. // Otobüsü beklerken Amra kitap okudu.']]],
      ['Imperfective only // Nur unvollendet // Sadece bitmemiş', 'čitati → čitajući, but not *pročitajući. // nicht *pročitajući. // *pročitajući olmaz.', [['Gledajući kroz prozor, vidjela je prvi snijeg.', 'Looking out of the window, she saw the first snow. // Als sie aus dem Fenster sah, sah sie den ersten Schnee. // Pencereden bakarken ilk karı gördü.']]],
    ],
    mist: [
      ['Pjevajuća je kuhala.', 'Pjevajući je kuhala.', 'The adverb doesn’t agree in gender. // Das Partizip ist unveränderlich. // Ulaç cinsiyete göre değişmez.'],
      ['Ulazeći u sobu, telefon je zazvonio.', 'Kad sam ulazio u sobu, telefon je zazvonio.', 'Different subjects → use a clause. // Verschiedene Subjekte → Nebensatz. // Farklı özneler → yan cümle kullanın.'],
    ],
    x: [
      Z('affix_exercise', 'Ide___ kući, sreo sam Emira.', ['ći'], 'Going home, I met Emir. // Auf dem Heimweg traf ich Emir. // Eve giderken Emir’le karşılaştım.'),
      C('tense_selection', '___ novine, pio je kahvu. // … // …', ['Čitajući', 'Pročitajući', 'Čitajuća'], 0, { i: FORM }),
      I('sentence_transformation', 'Use a verbal adverb: “Dok je trčala, slušala je muziku.” → // Mit Adverbialpartizip: // Ulaçla:', 'Trčeći, slušala je muziku.|Slušala je muziku trčeći.'),
    ],
    rel: ['bs-g-verbal-adverb-past'],
  },
];
