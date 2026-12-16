import { Pressable, View } from 'react-native';

import { Icon, Text } from '@/components/ui';
import { focusRing, type InteractionState } from '@/components/ui/focus';
import { useTheme } from '@/design/theme';
import { minTouch } from '@/design/tokens';

export function Checklist({ items, checked, onToggle, disabled, label }: { items: string[]; checked: number[]; onToggle: (i: number) => void; disabled?: boolean; label: string }) {
  const { colors, radius } = useTheme();
  return (
    <View accessibilityLabel={label} style={{ gap: 4 }}>
      {items.map((it, i) => {
        const on = checked.includes(i);
        return (
          <Pressable
            key={i}
            onPress={disabled ? undefined : () => onToggle(i)}
            accessibilityRole="checkbox"
            accessibilityLabel={it}
            accessibilityState={{ checked: on, disabled: !!disabled }}
            style={(s) => [{ flexDirection: 'row', gap: 12, alignItems: 'center', minHeight: minTouch, paddingVertical: 6 }, focusRing(s as InteractionState, colors, radius.sm)]}>
            <View style={{ width: 24, height: 24, borderRadius: 6, borderWidth: 2, borderColor: on ? colors.primary : colors.borderStrong, backgroundColor: on ? colors.primary : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
              {on ? <Icon name="check" size={16} color={colors.onPrimary} strokeWidth={2.6} /> : null}
            </View>
            <Text style={{ flex: 1 }}>{it}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
