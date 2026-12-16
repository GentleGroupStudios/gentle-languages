import { Pressable, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '@/design/theme';
import { minTouch } from '@/design/tokens';
import { focusRing, type InteractionState } from './focus';
import { Icon, type IconName } from './Icon';

export interface IconButtonProps {
  icon: IconName;
  /** required: icon-only controls must be labelled for screen readers */
  label: string;
  onPress?: () => void;
  color?: string;
  size?: number;
  variant?: 'plain' | 'filled' | 'soft' | 'outline';
  disabled?: boolean;
  selected?: boolean;
  filled?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  hint?: string;
}

export function IconButton({ icon, label, onPress, color, size = 22, variant = 'plain', disabled, selected, filled, style, testID, hint }: IconButtonProps) {
  const { colors, radius } = useTheme();
  const bg = variant === 'filled' ? colors.primary : variant === 'soft' ? colors.primarySoft : 'transparent';
  const fg = color ?? (variant === 'filled' ? colors.onPrimary : variant === 'soft' ? colors.primary : colors.text);
  return (
    <Pressable
      testID={testID}
      onPress={disabled ? undefined : onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={hint}
      accessibilityState={{ disabled: !!disabled, ...(selected !== undefined ? { selected } : {}) }}
      hitSlop={4}
      style={(s) => {
        const st = s as InteractionState;
        return [
          {
            minWidth: minTouch, minHeight: minTouch, alignItems: 'center', justifyContent: 'center', borderRadius: radius.pill, backgroundColor: bg,
            borderWidth: variant === 'outline' ? 1.5 : 0, borderColor: colors.border,
          },
          (st.pressed || st.hovered) && variant === 'plain' ? { backgroundColor: colors.surfaceAlt } : null,
          st.pressed && variant !== 'plain' ? { opacity: 0.8 } : null,
          disabled ? { opacity: 0.4 } : null,
          focusRing(st, colors, radius.pill),
          style,
        ];
      }}>
      <Icon name={icon} size={size} color={fg} filled={filled} />
    </Pressable>
  );
}
