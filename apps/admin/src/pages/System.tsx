import type { AdminAiUsageDto, AdminFeedbackDto, AdminSupportDto, AppSettingDto, AuditLogDto, FeatureFlagDto, Paged, SystemDiagnosticsDto } from '@gentle/shared-types';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Fragment, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { DataState, ErrorText, fmtDate, Pager, StatusBadge } from '../components/ui';
import { api, qs } from '../lib/api';

export function Flags() {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const flags = useQuery({ queryKey: ['flags'], queryFn: () => api<FeatureFlagDto[]>('/admin/feature-flags') });
  const set = useMutation({
    mutationFn: (f: FeatureFlagDto) => api(`/admin/feature-flags/${encodeURIComponent(f.key)}`, { method: 'PUT', body: { enabled: f.enabled, description: f.description } }),
    onSuccess: () => void qc.invalidateQueries({ queryKey: ['flags'] }),
  });
  return (
    <>
      <h1>{t('nav.flags')}</h1>
      <DataState query={flags} isEmpty={(f) => f.length === 0}>
        {(f) => (
          <table>
            <thead><tr><th>{t('settings.key')}</th><th>{t('flags.description')}</th><th>{t('flags.enabled')}</th><th>{t('common.updated')}</th></tr></thead>
            <tbody>{f.map((x) => (
              <tr key={x.key}><td><code>{x.key}</code></td><td>{x.description}</td>
                <td><input type="checkbox" aria-label={x.key} checked={x.enabled} disabled={set.isPending} onChange={(e) => set.mutate({ ...x, enabled: e.target.checked })} /></td>
                <td className="small">{fmtDate(x.updatedAt)}</td></tr>))}
            </tbody>
          </table>
        )}
      </DataState>
      <ErrorText error={set.error} />
    </>
  );
}

export function Settings() {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const [key, setKey] = useState('');
  const [value, setValue] = useState('');
  const [description, setDescription] = useState('');
  const settings = useQuery({ queryKey: ['settings'], queryFn: () => api<AppSettingDto[]>('/admin/settings') });
  const save = useMutation({
    mutationFn: () => api(`/admin/settings/${encodeURIComponent(key)}`, { method: 'PUT', body: { value, description: description || null } }),
    onSuccess: () => { setKey(''); setValue(''); setDescription(''); void qc.invalidateQueries({ queryKey: ['settings'] }); },
  });
  return (
    <>
      <h1>{t('nav.settings')}</h1>
      <p className="muted">{t('settings.secretWarning')}</p>
      <DataState query={settings} isEmpty={(s) => s.length === 0}>
        {(s) => (
          <table>
            <thead><tr><th>{t('settings.key')}</th><th>{t('settings.value')}</th><th>{t('flags.description')}</th><th>{t('common.updated')}</th></tr></thead>
            <tbody>{s.map((x) => (
              <tr key={x.key}><td><button type="button" className="ghost" onClick={() => { setKey(x.key); setValue(x.value); setDescription(x.description ?? ''); }}><code>{x.key}</code></button></td>
                <td><code>{x.value}</code></td><td>{x.description}</td><td className="small">{fmtDate(x.updatedAt)}</td></tr>))}
            </tbody>
          </table>
        )}
      </DataState>
      <form className="card toolbar" style={{ marginTop: '1rem' }} onSubmit={(e) => { e.preventDefault(); save.mutate(); }}>
        <strong style={{ width: '100%' }}>{t('settings.add')}</strong>
        <label className="field"><span>{t('settings.key')}</span><input required value={key} onChange={(e) => setKey(e.target.value)} /></label>
        <label className="field"><span>{t('settings.value')}</span><input required value={value} onChange={(e) => setValue(e.target.value)} /></label>
        <label className="field"><span>{t('flags.description')}</span><input value={description} onChange={(e) => setDescription(e.target.value)} /></label>
        <button type="submit" disabled={save.isPending}>{t('common.save')}</button>
        <ErrorText error={save.error} />
      </form>
    </>
  );
}

export function Audit() {
  const { t } = useTranslation();
  const [page, setPage] = useState(1);
  const [action, setAction] = useState('');
  const logs = useQuery({ queryKey: ['audit', page, action], queryFn: () => api<Paged<AuditLogDto>>(`/admin/audit-logs${qs({ page, pageSize: 50, action })}`) });
  return (
    <>
      <h1>{t('nav.audit')}</h1>
      <div className="toolbar"><label className="field"><span>{t('audit.action')}</span><input value={action} onChange={(e) => { setAction(e.target.value); setPage(1); }} /></label></div>
      <DataState query={logs} isEmpty={(l) => l.items.length === 0}>
        {(l) => (
          <>
            <div className="table-wrap"><table>
              <thead><tr><th>{t('audit.at')}</th><th>{t('audit.user')}</th><th>{t('audit.action')}</th><th>{t('audit.entity')}</th><th>{t('audit.details')}</th><th>{t('audit.ip')}</th></tr></thead>
              <tbody>{l.items.map((x) => (
                <tr key={x.id}><td className="small">{fmtDate(x.at)}</td><td className="small">{x.userEmail ?? x.userId ?? '—'}</td><td><code>{x.action}</code></td>
                  <td className="small">{x.entityType} {x.entityId}</td><td><pre className="small">{x.details}</pre></td><td className="small">{x.ip}</td></tr>))}
              </tbody>
            </table></div>
            <Pager page={l.page} pageSize={l.pageSize} total={l.totalCount} onPage={setPage} />
          </>
        )}
      </DataState>
    </>
  );
}

export function Inbox() {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const feedback = useQuery({ queryKey: ['feedback'], queryFn: () => api<Paged<AdminFeedbackDto>>('/admin/feedback?pageSize=100') });
  const support = useQuery({ queryKey: ['support'], queryFn: () => api<Paged<AdminSupportDto>>('/admin/support?pageSize=100') });
  const setStatus = useMutation({
    mutationFn: ({ kind, id, status }: { kind: 'feedback' | 'support'; id: string; status: string }) => api(`/admin/${kind}/${id}`, { method: 'PUT', body: { status } }),
    onSuccess: () => void qc.invalidateQueries({ queryKey: ['feedback'] }).then(() => qc.invalidateQueries({ queryKey: ['support'] })),
  });
  return (
    <>
      <h1>{t('nav.inbox')}</h1>
      <h2>{t('inbox.support')}</h2>
      <DataState query={support} isEmpty={(s) => s.items.length === 0}>
        {(s) => (
          <div className="table-wrap"><table>
            <thead><tr><th>{t('audit.at')}</th><th>{t('inbox.from')}</th><th>{t('inbox.subject')}</th><th>{t('inbox.message')}</th><th>{t('common.status')}</th></tr></thead>
            <tbody>{s.items.map((x) => (
              <tr key={x.id}><td className="small">{fmtDate(x.createdAt)}</td><td className="small">{x.email ?? x.userId ?? '—'}</td><td>{x.subject}</td><td><pre className="small">{x.message}</pre></td>
                <td><select aria-label="status" value={x.status} onChange={(e) => setStatus.mutate({ kind: 'support', id: x.id, status: e.target.value })}>
                  {['open', 'answered', 'closed'].map((o) => <option key={o}>{o}</option>)}</select></td></tr>))}
            </tbody>
          </table></div>
        )}
      </DataState>
      <h2>{t('inbox.feedback')}</h2>
      <DataState query={feedback} isEmpty={(f) => f.items.length === 0}>
        {(f) => (
          <div className="table-wrap"><table>
            <thead><tr><th>{t('audit.at')}</th><th>{t('common.type')}</th><th>{t('inbox.message')}</th><th>{t('common.status')}</th></tr></thead>
            <tbody>{f.items.map((x) => (
              <tr key={x.id}><td className="small">{fmtDate(x.createdAt)}</td><td>{x.type}</td><td><pre className="small">{x.message}</pre></td>
                <td><select aria-label="status" value={x.status} onChange={(e) => setStatus.mutate({ kind: 'feedback', id: x.id, status: e.target.value })}>
                  {['new', 'triaged', 'closed'].map((o) => <option key={o}>{o}</option>)}</select></td></tr>))}
            </tbody>
          </table></div>
        )}
      </DataState>
      <ErrorText error={setStatus.error} />
    </>
  );
}

export function AiUsage() {
  const { t } = useTranslation();
  const [days, setDays] = useState(30);
  const usage = useQuery({ queryKey: ['ai-usage', days], queryFn: () => api<AdminAiUsageDto[]>(`/admin/ai/usage?days=${days}`) });
  return (
    <>
      <h1>{t('nav.ai')}</h1>
      <div className="toolbar"><label className="field inline"><span>{t('ai.days')}</span>
        <select value={days} onChange={(e) => setDays(Number(e.target.value))}>{[7, 30, 90, 365].map((d) => <option key={d} value={d}>{d}</option>)}</select></label></div>
      <DataState query={usage} isEmpty={(u) => u.length === 0}>
        {(u) => {
          const total = u.reduce((a, x) => ({ m: a.m + x.messages, c: a.c + x.costUsd }), { m: 0, c: 0 });
          return (
            <>
              <p>{t('ai.messages')}: <strong>{total.m}</strong> · {t('ai.cost')}: <strong>${total.c.toFixed(2)}</strong></p>
              <table>
                <thead><tr><th>{t('ai.date')}</th><th>{t('ai.messages')}</th><th>{t('ai.input')}</th><th>{t('ai.output')}</th><th>{t('ai.cost')}</th><th>{t('ai.users')}</th></tr></thead>
                <tbody>{u.map((x) => <tr key={x.date}><td>{x.date}</td><td>{x.messages}</td><td>{x.inputTokens.toLocaleString()}</td><td>{x.outputTokens.toLocaleString()}</td><td>${x.costUsd.toFixed(2)}</td><td>{x.users}</td></tr>)}</tbody>
              </table>
            </>
          );
        }}
      </DataState>
    </>
  );
}

export function SystemPage() {
  const { t } = useTranslation();
  const sys = useQuery({ queryKey: ['system'], queryFn: () => api<SystemDiagnosticsDto>('/admin/system') });
  const kv = (o: Record<string, string>) => Object.entries(o).map(([k, v]) => <Fragment key={k}><dt>{k}</dt><dd><code>{v}</code></dd></Fragment>);
  return (
    <>
      <h1>{t('nav.system')}</h1>
      <DataState query={sys}>
        {(s) => (
          <div className="grid">
            <section className="card"><dl className="kv">
              <dt>{t('system.environment')}</dt><dd>{s.environment}</dd><dt>{t('system.version')}</dt><dd>{s.version}</dd>
              <dt>{t('system.framework')}</dt><dd>{s.framework}</dd><dt>{t('system.serverTime')}</dt><dd>{fmtDate(s.serverTime)}</dd>
              <dt>{t('system.database')}</dt><dd><StatusBadge status={s.databaseReachable ? 'healthy' : 'unhealthy'} /> {s.databaseReachable ? t('system.reachable') : t('system.unreachable')}</dd>
              <dt>{t('system.pending')}</dt><dd>{s.pendingMigrations.length ? s.pendingMigrations.join(', ') : t('system.none')}</dd>
            </dl></section>
            <section className="card"><h2 style={{ marginTop: 0 }}>{t('system.providers')}</h2><dl className="kv">{kv(s.providers)}</dl></section>
            <section className="card"><h2 style={{ marginTop: 0 }}>{t('system.available')}</h2><dl className="kv">{kv(s.contentVersions)}</dl>
              <h2>{t('system.imported')}</h2><dl className="kv">{kv(s.importedContentVersions)}</dl></section>
          </div>
        )}
      </DataState>
    </>
  );
}
