import { ActivityIndicator, View } from 'react-native';

import { Logo, Text } from '@/components/ui';
import { env } from '@/config/env';
import { useTheme } from '@/design/theme';

/** Branded splash shown while the session is restored. */
export function BootSplash() {
  const { colors } = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center', gap: 16 }} accessibilityLabel={env.appName}>
      <Logo size={88} />
      <Text variant="title">{env.appName}</Text>
      <ActivityIndicator color={colors.primary} />
    </View>
  );
}
