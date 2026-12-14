import { useState } from 'react';
import { ArrowRight, BookOpen, Check, Diamond, KeyRound, Lock, Plug, Sparkles } from 'lucide-react';
import {
  ECOSYSTEM_APPS,
  type EcosystemApp,
  type IntegrationCategory,
} from '../data/landingData';
import { BrandLogo } from './BrandLogo';
import { ConnectedAppsHub } from './ConnectedAppsHub';

const CATEGORIES: IntegrationCategory[] = [
  'All',
  'Productivity',
  'Team & social',
  'Build & ship',
  'Data & payments',
];

function AppLogo({ id, size }: { id: EcosystemApp['id']; size: number }) {
  if (id === 'context7' || id === 'custom-mcp') {
    const Glyph = id === 'context7' ? BookOpen : Plug;
    return (
      <span
        className="inline-flex shrink-0 items-center justify-center rounded-[28%] border border-[#a8c7fa]/30 bg-[#1f3155]"
        style={{ width: size, height: size }}
      >
        <Glyph className="text-[#a8c7fa]" style={{ width: size * 0.5, height: size * 0.5 }} aria-hidden="true" />
      </span>
    );
  }
  return <BrandLogo id={id} size={size} />;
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
              Connected apps &amp; MCPs
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#e6e7eb] sm:text-4xl">
              Bring your favourite apps with you to{' '}
              <span translate="no" className="text-[#a8c7fa]">Antigravity</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#9ba0a9]">
              Stay on top of your productivity. Connect Notion, Supabase, Linear, Slack, LinkedIn and
              any MCP server, and Antigravity reads your notes, tasks and data, builds what you asked
              for, and posts the update—all from one chat on your phone.
            </p>
          </div>

          <div className="flex items-center gap-2.5 rounded-xl border border-[#33363d] bg-[#121317] px-4 py-3 text-xs text-[#9ba0a9]">
            <Lock className="h-4 w-4 shrink-0 text-[#6dd58c]" aria-hidden="true" />
            <span>Your sign-ins stay locked safely on your phone</span>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-[#33363d] bg-[radial-gradient(ellipse_at_center,#1a2132_0%,#121317_70%)] px-2 py-4 sm:px-6 sm:py-6">
          <ConnectedAppsHub />
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="flex min-w-0 items-start gap-3 rounded-xl border border-[#33363d] bg-[#121317] p-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#26282e]">
              <Check className="h-4 w-4 text-[#6dd58c]" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-bold text-[#e6e7eb]">Free: your favourite app</p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#9ba0a9]">
                Connect one app or MCP server at a time. Swap it whenever you like.
              </p>
            </div>
          </div>
          <a
            href="/premium"
            className="group flex min-w-0 items-start gap-3 rounded-xl border border-[#f5c451]/40 bg-[#2a2415] p-4 transition-colors hover:border-[#f5c451]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c451]"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#f5c451]/15">
              <Diamond className="h-4 w-4 text-[#f5c451]" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-[#e6e7eb]">Premium: all of them, at once</p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#9ba0a9]">
                Unlimited connected apps and MCP servers, working together in every chat.
              </p>
            </div>
            <ArrowRight className="mt-2.5 h-4 w-4 shrink-0 text-[#f5c451] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </div>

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
          <div className="min-w-0 lg:col-span-7">
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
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
                      <AppLogo id={app.id} size={34} />
                      <span className="hidden truncate rounded bg-[#26282e] px-2 py-0.5 text-[10px] font-medium text-[#9ba0a9] sm:inline">
                        {app.connectionType}
                      </span>
                    </div>
                    <p
                      translate="no"
                      className="mt-3 w-full truncate text-sm font-bold text-[#e6e7eb]"
                    >
                      {app.name}
                    </p>
                    <p className="mt-1 hidden text-xs leading-relaxed text-[#9ba0a9] sm:line-clamp-2">
                      {app.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            aria-live="polite"
            className="flex min-w-0 flex-col justify-between rounded-2xl border border-[#33363d] bg-[#121317] p-6 lg:col-span-5"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2.5">
                  <AppLogo id={selectedApp.id} size={40} />
                  <div className="min-w-0">
                    <h3 translate="no" className="truncate text-lg font-bold text-[#e6e7eb]">
                      {selectedApp.name}
                    </h3>
                    <p className="text-xs text-[#a8c7fa]">{selectedApp.category}</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-md border border-[#6dd58c]/35 bg-[#173823] px-2.5 py-1 text-[11px] font-medium text-[#6dd58c]">
                  <KeyRound className="h-3 w-3" aria-hidden="true" />
                  {selectedApp.connectionType}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#9ba0a9]">{selectedApp.summary}</p>

              <div className="mt-5 rounded-xl border border-[#33363d] bg-[#1b1c21] p-4">
                <p className="text-xs font-medium text-[#6dd58c]">What you can ask from your phone</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#e6e7eb]">
                  “{selectedApp.exampleAction}”
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-[#33363d] pt-4 text-xs leading-relaxed text-[#9ba0a9]">
              Works the same whether you build in the cloud or on your own computer. Your
              sign-ins stay locked on your phone and are sent, end-to-end encrypted, only to the
              machine running your chat.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
