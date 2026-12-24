import type { AdminContentDocumentDto, AdminContentHistoryDto, ContentStatus } from '@gentle/shared-types';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Fragment, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { DataState, ErrorText, fmtDate, LANGS, REQUIRED_LANGS, StatusBadge } from '../components/ui';
import { api, ApiError } from '../lib/api';
import { canCreate, canEdit, canReview, isAdmin, useAuth } from '../lib/auth';

export const ENTITY_TYPES = ['lesson', 'grammar', 'reading', 'dialogue', 'chapter', 'scenario'] as const;
type EntityType = (typeof ENTITY_TYPES)[number];

/** Opens any content document by type + id; without params shows a picker and a "new document" form. */
export default function ContentEditor() {
  const { type, id } = useParams<{ type?: EntityType; id?: string }>();
  if (type && id) return <Editor type={type} id={id} />;
  return <Picker />;
}

function Picker() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const user = useAuth((s) => s.user);
  const [type, setType] = useState<EntityType>('grammar');
  const [id, setId] = useState('');
  const [newType, setNewType] = useState<EntityType>('reading');
  const [newJson, setNewJson] = useState('{\n  "id": "",\n  "status": "draft"\n}');
  const [error, setError] = useState<unknown>(null);
  const create = useMutation({
    mutationFn: (doc: unknown) => api<AdminContentDocumentDto>(`/admin/content/${newType}`, { body: { document: doc, note: 'created in admin' } }),
    onSuccess: (d) => navigate(`/content/${d.entityType}/${encodeURIComponent(d.id)}`),
  });

  return (
    <>
      <h1>{t('nav.content')}</h1>
      <form className="card toolbar" onSubmit={(e) => { e.preventDefault(); if (id.trim()) navigate(`/content/${type}/${encodeURIComponent(id.trim())}`); }}>
        <p className="muted" style={{ width: '100%', margin: 0 }}>{t('editor.loadPrompt')}</p>
        <label className="field"><span>{t('editor.entityType')}</span>
          <select value={type} onChange={(e) => setType(e.target.value as EntityType)}>{ENTITY_TYPES.map((x) => <option key={x}>{x}</option>)}</select></label>
        <label className="field"><span>{t('common.id')}</span><input value={id} onChange={(e) => setId(e.target.value)} placeholder="de-a1-g01" /></label>
        <button type="submit">{t('common.open')}</button>
      </form>
      {canCreate(user) && (
        <section className="card" style={{ marginTop: '1rem' }}>
          <h2>{t('editor.newDocument')}</h2>
          <label className="field"><span>{t('editor.entityType')}</span>
            <select value={newType} onChange={(e) => setNewType(e.target.value as EntityType)}>
              {ENTITY_TYPES.filter((x) => x !== 'lesson' && x !== 'chapter').map((x) => <option key={x}>{x}</option>)}</select></label>
          <textarea className="code" style={{ minHeight: 220, marginTop: '.5rem' }} value={newJson} onChange={(e) => setNewJson(e.target.value)} spellCheck={false} aria-label={t('editor.json')} />
          <button type="button" onClick={() => { try { setError(null); create.mutate(JSON.parse(newJson)); } catch (e) { setError(e); } }} disabled={create.isPending}>{t('common.create')}</button>
          <ErrorText error={error ?? create.error} />
        </section>
      )}
    </>
  );
}

function Editor({ type, id }: { type: EntityType; id: string }) {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const navigate = useNavigate();
  const user = useAuth((s) => s.user);
  const key = ['content', type, id];
  const doc = useQuery({ queryKey: key, queryFn: () => api<AdminContentDocumentDto>(`/admin/content/${type}/${encodeURIComponent(id)}`) });
  const history = useQuery({ queryKey: [...key, 'history'], queryFn: () => api<AdminContentHistoryDto[]>(`/admin/content/${type}/${encodeURIComponent(id)}/history`) });
  const [text, setText] = useState('');
  const [note, setNote] = useState('');
  const [parseError, setParseError] = useState<string | null>(null);
  const [savedAt, setSavedAt] = useState<number | null>(null);

  useEffect(() => { if (doc.data) setText(JSON.stringify(doc.data.document, null, 2)); }, [doc.data]);
  const dirty = useMemo(() => !!doc.data && text !== JSON.stringify(doc.data.document, null, 2), [doc.data, text]);

  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => { if (dirty) e.preventDefault(); };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const refresh = (d?: AdminContentDocumentDto) => {
    if (d) qc.setQueryData(key, d);
    void qc.invalidateQueries({ queryKey: [...key, 'history'] });
    void qc.invalidateQueries({ queryKey: ['lessons'] });
  };
  const save = useMutation({
    mutationFn: (document: unknown) => api<AdminContentDocumentDto>(`/admin/content/${type}/${encodeURIComponent(id)}`,
      { method: 'PUT', body: { document, rowVersion: doc.data?.rowVersion, note: note || null } }),
    onSuccess: (d) => { refresh(d); setNote(''); setSavedAt(Date.now()); },
  });
  const review = useMutation({
    mutationFn: (status: ContentStatus) => api<AdminContentDocumentDto>(`/admin/content/${type}/${encodeURIComponent(id)}/review`, { body: { status, note: note || null } }),
    onSuccess: (d) => { refresh(d); setNote(''); },
  });
  const remove = useMutation({
    mutationFn: () => api(`/admin/content/${type}/${encodeURIComponent(id)}`, { method: 'DELETE' }),
    onSuccess: () => { void qc.invalidateQueries({ queryKey: ['lessons'] }); navigate(type === 'lesson' ? '/lessons' : '/content'); },
  });

  function onSave() {
    try {
      const parsed: unknown = JSON.parse(text);
      setParseError(null);
      save.mutate(parsed);
    } catch (e) {
      setParseError(t('editor.invalidJson', { message: e instanceof Error ? e.message : String(e) }));
    }
  }

  const conflict = save.error instanceof ApiError && save.error.code === 'concurrency_conflict';
  const summary = useMemo(() => summarize(text), [text]);

  return (
    <>
      <h1>{t('editor.title', { type, id })}</h1>
      <DataState query={doc}>
        {(d) => (
          <div className="split">
            <section>
              <div className="row" style={{ marginBottom: '.5rem' }}>
                <StatusBadge status={d.status} /><span className="muted small">{t('common.version')} {d.version} · {t('common.updated')} {fmtDate(d.updatedAt)}{d.updatedBy ? ` · ${d.updatedBy}` : ''}</span>
              </div>
              <textarea className="code" value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} aria-label={t('editor.json')} readOnly={!canEdit(user)}
                onKeyDown={(e) => { if ((e.ctrlKey || e.metaKey) && e.key === 's') { e.preventDefault(); onSave(); } }} />
              {parseError && <p className="error-text" role="alert">{parseError}</p>}
              {conflict ? <p className="error-text" role="alert">{t('editor.conflict')} <button type="button" className="ghost" onClick={() => void doc.refetch()}>{t('common.retry')}</button></p> : <ErrorText error={save.error} />}
              {savedAt && !dirty && <p className="ok-text" role="status">{t('common.saved')}</p>}
              {canEdit(user) && (
                <div className="row">
                  <input style={{ flex: 1 }} placeholder={t('common.note')} value={note} onChange={(e) => setNote(e.target.value)} />
                  <button type="button" className="ghost" onClick={() => { try { setText(JSON.stringify(JSON.parse(text), null, 2)); } catch { /* shown on save */ } }}>{t('editor.format')}</button>
                  <button type="button" onClick={onSave} disabled={!dirty || save.isPending}>{t('common.save')}</button>
                </div>
              )}
              {canEdit(user) && !isAdmin(user) && <p className="muted small">{t('editor.draftNotice')}</p>}
            </section>
            <aside className="card">
              <h2 style={{ marginTop: 0 }}>{t('editor.summary')}</h2>
              <dl className="kv small">{summary.map(([k, v]) => <Fragment key={k}><dt>{k}</dt><dd>{v}</dd></Fragment>)}</dl>
              {canReview(user) && (
                <>
                  <h2>{t('editor.review')}</h2>
                  <div className="row">
                    {d.status !== 'reviewed' && <button type="button" className="ghost" onClick={() => review.mutate('reviewed')}>{t('editor.markReviewed')}</button>}
                    {d.status !== 'approved' && <button type="button" className="ghost" onClick={() => review.mutate('approved')}>{t('editor.approve')}</button>}
                    {isAdmin(user) && d.status !== 'published' && <button type="button" onClick={() => review.mutate('published')}>{t('editor.publish')}</button>}
                    {isAdmin(user) && d.status !== 'draft' && <button type="button" className="ghost" onClick={() => review.mutate('draft')}>{t('editor.backToDraft')}</button>}
                  </div>
                  <ErrorText error={review.error} />
                </>
              )}
              <h2>{t('editor.history')}</h2>
              <DataState query={history} isEmpty={(h) => h.length === 0}>
                {(h) => (
                  <ul className="small" style={{ paddingLeft: '1rem' }}>
                    {h.map((x, i) => <li key={i}>v{x.version} · <StatusBadge status={x.status} /> · {fmtDate(x.changedAt)}{x.changedBy ? ` · ${x.changedBy}` : ''}{x.note ? ` — ${x.note}` : ''}</li>)}
                  </ul>
                )}
              </DataState>
              {canCreate(user) && (
                <>
                  <h2>{t('common.delete')}</h2>
                  <button type="button" className="danger" onClick={() => { if (confirm(t('common.confirmDelete'))) remove.mutate(); }}>
                    {type === 'lesson' ? t('editor.unauthor') : t('common.delete')}</button>
                  <ErrorText error={remove.error} />
                </>
              )}
            </aside>
          </div>
        )}
      </DataState>
    </>
  );
}

/** A quick structural overview of the edited document (counts of arrays, title in each language). */
function summarize(text: string): [string, string][] {
  try {
    const d = JSON.parse(text) as Record<string, unknown>;
    const rows: [string, string][] = [];
    for (const [k, v] of Object.entries(d)) {
      if (Array.isArray(v)) rows.push([k, `${v.length}`]);
      else if (v && typeof v === 'object' && LANGS.some((l) => l in v)) {
        const langs = LANGS.filter((l) => typeof (v as Record<string, unknown>)[l] === 'string' && (v as Record<string, string>)[l]);
        // The target language itself may be absent; es and fr are optional until their retrofit of existing content is done.
        const complete = REQUIRED_LANGS.filter((l) => !langs.includes(l)).length <= 1;
        rows.push([k, `${complete ? '✓' : '⚠'} ${langs.join(' ') || '—'}`]);
      } else if (typeof v === 'string' || typeof v === 'number') rows.push([k, String(v).slice(0, 60)]);
    }
    return rows;
  } catch {
    return [];
  }
}
