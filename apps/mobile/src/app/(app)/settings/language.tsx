import type { LanguageCode } from '@gentle/shared';
import { useTranslation } from 'react-i18next';

import { useUpdateSettings } from '@/api/hooks';
import { Notice, Screen } from '@/components/ui';
import { LanguagePicker } from '@/components/shared/LanguagePicker';
import { useSettings } from '@/stores/preferences';

/** Interface language — independent of each course's instruction language. */
export default function LanguageSettings() {
  const { t } = useTranslation();
  const s = useSettings();
  const update = useUpdateSettings();
  return (
    <Screen back title={t('settings.interfaceLanguage')}>
      <Notice tone="info" message={t('settings.interfaceLanguageNote')} />
      <LanguagePicker label={t('settings.interfaceLanguage')} value={s.interfaceLanguage} onChange={(v: LanguageCode) => update.mutate({ interfaceLanguage: v })} />
    </Screen>
  );
}
