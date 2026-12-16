import { useTranslation } from 'react-i18next';

import { LibraryList } from '@/components/shared/LibraryList';
import { Screen } from '@/components/ui';

export default function ReadingLibrary() {
  const { t } = useTranslation();
  return <Screen back title={t('library.reading')} scroll={false}><LibraryList kind="reading" /></Screen>;
}
