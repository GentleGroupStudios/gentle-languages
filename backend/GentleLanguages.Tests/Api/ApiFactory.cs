using System.Net.Http.Headers;
using System.Net.Http.Json;
using GentleLanguages.Application.Services;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace GentleLanguages.Tests.Api;

/// <summary>Runs the real API in-process on a throwaway SQLite database with the German content package imported.</summary>
public sealed class ApiFactory : WebApplicationFactory<Program>, IAsyncLifetime
{
    private readonly string _db = Path.Combine(Path.GetTempPath(), $"gentle-test-{Guid.NewGuid():N}.db");

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.UseEnvironment("Testing");
        builder.UseSetting("Database:Provider", "sqlite");
        builder.UseSetting("ConnectionStrings:Default", $"Data Source={_db}");
        builder.UseSetting("Jwt:SigningKey", "test-signing-key-test-signing-key-0123456789");
        builder.UseSetting("Content:DistPath", Path.Combine(TestPaths.RepoRoot, "content", "dist"));
        builder.UseSetting("Content:LegalPath", Path.Combine(TestPaths.RepoRoot, "docs", "legal"));
        builder.UseSetting("Billing:Mode", "sandbox");
        builder.UseSetting("RateLimits:AuthPerMinute", "1000");
    }

    public async Task InitializeAsync()
    {
        _ = Server; // builds the host: creates the schema and seeds reference data
        using var scope = Services.CreateScope();
        var result = await scope.ServiceProvider.GetRequiredService<ContentImporter>().ImportFromDiskAsync("tests", onlyChanged: false, CancellationToken.None);
        if (result.Status != "succeeded") throw new InvalidOperationException("Content import failed: " + string.Join("; ", result.Errors.Take(5)));
    }

    public new async Task DisposeAsync()
    {
        await base.DisposeAsync();
        Microsoft.Data.Sqlite.SqliteConnection.ClearAllPools();
        try { File.Delete(_db); } catch (IOException) { }
    }

    public async Task<HttpClient> GuestAsync()
    {
        var client = CreateClient();
        var res = await client.PostAsJsonAsync("/api/v1/auth/guest", new { interfaceLanguage = "en" });
        res.EnsureSuccessStatusCode();
        var auth = await res.Content.ReadFromJsonAsync<AuthDto>();
        client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", auth!.AccessToken);
        return client;
    }
}

public record AuthDto(string AccessToken, string? RefreshToken, UserBrief User);
public record UserBrief(Guid Id, string? Email, bool IsGuest);
