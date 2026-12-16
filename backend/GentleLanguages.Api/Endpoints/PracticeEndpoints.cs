using GentleLanguages.Application.Contracts;
using GentleLanguages.Application.Services;

namespace GentleLanguages.Api.Endpoints;

public static class PracticeEndpoints
{
    public static void MapPracticeEndpoints(this RouteGroupBuilder api)
    {
        var u = api.MapGroup("").RequireAuthorization(Policies.User);

        var p = u.MapGroup("").WithTags("Practice");
        p.MapGet("/practice/summary", (string courseId, HttpContext ctx, PracticeService s, CancellationToken ct) => s.SummaryAsync(ctx.User.UserId(), courseId, ct));
        p.MapGet("/practice/session", (string courseId, string? skill, int? limit, HttpContext ctx, PracticeService s, CancellationToken ct) =>
            s.SessionAsync(ctx.User.UserId(), courseId, skill ?? "mixed", Math.Clamp(limit ?? 12, 1, 50), ct));
        p.MapGet("/mistakes", (string courseId, int? page, int? pageSize, HttpContext ctx, PracticeService s, CancellationToken ct) =>
            s.MistakesAsync(ctx.User.UserId(), courseId, Math.Max(1, page ?? 1), Math.Clamp(pageSize ?? 30, 1, 100), ct));
        p.MapPost("/mistakes/{id:guid}/resolve", async (Guid id, HttpContext ctx, PracticeService s, CancellationToken ct) =>
        {
            await s.ResolveMistakeAsync(ctx.User.UserId(), id, ct);
            return Results.NoContent();
        });
        p.MapGet("/recommendations", (string courseId, string? ui, HttpContext ctx, PracticeService s, CancellationToken ct) =>
            s.RecommendationsAsync(ctx.User.UserId(), courseId, ctx.Ui(ui), ct));
        p.MapGet("/statistics", (string? courseId, string? range, HttpContext ctx, StatisticsService s, CancellationToken ct) =>
            s.GetAsync(ctx.User.UserId(), courseId, range ?? "week", ct));

        var gm = u.MapGroup("").WithTags("Gamification");
        gm.MapGet("/gamification/summary", (HttpContext ctx, GamificationService s, CancellationToken ct) => s.GetSummaryAsync(ctx.User.UserId(), ct));
        gm.MapGet("/achievements", (string? ui, HttpContext ctx, GamificationService s, CancellationToken ct) => s.GetAchievementsAsync(ctx.User.UserId(), ctx.Ui(ui), ct));
        gm.MapGet("/quests", (string? ui, HttpContext ctx, GamificationService s, CancellationToken ct) => s.GetQuestsAsync(ctx.User.UserId(), ctx.Ui(ui), ct));
        gm.MapGet("/leaderboards/weekly", (HttpContext ctx, GamificationService s, CancellationToken ct) => s.GetWeeklyLeaderboardAsync(ctx.User.UserId(), ct));

        var off = u.MapGroup("").WithTags("Offline");
        off.MapGet("/content/manifest", (string courseId, HttpContext ctx, ContentPackageService s, CancellationToken ct) =>
            s.ManifestAsync(ctx.User.UserId(), courseId, ct));
        off.MapGet("/content/chapters/{chapterId}", (string chapterId, string courseId, int? downloaded, HttpContext ctx, ContentPackageService s, CancellationToken ct) =>
            s.ChapterAsync(ctx.User.UserId(), courseId, chapterId, Math.Max(0, downloaded ?? 0), ct));
        off.MapPost("/sync", (SyncRequest r, HttpContext ctx, SyncService s, CancellationToken ct) => s.ApplyAsync(ctx.User.UserId(), r, ct));
    }
}
