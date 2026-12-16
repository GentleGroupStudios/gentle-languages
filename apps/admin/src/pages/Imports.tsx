import type { ContentImportJobDto } from '@gentle/shared-types';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { DataState, ErrorText, fmtDate, LANGS, StatusBadge } from '../components/ui';
import { api, download } from '../lib/api';

export default function Imports() {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const [file, setFile] = useState<File | null>(null);
  const jobs = useQuery({ queryKey: ['import-jobs'], queryFn: () => api<ContentImportJobDto[]>('/admin/content/import-jobs') });
  const run = useMutation({
    mutationFn: (f: File | null) => {
      const form = new FormData();
      if (f) form.append('file', f);
      return api<ContentImportJobDto>('/admin/content/import', f ? { form } : { method: 'POST' });
    },
    onSuccess: () => { setFile(null); void qc.invalidateQueries(); },
  });
  const exp = useMutation({ mutationFn: (lang?: string) => download(`/admin/content/export${lang ? `?lang=${lang}` : ''}`, `content-${lang ?? 'all'}.zip`) });

  return (
    <>
      <h1>{t('nav.imports')}</h1>
      <div className="grid">
        <section className="card">
          <h2 style={{ marginTop: 0 }}>{t('imports.exportTitle')}</h2>
          <div className="row">
            <button type="button" onClick={() => exp.mutate(undefined)}>{t('imports.exportAll')}</button>
            {LANGS.map((l) => <button key={l} type="button" className="ghost" onClick={() => exp.mutate(l)}>{l}</button>)}
          </div>
          <ErrorText error={exp.error} />
        </section>
        <section className="card">
          <h2 style={{ marginTop: 0 }}>{t('imports.importTitle')}</h2>
          <label className="field"><span>{t('imports.upload')}</span>
            <input type="file" accept=".zip,application/zip" onChange={(e) => setFile(e.target.files?.[0] ?? null)} /></label>
          <div className="row" style={{ marginTop: '.5rem' }}>
            <button type="button" disabled={!file || run.isPending} onClick={() => run.mutate(file)}>{t('common.save')}</button>
            <button type="button" className="ghost" disabled={run.isPending} onClick={() => run.mutate(null)}>{t('imports.fromServer')}</button>
          </div>
          {run.isPending && <p className="muted" role="status">{t('imports.importing')}</p>}
          {run.data && <p className={run.data.status === 'succeeded' ? 'ok-text' : 'error-text'}>{run.data.status}: {Object.entries(run.data.summary).map(([k, v]) => `${k} ${v}`).join(', ')}</p>}
          <ErrorText error={run.error} />
        </section>
      </div>
      <h2>{t('imports.jobs')}</h2>
      <DataState query={jobs} isEmpty={(j) => j.length === 0}>
        {(j) => (
          <div className="table-wrap"><table>
            <thead><tr><th>{t('imports.started')}</th><th>{t('common.status')}</th><th>{t('imports.source')}</th><th>{t('imports.summary')}</th><th>{t('imports.errors')}</th></tr></thead>
            <tbody>{j.map((x) => (
              <tr key={x.id}><td className="small">{fmtDate(x.startedAt)}<br />{x.triggeredBy}</td><td><StatusBadge status={x.status === 'succeeded' ? 'published' : x.status === 'failed' ? 'unhealthy' : 'draft'} /> {x.status}</td>
                <td className="small">{x.source}</td><td className="small">{Object.entries(x.summary).map(([k, v]) => `${k}: ${v}`).join(', ')}</td>
                <td><pre className="small">{x.errors.slice(0, 10).join('\n')}</pre></td></tr>))}
            </tbody>
          </table></div>
        )}
      </DataState>
    </>
  );
}
