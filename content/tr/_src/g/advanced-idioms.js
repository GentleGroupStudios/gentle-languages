const { C, Z, I, K, M } = require('../h');
module.exports = {
  id: 'tr-g-advanced-idioms', level: 'C1', cat: 'vocabulary',
  t: 'Advanced idioms: grammatical flexibility, register and wordplay // Fortgeschrittene Redewendungen // Napredni idiomi', tr: 'İleri düzey deyimler: dilbilgisel esneklik, üslup ve kelime oyunu',
  e: {
    en: `## What can change in an idiom – and what cannot
Turkish idioms (*deyimler*) are mostly **verb phrases**. The verb inflects freely; the fixed words usually do not change.
| slot | flexible? | example |
|---|---|---|
| tense, person, mood | yes | *ayvayı yedik / yiyeceksin / yemeyelim* |
| negation, question | yes | *Küplere binme! Pot mu kırdım?* |
| possessive "owner" | yes – it moves to the person concerned | *ağzım/ağzın/ağzı kulaklarına vardı* |
| case-marked person | yes | *Onun başına çorap ördüler. Bana ağzının payını verdi.* |
| fixed nouns, adjectives | no | ~~*armudu pişir*~~, ~~*büyük devede kulak*~~ |
| word order | mostly no | ~~*kılı tereyağından çekmek*~~ |

## Nominalised and participle forms
Idioms can enter all subordinate forms: *ipe un serdiğini anladım* (-DIk), *pişmiş aşa su katan biri* (-An), *pabucunun dama atılması* (-mA). Similes with *gibi* stay frozen: *dut yemiş bülbül gibi*, *kedi ciğere bakar gibi*.

## Register
- neutral/written: *göz ardı etmek, aslan payı, gözden düşmek*
- colloquial/humorous: *ayvayı yemek, kafayı yemek, eşek şakası*
- old-fashioned/literary: *kırk katır mı kırk satır mı*, *kazan kaldırmak*
Some idioms are coarse or can offend – learn to recognise them before using them.

## Wordplay (headlines, satire, ads)
Writers **revive the literal meaning** of an idiom: *"Leb demeden leblebi zamlandı"* (leblebi = roasted chickpeas), or **swap one word**: *"Pişmiş aşa su değil, zam kattılar."* The pun only works if the reader knows the original.`,
    de: `## Was sich ändert – und was nicht
Das Verb wird frei flektiert (*ayvayı yedik/yiyeceksin*), Verneinung und Frage sind möglich, das Possessiv wandert zur betroffenen Person (*ağzım/ağzı kulaklarına vardı*), die betroffene Person steht im Kasus (*Onun başına çorap ördüler*). Feste Nomen, Adjektive und die Wortfolge bleiben.
## Nominal- und Partizipformen
*ipe un serdiğini, pişmiş aşa su katan biri, pabucunun dama atılması*. Vergleiche mit *gibi* sind erstarrt.
## Register
neutral: *göz ardı etmek, aslan payı*; umgangssprachlich: *ayvayı yemek, eşek şakası*; altmodisch: *kırk katır mı kırk satır mı, kazan kaldırmak*.
## Wortspiel
Wörtliche Bedeutung wiederbeleben (*Leb demeden leblebi zamlandı*) oder ein Wort austauschen.`,
    bs: `## Šta se mijenja – a šta ne
Glagol se slobodno mijenja (*ayvayı yedik/yiyeceksin*), moguće su negacija i pitanje, posesiv ide uz osobu na koju se odnosi (*ağzım/ağzı kulaklarına vardı*), osoba je u padežu (*Onun başına çorap ördüler*). Fiksne imenice, pridjevi i red riječi ostaju.
## Imenički i participski oblici
*ipe un serdiğini, pişmiş aşa su katan biri, pabucunun dama atılması*. Poređenja s *gibi* su okamenjena.
## Registar
neutralno: *göz ardı etmek, aslan payı*; razgovorno: *ayvayı yemek, eşek şakası*; staromodno: *kırk katır mı kırk satır mı, kazan kaldırmak*.
## Igra riječi
Oživljavanje doslovnog značenja (*Leb demeden leblebi zamlandı*) ili zamjena jedne riječi.`,
  },
  rules: [
    ['Inflecting the verb // Verb flektieren // Mijenjanje glagola', 'deyim + çekim', [
      ['Bu sefer ayvayı yemeyelim, planı iyi yapalım.', 'Let\'s not end up in trouble this time – let\'s plan well. // Diesmal nicht reinfallen. // Ovaj put da ne nastradamo, isplanirajmo dobro.'],
    ]],
    ['Moving the possessor // Possessor verschieben // Pomjeranje posjednika', 'ağzı → ağzım / ağzın', [
      ['Haberi duyunca ağzım kulaklarıma vardı.', 'When I heard the news I grinned from ear to ear. // Ich strahlte übers ganze Gesicht. // Kad sam čuo vijest, osmijeh mi je bio od uha do uha.'],
    ]],
    ['Idiom inside a participle // Redewendung im Partizip // Idiom u participu', 'pişmiş aşa su katan', [
      ['Anlaşma imzalanmak üzereyken pişmiş aşa su katan açıklama herkesi şaşırttı.', 'The statement that spoiled things just as the deal was about to be signed surprised everyone. // Die Erklärung, die alles verdarb … // Izjava koja je pokvarila stvar baš kad se sporazum trebao potpisati iznenadila je sve.'],
    ]],
  ],
  mist: [
    ['Armudu pişir, ağzıma düşsün.', 'Armut piş ağzıma düş.', 'Fixed words don\'t change. // Feste Wörter bleiben. // Fiksne riječi se ne mijenjaju.'],
    ['Onun ağzım kulaklarına vardı.', 'Onun ağzı kulaklarına vardı.', 'The possessive agrees with the person. // Possessiv kongruiert. // Posesiv se slaže s osobom.'],
    ['Küplere bindi (in a formal report).', 'Büyük bir öfke duydu / tepki gösterdi.', 'Colloquial idioms don\'t fit formal reports. // Umgangssprachlich. // Razgovorni idiomi ne pašu u formalne izvještaje.'],
  ],
  x: [
    Z('fill_blank', 'Sınav sonucunu görünce ağz___ kulaklarına vardı (o). · Dün toplantıda yine pot ___ (ben).', ['ı :: ı,ım,ın', 'kırdım :: kırdım,kırdı,kırmak']),
    C('correct_sentence_selection', 'Which form is correct? // Welche Form ist korrekt? // Koji oblik je ispravan?', ['Onu kedi ciğere bakar gibi izliyordu.', 'Onu kedi ciğere baktı gibi izliyordu.', 'Onu kediler ciğerlere bakar gibi izliyordu.'], 0),
    K('word_categorization', [['colloquial // umgangssprachlich // razgovorno', ['ayvayı yemek', 'eşek şakası', 'kafayı yemek']], ['neutral / written // neutral // neutralno', ['aslan payı', 'gözden düşmek']]]),
    I('sentence_transformation', 'Turn into a participle phrase: "Biri her zaman ipe un seriyor." → her zaman ipe un … biri // Partizip. // Particip.', 'seren|her zaman ipe un seren biri'),
    M('word_matching', [['devede kulak', 'a drop in the ocean // Tropfen auf den heißen Stein // kap u moru'], ['aslan payı', 'lion\'s share // Löwenanteil // lavovski dio'], ['ayvayı yemek', 'to be in trouble // reinfallen // nastradati'], ['tuzu kuru', 'well-off, unaffected // gut situiert // dobrostojeći, nepogođen']]),
  ],
  rel: 'idioms-deyimler proverbs-atasozleri ottoman-loan-patterns rhetorical-devices register-variation',
};
