import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Text } from '@/components/ui/Text';
import { useTheme } from '@/design/theme';
import { Illustration, type IllustrationName } from './Illustration';
import { HandNote, PostmarkWaves } from './Paper';

interface PageIntroProps {
  /** spot illustration (or Tomo) on the right */
  art: IllustrationName;
  /** one or two calm sentences: what this page is for */
  lead: string;
  /** optional short handwritten aside (decorative, never essential) */
  note?: string;
  /** art width in pt */
  artWidth?: number;
  children?: ReactNode;
}

/**
 * The opening of an inner page: a short lead sentence beside a spot illustration, with faint postmark waves behind,
 * so every secondary screen starts like a page of the same letter instead of a bare list.
 */
export function PageIntro({ art, lead, note, artWidth = 76, children }: PageIntroProps) {
  const { colors } = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingTop: 2 }}>
      <View style={{ flex: 1, gap: 6 }}>
        <Text color="textMuted">{lead}</Text>
        {note ? <HandNote size={21} rotate={-1.5}>{note}</HandNote> : null}
        {children}
      </View>
      <View accessible={false} importantForAccessibility="no-hide-descendants" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <PostmarkWaves width={artWidth} color={colors.primary} opacity={0.18} style={{ position: 'absolute', top: 6, right: 0 }} />
        <Illustration name={art} width={artWidth} />
      </View>
    </View>
  );
}
