import { router } from 'expo-router';
import { useState } from 'react';
import { useWindowDimensions, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Flag } from '@gentlingo/brand/flags';

import { api } from '@/api';
import { errorMessageKey } from '@/api/errors';
import { useUpdateSettings } from '@/api/hooks';
import { HandNote, Illustration, Postcard, Postmark } from '@/components/brand';
import { Button, Chip, Lockup, Notice, Screen, Text } from '@/components/ui';
import { env } from '@/config/env';
import { LANGUAGE_CODES, LANGUAGES } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { completeSignIn } from '@/features/session/bootstrap';
import { usePreferences } from '@/stores/preferences';

/** First screen: Tomo waves from a postcard; the six course languages are the places the post comes from. */
export default function Welcome() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const { width, height } = useWindowDimensions();
  const wide = width >= 900;
  const ui = usePreferences((s) => s.settings.interfaceLanguage);
  const update = useUpdateSettings();
  const [guestBusy, setGuestBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [today] = useState(() => new Date());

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

  const hero = (
    <Postcard airmail padded={0} style={{ width: '100%', maxWidth: wide ? 520 : 460, alignSelf: 'center' }}>
      <View style={{ alignItems: 'center', paddingTop: 18, paddingBottom: 14, paddingHorizontal: 12 }}>
        <Illustration name="onboarding-welcome" width={wide ? 420 : Math.min(320, width - 80, Math.round(height * 0.3))} plateShape="card" />
        <Postmark label={`${today.getDate()}.${today.getMonth() + 1}`} sub={String(today.getFullYear())} size={60} color={colors.accent} style={{ position: 'absolute', bottom: 10, right: 14 }} />
      </View>
      <View style={{ borderTopWidth: 1, borderStyle: 'dashed', borderColor: colors.border, paddingVertical: 12, paddingHorizontal: 18, alignItems: 'center' }}>
        <HandNote rotate={-1.5} align="center">{t('welcome.note')}</HandNote>
      </View>
    </Postcard>
  );

  const content = (
    <View style={{ gap: 16, width: '100%', maxWidth: 460, alignSelf: 'center' }}>
      <View style={{ alignItems: wide ? 'flex-start' : 'center', gap: 8 }}>
        <Lockup size={44} name={env.appName} />
        <Text variant="title" align={wide ? 'left' : 'center'} style={{ maxWidth: 440 }}>{t('welcome.tagline')}</Text>
        <Text color="textMuted" align={wide ? 'left' : 'center'}>{t('welcome.pitch')}</Text>
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: wide ? 'flex-start' : 'center' }} accessible={false}>
        {LANGUAGE_CODES.map((c, i) => (
          <View
            key={c}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 6, borderWidth: 1.5, borderStyle: 'dashed', borderColor: colors.chart[i % 6], borderRadius: 6, paddingLeft: 5, paddingRight: 10, paddingVertical: 3, backgroundColor: colors.surface, transform: [{ rotate: `${(i % 3) - 1}deg` }] }}>
            <Flag code={c} size={24} accessibilityLabel={null} />
            <Text variant="caption" weight="600" lang={LANGUAGES[c].locale}>{LANGUAGES[c].nativeName}</Text>
          </View>
        ))}
      </View>
      <Text variant="callout" weight="600" color="primary" align={wide ? 'left' : 'center'}>{t('welcome.allPairs')}</Text>
      {error ? <Notice tone="danger" message={error} /> : null}
      <View style={{ gap: 10, marginTop: 4 }}>
        <Button label={t('welcome.getStarted')} size="lg" onPress={() => router.push('/register')} testID="welcome-register" />
        <Button label={t('welcome.haveAccount')} variant="secondary" size="lg" onPress={() => router.push('/sign-in')} testID="welcome-signin" />
        <Button label={t('welcome.tryGuest')} variant="ghost" loading={guestBusy} onPress={startGuest} accessibilityHint={t('welcome.guestHint')} />
      </View>
      <View style={{ gap: 8, marginTop: 6 }}>
        <Text variant="overline" color="textSubtle" align={wide ? 'left' : 'center'}>{t('welcome.interfaceLanguage')}</Text>
        <View accessibilityRole="radiogroup" accessibilityLabel={t('welcome.interfaceLanguage')} style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: wide ? 'flex-start' : 'center' }}>
          {LANGUAGE_CODES.map((c) => (
            <Chip key={c} role="radio" label={LANGUAGES[c].nativeName} selected={ui === c} onPress={() => update.mutate({ interfaceLanguage: c })} />
          ))}
        </View>
      </View>
      <View style={{ flexDirection: 'row', justifyContent: wide ? 'flex-start' : 'center', gap: 4, flexWrap: 'wrap' }}>
        <Button size="sm" variant="ghost" label={t('legal.terms')} onPress={() => router.push('/legal/terms')} />
        <Button size="sm" variant="ghost" label={t('legal.privacy')} onPress={() => router.push('/legal/privacy')} />
      </View>
    </View>
  );

  return (
    <Screen header={false} wide={wide} contentStyle={{ paddingTop: wide ? 48 : 20, minHeight: '100%', justifyContent: 'center', gap: 24 }}>
      {wide ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 56 }}>
          <View style={{ flex: 1.1 }}>{hero}</View>
          <View style={{ flex: 1 }}>{content}</View>
        </View>
      ) : (
        <>
          {hero}
          {content}
        </>
      )}
    </Screen>
  );
}
