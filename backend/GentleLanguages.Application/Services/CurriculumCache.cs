using GentleLanguages.Application.Common;
using GentleLanguages.Domain;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Options;

namespace GentleLanguages.Application.Services;

public record LessonMeta(string Id, string Level, string ChapterId, string UnitId, int Order, int Sequence, string Kind, string TitleJson, string? TargetTitle,
    int EstimatedMinutes, bool Available, ContentStatus Status);
public record UnitMeta(string Id, string ChapterId, int Order, string TitleJson, IReadOnlyList<LessonMeta> Lessons);
public record ChapterMeta(string Id, string Level, int Order, string TitleJson, string DescriptionJson, string Topic, string ObjectivesJson, IReadOnlyList<UnitMeta> Units)
{
    public IEnumerable<LessonMeta> Lessons => Units.SelectMany(u => u.Lessons);
}
public record LevelMeta(string Level, string TitleJson, string DescriptionJson, string ObjectivesJson, IReadOnlyList<ChapterMeta> Chapters)
{
    public IEnumerable<LessonMeta> Lessons => Chapters.SelectMany(c => c.Lessons);
}
public record CurriculumSnapshot(string TargetLanguage, IReadOnlyList<LevelMeta> Levels, IReadOnlyDictionary<string, LessonMeta> LessonsById, IReadOnlyList<LessonMeta> Sequence)
{
    public ChapterMeta? Chapter(string id) => Levels.SelectMany(l => l.Chapters).FirstOrDefault(c => c.Id == id);
    public LevelMeta? Level(string level) => Levels.FirstOrDefault(l => l.Level == level);
}

/// <summary>Lightweight, cached curriculum structure per target language (no lesson bodies).</summary>
public class CurriculumCache(IAppDbContext db, IMemoryCache cache, IOptions<ContentOptions> content)
{
    private static string Key(string lang) => $"curriculum:{lang}";
    public static void Invalidate(IMemoryCache cache) { foreach (var l in Languages.All) cache.Remove(Key(l)); }

    public async Task<CurriculumSnapshot> GetAsync(string targetLanguage, CancellationToken ct)
    {
        if (cache.TryGetValue(Key(targetLanguage), out CurriculumSnapshot? snap) && snap is not null) return snap;
        var serveDraft = content.Value.ServeDraft;
        var levels = await db.CefrLevels.AsNoTracking().Where(l => l.TargetLanguage == targetLanguage).ToListAsync(ct);
        var chapters = await db.Chapters.AsNoTracking().Where(c => c.TargetLanguage == targetLanguage).OrderBy(c => c.Order).ToListAsync(ct);
        var chapterIds = chapters.Select(c => c.Id).ToList();
        var units = await db.Units.AsNoTracking().Where(u => chapterIds.Contains(u.ChapterId)).OrderBy(u => u.Order).ToListAsync(ct);
        var lessons = await db.Lessons.AsNoTracking().Where(l => l.TargetLanguage == targetLanguage).OrderBy(l => l.Sequence)
            .Select(l => new LessonMeta(l.Id, l.Level, l.ChapterId, l.UnitId, l.Order, l.Sequence, l.Kind, l.TitleJson, l.TargetTitle, l.EstimatedMinutes,
                l.IsAuthored && (serveDraft || l.Status == ContentStatus.Published), l.Status))
            .ToListAsync(ct);
        var lessonsByUnit = lessons.GroupBy(l => l.UnitId).ToDictionary(g => g.Key, g => (IReadOnlyList<LessonMeta>)g.OrderBy(x => x.Order).ToList());
        var unitsByChapter = units.GroupBy(u => u.ChapterId).ToDictionary(g => g.Key,
            g => (IReadOnlyList<UnitMeta>)g.Select(u => new UnitMeta(u.Id, u.ChapterId, u.Order, u.TitleJson, lessonsByUnit.GetValueOrDefault(u.Id, []))).ToList());
        var levelMetas = CefrLevels.All
            .Select(lv =>
            {
                var info = levels.FirstOrDefault(l => l.Level == lv);
                var chs = chapters.Where(c => c.Level == lv)
                    .Select(c => new ChapterMeta(c.Id, c.Level, c.Order, c.TitleJson, c.DescriptionJson, c.Topic, c.ObjectivesJson, unitsByChapter.GetValueOrDefault(c.Id, [])))
                    .ToList();
                return info is null && chs.Count == 0 ? null : new LevelMeta(lv, info?.TitleJson ?? "{}", info?.DescriptionJson ?? "{}", info?.ObjectivesJson ?? "[]", chs);
            })
            .Where(x => x is not null).Select(x => x!).ToList();
        snap = new CurriculumSnapshot(targetLanguage, levelMetas, lessons.ToDictionary(l => l.Id), lessons);
        cache.Set(Key(targetLanguage), snap, TimeSpan.FromMinutes(30));
        return snap;
    }
}
