import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { errorMessageKey } from '@/api/errors';
import { Button, Card, Notice, Screen, Text, TextField, toast } from '@/components/ui';
import { unregisterPushToken } from '@/features/notifications';
import { useIsOnline } from '@/features/offline';
import { clearLocalUserData } from '@/features/session/bootstrap';
import { useSession } from '@/stores/session';

/** Permanent account deletion: requires typing DELETE (and the password for email accounts). */
export default function DeleteAccount() {
  const { t } = useTranslation();
  const online = useIsOnline();
  const user = useSession((s) => s.me?.user);
  const needsPassword = !!user && !user.isGuest && !!user.email;
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);
  const word = 'DELETE';
  const ready = confirm.trim() === word && (!needsPassword || password.length > 0) && online;

  const run = async () => {
    setBusy(true);
    try {
      await unregisterPushToken().catch(() => {});
      await api.me.deleteAccount({ confirm: 'DELETE', password: needsPassword ? password : null });
      toast(t('deleteAccount.done'), 'success');
      await clearLocalUserData();
    } catch (e) {
      toast(t(errorMessageKey(e)), 'danger');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen back title={t('deleteAccount.title')} keyboard>
      <Notice tone="danger" title={t('deleteAccount.warningTitle')} message={t('deleteAccount.warning')} />
      <Card tone="sunken"><Text variant="callout">{t('deleteAccount.subscriptionNote')}</Text></Card>
      {needsPassword ? <TextField label={t('auth.password')} secureTextEntry secureToggle autoComplete="current-password" value={password} onChangeText={setPassword} /> : null}
      <TextField label={t('deleteAccount.typeConfirm', { word })} value={confirm} onChangeText={setConfirm} autoCapitalize="characters" autoCorrect={false} testID="delete-confirm" />
      {!online ? <Notice tone="warning" message={t('common.offlineAction')} /> : null}
      <Button variant="danger" icon="trash" label={t('deleteAccount.action')} onPress={run} loading={busy} disabled={!ready} />
    </Screen>
  );
}
