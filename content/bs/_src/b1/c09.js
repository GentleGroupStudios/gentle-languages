// B1 c09 Potrošač – Shopping and consumer rights
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn, TF, WHICH, FORM, LISTEN, CORR, RESP, ck } = require('./x');

module.exports = {
  1: {
    i: 'Online shopping: order, delivery, cart, courier, cash on delivery … // Online-Shopping: Bestellung, Lieferung, Warenkorb, Kurier, Nachnahme … // İnternetten alışveriş: sipariş, teslimat, sepet, kurye, kapıda ödeme …',
    v: [
      n('narudžba', 'f', 'narudžbe', 'order // die Bestellung // sipariş'),
      n('dostava', 'f', 'dostave', 'delivery // die Lieferung // teslimat'),
      n('korpa', 'f', 'korpe', 'basket|shopping cart // der Korb|der Warenkorb // sepet'),
      n('kurir', 'm', 'kuriri', 'courier // der Kurier // kurye'),
      n('pošiljka', 'f', 'pošiljke', 'parcel|shipment // die Sendung // gönderi|kargo'),
      v('plaćanje pouzećem', 'phrase', 'cash on delivery // Zahlung per Nachnahme // kapıda ödeme'),
      n('roba', 'f', null, 'goods|merchandise // die Ware // mal|ürün'),
      v('besplatna dostava', 'phrase', 'free delivery // kostenlose Lieferung // ücretsiz teslimat'),
      n('broj za praćenje', 'm', null, 'tracking number // die Sendungsnummer // takip numarası'),
      vb('naručivati', 'naručujem,naručuju,naručivao', 'to order (impf.) // bestellen (ipf.) // sipariş vermek (bitmemiş)'),
    ],
    s: [
      s('Narudžbu sam platila pouzećem, kuriru na vratima.', 'I paid for the order cash on delivery, to the courier at the door. // Ich habe die Bestellung per Nachnahme bezahlt, beim Kurier an der Tür. // Siparişi kapıda kuryeye ödedim.', 'pouzećem', { alt: ['Narudžbu sam platio pouzećem, kuriru na vratima.'] }),
      s('Pošiljka bi trebala stići za dva do tri radna dana.', 'The parcel should arrive in two to three working days. // Die Sendung sollte in zwei bis drei Werktagen ankommen. // Gönderinin iki üç iş günü içinde gelmesi gerekiyor.', 'Pošiljka'),
      s('Za narudžbe preko pedeset maraka dostava je besplatna.', 'For orders over fifty marks delivery is free. // Für Bestellungen über fünfzig Mark ist die Lieferung kostenlos. // Elli markın üzerindeki siparişlerde teslimat ücretsiz.', 'besplatna'),
      s('Sve češće naručujem robu preko interneta.', 'I order goods online more and more often. // Ich bestelle immer öfter Waren im Internet. // Gittikçe daha sık internetten ürün sipariş ediyorum.', 'naručujem'),
    ],
    xa: 'o1 t2',
    x: [
      M('word_matching', [['narudžba', 'order // Bestellung // sipariş'], ['pošiljka', 'parcel // Sendung // gönderi'], ['korpa', 'cart // Warenkorb // sepet'], ['kurir', 'courier // Kurier // kurye']]),
      O('sentence_ordering', 'Put the steps of online shopping in order. // Ordne die Schritte. // Adımları sıralayın.', 'Stavim proizvod u korpu. || Upišem adresu za dostavu. || Izaberem plaćanje pouzećem. || Dobijem broj za praćenje. || Kurir donese pošiljku.'),
      C('vocabulary_in_context', 'Pomoću broja za ___ možeš vidjeti gdje je paket. // … // …', ['praćenje', 'dostavu', 'korpu'], 0),
    ],
  },
  2: {
    i: 'Passive participles: plaćeno, poslano, oštećen, zatvoren … // Passivpartizipien: plaćeno, poslano, oštećen … // Edilgen ortaçlar: plaćeno, poslano, oštećen …',
    v: [
      v('oštećen', 'adjective', 'damaged // beschädigt // hasarlı'),
      v('plaćen', 'adjective', 'paid // bezahlt // ödenmiş'),
      v('poslan', 'adjective', 'sent // geschickt|versandt // gönderilmiş', { n: 'Also: poslat. // Auch: poslat. // poslat da denir.' }),
      v('rasprodan', 'adjective', 'sold out // ausverkauft // tükenmiş'),
    ],
    s: [
      s('Račun je plaćen, a roba je poslana juče.', 'The invoice has been paid and the goods were sent yesterday. // Die Rechnung ist bezahlt, und die Ware wurde gestern verschickt. // Fatura ödendi, ürün de dün gönderildi.', 'plaćen'),
      s('Paket je stigao oštećen.', 'The parcel arrived damaged. // Das Paket ist beschädigt angekommen. // Paket hasarlı geldi.', 'oštećen'),
      s('Ove patike su nažalost rasprodane.', 'Unfortunately these trainers are sold out. // Diese Turnschuhe sind leider ausverkauft. // Bu spor ayakkabılar maalesef tükendi.', 'rasprodane'),
      s('Prodavnica je zatvorena zbog inventure.', 'The shop is closed for stocktaking. // Der Laden ist wegen Inventur geschlossen. // Dükkân sayım nedeniyle kapalı.', 'zatvorena'),
    ],
    g: gn('bs-g-passive-participle', 'The passive participle (trpni pridjev) is formed mostly with -n, -en, -jen or -t: platiti → plaćen, poslati → poslan/poslat, zatvoriti → zatvoren, oštetiti → oštećen, uzeti → uzet. It agrees like an adjective: plaćen račun, plaćena karta, plaćeno parkiranje. With biti it forms the passive: Račun je plaćen. Karte su rasprodane. The doer can be added with od + genitive, but this is rare and formal. // Passivpartizip mit -n, -en, -jen, -t: plaćen, poslan, zatvoren, oštećen, uzet. Kongruiert wie ein Adjektiv. Mit biti = Passiv: Račun je plaćen. // Edilgen ortaç -n, -en, -jen, -t ile: plaćen, poslan, zatvoren, oštećen, uzet. Sıfat gibi uyum gösterir. biti ile edilgen: Račun je plaćen.',
      [['Sve narudžbe su poslane na vrijeme.', 'All orders were sent on time. // Alle Bestellungen wurden rechtzeitig verschickt. // Bütün siparişler zamanında gönderildi.']]),
    xa: 'o0 t1',
    x: [
      M('word_matching', [['platiti', 'plaćen'], ['zatvoriti', 'zatvoren'], ['oštetiti', 'oštećen'], ['poslati', 'poslan']], { i: 'Match the verb and its passive participle. // Ordne Verb und Passivpartizip zu. // Fiili ve edilgen ortacını eşleştirin.' }),
      Z('fill_blank', 'Karte za koncert su ___ (rasprodati).', ['rasprodane'], 'The concert tickets are sold out. // Die Konzertkarten sind ausverkauft. // Konser biletleri tükendi.', { i: FORM }),
      C('tense_selection', 'Vrata su ___. // … // …', ['zatvorena', 'zatvoren', 'zatvoreno'], 0, { i: FORM, x: 'vrata is a neuter plural noun → zatvorena. // vrata ist Neutrum Plural. // vrata nötr çoğul bir isim.' }),
      I('sentence_transformation', 'Make it passive: “Prodavač je poslao paket.” → “Paket …” // Ins Passiv: // Edilgen yapın:', 'Paket je poslan.|Paket je poslat.|Paket je poslan od prodavača.'),
    ],
  },
  3: {
    i: 'Returning a faulty product: Tom’s new headphones don’t work. // Reklamation: Toms neue Kopfhörer funktionieren nicht. // Arızalı ürünü iade: Tom’un yeni kulaklıkları çalışmıyor.',
    r: 'zamijeniti',
    v: [
      n('reklamacija', 'f', 'reklamacije', 'complaint (about a product)|return claim // die Reklamation // şikâyet|iade talebi'),
      n('fiskalni račun', 'm', 'fiskalni računi', 'fiscal receipt // der (Fiskal-)Kassenbon // fiş'),
      vb('vratiti novac', 'vratim novac,vrate novac,vratio novac', 'to refund // das Geld zurückgeben // parayı iade etmek'),
    ],
    d: dl('A complaint // Eine Reklamation // Bir şikâyet', 'Tom goes back to an electronics shop in Sarajevo. // Tom geht zurück in ein Elektronikgeschäft in Sarajevo. // Tom Saraybosna’daki bir elektronik mağazasına geri dönüyor.', [
      ['Prodavačica', 'Dobar dan, izvolite.', 'Good afternoon, can I help you? // Guten Tag, bitte schön. // İyi günler, buyurun.'],
      ['Tom', 'Dobar dan. Prije pet dana sam ovdje kupio ove slušalice, a desna strana uopće ne radi. Htio bih ih reklamirati.', 'Good afternoon. Five days ago I bought these headphones here, and the right side doesn’t work at all. I’d like to make a complaint. // Guten Tag. Vor fünf Tagen habe ich hier diese Kopfhörer gekauft, und die rechte Seite funktioniert überhaupt nicht. Ich möchte sie reklamieren. // İyi günler. Beş gün önce buradan bu kulaklıkları aldım, sağ tarafı hiç çalışmıyor. İade etmek istiyorum.'],
      ['Prodavačica', 'Imate li fiskalni račun?', 'Do you have the receipt? // Haben Sie den Kassenbon? // Fişiniz var mı?'],
      ['Tom', 'Imam, evo ga. I kutija je sačuvana.', 'I do, here it is. And I kept the box too. // Ja, hier ist er. Und die Schachtel ist auch aufbewahrt. // Var, işte. Kutusunu da sakladım.'],
      ['Prodavačica', 'U redu. Da li želite da vam ih zamijenimo ili da vam vratimo novac?', 'All right. Would you like us to exchange them or to refund your money? // In Ordnung. Möchten Sie, dass wir sie umtauschen, oder möchten Sie Ihr Geld zurück? // Tamam. Değiştirmemizi mi yoksa paranızı iade etmemizi mi istersiniz?'],
      ['Tom', 'Radije bih zamjenu, ako imate isti model.', 'I’d prefer an exchange, if you have the same model. // Ich hätte lieber einen Umtausch, wenn Sie dasselbe Modell haben. // Aynı modeliniz varsa değişim tercih ederim.'],
      ['Prodavačica', 'Nažalost, taj model je trenutno rasprodan. Mogu vam ponuditi sličan, malo skuplji, bez doplate.', 'Unfortunately, that model is currently sold out. I can offer you a similar one, slightly more expensive, at no extra charge. // Leider ist dieses Modell gerade ausverkauft. Ich kann Ihnen ein ähnliches anbieten, etwas teurer, ohne Aufpreis. // Maalesef o model şu an tükendi. Benzer, biraz daha pahalı bir model sunabilirim, ek ücret olmadan.'],
      ['Tom', 'To je super, hvala vam! Mogu li ih odmah probati?', 'That’s great, thank you! Can I try them right away? // Das ist super, danke! Kann ich sie gleich ausprobieren? // Harika, teşekkürler! Hemen deneyebilir miyim?'],
      ['Prodavačica', 'Naravno, izvolite.', 'Of course, go ahead. // Natürlich, bitte. // Tabii, buyurun.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What is wrong with the headphones? // Was ist mit den Kopfhörern los? // Kulaklıkların sorunu ne?', ['The right side doesn’t work. // Die rechte Seite funktioniert nicht. // Sağ tarafı çalışmıyor.', 'They are too big. // Sie sind zu groß. // Çok büyük.', 'They are the wrong colour. // Sie haben die falsche Farbe. // Rengi yanlış.'], 0),
      C('dialogue_comprehension', 'What does Tom get in the end? // Was bekommt Tom am Ende? // Tom sonunda ne alıyor?', ['a similar, more expensive model at no extra charge // ein ähnliches, teureres Modell ohne Aufpreis // ek ücretsiz benzer, daha pahalı bir model', 'his money back // sein Geld zurück // parasını', 'the same model // dasselbe Modell // aynı modeli'], 0),
      C('true_false', 'Tom has lost the receipt. // Tom hat den Kassenbon verloren. // Tom fişi kaybetmiş.', TF, 1),
      R('roleplay', 'Your new kettle leaks. Go back to the shop and make a complaint. // Dein neuer Wasserkocher ist undicht. Reklamiere ihn im Geschäft. // Yeni su ısıtıcınız su sızdırıyor. Mağazaya gidip şikâyet edin.', [
        ['Prodavač', 'Dobar dan, kako vam mogu pomoći?', 'Good afternoon, how can I help you? // Guten Tag, wie kann ich Ihnen helfen? // İyi günler, size nasıl yardımcı olabilirim?'],
        ['Ti', '…', true],
        ['Prodavač', 'Kada ste ga kupili? Imate li račun?', 'When did you buy it? Do you have the receipt? // Wann haben Sie ihn gekauft? Haben Sie den Bon? // Ne zaman aldınız? Fişiniz var mı?'],
        ['Ti', '…', true],
        ['Prodavač', 'Želite li zamjenu ili povrat novca?', 'Would you like an exchange or a refund? // Möchten Sie einen Umtausch oder eine Rückerstattung? // Değişim mi yoksa para iadesi mi istersiniz?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  4: {
    i: 'Reported speech: She said that … Rekla je da … // Indirekte Rede: Sie sagte, dass … // Dolaylı anlatım: … dedi',
    r: 'objasniti',
    v: [
      vb('obećati', 'obećam,obećaju,obećao', 'to promise // versprechen // söz vermek'),
      vb('pitati da li', 'pitam da li,pitaju da li,pitao da li', 'to ask whether // fragen, ob // … -ıp -madığını sormak'),
    ],
    s: [
      s('Prodavačica je rekla da je model rasprodan.', 'The shop assistant said that the model was sold out. // Die Verkäuferin sagte, dass das Modell ausverkauft sei. // Satıcı modelin tükendiğini söyledi.', 'rekla da'),
      s('Kurir je obećao da će doći do podne.', 'The courier promised that he would come by noon. // Der Kurier versprach, bis Mittag zu kommen. // Kurye öğlene kadar geleceğine söz verdi.', 'obećao da'),
      s('Pitala sam ih da li mogu vratiti robu.', 'I asked them whether I could return the goods. // Ich habe sie gefragt, ob ich die Ware zurückgeben kann. // Ürünü iade edip edemeyeceğimi sordum.', 'da li', { alt: ['Pitao sam ih da li mogu vratiti robu.', 'Pitala sam ih mogu li vratiti robu.'] }),
      s('Službenik mi je rekao da dođem sutra.', 'The clerk told me to come tomorrow. // Der Beamte sagte mir, ich solle morgen kommen. // Memur bana yarın gelmemi söyledi.', 'da dođem'),
    ],
    g: gn('bs-g-indirect-speech-intro', 'Reported statements: da + the same tense as in direct speech (no backshift): „Umoran sam.“ → Rekao je da je umoran. Reported yes/no questions: da li … or verb + li: „Imate li račun?“ → Pitala je da li imam račun / imam li račun. Reported wh-questions keep the question word: „Gdje živiš?“ → Pitao je gdje živim. Reported commands: da + present: „Dođi!“ → Rekla mi je da dođem. Pronouns and persons change as logic requires. // Aussagen: da + gleiche Zeit (keine Zeitverschiebung). Ja/Nein-Fragen: da li / Verb + li. W-Fragen behalten das Fragewort. Aufforderungen: da + Präsens. // Bildirme: da + aynı zaman (kayma yok). Evet/hayır soruları: da li / fiil + li. Soru kelimeli sorular kelimeyi korur. Emirler: da + şimdiki zaman.',
      [['„Kad stiže paket?“ → Pitao je kad stiže paket.', '“When is the parcel arriving?” → He asked when the parcel was arriving. // „Wann kommt das Paket?“ → Er fragte, wann das Paket ankommt. // “Paket ne zaman geliyor?” → Paketin ne zaman geleceğini sordu.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Report: Selma: „Kupila sam novi mobitel.“ → Selma je rekla da … // Indirekt: // Dolaylı aktarın:', 'Selma je rekla da je kupila novi mobitel.|da je kupila novi mobitel'),
      I('sentence_transformation', 'Report the question: Kurir: „Jeste li vi gospođa Hodžić?“ → Kurir je pitao … // Frage berichten: // Soruyu aktarın:', 'Kurir je pitao da li sam ja gospođa Hodžić.|Kurir je pitao jesam li ja gospođa Hodžić.|Kurir je pitao da li je ona gospođa Hodžić.|Kurir je pitao je li ona gospođa Hodžić.'),
      I('sentence_transformation', 'Report the command: Šef: „Pošaljite račun danas!“ → Šef mi je rekao da … // Aufforderung berichten: // Emri aktarın:', 'Šef mi je rekao da pošaljem račun danas.|Šef mi je rekao da danas pošaljem račun.|da pošaljem račun danas'),
      C('correct_sentence_selection', WHICH, ['Pitala me gdje radim.', 'Pitala me da li gdje radim.', 'Pitala me gdje da radim li.'], 0),
    ],
  },
  5: {
    i: 'Read the terms and conditions of an online shop (fictional, simplified). // Lies die AGB eines Onlineshops (fiktiv, vereinfacht). // Bir internet mağazasının satış koşullarını okuyun (kurgusal, sadeleştirilmiş).',
    r: 'trosak rok',
    v: [
      n('uslovi kupovine', 'm', null, 'terms and conditions of sale // die Allgemeinen Geschäftsbedingungen // satış koşulları'),
      n('povrat', 'm', 'povrati', 'return|refund // die Rückgabe|die Rückerstattung // iade'),
      n('prijem', 'm', 'prijemi', 'receipt (receiving) // der Erhalt // teslim alma'),
      v('snositi', 'verb', 'to bear (costs) // tragen (Kosten) // karşılamak'),
      v('najkasnije', 'adverb', 'at the latest // spätestens // en geç'),
    ],
    rd: rd('Terms of purchase – Web shop “Čaršija online” // AGB – Webshop „Čaršija online“ // Satış koşulları – “Čaršija online” mağazası', 'professional',
      'USLOVI KUPOVINE (skraćena verzija)\n\n1. Narudžba je potvrđena kada kupac dobije mejl s brojem narudžbe.\n\n2. Plaćanje je moguće karticom ili pouzećem. Kod plaćanja pouzećem novac se predaje kuriru.\n\n3. Dostava traje od dva do pet radnih dana. Za narudžbe iznad 100 KM dostava je besplatna.\n\n4. Kupac ima pravo vratiti robu u roku od 14 dana od prijema, bez navođenja razloga. Roba mora biti nekorištena i u originalnom pakovanju. Troškove povrata snosi kupac.\n\n5. Ako je roba oštećena pri dostavi, kupac to mora prijaviti u roku od 48 sati, uz fotografiju. U tom slučaju troškove snosi prodavač.\n\n6. Novac se vraća na račun kupca najkasnije 14 dana nakon što prodavač primi vraćenu robu.\n\n(Prodavnica i uslovi su izmišljeni, kao primjer. Stvarna prava potrošača zavise od zakona i od konkretnog prodavača.)',
      'TERMS OF PURCHASE (short version)\n\n1. An order is confirmed when the customer receives an email with the order number.\n\n2. Payment is possible by card or cash on delivery. With cash on delivery the money is handed to the courier.\n\n3. Delivery takes two to five working days. For orders above 100 KM delivery is free.\n\n4. The customer has the right to return goods within 14 days of receipt, without giving a reason. The goods must be unused and in the original packaging. The costs of return are borne by the customer.\n\n5. If the goods are damaged during delivery, the customer must report this within 48 hours, with a photo. In that case the seller bears the costs.\n\n6. The money is returned to the customer’s account no later than 14 days after the seller receives the returned goods.\n\n(The shop and the terms are invented, as an example. Actual consumer rights depend on the law and on the specific seller.) // AGB (Kurzfassung)\n\n1. Eine Bestellung ist bestätigt, wenn der Kunde eine E-Mail mit der Bestellnummer erhält.\n\n2. Zahlung ist per Karte oder per Nachnahme möglich. Bei Nachnahme wird das Geld dem Kurier übergeben.\n\n3. Die Lieferung dauert zwei bis fünf Werktage. Bei Bestellungen über 100 KM ist die Lieferung kostenlos.\n\n4. Der Kunde hat das Recht, die Ware innerhalb von 14 Tagen nach Erhalt ohne Angabe von Gründen zurückzugeben. Die Ware muss unbenutzt und in der Originalverpackung sein. Die Rücksendekosten trägt der Kunde.\n\n5. Wird die Ware bei der Lieferung beschädigt, muss der Kunde dies innerhalb von 48 Stunden mit Foto melden. In diesem Fall trägt der Verkäufer die Kosten.\n\n6. Das Geld wird spätestens 14 Tage nach Eingang der zurückgesandten Ware beim Verkäufer auf das Konto des Kunden überwiesen.\n\n(Shop und Bedingungen sind als Beispiel erfunden. Die tatsächlichen Verbraucherrechte hängen vom Gesetz und vom jeweiligen Verkäufer ab.) // SATIŞ KOŞULLARI (kısa sürüm)\n\n1. Müşteri sipariş numarasını içeren bir e-posta aldığında sipariş onaylanmış olur.\n\n2. Ödeme kartla ya da kapıda yapılabilir. Kapıda ödemede para kuryeye verilir.\n\n3. Teslimat iki ila beş iş günü sürer. 100 KM üzerindeki siparişlerde teslimat ücretsizdir.\n\n4. Müşteri, ürünü teslim aldıktan sonra 14 gün içinde gerekçe göstermeden iade etme hakkına sahiptir. Ürün kullanılmamış ve orijinal ambalajında olmalıdır. İade masrafları müşteriye aittir.\n\n5. Ürün teslimat sırasında hasar görürse müşteri bunu 48 saat içinde fotoğrafla bildirmelidir. Bu durumda masrafları satıcı karşılar.\n\n6. Para, satıcı iade edilen ürünü aldıktan en geç 14 gün sonra müşterinin hesabına iade edilir.\n\n(Mağaza ve koşullar örnek olarak uydurulmuştur. Gerçek tüketici hakları yasaya ve satıcıya göre değişir.)',
      [
        q('specific_information', 'When is an order confirmed? // Wann ist eine Bestellung bestätigt? // Sipariş ne zaman onaylanmış olur?', ['when the customer gets an email with the order number // wenn der Kunde eine Mail mit der Nummer bekommt // müşteri sipariş numaralı e-postayı alınca', 'when the courier arrives // wenn der Kurier kommt // kurye gelince', 'after payment by card // nach Kartenzahlung // kartla ödemeden sonra'], 0),
        q('mc_comprehension', 'Who pays for a normal return? // Wer zahlt eine normale Rücksendung? // Normal bir iadenin masrafını kim öder?', ['the customer // der Kunde // müşteri', 'the seller // der Verkäufer // satıcı', 'the courier // der Kurier // kurye'], 0),
        q('true_false', 'Damaged goods must be reported within 48 hours. // Beschädigte Ware muss innerhalb von 48 Stunden gemeldet werden. // Hasarlı ürün 48 saat içinde bildirilmelidir.', TF, 0),
        q('contextual_vocabulary', '“snositi troškove” means … // „snositi troškove“ bedeutet … // “snositi troškove” … demek.', ['to bear the costs // die Kosten tragen // masrafları karşılamak', 'to save money // Geld sparen // para biriktirmek', 'to send goods // Ware schicken // ürün göndermek'], 0),
      ],
      [['prijem', 'receipt (receiving) // der Erhalt // teslim alma'], ['bez navođenja razloga', 'without giving a reason // ohne Angabe von Gründen // gerekçe göstermeden'], ['nekorišten', 'unused // unbenutzt // kullanılmamış'], ['snositi', 'to bear (costs) // tragen (Kosten) // karşılamak'], ['najkasnije', 'at the latest // spätestens // en geç']]),
    x: [
      C('scenario_decision', 'You ordered a jacket for 80 KM. It doesn’t fit and you have worn it once outside. Can you return it according to these terms? // Du hast eine Jacke für 80 KM bestellt. Sie passt nicht, und du hast sie einmal draußen getragen. // 80 KM’ye bir mont sipariş ettiniz. Olmadı ve bir kez dışarıda giydiniz.', ['Probably not – the goods must be unused. // Wahrscheinlich nicht – die Ware muss unbenutzt sein. // Muhtemelen hayır – ürün kullanılmamış olmalı.', 'Yes, and delivery is free. // Ja, und die Lieferung ist kostenlos. // Evet, teslimat da ücretsiz.', 'Yes, the seller pays the return. // Ja, der Verkäufer zahlt. // Evet, iadeyi satıcı öder.'], 0),
    ],
  },
  6: {
    i: 'Listen to a call to customer support. // Hör einen Anruf beim Kundendienst. // Müşteri hizmetlerine yapılan bir aramayı dinleyin.',
    v: [
      n('korisnička podrška', 'f', null, 'customer support // der Kundendienst // müşteri hizmetleri'),
      v('ostanite na vezi', 'phrase', 'stay on the line|hold on // bleiben Sie dran // hatta kalın'),
      n('operater', 'm', 'operateri', 'operator|agent // der Mitarbeiter (Hotline) // operatör', { n: 'Female: operaterka. // Weiblich: operaterka. // Kadın: operaterka.' }),
    ],
    s: [
      s('Molimo vas da ostanete na vezi, vaš poziv nam je važan.', 'Please stay on the line, your call is important to us. // Bitte bleiben Sie dran, Ihr Anruf ist uns wichtig. // Lütfen hatta kalın, aramanız bizim için önemli.', 'ostanete na vezi'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What is the customer’s problem? // Was ist das Problem der Kundin? // Müşterinin sorunu ne?', ['She received the wrong size. // Sie hat die falsche Größe bekommen. // Yanlış beden gelmiş.', 'The parcel never arrived. // Das Paket kam nie an. // Paket hiç gelmemiş.', 'She was charged twice. // Ihr wurde zweimal abgebucht. // İki kez ücret alınmış.'], 0, { i: LISTEN, a: '– Korisnička podrška, Amela, izvolite. – Dobar dan, zovem se Lejla Begić. Naručila sam haljinu broj 38, a stigla mi je 42. – Žao mi je zbog toga. Možete li mi reći broj narudžbe? – 5-7-3-1-2. – Hvala. Vidim da je greška bila kod nas. Kurir će sutra donijeti ispravnu veličinu i odmah uzeti pogrešnu. Troškove snosimo mi. – Super, hvala vam. – Nema na čemu, ugodan dan!' }),
      C('listen_select', 'Who pays for the exchange? // Wer zahlt den Umtausch? // Değişimin masrafını kim ödüyor?', ['the shop // der Shop // mağaza', 'Lejla // Lejla // Lejla', 'the courier // der Kurier // kurye'], 0, { i: LISTEN, a: 'Vidim da je greška bila kod nas. Kurir će sutra donijeti ispravnu veličinu i odmah uzeti pogrešnu. Troškove snosimo mi.' }),
      I('listen_type', 'Write the order number you hear (digits). // Schreib die Bestellnummer. // Duyduğunuz sipariş numarasını yazın.', '57312|5-7-3-1-2|5 7 3 1 2', { i: LISTEN, a: 'Broj narudžbe je pet, sedam, tri, jedan, dva.' }),
      I('sentence_transformation', 'Report what the agent said: „Kurir će sutra donijeti ispravnu veličinu.“ → Operaterka je rekla da … // Indirekt berichten: // Dolaylı aktarın:', 'Operaterka je rekla da će kurir sutra donijeti ispravnu veličinu.|da će kurir sutra donijeti ispravnu veličinu'),
    ],
  },
  7: {
    i: 'Write a complaint email. // Schreib eine Beschwerde-E-Mail. // Şikâyet e-postası yazın.',
    v: [
      n('žalba', 'f', 'žalbe', 'complaint // die Beschwerde // şikâyet'),
      v('nezadovoljan', 'adjective', 'dissatisfied // unzufrieden // memnun olmayan', { f: { f: 'nezadovoljna', n: 'nezadovoljno' } }),
      vb('očekivati', 'očekujem,očekuju,očekivao', 'to expect // erwarten // beklemek'),
    ],
    s: [
      s('Nažalost, moram izraziti nezadovoljstvo vašom uslugom.', 'Unfortunately I must express my dissatisfaction with your service. // Leider muss ich meine Unzufriedenheit mit Ihrem Service ausdrücken. // Maalesef hizmetinizden memnuniyetsizliğimi belirtmek zorundayım.', 'nezadovoljstvo', { reg: 'formal' }),
      s('Očekujem da mi vratite novac u roku od sedam dana.', 'I expect you to refund my money within seven days. // Ich erwarte, dass Sie mir das Geld innerhalb von sieben Tagen zurückzahlen. // Paramı yedi gün içinde iade etmenizi bekliyorum.', 'Očekujem', { reg: 'formal' }),
    ],
    xa: 't1',
    x: [
      W('formal_email', 'You ordered a coffee machine online (order no. 4471). It arrived 10 days late and damaged. Customer support promised to call you back but never did. Write a complaint (100–130 words): describe what happened, report what they told you (reported speech) and say what you expect. // Du hast eine Kaffeemaschine bestellt (Nr. 4471). Sie kam 10 Tage zu spät und beschädigt an. Der Kundendienst versprach einen Rückruf, der nie kam. Schreib eine Beschwerde (100–130 Wörter). // İnternetten bir kahve makinesi sipariş ettiniz (no. 4471). 10 gün geç ve hasarlı geldi. Müşteri hizmetleri sizi geri arayacağını söyledi ama aramadı. Şikâyet yazın (100–130 kelime).', 100, 130,
        'Poštovani,\nobraćam Vam se u vezi s narudžbom broj 4471. Aparat za kahvu naručila sam 3. maja, a stigao je tek deset dana kasnije nego što je bilo obećano. Osim toga, kutija je bila oštećena, a aparat ne radi.\nOdmah sam nazvala korisničku podršku. Operater mi je rekao da će me nazvati u roku od dva dana i da će kurir doći po aparat. Nažalost, niko me nije nazvao.\nVrlo sam nezadovoljna Vašom uslugom. Očekujem da mi u roku od sedam dana vratite novac ili pošaljete novi, ispravan aparat. U prilogu šaljem fotografije oštećenja.\nS poštovanjem,\nAmra Hodžić',
        ck('greet', 'vi', 'I described the problem with dates/numbers from the task. // Problem mit Angaben aus der Aufgabe beschrieben. // Sorunu görevdeki bilgilerle anlattım.', 'I used reported speech (rekao je da …). // Indirekte Rede verwendet. // Dolaylı anlatım kullandım.', 'I said clearly what I expect. // Klar gesagt, was ich erwarte. // Ne beklediğimi açıkça söyledim.'), { rubric: ['task', 'formality', 'grammar', 'coherence'] }),
    ],
  },
  8: {
    i: 'Negotiating: asking for a discount, making an offer, agreeing on a price. // Verhandeln: um Rabatt bitten, ein Angebot machen. // Pazarlık: indirim istemek, teklif yapmak.',
    r: 'dogovoreno',
    v: [
      vb('cjenkati se', 'cjenkam se,cjenkaju se,cjenkao se', 'to haggle|to bargain // feilschen // pazarlık etmek'),
      v('zadnja cijena', 'phrase', 'final price|best price // letzter Preis // son fiyat'),
      v('može li malo jeftinije', 'phrase', 'can it be a bit cheaper // geht es etwas billiger // biraz daha ucuz olur mu'),
    ],
    s: [
      s('Može li malo jeftinije ako uzmem dva?', 'Can it be a bit cheaper if I take two? // Geht es etwas billiger, wenn ich zwei nehme? // İki tane alırsam biraz daha ucuz olur mu?', 'Može li malo jeftinije'),
      s('Koja vam je zadnja cijena?', 'What’s your final price? // Was ist Ihr letzter Preis? // Son fiyatınız ne?', 'zadnja cijena'),
    ],
    xa: 'r0 r1',
    x: [
      R('roleplay', 'At a market stall you want to buy a copper džezva (coffee pot). Negotiate the price. // Am Marktstand willst du eine kupferne Džezva kaufen. Verhandle. // Pazarda bakır bir cezve almak istiyorsunuz. Pazarlık edin.', [
        ['Prodavač', 'Ručni rad, čisti bakar. Trideset maraka.', 'Handmade, pure copper. Thirty marks. // Handarbeit, reines Kupfer. Dreißig Mark. // El yapımı, saf bakır. Otuz mark.'],
        ['Ti', '…', { o: ['Lijepa je, ali malo mi je skupo. Može li za dvadeset?', 'Daj mi za pet.', 'Trideset? Super, evo pedeset.'], c: 0 }],
        ['Prodavač', 'Za dvadeset ne mogu, ali za vas – dvadeset pet.', 'I can’t for twenty, but for you – twenty-five. // Für zwanzig geht nicht, aber für Sie – fünfundzwanzig. // Yirmiye olmaz ama size yirmi beş.'],
        ['Ti', '…', { o: ['Ako uzmem i dva fildžana, može li ukupno trideset?', 'Neću.', 'Dvadeset pet je previše jeftino.'], c: 0 }],
        ['Prodavač', 'Ajde, dogovoreno!', 'Come on, deal! // Na gut, abgemacht! // Hadi, anlaştık!'],
      ]),
      P('spoken_dialogue', { q: 'Ask a seller for a discount on a used bicycle (price 200 KM) politely and give a reason. // Bitte einen Verkäufer höflich um Rabatt für ein gebrauchtes Fahrrad (200 KM) und begründe. // Kullanılmış bir bisiklet (200 KM) için satıcıdan kibarca indirim isteyin ve gerekçe gösterin.', m: 'Bicikl mi se jako sviđa, ali vidim da je kočnica malo istrošena i guma je stara. Da li biste mogli spustiti cijenu na sto šezdeset? Mogu platiti odmah, u gotovini.' }),
    ],
  },
  9: {
    i: 'Bargaining at Baščaršija and in markets. // Feilschen auf der Baščaršija und auf Märkten. // Başçarşı’da ve pazarlarda pazarlık.',
    v: [
      n('zanatlija', 'm', 'zanatlije', 'craftsman|artisan // der Handwerker // zanaatkâr'),
      n('kazandžija', 'm', 'kazandžije', 'coppersmith // der Kupferschmied // kazancı|bakırcı'),
      v('ručni rad', 'phrase', 'handmade|handicraft // Handarbeit // el işi'),
    ],
    c: 'At Baščaršija in Sarajevo many small shops sell handmade goods: copper džezve and fildžani, carpets, jewellery. Coppersmiths (kazandžije) traditionally work in Kazandžiluk street. Bargaining is possible at markets and with some craftsmen, especially for souvenirs or if you buy several items, but it is not expected everywhere – in shops with fixed prices and in supermarkets there is no haggling. Be friendly, show real interest, and don’t start negotiating if you don’t intend to buy. // Auf der Baščaršija in Sarajevo verkaufen viele kleine Läden Handarbeit: kupferne Džezven und Fildžane, Teppiche, Schmuck. Kupferschmiede arbeiten traditionell in der Kazandžiluk-Gasse. Feilschen ist auf Märkten und bei manchen Handwerkern möglich, vor allem bei Souvenirs oder mehreren Stücken, aber nicht überall üblich – in Läden mit festen Preisen und Supermärkten nicht. Sei freundlich und verhandle nur, wenn du wirklich kaufen willst. // Saraybosna’daki Başçarşı’da birçok küçük dükkân el işi ürünler satar: bakır cezveler ve fincanlar, halılar, takılar. Bakırcılar geleneksel olarak Kazandžiluk sokağında çalışır. Pazarlık pazarlarda ve bazı zanaatkârlarla, özellikle hediyelik eşyalarda ya da birkaç parça alınca mümkündür ama her yerde beklenmez – sabit fiyatlı dükkânlarda ve süpermarketlerde pazarlık yapılmaz. Güler yüzlü olun ve almayı düşünmüyorsanız pazarlığa başlamayın.',
    s: [
      s('U Kazandžiluku još uvijek rade kazandžije.', 'Coppersmiths still work in Kazandžiluk. // In Kazandžiluk arbeiten immer noch Kupferschmiede. // Kazandžiluk’ta hâlâ bakırcılar çalışıyor.', 'kazandžije'),
    ],
    xa: 't0',
    x: [
      C('scenario_decision', 'In a supermarket you want a cheaper price for olive oil. What do you do? // Im Supermarkt willst du einen günstigeren Preis für Olivenöl. // Süpermarkette zeytinyağı için daha ucuz fiyat istiyorsunuz.', ['Nothing – prices in supermarkets are fixed. // Nichts – im Supermarkt gelten feste Preise. // Hiçbir şey – süpermarkette fiyatlar sabit.', 'Bargain with the cashier. // Mit der Kassiererin feilschen. // Kasiyerle pazarlık etmek.', 'Offer half the price. // Den halben Preis anbieten. // Yarı fiyat teklif etmek.'], 0),
      C('short_reading', 'When is bargaining most usual? // Wann ist Feilschen am üblichsten? // Pazarlık en çok ne zaman olağandır?', ['at markets and for souvenirs // auf Märkten und bei Souvenirs // pazarlarda ve hediyelik eşyalarda', 'in pharmacies // in Apotheken // eczanelerde', 'in banks // in Banken // bankalarda'], 0, { p: 'Na pijaci i kod zanatlija na Baščaršiji cjenkanje je često dio kupovine, pogotovo kad turisti kupuju suvenire. U apotekama, bankama i supermarketima cijene su fiksne.' }),
      W('open_question', 'Is bargaining normal in your country? Where and how? (40–60 words) // Ist Feilschen in deinem Land normal? Wo und wie? // Ülkenizde pazarlık normal mi? Nerede ve nasıl?', 40, 60,
        'U Turskoj se ljudi cjenkaju na pazarima i u Kapalı Çarşıju, posebno za ćilime i nakit. Prodavci često ponude čaj dok razgovarate o cijeni. U trgovačkim centrima i supermarketima se ne cjenka. Iako volim cjenkanje, ne radim to kad je roba već jeftina.', ck('task', 'len'), { rubric: ['task', 'vocabulary'] }),
    ],
  },
  10: {
    i: 'Review: online shopping, complaints, passive participles, reported speech, bargaining. // Wiederholung: Online-Shopping, Reklamationen, Passivpartizipien, indirekte Rede, Feilschen. // Tekrar: internet alışverişi, şikâyetler, edilgen ortaçlar, dolaylı anlatım, pazarlık.',
    r: '*', xm: 6,
    s: [
      s('Prodavač je rekao da je paket već poslan.', 'The seller said the parcel had already been sent. // Der Verkäufer sagte, das Paket sei schon verschickt worden. // Satıcı paketin çoktan gönderildiğini söyledi.', 'poslan'),
    ],
    xa: 'o0 d0',
    x: [
      C('tense_selection', 'Sve karte su ___. // … // …', ['rasprodane', 'rasprodan', 'rasprodano'], 0, { i: FORM }),
      I('sentence_transformation', 'Report: Kurir: „Doći ću sutra u devet.“ → Kurir je rekao da … // Indirekt: // Dolaylı:', 'Kurir je rekao da će doći sutra u devet.|da će doći sutra u devet|Kurir je rekao da će sutra doći u devet.'),
      C('appropriate_response', RESP('Želite li zamjenu ili povrat novca?'), ['Radije bih povrat novca, molim.', 'Hvala, dobro sam.', 'Zamjena je oštećen.'], 0),
      C('listen_select', 'Why is Emir calling? // Warum ruft Emir an? // Emir neden arıyor?', ['His parcel hasn’t arrived. // Sein Paket ist nicht angekommen. // Paketi gelmedi.', 'He wants to order something. // Er will etwas bestellen. // Bir şey sipariş etmek istiyor.', 'He wants a job. // Er will einen Job. // İş istiyor.'], 0, { i: LISTEN, a: 'Dobar dan, Emir Hadžić ovdje. Prošle srijede sam naručio knjigu, a pošiljka još nije stigla. Na stranici piše da je poslana, ali broj za praćenje ne radi. Možete li provjeriti?' }),
      R('interactive_conversation', 'Call customer support: your online order has not arrived after two weeks. // Ruf den Kundendienst an: Deine Bestellung ist nach zwei Wochen nicht da. // Müşteri hizmetlerini arayın: siparişiniz iki hafta sonra hâlâ gelmedi.', [
        ['Operaterka', 'Korisnička podrška, izvolite.', 'Customer support, how can I help? // Kundendienst, bitte. // Müşteri hizmetleri, buyurun.'],
        ['Ti', '…', true],
        ['Operaterka', 'Možete li mi reći broj narudžbe i kada ste naručili?', 'Can you tell me the order number and when you ordered? // Können Sie mir die Bestellnummer sagen und wann Sie bestellt haben? // Sipariş numaranızı ve ne zaman sipariş verdiğinizi söyleyebilir misiniz?'],
        ['Ti', '…', true],
        ['Operaterka', 'Vidim da je paket vraćen jer kurir nije našao adresu. Šta želite da uradimo?', 'I see the parcel was returned because the courier didn’t find the address. What would you like us to do? // Ich sehe, das Paket wurde zurückgeschickt, weil der Kurier die Adresse nicht gefunden hat. Was sollen wir tun? // Kurye adresi bulamadığı için paketin iade edildiğini görüyorum. Ne yapmamızı istersiniz?'],
        ['Ti', '…', true],
      ]),
    ],
  },
};
