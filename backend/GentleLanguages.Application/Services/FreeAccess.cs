using GentleLanguages.Application.Contracts;

namespace GentleLanguages.Application.Services;

/// <summary>
/// Gentlingo is completely free (owner decision 2026-12-27): no plans, subscriptions, in-app purchases,
/// trials or ads. Every feature is available to every user. The "premium" entitlement is kept in the
/// API contract only so existing clients keep working; it is always active.
/// Legacy billing tables (SubscriptionPlans, UserSubscriptions, Entitlements, PurchaseTransactions,
/// ProviderWebhookEvents) stay in the schema untouched but are no longer read or written.
/// </summary>
public static class FreeAccess
{
    public static IReadOnlyList<EntitlementDto> Entitlements { get; } = [new EntitlementDto("premium", true, null, "free", false)];
}
