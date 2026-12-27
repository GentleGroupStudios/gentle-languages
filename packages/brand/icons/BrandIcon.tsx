import { memo } from 'react';
import Svg, { G, Path } from 'react-native-svg';

import { iconData, type BrandIconName } from './iconData';

export interface BrandIconProps {
  name: BrandIconName;
  /** px, default 24 */
  size?: number;
  /** line colour. Default cocoa ink #3A211D; pass theme.colors.text / primary */
  color?: string;
  /** accent fill colour, or null for a single-colour line icon (default). Use for active tabs and highlights. */
  accent?: string | null;
  /** default 2 at 24 px. Keep 1.8–2.2; the set is drawn for ~2 */
  strokeWidth?: number;
  /** set only when the icon carries meaning without visible text; otherwise it is hidden from screen readers */
  accessibilityLabel?: string;
}

function BrandIconBase({ name, size = 24, color = '#3A211D', accent = null, strokeWidth = 2, accessibilityLabel }: BrandIconProps) {
  const def = iconData[name];
  const a11y = accessibilityLabel
    ? { accessible: true, accessibilityRole: 'image' as const, accessibilityLabel }
    : { accessible: false, accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants' as const };
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...a11y}>
      {accent && def.a ? (
        <G transform="translate(0.7 0.7)">
          {def.a.map((d, i) => (
            <Path key={`a${i}`} d={d} fill={accent} />
          ))}
        </G>
      ) : null}
      {def.s.map((d, i) => (
        <Path key={`s${i}`} d={d} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      ))}
      {def.f?.map((d, i) => <Path key={`f${i}`} d={d} fill={color} />)}
    </Svg>
  );
}

export const BrandIcon = memo(BrandIconBase);
