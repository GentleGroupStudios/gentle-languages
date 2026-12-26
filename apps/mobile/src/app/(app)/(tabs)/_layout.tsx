import { Tabs } from 'expo-router/js-tabs';
import { useWindowDimensions } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useAiStatus } from '@/api/hooks';
import { AppTabBar } from '@/components/nav/AppTabBar';
import { useTheme } from '@/design/theme';
import { wideBreakpoint } from '@/design/tokens';

export default function TabsLayout() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const sidebar = width >= wideBreakpoint;
  // The AI tutor tab only shows when the server reports the tutor as enabled (Ai:Provider configured); builds without
  // an AI provider must not offer a dead feature. Hidden while the status is unknown so it never flashes in and out.
  const ai = useAiStatus();
  const hidden = ai.data?.enabled ? [] : ['tutor'];
  return (
    <Tabs
      tabBar={(props) => <AppTabBar {...props} sidebar={sidebar} hidden={hidden} />}
      screenOptions={{ headerShown: false, tabBarPosition: sidebar ? 'left' : 'bottom', lazy: true, sceneStyle: { backgroundColor: colors.background } }}>
      <Tabs.Screen name="index" options={{ title: t('tabs.learn') }} />
      <Tabs.Screen name="practice" options={{ title: t('tabs.practice') }} />
      <Tabs.Screen name="tutor" options={{ title: t('tabs.tutor') }} />
      <Tabs.Screen name="explore" options={{ title: t('tabs.explore') }} />
      <Tabs.Screen name="profile" options={{ title: t('tabs.profile') }} />
    </Tabs>
  );
}
