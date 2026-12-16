import { Platform } from 'react-native';

import { revenueCatKey } from '@/config/env';

/**
 * Native store purchases through RevenueCat, loaded lazily so web bundles and unconfigured builds never touch it.
 * The server stays authoritative: after any purchase/restore the app calls POST /subscriptions/sync.
 */
let configuredFor: string | null = null;

export const storeBillingAvailable = () => Platform.OS !== 'web' && !!revenueCatKey();

async function purchases(userId: string) {
  const key = revenueCatKey();
  if (!key || Platform.OS === 'web') throw new Error('store_unavailable');
  const mod = (await import('react-native-purchases')).default;
  if (configuredFor !== userId) {
    if (configuredFor === null) mod.configure({ apiKey: key, appUserID: userId });
    else await mod.logIn(userId);
    configuredFor = userId;
  }
  return mod;
}

export type PurchaseOutcome = 'purchased' | 'cancelled';

export async function purchaseProduct(userId: string, productId: string): Promise<PurchaseOutcome> {
  const P = await purchases(userId);
  const [product] = await P.getProducts([productId], P.PRODUCT_CATEGORY.SUBSCRIPTION);
  if (!product) throw new Error('product_not_found');
  try {
    await P.purchaseStoreProduct(product);
    return 'purchased';
  } catch (e) {
    if ((e as { userCancelled?: boolean | null }).userCancelled) return 'cancelled';
    throw e;
  }
}

export async function restoreStorePurchases(userId: string) {
  const P = await purchases(userId);
  await P.restorePurchases();
}
