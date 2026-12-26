import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { errorMessageKey, isApiError, isNetworkError } from '@/api/errors';
import { useTheme } from '@/design/theme';
import { Button } from './Button';
import { Icon, type IconName } from './Icon';
import { Text } from './Text';

interface EmptyProps {
  icon?: IconName;
  title: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
  compact?: boolean;
}

export function EmptyState({ icon = 'leaf', title, message, actionLabel, onAction, compact }: EmptyProps) {
  const { colors, radius } = useTheme();
  return (
    <View style={{ alignItems: 'center', paddingVertical: compact ? 20 : 40, paddingHorizontal: 24, gap: 12 }}>
      <View style={{ width: 64, height: 64, borderRadius: radius.pill, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={icon} size={30} color={colors.primary} />
      </View>
      <Text variant="heading" align="center" accessibilityRole="header">{title}</Text>
      {message ? <Text color="textMuted" align="center" style={{ maxWidth: 420 }}>{message}</Text> : null}
      {actionLabel && onAction ? <Button label={actionLabel} onPress={onAction} variant="soft" /> : null}
    </View>
  );
}

interface ErrorProps {
  error: unknown;
  onRetry?: () => void;
  compact?: boolean;
  title?: string;
}

/** Friendly error with retry; distinguishes offline, not-found, premium and server failures. */
export function ErrorState({ error, onRetry, compact, title }: ErrorProps) {
  const { t } = useTranslation();
  const offline = isNetworkError(error);
  const notFound = isApiError(error) && error.status === 404;
  const icon: IconName = offline ? 'offline' : notFound ? 'search' : 'alert';
  const heading = title ?? (offline ? t('errors.offlineTitle') : notFound ? t('errors.notFoundTitle') : t('errors.title'));
  return (
    <View accessibilityLiveRegion="polite">
      <EmptyState icon={icon} title={heading} message={t(errorMessageKey(error))} actionLabel={onRetry ? t('common.retry') : undefined} onAction={onRetry} compact={compact} />
    </View>
  );
}

/** Inline notice banner (info / warning / success / danger). */
export function Notice({ tone = 'info', icon, title, message, action }: { tone?: 'info' | 'warning' | 'success' | 'danger'; icon?: IconName; title?: string; message: React.ReactNode; action?: React.ReactNode }) {
  const { colors, radius } = useTheme();
  const map = { info: [colors.infoSoft, colors.info], warning: [colors.warningSoft, colors.warning], success: [colors.successSoft, colors.success], danger: [colors.dangerSoft, colors.danger] } as const;
  const [bg, fg] = map[tone];
  return (
    <View style={{ flexDirection: 'row', gap: 10, backgroundColor: bg, borderRadius: radius.md, padding: 12, alignItems: 'flex-start' }} accessibilityRole={tone === 'danger' ? 'alert' : undefined}>
      <Icon name={icon ?? (tone === 'success' ? 'check' : tone === 'info' ? 'info' : 'alert')} size={20} color={fg} />
      <View style={{ flex: 1, gap: 2 }}>
        {title ? <Text variant="bodyStrong" color={fg}>{title}</Text> : null}
        <Text variant="callout" color="text">{message}</Text>
        {action}
      </View>
    </View>
  );
}
