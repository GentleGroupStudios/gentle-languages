using System.Security.Claims;
using System.Text.Json;
using GentleLanguages.Application.Contracts;
using GentleLanguages.Application.Services;
using GentleLanguages.Domain;

namespace GentleLanguages.Api.Endpoints;

public static class MeEndpoints
{
    public static void MapMeEndpoints(this RouteGroupBuilder api)
    {
        var me = api.MapGroup("/me").WithTags("Me").RequireAuthorization(Policies.User);
        me.MapGet("", (HttpContext ctx, MeService s, CancellationToken ct) => s.GetAsync(ctx.User.UserId(), ct));
        me.MapPut("/profile", (UpdateProfileRequest r, HttpContext ctx, MeService s, CancellationToken ct) => s.UpdateProfileAsync(ctx.User.UserId(), r, ct));
        me.MapPatch("/settings", (UpdateSettingsRequest r, HttpContext ctx, MeService s, CancellationToken ct) => s.UpdateSettingsAsync(ctx.User.UserId(), r, ct));
        me.MapPost("/onboarding", (OnboardingRequest r, HttpContext ctx, MeService s, CancellationToken ct) => s.OnboardAsync(ctx.User.UserId(), r, ct));
        me.MapGet("/consents", (HttpContext ctx, MeService s, CancellationToken ct) => s.ConsentsAsync(ctx.User.UserId(), ct));
        me.MapPost("/consents", (ConsentRequest r, HttpContext ctx, MeService s, CancellationToken ct) => s.RecordConsentAsync(ctx.User.UserId(), r, ct));
        me.MapGet("/export", async (HttpContext ctx, MeService s, CancellationToken ct) =>
        {
            var data = await s.ExportAsync(ctx.User.UserId(), ct);
            var bytes = JsonSerializer.SerializeToUtf8Bytes(data, new JsonSerializerOptions(JsonSerializerDefaults.Web) { WriteIndented = true });
            return Results.File(bytes, "application/json", $"gentle-languages-export-{DateTime.UtcNow:yyyyMMdd}.json");
        }).RequireRateLimiting(Policies.AuthRate);
        me.MapDelete("", async ([Microsoft.AspNetCore.Mvc.FromBody] DeleteAccountRequest r, HttpContext ctx, MeService s, CancellationToken ct) =>
        {
            await s.DeleteAccountAsync(ctx.User.UserId(), r, ct);
            return Results.NoContent();
        }).RequireRateLimiting(Policies.AuthRate);

        var devices = api.MapGroup("/devices").WithTags("Notifications").RequireAuthorization(Policies.User);
        devices.MapPost("", async (RegisterDeviceRequest r, HttpContext ctx, EngagementInboxService s, CancellationToken ct) =>
        {
            await s.RegisterDeviceAsync(ctx.User.UserId(), r, ct);
            return Results.NoContent();
        });
        devices.MapDelete("/{token}", async (string token, HttpContext ctx, EngagementInboxService s, CancellationToken ct) =>
        {
            await s.RemoveDeviceAsync(ctx.User.UserId(), token, ct);
            return Results.NoContent();
        });

        var inbox = api.MapGroup("").WithTags("Feedback").RequireRateLimiting(Policies.AuthRate);
        inbox.MapPost("/feedback", async (FeedbackRequest r, HttpContext ctx, EngagementInboxService s, CancellationToken ct) =>
        {
            await s.FeedbackAsync(OptionalUser(ctx.User), r, ct);
            return Results.NoContent();
        });
        inbox.MapPost("/support", async (SupportRequestDto r, HttpContext ctx, EngagementInboxService s, CancellationToken ct) =>
        {
            await s.SupportAsync(OptionalUser(ctx.User), ctx.User.FindFirstValue("email"), r, ct);
            return Results.NoContent();
        });

        api.MapGet("/legal/{key}", (string key, string? lang, HttpContext ctx, LegalService s) => s.Get(key, ctx.Ui(lang))).WithTags("Legal");
    }

    private static Guid? OptionalUser(ClaimsPrincipal p) => Guid.TryParse(p.FindFirstValue("sub"), out var id) ? id : null;
}
