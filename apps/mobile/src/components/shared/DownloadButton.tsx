import type { CefrLevel } from '@gentle/shared';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { errorMessageKey } from '@/api/errors';
import { Button, Icon, Text, toast } from '@/components/ui';
import { useTheme } from '@/design/theme';
import { downloads, useDownloadProgress, useIsOnline } from '@/features/offline';
import { formatPercent } from '@/i18n/format';
import { useLang } from '@/api/hooks';

/**
 * Save / remove a chapter for offline use. Lessons always work online without it; saving stores every lesson of the
 * chapter and its audio on the phone, so they also open without internet (results sync when the phone is back online).
 */
export function DownloadChapterButton({ courseId, chapterId, level, title }: { courseId: string; chapterId: string; level: CefrLevel; title: string }) {
  const { t } = useTranslation();
  const lang = useLang();
  const qc = useQueryClient();
  const online = useIsOnline();
  const progress = useDownloadProgress((s) => s.progress[chapterId]);
  const setProgress = useDownloadProgress((s) => s.set);
  const rec = useQuery({ queryKey: ['downloads', courseId, chapterId], queryFn: () => downloads.get(courseId, chapterId) });
  const busy = progress !== undefined;
  const { colors } = useTheme();

  if (rec.data) {
    return (
      <View style={{ gap: 6 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Icon name="downloaded" size={18} color={colors.success} />
          <Text variant="callout" weight="600" color="success" style={{ flex: 1 }}>{t('downloads.savedState')}</Text>
          <Button
            size="sm"
            variant="ghost"
            icon="trash"
            label={t('downloads.removeSaved')}
            accessibilityHint={t('downloads.removeHint')}
            onPress={async () => {
              await downloads.remove(courseId, chapterId);
              void qc.invalidateQueries({ queryKey: ['downloads'] });
              toast(t('downloads.removed'), 'info');
            }}
          />
        </View>
        <Text variant="caption" color="textMuted">{t('downloads.savedHint')}</Text>
      </View>
    );
  }
  return (
    <View style={{ gap: 6 }}>
      <Button
        size="sm"
        variant="secondary"
        icon="download"
        disabled={!online || busy}
        label={busy ? t('downloads.progress', { percent: formatPercent(progress ?? 0, lang) }) : t('downloads.download')}
        onPress={async () => {
          setProgress(chapterId, 0);
          try {
            await downloads.download(courseId, chapterId, { level, title }, (p) => setProgress(chapterId, p));
            void qc.invalidateQueries({ queryKey: ['downloads'] });
            toast(t('downloads.done'), 'success');
          } catch (e) {
            toast(t(errorMessageKey(e)), 'danger');
          } finally {
            setProgress(chapterId, null);
          }
        }}
        style={{ alignSelf: 'flex-start' }}
      />
      <Text variant="caption" color="textMuted">{online ? t('downloads.chapterHint') : t('downloads.offlineCantSave')}</Text>
    </View>
  );
}
