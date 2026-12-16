using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;
using GentleLanguages.Application.Common;
using GentleLanguages.Application.Contracts;
using GentleLanguages.Domain;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace GentleLanguages.Application.Services;

/// <summary>
/// Applies queued offline operations. Each operation id is processed at most once (SyncOperationLog);
/// lesson attempts and review answers are additionally idempotent by their own ids.
/// Result status: "applied", "duplicate" or "rejected" (permanent). Operations that fail transiently
/// are left out of the response so the client keeps them queued.
/// </summary>
public class SyncService(
    IAppDbContext db,
    LessonService lessons,
    AssessmentService assessments,
    ReviewService reviews,
    LibraryService library,
    VocabularyService vocabulary,
    MeService me,
    TimeProvider clock,
    ILogger<SyncService> log)
{
    public const int MaxOperations = 100;
    private static readonly TimeSpan MaxAge = TimeSpan.FromDays(30);

    public async Task<SyncResponse> ApplyAsync(Guid userId, SyncRequest req, CancellationToken ct)
    {
        if (req.Operations is null || req.Operations.Count == 0)
            return new SyncResponse(clock.GetUtcNow().UtcDateTime, []);
        if (req.Operations.Count > MaxOperations)
            throw AppException.Validation("operations", $"At most {MaxOperations} operations per request.");

        var results = new List<SyncResultItem>();
        // Process in the order the learner performed them.
        foreach (var op in req.Operations.OrderBy(o => o.OccurredAt))
        {
            ct.ThrowIfCancellationRequested();
            var logged = await db.SyncOperations.AsNoTracking().FirstOrDefaultAsync(l => l.Id == op.Id, ct);
            if (logged is not null)
            {
                results.Add(logged.UserId == userId
                    ? new SyncResultItem(op.Id, "duplicate", null, L10n.Parse(logged.ResultJson))
                    : new SyncResultItem(op.Id, "rejected", "operation_id_conflict", null));
                continue;
            }

            SyncResultItem item;
            try
            {
                if (clock.GetUtcNow().UtcDateTime - op.OccurredAt > MaxAge)
                    throw AppException.Validation("occurredAt", "Operation is too old to apply.");
                var result = await ApplyOneAsync(userId, op, ct);
                item = new SyncResultItem(op.Id, "applied", null, result);
            }
            catch (AppException e) when (e.Status is >= 400 and < 500 && e.Status != 429)
            {
                item = new SyncResultItem(op.Id, "rejected", e.Code, null);
            }
            catch (Exception e) when (e is not OperationCanceledException)
            {
                // Transient: leave queued on the client.
                log.LogWarning(e, "Sync operation {OperationId} of type {Type} failed transiently", op.Id, op.Type);
                db.ChangeTracker.Clear();
                continue;
            }

            db.ChangeTracker.Clear();
            db.SyncOperations.Add(new SyncOperationLog
            {
                Id = op.Id,
                UserId = userId,
                Type = op.Type,
                Status = item.Status,
                ResultJson = item.Result is null ? null : L10n.Serialize(item.Result),
                ProcessedAt = clock.GetUtcNow().UtcDateTime,
            });
            await db.SaveChangesAsync(ct);
            results.Add(item);
        }
        return new SyncResponse(clock.GetUtcNow().UtcDateTime, results);
    }

    private static T Payload<T>(SyncOperation op) =>
        (op.Payload is null ? default : op.Payload.Deserialize<T>(L10n.Json))
        ?? throw AppException.Validation("payload", "Invalid payload.");

    private async Task<object?> ApplyOneAsync(Guid userId, SyncOperation op, CancellationToken ct)
    {
        switch (op.Type)
        {
            case "lesson_attempt":
            {
                var p = Payload<QueuedAttempt>(op);
                if (p.Request is null) throw AppException.Validation("request", "Missing attempt.");
                if (p.AssessmentId is { } aid) return await assessments.SubmitAsync(userId, aid, p.Request, ct);
                if (!string.IsNullOrEmpty(p.LessonId)) return await lessons.SubmitAttemptAsync(userId, p.LessonId, p.Request, ct);
                return await lessons.SubmitPracticeAsync(userId, p.Request, ct);
            }
            case "review_answers":
                return await reviews.AnswerAsync(userId, Payload<ReviewAnswersRequest>(op), ct);
            case "bookmark":
            {
                var p = Payload<BookmarkPayload>(op);
                if (!string.IsNullOrEmpty(p.LessonId) && !string.IsNullOrEmpty(p.CourseId))
                    await lessons.SetBookmarkAsync(userId, p.LessonId, p.CourseId, p.Bookmarked, ct);
                else if (!string.IsNullOrEmpty(p.ItemId))
                    await library.ProgressAsync(userId, p.ItemId, new LibraryProgressRequest(0, false, p.Bookmarked, null), ct);
                else throw AppException.Validation("payload", "lessonId+courseId or itemId required.");
                return null;
            }
            case "library_progress":
            {
                var p = Payload<LibraryProgressPayload>(op);
                if (string.IsNullOrEmpty(p.ItemId)) throw AppException.Validation("itemId", "itemId required.");
                await library.ProgressAsync(userId, p.ItemId, new LibraryProgressRequest(p.Percent, p.Completed, p.Bookmarked, p.IdempotencyKey ?? op.Id.ToString()), ct);
                return null;
            }
            case "favorite":
            {
                var p = Payload<FavoritePayload>(op);
                await vocabulary.SetFavoriteAsync(userId, p.VocabularyId, p.Favorite, ct);
                return null;
            }
            case "settings":
                return await me.UpdateSettingsAsync(userId, Payload<UpdateSettingsRequest>(op), ct);
            default:
                throw AppException.Validation("type", $"Unknown operation type '{op.Type}'.");
        }
    }

    private record QueuedAttempt(string? LessonId, Guid? AssessmentId, LessonAttemptRequest? Request);
    private record BookmarkPayload(string? LessonId, string? CourseId, string? ItemId, bool Bookmarked);
    private record LibraryProgressPayload(string ItemId, double Percent, bool Completed, bool? Bookmarked, string? IdempotencyKey);
    private record FavoritePayload(string VocabularyId, bool Favorite);
}

/// <summary>Offline download packages: a per-course manifest and one package per chapter.</summary>
public class ContentPackageService(
    IAppDbContext db,
    CurriculumCache curriculum,
    CatalogService catalog,
    LessonService lessons,
    SubscriptionService subscriptions,
    IOptions<BillingOptions> billing)
{
    public async Task<ContentManifestDto> ManifestAsync(Guid userId, string courseId, CancellationToken ct)
    {
        var enrollment = await catalog.RequireEnrollment(userId, courseId, ct);
        var snap = await curriculum.GetAsync(enrollment.TargetLanguage, ct);
        var stamps = await db.Lessons.AsNoTracking()
            .Where(l => l.TargetLanguage == enrollment.TargetLanguage && l.IsAuthored)
            .Select(l => new { l.Id, l.ChapterId, l.ContentHash, l.Version, Size = l.ContentJson.Length })
            .ToListAsync(ct);
        var exerciseSizes = await db.Exercises.AsNoTracking()
            .Where(e => e.TargetLanguage == enrollment.TargetLanguage && e.LessonId != null)
            .GroupBy(e => e.LessonId!)
            .Select(g => new { LessonId = g.Key, Size = g.Sum(e => (long)e.PayloadJson.Length) })
            .ToDictionaryAsync(x => x.LessonId, x => x.Size, ct);
        var byChapter = stamps.GroupBy(s => s.ChapterId).ToDictionary(g => g.Key, g => g.ToList());

        var chapters = new List<ManifestChapterDto>();
        foreach (var level in snap.Levels)
        foreach (var ch in level.Chapters)
        {
            if (!byChapter.TryGetValue(ch.Id, out var ls) || ls.Count == 0) continue;
            var version = Hash(string.Join("|", ls.OrderBy(l => l.Id).Select(l => $"{l.Id}:{l.Version}:{l.ContentHash}")) + "|" + enrollment.InstructionLanguage);
            var size = ls.Sum(l => l.Size + exerciseSizes.GetValueOrDefault(l.Id));
            chapters.Add(new ManifestChapterDto(ch.Id, level.Level, version, ls.Count, size));
        }
        var contentVersion = Hash(string.Join("|", chapters.Select(c => c.Version)));
        return new ContentManifestDto(courseId, contentVersion, chapters);
    }

    /// <summary>
    /// Builds a chapter package. With monetization on, free users may download at most
    /// <see cref="BillingOptions.FreeOfflineChapters"/> distinct chapters (counted by the client-provided list).
    /// </summary>
    public async Task<ChapterPackageDto> ChapterAsync(Guid userId, string courseId, string chapterId, int alreadyDownloaded, CancellationToken ct)
    {
        var ctx = await catalog.LoadContext(userId, courseId, ct);
        var chapter = ctx.Snap.Chapter(chapterId) ?? throw AppException.NotFound("Chapter not found.");
        var b = billing.Value;
        if (b.MonetizationEnabled && b.Mode != "disabled" && alreadyDownloaded >= b.FreeOfflineChapters
            && !await subscriptions.IsPremiumAsync(userId, ct))
            throw AppException.PremiumRequired($"Free accounts can keep {b.FreeOfflineChapters} chapters offline.");

        var ids = chapter.Lessons.Where(l => l.Available).Select(l => l.Id).ToList();
        var entities = await db.Lessons.AsNoTracking().Where(l => ids.Contains(l.Id)).ToListAsync(ct);
        var list = new List<LessonDto>();
        foreach (var l in entities.OrderBy(l => l.Sequence))
            list.Add(await lessons.BuildLessonDto(l, ctx.Enrollment, ctx, ct));

        // Pre-generated lesson audio is not imported yet; clients use cached TTS or device speech offline.
        IReadOnlyList<string> audio = [];
        var version = Hash(string.Join("|", entities.OrderBy(l => l.Id).Select(l => $"{l.Id}:{l.Version}:{l.ContentHash}")) + "|" + ctx.Enrollment.InstructionLanguage);
        return new ChapterPackageDto(courseId, chapterId, version, list, audio);
    }

    private static string Hash(string s) => Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(s)))[..16].ToLowerInvariant();
}


/// <summary>Push device registration, in-app feedback and support requests.</summary>
public class EngagementInboxService(IAppDbContext db, TimeProvider clock)
{
    private static readonly string[] Platforms = ["ios", "android", "web"];
    private static readonly string[] FeedbackTypes = ["bug", "content", "idea", "other"];

    public async Task RegisterDeviceAsync(Guid userId, RegisterDeviceRequest r, CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(r.Token) || r.Token.Length > 512) throw AppException.Validation("token", "Invalid device token.");
        if (!Platforms.Contains(r.Platform)) throw AppException.Validation("platform", "Platform must be ios, android or web.");
        var tz = string.IsNullOrWhiteSpace(r.TimeZone) ? "UTC" : r.TimeZone;
        if (!TimeZoneInfo.TryFindSystemTimeZoneById(tz, out _)) tz = "UTC";
        var now = clock.GetUtcNow().UtcDateTime;
        var device = await db.UserDevices.FirstOrDefaultAsync(d => d.Token == r.Token, ct);
        if (device is null)
        {
            device = new UserDevice { UserId = userId, Token = r.Token, CreatedAt = now };
            db.UserDevices.Add(device);
        }
        device.UserId = userId; // a token moves with the signed-in account
        device.Platform = r.Platform;
        device.TimeZone = tz;
        device.AppVersion = r.AppVersion?[..Math.Min(r.AppVersion.Length, 32)];
        device.LastSeenAt = now;
        await db.SaveChangesAsync(ct);
    }

    public Task RemoveDeviceAsync(Guid userId, string token, CancellationToken ct) =>
        db.UserDevices.Where(d => d.UserId == userId && d.Token == token).ExecuteDeleteAsync(ct);

    public async Task FeedbackAsync(Guid? userId, FeedbackRequest r, CancellationToken ct)
    {
        var msg = (r.Message ?? "").Trim();
        if (msg.Length is 0 or > 4000) throw AppException.Validation("message", "Message must be 1-4000 characters.");
        var type = FeedbackTypes.Contains(r.Type) ? r.Type : "other";
        var context = r.Context?.Take(20).ToDictionary(kv => kv.Key[..Math.Min(kv.Key.Length, 64)], kv => (kv.Value ?? "")[..Math.Min((kv.Value ?? "").Length, 500)]);
        db.UserFeedback.Add(new UserFeedback { UserId = userId, Type = type, Message = msg, ContextJson = context is null ? null : L10n.Serialize(context), CreatedAt = clock.GetUtcNow().UtcDateTime });
        await db.SaveChangesAsync(ct);
    }

    public async Task SupportAsync(Guid? userId, string? accountEmail, SupportRequestDto r, CancellationToken ct)
    {
        var subject = (r.Subject ?? "").Trim();
        var msg = (r.Message ?? "").Trim();
        if (subject.Length is 0 or > 200) throw AppException.Validation("subject", "Subject must be 1-200 characters.");
        if (msg.Length is 0 or > 5000) throw AppException.Validation("message", "Message must be 1-5000 characters.");
        var email = string.IsNullOrWhiteSpace(r.Email) ? accountEmail : r.Email.Trim();
        if (userId is null && string.IsNullOrWhiteSpace(email)) throw AppException.Validation("email", "An email address is required so we can reply.");
        if (email is not null && (email.Length > 256 || !email.Contains('@'))) throw AppException.Validation("email", "Invalid email address.");
        db.SupportRequests.Add(new SupportRequest { UserId = userId, Email = email, Subject = subject, Message = msg, CreatedAt = clock.GetUtcNow().UtcDateTime });
        await db.SaveChangesAsync(ct);
    }
}
