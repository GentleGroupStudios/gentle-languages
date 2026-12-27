import { useTranslation } from 'react-i18next';

import { AllPairsNote, NativeLanguageChooser } from '@/components/shared/NativeLanguagePicker';
import { useCoursePairSwitch } from '@/components/shared/NativeLanguageSwitch';
import { Notice, Screen } from '@/components/ui';

/**
 * Native language = app language + language of explanations. Changing it switches the UI at once and offers to
 * continue the current target language via the new native language (another course pair; each keeps its progress).
 */
export default function NativeLanguageSettings() {
  const { t } = useTranslation();
  const pair = useCoursePairSwitch();

  return (
    <Screen back title={t('settings.nativeLanguage')}>
      <Notice tone="info" message={t('settings.nativeLanguageNote')} />
      {pair.error ? <Notice tone="danger" message={pair.error} /> : null}
      <NativeLanguageChooser label={t('settings.nativeLanguage')} onChosen={pair.onNativeChosen} />
      <AllPairsNote from={null} text={t('onboarding.allPairs')} />
      {pair.dialog}
    </Screen>
  );
}
