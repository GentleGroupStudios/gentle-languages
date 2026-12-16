import type { CefrLevel } from '@gentle/shared';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';

import { errorMessageKey, isApiError } from '@/api/errors';
import { Button, toast } from '@/components/ui';
import { downloads, useDownloadProgress, useIsOnline } from '@/features/offline';
import { formatPercent } from '@/i18n/format';
import { useLang } from '@/api/hooks';

/** Download / remove a chapter package for offline use. */
export function DownloadChapterButton({ courseId, chapterId, level, title }: { courseId: string; chapterId: string; level: CefrLevel; title: string }) {
  const { t } = useTranslation();
  const lang = useLang();
  const qc = useQueryClient();
  const online = useIsOnline();
  const progress = useDownloadProgress((s) => s.progress[chapterId]);
  const setProgress = useDownloadProgress((s) => s.set);
  const rec = useQuery({ queryKey: ['downloads', courseId, chapterId], queryFn: () => downloads.get(courseId, chapterId) });
  const busy = progress !== undefined;

  if (rec.data) {
    return (
      <Button
        size="sm"
        variant="soft"
        icon="downloaded"
        label={t('downloads.downloaded')}
        accessibilityHint={t('downloads.removeHint')}
        onPress={async () => {
          await downloads.remove(courseId, chapterId);
          void qc.invalidateQueries({ queryKey: ['downloads'] });
          toast(t('downloads.removed'), 'info');
        }}
      />
    );
  }
  return (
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
          toast(isApiError(e, 'premium_required') ? t('downloads.premiumRequired') : t(errorMessageKey(e)), 'danger');
        } finally {
          setProgress(chapterId, null);
        }
      }}
    />
  );
}
