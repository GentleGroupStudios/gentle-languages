import type { LanguageCode } from '@gentle/shared';
import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { errorMessageKey } from '@/api/errors';
import { applyMe, useActiveCourse } from '@/api/hooks';
import { Dialog, toast } from '@/components/ui';
import { LANGUAGES } from '@/config/languages';
import i18n from '@/i18n';
import { useSession } from '@/stores/session';

/**
 * After the native language changed: offer to continue the current target language explained in the new native
 * language (another course pair; each pair keeps its own progress). Used by Settings → Native language and by Courses.
 */
export function useCoursePairSwitch() {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const me = useSession((s) => s.me);
  const { enrollment, target, instruction } = useActiveCourse();
  const [offer, setOffer] = useState<LanguageCode | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /** call with the newly chosen native language */
  const onNativeChosen = (l: LanguageCode) => {
    // not possible when the new native language IS the target, nothing to offer when it did not change
    if (target && instruction && l !== instruction && l !== target) setOffer(l);
  };

  const switchPair = async (native: LanguageCode) => {
    if (!enrollment || !target) return;
    setBusy(true);
    setError(null);
    try {
      const courseId = `${target}-${native}`;
      const existing = me?.enrollments.find((e) => e.courseId === courseId);
      const en = existing ?? (await api.courses.enroll(courseId, enrollment.currentLevel));
      await api.courses.activate(en.id);
      applyMe(await api.me.get());
      void qc.invalidateQueries();
      // the UI may already be in the new language, but this render still has the old t: use i18n directly
      toast(i18n.t('settings.switchCourseDone', { target: LANGUAGES[target].nativeName, language: LANGUAGES[native].nativeName }), 'success');
      setOffer(null);
    } catch (e) {
      setError(t(errorMessageKey(e)));
    } finally {
      setBusy(false);
    }
  };

  const dialog = (
    <Dialog
      visible={!!offer && !!target}
      title={offer && target ? t('settings.switchCourseTitle', { target: LANGUAGES[target].nativeName, language: LANGUAGES[offer].nativeName }) : ''}
      message={offer && target && instruction ? t('settings.switchCourseBody', { target: LANGUAGES[target].nativeName, old: LANGUAGES[instruction].nativeName, language: LANGUAGES[offer].nativeName }) : ''}
      onDismiss={() => setOffer(null)}
      actions={[
        { label: offer ? t('settings.switchCourseYes', { language: LANGUAGES[offer].nativeName }) : '', loading: busy, onPress: () => { if (offer) void switchPair(offer); } },
        { label: t('settings.switchCourseKeep'), variant: 'ghost', onPress: () => setOffer(null) },
      ]}
    />
  );

  return { onNativeChosen, dialog, error };
}
