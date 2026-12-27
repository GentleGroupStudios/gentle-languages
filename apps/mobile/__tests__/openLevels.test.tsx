import type { ChapterDto, LessonSummaryDto, LevelDetailDto } from '@gentle/shared';
import { fireEvent, render, screen } from '@testing-library/react-native';
import type { ReactNode } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import '@/i18n/setup';
import bs from '@/i18n/locales/bs.json';
import de from '@/i18n/locales/de.json';
import en from '@/i18n/locales/en.json';
import es from '@/i18n/locales/es.json';
import fr from '@/i18n/locales/fr.json';
import tr from '@/i18n/locales/tr.json';

/**
 * Levels, chapters and lessons are never locked: a learner who placed (or chose) A1 and has no progress at all
 * can open a B2 chapter, start any of its lessons and take the level test.
 */

const mockPush = jest.fn();
let mockParams: Record<string, string> = {};
jest.mock('expo-router', () => ({
  router: { push: (...a: unknown[]) => mockPush(...a), back: jest.fn(), replace: jest.fn(), canGoBack: () => true },
  useLocalSearchParams: () => mockParams,
}));
jest.mock('@/components/shared/DownloadButton', () => ({ DownloadChapterButton: () => null }));

const lesson = (id: string, order: number, available = true): LessonSummaryDto => ({
  id, order, kind: 'vocabulary', title: `Lesson ${order}`, targetTitle: null, estimatedMinutes: 8,
  state: 'available', bestScore: null, bookmarked: false, available,
});
const chapter = (n: number): ChapterDto => ({
  id: `de-b2-c0${n}`, order: n, title: `B2 chapter ${n}`, description: 'Advanced topics', topic: 'topic', objectives: [],
  progressPercent: 0, state: 'available', testAvailable: true, testBestScore: null,
  units: [{ id: `de-b2-c0${n}-u1`, order: 1, title: 'Unit', lessons: [lesson(`de-b2-c0${n}-l01`, 1), lesson(`de-b2-c0${n}-l02`, 2), lesson(`de-b2-c0${n}-l03`, 3, false)] }],
});
const mockB2: LevelDetailDto = {
  level: {
    level: 'B2', title: 'Upper intermediate', description: 'B2', objectives: [], chapters: 2, lessons: 6, lessonsAvailable: 4,
    completedLessons: 0, progressPercent: 0, state: 'available', assessmentBestScore: null,
  },
  chapters: [chapter(1), chapter(2)],
};

jest.mock('@/api/hooks', () => ({
  useLang: () => 'en',
  // fresh learner: enrolled at A1, no progress anywhere
  useActiveCourse: () => ({ enrollment: { currentLevel: 'A1' }, courseId: 'de-en', target: 'de', instruction: 'en' }),
  useLevel: () => ({ data: mockB2, isPending: false, error: null, isRefetching: false, refetch: jest.fn() }),
}));

const metrics = { frame: { x: 0, y: 0, width: 390, height: 844 }, insets: { top: 0, left: 0, right: 0, bottom: 0 } };
const wrap = (node: ReactNode) => render(<SafeAreaProvider initialMetrics={metrics}>{node}</SafeAreaProvider>);

// Screens pull in the whole UI kit; the first require is slow on a cold transform cache in a full parallel run.
jest.setTimeout(30000);

beforeEach(() => mockPush.mockClear());

describe('open levels (no progression lock)', () => {
  it('lets a fresh A1 learner open any chapter of B2 and take the level test', async () => {
    mockParams = { level: 'B2' };
    const LevelOverview = require('@/app/(app)/level/[level]').default;
    await wrap(<LevelOverview />);

    await fireEvent.press(screen.getByLabelText('Chapter 2: B2 chapter 2'));
    expect(mockPush).toHaveBeenLastCalledWith({ pathname: '/chapter/[chapterId]', params: { chapterId: 'de-b2-c02', level: 'B2' } });

    await fireEvent.press(screen.getByText('Take level test'));
    expect(mockPush).toHaveBeenLastCalledWith({ pathname: '/assessment/[kind]', params: { kind: 'level', level: 'B2', courseId: 'de-en' } });
  });

  it('lets a fresh learner start any published B2 lesson; only unpublished lessons are disabled', async () => {
    mockParams = { chapterId: 'de-b2-c02', level: 'B2' };
    const ChapterOverview = require('@/app/(app)/chapter/[chapterId]').default;
    await wrap(<ChapterOverview />);

    await fireEvent.press(screen.getByLabelText('Lesson 2, Vocabulary, Available'));
    expect(mockPush).toHaveBeenLastCalledWith({ pathname: '/lesson/[lessonId]', params: { lessonId: 'de-b2-c02-l02' } });

    // lesson 3 has no published content yet: that is the only reason a lesson can't be opened
    expect(screen.getAllByText(en.chapter.notYetAvailable)).toHaveLength(1);

    // the chapter test is offered without finishing the chapter first
    await fireEvent.press(screen.getByText('Take chapter test'));
    expect(mockPush).toHaveBeenLastCalledWith({ pathname: '/assessment/[kind]', params: { kind: 'chapter', id: 'de-b2-c02', courseId: 'de-en' } });
  });

  it('explains in every UI language that all levels are open, with no lock wording left', () => {
    for (const [code, l] of Object.entries({ en, de, tr, bs, es, fr })) {
      expect([code, l.home.levelsHint.length > 10]).toEqual([code, true]);
      expect([code, l.home.yourLevel.length > 2]).toEqual([code, true]);
      expect([code, 'locked' in l.lessonState]).toEqual([code, false]);
      expect([code, 'lesson_locked' in l.errors.code]).toEqual([code, false]);
    }
  });
});
