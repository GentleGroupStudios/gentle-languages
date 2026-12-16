import * as AppleAuthentication from 'expo-apple-authentication';
import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { Platform, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { errorMessageKey } from '@/api/errors';
import { Button, Text } from '@/components/ui';
import { env, googleClientIdForPlatform, isGoogleConfigured } from '@/config/env';
import { useTheme } from '@/design/theme';
import { completeSignIn } from '@/features/session/bootstrap';

WebBrowser.maybeCompleteAuthSession();

/** Social sign-in — each provider renders only when it is configured for this build/platform. */
export function SocialButtons() {
  const { t } = useTranslation();
  const [appleAvailable, setAppleAvailable] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    if (Platform.OS === 'ios' && env.appleSignIn) AppleAuthentication.isAvailableAsync().then(setAppleAvailable).catch(() => {});
  }, []);
  // The build must carry the client config AND the server must accept the provider's tokens.
  // If the server can't be reached, fall back to the build configuration.
  const providers = useQuery({ queryKey: ['auth', 'providers'], queryFn: ({ signal }) => api.auth.providers(signal), staleTime: 60 * 60 * 1000, retry: false });
  const google = isGoogleConfigured() && (providers.data?.google ?? true);
  const apple = appleAvailable && (providers.data?.apple ?? true);
  if (!apple && !google) return null;
  return (
    <View style={{ gap: 10 }}>
      <Divider label={t('auth.or')} />
      {apple ? <AppleButton onError={setError} /> : null}
      {google ? <GoogleButton onError={setError} /> : null}
      {error ? <Text variant="caption" color="danger" accessibilityLiveRegion="polite">{error}</Text> : null}
    </View>
  );
}

function Divider({ label }: { label: string }) {
  const { colors } = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 4 }}>
      <View style={{ flex: 1, height: 1, backgroundColor: colors.border }} />
      <Text variant="caption" color="textSubtle">{label}</Text>
      <View style={{ flex: 1, height: 1, backgroundColor: colors.border }} />
    </View>
  );
}

function AppleButton({ onError }: { onError: (m: string | null) => void }) {
  const { t } = useTranslation();
  const [busy, setBusy] = useState(false);
  return (
    <Button
      variant="secondary"
      icon="apple"
      label={t('auth.continueWithApple')}
      loading={busy}
      onPress={async () => {
        onError(null);
        setBusy(true);
        try {
          const cred = await AppleAuthentication.signInAsync({ requestedScopes: [AppleAuthentication.AppleAuthenticationScope.FULL_NAME, AppleAuthentication.AppleAuthenticationScope.EMAIL] });
          if (!cred.identityToken) throw new Error('no token');
          const name = [cred.fullName?.givenName, cred.fullName?.familyName].filter(Boolean).join(' ') || undefined;
          await api.auth.external({ provider: 'apple', idToken: cred.identityToken, displayName: name });
          await completeSignIn();
        } catch (e) {
          if ((e as { code?: string }).code !== 'ERR_REQUEST_CANCELED') onError(t(errorMessageKey(e)));
        } finally {
          setBusy(false);
        }
      }}
    />
  );
}

function GoogleButton({ onError }: { onError: (m: string | null) => void }) {
  const { t } = useTranslation();
  const clientId = googleClientIdForPlatform();
  const [request, response, promptAsync] = Google.useIdTokenAuthRequest({ clientId, webClientId: env.google.webClientId, iosClientId: env.google.iosClientId, androidClientId: env.google.androidClientId });
  const exchange = useMutation({
    mutationFn: async (idToken: string) => {
      await api.auth.external({ provider: 'google', idToken });
      await completeSignIn();
    },
    onError: (e) => onError(t(errorMessageKey(e))),
  });
  const { mutate } = exchange;
  // The auth session reports its result through `response`; exchange the Google id token once it arrives.
  useEffect(() => {
    if (response?.type !== 'success') return;
    const idToken = response.params.id_token;
    if (idToken) mutate(idToken);
  }, [response, mutate]);
  return <Button variant="secondary" icon="google" label={t('auth.continueWithGoogle')} loading={exchange.isPending} disabled={!request} onPress={() => { onError(null); void promptAsync(); }} />;
}
