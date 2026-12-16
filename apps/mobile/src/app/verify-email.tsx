import { useQueryClient } from '@tanstack/react-query';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator } from 'react-native';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { errorMessageKey } from '@/api/errors';
import { Button, EmptyState, Screen } from '@/components/ui';
import { useTheme } from '@/design/theme';
import { useSession } from '@/stores/session';

/** Opened from the verification e-mail: /verify-email?userId=…&token=… */
export default function VerifyEmail() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const qc = useQueryClient();
  const { userId, token } = useLocalSearchParams<{ userId?: string; token?: string }>();
  const signedIn = useSession((s) => s.status === 'signedIn');
  const [state, setState] = useState<{ status: 'pending' | 'ok' | 'error'; message?: string }>({ status: userId && token ? 'pending' : 'error', message: userId && token ? undefined : t('auth.verifyMissing') });

  useEffect(() => {
    if (!userId || !token) return;
    api.auth
      .verifyEmail({ userId, token })
      .then(() => {
        setState({ status: 'ok' });
        void qc.invalidateQueries({ queryKey: ['me'] });
      })
      .catch((e) => setState({ status: 'error', message: t(errorMessageKey(e)) }));
  }, [userId, token, t, qc]);

  return (
    <Screen title={t('auth.verifyTitle')} back={() => router.replace('/')}>
      {state.status === 'pending' ? <ActivityIndicator color={colors.primary} accessibilityLabel={t('common.loading')} /> : null}
      {state.status === 'ok' ? <EmptyState icon="check" title={t('auth.verifySuccess')} message={t('auth.verifySuccessBody')} /> : null}
      {state.status === 'error' ? <EmptyState icon="alert" title={t('auth.verifyFailed')} message={state.message} /> : null}
      {state.status !== 'pending' ? <Button label={signedIn ? t('common.continue') : t('auth.signIn')} onPress={() => router.replace(signedIn ? '/' : '/sign-in')} /> : null}
    </Screen>
  );
}
