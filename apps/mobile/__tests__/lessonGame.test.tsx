import type { AssessmentDto, CefrLevel, EvaluationResult, ExerciseDto, ExerciseResponse } from '@gentle/shared';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState, type ReactNode } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import '@/i18n/setup';
import { levelScore, placementPlan, placementPosition, shouldStopPlacement } from '@/features/assessment/placement';
import { ExercisePlayer } from '@/features/exercises/ExercisePlayer';
import { isComboMilestone } from '@/features/exercises/parts/ComboChip';
import { buildWordPool, useWordBankPref, wordBankEligible } from '@/features/exercises/parts/WordBank';
import { emptyResponse, evaluateLocal, ExerciseRenderer } from '@/features/exercises/registry';
import { advance, comboStats, createSession, recordAnswer, summarize, toSubmissions, type AnswerRecord, type SessionState } from '@/features/exercises/session';

const base = {
  skill: 'vocabulary' as const, difficulty: 1, xp: 5, level: 'A1' as const, targetLanguage: 'de' as const, instructionLanguage: 'en' as const,
  instruction: null, hint: null, explanation: null, audio: null, image: null, timeLimitSec: null, vocabularyIds: [] as string[], generated: false,
};
const choiceEx = (id: string, level: CefrLevel = 'A1'): ExerciseDto => ({
  ...base, level, id, type: 'multiple_choice_translation', archetype: 'choice',
  data: { question: `q ${id}`, questionIsTarget: false, passage: null, options: [{ text: 'right' }, { text: 'wrong' }], optionsAreTarget: true, correct: [0], multiple: false },
});
const match: ExerciseDto = {
  ...base, id: 'ex-match', type: 'definition_matching', archetype: 'match',
  data: { pairs: [{ left: 'Haus', right: 'house' }, { left: 'Baum', right: 'tree' }, { left: 'Katze', right: 'cat' }], leftIsTarget: true, rightIsTarget: false },
};
const sentence: ExerciseDto = {
  ...base, id: 'ex-sentence', type: 'translate_sentence' as ExerciseDto['type'], archetype: 'input',
  data: { question: 'I live in Berlin.', questionIsTarget: false, answers: ['Ich wohne in Berlin.'], answerLang: 'de' },
};
const otherSentence: ExerciseDto = {
  ...base, id: 'ex-other', type: 'translate_sentence' as ExerciseDto['type'], archetype: 'input',
  data: { question: 'The cat sleeps.', questionIsTarget: false, answers: ['Die Katze schläft.'], answerLang: 'de' },
};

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

const ev = (verdict: EvaluationResult['verdict']): EvaluationResult => ({ verdict, score: verdict === 'correct' ? 1 : 0, correctAnswer: null, feedback: null, details: null } as unknown as EvaluationResult);
const rec = (verdict: EvaluationResult['verdict'], retry = false): AnswerRecord => ({ exerciseId: 'x', response: { kind: 'choice', selected: [0] }, evaluation: ev(verdict), timeMs: 1000, retry });

describe('combo', () => {
  it('counts right answers in a row; a miss resets it, ungraded is neutral', () => {
    expect(comboStats([rec('correct'), rec('correct'), rec('almost')])).toEqual({ current: 3, best: 3 });
    expect(comboStats([rec('correct'), rec('correct'), rec('incorrect'), rec('correct')])).toEqual({ current: 1, best: 2 });
    expect(comboStats([rec('correct'), rec('ungraded'), rec('correct')]).current).toBe(2);
    expect([3, 5, 10, 15].every(isComboMilestone)).toBe(true);
    expect([1, 2, 4, 6, 11].some(isComboMilestone)).toBe(false);
  });

  it('the summary carries best run and time for the results screen', () => {
    let s = createSession([choiceEx('a'), choiceEx('b')], { speakingEnabled: true, listeningEnabled: true });
    s = advance(recordAnswer(s, { kind: 'choice', selected: [0] }, ev('correct'), 2000));
    s = advance(recordAnswer(s, { kind: 'choice', selected: [0] }, ev('correct'), 3000));
    expect(summarize(s)).toMatchObject({ bestCombo: 2, timeMs: 5000 });
  });

  it('shows the combo chip and a cheer from three in a row', async () => {
    await render(<ExercisePlayer exercises={[choiceEx('a'), choiceEx('b'), choiceEx('c'), choiceEx('d')]} onFinish={() => {}} onExit={() => {}} />, { wrapper: Providers });
    for (let i = 0; i < 3; i++) {
      await fireEvent.press(screen.getByTestId('option-0'));
      await fireEvent.press(screen.getByTestId('player-check'));
      if (i < 2) await fireEvent.press(screen.getByTestId('feedback-continue'));
    }
    expect(screen.getByText('3 right in a row! Keep it up.')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('feedback-continue'));
    expect(screen.getByTestId('player-combo')).toBeTruthy();
  });
});

describe('match: instant pairs', () => {
  function Host({ onSubmit }: { onSubmit: (r: ExerciseResponse) => void }) {
    const [value, setValue] = useState<ExerciseResponse | null>(null);
    return <ExerciseRenderer exercise={match} value={value} onChange={setValue} onSubmit={onSubmit} locked={false} evaluation={null} />;
  }

  it('a wrong pair does not stick; when all pairs are found it checks itself with the FIRST attempts', async () => {
    jest.useFakeTimers();
    const onSubmit = jest.fn();
    await render(<Host onSubmit={onSubmit} />, { wrapper: Providers });
    // Haus → tree (wrong), then Haus → house (right)
    await fireEvent.press(screen.getByTestId('match-left-0'));
    await fireEvent.press(screen.getByTestId('match-right-1'));
    await fireEvent.press(screen.getByTestId('match-left-0'));
    await fireEvent.press(screen.getByTestId('match-right-0'));
    // right column first also works: cat → Katze, then Baum → tree
    await fireEvent.press(screen.getByTestId('match-right-2'));
    await fireEvent.press(screen.getByTestId('match-left-2'));
    await fireEvent.press(screen.getByTestId('match-left-1'));
    await fireEvent.press(screen.getByTestId('match-right-1'));
    expect(onSubmit).not.toHaveBeenCalled();
    await act(async () => {
      jest.advanceTimersByTime(500);
    });
    jest.useRealTimers();
    expect(onSubmit).toHaveBeenCalledTimes(1);
    const response = onSubmit.mock.calls[0][0] as ExerciseResponse;
    expect(response).toEqual({ kind: 'match', pairs: [[0, 1], [1, 1], [2, 2]] });
    // honest score: one of three pairs was wrong on the first try
    expect(evaluateLocal(match, response, { acceptMissingDiacritics: false }).verdict).not.toBe('correct');
  });
});

describe('word bank', () => {
  beforeEach(() => useWordBankPref.setState({ keyboard: false }));

  it('is offered for sentences to build in the target language only', () => {
    expect(wordBankEligible(sentence)).toBe(true);
    expect(wordBankEligible({ ...sentence, data: { ...sentence.data, answers: ['heißen'] } } as ExerciseDto)).toBe(false);
    expect(wordBankEligible({ ...sentence, data: { ...sentence.data, questionIsTarget: true } } as ExerciseDto)).toBe(false);
    expect(buildWordPool([sentence, otherSentence])).toEqual(expect.arrayContaining(['Katze', 'schläft.']));
  });

  it('builds the answer from tiles in a lesson and can switch to the keyboard', async () => {
    const onFinish = jest.fn<void, [SessionState]>();
    await render(<ExercisePlayer exercises={[sentence, otherSentence]} onFinish={onFinish} onExit={() => {}} />, { wrapper: Providers });
    for (const word of ['Ich', 'wohne', 'in', 'Berlin.']) await fireEvent.press(screen.getByLabelText(new RegExp(`^Add .${word.replace('.', '\\.')}.`)));
    await fireEvent.press(screen.getByTestId('player-check'));
    expect(screen.getByText('Correct!')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('feedback-continue'));
    // switch to typing for the next one
    await fireEvent.press(screen.getByTestId('input-mode-toggle'));
    expect(screen.getByTestId('input-answer')).toBeTruthy();
  });

  it('is never used in tests (no feedback)', async () => {
    await render(<ExercisePlayer exercises={[sentence]} feedback={false} retryWrong={false} onFinish={() => {}} onExit={() => {}} />, { wrapper: Providers });
    expect(screen.getByTestId('input-answer')).toBeTruthy();
    expect(screen.queryByTestId('input-mode-toggle')).toBeNull();
  });
});

describe('adaptive placement', () => {
  const section = (level: CefrLevel, n: number) => ({ skill: 'vocabulary' as const, level, exercises: Array.from({ length: n }, (_, i) => choiceEx(`${level}-${i}`, level)) });
  const sections: AssessmentDto['sections'] = [section('A2', 5), section('A1', 5), section('B1', 5)];

  it('runs easiest level first', () => {
    const plan = placementPlan(sections);
    expect(plan.exercises.map((e) => e.id).slice(0, 6)).toEqual(['A1-0', 'A1-1', 'A1-2', 'A1-3', 'A1-4', 'A2-0']);
  });

  it('goes on with 3/5 (60%) and stops after a level block with 2/5', () => {
    const plan = placementPlan(sections);
    let s = createSession(plan.exercises, { speakingEnabled: true, listeningEnabled: true, retryWrong: false });
    const answerBlock = (rights: number) => {
      for (let i = 0; i < 5; i++) {
        s = advance(recordAnswer(s, { kind: 'choice', selected: [i < rights ? 0 : 1] }, ev(i < rights ? 'correct' : 'incorrect'), 100));
        if (i < 4) expect(shouldStopPlacement(s, plan.levelOf)).toBe(false);
      }
    };
    expect(placementPosition(s, plan.levelOf)).toEqual({ level: 'A1', current: 1, total: 5 });
    answerBlock(3);
    expect(levelScore(s, 'A1', plan.levelOf)).toBeCloseTo(0.6);
    expect(shouldStopPlacement(s, plan.levelOf)).toBe(false);
    expect(placementPosition(s, plan.levelOf)).toEqual({ level: 'A2', current: 1, total: 5 });
    answerBlock(2);
    expect(shouldStopPlacement(s, plan.levelOf)).toBe(true);
  });

  it('player: stops by itself, shows "Level · question", offers "I don\'t know" and "too hard"', async () => {
    const plan = placementPlan([section('A1', 2), section('A2', 2)]);
    const onFinish = jest.fn<void, [SessionState]>();
    await render(
      <ExercisePlayer
        exercises={plan.exercises}
        feedback={false}
        retryWrong={false}
        dontKnowEverywhere
        stopWhen={(st) => shouldStopPlacement(st, plan.levelOf)}
        progressHint={(st) => {
          const p = placementPosition(st, plan.levelOf);
          return p ? `Level ${p.level} · question ${p.current}/${p.total}` : null;
        }}
        finishEarlyLabel="This is too hard: finish test"
        onFinish={onFinish}
        onExit={() => {}}
      />,
      { wrapper: Providers },
    );
    expect(screen.getByText('Level A1 · question 1/2')).toBeTruthy();
    expect(screen.getByText('This is too hard: finish test')).toBeTruthy();
    // both A1 items unknown → 0% on A1 → the test ends after the A1 block
    await fireEvent.press(screen.getByTestId('player-dont-know'));
    expect(screen.getByText('Level A1 · question 2/2')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('player-dont-know'));
    expect(onFinish).toHaveBeenCalledTimes(1);
    const state = onFinish.mock.calls[0][0];
    expect(toSubmissions(state).map((a) => [a.exerciseId, a.clientVerdict])).toEqual([['A1-0', 'incorrect'], ['A1-1', 'incorrect']]);
  });

  it('"too hard" submits what was answered right away', async () => {
    const plan = placementPlan([section('A1', 3)]);
    const onFinish = jest.fn<void, [SessionState]>();
    await render(<ExercisePlayer exercises={plan.exercises} feedback={false} retryWrong={false} finishEarlyLabel="finish" onFinish={onFinish} onExit={() => {}} />, { wrapper: Providers });
    await fireEvent.press(screen.getByTestId('option-0'));
    await fireEvent.press(screen.getByTestId('player-check'));
    await fireEvent.press(screen.getByTestId('player-finish-early'));
    expect(onFinish).toHaveBeenCalledTimes(1);
    expect(toSubmissions(onFinish.mock.calls[0][0])).toHaveLength(1);
  });

  it('an empty answer is incorrect for every objective type', () => {
    for (const ex of [choiceEx('c'), match]) expect(evaluateLocal(ex, emptyResponse(ex)!, { acceptMissingDiacritics: false }).verdict).toBe('incorrect');
  });
});
