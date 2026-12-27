import type { CefrLevel, LanguageCode, MeDto, ReviewItemDto, ReviewMode, Skill, StatisticsDto, UserSettingsDto } from '@gentle/shared';
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { downloads, isOnlineNow, localSrs, outbox, storage, syncNow } from '@/features/offline';
import { activeEnrollment, useSession } from '@/stores/session';
import { usePreferences } from '@/stores/preferences';
import { api } from './index';
import { isNetworkError, NetworkError } from './errors';

export const useLang = (): LanguageCode => usePreferences((s) => s.settings.interfaceLanguage);

export function useActiveCourse() {
  const me = useSession((s) => s.me);
  const enrollment = activeEnrollment(me);
  return {
    enrollment,
    courseId: enrollment?.courseId ?? null,
    target: enrollment?.targetLanguage ?? null,
    instruction: enrollment?.instructionLanguage ?? null,
    level: enrollment?.currentLevel ?? null,
  };
}

const ME_CACHE = 'cache:me';
export const cacheMe = (me: MeDto | null) => (me ? storage.set(ME_CACHE, me) : storage.delete(ME_CACHE));
export const cachedMe = () => storage.get<MeDto>(ME_CACHE);

/** Apply a fresh MeDto everywhere: session store, local settings mirror, offline cache. */
export function applyMe(me: MeDto) {
  useSession.getState().setMe(me);
  usePreferences.getState().setSettings(me.settings);
  void cacheMe(me);
}

export function useMe() {
  const signedIn = useSession((s) => s.status === 'signedIn');
  return useQuery({
    queryKey: ['me'],
    enabled: signedIn,
    queryFn: async ({ signal }) => {
      const me = await api.me.get(signal);
      applyMe(me);
      return me;
    },
    initialData: () => useSession.getState().me ?? undefined,
    staleTime: 30_000,
  });
}

/** Update settings: optimistic locally, PATCH when online, queued through /sync when offline. */
export function useUpdateSettings() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (patch: Partial<UserSettingsDto>) => {
      const prefs = usePreferences.getState();
      prefs.patchSettings(patch);
      if (useSession.getState().status !== 'signedIn') return null;
      try {
        const saved = await api.me.updateSettings(patch);
        usePreferences.getState().setSettings(saved);
        const me = useSession.getState().me;
        if (me) applyMe({ ...me, settings: saved });
        return saved;
      } catch (e) {
        if (isNetworkError(e)) {
          usePreferences.getState().patchSettings(patch, true);
          await outbox.enqueue('settings', patch);
          return null;
        }
        throw e;
      }
    },
    onSettled: () => qc.invalidateQueries({ queryKey: ['me'] }),
  });
}

export function useLanguages() {
  const ui = useLang();
  return useQuery({ queryKey: ['languages', ui], queryFn: ({ signal }) => api.languages(ui, signal), staleTime: 24 * 3600_000 });
}

export function useCourses() {
  const ui = useLang();
  return useQuery({ queryKey: ['courses', ui], queryFn: ({ signal }) => api.courses.list(ui, signal), staleTime: 10 * 60_000 });
}

export function useCourseOverview(courseId: string | null) {
  return useQuery({
    queryKey: ['course', courseId, 'overview'],
    enabled: !!courseId,
    queryFn: async ({ signal }) => {
      const key = `cache:overview:${courseId}`;
      try {
        const res = await api.courses.overview(courseId!, signal);
        void storage.set(key, res);
        return res;
      } catch (e) {
        // offline (e.g. cold start without internet): the last seen overview keeps Home and the levels reachable
        if (isNetworkError(e)) {
          const cached = await storage.get<Awaited<ReturnType<typeof api.courses.overview>>>(key);
          if (cached) return cached;
        }
        throw e;
      }
    },
  });
}

export function useLevel(courseId: string | null, level: CefrLevel | null) {
  return useQuery({
    queryKey: ['course', courseId, 'level', level],
    enabled: !!courseId && !!level,
    queryFn: async ({ signal }) => {
      try {
        const res = await api.courses.level(courseId!, level!, signal);
        void storage.set(`cache:level:${courseId}:${level}`, res);
        return res;
      } catch (e) {
        // offline: the last seen structure, so downloaded chapters stay reachable after a cold start without internet
        if (isNetworkError(e)) {
          const cached = await cachedLevel(courseId!, level!);
          if (cached) return cached;
        }
        throw e;
      }
    },
    placeholderData: keepPreviousData,
  });
}

export async function cachedLevel(courseId: string, level: CefrLevel) {
  return storage.get<import('@gentle/shared').LevelDetailDto>(`cache:level:${courseId}:${level}`);
}

/** Lesson: network first; downloaded package when offline (or when the network fails). */
export function useLesson(lessonId: string | undefined, courseId: string | null) {
  return useQuery({
    queryKey: ['lesson', courseId, lessonId],
    enabled: !!lessonId && !!courseId,
    queryFn: async ({ signal }) => {
      const offlineCopy = () => downloads.lesson(courseId!, lessonId!);
      if (!(await isOnlineNow())) {
        const l = await offlineCopy();
        if (l) return { lesson: l, offline: true };
        throw new NetworkError();
      }
      try {
        return { lesson: await api.lessons.get(lessonId!, courseId!, signal), offline: false };
      } catch (e) {
        if (isNetworkError(e)) {
          const l = await offlineCopy();
          if (l) return { lesson: l, offline: true };
        }
        throw e;
      }
    },
    staleTime: 5 * 60_000,
  });
}

export function useHomeData(courseId: string | null) {
  const gamification = useQuery({ queryKey: ['gamification', 'summary'], queryFn: ({ signal }) => api.gamification.summary(signal) });
  const recommendations = useQuery({
    queryKey: ['home', 'recommendations', courseId],
    enabled: !!courseId,
    queryFn: ({ signal }) => api.practice.recommendations(courseId!, signal),
  });
  return { gamification, recommendations };
}

export function useReviewSummary(courseId: string | null) {
  return useQuery({
    queryKey: ['reviews', 'summary', courseId],
    enabled: !!courseId,
    queryFn: async ({ signal }) => {
      try {
        return { summary: await api.reviews.summary(courseId!, signal), estimatedDue: null as number | null };
      } catch (e) {
        if (isNetworkError(e)) return { summary: null, estimatedDue: await localSrs.dueCount(courseId!) };
        throw e;
      }
    },
  });
}

export function usePracticeSummary(courseId: string | null) {
  return useQuery({ queryKey: ['practice', 'summary', courseId], enabled: !!courseId, queryFn: ({ signal }) => api.practice.summary(courseId!, signal) });
}

export function useReviewSession(courseId: string | null, mode: ReviewMode, extra?: { chapterId?: string; collectionId?: string }) {
  return useQuery({
    queryKey: ['reviews', 'session', courseId, mode, extra?.chapterId, extra?.collectionId],
    enabled: !!courseId,
    gcTime: 0,
    staleTime: Infinity,
    queryFn: async ({ signal }) => {
      try {
        const s = await api.reviews.session({ courseId: courseId!, mode, limit: 20, ...extra }, signal);
        void localSrs.seed(courseId!, s.items);
        void cacheReviewItems(courseId!, s.items);
        return { ...s, offline: false };
      } catch (e) {
        if (!isNetworkError(e)) throw e;
        // offline: replay cached review items that the local FSRS mirror estimates as due
        const due = new Set(await localSrs.dueIds(courseId!));
        const cached = (await storage.get<ReviewItemDto[]>(`cache:reviewItems:${courseId}`)) ?? [];
        const items = cached.filter((i) => due.has(i.vocabularyId)).slice(0, 20);
        if (!items.length) throw e;
        return { sessionId: `offline-${Date.now()}`, mode, items, offline: true };
      }
    },
  });
}

async function cacheReviewItems(courseId: string, items: ReviewItemDto[]) {
  const key = `cache:reviewItems:${courseId}`;
  const existing = (await storage.get<ReviewItemDto[]>(key)) ?? [];
  const map = new Map(existing.map((i) => [i.vocabularyId, i]));
  for (const i of items) map.set(i.vocabularyId, i);
  await storage.set(key, [...map.values()].slice(-500));
}

export function usePracticeSession(courseId: string | null, skill: Skill | 'mistakes' | 'mixed') {
  return useQuery({
    queryKey: ['practice', 'session', courseId, skill],
    enabled: !!courseId,
    gcTime: 0,
    staleTime: Infinity,
    queryFn: ({ signal }) => api.practice.session(courseId!, skill, 15, signal),
  });
}

export function useStatistics(courseId: string | null, range: StatisticsDto['range']) {
  return useQuery({
    queryKey: ['statistics', courseId, range],
    queryFn: ({ signal }) => api.practice.statistics(courseId ?? undefined, range, signal),
    placeholderData: keepPreviousData,
  });
}

export function useSpeechCapabilities() {
  return useQuery({ queryKey: ['speech', 'capabilities'], queryFn: ({ signal }) => api.speech.capabilities(signal), staleTime: 3600_000, retry: false });
}

export function useAiStatus() {
  return useQuery({ queryKey: ['ai', 'status'], queryFn: ({ signal }) => api.ai.status(signal), staleTime: 60_000 });
}


/** Toggle a lesson bookmark (queued offline). */
export function useBookmarkLesson(courseId: string | null) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ lessonId, on }: { lessonId: string; on: boolean }) => {
      try {
        await api.lessons.bookmark(lessonId, courseId!, on);
      } catch (e) {
        if (!isNetworkError(e)) throw e;
        await outbox.enqueue('bookmark', { lessonId, courseId, bookmarked: on });
      }
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['lesson'] });
      void qc.invalidateQueries({ queryKey: ['course', courseId] });
    },
  });
}

/** Toggle a vocabulary favourite (queued offline). */
export function useFavoriteWord() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ vocabularyId, on }: { vocabularyId: string; on: boolean }) => {
      try {
        await api.vocabulary.favorite(vocabularyId, on);
      } catch (e) {
        if (!isNetworkError(e)) throw e;
        await outbox.enqueue('favorite', { vocabularyId, favorite: on });
      }
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['vocabulary'] }),
  });
}

export { syncNow };
