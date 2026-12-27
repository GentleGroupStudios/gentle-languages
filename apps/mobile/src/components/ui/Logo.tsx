import { Image, View } from 'react-native';

import { illustrations } from '@gentlingo/brand/illustrations';
import { useTheme } from '@/design/theme';
import { Text } from './Text';

/** Brand mark: Tomo's head on a teal disc (same art as the splash and favicon). */
export function Logo({ size = 56, label }: { size?: number; label?: string }) {
  return (
    <Image
      source={illustrations['tomo-head-badge']}
      style={{ width: size, height: size }}
      resizeMode="contain"
      accessible={!!label}
      accessibilityLabel={label}
      accessibilityRole={label ? 'image' : undefined}
    />
  );
}

/** Logo lockup: Tomo disc + "Gentlingo" set in Young Serif. */
export function Lockup({ size = 40, name }: { size?: number; name: string }) {
  const { colors } = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: Math.round(size * 0.28) }} accessible accessibilityRole="header" accessibilityLabel={name}>
      <Logo size={size} />
      <Text variant="heading" style={{ fontSize: Math.round(size * 0.62), lineHeight: Math.round(size * 0.8), color: colors.text }}>{name}</Text>
    </View>
  );
}
