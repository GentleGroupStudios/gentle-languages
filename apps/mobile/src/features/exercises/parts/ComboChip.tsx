import { useEffect } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withSpring } from 'react-native-reanimated';

import { Icon, Text } from '@/components/ui';
import { useTheme } from '@/design/theme';

/** Right answers in a row that count as a combo (chip shows from here). */
export const COMBO_MIN = 3;
/** Combo counts where Tomo cheers. */
export const isComboMilestone = (n: number) => n === 3 || n === 5 || (n >= 10 && n % 5 === 0);

/** A small mustard stamp "×3" that pops each time the combo grows. Hidden below COMBO_MIN. */
export function ComboChip({ count, testID }: { count: number; testID?: string }) {
  const { t } = useTranslation();
  const { colors, reducedMotion } = useTheme();
  const scale = useSharedValue(1);
  useEffect(() => {
    if (count < COMBO_MIN || reducedMotion) return;
    scale.value = withSequence(withSpring(1.25, { damping: 5, stiffness: 420 }), withSpring(1, { damping: 10 }));
  }, [count, reducedMotion, scale]);
  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }, { rotate: '-4deg' }] }));
  if (count < COMBO_MIN) return null;
  return (
    <Animated.View style={style} testID={testID} accessible accessibilityLabel={t('player.comboA11y', { count })}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, backgroundColor: colors.highlight, borderWidth: 1.5, borderColor: colors.onHighlight, borderStyle: 'dashed' }}>
        <Icon name="star" size={13} color={colors.onHighlight} />
        <Text variant="caption" weight="800" color={colors.onHighlight}>{t('player.combo', { count })}</Text>
      </View>
    </Animated.View>
  );
}
