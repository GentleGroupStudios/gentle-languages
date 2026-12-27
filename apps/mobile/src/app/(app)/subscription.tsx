import type { SubscriptionPlanDto, SubscriptionStatusDto } from '@gentle/shared';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Linking, Platform, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { errorMessageKey } from '@/api/errors';
import { useLang, useSubscriptionStatus } from '@/api/hooks';
import { AirmailStripe, Illustration } from '@/components/brand';
import { Button, Card, Chip, Icon, Notice, QueryView, Screen, Section, Text, toast } from '@/components/ui';
import { useTheme } from '@/design/theme';
import { purchaseProduct, restoreStorePurchases, storeBillingAvailable } from '@/features/billing/store';
import { useIsOnline } from '@/features/offline';
import { formatDate } from '@/i18n/format';
import { useSession } from '@/stores/session';

/** Plans and subscription state. Sandbox mode buys test entitlements on the server; live mode uses the native stores via RevenueCat. */
export default function Subscription() {
  const { t } = useTranslation();
  const lang = useLang();
  const { colors } = useTheme();
  const qc = useQueryClient();
  const online = useIsOnline();
  const user = useSession((s) => s.me?.user);
  const status = useSubscriptionStatus();
  const plans = useQuery({ queryKey: ['subscription', 'plans', lang], queryFn: ({ signal }) => api.subscriptions.plans(lang, signal) });

  const applied = (s: SubscriptionStatusDto) => {
    qc.setQueryData(['subscription', 'me'], s);
    void qc.invalidateQueries({ queryKey: ['me'] });
    void qc.invalidateQueries({ queryKey: ['ai', 'status'] });
  };

  const buy = useMutation({
    mutationFn: async (plan: SubscriptionPlanDto) => {
      if (status.data?.mode === 'sandbox') return api.subscriptions.sandboxPurchase({ planKey: plan.key });
      const productId = Platform.OS === 'ios' ? plan.storeProductIds.ios : plan.storeProductIds.android;
      if (!productId || !user) throw new Error('product_not_found');
      const outcome = await purchaseProduct(user.id, productId);
      if (outcome === 'cancelled') return null;
      return api.subscriptions.sync();
    },
    onSuccess: (s) => { if (s) { applied(s); toast(t('subscription.purchased'), 'success'); } },
    onError: (e) => toast(e instanceof Error && e.message === 'product_not_found' ? t('subscription.productMissing') : t(errorMessageKey(e)), 'danger'),
  });
  const cancelSandbox = useMutation({ mutationFn: () => api.subscriptions.sandboxCancel(), onSuccess: (s) => { applied(s); toast(t('subscription.cancelled'), 'info'); }, onError: (e) => toast(t(errorMessageKey(e)), 'danger') });
  const restore = useMutation({
    mutationFn: async () => {
      if (storeBillingAvailable() && user) await restoreStorePurchases(user.id);
      return api.subscriptions.sync();
    },
    onSuccess: (s) => { applied(s); toast(t('subscription.restored'), 'success'); },
    onError: (e) => toast(t(errorMessageKey(e)), 'danger'),
  });

  const s = status.data;
  const sub = s?.subscription;
  const active = !!s?.entitlements.some((e) => e.key === 'premium' && e.active);
  const canBuy = online && !!s && !user?.isGuest && (s.mode === 'sandbox' || (s.mode === 'live' && storeBillingAvailable()));

  return (
    <Screen back title={t('subscription.title')} refreshing={status.isRefetching} onRefresh={() => { void status.refetch(); void plans.refetch(); }}>
      <QueryView query={status} compact>
        {(st) => (
          <>
            {st.mode === 'sandbox' ? <Notice tone="warning" icon="info" title={t('subscription.sandboxTitle')} message={t('subscription.sandboxBody')} /> : null}
            {st.mode === 'disabled' ? <Notice tone="info" message={t('subscription.disabled')} /> : null}
            {st.mode === 'live' && Platform.OS === 'web' ? <Notice tone="info" message={t('subscription.webInfo')} /> : null}
            {st.mode === 'live' && Platform.OS !== 'web' && !storeBillingAvailable() ? <Notice tone="info" message={t('subscription.storeNotConfigured')} /> : null}
            {user?.isGuest ? <Notice tone="info" message={t('subscription.guestNote')} /> : null}
            <Card tone={active ? 'accent' : 'sunken'}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <Illustration name={active ? 'tomo-proud-stamp' : 'spot-envelope'} width={active ? 80 : 60} />
                <View style={{ flex: 1, gap: 2 }}>
                  <Text variant="bodyStrong">{active ? t('subscription.premiumActive') : t('subscription.freePlan')}</Text>
                  {sub ? (
                    <Text variant="caption" color="textMuted">
                      {t(`subscription.status.${sub.status}`)}
                      {sub.renewsAt ? ` · ${t('subscription.renews', { date: formatDate(sub.renewsAt, lang) })}` : sub.expiresAt ? ` · ${t('subscription.expires', { date: formatDate(sub.expiresAt, lang) })}` : ''}
                    </Text>
                  ) : null}
                </View>
                {st.entitlements.some((e) => e.sandbox && e.active) ? <Chip size="sm" tone="warning" label={t('subscription.sandbox')} /> : null}
              </View>
            </Card>
          </>
        )}
      </QueryView>

      <Section title={t('subscription.plans')}>
        <QueryView query={plans} isEmpty={(d) => d.length === 0} empty={<Text color="textMuted">{t('subscription.noPlans')}</Text>}>
          {(list) => (
            <View style={{ gap: 12 }}>
              {list.map((p) => {
                const current = sub?.planKey === p.key && active;
                return (
                  <Card key={p.id} selected={current} padded={false}>
                    <AirmailStripe height={6} />
                    <View style={{ gap: 8, padding: 16 }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                        <Text variant="heading" style={{ flex: 1 }}>{p.title}</Text>
                        {p.trialDays ? <Chip size="sm" tone="success" label={t('subscription.trial', { count: p.trialDays })} /> : null}
                      </View>
                      <Text color="textMuted">{p.description}</Text>
                      <Text variant="stat" color="primary" style={{ fontSize: 24 }}>{p.priceDisplay ?? t(`subscription.per.${p.period}`)}</Text>
                      {p.features.map((f, i) => (
                        <View key={i} style={{ flexDirection: 'row', gap: 8 }}><Icon name="check" size={18} color={colors.success} /><Text variant="callout" style={{ flex: 1 }}>{f}</Text></View>
                      ))}
                      {current ? <Chip tone="success" label={t('subscription.current')} /> : (
                        <Button label={status.data?.mode === 'sandbox' ? t('subscription.buySandbox') : t('subscription.subscribe')} onPress={() => buy.mutate(p)} loading={buy.isPending && buy.variables?.id === p.id} disabled={!canBuy || buy.isPending} />
                      )}
                    </View>
                  </Card>
                );
              })}
            </View>
          )}
        </QueryView>
      </Section>

      {status.data?.mode === 'sandbox' && active ? <Button variant="secondary" label={t('subscription.cancelSandbox')} onPress={() => cancelSandbox.mutate()} loading={cancelSandbox.isPending} /> : null}
      {status.data?.mode === 'live' && !user?.isGuest ? <Button variant="ghost" icon="refresh" label={t('subscription.restore')} onPress={() => restore.mutate()} loading={restore.isPending} disabled={!online} /> : null}
      {status.data?.managementUrl ? <Button variant="ghost" icon="external" label={t('subscription.manage')} onPress={() => void Linking.openURL(status.data!.managementUrl!)} /> : null}
      <Text variant="caption" color="textSubtle">{t('subscription.legal')}</Text>
    </Screen>
  );
}
