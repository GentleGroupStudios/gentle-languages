import type { AdminUserDto, Paged, Role } from '@gentle/shared-types';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { DataState, ErrorText, fmtDate, Pager, Select } from '../components/ui';
import { api, qs } from '../lib/api';
import { useAuth } from '../lib/auth';

const ROLES: Role[] = ['User', 'ContentCreator', 'Translator', 'Reviewer', 'Administrator', 'SuperAdministrator'];

export default function Users() {
  const { t } = useTranslation();
  const [q, setQ] = useState('');
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<string | null>(null);
  const list = useQuery({
    queryKey: ['users', search, role, page],
    queryFn: () => api<Paged<AdminUserDto>>(`/admin/users${qs({ q: search, role, page, pageSize: 50 })}`),
  });

  return (
    <>
      <h1>{t('nav.users')}</h1>
      <form className="toolbar" onSubmit={(e) => { e.preventDefault(); setSearch(q); setPage(1); }}>
        <label className="field"><span>{t('common.search')}</span><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="email / name" /></label>
        <Select label={t('users.roles')} value={role} onChange={(v) => { setRole(v); setPage(1); }} options={ROLES} allLabel={t('common.all')} />
        <button type="submit">{t('common.search')}</button>
      </form>
      <div className="split">
        <DataState query={list} isEmpty={(d) => d.items.length === 0}>
          {(d) => (
            <div>
              <div className="table-wrap"><table>
                <thead><tr><th>Email</th><th>Name</th><th>{t('users.roles')}</th><th>{t('users.xp')}</th><th>{t('users.lastActive')}</th></tr></thead>
                <tbody>{d.items.map((u) => (
                  <tr key={u.id}>
                    <td><button type="button" className="ghost" onClick={() => setSelected(u.id)}>{u.email ?? t('users.guest')}</button>
                      {u.suspended && <span className="badge badge-unhealthy"> {t('users.suspended')}</span>}
                      {u.premium && <span className="badge badge-published"> {t('users.premium')}</span>}</td>
                    <td>{u.displayName}</td><td className="small">{u.roles.join(', ')}</td><td>{u.xp}</td><td className="small">{fmtDate(u.lastActiveAt)}</td>
                  </tr>))}
                </tbody>
              </table></div>
              <Pager page={d.page} pageSize={d.pageSize} total={d.totalCount} onPage={setPage} />
            </div>
          )}
        </DataState>
        {selected && <UserPanel id={selected} onClose={() => setSelected(null)} />}
      </div>
    </>
  );
}

function UserPanel({ id, onClose }: { id: string; onClose: () => void }) {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const me = useAuth((s) => s.user);
  const user = useQuery({ queryKey: ['user', id], queryFn: () => api<AdminUserDto>(`/admin/users/${id}`) });
  const [roles, setRoles] = useState<Role[] | null>(null);
  const [reason, setReason] = useState('');
  const [expires, setExpires] = useState('');
  const refresh = () => { void qc.invalidateQueries({ queryKey: ['users'] }); void qc.invalidateQueries({ queryKey: ['user', id] }); };

  const saveRoles = useMutation({ mutationFn: (r: Role[]) => api(`/admin/users/${id}/roles`, { method: 'PUT', body: r }), onSuccess: refresh });
  const suspend = useMutation({
    mutationFn: (s: boolean) => api(`/admin/users/${id}/${s ? 'suspend' : 'unsuspend'}`, { method: 'POST', body: s ? { reason } : {} }), onSuccess: refresh,
  });
  const grant = useMutation({
    mutationFn: () => api(`/admin/users/${id}/entitlements`, { body: { key: 'premium', expiresAt: expires ? new Date(expires).toISOString() : null } }), onSuccess: refresh,
  });

  return (
    <aside className="card" aria-label="user details">
      <DataState query={user}>
        {(u) => {
          const current = roles ?? (u.roles as Role[]);
          return (
            <>
              <div className="row" style={{ justifyContent: 'space-between' }}><h2 style={{ margin: 0 }}>{u.displayName}</h2>
                <button type="button" className="ghost" onClick={onClose}>{t('common.close')}</button></div>
              <dl className="kv small">
                <dt>Email</dt><dd>{u.email ?? '—'} {u.emailVerified ? '✓' : ''}</dd>
                <dt>{t('users.created')}</dt><dd>{fmtDate(u.createdAt)}</dd>
                <dt>{t('users.lastActive')}</dt><dd>{fmtDate(u.lastActiveAt)}</dd>
                <dt>{t('dashboard.enrollments')}</dt><dd>{u.enrollments}</dd>
                <dt>{t('users.premium')}</dt><dd>{u.premium ? t('common.yes') : t('common.no')}</dd>
              </dl>
              {!u.isGuest && (
                <>
                  <h2>{t('users.roles')}</h2>
                  <fieldset style={{ border: 0, padding: 0 }}>
                    {ROLES.map((r) => (
                      <label key={r} className="row small">
                        <input type="checkbox" checked={current.includes(r)} disabled={r === 'User'}
                          onChange={(e) => setRoles(e.target.checked ? [...current, r] : current.filter((x) => x !== r))} /> {r}
                      </label>
                    ))}
                  </fieldset>
                  <button type="button" disabled={!roles || saveRoles.isPending} onClick={() => saveRoles.mutate(current)}>{t('users.saveRoles')}</button>
                  <ErrorText error={saveRoles.error} />
                </>
              )}
              <h2>{u.suspended ? t('users.suspended') : t('users.suspend')}</h2>
              {u.id !== me?.id && (u.suspended
                ? <button type="button" onClick={() => suspend.mutate(false)}>{t('users.unsuspend')}</button>
                : <div className="row"><input placeholder={t('users.reason')} value={reason} onChange={(e) => setReason(e.target.value)} />
                  <button type="button" className="danger" onClick={() => suspend.mutate(true)}>{t('users.suspend')}</button></div>)}
              <ErrorText error={suspend.error} />
              <h2>{t('users.grantPremium')}</h2>
              <div className="row">
                <label className="field"><span>{t('users.expires')}</span><input type="date" value={expires} onChange={(e) => setExpires(e.target.value)} /></label>
                <button type="button" onClick={() => grant.mutate()} disabled={grant.isPending}>{t('common.save')}</button>
              </div>
              <ErrorText error={grant.error} />
            </>
          );
        }}
      </DataState>
    </aside>
  );
}
