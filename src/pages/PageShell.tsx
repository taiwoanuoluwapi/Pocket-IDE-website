import { useEffect, type ReactNode } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

/** Layout for the pages outside the landing page. */
export function PageShell({ title, children, narrow }: { title: string; children: ReactNode; narrow?: boolean }) {
  useEffect(() => {
    document.title = `${title} · Pocket IDE`;
  }, [title]);

  return (
    <div className="relative flex min-h-screen flex-col bg-[#0e0f13] text-[#e6e7eb]">
      <Navbar />
      <main id="main-content" className={`mx-auto w-full flex-1 px-4 py-12 sm:px-6 sm:py-16 ${narrow ? 'max-w-xl' : 'max-w-3xl'}`}>
        {children}
      </main>
      <Footer />
    </div>
  );
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-[#2f313b] bg-[#17181e] p-6 sm:p-8 ${className}`}>{children}</div>;
}

export const primaryButton =
  'inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#cdbdff] px-5 py-3 text-sm font-bold text-[#2a1a66] transition-colors hover:bg-[#ddd2ff] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cdbdff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#17181e]';

export const secondaryButton =
  'inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#2f313b] bg-[#22232b] px-5 py-3 text-sm font-semibold text-[#e6e7eb] transition-colors hover:border-[#cdbdff]/50 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cdbdff]';

export function Notice({ tone = 'info', children }: { tone?: 'info' | 'error' | 'success'; children: ReactNode }) {
  const tones = {
    info: 'border-[#cdbdff]/30 bg-[#2b2450]/50 text-[#e6e7eb]',
    error: 'border-[#f2b8b5]/40 bg-[#3a1d1c] text-[#f2b8b5]',
    success: 'border-[#6dd58c]/40 bg-[#14301f] text-[#6dd58c]',
  };
  return (
    <p role={tone === 'error' ? 'alert' : 'status'} className={`rounded-xl border px-4 py-3 text-sm leading-relaxed ${tones[tone]}`}>
      {children}
    </p>
  );
}

export function formatDate(d: Date) {
  return d.toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' });
}
