import type { ThemePreference } from '@gentle/shared';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useUpdateSettings } from '@/api/hooks';
import { Card, Icon, type IconName, Screen, Text } from '@/components/ui';
import { useTheme } from '@/design/theme';
import { useSettings } from '@/stores/preferences';

const OPTIONS: { value: ThemePreference; icon: IconName }[] = [
  { value: 'system', icon: 'settings' },
  { value: 'light', icon: 'sun' },
  { value: 'dark', icon: 'moon' },
];

/** Theme selection: system / light / dark. */
export default function AppearanceSettings() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const s = useSettings();
  const update = useUpdateSettings();
  return (
    <Screen back title={t('settings.appearance')}>
      <View accessibilityRole="radiogroup" style={{ gap: 10 }}>
        {OPTIONS.map((o) => (
          <Card key={o.value} selected={s.theme === o.value} onPress={() => update.mutate({ theme: o.value })} accessibilityLabel={t(`settings.theme.${o.value}`)}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Icon name={o.icon} color={colors.primary} />
              <View style={{ flex: 1 }}>
                <Text variant="bodyStrong">{t(`settings.theme.${o.value}`)}</Text>
                <Text variant="caption" color="textMuted">{t(`settings.themeSub.${o.value}`)}</Text>
              </View>
              {s.theme === o.value ? <Icon name="check" color={colors.primary} /> : null}
            </View>
          </Card>
        ))}
      </View>
    </Screen>
  );
}
