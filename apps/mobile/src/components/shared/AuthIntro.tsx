import { View } from 'react-native';

import { Illustration, type IllustrationName } from '@/components/brand';
import { Text } from '@/components/ui';

/** Tomo greets at the top of the account screens (sign in, register, password help). */
export function AuthIntro({ art, text }: { art: IllustrationName; text: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 4 }}>
      <Illustration name={art} width={104} />
      <Text color="textMuted" style={{ flex: 1 }}>{text}</Text>
    </View>
  );
}
