import type { ExerciseDto, SpeechAssessmentDto } from '@gentle/shared';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Linking, Platform, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { useActiveCourse, usePracticeSession, useSpeechCapabilities, useUpdateSettings } from '@/api/hooks';
import { Button, Card, Chip, EmptyState, Icon, IconButton, Notice, ProgressBar, Screen, Section, Text, TextField } from '@/components/ui';
import { LANGUAGES } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { useSpeechRecorder } from '@/features/audio/recorder';
import { appendAudioFile } from '@/features/audio/upload';
import { AudioButton } from '@/features/exercises/parts/AudioButton';
import { useIsOnline } from '@/features/offline';
import { useSettings } from '@/stores/preferences';

type SpeakExercise = Extract<ExerciseDto, { archetype: 'speak' }>;

/** Speaking studio: record any sentence (authored prompts or your own), listen back, compare with the model, optional cloud assessment. */
export default function SpeakingScreen() {
  const { t } = useTranslation();
  const { colors, radius } = useTheme();
  const settings = useSettings();
  const update = useUpdateSettings();
  const { courseId, target } = useActiveCourse();
  const online = useIsOnline();
  const caps = useSpeechCapabilities();
  const prompts = usePracticeSession(settings.speakingEnabled ? courseId : null, 'speaking');
  const sentences = useMemo(
    () => (prompts.data?.exercises ?? []).filter((e): e is SpeakExercise => e.archetype === 'speak').map((e) => e.data.text ?? e.data.expected[0]).filter((x): x is string => !!x),
    [prompts.data],
  );
  const [sentence, setSentence] = useState('');
  const rec = useSpeechRecorder();
  const player = useAudioPlayer(rec.uri ? { uri: rec.uri } : null);
  const status = useAudioPlayerStatus(player);
  const [assessment, setAssessment] = useState<SpeechAssessmentDto | null>(null);
  const [assessing, setAssessing] = useState(false);
  const [assessError, setAssessError] = useState(false);

  if (!courseId || !target) return <Screen back title={t('speaking.title')}><EmptyState icon="mic" title={t('home.noCourseTitle')} /></Screen>;
  if (!settings.speakingEnabled) {
    return (
      <Screen back title={t('speaking.title')}>
        <EmptyState icon="mic" title={t('speaking.disabledTitle')} message={t('speaking.disabledBody')} actionLabel={t('speaking.enable')} onAction={() => update.mutate({ speakingEnabled: true })} />
      </Screen>
    );
  }

  const locale = LANGUAGES[target].locale;
  const langCaps = caps.data?.languages.find((l) => l.code === target);
  const canAssess = online && !!langCaps && (langCaps.pronunciationAssessment || langCaps.recognition) && sentence.trim().length > 0;

  const assess = async (uri: string) => {
    if (!canAssess) return;
    setAssessing(true);
    setAssessError(false);
    try {
      const form = new FormData();
      await appendAudioFile(form, 'audio', uri);
      form.append('referenceText', sentence.trim());
      form.append('lang', target);
      setAssessment(await api.speech.assess(form));
    } catch {
      setAssessError(true);
    } finally {
      setAssessing(false);
    }
  };

  const toggle = async () => {
    if (rec.isRecording) {
      const uri = await rec.stop();
      if (uri) void assess(uri);
    } else {
      setAssessment(null);
      await rec.start();
    }
  };

  return (
    <Screen back title={t('speaking.title')} keyboard>
      <Card tone="primary" onPress={() => router.push({ pathname: '/practice/session', params: { skill: 'speaking' } })} accessibilityLabel={t('speaking.guided')}>
        <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
          <Icon name="target" color={colors.primary} />
          <View style={{ flex: 1 }}>
            <Text variant="bodyStrong">{t('speaking.guided')}</Text>
            <Text variant="caption" color="textMuted">{t('speaking.guidedSub')}</Text>
          </View>
          <Icon name="chevronRight" color={colors.textSubtle} />
        </View>
      </Card>

      <Notice
        tone={canAssess || (online && langCaps && (langCaps.pronunciationAssessment || langCaps.recognition)) ? 'success' : 'info'}
        message={!online ? t('speaking.offlineSelf') : langCaps && (langCaps.pronunciationAssessment || langCaps.recognition) ? t('speaking.assessAvailable') : t('speaking.selfOnly')}
      />

      <Section title={t('speaking.studio')}>
        <TextField label={t('speaking.sentenceLabel')} hint={t('speaking.sentenceHint')} value={sentence} onChangeText={(v) => { setSentence(v); setAssessment(null); }} {...({ lang: locale } as object)} />
        {sentences.length ? (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {sentences.slice(0, 8).map((s, i) => <Chip key={i} size="sm" label={s.length > 40 ? s.slice(0, 38) + '…' : s} accessibilityLabel={s} selected={sentence === s} onPress={() => { setSentence(s); setAssessment(null); }} />)}
          </View>
        ) : null}
        {sentence.trim() ? <AudioButton text={sentence.trim()} lang={target} size="lg" showSlow label={t('speak.listenModel')} /> : null}
      </Section>

      {rec.permission === 'denied' ? (
        <Notice tone="warning" title={t('speak.micDeniedTitle')} message={t('speak.micDenied')} action={Platform.OS !== 'web' ? <Button size="sm" variant="ghost" label={t('speak.openSettings')} onPress={() => Linking.openSettings()} /> : undefined} />
      ) : rec.permission !== 'granted' ? (
        <Card tone="info">
          <View style={{ gap: 8 }}>
            <Text variant="bodyStrong">{t('speak.micWhyTitle')}</Text>
            <Text variant="callout">{t('speak.micWhy')}</Text>
            <Button label={t('speak.allowMic')} onPress={rec.request} size="sm" />
          </View>
        </Card>
      ) : (
        <View style={{ alignItems: 'center', gap: 10 }}>
          <IconButton
            icon={rec.isRecording ? 'stop' : 'mic'}
            label={rec.isRecording ? t('speak.stopRecording') : t('speak.startRecording')}
            variant="filled"
            size={34}
            color={colors.onPrimary}
            disabled={assessing}
            onPress={toggle}
            style={{ width: 92, height: 92, borderRadius: radius.pill, backgroundColor: rec.isRecording ? colors.accent : colors.primary }}
          />
          <Text variant="caption" color="textMuted" accessibilityLiveRegion="polite">
            {rec.isRecording ? t('speak.recording', { seconds: Math.floor(rec.durationMs / 1000) }) : rec.uri ? t('speak.recorded') : t('speak.tapToRecord')}
          </Text>
          {rec.error ? <Text variant="caption" color="danger">{t('speak.recordError')}</Text> : null}
          {rec.uri && !rec.isRecording ? (
            <Button size="sm" variant="secondary" icon={status.playing ? 'pause' : 'play'} label={status.playing ? t('speak.pausePlayback') : t('speak.playMine')}
              onPress={() => { if (status.playing) player.pause(); else { void player.seekTo(0); player.play(); } }} />
          ) : null}
        </View>
      )}

      {assessing ? <Text color="textMuted" align="center">{t('speak.assessing')}</Text> : null}
      {assessError ? <Notice tone="warning" message={t('speak.assessFailed')} /> : null}
      {assessment ? (
        <Card>
          <View style={{ gap: 10 }}>
            <Text variant="overline" color="primary">{t('speak.heard')}</Text>
            <Text lang={locale}>{assessment.transcript || t('speak.nothingHeard')}</Text>
            {assessment.pronunciation ? (
              (['accuracy', 'fluency', 'completeness'] as const).map((k) => (
                <View key={k} style={{ gap: 4 }}>
                  <Text variant="caption">{t(`speak.metric.${k}`)} · {Math.round(assessment.pronunciation![k])}</Text>
                  <ProgressBar value={assessment.pronunciation![k] / 100} label={t(`speak.metric.${k}`)} height={6} />
                </View>
              ))
            ) : null}
            {assessment.disclaimer ? <Text variant="caption" color="textSubtle">{assessment.disclaimer}</Text> : null}
          </View>
        </Card>
      ) : rec.uri && !rec.isRecording && !assessing ? <Text variant="caption" color="textMuted" align="center">{t('speaking.compareHint')}</Text> : null}
    </Screen>
  );
}
