import '@/i18n/setup';

import { Caveat_600SemiBold } from '@expo-google-fonts/caveat';
import { Figtree_400Regular, Figtree_500Medium, Figtree_600SemiBold, Figtree_800ExtraBold } from '@expo-google-fonts/figtree';
import { YoungSerif_400Regular } from '@expo-google-fonts/young-serif';
import { QueryClientProvider } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import { Stack, ThemeProvider as NavThemeProvider, DarkTheme, DefaultTheme } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo } from 'react';
import { View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaInsetsContext, SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';

import { queryClient, wireQueryManagers } from '@/api/queryClient';
import { BootSplash } from '@/components/nav/BootSplash';
import { OfflineBanner, ToastHost, useOfflineBannerVisible } from '@/components/ui';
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
  const insets = useSafeAreaInsets();
  const bannerShown = useOfflineBannerVisible();
  // while the offline banner is shown it owns the status-bar inset, so screens below don't leave a second gap
  const screenInsets = useMemo(() => (bannerShown ? { ...insets, top: 0 } : insets), [bannerShown, insets]);

  return (
    <NavThemeProvider value={navTheme}>
      <StatusBar style={theme.scheme === 'dark' ? 'light' : 'dark'} />
      <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
        <OfflineBanner topInset={insets.top} />
        <SafeAreaInsetsContext.Provider value={screenInsets}>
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
        </SafeAreaInsetsContext.Provider>
        <AppEffects />
        <ToastHost />
      </View>
    </NavThemeProvider>
  );
}

function Gate() {
  const status = useSession((s) => s.status);
  const hydrated = usePreferences((s) => s.hydrated);
  // brand faces (Young Serif, Figtree, Caveat) load before the native splash hides; on failure the app still starts
  // with the platform fallback rather than hanging on the splash
  const [fontsLoaded, fontError] = useFonts({
    YoungSerif_400Regular, Figtree_400Regular, Figtree_500Medium, Figtree_600SemiBold, Figtree_800ExtraBold, Caveat_600SemiBold,
  });
  const fontsReady = fontsLoaded || !!fontError;

  useEffect(() => {
    if (!hydrated) return;
    void bootstrapSession();
  }, [hydrated]);

  const booted = status !== 'booting' && fontsReady;
  useEffect(() => {
    if (booted) void SplashScreen.hideAsync().catch(() => {});
  }, [booted]);

  if (!fontsReady) return null;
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
