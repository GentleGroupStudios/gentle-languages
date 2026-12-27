import type { ErrorBoundaryProps } from 'expo-router';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { PaperBackground } from '@/components/brand/Paper';
import { Button, EmptyState } from '@/components/ui';
import { useTheme } from '@/design/theme';

/** Last-resort boundary for render errors in a route. */
export function ErrorBoundary({ retry }: ErrorBoundaryProps) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: colors.background, justifyContent: 'center', padding: 24 }}>
      <PaperBackground />
      <View style={{ width: '100%', maxWidth: 480, alignSelf: 'center' }}>
        <EmptyState icon="alert" title={t('errors.crashTitle')} message={t('errors.crashMessage')} />
        <Button label={t('common.retry')} icon="refresh" onPress={retry} />
      </View>
    </View>
  );
}
