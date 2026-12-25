import { useState } from 'react';
import { Menu, X, Download, Globe } from 'lucide-react';
import { REPO_LINKS, WEB_APP_URL } from '../data/landingData';
import { FESTIVE } from '../lib/season';
import { SantaHat } from './festive/SantaHat';

const NAV_ITEMS = [
  { label: 'How it works', href: '/#architecture' },
  { label: 'Project Manager', href: '/#project-manager' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'FAQ', href: '/#faq' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#08080c]/90 backdrop-blur-xl">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#c8b6ff] focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#140f24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-16 sm:h-20 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="/"
          className="inline-flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8b6ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08080c]"
        >
          <span className="relative">
            {FESTIVE && <SantaHat className="absolute -top-4 -left-3 z-10 h-7 w-8 -rotate-[18deg]" />}
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#d8cbff] to-[#a78bfa] shadow-[0_6px_24px_rgba(167,139,250,0.35)]">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M5 7.5L12 12L19 7.5V16.5C19 17.6 18.1 18.5 17 18.5H7C5.9 18.5 5 17.6 5 16.5V7.5Z"
                  stroke="#140f24"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <path d="M5 7.5L12 3.5L19 7.5" stroke="#140f24" strokeWidth="2.2" strokeLinejoin="round" />
              </svg>
            </span>
          </span>
          <span translate="no" className="text-lg font-bold tracking-[-0.02em] text-[#f6f6fa]">
            Pocket IDE
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-1 py-1 text-sm font-medium text-[#a1a1b5] transition-colors hover:text-[#f6f6fa] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8b6ff]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={WEB_APP_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/[0.09] bg-white/[0.04] px-4 text-sm font-semibold text-[#f6f6fa] transition-colors hover:border-[#c8b6ff]/50 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8b6ff]"
          >
            Open web app
          </a>
          <a
            href={REPO_LINKS.latestApk}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#c8b6ff] px-5 text-sm font-semibold text-[#140f24] shadow-[0_10px_30px_rgba(200,182,255,0.2)] transition-colors hover:bg-[#ddd2ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8b6ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08080c]"
          >
            Download APK
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.04] text-[#f6f6fa] transition-colors hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8b6ff] lg:hidden"
        >
          {open ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/[0.07] bg-[#111119] px-4 py-4 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-sm font-medium text-[#f6f6fa] transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8b6ff]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-white/[0.07] pt-4">
            <a
              href={WEB_APP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-white/[0.09] bg-white/[0.04] text-sm font-semibold text-[#f6f6fa] transition-colors hover:border-[#c8b6ff]/50"
            >
              <Globe className="h-4 w-4" aria-hidden="true" />
              Web app
            </a>
            <a
              href={REPO_LINKS.latestApk}
              onClick={() => setOpen(false)}
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-[#c8b6ff] text-sm font-semibold text-[#140f24] transition-colors hover:bg-[#ddd2ff]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download APK
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
