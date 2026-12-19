const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-modal-particles', cat: 'particles',
  title: 'Modal particles: doch, ja, mal, eben, halt, wohl, schon // Kiplik ilgeçler: doch, ja, mal, eben, halt, wohl, schon // Modalne čestice: doch, ja, mal, eben, halt, wohl, schon',
  exp: {
    en: `Modal particles are small, unstressed words that do not change the facts of a sentence but show the **speaker's attitude**. They are typical of spoken German and make it sound natural and friendly (or impatient!). They stand in the **middle field**, usually after the verb and pronouns.

| particle | attitude | example |
|---|---|---|
| **ja** | "as we both know" | *Das wissen Sie **ja**.* |
| **doch** | softens a request; reminds; contradicts | *Kommen Sie **doch** rein! Das habe ich **doch** gesagt.* |
| **mal** | makes a request casual | *Schauen Sie **mal**.* / *Kannst du **mal** helfen?* |
| **doch mal** | friendly invitation | *Kommen Sie **doch mal** vorbei.* |
| **eben / halt** | "that's just how it is" (resignation) | *Das ist **halt** so. Dann müssen wir **eben** warten.* |
| **wohl** | assumption | *Er hat den Termin **wohl** vergessen.* |
| **schon** | reassurance | *Das wird **schon** klappen.* |
| **denn** | interest/surprise in questions | *Was ist **denn** los?* |
| **eigentlich** | changes topic politely | *Wie spät ist es **eigentlich**?* |

*halt* is more southern/Austrian, *eben* more northern. Particles are not translated word by word; English expresses the same with intonation or tags (*you know, just, surely, after all*). Don't overuse them in formal writing.`,
    tr: `Kiplik ilgeçler, cümlenin anlamını değiştirmeyen ama **konuşanın tutumunu** gösteren küçük, vurgusuz sözcüklerdir. Konuşma dilinde çok yaygındır; konuşmayı doğal ve samimi (ya da sabırsız!) yapar. Genellikle fiil ve zamirlerden sonra, **orta alanda** dururlar.

| ilgeç | tutum | örnek |
|---|---|---|
| **ja** | "ikimiz de biliyoruz" | *Das wissen Sie **ja**.* — Bunu zaten biliyorsunuz. |
| **doch** | ricayı yumuşatır; hatırlatır; itiraz eder | *Kommen Sie **doch** rein!* — Buyurun, girsenize! |
| **mal** | ricayı rahatlatır | *Schauen Sie **mal**.* — Bir bakın. |
| **doch mal** | samimi davet | *Kommen Sie **doch mal** vorbei.* — Bir uğrasanıza. |
| **eben / halt** | "ne yapalım, öyle" | *Das ist **halt** so.* — Ne yapalım, durum bu. |
| **wohl** | tahmin | *Er hat den Termin **wohl** vergessen.* — Herhalde randevuyu unuttu. |
| **schon** | güvence | *Das wird **schon** klappen.* — Elbet olur. |
| **denn** | sorularda ilgi/şaşkınlık | *Was ist **denn** los?* — Ne oldu ki? |

Türkçede benzer işlevi *ya, işte, zaten, -sana/-senize, herhalde, bir* gibi sözcükler ve ekler görür: *Gelsene! Bir bakın. Öyle işte.* Kelimesi kelimesine çevrilmezler. Resmî yazıda az kullanın.`,
    bs: `Modalne čestice su male, nenaglašene riječi koje ne mijenjaju sadržaj rečenice, ali pokazuju **stav govornika**. Tipične su za govorni jezik i čine ga prirodnim i ljubaznim (ili nestrpljivim!). Stoje u **srednjem polju**, obično iza glagola i zamjenica.

| čestica | stav | primjer |
|---|---|---|
| **ja** | "kao što obojica znamo" | *Das wissen Sie **ja**.* — To vi već znate. |
| **doch** | ublažava molbu; podsjeća; proturječi | *Kommen Sie **doch** rein!* — Pa uđite! |
| **mal** | molba zvuči opuštenije | *Schauen Sie **mal**.* — Pogledajte malo. |
| **doch mal** | ljubazan poziv | *Kommen Sie **doch mal** vorbei.* — Navratite nekad. |
| **eben / halt** | "tako je kako je" | *Das ist **halt** so.* — Šta ćeš, tako je. |
| **wohl** | pretpostavka | *Er hat den Termin **wohl** vergessen.* — Valjda je zaboravio termin. |
| **schon** | umirivanje | *Das wird **schon** klappen.* — Biće to dobro. |
| **denn** | zanimanje/čuđenje u pitanjima | *Was ist **denn** los?* — Pa šta se desilo? |

Bosanski ima slične riječi: *pa, ma, valjda, ba, de, ipak, ionako* (*Pa uđite! Valjda je zaboravio. De pogledaj.*). Ne prevode se doslovno. U formalnom pisanju koristite ih rijetko.`,
  },
  rules: [
    ['Position: middle field, unstressed // Konum: orta alan, vurgusuz // Položaj: srednje polje, nenaglašeno',
     'After the finite verb and pronouns, before new information. Particles never stand in position 1. // Çekimli fiil ve zamirlerden sonra, yeni bilgiden önce. İlgeçler asla 1. konumda durmaz. // Iza ličnog glagola i zamjenica, ispred nove informacije. Čestice nikad ne stoje na prvom mjestu.',
     [['Können Sie mir das bitte mal kurz erklären?', "Could you just briefly explain that to me? // Bunu bana kısaca bir açıklar mısınız? // Možete li mi to kratko objasniti?"]]],
    ['Combining particles // İlgeçleri birleştirme // Kombinovanje čestica',
     'Typical order: ja – denn – doch – eben/halt – mal. // Tipik sıra: ja – denn – doch – eben/halt – mal. // Tipičan red: ja – denn – doch – eben/halt – mal.',
     [['Dann frag doch halt mal nach!', "Then just go ahead and ask! // O zaman bir sorsana işte! // Pa onda de pitaj!"]]],
    ['Same word, different job // Aynı sözcük, farklı görev // Ista riječ, druga uloga',
     'Stressed doch = contradiction (Doch!), schon = already, eben = just now, wohl = well. Only unstressed in the middle field are they particles. // Vurgulu doch = itiraz, schon = zaten/çoktan, eben = az önce. Yalnızca orta alanda vurgusuzken ilgeçtirler. // Naglašeno doch = proturječje, schon = već, eben = upravo. Čestice su samo nenaglašene u srednjem polju.',
     [['Ich war eben beim Chef. – Und? – Er hat halt keine Zeit.', "I've just been to see the boss. – And? – Well, he just doesn't have time. // Az önce şefin yanındaydım. – Eee? – Vakti yok işte. // Upravo sam bio kod šefa. – I? – Pa nema vremena, šta ćeš."]]],
  ],
  mist: [
    ['Doch kommen Sie rein!', 'Kommen Sie doch rein!', 'Particles are not in position 1. // İlgeç 1. konumda olmaz. // Čestica nije na prvom mjestu.'],
    ['Sehr geehrte Frau Lang, schicken Sie mir halt mal die Unterlagen.', 'Sehr geehrte Frau Lang, könnten Sie mir bitte die Unterlagen schicken?', 'halt/mal sound too casual in formal letters. // halt/mal resmî mektupta fazla gündelik kaçar. // halt/mal zvuče previše opušteno u formalnom pismu.'],
  ],
  x: [
    C('correct_sentence_selection', 'Welche Bitte klingt freundlich und natürlich?', ['Kommen Sie doch mal in mein Büro.', 'Doch mal kommen Sie in mein Büro.', 'Kommen Sie in mein Büro mal doch.'], 0),
    M('word_matching', [['Das wird schon klappen.', 'Beruhigung'], ['Er ist wohl krank.', 'Vermutung'], ['Das ist halt so.', 'Resignation'], ['Das wissen Sie ja.', 'bekanntes Wissen']]),
    Z('fill_blank', 'Was ist ___ passiert? Du siehst ja ganz blass aus.', [['denn', ['denn', 'halt', 'schon']]]),
    K('word_categorization', [['Vermutung', ['Sie ist wohl noch im Stau.', 'Das hat er wohl vergessen.']], ['Resignation', ['Dann warten wir eben.', 'Das ist halt so.']]]),
  ],
  rel: ['de-g-word-order-v2', 'de-g-imperative'],
},
];
