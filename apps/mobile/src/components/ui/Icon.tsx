import { memo } from 'react';
import { Platform } from 'react-native';
import Svg, { G, Path } from 'react-native-svg';

import { iconData, legacyIconMap, type BrandIconName } from '@gentlingo/brand/icons';
import { useTheme } from '@/design/theme';

/**
 * Gentlingo's hand-drawn icon set (packages/brand/icons): 24 px grid, ~2 px cocoa line, round caps, with an optional
 * off-register accent fill for active/highlighted states. Older names (flame, alert, book …) are mapped through
 * `legacyIconMap` (flame → lantern, lock → lockOpen, sparkles → star): there is no closed padlock and no flame.
 * Icons are decorative by default (hidden from screen readers); the surrounding control carries the label.
 */
export type IconName = keyof typeof legacyIconMap | BrandIconName | 'google' | 'apple';

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
  /** active state: draws the letterpress accent fill (mustard by default) */
  filled?: boolean;
  /** explicit accent fill colour (overrides `filled`) */
  accent?: string | null;
  /** set when the icon itself conveys meaning without adjacent text */
  accessibilityLabel?: string;
}

// react-native-svg forwards props to the DOM on web, where only aria-hidden is valid
const hiddenA11y = Platform.OS === 'web' ? ({ 'aria-hidden': true } as object) : { accessible: false, accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants' as const };

export function brandIconName(name: IconName): BrandIconName {
  return (legacyIconMap as Record<string, BrandIconName>)[name] ?? (name as BrandIconName);
}

function IconBase({ name, size = 22, color, strokeWidth, filled = false, accent, accessibilityLabel }: IconProps) {
  const theme = useTheme();
  const c = color ?? theme.colors.text;
  const a11y = accessibilityLabel
    ? Platform.OS === 'web' ? ({ role: 'img', 'aria-label': accessibilityLabel } as object) : { accessible: true, accessibilityRole: 'image' as const, accessibilityLabel }
    : hiddenA11y;
  // third-party sign-in marks stay exactly as their owners publish them
  if (name === 'google') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" {...a11y}>
        <Path d="M21.6 12.2c0-.7-.1-1.3-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z" fill="#4285F4" />
        <Path d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22z" fill="#34A853" />
        <Path d="M6.4 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3.1A10 10 0 0 0 2 12c0 1.6.4 3.2 1.1 4.6z" fill="#FBBC05" />
        <Path d="M12 5.9c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.4L6.4 10c.8-2.4 3-4.1 5.6-4.1z" fill="#EA4335" />
      </Svg>
    );
  }
  if (name === 'apple') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" {...a11y}>
        <Path d="M15.5 3.5c.1 1.3-.4 2.5-1.2 3.3-.8.9-2 1.4-3 1.3-.1-1.2.4-2.4 1.2-3.2.8-.8 2-1.4 3-1.4z" fill={c} />
        <Path d="M18.8 16.3c-.5 1.1-.8 1.6-1.4 2.6-.9 1.4-2.2 3.1-3.8 3.1-1.4 0-1.8-.9-3.7-.9s-2.3.9-3.7.9c-1.6 0-2.8-1.6-3.7-3C1.4 15.3 1 10.9 2.6 8.6c1.1-1.6 2.9-2.6 4.6-2.6 1.7 0 2.8.9 4.2.9 1.4 0 2.2-.9 4.2-.9 1.5 0 3.1.8 4.2 2.2-3.7 2-3.1 7.3 1 8.1z" fill={c} />
      </Svg>
    );
  }
  const fill = accent !== undefined ? accent : filled ? theme.colors.highlight : null;
  // the set is drawn for ~2 px at 24 px; keep the optical weight steady at small sizes
  const sw = strokeWidth ?? (size <= 18 ? 2.2 : 2);
  // same drawing as BrandIcon from the brand package (accent nudged +0.7/+0.7 for the off-register letterpress look),
  // rendered here so the accessibility props suit each platform
  const def = iconData[brandIconName(name)] ?? iconData.dot;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...a11y}>
      {fill && def.a ? (
        <G transform="translate(0.7 0.7)">
          {def.a.map((d, i) => <Path key={`a${i}`} d={d} fill={fill} />)}
        </G>
      ) : null}
      {def.s.map((d, i) => <Path key={`s${i}`} d={d} stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" fill="none" />)}
      {def.f?.map((d, i) => <Path key={`f${i}`} d={d} fill={c} />)}
    </Svg>
  );
}

export const Icon = memo(IconBase);
