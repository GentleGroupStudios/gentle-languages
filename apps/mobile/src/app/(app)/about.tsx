import * as Application from 'expo-application';
import Constants from 'expo-constants';
import { router } from 'expo-router';
import * as Updates from 'expo-updates';
import { Linking, Platform, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Illustration } from '@/components/brand';
import { Card, ListGroup, ListRow, Lockup, Screen, Section, Text } from '@/components/ui';
import { COMPANY, env } from '@/config/env';

/** App identity, version/build/update info and legal links. */
export default function About() {
  const { t } = useTranslation();
  const version = Application.nativeApplicationVersion ?? Constants.expoConfig?.version ?? '—';
  const build = Application.nativeBuildVersion;
  const updateId = Platform.OS !== 'web' ? Updates.updateId : null;
  return (
    <Screen back title={t('about.title')}>
      <View style={{ alignItems: 'center', gap: 8, paddingVertical: 16 }}>
        <Illustration name="tomo-hero" width={170} />
        <Lockup size={40} name={env.appName} />
        <Text color="textMuted" align="center">{t('about.tagline')}</Text>
        <Text variant="callout" weight="800" color="primary" align="center">{t('about.free')}</Text>
      </View>
      <Card padded={false}>
        <ListRow title={t('about.version')} value={build ? `${version} (${build})` : version} />
        {updateId ? <ListRow title={t('about.update')} value={updateId.slice(0, 8)} /> : null}
        <ListRow title={t('about.platform')} value={Platform.OS} />
      </Card>
      <Text color="textMuted">{t('about.body')}</Text>
      <ListGroup>
        <ListRow icon="book" title={t('legal.terms')} onPress={() => router.push('/legal/terms')} />
        <ListRow icon="shield" title={t('legal.privacy')} onPress={() => router.push('/legal/privacy')} />
        <ListRow icon="help" title={t('help.title')} onPress={() => router.push('/help')} />
      </ListGroup>
      <Section title={t('about.imprint')}>
        <Card>
          <Text variant="bodyStrong">{COMPANY.name}</Text>
          <Text color="textMuted">{COMPANY.street}{'\n'}{COMPANY.city}{'\n'}{COMPANY.country}</Text>
          <Text variant="caption" color="textMuted" style={{ marginTop: 8 }}>{t('about.vatId')}: {COMPANY.vatId}{'\n'}{t('about.taxNumber')}: {COMPANY.taxNumber}</Text>
        </Card>
        <ListGroup>
          <ListRow icon="mail" title={COMPANY.email} onPress={() => void Linking.openURL(`mailto:${COMPANY.email}`)} />
          <ListRow icon="phone" title={COMPANY.phone} onPress={() => void Linking.openURL(`tel:${COMPANY.phone.replace(/\s/g, '')}`)} />
        </ListGroup>
      </Section>
      <Text variant="caption" color="textSubtle" align="center">{t('about.copyright', { year: new Date().getFullYear() })}</Text>
    </Screen>
  );
}
