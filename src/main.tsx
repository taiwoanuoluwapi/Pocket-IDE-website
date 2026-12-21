import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { App } from './App';
import { Snowfall } from './components/festive/Snowfall';
import { FESTIVE } from './lib/season';

const pages: Record<string, ReturnType<typeof lazy>> = {
  '/premium': lazy(() => import('./pages/PremiumPage').then((m) => ({ default: m.PremiumPage }))),
  '/account': lazy(() => import('./pages/AccountPage').then((m) => ({ default: m.AccountPage }))),
  '/terms': lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.TermsPage }))),
  '/privacy': lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.PrivacyPage }))),
};

const InvitePage = lazy(() => import('./pages/InvitePage').then((m) => ({ default: m.InvitePage })));
const AffiliatePage = lazy(() => import('./pages/AffiliatePage').then((m) => ({ default: m.AffiliatePage })));
const AffiliateDashboardPage = lazy(() => import('./pages/AffiliateDashboardPage').then((m) => ({ default: m.AffiliateDashboardPage })));

const path = location.pathname.replace(/\/+$/, '') || '/';
// Invite links (/r/CODE) and referral stats (/affiliates, /affiliates/CODE).
const invite = path.match(/^\/r\/([^/]+)$/i);
const affiliate = path.match(/^\/affiliates(?:\/([^/]+))?$/i);
const Page = invite
  ? () => <InvitePage rawCode={decodeURIComponent(invite[1])} />
  : /^\/affiliates\/dashboard$/i.test(path)
    ? AffiliateDashboardPage
  : affiliate
    ? () => <AffiliatePage rawCode={affiliate[1] ? decodeURIComponent(affiliate[1]) : undefined} />
    : pages[path];

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {Page ? (
      <Suspense fallback={<div className="min-h-screen bg-[#121317]" />}>
        <Page />
      </Suspense>
    ) : (
      <App />
    )}
    {FESTIVE && <Snowfall />}
  </StrictMode>,
);
