import { Suspense } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { api } from '../lib/api';
import { isAdmin, useAuth } from '../lib/auth';
import { setLanguage } from '../lib/i18n';

const staffLinks = ['dashboard', 'lessons', 'vocabulary', 'content', 'reports'] as const;
const adminLinks = ['users', 'imports', 'flags', 'settings', 'audit', 'inbox', 'ai', 'system'] as const;

export default function Layout() {
  const { t, i18n } = useTranslation();
  const user = useAuth((s) => s.user);
  const clear = useAuth((s) => s.clear);
  const navigate = useNavigate();
  const links = [...staffLinks, ...(isAdmin(user) ? adminLinks : [])];

  async function signOut() {
    try { await api('/auth/logout', { method: 'POST', body: {} }); } finally { clear(); navigate('/login'); }
  }

  return (
    <div className="shell">
      <a className="skip" href="#main">Skip to content</a>
      <aside className="sidebar">
        <div className="brand">{t('appName')}</div>
        <nav aria-label="main">
          {links.map((l) => (
            <NavLink key={l} to={l === 'dashboard' ? '/' : `/${l}`} end={l === 'dashboard'}>{t(`nav.${l}`)}</NavLink>
          ))}
        </nav>
        <div className="sidebar-foot">
          <div className="muted small">{user?.email}<br />{user?.roles.join(', ')}</div>
          <div className="row">
            <select aria-label="Language" value={i18n.language} onChange={(e) => setLanguage(e.target.value as 'en' | 'de')}>
              <option value="en">English</option>
              <option value="de">Deutsch</option>
            </select>
            <button type="button" className="ghost" onClick={() => void signOut()}>{t('common.signOut')}</button>
          </div>
        </div>
      </aside>
      <main id="main" className="content" tabIndex={-1}><Suspense fallback={<div className="state" role="status"><span className="spinner" aria-hidden /></div>}><Outlet /></Suspense></main>
    </div>
  );
}
