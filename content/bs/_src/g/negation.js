const { C, I } = require('../h');
module.exports = {
  id: 'bs-g-negation', cat: 'negation',
  t: 'Negation: ne, nisam and double negatives // Verneinung: ne, nisam und doppelte Verneinung // Olumsuzluk: ne, nisam ve çift olumsuzluk',
  e: [
    '**1. ne + verb.** Put *ne* directly before the verb: *Ne govorim turski.* *Ne razumijem.* Clitics then follow *ne* + verb or the first stressed word: *Ne zovem se Tom.*\n\n**2. One-word negatives.** Four common verbs fuse with *ne*:\n\n| verb | negative (ja) | full set |\n|---|---|---|\n| biti | **nisam** | nisam, nisi, nije, nismo, niste, nisu |\n| imati | **nemam** | nemam, nemaš, nema … (Ch. 5) |\n| htjeti | **neću** | neću, nećeš, neće … (Ch. 20) |\n| (there is) | **nema** | Nema hljeba. (Ch. 14) |\n\nThese forms are stressed, so they can stand first: *Nisam umoran.*\n\n**3. Double negation.** Bosnian requires *ne* even with negative words like *nikad* (never), *niko* (nobody), *ništa* (nothing): *Nikad **ne** pijem kahvu.* *Niko **ne** zna.* *Ne razumijem ništa.* — literally “I never don’t drink”. This is correct and obligatory!\n\nThere is no separate “no/not a” word like German *kein*: *Nemam brata.* = I don’t have a brother.',
    '**1. ne + Verb.** *ne* steht direkt vor dem Verb: *Ne govorim turski.* Im Deutschen steht *nicht* oft am Satzende — im Bosnischen nie!\n\n**2. Verschmolzene Formen.** Vier häufige Verben verschmelzen mit *ne*: *biti* → **nisam, nisi, nije, nismo, niste, nisu**; *imati* → **nemam**; *htjeti* → **neću**; „es gibt nicht“ → **nema**. Diese Formen sind betont und können am Satzanfang stehen: *Nisam umoran.*\n\n**3. Doppelte Verneinung.** Mit *nikad* (nie), *niko* (niemand), *ništa* (nichts) steht zusätzlich *ne*: *Nikad **ne** pijem kahvu.* *Niko **ne** zna.* — im Deutschen falsch, im Bosnischen Pflicht!\n\nEin eigenes Wort für *kein* gibt es nicht: *Nemam brata.* = Ich habe keinen Bruder. *Nisam Nijemac.* = Ich bin kein Deutscher.',
    '**1. ne + fiil.** *ne* doğrudan fiilin önüne gelir: *Ne govorim turski.* (Türkçe konuşmuyorum.) Türkçede olumsuzluk fiile eklenen *-me/-ma* ile yapılır; Boşnakçada ise fiilden önce ayrı bir kelimedir.\n\n**2. Kaynaşmış biçimler.** Dört sık fiil *ne* ile birleşir: *biti* → **nisam, nisi, nije, nismo, niste, nisu** (değilim, değilsin …); *imati* → **nemam** (yok); *htjeti* → **neću** (istemem / -meyeceğim); “yok” → **nema**. Bu biçimler vurguludur ve cümleye başlayabilir: *Nisam umoran.* (Yorgun değilim.)\n\n**3. Çift olumsuzluk.** Türkçedeki gibi! *Hiç kimse bilmiyor* der gibi Boşnakçada da *niko* (kimse), *ništa* (hiçbir şey), *nikad* (asla) ile **ne** de kullanılır: *Niko **ne** zna.* (Kimse bilmiyor.) *Nikad **ne** pijem kahvu.* (Asla kahve içmem.)',
  ],
  rules: [
    ['ne before the verb // ne vor dem Verb // ne fiilden önce', 'Ne govorim. Ne znam. Ne razumijemo. // Ne govorim. Ne znam. // Ne govorim. Ne znam.', [['Ne znam gdje je Emir.', 'I don’t know where Emir is. // Ich weiß nicht, wo Emir ist. // Emir’in nerede olduğunu bilmiyorum.']]],
    ['Negative biti // Verneintes biti // Olumsuz biti', 'nisam, nisi, nije, nismo, niste, nisu. // nisam, nisi, nije … // nisam, nisi, nije …', [['To nije moj telefon.', 'That is not my phone. // Das ist nicht mein Handy. // Bu benim telefonum değil.']]],
    ['Double negation // Doppelte Verneinung // Çift olumsuzluk', 'nikad, niko, ništa + ne + verb. // nikad, niko, ništa + ne + Verb. // nikad, niko, ništa + ne + fiil.', [['Ništa ne razumijem.', 'I don’t understand anything. // Ich verstehe nichts. // Hiçbir şey anlamıyorum.']]],
  ],
  mist: [
    ['Ne sam umoran.', 'Nisam umoran.', 'The negative of sam is one word. // Die Verneinung von sam ist ein Wort. // sam’ın olumsuzu tek kelimedir.'],
    ['Govorim ne turski.', 'Ne govorim turski.', 'German speakers: ne goes before the verb, not at the end. // ne steht vor dem Verb, nicht am Ende. // ne fiilden önce gelir.'],
    ['Nikad pijem kahvu.', 'Nikad ne pijem kahvu.', 'English and German speakers: double negation is required. // Doppelte Verneinung ist Pflicht. // Çift olumsuzluk zorunludur.'],
  ],
  x: [
    I('sentence_transformation', 'Make it negative: “Ona je Njemica.” // Verneine: „Ona je Njemica.“ // Olumsuz yapın: “Ona je Njemica.”', 'Ona nije Njemica.|Nije Njemica.|Ona nije Njemica|Nije Njemica'),
    C('correct_sentence_selection', '“Nobody knows.” // „Niemand weiß es.“ // “Kimse bilmiyor.”', ['Niko ne zna.', 'Niko zna.', 'Ne niko zna.'], 0),
  ],
  rel: ['bs-g-biti-present', 'bs-g-imati-nemati', 'bs-g-present-tense'],
};
