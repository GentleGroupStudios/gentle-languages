import type { AdminLessonListItemDto, Paged } from '@gentle/shared-types';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { DataState, ErrorText, fmtDate, LANGS, LEVELS, Pager, Select, STATUSES, StatusBadge } from '../components/ui';
import { api, qs } from '../lib/api';
import { canReview, isAdmin, useAuth } from '../lib/auth';

export default function Lessons() {
  const { t } = useTranslation();
  const user = useAuth((s) => s.user);
  const qc = useQueryClient();
  const [lang, setLang] = useState('');
  const [level, setLevel] = useState('');
  const [status, setStatus] = useState('');
  const [q, setQ] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [checked, setChecked] = useState<string[]>([]);
  const list = useQuery({
    queryKey: ['lessons', lang, level, status, search, page],
    queryFn: () => api<Paged<AdminLessonListItemDto>>(`/admin/content/lessons${qs({ lang, level, status, q: search, page, pageSize: 50 })}`),
  });
  const bulk = useMutation({
    mutationFn: (s: string) => api<{ updated: number }>('/admin/content/bulk-status', { body: { ids: checked, entityType: 'lesson', status: s } }),
    onSuccess: () => { setChecked([]); void qc.invalidateQueries({ queryKey: ['lessons'] }); },
  });
  const allowed = isAdmin(user) ? STATUSES : (['reviewed', 'approved'] as const);

  return (
    <>
      <h1>{t('nav.lessons')}</h1>
      <form className="toolbar" onSubmit={(e) => { e.preventDefault(); setSearch(q); setPage(1); }}>
        <Select label={t('common.language')} value={lang} onChange={(v) => { setLang(v); setPage(1); }} options={LANGS} allLabel={t('common.all')} />
        <Select label={t('common.level')} value={level} onChange={(v) => { setLevel(v); setPage(1); }} options={LEVELS} allLabel={t('common.all')} />
        <Select label={t('common.status')} value={status} onChange={(v) => { setStatus(v); setPage(1); }} options={[...STATUSES, 'planned']} allLabel={t('common.all')} />
        <label className="field"><span>{t('common.search')}</span><input value={q} onChange={(e) => setQ(e.target.value)} /></label>
        <button type="submit">{t('common.search')}</button>
      </form>
      {canReview(user) && checked.length > 0 && (
        <div className="row card" style={{ marginBottom: '1rem' }}>
          <strong>{checked.length}</strong>
          {allowed.map((s) => <button key={s} type="button" className="ghost" onClick={() => bulk.mutate(s)} disabled={bulk.isPending}>→ {t(`status.${s}`)}</button>)}
          <ErrorText error={bulk.error} />
        </div>
      )}
      <DataState query={list} isEmpty={(d) => d.items.length === 0}>
        {(d) => (
          <>
            <div className="table-wrap"><table>
              <thead><tr>{canReview(user) && <th aria-label="select" />}<th>{t('common.id')}</th><th>Title</th><th>{t('lessons.kind')}</th>
                <th>{t('common.status')}</th><th>{t('lessons.exercises')}</th><th>{t('lessons.words')}</th><th>{t('common.updated')}</th></tr></thead>
              <tbody>{d.items.map((l) => (
                <tr key={l.id}>
                  {canReview(user) && <td><input type="checkbox" aria-label={l.id} disabled={!l.authored} checked={checked.includes(l.id)}
                    onChange={(e) => setChecked(e.target.checked ? [...checked, l.id] : checked.filter((x) => x !== l.id))} /></td>}
                  <td className="small"><Link to={`/content/lesson/${encodeURIComponent(l.id)}`}>{l.id}</Link></td>
                  <td>{l.title}</td><td className="small">{l.kind}</td>
                  <td>{l.authored ? <StatusBadge status={l.status} /> : <StatusBadge status="planned" />}</td>
                  <td>{l.exerciseCount}</td><td>{l.vocabularyCount}</td><td className="small">{fmtDate(l.updatedAt)}</td>
                </tr>))}
              </tbody>
            </table></div>
            <Pager page={d.page} pageSize={d.pageSize} total={d.totalCount} onPage={setPage} />
          </>
        )}
      </DataState>
    </>
  );
}
