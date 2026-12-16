import type { AdminDashboardDto } from '@gentle/shared-types';
import { useQuery } from '@tanstack/react-query';
import { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { DataState, StatusBadge } from '../components/ui';
import { api } from '../lib/api';

export default function Dashboard() {
  const { t } = useTranslation();
  const q = useQuery({ queryKey: ['dashboard'], queryFn: () => api<AdminDashboardDto>('/admin/dashboard'), refetchInterval: 60_000 });
  return (
    <>
      <h1>{t('nav.dashboard')}</h1>
      <DataState query={q}>
        {(d) => (
          <div className="grid">
            <section className="card"><h2>{t('dashboard.users')}</h2>
              <div className="stat">{d.users.total.toLocaleString()}</div>
              <dl className="kv">
                <dt>{t('dashboard.activeToday')}</dt><dd>{d.users.activeToday}</dd>
                <dt>{t('dashboard.active7d')}</dt><dd>{d.users.active7d}</dd>
                <dt>{t('dashboard.new7d')}</dt><dd>{d.users.new7d}</dd>
                <dt>{t('dashboard.guests')}</dt><dd>{d.users.guests}</dd>
              </dl>
            </section>
            <section className="card"><h2>{t('dashboard.enrollments')}</h2>
              <div className="stat">{d.enrollments.toLocaleString()}</div>
              <p className="muted">{t('dashboard.lessons7d')}: <strong>{d.lessonsCompleted7d}</strong></p>
            </section>
            <section className="card"><h2>{t('dashboard.content')}</h2>
              <p>{t('dashboard.lessonsAuthored', { a: d.content.lessonsAvailable, b: d.content.lessons })}</p>
              <dl className="kv">
                <dt>{t('nav.vocabulary')}</dt><dd>{d.content.vocabulary}</dd>
                <dt>{t('lessons.exercises')}</dt><dd>{d.content.exercises}</dd>
                <dt>Grammar</dt><dd>{d.content.grammar}</dd>
                <dt>Reading / Dialogues</dt><dd>{d.content.readings} / {d.content.dialogues}</dd>
              </dl>
              <div className="row" style={{ marginTop: '.5rem' }}>
                {Object.entries(d.content.byStatus).map(([s, n]) => <span key={s}><StatusBadge status={s} /> {n}</span>)}
              </div>
            </section>
            <section className="card"><h2>{t('dashboard.subscriptions')}</h2>
              <dl className="kv"><dt>Active</dt><dd>{d.subscriptions.active}</dd><dt>Trial</dt><dd>{d.subscriptions.trial}</dd><dt>Sandbox</dt><dd>{d.subscriptions.sandbox}</dd></dl>
            </section>
            <section className="card"><h2>{t('dashboard.ai')}</h2>
              <dl className="kv"><dt>{t('ai.messages')}</dt><dd>{d.ai.messagesToday}</dd><dt>Tokens</dt><dd>{d.ai.tokensToday.toLocaleString()}</dd>
                <dt>{t('dashboard.cost')}</dt><dd>${d.ai.costTodayUsd.toFixed(2)}</dd></dl>
            </section>
            <section className="card"><h2>{t('dashboard.health')}</h2>
              <dl className="kv">{Object.entries(d.health).map(([k, v]) => <Fragment key={k}><dt>{k}</dt><dd><StatusBadge status={v} /></dd></Fragment>)}</dl>
            </section>
          </div>
        )}
      </DataState>
    </>
  );
}
