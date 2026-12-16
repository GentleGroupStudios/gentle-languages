import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { Checkbox } from '@/components/shared/Checkbox';
import { Button, Card, EmptyState, Notice, Screen, Text, TextField, toast } from '@/components/ui';
import { registerSchema } from '@/features/auth/schemas';
import { useApiFormError } from '@/features/auth/useApiForm';
import { useIsOnline } from '@/features/offline';
import { completeSignIn } from '@/features/session/bootstrap';
import { useSession } from '@/stores/session';

/** Guest → full account: keeps all progress (POST /auth/upgrade-guest). */
export default function UpgradeGuest() {
  const { t } = useTranslation();
  const online = useIsOnline();
  const user = useSession((s) => s.me?.user);
  const { control, handleSubmit, setError, formState } = useForm({
    resolver: zodResolver(registerSchema(t)),
    defaultValues: { displayName: user?.displayName ?? '', email: '', password: '', acceptTerms: false },
  });
  const { formError, handle } = useApiFormError(setError, ['displayName', 'email', 'password']);

  if (user && !user.isGuest) {
    return <Screen back title={t('upgrade.title')}><EmptyState icon="check" title={t('upgrade.alreadyTitle')} actionLabel={t('common.back')} onAction={() => router.back()} /></Screen>;
  }

  const onSubmit = handleSubmit(async (v) => {
    try {
      await api.auth.upgradeGuest({ displayName: v.displayName.trim(), email: v.email.trim(), password: v.password, acceptTerms: true });
      await completeSignIn();
      toast(t('upgrade.done'), 'success');
      router.replace('/verify-email');
    } catch (e) {
      handle(e);
    }
  });

  return (
    <Screen back title={t('upgrade.title')} keyboard>
      <Card tone="primary"><Text>{t('upgrade.body')}</Text></Card>
      {!online ? <Notice tone="warning" message={t('common.offlineAction')} /> : null}
      {formError ? <Notice tone="danger" message={formError} /> : null}
      <Controller control={control} name="displayName" render={({ field, fieldState }) => (
        <TextField label={t('auth.displayName')} icon="profile" value={field.value} onChangeText={field.onChange} onBlur={field.onBlur} error={fieldState.error?.message} autoComplete="name" />
      )} />
      <Controller control={control} name="email" render={({ field, fieldState }) => (
        <TextField label={t('auth.email')} icon="mail" value={field.value} onChangeText={field.onChange} onBlur={field.onBlur} error={fieldState.error?.message} keyboardType="email-address" autoCapitalize="none" autoComplete="email" />
      )} />
      <Controller control={control} name="password" render={({ field, fieldState }) => (
        <TextField label={t('auth.password')} icon="key" value={field.value} onChangeText={field.onChange} onBlur={field.onBlur} error={fieldState.error?.message} hint={t('auth.passwordHint')} secureToggle autoComplete="new-password" />
      )} />
      <Controller control={control} name="acceptTerms" render={({ field, fieldState }) => (
        <>
          <Checkbox checked={field.value} onChange={field.onChange} label={t('auth.acceptTerms')}><Text variant="callout">{t('auth.acceptTerms')}</Text></Checkbox>
          {fieldState.error ? <Text variant="caption" color="danger">{fieldState.error.message}</Text> : null}
        </>
      )} />
      <Button variant="ghost" size="sm" label={t('auth.readTermsPrivacy')} onPress={() => router.push('/legal/terms')} />
      <Button label={t('upgrade.action')} size="lg" onPress={onSubmit} loading={formState.isSubmitting} disabled={!online} />
    </Screen>
  );
}
