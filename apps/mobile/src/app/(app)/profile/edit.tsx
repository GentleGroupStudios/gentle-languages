import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';

import { nameSchema } from '@/features/auth/schemas';

import { api } from '@/api';
import { errorMessageKey } from '@/api/errors';
import { applyMe } from '@/api/hooks';
import { Button, ListGroup, ListRow, Notice, Screen, Section, TextField, toast } from '@/components/ui';
import { useIsOnline } from '@/features/offline';
import { useSession } from '@/stores/session';


/** Edit display name; links to account security for password/sessions. */
export default function EditProfile() {
  const { t } = useTranslation();
  const online = useIsOnline();
  const user = useSession((s) => s.me?.user);
  const { control, handleSubmit, formState } = useForm({ resolver: zodResolver(z.object({ displayName: nameSchema(t) })), defaultValues: { displayName: user?.displayName ?? '' } });

  const onSubmit = handleSubmit(async (v) => {
    try {
      applyMe(await api.me.updateProfile({ displayName: v.displayName.trim() }));
      toast(t('profile.saved'), 'success');
      router.back();
    } catch (e) {
      toast(t(errorMessageKey(e)), 'danger');
    }
  });

  return (
    <Screen back title={t('profile.edit')} keyboard>
      {!online ? <Notice tone="warning" message={t('common.offlineAction')} /> : null}
      <Controller
        control={control}
        name="displayName"
        render={({ field, fieldState }) => (
          <TextField label={t('profile.displayName')} value={field.value} onChangeText={field.onChange} onBlur={field.onBlur} error={fieldState.error?.message} autoComplete="name" maxLength={60} returnKeyType="done" onSubmitEditing={() => onSubmit()} />
        )}
      />
      {user?.email ? <TextField label={t('auth.email')} value={user.email} editable={false} hint={t('profile.emailFixed')} /> : null}
      <Button label={t('common.save')} onPress={() => onSubmit()} loading={formState.isSubmitting} disabled={!online} />
      {user && !user.isGuest ? (
        <Section title={t('profile.security')}>
          <ListGroup>
            <ListRow icon="key" title={t('account.changePassword')} onPress={() => router.push('/settings/account')} />
            <ListRow icon="shield" title={t('account.sessions')} onPress={() => router.push('/settings/account')} />
          </ListGroup>
        </Section>
      ) : null}
    </Screen>
  );
}
