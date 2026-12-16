using System.Text.Json.Nodes;
using GentleLanguages.Application.Common;
using GentleLanguages.Application.Contracts;
using GentleLanguages.Domain;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace GentleLanguages.Application.Services;

public record StoreEntitlement(string Key, DateTime? ExpiresAt, string Store, string ProductId, bool IsSandbox, string? OriginalTransactionId, DateTime? PurchasedAt, bool WillRenew, string? ManagementUrl);

/// <summary>Server-side subscription verification (RevenueCat REST API). Never trust client-reported status.</summary>
public interface IRevenueCatClient
{
    bool IsConfigured { get; }
    Task<IReadOnlyList<StoreEntitlement>> GetActiveEntitlementsAsync(string appUserId, CancellationToken ct);
}

public class SubscriptionService(IAppDbContext db, IRevenueCatClient revenueCat, IOptions<BillingOptions> options, IAuditLogger audit, TimeProvider clock, ILogger<SubscriptionService> logger)
{
    private DateTime Now => clock.GetUtcNow().UtcDateTime;
    private BillingOptions O => options.Value;
    public string Mode => O.Mode is "live" or "sandbox" ? O.Mode : "disabled";

    public async Task<bool> IsPremiumAsync(Guid userId, CancellationToken ct)
    {
        if (!O.MonetizationEnabled) return true; // monetization off → everything unlocked
        var now = Now;
        return await db.Entitlements.AnyAsync(e => e.UserId == userId && e.Key == "premium" && e.RevokedAt == null && (e.ExpiresAt == null || e.ExpiresAt > now), ct);
    }

    public async Task<List<EntitlementDto>> EntitlementsAsync(Guid userId, CancellationToken ct)
    {
        var now = Now;
        var list = await db.Entitlements.AsNoTracking().Where(e => e.UserId == userId && e.RevokedAt == null).OrderByDescending(e => e.ExpiresAt).ToListAsync(ct);
        var active = list.FirstOrDefault(e => e.IsActive(now));
        if (!O.MonetizationEnabled) return [new EntitlementDto("premium", true, null, "promotional", false)];
        return [new EntitlementDto("premium", active is not null, active?.ExpiresAt, active?.Source, active?.IsSandbox ?? false)];
    }

    public async Task<List<SubscriptionPlanDto>> PlansAsync(string ui, CancellationToken ct) =>
        (await db.SubscriptionPlans.AsNoTracking().Where(p => p.IsActive).OrderBy(p => p.Period == "month" ? 0 : 1).ToListAsync(ct))
        .Select(p => new SubscriptionPlanDto(p.Id, p.Key, L10n.Get(p.TitleJson, ui), L10n.Get(p.DescriptionJson, ui), p.Period, p.PriceDisplay, p.TrialDays,
            L10n.GetList(p.FeaturesJson, ui), new StoreProductIds(p.IosProductId, p.AndroidProductId))).ToList();

    public async Task<SubscriptionStatusDto> StatusAsync(Guid userId, CancellationToken ct)
    {
        var sub = await db.UserSubscriptions.AsNoTracking().Where(s => s.UserId == userId).OrderByDescending(s => s.UpdatedAt).FirstOrDefaultAsync(ct);
        SubscriptionInfoDto? info = null;
        if (sub is not null)
        {
            var status = sub.Status;
            if (sub.ExpiresAt is { } exp && exp <= Now && status is SubscriptionStatus.Active or SubscriptionStatus.Trial) status = SubscriptionStatus.Expired;
            info = new SubscriptionInfoDto(sub.PlanKey, status.ToString().ToLowerInvariant(), sub.RenewsAt, sub.ExpiresAt, sub.Store);
        }
        var managementUrl = sub?.Store switch { "app_store" => "https://apps.apple.com/account/subscriptions", "play_store" => "https://play.google.com/store/account/subscriptions", _ => null };
        return new SubscriptionStatusDto(Mode, await EntitlementsAsync(userId, ct), info, managementUrl);
    }

    /// <summary>Sandbox mode only: grants a clearly-flagged development entitlement without payment.</summary>
    public async Task<SubscriptionStatusDto> SandboxPurchaseAsync(Guid userId, string planKey, CancellationToken ct)
    {
        if (Mode != "sandbox") throw AppException.Forbidden("Sandbox purchases are disabled");
        var plan = await db.SubscriptionPlans.FirstOrDefaultAsync(p => p.Key == planKey && p.IsActive, ct) ?? throw AppException.NotFound("Plan");
        var expires = plan.Period == "year" ? Now.AddYears(1) : Now.AddMonths(1);
        await UpsertAsync(userId, plan.Key, "sandbox", plan.TrialDays > 0 ? SubscriptionStatus.Trial : SubscriptionStatus.Active, expires, $"sandbox-{Guid.NewGuid():N}", true, true, ct);
        await audit.LogAsync("billing.sandbox_purchase", "user", userId.ToString(), new { planKey }, ct);
        return await StatusAsync(userId, ct);
    }

    public async Task<SubscriptionStatusDto> SandboxCancelAsync(Guid userId, CancellationToken ct)
    {
        if (Mode != "sandbox") throw AppException.Forbidden("Sandbox purchases are disabled");
        foreach (var e in await db.Entitlements.Where(e => e.UserId == userId && e.IsSandbox && e.RevokedAt == null).ToListAsync(ct)) e.RevokedAt = Now;
        foreach (var s in await db.UserSubscriptions.Where(s => s.UserId == userId && s.IsSandbox).ToListAsync(ct)) { s.Status = SubscriptionStatus.Cancelled; s.ExpiresAt = Now; s.UpdatedAt = Now; }
        await db.SaveChangesAsync(ct);
        return await StatusAsync(userId, ct);
    }

    private async Task UpsertAsync(Guid userId, string planKey, string store, SubscriptionStatus status, DateTime? expires, string? originalTx, bool sandbox, bool willRenew, CancellationToken ct)
    {
        var sub = await db.UserSubscriptions.FirstOrDefaultAsync(s => s.UserId == userId && s.Store == store, ct);
        if (sub is null) { sub = new UserSubscription { UserId = userId, Store = store, StartedAt = Now }; db.UserSubscriptions.Add(sub); }
        sub.PlanKey = planKey; sub.Status = status; sub.ExpiresAt = expires; sub.RenewsAt = willRenew ? expires : null; sub.OriginalTransactionId = originalTx;
        sub.IsSandbox = sandbox; sub.UpdatedAt = Now;

        var ent = await db.Entitlements.FirstOrDefaultAsync(e => e.UserId == userId && e.Key == "premium" && e.Source == store && e.RevokedAt == null, ct);
        if (ent is null) { ent = new Entitlement { UserId = userId, Key = "premium", Source = store }; db.Entitlements.Add(ent); }
        ent.ExpiresAt = expires; ent.IsSandbox = sandbox;
        if (status is SubscriptionStatus.Expired) ent.RevokedAt = Now;
        await db.SaveChangesAsync(ct);
    }

    /// <summary>Re-validates entitlements with RevenueCat (app user id = our user id).</summary>
    public async Task<SubscriptionStatusDto> SyncAsync(Guid userId, CancellationToken ct)
    {
        if (Mode != "live") return await StatusAsync(userId, ct);
        if (!revenueCat.IsConfigured) throw AppException.Unavailable("provider_not_configured", "Billing provider is not configured");
        var active = await revenueCat.GetActiveEntitlementsAsync(userId.ToString(), ct);
        var storeEnts = await db.Entitlements.Where(e => e.UserId == userId && e.RevokedAt == null && (e.Source == "app_store" || e.Source == "play_store" || e.Source == "stripe")).ToListAsync(ct);
        foreach (var e in storeEnts.Where(e => active.All(a => a.Store != e.Source))) e.RevokedAt = Now;
        foreach (var a in active.Where(a => a.Key == O.EntitlementId))
        {
            var planKey = a.ProductId.Contains("annual", StringComparison.OrdinalIgnoreCase) || a.ProductId.Contains("year", StringComparison.OrdinalIgnoreCase) ? "premium_annual" : "premium_monthly";
            await UpsertAsync(userId, planKey, a.Store, a.WillRenew ? SubscriptionStatus.Active : SubscriptionStatus.Cancelled, a.ExpiresAt, a.OriginalTransactionId, a.IsSandbox, a.WillRenew, ct);
            if (a.OriginalTransactionId is not null && !await db.PurchaseTransactions.AnyAsync(t => t.Store == a.Store && t.TransactionId == a.OriginalTransactionId, ct))
                db.PurchaseTransactions.Add(new PurchaseTransaction { UserId = userId, Store = a.Store, ProductId = a.ProductId, TransactionId = a.OriginalTransactionId, PurchasedAt = a.PurchasedAt ?? Now, ExpiresAt = a.ExpiresAt, IsSandbox = a.IsSandbox });
        }
        await db.SaveChangesAsync(ct);
        return await StatusAsync(userId, ct);
    }

    /// <summary>RevenueCat webhook: idempotent by event id; re-fetches authoritative state.</summary>
    public async Task HandleRevenueCatWebhookAsync(string? authorization, JsonObject body, CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(O.WebhookAuthorization) || authorization != O.WebhookAuthorization) throw AppException.Unauthorized();
        var ev = body["event"] as JsonObject ?? throw AppException.BadRequest("Missing event");
        var eventId = ev["id"]?.GetValue<string>() ?? throw AppException.BadRequest("Missing event id");
        if (await db.ProviderWebhookEvents.AnyAsync(e => e.Provider == "revenuecat" && e.EventId == eventId, ct)) return;
        var record = new ProviderWebhookEvent { Provider = "revenuecat", EventId = eventId, Type = ev["type"]?.GetValue<string>() ?? "", PayloadJson = body.ToJsonString() };
        db.ProviderWebhookEvents.Add(record);
        await db.SaveChangesAsync(ct);
        try
        {
            var appUserId = ev["app_user_id"]?.GetValue<string>();
            if (Guid.TryParse(appUserId, out var userId) && await db.Users.AnyAsync(u => u.Id == userId, ct)) await SyncAsync(userId, ct);
            record.ProcessedAt = Now;
        }
        catch (Exception e)
        {
            logger.LogError(e, "RevenueCat webhook processing failed for event {EventId}", eventId);
            record.Error = e.Message;
        }
        await db.SaveChangesAsync(ct);
    }

    public async Task GrantPromotionalAsync(Guid userId, DateTime? expiresAt, CancellationToken ct)
    {
        db.Entitlements.Add(new Entitlement { UserId = userId, Key = "premium", Source = "promotional", ExpiresAt = expiresAt });
        await db.SaveChangesAsync(ct);
        await audit.LogAsync("admin.grant_entitlement", "user", userId.ToString(), new { expiresAt }, ct);
    }
}
