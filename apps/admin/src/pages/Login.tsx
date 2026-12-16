import { zodResolver } from '@hookform/resolvers/zod';
import type { AuthResponse } from '@gentle/shared-types';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { api, ApiError } from '../lib/api';
import { hasRole, STAFF, useAuth } from '../lib/auth';

const schema = z.object({ email: z.string().email(), password: z.string().min(1) });
type Form = z.infer<typeof schema>;

export default function Login() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const set = useAuth((s) => s.set);
  const [error, setError] = useState<string | null>(null);
  const { register, handleSubmit, formState } = useForm<Form>({ resolver: zodResolver(schema) });

  const onSubmit = handleSubmit(async (values) => {
    setError(null);
    try {
      const res = await api<AuthResponse>('/auth/login', { body: values });
      if (!hasRole(res.user, STAFF)) {
        await api('/auth/logout', { method: 'POST', body: {} });
        setError(t('login.notStaff'));
        return;
      }
      set(res);
      navigate('/');
    } catch (e) {
      setError(e instanceof ApiError && e.status === 401 ? t('login.invalid') : e instanceof Error ? e.message : t('common.error'));
    }
  });

  return (
    <form className="login card" onSubmit={onSubmit} noValidate>
      <h1>{t('appName')}</h1>
      <label className="field"><span>{t('login.email')}</span>
        <input type="email" autoComplete="username" {...register('email')} aria-invalid={!!formState.errors.email} />
      </label>
      <label className="field"><span>{t('login.password')}</span>
        <input type="password" autoComplete="current-password" {...register('password')} aria-invalid={!!formState.errors.password} />
      </label>
      {error && <p className="error-text" role="alert">{error}</p>}
      <button type="submit" disabled={formState.isSubmitting}>{t('login.submit')}</button>
    </form>
  );
}
