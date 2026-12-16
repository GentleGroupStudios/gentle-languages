import { forwardRef, useState } from 'react';
import { StyleSheet, TextInput, View, type TextInputInstance, type TextInputProps } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useTheme } from '@/design/theme';
import { fonts } from '@/design/tokens';
import { IconButton } from './IconButton';
import { Icon, type IconName } from './Icon';
import { Text } from './Text';

export interface TextFieldProps extends Omit<TextInputProps, 'style'> {
  label: string;
  error?: string | null;
  hint?: string;
  icon?: IconName;
  secureToggle?: boolean;
  /** render the label visually hidden (still read by screen readers) */
  hideLabel?: boolean;
  multilineHeight?: number;
  large?: boolean;
}

export const TextField = forwardRef<TextInputInstance, TextFieldProps>(function TextField(
  { label, error, hint, icon, secureToggle, hideLabel, multilineHeight, large, secureTextEntry, onFocus, onBlur, ...rest },
  ref,
) {
  const { colors, radius, type, fontScale } = useTheme();
  const { t } = useTranslation();
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(true);
  const borderColor = error ? colors.danger : focused ? colors.primary : colors.borderStrong;
  return (
    <View style={styles.wrap}>
      {!hideLabel ? (
        <Text variant="caption" color="textMuted" style={styles.label} nativeID={rest.nativeID ? `${rest.nativeID}-label` : undefined}>
          {label}
        </Text>
      ) : null}
      <View style={[styles.field, { borderColor, borderRadius: radius.md, backgroundColor: colors.surface, minHeight: (large ? 56 : 48) * Math.max(1, fontScale * 0.9) }, focused ? { borderWidth: 2 } : null]}>
        {icon ? <Icon name={icon} size={20} color={colors.textSubtle} /> : null}
        <TextInput
          ref={ref}
          accessibilityLabel={label}
          accessibilityHint={error ?? hint}
          placeholderTextColor={colors.textSubtle}
          selectionColor={colors.primary}
          secureTextEntry={secureToggle ? hidden : secureTextEntry}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          maxFontSizeMultiplier={2}
          {...rest}
          style={[
            type(large ? 'target' : 'body'),
            styles.input,
            { color: colors.text, fontFamily: large ? fonts.serif : fonts.sans },
            rest.multiline ? { minHeight: multilineHeight ?? 120, textAlignVertical: 'top', paddingTop: 12 } : null,
          ]}
        />
        {secureToggle ? (
          <IconButton icon={hidden ? 'eye' : 'eyeOff'} label={hidden ? t('a11y.showPassword') : t('a11y.hidePassword')} onPress={() => setHidden((h) => !h)} size={20} />
        ) : null}
      </View>
      {error ? (
        <View style={styles.msg} accessibilityLiveRegion="polite">
          <Icon name="alert" size={14} color={colors.danger} />
          <Text variant="caption" color="danger" style={{ flex: 1 }}>{error}</Text>
        </View>
      ) : hint ? (
        <Text variant="caption" color="textSubtle" style={styles.msgText}>{hint}</Text>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: { gap: 6 },
  label: { fontWeight: '600' },
  field: { flexDirection: 'row', alignItems: 'center', borderWidth: 1.5, paddingLeft: 12, gap: 8 },
  input: { flex: 1, paddingVertical: 10, paddingRight: 12, outlineStyle: 'none' } as object,
  msg: { flexDirection: 'row', gap: 6, alignItems: 'center' },
  msgText: {},
});
