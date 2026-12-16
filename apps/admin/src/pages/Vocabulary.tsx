import type { AdminVocabularyDto, Paged } from '@gentle/shared-types';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { DataState, ErrorText, LANGS, LEVELS, Pager, Select, StatusBadge } from '../components/ui';
import { api, qs } from '../lib/api';
import { canEdit, useAuth } from '../lib/auth';

export default function Vocabulary() {
  const { t } = useTranslation();
  const [lang, setLang] = useState('de');
  const [level, setLevel] = useState('');
  const [q, setQ] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<string | null>(null);
  const list = useQuery({
    queryKey: ['vocab', lang, level, search, page],
    queryFn: () => api<Paged<AdminVocabularyDto>>(`/admin/content/vocabulary${qs({ lang, level, q: search, page, pageSize: 50 })}`),
  });
  return (
    <>
      <h1>{t('nav.vocabulary')}</h1>
      <form className="toolbar" onSubmit={(e) => { e.preventDefault(); setSearch(q); setPage(1); }}>
        <Select label={t('common.language')} value={lang} onChange={(v) => { setLang(v); setPage(1); }} options={LANGS} allLabel={t('common.all')} />
        <Select label={t('common.level')} value={level} onChange={(v) => { setLevel(v); setPage(1); }} options={LEVELS} allLabel={t('common.all')} />
        <label className="field"><span>{t('common.search')}</span><input value={q} onChange={(e) => setQ(e.target.value)} /></label>
        <button type="submit">{t('common.search')}</button>
      </form>
      <div className="split">
        <DataState query={list} isEmpty={(d) => d.items.length === 0}>
          {(d) => (
            <div>
              <div className="table-wrap"><table>
                <thead><tr><th>Word</th><th>POS</th><th>{t('common.level')}</th><th>Topic</th><th>Translations</th><th>{t('common.status')}</th></tr></thead>
                <tbody>{d.items.map((v) => (
                  <tr key={v.id}>
                    <td><button type="button" className="ghost" onClick={() => setSelected(v.id)}>{v.text}</button> <span className="muted small">{v.language}</span></td>
                    <td className="small">{v.pos}</td><td>{v.level}</td><td className="small">{v.topic ?? '—'}</td><td>{v.translations}</td><td><StatusBadge status={v.status} /></td>
                  </tr>))}
                </tbody>
              </table></div>
              <Pager page={d.page} pageSize={d.pageSize} total={d.totalCount} onPage={setPage} />
            </div>
          )}
        </DataState>
        {selected && <VocabEditor id={selected} onClose={() => setSelected(null)} />}
      </div>
    </>
  );
}

function VocabEditor({ id, onClose }: { id: string; onClose: () => void }) {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const user = useAuth((s) => s.user);
  const entry = useQuery({ queryKey: ['vocab-entry', id], queryFn: () => api<Record<string, unknown>>(`/admin/content/vocabulary/${encodeURIComponent(id)}`) });
  const [text, setText] = useState('');
  const [error, setError] = useState<unknown>(null);
  useEffect(() => { if (entry.data) setText(JSON.stringify(entry.data, null, 2)); }, [entry.data]);
  const save = useMutation({
    mutationFn: (doc: unknown) => api<Record<string, unknown>>(`/admin/content/vocabulary/${encodeURIComponent(id)}`, { method: 'PUT', body: doc }),
    onSuccess: (d) => { qc.setQueryData(['vocab-entry', id], d); void qc.invalidateQueries({ queryKey: ['vocab'] }); },
  });
  return (
    <aside className="card">
      <div className="row" style={{ justifyContent: 'space-between' }}><h2 style={{ margin: 0 }}>{id}</h2>
        <button type="button" className="ghost" onClick={onClose}>{t('common.close')}</button></div>
      <DataState query={entry}>
        {() => (
          <>
            <textarea className="code" style={{ minHeight: 420 }} value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} readOnly={!canEdit(user)} aria-label={t('editor.json')} />
            {canEdit(user) && <button type="button" disabled={save.isPending} onClick={() => { try { setError(null); save.mutate(JSON.parse(text)); } catch (e) { setError(e); } }}>{t('common.save')}</button>}
            {save.isSuccess && <p className="ok-text">{t('common.saved')}</p>}
            <ErrorText error={error ?? save.error} />
          </>
        )}
      </DataState>
    </aside>
  );
}
