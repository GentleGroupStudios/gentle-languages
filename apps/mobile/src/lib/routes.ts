import type { RecommendationDto } from '@gentle/shared';
import type { Href } from 'expo-router';

/** Map a server recommendation to an in-app destination. */
export function recommendationHref(r: RecommendationDto, courseId: string | null): Href {
  switch (r.kind) {
    case 'continue_lesson':
      return r.targetId ? { pathname: '/lesson/[lessonId]', params: { lessonId: r.targetId } } : '/';
    case 'review':
      return '/review';
    case 'mistakes':
      return '/mistakes';
    case 'weak_skill':
      return { pathname: '/practice/session', params: { skill: r.targetId ?? 'mixed' } };
    case 'reading':
      return r.targetId ? { pathname: '/reading/[id]', params: { id: r.targetId } } : '/reading';
    case 'listening':
      return r.targetId ? { pathname: '/listening/[id]', params: { id: r.targetId } } : '/listening';
    case 'speaking':
      return '/speaking';
    case 'writing':
      return '/writing';
    case 'ai_tutor':
      return '/tutor';
    case 'chapter_test':
      return r.targetId ? { pathname: '/assessment/[kind]', params: { kind: 'chapter', id: r.targetId, courseId: courseId ?? '' } } : '/';
    default:
      return '/';
  }
}

export const recommendationIcon = (k: RecommendationDto['kind']) =>
  (({ continue_lesson: 'learn', review: 'cards', mistakes: 'refresh', weak_skill: 'target', reading: 'book', listening: 'headphones', speaking: 'mic', writing: 'pen', ai_tutor: 'tutor', chapter_test: 'trophy' }) as const satisfies Record<RecommendationDto['kind'], string>)[k];
