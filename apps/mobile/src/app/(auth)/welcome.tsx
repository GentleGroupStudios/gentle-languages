import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { errorMessageKey } from '@/api/errors';
import { useUpdateSettings } from '@/api/hooks';
import { Button, Chip, Logo, Notice, Screen, Text } from '@/components/ui';
import { env } from '@/config/env';
import { LANGUAGE_CODES, LANGUAGES } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { completeSignIn } from '@/features/session/bootstrap';
import { usePreferences } from '@/stores/preferences';

export default function Welcome() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const ui = usePreferences((s) => s.settings.interfaceLanguage);
  const update = useUpdateSettings();
  const [guestBusy, setGuestBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const startGuest = async () => {
    setGuestBusy(true);
    setError(null);
    try {
      await api.auth.guest({ interfaceLanguage: ui });
      await completeSignIn();
    } catch (e) {
      setError(t(errorMessageKey(e)));
    } finally {
      setGuestBusy(false);
    }
  };

  return (
    <Screen header={false} contentStyle={{ paddingTop: 40, minHeight: '100%', justifyContent: 'center' }}>
      <View style={{ alignItems: 'center', gap: 14 }}>
        <Logo size={96} label={env.appName} />
        <Text variant="display" align="center" accessibilityRole="header">{env.appName}</Text>
        <Text variant="subheading" color="textMuted" align="center" style={{ maxWidth: 420 }}>{t('welcome.tagline')}</Text>
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginVertical: 12 }}>
        {LANGUAGE_CODES.map((c) => (
          <View key={c} style={{ backgroundColor: colors.surfaceAlt, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 }}>
            <Text variant="caption" lang={LANGUAGES[c].locale} style={{ fontWeight: '600' }}>{LANGUAGES[c].nativeName}</Text>
          </View>
        ))}
      </View>
      <Text color="textMuted" align="center">{t('welcome.pitch')}</Text>
      {error ? <Notice tone="danger" message={error} /> : null}
      <View style={{ gap: 10, marginTop: 8 }}>
        <Button label={t('welcome.getStarted')} size="lg" onPress={() => router.push('/register')} testID="welcome-register" />
        <Button label={t('welcome.haveAccount')} variant="secondary" size="lg" onPress={() => router.push('/sign-in')} testID="welcome-signin" />
        <Button label={t('welcome.tryGuest')} variant="ghost" loading={guestBusy} onPress={startGuest} accessibilityHint={t('welcome.guestHint')} />
      </View>
      <View style={{ gap: 8, marginTop: 16 }}>
        <Text variant="caption" color="textMuted" align="center">{t('welcome.interfaceLanguage')}</Text>
        <View accessibilityRole="radiogroup" accessibilityLabel={t('welcome.interfaceLanguage')} style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
          {LANGUAGE_CODES.map((c) => (
            <Chip key={c} role="radio" label={LANGUAGES[c].nativeName} selected={ui === c} onPress={() => update.mutate({ interfaceLanguage: c })} />
          ))}
        </View>
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 4, flexWrap: 'wrap' }}>
        <Button size="sm" variant="ghost" label={t('legal.terms')} onPress={() => router.push('/legal/terms')} />
        <Button size="sm" variant="ghost" label={t('legal.privacy')} onPress={() => router.push('/legal/privacy')} />
      </View>
    </Screen>
  );
}
