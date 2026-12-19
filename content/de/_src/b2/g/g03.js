const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-conditional-clauses', cat: 'conjunctions',
  title: 'Conditions: falls, sofern, vorausgesetzt, es sei denn // Koşullar: falls, sofern, vorausgesetzt, es sei denn // Uslovi: falls, sofern, vorausgesetzt, es sei denn',
  exp: {
    en: `Beyond *wenn*, German has several connectors for **precise conditions** – typical of negotiations, contracts and formal emails.

| connector | meaning | example |
|---|---|---|
| **falls** | in case, if (it happens) | ***Falls** die Lieferung später kommt, informieren wir Sie.* |
| **sofern** | provided that, as long as | *Wir gewähren 3 % Rabatt, **sofern** Sie bis Freitag bestellen.* |
| **vorausgesetzt, (dass)** | on condition that | *Wir liefern morgen, **vorausgesetzt, dass** die Ware heute ankommt.* |
| **unter der Bedingung, dass** | on condition that (formal) | *…, **unter der Bedingung, dass** Sie im Voraus zahlen.* |
| **es sei denn** | unless | *Wir liefern pünktlich, **es sei denn**, es gibt einen Streik.* |
| **im Fall(e) + Gen. / bei + Dat.** | in the event of | ***Im Falle** einer Verspätung … / **Bei** Verspätung …* |

**Word order:**
- *falls, sofern* and *vorausgesetzt, dass* introduce subordinate clauses → verb at the end.
- **es sei denn** is followed by a comma and a **main clause** (verb in position 2) – or by *dass* + verb at the end: *…, es sei denn, es **regnet**. / …, es sei denn, dass es **regnet**.*
- *vorausgesetzt* can also be followed by a main clause: *…, vorausgesetzt, das Wetter **spielt** mit.*

The condition clause can stand first; then the main clause starts with the verb: ***Sofern** nichts dazwischenkommt, **unterschreiben** wir morgen.*

**Nominal style** (more formal): *bei Zahlungsverzug* = *wenn Sie zu spät zahlen*; *im Falle eines Rücktritts* = *falls Sie zurücktreten*.`,
    tr: `*wenn*'in yanında Almancada **kesin koşullar** için başka bağlaçlar da vardır – pazarlıkların, sözleşmelerin ve resmî e-postaların tipik dili.

| bağlaç | anlam | örnek |
|---|---|---|
| **falls** | olur da …-rsa | ***Falls** die Lieferung später kommt, …* — Teslimat gecikirse … |
| **sofern** | -mak şartıyla, -dığı sürece | *…, **sofern** Sie bis Freitag bestellen.* — Cumaya kadar sipariş vermeniz şartıyla. |
| **vorausgesetzt, (dass)** | -mesi koşuluyla | *…, **vorausgesetzt, dass** die Ware heute ankommt.* |
| **unter der Bedingung, dass** | -mesi şartıyla (resmî) | *…, **unter der Bedingung, dass** Sie im Voraus zahlen.* |
| **es sei denn** | meğer ki, -medikçe | *Wir liefern pünktlich, **es sei denn**, es gibt einen Streik.* — Grev olmadıkça zamanında teslim ederiz. |
| **im Fall(e) + Gen. / bei + Dat.** | … durumunda | ***Im Falle** einer Verspätung* — gecikme durumunda |

**Sözcük sırası:**
- *falls, sofern, vorausgesetzt, dass* yan cümle kurar → fiil sonda.
- **es sei denn**'den sonra virgül ve **ana cümle** gelir (fiil 2. konumda): *…, es sei denn, es **regnet**.*

Türkçede koşul genellikle fiile eklenir (*-sa/-se, -mak şartıyla, -medikçe*); Almancada ise bağlaç cümlenin başındadır ve fiilin yerini belirler. Koşul cümlesi başta durursa ana cümle fiille başlar: ***Sofern** nichts dazwischenkommt, **unterschreiben** wir morgen.*`,
    bs: `Osim *wenn*, njemački ima više veznika za **precizne uslove** – tipično za pregovore, ugovore i formalne e-mailove.

| veznik | značenje | primjer |
|---|---|---|
| **falls** | u slučaju da, ako | ***Falls** die Lieferung später kommt, …* — Ako isporuka stigne kasnije, … |
| **sofern** | pod uslovom da, ukoliko | *…, **sofern** Sie bis Freitag bestellen.* — ukoliko naručite do petka. |
| **vorausgesetzt, (dass)** | pod pretpostavkom da | *…, **vorausgesetzt, dass** die Ware heute ankommt.* |
| **unter der Bedingung, dass** | pod uslovom da (formalno) | *…, **unter der Bedingung, dass** Sie im Voraus zahlen.* |
| **es sei denn** | osim ako | *Wir liefern pünktlich, **es sei denn**, es gibt einen Streik.* — Isporučujemo na vrijeme, osim ako ne bude štrajka. |
| **im Fall(e) + gen. / bei + dat.** | u slučaju | ***Im Falle** einer Verspätung* — u slučaju kašnjenja |

**Red riječi:**
- *falls, sofern, vorausgesetzt, dass* uvode zavisnu rečenicu → glagol na kraju.
- Iza **es sei denn** dolazi zarez i **glavna rečenica** (glagol na drugom mjestu): *…, es sei denn, es **regnet**.*

Pažnja: bosansko *osim ako **ne*** ima negaciju, a njemačko *es sei denn* je nema: *…, es sei denn, es gibt Streik* (ne: ~~es gibt keinen Streik~~). Ako uslovna rečenica stoji prva, glavna počinje glagolom: ***Sofern** nichts dazwischenkommt, **unterschreiben** wir morgen.*`,
  },
  rules: [
    ['falls / sofern / vorausgesetzt, dass: verb at the end // falls / sofern / vorausgesetzt, dass: fiil sonda // falls / sofern / vorausgesetzt, dass: glagol na kraju',
     'Subordinate clauses; a preceding clause is followed by the verb of the main clause. // Yan cümlelerdir; önde gelirse ana cümle fiille başlar. // Zavisne rečenice; ako stoje prve, glavna počinje glagolom.',
     [['Falls Sie Fragen haben, rufen Sie mich bitte an.', "If you have any questions, please call me. // Sorunuz olursa lütfen beni arayın. // Ako imate pitanja, molim vas nazovite me."],
      ['Sofern der Kunde zustimmt, beginnen wir im Mai.', "Provided the client agrees, we'll start in May. // Müşteri onaylarsa mayısta başlıyoruz. // Ukoliko klijent pristane, počinjemo u maju."]]],
    ['es sei denn + main clause // es sei denn + ana cümle // es sei denn + glavna rečenica',
     'Means "unless"; no extra negation. // "meğer ki / -medikçe" anlamındadır; ek olumsuzluk yok. // Znači "osim ako"; bez dodatne negacije.',
     [['Der Vertrag verlängert sich automatisch, es sei denn, Sie kündigen schriftlich.', "The contract renews automatically unless you cancel in writing. // Yazılı olarak feshetmedikçe sözleşme otomatik olarak uzar. // Ugovor se automatski produžava, osim ako ga pismeno ne otkažete."]]],
    ['Nominal alternatives: bei, im Falle // Ad alternatifleri: bei, im Falle // Nominalne alternative: bei, im Falle',
     'bei + dative and im Falle + genitive replace a condition clause in formal texts. // Resmî metinlerde bei + datif ve im Falle + genitif koşul cümlesinin yerini alır. // U formalnim tekstovima bei + dativ i im Falle + genitiv zamjenjuju uslovnu rečenicu.',
     [['Bei Zahlung innerhalb von zehn Tagen gewähren wir zwei Prozent Skonto.', "For payment within ten days we grant a two per cent discount. // On gün içinde ödemede yüzde iki indirim veriyoruz. // Za plaćanje u roku od deset dana odobravamo dva posto popusta."]]],
  ],
  mist: [
    ['…, es sei denn, es gibt keinen Streik.', '…, es sei denn, es gibt einen Streik.', 'es sei denn already means "unless" – no extra kein/nicht. // es sei denn zaten "-medikçe" demektir. // es sei denn već znači "osim ako" – bez dodatnog kein/nicht.'],
    ['…, es sei denn, dass es Streik gibt es.', '…, es sei denn, es gibt Streik. / …, es sei denn, dass es Streik gibt.', 'Either main clause or dass + verb at the end. // Ya ana cümle ya da dass + fiil sonda. // Ili glavna rečenica ili dass + glagol na kraju.'],
    ['Sofern Sie bestellen bis Freitag, …', 'Sofern Sie bis Freitag bestellen, …', 'Verb at the end. // Fiil sonda. // Glagol na kraju.'],
  ],
  x: [
    Z('fill_blank', 'Wir halten den Termin ein, ___ es gibt unerwartete Probleme mit dem Zoll.', [['es sei denn', ['es sei denn', 'sofern', 'falls']]]),
    I('sentence_transformation', 'Verbinden Sie mit „sofern“: Wir gewähren 5 % Rabatt. Sie bestellen mindestens 100 Stück.', ['Wir gewähren 5 % Rabatt, sofern Sie mindestens 100 Stück bestellen.', 'Sofern Sie mindestens 100 Stück bestellen, gewähren wir 5 % Rabatt.']),
    I('sentence_transformation', 'Nominalstil mit „bei“: Wenn Sie zu spät zahlen, berechnen wir Zinsen.', ['Bei Zahlungsverzug berechnen wir Zinsen.', 'Bei verspäteter Zahlung berechnen wir Zinsen.']),
    C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Falls Sie Hilfe brauchen, melden Sie sich.', 'Falls Sie brauchen Hilfe, melden Sie sich.', 'Falls Sie Hilfe brauchen, Sie melden sich.'], 0),
  ],
  rel: ['de-g-wenn-clauses', 'de-g-konjunktiv-ii-present', 'de-g-subordinate-clauses'],
},
];
