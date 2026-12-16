import { useTranslation } from 'react-i18next';

import { LibraryList } from '@/components/shared/LibraryList';
import { Screen } from '@/components/ui';

export default function ListeningLibrary() {
  const { t } = useTranslation();
  return <Screen back title={t('library.listening')} scroll={false}><LibraryList kind="listening" /></Screen>;
}
