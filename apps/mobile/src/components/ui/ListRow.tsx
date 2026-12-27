import type { ReactNode } from 'react';
import { Pressable, Switch, View } from 'react-native';

import { useTheme } from '@/design/theme';
import { minTouch } from '@/design/tokens';
import { usePaperEdge } from '@/components/brand/Paper';
import { focusRing, type InteractionState } from './focus';
import { Icon, type IconName } from './Icon';
import { Text } from './Text';

interface RowProps {
  title: string;
  subtitle?: string;
  icon?: IconName;
  iconColor?: string;
  value?: string;
  right?: ReactNode;
  onPress?: () => void;
  chevron?: boolean;
  danger?: boolean;
  disabled?: boolean;
  accessibilityHint?: string;
  testID?: string;
}

export function ListRow({ title, subtitle, icon, iconColor, value, right, onPress, chevron = !!onPress, danger, disabled, accessibilityHint, testID }: RowProps) {
  const { colors, radius } = useTheme();
  const fg = danger ? colors.danger : colors.text;
  const inner = (
    <>
      {icon ? (
        <View style={{ width: 38, height: 38, borderRadius: 12, backgroundColor: danger ? colors.dangerSoft : colors.primarySoft, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name={icon} size={20} color={iconColor ?? (danger ? colors.danger : colors.primary)} />
        </View>
      ) : null}
      <View style={{ flex: 1, gap: 2 }}>
        <Text variant="bodyStrong" color={fg}>{title}</Text>
        {subtitle ? <Text variant="caption" color="textMuted">{subtitle}</Text> : null}
      </View>
      {value ? <Text variant="callout" color="textMuted" style={{ maxWidth: '45%' }} numberOfLines={1}>{value}</Text> : null}
      {right}
      {chevron ? <Icon name="chevronRight" size={18} color={colors.textSubtle} /> : null}
    </>
  );
  const style = { flexDirection: 'row' as const, alignItems: 'center' as const, gap: 12, minHeight: minTouch + 8, paddingVertical: 10, paddingHorizontal: 14 };
  if (!onPress) return <View style={style} testID={testID}>{inner}</View>;
  return (
    <Pressable
      testID={testID}
      onPress={disabled ? undefined : onPress}
      accessibilityRole="button"
      accessibilityLabel={[title, subtitle, value].filter(Boolean).join(', ')}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: !!disabled }}
      style={(s) => [style, (s as InteractionState).pressed || (s as InteractionState).hovered ? { backgroundColor: colors.surfaceAlt } : null, disabled ? { opacity: 0.5 } : null, focusRing(s as InteractionState, colors, radius.md)]}>
      {inner}
    </Pressable>
  );
}

interface SwitchRowProps {
  title: string;
  subtitle?: string;
  value: boolean;
  onValueChange: (v: boolean) => void;
  icon?: IconName;
  disabled?: boolean;
  testID?: string;
}

export function SwitchRow({ title, subtitle, value, onValueChange, icon, disabled, testID }: SwitchRowProps) {
  const { colors } = useTheme();
  return (
    <Pressable
      testID={testID}
      onPress={disabled ? undefined : () => onValueChange(!value)}
      accessibilityRole="switch"
      accessibilityLabel={title}
      accessibilityHint={subtitle}
      accessibilityState={{ checked: value, disabled: !!disabled }}
      style={(s) => [{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: minTouch + 8, paddingVertical: 10, paddingHorizontal: 14 }, focusRing(s as InteractionState, colors)]}>
      {icon ? <Icon name={icon} size={20} color={colors.primary} /> : null}
      <View style={{ flex: 1, gap: 2 }}>
        <Text variant="bodyStrong">{title}</Text>
        {subtitle ? <Text variant="caption" color="textMuted">{subtitle}</Text> : null}
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
        trackColor={{ true: colors.primary, false: colors.surfaceSunken }}
        thumbColor={colors.surface}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        {...({ tabIndex: -1 } as object)}
      />
    </Pressable>
  );
}

/** Grouped list container with dividers. */
export function ListGroup({ children }: { children: ReactNode }) {
  const { colors, radius } = useTheme();
  const edge = usePaperEdge();
  const items = (Array.isArray(children) ? children : [children]).flat().filter(Boolean);
  return (
    <View style={{ backgroundColor: colors.surface, borderRadius: radius.card, borderWidth: 1, borderColor: colors.border, borderBottomWidth: 4, borderBottomColor: edge, overflow: 'hidden' }}>
      {items.map((c, i) => (
        <View key={i} style={i > 0 ? { borderTopWidth: 1, borderTopColor: colors.border, borderStyle: 'dashed' } : null}>{c}</View>
      ))}
    </View>
  );
}
