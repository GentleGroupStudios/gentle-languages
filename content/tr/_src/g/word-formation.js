const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-word-formation', level: 'B2', cat: 'morphology',
  t: 'Word formation: derivational suffixes // Wortbildung: Ableitungssuffixe // Tvorba riječi: tvorbeni nastavci', tr: 'yapım ekleri',
  e: {
    en: `## Root → stem → word
Derivational suffixes (**yapım ekleri**) make new words; inflectional suffixes (**çekim ekleri**: plural, case, person, tense) come after them.
*göz → göz-lük → göz-lük-çü → göz-lük-çü-lük-ler-i*

## Nouns and adjectives
| suffix | meaning | examples |
|---|---|---|
| -lIk | place, tool, abstract | kitaplık, gözlük, iyilik |
| -CI | profession, person, follower | kitapçı, yalancı |
| -lI | having, from | tuzlu, Ankaralı |
| -sIz | without | tuzsuz, evsiz |
| -sAl | relating to | toplumsal, kişisel |
| -(I)m | result of a verb | seçim, ölçüm |
| -GI | thing/result of a verb | sevgi, bilgi, silgi |
| -IcI | doing, -ing | yorucu, öğretici |
| -mAn | person/agent | öğretmen, danışman |

## Verbs
| suffix | meaning | examples |
|---|---|---|
| -lA | do/apply | temizlemek, sulamak |
| -lAş | become, each other | güzelleşmek, mektuplaşmak |
| -Al | become (from adjectives) | azalmak, düzelmek |
| -lAştır | make become | sadeleştirmek, kolaylaştırmak |
| -Ar (colours) | turn … | kararmak, sararmak |

Productive today: *dijitalleşmek, Türkçeleştirmek, kararsızlık*.`,
    de: `## Wurzel → Stamm → Wort
Ableitungssuffixe (yapım ekleri) bilden neue Wörter; Flexionssuffixe folgen danach: *göz → gözlük → gözlükçü → gözlükçülük*.

**Nomen/Adjektive:** -lIk (kitaplık, iyilik), -CI (kitapçı), -lI (tuzlu), -sIz (tuzsuz), -sAl (toplumsal), -(I)m (seçim), -GI (sevgi), -IcI (yorucu), -mAn (öğretmen).

**Verben:** -lA (temizlemek), -lAş (güzelleşmek, mektuplaşmak), -Al (azalmak), -lAştır (sadeleştirmek), -Ar bei Farben (kararmak).`,
    bs: `## Korijen → osnova → riječ
Tvorbeni nastavci (yapım ekleri) prave nove riječi; oblični nastavci dolaze poslije: *göz → gözlük → gözlükçü → gözlükçülük*.

**Imenice/pridjevi:** -lIk (kitaplık, iyilik), -CI (kitapçı), -lI (tuzlu), -sIz (tuzsuz), -sAl (toplumsal), -(I)m (seçim), -GI (sevgi), -IcI (yorucu), -mAn (öğretmen).

**Glagoli:** -lA (temizlemek), -lAş (güzelleşmek, mektuplaşmak), -Al (azalmak), -lAştır (sadeleştirmek), -Ar kod boja (kararmak).`,
  },
  rules: [
    ['Noun/adjective suffixes // Nomen-/Adjektivsuffixe // Imenički/pridjevski nastavci', '-lIk · -CI · -lI · -sIz · -sAl', [
      ['Bu kararsızlık hepimizi yordu.', 'This indecision tired us all. // Diese Unentschlossenheit hat uns erschöpft. // Ova neodlučnost nas je sve iscrpila.'],
    ]],
    ['Verb suffixes // Verbsuffixe // Glagolski nastavci', '-lA · -lAş · -Al · -lAştır', [
      ['Köyler boşalıyor, şehirler kalabalıklaşıyor.', 'Villages are emptying and cities are getting crowded. // Dörfer leeren sich, Städte werden voll. // Sela se prazne, gradovi postaju sve gušći.'],
    ]],
    ['Derivation before inflection // Ableitung vor Flexion // Tvorba prije oblika', 'göz-lük-çü-ler-e', [
      ['Gözlükçülerin çoğu cumartesi açık.', 'Most opticians are open on Saturday. // Die meisten Optiker haben samstags offen. // Većina optičara radi subotom.'],
    ]],
  ],
  mist: [
    ['tuzlusuz', 'tuzsuz', '-lI and -sIz are opposites; don\'t combine. // Gegensätze, nicht kombinieren. // Suprotni su, ne kombinovati.'],
    ['göz-ler-lük', 'gözlükler', 'Derivational suffixes come before plural/case. // Ableitung vor Plural. // Tvorbeni prije množine.'],
    ['azlaşmak', 'azalmak', 'az takes -Al: azalmak. // az → azalmak. // az → azalmak.'],
  ],
  x: [
    M('word_matching', [['iyi + -lIk', 'iyilik'], ['yalan + -CI', 'yalancı'], ['şeker + -sIz', 'şekersiz'], ['kişi + -sAl', 'kişisel']]),
    Z('affix_exercise', 'Bilgi veren kitap öğret___ bir kitaptır. · Fiyatlar her ay çoğ___.', ['ici :: ici,men,li', 'alıyor :: alıyor,laşıyor,lıyor']),
    I('vocabulary_recall', 'Build: "to simplify" (sade + -lAştır + -mAk)', 'sadeleştirmek'),
    C('mc_comprehension', '"Şehirleşme" most likely means… // bedeutet wohl … // vjerovatno znači…', ['urbanisation // Verstädterung // urbanizacija', 'a city map // Stadtplan // plan grada', 'a citizen // Bürger // građanin'], 0),
  ],
  rel: 'derivational-lik derivational-ci derivational-li-siz causative verbal-noun-is',
};
