import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, RefreshControl, ScrollView, View, type StyleProp, type ViewStyle } from 'react-native';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PaperBackground } from '@/components/brand/Paper';
import { useTheme } from '@/design/theme';
import { maxContentWidth } from '@/design/tokens';
import { IconButton } from './IconButton';
import { Text } from './Text';

interface HeaderProps {
  title?: string;
  subtitle?: string;
  back?: boolean | (() => void);
  right?: ReactNode;
  large?: boolean;
  closeIcon?: boolean;
}

export function ScreenHeader({ title, subtitle, back, right, large, closeIcon }: HeaderProps) {
  const { t } = useTranslation();
  const goBack = typeof back === 'function' ? back : () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, minHeight: 52, paddingHorizontal: 8 }}>
      {back ? <IconButton icon={closeIcon ? 'close' : 'back'} variant="paper" label={closeIcon ? t('common.close') : t('common.back')} onPress={goBack} /> : <View style={{ width: 8 }} />}
      <View style={{ flex: 1, paddingHorizontal: 6 }}>
        {title ? (
          <Text variant={large ? 'title' : 'heading'} style={large ? null : { fontSize: 19, lineHeight: 25 }} numberOfLines={2} accessibilityRole="header">
            {title}
          </Text>
        ) : null}
        {subtitle ? <Text variant="caption" color="textMuted" numberOfLines={1}>{subtitle}</Text> : null}
      </View>
      {right}
    </View>
  );
}

interface ScreenProps extends HeaderProps {
  children: ReactNode;
  scroll?: boolean;
  /** show header row (title/back) */
  header?: boolean;
  footer?: ReactNode;
  refreshing?: boolean;
  onRefresh?: () => void;
  contentStyle?: StyleProp<ViewStyle>;
  /** account for the tab bar (tab root screens) */
  tabRoot?: boolean;
  keyboard?: boolean;
  wide?: boolean;
  /** when this value changes the page scrolls back to the top (multi-step flows on one route) */
  scrollResetKey?: string | number;
}

/** Page scaffold: safe areas, centered readable column (max width on web/tablet), optional pull-to-refresh. */
export function Screen({ children, scroll = true, header = true, footer, refreshing, onRefresh, contentStyle, tabRoot: _tabRoot, keyboard, wide, scrollResetKey, ...headerProps }: ScreenProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const column: ViewStyle = { width: '100%', maxWidth: wide ? 1100 : maxContentWidth, alignSelf: 'center' };
  const body = scroll ? (
    <ScrollView
      key={scrollResetKey}
      style={{ flex: 1 }}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[{ paddingHorizontal: 20, paddingBottom: 32 + (footer ? 0 : insets.bottom), gap: 16 }, column, contentStyle]}
      refreshControl={onRefresh ? <RefreshControl refreshing={!!refreshing} onRefresh={onRefresh} tintColor={colors.primary} colors={[colors.primary]} /> : undefined}>
      {children}
    </ScrollView>
  ) : (
    <View style={[{ flex: 1, paddingHorizontal: 20 }, column, contentStyle]}>{children}</View>
  );
  const content = (
    <View style={{ flex: 1, backgroundColor: colors.background, paddingTop: insets.top }}>
      <PaperBackground />
      {header ? <View style={column}><ScreenHeader {...headerProps} /></View> : null}
      {body}
      {footer ? (
        <View style={{ borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.surface, paddingBottom: Math.max(insets.bottom, 12), paddingTop: 12 }}>
          <View style={[column, { paddingHorizontal: 20 }]}>{footer}</View>
        </View>
      ) : null}
    </View>
  );
  if (keyboard && Platform.OS !== 'web') {
    return <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>{content}</KeyboardAvoidingView>;
  }
  return content;
}

export function Section({ title, action, children, style }: { title?: string; action?: ReactNode; children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ gap: 10 }, style]}>
      {title || action ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          {title ? <Text variant="heading" accessibilityRole="header" style={{ flex: 1 }}>{title}</Text> : <View />}
          {action}
        </View>
      ) : null}
      {children}
    </View>
  );
}
