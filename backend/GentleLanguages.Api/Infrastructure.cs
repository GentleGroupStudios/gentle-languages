using System.Security.Claims;
using FluentValidation;
using GentleLanguages.Application.Common;
using GentleLanguages.Application.Services;
using GentleLanguages.Domain;
using GentleLanguages.Infrastructure.Persistence;
using GentleLanguages.Infrastructure.Seeding;
using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace GentleLanguages.Api;

public static class Policies
{
    public const string User = "user", Registered = "registered", Staff = "staff", ContentEdit = "content-edit", ContentCreate = "content-create",
        Review = "review", Admin = "admin", AuthRate = "auth", AiRate = "ai";
}

/// <summary>Maps exceptions to RFC 7807 Problem Details with a stable machine-readable "code".</summary>
public sealed class AppExceptionHandler(IProblemDetailsService problems, ILogger<AppExceptionHandler> log, IHostEnvironment env) : IExceptionHandler
{
    public async ValueTask<bool> TryHandleAsync(HttpContext ctx, Exception exception, CancellationToken ct)
    {
        var (status, code, title, detail, errors) = exception switch
        {
            AppException a => (a.Status, a.Code, a.Title, a.Detail, a.Errors),
            ValidationException v => (400, "validation_failed", "Validation failed", "One or more fields are invalid.",
                (IDictionary<string, string[]>?)v.Errors.GroupBy(e => Camel(e.PropertyName)).ToDictionary(g => g.Key, g => g.Select(e => e.ErrorMessage).ToArray())),
            BadHttpRequestException b => (b.StatusCode, "bad_request", "Bad request", "The request could not be read.", null),
            System.Text.Json.JsonException => (400, "bad_request", "Bad request", "The request body is not valid JSON.", null),
            DbUpdateConcurrencyException => (409, "concurrency_conflict", "Conflict", "The data was changed by another request. Please retry.", null),
            OperationCanceledException when ctx.RequestAborted.IsCancellationRequested => (499, "cancelled", "Request cancelled", null, null),
            _ => (500, "server_error", "Something went wrong", env.IsDevelopment() ? exception.Message : "An unexpected error occurred.", null),
        };
        if (status >= 500) log.LogError(exception, "Unhandled exception for {Method} {Path}", ctx.Request.Method, ctx.Request.Path);
        ctx.Response.StatusCode = status;
        var pd = new ProblemDetails { Status = status, Title = title, Detail = detail, Type = $"https://httpstatuses.io/{status}" };
        pd.Extensions["code"] = code;
        if (errors is not null) pd.Extensions["errors"] = errors;
        return await problems.TryWriteAsync(new ProblemDetailsContext { HttpContext = ctx, ProblemDetails = pd, Exception = exception });
    }

    private static string Camel(string s) => string.IsNullOrEmpty(s) ? s : char.ToLowerInvariant(s[0]) + s[1..];
}

/// <summary>Runs FluentValidation validators for a request body type.</summary>
public sealed class ValidationFilter<T> : IEndpointFilter where T : class
{
    public async ValueTask<object?> InvokeAsync(EndpointFilterInvocationContext ctx, EndpointFilterDelegate next)
    {
        var validator = ctx.HttpContext.RequestServices.GetService<IValidator<T>>();
        var arg = ctx.Arguments.OfType<T>().FirstOrDefault();
        if (validator is not null && arg is not null)
        {
            var result = await validator.ValidateAsync(arg, ctx.HttpContext.RequestAborted);
            if (!result.IsValid) throw new ValidationException(result.Errors);
        }
        return await next(ctx);
    }
}

public static class EndpointExtensions
{
    public static RouteHandlerBuilder Validate<T>(this RouteHandlerBuilder b) where T : class => b.AddEndpointFilter<ValidationFilter<T>>();

    public static Guid UserId(this ClaimsPrincipal p) =>
        Guid.TryParse(p.FindFirstValue("sub"), out var id) ? id : throw AppException.Unauthorized();

    public static string Ui(this HttpContext ctx, string? ui)
    {
        if (Languages.IsValid(ui)) return ui!;
        var header = ctx.Request.Headers.AcceptLanguage.ToString();
        return Languages.All.FirstOrDefault(l => header.StartsWith(l, StringComparison.OrdinalIgnoreCase)) ?? "en";
    }
}

/// <summary>Migrations (opt-in), reference data seeding and the optional bootstrap administrator.</summary>
public static class StartupTasks
{
    public static async Task RunAsync(WebApplication app)
    {
        var config = app.Configuration;
        using var scope = app.Services.CreateScope();
        var log = scope.ServiceProvider.GetRequiredService<ILogger<WebApplication>>();
        var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
        try
        {
            if (config["Database:Provider"] == "sqlite") await db.Database.EnsureCreatedAsync();
            else if (config.GetValue("Database:MigrateOnStartup", false))
            {
                log.LogInformation("Applying database migrations");
                await db.Database.MigrateAsync();
            }
            if (config.GetValue("Database:SeedOnStartup", true) && await db.Database.CanConnectAsync())
            {
                await scope.ServiceProvider.GetRequiredService<DataSeeder>().SeedAsync(CancellationToken.None);
                await CliCommands.EnsureBootstrapAdminAsync(scope.ServiceProvider, config, log);
            }
        }
        catch (Exception e)
        {
            // The API still starts (health/ready reports the database as unhealthy).
            log.LogError(e, "Database startup tasks failed");
        }
    }
}

/// <summary>
/// One-off maintenance commands:
///   migrate               apply EF Core migrations
///   seed                  seed reference data
///   import-content [dir]  import content dist packages
///   create-admin <email>  create or promote a SuperAdministrator; password from env GENTLE_ADMIN_PASSWORD
/// </summary>
public static class CliCommands
{
    public static async Task<bool> TryRunAsync(WebApplication app, string[] args)
    {
        if (args.Length == 0 || args[0].StartsWith('-')) return false;
        var command = args[0];
        if (command is not ("migrate" or "seed" or "import-content" or "create-admin")) return false;
        using var scope = app.Services.CreateScope();
        var sp = scope.ServiceProvider;
        var log = sp.GetRequiredService<ILogger<WebApplication>>();
        switch (command)
        {
            case "migrate":
                await sp.GetRequiredService<AppDbContext>().Database.MigrateAsync();
                log.LogInformation("Migrations applied");
                break;
            case "seed":
                await sp.GetRequiredService<DataSeeder>().SeedAsync(CancellationToken.None);
                break;
            case "import-content":
                var result = await sp.GetRequiredService<ContentImporter>().ImportFromDiskAsync("cli", onlyChanged: false, CancellationToken.None, args.Length > 1 ? args[1] : null);
                log.LogInformation("Import {Status}: {Summary}", result.Status, string.Join(", ", result.Summary.Select(kv => $"{kv.Key}={kv.Value}")));
                foreach (var e in result.Errors.Take(50)) log.LogWarning("Import error: {Error}", e);
                break;
            case "create-admin":
                if (args.Length < 2) throw new ArgumentException("Usage: create-admin <email> (password in GENTLE_ADMIN_PASSWORD)");
                var password = Environment.GetEnvironmentVariable("GENTLE_ADMIN_PASSWORD")
                    ?? throw new ArgumentException("Set the GENTLE_ADMIN_PASSWORD environment variable.");
                await CreateAdminAsync(sp, args[1], password, log);
                break;
        }
        return true;
    }

    /// <summary>Creates a SuperAdministrator from Bootstrap:AdminEmail + Bootstrap:AdminPassword (secret configuration) if set.</summary>
    public static async Task EnsureBootstrapAdminAsync(IServiceProvider sp, IConfiguration config, ILogger log)
    {
        var email = config["Bootstrap:AdminEmail"];
        var password = config["Bootstrap:AdminPassword"];
        if (string.IsNullOrWhiteSpace(email) || string.IsNullOrWhiteSpace(password)) return;
        await CreateAdminAsync(sp, email, password, log);
    }

    private static async Task CreateAdminAsync(IServiceProvider sp, string email, string password, ILogger log)
    {
        var users = sp.GetRequiredService<UserManager<AppUser>>();
        var db = sp.GetRequiredService<AppDbContext>();
        var normalized = users.NormalizeEmail(email);
        var user = await db.Users.FirstOrDefaultAsync(u => u.NormalizedEmail == normalized && !u.IsGuest);
        if (user is null)
        {
            user = new AppUser { UserName = $"u_{Guid.NewGuid():N}", Email = email, EmailConfirmed = true, DisplayName = "Administrator", OnboardingCompleted = false };
            var created = await users.CreateAsync(user, password);
            if (!created.Succeeded) throw new InvalidOperationException(string.Join(" ", created.Errors.Select(e => e.Description)));
            db.UserSettings.Add(new UserSettings { UserId = user.Id });
            await db.SaveChangesAsync();
        }
        foreach (var role in new[] { Roles.User, Roles.SuperAdministrator })
            if (!await users.IsInRoleAsync(user, role)) await users.AddToRoleAsync(user, role);
        log.LogInformation("SuperAdministrator ensured for {Email}", email);
    }
}
