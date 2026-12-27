import { useEffect, type ReactNode } from 'react';
import { Modal, Pressable, ScrollView, View, useWindowDimensions } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/design/theme';
import { motion, wideBreakpoint } from '@/design/tokens';
import { Text } from './Text';

interface SheetProps {
  visible: boolean;
  onDismiss: () => void;
  title?: string;
  children: ReactNode;
  /** dismissing by tapping the backdrop (default true) */
  dismissable?: boolean;
}

/** Bottom sheet on phones, centered panel on wide screens. Slides in unless reduced motion is on. */
export function BottomSheet({ visible, onDismiss, title, children, dismissable = true }: SheetProps) {
  const { colors, radius, reducedMotion, elevation } = useTheme();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const wide = width >= wideBreakpoint;
  const y = useSharedValue(reducedMotion ? 0 : 400);
  useEffect(() => {
    if (visible) y.value = reducedMotion ? 0 : withTiming(0, { duration: motion.base });
    else y.value = reducedMotion ? 0 : 400;
  }, [visible, reducedMotion, y]);
  const anim = useAnimatedStyle(() => ({ transform: [{ translateY: y.value }] }));
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onDismiss} statusBarTranslucent>
      <View style={{ flex: 1, justifyContent: wide ? 'center' : 'flex-end' }}>
        <Pressable style={{ position: 'absolute', inset: 0, backgroundColor: colors.overlay } as object} onPress={dismissable ? onDismiss : undefined} accessible={false} />
        <Animated.View
          accessibilityViewIsModal
          style={[
            { backgroundColor: colors.surface, paddingHorizontal: 20, paddingTop: 12, paddingBottom: Math.max(insets.bottom, 16) + 8, maxHeight: height * 0.88 },
            wide ? { borderRadius: radius.sheet, width: 520, alignSelf: 'center' } : { borderTopLeftRadius: radius.sheet, borderTopRightRadius: radius.sheet },
            elevation.high,
            anim,
          ]}>
          {!wide ? <View style={{ alignSelf: 'center', width: 40, height: 4, borderRadius: 2, backgroundColor: colors.borderStrong, marginBottom: 12 }} /> : null}
          {title ? <Text variant="heading" accessibilityRole="header" style={{ marginBottom: 12 }}>{title}</Text> : null}
          <ScrollView bounces={false} keyboardShouldPersistTaps="handled" contentContainerStyle={{ gap: 12 }}>{children}</ScrollView>
        </Animated.View>
      </View>
    </Modal>
  );
}
