import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { errorMessageKey, isApiError, isNetworkError } from '@/api/errors';
import { Illustration, isCharacterArt, type IllustrationName } from '@/components/brand/Illustration';
import { useTheme } from '@/design/theme';
import { Button } from './Button';
import { Icon, type IconName } from './Icon';
import { Text } from './Text';

/** Which picture tells an empty/error story for a given icon (callers keep passing the icon they always passed). */
const ART_FOR_ICON: Partial<Record<IconName, IllustrationName>> = {
  offline: 'tomo-offline',
  search: 'tomo-search-map',
  alert: 'tomo-oops',
  warning: 'tomo-oops',
  check: 'tomo-proud-stamp',
  leaf: 'tomo-sleep-mailbag',
  cards: 'tomo-sleep-mailbag',
  practice: 'spot-mailbag',
  download: 'spot-mailbag',
  downloaded: 'spot-mailbag',
  tutor: 'tomo-head-badge',
  chat: 'tomo-head-badge',
  globe: 'spot-map',
  explore: 'spot-map',
  trophy: 'spot-stamp',
  star: 'spot-stamp',
  layers: 'spot-letter',
  book: 'spot-letter',
  pen: 'spot-letter',
  history: 'spot-envelope',
  mail: 'spot-envelope',
  headphones: 'spot-postcard',
  mic: 'tomo-think',
  bookmark: 'spot-letter',
  heart: 'spot-postcard',
};

interface EmptyProps {
  icon?: IconName;
  /** overrides the picture chosen from `icon` */
  illustration?: IllustrationName;
  title: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
  compact?: boolean;
}

export function EmptyState({ icon = 'leaf', illustration, title, message, actionLabel, onAction, compact }: EmptyProps) {
  const { colors, radius } = useTheme();
  const art = illustration ?? ART_FOR_ICON[icon];
  const character = art ? isCharacterArt(art) && art !== 'tomo-head-badge' : false;
  const width = art ? (character ? (compact ? 130 : 180) : compact ? 76 : 104) : 0;
  return (
    <View style={{ alignItems: 'center', paddingVertical: compact ? 16 : 32, paddingHorizontal: 24, gap: 12 }}>
      {art ? (
        <Illustration name={art} width={width} />
      ) : (
        <View style={{ width: 64, height: 64, borderRadius: radius.pill, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name={icon} size={30} color={colors.primary} />
        </View>
      )}
      <Text variant="heading" align="center" accessibilityRole="header" style={{ maxWidth: 440 }}>{title}</Text>
      {message ? <Text color="textMuted" align="center" style={{ maxWidth: 420 }}>{message}</Text> : null}
      {actionLabel && onAction ? <Button label={actionLabel} onPress={onAction} variant="primary" style={{ marginTop: 4 }} /> : null}
    </View>
  );
}

interface ErrorProps {
  error: unknown;
  onRetry?: () => void;
  compact?: boolean;
  title?: string;
}

/** Friendly error with retry; distinguishes offline, not-found, premium and server failures. Tomo trips, never scolds. */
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

/** Inline notice: a small paper slip with a tinted margin (info / warning / success / danger). */
export function Notice({ tone = 'info', icon, title, message, action }: { tone?: 'info' | 'warning' | 'success' | 'danger'; icon?: IconName; title?: string; message: React.ReactNode; action?: React.ReactNode }) {
  const { colors, radius } = useTheme();
  const map = { info: [colors.infoSoft, colors.info], warning: [colors.highlightSoft, colors.warning], success: [colors.successSoft, colors.success], danger: [colors.dangerSoft, colors.danger] } as const;
  const [bg, fg] = map[tone];
  return (
    <View
      style={{ flexDirection: 'row', gap: 12, backgroundColor: bg, borderRadius: radius.lg, paddingVertical: 12, paddingHorizontal: 14, alignItems: 'flex-start', borderWidth: 1, borderColor: fg + '33', borderBottomWidth: 3, borderBottomColor: fg + '55' }}
      accessibilityRole={tone === 'danger' ? 'alert' : undefined}>
      <Icon name={icon ?? (tone === 'success' ? 'check' : tone === 'info' ? 'info' : 'alert')} size={20} color={fg} />
      <View style={{ flex: 1, gap: 2 }}>
        {title ? <Text variant="bodyStrong" color={fg}>{title}</Text> : null}
        <Text variant="callout" color="text">{message}</Text>
        {action}
      </View>
    </View>
  );
}
