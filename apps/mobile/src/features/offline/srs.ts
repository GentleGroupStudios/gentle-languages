import type { ReviewItemDto, VocabularyProgressDto } from '@gentle/shared';
import { createEmptyCard, fsrs, State, type Card, type Grade } from 'ts-fsrs';

import type { KeyValueStore } from './kv';

/**
 * Local FSRS mirror — ONLY used to estimate the due list while offline.
 * The server remains authoritative: every answer is also queued for POST /reviews/answers (via /sync),
 * and server progress overwrites local cards whenever a review session is fetched online.
 */
interface StoredCard {
  vocabularyId: string;
  card: Omit<Card, 'due' | 'last_review'> & { due: string; last_review?: string };
}

const scheduler = fsrs({ enable_fuzz: false });
const key = (courseId: string, vocabId: string) => `srs:${courseId}:${vocabId}`;

const stateMap: Record<VocabularyProgressDto['state'], State> = { new: State.New, learning: State.Learning, review: State.Review, relearning: State.Relearning };

function toStored(vocabularyId: string, c: Card): StoredCard {
  return { vocabularyId, card: { ...c, due: c.due.toISOString(), last_review: c.last_review?.toISOString() } };
}
function fromStored(s: StoredCard): Card {
  return { ...s.card, due: new Date(s.card.due), last_review: s.card.last_review ? new Date(s.card.last_review) : undefined };
}

export function cardFromProgress(p: VocabularyProgressDto | null, now = new Date()): Card {
  if (!p) return createEmptyCard(now);
  return {
    ...createEmptyCard(now),
    state: stateMap[p.state],
    stability: p.stability,
    difficulty: p.difficulty,
    reps: p.reps,
    lapses: p.lapses,
    due: p.nextReviewAt ? new Date(p.nextReviewAt) : now,
    last_review: p.lastReviewAt ? new Date(p.lastReviewAt) : undefined,
  };
}

export function createLocalSrs(store: KeyValueStore) {
  return {
    /** Replace local cards with authoritative server progress. */
    async seed(courseId: string, items: Pick<ReviewItemDto, 'vocabularyId' | 'progress'>[]) {
      for (const it of items) await store.set(key(courseId, it.vocabularyId), toStored(it.vocabularyId, cardFromProgress(it.progress)));
    },
    async answer(courseId: string, vocabularyId: string, rating: Grade, at = new Date()) {
      const existing = await store.get<StoredCard>(key(courseId, vocabularyId));
      const card = existing ? fromStored(existing) : createEmptyCard(at);
      const next = scheduler.next(card, at, rating).card;
      await store.set(key(courseId, vocabularyId), toStored(vocabularyId, next));
      return next;
    },
    async dueCount(courseId: string, now = new Date()) {
      const all = await store.entries<StoredCard>(`srs:${courseId}:`);
      return all.filter(([, s]) => new Date(s.card.due) <= now).length;
    },
    async dueIds(courseId: string, now = new Date()) {
      const all = await store.entries<StoredCard>(`srs:${courseId}:`);
      return all.filter(([, s]) => new Date(s.card.due) <= now).map(([, s]) => s.vocabularyId);
    },
  };
}
