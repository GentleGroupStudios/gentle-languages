import type { ErrorBoundaryProps } from 'expo-router';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Button, EmptyState } from '@/components/ui';
import { useTheme } from '@/design/theme';

/** Last-resort boundary for render errors in a route. */
export function ErrorBoundary({ retry }: ErrorBoundaryProps) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: colors.background, justifyContent: 'center', padding: 24 }}>
      <EmptyState icon="alert" title={t('errors.crashTitle')} message={t('errors.crashMessage')} />
      <Button label={t('common.retry')} onPress={retry} />
    </View>
  );
}
