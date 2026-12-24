// Generates the store listing drafts (store-assets/{ios,android}/{lang}/listing.md) and enforces store length limits.
//   node store-assets/generate-listings.cjs
// Claims must stay true to the build being submitted (see STORE_RELEASE_CHECKLIST.md §7).
// es (Spanish UI): only publish once Spanish explanations exist in the course content (until then es falls back to English),
// and update all languages to "5 languages" once the Spanish course itself is published.
// fr (French UI): same rule — do not publish the fr listing before French translations of the existing course content exist
// (until then fr falls back to English) and update all languages again once the French course itself is published.
const fs = require('fs');
const path = require('path');

const L = {
  en: {
    name: 'Gentle Languages', subtitle: 'Learn 4 languages, A1 to C1',
    promo: 'Learn English, German, Turkish or Bosnian step by step from A1 to C1 — explained in the language you already speak.',
    short: 'Learn English, German, Turkish & Bosnian from A1 to C1, at your own pace.',
    keywords: 'learn german,learn english,turkish,bosnian,vocabulary,grammar,cefr,a1,b1,flashcards,language',
    whatsNew: 'First release.',
    desc: `Gentle Languages helps you learn a new language calmly and consistently — with structured lessons, smart reviews and plenty of practice.

LEARN IN YOUR OWN LANGUAGE
Choose any pair of English, German, Turkish and Bosnian. Explanations, translations and hints appear in the language you already speak.

A CLEAR PATH FROM A1 TO C1
Lessons follow the levels of the Common European Framework of Reference (CEFR): chapters, units and short lessons of 5–15 minutes with clear goals. Course content is being expanded continuously.

VOCABULARY THAT STICKS
Spaced repetition (FSRS) schedules each word for review right before you would forget it. Save favorites, build your own word lists and practise difficult words.

PRACTISE EVERY SKILL
Vocabulary, grammar, reading, listening, writing and speaking exercises — from flashcards and sentence building to dictation and dialogues. Mistakes are explained, not punished.

OPTIONAL AI TUTOR
Chat, role-play everyday situations and get feedback on your writing — adapted to your level. (Requires an internet connection; availability may depend on your plan.)

LEARN OFFLINE
Download chapters and keep learning without a connection. Your progress syncs when you are back online.

STAY MOTIVATED, GENTLY
Daily goals, streaks, achievements and weekly progress — without pressure. Reminders only if you want them.

Certificates in the app confirm completed in-app assessments; they are not official language qualifications.`,
  },
  de: {
    name: 'Gentle Languages', subtitle: '4 Sprachen lernen, A1 bis C1',
    promo: 'Lerne Englisch, Deutsch, Türkisch oder Bosnisch Schritt für Schritt von A1 bis C1 – erklärt in deiner eigenen Sprache.',
    short: 'Englisch, Deutsch, Türkisch & Bosnisch lernen – von A1 bis C1, in deinem Tempo.',
    keywords: 'deutsch lernen,englisch lernen,türkisch,bosnisch,vokabeln,grammatik,ger,a1,b1,karteikarten,sprache',
    whatsNew: 'Erste Version.',
    desc: `Mit Gentle Languages lernst du eine neue Sprache ruhig und beständig – mit klar aufgebauten Lektionen, cleveren Wiederholungen und viel Übung.

LERNEN IN DEINER SPRACHE
Wähle eine beliebige Kombination aus Englisch, Deutsch, Türkisch und Bosnisch. Erklärungen, Übersetzungen und Tipps erscheinen in der Sprache, die du schon sprichst.

EIN KLARER WEG VON A1 BIS C1
Die Lektionen folgen den Niveaustufen des Gemeinsamen Europäischen Referenzrahmens (GER): Kapitel, Einheiten und kurze Lektionen von 5–15 Minuten mit klaren Zielen. Die Kursinhalte werden laufend erweitert.

WÖRTER, DIE HÄNGEN BLEIBEN
Verteiltes Wiederholen (FSRS) plant jedes Wort genau dann zur Wiederholung ein, bevor du es vergessen würdest. Speichere Favoriten, lege eigene Wortlisten an und übe schwierige Wörter.

ALLE FERTIGKEITEN ÜBEN
Wortschatz, Grammatik, Lesen, Hören, Schreiben und Sprechen – von Karteikarten und Satzbau bis zu Diktat und Dialogen. Fehler werden erklärt, nicht bestraft.

OPTIONALER KI-TUTOR
Chatte, spiele Alltagssituationen durch und erhalte Feedback zu deinen Texten – passend zu deinem Niveau. (Internetverbindung erforderlich; Verfügbarkeit kann vom Tarif abhängen.)

OFFLINE LERNEN
Lade Kapitel herunter und lerne ohne Verbindung weiter. Dein Fortschritt wird synchronisiert, sobald du wieder online bist.

SANFT MOTIVIERT
Tagesziele, Serien, Erfolge und Wochenfortschritt – ohne Druck. Erinnerungen nur, wenn du sie möchtest.

Zertifikate in der App bestätigen abgeschlossene In-App-Tests; sie sind keine offiziellen Sprachnachweise.`,
  },
  tr: {
    name: 'Gentle Languages', subtitle: '4 dil öğrenin, A1’den C1’e',
    promo: 'İngilizce, Almanca, Türkçe veya Boşnakçayı A1’den C1’e adım adım öğrenin – zaten konuştuğunuz dilde açıklamalarla.',
    short: 'İngilizce, Almanca, Türkçe ve Boşnakça öğrenin – A1’den C1’e, kendi hızınızda.',
    keywords: 'almanca öğren,ingilizce öğren,boşnakça,türkçe,kelime,dilbilgisi,cefr,a1,b1,dil',
    whatsNew: 'İlk sürüm.',
    desc: `Gentle Languages ile yeni bir dili sakin ve düzenli bir şekilde öğrenin – yapılandırılmış dersler, akıllı tekrarlar ve bol alıştırmayla.

KENDİ DİLİNİZDE ÖĞRENİN
İngilizce, Almanca, Türkçe ve Boşnakça arasından istediğiniz dil çiftini seçin. Açıklamalar, çeviriler ve ipuçları zaten konuştuğunuz dilde gösterilir.

A1’DEN C1’E NET BİR YOL
Dersler Avrupa Ortak Dil Referans Çerçevesi (CEFR) seviyelerini izler: bölümler, üniteler ve net hedefleri olan 5–15 dakikalık kısa dersler. Kurs içerikleri sürekli genişletilmektedir.

AKILDA KALAN KELİMELER
Aralıklı tekrar (FSRS), her kelimeyi tam unutmak üzereyken tekrar için planlar. Favorilerinizi kaydedin, kendi kelime listelerinizi oluşturun ve zor kelimeleri çalışın.

TÜM BECERİLERİ GELİŞTİRİN
Kelime, dilbilgisi, okuma, dinleme, yazma ve konuşma alıştırmaları – kelime kartlarından cümle kurmaya, dikteden diyaloglara kadar. Hatalar cezalandırılmaz, açıklanır.

İSTEĞE BAĞLI YAPAY ZEKÂ ÖĞRETMENİ
Sohbet edin, günlük durumları canlandırın ve yazdıklarınız hakkında seviyenize uygun geri bildirim alın. (İnternet bağlantısı gerekir; kullanılabilirlik planınıza bağlı olabilir.)

ÇEVRİMDIŞI ÖĞRENİN
Bölümleri indirin ve bağlantı olmadan öğrenmeye devam edin. İlerlemeniz tekrar çevrimiçi olduğunuzda senkronize edilir.

NAZİKÇE MOTİVE OLUN
Günlük hedefler, seriler, başarılar ve haftalık ilerleme – baskı olmadan. Hatırlatmalar yalnızca isterseniz.

Uygulamadaki sertifikalar yalnızca uygulama içi değerlendirmelerin tamamlandığını gösterir; resmî dil yeterlilik belgesi değildir.`,
  },
  bs: {
    name: 'Gentle Languages', subtitle: 'Učite 4 jezika, od A1 do C1',
    promo: 'Učite engleski, njemački, turski ili bosanski korak po korak od A1 do C1 – uz objašnjenja na jeziku koji već govorite.',
    short: 'Učite engleski, njemački, turski i bosanski – od A1 do C1, svojim tempom.',
    keywords: 'učiti njemački,učiti engleski,turski,bosanski,riječi,gramatika,a1,b1,kartice,jezik',
    whatsNew: 'Prva verzija.',
    desc: `Gentle Languages vam pomaže da novi jezik učite smireno i redovno – uz strukturirane lekcije, pametna ponavljanja i mnogo vježbe.

UČITE NA SVOM JEZIKU
Odaberite bilo koju kombinaciju engleskog, njemačkog, turskog i bosanskog. Objašnjenja, prijevodi i savjeti prikazuju se na jeziku koji već govorite.

JASAN PUT OD A1 DO C1
Lekcije prate nivoe Zajedničkog evropskog referentnog okvira za jezike (ZEROJ): poglavlja, cjeline i kratke lekcije od 5 do 15 minuta s jasnim ciljevima. Sadržaj kurseva se stalno proširuje.

RIJEČI KOJE OSTAJU U PAMĆENJU
Razmaknuto ponavljanje (FSRS) zakazuje svaku riječ za ponavljanje upravo prije nego što biste je zaboravili. Sačuvajte omiljene riječi, napravite vlastite liste i vježbajte teške riječi.

VJEŽBAJTE SVE VJEŠTINE
Vježbe iz vokabulara, gramatike, čitanja, slušanja, pisanja i govora – od kartica i slaganja rečenica do diktata i dijaloga. Greške se objašnjavaju, a ne kažnjavaju.

OPCIONALNI AI TUTOR
Razgovarajte, uvježbavajte svakodnevne situacije i dobijte povratnu informaciju o svom pisanju – prilagođenu vašem nivou. (Potrebna je internetska veza; dostupnost može zavisiti od paketa.)

UČITE BEZ INTERNETA
Preuzmite poglavlja i nastavite učiti bez veze. Vaš napredak se sinhronizuje kada ponovo budete online.

NJEŽNA MOTIVACIJA
Dnevni ciljevi, nizovi, dostignuća i sedmični napredak – bez pritiska. Podsjetnici samo ako ih želite.

Certifikati u aplikaciji potvrđuju završene provjere u aplikaciji; nisu zvanične jezičke kvalifikacije.`,
  },
  es: {
    name: 'Gentle Languages', subtitle: 'Aprende 4 idiomas, A1 a C1',
    promo: 'Aprende inglés, alemán, turco o bosnio paso a paso del A1 al C1, con explicaciones en el idioma que ya hablas.',
    short: 'Aprende inglés, alemán, turco y bosnio del A1 al C1, a tu ritmo.',
    keywords: 'aprender inglés,aprender alemán,turco,bosnio,vocabulario,gramática,mcer,a1,b1,tarjetas',
    whatsNew: 'Primera versión.',
    desc: `Gentle Languages te ayuda a aprender un idioma nuevo con calma y constancia, con lecciones bien estructuradas, repasos inteligentes y mucha práctica.

APRENDE EN TU IDIOMA
Elige cualquier combinación de inglés, alemán, turco y bosnio. Las explicaciones, las traducciones y las pistas aparecen en el idioma que ya hablas.

UN CAMINO CLARO DEL A1 AL C1
Las lecciones siguen los niveles del Marco Común Europeo de Referencia para las Lenguas (MCER): capítulos, unidades y lecciones breves de 5 a 15 minutos con objetivos claros. El contenido de los cursos se amplía continuamente.

VOCABULARIO QUE SE QUEDA
El repaso espaciado (FSRS) programa cada palabra justo antes de que la olvides. Guarda tus favoritas, crea tus propias listas de palabras y practica las más difíciles.

PRACTICA TODAS LAS DESTREZAS
Ejercicios de vocabulario, gramática, comprensión lectora y auditiva, expresión escrita y oral: desde tarjetas y construcción de frases hasta dictados y diálogos. Los errores se explican, no se castigan.

TUTOR DE IA OPCIONAL
Chatea, practica situaciones cotidianas con juegos de rol y recibe comentarios sobre tus textos, adaptados a tu nivel. (Requiere conexión a internet; la disponibilidad puede depender de tu plan.)

APRENDE SIN CONEXIÓN
Descarga capítulos y sigue aprendiendo sin conexión. Tu progreso se sincroniza cuando vuelvas a estar en línea.

MOTIVACIÓN SIN PRESIÓN
Objetivos diarios, rachas, logros y progreso semanal, sin agobios. Recordatorios solo si los quieres.

Los certificados de la aplicación confirman que has completado evaluaciones internas; no son titulaciones oficiales de idiomas.`,
  },
  fr: {
    name: 'Gentle Languages', subtitle: '4 langues à apprendre, A1 à C1',
    promo: 'Apprenez l’anglais, l’allemand, le turc ou le bosnien pas à pas, du niveau A1 au C1, avec des explications dans la langue que vous parlez déjà.',
    short: 'Anglais, allemand, turc et bosnien du A1 au C1, à votre rythme.',
    keywords: 'apprendre anglais,apprendre allemand,turc,bosnien,vocabulaire,grammaire,cecrl,a1,b1,cartes',
    whatsNew: 'Première version.',
    desc: `Gentle Languages vous aide à apprendre une nouvelle langue avec calme et régularité, grâce à des leçons structurées, des révisions intelligentes et beaucoup de pratique.

APPRENEZ DANS VOTRE LANGUE
Choisissez n’importe quelle combinaison entre l’anglais, l’allemand, le turc et le bosnien. Les explications, les traductions et les indices s’affichent dans la langue que vous parlez déjà.

UN PARCOURS CLAIR DU A1 AU C1
Les leçons suivent les niveaux du Cadre européen commun de référence pour les langues (CECRL)\u00a0: chapitres, unités et courtes leçons de 5 à 15 minutes avec des objectifs clairs. Le contenu des cours s’enrichit en permanence.

UN VOCABULAIRE QUI RESTE
La répétition espacée (FSRS) planifie chaque mot juste avant que vous ne l’oubliiez. Enregistrez vos favoris, créez vos propres listes de mots et entraînez-vous sur les mots difficiles.

TRAVAILLEZ TOUTES LES COMPÉTENCES
Exercices de vocabulaire, de grammaire, de compréhension écrite et orale, d’expression écrite et orale, des cartes mémoire à la construction de phrases, en passant par les dictées et les dialogues. Les erreurs sont expliquées, pas sanctionnées.

TUTEUR IA FACULTATIF
Discutez, jouez des situations du quotidien et recevez des commentaires sur vos textes, adaptés à votre niveau. (Connexion internet nécessaire\u00a0; la disponibilité peut dépendre de votre formule.)

APPRENEZ HORS LIGNE
Téléchargez des chapitres et continuez à apprendre sans connexion. Votre progression se synchronise dès que vous êtes de nouveau en ligne.

UNE MOTIVATION EN DOUCEUR
Objectifs quotidiens, séries, succès et progression hebdomadaire, sans pression. Des rappels uniquement si vous le souhaitez.

Les certificats de l’application attestent des évaluations réussies dans l’application\u00a0; ce ne sont pas des diplômes de langue officiels.`,
  },
};

const limits = { name: 30, subtitle: 30, promo: 170, short: 80, desc: 4000 };
const dir = __dirname;
for (const [lang, t] of Object.entries(L)) {
  for (const [k, max] of Object.entries(limits)) if ([...t[k]].length > max) throw new Error(`${lang}.${k} is ${[...t[k]].length} > ${max}`);
  if (Buffer.byteLength(t.keywords) > 100) throw new Error(`${lang}.keywords is ${Buffer.byteLength(t.keywords)} bytes > 100`);
  fs.mkdirSync(path.join(dir, 'ios', lang), { recursive: true });
  fs.mkdirSync(path.join(dir, 'android', lang), { recursive: true });
  fs.writeFileSync(path.join(dir, 'ios', lang, 'listing.md'),
    `<!-- DRAFT for App Store Connect (${lang}). Limits: name 30, subtitle 30, promotional text 170, keywords 100 bytes, description 4000. -->\n\n## Name\n${t.name}\n\n## Subtitle\n${t.subtitle}\n\n## Promotional text\n${t.promo}\n\n## Keywords\n${t.keywords}\n\n## What's new\n${t.whatsNew}\n\n## Description\n${t.desc}\n`);
  fs.writeFileSync(path.join(dir, 'android', lang, 'listing.md'),
    `<!-- DRAFT for Google Play (${lang}). Limits: title 30, short description 80, full description 4000. -->\n\n## Title\n${t.name}\n\n## Short description\n${t.short}\n\n## Release notes\n${t.whatsNew}\n\n## Full description\n${t.desc}\n`);
  console.log(`${lang}: ok (description ${t.desc.length} chars, keywords ${Buffer.byteLength(t.keywords)} bytes)`);
}
