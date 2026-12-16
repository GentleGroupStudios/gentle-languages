using System.Text.Json.Nodes;
using GentleLanguages.Application.Common;
using GentleLanguages.Application.Contracts;
using GentleLanguages.Application.Services;

namespace GentleLanguages.Api.Endpoints;

public static class LearningEndpoints
{
    private static int Page(int? p) => Math.Max(1, p ?? 1);
    private static int Size(int? s, int def = 30) => Math.Clamp(s ?? def, 1, 100);

    public static void MapLearningEndpoints(this RouteGroupBuilder api)
    {
        var u = api.MapGroup("").RequireAuthorization(Policies.User);

        // ---------------------------------------------------------------- lessons & exercises
        var lessons = u.MapGroup("").WithTags("Lessons");
        lessons.MapGet("/lessons/{lessonId}", (string lessonId, string courseId, HttpContext ctx, LessonService s, CancellationToken ct) =>
            s.GetAsync(ctx.User.UserId(), lessonId, courseId, ct));
        lessons.MapPost("/lessons/{lessonId}/attempts", (string lessonId, LessonAttemptRequest r, HttpContext ctx, LessonService s, CancellationToken ct) =>
            s.SubmitAttemptAsync(ctx.User.UserId(), lessonId, r, ct));
        lessons.MapPut("/lessons/{lessonId}/bookmark", async (string lessonId, string courseId, HttpContext ctx, LessonService s, CancellationToken ct) =>
        {
            await s.SetBookmarkAsync(ctx.User.UserId(), lessonId, courseId, true, ct);
            return Results.NoContent();
        });
        lessons.MapDelete("/lessons/{lessonId}/bookmark", async (string lessonId, string courseId, HttpContext ctx, LessonService s, CancellationToken ct) =>
        {
            await s.SetBookmarkAsync(ctx.User.UserId(), lessonId, courseId, false, ct);
            return Results.NoContent();
        });
        lessons.MapPost("/exercises/{exerciseId}/evaluate", (string exerciseId, string courseId, JsonObject response, HttpContext ctx, LessonService s, CancellationToken ct) =>
            s.EvaluateAsync(ctx.User.UserId(), exerciseId, courseId, response, ct));
        lessons.MapPost("/practice/attempts", (LessonAttemptRequest r, HttpContext ctx, LessonService s, CancellationToken ct) =>
            s.SubmitPracticeAsync(ctx.User.UserId(), r, ct));

        // ---------------------------------------------------------------- assessments & certificates
        var asm = u.MapGroup("").WithTags("Assessments");
        asm.MapGet("/assessments/placement/{courseId}", (string courseId, HttpContext ctx, AssessmentService s, CancellationToken ct) =>
            s.PlacementAsync(ctx.User.UserId(), courseId, ct));
        asm.MapGet("/assessments/chapter/{chapterId}", (string chapterId, string courseId, HttpContext ctx, AssessmentService s, CancellationToken ct) =>
            s.ChapterTestAsync(ctx.User.UserId(), chapterId, courseId, ct));
        asm.MapGet("/assessments/level/{level}", (string level, string courseId, HttpContext ctx, AssessmentService s, CancellationToken ct) =>
            s.LevelTestAsync(ctx.User.UserId(), level.ToUpperInvariant(), courseId, ct));
        asm.MapPost("/assessments/{assessmentId:guid}/attempts", (Guid assessmentId, LessonAttemptRequest r, HttpContext ctx, AssessmentService s, CancellationToken ct) =>
            s.SubmitAsync(ctx.User.UserId(), assessmentId, r, ct));
        asm.MapGet("/certificates", (HttpContext ctx, AssessmentService s, CancellationToken ct) => s.CertificatesAsync(ctx.User.UserId(), ct));
        asm.MapGet("/certificates/{id:guid}", async (Guid id, HttpContext ctx, AssessmentService s, CancellationToken ct) =>
            (await s.CertificatesAsync(ctx.User.UserId(), ct)).FirstOrDefault(c => c.Id == id) ?? throw AppException.NotFound("Certificate"));

        // ---------------------------------------------------------------- vocabulary, dictionary, collections
        var vocab = u.MapGroup("").WithTags("Vocabulary");
        vocab.MapGet("/vocabulary", (string lang, string instruction, string? level, string? topic, string? q, bool? favorites, Guid? collectionId,
                int? page, int? pageSize, HttpContext ctx, VocabularyService s, CancellationToken ct) =>
            s.ListAsync(ctx.User.UserId(), lang, instruction, level, topic, q, favorites ?? false, collectionId, Page(page), Size(pageSize, 50), ct));
        vocab.MapGet("/vocabulary/topics", (string lang, VocabularyService s, CancellationToken ct) => s.TopicsAsync(lang, ct));
        vocab.MapGet("/vocabulary/{id}", (string id, string instruction, HttpContext ctx, VocabularyService s, CancellationToken ct) =>
            s.DetailAsync(ctx.User.UserId(), id, instruction, ct));
        vocab.MapPut("/vocabulary/{id}/favorite", async (string id, HttpContext ctx, VocabularyService s, CancellationToken ct) =>
        {
            await s.SetFavoriteAsync(ctx.User.UserId(), id, true, ct);
            return Results.NoContent();
        });
        vocab.MapDelete("/vocabulary/{id}/favorite", async (string id, HttpContext ctx, VocabularyService s, CancellationToken ct) =>
        {
            await s.SetFavoriteAsync(ctx.User.UserId(), id, false, ct);
            return Results.NoContent();
        });
        vocab.MapGet("/collections", (HttpContext ctx, VocabularyService s, CancellationToken ct) => s.CollectionsAsync(ctx.User.UserId(), ct));
        vocab.MapPost("/collections", (CreateCollectionRequest r, HttpContext ctx, VocabularyService s, CancellationToken ct) =>
            s.CreateCollectionAsync(ctx.User.UserId(), r, ct));
        vocab.MapPut("/collections/{id:guid}", (Guid id, CreateCollectionRequest r, HttpContext ctx, VocabularyService s, CancellationToken ct) =>
            s.RenameCollectionAsync(ctx.User.UserId(), id, r, ct));
        vocab.MapDelete("/collections/{id:guid}", async (Guid id, HttpContext ctx, VocabularyService s, CancellationToken ct) =>
        {
            await s.DeleteCollectionAsync(ctx.User.UserId(), id, ct);
            return Results.NoContent();
        });
        vocab.MapPut("/collections/{id:guid}/items/{vocabularyId}", async (Guid id, string vocabularyId, HttpContext ctx, VocabularyService s, CancellationToken ct) =>
        {
            await s.SetCollectionItemAsync(ctx.User.UserId(), id, vocabularyId, true, ct);
            return Results.NoContent();
        });
        vocab.MapDelete("/collections/{id:guid}/items/{vocabularyId}", async (Guid id, string vocabularyId, HttpContext ctx, VocabularyService s, CancellationToken ct) =>
        {
            await s.SetCollectionItemAsync(ctx.User.UserId(), id, vocabularyId, false, ct);
            return Results.NoContent();
        });
        api.MapGet("/dictionary", (string from, string to, string q, VocabularyService s, CancellationToken ct) => s.DictionaryAsync(from, to, q, ct))
            .WithTags("Vocabulary");

        // ---------------------------------------------------------------- reviews
        var reviews = u.MapGroup("/reviews").WithTags("Reviews");
        reviews.MapGet("/summary", (string courseId, HttpContext ctx, ReviewService s, CancellationToken ct) => s.SummaryAsync(ctx.User.UserId(), courseId, ct));
        reviews.MapGet("/session", (string courseId, string? mode, string? chapterId, Guid? collectionId, int? limit, HttpContext ctx, ReviewService s, CancellationToken ct) =>
            s.SessionAsync(ctx.User.UserId(), courseId, mode ?? "due", chapterId, collectionId, Math.Clamp(limit ?? 20, 1, 100), ct));
        reviews.MapPost("/answers", (ReviewAnswersRequest r, HttpContext ctx, ReviewService s, CancellationToken ct) => s.AnswerAsync(ctx.User.UserId(), r, ct));

        // ---------------------------------------------------------------- grammar & library
        var lib = u.MapGroup("").WithTags("Library");
        lib.MapGet("/grammar", (string courseId, string? level, string? q, HttpContext ctx, GrammarService s, CancellationToken ct) =>
            s.ListAsync(ctx.User.UserId(), courseId, level, q, ct));
        lib.MapGet("/grammar/{id}", (string id, string courseId, HttpContext ctx, GrammarService s, CancellationToken ct) =>
            s.GetAsync(ctx.User.UserId(), id, courseId, ct));
        lib.MapGet("/library", (string courseId, string? kind, string? level, string? genre, int? page, int? pageSize, HttpContext ctx, LibraryService s, CancellationToken ct) =>
            s.ListAsync(ctx.User.UserId(), courseId, kind, level, genre, Page(page), Size(pageSize), ct));
        lib.MapGet("/reading/{id}", (string id, string courseId, HttpContext ctx, LibraryService s, CancellationToken ct) =>
            s.ReadingAsync(ctx.User.UserId(), id, courseId, ct));
        lib.MapGet("/listening/{id}", (string id, string courseId, HttpContext ctx, LibraryService s, CancellationToken ct) =>
            s.ListeningAsync(ctx.User.UserId(), id, courseId, ct));
        lib.MapPost("/library/{id}/progress", async (string id, LibraryProgressRequest r, HttpContext ctx, LibraryService s, CancellationToken ct) =>
        {
            await s.ProgressAsync(ctx.User.UserId(), id, r, ct);
            return Results.NoContent();
        });
    }
}
