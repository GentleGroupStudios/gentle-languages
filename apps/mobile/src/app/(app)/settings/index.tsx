import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { ListGroup, ListRow, Screen, Section } from '@/components/ui';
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
      <Section title={t('settings.general')}>
        <ListGroup>
          <ListRow icon="globe" title={t('settings.interfaceLanguage')} value={LANGUAGES[s.interfaceLanguage].nativeName} onPress={() => router.push('/settings/language')} />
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
          <ListRow icon="gem" title={t('subscription.title')} onPress={() => router.push('/subscription')} />
          <ListRow icon="shield" title={t('privacy.title')} onPress={() => router.push('/privacy')} />
          <ListRow icon="download" title={t('downloads.title')} onPress={() => router.push('/downloads')} />
          <ListRow icon="share" title={t('export.title')} onPress={() => router.push('/export')} />
          <ListRow icon="trash" title={t('deleteAccount.title')} danger onPress={() => router.push('/delete-account')} />
        </ListGroup>
      </Section>
    </Screen>
  );
}
