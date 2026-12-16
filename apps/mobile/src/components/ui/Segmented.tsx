import { Pressable, View } from 'react-native';

import { useTheme } from '@/design/theme';
import { minTouch } from '@/design/tokens';
import { focusRing, type InteractionState } from './focus';
import { Text } from './Text';

interface SegmentedProps<T extends string | number> {
  options: { value: T; label: string; accessibilityLabel?: string }[];
  value: T;
  onChange: (v: T) => void;
  label: string;
}

/** Single-choice segmented control, exposed as a radio group. */
export function Segmented<T extends string | number>({ options, value, onChange, label }: SegmentedProps<T>) {
  const { colors, radius } = useTheme();
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={label} style={{ flexDirection: 'row', flexWrap: 'wrap', backgroundColor: colors.surfaceAlt, borderRadius: radius.md, padding: 4, gap: 4 }}>
      {options.map((o) => {
        const sel = o.value === value;
        return (
          <Pressable
            key={String(o.value)}
            onPress={() => onChange(o.value)}
            accessibilityRole="radio"
            accessibilityLabel={o.accessibilityLabel ?? o.label}
            accessibilityState={{ checked: sel }}
            style={(s) => [{ flexGrow: 1, minHeight: minTouch - 4, paddingHorizontal: 12, borderRadius: radius.sm, alignItems: 'center', justifyContent: 'center', backgroundColor: sel ? colors.surface : 'transparent', borderWidth: sel ? 1 : 0, borderColor: colors.border }, focusRing(s as InteractionState, colors, radius.sm)]}>
            <Text variant="caption" color={sel ? 'text' : 'textMuted'} style={{ fontWeight: sel ? '700' : '500' }}>{o.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
