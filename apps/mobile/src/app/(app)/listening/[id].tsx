import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { useActiveCourse } from '@/api/hooks';
import { Button, Card, Chip, IconButton, Notice, QueryView, Screen, Section, Segmented, SwitchRow, Text, toast } from '@/components/ui';
import { LANGUAGES } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { playAudio, stopAudio, usePlayback } from '@/features/audio/speech';
import { OptionButton } from '@/features/exercises/parts/OptionButton';
import { saveLibraryProgress } from '@/features/offline/libraryProgress';
import { useSettings } from '@/stores/preferences';

const SPEEDS = [0.75, 1, 1.25] as const;

/** Listening player: play all / per line, speed, replay, transcript + translation toggles, questions. */
export default function ListeningPlayer() {
  const { t } = useTranslation();
  const { colors, radius } = useTheme();
  const qc = useQueryClient();
  const settings = useSettings();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { courseId, target } = useActiveCourse();
  const q = useQuery({ queryKey: ['library', 'listening', id, courseId], enabled: !!id && !!courseId, queryFn: ({ signal }) => api.library.listening(id!, courseId!, signal) });
  const [speed, setSpeed] = useState<number>(1);
  const [transcript, setTranscript] = useState(false);
  const [translation, setTranslation] = useState(false);
  const [current, setCurrent] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const cancel = useRef(false);
  const playingKey = usePlayback((s) => s.playingKey);
  const locale = target ? LANGUAGES[target].locale : undefined;

  useEffect(() => () => {
    cancel.current = true;
    void stopAudio();
  }, []);

  const playLine = async (i: number) => {
    const d = q.data;
    if (!d || !target) return;
    const line = d.dialogue.lines[i];
    setCurrent(i);
    await playAudio({ text: line.t, lang: target, url: d.audio.find((a) => a.lineIndex === i)?.url ?? null }, { key: `line:${id}:${i}`, rate: speed });
    while (!cancel.current && usePlayback.getState().playingKey === `line:${id}:${i}`) await new Promise((r) => setTimeout(r, 200));
  };

  const playAll = async () => {
    const d = q.data;
    if (!d) return;
    if (playingKey) {
      cancel.current = true;
      await stopAudio();
      setCurrent(null);
      return;
    }
    cancel.current = false;
    for (let i = 0; i < d.dialogue.lines.length; i++) {
      if (cancel.current) break;
      await playLine(i);
    }
    setCurrent(null);
    if (!cancel.current && id) void saveLibraryProgress(id, { percent: 100, completed: false }).catch(() => {});
  };

  return (
    <Screen back title={q.data?.dialogue.title ?? t('library.listening')}>
      {!settings.listeningEnabled ? <Notice tone="info" message={t('listening.disabledNote')} /> : null}
      <QueryView query={q}>
        {(d) => (
          <>
            <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
              <Chip size="sm" label={d.level} />
              <Chip size="sm" label={t(`library.genre.${d.genre}`, { defaultValue: d.genre })} />
              {d.synthetic ? <Chip size="sm" tone="info" label={t('listening.synthetic')} /> : null}
            </View>
            {d.dialogue.context ? <Text color="textMuted">{d.dialogue.context}</Text> : null}
            <Card tone="primary">
              <View style={{ alignItems: 'center', gap: 14 }}>
                <IconButton icon={playingKey ? 'stop' : 'play'} label={playingKey ? t('audio.stop') : t('listening.playAll')} variant="filled" size={32} style={{ width: 80, height: 80, borderRadius: radius.pill }} onPress={playAll} />
                <Segmented label={t('listening.speed')} value={speed} onChange={setSpeed} options={SPEEDS.map((s) => ({ value: s, label: `${s}×`, accessibilityLabel: t('listening.speedValue', { speed: s }) }))} />
              </View>
            </Card>
            <Card padded={false}>
              <SwitchRow title={t('listening.showTranscript')} value={transcript} onValueChange={setTranscript} icon="list" />
              <SwitchRow title={t('listening.showTranslation')} value={translation} onValueChange={setTranslation} icon="translate" />
            </Card>
            <Section title={t('listening.lines')}>
              {d.dialogue.lines.map((ln, i) => (
                <View key={i} style={{ flexDirection: 'row', gap: 8, alignItems: 'center', padding: 10, borderRadius: radius.md, backgroundColor: current === i ? colors.primarySoft : 'transparent' }}>
                  <IconButton icon="replay" label={t('listening.replayLine', { n: i + 1 })} onPress={() => { cancel.current = false; void playLine(i); }} size={18} variant="soft" />
                  <View style={{ flex: 1 }}>
                    <Text variant="caption" color="primary" weight="700">{ln.speaker}</Text>
                    {transcript ? <Text lang={locale}>{ln.t}</Text> : <Text color="textSubtle">{t('listening.hiddenLine')}</Text>}
                    {translation ? <Text variant="caption" color="textMuted">{ln.translation}</Text> : null}
                  </View>
                </View>
              ))}
            </Section>
            {d.questions.length ? (
              <Section title={t('reader.questions')}>
                {d.questions.map((qq, qi) => (
                  <View key={qi} style={{ gap: 8 }}>
                    <Text variant="bodyStrong">{qi + 1}. {qq.question}</Text>
                    {qq.options.map((o, oi) => {
                      const chosen = answers[qi];
                      const state = chosen === undefined ? 'idle' : oi === qq.correct ? (chosen === oi ? 'correct' : 'missed') : chosen === oi ? 'wrong' : 'dimmed';
                      return <OptionButton key={oi} label={o} state={state} onPress={() => setAnswers((a) => ({ ...a, [qi]: oi }))} disabled={chosen !== undefined} />;
                    })}
                    {answers[qi] !== undefined && qq.explanation ? <Text variant="caption" color="textMuted">{qq.explanation}</Text> : null}
                  </View>
                ))}
              </Section>
            ) : null}
            <Button label={t('library.markCompleted')} icon="check" onPress={async () => { await saveLibraryProgress(id!, { percent: 100, completed: true }).catch(() => {}); void qc.invalidateQueries({ queryKey: ['library'] }); toast(t('library.completedToast'), 'success'); }} />
          </>
        )}
      </QueryView>
    </Screen>
  );
}
