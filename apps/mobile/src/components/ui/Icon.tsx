import { memo } from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { useTheme } from '@/design/theme';

/**
 * Line icon set (24×24 grid, 1.8 stroke, round caps) drawn for Gentle Languages.
 * Icons are decorative by default (hidden from screen readers) — the surrounding control carries the label.
 */
const P: Record<string, string[]> = {
  learn: ['M4 5.5C4 4.7 4.7 4 5.5 4H11v15H5.5A1.5 1.5 0 0 1 4 17.5z', 'M20 5.5c0-.8-.7-1.5-1.5-1.5H13v15h5.5c.8 0 1.5-.7 1.5-1.5z', 'M7 8h1.5M7 11h1.5M15.5 8H17M15.5 11H17'],
  practice: ['M12 3a9 9 0 1 0 9 9', 'M12 7a5 5 0 1 0 5 5', 'M12 12l7-7M16 5h3v3'],
  tutor: ['M5 5h14a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 16h-7l-4.5 3.5V16H5a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 5 5z', 'M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01'],
  explore: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z', 'M15.5 8.5l-2 5-5 2 2-5z'],
  profile: ['M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', 'M4.5 20c1.2-3.5 4-5 7.5-5s6.3 1.5 7.5 5'],
  check: ['M5 12.5l4.5 4.5L19 7.5'],
  close: ['M6 6l12 12M18 6L6 18'],
  chevronRight: ['M9.5 6l6 6-6 6'],
  chevronLeft: ['M14.5 6l-6 6 6 6'],
  chevronDown: ['M6 9.5l6 6 6-6'],
  chevronUp: ['M6 14.5l6-6 6 6'],
  arrowRight: ['M4.5 12h15M13.5 6l6 6-6 6'],
  plus: ['M12 5v14M5 12h14'],
  minus: ['M5 12h14'],
  search: ['M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z', 'M15.5 15.5L20 20'],
  filter: ['M4 6h16M7 12h10M10 18h4'],
  play: ['M7.5 5.2v13.6a.6.6 0 0 0 .9.5l10.6-6.8a.6.6 0 0 0 0-1L8.4 4.7a.6.6 0 0 0-.9.5z'],
  pause: ['M8 5v14M16 5v14'],
  replay: ['M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9', 'M4.5 4.5V9H9'],
  volume: ['M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z', 'M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11'],
  slow: ['M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z', 'M16 12h4'],
  mic: ['M12 3.5a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0v-5a3 3 0 0 0-3-3z', 'M6 11a6 6 0 0 0 12 0M12 17v3.5M9 20.5h6'],
  stop: ['M7 7h10v10H7z'],
  lock: ['M6.5 11h11v9h-11z', 'M8.5 11V8a3.5 3.5 0 0 1 7 0v3'],
  star: ['M12 4l2.4 5 5.4.6-4 3.7 1.1 5.4L12 16l-4.9 2.7 1.1-5.4-4-3.7 5.4-.6z'],
  flame: ['M12 21c3.6 0 6-2.4 6-5.8 0-3.6-2.6-5.6-3.8-8.7-.3-.7-1.2-.8-1.6-.2-.6 1-1 2.1-1.1 3.4-1-1-1.6-2-1.9-2.9-.2-.6-1-.8-1.4-.2C6.9 8.6 6 10.8 6 15.2 6 18.6 8.4 21 12 21z'],
  trophy: ['M8 4h8v5a4 4 0 0 1-8 0z', 'M8 6H5v1.5A3 3 0 0 0 8 10.5M16 6h3v1.5a3 3 0 0 1-3 3', 'M12 13v4M8.5 20h7M9.5 17h5v3h-5z'],
  settings: ['M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', 'M19 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.4-2.3.9a7 7 0 0 0-2.1-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2.1 1.2l-2.3-.9-2 3.4 2 1.5A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.5 2 3.4 2.3-.9c.6.5 1.3.9 2.1 1.2L10 21h4l.5-2.6a7 7 0 0 0 2.1-1.2l2.3.9 2-3.4-2-1.5c.1-.4.1-.8.1-1.2z'],
  bell: ['M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z', 'M10 20.5a2 2 0 0 0 4 0'],
  download: ['M12 4v11M7.5 10.5L12 15l4.5-4.5', 'M5 19.5h14'],
  downloaded: ['M5 12.5l4.5 4.5L19 7.5', 'M5 20h14'],
  trash: ['M5 7h14M10 4h4M7 7l.8 12.2a1 1 0 0 0 1 .8h6.4a1 1 0 0 0 1-.8L17 7', 'M10 11v5M14 11v5'],
  bookmark: ['M7 4h10v16l-5-3.5L7 20z'],
  heart: ['M12 19.5S4.5 15 4.5 9.5A3.8 3.8 0 0 1 12 7.6a3.8 3.8 0 0 1 7.5 1.9C19.5 15 12 19.5 12 19.5z'],
  globe: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z', 'M3.5 12h17M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3z'],
  info: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z', 'M12 11v5.5M12 7.8v.2'],
  alert: ['M12 4.5l8.5 15h-17z', 'M12 10v4M12 16.8v.2'],
  offline: ['M3.5 3.5l17 17', 'M8.5 16.5a5 5 0 0 1 7 0M5.2 13a9.5 9.5 0 0 1 4-2.4M12 9.5a9.5 9.5 0 0 1 6.8 3.5M2 9.5A14 14 0 0 1 7 6.6M11.5 5.5A14 14 0 0 1 22 9.5', 'M12 20h.01'],
  eye: ['M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z', 'M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z'],
  eyeOff: ['M3.5 3.5l17 17', 'M10 5.8c.6-.2 1.3-.3 2-.3 6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-2.6 3.4M6.5 7.3C4 9 2.5 12 2.5 12S6 18.5 12 18.5c1.5 0 2.9-.4 4-1'],
  edit: ['M15.5 4.5l4 4L9 19H5v-4z', 'M13.5 6.5l4 4'],
  send: ['M4 12l16-7.5-5 16-3.5-6.5z', 'M11.5 14L20 4.5'],
  refresh: ['M19.5 12a7.5 7.5 0 1 1-2.2-5.3L19.5 9', 'M19.5 4.5V9H15'],
  book: ['M5 4.5h11.5A2.5 2.5 0 0 1 19 7v12.5H7.5A2.5 2.5 0 0 1 5 17z', 'M5 17a2.5 2.5 0 0 1 2.5-2.5H19'],
  headphones: ['M4 15v-3a8 8 0 0 1 16 0v3', 'M4 14.5h3v5.5H5.5A1.5 1.5 0 0 1 4 18.5zM20 14.5h-3v5.5h1.5a1.5 1.5 0 0 0 1.5-1.5z'],
  pen: ['M4 20l1-4L16 5l3 3L8 19z', 'M14 7l3 3', 'M4 20h16'],
  sparkles: ['M12 4l1.6 4.4L18 10l-4.4 1.6L12 16l-1.6-4.4L6 10l4.4-1.6z', 'M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z'],
  chart: ['M4 20h16', 'M7 16v-5M12 16V7M17 16v-8'],
  calendar: ['M4.5 6h15v14h-15z', 'M4.5 10h15M8.5 3.5v4M15.5 3.5v4'],
  clock: ['M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z', 'M12 7.5V12l3 2'],
  shield: ['M12 3.5l7 2.5v5.5c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6z', 'M9 12l2 2 4-4'],
  help: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z', 'M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1.9-1.1 1.7v.3M12 16.8v.2'],
  logout: ['M14 4.5H6.5v15H14', 'M10.5 12H20M16.5 8.5L20 12l-3.5 3.5'],
  userPlus: ['M10 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', 'M3 20c1-3.3 3.6-5 7-5 1.4 0 2.6.3 3.7.8M18 14v6M15 17h6'],
  external: ['M13.5 4.5H19.5V10.5M19.5 4.5l-8 8', 'M17 14v5.5H4.5V7H10'],
  layers: ['M12 4l8.5 4.5L12 13 3.5 8.5z', 'M3.5 12.5L12 17l8.5-4.5M3.5 16.5L12 21l8.5-4.5'],
  list: ['M9 6.5h11M9 12h11M9 17.5h11', 'M4.5 6.5h.01M4.5 12h.01M4.5 17.5h.01'],
  sun: ['M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', 'M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4'],
  moon: ['M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z'],
  textSize: ['M3.5 18L8 6l4.5 12M5.2 14h5.6', 'M14 18l3-8 3 8M15 15.5h4'],
  share: ['M12 15V4M8 7.5L12 4l4 3.5', 'M5.5 12v7.5h13V12'],
  mail: ['M4 6h16v12H4z', 'M4.5 6.5L12 12.5l7.5-6'],
  key: ['M8 11.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z', 'M10.5 12.5L19 4M16 7l2.5 2.5M14 9l2 2'],
  gem: ['M7 4h10l3.5 5L12 20.5 3.5 9z', 'M3.5 9h17M9.5 4L12 9l2.5-5M12 9v11.5'],
  translate: ['M4 5.5h8M8 4v1.5M10.5 5.5C9.7 9 7.5 11.7 4.5 13M6.3 8.5c1 1.8 2.6 3.3 4.7 4.2', 'M12.5 20l3.5-8.5 3.5 8.5M13.6 17.5h4.8'],
  lightbulb: ['M9 17.5h6M10 20.5h4', 'M12 3.5a6 6 0 0 0-3.5 10.9c.4.3.5.8.5 1.3v1.8h6v-1.8c0-.5.2-1 .5-1.3A6 6 0 0 0 12 3.5z'],
  target: ['M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z', 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', 'M12 11.5v1'],
  cards: ['M7 6.5h11a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 18V8A1.5 1.5 0 0 1 7 6.5z', 'M8.5 4h8'],
  cloud: ['M7 18.5a4 4 0 0 1-.6-8 5.5 5.5 0 0 1 10.7-1.2A4.5 4.5 0 0 1 17 18.5z'],
  history: ['M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9', 'M4.5 4.5V9H9', 'M12 8v4.5l3 1.5'],
  grid: ['M4.5 4.5h6v6h-6zM13.5 4.5h6v6h-6zM4.5 13.5h6v6h-6zM13.5 13.5h6v6h-6z'],
  menu: ['M4 7h16M4 12h16M4 17h16'],
  dot: ['M12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2z'],
  leaf: ['M5 19c0-8 5-13.5 14-14-.5 9-6 14-14 14z', 'M5 19c3-3.5 6-6 9.5-8'],
  apple: ['M15.5 3.5c.1 1.3-.4 2.5-1.2 3.3-.8.9-2 1.4-3 1.3-.1-1.2.4-2.4 1.2-3.2.8-.8 2-1.4 3-1.4z', 'M18.8 16.3c-.5 1.1-.8 1.6-1.4 2.6-.9 1.4-2.2 3.1-3.8 3.1-1.4 0-1.8-.9-3.7-.9s-2.3.9-3.7.9c-1.6 0-2.8-1.6-3.7-3C1.4 15.3 1 10.9 2.6 8.6c1.1-1.6 2.9-2.6 4.6-2.6 1.7 0 2.8.9 4.2.9 1.4 0 2.2-.9 4.2-.9 1.5 0 3.1.8 4.2 2.2-3.7 2-3.1 7.3 1 8.1z'],
};

export type IconName = keyof typeof P | 'google';

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
  filled?: boolean;
  /** set when the icon itself conveys meaning without adjacent text */
  accessibilityLabel?: string;
}

function IconBase({ name, size = 22, color, strokeWidth = 1.8, filled = false, accessibilityLabel }: IconProps) {
  const theme = useTheme();
  const c = color ?? theme.colors.text;
  const a11y = accessibilityLabel
    ? { accessible: true, accessibilityRole: 'image' as const, accessibilityLabel }
    : { accessible: false, accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants' as const };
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
  const paths = P[name] ?? P.dot;
  const fill = filled || name === 'apple' ? c : 'none';
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...a11y}>
      {name === 'stop' ? <Rect x={7} y={7} width={10} height={10} rx={2} fill={c} /> : null}
      {name === 'dot' ? <Circle cx={12} cy={12} r={3} fill={c} /> : null}
      {name !== 'stop' && name !== 'dot'
        ? paths.map((d, i) => (
            <Path key={i} d={d} stroke={name === 'apple' ? 'none' : c} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" fill={i === 0 ? fill : 'none'} />
          ))
        : null}
    </Svg>
  );
}

export const Icon = memo(IconBase);
