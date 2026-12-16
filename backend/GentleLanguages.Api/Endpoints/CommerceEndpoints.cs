using System.Text.Json.Nodes;
using GentleLanguages.Application.Contracts;
using GentleLanguages.Application.Services;

namespace GentleLanguages.Api.Endpoints;

public static class CommerceEndpoints
{
    public static void MapCommerceEndpoints(this RouteGroupBuilder api)
    {
        var g = api.MapGroup("/subscriptions").WithTags("Subscriptions");
        g.MapGet("/plans", (string? ui, HttpContext ctx, SubscriptionService s, CancellationToken ct) => s.PlansAsync(ctx.Ui(ui), ct));
        var u = g.MapGroup("").RequireAuthorization(Policies.User);
        u.MapGet("/me", (HttpContext ctx, SubscriptionService s, CancellationToken ct) => s.StatusAsync(ctx.User.UserId(), ct));
        u.MapPost("/sync", (HttpContext ctx, SubscriptionService s, CancellationToken ct) => s.SyncAsync(ctx.User.UserId(), ct)).RequireRateLimiting(Policies.AuthRate);
        u.MapPost("/sandbox/purchase", (SandboxPurchaseRequest r, HttpContext ctx, SubscriptionService s, CancellationToken ct) =>
            s.SandboxPurchaseAsync(ctx.User.UserId(), r.PlanKey, ct));
        u.MapPost("/sandbox/cancel", (HttpContext ctx, SubscriptionService s, CancellationToken ct) => s.SandboxCancelAsync(ctx.User.UserId(), ct));

        // RevenueCat webhook: authenticated by the shared secret in the Authorization header (checked in the service).
        api.MapPost("/webhooks/revenuecat", async (JsonObject body, HttpRequest req, SubscriptionService s, CancellationToken ct) =>
        {
            await s.HandleRevenueCatWebhookAsync(req.Headers.Authorization.ToString(), body, ct);
            return Results.Ok();
        }).WithTags("Subscriptions").ExcludeFromDescription();
    }
}
