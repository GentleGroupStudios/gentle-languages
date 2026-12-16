
import { AccessibilityInfo, Pressable, View } from 'react-native';
import Animated, { FadeInUp, FadeOutDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { create } from 'zustand';

import { useTheme } from '@/design/theme';
import { Icon } from './Icon';
import { Text } from './Text';

type Tone = 'info' | 'success' | 'warning' | 'danger';
interface ToastItem { id: number; message: string; tone: Tone }
interface ToastState { items: ToastItem[]; show: (message: string, tone?: Tone) => void; dismiss: (id: number) => void }

let seq = 0;
export const useToasts = create<ToastState>()((set, get) => ({
  items: [],
  show: (message, tone = 'info') => {
    const id = ++seq;
    set({ items: [...get().items.slice(-2), { id, message, tone }] });
    AccessibilityInfo.announceForAccessibility?.(message);
    setTimeout(() => get().dismiss(id), 4000);
  },
  dismiss: (id) => set({ items: get().items.filter((i) => i.id !== id) }),
}));

export const toast = (message: string, tone?: Tone) => useToasts.getState().show(message, tone);

export function ToastHost() {
  const items = useToasts((s) => s.items);
  const dismiss = useToasts((s) => s.dismiss);
  const { colors, radius, reducedMotion, elevation } = useTheme();
  const insets = useSafeAreaInsets();
  const icon = { info: 'info', success: 'check', warning: 'alert', danger: 'alert' } as const;
  return (
    <View pointerEvents="box-none" style={{ position: 'absolute', left: 0, right: 0, bottom: insets.bottom + 84, alignItems: 'center', gap: 8, paddingHorizontal: 16 }}>
      {items.map((it) => (
        <Animated.View key={it.id} entering={reducedMotion ? undefined : FadeInUp.duration(180)} exiting={reducedMotion ? undefined : FadeOutDown.duration(160)} style={{ maxWidth: 520, width: '100%' }}>
          <Pressable
            onPress={() => dismiss(it.id)}
            accessibilityRole="alert"
            accessibilityLabel={it.message}
            style={[{ flexDirection: 'row', gap: 10, alignItems: 'center', backgroundColor: colors.text, borderRadius: radius.md, paddingVertical: 12, paddingHorizontal: 16 }, elevation.mid]}>
            <Icon name={icon[it.tone]} size={18} color={it.tone === 'danger' ? colors.dangerSoft : colors.textInverse} />
            <Text variant="callout" color="textInverse" style={{ flex: 1 }}>{it.message}</Text>
          </Pressable>
        </Animated.View>
      ))}
    </View>
  );
}
