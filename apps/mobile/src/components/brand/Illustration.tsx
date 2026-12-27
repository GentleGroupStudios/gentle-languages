import { Image, View, type ImageStyle, type StyleProp, type ViewStyle } from 'react-native';

import { illustrations, illustrationSize, type IllustrationName } from '@gentlingo/brand/illustrations';
import { useTheme } from '@/design/theme';

export type { IllustrationName };

/** Character art (Tomo and the onboarding scenes) has a chocolate body that vanishes on dark surfaces. */
export function isCharacterArt(name: IllustrationName) {
  return name.startsWith('tomo-') || name.startsWith('onboarding-');
}

interface IllustrationProps {
  name: IllustrationName;
  /** rendered width in pt; height follows the art's aspect ratio */
  width: number;
  /**
   * Lamp-light plate behind the art. 'auto' (default): a cream disc behind Tomo in dark mode only, as the brand rules
   * ask. 'always': a soft disc in both themes. 'never': no plate (art sits on a light surface you provide).
   */
  plate?: 'auto' | 'always' | 'never';
  /** disc for single characters, rounded card for wide scenes */
  plateShape?: 'disc' | 'card';
  /** decorative by default; give a label only when the picture carries meaning on its own */
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  imageStyle?: StyleProp<ImageStyle>;
}

export function Illustration({ name, width, plate = 'auto', plateShape, accessibilityLabel, style, imageStyle }: IllustrationProps) {
  const { colors, scheme, radius } = useTheme();
  const size = illustrationSize[name];
  const height = Math.round((width * size.height) / size.width);
  const character = isCharacterArt(name);
  const showPlate = plate === 'always' ? true : plate === 'never' ? false : character && scheme === 'dark';
  const shape = plateShape ?? (name.startsWith('onboarding-') || name === 'tomo-peek' ? 'card' : 'disc');
  const a11y = accessibilityLabel
    ? { accessible: true, accessibilityRole: 'image' as const, accessibilityLabel }
    : { accessible: false, accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants' as const };
  const img = <Image source={illustrations[name]} style={[{ width, height }, imageStyle]} resizeMode="contain" {...a11y} />;
  if (!showPlate) return <View style={style}>{img}</View>;
  const plateColor = scheme === 'dark' ? colors.illustrationPlate : colors.highlightSoft;
  if (shape === 'card') {
    return <View style={[{ backgroundColor: plateColor, borderRadius: radius.card, padding: 12, alignSelf: 'center' }, style]}>{img}</View>;
  }
  // the disc sits a little below the art's centre (Tomo's feet rest on it, like a pool of lamplight)
  const d = Math.round(width * 0.86);
  return (
    <View style={[{ width, height, alignItems: 'center', justifyContent: 'center' }, style]}>
      <View style={{ position: 'absolute', width: d, height: d, borderRadius: d / 2, backgroundColor: plateColor, top: Math.round((height - d) / 2 + height * 0.04) }} />
      {img}
    </View>
  );
}
