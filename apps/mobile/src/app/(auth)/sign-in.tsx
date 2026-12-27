import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { Button, Notice, Screen, TextField } from '@/components/ui';
import { AuthIntro } from '@/components/shared/AuthIntro';
import { signInSchema } from '@/features/auth/schemas';
import { SocialButtons } from '@/features/auth/SocialButtons';
import { useApiFormError } from '@/features/auth/useApiForm';
import { completeSignIn } from '@/features/session/bootstrap';

export default function SignIn() {
  const { t } = useTranslation();
  const { control, handleSubmit, setError, formState } = useForm({ resolver: zodResolver(signInSchema(t)), defaultValues: { email: '', password: '' } });
  const { formError, handle } = useApiFormError(setError, ['email', 'password']);

  const onSubmit = handleSubmit(async (v) => {
    try {
      await api.auth.login(v);
      await completeSignIn();
    } catch (e) {
      handle(e);
    }
  });

  return (
    <Screen title={t('auth.signInTitle')} back keyboard>
      <AuthIntro art="tomo-wave" text={t('auth.signInSubtitle')} />
      {formError ? <Notice tone="danger" message={formError} /> : null}
      <Controller control={control} name="email" render={({ field, fieldState }) => (
        <TextField label={t('auth.email')} icon="mail" value={field.value} onChangeText={field.onChange} onBlur={field.onBlur} error={fieldState.error?.message} keyboardType="email-address" autoCapitalize="none" autoComplete="email" textContentType="emailAddress" testID="signin-email" />
      )} />
      <Controller control={control} name="password" render={({ field, fieldState }) => (
        <TextField label={t('auth.password')} icon="key" value={field.value} onChangeText={field.onChange} onBlur={field.onBlur} error={fieldState.error?.message} secureToggle autoComplete="current-password" textContentType="password" onSubmitEditing={() => onSubmit()} returnKeyType="go" testID="signin-password" />
      )} />
      <View style={{ alignItems: 'flex-end' }}>
        <Button variant="ghost" size="sm" label={t('auth.forgotPassword')} onPress={() => router.push('/forgot-password')} />
      </View>
      <Button label={t('auth.signIn')} size="lg" onPress={onSubmit} loading={formState.isSubmitting} testID="signin-submit" />
      <SocialButtons />
      <Button variant="ghost" label={t('auth.noAccount')} onPress={() => router.replace('/register')} />
    </Screen>
  );
}
