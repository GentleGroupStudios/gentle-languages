using System.Security.Claims;
using System.Text;
using System.Text.Json.Serialization;
using System.Threading.RateLimiting;
using FluentValidation;
using GentleLanguages.Api;
using GentleLanguages.Api.Endpoints;
using GentleLanguages.Application.Common;
using GentleLanguages.Domain;
using GentleLanguages.Infrastructure;
using GentleLanguages.Infrastructure.Persistence;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.HttpOverrides;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.Extensions.Diagnostics.HealthChecks;
using Microsoft.IdentityModel.Tokens;
using Scalar.AspNetCore;
using Serilog;

Log.Logger = new LoggerConfiguration().WriteTo.Console().CreateBootstrapLogger();

try
{
    var builder = WebApplication.CreateBuilder(args);
    builder.Host.UseSerilog((ctx, services, cfg) => cfg
        .ReadFrom.Configuration(ctx.Configuration)
        .ReadFrom.Services(services)
        .Enrich.FromLogContext()
        .WriteTo.Console());

    var config = builder.Configuration;
    var isTesting = builder.Environment.IsEnvironment("Testing");
    builder.Services.AddGentleInfrastructure(config, runBackgroundServices: !isTesting && config.GetValue("App:BackgroundServices", true));

    // ---------------------------------------------------------------- JSON, validation, problem details
    builder.Services.ConfigureHttpJsonOptions(o =>
    {
        o.SerializerOptions.Converters.Add(new JsonStringEnumConverter(System.Text.Json.JsonNamingPolicy.CamelCase));
        o.SerializerOptions.DefaultIgnoreCondition = JsonIgnoreCondition.Never;
    });
    builder.Services.AddValidatorsFromAssemblyContaining<Program>();
    builder.Services.AddProblemDetails();
    builder.Services.AddExceptionHandler<AppExceptionHandler>();

    // ---------------------------------------------------------------- authentication
    var jwt = config.GetSection(JwtOptions.Section).Get<JwtOptions>() ?? new JwtOptions();
    if (string.IsNullOrWhiteSpace(jwt.SigningKey) || jwt.SigningKey.Length < 32)
    {
        if (builder.Environment.IsProduction())
            throw new InvalidOperationException("Jwt:SigningKey must be configured (at least 32 characters) in production.");
        // Development/Testing only: an ephemeral key, so tokens stop working after a restart.
        jwt.SigningKey = Convert.ToBase64String(System.Security.Cryptography.RandomNumberGenerator.GetBytes(48));
        builder.Services.PostConfigure<JwtOptions>(o => o.SigningKey = jwt.SigningKey);
        Log.Warning("Jwt:SigningKey is not configured; using an ephemeral development key");
    }
    builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
        .AddJwtBearer(o =>
        {
            o.MapInboundClaims = false;
            o.TokenValidationParameters = new TokenValidationParameters
            {
                ValidIssuer = jwt.Issuer,
                ValidAudience = jwt.Audience,
                IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwt.SigningKey)),
                ValidateIssuerSigningKey = true,
                ValidateLifetime = true,
                ClockSkew = TimeSpan.FromSeconds(30),
                RoleClaimType = ClaimTypes.Role,
                NameClaimType = "sub",
            };
        });
    builder.Services.AddAuthorizationBuilder()
        .AddPolicy(Policies.User, p => p.RequireAuthenticatedUser())
        .AddPolicy(Policies.Registered, p => p.RequireAuthenticatedUser().RequireClaim("guest", "false"))
        .AddPolicy(Policies.Staff, p => p.RequireRole(Roles.Staff))
        .AddPolicy(Policies.ContentEdit, p => p.RequireRole(Roles.ContentCreator, Roles.Translator, Roles.Administrator, Roles.SuperAdministrator))
        .AddPolicy(Policies.ContentCreate, p => p.RequireRole(Roles.ContentCreator, Roles.Administrator, Roles.SuperAdministrator))
        .AddPolicy(Policies.Review, p => p.RequireRole(Roles.Reviewer, Roles.Administrator, Roles.SuperAdministrator))
        .AddPolicy(Policies.Admin, p => p.RequireRole(Roles.Admins));

    // ---------------------------------------------------------------- rate limiting
    var authPerMinute = config.GetValue("RateLimits:AuthPerMinute", 10);
    var aiPerMinute = config.GetValue("RateLimits:AiPerMinute", 20);
    var globalPerMinute = config.GetValue("RateLimits:GlobalPerMinute", 300);
    builder.Services.AddRateLimiter(o =>
    {
        o.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
        static string Key(HttpContext ctx) => ctx.User.FindFirstValue("sub") ?? ctx.Connection.RemoteIpAddress?.ToString() ?? "anonymous";
        o.GlobalLimiter = PartitionedRateLimiter.Create<HttpContext, string>(ctx =>
            RateLimitPartition.GetFixedWindowLimiter(Key(ctx), _ => new FixedWindowRateLimiterOptions { PermitLimit = globalPerMinute, Window = TimeSpan.FromMinutes(1), QueueLimit = 0 }));
        o.AddPolicy(Policies.AuthRate, ctx => RateLimitPartition.GetFixedWindowLimiter(ctx.Connection.RemoteIpAddress?.ToString() ?? "anonymous",
            _ => new FixedWindowRateLimiterOptions { PermitLimit = authPerMinute, Window = TimeSpan.FromMinutes(1), QueueLimit = 0 }));
        o.AddPolicy(Policies.AiRate, ctx => RateLimitPartition.GetFixedWindowLimiter(Key(ctx),
            _ => new FixedWindowRateLimiterOptions { PermitLimit = aiPerMinute, Window = TimeSpan.FromMinutes(1), QueueLimit = 0 }));
        o.OnRejected = async (ctx, ct) =>
        {
            ctx.HttpContext.Response.ContentType = "application/problem+json";
            await ctx.HttpContext.Response.WriteAsJsonAsync(new { type = "about:blank", title = "Too many requests", status = 429, code = "rate_limited" }, ct);
        };
    });

    // ---------------------------------------------------------------- CORS (admin app, Expo web dev server)
    var origins = (config["Cors:Origins"] ?? "http://localhost:8081,http://localhost:5173,http://localhost:19006")
        .Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries);
    builder.Services.AddCors(o => o.AddDefaultPolicy(p => p.WithOrigins(origins).AllowAnyHeader().AllowAnyMethod().AllowCredentials()
        .WithExposedHeaders("Content-Disposition")));

    builder.Services.AddHealthChecks().AddDbContextCheck<AppDbContext>("database", HealthStatus.Unhealthy, ["ready"]);
    builder.Services.AddOpenApi("v1", o => o.AddDocumentTransformer((doc, _, _) =>
    {
        doc.Info.Title = "Gentlingo API";
        doc.Info.Version = "v1";
        return Task.CompletedTask;
    }));
    builder.Services.Configure<ForwardedHeadersOptions>(o =>
    {
        o.ForwardedHeaders = ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedProto;
        o.KnownIPNetworks.Clear();
        o.KnownProxies.Clear();
    });
    builder.Services.Configure<Microsoft.AspNetCore.Http.Features.FormOptions>(o => o.MultipartBodyLengthLimit = 210L * 1024 * 1024);

    var app = builder.Build();

    // ---------------------------------------------------------------- CLI commands (run, then exit)
    if (await CliCommands.TryRunAsync(app, args)) return 0;

    await StartupTasks.RunAsync(app);

    app.UseForwardedHeaders();
    app.UseExceptionHandler();
    app.UseStatusCodePages();
    if (!app.Environment.IsDevelopment() && !isTesting) app.UseHsts();
    if (config.GetValue("App:HttpsRedirect", false)) app.UseHttpsRedirection();
    app.UseSerilogRequestLogging(o =>
    {
        // Never log query strings (tokens could appear there) or bodies.
        o.MessageTemplate = "HTTP {RequestMethod} {RequestPath} responded {StatusCode} in {Elapsed:0} ms";
    });
    app.Use(async (ctx, next) =>
    {
        ctx.Response.Headers["X-Content-Type-Options"] = "nosniff";
        ctx.Response.Headers["Referrer-Policy"] = "no-referrer";
        ctx.Response.Headers["X-Frame-Options"] = "DENY";
        await next();
    });
    app.UseCors();
    app.UseAuthentication();
    app.UseAuthorization();
    app.UseRateLimiter();

    if (app.Environment.IsDevelopment() || config.GetValue("Api:ExposeDocs", false))
    {
        app.MapOpenApi();
        app.MapScalarApiReference();
    }

    app.MapHealthEndpoints();
    app.MapMediaEndpoints();
    app.MapAccountPageEndpoints(); // /verify-email and /reset-password pages opened from emails
    var v1 = app.MapGroup("/api/v1").WithOpenApi();
    v1.MapAuthEndpoints();
    v1.MapMeEndpoints();
    v1.MapCatalogEndpoints();
    v1.MapLearningEndpoints();
    v1.MapPracticeEndpoints();
    v1.MapAiEndpoints();
    v1.MapAdminEndpoints();

    app.Run();
    return 0;
}
catch (Exception e) when (e is not HostAbortedException)
{
    Log.Fatal(e, "Host terminated unexpectedly");
    return 1;
}
finally
{
    Log.CloseAndFlush();
}

public partial class Program;
