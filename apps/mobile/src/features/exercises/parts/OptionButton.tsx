import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Icon, Text } from '@/components/ui';
import { focusRing, type InteractionState } from '@/components/ui/focus';
import { useTheme } from '@/design/theme';

export type OptionState = 'idle' | 'selected' | 'correct' | 'wrong' | 'missed' | 'dimmed';

interface Props {
  label: string;
  state: OptionState;
  onPress?: () => void;
  role?: 'radio' | 'checkbox' | 'button';
  lang?: string;
  index?: number;
  target?: boolean;
  children?: ReactNode;
  disabled?: boolean;
  testID?: string;
  accessibilityLabel?: string;
}

export function OptionButton({ label, state, onPress, role = 'radio', lang, index, target, children, disabled, testID, accessibilityLabel }: Props) {
  const { colors, radius } = useTheme();
  const { t } = useTranslation();
  const map: Record<OptionState, { bg: string; border: string; fg: string; icon?: 'check' | 'close' }> = {
    idle: { bg: colors.surface, border: colors.border, fg: colors.text },
    selected: { bg: colors.primarySoft, border: colors.primary, fg: colors.text },
    correct: { bg: colors.successSoft, border: colors.success, fg: colors.text, icon: 'check' },
    wrong: { bg: colors.dangerSoft, border: colors.danger, fg: colors.text, icon: 'close' },
    missed: { bg: colors.surface, border: colors.success, fg: colors.text, icon: 'check' },
    dimmed: { bg: colors.surface, border: colors.border, fg: colors.textSubtle },
  };
  const s = map[state];
  const stateLabel = state === 'correct' ? t('exercise.state.correct') : state === 'wrong' ? t('exercise.state.wrong') : state === 'missed' ? t('exercise.state.missed') : '';
  const checked = state === 'selected' || state === 'correct' || state === 'wrong';
  return (
    <Pressable
      testID={testID}
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      accessibilityRole={role}
      accessibilityLabel={[accessibilityLabel ?? label, stateLabel].filter(Boolean).join(', ')}
      accessibilityState={role === 'button' ? { disabled: !!disabled, selected: checked } : { checked, disabled: !!disabled }}
      style={(st) => [
        { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56, paddingHorizontal: 16, paddingVertical: 12, borderRadius: radius.md, borderWidth: 2, backgroundColor: s.bg, borderColor: s.border },
        (st as InteractionState).hovered && state === 'idle' && !disabled ? { borderColor: colors.borderStrong } : null,
        (st as InteractionState).pressed ? { transform: [{ scale: 0.99 }] } : null,
        focusRing(st as InteractionState, colors, radius.md),
      ]}>
      {index !== undefined ? (
        <View style={{ width: 28, height: 28, borderRadius: radius.sm, borderWidth: 1.5, borderColor: s.border === colors.border ? colors.borderStrong : s.border, alignItems: 'center', justifyContent: 'center' }}>
          <Text variant="caption" color="textMuted" style={{ fontWeight: '700' }}>{index + 1}</Text>
        </View>
      ) : null}
      {children ?? (
        <Text variant={target ? 'target' : 'body'} lang={lang} color={s.fg} style={[{ flex: 1 }, target ? { fontSize: 19, lineHeight: 26 } : null]}>
          {label}
        </Text>
      )}
      {s.icon ? <Icon name={s.icon} size={20} color={s.border} /> : null}
    </Pressable>
  );
}
