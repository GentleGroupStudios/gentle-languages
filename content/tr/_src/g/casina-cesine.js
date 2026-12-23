const { C, Z, I, K, M } = require('../h');
module.exports = {
  id: 'tr-g-casina-cesine', level: 'C1', cat: 'adverbs',
  t: '-cAsInA and -mIşçAsInA: "as if" // -cAsInA und -mIşçAsInA: „als ob“ // -cAsInA i -mIşçAsInA: „kao da“', tr: '-cAsInA, -mIşçAsInA',
  e: {
    en: `## Form
-cAsInA (= -cA + -sI + -nA) attaches to nouns, adjectives and finite verb forms. It harmonises: **-casına / -cesine / -çasına / -çesine**.

| base | form | meaning |
|---|---|---|
| deli (adj.) | deli**cesine** | madly, like crazy |
| çılgın | çılgın**casına** | wildly |
| aptal | aptal**ca**sına | foolishly |
| uçar (aorist) | uçar**casına** | as if flying |
| bilir | bilir**cesine** | as if he knew |
| görmüş (-mIş) | görmüş**çesine** | as if she had seen |
| hiçbir şey olmamış | olmamış**çasına** | as if nothing had happened |

## Meaning
- **-mIşçAsInA**: "as if (it) had …" – often unreal or ironic: *Hiçbir şey olmamışçasına gülümsedi.*
- **aorist + -cAsInA**: "as if doing / as if it were": *Koşarcasına yürüyordu.* (walking almost running)
- **adjective + -cAsInA**: manner, often intensifying: *delicesine sevmek, çılgıncasına alkışlamak.*

## Register and alternatives
-cAsInA is literary or emphatic. Neutral equivalents: **sanki … gibi**, **-mIş gibi**, **adeta**:
*Hiçbir şey olmamış gibi davrandı.* = *Hiçbir şey olmamışçasına davrandı.* (more literary)
Related: **ölesiye** (to death, extremely): *ölesiye yorgun*.`,
    de: `## Form
-cAsInA an Nomen, Adjektiven und finiten Verbformen, mit Harmonie: -casına / -cesine / -çasına / -çesine.
*delicesine* (wie verrückt) · *uçarcasına* (als ob er flöge) · *bilircesine* (als wüsste er) · *görmüşçesine* (als hätte sie gesehen) · *hiçbir şey olmamışçasına* (als wäre nichts geschehen)

## Bedeutung
- **-mIşçAsInA**: „als ob … hätte“, oft irreal oder ironisch.
- **Aorist + -cAsInA**: „als ob … täte“: *Koşarcasına yürüyordu.*
- **Adjektiv + -cAsInA**: Art und Weise, verstärkend: *delicesine sevmek.*

## Register
Literarisch/emphatisch. Neutral: *sanki … gibi, -mIş gibi, adeta.* Verwandt: *ölesiye* (zu Tode, extrem).`,
    bs: `## Oblik
-cAsInA uz imenice, pridjeve i lične glagolske oblike, s harmonijom: -casına / -cesine / -çasına / -çesine.
*delicesine* (ludo) · *uçarcasına* (kao da leti) · *bilircesine* (kao da zna) · *görmüşçesine* (kao da je vidjela) · *hiçbir şey olmamışçasına* (kao da se ništa nije desilo)

## Značenje
- **-mIşçAsInA**: „kao da je …“, često nestvarno ili ironično.
- **Aorist + -cAsInA**: „kao da radi“: *Koşarcasına yürüyordu.*
- **Pridjev + -cAsInA**: način, pojačano: *delicesine sevmek.*

## Registar
Književno/emfatično. Neutralno: *sanki … gibi, -mIş gibi, adeta.* Srodno: *ölesiye* (na smrt, krajnje).`,
  },
  rules: [
    ['As if it had happened // Als ob es geschehen wäre // Kao da se desilo', 'V-mIş + -çAsInA', [
      ['Bizi yıllardır tanıyormuşçasına sıcak davrandı.', 'She treated us warmly, as if she had known us for years. // Sie war herzlich, als kenne sie uns seit Jahren. // Ponašala se toplo, kao da nas poznaje godinama.'],
    ]],
    ['As if doing // Als ob er täte // Kao da radi', 'V-Ar/-Ir + -cAsInA', [
      ['Rüzgâr, kapıyı kırarcasına çarpıyordu.', 'The wind was banging the door as if to break it. // Der Wind schlug gegen die Tür, als wolle er sie zerbrechen. // Vjetar je udarao u vrata kao da će ih slomiti.'],
    ]],
    ['Manner, intensifying // Art, verstärkend // Način, pojačano', 'ADJ + -cAsInA', [
      ['Seyirciler oyuncuyu çılgıncasına alkışladı.', 'The audience applauded the actor wildly. // Das Publikum applaudierte wie wild. // Publika je ludo aplaudirala glumcu.'],
    ]],
  ],
  mist: [
    ['Hiçbir şey olmamışcasına…', 'Hiçbir şey olmamışçasına…', 'After a voiceless consonant c → ç. // Nach stimmlosem Konsonanten ç. // Iza bezvučnog suglasnika ç.'],
    ['Delicasına seviyorum.', 'Delicesine seviyorum.', 'Front vowel in deli → -cesine. // Vordervokal → -cesine. // Prednji vokal → -cesine.'],
    ['(neutral e-mail) Toplantıya koşarcasına geldim efendim.', 'Toplantıya koşarak geldim.', 'In neutral prose prefer -ArAk or gibi. // Neutral: -ArAk oder gibi. // Neutralno: -ArAk ili gibi.'],
  ],
  x: [
    Z('affix_exercise', 'deli___ · uçar___ · olmamış___ · aptal___', ['cesine :: cesine,casına,çesine', 'casına :: casına,cesine,çasına', 'çasına :: çasına,casına,çesine', 'casına :: casına,cesine,çasına']),
    I('sentence_transformation', 'Literary version: Hiçbir şey duymamış gibi yoluna devam etti. → Hiçbir şey … // Literarisch. // Književno.', 'Hiçbir şey duymamışçasına yoluna devam etti.'),
    M('word_matching', [['delicesine', 'like crazy // wie verrückt // ludo'], ['ölesiye', 'to death // zu Tode // na smrt'], ['koşarcasına', 'almost running // fast rennend // gotovo trčeći'], ['bilircesine', 'as if knowing // als wüsste er // kao da zna']]),
    C('mc_comprehension', '"Bizi görmemişçesine yanımızdan geçti." means… // bedeutet … // znači…', ['He walked past as if he hadn\'t seen us. // Er ging vorbei, als hätte er uns nicht gesehen. // Prošao je pored nas kao da nas nije vidio.', 'He didn\'t see us at all. // Er sah uns nicht. // Uopšte nas nije vidio.', 'He came to see us. // Er kam uns besuchen. // Došao je da nas vidi.'], 0),
    K('word_categorization', [['literary // literarisch // književno', ['olmamışçasına', 'uçarcasına', 'delicesine']], ['neutral // neutral // neutralno', ['olmamış gibi', 'uçar gibi', 'çok']]]),
  ],
  rel: 'mis-gibi similarity-comparison converb-erek emphatic-reduplication',
};
