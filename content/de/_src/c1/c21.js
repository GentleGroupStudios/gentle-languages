const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Fundamental right, separation of powers, constitutional body: the vocabulary of constitutional law. // Temel hak, kuvvetler ayrılığı, anayasal organ. // Osnovno pravo, podjela vlasti, ustavni organ.",
    v: [
      n('Gewaltenteilung', 'f', '(kein Plural)', "separation of powers // kuvvetler ayrılığı // podjela vlasti"),
      n('Verfassungsorgan', 'n', 'die Verfassungsorgane', "constitutional body // anayasal organ // ustavni organ"),
      n('Legislative', 'f', '(kein Plural)', "legislature // yasama // zakonodavna vlast"),
      n('Exekutive', 'f', '(kein Plural)', "executive // yürütme // izvršna vlast"),
      n('Judikative', 'f', '(kein Plural)', "judiciary // yargı // sudska vlast"),
      n('Rechtsstaat', 'm', 'die Rechtsstaaten', "state under the rule of law // hukuk devleti // pravna država"),
      n('Verfassungsbeschwerde', 'f', 'die Verfassungsbeschwerden', "constitutional complaint // anayasa şikâyeti // ustavna žalba"),
      w('verfassungsgemäß', 'adjective', "constitutional, in line with the constitution // anayasaya uygun // ustavan|u skladu s ustavom"),
    ],
    r: 'grundrecht grundgesetz bundesverfassungsgericht',
    s: [
      s('Die Gewaltenteilung verhindert, dass Legislative, Exekutive und Judikative in einer Hand liegen.', "The separation of powers prevents the legislature, executive and judiciary from being in one hand. // Kuvvetler ayrılığı yasama, yürütme ve yargının tek elde toplanmasını önler. // Podjela vlasti sprečava da zakonodavna, izvršna i sudska vlast budu u jednim rukama.", 'Gewaltenteilung'),
      s('Wer sich in seinen Grundrechten verletzt sieht, kann Verfassungsbeschwerde erheben.', "Anyone who believes their fundamental rights have been violated can lodge a constitutional complaint. // Temel haklarının ihlal edildiğini düşünen herkes anayasa şikâyetinde bulunabilir. // Ko smatra da su mu povrijeđena osnovna prava, može podnijeti ustavnu žalbu.", 'Verfassungsbeschwerde'),
    ],
    x: [
      K('word_categorization', [['Legislative', ['Bundestag', 'Bundesrat (Mitwirkung)', 'Landtage']], ['Exekutive', ['Bundesregierung', 'Polizei', 'Behörden']], ['Judikative', ['Bundesverfassungsgericht', 'Amtsgericht', 'Richterinnen']]]),
      M('definition_matching', [['der Rechtsstaat', 'Staat, in dem auch die Regierung an Gesetze gebunden ist'], ['die Verfassungsbeschwerde', 'Klage einer Person wegen Verletzung ihrer Grundrechte'], ['das Verfassungsorgan', 'oberstes Organ, das im Grundgesetz geregelt ist'], ['verfassungsgemäß', 'mit dem Grundgesetz vereinbar']]),
      C('vocabulary_in_context', 'Gerichte gehören zur ___.', ['Judikative', 'Exekutive', 'Legislative'], 0),
    ],
  },
  2: {
    i: "Reading: how to read legal texts – decoding a paragraph. // Okuma: hukuk metinleri nasıl okunur. // Čitanje: kako čitati pravne tekstove.",
    g: ['de-g-modal-passive-sein-zu', "Legal and administrative texts express obligations with sein + zu: Anträge sind schriftlich zu stellen. // Hukuk metinleri zorunluluğu sein + zu ile anlatır. // Pravni tekstovi izražavaju obavezu sa sein + zu.",
      [['Die Kündigung ist schriftlich zu erklären.', "Notice of termination must be given in writing. // Fesih yazılı olarak bildirilmelidir. // Otkaz se mora izjaviti pismeno."]]],
    v: [n('Paragraf', 'm', 'die Paragrafen', "section, paragraph (§) // madde (§) // paragraf|član"), n('Absatz', 'm', 'die Absätze', "subsection (Abs.) // fıkra // stav", { id: 'absatz-recht' }), n('Vorschrift', 'f', 'die Vorschriften', "regulation, provision // hüküm, kural // propis"), n('Schranke', 'f', 'die Schranken', "limit, restriction // sınır // ograničenje|granica", { id: 'schranke-recht' })],
    r: 'grundgesetz grundrecht',
    rd: rd('Gesetzestexte lesen', 'academic', `
Gesetzestexte gelten als schwer verständlich. Das liegt weniger an komplizierten Wörtern als an ihrer dichten Struktur. Wer diese Struktur kennt, kommt deutlich weiter.

Gesetze sind in Paragrafen (§) gegliedert, das Grundgesetz in Artikel (Art.). Diese bestehen oft aus mehreren Absätzen (Abs.), die wiederum mehrere Sätze enthalten können. Zitiert wird deshalb sehr genau: „Art. 5 Abs. 1 Satz 3 GG“ verweist auf den dritten Satz im ersten Absatz von Artikel 5 des Grundgesetzes. Dieser Satz lautet: „Eine Zensur findet nicht statt.“

Typisch ist der Aufbau „Grundsatz – Einschränkung“. Art. 5 Abs. 1 GG garantiert die Meinungs-, Presse- und Rundfunkfreiheit. Absatz 2 bestimmt dann: „Diese Rechte finden ihre Schranken in den Vorschriften der allgemeinen Gesetze, den gesetzlichen Bestimmungen zum Schutze der Jugend und in dem Recht der persönlichen Ehre.“ Wer nur den ersten Absatz liest, versteht das Recht also nur zur Hälfte.

Sprachlich fällt auf, dass Pflichten selten mit „müssen“ formuliert werden. Stattdessen heißt es etwa: „Der Antrag ist schriftlich zu stellen“ oder „Die Frist ist einzuhalten“. Ebenso typisch sind Verweise („nach Maßgabe des § 12“, „unbeschadet des Absatzes 3“) und Definitionen („im Sinne dieses Gesetzes sind …“).

Ein Beispiel aus einer fiktiven Vereinssatzung zeigt das Muster im Kleinen:
„§ 4 Mitgliedschaft
(1) Mitglied kann jede natürliche Person werden, die das 16. Lebensjahr vollendet hat.
(2) Der Aufnahmeantrag ist schriftlich beim Vorstand einzureichen. Über die Aufnahme entscheidet der Vorstand.
(3) Der Austritt ist mit einer Frist von drei Monaten zum Ende des Kalenderjahres zu erklären.“

Beim Lesen hilft es, für jeden Satz drei Fragen zu stellen: Wer? Muss oder darf was? Unter welcher Bedingung?`,
      [['gliedern', "to structure, divide // bölümlere ayırmak // raščlaniti"], ['verweisen auf', "to refer to // atıfta bulunmak // upućivati na"], ['nach Maßgabe', "in accordance with // ... uyarınca // u skladu s"], ['unbeschadet', "without prejudice to // ... saklı kalmak kaydıyla // ne dirajući u"], ['vollenden (Lebensjahr)', "to complete (year of life) // (yaşını) doldurmak // navršiti"]],
      [
        q('main_idea', 'Was ist das Ziel des Textes?', ['Lesern Strategien zu zeigen, wie man die Struktur von Gesetzestexten versteht', 'die Geschichte des Grundgesetzes zu erzählen', 'Vereinsgründungen zu empfehlen'], 0),
        q('specific_information', 'Worauf verweist „Art. 5 Abs. 1 Satz 3 GG“?', ['auf den dritten Satz im ersten Absatz von Artikel 5 des Grundgesetzes', 'auf den fünften Artikel im dritten Absatz', 'auf Seite 5 des Grundgesetzes'], 0),
        q('mc_comprehension', 'Warum versteht man ein Recht „nur zur Hälfte“, wenn man nur Absatz 1 liest?', ['Weil die Einschränkungen oft in einem späteren Absatz stehen.', 'Weil Absatz 1 falsch ist.', 'Weil Absatz 2 wichtiger ist.'], 0),
        TF('Laut der fiktiven Satzung kann man sofort austreten.', false),
        q('contextual_vocabulary', '„Der Aufnahmeantrag ist schriftlich beim Vorstand einzureichen“ bedeutet:', ['Der Antrag muss schriftlich beim Vorstand eingereicht werden.', 'Der Antrag kann mündlich gestellt werden.', 'Der Vorstand schreibt den Antrag.'], 0),
      ]),
    x: [
      I('sentence_transformation', 'Mit „müssen + Passiv“: Der Austritt ist mit einer Frist von drei Monaten zu erklären.', ['Der Austritt muss mit einer Frist von drei Monaten erklärt werden.']),
      C('correct_sentence_selection', 'Wer kann laut § 4 Abs. 1 der fiktiven Satzung Mitglied werden?', ['jede natürliche Person ab 16 Jahren', 'nur Firmen', 'nur Vorstandsmitglieder'], 0),
    ],
  },
  3: {
    i: "sein + zu expressing obligation: Der Antrag ist schriftlich einzureichen. // sein + zu ile zorunluluk. // sein + zu za obavezu.",
    g: ['de-g-modal-passive-sein-zu', "sein + zu + infinitive = must be done; separable verbs: einzureichen, anzumelden. // = yapılmalı. // = mora se uraditi.",
      [['Bei Verlust ist die Karte unverzüglich sperren zu lassen.', "If lost, the card must be blocked immediately. // Kaybolması hâlinde kart derhal bloke ettirilmelidir. // U slučaju gubitka kartica se mora odmah blokirati."]]],
    v: [vb('einreichen', 'reicht ein|reichte ein|hat eingereicht', "to submit // sunmak, teslim etmek // podnijeti|predati"), w('unverzüglich', 'adjective', "without delay // derhal // bez odlaganja"), vb('unterlassen', 'unterlässt|unterließ|hat unterlassen', "to refrain from // -den kaçınmak // suzdržati se od|propustiti")],
    x: [
      I('sentence_transformation', 'Mit „sein + zu“: Der Personalausweis muss mitgebracht werden.', ['Der Personalausweis ist mitzubringen.']),
      I('sentence_transformation', 'Mit „sein + zu“: Lärm muss nach 22 Uhr unterlassen werden.', ['Lärm ist nach 22 Uhr zu unterlassen.']),
      Z('verb_conjugation', 'Änderungen der Adresse sind dem Amt unverzüglich ___ (mitteilen).', [['mitzuteilen', ['mitzuteilen', 'zu mitteilen', 'mitgeteilt']]]),
      O('word_ordering', 'Bilden Sie den Satz.', 'Die || Unterlagen || sind || bis || zum || 31. || März || vollständig || einzureichen'),
    ],
  },
  4: {
    i: "Listening: 'Karlsruhe has ruled' – a report on a court decision (fictional case). // Dinleme: 'Karlsruhe karar verdi' – bir mahkeme kararı haberi (kurgusal dava). // Slušanje: 'Karlsruhe je presudio' – izvještaj o presudi (izmišljeni slučaj).",
    v: [n('Urteil', 'n', 'die Urteile', "judgment, ruling // karar, hüküm // presuda", { id: 'urteil-gericht' }), w('verfassungswidrig', 'adjective', "unconstitutional // anayasaya aykırı // neustavan"), w('nachbessern', 'verb', "to amend, improve (a law) // düzeltmek, iyileştirmek // popraviti|doraditi"), n('Kläger', 'm', 'die Kläger', "plaintiff, claimant // davacı // tužilac (u parnici)")],
    r: 'bundesverfassungsgericht verfassungsbeschwerde verhaeltnismaessigkeit',
    d: dl("Karlsruhe hat entschieden // Karlsruhe karar verdi // Karlsruhe je presudio", "A fictional radio report about a fictional ruling on a (fictional) video surveillance law. The case is invented for this course. // Kurgusal bir video gözetim yasası hakkında kurgusal bir karar haberi. // Izmišljeni radijski izvještaj o izmišljenoj presudi o zakonu o video nadzoru.", [
      ['Reporterin', 'Das Bundesverfassungsgericht in Karlsruhe hat heute Teile des neuen Landesgesetzes zur Videoüberwachung öffentlicher Plätze für verfassungswidrig erklärt. (Fiktiver Fall.)', "Today the Federal Constitutional Court in Karlsruhe declared parts of the new state law on video surveillance of public places unconstitutional. (Fictional case.) // Federal Anayasa Mahkemesi bugün kamusal alanların video gözetimine ilişkin yeni eyalet yasasının bazı bölümlerini anayasaya aykırı ilan etti. (Kurgusal dava.) // Savezni ustavni sud u Karlsruheu danas je dijelove novog pokrajinskog zakona o video nadzoru javnih mjesta proglasio neustavnim. (Izmišljeni slučaj.)"],
      ['Reporterin', 'Geklagt hatten mehrere Bürgerinnen und Bürger sowie ein Verein für Datenschutz. Sie sahen ihr Recht auf informationelle Selbstbestimmung verletzt.', "Several citizens and a data protection association had filed the complaint. They considered their right to informational self-determination violated. // Birkaç vatandaş ve bir veri koruma derneği dava açmıştı. Bilgisel kendi kaderini tayin haklarının ihlal edildiğini düşünüyorlardı. // Tužbu su podnijeli nekoliko građana i jedno udruženje za zaštitu podataka. Smatrali su da im je povrijeđeno pravo na informacijsko samoodređenje."],
      ['Reporterin', 'Die Richterinnen und Richter stellten klar: Videoüberwachung sei grundsätzlich zulässig. Unverhältnismäßig sei jedoch, die Aufnahmen bis zu sechs Monate zu speichern und automatisch mit Gesichtsdatenbanken abzugleichen.', "The judges made clear: video surveillance is permissible in principle. However, storing the recordings for up to six months and automatically matching them against facial databases is disproportionate. // Hâkimler açıkça belirtti: Video gözetimi ilke olarak caizdir. Ancak kayıtları altı aya kadar saklamak ve otomatik olarak yüz veri tabanlarıyla karşılaştırmak orantısızdır. // Sudije su pojasnile: video nadzor je u principu dozvoljen. Nesrazmjerno je, međutim, snimke čuvati do šest mjeseci i automatski ih upoređivati s bazama podataka lica."],
      ['Reporterin', 'Das Land muss das Gesetz nun bis Ende nächsten Jahres nachbessern. Bis dahin sind die beanstandeten Regelungen nicht anzuwenden.', "The state must now amend the law by the end of next year. Until then the contested provisions may not be applied. // Eyalet şimdi yasayı gelecek yılın sonuna kadar düzeltmek zorunda. O zamana kadar itiraz edilen hükümler uygulanmayacak. // Pokrajina sada mora doraditi zakon do kraja sljedeće godine. Do tada se osporene odredbe ne smiju primjenjivati."],
    ]),
    x: [
      C('extended_listening', 'Was hat das Gericht entschieden?', ['Videoüberwachung ist grundsätzlich erlaubt, aber lange Speicherung und automatischer Gesichtsabgleich sind unverhältnismäßig.', 'Jede Videoüberwachung ist verboten.', 'Das Gesetz bleibt vollständig gültig.'], 0),
      C('extended_listening', 'Was muss das Land jetzt tun?', ['das Gesetz bis Ende nächsten Jahres nachbessern', 'alle Kameras sofort abbauen', 'eine Strafe zahlen'], 0),
      I('sentence_transformation', 'Ohne „sein + zu“: Bis dahin sind die Regelungen nicht anzuwenden.', ['Bis dahin dürfen die Regelungen nicht angewendet werden.', 'Bis dahin dürfen die Regelungen nicht angewandt werden.']),
      I('listen_type', "Write what you hear. // Duyduğunuzu yazın. // Napišite šta čujete.", ['Videoüberwachung sei grundsätzlich zulässig.'], { audio: 'Videoüberwachung sei grundsätzlich zulässig.' }),
    ],
  },
  5: {
    i: "sein + zu expressing possibility: Das Problem ist kaum zu lösen. // sein + zu ile olasılık. // sein + zu za mogućnost.",
    g: ['de-g-modal-passive-sein-zu', "With kaum, nicht, leicht, nur schwer, sein + zu usually means 'can be done': Das ist nicht zu übersehen. // kaum/leicht ile 'yapılabilir'. // s kaum/leicht 'može se'.",
      [['Die Folgen des Urteils sind noch nicht abzusehen.', "The consequences of the ruling cannot yet be foreseen. // Kararın sonuçları henüz öngörülemiyor. // Posljedice presude još se ne mogu sagledati."]]],
    v: [w('absehbar', 'adjective', "foreseeable // öngörülebilir // predvidiv"), w('nicht zu unterschätzen', 'phrase', "not to be underestimated // küçümsenmemeli // ne treba potcijeniti", { id: 'nicht-zu-unterschaetzen' })],
    x: [
      I('sentence_transformation', 'Mit „sein + zu“: Der Unterschied kann kaum erkannt werden.', ['Der Unterschied ist kaum zu erkennen.']),
      K('word_categorization', [['Pflicht', ['Die Hausordnung ist einzuhalten.', 'Der Antrag ist zu unterschreiben.']], ['Möglichkeit', ['Das Ergebnis ist leicht zu verstehen.', 'Der Schaden ist nicht mehr zu reparieren.']]]),
      I('sentence_transformation', 'Attribut: ein Risiko, das nicht unterschätzt werden darf', ['ein nicht zu unterschätzendes Risiko']),
      C('correct_sentence_selection', 'Was bedeutet „Das Ende ist nicht absehbar“?', ['Man kann noch nicht sagen, wann es endet.', 'Es endet sofort.', 'Man darf nicht über das Ende sprechen.'], 0),
    ],
  },
  6: {
    i: "Dialogue: freedom or security? Debating a conflict of fundamental rights. // Diyalog: Özgürlük mü, güvenlik mi? // Dijalog: Sloboda ili sigurnost?",
    v: [n('Verhältnismäßigkeit', 'f', '(kein Plural)', "proportionality // orantılılık // srazmjernost"), n('Grundrechtseingriff', 'm', 'die Grundrechtseingriffe', "interference with fundamental rights // temel hakka müdahale // zadiranje u osnovna prava"), w('abwägen', 'verb', "to weigh up // tartmak // odvagnuti", { id: 'abwaegen-recht' })],
    r: 'abwaegung ueberwachung grundrecht',
    d: dl("Freiheit oder Sicherheit? // Özgürlük mü, güvenlik mi? // Sloboda ili sigurnost?", "Two law students discuss more video cameras at railway stations. // İki hukuk öğrencisi tren istasyonlarında daha fazla kamerayı tartışıyor. // Dvoje studenata prava raspravljaju o više kamera na željezničkim stanicama.", [
      ['Hannah', 'Nach dem Überfall am Hauptbahnhof fordern viele mehr Kameras. Ehrlich gesagt verstehe ich das. Sicherheit ist auch ein Grundbedürfnis.', "After the attack at the main station many are calling for more cameras. To be honest, I understand that. Security is also a basic need. // Ana istasyondaki saldırıdan sonra birçok kişi daha fazla kamera istiyor. Açıkçası anlıyorum. Güvenlik de temel bir ihtiyaç. // Nakon napada na glavnoj stanici mnogi traže više kamera. Iskreno, razumijem to. I sigurnost je osnovna potreba."],
      ['Ömer', 'Klar. Aber jede Kamera ist ein Grundrechtseingriff. Die Frage ist, ob er verhältnismäßig ist: geeignet, erforderlich und angemessen.', "Sure. But every camera is an interference with fundamental rights. The question is whether it is proportionate: suitable, necessary and appropriate. // Tabii. Ama her kamera temel haklara bir müdahaledir. Soru, bunun orantılı olup olmadığı: elverişli, gerekli ve ölçülü mü? // Naravno. Ali svaka kamera je zadiranje u osnovna prava. Pitanje je je li srazmjerno: prikladno, nužno i primjereno."],
      ['Hannah', 'Geeignet ist es doch: Täter lassen sich auf Video leichter identifizieren.', "It is suitable: offenders can be identified more easily on video. // Elverişli işte: Failler videoda daha kolay tespit edilebiliyor. // Prikladno jeste: počinioci se lakše mogu identifikovati na snimku."],
      ['Ömer', 'Nach der Tat, ja. Ob Kameras Taten verhindern, ist umstritten. Und erforderlich wäre es nur, wenn es kein milderes Mittel gäbe – mehr Personal und bessere Beleuchtung zum Beispiel.', "After the crime, yes. Whether cameras prevent crimes is disputed. And it would only be necessary if there were no milder means – more staff and better lighting, for example. // Suçtan sonra, evet. Kameraların suçu önleyip önlemediği tartışmalı. Ve ancak daha hafif bir araç yoksa gerekli olurdu – örneğin daha fazla personel ve daha iyi aydınlatma. // Nakon djela, da. Sprečavaju li kamere djela, sporno je. A nužno bi bilo samo kad ne bi bilo blažeg sredstva – na primjer više osoblja i bolje rasvjete."],
      ['Hannah', 'Gut, aber man muss doch abwägen. An einem Ort, an dem regelmäßig Menschen angegriffen werden, wiegt die Sicherheit schwerer als an einem ruhigen Platz.', "OK, but you have to weigh things up. In a place where people are regularly attacked, security weighs more heavily than in a quiet square. // Tamam, ama tartmak gerekir. İnsanların düzenli olarak saldırıya uğradığı bir yerde güvenlik, sakin bir meydandakinden daha ağır basar. // Dobro, ali mora se odvagnuti. Na mjestu gdje su ljudi redovno napadani, sigurnost ima veću težinu nego na mirnom trgu."],
      ['Ömer', 'Da sind wir uns einig. Gezielt an Brennpunkten, zeitlich begrenzt und mit kurzer Speicherfrist – damit könnte ich leben.', "We agree on that. Targeted at hot spots, limited in time and with a short storage period – I could live with that. // Bunda hemfikiriz. Sorunlu noktalara yönelik, süreli ve kısa saklama süresiyle – buna razı olabilirim. // Tu se slažemo. Ciljano na žarišnim tačkama, vremenski ograničeno i s kratkim rokom čuvanja – s tim bih mogao živjeti."],
    ]),
    x: [
      C('dialogue_comprehension', 'Welche drei Kriterien nennt Ömer für Verhältnismäßigkeit?', ['geeignet, erforderlich, angemessen', 'schnell, billig, sicher', 'legal, legitim, logisch'], 0),
      C('dialogue_comprehension', 'Worauf einigen sich die beiden am Ende?', ['gezielte, zeitlich begrenzte Überwachung an Brennpunkten mit kurzer Speicherfrist', 'Kameras überall', 'gar keine Kameras'], 0),
      C('speaker_intention', 'Warum erwähnt Ömer „mehr Personal und bessere Beleuchtung“?', ['als mildere Mittel, die eine Kamera eventuell nicht erforderlich machen', 'weil er dort arbeiten will', 'um das Thema zu wechseln'], 0),
      P('spoken_dialogue', { q: 'Ihre Meinung: Sollten an Bahnhöfen mehr Kameras installiert werden? Antworten Sie Hannah und Ömer in 4–5 Sätzen und wägen Sie ab.', model: 'Ich finde, man sollte das nicht pauschal entscheiden. An Orten, an denen es nachweislich viele Angriffe gibt, halte ich Kameras für vertretbar, wenn die Aufnahmen schnell gelöscht werden. Gleichzeitig sollte man prüfen, ob mehr Personal nicht wirksamer wäre. Eine flächendeckende Überwachung aller Bahnhöfe ginge mir aber zu weit.' }),
    ],
  },
  7: {
    i: "The legislative procedure: describing how a law is made. // Yasama süreci: bir yasanın nasıl yapıldığı. // Zakonodavni postupak: kako nastaje zakon.",
    v: [
      n('Gesetzgebungsverfahren', 'n', 'die Gesetzgebungsverfahren', "legislative procedure // yasama süreci // zakonodavni postupak"),
      n('Gesetzentwurf', 'm', 'die Gesetzentwürfe', "bill, draft law // yasa tasarısı // nacrt zakona"),
      n('Bundesrat', 'm', '(kein Plural)', "Federal Council (chamber of the Länder) // Federal Konsey // Savezno vijeće"),
      w('verabschieden', 'verb', "to pass (a law) // kabul etmek // usvojiti", { id: 'verabschieden-gesetz' }),
      w('in Kraft treten', 'phrase', "to come into force // yürürlüğe girmek // stupiti na snagu", { id: 'in-kraft-treten' }),
      n('Ausschuss', 'm', 'die Ausschüsse', "committee // komisyon // odbor"),
      vb('ausfertigen', 'fertigt aus|fertigte aus|hat ausgefertigt', "to sign (a law) into effect // (yasayı) imzalamak // potpisati (zakon)"),
    ],
    r: 'bundestag verordnung',
    s: [
      s('Nach der dritten Lesung wird der Gesetzentwurf im Bundestag verabschiedet und dem Bundesrat zugeleitet.', "After the third reading the bill is passed in the Bundestag and forwarded to the Bundesrat. // Üçüncü okumadan sonra tasarı Federal Meclis'te kabul edilir ve Federal Konsey'e gönderilir. // Nakon trećeg čitanja nacrt zakona se usvaja u Bundestagu i prosljeđuje Bundesratu.", 'Gesetzentwurf'),
    ],
    x: [
      O('sentence_ordering', 'Ordnen Sie das Gesetzgebungsverfahren (vereinfacht).', 'Die Bundesregierung bringt einen Gesetzentwurf ein. || Der Bundestag berät den Entwurf in Lesungen und Ausschüssen. || Der Bundestag verabschiedet das Gesetz. || Der Bundesrat wirkt mit. || Der Bundespräsident fertigt das Gesetz aus. || Das Gesetz wird verkündet und tritt in Kraft.'),
      M('definition_matching', [['der Gesetzentwurf', 'Vorschlag für ein neues Gesetz'], ['der Ausschuss', 'Gruppe von Abgeordneten, die ein Thema im Detail berät'], ['verabschieden', 'ein Gesetz endgültig beschließen'], ['ausfertigen', 'ein Gesetz durch Unterschrift bestätigen']]),
      C('vocabulary_in_context', 'Das Gesetz ___ am 1. Januar in Kraft.', ['tritt', 'wird', 'steht'], 0),
    ],
  },
  8: {
    i: "Culture: 75 years of the Basic Law – the historical context of the German constitution. // Kültür: Temel Yasa'nın 75 yılı. // Kultura: 75 godina Temeljnog zakona.",
    c: "Austria's constitution (Bundes-Verfassungsgesetz) dates from 1920; Switzerland's current Federal Constitution from 1999. // Avusturya anayasası 1920, İsviçre'nin şimdiki anayasası 1999 tarihli. // Ustav Austrije potječe iz 1920., a sadašnji švicarski ustav iz 1999.",
    v: [n('Parlamentarischer Rat', 'm', '(kein Plural)', "Parliamentary Council (1948–49) // Parlamenter Konsey // Parlamentarno vijeće", { id: 'parlamentarischer-rat' }), n('Ewigkeitsklausel', 'f', '(kein Plural)', "eternity clause // ebedîlik maddesi // klauzula vječnosti"), w('wehrhaft', 'adjective', "able to defend itself (democracy) // kendini savunabilen // sposoban za odbranu")],
    r: 'grundgesetz menschenwuerde unantastbar',
    rd: rd('75 Jahre Grundgesetz', 'culture', `
Am 23. Mai 1949 wurde in Bonn das Grundgesetz für die Bundesrepublik Deutschland verkündet. Erarbeitet hatte es der Parlamentarische Rat, eine Versammlung von Abgeordneten der westdeutschen Landtage unter dem Vorsitz von Konrad Adenauer. Unter den Mitgliedern waren nur vier Frauen; eine von ihnen, Elisabeth Selbert, setzte gegen erheblichen Widerstand den Satz durch: „Männer und Frauen sind gleichberechtigt.“

Dass es „Grundgesetz“ und nicht „Verfassung“ heißt, hat mit der Teilung Deutschlands zu tun: Man verstand es als Provisorium bis zu einer Wiedervereinigung. Als diese 1990 kam, trat die DDR dem Geltungsbereich des Grundgesetzes bei – das Provisorium wurde zur dauerhaften Verfassung.

Die Erfahrung der NS-Diktatur prägt den Text. Er beginnt nicht mit dem Staat, sondern mit dem Menschen: „Die Würde des Menschen ist unantastbar.“ Die Grundrechte stehen am Anfang und binden alle staatliche Gewalt unmittelbar. Bestimmte Grundsätze – die Menschenwürde sowie die Prinzipien des demokratischen, sozialen und föderalen Rechtsstaats – sind durch die sogenannte Ewigkeitsklausel jeder Änderung entzogen. Die Demokratie soll „wehrhaft“ sein: Parteien, die die freiheitliche demokratische Grundordnung beseitigen wollen, können vom Bundesverfassungsgericht verboten werden.

Zum 75. Jubiläum 2024 wurde das Grundgesetz vielfach gewürdigt – und zugleich diskutiert, ob es angesichts neuer Herausforderungen ergänzt werden sollte, etwa um das Bundesverfassungsgericht besser gegen politische Einflussnahme abzusichern.`,
      [['verkünden', "to promulgate // ilan etmek // proglasiti"], ['der Vorsitz', "chairmanship // başkanlık // predsjedavanje"], ['gleichberechtigt', "having equal rights // eşit haklara sahip // ravnopravan"], ['das Provisorium', "provisional arrangement // geçici düzenleme // privremeno rješenje"], ['entziehen', "to remove from, withdraw // -den çekmek, kapsam dışı bırakmak // izuzeti|oduzeti"]],
      [
        q('main_idea', 'Was ist das Thema des Textes?', ['Entstehung, Grundprinzipien und aktuelle Debatten zum Grundgesetz', 'die Biografie Konrad Adenauers', 'das Wahlrecht in Österreich'], 0),
        q('specific_information', 'Wer setzte den Gleichberechtigungssatz durch?', ['Elisabeth Selbert', 'Konrad Adenauer', 'das Bundesverfassungsgericht'], 0),
        q('mc_comprehension', 'Warum heißt es „Grundgesetz“?', ['Es war als Provisorium bis zu einer Wiedervereinigung gedacht.', 'Weil es nur für Grundstücke gilt.', 'Weil es kürzer als eine Verfassung ist.'], 0),
        TF('Die Menschenwürde kann laut Text mit Zweidrittelmehrheit abgeschafft werden.', false),
      ]),
    x: [
      I('translate_sentence', "Translate Art. 1 (1) GG: Human dignity shall be inviolable. // Çevirin: İnsan onuru dokunulmazdır. // Prevedite: Ljudsko dostojanstvo je nepovredivo.", ['Die Würde des Menschen ist unantastbar.']),
      P('presentation', { q: 'Stellen Sie in ca. einer Minute die Verfassung Ihres Herkunftslandes oder eines anderen Landes vor: Wann entstand sie, was steht am Anfang, was ist eine Besonderheit? Bleiben Sie sachlich.', model: 'Ich möchte kurz die Verfassung von Bosnien und Herzegowina vorstellen. Sie ist Teil des Friedensabkommens von Dayton aus dem Jahr 1995 und war ursprünglich ein Anhang dieses Vertrags. Eine Besonderheit ist, dass viele Ämter nach ethnischen Kriterien verteilt werden, etwa das dreiköpfige Staatspräsidium. Das sollte damals den Frieden sichern, wird aber heute auch kritisiert, weil Menschen, die keiner der drei Gruppen angehören, benachteiligt sein können.' }),
    ],
  },
  9: {
    i: "Writing: drafting formal rules in legal style (house rules). // Yazma: hukuk üslubunda kurallar (iç yönetmelik) hazırlamak. // Pisanje: sastavljanje formalnih pravila u pravnom stilu (kućni red).",
    g: ['de-g-modal-passive-sein-zu', "Rules combine sein + zu (obligation), ist untersagt / ist gestattet, and structure in § and Abs. // Kurallar sein + zu, yasak/izin ifadeleri ve madde yapısı kullanır. // Pravila koriste sein + zu, zabrane/dozvole i strukturu paragrafa.",
      [['Fahrräder sind ausschließlich im Hof abzustellen.', "Bicycles are to be parked exclusively in the courtyard. // Bisikletler yalnızca avluya bırakılmalıdır. // Bicikli se smiju ostavljati isključivo u dvorištu."]]],
    v: [w('ausschließlich', 'adjective', "exclusively // yalnızca, münhasıran // isključivo"), n('Zuwiderhandlung', 'f', 'die Zuwiderhandlungen', "infringement, violation // ihlal, aykırı davranış // prekršaj"), n('Ruhezeit', 'f', 'die Ruhezeiten', "quiet hours // sessizlik saatleri // vrijeme mira")],
    r: 'hausordnung untersagt gestattet paragraf absatz-recht einreichen unverzueglich',
    x: [
      W('formal_email', "Draft house rules (150–200 words) for a (fictional) shared student residence: quiet hours, kitchen use, waste separation, guests, bicycles, consequences of violations. Use § and Abs., at least five sein + zu constructions and 'ist untersagt/gestattet'. // (Kurgusal) bir öğrenci yurdu için iç yönetmelik taslağı hazırlayın (150–200 sözcük). En az beş sein + zu yapısı. // Sastavite kućni red (150–200 riječi) za (izmišljeni) studentski dom. Barem pet konstrukcija sein + zu.", 150, 200, ['structure', 'formality', 'grammar', 'task'],
        'Hausordnung des Studierendenwohnheims „Lindenhof“ (fiktiv)\n\n§ 1 Ruhezeiten\n(1) Die Ruhezeiten von 22 bis 7 Uhr sind einzuhalten.\n(2) Musik ist so zu hören, dass andere Bewohnerinnen und Bewohner nicht gestört werden.\n\n§ 2 Gemeinschaftsküche\n(1) Die Küche ist nach jeder Benutzung zu reinigen.\n(2) Lebensmittel sind beschriftet im zugewiesenen Fach aufzubewahren.\n\n§ 3 Abfall\nAbfälle sind getrennt nach Papier, Verpackungen, Bioabfall und Restmüll zu entsorgen.\n\n§ 4 Gäste\n(1) Gäste sind gestattet.\n(2) Übernachtungen von mehr als drei Nächten sind der Hausverwaltung vorher mitzuteilen.\n\n§ 5 Fahrräder\nFahrräder sind ausschließlich im Fahrradkeller abzustellen. Das Abstellen in Fluren ist untersagt.\n\n§ 6 Zuwiderhandlungen\nBei wiederholten Zuwiderhandlungen kann die Hausverwaltung eine schriftliche Abmahnung aussprechen.',
        ["§ / Abs. structure // madde yapısı // struktura paragrafa", "five sein + zu // beş sein + zu // pet sein + zu", "untersagt/gestattet // yasak/izin // zabranjeno/dozvoljeno", "consequences // yaptırımlar // posljedice"]),
    ],
  },
  10: {
    i: "Review: constitutional law and passive alternatives. // Tekrar: anayasa hukuku ve edilgen alternatifleri. // Ponavljanje: ustavno pravo i alternative pasivu.",
    g: ['de-g-passive-alternatives', "Legal German varies passive forms: sein + zu, sich lassen, -bar, bekommen + Partizip II, man. // Hukuk dilinde edilgen çeşitleri. // Pravni jezik varira pasivne oblike.",
      [['Die Entscheidung ist nicht anfechtbar. – Gegen die Entscheidung lässt sich kein Rechtsmittel einlegen.', "The decision cannot be appealed. – No appeal can be lodged against the decision. // Karara itiraz edilemez. // Na odluku se ne može uložiti žalba."]]],
    r: 'gewaltenteilung verfassungsorgan legislative exekutive judikative rechtsstaat verfassungsbeschwerde vorschrift einreichen verfassungswidrig nachbessern verhaeltnismaessigkeit gesetzentwurf verabschieden-gesetz ewigkeitsklausel',
    x: [
      I('sentence_transformation', 'Mit „sein + zu“: Die Beschwerde muss innerhalb eines Monats erhoben werden.', ['Die Beschwerde ist innerhalb eines Monats zu erheben.']),
      I('sentence_transformation', 'Mit „sich lassen“: Die Entscheidung kann nicht mehr geändert werden.', ['Die Entscheidung lässt sich nicht mehr ändern.']),
      I('sentence_transformation', 'Mit Adjektiv auf -bar: Gegen das Urteil kann man nicht vorgehen. → Das Urteil ist nicht …', ['anfechtbar', 'Das Urteil ist nicht anfechtbar.']),
      M('definition_matching', [['die Legislative', 'gesetzgebende Gewalt'], ['die Exekutive', 'ausführende Gewalt'], ['die Judikative', 'rechtsprechende Gewalt'], ['die Ewigkeitsklausel', 'schützt Grundprinzipien vor Änderung']]),
      C('correct_sentence_selection', 'Welche Form ist korrekt?', ['Die Fristen sind einzuhalten.', 'Die Fristen sind zu einhalten.', 'Die Fristen sind eingehalten zu.'], 0),
    ],
  },
};
