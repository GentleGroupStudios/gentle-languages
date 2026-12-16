import '@/i18n/setup';

import { QueryClientProvider } from '@tanstack/react-query';
import { Stack, ThemeProvider as NavThemeProvider, DarkTheme, DefaultTheme } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo } from 'react';
import { View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { queryClient, wireQueryManagers } from '@/api/queryClient';
import { BootSplash } from '@/components/nav/BootSplash';
import { OfflineBanner, ToastHost } from '@/components/ui';
import { ThemeProvider, useTheme } from '@/design/theme';
import { AppEffects } from '@/features/session/AppEffects';
import { bootstrapSession } from '@/features/session/bootstrap';
import { usePreferences } from '@/stores/preferences';
import { useSession } from '@/stores/session';

void SplashScreen.preventAutoHideAsync().catch(() => {});
wireQueryManagers();

export { ErrorBoundary } from '@/components/nav/RouteErrorBoundary';

function RootNavigator() {
  const theme = useTheme();
  const status = useSession((s) => s.status);
  const onboarded = useSession((s) => !!s.me?.onboardingCompleted);
  const navTheme = useMemo(() => {
    const base = theme.scheme === 'dark' ? DarkTheme : DefaultTheme;
    return { ...base, colors: { ...base.colors, primary: theme.colors.primary, background: theme.colors.background, card: theme.colors.surface, text: theme.colors.text, border: theme.colors.border, notification: theme.colors.accent } };
  }, [theme]);
  const signedIn = status === 'signedIn';

  return (
    <NavThemeProvider value={navTheme}>
      <StatusBar style={theme.scheme === 'dark' ? 'light' : 'dark'} />
      <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
        <OfflineBanner />
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: theme.colors.background }, animation: theme.reducedMotion ? 'none' : 'default' }}>
          <Stack.Protected guard={!signedIn} redirectTo={onboarded ? '(app)' : 'onboarding'}>
            <Stack.Screen name="(auth)" />
          </Stack.Protected>
          <Stack.Protected guard={signedIn && !onboarded} redirectTo={signedIn ? '(app)' : '(auth)'}>
            <Stack.Screen name="onboarding" options={{ gestureEnabled: false }} />
          </Stack.Protected>
          <Stack.Protected guard={signedIn && onboarded} redirectTo={signedIn ? 'onboarding' : '(auth)'}>
            <Stack.Screen name="(app)" />
          </Stack.Protected>
          <Stack.Screen name="legal/[doc]" />
          <Stack.Screen name="reset-password" />
          <Stack.Screen name="verify-email" />
        </Stack>
        <AppEffects />
        <ToastHost />
      </View>
    </NavThemeProvider>
  );
}

function Gate() {
  const status = useSession((s) => s.status);
  const hydrated = usePreferences((s) => s.hydrated);

  useEffect(() => {
    if (!hydrated) return;
    void bootstrapSession();
  }, [hydrated]);

  const booted = status !== 'booting';
  useEffect(() => {
    if (booted) void SplashScreen.hideAsync().catch(() => {});
  }, [booted]);

  if (status === 'booting') return <BootSplash />;
  return <RootNavigator />;
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <ThemeProvider>
            <Gate />
          </ThemeProvider>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
