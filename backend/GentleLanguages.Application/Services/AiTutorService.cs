using System.Text.Json;
using System.Text.Json.Nodes;
using GentleLanguages.Application.Common;
using GentleLanguages.Application.Contracts;
using GentleLanguages.Domain;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;

namespace GentleLanguages.Application.Services;

/// <summary>
/// Shared quota and cost guard for every AI feature. Counts per-user daily usage and stops all calls
/// once the platform-wide daily cost limit is reached.
/// </summary>
public class AiUsageGuard(IAppDbContext db, IOptions<AiOptions> options, SubscriptionService subscriptions, TimeProvider clock)
{
    private readonly AiOptions _o = options.Value;

    public DateOnly Today => DateOnly.FromDateTime(clock.GetUtcNow().UtcDateTime);

    public async Task<(int used, int limit, bool premium)> QuotaAsync(Guid userId, string feature, CancellationToken ct)
    {
        var premium = await subscriptions.IsPremiumAsync(userId, ct);
        var limit = feature == "writing"
            ? (premium ? _o.PremiumDailyWritingEvaluations : _o.FreeDailyWritingEvaluations)
            : (premium ? _o.PremiumDailyMessages : _o.FreeDailyMessages);
        var today = Today;
        var used = await db.AiUsageRecords.CountAsync(u => u.UserId == userId && u.Date == today && u.Feature == feature, ct);
        return (used, limit, premium);
    }

    public async Task EnsureAllowedAsync(Guid userId, string feature, IAiProvider provider, CancellationToken ct)
    {
        if (!provider.Enabled)
            throw AppException.Unavailable("ai_unavailable", "AI features are not configured on this server.");
        var today = Today;
        var cost = await db.AiUsageRecords.Where(u => u.Date == today).SumAsync(u => (decimal?)u.CostUsd, ct) ?? 0m;
        if (cost >= _o.GlobalDailyCostLimitUsd)
            throw AppException.Unavailable("ai_unavailable", "AI features are temporarily paused. Please try again tomorrow.");
        var (used, limit, _) = await QuotaAsync(userId, feature, ct);
        if (used >= limit)
            throw AppException.TooMany("ai_limit_reached", $"Daily limit of {limit} reached.");
    }

    public void Record(Guid userId, string feature, string provider, AiCompletion c)
    {
        db.AiUsageRecords.Add(new AiUsageRecord
        {
            UserId = userId,
            Date = Today,
            Feature = feature,
            Provider = provider,
            Model = c.Model,
            InputTokens = c.InputTokens,
            OutputTokens = c.OutputTokens,
            CostUsd = c.InputTokens * _o.InputCostPerMTokUsd / 1_000_000m + c.OutputTokens * _o.OutputCostPerMTokUsd / 1_000_000m,
        });
    }

    /// <summary>Parses a JSON object from model output, tolerating code fences.</summary>
    public static JsonObject? ParseObject(string text)
    {
        var s = text.Trim();
        var start = s.IndexOf('{');
        var end = s.LastIndexOf('}');
        if (start < 0 || end <= start) return null;
        try { return JsonNode.Parse(s[start..(end + 1)]) as JsonObject; }
        catch (JsonException) { return null; }
    }

    public static List<CorrectionDto> Corrections(JsonNode? node) =>
        node is JsonArray arr
            ? arr.OfType<JsonObject>()
                .Select(c => new CorrectionDto(c["original"]?.GetValue<string>() ?? "", c["corrected"]?.GetValue<string>() ?? "", c["explanation"]?.GetValue<string>() ?? ""))
                .Where(c => c.Original.Length > 0 || c.Corrected.Length > 0)
                .ToList()
            : [];

    public static List<string> Strings(JsonNode? node) =>
        node is JsonArray arr ? arr.Select(x => x?.GetValue<string>() ?? "").Where(x => x.Length > 0).ToList() : [];
}

/// <summary>AI language tutor: free chat, grammar help, writing correction and roleplay scenarios.</summary>
public class AiTutorService(
    IAppDbContext db,
    IAiProvider ai,
    AiUsageGuard guard,
    CatalogService catalog,
    GamificationService gamification,
    IOptions<AiOptions> options,
    IOptions<SpeechOptions> speechOptions,
    TimeProvider clock)
{
    public static readonly string[] Modes = ["chat", "roleplay", "grammar", "correction"];
    private const int HistoryWindow = 30;
    private const int MaxMessageLength = 2000;

    private const string ReplySchema = """
    {
      "type": "object",
      "properties": {
        "reply": { "type": "string" },
        "translation": { "type": "string" },
        "corrections": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "original": { "type": "string" },
              "corrected": { "type": "string" },
              "explanation": { "type": "string" }
            },
            "required": ["original", "corrected", "explanation"],
            "additionalProperties": false
          }
        },
        "suggestions": { "type": "array", "items": { "type": "string" } }
      },
      "required": ["reply", "translation", "corrections", "suggestions"],
      "additionalProperties": false
    }
    """;

    private const string ResultSchema = """
    {
      "type": "object",
      "properties": {
        "summary": { "type": "string" },
        "strengths": { "type": "array", "items": { "type": "string" } },
        "improvements": { "type": "array", "items": { "type": "string" } },
        "newVocabulary": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": { "t": { "type": "string" }, "translation": { "type": "string" } },
            "required": ["t", "translation"],
            "additionalProperties": false
          }
        }
      },
      "required": ["summary", "strengths", "improvements", "newVocabulary"],
      "additionalProperties": false
    }
    """;

    public async Task<AiStatusDto> StatusAsync(Guid userId, CancellationToken ct)
    {
        var (used, limit, premium) = await guard.QuotaAsync(userId, "chat", ct);
        return new AiStatusDto(ai.Enabled, ai.Enabled ? ai.Name : null, limit, used, premium, ai.Enabled && speechOptions.Value.Enabled);
    }

    public async Task<List<RoleplayScenarioDto>> ScenariosAsync(Guid userId, string courseId, CancellationToken ct)
    {
        var course = await catalog.RequireCourse(courseId, ct);
        var lang = course.InstructionLanguage;
        var list = await db.RoleplayScenarios.AsNoTracking().Where(s => s.IsActive).OrderBy(s => s.SortOrder).ToListAsync(ct);
        return list.Select(s => ToDto(s, lang)).ToList();
    }

    private static RoleplayScenarioDto ToDto(RoleplayScenario s, string lang) => new(
        s.Id, s.Id, L10n.Get(s.TitleJson, lang), L10n.Get(s.DescriptionJson, lang), s.MinLevel, s.Icon,
        L10n.Get(s.AiRoleJson, lang), L10n.Get(s.LearnerRoleJson, lang), L10n.GetList(s.GoalsJson, lang));

    public async Task<List<AiConversationSummaryDto>> ListAsync(Guid userId, string? courseId, CancellationToken ct)
    {
        var q = db.AiConversations.AsNoTracking().Where(c => c.UserId == userId);
        if (!string.IsNullOrEmpty(courseId)) q = q.Where(c => c.CourseId == courseId);
        return await q.OrderByDescending(c => c.UpdatedAt).Take(100)
            .Select(c => new AiConversationSummaryDto(c.Id, c.CourseId, c.Mode, c.Title, c.ScenarioId, c.CreatedAt, c.UpdatedAt, c.Messages.Count, c.FinishedAt != null))
            .ToListAsync(ct);
    }

    public async Task<AiConversationDto> CreateAsync(Guid userId, CreateConversationRequest req, CancellationToken ct)
    {
        if (!Modes.Contains(req.Mode)) throw AppException.Validation("mode", $"Mode must be one of: {string.Join(", ", Modes)}.");
        var enrollment = await catalog.RequireEnrollment(userId, req.CourseId, ct);
        string title;
        if (req.Mode == "roleplay")
        {
            if (string.IsNullOrEmpty(req.ScenarioId)) throw AppException.Validation("scenarioId", "A scenario is required for roleplay.");
            var scenario = await db.RoleplayScenarios.AsNoTracking().FirstOrDefaultAsync(s => s.Id == req.ScenarioId && s.IsActive, ct)
                ?? throw AppException.NotFound("Scenario not found.");
            title = L10n.Get(scenario.TitleJson, enrollment.InstructionLanguage);
        }
        else
        {
            title = string.IsNullOrWhiteSpace(req.Topic) ? DefaultTitle(req.Mode, enrollment.InstructionLanguage) : req.Topic.Trim()[..Math.Min(req.Topic.Trim().Length, 120)];
        }
        var now = clock.GetUtcNow().UtcDateTime;
        var conv = new AiConversation
        {
            UserId = userId,
            CourseId = req.CourseId,
            Mode = req.Mode,
            ScenarioId = req.Mode == "roleplay" ? req.ScenarioId : null,
            Title = title,
            CreatedAt = now,
            UpdatedAt = now,
        };
        db.AiConversations.Add(conv);
        await db.SaveChangesAsync(ct);
        return ToDto(conv);
    }

    private static string DefaultTitle(string mode, string lang) => (mode, lang) switch
    {
        ("chat", "de") => "Freies Gespräch",
        ("chat", "tr") => "Serbest sohbet",
        ("chat", "bs") => "Slobodan razgovor",
        ("chat", "es") => "Conversación libre",
        ("chat", "fr") => "Conversation libre",
        ("chat", _) => "Free conversation",
        ("grammar", "de") => "Grammatikhilfe",
        ("grammar", "tr") => "Dilbilgisi yardımı",
        ("grammar", "bs") => "Pomoć s gramatikom",
        ("grammar", "es") => "Ayuda con la gramática",
        ("grammar", "fr") => "Aide en grammaire",
        ("grammar", _) => "Grammar help",
        ("correction", "de") => "Textkorrektur",
        ("correction", "tr") => "Metin düzeltme",
        ("correction", "bs") => "Ispravka teksta",
        ("correction", "es") => "Corrección de textos",
        ("correction", "fr") => "Correction de textes",
        _ => "Writing correction",
    };

    public async Task<AiConversationDto> GetAsync(Guid userId, Guid id, CancellationToken ct)
    {
        var conv = await db.AiConversations.AsNoTracking().Include(c => c.Messages)
            .FirstOrDefaultAsync(c => c.Id == id && c.UserId == userId, ct) ?? throw AppException.NotFound("Conversation not found.");
        return ToDto(conv);
    }

    public async Task DeleteAsync(Guid userId, Guid id, CancellationToken ct)
    {
        var n = await db.AiConversations.Where(c => c.Id == id && c.UserId == userId).ExecuteDeleteAsync(ct);
        if (n == 0) throw AppException.NotFound("Conversation not found.");
    }

    public Task DeleteAllAsync(Guid userId, CancellationToken ct) =>
        db.AiConversations.Where(c => c.UserId == userId).ExecuteDeleteAsync(ct);

    public async Task<SendMessageResponse> SendAsync(Guid userId, Guid id, SendMessageRequest req, CancellationToken ct)
    {
        var content = (req.Content ?? "").Trim();
        if (content.Length == 0) throw AppException.Validation("content", "Message is empty.");
        if (content.Length > MaxMessageLength) throw AppException.Validation("content", $"Message is longer than {MaxMessageLength} characters.");

        var conv = await db.AiConversations.Include(c => c.Messages)
            .FirstOrDefaultAsync(c => c.Id == id && c.UserId == userId, ct) ?? throw AppException.NotFound("Conversation not found.");
        if (conv.FinishedAt != null) throw AppException.Conflict("conversation_finished", "This conversation is finished.");

        // Idempotent retry: return the stored pair instead of calling the model again.
        if (!string.IsNullOrEmpty(req.IdempotencyKey))
        {
            var existing = conv.Messages.FirstOrDefault(m => m.Role == "user" && m.IdempotencyKey == req.IdempotencyKey);
            if (existing != null)
            {
                var answer = conv.Messages.Where(m => m.Role == "assistant" && m.CreatedAt >= existing.CreatedAt).OrderBy(m => m.CreatedAt).FirstOrDefault();
                if (answer != null)
                {
                    var (u, l, _) = await guard.QuotaAsync(userId, "chat", ct);
                    return new SendMessageResponse(ToDto(existing), ToDto(answer), new AiUsageDto(u, l));
                }
            }
        }

        await guard.EnsureAllowedAsync(userId, "chat", ai, ct);

        var enrollment = await catalog.RequireEnrollment(userId, conv.CourseId, ct);
        var scenario = conv.ScenarioId == null ? null
            : await db.RoleplayScenarios.AsNoTracking().FirstOrDefaultAsync(s => s.Id == conv.ScenarioId, ct);
        var system = await BuildSystemPromptAsync(userId, conv, enrollment, scenario, ct);

        var history = conv.Messages.OrderBy(m => m.CreatedAt).TakeLast(HistoryWindow)
            .Select(m => new AiChatMessage(m.Role, m.Content)).ToList();
        // A history window must start with a user turn.
        while (history.Count > 0 && history[0].Role != "user") history.RemoveAt(0);
        history.Add(new AiChatMessage("user", content));

        var completion = await ai.CompleteAsync(new AiRequest("chat", system, history, options.Value.MaxOutputTokens, ReplySchema), ct);
        guard.Record(userId, "chat", ai.Name, completion);

        var now = clock.GetUtcNow().UtcDateTime;
        var userMsg = new AiMessage { ConversationId = conv.Id, Role = "user", Content = content, IdempotencyKey = req.IdempotencyKey, CreatedAt = now };
        AiMessage assistantMsg;
        if (completion.Refused)
        {
            assistantMsg = new AiMessage
            {
                ConversationId = conv.Id, Role = "assistant", CreatedAt = now.AddMilliseconds(1),
                Content = RefusalText(enrollment.InstructionLanguage),
                MetaJson = L10n.Serialize(new { refused = true }),
            };
        }
        else
        {
            var parsed = AiUsageGuard.ParseObject(completion.Text);
            var reply = parsed?["reply"]?.GetValue<string>() ?? completion.Text.Trim();
            assistantMsg = new AiMessage
            {
                ConversationId = conv.Id, Role = "assistant", Content = reply, CreatedAt = now.AddMilliseconds(1),
                MetaJson = L10n.Serialize(new
                {
                    translation = parsed?["translation"]?.GetValue<string>(),
                    corrections = AiUsageGuard.Corrections(parsed?["corrections"]),
                    suggestions = AiUsageGuard.Strings(parsed?["suggestions"]),
                }),
            };
        }
        db.AiMessages.Add(userMsg);
        db.AiMessages.Add(assistantMsg);
        conv.UpdatedAt = now;
        await db.SaveChangesAsync(ct);

        var (used, limit, _) = await guard.QuotaAsync(userId, "chat", ct);
        return new SendMessageResponse(ToDto(userMsg), ToDto(assistantMsg), new AiUsageDto(used, limit));
    }

    public async Task<ConversationResultDto> FinishAsync(Guid userId, Guid id, CancellationToken ct)
    {
        var conv = await db.AiConversations.Include(c => c.Messages)
            .FirstOrDefaultAsync(c => c.Id == id && c.UserId == userId, ct) ?? throw AppException.NotFound("Conversation not found.");
        if (conv.FinishedAt != null && conv.ResultJson != null)
            return JsonSerializer.Deserialize<ConversationResultDto>(conv.ResultJson, L10n.Json)!;

        var enrollment = await catalog.RequireEnrollment(userId, conv.CourseId, ct);
        var userTurns = conv.Messages.Count(m => m.Role == "user");
        var result = new ConversationResultDto("", [], [], [], 0);

        if (userTurns > 0 && ai.Enabled)
        {
            await guard.EnsureAllowedAsync(userId, "chat", ai, ct);
            var transcript = string.Join("\n", conv.Messages.OrderBy(m => m.CreatedAt).Select(m => $"{(m.Role == "user" ? "LEARNER" : "TUTOR")}: {m.Content}"));
            var instruction = LanguageNames.English(enrollment.InstructionLanguage);
            var target = LanguageNames.English(enrollment.TargetLanguage);
            var system = $"""
                You review a {target} practice conversation for a learner at CEFR level {enrollment.CurrentLevel}.
                Write every field in {instruction}, except "t" in newVocabulary, which is a {target} word or phrase from the conversation.
                Be encouraging and specific. Give 1-3 strengths, 1-3 improvements and up to 8 useful vocabulary items.
                Keep the summary to two or three sentences. This is practice feedback, not an official assessment.
                """;
            var completion = await ai.CompleteAsync(new AiRequest("chat", system, [new AiChatMessage("user", transcript)], 1200, ResultSchema), ct);
            guard.Record(userId, "chat", ai.Name, completion);
            var parsed = completion.Refused ? null : AiUsageGuard.ParseObject(completion.Text);
            if (parsed != null)
            {
                var vocab = parsed["newVocabulary"] is JsonArray arr
                    ? arr.OfType<JsonObject>().Select(v => new VocabPair(v["t"]?.GetValue<string>() ?? "", v["translation"]?.GetValue<string>() ?? "")).Where(v => v.T.Length > 0).ToList()
                    : [];
                result = result with
                {
                    Summary = parsed["summary"]?.GetValue<string>() ?? "",
                    Strengths = AiUsageGuard.Strings(parsed["strengths"]),
                    Improvements = AiUsageGuard.Strings(parsed["improvements"]),
                    NewVocabulary = vocab,
                };
            }
        }

        if (userTurns >= 3)
        {
            var activity = await gamification.RecordAsync(new ActivityInput(userId, conv.CourseId,
                [new XpGrant("ai_conversation", conv.Id.ToString(), conv.Mode == "roleplay" ? 25 : 15)], Speaking: 0), ct);
            result = result with { XpEarned = activity.XpEarned };
        }

        conv.FinishedAt = clock.GetUtcNow().UtcDateTime;
        conv.ResultJson = L10n.Serialize(result);
        await db.SaveChangesAsync(ct);
        return result;
    }

    private async Task<string> BuildSystemPromptAsync(Guid userId, AiConversation conv, CourseEnrollment enrollment, RoleplayScenario? scenario, CancellationToken ct)
    {
        var target = LanguageNames.English(enrollment.TargetLanguage);
        var instruction = LanguageNames.English(enrollment.InstructionLanguage);
        var level = enrollment.CurrentLevel;
        var settings = await db.UserSettings.AsNoTracking().FirstOrDefaultAsync(s => s.UserId == userId, ct);

        // A few recently learned words so the tutor can recycle them.
        var words = await db.UserVocabularyProgress.AsNoTracking()
            .Where(p => p.UserId == userId && p.Language == enrollment.TargetLanguage)
            .OrderByDescending(p => p.LastReviewAt)
            .Join(db.VocabularyEntries, p => p.VocabularyEntryId, v => v.Id, (p, v) => v.Text)
            .Take(25).ToListAsync(ct);

        // Per-language standard variety, so the tutor matches the course content.
        var varietyGuide = enrollment.TargetLanguage switch
        {
            "es" => " Use European Spanish (Castilian, es-ES) as the standard, including vosotros; mention Latin American usage only when it helps.",
            "fr" => " Use standard French of France (fr-FR) as the standard; mention Belgian, Swiss or Canadian usage only when it helps. Always write accents, ç and œ correctly.",
            _ => "",
        };

        var levelGuide = level switch
        {
            "A1" => "Use very short, simple sentences, present tense and the most common words. One idea per sentence.",
            "A2" => "Use short sentences with common everyday vocabulary, simple past and future forms.",
            "B1" => "Use clear standard language on familiar topics; connect ideas with common conjunctions.",
            "B2" => "Use natural language with some idioms and complex sentences; discuss abstract topics.",
            _ => "Use rich, natural, nuanced language including idioms, register shifts and complex structures.",
        };

        var modeGuide = conv.Mode switch
        {
            "roleplay" when scenario != null => $"""
                ROLEPLAY. You play: {L10n.Get(scenario.AiRoleJson, "en")}. The learner plays: {L10n.Get(scenario.LearnerRoleJson, "en")}.
                Scenario: {L10n.Get(scenario.DescriptionJson, "en")}
                Learner goals: {string.Join("; ", L10n.GetList(scenario.GoalsJson, "en"))}
                Stay in character and speak only {target} in "reply". Keep turns short so the learner speaks more.
                If the learner is stuck, give a short hint in "suggestions".
                """,
            "grammar" => $"""
                GRAMMAR HELP. Answer the learner's grammar or vocabulary questions about {target}.
                Write "reply" in {instruction} with {target} examples, because explanations must be understood.
                Keep explanations short and practical, with two or three examples.
                """,
            "correction" => $"""
                WRITING CORRECTION. The learner sends {target} text. In "reply", give the corrected text in {target}.
                List each change in "corrections" with an explanation in {instruction}. Keep the learner's meaning and voice.
                """,
            _ => $"""
                FREE CONVERSATION. Chat naturally in {target} about the learner's interests{(string.IsNullOrWhiteSpace(conv.Title) ? "" : $" (topic: {conv.Title})")}.
                Ask one follow-up question per turn to keep the conversation going.
                """,
        };

        return $"""
            You are a friendly, patient {target} tutor in a language-learning app. The learner's instruction language is {instruction}.
            Learner level: CEFR {level}. {levelGuide}{varietyGuide}
            Learning goal: {settings?.LearningGoal ?? "general"}.
            {(words.Count > 0 ? $"Words the learner studied recently (reuse some naturally): {string.Join(", ", words)}." : "")}

            {modeGuide}

            Output fields:
            - reply: your message ({(conv.Mode == "grammar" ? instruction : target)}).
            - translation: {instruction} translation of reply ({(conv.Mode == "grammar" ? "empty string" : "always fill it")}).
            - corrections: mistakes in the learner's LAST message only (original, corrected, explanation in {instruction}). Empty if none. Ignore missing final punctuation and capitalisation in chat.
            - suggestions: up to 3 short {target} phrases the learner could say next.

            Rules: stay on language learning; decline unrelated or unsafe requests politely in {target}.
            Never claim to be human. Never give medical, legal or financial advice beyond vocabulary practice.
            Do not ask for personal data such as full names, addresses or phone numbers.
            """;
    }

    private static string RefusalText(string lang) => lang switch
    {
        "de" => "Dazu kann ich leider nicht antworten. Lass uns mit einem anderen Thema weiterüben.",
        "tr" => "Bu konuda yanıt veremiyorum. Başka bir konuyla pratik yapmaya devam edelim.",
        "bs" => "Na to ne mogu odgovoriti. Nastavimo vježbati s drugom temom.",
        "es" => "No puedo ayudarte con eso. Sigamos practicando con otro tema.",
        "fr" => "Je ne peux pas vous aider sur ce point. Continuons à pratiquer avec un autre sujet.",
        _ => "I can't help with that. Let's keep practising with another topic.",
    };

    private static AiConversationDto ToDto(AiConversation c) => new(
        c.Id, c.CourseId, c.Mode, c.Title, c.ScenarioId, c.CreatedAt, c.UpdatedAt, c.Messages.Count, c.FinishedAt != null,
        c.Messages.OrderBy(m => m.CreatedAt).Select(ToDto).ToList());

    private static AiMessageDto ToDto(AiMessage m)
    {
        var meta = L10n.Parse(m.MetaJson) as JsonObject;
        return new AiMessageDto(m.Id, m.Role, m.Content, m.CreatedAt,
            meta?["translation"]?.GetValue<string>(),
            AiUsageGuard.Corrections(meta?["corrections"]),
            AiUsageGuard.Strings(meta?["suggestions"]));
    }
}
