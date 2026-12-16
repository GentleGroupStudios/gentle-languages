using GentleLanguages.Application.Common;
using GentleLanguages.Application.Contracts;
using GentleLanguages.Application.Services;

namespace GentleLanguages.Api.Endpoints;

public static class AiEndpoints
{
    private const long MaxAudioBytes = 5 * 1024 * 1024;

    public static void MapAiEndpoints(this RouteGroupBuilder api)
    {
        var ai = api.MapGroup("/ai").WithTags("AI tutor").RequireAuthorization(Policies.User);
        ai.MapGet("/status", (HttpContext ctx, AiTutorService s, CancellationToken ct) => s.StatusAsync(ctx.User.UserId(), ct));
        ai.MapGet("/scenarios", (string courseId, HttpContext ctx, AiTutorService s, CancellationToken ct) => s.ScenariosAsync(ctx.User.UserId(), courseId, ct));
        ai.MapGet("/conversations", (string? courseId, HttpContext ctx, AiTutorService s, CancellationToken ct) => s.ListAsync(ctx.User.UserId(), courseId, ct));
        ai.MapPost("/conversations", (CreateConversationRequest r, HttpContext ctx, AiTutorService s, CancellationToken ct) => s.CreateAsync(ctx.User.UserId(), r, ct));
        ai.MapDelete("/conversations", async (HttpContext ctx, AiTutorService s, CancellationToken ct) =>
        {
            await s.DeleteAllAsync(ctx.User.UserId(), ct);
            return Results.NoContent();
        });
        ai.MapGet("/conversations/{id:guid}", (Guid id, HttpContext ctx, AiTutorService s, CancellationToken ct) => s.GetAsync(ctx.User.UserId(), id, ct));
        ai.MapDelete("/conversations/{id:guid}", async (Guid id, HttpContext ctx, AiTutorService s, CancellationToken ct) =>
        {
            await s.DeleteAsync(ctx.User.UserId(), id, ct);
            return Results.NoContent();
        });
        ai.MapPost("/conversations/{id:guid}/messages", (Guid id, SendMessageRequest r, HttpContext ctx, AiTutorService s, CancellationToken ct) =>
            s.SendAsync(ctx.User.UserId(), id, r, ct)).RequireRateLimiting(Policies.AiRate);
        ai.MapPost("/conversations/{id:guid}/finish", (Guid id, HttpContext ctx, AiTutorService s, CancellationToken ct) =>
            s.FinishAsync(ctx.User.UserId(), id, ct)).RequireRateLimiting(Policies.AiRate);

        api.MapPost("/writing/evaluate", (WritingEvaluationRequest r, HttpContext ctx, WritingService s, CancellationToken ct) =>
                s.EvaluateAsync(ctx.User.UserId(), r, ct))
            .WithTags("Writing").RequireAuthorization(Policies.User).RequireRateLimiting(Policies.AiRate);

        var speech = api.MapGroup("").WithTags("Speech");
        speech.MapGet("/speech/capabilities", (SpeechService s, Application.Common.ITtsProvider tts) => s.Capabilities(tts));
        speech.MapPost("/speech/assess", async (HttpRequest req, SpeechService s, CancellationToken ct) =>
        {
            if (!req.HasFormContentType) throw AppException.BadRequest("Expected multipart/form-data with audio, referenceText and lang.");
            if (req.ContentLength is > MaxAudioBytes + 64 * 1024) throw AppException.BadRequest("Audio is too large (max 5 MB).", "audio_too_large");
            var form = await req.ReadFormAsync(ct);
            var audio = form.Files.GetFile("audio") ?? throw AppException.Validation("audio", "Audio file is required");
            var reference = form["referenceText"].ToString();
            var lang = form["lang"].ToString();
            await using var stream = audio.OpenReadStream();
            return await s.AssessAsync(stream, audio.Length, audio.ContentType, reference, lang, ct);
        }).RequireAuthorization(Policies.User).RequireRateLimiting(Policies.AiRate);
        speech.MapPost("/tts", (TtsRequest r, TtsService s, CancellationToken ct) => s.SynthesizeAsync(r, ct))
            .RequireAuthorization(Policies.User).RequireRateLimiting(Policies.AiRate);
    }
}
