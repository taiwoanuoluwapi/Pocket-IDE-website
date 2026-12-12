import { useState } from 'react';
import {
  Blocks,
  KeyRound,
  Lock,
  Sparkles,
  Database,
  Mail,
  FileText,
  Triangle,
  GitBranch,
  Bug,
  CreditCard,
  Zap,
  Flame,
  BookOpen,
  Plug,
} from 'lucide-react';
import {
  ECOSYSTEM_APPS,
  type EcosystemApp,
  type IntegrationCategory,
} from '../data/landingData';

const CATEGORIES: IntegrationCategory[] = [
  'All',
  'Docs & Collab',
  'Deploy & Cloud',
  'Data & Auth',
  'Ops & Billing',
];

function BrandIcon({ id, color }: { id: string; color: string }) {
  const props = { className: 'h-4 w-4 shrink-0', style: { color }, 'aria-hidden': true as const };
  switch (id) {
    case 'notion':
      return <FileText {...props} />;
    case 'gmail':
      return <Mail {...props} />;
    case 'vercel':
      return <Triangle {...props} />;
    case 'supabase':
      return <Database {...props} />;
    case 'github':
      return <GitBranch {...props} />;
    case 'linear':
      return <Blocks {...props} />;
    case 'stripe':
      return <CreditCard {...props} />;
    case 'sentry':
      return <Bug {...props} />;
    case 'neon':
      return <Zap {...props} />;
    case 'firebase':
      return <Flame {...props} />;
    case 'context7':
      return <BookOpen {...props} />;
    default:
      return <Plug {...props} />;
  }
}

export function CompanionIntegrations() {
  const [activeCategory, setActiveCategory] = useState<IntegrationCategory>('All');
  const [selectedApp, setSelectedApp] = useState<EcosystemApp>(ECOSYSTEM_APPS[0]);

  const filteredApps =
    activeCategory === 'All'
      ? ECOSYSTEM_APPS
      : ECOSYSTEM_APPS.filter((app) => app.category === activeCategory);

  return (
    <section
      id="integrations"
      className="scroll-mt-20 border-t border-[#33363d] bg-[#1b1c21] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#a8c7fa]/30 bg-[#1f3155] px-3.5 py-1 text-xs font-semibold text-[#a8c7fa]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Antigravity in your mobile space
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#e6e7eb] sm:text-4xl">
              Enjoy the best of connectivity with your favourite tools and MCPs
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#9ba0a9]">
              Make the best of connectivity and productivity from your phone. Connect your coding
              agent inside Antigravity to Notion, Gmail, Vercel, Supabase, and MCP clients or
              servers so you can build and collaborate from anywhere.
            </p>
          </div>

          <div className="flex items-center gap-2.5 rounded-xl border border-[#33363d] bg-[#121317] px-4 py-3 text-xs text-[#9ba0a9]">
            <Lock className="h-4 w-4 shrink-0 text-[#6dd58c]" aria-hidden="true" />
            <span>OAuth PKCE &amp; API keys stored in Keychain / Keystore</span>
          </div>
        </div>

        {/* Category Filter Tabs (scroll cleanly on small phones) */}
        <div
          role="tablist"
          aria-label="Filter integrations by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa] ${
                  active
                    ? 'border-[#a8c7fa] bg-[#a8c7fa] text-[#062e6f]'
                    : 'border-[#33363d] bg-[#121317] text-[#9ba0a9] hover:border-[#a8c7fa]/40 hover:text-[#e6e7eb]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Brand Tiles Grid */}
          <div className="min-w-0 lg:col-span-7">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
              {filteredApps.map((app) => {
                const isSelected = selectedApp.id === app.id;
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => setSelectedApp(app)}
                    className={`flex min-w-0 flex-col items-start rounded-xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa] ${
                      isSelected
                        ? 'border-[#a8c7fa] bg-[#1f3155]'
                        : 'border-[#33363d] bg-[#121317] hover:border-[#a8c7fa]/45 hover:bg-[#26282e]/70'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#33363d] bg-[#1b1c21]">
                        <BrandIcon id={app.id} color={app.badgeColor} />
                      </span>
                      <span className="truncate rounded bg-[#26282e] px-2 py-0.5 font-mono text-[10px] text-[#9ba0a9]">
                        {app.authMode}
                      </span>
                    </div>
                    <p
                      translate="no"
                      className="mt-3 w-full truncate text-sm font-bold text-[#e6e7eb]"
                    >
                      {app.name}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#9ba0a9]">
                      {app.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active App / MCP Inspector */}
          <div
            aria-live="polite"
            className="flex min-w-0 flex-col justify-between rounded-2xl border border-[#33363d] bg-[#121317] p-6 lg:col-span-5"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#a8c7fa]/30 bg-[#1f3155]">
                    <BrandIcon id={selectedApp.id} color={selectedApp.badgeColor} />
                  </span>
                  <div className="min-w-0">
                    <h3 translate="no" className="truncate text-lg font-bold text-[#e6e7eb]">
                      {selectedApp.name}
                    </h3>
                    <p className="text-xs text-[#a8c7fa]">{selectedApp.category}</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-md border border-[#6dd58c]/35 bg-[#173823] px-2.5 py-1 font-mono text-[11px] font-medium text-[#6dd58c]">
                  <KeyRound className="h-3 w-3" aria-hidden="true" />
                  {selectedApp.authMode}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#9ba0a9]">{selectedApp.summary}</p>

              <div className="mt-5 rounded-xl border border-[#33363d] bg-[#0c0d10] p-3.5">
                <p className="text-[11px] font-medium text-[#9ba0a9]">MCP server / connection</p>
                <p
                  translate="no"
                  className="mt-1 break-all font-mono text-xs font-semibold text-[#a8c7fa]"
                >
                  {selectedApp.endpoint}
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-[#33363d] bg-[#1b1c21] p-4">
                <p className="text-xs font-medium text-[#6dd58c]">Example companion prompt</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#e6e7eb]">
                  “{selectedApp.exampleAction}”
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-[#33363d] pt-4 text-xs leading-relaxed text-[#9ba0a9]">
              Works across both <strong className="text-[#e6e7eb]">Cloud Mode</strong> and{' '}
              <strong className="text-[#e6e7eb]">Desktop Connector</strong>—your keys are encrypted
              and forwarded only to your active Antigravity session.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
