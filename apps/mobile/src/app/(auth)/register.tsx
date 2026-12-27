import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { Checkbox } from '@/components/shared/Checkbox';
import { Button, Notice, Screen, Text, TextField } from '@/components/ui';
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
