const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Talking about the structure of texts: paragraph, key message, conclusion. // Metinlerin yapısı hakkında konuşmak: paragraf, ana fikir, sonuç. // Govor o strukturi tekstova: pasus, glavna poruka, zaključak.",
    v: [
      n('Absatz', 'm', 'die Absätze', "paragraph // paragraf // pasus|odlomak", { id: 'absatz-text' }),
      n('Gliederung', 'f', 'die Gliederungen', "structure, outline // ana hatlar, plan // struktura|plan"),
      n('Einleitung', 'f', 'die Einleitungen', "introduction // giriş // uvod"),
      n('Hauptteil', 'm', 'die Hauptteile', "main part, body // gelişme bölümü // glavni dio"),
      n('Schluss', 'm', 'die Schlüsse', "ending, conclusion // sonuç bölümü // završetak", { id: 'schluss-text' }),
      n('Überschrift', 'f', 'die Überschriften', "heading, title // başlık // naslov"),
      n('Fußnote', 'f', 'die Fußnoten', "footnote // dipnot // fusnota"),
      n('Fachbegriff', 'm', 'die Fachbegriffe', "technical term // terim // stručni termin"),
      vb('gliedern', 'gliedert|gliederte|hat gegliedert', "to structure, to divide // bölümlere ayırmak // strukturirati|raščlaniti"),
      n('Textsorte', 'f', 'die Textsorten', "text type, genre // metin türü // vrsta teksta"),
    ],
    r: 'kernaussage fazit zusammenfassung',
    s: [
      s('Die Kernaussage des Artikels steht meist schon im ersten Absatz.', "The key message of the article is usually already in the first paragraph. // Makalenin ana fikri genellikle daha ilk paragrafta yer alır. // Glavna poruka članka obično stoji već u prvom pasusu.", 'Absatz'),
      s('Die Arbeit ist in Einleitung, Hauptteil und Schluss gegliedert.', "The paper is divided into introduction, main part and conclusion. // Çalışma giriş, gelişme ve sonuç olarak bölümlenmiş. // Rad je podijeljen na uvod, glavni dio i zaključak.", 'gegliedert'),
    ],
    x: [
      O('sentence_ordering', 'Ordnen Sie die Teile eines Fachartikels.', 'Überschrift || Einleitung mit Fragestellung || Hauptteil mit Ergebnissen || Schluss mit Fazit || Literaturverzeichnis', { unit: 'sentence' }),
      M('definition_matching', [['die Fußnote', 'Anmerkung unten auf der Seite'], ['der Fachbegriff', 'ein Wort aus einem Fachgebiet'], ['die Kernaussage', 'die wichtigste Botschaft eines Textes'], ['die Textsorte', 'z. B. Bericht, Kommentar, Vertrag']]),
      C('vocabulary_in_context', 'Bevor ich einen langen Text schreibe, mache ich mir eine ___.', ['Gliederung', 'Fußnote', 'Überschrift'], 0),
    ],
  },
  2: {
    i: "Skimming and scanning: applying reading strategies to a long article. // Göz gezdirme ve hedefli arama: uzun bir makalede okuma stratejileri. // Letimično čitanje i ciljana pretraga: strategije čitanja dugog članka.",
    v: [vb('überfliegen', 'überfliegt|überflog|hat überflogen', "to skim (a text) // göz gezdirmek // preletjeti (tekst)"), w('gezielt', 'adjective', "targeted // hedefli // ciljan"), n('Lesestrategie', 'f', 'die Lesestrategien', "reading strategy // okuma stratejisi // strategija čitanja")],
    r: 'absatz-text ueberschrift kernaussage',
    rd: rd('Lesen wie die Profis: drei Strategien', 'professional', `
Wer im Beruf oder im Studium viel lesen muss, kann nicht jeden Text Wort für Wort durcharbeiten. Geübte Leserinnen und Leser wechseln deshalb je nach Ziel zwischen verschiedenen Lesestrategien.

Beim orientierenden Lesen, auch Überfliegen genannt, verschafft man sich in kurzer Zeit einen Überblick. Man liest Überschrift, Einleitung, Zwischenüberschriften und den ersten Satz jedes Absatzes, betrachtet Grafiken und springt zum Fazit. Danach weiß man, worum es geht und ob sich genaueres Lesen lohnt.

Beim selektiven Lesen sucht man gezielt nach bestimmten Informationen – etwa einer Zahl, einem Namen oder einer Frist. Die Augen gleiten über den Text, bis sie auf ein Schlüsselwort stoßen; erst dort liest man genau.

Das intensive Lesen schließlich ist nötig, wenn man einen Text vollständig verstehen, zusammenfassen oder kritisch beurteilen will. Hier hilft es, Fragen an den Text zu stellen, Fachbegriffe nachzuschlagen und die Kernaussage jedes Absatzes am Rand zu notieren.

Ein häufiger Fehler besteht darin, alle Texte gleich zu lesen. Wer bei einer Bedienungsanleitung jedes Wort liest, verschwendet Zeit; wer einen Vertrag nur überfliegt, riskiert böse Überraschungen. Entscheidend ist also, vor dem Lesen zu klären: Was will ich eigentlich wissen?`,
      [['sich einen Überblick verschaffen', "to get an overview // genel bir bakış elde etmek // steći pregled"], ['selektiv', "selective // seçici // selektivan"], ['gleiten', "to glide // kaymak, süzülmek // kliziti"], ['nachschlagen', "to look up // (sözlükten) bakmak // potražiti (u rječniku)"], ['beurteilen', "to judge, to assess // değerlendirmek // procijeniti"]],
      [
        q('main_idea', 'Was ist die zentrale Empfehlung des Textes?', ['Je nach Leseziel sollte man eine passende Strategie wählen.', 'Man sollte jeden Text Wort für Wort lesen.', 'Man sollte nur Überschriften lesen.'], 0),
        q('specific_information', 'Was liest man beim Überfliegen?', ['Überschriften, Einleitung, erste Sätze der Absätze und das Fazit', 'nur die Fußnoten', 'jeden zweiten Satz'], 0),
        q('mc_comprehension', 'Wann ist intensives Lesen nötig?', ['wenn man einen Text vollständig verstehen oder beurteilen will', 'wenn man eine Telefonnummer sucht', 'wenn man wenig Zeit hat'], 0),
        TF('Laut Text sollte man einen Vertrag am besten nur überfliegen.', false),
        q('contextual_vocabulary', '„böse Überraschungen riskieren“ bedeutet:', ['später unangenehme Folgen erleben können', 'sich über ein Geschenk freuen', 'gezielt etwas suchen'], 0),
      ]),
    x: [
      M('word_matching', [['Bedienungsanleitung: Wie schalte ich den Timer ein?', 'selektives Lesen'], ['Zeitungsartikel: Lohnt es sich, ihn zu lesen?', 'orientierendes Lesen'], ['Mietvertrag vor der Unterschrift', 'intensives Lesen']]),
    ],
  },
  3: {
    i: "Resolving participial attributes into relative clauses. // Ortaç sıfatlarını ilgi cümlelerine çözmek. // Razlaganje participskih atributa u odnosne rečenice.",
    g: ['de-g-extended-participial-attributes', "To understand 'die seit Jahren steigenden Mieten': find article and noun, then build a relative clause: die Mieten, die seit Jahren steigen. // Önce artikel ve ismi bulun, sonra ilgi cümlesi kurun. // Nađite član i imenicu, pa napravite odnosnu rečenicu.",
      [['die seit Jahren steigenden Mieten = die Mieten, die seit Jahren steigen', "rents that have been rising for years // yıllardır artan kiralar // stanarine koje već godinama rastu"]]],
    v: [w('anhaltend', 'adjective', "persistent, continuing // süregelen // trajan|kontinuiran"), w('vorliegend', 'adjective', "present, available (this) // mevcut, elimizdeki // ovaj|predmetni")],
    s: [
      s('Die in vielen Städten seit Jahren steigenden Mieten belasten vor allem junge Familien.', "The rents that have been rising for years in many cities are a burden especially on young families. // Birçok şehirde yıllardır artan kiralar özellikle genç ailelere yük oluyor. // Stanarine koje u mnogim gradovima već godinama rastu opterećuju prije svega mlade porodice.", 'steigenden'),
    ],
    x: [
      I('sentence_transformation', 'Lösen Sie auf: die seit Monaten anhaltende Hitze', ['die Hitze, die seit Monaten anhält']),
      I('sentence_transformation', 'Lösen Sie auf: die im Ausland lebenden Studierenden', ['die Studierenden, die im Ausland leben']),
      C('mc_comprehension', 'Welches ist das Nomen in „die von der Stadt im letzten Jahr renovierte Bibliothek“?', ['Bibliothek', 'Stadt', 'Jahr'], 0),
      O('word_ordering', 'Bilden Sie die Nominalgruppe.', 'die || seit Langem || geforderte || Reform'),
    ],
  },
  4: {
    i: "Condensing relative clauses into participial attributes. // İlgi cümlelerini ortaç sıfatlarına dönüştürmek. // Sažimanje odnosnih rečenica u participske atribute.",
    g: ['de-g-extended-participial-attributes', "Active relative clause → participle I (die steigenden Preise); passive/completed → participle II (die veröffentlichte Studie); 'must be done' → zu + participle I (die zu prüfenden Daten). // Etken → Partizip I; edilgen/tamamlanmış → Partizip II; yapılmalı → zu + Partizip I. // Aktivno → particip I; pasivno/završeno → particip II; mora se → zu + particip I.",
      [['die Studie, die vom Ministerium veröffentlicht wurde → die vom Ministerium veröffentlichte Studie', "the study published by the ministry // bakanlık tarafından yayımlanan çalışma // studija koju je objavilo ministarstvo"]]],
    v: [vb('veröffentlichen', 'veröffentlicht|veröffentlichte|hat veröffentlicht', "to publish // yayımlamak // objaviti"), w('zugrunde liegend', 'adjective', "underlying // temelinde yatan // osnovni|koji leži u osnovi")],
    s: [
      s('Die dem Bericht zugrunde liegenden Daten wurden nie veröffentlicht.', "The data underlying the report were never published. // Raporun temelini oluşturan veriler hiç yayımlanmadı. // Podaci na kojima se zasniva izvještaj nikad nisu objavljeni.", 'zugrunde liegenden'),
    ],
    x: [
      I('sentence_transformation', 'Bilden Sie ein Attribut: der Antrag, der bis Freitag gestellt werden muss', ['der bis Freitag zu stellende Antrag']),
      I('sentence_transformation', 'Bilden Sie ein Attribut: die Zahlen, die im Herbst veröffentlicht wurden', ['die im Herbst veröffentlichten Zahlen']),
      Z('fill_blank', 'die von vielen Experten ___ Entwicklung (Partizip von „erwarten“)', [['erwartete', ['erwartete', 'erwartende', 'erwartet']]]),
      C('correct_sentence_selection', 'Welche Nominalgruppe bedeutet „die Kosten, die ständig steigen“?', ['die ständig steigenden Kosten', 'die ständig gestiegenen Kosten', 'die ständig zu steigenden Kosten'], 0),
    ],
  },
  5: {
    i: "From a specialist journal: understanding a dense text (fictional study). // Bir bilimsel dergiden: yoğun bir metni anlamak (kurgusal çalışma). // Iz stručnog časopisa: razumijevanje gustog teksta (izmišljena studija).",
    g: ['de-g-extended-participial-attributes', "Specialist texts pack information into noun phrases. Decode step by step: article → noun → participle → additions. // Uzman metinler bilgiyi isim öbeklerine sıkıştırır. Adım adım çözün. // Stručni tekstovi pakuju informacije u imeničke fraze. Dešifrujte korak po korak.",
      [['die von den Befragten am häufigsten genannten Gründe', "the reasons most frequently mentioned by the respondents // katılımcıların en sık belirttiği nedenler // razlozi koje su ispitanici najčešće navodili"]]],
    v: [n('Befragte', 'm', 'die Befragten', "respondent // ankete katılan // ispitanik", { n: "Adjectival noun: der/die Befragte. // Sıfattan türeme isim. // Pridjevska imenica." }), n('Stichprobe', 'f', 'die Stichproben', "sample // örneklem // uzorak"), w('signifikant', 'adjective', "significant // anlamlı // značajan")],
    r: 'fachbegriff veroeffentlichen anhaltend',
    rd: rd('Pendeln und Wohlbefinden – Ergebnisse einer Befragung', 'academic', `
Der vorliegende Beitrag stellt die Ergebnisse einer im Frühjahr durchgeführten Befragung zum Pendelverhalten von Beschäftigten vor. Es handelt sich um eine fiktive Studie, die als Lernbeispiel dient.

Grundlage ist eine Stichprobe von rund 1200 in drei mittelgroßen Städten lebenden Erwerbstätigen. Untersucht wurde der Zusammenhang zwischen der täglich für den Arbeitsweg aufgewendeten Zeit und dem subjektiv eingeschätzten Wohlbefinden.

Die erhobenen Daten deuten darauf hin, dass mit zunehmender Pendeldauer das Wohlbefinden sinkt. Besonders ausgeprägt ist dieser Effekt bei den mit dem Auto pendelnden Befragten, während die mit dem Fahrrad zur Arbeit fahrenden Personen trotz teilweise längerer Wege vergleichsweise zufrieden sind. Als häufigste Belastungsfaktoren wurden die schwer planbare Fahrtzeit und der als verloren empfundene Teil des Tages genannt.

Einschränkend ist anzumerken, dass die Studie keine kausalen Aussagen zulässt: Möglicherweise wählen zufriedenere Menschen eher das Fahrrad. Die abschließend formulierten Empfehlungen – etwa flexiblere Arbeitszeiten und die Möglichkeit, teilweise von zu Hause zu arbeiten – sind daher als vorläufig zu betrachten.`,
      [['aufwenden', "to spend (time, effort) // harcamak (zaman, emek) // utrošiti"], ['erheben', "to collect (data) // (veri) toplamak // prikupiti (podatke)"], ['ausgeprägt', "pronounced // belirgin // izražen"], ['einschränkend', "by way of qualification // kısıtlayıcı olarak // ograničavajuće"], ['vorläufig', "provisional // geçici // privremen"]],
      [
        q('main_idea', 'Worum geht es in der (fiktiven) Studie?', ['um den Zusammenhang zwischen Pendelzeit und Wohlbefinden', 'um die Kosten von Autos', 'um Fahrradunfälle'], 0),
        q('specific_information', 'Welche Gruppe ist laut Text vergleichsweise zufrieden?', ['die mit dem Fahrrad pendelnden Personen', 'die mit dem Auto pendelnden Befragten', 'die nicht arbeitenden Personen'], 0),
        q('mc_comprehension', 'Warum sind die Empfehlungen „vorläufig“?', ['Die Studie lässt keine kausalen Aussagen zu.', 'Die Studie ist zu alt.', 'Die Befragten haben gelogen.'], 0),
        TF('Die Studie ist eine reale, veröffentlichte Untersuchung.', false),
        q('contextual_vocabulary', 'Was bedeutet „der als verloren empfundene Teil des Tages“?', ['der Teil des Tages, den man als verloren empfindet', 'der Teil des Tages, an dem man etwas verliert', 'der Teil des Tages, der verloren gehen muss'], 0),
      ]),
    x: [
      I('sentence_transformation', 'Lösen Sie auf: die mit dem Fahrrad zur Arbeit fahrenden Personen', ['die Personen, die mit dem Fahrrad zur Arbeit fahren']),
    ],
  },
  6: {
    i: "How we read: a talk about reading research. // Nasıl okuyoruz: okuma araştırmaları üzerine bir konuşma. // Kako čitamo: predavanje o istraživanju čitanja.",
    v: [n('Fixation', 'f', 'die Fixationen', "fixation (eye) // sabitleme (göz) // fiksacija (oka)"), n('Blicksprung', 'm', 'die Blicksprünge', "saccade, eye jump // göz sıçraması // skok pogleda|sakada"), w('oberflächlich', 'adjective', "superficial // yüzeysel // površan")],
    r: 'ueberfliegen lesestrategie',
    d: dl("Wie wir lesen // Nasıl okuyoruz // Kako čitamo", "Part of a public lecture by a reading researcher (fictional person) at an adult education centre. // Bir okuma araştırmacısının (kurgusal kişi) halk eğitim merkezindeki konferansından bir bölüm. // Dio javnog predavanja istraživačice čitanja (izmišljena osoba) u centru za obrazovanje odraslih.", [
      ['Prof. Engel', 'Wenn Sie lesen, haben Sie vermutlich das Gefühl, dass Ihre Augen gleichmäßig über die Zeile gleiten. Das täuscht. Tatsächlich bewegen sich die Augen in kleinen Sprüngen, den sogenannten Sakkaden.', "When you read, you probably have the feeling that your eyes glide evenly along the line. That's deceptive. In fact the eyes move in small jumps, so-called saccades. // Okurken muhtemelen gözlerinizin satır boyunca düzgünce kaydığını hissediyorsunuz. Bu yanıltıcı. Aslında gözler sakkad denen küçük sıçramalarla hareket eder. // Kad čitate, vjerovatno imate osjećaj da vam oči ravnomjerno klize preko reda. To vara. Zapravo se oči kreću u malim skokovima, takozvanim sakadama."],
      ['Prof. Engel', 'Zwischen diesen Blicksprüngen bleibt der Blick kurz stehen – das nennen wir Fixation. Nur während der Fixationen nehmen wir Information auf. Kurze, bekannte Wörter überspringen wir oft, bei schwierigen Wörtern verweilen wir länger oder springen sogar zurück.', "Between these jumps the gaze stops briefly – we call that fixation. Only during fixations do we take in information. We often skip short, familiar words; with difficult words we linger longer or even jump back. // Bu sıçramalar arasında bakış kısaca durur – buna fiksasyon diyoruz. Bilgiyi sadece fiksasyonlar sırasında alırız. Kısa, bilinen sözcükleri çoğu zaman atlarız, zor sözcüklerde daha uzun kalırız, hatta geri sıçrarız. // Između tih skokova pogled kratko zastane – to zovemo fiksacijom. Samo tokom fiksacija primamo informacije. Kratke, poznate riječi često preskačemo, kod teških riječi se duže zadržimo ili čak skočimo nazad."],
      ['Zuhörerin', 'Liest man am Bildschirm anders als auf Papier?', "Do you read differently on screen than on paper? // Ekranda kâğıttakinden farklı mı okuruz? // Čita li se drugačije na ekranu nego na papiru?"],
      ['Prof. Engel', 'Mehrere Studien deuten darauf hin, dass wir am Bildschirm eher oberflächlich lesen, vor allem bei längeren Sachtexten und unter Zeitdruck. Das liegt aber wohl weniger am Gerät selbst als an unseren Gewohnheiten: Am Bildschirm sind wir es gewohnt, schnell zu scrollen.', "Several studies suggest that we tend to read more superficially on screen, especially with longer non-fiction texts and under time pressure. But that's probably less due to the device itself than to our habits: on screen we're used to scrolling quickly. // Birkaç çalışma, özellikle uzun bilgilendirici metinlerde ve zaman baskısı altında ekranda daha yüzeysel okuduğumuza işaret ediyor. Ama bu muhtemelen cihazın kendisinden çok alışkanlıklarımızdan kaynaklanıyor: Ekranda hızlı kaydırmaya alışkınız. // Više studija ukazuje na to da na ekranu čitamo površnije, naročito duže stručne tekstove i pod vremenskim pritiskom. Ali to je vjerovatno manje do samog uređaja, a više do naših navika: na ekranu smo navikli brzo skrolati."],
      ['Zuhörerin', 'Was empfehlen Sie dann?', "What do you recommend, then? // O zaman ne öneriyorsunuz? // Šta onda preporučujete?"],
      ['Prof. Engel', 'Bei wichtigen Texten bewusst langsamer werden – egal auf welchem Medium. Und sich nach jedem Absatz kurz fragen: Was war die Kernaussage?', "With important texts, consciously slow down – regardless of the medium. And after each paragraph briefly ask yourself: what was the key message? // Önemli metinlerde bilinçli olarak yavaşlayın – hangi ortamda olursa olsun. Ve her paragraftan sonra kendinize kısaca sorun: Ana fikir neydi? // Kod važnih tekstova svjesno usporiti – svejedno na kojem mediju. I nakon svakog pasusa se kratko zapitati: Šta je bila glavna poruka?"],
    ]),
    x: [
      C('extended_listening', 'Wann nehmen wir beim Lesen Informationen auf?', ['während der Fixationen', 'während der Blicksprünge', 'nur beim Zurückspringen'], 0),
      C('extended_listening', 'Warum lesen wir laut Prof. Engel am Bildschirm eher oberflächlich?', ['eher wegen unserer Gewohnheiten als wegen des Geräts', 'weil Bildschirme zu hell sind', 'weil am Bildschirm keine Absätze möglich sind'], 0),
      C('listen_select', 'Welche Wörter überspringen wir oft?', ['kurze, bekannte Wörter', 'lange Fachbegriffe', 'Namen'], 0),
      P('answer_spoken_question', { q: 'Lesen Sie lieber auf Papier oder am Bildschirm? Erklären Sie Ihre Gewohnheiten.', model: 'Kurze Nachrichten lese ich am Handy, aber lange Fachtexte drucke ich mir aus. Auf Papier kann ich besser markieren und am Rand Notizen machen. Am Bildschirm merke ich, dass ich schneller scrolle und Details überlese.' }),
    ],
  },
  7: {
    i: "Understanding the small print: typical contract wording (fictional contract). // Küçük harfli yazıları anlamak: tipik sözleşme dili (kurgusal sözleşme). // Razumijevanje sitnih slova: tipične formulacije ugovora (izmišljeni ugovor).",
    v: [
      n('Vertragslaufzeit', 'f', 'die Vertragslaufzeiten', "contract term // sözleşme süresi // trajanje ugovora"),
      vb('sich verlängern', 'verlängert sich|verlängerte sich|hat sich verlängert', "to be extended, to renew // uzamak // produžiti se", { id: 'sich-verlaengern' }),
      w('stillschweigend', 'adjective', "tacit(ly), automatically // zımnen, otomatik olarak // prešutno|automatski"),
      w('fristgerecht', 'adjective', "within the deadline // süresi içinde // u roku"),
      n('Vertragspartei', 'f', 'die Vertragsparteien', "party to the contract // sözleşme tarafı // ugovorna strana"),
      n('Klausel', 'f', 'die Klauseln', "clause // madde, hüküm // klauzula"),
      vb('ausschließen', 'schließt aus|schloss aus|hat ausgeschlossen', "to exclude // hariç tutmak // isključiti"),
      w('vorbehaltlich', 'preposition', "subject to // ... koşuluyla // uz rezervu|podložno"),
      n('Schriftform', 'f', '(kein Plural)', "written form // yazılı şekil // pisani oblik"),
      w('unwirksam', 'adjective', "invalid, ineffective // geçersiz // nevažeći"),
    ],
    r: 'kuendigungsfrist',
    rd: rd('Auszug aus einem Fitnessstudio-Vertrag (fiktives Beispiel)', 'professional', `
§ 3 Vertragslaufzeit und Kündigung
(1) Die Vertragslaufzeit beträgt zwölf Monate ab dem vereinbarten Beginn.
(2) Der Vertrag verlängert sich stillschweigend um jeweils einen Monat, sofern er nicht fristgerecht gekündigt wird.
(3) Die Kündigungsfrist beträgt einen Monat zum Ende der Vertragslaufzeit. Die Kündigung bedarf der Textform (z. B. E-Mail).

§ 5 Haftung
Die Haftung des Studios für leicht fahrlässig verursachte Schäden ist ausgeschlossen, soweit nicht Leben, Körper oder Gesundheit betroffen sind.

§ 8 Schlussbestimmungen
Sollte eine Bestimmung dieses Vertrages unwirksam sein, bleibt die Wirksamkeit der übrigen Bestimmungen davon unberührt.`,
      [['sofern', "provided that // ... şartıyla // ukoliko|pod uslovom da"], ['bedürfen', "to require (+ Gen) // gerektirmek // zahtijevati"], ['fahrlässig', "negligent(ly) // ihmal sonucu // nehatno"], ['die Bestimmung', "provision // hüküm // odredba"], ['unberührt', "unaffected // etkilenmemiş // netaknut|nepromijenjen"]],
      [
        q('main_idea', 'Was regelt § 3 des fiktiven Vertrags?', ['Laufzeit, automatische Verlängerung und Kündigung', 'die Öffnungszeiten', 'die Preise'], 0),
        q('specific_information', 'Was passiert, wenn man nicht fristgerecht kündigt?', ['Der Vertrag verlängert sich jeweils um einen Monat.', 'Der Vertrag endet automatisch.', 'Man muss eine Strafe zahlen.'], 0),
        q('mc_comprehension', 'Was bedeutet § 8?', ['Wenn eine Regel ungültig ist, gelten die anderen trotzdem.', 'Der ganze Vertrag ist ungültig.', 'Man darf den Vertrag nie kündigen.'], 0),
        TF('Laut § 3 kann man auch per E-Mail kündigen.', true),
      ]),
    x: [
      M('definition_matching', [['stillschweigend', 'automatisch, ohne dass man etwas sagt'], ['fristgerecht', 'rechtzeitig, innerhalb der Frist'], ['unwirksam', 'rechtlich ohne Wirkung'], ['die Klausel', 'eine einzelne Regel in einem Vertrag']]),
      C('scenario_decision', 'Sie möchten den (fiktiven) Vertrag nach zwölf Monaten beenden. Was tun Sie?', ['spätestens einen Monat vor Ende der Laufzeit in Textform kündigen', 'einfach nicht mehr hingehen', 'am letzten Tag anrufen'], 0),
    ],
  },
  8: {
    i: "Do you understand this sentence? Helping each other decode a difficult text. // Bu cümleyi anlıyor musun? Zor bir metni birlikte çözmek. // Razumiješ li ovu rečenicu? Zajedničko dešifrovanje teškog teksta.",
    v: [vb('entschlüsseln', 'entschlüsselt|entschlüsselte|hat entschlüsselt', "to decode, to decipher // çözmek, şifresini çözmek // dešifrovati"), n('Satzbau', 'm', '(kein Plural)', "sentence structure // cümle yapısı // građa rečenice"), n('Behördendeutsch', 'n', '(kein Plural)', "officialese (German) // resmî daire Almancası // birokratski njemački")],
    r: 'fachbegriff absatz-text',
    d: dl("Verstehst du diesen Satz? // Bu cümleyi anlıyor musun? // Razumiješ li ovu rečenicu?", "Ana and Tarik, two students, read a letter from the university administration. // İki öğrenci, Ana ve Tarik, üniversite yönetiminden gelen bir mektubu okuyor. // Dvoje studenata, Ana i Tarik, čitaju pismo univerzitetske administracije.", [
      ['Tarik', 'Hör dir das an: „Die bis zum Ablauf der Rückmeldefrist nicht entrichteten Semesterbeiträge führen zur Exmatrikulation.“ Ich verstehe nur Bahnhof.', "Listen to this: 'Semester fees not paid by the end of the re-registration period will lead to de-registration.' It's all Greek to me. // Şunu dinle: 'Kayıt yenileme süresinin sonuna kadar ödenmemiş dönem harçları kaydın silinmesine yol açar.' Hiçbir şey anlamıyorum. // Slušaj ovo: 'Semestralne naknade koje ne budu uplaćene do isteka roka za ponovnu prijavu dovode do ispisa.' Ništa ne razumijem."],
      ['Ana', 'Typisches Behördendeutsch. Komm, wir entschlüsseln das. Was ist das Subjekt? Such das Verb: „führen“. Und wer führt?', "Typical officialese. Come on, let's decode it. What's the subject? Look for the verb: 'führen'. And what leads? // Tipik resmî daire Almancası. Hadi çözelim. Özne ne? Fiili bul: 'führen'. Peki ne yol açıyor? // Tipičan birokratski njemački. Hajde, dešifrujmo. Šta je subjekat? Traži glagol: 'führen'. A šta dovodi?"],
      ['Tarik', '„Die … Semesterbeiträge.“ Und alles dazwischen gehört zu den Beiträgen?', "'The … semester fees.' And everything in between belongs to the fees? // 'Die … Semesterbeiträge.' Aradaki her şey harçlara mı ait? // 'Die … Semesterbeiträge.' I sve između pripada naknadama?"],
      ['Ana', 'Genau. Mach einen Relativsatz daraus: die Semesterbeiträge, die bis zum Ende der Frist nicht bezahlt wurden.', "Exactly. Make a relative clause out of it: the semester fees that were not paid by the end of the deadline. // Aynen. Bundan bir ilgi cümlesi yap: süre sonuna kadar ödenmemiş olan dönem harçları. // Tačno. Napravi odnosnu rečenicu: semestralne naknade koje nisu plaćene do kraja roka."],
      ['Tarik', 'Ah! Also: Wenn ich nicht rechtzeitig zahle, werde ich exmatrikuliert. Warum schreiben die das nicht einfach so?', "Ah! So: if I don't pay on time, I'll be de-registered. Why don't they just write it like that? // Ha! Yani zamanında ödemezsem kaydım silinir. Neden bunu böyle basitçe yazmıyorlar? // Aha! Znači: ako ne platim na vrijeme, bit ću ispisan. Zašto to jednostavno ne napišu tako?"],
      ['Ana', 'Gute Frage. Aber wenn man den Satzbau einmal durchschaut hat, ist es gar nicht mehr so schlimm.', "Good question. But once you've seen through the sentence structure, it's not that bad any more. // Güzel soru. Ama cümle yapısını bir kez çözünce artık o kadar da kötü değil. // Dobro pitanje. Ali kad jednom prozreš građu rečenice, više nije tako strašno."],
    ]),
    x: [
      O('sentence_ordering', 'Wie geht Ana vor? Ordnen Sie die Schritte.', 'das Verb suchen || das Subjekt finden || erkennen, was zwischen Artikel und Nomen steht || einen Relativsatz bilden || den Inhalt in einfachen Worten sagen', { unit: 'sentence' }),
      C('dialogue_comprehension', 'Was bedeutet der Satz in einfachen Worten?', ['Wer nicht rechtzeitig zahlt, wird exmatrikuliert.', 'Alle Studierenden müssen sich neu einschreiben.', 'Die Beiträge werden erhöht.'], 0),
      C('speaker_intention', 'Was meint Tarik mit „Ich verstehe nur Bahnhof“?', ['Er versteht gar nichts.', 'Er möchte zum Bahnhof.', 'Er versteht nur das Wort „Bahnhof“.'], 0),
      I('sentence_transformation', 'Sagen Sie es einfacher (Relativsatz): die von Ihnen fristgerecht einzureichenden Unterlagen', ['die Unterlagen, die Sie fristgerecht einreichen müssen', 'die Unterlagen, die von Ihnen fristgerecht eingereicht werden müssen']),
    ],
  },
  9: {
    i: "Summarizing a specialist text in clear language. // Uzman bir metni açık bir dille özetlemek. // Sažimanje stručnog teksta jasnim jezikom.",
    v: [n('Laie', 'm', 'die Laien', "layperson // meslekten olmayan kişi // laik|nestručnjak"), vb('wiedergeben', 'gibt wieder|gab wieder|hat wiedergegeben', "to render, to reproduce // aktarmak // prenijeti|reproducirati")],
    r: 'kernaussage stichprobe befragte vorlaeufig',
    x: [
      W('summarization', "Summarize the fictional study from lesson 5 ('Pendeln und Wohlbefinden') for laypeople, e.g. for a company newsletter (100–130 words). Resolve complex participial attributes into simpler sentences, state the key message, the main results and the limitation. Mark that the study is fictional. // 5. dersteki kurgusal çalışmayı meslekten olmayanlar için özetleyin (100–130 sözcük). // Sažmite izmišljenu studiju iz lekcije 5 za laike (100–130 riječi).", 100, 130, ['task', 'clarity', 'coherence', 'grammar'],
        'Macht langes Pendeln unglücklich?\n\nEine fiktive Befragung von etwa 1200 Berufstätigen aus drei Städten hat untersucht, wie der Arbeitsweg mit unserem Wohlbefinden zusammenhängt. Das Ergebnis: Je länger Menschen pendeln, desto unzufriedener sind sie im Durchschnitt. Besonders gilt das für Menschen, die mit dem Auto fahren. Wer mit dem Fahrrad zur Arbeit fährt, ist dagegen relativ zufrieden – auch wenn der Weg manchmal länger ist. Am meisten stören die Befragten unplanbare Fahrzeiten und das Gefühl, Zeit zu verlieren.\n\nAber Vorsicht: Die Studie zeigt nur einen Zusammenhang, keinen Beweis für eine Ursache. Vielleicht fahren zufriedene Menschen einfach öfter Rad. Die Autoren empfehlen trotzdem flexiblere Arbeitszeiten und mehr Homeoffice.',
        ["key message first // önce ana fikir // prvo glavna poruka", "simple sentences instead of long attributes // uzun sıfatlar yerine basit cümleler // jednostavne rečenice umjesto dugih atributa", "main results // ana sonuçlar // glavni rezultati", "limitation // sınırlılık // ograničenje", "mark as fictional // kurgusal olduğunu belirtin // označite kao izmišljeno"]),
    ],
  },
  10: {
    i: "Review: reading and producing complex noun phrases. // Tekrar: karmaşık isim öbeklerini okumak ve üretmek. // Ponavljanje: čitanje i stvaranje složenih imeničkih fraza.",
    g: ['de-g-participles-as-adjectives', "Participles as adjectives take normal adjective endings: der steigende Preis, die gestiegenen Preise, mit dem gestiegenen Preis. // Sıfat olarak ortaçlar normal sıfat eklerini alır. // Participi kao pridjevi dobijaju uobičajene pridjevske nastavke.",
      [['Wegen der gestiegenen Preise sparen viele Familien.', "Because of the increased prices, many families are saving. // Artan fiyatlar nedeniyle birçok aile tasarruf ediyor. // Zbog povećanih cijena mnoge porodice štede."]]],
    r: 'absatz-text gliederung einleitung hauptteil fachbegriff ueberfliegen gezielt anhaltend vorliegend befragte stillschweigend fristgerecht unwirksam klausel entschluesseln laie',
    x: [
      I('sentence_transformation', 'Lösen Sie auf: die seit Jahren in Berlin lebende Autorin', ['die Autorin, die seit Jahren in Berlin lebt']),
      I('sentence_transformation', 'Bilden Sie ein Attribut: die Fragen, die noch geklärt werden müssen', ['die noch zu klärenden Fragen']),
      Z('multiple_blanks', 'die im letzten Jahr ___ Studie (veröffentlichen), die ständig ___ Kosten (steigen)', [['veröffentlichte', ['veröffentlichte', 'veröffentlichende', 'veröffentlicht']], ['steigenden', ['steigenden', 'gestiegene', 'steigende']]]),
      M('word_matching', [['überfliegen', 'orientierendes Lesen'], ['gezielt suchen', 'selektives Lesen'], ['Wort für Wort durcharbeiten', 'intensives Lesen']]),
      W('text_correction', "Rewrite this officialese sentence in clear, simple German (1–2 sentences): 'Die von den Antragstellern bis spätestens 30 Tage nach Erhalt des Bescheides schriftlich einzulegenden Widersprüche sind an die zuständige Stelle zu richten.' // Bu resmî cümleyi açık ve basit Almancayla yeniden yazın. // Prepišite ovu birokratsku rečenicu jasnim, jednostavnim njemačkim.", 15, 40, ['clarity', 'grammar', 'task'],
        'Wenn Sie mit dem Bescheid nicht einverstanden sind, können Sie schriftlich Widerspruch einlegen. Schicken Sie ihn innerhalb von 30 Tagen nach Erhalt an die zuständige Stelle.', []),
    ],
  },
};
