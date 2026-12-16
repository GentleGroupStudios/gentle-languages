const { C, I } = require('../h');
module.exports = {
  id: 'bs-g-ti-vi', cat: 'pronouns',
  t: 'Informal ti and polite Vi // Informelles ti und höfliches Vi // Samimi ti ve kibar Vi',
  e: [
    'English has one “you”; Bosnian has two:\n\n- **ti** – one person you know well: friends, family, children, classmates. Verb in the 2nd person singular: *Kako **si**? Kako se **zoveš**?*\n- **Vi** – polite “you” to one person (strangers, older people, officials, teachers, customers), and **vi** – “you” to several people. Verb always in the 2nd person **plural**: *Kako **ste**? Kako se **zovete**?*\n\nIn letters and emails the polite form is written with a capital letter: *Hvala **Vam**, Vaš …*\n\nAdjectives and past participles with polite Vi are plural: *Jeste li umorni?* (Are you tired?) — even when speaking to one person.\n\nWho offers ti? Usually the older or higher-ranking person: *Možemo na ti* / *Hajmo na ti* (Let’s use ti). Young people use ti among themselves almost immediately.',
    'Wie im Deutschen gibt es zwei Anredeformen:\n\n- **ti** = *du*: Freunde, Familie, Kinder, Gleichaltrige. Verb in der 2. Person Singular: *Kako **si**? Kako se **zoveš**?*\n- **Vi** = *Sie*: Fremde, Ältere, Beamte, Lehrkräfte, Kunden. Anders als im Deutschen steht das Verb in der **2. Person Plural** (wie *ihr*): *Kako **ste**? Kako se **zovete**?*\n\nIn Briefen schreibt man die höfliche Form groß: *Hvala **Vam**.*\n\nAdjektive und Partizipien stehen beim höflichen Vi im Plural: *Jeste li umorni?* (Sind Sie müde?).\n\nDas Du bietet meist die ältere oder ranghöhere Person an: *Možemo na ti* (Wir können uns duzen). In Bosnien geht man schneller zum ti über als in Deutschland, besonders unter jungen Leuten und Kollegen.',
    'Türkçedeki **sen/siz** ayrımı Boşnakçada da vardır ve neredeyse aynı şekilde kullanılır:\n\n- **ti** = *sen*: arkadaşlar, aile, çocuklar, akranlar. Fiil 2. tekil şahısta: *Kako **si**? Kako se **zoveš**?* (Nasılsın? Adın ne?)\n- **Vi** = *siz*: yabancılar, yaşlılar, memurlar, öğretmenler, müşteriler. Fiil 2. çoğul şahısta: *Kako **ste**? Kako se **zovete**?* (Nasılsınız? Adınız ne?)\n\nMektup ve e-postalarda kibar biçim büyük harfle yazılır: *Hvala **Vam**.*\n\nKibar Vi ile sıfatlar çoğul olur: *Jeste li umorni?* (Yorgun musunuz?).\n\nSen’e geçmeyi genellikle yaşça büyük olan önerir: *Možemo na ti.* Türkiye’deki “hocam”, “abla”, “abi” gibi hitaplar yerine Boşnakçada *profesorice*, *gospođo* gibi seslenme biçimleri kullanılır.',
  ],
  rules: [
    ['Vi takes plural verbs // Vi verlangt Pluralformen // Vi çoğul fiil alır', 'Polite Vi: ste, zovete, živite — even for one person. // Höfliches Vi: ste, zovete, živite — auch bei einer Person. // Kibar Vi: ste, zovete, živite — tek kişi için bile.', [['Odakle ste, gospodine?', 'Where are you from, sir? // Woher kommen Sie? // Nerelisiniz beyefendi?']]],
    ['Capital V in writing // Großes V in Briefen // Yazıda büyük V', 'Vi, Vas, Vam, Vaš are capitalised when addressing one person politely in writing. // Vi, Vas, Vam, Vaš werden in Briefen großgeschrieben. // Yazıda kibar hitapta Vi, Vas, Vam, Vaš büyük harfle yazılır.', [['Hvala Vam na pomoći.', 'Thank you for your help. // Danke für Ihre Hilfe. // Yardımınız için teşekkür ederim.']]],
  ],
  mist: [
    ['Kako si, gospodine?', 'Kako ste, gospodine?', 'Gospodine (sir) is polite, so use Vi. // Bei gospodine sagt man Vi. // gospodine kibar bir hitaptır; Vi kullanın.'],
    ['Vi si umorni.', 'Vi ste umorni.', 'Vi always goes with ste. // Vi immer mit ste. // Vi her zaman ste ile kullanılır.'],
  ],
  x: [
    C('scenario_decision', 'You speak to a police officer. // Du sprichst mit einem Polizisten. // Bir polis memuruyla konuşuyorsunuz.', ['Izvinite, možete li mi pomoći?', 'Hej, možeš li mi pomoći?'], 0),
    I('sentence_transformation', 'Make it polite: “Odakle si?” // Mach es höflich: „Odakle si?“ // Kibar yapın: “Odakle si?”', 'Odakle ste?|Odakle ste Vi?|Odakle ste|Odakle ste Vi'),
  ],
  rel: ['bs-g-personal-pronouns', 'bs-g-vocative'],
};
