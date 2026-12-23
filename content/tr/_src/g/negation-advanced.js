const { C, Z, I, K, M } = require('../h');
module.exports = {
  id: 'tr-g-negation-advanced', level: 'C1', cat: 'syntax',
  t: 'Nuances of negation: double negation, litotes, rhetorical negatives // Nuancen der Verneinung // Nijanse negacije', tr: 'Olumsuzluğun incelikleri',
  e: {
    en: `## Double negation = (cautious) affirmation
| pattern | literal | real meaning |
|---|---|---|
| *-mAmIş değilim* | I am not someone who hasn't … | I have (actually) … – cautious: *O filmi görmemiş değilim.* |
| *-mAz değil* | it is not that it doesn't … | it does, sometimes: *Haklı olmaz değil.* |
| *-mAyAn yok* | there is no one who doesn't … | everyone: *Bu şarkıyı bilmeyen yok.* |
| *-mAdAn edemem* | I can't do without …ing | I can't help …ing: *Gülmeden edemedim.* |
| *-mAmAk elde değil* | not …ing is not in one's hands | one can't help it: *Kıskanmamak elde değil.* |
| *yok değil* | it is not non-existent | there are some: *Riskleri yok değil.* |

## Litotes (understatement)
*fena değil* (good), *hiç de fena değil* (quite good!), *az buz değil* (a lot), *yabana atılmaz* (not to be sneezed at), *pek parlak değil* (rather poor), *kolay değil* (very hard).

## Rhetorical and pragmatic negatives
- **-mAz mI?** – "of course!": *Olmaz mı! (Of course!)*, *Gelmez mi? Gelir tabii.*, *Bilmez misin?* (you surely know).
- **değil ki** – "it's not as if …": *Çocuk değil ki, kendi karar verir.*
- **-mAsA dA** – even if not / although not: *Gelemesem de seni düşüneceğim.*
- **… şöyle dursun** / **bırakın …-mAyı** – let alone: *Teşekkür etmek şöyle dursun, selam bile vermedi.*
- **değil … bile** – not even: *Bir hafta değil, bir gün bile dayanamaz.*
- **ne … ne (de)** + affirmative verb – neither … nor: *Ne aradı ne de yazdı.*

## Softening a "no"
Turkish speakers often avoid a flat *hayır*: *Pek mümkün görünmüyor.* / *Şu aşamada zor.* / *Bakalım, kısmetse.* / *Çok isterdim ama …*`,
    de: `## Doppelte Verneinung = vorsichtige Bejahung
*-mAmIş değilim* (ich habe durchaus …), *-mAz değil* (kommt schon vor), *-mAyAn yok* (jeder), *-mAdAn edemem* (ich muss einfach …), *-mAmAk elde değil* (man kann nicht anders), *yok değil* (es gibt schon welche).
## Litotes
*fena değil, hiç de fena değil, az buz değil, yabana atılmaz, pek parlak değil, kolay değil*.
## Rhetorische Verneinung
*-mAz mI?* (aber natürlich!), *değil ki* (es ist ja nicht so, dass), *-mAsA dA* (auch wenn nicht), *… şöyle dursun / bırakın … -mAyı* (geschweige denn), *değil … bile* (nicht einmal), *ne … ne (de)* + positives Verb.
## Ein weiches Nein
*Pek mümkün görünmüyor. Şu aşamada zor. Bakalım, kısmetse. Çok isterdim ama …*`,
    bs: `## Dvostruka negacija = oprezna potvrda
*-mAmIş değilim* (zapravo jesam …), *-mAz değil* (dešava se), *-mAyAn yok* (svi), *-mAdAn edemem* (ne mogu a da ne …), *-mAmAk elde değil* (ne može se drugačije), *yok değil* (ima ih).
## Litota
*fena değil, hiç de fena değil, az buz değil, yabana atılmaz, pek parlak değil, kolay değil*.
## Retorička negacija
*-mAz mI?* (pa naravno!), *değil ki* (nije da …), *-mAsA dA* (čak i ako ne), *… şöyle dursun / bırakın … -mAyı* (a kamoli), *değil … bile* (ni … čak), *ne … ne (de)* + potvrdni glagol (uporedi bos. „ni … ni“ s negacijom!).
## Blago „ne“
*Pek mümkün görünmüyor. Şu aşamada zor. Bakalım, kısmetse. Çok isterdim ama …*`,
  },
  rules: [
    ['Cautious affirmation // Vorsichtige Bejahung // Oprezna potvrda', 'V-mAmIş değil', [
      ['Bu konuda hiç düşünmemiş değilim.', 'It\'s not that I haven\'t thought about this at all. // Ich habe durchaus darüber nachgedacht. // Nije da o tome uopće nisam razmišljao.'],
    ]],
    ['Rhetorical -mAz mI // Rhetorisches -mAz mI // Retoričko -mAz mI', 'Olmaz mı!', [
      ['– Bir çay daha alır mısın? – Almaz mıyım!', '– Will you have another tea? – Would I ever say no! // Und ob! // – Hoćeš li još jedan čaj? – Kako da ne!'],
    ]],
    ['Let alone // Geschweige denn // A kamoli', '… şöyle dursun, … bile', [
      ['Özür dilemek şöyle dursun, bir açıklama bile yapmadı.', 'Let alone apologising, he didn\'t even make a statement. // Geschweige denn sich entschuldigen … // A kamoli da se izvini, nije čak ni dao izjavu.'],
    ]],
  ],
  mist: [
    ['Ne aramadı ne de yazmadı.', 'Ne aradı ne de yazdı.', 'With ne … ne the verb is affirmative in standard Turkish (unlike Bosnian ni … ni ne). // Verb positiv. // Glagol je potvrdan.'],
    ['Bu filmi görmemiş değilim = I haven\'t seen it.', '= I have (in fact) seen it.', 'Two negatives make a cautious positive. // Doppelte Verneinung = positiv. // Dvije negacije = potvrda.'],
  ],
  x: [
    M('word_matching', [['Bilmeyen yok.', 'Everyone knows. // Jeder weiß es. // Svi znaju.'], ['Fena değil.', 'Pretty good. // Ganz gut. // Nije loše.'], ['Olmaz mı!', 'Of course! // Natürlich! // Naravno!'], ['Gülmeden edemedim.', 'I couldn\'t help laughing. // Ich musste lachen. // Nisam mogao a da se ne nasmijem.']]),
    Z('fill_blank', 'Ne aradı ne de ___. · Teşekkür etmek şöyle ___, selam bile vermedi.', ['yazdı :: yazdı,yazmadı,yazmaz', 'dursun :: dursun,dursa,durmasın']),
    C('mc_comprehension', '"O konuda haklı olmadığını söyleyemem." means… // bedeutet … // znači…', ['He is (probably) right about that. // Er hat (wohl) recht. // (Vjerovatno) je u pravu.', 'He is wrong. // Er irrt. // Nije u pravu.', 'I don\'t know. // Ich weiß nicht. // Ne znam.'], 0),
    I('sentence_transformation', 'Make a cautious affirmative: Bu kitabı okudum. → Bu kitabı okumamış … // Vorsichtig bejahen. // Oprezno potvrdi.', 'değilim|Bu kitabı okumamış değilim.'),
    K('word_categorization', [['actually positive // eigentlich positiv // zapravo pozitivno', ['fena değil', 'az buz değil', 'yabana atılmaz']], ['actually negative // eigentlich negativ // zapravo negativno', ['pek parlak değil', 'kolay değil']]]),
  ],
  rel: 'verb-negation-me negation-degil correlative-conjunctions hedging-modality concessive-advanced polite-requests',
};
