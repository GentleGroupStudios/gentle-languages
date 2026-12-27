import { useMutation } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';

import { PageIntro } from '@/components/brand';
import { api } from '@/api';
import { errorMessageKey } from '@/api/errors';
import { Button, Notice, Screen, toast } from '@/components/ui';
import { saveExport } from '@/features/export/saveExport';
import { useIsOnline } from '@/features/offline';

/** GDPR data export: downloads the server-generated JSON (share sheet on native, file download on web). */
export default function ExportData() {
  const { t } = useTranslation();
  const online = useIsOnline();
  const run = useMutation({
    mutationFn: async () => {
      const content = await api.me.exportData();
      return saveExport(content, `gentle-languages-export-${new Date().toISOString().slice(0, 10)}.json`);
    },
    onSuccess: (r) => toast(r === 'shared' ? t('export.shared') : t('export.saved'), 'success'),
    onError: (e) => toast(t(errorMessageKey(e)), 'danger'),
  });
  return (
    <Screen back title={t('export.title')}>
      <PageIntro art="spot-envelope" lead={t('export.body')} />
      {!online ? <Notice tone="warning" message={t('common.offlineAction')} /> : null}
      <Button icon="download" label={t('export.action')} onPress={() => run.mutate()} loading={run.isPending} disabled={!online} />
    </Screen>
  );
}
