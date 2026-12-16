import { Stack } from 'expo-router';

import { useTheme } from '@/design/theme';

export const unstable_settings = { anchor: '(tabs)' };

/** Signed-in, onboarded area: tabs plus all pushed screens. */
export default function AppLayout() {
  const { colors, reducedMotion } = useTheme();
  const animation = reducedMotion ? 'none' : 'default';
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background }, animation }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="lesson/[lessonId]/play" options={{ gestureEnabled: false, animation: reducedMotion ? 'none' : 'slide_from_bottom' }} />
      <Stack.Screen name="assessment/[kind]" options={{ gestureEnabled: false }} />
      <Stack.Screen name="results" options={{ gestureEnabled: false }} />
      <Stack.Screen name="review" options={{ gestureEnabled: false }} />
      <Stack.Screen name="practice/session" options={{ gestureEnabled: false }} />
    </Stack>
  );
}
