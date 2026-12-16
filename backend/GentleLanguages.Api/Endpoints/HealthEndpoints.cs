using System.Reflection;
using System.Text.Json;
using GentleLanguages.Application.Common;
using Microsoft.AspNetCore.Diagnostics.HealthChecks;
using Microsoft.AspNetCore.StaticFiles;
using Microsoft.Extensions.Diagnostics.HealthChecks;

namespace GentleLanguages.Api.Endpoints;

public static class HealthEndpoints
{
    private static readonly string Version =
        typeof(Program).Assembly.GetCustomAttribute<AssemblyInformationalVersionAttribute>()?.InformationalVersion ?? "dev";

    private static Task Write(HttpContext ctx, HealthReport report)
    {
        ctx.Response.ContentType = "application/json";
        return ctx.Response.WriteAsync(JsonSerializer.Serialize(new
        {
            status = report.Status.ToString().ToLowerInvariant(),
            version = Version,
            checks = report.Entries.ToDictionary(e => e.Key, e => e.Value.Status.ToString().ToLowerInvariant()),
            durationMs = (int)report.TotalDuration.TotalMilliseconds,
        }));
    }

    public static void MapHealthEndpoints(this IEndpointRouteBuilder app)
    {
        app.MapHealthChecks("/api/health", new HealthCheckOptions { ResponseWriter = Write }).DisableRateLimiting();
        app.MapHealthChecks("/api/health/live", new HealthCheckOptions { Predicate = _ => false, ResponseWriter = Write }).DisableRateLimiting();
        app.MapHealthChecks("/api/health/ready", new HealthCheckOptions
        {
            Predicate = c => c.Tags.Contains("ready"),
            ResponseWriter = Write,
            ResultStatusCodes = { [HealthStatus.Degraded] = 200, [HealthStatus.Unhealthy] = 503 },
        }).DisableRateLimiting();
    }

    private static readonly FileExtensionContentTypeProvider ContentTypes = new();

    /// <summary>Serves cached media (synthesized audio, uploaded images) from the configured file store.</summary>
    public static void MapMediaEndpoints(this IEndpointRouteBuilder app)
    {
        app.MapGet("/media/{**key}", async (string key, IFileStore store, HttpContext ctx, CancellationToken ct) =>
        {
            if (string.IsNullOrWhiteSpace(key) || key.Contains("..")) return Results.NotFound();
            var stream = await store.OpenAsync(key, ct);
            if (stream is null) return Results.NotFound();
            // Keys are content-addressed (hash of the input), so the bytes never change for a key.
            ctx.Response.Headers.CacheControl = "public, max-age=31536000, immutable";
            return Results.Stream(stream, ContentTypes.TryGetContentType(key, out var type) ? type : "application/octet-stream", enableRangeProcessing: true);
        }).ExcludeFromDescription().DisableRateLimiting();
    }
}
