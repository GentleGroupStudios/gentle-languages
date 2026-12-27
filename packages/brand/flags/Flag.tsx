import { memo, useId } from 'react';
import Svg, { Circle, ClipPath, Defs, G, Mask, Path, Polygon, Rect } from 'react-native-svg';

import { flagArt, flagLanguageNames, perforations, STAMP, type FlagCode, type FlagShape } from './flagData';

export interface FlagProps {
  code: FlagCode;
  /** width in px (the stamp is 4:3, height = size × 0.755). Readable from 24 px. Default 32. */
  size?: number;
  /**
   * Screen-reader label. Defaults to the language name (endonym). Pass null when the language name is already
   * visible/announced next to the flag, so it is not read twice.
   */
  accessibilityLabel?: string | null;
}

function shape(s: FlagShape, i: number, clipIds: Record<string, string>) {
  switch (s.type) {
    case 'rect': return <Rect key={i} x={s.x} y={s.y} width={s.w} height={s.h} fill={s.fill} />;
    case 'circle': return <Circle key={i} cx={s.cx} cy={s.cy} r={s.r} fill={s.fill} />;
    case 'polygon': return <Polygon key={i} points={s.points} fill={s.fill} />;
    case 'path':
      return (
        <Path key={i} d={s.d} fill={s.fill ?? 'none'} stroke={s.stroke} strokeWidth={s.strokeWidth}
          clipPath={s.clip ? `url(#${clipIds[s.clip]})` : undefined} />
      );
  }
}

/** A language flag on a small perforated postage stamp (cream paper, cocoa outline). */
function FlagBase({ code, size = 32, accessibilityLabel }: FlagProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const art = flagArt[code];
  const mask = `flag-perf-${uid}`;
  const win = `flag-win-${uid}`;
  const clipIds = Object.fromEntries(Object.keys(art.clips ?? {}).map((k) => [k, `flag-${k}-${uid}`]));
  const label = accessibilityLabel === undefined ? flagLanguageNames[code] : accessibilityLabel;
  const a11y = label
    ? { accessible: true, accessibilityRole: 'image' as const, accessibilityLabel: label }
    : { accessible: false, accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants' as const };
  const w = STAMP.window;
  return (
    <Svg width={size} height={Math.round(size * STAMP.ratio * 10) / 10} viewBox={STAMP.viewBox} {...a11y}>
      <Defs>
        <Mask id={mask} maskUnits="userSpaceOnUse" x={-1} y={-1} width={51} height={39}>
          <Rect x={0} y={0} width={STAMP.width} height={STAMP.height} fill="#FFFFFF" />
          {perforations.map(([cx, cy], i) => <Circle key={i} cx={cx} cy={cy} r={STAMP.perforationRadius} fill="#000000" />)}
        </Mask>
        <ClipPath id={win}><Rect x={w.x} y={w.y} width={w.w} height={w.h} rx={w.r} /></ClipPath>
        {Object.entries(art.clips ?? {}).map(([k, d]) => <ClipPath key={k} id={clipIds[k]}><Path d={d} /></ClipPath>)}
      </Defs>
      {/* soft paper shadow, then the perforated stamp */}
      <G transform="translate(0.7 1)"><Rect x={0} y={0} width={STAMP.width} height={STAMP.height} fill={STAMP.shadow} mask={`url(#${mask})`} /></G>
      <Rect x={0} y={0} width={STAMP.width} height={STAMP.height} fill={STAMP.paper} mask={`url(#${mask})`} />
      <G clipPath={`url(#${win})`}>
        <G transform={STAMP.artTransform}>
          <G transform={art.transform}>{art.shapes.map((s, i) => shape(s, i, clipIds))}</G>
        </G>
      </G>
      <Rect x={w.x} y={w.y} width={w.w} height={w.h} rx={w.r} fill="none" stroke={STAMP.outline} strokeWidth={STAMP.outlineWidth} />
    </Svg>
  );
}

export const Flag = memo(FlagBase);
