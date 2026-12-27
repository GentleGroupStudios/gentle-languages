import { Flag } from '@gentlingo/brand/flags';
import { router } from 'expo-router';
import { useState } from 'react';
import { useWindowDimensions, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { HandNote, Illustration, Postcard, Postmark } from '@/components/brand';
import { NativeLanguageChooser } from '@/components/shared/NativeLanguagePicker';
import { Button, Chip, Lockup, Screen, Text } from '@/components/ui';
import { env } from '@/config/env';
import { LANGUAGE_CODES, LANGUAGES } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { usePreferences } from '@/stores/preferences';

type Step = 'native' | 'start';

/**
 * First run, two one-screen steps: 1) pick your native language (the app switches to it at once), 2) Tomo's postcard
 * with "Get started". Signing in to an existing account stays one small link away on both steps.
 */
export default function Welcome() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const { width, height } = useWindowDimensions();
  const wide = width >= 900;
  const ui = usePreferences((s) => s.settings.interfaceLanguage);
  const [step, setStep] = useState<Step>('native');
  const [today] = useState(() => new Date());

  const signInLink = (
    <Button variant="ghost" size="sm" label={t('welcome.haveAccount')} onPress={() => router.push('/sign-in')} testID="welcome-signin" />
  );

  if (step === 'native') {
    // Tomo shrinks on short phones so the six flags and the button always fit without scrolling
    const art = Math.max(72, Math.min(wide ? 200 : 150, Math.round(height * 0.15)));
    return (
      <Screen
        header={false}
        contentStyle={{ paddingTop: 16, gap: 14, flexGrow: 1, justifyContent: 'center' }}
        footer={(
          <View style={{ gap: 4 }}>
            <Button label={t('common.continue')} size="lg" onPress={() => setStep('start')} testID="welcome-native-next" />
            <View style={{ alignItems: 'center' }}>{signInLink}</View>
          </View>
        )}>
        <View style={{ alignItems: 'center', gap: 10 }}>
          <Lockup size={30} name={env.appName} />
          <Illustration name="onboarding-language" width={Math.round(art * 1.6)} />
        </View>
        <View style={{ gap: 4 }}>
          <Text variant="title" align="center" accessibilityRole="header">{t('onboarding.nativeTitle')}</Text>
          <Text color="textMuted" align="center">{t('welcome.nativeBody')}</Text>
        </View>
        <NativeLanguageChooser label={t('onboarding.nativeTitle')} grid />
      </Screen>
    );
  }

  const artW = wide ? 380 : Math.max(110, Math.min(260, width - 120, Math.round(height * 0.2)));
  return (
    <Screen
      header
      back={() => setStep('native')}
      right={(
        <Chip
          icon="globe"
          label={LANGUAGES[ui].nativeName}
          onPress={() => setStep('native')}
          accessibilityLabel={t('welcome.changeLanguage')}
        />
      )}
      contentStyle={{ gap: 14, flexGrow: 1, justifyContent: 'center' }}
      footer={(
        <View style={{ gap: 4 }}>
          <Button label={t('welcome.getStarted')} size="lg" onPress={() => router.push('/register')} testID="welcome-register" />
          <View style={{ alignItems: 'center' }}>{signInLink}</View>
        </View>
      )}>
      <Postcard airmail padded={0} style={{ width: '100%', maxWidth: wide ? 520 : 440, alignSelf: 'center' }}>
        <View style={{ alignItems: 'center', paddingTop: 14, paddingBottom: 10, paddingHorizontal: 12 }}>
          <Illustration name="onboarding-welcome" width={artW} plateShape="card" />
          <Postmark label={`${today.getDate()}.${today.getMonth() + 1}`} sub={String(today.getFullYear())} size={52} color={colors.accent} style={{ position: 'absolute', bottom: 8, right: 12 }} />
        </View>
        <View style={{ borderTopWidth: 1, borderStyle: 'dashed', borderColor: colors.border, paddingVertical: 8, paddingHorizontal: 16, alignItems: 'center' }}>
          <HandNote rotate={-1.5} align="center">{t('welcome.note')}</HandNote>
        </View>
      </Postcard>
      <View style={{ alignItems: 'center', gap: 6 }}>
        <Lockup size={34} name={env.appName} />
        <Text variant="title" align="center" style={{ maxWidth: 440 }}>{t('welcome.tagline')}</Text>
        <Text color="textMuted" align="center" style={{ maxWidth: 440 }}>{t('welcome.pitch')}</Text>
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 6 }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        {LANGUAGE_CODES.map((c) => <Flag key={c} code={c} size={26} accessibilityLabel={null} />)}
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 4, flexWrap: 'wrap' }}>
        <Button size="sm" variant="ghost" label={t('legal.terms')} onPress={() => router.push('/legal/terms')} />
        <Button size="sm" variant="ghost" label={t('legal.privacy')} onPress={() => router.push('/legal/privacy')} />
      </View>
    </Screen>
  );
}
