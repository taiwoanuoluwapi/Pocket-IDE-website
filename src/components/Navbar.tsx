import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { ComputeTarget } from '../data/landingData';

interface NavbarProps {
  onOpenModal: (defaultMode?: ComputeTarget) => void;
}

const NAV_ITEMS = [
  { label: 'How it connects', href: '#architecture' },
  { label: 'Antigravity', href: '#antigravity' },
  { label: 'Cloud & local', href: '#compare' },
  { label: 'Scenarios', href: '#scenarios' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar({ onOpenModal }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-[#F7F8FA]/90 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#0B5FFF] focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#"
          className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F8FA]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B5FFF] text-white shadow-sm">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
              <path
                d="M7 8L12 12.5L7 17"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M14 17H18"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span translate="no" className="text-base font-bold tracking-tight text-slate-900">
            Pocket IDE
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-1 py-1 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FFF]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={() => onOpenModal('local')}
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FFF]"
          >
            Pair computer
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('cloud')}
            className="rounded-lg bg-[#0B5FFF] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#094ED6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F8FA]"
          >
            Start cloud build
          </button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FFF] md:hidden"
        >
          {open ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FFF]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenModal('local');
              }}
              className="rounded-lg border border-slate-300 bg-white py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FFF]"
            >
              Pair computer
            </button>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenModal('cloud');
              }}
              className="rounded-lg bg-[#0B5FFF] py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#094ED6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FFF]"
            >
              Start cloud build
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
