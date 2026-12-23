const { C, Z, I, K, M } = require('../h');
module.exports = {
  id: 'tr-g-humor-irony', level: 'C1', cat: 'pragmatics',
  t: 'Humour and irony: irony markers, intonation, exaggeration and understatement // Humor und Ironie // Humor i ironija', tr: 'Mizah ve ironi: ironi işaretleri, tonlama, abartma ve hafifletme',
  e: {
    en: `## Irony markers – words that often flip the meaning
| expression | literal | ironic use |
|---|---|---|
| *Aferin (sana)!* | Well done! | "Great job" after a mistake |
| *Ne güzel!* / *Çok güzel!* | How nice! | after bad news |
| *Tabii canım!* | Of course, dear! | "Yeah, right!" (disbelief) |
| *Hadi canım!* | Come on! | "No way / you're kidding" |
| *Ne demezsin!* | What wouldn't you say! | "You don't say!" (mock surprise) |
| *Bir bu eksikti!* | Only this was missing! | "That's all we needed!" |
| *güya, sözde, sözüm ona* | supposedly, so-called | distances the speaker: *Sözde uzman!* |
| *Maşallah!* | (praise, protection formula) | can be ironic: *Maşallah, yine geç kaldın!* |
Whether a phrase is ironic depends on **context and intonation**: lengthened vowels (*Çooook güzel!*), a flat or exaggerated tone, a pause, or a smile.

## -mIş gibi and pretended meaning
*Anlamış gibi yaptı* (pretended to understand); *Sanki ben bilmiyorum!* (As if I didn't know!). *Sanki* + statement often signals ironic protest.

## Exaggeration (abartma / mübalağa)
*Bin kere söyledim! Gülmekten öldüm. Dünyanın en uzun toplantısıydı. Kırk yıl düşünsem aklıma gelmezdi. Bir ton ödev verdi.*

## Understatement (hafifletme)
*Fena değil* (excellent), *Ufak bir sorun var* (a disaster), *Biraz gecikti* (three hours late), ironic diminutives: *ufacık bir hata* (a huge mistake). Understatement is a favourite of dry humour (*kuru mizah*).

## Ironic reduplication and rhetorical questions
*Güzel güzel bozdun!* (you nicely broke it); *Başka? Başka bir arzunuz?* (to someone who demands too much).`,
    de: `## Ironiesignale
*Aferin!* (nach einem Fehler), *Ne güzel!* (nach schlechter Nachricht), *Tabii canım!* (ja klar!), *Hadi canım!* (nie im Leben), *Ne demezsin!* (was du nicht sagst!), *Bir bu eksikti!* (das hat noch gefehlt!), *güya, sözde, sözüm ona* (angeblich), ironisches *Maşallah*. Entscheidend sind Kontext und Intonation (gedehnte Vokale, Pausen).
## -mIş gibi, sanki
*Anlamış gibi yaptı*, *Sanki ben bilmiyorum!*
## Übertreibung
*Bin kere söyledim! Gülmekten öldüm. Bir ton ödev.*
## Untertreibung
*Fena değil, ufak bir sorun, biraz gecikti, ufacık bir hata* – trockener Humor.
## Ironische Verdopplung, rhetorische Fragen
*Güzel güzel bozdun! Başka bir arzunuz?*`,
    bs: `## Signali ironije
*Aferin!* (nakon greške), *Ne güzel!* (nakon loše vijesti), *Tabii canım!* (ma da, sigurno!), *Hadi canım!* (ma daj!), *Ne demezsin!* (ma šta kažeš!), *Bir bu eksikti!* (još nam je samo to falilo!), *güya, sözde, sözüm ona* (tobože), ironično *Maşallah*. Ključni su kontekst i intonacija (razvučeni samoglasnici, pauze).
## -mIş gibi, sanki
*Anlamış gibi yaptı*, *Sanki ben bilmiyorum!* (Kao da ja ne znam!)
## Pretjerivanje
*Bin kere söyledim! Gülmekten öldüm. Bir ton ödev.*
## Ublažavanje
*Fena değil, ufak bir sorun, biraz gecikti, ufacık bir hata* – suhi humor.
## Ironično ponavljanje, retorička pitanja
*Güzel güzel bozdun! Başka bir arzunuz?*`,
  },
  rules: [
    ['Ironic praise // Ironisches Lob // Ironična pohvala', 'Aferin! / Ne güzel! / Bir bu eksikti!', [
      ['Anahtarı yine evde mi unuttun? Aferin sana!', 'You forgot the key at home again? Well done! // Bravo! // Opet si zaboravio ključ kod kuće? Svaka čast!'],
    ]],
    ['Distancing // Distanzierung // Distanciranje', 'güya / sözde / sözüm ona', [
      ['Sözüm ona her şeyi biliyor, ama basit bir soruyu yanıtlayamadı.', 'He supposedly knows everything, but couldn\'t answer a simple question. // Angeblich weiß er alles. // Tobože sve zna, a nije mogao odgovoriti na jednostavno pitanje.'],
    ]],
    ['Understatement // Untertreibung // Ublažavanje', 'ufak bir sorun', [
      ['Ufak bir sorun var: Uçak kalktı, biz hâlâ buradayız.', 'There\'s a tiny problem: the plane has taken off and we\'re still here. // Ein kleines Problem … // Ima mali problem: avion je poletio, a mi smo još ovdje.'],
    ]],
  ],
  mist: [
    ['Taking "Tabii canım!" as agreement in a sarcastic context.', 'Tabii canım! = Yeah, right! (disbelief)', 'Listen to tone and context. // Ton beachten. // Obrati pažnju na ton.'],
    ['Using ironic "Maşallah" with someone you don\'t know.', 'Avoid irony with strangers or in formal settings.', 'Irony can offend if the relationship isn\'t close. // Ironie kann kränken. // Ironija može uvrijediti.'],
  ],
  x: [
    M('word_matching', [['Tabii canım!', 'Yeah, right! // Ja klar! // Ma da, sigurno!'], ['Ne demezsin!', 'You don\'t say! // Was du nicht sagst! // Ma šta kažeš!'], ['Bir bu eksikti!', 'That\'s all we needed! // Das hat noch gefehlt! // Još nam je samo to falilo!'], ['sözüm ona', 'supposedly // angeblich // tobože']]),
    C('mc_comprehension', 'Your friend arrives two hours late. You say "Erkencisin bugün!" This is… // Das ist … // Ovo je…', ['irony // Ironie // ironija', 'a compliment // Kompliment // kompliment', 'a question // Frage // pitanje'], 0),
    K('word_categorization', [['exaggeration // Übertreibung // pretjerivanje', ['Bin kere söyledim!', 'Gülmekten öldüm.', 'Bir ton ödev verdi.']], ['understatement // Untertreibung // ublažavanje', ['Ufak bir sorun var.', 'Fena değil.']]]),
    Z('fill_blank', 'Hem geç kaldın hem de pastayı düşürdün; bir bu ___! · Sanki ben ___ gibi konuşuyorsun.', ['eksikti :: eksikti,fazlaydı,yoktu', 'bilmiyormuşum :: bilmiyormuşum,biliyorum,bilsem']),
    I('sentence_transformation', 'Make it understatement: "Araba tamamen mahvoldu." → Arabada … bir sorun var. // Untertreibe. // Ublaži.', 'ufak|küçük|ufacık'),
  ],
  rel: 'advanced-idioms rhetorical-devices negation-advanced emphasis-particles emphatic-reduplication mis-gibi',
};
