import { lazy, useEffect, useState, type ReactNode } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import { refreshSession } from './lib/api';
import { hasRole, isAdmin, STAFF, useAuth } from './lib/auth';
import Login from './pages/Login';

// Pages load on demand so the login screen and shell stay small.
const ContentEditor = lazy(() => import('./pages/ContentEditor'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Imports = lazy(() => import('./pages/Imports'));
const Lessons = lazy(() => import('./pages/Lessons'));
const Reports = lazy(() => import('./pages/Reports'));
const Users = lazy(() => import('./pages/Users'));
const Vocabulary = lazy(() => import('./pages/Vocabulary'));
const system = () => import('./pages/System');
const AiUsage = lazy(() => system().then((m) => ({ default: m.AiUsage })));
const Audit = lazy(() => system().then((m) => ({ default: m.Audit })));
const Flags = lazy(() => system().then((m) => ({ default: m.Flags })));
const Inbox = lazy(() => system().then((m) => ({ default: m.Inbox })));
const Settings = lazy(() => system().then((m) => ({ default: m.Settings })));
const SystemPage = lazy(() => system().then((m) => ({ default: m.SystemPage })));

function RequireStaff({ children, admin = false }: { children: ReactNode; admin?: boolean }) {
  const user = useAuth((s) => s.user);
  const location = useLocation();
  if (!user || !hasRole(user, STAFF)) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (admin && !isAdmin(user)) return <Navigate to="/" replace />;
  return <>{children}</>;
}

export default function App() {
  const [ready, setReady] = useState(false);
  // Restore the session from the httpOnly refresh cookie on first load.
  useEffect(() => { void refreshSession().finally(() => setReady(true)); }, []);
  if (!ready) return <div className="state" role="status"><span className="spinner" aria-hidden /></div>;

  const admin = (el: ReactNode) => <RequireStaff admin>{el}</RequireStaff>;
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<RequireStaff><Layout /></RequireStaff>}>
        <Route index element={<Dashboard />} />
        <Route path="lessons" element={<Lessons />} />
        <Route path="vocabulary" element={<Vocabulary />} />
        <Route path="content" element={<ContentEditor />} />
        <Route path="content/:type/:id" element={<ContentEditor />} />
        <Route path="reports" element={<Reports />} />
        <Route path="users" element={admin(<Users />)} />
        <Route path="imports" element={admin(<Imports />)} />
        <Route path="flags" element={admin(<Flags />)} />
        <Route path="settings" element={admin(<Settings />)} />
        <Route path="audit" element={admin(<Audit />)} />
        <Route path="inbox" element={admin(<Inbox />)} />
        <Route path="ai" element={admin(<AiUsage />)} />
        <Route path="system" element={admin(<SystemPage />)} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
