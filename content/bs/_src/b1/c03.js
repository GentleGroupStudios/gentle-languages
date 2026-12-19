// B1 c03 Život u BiH – Living in Bosnia and Herzegovina
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF, WHICH, FORM, LISTEN, CORR, RESP, ck } = require('./x');

module.exports = {
  1: {
    i: 'Offices and documents: municipality, application, certificate, fee … // Ämter und Dokumente: Gemeinde, Antrag, Bescheinigung, Gebühr … // Daireler ve belgeler: belediye, başvuru, belge, harç …',
    v: [
      n('općina', 'f', 'općine', 'municipality|municipal office // die Gemeinde|das Gemeindeamt // belediye'),
      n('zahtjev', 'm', 'zahtjevi', 'application|request // der Antrag // başvuru|talep'),
      n('obrazac', 'm', 'obrasci', 'form // das Formular // form', { n: 'Synonym: formular. // Synonym: formular. // Eş anlamlısı: formular.' }),
      n('uvjerenje', 'n', 'uvjerenja', 'certificate (official) // die Bescheinigung // resmî belge', { ex: ['Trebam uvjerenje o prebivalištu.', 'I need a certificate of residence. // Ich brauche eine Meldebescheinigung. // İkametgâh belgesine ihtiyacım var.'] }),
      n('rodni list', 'm', 'rodni listovi', 'birth certificate // die Geburtsurkunde // doğum belgesi'),
      n('boravišna dozvola', 'f', 'boravišne dozvole', 'residence permit // die Aufenthaltserlaubnis // oturma izni'),
      n('taksa', 'f', 'takse', 'fee|duty (administrative) // die Gebühr // harç'),
      vb('ovjeriti', 'ovjerim,ovjere,ovjerio', 'to certify|to authenticate // beglaubigen // onaylatmak|tasdik etmek'),
      vb('predati', 'predam,predaju,predao', 'to submit|to hand in // einreichen|abgeben // teslim etmek|vermek'),
      n('službenik', 'm', 'službenici', 'clerk|official // der Beamte|der Angestellte // memur', { n: 'Female: službenica. // Weiblich: službenica. // Kadın: službenica.' }),
      n('prebivalište', 'n', 'prebivališta', 'permanent residence // der Hauptwohnsitz // daimî ikametgâh'),
      v('lično', 'adverb', 'in person // persönlich // şahsen'),
    ],
    s: [
      s('Zahtjev morate predati lično na šalteru.', 'You must submit the application in person at the counter. // Sie müssen den Antrag persönlich am Schalter einreichen. // Başvuruyu gişede şahsen yapmalısınız.', 'Zahtjev'),
      s('Za boravišnu dozvolu treba vam i rodni list.', 'For the residence permit you also need a birth certificate. // Für die Aufenthaltserlaubnis brauchen Sie auch eine Geburtsurkunde. // Oturma izni için doğum belgesine de ihtiyacınız var.', 'rodni list'),
      s('Diplomu sam ovjerila u općini.', 'I had my diploma certified at the municipal office. // Ich habe mein Diplom im Gemeindeamt beglaubigen lassen. // Diplomamı belediyede onaylattım.', 'ovjerila', { alt: ['Diplomu sam ovjerio u općini.'] }),
      s('Službenica mi je rekla da je taksa deset maraka.', 'The clerk told me the fee is ten marks. // Die Beamtin sagte mir, dass die Gebühr zehn Mark beträgt. // Memur kadın harcın on mark olduğunu söyledi.', 'taksa'),
    ],
    xa: 'o0 t2',
    x: [
      M('word_matching', [['obrazac', 'form // Formular // form'], ['taksa', 'fee // Gebühr // harç'], ['ovjeriti', 'to certify // beglaubigen // onaylatmak'], ['zahtjev', 'application // Antrag // başvuru']]),
      C('vocabulary_in_context', 'Prije nego što predate zahtjev, morate platiti ___. // … // …', ['taksu', 'prebivalište', 'službenika'], 0),
      K('word_categorization', [['documents // Dokumente // belgeler', ['rodni list', 'uvjerenje', 'lična karta', 'boravišna dozvola']], ['people // Personen // kişiler', ['službenik', 'službenica', 'stranka']], ['actions // Handlungen // eylemler', ['ovjeriti', 'predati', 'popuniti']]]),
      I('vocabulary_recall', 'Bosnian word: “in person” // Bosnisch: „persönlich“ // Boşnakça: “şahsen”', 'lično'),
    ],
  },
  2: {
    i: 'The se-passive: Plaća se na šalteru. Obrasci se preuzimaju online. // Das se-Passiv: Plaća se na šalteru. // se edilgeni: Plaća se na šalteru.',
    r: 'preuzeti',
    v: [
      vb('izdati', 'izdam,izdaju,izdao', 'to issue // ausstellen // düzenlemek|vermek (belge)'),
      n('stranka', 'f', 'stranke', 'client (at an office)|party // die Partei (beim Amt) // (resmî dairede) vatandaş|taraf', { n: 'Also “political party”. // Auch „politische Partei“. // “Siyasi parti” anlamı da var.' }),
    ],
    s: [
      s('Taksa se plaća na šalteru broj tri.', 'The fee is paid at counter number three. // Die Gebühr wird am Schalter Nummer drei bezahlt. // Harç üç numaralı gişede ödenir.', 'se plaća'),
      s('Obrasci se mogu preuzeti na internetu.', 'The forms can be downloaded online. // Die Formulare können im Internet heruntergeladen werden. // Formlar internetten indirilebilir.', 'se mogu preuzeti'),
      s('Lične karte se izdaju u roku od petnaest dana.', 'ID cards are issued within fifteen days. // Personalausweise werden innerhalb von fünfzehn Tagen ausgestellt. // Kimlik kartları on beş gün içinde verilir.', 'se izdaju'),
      s('Stranke se primaju od osam do dvanaest.', 'Clients are received from eight to twelve. // Parteienverkehr ist von acht bis zwölf. // Vatandaşlar sekizden on ikiye kadar kabul edilir.', 'se primaju'),
    ],
    g: gn('bs-g-passive-se', 'se + verb = passive; the verb agrees with the new subject: Taksa se plaća (sg.) – Obrasci se plaćaju (pl.). With modals: Obrazac se mora potpisati. se is a clitic: never first in the sentence. // se + Verb = Passiv; das Verb richtet sich nach dem Subjekt: Taksa se plaća – Obrasci se plaćaju. Mit Modalverben: Obrazac se mora potpisati. // se + fiil = edilgen; fiil yeni özneye uyar: Taksa se plaća – Obrasci se plaćaju. Kiplik fiillerle: Obrazac se mora potpisati.',
      [['Ovdje se ne smije parkirati.', 'Parking is not allowed here. // Hier darf nicht geparkt werden. // Buraya park edilmez.']]),
    xa: 'o1 t0',
    x: [
      C('tense_selection', 'Obrasci se ___ na prvom spratu. // … // …', ['dobijaju', 'dobija', 'dobijam'], 0, { i: FORM }),
      Z('fill_blank', 'Zahtjev ___ predaje lično.', ['se :: se,je,su'], 'The application is submitted in person. // Der Antrag wird persönlich eingereicht. // Başvuru şahsen yapılır.'),
      I('sentence_transformation', 'Make it se-passive: “Službenici izdaju pasoše na šalteru 5.” → // se-Passiv: // se edilgeni:', 'Pasoši se izdaju na šalteru 5.|Na šalteru 5 se izdaju pasoši.'),
      I('grammar_correction', CORR('Se plaća taksa na šalteru.'), 'Taksa se plaća na šalteru.|Na šalteru se plaća taksa.|Plaća se taksa na šalteru.'),
      C('correct_sentence_selection', WHICH, ['Ovdje se prodaju markice.', 'Ovdje se prodaje markice.', 'Ovdje se prodajem markice.'], 0),
    ],
  },
  3: {
    i: 'Tom registers his address at the office. // Tom meldet seinen Wohnsitz an. // Tom adresini kaydettiriyor.',
    v: [
      n('prijava boravka', 'f', 'prijave boravka', 'registration of residence // die Wohnsitzanmeldung // ikamet kaydı'),
      n('ugovor o najmu', 'm', 'ugovori o najmu', 'rental contract // der Mietvertrag // kira sözleşmesi', { id: 'ugovor-o-najmu' }),
      n('fotokopija', 'f', 'fotokopije', 'photocopy // die Fotokopie // fotokopi'),
      v('na uvid', 'phrase', 'for inspection // zur Einsicht // incelenmek üzere', { reg: 'formal' }),
    ],
    d: dl('Registering an address // Wohnsitz anmelden // Adres kaydı', 'Tom (from London) is at the counter for residence registration in Sarajevo. // Tom (aus London) ist am Schalter für die Wohnsitzanmeldung in Sarajevo. // Tom (Londralı) Saraybosna’da ikamet kaydı gişesinde.', [
      ['Službenica', 'Dobar dan, izvolite. Šta trebate?', 'Good afternoon, how can I help? What do you need? // Guten Tag, bitte. Was brauchen Sie? // İyi günler, buyurun. Neye ihtiyacınız var?'],
      ['Tom', 'Dobar dan. Želio bih prijaviti boravak. Preselio sam se prije sedam dana.', 'Good afternoon. I’d like to register my residence. I moved seven days ago. // Guten Tag. Ich möchte meinen Wohnsitz anmelden. Ich bin vor sieben Tagen umgezogen. // İyi günler. İkametimi kaydettirmek istiyorum. Yedi gün önce taşındım.'],
      ['Službenica', 'Dobro. Pasoš, ugovor o najmu i popunjen obrazac, molim.', 'Fine. Passport, rental contract and the completed form, please. // Gut. Reisepass, Mietvertrag und das ausgefüllte Formular, bitte. // Peki. Pasaport, kira sözleşmesi ve doldurulmuş form lütfen.'],
      ['Tom', 'Izvolite. Samo, obrazac nisam do kraja popunio – ne znam šta se ovdje piše.', 'Here you are. Only I haven’t filled the form in completely – I don’t know what goes here. // Bitte. Nur habe ich das Formular nicht ganz ausgefüllt – ich weiß nicht, was hier hinkommt. // Buyurun. Yalnız formu tamamen doldurmadım – buraya ne yazıldığını bilmiyorum.'],
      ['Službenica', 'Tu se upisuje adresa na kojoj ste prije živjeli. Za strance je to adresa u inostranstvu.', 'Here you enter the address where you lived before. For foreigners it’s the address abroad. // Hier wird die Adresse eingetragen, an der Sie vorher gewohnt haben. Für Ausländer ist das die Adresse im Ausland. // Buraya önceki adresiniz yazılır. Yabancılar için bu, yurt dışındaki adrestir.'],
      ['Tom', 'Aha, razumijem. Treba li ugovor biti ovjeren?', 'Ah, I see. Does the contract need to be certified? // Ach so, verstehe. Muss der Vertrag beglaubigt sein? // Anladım. Sözleşmenin onaylı olması gerekiyor mu?'],
      ['Službenica', 'Treba. Vidim da jeste, u redu je. Original vam vraćam, a fotokopija ostaje kod nas. Potvrdu ćete dobiti za nekoliko dana.', 'It does. I see it is, that’s fine. I’m giving you back the original; the photocopy stays with us. You’ll get the confirmation in a few days. // Ja. Ich sehe, er ist es, alles in Ordnung. Das Original gebe ich Ihnen zurück, die Kopie bleibt bei uns. Die Bestätigung bekommen Sie in ein paar Tagen. // Gerekiyor. Görüyorum ki onaylı, tamam. Aslını size geri veriyorum, fotokopi bizde kalıyor. Onay belgesini birkaç gün içinde alacaksınız.'],
      ['Tom', 'Hvala vam puno, bili ste jako ljubazni.', 'Thank you very much, you’ve been very kind. // Vielen Dank, Sie waren sehr freundlich. // Çok teşekkür ederim, çok naziktiniz.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Which document does Tom NOT need? // Welches Dokument braucht Tom NICHT? // Tom’un hangi belgeye ihtiyacı YOK?', ['a birth certificate // eine Geburtsurkunde // doğum belgesi', 'his passport // seinen Pass // pasaportu', 'the rental contract // den Mietvertrag // kira sözleşmesi'], 0),
      C('dialogue_comprehension', 'What problem does Tom have with the form? // Welches Problem hat Tom mit dem Formular? // Tom’un formla ilgili sorunu ne?', ['He doesn’t know what to write in one field. // Er weiß nicht, was in ein Feld kommt. // Bir alana ne yazacağını bilmiyor.', 'He lost it. // Er hat es verloren. // Kaybetti.', 'It is in Cyrillic. // Es ist auf Kyrillisch. // Kiril alfabesiyle.'], 0),
      C('true_false', 'The clerk keeps the original contract. // Die Beamtin behält den Originalvertrag. // Memur sözleşmenin aslını alıkoyuyor.', TF, 1),
      C('speaker_intention', '“Bili ste jako ljubazni.” – Tom … // Tom … // Tom …', ['thanks the clerk politely // dankt der Beamtin höflich // memura kibarca teşekkür ediyor', 'complains // beschwert sich // şikâyet ediyor', 'asks for help // bittet um Hilfe // yardım istiyor'], 0),
      R('roleplay', 'You are at the counter to register your address. Answer the clerk. // Du bist am Schalter, um deine Adresse anzumelden. Antworte der Beamtin. // Adresinizi kaydettirmek için gişedesiniz. Memura cevap verin.', [
        ['Službenica', 'Izvolite, šta trebate?', 'Yes please, what do you need? // Bitte, was brauchen Sie? // Buyurun, neye ihtiyacınız var?'],
        ['Ti', '…', { o: ['Želio/Željela bih prijaviti boravak.', 'Daj mi papir.', 'Hoću adresu.'], c: 0 }],
        ['Službenica', 'Imate li ugovor o najmu?', 'Do you have a rental contract? // Haben Sie einen Mietvertrag? // Kira sözleşmeniz var mı?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  4: {
    i: 'Read an official notice from a municipality (fictional). // Lies eine amtliche Bekanntmachung einer Gemeinde (fiktiv). // Bir belediyenin resmî duyurusunu okuyun (kurgusal).',
    r: 'radno-vrijeme obavjestenje',
    v: [
      n('građanin', 'm', 'građani', 'citizen // der Bürger // vatandaş', { n: 'Female: građanka. // Weiblich: građanka. // Kadın: građanka.' }),
      v('nadležan', 'adjective', 'responsible|competent (authority) // zuständig // yetkili', { f: { f: 'nadležna', n: 'nadležno' }, reg: 'formal' }),
      n('prizemlje', 'n', 'prizemlja', 'ground floor // das Erdgeschoss // zemin kat'),
      v('skraćen', 'adjective', 'shortened // verkürzt // kısaltılmış'),
      v('obratiti se', 'verb', 'to contact|to turn to // sich wenden an // başvurmak'),
    ],
    rd: rd('Notice to citizens // Bekanntmachung an die Bürger // Vatandaşlara duyuru', 'professional',
      'OPĆINA NOVI GRAD – SLUŽBA ZA OPĆU UPRAVU\n\nOBAVJEŠTENJE GRAĐANIMA\n\nObavještavaju se građani da će se zbog renoviranja prizemlja zgrade od 1. do 30. juna stranke primati na prvom spratu, u sali broj 12.\n\nZa vrijeme radova radno vrijeme šaltera bit će skraćeno: od 8 do 14 sati, radnim danom. Subotom se neće raditi.\n\nZahtjevi za uvjerenja i ovjere mogu se predati i elektronski, putem internet stranice općine. Takse se mogu platiti u svim bankama ili na šalteru pošte u zgradi općine.\n\nZa sve informacije građani se mogu obratiti na broj telefona informativnog centra.\n\nIzvinjavamo se zbog eventualnih neugodnosti.\n\n(Obavještenje je izmišljeno, kao primjer.)',
      'MUNICIPALITY OF NOVI GRAD – GENERAL ADMINISTRATION SERVICE\n\nNOTICE TO CITIZENS\n\nCitizens are informed that because of the renovation of the ground floor of the building, from 1 to 30 June clients will be received on the first floor, in room 12.\n\nDuring the works the opening hours of the counters will be shortened: from 8 a.m. to 2 p.m. on weekdays. There will be no service on Saturdays.\n\nApplications for certificates and certifications can also be submitted electronically via the municipality’s website. Fees can be paid at all banks or at the post-office counter in the municipal building.\n\nFor all information citizens can call the information centre.\n\nWe apologise for any inconvenience.\n\n(The notice is invented, as an example.) // GEMEINDE NOVI GRAD – DIENST FÜR ALLGEMEINE VERWALTUNG\n\nBEKANNTMACHUNG AN DIE BÜRGER\n\nDie Bürger werden informiert, dass wegen der Renovierung des Erdgeschosses vom 1. bis 30. Juni der Parteienverkehr im ersten Stock, Saal Nr. 12, stattfindet.\n\nWährend der Arbeiten sind die Öffnungszeiten der Schalter verkürzt: von 8 bis 14 Uhr an Werktagen. Samstags wird nicht gearbeitet.\n\nAnträge auf Bescheinigungen und Beglaubigungen können auch elektronisch über die Internetseite der Gemeinde eingereicht werden. Gebühren können bei allen Banken oder am Postschalter im Gemeindegebäude bezahlt werden.\n\nFür alle Informationen können sich die Bürger telefonisch an das Informationszentrum wenden.\n\nWir entschuldigen uns für eventuelle Unannehmlichkeiten.\n\n(Die Bekanntmachung ist als Beispiel erfunden.) // NOVI GRAD BELEDİYESİ – GENEL İDARE HİZMETİ\n\nVATANDAŞLARA DUYURU\n\nVatandaşlara, binanın zemin katının yenilenmesi nedeniyle 1–30 Haziran tarihleri arasında başvuruların birinci kattaki 12 numaralı salonda kabul edileceği duyurulur.\n\nÇalışmalar süresince gişelerin çalışma saatleri kısaltılacaktır: hafta içi 8.00–14.00. Cumartesi günleri hizmet verilmeyecektir.\n\nBelge ve onay başvuruları belediyenin internet sitesi üzerinden elektronik olarak da yapılabilir. Harçlar tüm bankalarda ya da belediye binasındaki postane gişesinde ödenebilir.\n\nHer türlü bilgi için vatandaşlar bilgi merkezini telefonla arayabilir.\n\nOlası rahatsızlıklardan dolayı özür dileriz.\n\n(Duyuru örnek olarak uydurulmuştur.)',
      [
        q('main_idea', 'Why is the notice published? // Warum gibt es die Bekanntmachung? // Duyuru neden yayımlandı?', ['because of renovation works // wegen Renovierungsarbeiten // yenileme çalışmaları nedeniyle', 'because of new fees // wegen neuer Gebühren // yeni harçlar nedeniyle', 'because of elections // wegen Wahlen // seçimler nedeniyle'], 0),
        q('specific_information', 'Where are clients received in June? // Wo werden Bürger im Juni empfangen? // Haziranda vatandaşlar nerede kabul ediliyor?', ['on the first floor, room 12 // im ersten Stock, Saal 12 // birinci katta, 12 numaralı salonda', 'on the ground floor // im Erdgeschoss // zemin katta', 'at the post office // in der Post // postanede'], 0),
        q('true_false', 'In June the office is open on Saturdays. // Im Juni ist das Amt samstags geöffnet. // Haziranda daire cumartesi açık.', TF, 1),
        q('specific_information', 'Where can fees be paid? // Wo können Gebühren bezahlt werden? // Harçlar nerede ödenebilir?', ['at banks or the post-office counter // bei Banken oder am Postschalter // bankalarda ya da postane gişesinde', 'only online // nur online // yalnızca internetten', 'only at counter 12 // nur am Schalter 12 // yalnızca 12 numaralı gişede'], 0),
      ],
      [['obavještavaju se', 'are hereby informed // werden informiert // duyurulur'], ['prizemlje', 'ground floor // das Erdgeschoss // zemin kat'], ['skraćen', 'shortened // verkürzt // kısaltılmış'], ['obratiti se', 'to contact|to turn to // sich wenden an // başvurmak'], ['eventualne neugodnosti', 'any inconvenience // eventuelle Unannehmlichkeiten // olası rahatsızlıklar']]),
    x: [
      C('contextual_vocabulary', '“Subotom se neće raditi” means … // „Subotom se neće raditi“ bedeutet … // “Subotom se neće raditi” … demek.', ['The office will be closed on Saturdays. // Samstags ist geschlossen. // Cumartesi kapalı olacak.', 'People shouldn’t work on Saturdays. // Samstags soll man nicht arbeiten. // Cumartesi çalışılmamalı.', 'Saturday is a working day. // Samstag ist ein Arbeitstag. // Cumartesi iş günü.'], 0),
      I('sentence_transformation', 'Rewrite with the se-passive: “Građani mogu predati zahtjeve elektronski.” → // Mit se-Passiv umschreiben: // se edilgeniyle yeniden yazın:', 'Zahtjevi se mogu predati elektronski.|Zahtjevi se elektronski mogu predati.'),
    ],
  },
  5: {
    i: 'Listen to conversations at a counter. // Hör Gespräche am Schalter. // Gişedeki konuşmaları dinleyin.',
    v: [
      n('red', 'm', 'redovi', 'queue|line // die Schlange (Warteschlange) // kuyruk|sıra', { id: 'red-queue' }),
      n('broj na listiću', 'm', null, 'ticket number (queue) // die Wartenummer // sıra numarası'),
      v('na redu', 'phrase', 'next|in turn // an der Reihe // sırada', { ex: ['Ko je sljedeći na redu?', 'Who is next? // Wer ist als Nächstes dran? // Sırada kim var?'] }),
    ],
    s: [
      s('Uzmite broj i sačekajte da vas prozovu.', 'Take a number and wait to be called. // Ziehen Sie eine Nummer und warten Sie, bis Sie aufgerufen werden. // Numara alın ve çağrılmayı bekleyin.', 'sačekajte'),
    ],
    xa: 'd0',
    x: [
      C('listen_select', 'What does the woman need? // Was braucht die Frau? // Kadının neye ihtiyacı var?', ['a birth certificate for her son // eine Geburtsurkunde für ihren Sohn // oğlu için doğum belgesi', 'a new passport // einen neuen Pass // yeni pasaport', 'a residence permit // eine Aufenthaltserlaubnis // oturma izni'], 0, { i: LISTEN, a: 'Dobar dan. Trebam rodni list za sina, za upis u školu. – Imate li njegov JMBG ili ličnu kartu? – Imam, evo. – Dobro. Taksa je pet maraka, platite na susjednom šalteru pa se vratite ovdje.' }),
      C('listen_select', 'Where must she pay? // Wo muss sie bezahlen? // Nerede ödemesi gerekiyor?', ['at the next counter // am Nachbarschalter // yandaki gişede', 'at the bank // bei der Bank // bankada', 'online // online // internetten'], 0, { i: LISTEN, a: 'Taksa je pet maraka, platite na susjednom šalteru pa se vratite ovdje.' }),
      C('extended_listening', 'Why can’t the man get his certificate today? // Warum bekommt der Mann seine Bescheinigung heute nicht? // Adam belgesini neden bugün alamıyor?', ['His ID card has expired. // Sein Ausweis ist abgelaufen. // Kimlik kartının süresi dolmuş.', 'The office is closing. // Das Amt schließt. // Daire kapanıyor.', 'He has no money. // Er hat kein Geld. // Parası yok.'], 0, { i: LISTEN, a: '– Sljedeći, broj četrdeset dva! – Dobar dan, trebam uvjerenje o prebivalištu. – Vašu ličnu kartu, molim. Hm, gospodine, vaša lična karta je istekla prošlog mjeseca. Bez važeće lične karte ne mogu vam izdati uvjerenje. – Joj, nisam ni primijetio! Šta da radim? – Prvo morate podnijeti zahtjev za novu ličnu kartu, a onda dođite po uvjerenje.' }),
      Z('listen_complete', 'Bez ___ lične karte ne mogu vam ___ uvjerenje.', ['važeće', 'izdati'], 'Without a valid ID card I can’t issue you the certificate. // Ohne gültigen Ausweis kann ich Ihnen die Bescheinigung nicht ausstellen. // Geçerli kimlik kartı olmadan size belge veremem.', { i: LISTEN, a: 'Bez važeće lične karte ne mogu vam izdati uvjerenje.' }),
    ],
  },
  6: {
    i: 'How Bosnia and Herzegovina is organised: entities, cantons, the Brčko District. // Wie Bosnien und Herzegowina aufgebaut ist: Entitäten, Kantone, der Distrikt Brčko. // Bosna-Hersek’in yapısı: entiteler, kantonlar, Brčko Bölgesi.',
    v: [
      n('entitet', 'm', 'entiteti', 'entity (political unit) // die Entität // entite (siyasi birim)'),
      n('kanton', 'm', 'kantoni', 'canton // der Kanton // kanton'),
      n('država', 'f', 'države', 'state|country // der Staat // devlet'),
      n('službeni jezik', 'm', 'službeni jezici', 'official language // die Amtssprache // resmî dil'),
    ],
    c: 'Bosnia and Herzegovina has two entities – the Federation of Bosnia and Herzegovina and Republika Srpska – plus the Brčko District. The Federation is divided into ten cantons, each with its own government. Bosnian, Croatian and Serbian are official languages, and both Latin and Cyrillic script are in official use. For everyday matters (ID cards, residence registration, certificates) people usually go to the municipality or other offices in their area; which office is responsible can differ by entity and canton, so it is best to ask locally. // Bosnien und Herzegowina besteht aus zwei Entitäten – der Föderation Bosnien und Herzegowina und der Republika Srpska – sowie dem Distrikt Brčko. Die Föderation ist in zehn Kantone mit eigenen Regierungen gegliedert. Bosnisch, Kroatisch und Serbisch sind Amtssprachen; lateinische und kyrillische Schrift sind beide im amtlichen Gebrauch. Für Alltagsangelegenheiten geht man meist zur Gemeinde oder zu anderen Ämtern vor Ort; welches Amt zuständig ist, kann je nach Entität und Kanton verschieden sein – am besten vor Ort fragen. // Bosna-Hersek iki entiteden – Bosna-Hersek Federasyonu ve Sırp Cumhuriyeti – ve Brčko Bölgesi’nden oluşur. Federasyon, her birinin kendi hükûmeti olan on kantona ayrılır. Boşnakça, Hırvatça ve Sırpça resmî dillerdir; Latin ve Kiril alfabeleri resmî kullanımdadır. Günlük işler için genellikle belediyeye ya da bölgedeki diğer dairelere gidilir; hangi dairenin yetkili olduğu entiteye ve kantona göre değişebilir, en iyisi yerinde sormaktır.',
    s: [
      s('Federacija se sastoji od deset kantona.', 'The Federation consists of ten cantons. // Die Föderation besteht aus zehn Kantonen. // Federasyon on kantondan oluşur.', 'sastoji'),
      s('U Bosni i Hercegovini postoje tri službena jezika.', 'In Bosnia and Herzegovina there are three official languages. // In Bosnien und Herzegowina gibt es drei Amtssprachen. // Bosna-Hersek’te üç resmî dil vardır.', 'službena jezika'),
    ],
    xa: 't1',
    x: [
      C('short_reading', 'Which statement is true? // Welche Aussage stimmt? // Hangi ifade doğru?', ['The Federation has ten cantons. // Die Föderation hat zehn Kantone. // Federasyonun on kantonu var.', 'BiH has three entities. // BiH hat drei Entitäten. // BiH’nin üç entitesi var.', 'Only Latin script is official. // Nur die lateinische Schrift ist amtlich. // Yalnızca Latin alfabesi resmî.'], 0, { p: 'Bosna i Hercegovina ima dva entiteta – Federaciju BiH i Republiku Srpsku – i Brčko distrikt. Federacija ima deset kantona. Službeni jezici su bosanski, hrvatski i srpski, a u upotrebi su latinica i ćirilica.' }),
      M('word_matching', [['entitet', 'entity // Entität // entite'], ['kanton', 'canton // Kanton // kanton'], ['država', 'state // Staat // devlet'], ['službeni jezik', 'official language // Amtssprache // resmî dil']]),
      W('open_question', 'How is your country organised (states, regions, municipalities)? Write 40–60 words. // Wie ist dein Land aufgebaut? 40–60 Wörter. // Ülkeniz nasıl örgütlenmiş? 40–60 kelime yazın.', 40, 60,
        'Njemačka je savezna država i ima šesnaest saveznih pokrajina. Svaka pokrajina ima svoju vladu. Za lične karte i prijavu boravka ide se u ured građana u općini. Službeni jezik je njemački.', ck('task', 'len'), { rubric: ['task', 'vocabulary'] }),
    ],
  },
  7: {
    i: 'Formal register: Poštovani, Vi with a capital letter, conditional politeness, set phrases. // Formelles Register: Poštovani, großgeschriebenes Vi, feste Wendungen. // Resmî üslup: Poštovani, büyük harfle Vi, kalıp ifadeler.',
    v: [
      v('poštovani', 'adjective', 'dear (formal letter)|respected // sehr geehrte(r) // sayın', { id: 'postovani-b1', reg: 'formal', n: 'Poštovani gospodine Kovačeviću / Poštovana gospođo Hodžić. // Poštovani gospodine … / Poštovana gospođo … // Poštovani gospodine … / Poštovana gospođo …' }),
    ],
    s: [
      s('Obraćam Vam se s molbom za informaciju.', 'I am writing to you with a request for information. // Ich wende mich mit der Bitte um Auskunft an Sie. // Size bilgi talebiyle başvuruyorum.', 'Obraćam Vam se', { reg: 'formal' }),
      s('Unaprijed Vam se zahvaljujem na odgovoru.', 'Thank you in advance for your reply. // Ich bedanke mich im Voraus für Ihre Antwort. // Cevabınız için şimdiden teşekkür ederim.', 'Unaprijed', { reg: 'formal' }),
      s('Molim Vas da mi javite koji su dokumenti potrebni.', 'Please let me know which documents are needed. // Bitte teilen Sie mir mit, welche Dokumente nötig sind. // Hangi belgelerin gerektiğini bildirmenizi rica ederim.', 'Molim Vas da', { reg: 'formal' }),
    ],
    g: gn('bs-g-formal-register', 'Formal Bosnian: address with Vi (in letters often capitalised: Vi, Vas, Vam, Vaš); greeting Poštovani/Poštovana + vocative (Poštovani gospodine Hadžiću); opening Obraćam Vam se …; requests Molim Vas da … / Bio/Bila bih Vam zahvalan/zahvalna …; closing Unaprijed hvala / S poštovanjem. Avoid colloquial words (ćao, super, OK). // Formell: Vi (in Briefen oft groß: Vi, Vas, Vam, Vaš); Anrede Poštovani/Poštovana + Vokativ; Einstieg Obraćam Vam se …; Bitten Molim Vas da …; Schluss S poštovanjem. Umgangssprache meiden. // Resmî dil: Vi (mektuplarda çoğunlukla büyük harfle); hitap Poštovani/Poštovana + seslenme hâli; giriş Obraćam Vam se …; rica Molim Vas da …; kapanış S poštovanjem. Günlük ifadelerden kaçının.',
      [['Poštovana gospođo Hodžić, molim Vas da mi pošaljete obrazac.', 'Dear Ms Hodžić, please send me the form. // Sehr geehrte Frau Hodžić, bitte schicken Sie mir das Formular. // Sayın Hodžić Hanım, bana formu göndermenizi rica ederim.']]),
    xa: 'o2',
    x: [
      K('word_categorization', [['formal // formell // resmî', ['Poštovani gospodine,', 'S poštovanjem', 'Obraćam Vam se …', 'Unaprijed hvala.']], ['informal // informell // samimi', ['Ćao Emire!', 'Pozdrav!', 'Javi se!', 'Super, hvala!']]]),
      C('correct_sentence_selection', 'Which opening fits a letter to an office? // Welche Anrede passt zu einem Brief ans Amt? // Bir daireye yazılan mektuba hangi hitap uygun?', ['Poštovani,', 'Ćao svima,', 'Hej, šta ima?'], 0),
      I('sentence_transformation', 'Make it formal: “Pošalji mi obrazac.” → // Formell machen: // Resmî yapın:', 'Molim Vas da mi pošaljete obrazac.|Molim vas da mi pošaljete obrazac.|Biste li mi mogli poslati obrazac?|Možete li mi poslati obrazac?'),
      Z('fill_blank', 'Poštovani gospodine ___ (Kovačević), …', ['Kovačeviću'], 'Dear Mr Kovačević, … // Sehr geehrter Herr Kovačević, … // Sayın Kovačević Bey, …', { i: 'Use the vocative. // Verwende den Vokativ. // Seslenme hâlini kullanın.' }),
    ],
  },
  8: {
    i: 'Write a formal request (zahtjev) to an office. // Schreib einen formellen Antrag an ein Amt. // Bir daireye resmî bir başvuru yazın.',
    r: 's-postovanjem',
    v: [
      vb('podnijeti zahtjev', 'podnesem zahtjev,podnesu zahtjev,podnio zahtjev', 'to file an application // einen Antrag stellen // başvuruda bulunmak', { reg: 'formal' }),
    ],
    s: [
      s('Ovim putem podnosim zahtjev za izdavanje uvjerenja.', 'I hereby apply for the issue of a certificate. // Hiermit beantrage ich die Ausstellung einer Bescheinigung. // İşbu yazıyla belge verilmesi için başvuruyorum.', 'podnosim zahtjev', { reg: 'formal' }),
    ],
    xa: 't0',
    x: [
      W('formal_email', 'Write to the municipality (80–120 words): you need a certified copy of your diploma for a job. Ask which documents you must bring, how much the fee is and whether you can apply online. Use the formal register. // Schreib an die Gemeinde (80–120 Wörter): Du brauchst eine beglaubigte Kopie deines Diploms für eine Stelle. Frag nach Dokumenten, Gebühr und Online-Antrag. Formelles Register. // Belediyeye yazın (80–120 kelime): bir iş için diplomanızın onaylı kopyasına ihtiyacınız var. Hangi belgeleri getirmeniz gerektiğini, harcın ne kadar olduğunu ve internetten başvurup başvuramayacağınızı sorun. Resmî üslup kullanın.', 80, 120,
        'Poštovani,\nobraćam Vam se s molbom za informaciju. Za novi posao trebam ovjerenu kopiju diplome sa Univerziteta u Sarajevu. Molim Vas da mi javite koje dokumente trebam donijeti i koliko iznosi taksa. Također bih Vas zamolio za informaciju da li se zahtjev može predati elektronski, jer radim do 16 sati i teško mi je doći u toku radnog vremena.\nBio bih Vam zahvalan na brzom odgovoru, jer novi posao počinjem sljedećeg mjeseca.\nUnaprijed se zahvaljujem.\nS poštovanjem,\nTom Brown',
        ck('greet', 'vi', 'I asked all three questions. // Ich habe alle drei Fragen gestellt. // Üç soruyu da sordum.', 'No colloquial words. // Keine umgangssprachlichen Wörter. // Günlük dil kelimesi yok.', 'len'), { rubric: ['task', 'formality', 'grammar', 'vocabulary'] }),
      O('sentence_ordering', 'Put the parts of the formal email in order. // Ordne die Teile der formellen Mail. // Resmî e-postanın bölümlerini sıralayın.', 'Poštovani, || obraćam Vam se s molbom za informaciju. || Molim Vas da mi javite koliko iznosi taksa. || Unaprijed se zahvaljujem. || S poštovanjem, Anna Weber'),
    ],
  },
  9: {
    i: 'Explain your situation at an office and ask for help. // Erkläre deine Situation auf dem Amt und bitte um Hilfe. // Bir dairede durumunuzu açıklayın ve yardım isteyin.',
    v: [
      v('radi se o tome da', 'phrase', 'the thing is that // es geht darum, dass // mesele şu ki'),
      v('nisam siguran/sigurna', 'phrase', 'I’m not sure // ich bin nicht sicher // emin değilim'),
      v('šta mi je činiti', 'phrase', 'what should I do // was soll ich tun // ne yapmalıyım', { reg: 'formal' }),
    ],
    s: [
      s('Radi se o tome da mi je istekla boravišna dozvola.', 'The thing is that my residence permit has expired. // Es geht darum, dass meine Aufenthaltserlaubnis abgelaufen ist. // Mesele şu ki oturma iznimin süresi doldu.', 'Radi se o tome da'),
      s('Nisam siguran kojem šalteru trebam ići.', 'I’m not sure which counter I need to go to. // Ich bin nicht sicher, zu welchem Schalter ich gehen muss. // Hangi gişeye gitmem gerektiğinden emin değilim.', 'Nisam siguran', { alt: ['Nisam sigurna kojem šalteru trebam ići.'] }),
    ],
    xa: 'r0 r1',
    x: [
      P('answer_spoken_question', { q: 'Izvolite, kako vam mogu pomoći?', m: 'Dobar dan. Radi se o tome da sam izgubio ličnu kartu. Nisam siguran šta trebam uraditi i koji su dokumenti potrebni.' }, { i: 'Explain a problem with a document (lost ID, expired permit …). // Erkläre ein Problem mit einem Dokument. // Bir belgeyle ilgili sorunu açıklayın.' }),
      R('free_conversation', 'You lost your wallet with your ID card. Explain at the police counter and ask what to do. // Du hast deine Geldbörse mit Ausweis verloren. Erkläre es am Polizeischalter und frag, was zu tun ist. // Kimlik kartınızın olduğu cüzdanı kaybettiniz. Polis gişesinde açıklayın ve ne yapmanız gerektiğini sorun.', [
        ['Policajac', 'Dobar dan, izvolite.', 'Good afternoon, go ahead. // Guten Tag, bitte. // İyi günler, buyurun.'],
        ['Ti', '…', true],
        ['Policajac', 'Gdje ste i kada izgubili novčanik?', 'Where and when did you lose the wallet? // Wo und wann haben Sie die Geldbörse verloren? // Cüzdanı nerede ve ne zaman kaybettiniz?'],
        ['Ti', '…', true],
        ['Policajac', 'Dobro. Popunite ovaj obrazac, a onda ćete dobiti potvrdu o prijavi gubitka.', 'Fine. Fill in this form and then you’ll get a confirmation of the loss report. // Gut. Füllen Sie dieses Formular aus, dann bekommen Sie eine Verlustbestätigung. // Peki. Bu formu doldurun, sonra kayıp bildirimi belgesi alacaksınız.'],
        ['Ti', '…', true],
      ]),
    ],
  },
  10: {
    i: 'Review: offices and documents, se-passive, formal register. // Wiederholung: Ämter, se-Passiv, formelles Register. // Tekrar: daireler ve belgeler, se edilgeni, resmî üslup.',
    r: '*', xm: 6,
    s: [
      s('Na ovom šalteru se predaju zahtjevi za lične karte.', 'Applications for ID cards are submitted at this counter. // An diesem Schalter werden Anträge für Ausweise eingereicht. // Kimlik kartı başvuruları bu gişede yapılır.', 'se predaju'),
    ],
    xa: 'o0 d0',
    x: [
      C('tense_selection', 'Ovdje se ___ takse. // … // …', ['plaćaju', 'plaća', 'plaćamo'], 0, { i: FORM }),
      C('scenario_decision', 'You write to a municipal office for the first time. How do you start? // Du schreibst zum ersten Mal an ein Amt. Wie beginnst du? // Bir daireye ilk kez yazıyorsunuz. Nasıl başlarsınız?', ['Poštovani, obraćam Vam se …', 'Ćao, treba mi …', 'Hej ljudi!'], 0),
      I('translate_sentence', 'Translate: “The form can be downloaded online.” // Übersetze: „Das Formular kann im Internet heruntergeladen werden.“ // Çevirin: “Form internetten indirilebilir.”', 'Obrazac se može preuzeti na internetu.|Obrazac se može preuzeti online.|Formular se može preuzeti na internetu.|Obrazac se može skinuti s interneta.'),
      C('listen_select', 'Until when does the office work on Fridays? // Bis wann arbeitet das Amt freitags? // Daire cuma günleri saat kaça kadar çalışıyor?', ['until 13:00 // bis 13 Uhr // 13.00’e kadar', 'until 16:00 // bis 16 Uhr // 16.00’ya kadar', 'it is closed // geschlossen // kapalı'], 0, { i: LISTEN, a: 'Poštovani građani, šalteri rade od ponedjeljka do četvrtka od osam do šesnaest sati, a petkom od osam do trinaest sati.' }),
      R('interactive_conversation', 'At the office: you want to have a document certified. Ask where, how much and how long. // Auf dem Amt: Du möchtest ein Dokument beglaubigen lassen. Frag wo, wie viel und wie lange. // Dairede bir belgeyi onaylatmak istiyorsunuz. Nerede, ne kadar ve ne kadar sürede olduğunu sorun.', [
        ['Službenik', 'Dobar dan, izvolite.', 'Good afternoon, yes please. // Guten Tag, bitte. // İyi günler, buyurun.'],
        ['Ti', '…', true],
        ['Službenik', 'Ovjere se rade na šalteru sedam. Taksa se plaća u pošti.', 'Certifications are done at counter seven. The fee is paid at the post office. // Beglaubigungen gibt es am Schalter sieben. Die Gebühr zahlt man bei der Post. // Onaylar yedi numaralı gişede yapılır. Harç postanede ödenir.'],
        ['Ti', '…', true],
        ['Službenik', 'Obično isti dan, ako nema velike gužve.', 'Usually the same day, if it isn’t too busy. // Normalerweise am selben Tag, wenn nicht viel los ist. // Çok kalabalık değilse genellikle aynı gün.'],
        ['Ti', '…', true],
      ]),
    ],
  },
};
