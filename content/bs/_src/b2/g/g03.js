// B2 grammar topics for chapters 6–8: word-order-emphasis, conditional-past, cause-effect, verbal-nouns-advanced
const { C, Z, I, O, M, K } = require('../x');
const WHICH = 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru?';
const FORM = 'Choose the correct form. // Wähle die richtige Form. // Doğru biçimi seçin.';

module.exports = [
  {
    id: 'bs-g-word-order-emphasis', level: 'B2', cat: 'word-order',
    t: 'Word order for emphasis: Njega sam vidio; upravo, baš, čak, tek // Wortstellung zur Hervorhebung: Njega sam vidio; upravo, baš, čak, tek // Vurgu için söz dizimi: Njega sam vidio; upravo, baš, čak, tek',
    e: [
      'Bosnian word order is **free**, but not random. It follows the flow of information:\n\n- **Known information first, new information last** (neutral): *Knjigu je napisala **Lejla**.* (Who wrote it? – Lejla.) vs. *Lejla je napisala **knjigu**.* (What did Lejla write? – A book.)\n- **Strong contrast at the very beginning**: ***Knjigu** je napisala, a ne članak.*\n\n**Pronouns:** for emphasis or contrast, use the **full (stressed) form** instead of the clitic:\n\n| neutral | emphatic |\n|---|---|\n| *Vidio sam **ga**.* | ***Njega** sam vidio (, a ne nju).* |\n| *Dala **mi** je knjigu.* | ***Meni** je dala knjigu, ne tebi.* |\n\n**Clitics stay in second position** even when the first element is stressed: *Njega **sam** vidio. Baš danas **se** pokvario.*\n\n**Emphatic particles**\n- *upravo* – precisely, exactly: *Upravo to sam htio reći.*\n- *baš* – exactly; “of all things/days”: *Baš danas pada kiša.*\n- *čak* – even: *Čak i djeca to znaju.*\n- *i* – also, too, even: *I ja mislim tako.*\n- *tek* – only, not until: *Tek sutra ćemo znati.*\n- *ni / ni … ni* – not even: *Ni on nije znao.*\n\n**Cleft-like structures:** *Ono što me brine jeste …* (What worries me is …); *To je bio on koji …* (rare, sounds translated – prefer *Upravo on je …*).',
      'Die Wortstellung ist frei, folgt aber dem **Informationsfluss**: Bekanntes vorn, Neues hinten; starker Kontrast ganz vorn. Für Hervorhebung **betonte Pronomen** statt Klitika: *Njega sam vidio, a ne nju. Meni je dala knjigu.* Klitika bleiben an zweiter Stelle. Partikeln: *upravo* (genau), *baš* (ausgerechnet), *čak* (sogar), *i* (auch), *tek* (erst), *ni* (nicht einmal). Konstruktion: *Ono što me brine jeste …*',
      'Söz dizimi serbesttir ama **bilgi akışını** izler: bilinen önde, yeni bilgi sonda; güçlü karşıtlık en başta. Vurgu için klitik yerine **vurgulu zamir**: *Njega sam vidio, a ne nju. Meni je dala knjigu.* Klitikler ikinci sırada kalır. Vurgu edatları: *upravo* (tam olarak), *baš* (tam da), *čak* (hatta, bile), *i* (de), *tek* (ancak), *ni* (bile … değil). Yapı: *Ono što me brine jeste …* (Beni endişelendiren şey …).',
    ],
    rules: [
      ['New information at the end // Neues ans Ende // Yeni bilgi sonda', 'Neutral sentences end with the focus. // Neutrale Sätze enden mit dem Fokus. // Nötr cümleler odakla biter.', [['Ovaj članak je napisala jedna studentica.', 'This article was written by a student. // Diesen Artikel hat eine Studentin geschrieben. // Bu makaleyi bir öğrenci yazdı.']]],
      ['Stressed pronoun for contrast // Betontes Pronomen für Kontrast // Karşıtlık için vurgulu zamir', 'mene, tebe, njega, nju … instead of me, te, ga, je // statt Klitika // klitik yerine', [['Tebe sam htjela pitati, ne njega.', 'It was you I wanted to ask, not him. // Dich wollte ich fragen, nicht ihn. // Sana sormak istemiştim, ona değil.']]],
      ['tek = not until // tek = erst // tek = ancak', 'tek + time expression // tek + Zeitangabe // tek + zaman ifadesi', [['Odgovor je stigao tek nakon tri sedmice.', 'The reply didn’t arrive until three weeks later. // Die Antwort kam erst nach drei Wochen. // Cevap ancak üç hafta sonra geldi.']]],
    ],
    mist: [
      ['Ga sam vidio, a ne nju.', 'Njega sam vidio, a ne nju.', 'Clitics cannot stand first or carry contrast. // Klitika können nicht am Anfang stehen. // Klitikler başta duramaz, vurgu taşıyamaz.'],
      ['Njega vidio sam.', 'Njega sam vidio.', 'The clitic sam stays in second position. // sam bleibt an zweiter Stelle. // sam ikinci sırada kalır.'],
    ],
    x: [
      C('correct_sentence_selection', WHICH, ['Meni su rekli, a ne tebi.', 'Mi su rekli, a ne ti.', 'Rekli su mi meni.'], 0),
      I('sentence_transformation', 'Use tek: “Rezultate ćemo znati sutra, ne danas.” → // Mit tek: // tek ile:', 'Tek sutra ćemo znati rezultate.|Rezultate ćemo znati tek sutra.'),
      Z('fill_blank', '___ i ministar je priznao da je bilo grešaka.', ['Čak :: Čak,Tek,Upravo'], 'Even the minister admitted there had been mistakes. // Sogar der Minister gab Fehler zu. // Bakan bile hatalar olduğunu kabul etti.', { i: FORM }),
    ],
    rel: ['bs-g-clitic-word-order', 'bs-g-pronoun-clitics-full', 'bs-g-poetic-word-order'],
  },
  {
    id: 'bs-g-conditional-past', level: 'B2', cat: 'verbs',
    t: 'Past conditional: bio bih uradio; da sam znao, … // Konditional der Vergangenheit: bio bih uradio; da sam znao, … // Geçmiş şart: bio bih uradio; da sam znao, …',
    e: [
      'The **past conditional** (*kondicional II*) talks about things that **would have happened** but did not.\n\n**Form:** *bio/bila/bilo* + conditional of *biti* (*bih, bi, bi, bismo, biste, bi*) + active participle (*-o/-la/-lo*):\n\n| | |\n|---|---|\n| ja | *bio/bila **bih** došao/došla* |\n| ti | *bio/bila **bi** došao/došla* |\n| on/ona | *bio **bi** došao / bila bi došla* |\n| mi | *bili/bile **bismo** došli/došle* |\n| vi | *bili/bile **biste** došli/došle* |\n| oni | *bili **bi** došli / bile bi došle* |\n\n**In everyday speech** the simple conditional is very often used with past meaning instead: *Da sam znao, **došao bih*** (= I would have come). Both are correct; *bio bih došao* sounds more precise and formal.\n\n**Unreal past condition (if I had …):** *da* + perfect: ***Da sam znao**, bio bih došao / došao bih.* (If I had known, I would have come.) *Da nije padala kiša, utakmica bi se odigrala.*\n\nNote: *ako* is used for **real** conditions (*Ako znaš, reci*); *da* + perfect for **unreal** ones in the past; *kad bi* for unreal ones in the present.\n\n**Regret / reproach:** *Trebao si (mi) reći!* (You should have told me!) *Bilo bi bolje da smo ostali kod kuće.* (It would have been better if we had stayed home.) *Da sam bar učio!* (If only I had studied!)\n\n**Word order:** *bih* is a clitic → second position: *Ja **bih** bio došao.* / *Bio **bih** došao.* / *Došao **bih**.*',
      'Der **Konditional der Vergangenheit**: *bio/bila* + *bih, bi, bismo, biste, bi* + aktives Partizip: *bio bih došao* (ich wäre gekommen). Umgangssprachlich oft einfacher Konditional: *došao bih*.\n\n**Irrealer Bedingungssatz der Vergangenheit:** *da* + Perfekt: *Da sam znao, bio bih došao / došao bih.* (Wenn ich es gewusst hätte …). *ako* nur für reale Bedingungen.\n\n**Bedauern/Vorwurf:** *Trebao si mi reći! Bilo bi bolje da smo ostali. Da sam bar učio!*\n\n*bih* ist Klitikon → zweite Position.',
      '**Geçmiş şart kipi:** *bio/bila* + *bih, bi, bismo, biste, bi* + etken ortaç: *bio bih došao* (gelirdim / gelmiş olurdum). Günlük dilde çoğunlukla basit şart: *došao bih*.\n\n**Geçmişteki gerçek dışı koşul:** *da* + perfekat: *Da sam znao, bio bih došao / došao bih.* (Bilseydim gelirdim.) *ako* yalnızca gerçek koşullar için.\n\n**Pişmanlık/sitem:** *Trebao si mi reći!* (Bana söylemeliydin!) *Bilo bi bolje da smo ostali.* *Da sam bar učio!* (Keşke çalışsaydım!)\n\n*bih* klitiktir → ikinci sırada.',
    ],
    rules: [
      ['da + perfect … conditional // da + Perfekt … Konditional // da + perfekat … şart', 'Unreal condition in the past. // Irreale Bedingung in der Vergangenheit. // Geçmişte gerçek dışı koşul.', [['Da smo ranije reagovali, rijeka ne bi bila zagađena.', 'If we had reacted earlier, the river would not have been polluted. // Hätten wir früher reagiert, wäre der Fluss nicht verschmutzt worden. // Daha önce harekete geçseydik nehir kirlenmezdi.']]],
      ['bio bih + participle // bio bih + Partizip // bio bih + ortaç', 'Precise/formal past conditional. // Präziser/formeller Konditional II. // Kesin/resmî geçmiş şart.', [['Bez pomoći komšija, kuća bi bila izgorjela.', 'Without the neighbours’ help the house would have burned down. // Ohne die Hilfe der Nachbarn wäre das Haus abgebrannt. // Komşuların yardımı olmasaydı ev yanmış olurdu.']]],
      ['Regret: trebao sam, da sam bar // Bedauern // Pişmanlık', 'trebao/trebala sam + infinitive; da sam bar + participle // trebao sam + Infinitiv; da sam bar … // trebao sam + mastar; da sam bar …', [['Trebala sam ranije početi štedjeti.', 'I should have started saving earlier. // Ich hätte früher anfangen sollen zu sparen. // Daha önce tasarruf etmeye başlamalıydım.']]],
    ],
    mist: [
      ['Ako bih znao, došao bih.', 'Da sam znao, došao bih.', 'Unreal past condition: da + perfect, not ako bih. // Irreal: da + Perfekt. // Gerçek dışı: da + perfekat.'],
      ['Bio sam bih došao.', 'Bio bih došao.', 'Only one auxiliary: bih. // Nur ein Hilfsverb: bih. // Tek yardımcı fiil: bih.'],
    ],
    x: [
      I('sentence_transformation', 'Unreal past: “Nisam znao. Nisam došao.” → Da … // Irreal: // Gerçek dışı:', 'Da sam znao, došao bih.|Da sam znao, bio bih došao.|Da sam znala, došla bih.|Da sam znala, bila bih došla.'),
      Z('fill_blank', 'Da je padala kiša, utakmica ___ bila odgođena.', ['bi :: bi,je,će'], 'If it had rained, the match would have been postponed. // Hätte es geregnet, wäre das Spiel verschoben worden. // Yağmur yağsaydı maç ertelenirdi.', { i: FORM }),
      C('correct_sentence_selection', WHICH, ['Trebao si mi to reći ranije.', 'Trebao bi si mi to rekao ranije.', 'Trebao si mi to rekao ranije.'], 0),
    ],
    rel: ['bs-g-conditional-present', 'bs-g-conditional-clauses-kad-bi', 'bs-g-conditional-past-intro'],
  },
  {
    id: 'bs-g-cause-effect', level: 'B2', cat: 'syntax',
    t: 'Cause and effect: zbog, uslijed, uslijed toga, budući da, stoga, dovesti do // Ursache und Wirkung: zbog, uslijed, budući da, stoga, dovesti do // Neden ve sonuç: zbog, uslijed, budući da, stoga, dovesti do',
    e: [
      'B2 texts express **cause and consequence** with a range of means.\n\n**Cause – prepositions + genitive**\n- *zbog* (because of; neutral): *zbog suše*\n- *uslijed / usljed* (as a result of; formal, often for natural events): *uslijed obilnih padavina*\n- *radi* (for the sake of / because of – mainly purpose): *radi zaštite okoliša*\n- *zahvaljujući* + Dat (thanks to – positive): *zahvaljujući novoj tehnologiji*\n- *od* (from, with emotions/physical causes): *drhtao je od hladnoće*\n\n**Cause – clauses**\n- *jer, zato što* (because): *Ne idem jer sam bolestan.*\n- *budući da / pošto* (since, as – usually at the start): *Budući da rijeka presušuje, ribe nestaju.*\n- *s obzirom na to da* (given that; formal)\n\n**Consequence**\n- *zato, zbog toga, stoga* (therefore), *prema tome* (consequently), *pa* (so – spoken): *Rijeka je zagađena; stoga je kupanje zabranjeno.*\n- *tako da* (so that, with the result that): *Padala je kiša, tako da smo ostali kod kuće.*\n- verbs: *dovesti do* + Gen (lead to), *izazvati* (cause), *uzrokovati / prouzrokovati* (cause), *rezultirati* + Instr (result in): *Sječa šuma dovodi do erozije.*\n\n**Register:** *uslijed, s obzirom na, stoga, uzrokovati* are typical of formal and scientific texts; in speech prefer *zbog, jer, zato, pa*.',
      'Ursache und Folge: Präpositionen + Genitiv: *zbog* (wegen), *uslijed* (infolge; formell), *radi* (um … willen), *zahvaljujući* + Dativ (dank), *od* (vor Kälte …). Nebensätze: *jer, zato što, budući da, pošto, s obzirom na to da*. Folge: *zato, zbog toga, stoga, prema tome, pa, tako da*; Verben: *dovesti do* + Gen., *izazvati, uzrokovati, rezultirati* + Instr. Formell: *uslijed, stoga, uzrokovati*; mündlich: *zbog, jer, zato, pa*.',
      'Neden ve sonuç: edat + -in hâli: *zbog* (yüzünden), *uslijed* (sonucunda; resmî), *radi* (için), *zahvaljujući* + yönelme hâli (sayesinde), *od* (soğuktan …). Yan cümleler: *jer, zato što, budući da, pošto, s obzirom na to da*. Sonuç: *zato, zbog toga, stoga, prema tome, pa, tako da*; fiiller: *dovesti do* + -in hâli, *izazvati, uzrokovati, rezultirati* + araç hâli. Resmî: *uslijed, stoga, uzrokovati*; konuşma: *zbog, jer, zato, pa*.',
    ],
    rules: [
      ['uslijed (formal) // uslijed (formell) // uslijed (resmî)', 'uslijed + Gen, often natural events // oft Naturereignisse // çoğunlukla doğa olayları', [['Uslijed obilnih padavina zatvoren je put prema Foči.', 'As a result of heavy rainfall, the road to Foča has been closed. // Infolge starker Niederschläge wurde die Straße nach Foča gesperrt. // Şiddetli yağışlar sonucunda Foča yolu kapatıldı.']]],
      ['zahvaljujući + Dat (positive) // zahvaljujući + Dativ (positiv) // zahvaljujući + yönelme hâli (olumlu)', 'Thanks to … // Dank … // … sayesinde', [['Zahvaljujući volonterima, obala je očišćena za jedan dan.', 'Thanks to volunteers, the riverbank was cleaned in one day. // Dank Freiwilligen wurde das Ufer an einem Tag gereinigt. // Gönüllüler sayesinde kıyı bir günde temizlendi.']]],
      ['dovesti do + Gen // dovesti do + Genitiv // dovesti do + -in hâli', 'to lead to // zu … führen // … yol açmak', [['Nekontrolisana sječa dovela je do klizišta.', 'Uncontrolled logging led to landslides. // Unkontrollierte Abholzung führte zu Erdrutschen. // Kontrolsüz ağaç kesimi heyelanlara yol açtı.']]],
    ],
    mist: [
      ['Zahvaljujući suši, usjevi su propali.', 'Zbog suše / Uslijed suše, usjevi su propali.', 'zahvaljujući only for positive causes. // zahvaljujući nur für positive Ursachen. // zahvaljujući sadece olumlu nedenler için.'],
      ['Zbog kiša je padala, ostali smo kući.', 'Zbog kiše smo ostali kod kuće. / Pošto je padala kiša, ostali smo kod kuće.', 'zbog + noun (Gen), not a clause. // zbog + Nomen. // zbog + isim.'],
    ],
    x: [
      C('case_selection', 'Uslijed jakog ___ srušilo se nekoliko stabala.', ['vjetra', 'vjetar', 'vjetrom'], 0, { i: FORM }),
      K('word_categorization', [['cause // Ursache // neden', ['zbog', 'uslijed', 'budući da', 'jer']], ['consequence // Folge // sonuç', ['stoga', 'prema tome', 'tako da', 'zbog toga']]]),
      C('correct_sentence_selection', WHICH, ['Zahvaljujući novom filteru, zrak je čistiji.', 'Zahvaljujući zagađenju, zrak je prljaviji.', 'Zahvaljujući novog filtera, zrak je čistiji.'], 0),
    ],
    rel: ['bs-g-conjunctions-advanced', 'bs-g-genitive-advanced', 'bs-g-argument-structure'],
  },
  {
    id: 'bs-g-verbal-nouns-advanced', level: 'B2', cat: 'word-formation',
    t: 'Abstract nouns in -nje, -će, -ost, -stvo: razvijanje, mogućnost, čovječanstvo // Abstrakta auf -nje, -će, -ost, -stvo // -nje, -će, -ost, -stvo ile soyut isimler',
    e: [
      'Abstract topics (technology, society, work) need many **abstract nouns**. The main patterns:\n\n| suffix | from | examples |\n|---|---|---|\n| **-nje / -enje / -anje** | verbs (process) | *razvijati → razvij**anje***, *učiti → uč**enje***, *čuvati → čuv**anje** podataka* |\n| **-će** | verbs in -ti with -t participle | *otkriti → otkri**će***, *uzeti → uzim**anje*** / *zauzeće*, *piti → pi**će*** |\n| **-ost** | adjectives (quality) | *moguć → moguć**nost***, *privatan → privat**nost***, *odgovoran → odgovor**nost*** |\n| **-stvo / -ništvo** | nouns, adjectives (state, collective) | *čovjek → čovječan**stvo***, *prijatelj → prijatelj**stvo***, *vlasnik → vlas**ništvo*** |\n| **-izam / -cija** | international | *optimizam, digitalizacija, automatizacija* |\n\n**Aspect in -nje nouns:** imperfective = ongoing process (*razvijanje, zapošljavanje*), perfective = completed act/result (*razvoj* is the usual result noun; *smanjenje, povećanje*).\n\n**Typical collocations:** *zaštita privatnosti, čuvanje podataka, mogućnost zloupotrebe, odgovornost platformi, automatizacija poslova, razvoj vještina*.\n\n**Gender:** *-nje, -će* → neuter; *-ost* → feminine (*ta mogućnost*); *-stvo* → neuter; *-izam* → masculine; *-cija* → feminine.\n\n**Style:** a chain of abstract nouns is typical of formal writing (*povećanje mogućnosti zloupotrebe podataka*); in speech, break it up with verbs.',
      'Abstrakta: *-nje/-enje/-anje* aus Verben (Prozess: *razvijanje, učenje, čuvanje podataka*), *-će* (*otkriće*), *-ost* aus Adjektiven (Eigenschaft: *mogućnost, privatnost, odgovornost*), *-stvo/-ništvo* (Zustand: *čovječanstvo, prijateljstvo, vlasništvo*), Internationalismen *-izam, -cija*. Aspekt: imperfektiv = Prozess, perfektiv = Ergebnis. Genus: *-nje, -će, -stvo* neutr.; *-ost, -cija* fem.; *-izam* mask. Ketten von Abstrakta sind formell.',
      'Soyut isimler: fiilden *-nje/-enje/-anje* (süreç: *razvijanje, učenje, čuvanje podataka*), *-će* (*otkriće*), sıfattan *-ost* (nitelik: *mogućnost, privatnost, odgovornost*), *-stvo/-ništvo* (durum: *čovječanstvo, prijateljstvo, vlasništvo*), uluslararası *-izam, -cija*. Görünüş: bitmemiş = süreç, bitmiş = sonuç. Cins: *-nje, -će, -stvo* nötr; *-ost, -cija* dişil; *-izam* eril. Soyut isim zincirleri resmîdir.',
    ],
    rules: [
      ['-ost from adjectives // -ost aus Adjektiven // sıfattan -ost', 'privatan → privatnost, odgovoran → odgovornost // Eigenschaft // nitelik', [['Privatnost korisnika mora biti zaštićena.', 'Users’ privacy must be protected. // Die Privatsphäre der Nutzer muss geschützt werden. // Kullanıcıların mahremiyeti korunmalıdır.']]],
      ['-nje from verbs // -nje aus Verben // fiilden -nje', 'čuvati → čuvanje, prikupljati → prikupljanje // Prozess // süreç', [['Prikupljanje podataka bez pristanka je nezakonito.', 'Collecting data without consent is illegal. // Das Sammeln von Daten ohne Zustimmung ist illegal. // Rıza olmadan veri toplamak yasa dışıdır.']]],
    ],
    mist: [
      ['taj mogućnost', 'ta mogućnost', 'Nouns in -ost are feminine. // -ost ist feminin. // -ost dişildir.'],
      ['Odgovornost od platforme', 'Odgovornost platforme / platformi', 'Use the genitive, not od. // Genitiv statt od. // od değil, -in hâli.'],
    ],
    x: [
      M('word_matching', [['privatan', 'privatnost'], ['moguć', 'mogućnost'], ['čuvati', 'čuvanje'], ['čovjek', 'čovječanstvo']], { i: 'Match the base with the abstract noun. // Ordne Grundwort und Abstraktum zu. // Kök ile soyut ismi eşleştirin.' }),
      Z('affix_exercise', 'Odgovor___ za objavljeni sadržaj snosi platforma.', ['nost'], 'The platform bears responsibility for published content. // Die Plattform trägt die Verantwortung für veröffentlichte Inhalte. // Yayımlanan içeriğin sorumluluğu platforma aittir.'),
      C('case_selection', '___ podataka mora biti transparentno.', ['Prikupljanje', 'Prikupljati', 'Prikupljen'], 0, { i: FORM }),
    ],
    rel: ['bs-g-verbal-nouns', 'bs-g-nominal-style', 'bs-g-word-formation'],
  },
];
