import { useTranslation } from 'react-i18next';

import { useUpdateSettings } from '@/api/hooks';
import { Card, Screen, Section, Segmented, SwitchRow, Text } from '@/components/ui';
import { useSettings } from '@/stores/preferences';

const SCALES = [0.85, 1, 1.15, 1.3, 1.6] as const;

/** Accessibility: text size (on top of OS dynamic type), reduced motion, high contrast. */
export default function AccessibilitySettings() {
  const { t } = useTranslation();
  const s = useSettings();
  const update = useUpdateSettings();
  const nearest = SCALES.reduce((a, b) => (Math.abs(b - s.fontScale) < Math.abs(a - s.fontScale) ? b : a), 1 as number);
  return (
    <Screen back title={t('settings.accessibility')}>
      <Section title={t('settings.textSize')}>
        <Segmented label={t('settings.textSize')} value={nearest} onChange={(v) => update.mutate({ fontScale: v })} options={SCALES.map((v) => ({ value: v, label: `${Math.round(v * 100)}%`, accessibilityLabel: t('settings.textSizeValue', { percent: Math.round(v * 100) }) }))} />
        <Card tone="sunken"><Text>{t('settings.textSizePreview')}</Text></Card>
        <Text variant="caption" color="textMuted">{t('settings.textSizeNote')}</Text>
      </Section>
      <Card padded={false}>
        <SwitchRow title={t('settings.reducedMotion')} subtitle={t('settings.reducedMotionSub')} value={s.reducedMotion} onValueChange={(v) => update.mutate({ reducedMotion: v })} />
        <SwitchRow title={t('settings.highContrast')} subtitle={t('settings.highContrastSub')} value={s.highContrast} onValueChange={(v) => update.mutate({ highContrast: v })} />
      </Card>
    </Screen>
  );
}
