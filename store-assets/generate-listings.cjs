// Generates the store listing drafts (store-assets/{ios,android}/{lang}/listing.md) and enforces store length limits.
//   node store-assets/generate-listings.cjs
//
// DRAFTS: every text below still needs a check by a native speaker of that language before upload.
// Claims must stay true to the build being submitted (STORE_RELEASE_CHECKLIST.md §7). Numbers come from
// `scripts/content/build.ts` output (1,410 lessons per course, 4,478–5,795 words per course, 70 exercise types
// in packages/shared-types/src/exercise-types.ts).
//
// `desc` is the main description. It is true for a build WITHOUT the optional providers (no AI tutor, no cloud
// speech, no subscription). The `optional` blocks may be appended only if the matching feature is live in the
// submitted build:
//   ai       -> Ai:Provider=anthropic + Ai:ApiKey on the server (AI tutor, role-play, writing feedback)
//   speech   -> Speech:Provider=azure + Speech:Key/Region on the server (pronunciation feedback, neural voices)
//   premium  -> Billing:MonetizationEnabled=true + RevenueCat keys + store products (paid subscription)
// The script checks that `desc` + all optional blocks together still fit into 4,000 characters.
const fs = require('fs');
const path = require('path');

const L = {
  en: {
    name: 'Gentlingo: Learn Languages',
    subtitle: 'Calm daily lessons, A1 to C1',
    promo: 'English, German, Turkish, Bosnian, Spanish or French: learn any of them from any other, with every explanation in the language you already speak.',
    short: '6 languages, A1 to C1: short lessons, smart reviews, explained in your language',
    keywords: 'german,english,turkish,bosnian,spanish,french,vocabulary,grammar,cefr,flashcards,speak,study',
    whatsNew: 'Welcome to Gentlingo! Our first release brings six languages, 30 language pairs, full A1–C1 courses, spaced-repetition reviews and offline learning. We would love to hear what you think.',
    desc: `Gentlingo is the calm way to learn a new language. Short lessons, smart reviews and plenty of practice take you step by step from your very first words (A1) to confident, nuanced language (C1). No ads. No pressure.

LEARN FROM THE LANGUAGE YOU ALREADY SPEAK
• Six languages: English, German, Turkish, Bosnian, Spanish and French
• Learn any of them from any other: 30 language pairs
• The app and every explanation, hint and translation appear in your language

A CLEAR PATH FROM A1 TO C1
• 1,410 lessons per course, organized by CEFR level, chapter and unit
• Short lessons with a clear goal fit into any day
• Not sure where to start? A placement test suggests your level

PRACTICE THAT FEELS GOOD
• 70 exercise types: flashcards, gap fills, sentence building, matching, dictation, listening and more
• Grammar explained simply, with clear examples
• Everyday dialogues, reading texts and listening practice
• Mistakes are explained, not punished, and collected so you can practise them again

WORDS THAT STAY
• Spaced repetition (FSRS) brings each word back just before you would forget it
• Over 4,000 words per course, with example sentences
• Save favourites and build your own word lists

GENTLE MOTIVATION
• Daily goal, streaks, XP and achievements
• Clear statistics show how far you have come
• Reminders only if you want them

LEARN ANYWHERE
• Start right away as a guest and create an account later; your progress comes with you
• Download chapters and keep learning offline; your progress syncs when you are back online

YOUR DATA STAYS YOURS
• No ads, and your data is never sold
• Export or delete your data at any time in the app

Good to know: our courses are new and we keep refining them. Certificates in the app confirm completed in-app assessments; they are not official language qualifications.`,
    optional: {
      ai: `AI TUTOR
• Chat and role-play everyday situations with an AI tutor that adapts to your level
• Get friendly feedback on your writing
(Internet connection required; daily limits apply.)`,
      speech: `SPEAK WITH CONFIDENCE
• Record yourself and get pronunciation feedback (for supported languages)
• Listen to natural-sounding voices`,
      premium: `GENTLINGO PREMIUM (OPTIONAL)
Learning stays available without a subscription. Premium adds unlimited offline chapters and higher daily AI limits. Payment is charged to your Apple ID or Google account. The subscription renews automatically unless cancelled at least 24 hours before the end of the current period; manage or cancel it in your store account settings.`,
    },
  },

  de: {
    name: 'Gentlingo: Sprachen lernen',
    subtitle: 'Ruhig lernen von A1 bis C1',
    promo: 'Englisch, Deutsch, Türkisch, Bosnisch, Spanisch oder Französisch: Lerne jede Sprache aus jeder anderen heraus – mit allen Erklärungen in deiner Sprache.',
    short: '6 Sprachen von A1 bis C1: kurze Lektionen, kluge Wiederholung, in deiner Sprache',
    keywords: 'englisch,deutsch,türkisch,bosnisch,spanisch,französisch,vokabeln,grammatik,ger,karteikarten',
    whatsNew: 'Willkommen bei Gentlingo! Die erste Version bringt sechs Sprachen, 30 Sprachkombinationen, vollständige Kurse von A1 bis C1, verteilte Wiederholung und Offline-Lernen. Wir freuen uns auf dein Feedback.',
    desc: `Gentlingo ist der entspannte Weg zu einer neuen Sprache. Kurze Lektionen, kluge Wiederholungen und viel Übung führen dich Schritt für Schritt von den ersten Wörtern (A1) bis zu sicherer, nuancierter Sprache (C1). Ohne Werbung. Ohne Druck.

LERNE AUS DER SPRACHE, DIE DU SCHON SPRICHST
• Sechs Sprachen: Englisch, Deutsch, Türkisch, Bosnisch, Spanisch und Französisch
• Lerne jede davon aus jeder anderen: 30 Sprachkombinationen
• Die App und alle Erklärungen, Tipps und Übersetzungen erscheinen in deiner Sprache

EIN KLARER WEG VON A1 BIS C1
• 1.410 Lektionen pro Kurs, geordnet nach GER-Niveau, Kapitel und Einheit
• Kurze Lektionen mit klarem Ziel passen in jeden Tag
• Du weißt nicht, wo du anfangen sollst? Ein Einstufungstest schlägt dir dein Niveau vor

ÜBEN, DAS SPASS MACHT
• 70 Übungsarten: Karteikarten, Lückentexte, Satzbau, Zuordnen, Diktat, Hörverstehen und mehr
• Grammatik einfach erklärt, mit klaren Beispielen
• Alltagsdialoge, Lesetexte und Hörübungen
• Fehler werden erklärt, nicht bestraft – und gesammelt, damit du sie gezielt wiederholen kannst

WÖRTER, DIE HÄNGEN BLEIBEN
• Verteiltes Wiederholen (FSRS) holt jedes Wort zurück, kurz bevor du es vergessen würdest
• Über 4.000 Wörter pro Kurs, mit Beispielsätzen
• Speichere Favoriten und lege eigene Wortlisten an

SANFTE MOTIVATION
• Tagesziel, Serien, XP und Erfolge
• Übersichtliche Statistiken zeigen, wie weit du schon bist
• Erinnerungen nur, wenn du sie möchtest

LERNEN, WO DU WILLST
• Sofort als Gast starten und später ein Konto anlegen – dein Fortschritt bleibt erhalten
• Kapitel herunterladen und offline weiterlernen; dein Fortschritt wird synchronisiert, sobald du wieder online bist

DEINE DATEN GEHÖREN DIR
• Keine Werbung, und deine Daten werden nie verkauft
• Exportiere oder lösche deine Daten jederzeit in der App

Gut zu wissen: Unsere Kurse sind neu und werden laufend verfeinert. Zertifikate in der App bestätigen abgeschlossene In-App-Tests; sie sind keine offiziellen Sprachnachweise.`,
    optional: {
      ai: `KI-TUTOR
• Chatte und spiele Alltagssituationen mit einem KI-Tutor durch, der sich deinem Niveau anpasst
• Erhalte freundliches Feedback zu deinen Texten
(Internetverbindung erforderlich; es gelten Tageslimits.)`,
      speech: `SICHER SPRECHEN
• Nimm dich auf und erhalte Feedback zu deiner Aussprache (für unterstützte Sprachen)
• Höre natürlich klingende Stimmen`,
      premium: `GENTLINGO PREMIUM (OPTIONAL)
Lernen bleibt auch ohne Abo möglich. Premium bietet unbegrenzt viele Offline-Kapitel und höhere tägliche KI-Limits. Die Zahlung erfolgt über deine Apple-ID bzw. dein Google-Konto. Das Abo verlängert sich automatisch, wenn es nicht mindestens 24 Stunden vor Ende des aktuellen Zeitraums gekündigt wird; verwalten oder kündigen kannst du es in den Einstellungen deines Store-Kontos.`,
    },
  },

  tr: {
    name: 'Gentlingo: Dil Öğren',
    subtitle: 'A1’den C1’e sakin dersler',
    promo: 'İngilizce, Almanca, Türkçe, Boşnakça, İspanyolca veya Fransızca: Hepsini birbirinden öğrenin, tüm açıklamalar zaten konuştuğunuz dilde.',
    short: 'A1’den C1’e 6 dil: kısa dersler, akıllı tekrar, açıklamalar kendi dilinizde',
    keywords: 'almanca,ingilizce,ispanyolca,fransızca,boşnakça,kelime,dilbilgisi,kelime kartı,konuşma',
    whatsNew: 'Gentlingo’ya hoş geldiniz! İlk sürümde altı dil, 30 dil çifti, A1’den C1’e eksiksiz kurslar, aralıklı tekrar ve çevrimdışı öğrenme sizi bekliyor. Görüşlerinizi duymak isteriz.',
    desc: `Gentlingo, yeni bir dili sakin bir şekilde öğrenmenin yolu. Kısa dersler, akıllı tekrarlar ve bol alıştırma sizi ilk kelimelerinizden (A1) akıcı ve incelikli bir dil seviyesine (C1) adım adım taşır. Reklam yok. Baskı yok.

ZATEN KONUŞTUĞUNUZ DİLDEN ÖĞRENİN
• Altı dil: İngilizce, Almanca, Türkçe, Boşnakça, İspanyolca ve Fransızca
• Her birini diğerlerinden herhangi biriyle öğrenin: 30 dil çifti
• Uygulama ve tüm açıklamalar, ipuçları ve çeviriler sizin dilinizde

A1’DEN C1’E NET BİR YOL
• Her kursta CEFR seviyesine, bölüme ve üniteye göre düzenlenmiş 1.410 ders
• Net hedefli kısa dersler her güne sığar
• Nereden başlayacağınızdan emin değil misiniz? Seviye testi size uygun seviyeyi önerir

KEYİFLİ ALIŞTIRMALAR
• 70 alıştırma türü: kelime kartları, boşluk doldurma, cümle kurma, eşleştirme, dikte, dinleme ve daha fazlası
• Basitçe anlatılan dilbilgisi ve açık örnekler
• Günlük hayattan diyaloglar, okuma metinleri ve dinleme alıştırmaları
• Hatalar cezalandırılmaz, açıklanır ve tekrar çalışabilmeniz için bir araya toplanır

AKILDA KALAN KELİMELER
• Aralıklı tekrar (FSRS) her kelimeyi tam unutmak üzereyken karşınıza çıkarır
• Her kursta örnek cümleli 4.000’den fazla kelime
• Favorilerinizi kaydedin ve kendi kelime listelerinizi oluşturun

NAZİK MOTİVASYON
• Günlük hedef, seriler, XP ve başarılar
• Anlaşılır istatistikler ne kadar ilerlediğinizi gösterir
• Hatırlatmalar yalnızca isterseniz

HER YERDE ÖĞRENİN
• Hemen misafir olarak başlayın, hesabı sonra oluşturun; ilerlemeniz sizinle gelir
• Bölümleri indirin ve çevrimdışı öğrenmeye devam edin; tekrar çevrimiçi olduğunuzda ilerlemeniz senkronize edilir

VERİLERİNİZ SİZİN
• Reklam yok, verileriniz asla satılmaz
• Verilerinizi istediğiniz zaman uygulamadan dışa aktarın veya silin

Bilmekte fayda var: Kurslarımız yeni ve sürekli geliştiriliyor. Uygulamadaki sertifikalar, uygulama içi değerlendirmelerin tamamlandığını gösterir; resmî dil yeterlilik belgesi değildir.`,
    optional: {
      ai: `YAPAY ZEKÂ ÖĞRETMENİ
• Seviyenize uyum sağlayan bir yapay zekâ öğretmeniyle sohbet edin ve günlük durumları canlandırın
• Yazdıklarınız hakkında nazik geri bildirim alın
(İnternet bağlantısı gerekir; günlük kullanım sınırları geçerlidir.)`,
      speech: `KENDİNİZDEN EMİN KONUŞUN
• Sesinizi kaydedin ve telaffuzunuz hakkında geri bildirim alın (desteklenen dillerde)
• Doğal sesli seslendirmeleri dinleyin`,
      premium: `GENTLINGO PREMIUM (İSTEĞE BAĞLI)
Abonelik olmadan da öğrenmeye devam edebilirsiniz. Premium sınırsız çevrimdışı bölüm ve daha yüksek günlük yapay zekâ sınırları sunar. Ödeme Apple Kimliğinizden veya Google hesabınızdan alınır. Abonelik, mevcut dönemin bitiminden en az 24 saat önce iptal edilmezse otomatik olarak yenilenir; mağaza hesabı ayarlarınızdan yönetebilir veya iptal edebilirsiniz.`,
    },
  },

  bs: {
    name: 'Gentlingo: Učite jezike',
    subtitle: 'Mirno učenje od A1 do C1',
    promo: 'Engleski, njemački, turski, bosanski, španski ili francuski: učite bilo koji od njih iz bilo kojeg drugog, uz sva objašnjenja na jeziku koji već govorite.',
    short: '6 jezika od A1 do C1: kratke lekcije i pametno ponavljanje, na vašem jeziku',
    keywords: 'njemački,engleski,turski,španski,francuski,riječi,gramatika,kartice,vokabular,govor',
    whatsNew: 'Dobro došli u Gentlingo! Prva verzija donosi šest jezika, 30 jezičkih kombinacija, kompletne kurseve od A1 do C1, ponavljanje u razmacima i učenje bez interneta. Radujemo se vašim utiscima.',
    desc: `Gentlingo je smiren način da naučite novi jezik. Kratke lekcije, pametna ponavljanja i mnogo vježbe vode vas korak po korak od prvih riječi (A1) do sigurnog, bogatog izražavanja (C1). Bez reklama. Bez pritiska.

UČITE IZ JEZIKA KOJI VEĆ GOVORITE
• Šest jezika: engleski, njemački, turski, bosanski, španski i francuski
• Učite bilo koji od njih iz bilo kojeg drugog: 30 jezičkih kombinacija
• Aplikacija i sva objašnjenja, savjeti i prijevodi su na vašem jeziku

JASAN PUT OD A1 DO C1
• 1.410 lekcija po kursu, poredanih po nivoima ZEROJ-a, poglavljima i cjelinama
• Kratke lekcije s jasnim ciljem stanu u svaki dan
• Ne znate odakle početi? Test za određivanje nivoa predložit će vam nivo

VJEŽBANJE KOJE PRIJA
• 70 vrsta vježbi: kartice, popunjavanje praznina, slaganje rečenica, povezivanje, diktat, slušanje i još mnogo toga
• Gramatika objašnjena jednostavno, s jasnim primjerima
• Svakodnevni dijalozi, tekstovi za čitanje i vježbe slušanja
• Greške se objašnjavaju, a ne kažnjavaju, i čuvaju se da ih možete ponovo vježbati

RIJEČI KOJE OSTAJU U PAMĆENJU
• Ponavljanje u razmacima (FSRS) vraća svaku riječ upravo prije nego što biste je zaboravili
• Više od 4.000 riječi po kursu, s primjerima rečenica
• Sačuvajte omiljene riječi i napravite vlastite liste

NJEŽNA MOTIVACIJA
• Dnevni cilj, nizovi, XP i dostignuća
• Pregledna statistika pokazuje koliko ste napredovali
• Podsjetnici samo ako ih želite

UČITE GDJE GOD STE
• Počnite odmah kao gost, a račun napravite kasnije; vaš napredak ide s vama
• Preuzmite poglavlja i nastavite učiti bez interneta; napredak se sinhronizuje kada ponovo budete online

VAŠI PODACI SU VAŠI
• Bez reklama, a vaši podaci se nikada ne prodaju
• Izvezite ili izbrišite svoje podatke u bilo kojem trenutku u aplikaciji

Dobro je znati: naši kursevi su novi i stalno ih usavršavamo. Certifikati u aplikaciji potvrđuju završene provjere u aplikaciji; nisu zvanične jezičke kvalifikacije.`,
    optional: {
      ai: `AI TUTOR
• Razgovarajte i uvježbavajte svakodnevne situacije s AI tutorom koji se prilagođava vašem nivou
• Dobijte ljubaznu povratnu informaciju o svom pisanju
(Potrebna je internetska veza; vrijede dnevna ograničenja.)`,
      speech: `GOVORITE SIGURNO
• Snimite se i dobijte povratnu informaciju o izgovoru (za podržane jezike)
• Slušajte glasove prirodnog zvuka`,
      premium: `GENTLINGO PREMIUM (OPCIONALNO)
Učenje ostaje dostupno i bez pretplate. Premium donosi neograničen broj poglavlja za učenje bez interneta i veća dnevna AI ograničenja. Plaćanje se naplaćuje preko vašeg Apple ID-a ili Google računa. Pretplata se automatski obnavlja ako se ne otkaže najmanje 24 sata prije kraja tekućeg perioda; upravljati njome ili je otkazati možete u postavkama računa u trgovini.`,
    },
  },

  es: {
    name: 'Gentlingo: Aprende idiomas',
    subtitle: 'Aprende con calma, A1 a C1',
    promo: 'Inglés, alemán, turco, bosnio, español o francés: aprende cualquiera de ellos desde cualquier otro, con todas las explicaciones en el idioma que ya hablas.',
    short: '6 idiomas del A1 al C1: lecciones breves y repasos inteligentes, en tu idioma',
    keywords: 'inglés,alemán,francés,turco,bosnio,vocabulario,gramática,mcer,tarjetas,hablar,estudiar',
    whatsNew: '¡Te damos la bienvenida a Gentlingo! La primera versión trae seis idiomas, 30 combinaciones, cursos completos del A1 al C1, repaso espaciado y aprendizaje sin conexión. Nos encantará conocer tu opinión.',
    desc: `Gentlingo es la forma tranquila de aprender un idioma nuevo. Lecciones breves, repasos inteligentes y mucha práctica te llevan paso a paso desde tus primeras palabras (A1) hasta un idioma seguro y lleno de matices (C1). Sin anuncios. Sin presión.

APRENDE DESDE EL IDIOMA QUE YA HABLAS
• Seis idiomas: inglés, alemán, turco, bosnio, español y francés
• Aprende cualquiera de ellos desde cualquier otro: 30 combinaciones
• La aplicación y todas las explicaciones, pistas y traducciones, en tu idioma

UN CAMINO CLARO DEL A1 AL C1
• 1410 lecciones por curso, ordenadas por nivel del MCER, capítulo y unidad
• Lecciones breves con un objetivo claro que caben en cualquier día
• ¿No sabes por dónde empezar? Una prueba de nivel te sugiere el tuyo

PRÁCTICA QUE SIENTA BIEN
• 70 tipos de ejercicios: tarjetas, huecos, construcción de frases, emparejar, dictados, comprensión auditiva y mucho más
• Gramática explicada de forma sencilla, con ejemplos claros
• Diálogos cotidianos, textos de lectura y ejercicios de escucha
• Los errores se explican, no se castigan, y se guardan para que puedas practicarlos de nuevo

PALABRAS QUE SE QUEDAN
• El repaso espaciado (FSRS) te devuelve cada palabra justo antes de que la olvides
• Más de 4000 palabras por curso, con frases de ejemplo
• Guarda tus favoritas y crea tus propias listas de palabras

MOTIVACIÓN SIN AGOBIOS
• Objetivo diario, rachas, XP y logros
• Estadísticas claras que muestran cuánto has avanzado
• Recordatorios solo si los quieres

APRENDE DONDE QUIERAS
• Empieza ahora como invitado y crea tu cuenta más tarde; tu progreso te acompaña
• Descarga capítulos y sigue aprendiendo sin conexión; tu progreso se sincroniza al volver a estar en línea

TUS DATOS SON TUYOS
• Sin anuncios, y nunca vendemos tus datos
• Exporta o elimina tus datos cuando quieras desde la aplicación

Conviene saber: nuestros cursos son nuevos y los seguimos mejorando. Los certificados de la aplicación confirman evaluaciones completadas dentro de ella; no son titulaciones oficiales de idiomas.`,
    optional: {
      ai: `TUTOR CON IA
• Conversa y practica situaciones cotidianas con un tutor de IA que se adapta a tu nivel
• Recibe comentarios amables sobre lo que escribes
(Requiere conexión a internet; se aplican límites diarios.)`,
      speech: `HABLA CON CONFIANZA
• Grábate y recibe comentarios sobre tu pronunciación (en los idiomas compatibles)
• Escucha voces de sonido natural`,
      premium: `GENTLINGO PREMIUM (OPCIONAL)
Puedes seguir aprendiendo sin suscripción. Premium añade capítulos sin conexión ilimitados y límites diarios de IA más altos. El pago se carga a tu ID de Apple o a tu cuenta de Google. La suscripción se renueva automáticamente salvo que la canceles al menos 24 horas antes de que termine el periodo actual; puedes gestionarla o cancelarla en los ajustes de tu cuenta de la tienda.`,
    },
  },

  fr: {
    name: 'Gentlingo – Cours de langues',
    subtitle: 'Apprendre en douceur, A1 à C1',
    promo: 'Anglais, allemand, turc, bosnien, espagnol ou français : apprenez chacune de ces langues depuis n’importe quelle autre, avec toutes les explications dans votre langue.',
    short: '6 langues du A1 au C1 : leçons courtes, révisions malines, dans votre langue',
    keywords: 'anglais,allemand,espagnol,turc,bosnien,vocabulaire,grammaire,cecrl,cartes,parler,apprendre',
    whatsNew: 'Bienvenue sur Gentlingo ! Cette première version propose six langues, 30 combinaisons, des cours complets du A1 au C1, la répétition espacée et l’apprentissage hors ligne. Votre avis nous intéresse.',
    desc: `Gentlingo, c’est la façon sereine d’apprendre une nouvelle langue. Des leçons courtes, des révisions intelligentes et beaucoup de pratique vous mènent pas à pas de vos premiers mots (A1) à une langue sûre et nuancée (C1). Sans publicité. Sans pression.

APPRENEZ DEPUIS LA LANGUE QUE VOUS PARLEZ DÉJÀ
• Six langues : anglais, allemand, turc, bosnien, espagnol et français
• Apprenez chacune depuis n’importe quelle autre : 30 combinaisons
• L’application et toutes les explications, indices et traductions s’affichent dans votre langue

UN PARCOURS CLAIR DU A1 AU C1
• 1 410 leçons par cours, classées par niveau du CECRL, chapitre et unité
• Des leçons courtes avec un objectif clair, faciles à caser dans votre journée
• Vous ne savez pas par où commencer ? Un test de positionnement vous propose votre niveau

UNE PRATIQUE AGRÉABLE
• 70 types d’exercices : cartes mémoire, textes à trous, construction de phrases, associations, dictées, écoute et bien plus
• Une grammaire expliquée simplement, avec des exemples clairs
• Des dialogues du quotidien, des textes à lire et des exercices d’écoute
• Les erreurs sont expliquées, pas sanctionnées, et regroupées pour que vous puissiez les retravailler

DES MOTS QUI RESTENT
• La répétition espacée (FSRS) vous repropose chaque mot juste avant que vous ne l’oubliiez
• Plus de 4 000 mots par cours, avec des phrases d’exemple
• Enregistrez vos favoris et créez vos propres listes de mots

UNE MOTIVATION EN DOUCEUR
• Objectif quotidien, séries, XP et succès
• Des statistiques claires montrent le chemin parcouru
• Des rappels uniquement si vous le souhaitez

APPRENEZ PARTOUT
• Commencez tout de suite en tant qu’invité et créez un compte plus tard : votre progression vous suit
• Téléchargez des chapitres et continuez hors ligne ; votre progression se synchronise dès votre retour en ligne

VOS DONNÉES VOUS APPARTIENNENT
• Pas de publicité, et vos données ne sont jamais vendues
• Exportez ou supprimez vos données à tout moment dans l’application

Bon à savoir : nos cours sont récents et nous les améliorons en continu. Les certificats de l’application attestent des évaluations réussies dans l’application ; ce ne sont pas des diplômes de langue officiels.`,
    optional: {
      ai: `TUTEUR IA
• Discutez et jouez des situations du quotidien avec un tuteur IA qui s’adapte à votre niveau
• Recevez des retours bienveillants sur vos textes
(Connexion internet nécessaire ; des limites quotidiennes s’appliquent.)`,
      speech: `PARLEZ AVEC ASSURANCE
• Enregistrez-vous et recevez des retours sur votre prononciation (pour les langues prises en charge)
• Écoutez des voix au son naturel`,
      premium: `GENTLINGO PREMIUM (FACULTATIF)
Vous pouvez continuer à apprendre sans abonnement. Premium ajoute des chapitres hors ligne illimités et des limites quotidiennes d’IA plus élevées. Le paiement est débité de votre identifiant Apple ou de votre compte Google. L’abonnement se renouvelle automatiquement s’il n’est pas résilié au moins 24 heures avant la fin de la période en cours ; vous pouvez le gérer ou le résilier dans les réglages de votre compte de la boutique.`,
    },
  },
};

const limits = { name: 30, subtitle: 30, promo: 170, short: 80, desc: 4000, whatsNew: 500 };
const optionalTitles = {
  ai: 'Only if the AI tutor is enabled (Ai:Provider=anthropic + API key)',
  speech: 'Only if cloud speech is enabled (Speech:Provider=azure + key/region)',
  premium: 'Only if subscriptions are sold (Billing:MonetizationEnabled=true + RevenueCat + store products)',
};
const dir = __dirname;
const chars = (s) => [...s].length;
const problems = [];
for (const [lang, t] of Object.entries(L)) {
  for (const [k, max] of Object.entries(limits)) if (chars(t[k]) > max) problems.push(`${lang}.${k} is ${chars(t[k])} > ${max}`);
  const full = [t.desc, ...Object.values(t.optional)].join('\n\n');
  if (chars(full) > 4000) problems.push(`${lang}: description + all optional blocks is ${chars(full)} > 4000`);
  if (Buffer.byteLength(t.keywords) > 100) problems.push(`${lang}.keywords is ${Buffer.byteLength(t.keywords)} bytes > 100`);
  const nameWords = t.name.toLowerCase().split(/[\s:–-]+/).filter((w) => w.length > 2);
  for (const kw of t.keywords.split(',')) {
    if (kw !== kw.trim() || !kw) problems.push(`${lang}.keywords: empty entry or spaces around commas`);
    if (nameWords.includes(kw.trim().toLowerCase())) problems.push(`${lang}.keywords repeats a word from the app name: ${kw}`);
  }
  if (/gentlingo/i.test(t.keywords)) problems.push(`${lang}.keywords contains the app name`);
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }

const optionalMd = (t) => Object.entries(t.optional)
  .map(([k, v]) => `### Optional block: ${k}\n<!-- ${optionalTitles[k]}. Append to the end of the description, before the "Good to know" paragraph is fine too. -->\n${v}`)
  .join('\n\n');

for (const [lang, t] of Object.entries(L)) {
  fs.mkdirSync(path.join(dir, 'ios', lang), { recursive: true });
  fs.mkdirSync(path.join(dir, 'android', lang), { recursive: true });
  const banner = `<!-- DRAFT: needs a native-speaker check (${lang}) before upload. Generated by store-assets/generate-listings.cjs — edit there, not here. -->`;
  fs.writeFileSync(path.join(dir, 'ios', lang, 'listing.md'),
    `${banner}\n<!-- App Store Connect. Limits: name 30, subtitle 30, promotional text 170, keywords 100 bytes, description 4000. -->\n\n## Name\n${t.name}\n\n## Subtitle\n${t.subtitle}\n\n## Promotional text\n${t.promo}\n\n## Keywords\n${t.keywords}\n\n## What's new (1.0)\n${t.whatsNew}\n\n## Description\n${t.desc}\n\n## Optional description blocks\n${optionalMd(t)}\n`);
  fs.writeFileSync(path.join(dir, 'android', lang, 'listing.md'),
    `${banner}\n<!-- Google Play Console. Limits: title 30, short description 80, full description 4000, release notes 500. -->\n\n## Title\n${t.name}\n\n## Short description\n${t.short}\n\n## Release notes (1.0)\n${t.whatsNew}\n\n## Full description\n${t.desc}\n\n## Optional description blocks\n${optionalMd(t)}\n`);
  const full = chars([t.desc, ...Object.values(t.optional)].join('\n\n'));
  console.log(`${lang}: ok (name ${chars(t.name)}, subtitle ${chars(t.subtitle)}, promo ${chars(t.promo)}, short ${chars(t.short)}, description ${chars(t.desc)} / with all optional blocks ${full}, keywords ${Buffer.byteLength(t.keywords)} bytes)`);
}
