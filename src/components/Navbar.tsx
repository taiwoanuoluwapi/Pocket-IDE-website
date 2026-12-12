import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import type { ComputeTarget } from '../data/landingData';

interface NavbarProps {
  onOpenModal: (defaultMode?: ComputeTarget) => void;
}

const NAV_ITEMS = [
  { code: '01', label: 'Architecture', href: '#architecture' },
  { code: '02', label: 'Antigravity', href: '#antigravity' },
  { code: '03', label: 'Cloud vs Local', href: '#compare' },
  { code: '04', label: 'Scenarios', href: '#scenarios' },
  { code: '05', label: 'FAQ', href: '#faq' },
];

export function Navbar({ onOpenModal }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-[#09090B]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a href="#" className="group flex items-center gap-3">
          <div className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-700 bg-[#121318] transition group-hover:border-[#FF4D1C]">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
              <path
                d="M6 7.5L10.5 12L6 16.5"
                stroke="#FF4D1C"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="16.5" cy="16" r="1.8" fill="#10D98D" />
            </svg>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold tracking-tight text-[#F4F3EE]">Pocket IDE</span>
            <span className="hidden font-mono text-[11px] text-zinc-500 sm:inline">v2.4</span>
          </div>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition hover:text-[#F4F3EE]"
            >
              <span className="font-mono text-[10px] text-zinc-600 transition group-hover:text-[#FF4D1C]">
                {item.code}
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={() => onOpenModal('local')}
            className="rounded-lg border border-zinc-800 bg-[#121318] px-3.5 py-2 font-mono text-xs font-medium text-zinc-300 transition hover:border-zinc-600 hover:text-white"
          >
            Pair Local PC
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('cloud')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF4D1C] px-4 py-2 text-xs font-bold tracking-tight text-white transition hover:bg-[#ff6238] active:scale-[0.98]"
          >
            Start Building
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-[#121318] text-zinc-200 md:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-zinc-800 bg-[#0D0E12] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-300 hover:bg-zinc-900 hover:text-white"
              >
                <span className="font-mono text-xs text-[#FF4D1C]">{item.code}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-zinc-800 pt-4">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenModal('local');
              }}
              className="rounded-lg border border-zinc-700 bg-[#121318] py-2.5 font-mono text-xs font-medium text-zinc-200"
            >
              Pair Local PC
            </button>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenModal('cloud');
              }}
              className="rounded-lg bg-[#FF4D1C] py-2.5 text-xs font-bold text-white"
            >
              Start Building
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
