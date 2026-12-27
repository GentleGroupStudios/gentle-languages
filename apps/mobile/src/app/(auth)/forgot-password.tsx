import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';

import { api } from '@/api';
import { Button, Notice, Screen, TextField } from '@/components/ui';
import { AuthIntro } from '@/components/shared/AuthIntro';
import { emailSchema } from '@/features/auth/schemas';
import { useApiFormError } from '@/features/auth/useApiForm';

export default function ForgotPassword() {
  const { t } = useTranslation();
  const [sent, setSent] = useState(false);
  const { control, handleSubmit, setError, formState } = useForm({ resolver: zodResolver(z.object({ email: emailSchema(t) })), defaultValues: { email: '' } });
  const { formError, handle } = useApiFormError(setError, ['email']);
  const onSubmit = handleSubmit(async (v) => {
    try {
      await api.auth.forgotPassword({ email: v.email.trim() });
      setSent(true);
    } catch (e) {
      handle(e);
    }
  });
  return (
    <Screen title={t('auth.forgotTitle')} back keyboard>
      <AuthIntro art="tomo-think" text={t('auth.forgotSubtitle')} />
      {sent ? <Notice tone="success" message={t('auth.forgotSent')} /> : null}
      {formError ? <Notice tone="danger" message={formError} /> : null}
      <Controller control={control} name="email" render={({ field, fieldState }) => (
        <TextField label={t('auth.email')} icon="mail" value={field.value} onChangeText={field.onChange} error={fieldState.error?.message} keyboardType="email-address" autoCapitalize="none" autoComplete="email" onSubmitEditing={() => onSubmit()} />
      )} />
      <Button label={t('auth.sendResetLink')} size="lg" onPress={onSubmit} loading={formState.isSubmitting} />
    </Screen>
  );
}
