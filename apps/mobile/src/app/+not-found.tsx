import { router, Stack } from 'expo-router';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { HandNote, Illustration } from '@/components/brand';
import { Button, Screen, Text } from '@/components/ui';

/** Unknown route: Tomo searches the map for the missing page and offers the way home. */
export default function NotFound() {
  const { t } = useTranslation();
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <Screen back title="" contentStyle={{ flexGrow: 1, justifyContent: 'center' }}>
        <View style={{ alignItems: 'center', gap: 14, paddingVertical: 24 }}>
          <Illustration name="tomo-search-map" width={190} />
          <Text variant="title" align="center" accessibilityRole="header">{t('notFound.title')}</Text>
          <Text color="textMuted" align="center" style={{ maxWidth: 420 }}>{t('notFound.body')}</Text>
          <HandNote align="center" size={22}>{t('notFound.note')}</HandNote>
          <Button label={t('notFound.home')} icon="postcard" onPress={() => router.replace('/')} style={{ marginTop: 8, alignSelf: 'stretch' }} />
        </View>
      </Screen>
    </>
  );
}
