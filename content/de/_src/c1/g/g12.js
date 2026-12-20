const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-genitive-objects-archaic', cat: 'cases',
  title: 'Genitive objects and literary genitive phrases: Wir gedenken der Opfer. // Genitif nesneler ve edebî genitif kalıplar: Wir gedenken der Opfer. // Genitivni objekti i književni genitivni izrazi: Wir gedenken der Opfer.',
  exp: {
    en: `A small group of German verbs takes an object in the **genitive**. In everyday speech most of them are replaced by prepositional constructions, but in formal, legal and literary texts they are alive.

**1. Verbs with a genitive object**
- *gedenken*: *Wir **gedenken der Opfer**.* (formal commemoration)
- *bedürfen*: *Die Sache **bedarf einer Klärung**.* (= braucht)
- *sich annehmen*: *Sie **nahm sich des Problems an**.* (= kümmerte sich um)
- *sich entsinnen / sich erinnern*: *Ich **entsinne mich dieses Tages** nicht.* (everyday: *an diesen Tag*)
- *sich enthalten*: *Er **enthielt sich der Stimme**.* (abstained)
- *sich rühmen, sich schämen, sich vergewissern, sich bemächtigen*

**2. Legal verbs: accusative person + genitive matter**
*Man **beschuldigte ihn des Diebstahls**.* – *anklagen, bezichtigen, überführen, verdächtigen* follow the same pattern.

**3. Genitive in set expressions**
*guten Mutes sein* (be confident), *des Lebens müde sein*, *eines Tages*, *meines Wissens*, *letzten Endes*, *schweren Herzens*, *unverrichteter Dinge* (without having achieved anything), *der Meinung sein*.

**4. Register**: In conversation these forms sound elevated or ironic. *Ich bedarf eines Kaffees* is funny precisely because it is too formal. Recognise them in texts; use them in formal writing and speeches.`,
    tr: `Az sayıda Almanca fiil **genitif** nesne alır. Gündelik dilde çoğunun yerini edatlı yapılar almıştır, ama resmî, hukuki ve edebî metinlerde hâlâ yaşarlar.

**1. Genitif nesneli fiiller**
- *gedenken*: *Wir gedenken der Opfer.* – Kurbanları anıyoruz.
- *bedürfen*: *Die Sache bedarf einer Klärung.* – Mesele açıklığa kavuşturulmayı gerektiriyor.
- *sich annehmen*: *Sie nahm sich des Problems an.* – Sorunla ilgilendi.
- *sich entsinnen / sich erinnern*: *Ich entsinne mich dieses Tages nicht.* (gündelik: *an diesen Tag*)
- *sich enthalten*: *Er enthielt sich der Stimme.* – Çekimser kaldı.

**2. Hukuki fiiller: kişi akuzatif + konu genitif**
*Man beschuldigte ihn des Diebstahls.* – Onu hırsızlıkla suçladılar. *anklagen, bezichtigen, überführen, verdächtigen* de böyledir.

**3. Kalıplaşmış ifadelerde genitif**
*guten Mutes sein, des Lebens müde sein, eines Tages, meines Wissens, letzten Endes, schweren Herzens, unverrichteter Dinge*.

**4. Üslup**: Konuşmada bu biçimler ağdalı ya da ironik gelir. Metinlerde tanıyın; resmî yazı ve konuşmalarda kullanın.`,
    bs: `Mala grupa njemačkih glagola traži objekat u **genitivu**. U svakodnevnom govoru većinu zamjenjuju prijedložne konstrukcije, ali u formalnim, pravnim i književnim tekstovima i dalje žive.

**1. Glagoli s genitivnim objektom**
- *gedenken*: *Wir gedenken der Opfer.* – Odajemo počast žrtvama.
- *bedürfen*: *Die Sache bedarf einer Klärung.* – Stvar zahtijeva pojašnjenje.
- *sich annehmen*: *Sie nahm sich des Problems an.* – Pozabavila se problemom.
- *sich entsinnen / sich erinnern*: *Ich entsinne mich dieses Tages nicht.* (svakodnevno: *an diesen Tag*)
- *sich enthalten*: *Er enthielt sich der Stimme.* – Bio je suzdržan.

Zanimljivo: i u bosanskom neki glagoli traže genitiv (*sjetiti se nečega, bojati se nečega, stidjeti se nečega*) – logika je slična.

**2. Pravni glagoli: osoba u akuzativu + stvar u genitivu**
*Man beschuldigte ihn des Diebstahls.* – Optužili su ga za krađu. Isto: *anklagen, bezichtigen, überführen, verdächtigen*.

**3. Genitiv u ustaljenim izrazima**
*guten Mutes sein, des Lebens müde sein, eines Tages, meines Wissens, letzten Endes, schweren Herzens, unverrichteter Dinge*.

**4. Registar**: U razgovoru ovi oblici zvuče uzvišeno ili ironično. Prepoznajte ih u tekstovima; koristite ih u formalnom pisanju i govorima.`,
  },
  rules: [
    ['Genitive verbs belong to formal registers // Genitif fiiller resmî üsluba aittir // Genitivni glagoli pripadaju formalnom registru',
     'gedenken, bedürfen, sich annehmen, sich enthalten, sich entsinnen + genitive. // + genitif. // + genitiv.',
     [['Die Gemeinde gedachte der Verstorbenen mit einer Schweigeminute.', 'The community remembered the deceased with a minute of silence. // Topluluk ölenleri bir dakikalık saygı duruşuyla andı. // Zajednica je minutom šutnje odala počast preminulima.']]],
    ['Legal pattern: jemanden einer Sache beschuldigen // Hukuki kalıp // Pravni obrazac',
     'Person in the accusative, offence in the genitive. // Kişi akuzatif, suç genitif. // Osoba u akuzativu, djelo u genitivu.',
     [['Die Angeklagte wurde des Betrugs überführt.', 'The defendant was convicted of fraud. // Sanığın dolandırıcılık yaptığı kanıtlandı. // Optuženoj je dokazana prevara.']]],
  ],
  mist: [
    ['Wir gedenken den Opfern.', 'Wir gedenken der Opfer.', 'gedenken takes the genitive. // gedenken genitif alır. // gedenken traži genitiv.'],
    ['Das bedarf eine Erklärung.', 'Das bedarf einer Erklärung.', 'bedürfen + genitive. // bedürfen + genitif. // bedürfen + genitiv.'],
  ],
  x: [
    Z('fill_blank', 'Am 9. November gedenkt die Stadt ___ Opfer.', [['der', ['der', 'den', 'die']]]),
    Z('fill_blank', 'Der Vorschlag bedarf ___ gründlichen Prüfung.', [['einer', ['einer', 'eine', 'einen']]]),
    M('word_matching', [['guten Mutes sein', 'zuversichtlich sein'], ['schweren Herzens', 'sehr ungern'], ['meines Wissens', 'soweit ich weiß'], ['unverrichteter Dinge', 'ohne Erfolg']]),
    I('sentence_transformation', 'Umgangssprachlich: Ich erinnere mich dieses Gesprächs nicht.', ['Ich erinnere mich nicht an dieses Gespräch.', 'Ich erinnere mich an dieses Gespräch nicht.']),
  ],
  rel: ['de-g-genitive-case', 'de-g-stylistic-registers', 'de-g-nominal-style'],
},
];
