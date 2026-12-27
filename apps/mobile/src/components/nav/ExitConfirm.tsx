import { router, usePathname } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { BackHandler, Platform } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Dialog } from '@/components/ui';

/**
 * Android: hardware/gesture back on the Home tab asks before leaving the app instead of closing it at once.
 * It only acts when Home ('/') is showing and there is nothing to go back to, so back keeps its normal meaning
 * everywhere else. (Registered on mount, not on focus: right after onboarding the Home screen is shown without a
 * focus event, and a focus-based listener never ran there.)
 */
export function ExitConfirm() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const path = useRef(pathname);
  useEffect(() => {
    path.current = pathname;
  }, [pathname]);

  useEffect(() => {
    if (Platform.OS !== 'android') return undefined;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (path.current !== '/' || router.canGoBack()) return false;
      setOpen(true);
      return true;
    });
    return () => sub.remove();
  }, []);

  if (Platform.OS !== 'android') return null;
  return (
    <Dialog
      visible={open}
      title={t('home.exitTitle')}
      onDismiss={() => setOpen(false)}
      actions={[
        { label: t('home.exitStay'), onPress: () => setOpen(false) },
        { label: t('home.exitLeave'), variant: 'ghost', onPress: () => { setOpen(false); BackHandler.exitApp(); } },
      ]}
    />
  );
}
