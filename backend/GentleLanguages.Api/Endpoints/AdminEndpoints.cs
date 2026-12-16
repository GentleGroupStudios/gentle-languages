using System.Text.Json.Nodes;
using GentleLanguages.Application.Services;

namespace GentleLanguages.Api.Endpoints;

public static class AdminEndpoints
{
    private static int Page(int? p) => Math.Max(1, p ?? 1);
    private static int Size(int? s) => Math.Clamp(s ?? 50, 1, 200);

    public static void MapAdminEndpoints(this RouteGroupBuilder api)
    {
        var staff = api.MapGroup("/admin").WithTags("Admin").RequireAuthorization(Policies.Staff);
        var admin = staff.MapGroup("").RequireAuthorization(Policies.Admin);

        staff.MapGet("/dashboard", (AdminService s, CancellationToken ct) => s.DashboardAsync(ct));

        // ---------------------------------------------------------------- users
        admin.MapGet("/users", (string? q, string? role, int? page, int? pageSize, AdminService s, CancellationToken ct) =>
            s.UsersAsync(q, role, Page(page), Size(pageSize), ct));
        admin.MapGet("/users/{id:guid}", (Guid id, AdminService s, CancellationToken ct) => s.UserAsync(id, ct));
        admin.MapPut("/users/{id:guid}/roles", (Guid id, string[] roles, AdminService s, CancellationToken ct) => s.SetRolesAsync(id, roles, ct));
        admin.MapPost("/users/{id:guid}/suspend", async (Guid id, SuspendRequest? r, AdminService s, CancellationToken ct) =>
        {
            await s.SuspendAsync(id, r?.Reason, true, ct);
            return Results.NoContent();
        });
        admin.MapPost("/users/{id:guid}/unsuspend", async (Guid id, AdminService s, CancellationToken ct) =>
        {
            await s.SuspendAsync(id, null, false, ct);
            return Results.NoContent();
        });
        admin.MapPost("/users/{id:guid}/entitlements", async (Guid id, GrantEntitlementRequest r, AdminService s, CancellationToken ct) =>
        {
            await s.GrantEntitlementAsync(id, r, ct);
            return Results.NoContent();
        });

        // ---------------------------------------------------------------- content (literal routes before {entityType})
        var content = staff.MapGroup("/content");
        content.MapGet("/lessons", (string? lang, string? level, string? status, string? q, int? page, int? pageSize, AdminContentService s, CancellationToken ct) =>
            s.LessonsAsync(lang, level, status, q, Page(page), Size(pageSize), ct));
        content.MapGet("/vocabulary", (string? lang, string? q, string? level, int? page, int? pageSize, AdminContentService s, CancellationToken ct) =>
            s.VocabularyAsync(lang, q, level, Page(page), Size(pageSize), ct));
        content.MapGet("/vocabulary/{id}", (string id, AdminContentService s, CancellationToken ct) => s.VocabularyEntryAsync(id, ct));
        content.MapPut("/vocabulary/{id}", (string id, JsonObject doc, AdminContentService s, CancellationToken ct) => s.SaveVocabularyEntryAsync(id, doc, ct))
            .RequireAuthorization(Policies.ContentEdit);
        content.MapGet("/missing-translations", (string? lang, AdminContentService s, CancellationToken ct) => s.MissingTranslationsAsync(lang, ct));
        content.MapGet("/duplicates", (string? lang, AdminContentService s, CancellationToken ct) => s.DuplicatesAsync(lang, ct));
        content.MapGet("/coverage", (AdminContentService s, CancellationToken ct) => s.CoverageAsync(ct));
        content.MapGet("/export", async (string? lang, AdminContentService s, CancellationToken ct) =>
            Results.File(await s.ExportAsync(lang, ct), "application/zip", $"content-{lang ?? "all"}-{DateTime.UtcNow:yyyyMMddHHmm}.zip"))
            .RequireAuthorization(Policies.Admin);
        content.MapPost("/import", async (HttpRequest req, AdminContentService s, CancellationToken ct) =>
        {
            if (!req.HasFormContentType) return await s.ImportAsync(null, ct);
            var form = await req.ReadFormAsync(ct);
            var file = form.Files.GetFile("file") ?? form.Files.FirstOrDefault();
            if (file is null) return await s.ImportAsync(null, ct);
            await using var stream = file.OpenReadStream();
            return await s.ImportAsync(stream, ct);
        }).RequireAuthorization(Policies.Admin);
        content.MapGet("/import-jobs", (AdminContentService s, CancellationToken ct) => s.ImportJobsAsync(ct)).RequireAuthorization(Policies.Admin);
        content.MapPost("/bulk-status", async (BulkStatusRequest r, AdminContentService s, CancellationToken ct) =>
            Results.Ok(new { updated = await s.BulkStatusAsync(r, ct) })).RequireAuthorization(Policies.Review);

        content.MapGet("/{entityType}/{id}", (string entityType, string id, AdminContentService s, CancellationToken ct) => s.GetAsync(entityType, id, ct));
        content.MapPut("/{entityType}/{id}", (string entityType, string id, SaveContentDocumentRequest r, AdminContentService s, CancellationToken ct) =>
            s.SaveAsync(entityType, id, r, create: false, ct)).RequireAuthorization(Policies.ContentEdit);
        content.MapPost("/{entityType}", async (string entityType, SaveContentDocumentRequest r, AdminContentService s, CancellationToken ct) =>
        {
            var id = r.Document["id"]?.GetValue<string>();
            if (string.IsNullOrWhiteSpace(id)) throw Application.Common.AppException.Validation("document.id", "An id is required");
            var saved = await s.SaveAsync(entityType, id, r, create: true, ct);
            return Results.Json(saved, statusCode: 201);
        }).RequireAuthorization(Policies.ContentCreate);
        content.MapDelete("/{entityType}/{id}", async (string entityType, string id, AdminContentService s, CancellationToken ct) =>
        {
            await s.DeleteAsync(entityType, id, ct);
            return Results.NoContent();
        }).RequireAuthorization(Policies.ContentCreate);
        content.MapGet("/{entityType}/{id}/history", (string entityType, string id, AdminContentService s, CancellationToken ct) => s.HistoryAsync(entityType, id, ct));
        content.MapPost("/{entityType}/{id}/review", (string entityType, string id, AdminReviewRequest r, AdminContentService s, CancellationToken ct) =>
            s.ReviewAsync(entityType, id, r, ct)).RequireAuthorization(Policies.Review);

        // ---------------------------------------------------------------- system
        admin.MapGet("/feature-flags", (AdminService s, CancellationToken ct) => s.FlagsAsync(ct));
        admin.MapPut("/feature-flags/{key}", (string key, UpdateFeatureFlagRequest r, AdminService s, CancellationToken ct) => s.SetFlagAsync(key, r, ct));
        admin.MapGet("/settings", (AdminService s, CancellationToken ct) => s.SettingsAsync(ct));
        admin.MapPut("/settings/{key}", (string key, UpdateSettingRequest r, AdminService s, CancellationToken ct) => s.SetSettingAsync(key, r, ct));
        admin.MapGet("/audit-logs", (int? page, int? pageSize, Guid? userId, string? action, AdminService s, CancellationToken ct) =>
            s.AuditLogsAsync(Page(page), Size(pageSize), userId, action, ct));
        admin.MapGet("/feedback", (string? status, int? page, int? pageSize, AdminService s, CancellationToken ct) => s.FeedbackAsync(status, Page(page), Size(pageSize), ct));
        admin.MapPut("/feedback/{id:guid}", async (Guid id, UpdateStatusRequest r, AdminService s, CancellationToken ct) =>
        {
            await s.SetFeedbackStatusAsync(id, r.Status, ct);
            return Results.NoContent();
        });
        admin.MapGet("/support", (string? status, int? page, int? pageSize, AdminService s, CancellationToken ct) => s.SupportAsync(status, Page(page), Size(pageSize), ct));
        admin.MapPut("/support/{id:guid}", async (Guid id, UpdateStatusRequest r, AdminService s, CancellationToken ct) =>
        {
            await s.SetSupportStatusAsync(id, r.Status, ct);
            return Results.NoContent();
        });
        admin.MapGet("/ai/usage", (int? days, AdminService s, CancellationToken ct) => s.AiUsageAsync(Math.Clamp(days ?? 30, 1, 365), ct));
        admin.MapGet("/system", (AdminService s, CancellationToken ct) => s.SystemAsync(ct));
    }
}
