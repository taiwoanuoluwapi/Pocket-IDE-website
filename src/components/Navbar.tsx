import { useState } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { REPO_LINKS, type ComputeTarget } from '../data/landingData';
import { FESTIVE } from '../lib/season';
import { SantaHat } from './festive/SantaHat';

interface NavbarProps {
  /** Opens the connector guide. Pages without it link to the downloads section instead. */
  onOpenModal?: (defaultMode?: ComputeTarget) => void;
}

const NAV_ITEMS = [
  { label: 'How it works', href: '/#architecture' },
  { label: 'Connected apps', href: '/#integrations' },
  { label: 'Downloads', href: '/#downloads' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'FAQ', href: '/#faq' },
];

export function Navbar({ onOpenModal }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#33363d] bg-[#121317]/95 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#a8c7fa] focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#062e6f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="/"
          className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121317]"
        >
          <span className="relative">
          {FESTIVE && <SantaHat className="absolute -top-4 -left-3 z-10 h-7 w-8 -rotate-[18deg]" />}
          <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg border border-[#a8c7fa]/40 bg-[#EAF3FF] shadow-xs">
            <svg viewBox="0 0 64 64" className="h-7 w-7" fill="none" aria-hidden="true">
              <circle cx="32" cy="34" r="22" stroke="#90C2FF" strokeWidth="1.5" />
              <line x1="8" y1="49" x2="56" y2="49" stroke="#7EB8FF" strokeWidth="1.5" />
              <path
                d="M16.5 47.5L28 18.5C28.8 16.5 30.1 15.5 32 15.5C33.9 15.5 35.2 16.5 36 18.5L47.5 47.5C48.1 49 47 50.5 45.4 50.5C44.2 50.5 43.2 49.8 42.6 48.7L32 28.5L21.4 48.7C20.8 49.8 19.8 50.5 18.6 50.5C17 50.5 15.9 49 16.5 47.5Z"
                fill="#1D7AFC"
              />
            </svg>
          </span>
          </span>
          <span translate="no" className="text-base font-bold tracking-tight text-[#e6e7eb]">
            Pocket IDE
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-1 py-1 text-sm font-medium text-[#9ba0a9] transition-colors hover:text-[#e6e7eb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={() => (onOpenModal ? onOpenModal('local') : (location.href = '/#downloads'))}
            className="rounded-lg border border-[#33363d] bg-[#1b1c21] px-3.5 py-2 text-sm font-medium text-[#e6e7eb] transition-colors hover:border-[#a8c7fa]/50 hover:bg-[#26282e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
          >
            Desktop connector
          </button>
          <a
            href={REPO_LINKS.latestApk}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#a8c7fa] px-4 py-2 text-sm font-semibold text-[#062e6f] transition-colors hover:bg-[#bdd6fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121317]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download app
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#33363d] bg-[#1b1c21] text-[#e6e7eb] transition-colors hover:bg-[#26282e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa] md:hidden"
        >
          {open ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#33363d] bg-[#1b1c21] px-4 py-4 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#e6e7eb] transition-colors hover:bg-[#26282e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#33363d] pt-4">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                if (onOpenModal) onOpenModal('local');
                else location.href = '/#downloads';
              }}
              className="rounded-lg border border-[#33363d] bg-[#26282e] py-2.5 text-sm font-medium text-[#e6e7eb] transition-colors hover:border-[#a8c7fa]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
            >
              Connector
            </button>
            <a
              href={REPO_LINKS.latestApk}
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#a8c7fa] py-2.5 text-sm font-semibold text-[#062e6f] transition-colors hover:bg-[#bdd6fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download app
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
