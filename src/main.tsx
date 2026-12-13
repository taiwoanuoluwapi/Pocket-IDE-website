import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { App } from './App';

const pages: Record<string, ReturnType<typeof lazy>> = {
  '/premium': lazy(() => import('./pages/PremiumPage').then((m) => ({ default: m.PremiumPage }))),
  '/account': lazy(() => import('./pages/AccountPage').then((m) => ({ default: m.AccountPage }))),
  '/terms': lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.TermsPage }))),
  '/privacy': lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.PrivacyPage }))),
};

const path = location.pathname.replace(/\/+$/, '') || '/';
const Page = pages[path];

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {Page ? (
      <Suspense fallback={<div className="min-h-screen bg-[#121317]" />}>
        <Page />
      </Suspense>
    ) : (
      <App />
    )}
  </StrictMode>,
);
