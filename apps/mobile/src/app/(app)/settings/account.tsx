import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';

import { api } from '@/api';
import { errorMessageKey } from '@/api/errors';
import { useLang } from '@/api/hooks';
import { Button, Card, Chip, Dialog, IconButton, ListRow, Notice, QueryView, Screen, Section, Text, TextField, toast } from '@/components/ui';
import { passwordSchema } from '@/features/auth/schemas';
import { useIsOnline } from '@/features/offline';
import { clearLocalUserData } from '@/features/session/bootstrap';
import { formatDateTime } from '@/i18n/format';
import { useSession } from '@/stores/session';

/** Account security: email status, change password, active sessions. */
export default function AccountSettings() {
  const { t } = useTranslation();
  const lang = useLang();
  const qc = useQueryClient();
  const online = useIsOnline();
  const user = useSession((s) => s.me?.user);
  const schema = z.object({ currentPassword: z.string().min(1, t('validation.required')), newPassword: passwordSchema(t) });
  const form = useForm({ resolver: zodResolver(schema), defaultValues: { currentPassword: '', newPassword: '' } });
  const sessions = useQuery({ queryKey: ['auth', 'sessions'], enabled: online, queryFn: ({ signal }) => api.auth.sessions(signal) });
  const revoke = useMutation({
    mutationFn: (id: string) => api.auth.revokeSession(id),
    onSuccess: () => { toast(t('account.sessionRevoked'), 'success'); void qc.invalidateQueries({ queryKey: ['auth', 'sessions'] }); },
    onError: (e) => toast(t(errorMessageKey(e)), 'danger'),
  });
  const [confirmAll, setConfirmAll] = useState(false);
  const revokeAll = useMutation({
    mutationFn: () => api.auth.revokeAllSessions(),
    // this device is signed out too: clear it locally right away
    onSuccess: async () => { setConfirmAll(false); toast(t('account.signOutAllDone'), 'success'); await clearLocalUserData(); },
    onError: (e) => toast(t(errorMessageKey(e)), 'danger'),
  });
  const resend = useMutation({ mutationFn: () => api.auth.resendVerification(), onSuccess: () => toast(t('verify.resent'), 'success'), onError: (e) => toast(t(errorMessageKey(e)), 'danger') });

  const onSubmit = form.handleSubmit(async (v) => {
    try {
      await api.auth.changePassword(v);
      form.reset();
      toast(t('account.passwordChanged'), 'success');
    } catch (e) {
      toast(t(errorMessageKey(e)), 'danger');
    }
  });

  return (
    <Screen back title={t('account.title')} keyboard>
      {!online ? <Notice tone="warning" message={t('common.offlineAction')} /> : null}
      <Card padded={false}>
        <ListRow icon="mail" title={user?.email ?? '—'} subtitle={user?.emailVerified ? t('account.verified') : t('account.notVerified')} right={!user?.emailVerified ? <Button size="sm" variant="ghost" label={t('verify.resend')} onPress={() => resend.mutate()} loading={resend.isPending} /> : undefined} />
      </Card>
      <Section title={t('account.changePassword')}>
        <Controller control={form.control} name="currentPassword" render={({ field, fieldState }) => <TextField label={t('account.currentPassword')} secureTextEntry secureToggle autoComplete="current-password" value={field.value} onChangeText={field.onChange} onBlur={field.onBlur} error={fieldState.error?.message} />} />
        <Controller control={form.control} name="newPassword" render={({ field, fieldState }) => <TextField label={t('account.newPassword')} secureTextEntry secureToggle autoComplete="new-password" hint={t('auth.passwordHint')} value={field.value} onChangeText={field.onChange} onBlur={field.onBlur} error={fieldState.error?.message} />} />
        <Button label={t('account.changePassword')} onPress={() => onSubmit()} loading={form.formState.isSubmitting} disabled={!online} />
      </Section>
      <Section title={t('account.sessions')}>
        <QueryView query={sessions} compact>
          {(list) => (
            <Card padded={false}>
              {list.map((s) => (
                <ListRow
                  key={s.id}
                  icon="shield"
                  title={s.device ?? t('account.unknownDevice')}
                  subtitle={t('account.lastUsed', { when: formatDateTime(s.lastUsedAt ?? s.createdAt, lang) })}
                  right={s.current ? <Chip size="sm" tone="success" label={t('account.thisDevice')} /> : <IconButton icon="close" label={t('account.revoke', { device: s.device ?? t('account.unknownDevice') })} onPress={() => revoke.mutate(s.id)} />}
                />
              ))}
              {!list.length ? <Text color="textMuted" style={{ padding: 12 }}>{t('account.noSessions')}</Text> : null}
            </Card>
          )}
        </QueryView>
        <Button variant="secondary" icon="logout" label={t('account.signOutAll')} onPress={() => setConfirmAll(true)} disabled={!online} testID="account-signout-all" />
      </Section>
      <Dialog
        visible={confirmAll}
        title={t('account.signOutAllTitle')}
        message={t('account.signOutAllBody')}
        onDismiss={() => setConfirmAll(false)}
        actions={[
          { label: t('account.signOutAll'), variant: 'danger', loading: revokeAll.isPending, onPress: () => revokeAll.mutate() },
          { label: t('common.cancel'), variant: 'ghost', onPress: () => setConfirmAll(false) },
        ]}
      />
    </Screen>
  );
}
