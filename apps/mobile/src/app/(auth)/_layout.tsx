import { Stack } from 'expo-router';

import { useTheme } from '@/design/theme';

export const unstable_settings = { anchor: 'welcome' };

export default function AuthLayout() {
  const { colors, reducedMotion } = useTheme();
  return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background }, animation: reducedMotion ? 'none' : 'default' }} />;
}
