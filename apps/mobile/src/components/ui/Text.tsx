import { forwardRef } from 'react';
import { Text as RNText, type HostInstance, type TextProps as RNTextProps, type TextStyle } from 'react-native';

import type { Palette, TypeVariant } from '@/design/tokens';
import { useTheme } from '@/design/theme';

export interface TextProps extends RNTextProps {
  variant?: TypeVariant;
  color?: keyof Omit<Palette, 'chart'> | (string & {});
  align?: TextStyle['textAlign'];
  weight?: TextStyle['fontWeight'];
  /** BCP-47 language of the text (target-language content) — improves screen-reader pronunciation on web */
  lang?: string;
}

export const Text = forwardRef<HostInstance, TextProps>(function Text({ variant = 'body', color, align, weight, style, lang, ...rest }, ref) {
  const theme = useTheme();
  const c = color ? ((theme.colors as unknown as Record<string, string>)[color] ?? color) : undefined;
  const langProps = lang ? ({ lang } as object) : {};
  return (
    <RNText
      ref={ref}
      maxFontSizeMultiplier={2}
      {...langProps}
      {...rest}
      style={[theme.type(variant), c ? { color: c } : null, align ? { textAlign: align } : null, weight ? { fontWeight: weight } : null, style]}
    />
  );
});
