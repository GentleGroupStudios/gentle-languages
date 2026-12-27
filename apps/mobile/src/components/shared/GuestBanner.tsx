import { router } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { Button, Notice } from '@/components/ui';
import { useSession } from '@/stores/session';

/** Nudges guests to save progress, and registered users to verify their e-mail. */
export function AccountBanner() {
  const { t } = useTranslation();
  const user = useSession((s) => s.user);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  if (!user) return null;
  if (user.isGuest) {
    return <Notice tone="info" icon="userPlus" title={t('guest.bannerTitle')} message={t('guest.bannerBody')} action={<Button size="sm" variant="ghost" label={t('guest.createAccount')} onPress={() => router.push('/upgrade')} style={{ alignSelf: 'flex-start', marginLeft: -14 }} />} />;
  }
  if (!user.emailVerified) {
    return (
      <Notice
        tone="warning"
        icon="mail"
        title={t('auth.verifyBannerTitle')}
        message={sent ? t('auth.verifySent') : t('auth.verifyBannerBody', { email: user.email ?? '' })}
        action={sent ? undefined : <Button size="sm" variant="ghost" loading={busy} label={t('auth.resendVerification')} style={{ alignSelf: 'flex-start', marginLeft: -14 }} onPress={async () => { setBusy(true); try { await api.auth.resendVerification(); setSent(true); } catch { /* shown as unchanged */ } finally { setBusy(false); } }} />}
      />
    );
  }
  return null;
}
