using System.Text.Json;
using GentleLanguages.Application.Common;
using GentleLanguages.Application.Contracts;
using GentleLanguages.Domain;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;

namespace GentleLanguages.Application.Services;

// ---------------------------------------------------------------- admin DTOs (mirror packages/shared-types/src/api.ts)
public record AdminUsersStats(int Total, int ActiveToday, int Active7d, int NewToday, int New7d, int Guests);
public record AdminContentStats(int Languages, int Chapters, int Lessons, int LessonsAvailable, int Vocabulary, int Grammar, int Exercises, int Readings, int Dialogues, Dictionary<string, int> ByStatus);
public record AdminSubscriptionStats(int Active, int Trial, int Sandbox);
public record AdminAiStats(int MessagesToday, int TokensToday, decimal CostTodayUsd);
public record AdminHealth(string Database, string Ai, string Speech, string Email);
public record AdminDashboardDto(AdminUsersStats Users, int Enrollments, int LessonsCompleted7d, AdminContentStats Content, AdminSubscriptionStats Subscriptions, AdminAiStats Ai, AdminHealth Health);
public record AdminUserDto(Guid Id, string? Email, string DisplayName, bool IsGuest, bool EmailVerified, IReadOnlyList<string> Roles, DateTime CreatedAt,
    DateTime? LastActiveAt, bool Suspended, bool Premium, int Enrollments, int Xp);
public record SuspendRequest(string? Reason);
public record GrantEntitlementRequest(string Key, DateTime? ExpiresAt);
public record FeatureFlagDto(string Key, bool Enabled, string? Description, DateTime UpdatedAt);
public record UpdateFeatureFlagRequest(bool Enabled, string? Description);
public record AppSettingDto(string Key, string Value, string? Description, bool IsSecret, DateTime UpdatedAt);
public record UpdateSettingRequest(string Value, string? Description);
public record AuditLogDto(long Id, DateTime At, Guid? UserId, string? UserEmail, string Action, string? EntityType, string? EntityId, string? Details, string? Ip);
public record AdminFeedbackDto(Guid Id, Guid? UserId, string Type, string Message, DateTime CreatedAt, string Status);
public record AdminSupportDto(Guid Id, Guid? UserId, string? Email, string Subject, string Message, DateTime CreatedAt, string Status);
public record UpdateStatusRequest(string Status);
public record AdminAiUsageDto(string Date, int Messages, int InputTokens, int OutputTokens, decimal CostUsd, int Users);
public record SystemDiagnosticsDto(string Environment, string Version, string Framework, DateTime ServerTime, bool DatabaseReachable, IReadOnlyList<string> PendingMigrations,
    Dictionary<string, string> Providers, Dictionary<string, string> ContentVersions, Dictionary<string, string> ImportedContentVersions);

/// <summary>Configuration status that Infrastructure reports for diagnostics (no secrets).</summary>
public interface IProviderStatus
{
    bool EmailConfigured { get; }
    string EnvironmentName { get; }
    Task<IReadOnlyList<string>> PendingMigrationsAsync(CancellationToken ct);
}

/// <summary>Dashboard, users, roles, flags, settings, audit logs, inbox, AI usage and diagnostics.</summary>
public class AdminService(
    IAppDbContext db,
    UserManager<AppUser> users,
    ICurrentUser current,
    IAuditLogger audit,
    SubscriptionService subscriptions,
    ContentImporter importer,
    IAiProvider ai,
    ISpeechProvider speech,
    IProviderStatus providers,
    TimeProvider clock)
{
    private DateTime Now => clock.GetUtcNow().UtcDateTime;
    private static readonly string[] AdminOnlyRoles = [Roles.Administrator, Roles.SuperAdministrator];

    public async Task<AdminDashboardDto> DashboardAsync(CancellationToken ct)
    {
        var now = Now;
        var today = now.Date;
        var week = now.AddDays(-7);
        var todayDate = DateOnly.FromDateTime(now);

        var usersStats = new AdminUsersStats(
            await db.Users.CountAsync(ct),
            await db.Users.CountAsync(u => u.LastActiveAt >= today, ct),
            await db.Users.CountAsync(u => u.LastActiveAt >= week, ct),
            await db.Users.CountAsync(u => u.CreatedAt >= today, ct),
            await db.Users.CountAsync(u => u.CreatedAt >= week, ct),
            await db.Users.CountAsync(u => u.IsGuest, ct));

        var byStatus = new Dictionary<string, int>();
        foreach (var s in Enum.GetValues<ContentStatus>())
            byStatus[s.ToString().ToLowerInvariant()] = await db.Lessons.CountAsync(l => l.IsAuthored && l.Status == s, ct);
        var content = new AdminContentStats(
            await db.Languages.CountAsync(ct),
            await db.Chapters.CountAsync(ct),
            await db.Lessons.CountAsync(ct),
            await db.Lessons.CountAsync(l => l.IsAuthored, ct),
            await db.VocabularyEntries.CountAsync(ct),
            await db.GrammarTopics.CountAsync(ct),
            await db.Exercises.CountAsync(ct),
            await db.LibraryItems.CountAsync(i => i.Kind == "reading", ct),
            await db.LibraryItems.CountAsync(i => i.Kind == "listening", ct),
            byStatus);

        var subs = new AdminSubscriptionStats(
            await db.UserSubscriptions.CountAsync(s => s.Status == SubscriptionStatus.Active, ct),
            await db.UserSubscriptions.CountAsync(s => s.Status == SubscriptionStatus.Trial, ct),
            await db.Entitlements.CountAsync(e => e.IsSandbox && e.RevokedAt == null && (e.ExpiresAt == null || e.ExpiresAt > now), ct));

        var aiToday = await db.AiUsageRecords.Where(u => u.Date == todayDate)
            .GroupBy(_ => 1)
            .Select(g => new { Count = g.Count(), Tokens = g.Sum(x => x.InputTokens + x.OutputTokens), Cost = g.Sum(x => x.CostUsd) })
            .FirstOrDefaultAsync(ct);

        bool dbOk;
        try { dbOk = await db.Database.CanConnectAsync(ct); } catch { dbOk = false; }

        return new AdminDashboardDto(
            usersStats,
            await db.CourseEnrollments.CountAsync(ct),
            await db.UserLessonProgress.CountAsync(p => p.Completed && p.CompletedAt >= week, ct),
            content,
            subs,
            new AdminAiStats(aiToday?.Count ?? 0, aiToday?.Tokens ?? 0, aiToday?.Cost ?? 0),
            new AdminHealth(dbOk ? "healthy" : "unhealthy", ai.Enabled ? "configured" : "not_configured",
                speech.Enabled ? "configured" : "not_configured", providers.EmailConfigured ? "configured" : "not_configured"));
    }

    // ------------------------------------------------------------------ users

    public async Task<Paged<AdminUserDto>> UsersAsync(string? q, string? role, int page, int pageSize, CancellationToken ct)
    {
        page = Math.Max(1, page); pageSize = Math.Clamp(pageSize, 1, 100);
        var query = db.Users.AsNoTracking();
        if (!string.IsNullOrWhiteSpace(q))
        {
            var term = q.Trim();
            query = Guid.TryParse(term, out var gid)
                ? query.Where(u => u.Id == gid)
                : query.Where(u => (u.Email != null && u.Email.Contains(term)) || u.DisplayName.Contains(term));
        }
        if (!string.IsNullOrWhiteSpace(role))
        {
            var roleId = await db.Roles.Where(r => r.Name == role).Select(r => r.Id).FirstOrDefaultAsync(ct);
            query = query.Where(u => db.UserRoles.Any(ur => ur.UserId == u.Id && ur.RoleId == roleId));
        }
        var total = await query.CountAsync(ct);
        var list = await query.OrderByDescending(u => u.CreatedAt).Skip((page - 1) * pageSize).Take(pageSize).ToListAsync(ct);
        var items = new List<AdminUserDto>();
        foreach (var u in list) items.Add(await ToDto(u, ct));
        return new Paged<AdminUserDto>(items, page, pageSize, total);
    }

    public async Task<AdminUserDto> UserAsync(Guid id, CancellationToken ct) =>
        await ToDto(await db.Users.AsNoTracking().FirstOrDefaultAsync(u => u.Id == id, ct) ?? throw AppException.NotFound("User"), ct);

    private async Task<AdminUserDto> ToDto(AppUser u, CancellationToken ct)
    {
        var roleNames = await db.UserRoles.Where(ur => ur.UserId == u.Id).Join(db.Roles, ur => ur.RoleId, r => r.Id, (_, r) => r.Name!).ToListAsync(ct);
        return new AdminUserDto(u.Id, u.Email, u.DisplayName, u.IsGuest, u.EmailConfirmed, roleNames, u.CreatedAt, u.LastActiveAt, u.SuspendedAt != null,
            await subscriptions.IsPremiumAsync(u.Id, ct),
            await db.CourseEnrollments.CountAsync(e => e.UserId == u.Id, ct),
            await db.XpTransactions.Where(x => x.UserId == u.Id).SumAsync(x => (int?)x.Amount, ct) ?? 0);
    }

    public async Task<AdminUserDto> SetRolesAsync(Guid id, IReadOnlyList<string> requested, CancellationToken ct)
    {
        if (requested.Any(r => !Roles.All.Contains(r))) throw AppException.Validation("roles", "Unknown role.");
        var user = await users.FindByIdAsync(id.ToString()) ?? throw AppException.NotFound("User");
        if (user.IsGuest) throw AppException.Validation("roles", "Guest accounts cannot have staff roles.");
        var currentRoles = await users.GetRolesAsync(user);
        var isSuper = current.Roles.Contains(Roles.SuperAdministrator);
        var wanted = requested.Append(Roles.User).Distinct().ToList();
        var toAdd = wanted.Except(currentRoles).ToList();
        var toRemove = currentRoles.Except(wanted).ToList();
        // Administrators may only grant or remove non-admin roles; only SuperAdministrators manage admin roles.
        if (!isSuper && toAdd.Concat(toRemove).Any(r => AdminOnlyRoles.Contains(r)))
            throw AppException.Forbidden("Only a SuperAdministrator can change administrator roles.");
        if (id == current.Id && toRemove.Any(r => AdminOnlyRoles.Contains(r)))
            throw AppException.Validation("roles", "You cannot remove your own administrator role.");
        if (toRemove.Contains(Roles.SuperAdministrator))
        {
            var superRoleId = await db.Roles.Where(r => r.Name == Roles.SuperAdministrator).Select(r => r.Id).FirstAsync(ct);
            if (await db.UserRoles.CountAsync(ur => ur.RoleId == superRoleId, ct) <= 1)
                throw AppException.Validation("roles", "At least one SuperAdministrator must remain.");
        }
        if (toAdd.Count > 0) Check(await users.AddToRolesAsync(user, toAdd));
        if (toRemove.Count > 0) Check(await users.RemoveFromRolesAsync(user, toRemove));
        await users.UpdateSecurityStampAsync(user);
        await audit.LogAsync("user.roles", "user", id.ToString(), new { added = toAdd, removed = toRemove }, ct);
        return await UserAsync(id, ct);
    }

    private static void Check(IdentityResult r)
    {
        if (!r.Succeeded) throw AppException.Validation("roles", string.Join(" ", r.Errors.Select(e => e.Description)));
    }

    public async Task SuspendAsync(Guid id, string? reason, bool suspend, CancellationToken ct)
    {
        if (id == current.Id) throw AppException.Validation("id", "You cannot suspend yourself.");
        var user = await db.Users.FirstOrDefaultAsync(u => u.Id == id, ct) ?? throw AppException.NotFound("User");
        var targetRoles = await db.UserRoles.Where(ur => ur.UserId == id).Join(db.Roles, ur => ur.RoleId, r => r.Id, (_, r) => r.Name!).ToListAsync(ct);
        if (targetRoles.Contains(Roles.SuperAdministrator) && !current.Roles.Contains(Roles.SuperAdministrator))
            throw AppException.Forbidden("Only a SuperAdministrator can suspend a SuperAdministrator.");
        user.SuspendedAt = suspend ? Now : null;
        user.SuspensionReason = suspend ? reason?[..Math.Min(reason.Length, 500)] : null;
        if (suspend)
            await db.RefreshTokens.Where(t => t.UserId == id && t.RevokedAt == null).ExecuteUpdateAsync(s => s.SetProperty(t => t.RevokedAt, Now), ct);
        await db.SaveChangesAsync(ct);
        await audit.LogAsync(suspend ? "user.suspend" : "user.unsuspend", "user", id.ToString(), new { reason }, ct);
    }

    public async Task GrantEntitlementAsync(Guid id, GrantEntitlementRequest r, CancellationToken ct)
    {
        if (r.Key != "premium") throw AppException.Validation("key", "Only the 'premium' entitlement exists.");
        if (r.ExpiresAt is { } e && e <= Now) throw AppException.Validation("expiresAt", "Expiry must be in the future.");
        _ = await db.Users.AsNoTracking().FirstOrDefaultAsync(u => u.Id == id, ct) ?? throw AppException.NotFound("User");
        await subscriptions.GrantPromotionalAsync(id, r.ExpiresAt, ct);
        await audit.LogAsync("user.entitlement.grant", "user", id.ToString(), new { r.Key, r.ExpiresAt }, ct);
    }

    // ------------------------------------------------------------------ flags & settings

    public async Task<List<FeatureFlagDto>> FlagsAsync(CancellationToken ct) =>
        await db.FeatureFlags.AsNoTracking().OrderBy(f => f.Key).Select(f => new FeatureFlagDto(f.Key, f.Enabled, f.Description, f.UpdatedAt)).ToListAsync(ct);

    public async Task<FeatureFlagDto> SetFlagAsync(string key, UpdateFeatureFlagRequest r, CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(key) || key.Length > 64) throw AppException.Validation("key", "Invalid key.");
        var f = await db.FeatureFlags.FirstOrDefaultAsync(x => x.Key == key, ct);
        if (f is null) { f = new FeatureFlag { Key = key }; db.FeatureFlags.Add(f); }
        f.Enabled = r.Enabled;
        if (r.Description is not null) f.Description = r.Description[..Math.Min(r.Description.Length, 300)];
        f.UpdatedAt = Now;
        await db.SaveChangesAsync(ct);
        await audit.LogAsync("flag.update", "feature_flag", key, new { r.Enabled }, ct);
        return new FeatureFlagDto(f.Key, f.Enabled, f.Description, f.UpdatedAt);
    }

    public async Task<List<AppSettingDto>> SettingsAsync(CancellationToken ct) =>
        await db.ApplicationSettings.AsNoTracking().OrderBy(s => s.Key).Select(s => new AppSettingDto(s.Key, s.Value, s.Description, false, s.UpdatedAt)).ToListAsync(ct);

    /// <summary>Application settings are non-secret runtime values. Secrets belong in hosting configuration, never here.</summary>
    public async Task<AppSettingDto> SetSettingAsync(string key, UpdateSettingRequest r, CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(key) || key.Length > 100) throw AppException.Validation("key", "Invalid key.");
        if (key.Contains("secret", StringComparison.OrdinalIgnoreCase) || key.Contains("password", StringComparison.OrdinalIgnoreCase) || key.Contains("key", StringComparison.OrdinalIgnoreCase) && key.EndsWith("apikey", StringComparison.OrdinalIgnoreCase))
            throw AppException.Validation("key", "Secrets must be configured in the hosting environment, not in application settings.");
        if ((r.Value ?? "").Length > 4000) throw AppException.Validation("value", "Value is too long.");
        var s = await db.ApplicationSettings.FirstOrDefaultAsync(x => x.Key == key, ct);
        if (s is null) { s = new ApplicationSetting { Key = key }; db.ApplicationSettings.Add(s); }
        s.Value = r.Value ?? "";
        if (r.Description is not null) s.Description = r.Description;
        s.UpdatedAt = Now;
        await db.SaveChangesAsync(ct);
        await audit.LogAsync("setting.update", "setting", key, null, ct);
        return new AppSettingDto(s.Key, s.Value, s.Description, false, s.UpdatedAt);
    }

    // ------------------------------------------------------------------ audit, inbox, AI usage

    public async Task<Paged<AuditLogDto>> AuditLogsAsync(int page, int pageSize, Guid? userId, string? action, CancellationToken ct)
    {
        page = Math.Max(1, page); pageSize = Math.Clamp(pageSize, 1, 200);
        var q = db.AuditLogs.AsNoTracking();
        if (userId is { } uid) q = q.Where(a => a.UserId == uid);
        if (!string.IsNullOrWhiteSpace(action)) q = q.Where(a => a.Action.StartsWith(action));
        var total = await q.CountAsync(ct);
        var items = await q.OrderByDescending(a => a.Id).Skip((page - 1) * pageSize).Take(pageSize)
            .Select(a => new AuditLogDto(a.Id, a.At, a.UserId, a.UserEmail, a.Action, a.EntityType, a.EntityId, a.Details, a.Ip)).ToListAsync(ct);
        return new Paged<AuditLogDto>(items, page, pageSize, total);
    }

    public async Task<Paged<AdminFeedbackDto>> FeedbackAsync(string? status, int page, int pageSize, CancellationToken ct)
    {
        page = Math.Max(1, page); pageSize = Math.Clamp(pageSize, 1, 100);
        var q = db.UserFeedback.AsNoTracking();
        if (!string.IsNullOrWhiteSpace(status)) q = q.Where(f => f.Status == status);
        var total = await q.CountAsync(ct);
        var items = await q.OrderByDescending(f => f.CreatedAt).Skip((page - 1) * pageSize).Take(pageSize)
            .Select(f => new AdminFeedbackDto(f.Id, f.UserId, f.Type, f.Message, f.CreatedAt, f.Status)).ToListAsync(ct);
        return new Paged<AdminFeedbackDto>(items, page, pageSize, total);
    }

    public async Task SetFeedbackStatusAsync(Guid id, string status, CancellationToken ct)
    {
        if (status is not ("new" or "triaged" or "closed")) throw AppException.Validation("status", "Status must be new, triaged or closed.");
        var f = await db.UserFeedback.FirstOrDefaultAsync(x => x.Id == id, ct) ?? throw AppException.NotFound("Feedback");
        f.Status = status;
        await db.SaveChangesAsync(ct);
        await audit.LogAsync("feedback.status", "feedback", id.ToString(), new { status }, ct);
    }

    public async Task<Paged<AdminSupportDto>> SupportAsync(string? status, int page, int pageSize, CancellationToken ct)
    {
        page = Math.Max(1, page); pageSize = Math.Clamp(pageSize, 1, 100);
        var q = db.SupportRequests.AsNoTracking();
        if (!string.IsNullOrWhiteSpace(status)) q = q.Where(f => f.Status == status);
        var total = await q.CountAsync(ct);
        var items = await q.OrderByDescending(f => f.CreatedAt).Skip((page - 1) * pageSize).Take(pageSize)
            .Select(f => new AdminSupportDto(f.Id, f.UserId, f.Email, f.Subject, f.Message, f.CreatedAt, f.Status)).ToListAsync(ct);
        return new Paged<AdminSupportDto>(items, page, pageSize, total);
    }

    public async Task SetSupportStatusAsync(Guid id, string status, CancellationToken ct)
    {
        if (status is not ("open" or "answered" or "closed")) throw AppException.Validation("status", "Status must be open, answered or closed.");
        var s = await db.SupportRequests.FirstOrDefaultAsync(x => x.Id == id, ct) ?? throw AppException.NotFound("Support request");
        s.Status = status;
        await db.SaveChangesAsync(ct);
        await audit.LogAsync("support.status", "support", id.ToString(), new { status }, ct);
    }

    public async Task<List<AdminAiUsageDto>> AiUsageAsync(int days, CancellationToken ct)
    {
        days = Math.Clamp(days, 1, 90);
        var from = DateOnly.FromDateTime(Now.AddDays(-days + 1));
        var rows = await db.AiUsageRecords.AsNoTracking().Where(u => u.Date >= from)
            .GroupBy(u => u.Date)
            .Select(g => new { Date = g.Key, Messages = g.Count(), In = g.Sum(x => x.InputTokens), Out = g.Sum(x => x.OutputTokens), Cost = g.Sum(x => x.CostUsd), Users = g.Select(x => x.UserId).Distinct().Count() })
            .ToListAsync(ct);
        return rows.OrderBy(r => r.Date).Select(r => new AdminAiUsageDto(r.Date.ToString("yyyy-MM-dd"), r.Messages, r.In, r.Out, r.Cost, r.Users)).ToList();
    }

    public async Task<SystemDiagnosticsDto> SystemAsync(CancellationToken ct)
    {
        bool reachable;
        IReadOnlyList<string> pending = [];
        try
        {
            reachable = await db.Database.CanConnectAsync(ct);
            if (reachable) pending = await providers.PendingMigrationsAsync(ct);
        }
        catch { reachable = false; }
        var version = typeof(AdminService).Assembly.GetName().Version?.ToString() ?? "0.0.0";
        return new SystemDiagnosticsDto(
            providers.EnvironmentName, version, System.Runtime.InteropServices.RuntimeInformation.FrameworkDescription, Now, reachable, pending,
            new Dictionary<string, string>
            {
                ["ai"] = ai.Enabled ? ai.Name : "none",
                ["speech"] = speech.Enabled ? speech.Name : "none",
                ["email"] = providers.EmailConfigured ? "smtp" : "log-only",
            },
            importer.AvailableVersions(),
            await importer.LastImportedVersionsAsync(ct));
    }
}
