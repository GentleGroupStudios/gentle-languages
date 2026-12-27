import { forwardRef, type ReactNode } from 'react';
import { Platform, StyleSheet, Text as RNText, type HostInstance, type TextProps as RNTextProps, type TextStyle } from 'react-native';

import { figtreeFor, fonts, type Palette, type TypeVariant } from '@/design/tokens';
import { useTheme } from '@/design/theme';

export interface TextProps extends RNTextProps {
  variant?: TypeVariant;
  color?: keyof Omit<Palette, 'chart'> | (string & {});
  align?: TextStyle['textAlign'];
  /** maps to the matching Figtree face; ignored on Young Serif (one weight) */
  weight?: TextStyle['fontWeight'];
  /** BCP-47 language of the text (target-language content) — improves screen-reader pronunciation on web */
  lang?: string;
}

/**
 * Large headings break only between words. On the web, react-native-web sets overflow-wrap: break-word, which splits a
 * word that does not fit a narrow column ("Appren|dre"); for headings an overlong word is hyphenated by the browser
 * instead (hyphens: auto, using the page or element language).
 */
const HEADING_WRAP = Platform.OS === 'web' ? ({ overflowWrap: 'normal', wordBreak: 'normal', hyphens: 'auto' } as unknown as TextStyle) : null;
const HEADINGS: ReadonlySet<TypeVariant> = new Set<TypeVariant>(['display', 'title', 'heading']);
const FIGTREE = new Set<string>([fonts.body, fonts.bodyMedium, fonts.bodySemi, fonts.bodyBold]);

/**
 * Custom font faces carry their weight in the family name. A `fontWeight` (from the `weight` prop or a style) is turned
 * into the matching Figtree family and removed, so Android never fakes bold or falls back to the system font.
 */
function resolveWeight(style: TextStyle): TextStyle {
  if (style.fontWeight === undefined) return style;
  const { fontWeight, ...rest } = style;
  const family = rest.fontFamily;
  if (family && FIGTREE.has(family)) return { ...rest, fontFamily: figtreeFor(fontWeight) };
  if (family === fonts.display || family === fonts.hand) return rest;
  return style;
}

/** Plain text content of children (strings and numbers only), for the digit check below. */
function plainText(children: ReactNode): string {
  if (typeof children === 'string' || typeof children === 'number') return String(children);
  if (Array.isArray(children)) return children.map(plainText).join('');
  return '';
}
const DIGIT = /[0-9]/;

export const Text = forwardRef<HostInstance, TextProps>(function Text({ variant = 'body', color, align, weight, style, lang, children, ...rest }, ref) {
  const theme = useTheme();
  const c = color ? ((theme.colors as unknown as Record<string, string>)[color] ?? color) : undefined;
  const langProps = lang ? ({ lang } as object) : {};
  const flat = StyleSheet.flatten([
    theme.type(variant),
    HEADINGS.has(variant) ? HEADING_WRAP : null,
    c ? { color: c } : null,
    align ? { textAlign: align } : null,
    weight ? { fontWeight: weight } : null,
    style,
  ]) as TextStyle;
  // Young Serif's "1" reads like a small capital I ("A1" looks like "AI"): text with digits is set in Figtree instead
  const resolved = resolveWeight(flat);
  const safe = resolved.fontFamily === fonts.display && DIGIT.test(plainText(children)) ? { ...resolved, fontFamily: fonts.bodyBold, letterSpacing: -0.2 } : resolved;
  return (
    <RNText ref={ref} maxFontSizeMultiplier={2} {...langProps} {...rest} style={safe}>
      {children}
    </RNText>
  );
});
