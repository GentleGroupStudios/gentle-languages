import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Icon, Text } from '@/components/ui';
import { usePaperEdge } from '@/components/brand/Paper';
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
  const edge = usePaperEdge();
  const { t } = useTranslation();
  const map: Record<OptionState, { bg: string; border: string; fg: string; icon?: 'check' | 'close' }> = {
    idle: { bg: colors.surface, border: colors.border, fg: colors.text },
    selected: { bg: colors.primarySoft, border: colors.primary, fg: colors.text },
    correct: { bg: colors.successSoft, border: colors.success, fg: colors.text, icon: 'check' },
    // a wrong pick turns warm rust, never alarm red
    wrong: { bg: colors.accentSoft, border: colors.accent, fg: colors.text, icon: 'close' },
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
        { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 58, paddingHorizontal: 16, paddingVertical: 12, borderRadius: radius.lg, borderWidth: 2, backgroundColor: s.bg, borderColor: s.border, borderBottomWidth: (st as InteractionState).pressed ? 2 : 5, borderBottomColor: state === 'idle' || state === 'dimmed' ? edge : s.border, marginTop: (st as InteractionState).pressed ? 3 : 0 },
        (st as InteractionState).hovered && state === 'idle' && !disabled ? { borderColor: colors.borderStrong } : null,
        
        focusRing(st as InteractionState, colors, radius.md),
      ]}>
      {index !== undefined ? (
        <View style={{ width: 28, height: 28, borderRadius: 8, borderWidth: 1.5, borderColor: s.border === colors.border ? colors.borderStrong : s.border, alignItems: 'center', justifyContent: 'center' }}>
          <Text variant="code" color="textMuted">{index + 1}</Text>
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
