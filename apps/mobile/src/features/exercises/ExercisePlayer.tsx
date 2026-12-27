import type { EvaluationResult, ExerciseDto, ExerciseResponse } from '@gentle/shared';
import * as Haptics from 'expo-haptics';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Platform, ScrollView, useWindowDimensions, View, type ScrollViewInstance } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Illustration, PaperBackground, TomoLoader } from '@/components/brand';
import { Button, Dialog, IconButton, Notice, Text } from '@/components/ui';
import { useTheme } from '@/design/theme';
import { maxContentWidth } from '@/design/tokens';
import { stopAudio } from '@/features/audio/speech';
import { useSettings } from '@/stores/preferences';
import { FeedbackPanel } from './FeedbackPanel';
import { ComboChip, isComboMilestone } from './parts/ComboChip';
import { ExercisePrompt } from './parts/Prompt';
import { SegmentedProgress, type SegmentMark } from './parts/SegmentedProgress';
import { buildWordPool, WordPoolContext } from './parts/WordBank';
import { allowsDontKnow, dontKnowResponse, emptyResponse, evaluateLocal, isResponseComplete, ExerciseRenderer, SELF_SUBMITTING } from './registry';
import { advance, comboStats, createSession, currentItem, recordAnswer, skipCurrent, type AnswerRecord, type SessionState } from './session';

export interface ExercisePlayerProps {
  exercises: ExerciseDto[];
  title?: string;
  /** show per-item feedback (false for tests/placement) */
  feedback?: boolean;
  retryWrong?: boolean;
  onFinish: (state: SessionState) => void;
  onExit: () => void;
  onAnswer?: (record: AnswerRecord, exercise: ExerciseDto) => void;
  exitConfirmMessage?: string;
  exitConfirmTitle?: string;
  /** epoch ms; when reached the session finishes with the answers given so far (timed tests) */
  deadline?: number | null;
  /** tests: end the session early after an answer (adaptive placement) */
  stopWhen?: (state: SessionState) => boolean;
  /** replaces the title line, e.g. "Level A2 · question 3/5" */
  progressHint?: (state: SessionState) => string | null;
  /** a quiet "finish now" action under Check that submits what was answered so far */
  finishEarlyLabel?: string;
  /** offer "I don't know" on every objective item, not only typing ones (tests) */
  dontKnowEverywhere?: boolean;
}

/** Runs a sequence of exercises through the archetype renderers with instant local evaluation. */
/** Milliseconds since `start` (event-handler use only). */
const elapsedMs = (start: number) => Date.now() - start;

export function ExercisePlayer({ exercises, title, feedback = true, retryWrong = true, onFinish, onExit, onAnswer, exitConfirmMessage, exitConfirmTitle, deadline, stopWhen, progressHint, finishEarlyLabel, dontKnowEverywhere }: ExercisePlayerProps) {
  const { t } = useTranslation();
  const { colors, reducedMotion } = useTheme();
  const insets = useSafeAreaInsets();
  // Tablets: centre short exercises vertically instead of leaving a large empty area below them.
  const { width: winW, height: winH } = useWindowDimensions();
  const centred = winW >= 700 && winH >= 900;
  const settings = useSettings();
  const [session, setSession] = useState<SessionState>(() =>
    createSession(exercises, { speakingEnabled: settings.speakingEnabled, listeningEnabled: settings.listeningEnabled, retryWrong: retryWrong && feedback }),
  );
  const [draft, setDraft] = useState<ExerciseResponse | null>(null);
  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null);
  const [confirmExit, setConfirmExit] = useState(false);
  /** the current answer was "I don't know" (gentler feedback heading, no warning vibration) */
  const [gaveUp, setGaveUp] = useState(false);
  /** per session index: how the first answer went (drives the segmented progress bar) */
  const [marks, setMarks] = useState<Record<number, SegmentMark>>({});
  /** session index already checked (guards a double submit, e.g. auto-check racing a tap on Check) */
  const checkedIndex = useRef(-1);
  // other words of this lesson, offered as extra tiles in word-bank items (never in tests)
  const wordPool = useMemo(() => (feedback ? buildWordPool(exercises) : null), [feedback, exercises]);
  const startedAt = useRef(0); // set when each item is shown (effect below)
  const scrollRef = useRef<ScrollViewInstance>(null);
  // the feedback panel takes room at the bottom: keep the answered options in view instead of hiding them under it
  useEffect(() => {
    if (!evaluation) return;
    const id = setTimeout(() => scrollRef.current?.scrollToEnd({ animated: !reducedMotion }), 60);
    return () => clearTimeout(id);
  }, [evaluation, reducedMotion]);
  const finished = useRef(false);
  const [remaining, setRemaining] = useState<number | null>(() => (deadline ? Math.max(0, deadline - Date.now()) : null));
  const item = currentItem(session);
  const total = session.items.length;

  useEffect(() => {
    if (session.done && !finished.current) {
      finished.current = true;
      void stopAudio();
      onFinish(session);
    }
  }, [session, onFinish]);

  useEffect(() => {
    if (!deadline) return;
    const id = setInterval(() => {
      const left = Math.max(0, deadline - Date.now());
      setRemaining(left);
      if (left === 0) setSession((s) => ({ ...s, done: true }));
    }, 1000);
    return () => clearInterval(id);
  }, [deadline]);

  // Reset the draft whenever the player moves to another item (state adjusted during render).
  const [shownIndex, setShownIndex] = useState(session.index);
  if (shownIndex !== session.index) {
    setShownIndex(session.index);
    setDraft(null);
    setEvaluation(null);
    setGaveUp(false);
  }
  useEffect(() => {
    startedAt.current = Date.now();
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [session.index]);

  const check = (response: ExerciseResponse | null = draft, opts: { dontKnow?: boolean } = {}) => {
    if (!item || !response || checkedIndex.current === session.index) return;
    checkedIndex.current = session.index;
    const at = session.index;
    setGaveUp(!!opts.dontKnow);
    if (response.kind === 'skipped') {
      void stopAudio();
      setMarks((m) => ({ ...m, [at]: 'ok' }));
      setSession((s) => skipCurrent(s, response.reason));
      return;
    }
    const ev = evaluateLocal(item.exercise, response, { acceptMissingDiacritics: settings.acceptMissingDiacritics });
    const record: AnswerRecord = { exerciseId: item.exercise.id, response, evaluation: ev, timeMs: elapsedMs(startedAt.current), retry: item.retry };
    onAnswer?.(record, item.exercise);
    setMarks((m) => ({ ...m, [at]: ev.verdict === 'incorrect' ? 'bad' : 'ok' }));
    const combo = comboStats([...session.answers, record]).current;
    if (Platform.OS !== 'web' && settings.soundEffects && !opts.dontKnow && feedback) {
      void Haptics.notificationAsync(ev.verdict === 'incorrect' ? Haptics.NotificationFeedbackType.Warning : Haptics.NotificationFeedbackType.Success).catch(() => {});
      // a second light tap when Tomo cheers for a combo
      if (ev.verdict !== 'incorrect' && isComboMilestone(combo)) setTimeout(() => void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {}), 160);
    }
    if (!feedback || SELF_SUBMITTING.has(item.exercise.archetype)) {
      setSession((s) => {
        const n = advance(recordAnswer(s, response, ev, record.timeMs));
        return !n.done && stopWhen?.(n) ? { ...n, done: true } : n;
      });
      return;
    }
    setDraft(response);
    setEvaluation(ev);
    setSession((s) => recordAnswer(s, response, ev, record.timeMs));
  };

  const next = () => {
    void stopAudio();
    setSession((s) => advance(s));
  };

  const canCheck = !!item && isResponseComplete(item.exercise, draft) && !evaluation;
  const primary = evaluation ? next : canCheck ? () => check() : undefined;

  // Enter = Check / Continue on web (not inside multi-line text areas). The listener is registered once
  // and always calls the latest action through a ref.
  const primaryRef = useRef(primary);
  useEffect(() => {
    primaryRef.current = primary;
  });
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof document === 'undefined') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || e.shiftKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'TEXTAREA' || tag === 'BUTTON') return;
      const action = primaryRef.current;
      if (action) {
        e.preventDefault();
        action();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const position = Math.min(session.index + (evaluation ? 1 : 0), total);
  const combo = comboStats(session.answers).current;
  const segmentMarks = session.items.map((_, i) => marks[i] ?? null);
  // Tomo walks on the segment still to do, so the answered ones (teal / rust) stay visible
  const tomoAt = total ? (position < total ? (position + 0.5) / total : 1) : 0;
  const hint = progressHint?.(session) ?? null;
  const dontKnowFor = (ex: ExerciseDto) => (dontKnowEverywhere ? emptyResponse(ex) : allowsDontKnow(ex) ? dontKnowResponse(ex) : null);
  const isLast = session.index === total - 1;

  if (!item) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <PaperBackground />
        <TomoLoader />
      </View>
    );
  }

  const responseText = draft?.kind === 'open' ? draft.text : null;
  return (
    <View style={{ flex: 1, backgroundColor: colors.background, paddingTop: insets.top }}>
      <PaperBackground />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 10, paddingVertical: 8, width: '100%', maxWidth: maxContentWidth, alignSelf: 'center' }}>
        <IconButton icon="close" variant="paper" label={t('player.exit')} onPress={() => setConfirmExit(true)} testID="player-exit" />
        {/* Tomo rides along the route as the postcards get delivered */}
        <View style={{ flex: 1, justifyContent: 'center', paddingRight: 14 }}>
          <SegmentedProgress marks={segmentMarks} current={session.index} label={t('player.progress', { current: Math.min(session.index + 1, total), total })} height={12} />
          <View pointerEvents="none" style={{ position: 'absolute', left: `${tomoAt * 100}%`, marginLeft: -15, top: -9 }}>
            <Illustration name="tomo-head" width={30} />
          </View>
        </View>
        {feedback && combo >= 3 ? (
          <View style={{ paddingRight: 8 }}>
            <ComboChip count={combo} testID="player-combo" />
          </View>
        ) : (
          <Text variant="caption" weight="800" color="textMuted" style={{ minWidth: 48, textAlign: 'right', paddingRight: 8 }}>{t('player.counter', { current: Math.min(session.index + 1, total), total })}</Text>
        )}
      </View>
      {title || hint || remaining !== null ? (
        <Text variant="caption" color={remaining !== null && remaining < 60000 ? 'warning' : 'textSubtle'} align="center" numberOfLines={1} accessibilityLiveRegion={remaining !== null && remaining < 60000 ? 'polite' : 'none'}>
          {[hint ?? title, remaining !== null ? t('player.timeLeft', { time: `${Math.floor(remaining / 60000)}:${String(Math.floor((remaining % 60000) / 1000)).padStart(2, '0')}` }) : null].filter(Boolean).join(' · ')}
        </Text>
      ) : null}
      <ScrollView ref={scrollRef} style={{ flex: 1 }} keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 20, gap: 20, width: '100%', maxWidth: maxContentWidth, alignSelf: 'center', paddingBottom: 40, ...(centred ? { flexGrow: 1, justifyContent: 'center' as const } : null) }}>
        {item.retry ? <Notice tone="info" icon="refresh" message={t('player.retryNotice')} /> : null}
        <ExercisePrompt exercise={item.exercise} />
        <WordPoolContext.Provider value={wordPool}>
          <ExerciseRenderer key={`${item.exercise.id}-${session.index}`} exercise={item.exercise} value={draft} onChange={setDraft} onSubmit={(r) => check(r)} locked={!!evaluation} evaluation={evaluation} />
        </WordPoolContext.Provider>
      </ScrollView>
      <View style={{ width: '100%', maxWidth: maxContentWidth, alignSelf: 'center' }}>
        {evaluation ? (
          <View style={{ paddingBottom: insets.bottom }}>
            <FeedbackPanel exercise={item.exercise} evaluation={evaluation} responseText={responseText} dontKnow={gaveUp} combo={combo} onContinue={next} continueLabel={isLast ? t('player.finish') : t('common.continue')} />
          </View>
        ) : !SELF_SUBMITTING.has(item.exercise.archetype) ? (
          <View style={{ padding: 20, paddingBottom: Math.max(insets.bottom, 16), borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.surface, gap: 8 }}>
            <Button label={feedback ? t('player.check') : t('common.continue')} onPress={() => check()} disabled={!canCheck} size="lg" testID="player-check" />
            {(() => {
              const empty = dontKnowFor(item.exercise);
              return empty ? (
                <Button
                  variant="ghost"
                  label={t('player.dontKnow')}
                  accessibilityHint={feedback ? t('player.dontKnowHint') : undefined}
                  onPress={() => check(empty, { dontKnow: true })}
                  testID="player-dont-know"
                />
              ) : null;
            })()}
            {finishEarlyLabel ? (
              <Button variant="ghost" size="sm" label={finishEarlyLabel} onPress={() => setSession((s) => ({ ...s, done: true }))} testID="player-finish-early" />
            ) : null}
          </View>
        ) : null}
      </View>
      <Dialog
        visible={confirmExit}
        title={exitConfirmTitle ?? t('player.exitTitle')}
        message={exitConfirmMessage ?? t('player.exitMessage')}
        onDismiss={() => setConfirmExit(false)}
        actions={[
          { label: t('player.keepGoing'), onPress: () => setConfirmExit(false) },
          { label: t('player.leave'), variant: 'ghost', onPress: () => { setConfirmExit(false); void stopAudio(); onExit(); } },
        ]}
      />
    </View>
  );
}
