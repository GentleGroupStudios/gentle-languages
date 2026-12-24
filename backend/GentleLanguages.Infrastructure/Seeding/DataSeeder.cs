using System.Text.Json;
using GentleLanguages.Application.Common;
using GentleLanguages.Domain;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;

namespace GentleLanguages.Infrastructure.Seeding;

/// <summary>
/// Idempotent reference-data seeding: roles, languages, the 30 directed courses, achievements, quests,
/// subscription plans, feature flags and settings. Existing rows are updated, never deleted.
/// No user accounts are created here (no default administrator password is ever shipped).
/// </summary>
public class DataSeeder(IAppDbContext db, RoleManager<AppRole> roles, ILogger<DataSeeder> log)
{
    private static string L(string en, string de, string tr, string bs, string es, string fr) => JsonSerializer.Serialize(new Dictionary<string, string> { ["en"] = en, ["de"] = de, ["tr"] = tr, ["bs"] = bs, ["es"] = es, ["fr"] = fr });

    public async Task SeedAsync(CancellationToken ct)
    {
        foreach (var name in Roles.All)
            if (!await roles.RoleExistsAsync(name))
                await roles.CreateAsync(new AppRole(name));

        await SeedLanguagesAsync(ct);
        await SeedAchievementsAsync(ct);
        await SeedQuestsAsync(ct);
        await SeedPlansAsync(ct);
        await SeedFlagsAsync(ct);
        await db.SaveChangesAsync(ct);
        log.LogInformation("Reference data seeded");
    }

    private async Task SeedLanguagesAsync(CancellationToken ct)
    {
        var langs = new (string Code, string Native, string Names, string Chars, string Locale)[]
        {
            ("en", "English", L("English", "Englisch", "İngilizce", "Engleski", "Inglés", "Anglais"), "", "en-GB"),
            ("de", "Deutsch", L("German", "Deutsch", "Almanca", "Njemački", "Alemán", "Allemand"), "ä,ö,ü,ß,Ä,Ö,Ü", "de-DE"),
            ("tr", "Türkçe", L("Turkish", "Türkisch", "Türkçe", "Turski", "Turco", "Turc"), "ç,ğ,ı,İ,ö,ş,ü,Ç,Ğ,Ö,Ş,Ü", "tr-TR"),
            ("bs", "Bosanski", L("Bosnian", "Bosnisch", "Boşnakça", "Bosanski", "Bosnio", "Bosnien"), "č,ć,dž,đ,š,ž,Č,Ć,Dž,Đ,Š,Ž", "bs-BA"),
            ("es", "Español", L("Spanish", "Spanisch", "İspanyolca", "Španski", "Español", "Espagnol"), "á,é,í,ó,ú,ü,ñ,¿,¡,Á,É,Í,Ó,Ú,Ü,Ñ", "es-ES"),
            ("fr", "Français", L("French", "Französisch", "Fransızca", "Francuski", "Francés", "Français"), "à,â,æ,ç,é,è,ê,ë,î,ï,ô,œ,ù,û,ü,ÿ,À,Â,Æ,Ç,É,È,Ê,Ë,Î,Ï,Ô,Œ,Ù,Û,Ü,Ÿ", "fr-FR"),
        };
        var existing = await db.Languages.ToDictionaryAsync(l => l.Code, ct);
        var order = 0;
        foreach (var (code, native, names, chars, locale) in langs)
        {
            if (!existing.TryGetValue(code, out var l)) { l = new Language { Code = code }; db.Languages.Add(l); }
            l.NativeName = native; l.NamesJson = names; l.SpecialCharacters = chars; l.Locale = locale; l.SortOrder = ++order;
        }
        var courses = await db.Courses.ToDictionaryAsync(c => c.Id, ct);
        foreach (var target in Languages.All)
        foreach (var instruction in Languages.All.Where(i => i != target))
        {
            var id = Course.MakeId(target, instruction);
            if (!courses.ContainsKey(id)) db.Courses.Add(new Course { Id = id, TargetLanguage = target, InstructionLanguage = instruction });
        }
    }

    private async Task SeedAchievementsAsync(CancellationToken ct)
    {
        var defs = new (string Key, string Category, string Icon, string Metric, int Target, int Xp, string Title, string Description)[]
        {
            ("first-lesson", "lessons", "flag", "lessons_completed", 1, 10,
                L("First steps", "Erste Schritte", "İlk adımlar", "Prvi koraci", "Primeros pasos", "Premiers pas"),
                L("Complete your first lesson.", "Schließe deine erste Lektion ab.", "İlk dersini tamamla.", "Završi svoju prvu lekciju.", "Completa tu primera lección.", "Terminez votre première leçon.")),
            ("lessons-25", "lessons", "book", "lessons_completed", 25, 25,
                L("Steady learner", "Fleißig dabei", "İstikrarlı öğrenci", "Uporan učenik", "Constancia", "Régularité"),
                L("Complete 25 lessons.", "Schließe 25 Lektionen ab.", "25 ders tamamla.", "Završi 25 lekcija.", "Completa 25 lecciones.", "Terminez 25 leçons.")),
            ("lessons-100", "lessons", "books", "lessons_completed", 100, 75,
                L("Hundred lessons", "Hundert Lektionen", "Yüz ders", "Stotinu lekcija", "Cien lecciones", "Cent leçons"),
                L("Complete 100 lessons.", "Schließe 100 Lektionen ab.", "100 ders tamamla.", "Završi 100 lekcija.", "Completa 100 lecciones.", "Terminez 100 leçons.")),
            ("words-100", "vocabulary", "cards", "words_learned", 100, 25,
                L("100 words", "100 Wörter", "100 kelime", "100 riječi", "100 palabras", "100 mots"),
                L("Learn 100 words.", "Lerne 100 Wörter.", "100 kelime öğren.", "Nauči 100 riječi.", "Aprende 100 palabras.", "Apprenez 100 mots.")),
            ("words-500", "vocabulary", "cards", "words_learned", 500, 75,
                L("500 words", "500 Wörter", "500 kelime", "500 riječi", "500 palabras", "500 mots"),
                L("Learn 500 words.", "Lerne 500 Wörter.", "500 kelime öğren.", "Nauči 500 riječi.", "Aprende 500 palabras.", "Apprenez 500 mots.")),
            ("words-1000", "vocabulary", "trophy", "words_learned", 1000, 150,
                L("1,000 words", "1.000 Wörter", "1.000 kelime", "1.000 riječi", "1000 palabras", "1 000 mots"),
                L("Learn 1,000 words.", "Lerne 1.000 Wörter.", "1.000 kelime öğren.", "Nauči 1.000 riječi.", "Aprende 1000 palabras.", "Apprenez 1 000 mots.")),
            ("streak-7", "streak", "flame", "streak_days", 7, 30,
                L("One week", "Eine Woche", "Bir hafta", "Jedna sedmica", "Una semana", "Une semaine"),
                L("Learn on 7 consecutive days.", "Lerne an 7 Tagen in Folge.", "7 gün üst üste öğren.", "Uči 7 dana zaredom.", "Aprende 7 días seguidos.", "Apprenez 7 jours d’affilée.")),
            ("streak-30", "streak", "flame", "streak_days", 30, 100,
                L("One month", "Ein Monat", "Bir ay", "Jedan mjesec", "Un mes", "Un mois"),
                L("Learn on 30 consecutive days.", "Lerne an 30 Tagen in Folge.", "30 gün üst üste öğren.", "Uči 30 dana zaredom.", "Aprende 30 días seguidos.", "Apprenez 30 jours d’affilée.")),
            ("listening-100", "skills", "headphones", "listening_exercises", 100, 50,
                L("Good listener", "Gute Ohren", "İyi dinleyici", "Dobar slušalac", "Buen oído", "Oreille attentive"),
                L("Finish 100 listening exercises.", "Schließe 100 Hörübungen ab.", "100 dinleme alıştırması bitir.", "Završi 100 vježbi slušanja.", "Termina 100 ejercicios de comprensión auditiva.", "Terminez 100 exercices de compréhension orale.")),
            ("speaking-50", "skills", "mic", "speaking_exercises", 50, 50,
                L("Speak up", "Sprich mit", "Konuşmaya başla", "Progovori", "Atrévete a hablar", "Prenez la parole"),
                L("Complete 50 speaking exercises.", "Schließe 50 Sprechübungen ab.", "50 konuşma alıştırması tamamla.", "Završi 50 vježbi govora.", "Completa 50 ejercicios de expresión oral.", "Terminez 50 exercices d’expression orale.")),
            ("reviews-200", "vocabulary", "repeat", "reviews", 200, 50,
                L("Memory builder", "Gedächtnistraining", "Hafıza ustası", "Graditelj pamćenja", "Memoria en forma", "Mémoire en forme"),
                L("Complete 200 reviews.", "Schließe 200 Wiederholungen ab.", "200 tekrar tamamla.", "Završi 200 ponavljanja.", "Completa 200 repasos.", "Terminez 200 révisions.")),
            ("polyglot", "courses", "globe", "courses_enrolled", 2, 25,
                L("Polyglot", "Polyglott", "Çok dilli", "Poliglota", "Políglota", "Polyglotte"),
                L("Learn two languages at the same time.", "Lerne zwei Sprachen gleichzeitig.", "Aynı anda iki dil öğren.", "Uči dva jezika istovremeno.", "Aprende dos idiomas a la vez.", "Apprenez deux langues en même temps.")),
            ("level-a1", "levels", "medal", "level_a1_completed", 1, 100,
                L("A1 complete", "A1 abgeschlossen", "A1 tamamlandı", "A1 završen", "A1 completado", "A1 terminé"),
                L("Pass the A1 level test.", "Bestehe den A1-Niveautest.", "A1 seviye testini geç.", "Položi test za nivo A1.", "Aprueba el examen de nivel A1.", "Réussissez le test de niveau A1.")),
            ("level-b1", "levels", "medal", "level_b1_completed", 1, 150,
                L("B1 complete", "B1 abgeschlossen", "B1 tamamlandı", "B1 završen", "B1 completado", "B1 terminé"),
                L("Pass the B1 level test.", "Bestehe den B1-Niveautest.", "B1 seviye testini geç.", "Položi test za nivo B1.", "Aprueba el examen de nivel B1.", "Réussissez le test de niveau B1.")),
            ("level-c1", "levels", "crown", "level_c1_completed", 1, 300,
                L("C1 complete", "C1 abgeschlossen", "C1 tamamlandı", "C1 završen", "C1 completado", "C1 terminé"),
                L("Pass the C1 level test.", "Bestehe den C1-Niveautest.", "C1 seviye testini geç.", "Položi test za nivo C1.", "Aprueba el examen de nivel C1.", "Réussissez le test de niveau C1.")),
        };
        var existing = await db.Achievements.ToDictionaryAsync(a => a.Key, ct);
        var order = 0;
        foreach (var d in defs)
        {
            if (!existing.TryGetValue(d.Key, out var a)) { a = new Achievement { Key = d.Key }; db.Achievements.Add(a); }
            a.Category = d.Category; a.Icon = d.Icon; a.Metric = d.Metric; a.Target = d.Target; a.XpReward = d.Xp;
            a.TitleJson = d.Title; a.DescriptionJson = d.Description; a.SortOrder = ++order;
        }
    }

    private async Task SeedQuestsAsync(CancellationToken ct)
    {
        var defs = new (string Key, string Period, string Metric, int Target, int Xp, string Title)[]
        {
            ("daily-lessons-2", "daily", "lessons", 2, 15, L("Complete 2 lessons", "Schließe 2 Lektionen ab", "2 ders tamamla", "Završi 2 lekcije", "Completa 2 lecciones", "Terminez 2 leçons")),
            ("daily-xp-50", "daily", "xp", 50, 10, L("Earn 50 XP", "Sammle 50 XP", "50 XP kazan", "Osvoji 50 XP", "Consigue 50 XP", "Gagnez 50 XP")),
            ("daily-reviews-20", "daily", "reviews", 20, 10, L("Review 20 words", "Wiederhole 20 Wörter", "20 kelime tekrar et", "Ponovi 20 riječi", "Repasa 20 palabras", "Révisez 20 mots")),
            ("daily-correct-30", "daily", "correct", 30, 10, L("Give 30 correct answers", "Gib 30 richtige Antworten", "30 doğru cevap ver", "Daj 30 tačnih odgovora", "Da 30 respuestas correctas", "Donnez 30 bonnes réponses")),
            ("weekly-minutes-60", "weekly", "minutes", 60, 50, L("Learn for 60 minutes", "Lerne 60 Minuten", "60 dakika öğren", "Uči 60 minuta", "Aprende durante 60 minutos", "Apprenez pendant 60 minutes")),
            ("weekly-listening-30", "weekly", "listening", 30, 40, L("Finish 30 listening exercises", "Schließe 30 Hörübungen ab", "30 dinleme alıştırması bitir", "Završi 30 vježbi slušanja", "Termina 30 ejercicios de comprensión auditiva", "Terminez 30 exercices de compréhension orale")),
            ("weekly-lessons-10", "weekly", "lessons", 10, 60, L("Complete 10 lessons", "Schließe 10 Lektionen ab", "10 ders tamamla", "Završi 10 lekcija", "Completa 10 lecciones", "Terminez 10 leçons")),
        };
        var existing = await db.QuestDefinitions.ToDictionaryAsync(q => q.Key, ct);
        foreach (var d in defs)
        {
            if (!existing.TryGetValue(d.Key, out var q)) { q = new QuestDefinition { Key = d.Key }; db.QuestDefinitions.Add(q); }
            q.Period = d.Period; q.Metric = d.Metric; q.Target = d.Target; q.XpReward = d.Xp; q.TitleJson = d.Title;
        }
    }

    private async Task SeedPlansAsync(CancellationToken ct)
    {
        var features = JsonSerializer.Serialize(new[]
        {
            new Dictionary<string, string> { ["en"] = "Extended AI tutor conversations", ["de"] = "Mehr Gespräche mit dem KI-Tutor", ["tr"] = "Yapay zekâ eğitmeniyle daha fazla sohbet", ["bs"] = "Više razgovora s AI tutorom", ["es"] = "Más conversaciones con el tutor de IA", ["fr"] = "Plus de conversations avec le tuteur IA" },
            new Dictionary<string, string> { ["en"] = "Detailed writing feedback", ["de"] = "Ausführliches Feedback zu Texten", ["tr"] = "Ayrıntılı yazma geri bildirimi", ["bs"] = "Detaljna povratna informacija o pisanju", ["es"] = "Comentarios detallados sobre tus textos", ["fr"] = "Retours détaillés sur vos textes" },
            new Dictionary<string, string> { ["en"] = "Download whole courses for offline use", ["de"] = "Ganze Kurse offline speichern", ["tr"] = "Kursların tamamını çevrimdışı indir", ["bs"] = "Preuzmi cijele kurseve za rad bez interneta", ["es"] = "Descarga cursos completos para usarlos sin conexión", ["fr"] = "Téléchargez des cours entiers pour les utiliser hors ligne" },
            new Dictionary<string, string> { ["en"] = "Extended statistics", ["de"] = "Erweiterte Statistiken", ["tr"] = "Gelişmiş istatistikler", ["bs"] = "Proširena statistika", ["es"] = "Estadísticas ampliadas", ["fr"] = "Statistiques détaillées" },
        });
        var plans = new[]
        {
            new SubscriptionPlan
            {
                Id = "premium-monthly", Key = "premium_monthly", Period = "month", TrialDays = 7,
                TitleJson = L("Premium monthly", "Premium monatlich", "Premium aylık", "Premium mjesečno", "Premium mensual", "Premium mensuel"),
                DescriptionJson = L("Billed every month. Cancel anytime.", "Monatliche Abrechnung. Jederzeit kündbar.", "Her ay faturalandırılır. İstediğin zaman iptal et.", "Naplata svaki mjesec. Otkaži bilo kada.", "Se factura cada mes. Cancela cuando quieras.", "Facturé chaque mois. Résiliable à tout moment."),
                FeaturesJson = features, IosProductId = "gentle_premium_monthly", AndroidProductId = "gentle_premium_monthly",
            },
            new SubscriptionPlan
            {
                Id = "premium-annual", Key = "premium_annual", Period = "year", TrialDays = 7,
                TitleJson = L("Premium yearly", "Premium jährlich", "Premium yıllık", "Premium godišnje", "Premium anual", "Premium annuel"),
                DescriptionJson = L("Billed once a year. Cancel anytime.", "Jährliche Abrechnung. Jederzeit kündbar.", "Yılda bir kez faturalandırılır. İstediğin zaman iptal et.", "Naplata jednom godišnje. Otkaži bilo kada.", "Se factura una vez al año. Cancela cuando quieras.", "Facturé une fois par an. Résiliable à tout moment."),
                FeaturesJson = features, IosProductId = "gentle_premium_annual", AndroidProductId = "gentle_premium_annual",
            },
        };
        var existing = await db.SubscriptionPlans.ToDictionaryAsync(p => p.Id, ct);
        foreach (var p in plans)
        {
            if (!existing.TryGetValue(p.Id, out var e)) { db.SubscriptionPlans.Add(p); continue; }
            e.Key = p.Key; e.Period = p.Period; e.TitleJson = p.TitleJson; e.DescriptionJson = p.DescriptionJson; e.FeaturesJson = p.FeaturesJson;
            // Product ids, trial days and price display are owner-managed in the admin panel once set.
            e.IosProductId ??= p.IosProductId; e.AndroidProductId ??= p.AndroidProductId;
        }
    }

    private async Task SeedFlagsAsync(CancellationToken ct)
    {
        var flags = new (string Key, bool Enabled, string Description)[]
        {
            ("ai_tutor", true, "AI tutor (requires an AI provider to be configured)."),
            ("writing_feedback", true, "AI writing feedback (requires an AI provider)."),
            ("speech_assessment", true, "Speech recognition and pronunciation assessment (requires a speech provider)."),
            ("leaderboards", true, "Opt-in weekly leaderboards."),
            ("offline_downloads", true, "Offline chapter downloads."),
            ("guest_mode", true, "Allow learning without an account."),
        };
        var existing = await db.FeatureFlags.ToDictionaryAsync(f => f.Key, ct);
        foreach (var (key, enabled, description) in flags)
            if (!existing.ContainsKey(key))
                db.FeatureFlags.Add(new FeatureFlag { Key = key, Enabled = enabled, Description = description });
    }
}
