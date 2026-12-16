using GentleLanguages.Application.Common;
using GentleLanguages.Application.Services;
using GentleLanguages.Domain;
using GentleLanguages.Infrastructure.Persistence;
using GentleLanguages.Infrastructure.Providers;
using GentleLanguages.Infrastructure.Seeding;
using GentleLanguages.Infrastructure.Services;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace GentleLanguages.Infrastructure;

public static class DependencyInjection
{
    /// <summary>
    /// Registers persistence, identity, providers and application services.
    /// Database: ConnectionStrings:Default (SQL Server). Set it via user-secrets locally and via the hosting
    /// control panel / environment variable ConnectionStrings__Default in production. Never commit it.
    /// "Database:Provider" = "sqlite" is supported for tests and quick local runs.
    /// </summary>
    public static IServiceCollection AddGentleInfrastructure(this IServiceCollection services, IConfiguration config, bool runBackgroundServices = true)
    {
        services.Configure<AppOptions>(config.GetSection(AppOptions.Section));
        services.Configure<JwtOptions>(config.GetSection(JwtOptions.Section));
        services.Configure<ContentOptions>(config.GetSection(ContentOptions.Section));
        services.Configure<AiOptions>(config.GetSection(AiOptions.Section));
        services.Configure<SpeechOptions>(config.GetSection(SpeechOptions.Section));
        services.Configure<BillingOptions>(config.GetSection(BillingOptions.Section));
        services.Configure<EmailOptions>(config.GetSection(EmailOptions.Section));
        services.Configure<ExternalAuthOptions>(config.GetSection(ExternalAuthOptions.Section));

        var provider = config["Database:Provider"] ?? "sqlserver";
        var connection = config.GetConnectionString("Default");
        services.AddDbContext<AppDbContext>(o =>
        {
            if (provider == "sqlite")
                o.UseSqlite(connection ?? "Data Source=gentle-dev.db");
            else
                o.UseSqlServer(connection ?? throw new InvalidOperationException(
                        "ConnectionStrings:Default is not configured. Use 'dotnet user-secrets set ConnectionStrings:Default ...' locally or the hosting environment in production."),
                    sql => { sql.EnableRetryOnFailure(5); sql.CommandTimeout(120); sql.UseQuerySplittingBehavior(QuerySplittingBehavior.SplitQuery); });
        });
        services.AddScoped<IAppDbContext>(sp => sp.GetRequiredService<AppDbContext>());

        services.AddIdentityCore<AppUser>(o =>
            {
                o.User.RequireUniqueEmail = false; // guests have no email; uniqueness enforced in AuthService for real accounts
                o.Password.RequiredLength = 8;
                o.Password.RequireNonAlphanumeric = false;
                o.Password.RequireUppercase = false;
                o.Password.RequireLowercase = true;
                o.Password.RequireDigit = true;
                o.Lockout.MaxFailedAccessAttempts = 5;
                o.Lockout.DefaultLockoutTimeSpan = TimeSpan.FromMinutes(15);
                o.Lockout.AllowedForNewUsers = true;
            })
            .AddRoles<AppRole>()
            .AddEntityFrameworkStores<AppDbContext>()
            .AddDefaultTokenProviders();

        services.AddMemoryCache();
        services.AddHttpContextAccessor();
        services.AddSingleton(TimeProvider.System);

        // infrastructure services
        services.AddSingleton<ITokenService, TokenService>();
        services.AddScoped<ICurrentUser, CurrentUser>();
        services.AddScoped<IAuditLogger, AuditLogger>();
        services.AddSingleton<IEmailSender, SmtpEmailSender>();
        services.AddSingleton<IExternalTokenValidator, ExternalTokenValidator>();
        services.AddHttpClient<IRevenueCatClient, RevenueCatClient>(c => c.Timeout = TimeSpan.FromSeconds(15));
        services.AddHttpClient<IPushSender, ExpoPushSender>(c => c.Timeout = TimeSpan.FromSeconds(20));
        services.AddSingleton<IFileStore, LocalFileStore>();
        services.AddScoped<IProviderStatus, ProviderStatus>();
        services.AddScoped<DataSeeder>();

        // AI and speech providers: real implementations only when configured, otherwise explicit "disabled" ones.
        var ai = config.GetSection(AiOptions.Section).Get<AiOptions>() ?? new AiOptions();
        if (ai.Enabled && ai.Provider == "anthropic") services.AddSingleton<IAiProvider, AnthropicAiProvider>();
        else services.AddSingleton<IAiProvider, DisabledAiProvider>();

        var speech = config.GetSection(SpeechOptions.Section).Get<SpeechOptions>() ?? new SpeechOptions();
        if (speech.Enabled && speech.Provider == "azure")
        {
            services.AddHttpClient<ISpeechProvider, AzureSpeechProvider>(c => c.Timeout = TimeSpan.FromSeconds(30));
            services.AddHttpClient<ITtsProvider, AzureTtsProvider>(c => c.Timeout = TimeSpan.FromSeconds(30));
        }
        else
        {
            services.AddSingleton<ISpeechProvider, DisabledSpeechProvider>();
            services.AddSingleton<ITtsProvider, DisabledTtsProvider>();
        }

        // application services
        services.AddScoped<CurriculumCache>();
        services.AddScoped<GamificationService>();
        services.AddScoped<AuthService>();
        services.AddScoped<CatalogService>();
        services.AddScoped<MeService>();
        services.AddScoped<LegalService>();
        services.AddScoped<LessonService>();
        services.AddScoped<SubscriptionService>();
        services.AddScoped<VocabularyService>();
        services.AddScoped<ReviewService>();
        services.AddScoped<GrammarService>();
        services.AddScoped<LibraryService>();
        services.AddScoped<PracticeService>();
        services.AddScoped<StatisticsService>();
        services.AddScoped<AssessmentService>();
        services.AddScoped<AiUsageGuard>();
        services.AddScoped<AiTutorService>();
        services.AddScoped<WritingService>();
        services.AddScoped<SpeechService>();
        services.AddScoped<TtsService>();
        services.AddScoped<SyncService>();
        services.AddScoped<ContentPackageService>();
        services.AddScoped<EngagementInboxService>();
        services.AddScoped<ContentImporter>();
        services.AddScoped<AdminService>();
        services.AddScoped<AdminContentService>();

        if (runBackgroundServices)
        {
            services.AddHostedService<ContentAutoImportService>();
            services.AddHostedService<MaintenanceService>();
            services.AddHostedService<ReminderService>();
        }
        return services;
    }
}
