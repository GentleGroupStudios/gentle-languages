import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { Pressable, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Illustration } from '@/components/brand/Illustration';
import { AirmailStripe } from '@/components/brand/Paper';
import { Icon, type IconName, Lockup, Text } from '@/components/ui';
import { focusRing, type InteractionState } from '@/components/ui/focus';
import { env } from '@/config/env';
import { useTheme } from '@/design/theme';

/** Tab icons from the brand set: postcard, satchel, Tomo's face, folded map, passport. */
export const TAB_META: Record<string, { icon: IconName; label: string }> = {
  index: { icon: 'learn', label: 'tabs.learn' },
  practice: { icon: 'practice', label: 'tabs.practice' },
  tutor: { icon: 'tutor', label: 'tabs.tutor' },
  explore: { icon: 'explore', label: 'tabs.explore' },
  profile: { icon: 'profile', label: 'tabs.profile' },
};

/** Bottom tab bar on phones, a labelled stationery sidebar on wide screens (web/tablet). */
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
            ? {
                flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, minHeight: 50, borderRadius: radius.lg,
                backgroundColor: focused ? colors.primarySoft : (s as InteractionState).hovered ? colors.surfaceAlt : 'transparent',
              }
            : { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2, minHeight: 58, paddingTop: 8, paddingBottom: 6 },
          focusRing(s as InteractionState, colors, radius.md),
        ]}>
        {!sidebar ? (
          <View style={{ position: 'absolute', top: 0, height: 3, width: 28, borderBottomLeftRadius: 3, borderBottomRightRadius: 3, backgroundColor: focused ? colors.primary : 'transparent' }} />
        ) : null}
        <Icon name={meta.icon} size={sidebar ? 24 : 26} color={focused ? colors.primary : colors.textSubtle} accent={focused ? colors.highlight : null} />
        <Text variant="caption" weight={focused ? '800' : '500'} style={{ fontSize: sidebar ? 15 : 12, color: focused ? colors.primary : colors.textMuted }} numberOfLines={1}>{label}</Text>
      </Pressable>
    );
  });
  if (sidebar) {
    return (
      <View accessibilityRole="tablist" style={{ width: 248, backgroundColor: colors.surface, borderRightWidth: 1, borderRightColor: colors.border }}>
        <AirmailStripe height={6} />
        <View style={{ flex: 1, paddingTop: insets.top + 22, paddingHorizontal: 14, gap: 4 }}>
          <View style={{ paddingHorizontal: 8, marginBottom: 24 }}>
            <Lockup size={38} name={env.appName} />
          </View>
          {items}
          <View style={{ flex: 1 }} />
          <View style={{ alignItems: 'center', paddingBottom: insets.bottom + 20, opacity: 0.9 }}>
            <Illustration name="spot-stamp-row" width={150} />
          </View>
        </View>
      </View>
    );
  }
  return (
    <View accessibilityRole="tablist" style={{ flexDirection: 'row', backgroundColor: colors.surface, borderTopWidth: 1, borderTopColor: colors.border, paddingBottom: insets.bottom, paddingHorizontal: 4 }}>
      {items}
    </View>
  );
}
