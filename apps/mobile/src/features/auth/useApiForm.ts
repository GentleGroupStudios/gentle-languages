import { useState } from 'react';
import type { FieldValues, Path, UseFormSetError } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { ApiError, errorMessageKey } from '@/api/errors';

/** Maps API Problem Details onto form fields; returns a general message for everything else. */
export function useApiFormError<T extends FieldValues>(setError: UseFormSetError<T>, fields: (keyof T & string)[]) {
  const { t } = useTranslation();
  const [formError, setFormError] = useState<string | null>(null);
  const handle = (e: unknown) => {
    setFormError(null);
    if (e instanceof ApiError && e.code === 'validation_failed') {
      let mapped = false;
      for (const [k, msgs] of Object.entries(e.fieldErrors)) {
        if (fields.includes(k as keyof T & string)) {
          setError(k as Path<T>, { message: msgs[0] });
          mapped = true;
        }
      }
      if (mapped) return;
    }
    setFormError(t(errorMessageKey(e)));
  };
  return { formError, setFormError, handle };
}
