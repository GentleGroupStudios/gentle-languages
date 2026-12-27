import type { EvaluationResult, ExerciseDto, ExerciseResponse } from '@gentle/shared';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState, type ReactNode } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import '@/i18n/setup';
import { ExercisePlayer } from '@/features/exercises/ExercisePlayer';
import { allowsDontKnow, dontKnowResponse, evaluateLocal, isResponseComplete, ExerciseRenderer } from '@/features/exercises/registry';
import { summarize, toSubmissions, type SessionState } from '@/features/exercises/session';

const base = {
  skill: 'vocabulary' as const, difficulty: 1, xp: 5, level: 'A1' as const, targetLanguage: 'de' as const, instructionLanguage: 'en' as const,
  instruction: null, hint: null, explanation: null, audio: null, image: null, timeLimitSec: null, vocabularyIds: [] as string[], generated: false,
};

const choice: ExerciseDto = {
  ...base, id: 'ex-choice', type: 'multiple_choice_translation', archetype: 'choice',
  data: { question: 'the house', questionIsTarget: false, passage: null, options: [{ text: 'das Haus' }, { text: 'der Baum' }, { text: 'die Katze' }], optionsAreTarget: true, correct: [0], multiple: false },
};
const input: ExerciseDto = {
  ...base, id: 'ex-input', type: 'vocabulary_recall', archetype: 'input',
  data: { question: 'to be called', questionIsTarget: false, answers: ['heißen'], answerLang: 'de' },
};
const cloze: ExerciseDto = {
  ...base, id: 'ex-cloze', type: 'fill_blank', archetype: 'cloze', skill: 'grammar',
  data: { text: 'Ich ___ Anna.', translation: 'My name is Anna.', blanks: [{ answers: ['heiße'], options: null }] },
};
const order: ExerciseDto = {
  ...base, id: 'ex-order', type: 'word_ordering', archetype: 'order', skill: 'grammar',
  data: { question: 'I live in Berlin.', items: ['Ich', 'wohne', 'in', 'Berlin'], distractors: [], unit: 'word', alternatives: [] },
};

// Server data (e.g. language metadata for the special-character bar) is never needed here: keep requests pending.
beforeAll(() => {
  global.fetch = jest.fn(() => new Promise<Response>(() => {})) as typeof fetch;
});

const metrics = { frame: { x: 0, y: 0, width: 390, height: 844 }, insets: { top: 0, left: 0, right: 0, bottom: 0 } };
function Providers({ children }: { children: ReactNode }) {
  const [client] = useState(() => new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: Infinity } } }));
  return (
    <SafeAreaProvider initialMetrics={metrics}>
      <QueryClientProvider client={client}>{children}</QueryClientProvider>
    </SafeAreaProvider>
  );
}

/** Minimal host that keeps the draft response like the player does. */
function Harness({ exercise, onValue }: { exercise: ExerciseDto; onValue: (r: ExerciseResponse | null) => void }) {
  const [value, setValue] = useState<ExerciseResponse | null>(null);
  return (
    <ExerciseRenderer
      exercise={exercise}
      value={value}
      onChange={(r: ExerciseResponse | null) => {
        setValue(r);
        onValue(r);
      }}
      onSubmit={onValue}
      locked={false}
      evaluation={null as EvaluationResult | null}
    />
  );
}

async function answer(exercise: ExerciseDto, act: () => Promise<void>) {
  let last: ExerciseResponse | null = null;
  await render(<Harness exercise={exercise} onValue={(r) => (last = r)} />, { wrapper: Providers });
  await act();
  return last as ExerciseResponse | null;
}

describe('exercise renderers + local evaluation', () => {
  it('choice: selecting the right option is correct, a wrong one is incorrect', async () => {
    const right = await answer(choice, async () => {
      await fireEvent.press(screen.getByTestId('option-0'));
    });
    expect(right).toEqual({ kind: 'choice', selected: [0] });
    expect(evaluateLocal(choice, right!, { acceptMissingDiacritics: true }).verdict).toBe('correct');
    expect(evaluateLocal(choice, { kind: 'choice', selected: [2] }, { acceptMissingDiacritics: true }).verdict).toBe('incorrect');
  });

  it('input: exact answer is correct; missing ß is "almost" only when the setting allows it', async () => {
    const typed = await answer(input, async () => {
      await fireEvent.changeText(screen.getByTestId('input-answer'), 'heißen');
    });
    expect(isResponseComplete(input, typed)).toBe(true);
    expect(evaluateLocal(input, typed!, { acceptMissingDiacritics: true }).verdict).toBe('correct');

    const lenient = evaluateLocal(input, { kind: 'input', value: 'heissen' }, { acceptMissingDiacritics: true });
    const strict = evaluateLocal(input, { kind: 'input', value: 'heien' }, { acceptMissingDiacritics: false });
    expect(['correct', 'almost']).toContain(lenient.verdict);
    expect(strict.verdict).not.toBe('correct');
  });

  it('cloze: typing into the gap produces a cloze response that evaluates correctly', async () => {
    const typed = await answer(cloze, async () => {
      await fireEvent.changeText(screen.getByTestId('blank-0'), 'heiße');
    });
    expect(typed).toEqual({ kind: 'cloze', values: ['heiße'] });
    expect(evaluateLocal(cloze, typed!, { acceptMissingDiacritics: true }).verdict).toBe('correct');
    expect(evaluateLocal(cloze, { kind: 'cloze', values: ['heißt'] }, { acceptMissingDiacritics: true }).verdict).not.toBe('correct');
  });

  it('order: tapping tiles in order builds the sentence', async () => {
    const built = await answer(order, async () => {
      for (const w of ['Ich', 'wohne', 'in', 'Berlin']) await fireEvent.press(screen.getByLabelText(`Add “${w}”`));
    });
    expect(built).toEqual({ kind: 'order', sequence: ['Ich', 'wohne', 'in', 'Berlin'] });
    expect(evaluateLocal(order, built!, { acceptMissingDiacritics: true }).verdict).toBe('correct');
    expect(evaluateLocal(order, { kind: 'order', sequence: ['wohne', 'Ich', 'in', 'Berlin'] }, { acceptMissingDiacritics: true }).verdict).not.toBe('correct');
  });
});

describe('ExercisePlayer', () => {
  it('checks an answer, shows feedback, and retries a wrong item at the end (no lock-out)', async () => {
    const onFinish = jest.fn<void, [SessionState]>();
    await render(<ExercisePlayer exercises={[choice]} title="Test" onFinish={onFinish} onExit={() => {}} />, { wrapper: Providers });

    await fireEvent.press(screen.getByTestId('option-1'));
    await fireEvent.press(screen.getByTestId('player-check'));
    expect(screen.getByText('Not quite')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('feedback-continue'));

    // the same exercise comes back once for a retry
    expect(screen.getByText("Let's try this one again.")).toBeTruthy();
    await fireEvent.press(screen.getByTestId('option-0'));
    await fireEvent.press(screen.getByTestId('player-check'));
    expect(screen.getByText('Correct!')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('feedback-continue'));

    expect(onFinish).toHaveBeenCalledTimes(1);
    const state = onFinish.mock.calls[0][0];
    expect(state.answers.map((a) => a.evaluation.verdict)).toEqual(['incorrect', 'correct']);
  });
});

describe('"I don\'t know" on typing exercises', () => {
  it('is offered only where the learner has to type', () => {
    expect(allowsDontKnow(input)).toBe(true);
    expect(allowsDontKnow(cloze)).toBe(true);
    expect(allowsDontKnow(choice)).toBe(false);
    expect(allowsDontKnow(order)).toBe(false);
    // a cloze with only drop-down blanks needs no typing
    expect(allowsDontKnow({ ...cloze, data: { ...cloze.data, blanks: [{ answers: ['heiße'], options: ['heiße', 'heißt'] }] } } as ExerciseDto)).toBe(false);
  });

  it('grades an empty answer as incorrect and still shows the correct answer', () => {
    const ev = evaluateLocal(input, dontKnowResponse(input)!, { acceptMissingDiacritics: false });
    expect(ev.verdict).toBe('incorrect');
    expect(ev.correctAnswer).toBe('heißen');
    expect(evaluateLocal(cloze, dontKnowResponse(cloze)!, { acceptMissingDiacritics: false }).verdict).toBe('incorrect');
  });

  it('moves on without typing: answer shown, counted as a miss, retried at the end, sent to the API as a normal wrong answer', async () => {
    const onFinish = jest.fn<void, [SessionState]>();
    await render(<ExercisePlayer exercises={[input]} title="Test" onFinish={onFinish} onExit={() => {}} />, { wrapper: Providers });
    // Check stays disabled with an empty field, but "I don't know" is available
    await fireEvent.press(screen.getByTestId('player-dont-know'));
    expect(screen.getByText("No problem, here's the answer")).toBeTruthy();
    expect(screen.getAllByText('heißen').length).toBeGreaterThan(0);
    await fireEvent.press(screen.getByTestId('feedback-continue'));
    // it comes back once at the end; give up again
    expect(screen.getByText("Let's try this one again.")).toBeTruthy();
    await fireEvent.press(screen.getByTestId('player-dont-know'));
    await fireEvent.press(screen.getByTestId('feedback-continue'));

    const state = onFinish.mock.calls[0][0];
    expect(summarize(state)).toMatchObject({ total: 1, graded: 1, correct: 0, skipped: 0 });
    expect(toSubmissions(state)).toEqual([{ exerciseId: 'ex-input', response: { kind: 'input', value: '' }, timeMs: expect.any(Number), clientVerdict: 'incorrect' }]);
  });
});
