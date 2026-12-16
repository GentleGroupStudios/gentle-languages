import type { TFunction } from 'i18next';
import { z } from 'zod';

export const emailSchema = (t: TFunction) => z.string().trim().min(1, t('validation.required')).email(t('validation.email'));
export const passwordSchema = (t: TFunction) =>
  z.string().min(8, t('validation.passwordMin', { count: 8 })).regex(/[A-Za-zÀ-ž]/, t('validation.passwordLetter')).regex(/\d/, t('validation.passwordDigit'));
export const nameSchema = (t: TFunction) => z.string().trim().min(1, t('validation.required')).max(60, t('validation.maxLength', { count: 60 }));

export const signInSchema = (t: TFunction) => z.object({ email: emailSchema(t), password: z.string().min(1, t('validation.required')) });
export const registerSchema = (t: TFunction) =>
  z.object({
    displayName: nameSchema(t),
    email: emailSchema(t),
    password: passwordSchema(t),
    acceptTerms: z.boolean().refine((v) => v, t('validation.acceptTerms')),
  });
