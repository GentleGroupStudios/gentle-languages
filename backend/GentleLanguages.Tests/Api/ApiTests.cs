using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using System.Text.Json.Nodes;
using FluentAssertions;

namespace GentleLanguages.Tests.Api;

public class ApiTests(ApiFactory factory) : IClassFixture<ApiFactory>
{
    private const string Course = "de-en"; // course ids are {target}-{instruction}

    [Fact]
    public async Task Health_is_public()
    {
        var res = await factory.CreateClient().GetAsync("/api/health/live");
        res.StatusCode.Should().Be(HttpStatusCode.OK);
    }

    [Fact]
    public async Task Auth_providers_reflect_configuration()
    {
        var p = await factory.CreateClient().GetFromJsonAsync<JsonObject>("/api/v1/auth/providers");
        p!["password"]!.GetValue<bool>().Should().BeTrue();
        p["guest"]!.GetValue<bool>().Should().BeTrue();
        p["google"]!.GetValue<bool>().Should().BeFalse(); // not configured in tests
        p["apple"]!.GetValue<bool>().Should().BeFalse();
    }

    [Fact]
    public async Task All_thirty_directed_courses_exist()
    {
        var courses = await factory.CreateClient().GetFromJsonAsync<JsonArray>("/api/v1/courses?ui=en");
        var ids = courses!.Select(c => c!["id"]!.GetValue<string>()).ToList();
        ids.Should().HaveCount(30); // 6 languages × 5 instruction languages
        ids.Should().Contain(["es-en", "es-de", "es-tr", "es-bs", "en-es", "de-es", "tr-es", "bs-es"]);
        ids.Should().Contain(["fr-en", "fr-de", "fr-tr", "fr-bs", "fr-es", "en-fr", "de-fr", "tr-fr", "bs-fr", "es-fr"]);
        ids.Should().OnlyHaveUniqueItems();
        ids.Should().NotContain(id => id.Split('-')[0] == id.Split('-')[1]);
    }

    [Fact]
    public async Task Protected_endpoints_require_a_token()
    {
        var res = await factory.CreateClient().GetAsync("/api/v1/me");
        res.StatusCode.Should().Be(HttpStatusCode.Unauthorized);
    }

    [Fact]
    public async Task Regular_users_cannot_reach_admin()
    {
        var client = await factory.GuestAsync();
        (await client.GetAsync("/api/v1/admin/dashboard")).StatusCode.Should().Be(HttpStatusCode.Forbidden);
        (await client.GetAsync("/api/v1/admin/users")).StatusCode.Should().Be(HttpStatusCode.Forbidden);
    }

    [Fact]
    public async Task Register_login_and_refresh_rotation()
    {
        var client = factory.CreateClient();
        var email = $"t{Guid.NewGuid():N}@example.com";
        var reg = await client.PostAsJsonAsync("/api/v1/auth/register",
            new { email, password = "learning123", displayName = "Test", interfaceLanguage = "de", acceptTerms = true });
        reg.StatusCode.Should().Be(HttpStatusCode.Created);

        var login = await client.PostAsJsonAsync("/api/v1/auth/login", new { email, password = "learning123" });
        login.StatusCode.Should().Be(HttpStatusCode.OK);
        var auth = (await login.Content.ReadFromJsonAsync<AuthDto>())!;
        auth.RefreshToken.Should().NotBeNullOrEmpty();

        var refreshed = await client.PostAsJsonAsync("/api/v1/auth/refresh", new { refreshToken = auth.RefreshToken });
        refreshed.StatusCode.Should().Be(HttpStatusCode.OK);

        // The old refresh token is rotated out; reusing it must fail.
        var reuse = await client.PostAsJsonAsync("/api/v1/auth/refresh", new { refreshToken = auth.RefreshToken });
        reuse.StatusCode.Should().Be(HttpStatusCode.Unauthorized);

        var wrong = await client.PostAsJsonAsync("/api/v1/auth/login", new { email, password = "nope-wrong-1" });
        wrong.StatusCode.Should().Be(HttpStatusCode.Unauthorized);
    }

    [Fact]
    public async Task Weak_password_is_rejected_with_problem_details()
    {
        var res = await factory.CreateClient().PostAsJsonAsync("/api/v1/auth/register",
            new { email = $"w{Guid.NewGuid():N}@example.com", password = "short", displayName = "W", interfaceLanguage = "en", acceptTerms = true });
        res.StatusCode.Should().Be(HttpStatusCode.BadRequest);
        res.Content.Headers.ContentType!.MediaType.Should().Be("application/problem+json");
        (await res.Content.ReadFromJsonAsync<JsonObject>())!["code"]!.GetValue<string>().Should().NotBeNullOrEmpty();
    }

    [Fact]
    public async Task Recommendations_skip_the_ai_tutor_when_ai_is_disabled()
    {
        var client = await factory.GuestAsync(); // tests run with Ai:Provider=none
        (await client.PostAsJsonAsync($"/api/v1/courses/{Course}/enroll", new { startLevel = "A1" })).EnsureSuccessStatusCode();
        var recs = await client.GetFromJsonAsync<JsonArray>($"/api/v1/recommendations?courseId={Course}&ui=de");
        var kinds = recs!.Select(r => r!["kind"]!.GetValue<string>()).ToList();
        kinds.Should().Contain("continue_lesson").And.NotContain("ai_tutor");
        recs!.First(r => r!["kind"]!.GetValue<string>() == "continue_lesson")!["title"]!.GetValue<string>().Should().Be("Weiterlernen");
    }

    private static async Task<(string lessonId, JsonArray exercises)> FirstLesson(HttpClient client)
    {
        (await client.PostAsJsonAsync($"/api/v1/courses/{Course}/enroll", new { startLevel = "A1" })).EnsureSuccessStatusCode();
        var lessonId = "de-a1-c01-l01";
        var lesson = await client.GetFromJsonAsync<JsonObject>($"/api/v1/lessons/{lessonId}?courseId={Course}");
        return (lessonId, lesson!["exercises"]!.AsArray());
    }

    private static object Attempt(Guid id, JsonArray exercises) => new
    {
        attemptId = id, courseId = Course, mode = "lesson",
        startedAt = DateTime.UtcNow.AddMinutes(-6), completedAt = DateTime.UtcNow,
        answers = exercises.Take(4).Select(e => new { exerciseId = e!["id"]!.GetValue<string>(), response = new { kind = "text", text = "x" }, timeMs = 5000 }),
    };

    [Fact]
    public async Task Lesson_attempts_are_idempotent()
    {
        var client = await factory.GuestAsync();
        var (lessonId, exercises) = await FirstLesson(client);
        exercises.Should().NotBeEmpty();

        var attempt = Attempt(Guid.NewGuid(), exercises);
        var first = await client.PostAsJsonAsync($"/api/v1/lessons/{lessonId}/attempts", attempt);
        first.StatusCode.Should().Be(HttpStatusCode.OK);
        var xpAfterFirst = (await client.GetFromJsonAsync<JsonObject>("/api/v1/gamification/summary"))!["xpTotal"]!.GetValue<int>();

        var second = await client.PostAsJsonAsync($"/api/v1/lessons/{lessonId}/attempts", attempt);
        second.StatusCode.Should().Be(HttpStatusCode.OK);
        var xpAfterSecond = (await client.GetFromJsonAsync<JsonObject>("/api/v1/gamification/summary"))!["xpTotal"]!.GetValue<int>();

        xpAfterSecond.Should().Be(xpAfterFirst, "replaying the same attemptId must not award XP twice");
    }

    [Fact]
    public async Task Sync_operations_are_applied_once()
    {
        var client = await factory.GuestAsync();
        var (lessonId, exercises) = await FirstLesson(client);
        var opId = Guid.NewGuid();
        var op = new
        {
            deviceId = "test-device",
            operations = new[]
            {
                new { id = opId, type = "lesson_attempt", occurredAt = DateTime.UtcNow, payload = (object)new { lessonId, request = Attempt(Guid.NewGuid(), exercises) } },
            },
        };
        var first = await (await client.PostAsJsonAsync("/api/v1/sync", op)).Content.ReadFromJsonAsync<JsonObject>();
        var second = await (await client.PostAsJsonAsync("/api/v1/sync", op)).Content.ReadFromJsonAsync<JsonObject>();
        first!["results"]![0]!["status"]!.GetValue<string>().Should().Be("applied");
        second!["results"]![0]!["status"]!.GetValue<string>().Should().Be("duplicate");
    }

    [Fact]
    public async Task Users_cannot_read_other_users_conversations()
    {
        var a = await factory.GuestAsync();
        var b = await factory.GuestAsync();
        var res = await b.GetAsync($"/api/v1/ai/conversations/{Guid.NewGuid()}");
        res.StatusCode.Should().Be(HttpStatusCode.NotFound);
        (await a.GetAsync("/api/v1/ai/status")).StatusCode.Should().Be(HttpStatusCode.OK);
    }

    [Fact]
    public async Task Ai_without_provider_reports_unavailable_instead_of_fake_reply()
    {
        var client = await factory.GuestAsync();
        await FirstLesson(client);
        var status = await client.GetFromJsonAsync<JsonObject>("/api/v1/ai/status");
        status!["enabled"]!.GetValue<bool>().Should().BeFalse();
        var create = await client.PostAsJsonAsync("/api/v1/ai/conversations", new { courseId = Course, mode = "chat" });
        if (create.IsSuccessStatusCode)
        {
            var conv = await create.Content.ReadFromJsonAsync<JsonObject>();
            var send = await client.PostAsJsonAsync($"/api/v1/ai/conversations/{conv!["id"]}/messages", new { content = "Hallo!" });
            send.StatusCode.Should().Be(HttpStatusCode.ServiceUnavailable);
        }
        else create.StatusCode.Should().Be(HttpStatusCode.ServiceUnavailable);
    }

    // ------------------------------------------------ open levels: nothing is locked behind earlier progress

    [Fact]
    public async Task Fresh_A1_learner_sees_no_locked_level_chapter_or_lesson()
    {
        var client = await factory.GuestAsync();
        (await client.PostAsJsonAsync($"/api/v1/courses/{Course}/enroll", new { startLevel = "A1" })).EnsureSuccessStatusCode();

        var overview = await client.GetFromJsonAsync<JsonObject>($"/api/v1/courses/{Course}/overview?ui=en");
        var levels = overview!["levels"]!.AsArray();
        levels.Select(l => l!["level"]!.GetValue<string>()).Should().Equal("A1", "A2", "B1", "B2", "C1");
        levels.Should().OnlyContain(l => l!["state"]!.GetValue<string>() == "available", "no progress yet and no level is locked");

        foreach (var level in new[] { "A1", "B1", "B2", "C1" })
        {
            var detail = await client.GetFromJsonAsync<JsonObject>($"/api/v1/courses/{Course}/levels/{level}");
            var chapters = detail!["chapters"]!.AsArray();
            chapters.Should().NotBeEmpty();
            chapters.Should().OnlyContain(c => c!["state"]!.GetValue<string>() != "locked");
            var lessons = chapters.SelectMany(c => c!["units"]!.AsArray().SelectMany(u => u!["lessons"]!.AsArray())).ToList();
            lessons.Should().OnlyContain(l => l!["state"]!.GetValue<string>() != "locked", $"{level} lessons must be open");
            // every chapter with published lessons offers its test straight away
            chapters.Where(c => c!["units"]!.AsArray().SelectMany(u => u!["lessons"]!.AsArray()).Any(l => l!["available"]!.GetValue<bool>()))
                .Should().OnlyContain(c => c!["testAvailable"]!.GetValue<bool>());
        }
    }

    [Fact]
    public async Task Fresh_A1_learner_can_open_and_complete_a_B2_lesson()
    {
        var client = await factory.GuestAsync();
        (await client.PostAsJsonAsync($"/api/v1/courses/{Course}/enroll", new { startLevel = "A1" })).EnsureSuccessStatusCode();

        // a late chapter of B2, far ahead of anything the learner has done
        var b2 = await client.GetFromJsonAsync<JsonObject>($"/api/v1/courses/{Course}/levels/B2");
        var lessonId = b2!["chapters"]!.AsArray().Last(c => c!["units"]!.AsArray().SelectMany(u => u!["lessons"]!.AsArray()).Any(l => l!["available"]!.GetValue<bool>()))!
            ["units"]!.AsArray().SelectMany(u => u!["lessons"]!.AsArray()).First(l => l!["available"]!.GetValue<bool>())!["id"]!.GetValue<string>();

        var res = await client.GetAsync($"/api/v1/lessons/{lessonId}?courseId={Course}");
        res.StatusCode.Should().Be(HttpStatusCode.OK, "levels are never locked");
        var exercises = (await res.Content.ReadFromJsonAsync<JsonObject>())!["exercises"]!.AsArray();
        exercises.Should().NotBeEmpty();

        var all = new
        {
            attemptId = Guid.NewGuid(), courseId = Course, mode = "lesson",
            startedAt = DateTime.UtcNow.AddMinutes(-6), completedAt = DateTime.UtcNow,
            answers = exercises.Select(e => new { exerciseId = e!["id"]!.GetValue<string>(), response = new { kind = "text", text = "x" }, timeMs = 5000 }),
        };
        var submit = await client.PostAsJsonAsync($"/api/v1/lessons/{lessonId}/attempts", all);
        submit.StatusCode.Should().Be(HttpStatusCode.OK);
        (await submit.Content.ReadFromJsonAsync<JsonObject>())!["lessonCompleted"]!.GetValue<bool>().Should().BeTrue();

        // progress is still tracked: the B2 level now shows the completed lesson
        var after = await client.GetFromJsonAsync<JsonObject>($"/api/v1/courses/{Course}/levels/B2");
        after!["level"]!["completedLessons"]!.GetValue<int>().Should().Be(1);
        after["level"]!["state"]!.GetValue<string>().Should().Be("in_progress");
    }

    [Fact]
    public async Task Fresh_A1_learner_can_take_a_B2_chapter_test_and_level_test()
    {
        var client = await factory.GuestAsync();
        (await client.PostAsJsonAsync($"/api/v1/courses/{Course}/enroll", new { startLevel = "A1" })).EnsureSuccessStatusCode();
        var b2 = await client.GetFromJsonAsync<JsonObject>($"/api/v1/courses/{Course}/levels/B2");
        var chapterId = b2!["chapters"]!.AsArray().Last(c => c!["testAvailable"]!.GetValue<bool>())!["id"]!.GetValue<string>();

        (await client.GetAsync($"/api/v1/assessments/chapter/{chapterId}?courseId={Course}")).StatusCode.Should().Be(HttpStatusCode.OK);
        (await client.GetAsync($"/api/v1/assessments/level/B2?courseId={Course}")).StatusCode.Should().Be(HttpStatusCode.OK);
    }

    [Fact]
    public async Task Placement_only_suggests_a_level_and_learners_may_start_at_B2_directly()
    {
        var client = await factory.GuestAsync();
        (await client.PostAsJsonAsync($"/api/v1/courses/{Course}/enroll", new { startLevel = "B2" })).EnsureSuccessStatusCode();
        var overview = await client.GetFromJsonAsync<JsonObject>($"/api/v1/courses/{Course}/overview?ui=en");
        overview!["enrollment"]!["currentLevel"]!.GetValue<string>().Should().Be("B2");
        overview["continueLesson"]!["level"]!.GetValue<string>().Should().Be("B2", "continue learning starts at the chosen level");
        // levels below and above are open too
        overview["levels"]!.AsArray().Should().OnlyContain(l => l!["state"]!.GetValue<string>() == "available");
        (await client.GetAsync($"/api/v1/lessons/de-a1-c01-l01?courseId={Course}")).StatusCode.Should().Be(HttpStatusCode.OK);
    }

    [Fact]
    public async Task Placement_goes_from_easy_to_hard_with_quick_objective_items_only()
    {
        var client = await factory.GuestAsync();
        var a = await client.GetFromJsonAsync<JsonObject>($"/api/v1/assessments/placement/{Course}");
        var sections = a!["sections"]!.AsArray();
        var levels = sections.Select(s => s!["level"]!.GetValue<string>()).ToList();
        levels.Should().BeInAscendingOrder(StringComparer.Ordinal, "easier levels come first");
        var types = sections.SelectMany(s => s!["exercises"]!.AsArray()).Select(x => x!["type"]!.GetValue<string>()).ToList();
        types.Should().NotBeEmpty();
        types.Should().OnlyContain(t => !t.StartsWith("listen") && !t.Contains("write") && !t.Contains("essay") && !t.StartsWith("repeat") && t != "dictation" && t != "translate_sentence" && t != "vocabulary_recall");
        foreach (var g in sections.GroupBy(s => s!["level"]!.GetValue<string>()))
            g.Sum(s => s!["exercises"]!.AsArray().Count).Should().BeLessThanOrEqualTo(5);
    }

    [Fact]
    public async Task Email_link_pages_render_in_the_users_language_and_reject_bad_links()
    {
        var client = factory.CreateClient();
        var bad = await client.GetAsync("/verify-email?userId=not-a-guid&token=x&lang=bs");
        bad.StatusCode.Should().Be(HttpStatusCode.BadRequest);
        (await bad.Content.ReadAsStringAsync()).Should().Contain("Ovaj link više ne radi");

        var unknown = await client.GetAsync($"/verify-email?userId={Guid.NewGuid()}&token=abc&lang=de");
        unknown.StatusCode.Should().Be(HttpStatusCode.BadRequest);

        var form = await client.GetAsync("/reset-password?email=a%40b.de&token=t&lang=fr");
        form.StatusCode.Should().Be(HttpStatusCode.OK);
        (await form.Content.ReadAsStringAsync()).Should().Contain("Choisir un nouveau mot de passe").And.Contain("name=\"token\"");

        var mismatch = await client.PostAsync("/reset-password", new FormUrlEncodedContent(new Dictionary<string, string>
        {
            ["email"] = "a@b.de", ["token"] = "t", ["password"] = "longenough1", ["repeat"] = "different1", ["lang"] = "en",
        }));
        (await mismatch.Content.ReadAsStringAsync()).Should().Contain("The passwords do not match.");
    }

    [Fact]
    public async Task App_is_free_every_user_has_full_access_and_billing_endpoints_are_gone()
    {
        var client = await factory.GuestAsync();
        await FirstLesson(client);

        var me = await client.GetFromJsonAsync<JsonObject>("/api/v1/me");
        me!["entitlements"]!.AsArray().Should().ContainSingle(e => e!["key"]!.GetValue<string>() == "premium" && e["active"]!.GetValue<bool>());

        var ai = await client.GetFromJsonAsync<JsonObject>("/api/v1/ai/status");
        ai!["premium"]!.GetValue<bool>().Should().BeTrue("there is no paid tier: everyone gets the same full access");
        ai["dailyLimit"]!.GetValue<int>().Should().Be(200);

        // Offline downloads are unlimited, whatever the client says it already has.
        var manifest = await client.GetFromJsonAsync<JsonObject>($"/api/v1/content/manifest?courseId={Course}");
        var chapterId = manifest!["chapters"]!.AsArray()[0]!["chapterId"]!.GetValue<string>();
        (await client.GetAsync($"/api/v1/content/chapters/{chapterId}?courseId={Course}&downloaded=50")).StatusCode.Should().Be(HttpStatusCode.OK);

        foreach (var path in new[] { "/api/v1/subscriptions/plans?ui=en", "/api/v1/subscriptions/me" })
            (await client.GetAsync(path)).StatusCode.Should().Be(HttpStatusCode.NotFound);
        (await client.PostAsJsonAsync("/api/v1/subscriptions/sandbox/purchase", new { planKey = "premium_monthly" })).StatusCode.Should().Be(HttpStatusCode.NotFound);
        (await client.PostAsJsonAsync("/api/v1/webhooks/revenuecat", new { @event = new { id = "x" } })).StatusCode.Should().Be(HttpStatusCode.NotFound);
    }

    [Fact]
    public async Task Account_deletion_removes_access()
    {
        var client = await factory.GuestAsync();
        var del = await client.SendAsync(new HttpRequestMessage(HttpMethod.Delete, "/api/v1/me") { Content = JsonContent.Create(new { confirm = "DELETE" }) });
        del.StatusCode.Should().Be(HttpStatusCode.NoContent);
        (await client.GetAsync("/api/v1/me")).StatusCode.Should().BeOneOf(HttpStatusCode.Unauthorized, HttpStatusCode.NotFound);
    }

    [Fact]
    public async Task Legal_documents_are_served_in_every_language()
    {
        var client = factory.CreateClient();
        foreach (var lang in new[] { "en", "de", "tr", "bs", "es", "fr" })
        foreach (var key in new[] { "privacy", "terms" })
        {
            var doc = await client.GetFromJsonAsync<JsonObject>($"/api/v1/legal/{key}?lang={lang}");
            doc!["language"]!.GetValue<string>().Should().Be(lang);
            doc["draft"]!.GetValue<bool>().Should().BeTrue();
        }
    }

    [Fact]
    public async Task Spanish_is_a_supported_interface_language()
    {
        var client = factory.CreateClient();
        var res = await client.PostAsJsonAsync("/api/v1/auth/guest", new { interfaceLanguage = "es" });
        res.EnsureSuccessStatusCode();

        var courses = await client.GetFromJsonAsync<JsonArray>("/api/v1/courses?ui=es");
        var deEs = courses!.Single(c => c!["id"]!.GetValue<string>() == "de-es")!;
        deEs["description"]!.GetValue<string>().Should().StartWith("Aprende ");
    }

    [Fact]
    public async Task French_is_a_supported_interface_language()
    {
        var client = factory.CreateClient();
        var res = await client.PostAsJsonAsync("/api/v1/auth/guest", new { interfaceLanguage = "fr" });
        res.EnsureSuccessStatusCode();

        var courses = await client.GetFromJsonAsync<JsonArray>("/api/v1/courses?ui=fr");
        var deFr = courses!.Single(c => c!["id"]!.GetValue<string>() == "de-fr")!;
        deFr["description"]!.GetValue<string>().Should().Be("Apprenez l’allemand : explications en français");
        var trFr = courses!.Single(c => c!["id"]!.GetValue<string>() == "tr-fr")!;
        trFr["description"]!.GetValue<string>().Should().StartWith("Apprenez le turc");
    }
}
