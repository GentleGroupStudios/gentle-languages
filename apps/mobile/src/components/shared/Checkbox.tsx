import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { Icon } from '@/components/ui';
import { focusRing, type InteractionState } from '@/components/ui/focus';
import { useTheme } from '@/design/theme';
import { minTouch } from '@/design/tokens';

export function Checkbox({ checked, onChange, label, children, testID }: { checked: boolean; onChange: (v: boolean) => void; label: string; children?: ReactNode; testID?: string }) {
  const { colors, radius } = useTheme();
  return (
    <Pressable
      testID={testID}
      onPress={() => onChange(!checked)}
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      accessibilityState={{ checked }}
      style={(s) => [{ flexDirection: 'row', gap: 12, alignItems: 'center', minHeight: minTouch }, focusRing(s as InteractionState, colors, radius.sm)]}>
      <View style={{ width: 24, height: 24, borderRadius: 6, borderWidth: 2, borderColor: checked ? colors.primary : colors.borderStrong, backgroundColor: checked ? colors.primary : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
        {checked ? <Icon name="check" size={16} color={colors.onPrimary} strokeWidth={2.6} /> : null}
      </View>
      <View style={{ flex: 1 }}>{children}</View>
    </Pressable>
  );
}
