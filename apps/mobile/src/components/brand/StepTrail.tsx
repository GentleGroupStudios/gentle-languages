import { View } from 'react-native';

import { useTheme } from '@/design/theme';

/**
 * A postal route of small stops: done stops are inked, the current one is a mustard stamp, the rest are open circles.
 * Exposed as one progress bar to screen readers.
 */
export function StepTrail({ current, total, label }: { current: number; total: number; label: string }) {
  const { colors } = useTheme();
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ min: 1, max: total, now: current + 1 }}
      style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 6 }}>
      {Array.from({ length: total }).map((_, i) => {
        const done = i < current;
        const here = i === current;
        return (
          <View key={i} style={{ flexDirection: 'row', alignItems: 'center', flex: i < total - 1 ? 1 : 0 }}>
            <View
              style={{
                width: here ? 18 : 12, height: here ? 18 : 12, borderRadius: here ? 5 : 6,
                backgroundColor: here ? colors.highlight : done ? colors.primary : colors.surface,
                borderWidth: 2, borderColor: here ? colors.onHighlight : done ? colors.primary : colors.borderStrong,
                transform: here ? [{ rotate: '-8deg' }] : undefined,
              }}
            />
            {i < total - 1 ? (
              <View style={{ flex: 1, height: 0, borderTopWidth: 2, borderStyle: 'dashed', borderColor: done ? colors.primary : colors.border, marginHorizontal: 4 }} />
            ) : null}
          </View>
        );
      })}
    </View>
  );
}
