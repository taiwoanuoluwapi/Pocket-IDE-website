import { useState } from 'react';
import { Menu, X, Terminal, ArrowRight } from 'lucide-react';

interface NavbarProps {
  onOpenModal: (defaultMode?: 'cloud' | 'local') => void;
}

const NAV_LINKS = [
  { label: 'Modes', href: '#modes' },
  { label: 'Antigravity', href: '#antigravity' },
  { label: 'Use Cases', href: '#scenarios' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar({ onOpenModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#060911]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a href="#" className="group flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/30 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 shadow-inner shadow-emerald-400/10 transition group-hover:border-emerald-400/60">
            <Terminal className="h-4.5 w-4.5 text-emerald-400" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-base font-bold tracking-tight text-white">
              Pocket IDE
            </span>
            <span className="font-mono text-[10px] font-medium tracking-wider text-emerald-400/90 uppercase">
              Build Anywhere
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={() => onOpenModal('local')}
            className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/[0.06] hover:text-white"
          >
            Pair Local PC
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('cloud')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:brightness-110 active:scale-[0.98]"
          >
            Start Building
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#080d18] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/[0.06]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-white/[0.08] pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenModal('local');
              }}
              className="rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2.5 text-sm font-medium text-slate-100"
            >
              Pair Local PC
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenModal('cloud');
              }}
              className="rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-3 py-2.5 text-sm font-semibold text-slate-950"
            >
              Start Building
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
