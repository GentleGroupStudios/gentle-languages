import { View } from 'react-native';

import { PaperBackground } from '@/components/brand/Paper';
import { TomoLoader } from '@/components/brand/Stamps';
import { Text } from '@/components/ui';
import { env } from '@/config/env';
import { useTheme } from '@/design/theme';

/** Branded splash shown while the session is restored: Tomo walks in with today's post. */
export function BootSplash() {
  const { colors } = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center', gap: 12 }} accessibilityLabel={env.appName}>
      <PaperBackground />
      <TomoLoader size={140} />
      <Text variant="title">{env.appName}</Text>
    </View>
  );
}
