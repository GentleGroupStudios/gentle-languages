import { zodResolver } from '@hookform/resolvers/zod';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';

import { api } from '@/api';
import { Button, Notice, Screen, TextField } from '@/components/ui';
import { AuthIntro } from '@/components/shared/AuthIntro';
import { emailSchema, passwordSchema } from '@/features/auth/schemas';
import { useApiFormError } from '@/features/auth/useApiForm';
import { useSession } from '@/stores/session';

/** Opened from the reset e-mail: /reset-password?email=…&token=… */
export default function ResetPassword() {
  const { t } = useTranslation();
  const params = useLocalSearchParams<{ email?: string; token?: string }>();
  const signedIn = useSession((s) => s.status === 'signedIn');
  const [done, setDone] = useState(false);
  const schema = z.object({ email: emailSchema(t), token: z.string().min(1, t('validation.required')), newPassword: passwordSchema(t) });
  const { control, handleSubmit, setError, formState } = useForm({ resolver: zodResolver(schema), defaultValues: { email: params.email ?? '', token: params.token ?? '', newPassword: '' } });
  const { formError, handle } = useApiFormError(setError, ['email', 'token', 'newPassword']);
  const onSubmit = handleSubmit(async (v) => {
    try {
      await api.auth.resetPassword(v);
      setDone(true);
    } catch (e) {
      handle(e);
    }
  });
  return (
    <Screen title={t('auth.resetTitle')} back={() => router.replace('/')} keyboard>
      {done ? (
        <>
          <Notice tone="success" message={t('auth.resetDone')} />
          <Button label={signedIn ? t('common.continue') : t('auth.signIn')} onPress={() => router.replace(signedIn ? '/' : '/sign-in')} />
        </>
      ) : (
        <>
          <AuthIntro art="tomo-think" text={t('auth.resetSubtitle')} />
          {formError ? <Notice tone="danger" message={formError} /> : null}
          <Controller control={control} name="email" render={({ field, fieldState }) => (
            <TextField label={t('auth.email')} value={field.value} onChangeText={field.onChange} error={fieldState.error?.message} keyboardType="email-address" autoCapitalize="none" />
          )} />
          {!params.token ? (
            <Controller control={control} name="token" render={({ field, fieldState }) => (
              <TextField label={t('auth.resetCode')} value={field.value} onChangeText={field.onChange} error={fieldState.error?.message} autoCapitalize="none" />
            )} />
          ) : null}
          <Controller control={control} name="newPassword" render={({ field, fieldState }) => (
            <TextField label={t('auth.newPassword')} value={field.value} onChangeText={field.onChange} error={fieldState.error?.message} hint={t('auth.passwordHint')} secureToggle autoComplete="new-password" />
          )} />
          <Button label={t('auth.setNewPassword')} size="lg" onPress={onSubmit} loading={formState.isSubmitting} />
        </>
      )}
    </Screen>
  );
}
