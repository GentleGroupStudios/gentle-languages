import type { ExerciseResponse, SpeechAssessmentDto } from '@gentle/shared';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { useState } from 'react';
import { Linking, Platform, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { useSpeechCapabilities } from '@/api/hooks';
import { Button, Card, Icon, IconButton, Notice, ProgressBar, Text } from '@/components/ui';
import { LANGUAGES } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { useSpeechRecorder } from '@/features/audio/recorder';
import { appendAudioFile } from '@/features/audio/upload';
import { useIsOnline } from '@/features/offline/connectivity';
import { AudioButton } from '../parts/AudioButton';
import type { ExerciseOf, RendererProps } from '../types';

/**
 * Record → listen back → (cloud pronunciation assessment when the server supports the language and we are online)
 * → otherwise honest self-rating. Never pretends to "score" speech without a real assessment.
 */
export function SpeakRenderer({ exercise, value, onChange, onSubmit, locked }: RendererProps<ExerciseOf<'speak'>>) {
  const { t } = useTranslation();
  const { colors, radius } = useTheme();
  const d = exercise.data;
  const locale = LANGUAGES[exercise.targetLanguage].locale;
  const rec = useSpeechRecorder();
  const online = useIsOnline();
  const caps = useSpeechCapabilities();
  const langCaps = caps.data?.languages.find((l) => l.code === exercise.targetLanguage);
  const canAssess = online && !!langCaps && (langCaps.pronunciationAssessment || langCaps.recognition);
  const [assessing, setAssessing] = useState(false);
  const [assessment, setAssessment] = useState<SpeechAssessmentDto | null>(null);
  const [assessError, setAssessError] = useState(false);
  const player = useAudioPlayer(rec.uri ? { uri: rec.uri } : null);
  const playerStatus = useAudioPlayerStatus(player);
  const reference = d.text ?? d.expected[0] ?? d.modelAnswer ?? '';
  const selfRating = value?.kind === 'speak' ? value.selfRating : undefined;
  const recorded = !!rec.uri && !rec.isRecording;

  // State resets per exercise because the player keys renderers by item (fresh mount, fresh recorder).

  const assess = async (uri: string) => {
    if (!canAssess) return;
    setAssessing(true);
    setAssessError(false);
    try {
      const form = new FormData();
      await appendAudioFile(form, 'audio', uri);
      form.append('referenceText', reference);
      form.append('lang', exercise.targetLanguage);
      const res = await api.speech.assess(form);
      setAssessment(res);
      const r: ExerciseResponse = { kind: 'speak', transcript: res.transcript || null, assessmentScore: res.pronunciation?.overall ?? null, selfRating };
      onChange(r);
    } catch {
      setAssessError(true);
    } finally {
      setAssessing(false);
    }
  };

  const toggleRecord = async () => {
    if (rec.isRecording) {
      const uri = await rec.stop();
      if (uri) void assess(uri);
    } else {
      setAssessment(null);
      await rec.start();
    }
  };

  const setRating = (r: 1 | 2 | 3 | 4) =>
    onChange({ kind: 'speak', transcript: assessment?.transcript ?? null, assessmentScore: assessment?.pronunciation?.overall ?? null, selfRating: r });

  return (
    <View style={{ gap: 16 }}>
      {d.question ? <Text variant="subheading" lang={locale}>{d.question}</Text> : null}
      {d.text ? (
        <Card tone="sunken">
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Text variant="target" lang={locale} style={{ flex: 1 }}>{d.text}</Text>
            <AudioButton text={d.text} lang={exercise.targetLanguage} url={exercise.audio?.url} label={t('speak.listenModel')} />
          </View>
        </Card>
      ) : null}

      {rec.permission === 'denied' ? (
        <Notice
          tone="warning"
          title={t('speak.micDeniedTitle')}
          message={t('speak.micDenied')}
          action={Platform.OS !== 'web' ? <Button size="sm" variant="ghost" label={t('speak.openSettings')} onPress={() => Linking.openSettings()} /> : undefined}
        />
      ) : rec.permission !== 'granted' ? (
        <Card tone="info">
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <Icon name="mic" color={colors.info} />
            <View style={{ flex: 1, gap: 8 }}>
              <Text variant="bodyStrong">{t('speak.micWhyTitle')}</Text>
              <Text variant="callout">{t('speak.micWhy')}</Text>
              <Button label={t('speak.allowMic')} onPress={rec.request} size="sm" />
            </View>
          </View>
        </Card>
      ) : (
        <View style={{ alignItems: 'center', gap: 10 }}>
          {/* Once a recording exists the recorder gets compact (smaller mic beside "play mine"), so the
              self-rating below stays on screen without scrolling. */}
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
            <IconButton
              icon={rec.isRecording ? 'stop' : 'mic'}
              label={rec.isRecording ? t('speak.stopRecording') : t('speak.startRecording')}
              variant="filled"
              size={recorded ? 26 : 34}
              color={colors.onPrimary}
              disabled={locked || assessing}
              onPress={toggleRecord}
              style={{ width: recorded ? 60 : 88, height: recorded ? 60 : 88, borderRadius: radius.pill, backgroundColor: rec.isRecording ? colors.accent : colors.primary }}
            />
            {recorded ? (
              <Button
                size="sm"
                variant="secondary"
                icon={playerStatus.playing ? 'pause' : 'play'}
                label={playerStatus.playing ? t('speak.pausePlayback') : t('speak.playMine')}
                onPress={() => {
                  if (playerStatus.playing) player.pause();
                  else {
                    void player.seekTo(0);
                    player.play();
                  }
                }}
              />
            ) : null}
          </View>
          <Text variant="caption" color="textMuted" accessibilityLiveRegion="polite">
            {rec.isRecording ? t('speak.recording', { seconds: Math.floor(rec.durationMs / 1000) }) : rec.uri ? t('speak.recorded') : t('speak.tapToRecord')}
          </Text>
          {rec.error ? <Text variant="caption" color="danger">{t('speak.recordError')}</Text> : null}
        </View>
      )}

      {assessing ? <Text color="textMuted" align="center">{t('speak.assessing')}</Text> : null}
      {assessment ? (
        <Card tone="primary">
          <Text variant="overline" color="primary">{t('speak.weHeard')}</Text>
          <Text variant="target" lang={locale}>{assessment.transcript || '—'}</Text>
          {assessment.pronunciation ? (
            <View style={{ gap: 6, marginTop: 8 }}>
              {(['accuracy', 'fluency', 'completeness'] as const).map((k) => (
                <View key={k} style={{ gap: 2 }}>
                  <Text variant="caption" color="textMuted">{t(`speak.metric.${k}`)} · {Math.round(assessment.pronunciation![k])}</Text>
                  <ProgressBar value={assessment.pronunciation![k] / 100} label={t(`speak.metric.${k}`)} height={6} />
                </View>
              ))}
            </View>
          ) : null}
          {assessment.disclaimer ? <Text variant="caption" color="textSubtle" style={{ marginTop: 6 }}>{assessment.disclaimer}</Text> : null}
        </Card>
      ) : null}
      {assessError ? <Notice tone="info" message={t('speak.assessFailed')} /> : null}

      {(rec.uri || assessment) && !locked && !rec.isRecording ? (
        <View style={{ gap: 8 }}>
          <Text variant="bodyStrong">{t('speak.selfRate')}</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {([1, 2, 3, 4] as const).map((r) => (
              <Button key={r} size="sm" label={t(`speak.rating.${r}`)} variant={selfRating === r ? 'primary' : 'secondary'} style={{ flexGrow: 1 }} onPress={() => setRating(r)} accessibilityLabel={t(`speak.rating.${r}`)} />
            ))}
          </View>
          {/* The hint comes after the rating buttons: a short caption instead of a large notice above them. */}
          {!canAssess ? (
            <View style={{ flexDirection: 'row', gap: 6, alignItems: 'flex-start' }}>
              <Icon name="info" size={14} color={colors.textMuted} />
              <Text variant="caption" color="textMuted" style={{ flex: 1 }}>{online ? t('speak.noAssessment') : t('speak.offlineAssessment')}</Text>
            </View>
          ) : null}
        </View>
      ) : null}
      {locked && d.modelAnswer ? (
        <Card tone="sunken">
          <Text variant="overline" color="textMuted">{t('speak.modelAnswer')}</Text>
          <Text lang={locale}>{d.modelAnswer}</Text>
        </Card>
      ) : null}
      {!locked ? <Button variant="ghost" label={t('speak.cantSpeak')} onPress={() => onSubmit({ kind: 'skipped', reason: 'user' })} /> : null}
    </View>
  );
}
