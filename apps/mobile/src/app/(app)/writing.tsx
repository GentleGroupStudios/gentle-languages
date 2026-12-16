import type { ExerciseDto, WritingFeedbackDto } from '@gentle/shared';
import { useMutation } from '@tanstack/react-query';
import { useEffect, useMemo, useRef, useState } from 'react';
import { View, type TextInputInstance } from 'react-native';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { errorMessageKey } from '@/api/errors';
import { useActiveCourse, useAiStatus, usePracticeSession } from '@/api/hooks';
import { Button, Card, Chip, EmptyState, Notice, QueryView, Screen, Section, Text, TextField, toast } from '@/components/ui';
import { LANGUAGES } from '@/config/languages';
import { Checklist } from '@/features/exercises/parts/Checklist';
import { insertAt, SpecialCharBar } from '@/features/exercises/parts/SpecialCharBar';
import { WritingFeedbackView } from '@/features/exercises/parts/WritingFeedback';
import { storage, useIsOnline } from '@/features/offline';
import { countWords } from '@/lib/text';

type OpenExercise = Extract<ExerciseDto, { archetype: 'open' }>;
const FREE = '__free__';
const GENERIC_CHECKS = ['writing.check.task', 'writing.check.grammar', 'writing.check.vocabulary', 'writing.check.spelling', 'writing.check.structure'];

/** Writing practice: authored tasks (or free topic), word count, drafts, AI feedback when available, else self-checklist. */
export default function WritingScreen() {
  const { t } = useTranslation();
  const { courseId, target, instruction } = useActiveCourse();
  const online = useIsOnline();
  const ai = useAiStatus();
  const session = usePracticeSession(courseId, 'writing');
  const tasks = useMemo(() => (session.data?.exercises ?? []).filter((e): e is OpenExercise => e.archetype === 'open'), [session.data]);
  const [taskId, setTaskId] = useState<string>(FREE);
  const [topic, setTopic] = useState('');
  const [text, setText] = useState('');
  const [checked, setChecked] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<WritingFeedbackDto | null>(null);
  const sel = useRef<{ start: number; end: number } | null>(null);
  const input = useRef<TextInputInstance>(null);
  const task = tasks.find((x) => x.id === taskId) ?? null;
  const draftKey = `draft:writing:${courseId}:${taskId}`;

  // Default to the first guided task once tasks arrive (adjusting state during render, not in an effect).
  const [autoPicked, setAutoPicked] = useState(false);
  if (!autoPicked && tasks.length) {
    setAutoPicked(true);
    if (taskId === FREE && !text) setTaskId(tasks[0].id);
  }

  const selectTask = (id: string) => {
    if (id === taskId) return;
    setTaskId(id);
    setFeedback(null);
    setChecked([]);
  };

  // Load the draft for the selected task; saving only starts once that draft has been loaded,
  // so switching tasks never writes one task's text under another task's key.
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    void storage.get<{ text: string; topic?: string }>(draftKey).then((d) => {
      if (!alive) return;
      setText(d?.text ?? '');
      setTopic(d?.topic ?? '');
      setLoadedKey(draftKey);
    });
    return () => {
      alive = false;
    };
  }, [draftKey]);

  useEffect(() => {
    if (loadedKey !== draftKey) return;
    const h = setTimeout(() => void storage.set(draftKey, { text, topic }), 600);
    return () => clearTimeout(h);
  }, [loadedKey, draftKey, text, topic]);

  const evaluate = useMutation({
    mutationFn: () => api.writing.evaluate({ courseId: courseId!, exerciseId: task?.id ?? null, task: task ? task.data.task : topic || null, text }),
    onSuccess: setFeedback,
    onError: (e) => toast(t(errorMessageKey(e)), 'danger'),
  });

  if (!courseId || !target || !instruction) return <Screen back title={t('writing.title')}><EmptyState icon="pen" title={t('home.noCourseTitle')} /></Screen>;

  const locale = LANGUAGES[target].locale;
  const words = countWords(text);
  const min = task?.data.minWords ?? null;
  const max = task?.data.maxWords ?? null;
  const aiAvailable = online && !!ai.data?.enabled && ai.data.usedToday < ai.data.dailyLimit;
  const checklist = task?.data.checklist.length ? task.data.checklist : GENERIC_CHECKS.map((k) => t(k));

  return (
    <Screen back title={t('writing.title')} keyboard>
      <Section title={t('writing.chooseTask')}>
        <QueryView query={session} compact>
          {() => (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {tasks.map((x, i) => <Chip key={x.id} role="radio" selected={taskId === x.id} label={t('writing.taskN', { n: i + 1 })} onPress={() => selectTask(x.id)} />)}
              <Chip role="radio" selected={taskId === FREE} icon="edit" label={t('writing.free')} onPress={() => selectTask(FREE)} />
            </View>
          )}
        </QueryView>
      </Section>

      {task ? (
        <Card tone="sunken">
          <Text variant="subheading" lang={LANGUAGES[instruction].locale}>{task.data.task}</Text>
          {task.data.sourceText ? <Text lang={locale} style={{ marginTop: 8 }}>{task.data.sourceText}</Text> : null}
        </Card>
      ) : (
        <TextField label={t('writing.topicLabel')} hint={t('writing.topicHint')} value={topic} onChangeText={setTopic} maxLength={200} />
      )}

      <TextField
        ref={input}
        label={t('writing.yourText')}
        multiline
        multilineHeight={220}
        value={text}
        onChangeText={(v) => { setText(v); setFeedback(null); }}
        onSelectionChange={(e) => { sel.current = e.nativeEvent.selection; }}
        autoCorrect={false}
        spellCheck={false}
        placeholder={t('writing.placeholder')}
        {...({ lang: locale } as object)}
      />
      <Text variant="caption" color={(min && words < min) || (max && words > max) ? 'warning' : 'textMuted'} accessibilityLiveRegion="polite">
        {t('writing.wordCount', { count: words })}{min || max ? ` · ${t('writing.wordRange', { min: min ?? 1, max: max ?? '∞' })}` : ''}
      </Text>
      <SpecialCharBar lang={target} onInsert={(ch) => { const r = insertAt(text, sel.current, ch); sel.current = { start: r.cursor, end: r.cursor }; setText(r.value); input.current?.focus(); }} />

      {aiAvailable ? (
        <Button icon="sparkles" label={t('writing.getFeedback')} onPress={() => evaluate.mutate()} loading={evaluate.isPending} disabled={words < 3} />
      ) : (
        <Notice tone="info" message={!online ? t('writing.aiOffline') : ai.data && ai.data.enabled && ai.data.usedToday >= ai.data.dailyLimit ? t('writing.aiLimit') : t('writing.aiUnavailable')} />
      )}

      {feedback ? <WritingFeedbackView feedback={feedback} locale={locale} /> : (
        <Section title={t('writing.checklistTitle')}>
          <Text variant="caption" color="textMuted">{t('writing.checklistIntro')}</Text>
          <Checklist label={t('writing.checklistTitle')} items={checklist} checked={checked} onToggle={(i) => setChecked((c) => (c.includes(i) ? c.filter((x) => x !== i) : [...c, i]))} />
          {task?.data.modelAnswer && checked.length === checklist.length ? (
            <Card tone="success"><Text variant="overline" color="success">{t('writing.modelAnswer')}</Text><Text lang={locale}>{task.data.modelAnswer}</Text></Card>
          ) : null}
        </Section>
      )}
      <Button variant="ghost" icon="trash" label={t('writing.clear')} disabled={!text} onPress={() => { setText(''); setFeedback(null); void storage.delete(draftKey); }} />
    </Screen>
  );
}
