import { Platform, type PressableStateCallbackType, type ViewStyle } from 'react-native';

import type { Palette } from '@/design/tokens';

/** Pressable state on web also carries hovered/focused (react-native-web). */
export type InteractionState = PressableStateCallbackType & { hovered?: boolean; focused?: boolean };

/** Visible keyboard focus ring on web (native platforms draw their own focus for accessibility services). */
export function focusRing(state: InteractionState, colors: Palette, radius = 12): ViewStyle | null {
  if (Platform.OS !== 'web' || !state.focused) return null;
  return { outlineStyle: 'solid', outlineWidth: 3, outlineColor: colors.focus, outlineOffset: 2, borderRadius: radius } as ViewStyle;
}
