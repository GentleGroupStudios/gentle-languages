import type { ReactNode } from 'react';
import { Image, Pressable, Text as RNText, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Circle, Defs, G, Path, Pattern, Rect, Text as SvgText } from 'react-native-svg';

import { brand } from '@gentlingo/brand/tokens';
import { focusRing, type InteractionState } from '@/components/ui/focus';
import { useTheme } from '@/design/theme';
import { fonts } from '@/design/tokens';

const GRAIN = require('@gentlingo/brand/textures/png/paper-grain.png');

/** The crisp printed edge under a postcard (brand shadow `paper`, drawn as a solid edge so it is crisp on Android too). */
export function usePaperEdge() {
  const { scheme, highContrast, colors } = useTheme();
  if (highContrast) return colors.borderStrong;
  return scheme === 'dark' ? '#110B09' : '#E7D3B8';
}

/** Fine paper grain behind a whole screen. Purely decorative, very low contrast, fixed (does not scroll). */
export function PaperBackground() {
  const { scheme, highContrast } = useTheme();
  if (highContrast) return null;
  return (
    <View pointerEvents="none" accessible={false} importantForAccessibility="no-hide-descendants" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, overflow: 'hidden' }}>
      <Image source={GRAIN} resizeMode="repeat" style={{ width: '100%', height: '100%', opacity: scheme === 'dark' ? 0.3 : 0.38 }} />
    </View>
  );
}

/** Airmail border: alternating rust/teal slanted bars, the edge of an envelope. */
export function AirmailStripe({ height = 6, style, radiusTop = 0 }: { height?: number; style?: StyleProp<ViewStyle>; radiusTop?: number }) {
  const { scheme } = useTheme();
  const red = scheme === 'dark' ? '#E07A68' : brand.stampRed;
  const teal = scheme === 'dark' ? '#86C8C9' : brand.teal;
  const w = height * 4;
  const pid = `airmail-${height}-${scheme}`;
  return (
    <View style={[{ height, overflow: 'hidden', borderTopLeftRadius: radiusTop, borderTopRightRadius: radiusTop }, style]} accessible={false} importantForAccessibility="no-hide-descendants">
      <Svg width="100%" height={height}>
        <Defs>
          <Pattern id={pid} patternUnits="userSpaceOnUse" width={w * 2} height={height}>
            <Path d={`M${height * 0.6} 0h${w * 0.55}l-${height} ${height}h-${w * 0.55}z`} fill={red} />
            <Path d={`M${w + height * 0.6} 0h${w * 0.55}l-${height} ${height}h-${w * 0.55}z`} fill={teal} />
          </Pattern>
        </Defs>
        <Rect width="100%" height={height} fill={`url(#${pid})`} />
      </Svg>
    </View>
  );
}

/** A row of punched holes, as between a ticket and its stub. */
export function Perforation({ style }: { style?: StyleProp<ViewStyle> }) {
  const { colors } = useTheme();
  return (
    <View style={[{ flexDirection: 'row', alignItems: 'center', gap: 0, marginVertical: 2 }, style]} accessible={false} importantForAccessibility="no-hide-descendants">
      <View style={{ flex: 1, height: 0, borderTopWidth: 2, borderStyle: 'dashed', borderColor: colors.border }} />
    </View>
  );
}

/** Wavy cancellation lines, as stamped across a postcard. Decorative. */
export function PostmarkWaves({ width = 96, color, opacity = 0.35, style }: { width?: number; color?: string; opacity?: number; style?: StyleProp<ViewStyle> }) {
  const { colors } = useTheme();
  const c = color ?? colors.primary;
  const lines = [6, 16, 26];
  const seg = 16;
  const path = (y: number) => {
    let d = `M0 ${y}`;
    for (let x = 0; x < width; x += seg) d += ` q${seg / 4} -4 ${seg / 2} 0 t${seg / 2} 0`;
    return d;
  };
  return (
    <View style={style} pointerEvents="none" accessible={false} importantForAccessibility="no-hide-descendants">
      <Svg width={width} height={32}>
        <G opacity={opacity}>
          {lines.map((y) => <Path key={y} d={path(y)} stroke={c} strokeWidth={2} fill="none" strokeLinecap="round" />)}
        </G>
      </Svg>
    </View>
  );
}

/**
 * Round postmark: a double ring with a short label (Figtree, so digits read correctly) and wavy lines.
 * Decorative unless given an accessibilityLabel.
 */
export function Postmark({ label, sub, size = 72, color, rotate = -12, accessibilityLabel, style }: { label: string; sub?: string; size?: number; color?: string; rotate?: number; accessibilityLabel?: string; style?: StyleProp<ViewStyle> }) {
  const { colors } = useTheme();
  const c = color ?? colors.accent;
  const r = size / 2;
  const a11y = accessibilityLabel ? { accessible: true, accessibilityRole: 'image' as const, accessibilityLabel } : { accessible: false, importantForAccessibility: 'no-hide-descendants' as const };
  return (
    <View style={[{ width: size, height: size, transform: [{ rotate: `${rotate}deg` }] }, style]} {...a11y}>
      <Svg width={size} height={size}>
        <Circle cx={r} cy={r} r={r - 2} stroke={c} strokeWidth={2} fill="none" opacity={0.85} />
        <Circle cx={r} cy={r} r={r - 7} stroke={c} strokeWidth={1.2} fill="none" opacity={0.7} />
        <SvgText x={r} y={r + (sub ? 1 : size * 0.09)} fontSize={size * (label.length > 4 ? 0.17 : 0.26)} fontFamily={fonts.bodyBold} fill={c} textAnchor="middle" letterSpacing={0.5}>
          {label}
        </SvgText>
        {sub ? (
          <SvgText x={r} y={r + size * 0.2} fontSize={size * 0.12} fontFamily={fonts.bodySemi} fill={c} textAnchor="middle" letterSpacing={1}>
            {sub}
          </SvgText>
        ) : null}
      </Svg>
    </View>
  );
}

interface PostcardProps {
  children: ReactNode;
  onPress?: () => void;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  /** airmail stripe along the top edge */
  airmail?: boolean;
  /** card colour */
  tone?: 'paper' | 'teal' | 'mustard' | 'rust' | 'sage' | 'sunken';
  padded?: boolean | number;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  selected?: boolean;
  disabled?: boolean;
  testID?: string;
  /** slight tilt in degrees, for decorative stacks */
  tilt?: number;
}

/**
 * The basic surface of the app: a postcard on a desk. Warm paper, hairline border and a crisp printed edge
 * (brand shadow `paper`). Pressing it sinks the card onto its edge.
 */
export function Postcard({ children, onPress, accessibilityLabel, accessibilityHint, airmail, tone = 'paper', padded = true, style, contentStyle, selected, disabled, testID, tilt }: PostcardProps) {
  const { colors, radius, scheme } = useTheme();
  const edge = usePaperEdge();
  const dark = scheme === 'dark';
  const tones = {
    paper: { bg: colors.surface, border: colors.border },
    sunken: { bg: colors.surfaceAlt, border: colors.border },
    teal: { bg: colors.primarySoft, border: dark ? '#2C4A4C' : '#C6DDD9' },
    mustard: { bg: colors.highlightSoft, border: dark ? '#56431F' : '#F1D79C' },
    rust: { bg: colors.accentSoft, border: dark ? '#5E3627' : '#F1C9B5' },
    sage: { bg: colors.successSoft, border: dark ? '#344A2C' : '#CADDB8' },
  }[tone];
  const pad = padded === true ? 16 : padded === false ? 0 : padded;
  const r = radius.card;
  const shell = (pressed: boolean): ViewStyle => ({
    backgroundColor: tones.bg,
    borderRadius: r,
    borderWidth: selected ? 2 : 1,
    borderColor: selected ? colors.primary : tones.border,
    borderBottomWidth: pressed ? (selected ? 2 : 1) : 4,
    borderBottomColor: selected ? colors.primary : edge,
    marginTop: pressed ? 3 : 0,
    overflow: 'hidden',
    ...(tilt ? { transform: [{ rotate: `${tilt}deg` }] } : null),
  });
  const inner = (
    <>
      {airmail ? <AirmailStripe height={6} /> : null}
      <View style={[{ padding: pad }, contentStyle]}>{children}</View>
    </>
  );
  if (!onPress) return <View testID={testID} style={[shell(false), style]}>{inner}</View>;
  return (
    <Pressable
      testID={testID}
      onPress={disabled ? undefined : onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: !!disabled, ...(selected !== undefined ? { selected } : {}) }}
      style={(s) => {
        const st = s as InteractionState;
        return [shell(st.pressed), st.hovered && !st.pressed ? { borderColor: colors.borderStrong, borderBottomColor: edge } : null, disabled ? { opacity: 0.55 } : null, focusRing(st, colors, r), style];
      }}>
      {inner}
    </Pressable>
  );
}

/** Handwritten note in Caveat, used sparingly (postcard notes, greetings). Never for essential information alone. */
export function HandNote({ children, color, size = 24, rotate = -2, style, align }: { children: ReactNode; color?: string; size?: number; rotate?: number; style?: StyleProp<ViewStyle>; align?: 'left' | 'center' | 'right' }) {
  const { colors, fontScale } = useTheme();
  return (
    <View style={[{ transform: [{ rotate: `${rotate}deg` }] }, style]}>
      <RNText maxFontSizeMultiplier={1.6} style={{ fontFamily: fonts.hand, fontSize: Math.round(size * fontScale), lineHeight: Math.round(size * 1.18 * fontScale), color: color ?? colors.accent, textAlign: align }}>
        {children}
      </RNText>
    </View>
  );
}

