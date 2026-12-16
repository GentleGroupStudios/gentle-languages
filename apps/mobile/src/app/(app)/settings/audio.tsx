import { useTranslation } from 'react-i18next';

import { useActiveCourse, useUpdateSettings } from '@/api/hooks';
import { Card, Screen, Section, Segmented, SwitchRow, Text } from '@/components/ui';
import { LANGUAGES } from '@/config/languages';
import { AudioButton } from '@/features/exercises/parts/AudioButton';
import { useSettings } from '@/stores/preferences';

const RATES = [0.5, 0.75, 1, 1.25, 1.5] as const;

/** Audio preferences: sound effects, autoplay, speech rate (with preview). */
export default function AudioSettings() {
  const { t } = useTranslation();
  const s = useSettings();
  const update = useUpdateSettings();
  const { target } = useActiveCourse();
  return (
    <Screen back title={t('settings.audio')}>
      <Card padded={false}>
        <SwitchRow title={t('settings.soundEffects')} subtitle={t('settings.soundEffectsSub')} value={s.soundEffects} onValueChange={(v) => update.mutate({ soundEffects: v })} icon="volume" />
        <SwitchRow title={t('settings.autoplayAudio')} subtitle={t('settings.autoplayAudioSub')} value={s.autoplayAudio} onValueChange={(v) => update.mutate({ autoplayAudio: v })} icon="play" />
      </Card>
      <Section title={t('settings.playbackRate')}>
        <Segmented label={t('settings.playbackRate')} value={(RATES as readonly number[]).includes(s.playbackRate) ? s.playbackRate : 1} onChange={(v) => update.mutate({ playbackRate: v })} options={RATES.map((r) => ({ value: r, label: `${r}×` }))} />
        {target ? (
          <Card tone="sunken">
            <Text variant="caption" color="textMuted">{t('settings.preview')}</Text>
            <AudioButton text={t('settings.previewSentence', { lng: target })} lang={target} label={t('settings.previewIn', { lang: LANGUAGES[target].nativeName })} />
          </Card>
        ) : null}
      </Section>
    </Screen>
  );
}
