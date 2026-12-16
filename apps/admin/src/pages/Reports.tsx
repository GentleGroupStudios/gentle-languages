import type { CoverageLanguageDto, DuplicateDto, MissingTranslationDto } from '@gentle/shared-types';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { DataState, LANGS, Select } from '../components/ui';
import { api, qs } from '../lib/api';

export default function Reports() {
  const { t } = useTranslation();
  const [tab, setTab] = useState<'coverage' | 'missing' | 'duplicates'>('coverage');
  const [lang, setLang] = useState('');
  const coverage = useQuery({ queryKey: ['coverage'], queryFn: () => api<CoverageLanguageDto[]>('/admin/content/coverage'), enabled: tab === 'coverage' });
  const missing = useQuery({ queryKey: ['missing', lang], queryFn: () => api<MissingTranslationDto[]>(`/admin/content/missing-translations${qs({ lang })}`), enabled: tab === 'missing' });
  const dups = useQuery({ queryKey: ['dups', lang], queryFn: () => api<DuplicateDto[]>(`/admin/content/duplicates${qs({ lang })}`), enabled: tab === 'duplicates' });

  return (
    <>
      <h1>{t('nav.reports')}</h1>
      <div className="toolbar" role="tablist">
        {(['coverage', 'missing', 'duplicates'] as const).map((x) => (
          <button key={x} type="button" role="tab" aria-selected={tab === x} className={tab === x ? '' : 'ghost'} onClick={() => setTab(x)}>{t(`reports.${x}`)}</button>
        ))}
        {tab !== 'coverage' && <Select label={t('common.language')} value={lang} onChange={setLang} options={LANGS} allLabel={t('common.all')} />}
      </div>
      {tab === 'coverage' && (
        <DataState query={coverage}>
          {(c) => (
            <div className="table-wrap"><table>
              <thead><tr><th>{t('common.language')}</th><th>{t('common.level')}</th><th>{t('reports.chapters')}</th><th>{t('reports.planned')}</th><th>{t('reports.authored')}</th>
                <th>{t('lessons.exercises')}</th><th>{t('nav.vocabulary')}</th><th>Grammar</th><th>Reading</th><th>Dialogues</th><th>{t('common.status')}</th></tr></thead>
              <tbody>{c.flatMap((l) => l.levels.map((lv) => (
                <tr key={`${l.language}-${lv.level}`}>
                  <td>{l.language}</td><td>{lv.level}</td><td>{lv.chapters}</td><td>{lv.lessonsPlanned}</td>
                  <td>{lv.lessonsAuthored} <span className="muted small">({lv.lessonsPlanned ? Math.round((100 * lv.lessonsAuthored) / lv.lessonsPlanned) : 0}%)</span></td>
                  <td>{lv.exercises}</td><td>{lv.vocabulary}</td><td>{lv.grammar}</td><td>{lv.readings}</td><td>{lv.dialogues}</td>
                  <td className="small">{Object.entries(lv.lessonsByStatus).map(([s, n]) => `${t(`status.${s}`, { defaultValue: s })}: ${n}`).join(' · ')}</td>
                </tr>)))}
              </tbody>
            </table></div>
          )}
        </DataState>
      )}
      {tab === 'missing' && (
        <DataState query={missing} isEmpty={(m) => m.length === 0}>
          {(m) => (
            <div className="table-wrap"><table>
              <thead><tr><th>{t('common.type')}</th><th>{t('common.id')}</th><th>{t('reports.field')}</th><th>{t('reports.missingIn')}</th></tr></thead>
              <tbody>{m.slice(0, 500).map((x, i) => (
                <tr key={i}><td>{x.entityType}</td>
                  <td>{['lesson', 'grammar', 'reading', 'dialogue', 'chapter', 'scenario'].includes(x.entityType) ? <Link to={`/content/${x.entityType}/${encodeURIComponent(x.entityId)}`}>{x.entityId}</Link> : x.entityId}</td>
                  <td className="small">{x.field}</td><td>{x.missing.join(', ')}</td></tr>))}
              </tbody>
            </table>{m.length > 500 && <p className="muted">+{m.length - 500}</p>}</div>
          )}
        </DataState>
      )}
      {tab === 'duplicates' && (
        <DataState query={dups} isEmpty={(d) => d.length === 0}>
          {(d) => (
            <div className="table-wrap"><table>
              <thead><tr><th>{t('common.type')}</th><th>{t('common.language')}</th><th>{t('reports.text')}</th><th>{t('reports.ids')}</th></tr></thead>
              <tbody>{d.map((x, i) => <tr key={i}><td>{x.entityType}</td><td>{x.language}</td><td>{x.text}</td><td className="small">{x.ids.join(', ')}</td></tr>)}</tbody>
            </table></div>
          )}
        </DataState>
      )}
    </>
  );
}
