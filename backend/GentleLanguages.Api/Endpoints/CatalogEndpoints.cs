using System.Security.Claims;
using GentleLanguages.Application.Contracts;
using GentleLanguages.Application.Services;

namespace GentleLanguages.Api.Endpoints;

public static class CatalogEndpoints
{
    public static void MapCatalogEndpoints(this RouteGroupBuilder api)
    {
        var g = api.MapGroup("").WithTags("Courses");
        g.MapGet("/languages", (string? ui, HttpContext ctx, CatalogService s, CancellationToken ct) => s.LanguagesAsync(ctx.Ui(ui), ct));
        g.MapGet("/courses", (string? ui, HttpContext ctx, CatalogService s, CancellationToken ct) =>
            s.CoursesAsync(Guid.TryParse(ctx.User.FindFirstValue("sub"), out var id) ? id : null, ctx.Ui(ui), ct));

        var u = g.MapGroup("").RequireAuthorization(Policies.User);
        u.MapPost("/courses/{courseId}/enroll", async (string courseId, EnrollRequest r, HttpContext ctx, CatalogService s, CancellationToken ct) =>
        {
            var userId = ctx.User.UserId();
            var enrollment = await s.EnrollAsync(userId, courseId, r.StartLevel, ct);
            // Enrolling activates the course; return the DTO with progress context.
            return await s.ActivateAsync(userId, enrollment.Id, ct);
        });
        u.MapPut("/enrollments/{id:guid}/activate", (Guid id, HttpContext ctx, CatalogService s, CancellationToken ct) => s.ActivateAsync(ctx.User.UserId(), id, ct));
        u.MapPut("/enrollments/{id:guid}/level", (Guid id, EnrollRequest r, HttpContext ctx, CatalogService s, CancellationToken ct) =>
            s.SetLevelAsync(ctx.User.UserId(), id, r.StartLevel, ct));
        u.MapDelete("/enrollments/{id:guid}", async (Guid id, bool? purge, HttpContext ctx, CatalogService s, CancellationToken ct) =>
        {
            await s.RemoveEnrollmentAsync(ctx.User.UserId(), id, purge ?? false, ct);
            return Results.NoContent();
        });
        u.MapGet("/courses/{courseId}/overview", (string courseId, string? ui, HttpContext ctx, CatalogService s, CancellationToken ct) =>
            s.OverviewAsync(ctx.User.UserId(), courseId, ctx.Ui(ui), ct));
        u.MapGet("/courses/{courseId}/levels/{level}", (string courseId, string level, HttpContext ctx, CatalogService s, CancellationToken ct) =>
            s.LevelAsync(ctx.User.UserId(), courseId, level.ToUpperInvariant(), ct));
    }
}
