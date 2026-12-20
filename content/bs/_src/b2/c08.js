// B2 c08 Tehnologija i društvo – Technology and society
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, WHICH, LISTEN, RESP, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Digital society: algorithms, data, automation, surveillance. // Digitale Gesellschaft: Algorithmen, Daten, Automatisierung, Überwachung. // Dijital toplum: algoritmalar, veriler, otomasyon, gözetim.',
    r: 'umjetna-inteligencija privatnost digitalizacija licni-podaci',
    v: [
      n('algoritam', 'm', 'algoritmi', 'algorithm // der Algorithmus // algoritma'),
      n('automatizacija', 'f', null, 'automation // die Automatisierung // otomasyon'),
      n('nadzor', 'm', null, 'surveillance|supervision // die Überwachung|die Aufsicht // gözetim|denetim'),
      n('prepoznavanje lica', 'n', null, 'facial recognition // die Gesichtserkennung // yüz tanıma'),
      n('zloupotreba', 'f', 'zloupotrebe', 'misuse|abuse // der Missbrauch // kötüye kullanım'),
      n('curenje podataka', 'n', null, 'data leak // das Datenleck // veri sızıntısı'),
      n('pristanak', 'm', null, 'consent // die Einwilligung|die Zustimmung // rıza|onay'),
      n('uređaj', 'm', 'uređaji', 'device // das Gerät // cihaz'),
      n('platforma', 'f', 'platforme', 'platform // die Plattform // platform'),
    ],
    s: [
      s('Algoritam odlučuje šta ćemo vidjeti na ekranu, a mi to rijetko primijetimo.', 'An algorithm decides what we will see on the screen, and we rarely notice it. // Ein Algorithmus entscheidet, was wir auf dem Bildschirm sehen, und wir merken es selten. // Ekranda ne göreceğimize bir algoritma karar veriyor ve biz bunu nadiren fark ediyoruz.', 'Algoritam'),
      s('Lični podaci smiju se prikupljati samo uz pristanak korisnika.', 'Personal data may only be collected with the user’s consent. // Personenbezogene Daten dürfen nur mit Einwilligung des Nutzers erhoben werden. // Kişisel veriler ancak kullanıcının rızasıyla toplanabilir.', 'pristanak'),
      s('Nakon curenja podataka hiljade korisnika promijenilo je lozinke.', 'After the data leak thousands of users changed their passwords. // Nach dem Datenleck änderten Tausende Nutzer ihre Passwörter. // Veri sızıntısından sonra binlerce kullanıcı şifresini değiştirdi.', 'curenja podataka'),
    ],
    xa: 'o0 t1',
    x: [
      M('word_matching', [['nadzor', 'surveillance // Überwachung // gözetim'], ['pristanak', 'consent // Einwilligung // rıza'], ['zloupotreba', 'misuse // Missbrauch // kötüye kullanım'], ['uređaj', 'device // Gerät // cihaz']]),
      C('vocabulary_in_context', 'Kamere s ___ lica postavljene su na ulazu u stadion.', ['prepoznavanjem', 'pristankom', 'algoritmom'], 0),
      M('definition_matching', [['algoritam', 'niz pravila po kojima računar rješava zadatak'], ['automatizacija', 'zamjena ljudskog rada mašinama'], ['curenje podataka', 'kad povjerljivi podaci dospiju u javnost'], ['platforma', 'digitalni servis na kojem se korisnici povezuju']], { i: I2.def }),
    ],
  },
  2: {
    i: 'Read an article: will robots take our jobs? // Lies einen Artikel: Nehmen uns Roboter die Arbeit weg? // Bir makale okuyun: robotlar işlerimizi alacak mı?',
    v: [
      vb('nadomjestiti', 'nadomjestim,nadomjeste,nadomjestio', 'to replace|to substitute // ersetzen // yerini almak'),
      n('rutinski posao', 'm', 'rutinski poslovi', 'routine job|routine task // die Routinearbeit // rutin iş'),
      n('cjeloživotno učenje', 'n', null, 'lifelong learning // das lebenslange Lernen // yaşam boyu öğrenme'),
    ],
    rd: rd2('Hoće li nam roboti uzeti posao?', 'article',
      'Pitanje je staro koliko i industrijska revolucija. Kad su se u 19. stoljeću pojavile mašine za tkanje, dio radnika ih je razbijao iz straha da će ostati bez kruha. Neki poslovi su zaista nestali, ali su nastali drugi, o kojima niko tada nije ni sanjao.\n\nDanas se isto pitanje postavlja o umjetnoj inteligenciji, ali uz jednu važnu razliku. Ranije su mašine uglavnom nadomještale fizički rad. Novi sistemi mogu pisati tekstove, prevoditi, analizirati dokumente i odgovarati klijentima – dakle, obavljati dio posla koji se smatrao „intelektualnim“.\n\nStručnjaci se ne slažu oko toga koliko će poslova nestati, i svaka konkretna brojka u ovoj raspravi treba se uzeti s rezervom. Ipak, većina se slaže u nekoliko stvari. Prvo, najugroženiji su rutinski poslovi, bez obzira na to da li se rade rukama ili za kompjuterom. Drugo, rijetko nestaje cijelo zanimanje; češće se mijenja dio zadataka. Treće, najteže je zamijeniti ono što je ljudsko: empatiju, kreativnost, sposobnost da se snađemo u novoj situaciji i odgovornost za odluku.\n\nZato se sve češće govori o cjeloživotnom učenju. Diploma više nije karta za cijeli život, nego ulaznica za prvu stanicu. Pitanje, dakle, nije samo hoće li nam roboti uzeti posao, nego hoćemo li mi biti spremni da naučimo novi.',
      [['tkanje', 'weaving // das Weben // dokuma'], ['razbijati', 'to smash // zerschlagen // kırmak'], ['uzeti s rezervom', 'to take with a pinch of salt // mit Vorsicht genießen // ihtiyatla karşılamak'], ['snaći se', 'to cope|to find one’s way // zurechtkommen // başa çıkmak|yolunu bulmak'], ['ulaznica', 'ticket (entry) // die Eintrittskarte // giriş bileti']],
      [
        qi('Koja je glavna poruka teksta?', ['Tehnologija mijenja poslove, a ključ je spremnost na stalno učenje.', 'Roboti će uskoro uzeti sve poslove.', 'Umjetna inteligencija ne može ništa korisno.'], 0),
        qs('Koja je, prema tekstu, nova razlika u odnosu na ranije mašine?', ['Nova tehnologija obavlja i dio intelektualnog rada.', 'Nove mašine su jeftinije.', 'Nove mašine rade samo u fabrikama.'], 0),
        qm('Koji su poslovi najugroženiji?', ['rutinski poslovi, i fizički i kancelarijski', 'samo poslovi u poljoprivredi', 'kreativni poslovi'], 0),
        qt('Autor navodi tačan broj poslova koji će nestati.', 1, 'He says figures should be taken with caution. // Er sagt, Zahlen seien mit Vorsicht zu genießen. // Rakamların ihtiyatla karşılanması gerektiğini söylüyor.'),
        qv('„Diploma je ulaznica za prvu stanicu“ znači da …', ['diploma je samo početak, ne kraj učenja', 'diploma služi kao autobusna karta', 'diploma vrijedi samo godinu dana'], 0),
      ]),
    x: [
      C('missing_paragraph', I2.miss, ['Neki poslovi su zaista nestali, ali su nastali drugi.', 'Zato su mašine zabranjene.', 'Tkanje je danas vrlo skupo.'], 0, { p: 'Kad su se pojavile mašine za tkanje, dio radnika ih je razbijao iz straha. […] Danas se isto pitanje postavlja o umjetnoj inteligenciji.' }),
      W('summarization', SUMM + ' (50–70 words / Wörter / kelime)', 50, 70, 'Tekst poredi današnji strah od umjetne inteligencije sa strahom od mašina u industrijskoj revoluciji. Razlika je u tome što nova tehnologija obavlja i dio intelektualnog rada. Stručnjaci se ne slažu oko brojki, ali smatraju da su najugroženiji rutinski poslovi i da se češće mijenjaju zadaci nego cijela zanimanja. Zato je cjeloživotno učenje ključno.', ck2('len', 'I used my own words. // Mit eigenen Worten. // Kendi cümlelerimle.'), { rubric: ['task', 'coherence', 'grammar'] }),
    ],
  },
  3: {
    i: 'Abstract nouns: -nje, -će, -ost, -stvo (razvijanje, mogućnost, čovječanstvo). // Abstrakta auf -nje, -će, -ost, -stvo. // -nje, -će, -ost, -stvo ile soyut isimler.',
    r: 'mogucnost odgovornost otkrice',
    v: [
      n('razvijanje', 'n', null, 'developing (process) // das Entwickeln // geliştirme (süreç)'),
      n('čovječanstvo', 'n', null, 'humanity|mankind // die Menschheit // insanlık'),
      n('prikupljanje', 'n', null, 'collection|collecting // das Sammeln|die Erhebung // toplama'),
      n('dostupnost', 'f', null, 'availability|accessibility // die Verfügbarkeit|die Zugänglichkeit // erişilebilirlik'),
    ],
    s: [
      s('Razvijanje digitalnih vještina počinje već u osnovnoj školi.', 'Developing digital skills begins already in primary school. // Die Entwicklung digitaler Kompetenzen beginnt schon in der Grundschule. // Dijital becerilerin geliştirilmesi daha ilkokulda başlıyor.', 'Razvijanje'),
      s('Dostupnost interneta u selima još uvijek nije zagarantovana.', 'Internet availability in villages is still not guaranteed. // Die Verfügbarkeit von Internet in Dörfern ist noch nicht garantiert. // Köylerde internete erişim hâlâ garanti değil.', 'Dostupnost'),
      s('Neki misle da je internet najveće otkriće za čovječanstvo poslije štampe.', 'Some think the internet is the greatest discovery for humanity since printing. // Manche halten das Internet für die größte Entdeckung der Menschheit seit dem Buchdruck. // Bazıları internetin matbaadan sonra insanlık için en büyük keşif olduğunu düşünüyor.', 'čovječanstvo'),
    ],
    g: gn('bs-g-verbal-nouns-advanced', 'Abstract nouns: -nje/-enje/-anje from verbs (process: razvijanje, prikupljanje, čuvanje), -će from some verbs (otkriće), -ost from adjectives (quality: mogućnost, dostupnost, privatnost, odgovornost), -stvo/-ništvo (state or collective: čovječanstvo, prijateljstvo, vlasništvo). Gender: -nje/-će/-stvo neuter, -ost feminine. They are typical of formal texts: zaštita privatnosti, odgovornost platformi, mogućnost zloupotrebe. // Abstrakta: -nje (Prozess), -će, -ost (Eigenschaft, fem.), -stvo (Zustand). Typisch formell: zaštita privatnosti, mogućnost zloupotrebe. // Soyut isimler: -nje (süreç), -će, -ost (nitelik, dişil), -stvo (durum). Resmî metinlere özgü: zaštita privatnosti, mogućnost zloupotrebe.',
      [['Prikupljanje podataka bez pristanka predstavlja ozbiljnu zloupotrebu.', 'Collecting data without consent is a serious abuse. // Das Erheben von Daten ohne Einwilligung ist ein schwerer Missbrauch. // Rıza olmadan veri toplamak ciddi bir kötüye kullanımdır.']]),
    xa: 'o0 t2',
    x: [
      M('word_matching', [['dostupan', 'dostupnost'], ['prikupljati', 'prikupljanje'], ['razvijati', 'razvijanje'], ['čovjek', 'čovječanstvo']], { i: 'Match the base word and the abstract noun. // Grundwort und Abstraktum. // Kök kelime ve soyut isim.' }),
      Z('affix_exercise', 'Sigur___ podataka je odgovornost svake firme.', ['nost'], 'Data security is the responsibility of every company. // Datensicherheit liegt in der Verantwortung jeder Firma. // Veri güvenliği her şirketin sorumluluğudur.'),
      I('sentence_transformation', 'Nominalise: “Platforme moraju biti odgovorne.” → … platformi … // Nominalisieren: // İsimleştirin:', 'Odgovornost platformi je obavezna.|Potrebna je odgovornost platformi.|Odgovornost platformi je neophodna.'),
      C('case_selection', 'Ova ___ nije bila poznata prije deset godina.', ['mogućnost', 'mogućnosti', 'mogućnošću'], 0),
    ],
  },
  4: {
    i: 'Listen to part of a public talk about AI in everyday life. The speaker is invented. // Hör einen Teil eines Vortrags über KI im Alltag. Der Sprecher ist erfunden. // Günlük hayatta yapay zekâ hakkında bir konuşmadan bir bölüm dinleyin. Konuşmacı uydurmadır.',
    v: [
      n('jezički model', 'm', 'jezički modeli', 'language model // das Sprachmodell // dil modeli'),
      vb('halucinirati', 'haluciniram,haluciniraju,halucinirao', 'to hallucinate (AI making things up) // halluzinieren // halüsinasyon görmek (YZ’nin uydurması)'),
    ],
    s: [
      s('Jezički model ponekad halucinira i izmisli izvor koji ne postoji.', 'A language model sometimes hallucinates and invents a source that does not exist. // Ein Sprachmodell halluziniert manchmal und erfindet eine Quelle, die es nicht gibt. // Bir dil modeli bazen halüsinasyon görür ve var olmayan bir kaynak uydurur.', 'halucinira'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What does the speaker warn against? // Wovor warnt der Sprecher? // Konuşmacı neye karşı uyarıyor?', ['trusting AI answers without checking them // KI-Antworten ungeprüft zu vertrauen // YZ cevaplarına kontrol etmeden güvenmek', 'using computers at all // überhaupt Computer zu benutzen // bilgisayar kullanmanın kendisi', 'learning foreign languages // Fremdsprachen zu lernen // yabancı dil öğrenmek'], 0, { i: LISTEN, a: 'Predavač (izmišljena osoba): Dobro veče. Jezički modeli su alati koji na osnovu ogromne količine tekstova predviđaju koja riječ treba doći sljedeća. Zato zvuče uvjerljivo – ali uvjerljivo nije isto što i tačno. Model ponekad halucinira: napiše datum, citat ili naslov knjige koji ne postoji. Zamislite studenta koji takav izmišljeni izvor stavi u diplomski rad. Moj savjet je jednostavan: koristite ove alate za ideje, za prvu verziju, za provjeru gramatike. Ali svaku činjenicu provjerite u pouzdanom izvoru. Odgovornost za tekst je i dalje vaša.' }),
      C('specific_information', 'According to the speaker, what are these tools good for? // Wofür sind die Tools laut Sprecher gut? // Konuşmacıya göre bu araçlar ne işe yarar?', ['ideas, first drafts, grammar checks // Ideen, erste Entwürfe, Grammatikprüfung // fikir, ilk taslak, dilbilgisi kontrolü', 'final answers to every question // endgültige Antworten auf alles // her soruya kesin cevap', 'nothing // nichts // hiçbir şey'], 0, { a: 'Koristite ove alate za ideje, za prvu verziju, za provjeru gramatike. Ali svaku činjenicu provjerite.' }),
      Z('listen_complete', 'Uvjerljivo nije isto što i ___.', ['tačno'], 'Convincing is not the same as correct. // Überzeugend ist nicht dasselbe wie richtig. // İkna edici olmak doğru olmakla aynı şey değildir.', { a: 'Zato zvuče uvjerljivo – ali uvjerljivo nije isto što i tačno.' }),
    ],
  },
  5: {
    i: 'Privacy settings: Selma helps her father with his phone. // Datenschutzeinstellungen: Selma hilft ihrem Vater mit dem Handy. // Gizlilik ayarları: Selma babasına telefonunda yardım ediyor.',
    r: 'lokacija dvostepena-provjera iskljuciti',
    v: [
      n('postavke', 'f', null, 'settings // die Einstellungen // ayarlar', { n: 'Plural noun. // Pluralwort. // Çoğul isim.' }),
    ],
    d: dl('Tata i aplikacije // Papa und die Apps // Babam ve uygulamalar', 'Selma visits her father Emir in Tuzla. He has just bought a new smartphone. // Selma besucht ihren Vater Emir in Tuzla. Er hat gerade ein neues Smartphone gekauft. // Selma Tuzla’da babası Emir’i ziyaret ediyor. Babası yeni bir akıllı telefon almış.', [
      ['Emir', 'Selma, ova aplikacija za vrijeme traži pristup kontaktima, kameri i lokaciji. Je li to normalno?', 'Selma, this weather app wants access to my contacts, camera and location. Is that normal? // Selma, diese Wetter-App will Zugriff auf Kontakte, Kamera und Standort. Ist das normal? // Selma, bu hava durumu uygulaması rehbere, kameraya ve konuma erişim istiyor. Bu normal mi?'],
      ['Selma', 'Lokacija možda ima smisla, da zna gdje si. Ali kontakti i kamera? Ne. To bih odmah isključila.', 'Location might make sense, so it knows where you are. But contacts and camera? No. I’d switch that off straight away. // Der Standort ergibt vielleicht Sinn. Aber Kontakte und Kamera? Nein. Das würde ich sofort ausschalten. // Konum belki mantıklı, nerede olduğunu bilsin diye. Ama rehber ve kamera? Hayır. Onları hemen kapatırdım.'],
      ['Emir', 'Pa šta će im moji kontakti? Ja nemam šta kriti.', 'Well, what do they want my contacts for? I have nothing to hide. // Was wollen die mit meinen Kontakten? Ich habe nichts zu verbergen. // Rehberimi ne yapacaklar ki? Benim saklayacak bir şeyim yok.'],
      ['Selma', 'Ti možda nemaš, ali tvoji kontakti nisu dali pristanak da njihov broj završi u nekoj bazi podataka. Podaci su danas roba, tata.', 'Maybe you don’t, but your contacts didn’t give consent for their number to end up in some database. Data is a commodity these days, Dad. // Du vielleicht nicht, aber deine Kontakte haben nicht eingewilligt, dass ihre Nummer in irgendeiner Datenbank landet. Daten sind heute eine Ware, Papa. // Senin olmayabilir ama rehberindekiler numaralarının bir veri tabanına girmesine rıza göstermedi. Veri bugün bir mal, baba.'],
      ['Emir', 'Hm, o tome nisam razmišljao. Šta još da uradim?', 'Hm, I hadn’t thought about that. What else should I do? // Hm, daran habe ich nicht gedacht. Was soll ich noch tun? // Hmm, bunu düşünmemiştim. Başka ne yapayım?'],
      ['Selma', 'Uključi dvostepenu provjeru za bankovnu aplikaciju i mejl. I nemoj nikad slati šifre preko poruka, ma ko da ih traži.', 'Turn on two-step verification for the banking app and email. And never send codes by message, no matter who asks. // Aktiviere die Zwei-Faktor-Authentifizierung für die Banking-App und die Mail. Und schick nie Codes per Nachricht, egal wer fragt. // Banka uygulaması ve e-posta için iki adımlı doğrulamayı aç. Ve kim isterse istesin, şifreleri asla mesajla gönderme.'],
      ['Emir', 'Dobro, kćeri. Da sam ovo znao prije pet godina, ne bih dao broj kartice onom „dobitku na nagradnoj igri“.', 'All right, daughter. If I had known this five years ago, I wouldn’t have given my card number to that “prize draw win”. // Gut, Tochter. Hätte ich das vor fünf Jahren gewusst, hätte ich meine Kartennummer nicht diesem „Gewinnspielgewinn“ gegeben. // Tamam kızım. Bunu beş yıl önce bilseydim o “çekiliş ödülüne” kart numaramı vermezdim.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Which permission does Selma think may make sense? // Welche Berechtigung hält Selma für sinnvoll? // Selma hangi izni mantıklı buluyor?', ['location // Standort // konum', 'contacts // Kontakte // rehber', 'camera // Kamera // kamera'], 0),
      C('speaker_intention', '“Ja nemam šta kriti.” With this argument Emir … // Mit diesem Argument … // Bu argümanla Emir …', ['plays down the privacy problem // spielt das Datenschutzproblem herunter // gizlilik sorununu küçümsüyor', 'admits a crime // gesteht ein Verbrechen // bir suçu itiraf ediyor', 'refuses help // lehnt Hilfe ab // yardımı reddediyor'], 0),
      C('appropriate_response', RESP('Banka vam je poslala SMS: „Pošaljite nam kod da potvrdimo vaš račun.“'), ['Ne šaljem kod – nazvat ću banku na službeni broj.', 'Odmah šaljem kod.', 'Šaljem kod i broj kartice.'], 0),
      R('roleplay', 'An older neighbour asks you for help with privacy settings. Explain two things she should change and why. // Eine ältere Nachbarin bittet um Hilfe bei den Datenschutzeinstellungen. Erkläre zwei Dinge. // Yaşlı bir komşunuz gizlilik ayarları için yardım istiyor. İki şeyi açıklayın.', [
        ['Komšinica', 'Sine, unuka mi je instalirala neke aplikacije, a ja ne znam šta one sve vide.', 'Dear, my granddaughter installed some apps, and I don’t know what they can all see. // Mein Lieber, meine Enkelin hat Apps installiert, und ich weiß nicht, was die alles sehen. // Evladım, torunum birkaç uygulama yükledi, ne gördüklerini bilmiyorum.'],
        ['Ti', '…', true],
        ['Komšinica', 'A zašto bi aplikacija za recepte trebala moju lokaciju?', 'And why would a recipe app need my location? // Und warum braucht eine Rezept-App meinen Standort? // Tarif uygulaması neden konumumu istesin?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  6: {
    i: 'Hypotheses: Šta bi bilo kad bi …? Kad bismo …, … // Hypothesen: Was wäre, wenn …? // Varsayımlar: Ya … olsaydı?',
    v: [
      v('šta bi bilo kad bi', 'phrase', 'what would happen if // was wäre, wenn // ya … olsaydı ne olurdu'),
      v('pretpostavimo da', 'phrase', 'let’s suppose that // nehmen wir an, dass // varsayalım ki'),
      n('hipoteza', 'f', 'hipoteze', 'hypothesis // die Hypothese // hipotez|varsayım'),
    ],
    s: [
      s('Šta bi bilo kad bi internet nestao na jednu sedmicu?', 'What would happen if the internet disappeared for a week? // Was wäre, wenn das Internet eine Woche lang verschwände? // İnternet bir haftalığına ortadan kalksa ne olurdu?', 'Šta bi bilo kad bi'),
      s('Pretpostavimo da roboti preuzmu sve rutinske poslove.', 'Let’s suppose that robots take over all routine jobs. // Nehmen wir an, Roboter übernehmen alle Routinearbeiten. // Varsayalım ki robotlar bütün rutin işleri devralıyor.', 'Pretpostavimo da'),
      s('Kad bismo imali više vremena, možda bismo više čitali.', 'If we had more time, we might read more. // Wenn wir mehr Zeit hätten, würden wir vielleicht mehr lesen. // Daha çok vaktimiz olsa belki daha çok okurduk.', 'Kad bismo'),
    ],
    g: gn('bs-g-conditional-past', 'Hypotheses about the present/future: kad bi / ako bi + conditional → conditional: Kad bi internet nestao, banke ne bi radile. About the past (unreal): da + perfect → (past) conditional: Da internet nije izmišljen, ne bismo se upoznali. Useful frames: Šta bi bilo kad bi …? Pretpostavimo da … Zamislimo svijet u kojem … // Hypothesen über Gegenwart/Zukunft: kad bi + Konditional; über die Vergangenheit: da + Perfekt → Konditional. Rahmen: Šta bi bilo kad bi …? Pretpostavimo da … // Şimdi/gelecek varsayımları: kad bi + şart; geçmiş (gerçek dışı): da + perfekat → şart. Kalıplar: Šta bi bilo kad bi …? Pretpostavimo da …',
      [['Zamislimo svijet u kojem bi svaki razgovor bio snimljen.', 'Let’s imagine a world in which every conversation would be recorded. // Stellen wir uns eine Welt vor, in der jedes Gespräch aufgezeichnet würde. // Her konuşmanın kaydedildiği bir dünya düşünelim.']]),
    xa: 'o0 t1',
    x: [
      Z('multiple_blanks', 'Kad ___ svi automobili bili samovozeći, ___ li nam trebali vozački ispiti?', ['bi :: bi,su,će', 'bi :: bi,su,će'], 'If all cars were self-driving, would we need driving tests? // Wenn alle Autos selbstfahrend wären, bräuchten wir dann Führerscheinprüfungen? // Bütün arabalar sürücüsüz olsa ehliyet sınavına ihtiyacımız olur muydu?'),
      C('tense_selection', 'Unreal past: “If smartphones had not been invented, …” // Irreale Vergangenheit: // Geçmişte gerçek dışı:', ['Da pametni telefoni nisu izmišljeni, …', 'Kad bi pametni telefoni bili izmišljeni, …', 'Ako pametni telefoni nisu izmišljeni, …'], 0),
      I('complete_sentence', 'Complete the hypothesis: “Kad bi umjetna inteligencija pisala sve naše mejlove, …” // Ergänze die Hypothese: // Varsayımı tamamlayın:', 'mi bismo imali više vremena.|ne bismo znali šta smo napisali.|ljudi bi manje pisali.|ne bismo više pisali sami.', { x: 'Free answer with a conditional (bih, bi, bismo …). // Freie Antwort mit Konditional. // Şart kipiyle serbest cevap.' }),
    ],
  },
  7: {
    i: 'The IT sector in BiH: opportunities and challenges. // Die IT-Branche in BiH: Chancen und Herausforderungen. // BiH’de bilişim sektörü: fırsatlar ve zorluklar.',
    r: 'na-daljinu',
    v: [
      n('IT sektor', 'm', null, 'IT sector // die IT-Branche // bilişim sektörü'),
      n('startap', 'm', 'startapi', 'start-up // das Start-up // girişim şirketi|startup'),
    ],
    c: 'In recent years the IT sector has become one of the most dynamic parts of the economy of Bosnia and Herzegovina. Many companies in Sarajevo, Banja Luka, Mostar, Tuzla and other cities develop software for clients abroad, often in Western Europe and the USA, and there are local start-ups as well. The sector offers well-paid jobs and many young people retrain as programmers, sometimes through private courses. At the same time, companies complain of a shortage of experienced staff, partly because some specialists leave the country or work remotely for foreign firms while living in BiH. Women are still under-represented in the sector, although initiatives try to change this. Exact figures differ between sources and should be checked before use. (To be checked by a reviewer.) // In den letzten Jahren wurde die IT-Branche zu einem der dynamischsten Teile der Wirtschaft BiHs. Viele Firmen in Sarajevo, Banja Luka, Mostar, Tuzla und anderen Städten entwickeln Software für Kunden im Ausland, oft in Westeuropa und den USA; es gibt auch lokale Start-ups. Die Branche bietet gut bezahlte Jobs, viele junge Menschen schulen um. Zugleich klagen Firmen über Fachkräftemangel, auch weil manche Spezialisten auswandern oder von BiH aus remote für ausländische Firmen arbeiten. Frauen sind noch unterrepräsentiert. Genaue Zahlen variieren je nach Quelle. (Noch zu prüfen.) // Son yıllarda bilişim sektörü Bosna-Hersek ekonomisinin en dinamik alanlarından biri oldu. Saraybosna, Banja Luka, Mostar, Tuzla ve diğer şehirlerdeki birçok şirket, çoğunlukla Batı Avrupa ve ABD’deki müşteriler için yazılım geliştiriyor; yerel girişimler de var. Sektör iyi ücretli işler sunuyor ve birçok genç programcılığa geçiyor. Öte yandan şirketler deneyimli eleman eksikliğinden şikâyet ediyor; bazı uzmanlar ülkeyi terk ediyor ya da BiH’de yaşayıp yabancı şirketlere uzaktan çalışıyor. Kadınlar sektörde hâlâ az temsil ediliyor. Kesin rakamlar kaynağa göre değişir. (Gözden geçirilmelidir.)',
    s: [
      s('Radi na daljinu za firmu iz Holandije, a živi u Mostaru.', 'She works remotely for a company from the Netherlands, but lives in Mostar. // Sie arbeitet remote für eine Firma aus den Niederlanden und lebt in Mostar. // Mostar’da yaşıyor ve Hollanda’daki bir şirkete uzaktan çalışıyor.', 'na daljinu'),
      s('Njihov startap razvija aplikaciju za praćenje kvaliteta zraka.', 'Their start-up is developing an app for monitoring air quality. // Ihr Start-up entwickelt eine App zur Messung der Luftqualität. // Girişimleri hava kalitesini izlemek için bir uygulama geliştiriyor.', 'startap'),
    ],
    xa: 'r0 t1',
    x: [
      K('word_categorization', [['opportunities // Chancen // fırsatlar', ['dobre plate', 'rad za strane klijente', 'lokalni startapi']], ['challenges // Herausforderungen // zorluklar', ['nedostatak iskusnih ljudi', 'odlazak stručnjaka', 'malo žena u sektoru']]]),
      C('short_reading', 'Na koji problem se žale IT firme?', ['nedostatak iskusnih stručnjaka', 'previše radnika', 'loš internet u gradovima'], 0, { p: 'IT firme se žale na nedostatak iskusnih stručnjaka, između ostalog zato što neki odlaze iz zemlje ili rade na daljinu za strane kompanije.' }),
    ],
  },
  8: {
    i: 'Write a balanced text: pros and cons of AI in school. // Schreib einen ausgewogenen Text: Vor- und Nachteile von KI in der Schule. // Dengeli bir metin yazın: okulda yapay zekânın artıları ve eksileri.',
    r: 'prednost nedostatak',
    v: [
    ],
    s: [
      s('Svaka tehnologija ima i prednosti i nedostatke.', 'Every technology has both advantages and drawbacks. // Jede Technik hat Vor- und Nachteile. // Her teknolojinin hem avantajları hem dezavantajları vardır.', 'nedostatke'),
    ],
    xa: 't0',
    x: [
      W('argument', 'Write a balanced text (180–220 words): “AI tools in secondary schools – for or against?” Give at least two advantages and two drawbacks, use abstract nouns (-nje, -ost) and one hypothesis (kad bi …), and end with your view. // Ausgewogener Text (180–220 Wörter): „KI-Tools in der Oberstufe – dafür oder dagegen?“ // Dengeli bir metin (180–220 kelime): “Lisede yapay zekâ araçları – lehte mi aleyhte mi?”', 180, 220,
        'Umjetna inteligencija u školskoj klupi\n\nAlati umjetne inteligencije ušli su u škole brže nego pravila o njihovoj upotrebi. Zato je važno pitanje: treba li ih zabraniti ili naučiti koristiti?\n\nPrednosti su očigledne. Kao prvo, učenik može dobiti dodatno objašnjenje u bilo koje doba dana, što je posebno važno za djecu čiji roditelji ne mogu pomoći. Osim toga, takvi alati olakšavaju učenje stranih jezika i provjeru gramatike.\n\nS druge strane, nedostaci su jednako ozbiljni. Postoji mogućnost da učenici prepuste razmišljanje mašini i ne razviju vlastite vještine pisanja. Nadalje, modeli ponekad daju netačne informacije, pa bez kritičkog mišljenja učenik može naučiti pogrešne stvari. Tu je i pitanje privatnosti: šta se dešava s podacima koje djeca unose?\n\nKad bi škole jednostavno zabranile ove alate, učenici bi ih svejedno koristili kod kuće, samo bez ikakvog vodstva. Zato smatram da je bolje rješenje jasna pravila: korištenje za ideje i provjeru, ali ne za pisanje cijelih zadataka, uz obavezno navođenje kad je alat korišten. Odgovornost za znanje, na kraju, ostaje na učeniku.',
        ck2('struct', 'both', 'I used abstract nouns and a hypothesis with kad bi. // Abstrakta und eine Hypothese mit kad bi. // Soyut isimler ve kad bi ile varsayım kullandım.', 'conn2', 'len'), { rubric: ['task', 'structure', 'coherence', 'grammar', 'vocabulary'] }),
      C('correct_sentence_selection', 'Which sentence is a balanced conclusion? // Welcher Satz ist ein ausgewogener Schluss? // Hangi cümle dengeli bir sonuçtur?', ['Uz jasna pravila, prednosti mogu nadjačati nedostatke.', 'Sve je to gluposti.', 'Umjetna inteligencija je savršena i nema mana.'], 0),
    ],
  },
  9: {
    i: 'Present a new technology. // Eine neue Technik vorstellen. // Yeni bir teknolojiyi tanıtın.',
    v: [
      n('primjena', 'f', 'primjene', 'application|use // die Anwendung // uygulama|kullanım'),
    ],
    s: [
      s('Ova tehnologija ima široku primjenu u medicini i poljoprivredi.', 'This technology has a wide range of applications in medicine and agriculture. // Diese Technik findet breite Anwendung in Medizin und Landwirtschaft. // Bu teknolojinin tıpta ve tarımda geniş bir kullanım alanı var.', 'primjenu'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Present a technology (2 minutes): what it is, how it works (simply), where it is used, one risk and your opinion. Use at least one hypothesis. Do not invent statistics. // Stell eine Technik vor (2 Minuten): was, wie, wo, ein Risiko, deine Meinung. Mindestens eine Hypothese. Keine erfundenen Zahlen. // Bir teknolojiyi tanıtın (2 dakika): ne, nasıl çalışır, nerede kullanılır, bir risk ve görüşünüz. Uydurma rakam kullanmayın.', m: 'Danas ću vam predstaviti dronove u poljoprivredi. Dron je mala letjelica bez pilota, kojom se upravlja daljinski ili preko unaprijed programirane rute. Opremljen kamerom, može snimiti polje odozgo i pokazati gdje biljkama nedostaje vode ili gdje su se pojavile bolesti. Prednost je u tome što farmer ne mora sam obilaziti hektare zemlje, a zaštitna sredstva može koristiti samo tamo gdje su zaista potrebna. Rizik je, naravno, privatnost: dron koji snima polje može snimiti i komšijino dvorište. Kad bi pravila bila jasna, mislim da bi ova tehnologija mogla mnogo pomoći malim porodičnim farmama.' }, { rubric: ['task', 'structure', 'vocabulary', 'grammar'] }),
      P('answer_spoken_question', { q: 'Bez koje tehnologije ne biste mogli živjeti? Zašto?', m: 'Iskreno, bez mobitela bih teško živio, jer preko njega radim, plaćam račune i razgovaram s porodicom u inostranstvu. Ali kad bih morao birati, rekao bih da je veš-mašina važnija – ona je ženama i muškarcima uštedjela hiljade sati.' }),
    ],
  },
  10: {
    i: 'Review: digital vocabulary, abstract nouns, hypotheses. // Wiederholung: digitaler Wortschatz, Abstrakta, Hypothesen. // Tekrar: dijital kelimeler, soyut isimler, varsayımlar.',
    r: '*', xm: 6,
    s: [
      s('Kad bi platforme bile odgovornije, curenje podataka bilo bi rjeđe.', 'If platforms were more responsible, data leaks would be rarer. // Wären Plattformen verantwortungsvoller, gäbe es seltener Datenlecks. // Platformlar daha sorumlu olsa veri sızıntıları daha nadir olurdu.', 'curenje podataka'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Aplikacija ne smije koristiti vaše podatke bez vašeg ___.', ['pristanka', 'nadzora', 'algoritma'], 0),
      Z('affix_exercise', 'Zaštita privat___ je zakonska obaveza.', ['nosti'], 'Protecting privacy is a legal obligation. // Der Schutz der Privatsphäre ist gesetzliche Pflicht. // Mahremiyetin korunması yasal bir yükümlülüktür.'),
      I('sentence_transformation', 'Hypothesis: “Nemamo internet. Ne možemo raditi.” → Kad ne bismo … // Hypothese: // Varsayım:', 'Kad ne bismo imali internet, ne bismo mogli raditi.|Kad ne bismo imali interneta, ne bismo mogli raditi.'),
      C('listen_select', 'What problem does the caller report? // Welches Problem meldet der Anrufer? // Arayan hangi sorunu bildiriyor?', ['someone logged into his account // jemand hat sich in sein Konto eingeloggt // biri hesabına girdi', 'his phone is broken // sein Handy ist kaputt // telefonu bozuk', 'he forgot his PIN // er hat seine PIN vergessen // PIN’ini unuttu'], 0, { i: LISTEN, a: 'Dobar dan, zovem jer sam dobio obavijest da se neko prijavio na moj račun iz druge zemlje. Ja to nisam bio. Možete li blokirati pristup dok ne promijenim lozinku?' }),
      R('interactive_conversation', 'Your friend wants to install a facial-recognition doorbell that films the street. Discuss privacy. // Ein Freund will eine Türklingel mit Gesichtserkennung installieren, die die Straße filmt. // Arkadaşınız sokağı çeken yüz tanımalı bir kapı zili takmak istiyor. Mahremiyeti tartışın.', [
        ['Tarik', 'Kupio sam pametno zvono s kamerom. Snima sve ko prođe ulicom – sigurnost na prvom mjestu!', 'I bought a smart doorbell with a camera. It films everyone who walks down the street – safety first! // Ich habe eine smarte Klingel mit Kamera gekauft. Sie filmt jeden, der die Straße entlanggeht – Sicherheit geht vor! // Kameralı akıllı bir zil aldım. Sokaktan geçen herkesi çekiyor – önce güvenlik!'],
        ['Ti', '…', true],
        ['Tarik', 'Ali ako neko provali, imat ću snimak. Šta je tu loše?', 'But if someone breaks in, I’ll have footage. What’s wrong with that? // Aber wenn jemand einbricht, habe ich eine Aufnahme. Was ist daran schlecht? // Ama biri girerse kaydım olur. Bunun nesi kötü?'],
        ['Ti', '…', true],
      ]),
    ],
  },
};
