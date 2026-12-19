const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-reflexive-reciprocal', level: 'B1', cat: 'verb-voice',
  t: 'Reflexive -(I)n and reciprocal -(I)ş verbs: hazırlanmak, görüşmek, birbirimizi // Reflexive -(I)n- und reziproke -(I)ş-Verben // Povratni -(I)n i uzajamni -(I)ş glagoli', tr: 'dönüşlü ve işteş çatı',
  e: {
    en: `## Reflexive (-(I)n) and reciprocal (-(I)ş) verbs

### 1. Reflexive: doing something to yourself
The suffix **-(I)n** (sometimes **-l**) makes the action turn back to the subject – like German *sich* or Bosnian *se*:
| base | reflexive | meaning |
|---|---|---|
| yıka- (wash) | yıka**n**- | wash oneself |
| giy- (wear) | giy**in**- | get dressed |
| hazırla- (prepare) | hazırla**n**- | get ready |
| süs- (decorate) | süs**len**- | dress up |
| öv- (praise) | öv**ün**- | boast |
| sev- (love) | sev**in**- | be glad |
Not every -(I)n verb is reflexive in meaning, and -(I)n is also a passive suffix (*Kapı açıldı*, *Ev temizlendi*). Many reflexive verbs are simply vocabulary: learn *hazırlanmak, giyinmek, yıkanmak, sevinmek, üzülmek* as words.
For a clear, emphatic "myself", use **kendi**: *Kendimi aynada gördüm.* *Kendine iyi bak.*

### 2. Reciprocal: doing something to each other
The suffix **-(I)ş** expresses **mutual** action (each other / together):
| base | reciprocal | meaning |
|---|---|---|
| gör- | gör**üş**- | see each other, meet, talk |
| anla- | anla**ş**- | understand each other, agree, get on |
| tanı- | tanı**ş**- | get to know each other, meet for the first time |
| barış- | (barış) | make up |
| yaz- | yaz**ış**- | write to each other |
| sarıl- | sarıl**ış**- | hug each other |
| kucakla- | kucakla**ş**- | embrace each other |
The partner is in **-(y)lA**: *Ali'**yle** tanıştım.* – I met Ali. *Annemle her gün görüşüyorum.*

### 3. birbiri: each other
Instead of (or together with) -(I)ş, Turkish uses **birbiri + possessive + case**:
*Birbir**imizi** yıllardır tanıyoruz.* – We've known each other for years.
*Birbir**inize** yardım edin.* – Help each other.
*Birbir**lerine** bakıp güldüler.* – They looked at each other and laughed.
With -(I)ş verbs you don't need birbiri: *Görüştük* already means "we saw each other".

### Some -(I)ş verbs mean "all together"
*Kuşlar ötüşüyor* (the birds are singing together), *çocuklar gülüşüyor* (the children are all laughing).`,
    de: `## Reflexive (-(I)n) und reziproke (-(I)ş) Verben

**1. Reflexiv (sich):** **-(I)n** (manchmal -l): yıkanmak (sich waschen), giyinmek (sich anziehen), hazırlanmak (sich fertig machen), süslenmek (sich schick machen), övünmek (prahlen), sevinmek (sich freuen). -(I)n ist auch Passivsuffix (*Kapı açıldı*). Viele dieser Verben als Vokabeln lernen. Betont „selbst“: **kendi** – *Kendimi aynada gördüm.*

**2. Reziprok (einander):** **-(I)ş**: görüşmek (sich sehen, sprechen), anlaşmak (sich verstehen, sich einigen), tanışmak (sich kennenlernen), yazışmak (sich schreiben), kucaklaşmak (sich umarmen). Partner mit **-(y)lA**: *Ali'yle tanıştım.*

**3. birbiri (einander):** *Birbirimizi yıllardır tanıyoruz.* *Birbirinize yardım edin.* *Birbirlerine bakıp güldüler.* Mit -(I)ş-Verben ist birbiri nicht nötig.

Manche -(I)ş-Verben = „alle zusammen“: *Çocuklar gülüşüyor.*`,
    bs: `## Povratni (-(I)n) i uzajamni (-(I)ş) glagoli

**1. Povratni (se):** **-(I)n** (ponekad -l): yıkanmak (prati se), giyinmek (obući se), hazırlanmak (spremiti se), süslenmek (dotjerati se), övünmek (hvaliti se), sevinmek (radovati se). -(I)n je i nastavak za pasiv (*Kapı açıldı*). Mnoge od ovih glagola učiti kao riječi. Naglašeno „sebe“: **kendi** – *Kendimi aynada gördüm.*

**2. Uzajamni (jedno drugo):** **-(I)ş**: görüşmek (vidjeti se, razgovarati), anlaşmak (razumjeti se, dogovoriti se), tanışmak (upoznati se), yazışmak (dopisivati se), kucaklaşmak (zagrliti se). Partner s **-(y)lA**: *Ali'yle tanıştım.*

**3. birbiri (jedno drugo):** *Birbirimizi yıllardır tanıyoruz.* *Birbirinize yardım edin.* *Birbirlerine bakıp güldüler.* Uz -(I)ş glagole birbiri nije potrebno.

Neki -(I)ş glagoli = „svi zajedno“: *Çocuklar gülüşüyor.*`,
  },
  rules: [
    ['Reflexive -(I)n // Reflexiv // Povratno', 'giyinmek, hazırlanmak, yıkanmak, süslenmek', [
      ['Hızlıca giyinip evden çıktım.', 'I got dressed quickly and left the house. // Ich zog mich schnell an und ging. // Brzo sam se obukao i izašao iz kuće.'],
    ]],
    ['Reciprocal -(I)ş + -(y)lA // Reziprok // Uzajamno', 'tanışmak, görüşmek, anlaşmak, yazışmak', [
      ['Eşimle üniversitede tanıştık.', 'My wife and I met at university. // Meine Frau und ich haben uns an der Uni kennengelernt. // Supruga i ja smo se upoznali na fakultetu.'],
      ['Kardeşimle çok iyi anlaşıyoruz.', 'My brother and I get on very well. // Ich verstehe mich sehr gut mit meinem Bruder. // S bratom se jako dobro slažem.'],
    ]],
    ['birbiri + possessive + case', 'birbirimizi, birbirinize, birbirleriyle', [
      ['Çocuklar birbirleriyle hiç kavga etmiyor.', 'The children never fight with each other. // Die Kinder streiten nie miteinander. // Djeca se nikad ne svađaju međusobno.'],
    ]],
  ],
  mist: [
    ['Ali\'yi tanıştım.', 'Ali\'yle tanıştım.', 'Reciprocal verbs take -(y)lA. // Reziproke Verben mit -(y)lA. // Uzajamni glagoli s -(y)lA.'],
    ['Birbirimizi görüştük.', 'Görüştük. / Birbirimizi gördük.', '-(I)ş already means "each other". // -(I)ş heißt schon „einander“. // -(I)ş već znači „jedno drugo“.'],
    ['Kendimi giyindim.', 'Giyindim.', 'The reflexive suffix already includes "myself". // Das Suffix enthält schon „mich“. // Nastavak već sadrži „se“.'],
  ],
  x: [
    Z('affix_exercise', 'Sabah hızlıca giy___ (ben, past). · Ayşe\'yle geçen yıl tanı___ (biz, past). · Birbir___ yardım etmelisiniz.', ['indim :: indim,dim,iştim', 'ştık :: ştık,dık,ndık', 'inize :: inize,inizi,imize']),
    C('correct_sentence_selection', 'We met at a concert. // Wir haben uns bei einem Konzert kennengelernt. // Upoznali smo se na koncertu.', ['Bir konserde tanıştık.', 'Bir konserde birbirimizi tanıştık.', 'Bir konserde tanındık.'], 0),
    I('sentence_transformation', 'Use birbiri: Ben onu seviyorum, o da beni seviyor. → Biz … // Mit birbiri. // S birbiri.', 'Biz birbirimizi seviyoruz.|Birbirimizi seviyoruz.'),
    M('word_matching', [['giyinmek', 'to get dressed // sich anziehen // obući se'], ['hazırlanmak', 'to get ready // sich fertig machen // spremiti se'], ['anlaşmak', 'to get on / agree // sich verstehen // slagati se'], ['yazışmak', 'to write to each other // sich schreiben // dopisivati se']]),
  ],
  rel: 'reflexive-kendi passive-voice instrumental-ile',
};
