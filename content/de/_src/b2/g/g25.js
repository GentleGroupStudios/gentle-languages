const { C, Z, I, O, M, K } = require('../../h');

const t3 = (s) => `${s} // ${s} // ${s}`;

module.exports = [
{
  id: 'de-g-noun-suffixes', cat: 'word-formation',
  title: 'Noun suffixes and gender: -heit, -keit, -ung, -schaft, -tum, -nis // İsim ekleri ve cinsiyet: -heit, -keit, -ung, -schaft, -tum, -nis // Imenički sufiksi i rod: -heit, -keit, -ung, -schaft, -tum, -nis',
  exp: {
    en: `Abstract nouns are formed with suffixes – and the **suffix tells you the gender**. A great help for B2 vocabulary!

**Always feminine (die)**
| suffix | from | examples |
|---|---|---|
| **-heit** | adjectives, nouns | *frei → die Frei**heit**, gesund → die Gesund**heit**, Kind → die Kind**heit*** |
| **-keit** | adjectives in -ig, -lich, -bar, -sam | *möglich → die Möglich**keit**, gerecht → die Gerechtig**keit**, einsam → die Einsam**keit*** |
| **-ung** | verbs | *entscheiden → die Entscheid**ung**, bilden → die Bild**ung*** |
| **-schaft** | nouns, adjectives | *Freund → die Freund**schaft**, Gesell- → die Gesell**schaft*** |
| **-ion, -tät, -ik, -ie, -enz/-anz** | foreign words | *die Diskuss**ion**, die Identi**tät**, die Ethik, die Demokrat**ie**, die Toler**anz*** |

**Neuter (das)**
- **-tum**: *das Eigen**tum**, das Wachs**tum*** (exception: *der Irrtum, der Reichtum*)
- **-nis** (often neuter): *das Ergeb**nis**, das Erleb**nis**, das Bedürf**nis*** (but: *die Erlaubnis, die Kenntnis*)
- **-chen / -lein**, nominalized infinitives: *das Mädchen, das Lernen*

**Masculine (der)**
- **-ismus**: *der Optim**ismus***, **-ling**: *der Flüchtling*, **-er** (persons/devices): *der Lehrer*

**Tips**
- -heit vs -keit: adjectives in *-ig, -lich, -bar, -sam, -los* take **-keit** (*Machbar**keit**, Hilflos**igkeit***).
- Some adjectives add *-ig-*: *gerecht → Gerechtigkeit, genau → Genauigkeit*.`,
    tr: `Soyut isimler eklerle türetilir – ve **ek, ismin cinsiyetini söyler**. B2 sözcük dağarcığı için büyük bir yardım!

**Her zaman dişil (die)**
- **-heit**: *frei → die Freiheit* (özgürlük), *gesund → die Gesundheit* (sağlık), *Kind → die Kindheit* (çocukluk)
- **-keit**: -ig, -lich, -bar, -sam sıfatlarından: *möglich → die Möglichkeit* (olanak), *gerecht → die Gerechtigkeit* (adalet), *einsam → die Einsamkeit* (yalnızlık)
- **-ung**: fiillerden: *entscheiden → die Entscheidung* (karar)
- **-schaft**: *Freund → die Freundschaft* (dostluk), *die Gesellschaft* (toplum)
- yabancı ekler **-ion, -tät, -ik, -ie, -enz/-anz**: *die Diskussion, die Identität, die Demokratie, die Toleranz*

**Nötr (das)**
- **-tum**: *das Eigentum* (mülk), *das Wachstum* (büyüme) (istisna: *der Irrtum, der Reichtum*)
- **-nis** (çoğunlukla): *das Ergebnis* (sonuç), *das Erlebnis* (yaşantı) (ama: *die Erlaubnis, die Kenntnis*)
- **-chen/-lein**, isimleşmiş mastarlar: *das Lernen*

**Eril (der)**
- **-ismus**: *der Optimismus*, **-ling**: *der Flüchtling*, **-er**: *der Lehrer*

**İpucu:** -ig, -lich, -bar, -sam, -los ile biten sıfatlar **-keit** alır (*Machbarkeit, Hilflosigkeit*).`,
    bs: `Apstraktne imenice tvore se sufiksima – a **sufiks otkriva rod**. Velika pomoć za vokabular B2!

**Uvijek ženski rod (die)**
- **-heit**: *frei → die Freiheit* (sloboda), *gesund → die Gesundheit* (zdravlje), *Kind → die Kindheit* (djetinjstvo)
- **-keit**: od pridjeva na -ig, -lich, -bar, -sam: *möglich → die Möglichkeit* (mogućnost), *gerecht → die Gerechtigkeit* (pravda), *einsam → die Einsamkeit* (samoća)
- **-ung**: od glagola: *entscheiden → die Entscheidung* (odluka)
- **-schaft**: *Freund → die Freundschaft* (prijateljstvo), *die Gesellschaft* (društvo)
- strani sufiksi **-ion, -tät, -ik, -ie, -enz/-anz**: *die Diskussion, die Identität, die Demokratie, die Toleranz*

**Srednji rod (das)**
- **-tum**: *das Eigentum* (vlasništvo), *das Wachstum* (rast) (izuzetak: *der Irrtum, der Reichtum*)
- **-nis** (uglavnom): *das Ergebnis* (rezultat), *das Erlebnis* (doživljaj) (ali: *die Erlaubnis, die Kenntnis*)
- **-chen/-lein**, poimeničeni infinitivi: *das Lernen*

**Muški rod (der)**
- **-ismus**: *der Optimismus*, **-ling**: *der Flüchtling*, **-er**: *der Lehrer*

**Savjet:** pridjevi na -ig, -lich, -bar, -sam, -los dobijaju **-keit** (*Machbarkeit, Hilflosigkeit*). Zanimljivo: -heit/-keit često odgovaraju bosanskom *-ost* (sloboda → *Freiheit*, mogućnost → *Möglichkeit*).`,
  },
  rules: [
    [t3('-heit / -keit / -ung / -schaft → die'), 'always feminine // her zaman dişil // uvijek ženski rod',
     [['Gerechtigkeit und Freiheit stehen manchmal in Spannung zueinander.', "Justice and freedom are sometimes in tension with each other. // Adalet ve özgürlük bazen birbiriyle gerilim içindedir. // Pravda i sloboda ponekad su u međusobnoj napetosti."]]],
    [t3('-tum / -nis → meist das'), 'mostly neuter // çoğunlukla nötr // uglavnom srednji rod',
     [['Das Ergebnis der Umfrage hat viele überrascht.', "The result of the survey surprised many. // Anketin sonucu birçok kişiyi şaşırttı. // Rezultat ankete iznenadio je mnoge."]]],
    [t3('-ismus / -ling → der'), 'masculine // eril // muški rod',
     [['Ihr Optimismus wirkt ansteckend.', "Her optimism is infectious. // İyimserliği bulaşıcı. // Njen optimizam je zarazan."]]],
  ],
  mist: [
    ['das Freiheit', 'die Freiheit', '-heit → always die. // -heit → her zaman die. // -heit → uvijek die.'],
    ['die Möglichheit', 'die Möglichkeit', 'Adjectives in -lich → -keit. // -lich → -keit. // -lich → -keit.'],
  ],
  x: [
    M('word_matching', [['frei', 'die Freiheit'], ['möglich', 'die Möglichkeit'], ['entscheiden', 'die Entscheidung'], ['Freund', 'die Freundschaft']]),
    C('article_selection', '___ Eigentum', ['das', 'die', 'der'], 0),
    Z('affix_exercise', 'die Gerechtig___, die Gesund___, die Bild___', [['keit', ['keit', 'heit', 'ung']], ['heit', ['heit', 'keit', 'ung']], ['ung', ['ung', 'heit', 'schaft']]]),
    K('word_categorization', [['die', ['Toleranz', 'Identität', 'Einsamkeit']], ['das', ['Ergebnis', 'Wachstum', 'Erlebnis']], ['der', ['Optimismus', 'Irrtum']]]),
  ],
  rel: ['de-g-nominalization', 'de-g-noun-gender', 'de-g-word-formation-adjectives'],
},
];
