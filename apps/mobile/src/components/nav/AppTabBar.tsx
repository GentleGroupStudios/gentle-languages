import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { Pressable, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Icon, type IconName, Logo, Text } from '@/components/ui';
import { focusRing, type InteractionState } from '@/components/ui/focus';
import { env } from '@/config/env';
import { useTheme } from '@/design/theme';

export const TAB_META: Record<string, { icon: IconName; label: string }> = {
  index: { icon: 'learn', label: 'tabs.learn' },
  practice: { icon: 'practice', label: 'tabs.practice' },
  tutor: { icon: 'tutor', label: 'tabs.tutor' },
  explore: { icon: 'explore', label: 'tabs.explore' },
  profile: { icon: 'profile', label: 'tabs.profile' },
};

/** Bottom tab bar on phones, labelled sidebar on wide screens (web/tablet). */
export function AppTabBar({ state, descriptors, emitter, navigateToTab, insets, sidebar, hidden = [] }: BottomTabBarProps & { sidebar: boolean; hidden?: string[] }) {
  const { t } = useTranslation();
  const { colors, radius } = useTheme();
  const items = state.routes.map((route, index) => {
    if (hidden.includes(route.name) && index !== state.index) return null;
    const focused = index === state.index;
    const meta = TAB_META[route.name] ?? { icon: 'dot' as IconName, label: route.name };
    const label = t(meta.label);
    const onPress = () => {
      const event = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
      if (!focused && !event.defaultPrevented) navigateToTab(route.key);
    };
    void descriptors;
    return (
      <Pressable
        key={route.key}
        onPress={onPress}
        accessibilityRole="tab"
        accessibilityLabel={label}
        accessibilityState={{ selected: focused }}
        testID={`tab-${route.name}`}
        style={(s) => [
          sidebar
            ? { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, minHeight: 48, borderRadius: radius.md, backgroundColor: focused ? colors.primarySoft : (s as InteractionState).hovered ? colors.surfaceAlt : 'transparent' }
            : { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2, minHeight: 54, paddingVertical: 6 },
          focusRing(s as InteractionState, colors, radius.md),
        ]}>
        <View style={!sidebar && focused ? { backgroundColor: colors.primarySoft, borderRadius: radius.pill, paddingHorizontal: 16, paddingVertical: 3 } : { paddingVertical: 3 }}>
          <Icon name={meta.icon} size={24} color={focused ? colors.primary : colors.textSubtle} strokeWidth={focused ? 2.1 : 1.8} />
        </View>
        <Text variant="caption" style={{ fontSize: sidebar ? 15 : 12, fontWeight: focused ? '700' : '500', color: focused ? colors.primary : colors.textMuted }} numberOfLines={1}>{label}</Text>
      </Pressable>
    );
  });
  if (sidebar) {
    return (
      <View accessibilityRole="tablist" style={{ width: 240, paddingTop: insets.top + 20, paddingHorizontal: 14, gap: 4, backgroundColor: colors.surface, borderRightWidth: 1, borderRightColor: colors.border }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 8, marginBottom: 20 }}>
          <Logo size={34} />
          <Text variant="subheading" style={{ fontFamily: undefined }}>{env.appName}</Text>
        </View>
        {items}
      </View>
    );
  }
  return (
    <View accessibilityRole="tablist" style={{ flexDirection: 'row', backgroundColor: colors.surface, borderTopWidth: 1, borderTopColor: colors.border, paddingBottom: insets.bottom, paddingHorizontal: 4 }}>
      {items}
    </View>
  );
}
