import { Flag } from '@gentlingo/brand/flags';
import { router } from 'expo-router';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { PageIntro } from '@/components/brand';
import { ListGroup, ListRow, Screen, Section, Text } from '@/components/ui';
import { LANGUAGES } from '@/config/languages';
import { useSettings } from '@/stores/preferences';
import { useSession } from '@/stores/session';

/** Settings hub. */
export default function SettingsIndex() {
  const { t } = useTranslation();
  const s = useSettings();
  const user = useSession((st) => st.me?.user);
  return (
    <Screen back title={t('settings.title')}>
      <PageIntro art="spot-teacup" lead={t('intro.settings')} />
      <Section title={t('settings.general')}>
        <ListGroup>
          <ListRow
            icon="globe"
            title={t('settings.nativeLanguage')}
            right={(
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Flag code={s.interfaceLanguage} size={30} accessibilityLabel={null} />
                <Text variant="callout" color="textMuted" lang={LANGUAGES[s.interfaceLanguage].locale}>{LANGUAGES[s.interfaceLanguage].nativeName}</Text>
              </View>
            )}
            onPress={() => router.push('/settings/language')}
            testID="settings-native-language"
          />
          <ListRow icon="target" title={t('settings.learning')} subtitle={t('settings.learningSub')} onPress={() => router.push('/settings/learning')} />
          <ListRow icon="bell" title={t('settings.notifications')} onPress={() => router.push('/settings/notifications')} />
          <ListRow icon="volume" title={t('settings.audio')} onPress={() => router.push('/settings/audio')} />
          <ListRow icon="eye" title={t('settings.accessibility')} onPress={() => router.push('/settings/accessibility')} />
          <ListRow icon={s.theme === 'dark' ? 'moon' : 'sun'} title={t('settings.appearance')} value={t(`settings.theme.${s.theme}`)} onPress={() => router.push('/settings/appearance')} />
        </ListGroup>
      </Section>
      <Section title={t('settings.accountSection')}>
        <ListGroup>
          {user && !user.isGuest ? <ListRow icon="key" title={t('account.title')} onPress={() => router.push('/settings/account')} /> : <ListRow icon="userPlus" title={t('upgrade.title')} onPress={() => router.push('/upgrade')} />}
          <ListRow icon="shield" title={t('privacy.title')} onPress={() => router.push('/privacy')} />
          <ListRow icon="download" title={t('downloads.title')} onPress={() => router.push('/downloads')} />
          <ListRow icon="share" title={t('export.title')} onPress={() => router.push('/export')} />
          <ListRow icon="trash" title={t('deleteAccount.title')} danger onPress={() => router.push('/delete-account')} />
        </ListGroup>
      </Section>
    </Screen>
  );
}
