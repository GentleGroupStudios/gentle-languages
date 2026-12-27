import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { Checkbox } from '@/components/shared/Checkbox';
import { errorMessageKey } from '@/api/errors';
import { Button, Card, Icon, Notice, Screen, Text, TextField } from '@/components/ui';
import { useTheme } from '@/design/theme';
import { AuthIntro } from '@/components/shared/AuthIntro';
import { registerSchema } from '@/features/auth/schemas';
import { SocialButtons } from '@/features/auth/SocialButtons';
import { useApiFormError } from '@/features/auth/useApiForm';
import { completeSignIn } from '@/features/session/bootstrap';
import { usePreferences } from '@/stores/preferences';

export default function Register() {
  const { t } = useTranslation();
  const ui = usePreferences((s) => s.settings.interfaceLanguage);
  const { control, handleSubmit, setError, formState } = useForm({
    resolver: zodResolver(registerSchema(t)),
    defaultValues: { displayName: '', email: '', password: '', acceptTerms: false },
  });
  const { formError, handle } = useApiFormError(setError, ['displayName', 'email', 'password']);
  const { colors } = useTheme();
  const [guestBusy, setGuestBusy] = useState(false);
  const [guestError, setGuestError] = useState<string | null>(null);

  // "Without account": the server creates an anonymous guest profile; this phone keeps its key (secure storage).
  const startGuest = async () => {
    setGuestBusy(true);
    setGuestError(null);
    try {
      await api.auth.guest({ interfaceLanguage: ui });
      await completeSignIn();
    } catch (e) {
      setGuestError(t(errorMessageKey(e)));
    } finally {
      setGuestBusy(false);
    }
  };

  const onSubmit = handleSubmit(async (v) => {
    try {
      await api.auth.register({ displayName: v.displayName.trim(), email: v.email.trim(), password: v.password, interfaceLanguage: ui, acceptTerms: true });
      await completeSignIn();
    } catch (e) {
      handle(e);
    }
  });

  return (
    <Screen title={t('auth.registerTitle')} back keyboard>
      <AuthIntro art="tomo-read-letter" text={t('auth.registerSubtitle')} />
      <Card tone="sunken">
        <View style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
          <Icon name="leaf" color={colors.primary} />
          <View style={{ flex: 1, gap: 4 }}>
            <Text variant="bodyStrong">{t('auth.guestTitle')}</Text>
            <Text variant="caption" color="textMuted">{t('auth.guestBody')}</Text>
          </View>
        </View>
        <Button style={{ marginTop: 10 }} variant="secondary" icon="arrowRight" label={t('auth.continueWithoutAccount')} loading={guestBusy} onPress={startGuest} testID="register-guest" />
        {guestError ? <Text variant="caption" color="danger" style={{ marginTop: 6 }}>{guestError}</Text> : null}
      </Card>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }} accessibilityRole="header">
        <View style={{ flex: 1, height: 1, backgroundColor: colors.border }} />
        <Text variant="overline" color="textSubtle">{t('auth.orCreate')}</Text>
        <View style={{ flex: 1, height: 1, backgroundColor: colors.border }} />
      </View>
      {formError ? <Notice tone="danger" message={formError} /> : null}
      <Controller control={control} name="displayName" render={({ field, fieldState }) => (
        <TextField label={t('auth.displayName')} icon="profile" value={field.value} onChangeText={field.onChange} onBlur={field.onBlur} error={fieldState.error?.message} autoComplete="name" textContentType="name" />
      )} />
      <Controller control={control} name="email" render={({ field, fieldState }) => (
        <TextField label={t('auth.email')} icon="mail" value={field.value} onChangeText={field.onChange} onBlur={field.onBlur} error={fieldState.error?.message} keyboardType="email-address" autoCapitalize="none" autoComplete="email" textContentType="emailAddress" />
      )} />
      <Controller control={control} name="password" render={({ field, fieldState }) => (
        <TextField label={t('auth.password')} icon="key" value={field.value} onChangeText={field.onChange} onBlur={field.onBlur} error={fieldState.error?.message} hint={t('auth.passwordHint')} secureToggle autoComplete="new-password" textContentType="newPassword" />
      )} />
      <Controller control={control} name="acceptTerms" render={({ field, fieldState }) => (
        <>
          <Checkbox checked={field.value} onChange={field.onChange} label={t('auth.acceptTerms')}>
            <Text variant="callout">{t('auth.acceptTerms')}</Text>
          </Checkbox>
          {fieldState.error ? <Text variant="caption" color="danger">{fieldState.error.message}</Text> : null}
        </>
      )} />
      <Button variant="ghost" size="sm" label={t('auth.readTermsPrivacy')} onPress={() => router.push('/legal/terms')} />
      <Button label={t('auth.createAccount')} size="lg" onPress={onSubmit} loading={formState.isSubmitting} />
      <SocialButtons />
      <Button variant="ghost" label={t('auth.haveAccount')} onPress={() => router.replace('/sign-in')} />
    </Screen>
  );
}
