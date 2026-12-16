import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { IconButton, Text } from '@/components/ui';
import { useLang } from '@/api/hooks';
import { useTheme } from '@/design/theme';
import { formatClock } from '@/i18n/format';
import { fromMinutes, toMinutes } from '@/features/notifications/schedule';

const pad = (n: number) => String(n).padStart(2, '0');

/** Accessible time stepper (±1 h / ±15 min) — works the same with touch, keyboard and screen readers. */
export function TimeChooser({ value, onChange, label }: { value: string; onChange: (v: string) => void; label: string }) {
  const { t } = useTranslation();
  const lang = useLang();
  const { colors, radius } = useTheme();
  const shift = (delta: number) => {
    const { hour, minute } = fromMinutes(toMinutes(value) + delta);
    onChange(`${pad(hour)}:${pad(minute)}`);
  };
  return (
    <View accessible={false} style={{ flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: colors.surfaceAlt, borderRadius: radius.md, padding: 4, alignSelf: 'flex-start' }}>
      <IconButton icon="minus" label={t('time.earlierHour', { label })} onPress={() => shift(-60)} size={18} />
      <IconButton icon="chevronLeft" label={t('time.earlier', { label })} onPress={() => shift(-15)} size={18} />
      <Text variant="subheading" accessibilityLabel={`${label}: ${formatClock(value, lang)}`} accessibilityLiveRegion="polite" style={{ minWidth: 72, textAlign: 'center' }}>{formatClock(value, lang)}</Text>
      <IconButton icon="chevronRight" label={t('time.later', { label })} onPress={() => shift(15)} size={18} />
      <IconButton icon="plus" label={t('time.laterHour', { label })} onPress={() => shift(60)} size={18} />
    </View>
  );
}
