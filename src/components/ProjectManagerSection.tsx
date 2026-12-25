import { useState } from 'react';

type AudienceKey = 'non-tech' | 'tech' | 'dev';

interface AudienceContent {
  label: string;
  headline: string;
  cards: {
    badge: string;
    tone: 'violet' | 'amber' | 'mint';
    title: string;
    body: string;
    quote?: string;
  }[];
}

const AUDIENCES: Record<AudienceKey, AudienceContent> = {
  'non-tech': {
    label: 'Non-tech founder',
    headline: 'Speak your idea. Circle what looks wrong. Ship it.',
    cards: [
      {
        badge: '1',
        tone: 'violet',
        title: 'No terminal or developer talk',
        body: 'Record a voice note, attach a photo or sketch, and describe changes in plain English. Pocket IDE builds your site or app in the cloud and sends you a link to try.',
        quote: '“Turn this photo of my menu into a clean ordering page with a WhatsApp button.”',
      },
      {
        badge: '2',
        tone: 'amber',
        title: 'Point directly at what to fix',
        body: 'Mark up screenshots right on your phone with a finger, drop them back in chat, and watch the update go live in minutes.',
      },
      {
        badge: '3',
        tone: 'mint',
        title: 'Files and previews stay organized',
        body: 'Documents, images, and PDFs are grouped by project—and backed up privately to your GitHub so they open fast even when your machine pauses.',
      },
    ],
  },
  tech: {
    label: 'Technical founder',
    headline: 'Keep sending ideas while one safe task runs behind the scenes.',
    cards: [
      {
        badge: '1',
        tone: 'violet',
        title: 'One always-open chat per project',
        body: 'Stop juggling five separate threads. Drop bugs, copy tweaks, and priorities into one calm Omni chat—and let your Project Manager queue them cleanly without clashing files.',
        quote: '“Steered your running task to show yearly savings first. Queued the privacy page right behind it.”',
      },
      {
        badge: '2',
        tone: 'amber',
        title: 'See what needs you at a glance',
        body: 'Every project gets a focused Tasks board (Needs input · Working · Queued · Ready) with instant summary cards and previews as each step finishes.',
      },
      {
        badge: '3',
        tone: 'mint',
        title: 'Built for phones, ready for desktop',
        body: 'Record voice notes, draw directly on screenshots, approve changes in one tap, or open the wide browser layout whenever you want a bigger screen.',
      },
    ],
  },
  dev: {
    label: 'Developer',
    headline: 'Real repos. Real codespaces. Zero loss of control.',
    cards: [
      {
        badge: '1',
        tone: 'violet',
        title: 'Bring your own GitHub & AI plan',
        body: 'Run Antigravity, OpenAI Codex, or Claude on your own codespace with your own credentials. Switch providers per project without losing repo context.',
        quote: '“Review every diff before pushing. Toggle Docker and GitHub CLI per codespace.”',
      },
      {
        badge: '2',
        tone: 'amber',
        title: 'Safe queueing & clear diffs',
        body: 'One active coding task per project prevents file collisions. Review every change in Source Control, trigger GitHub Actions workflows, or open the desktop web layout.',
      },
      {
        badge: '3',
        tone: 'mint',
        title: 'Team-ready & encrypted',
        body: 'Invite collaborators, work from GitHub organizations, and sync conversations end-to-end encrypted via your own private GitHub repository.',
      },
    ],
  },
};

const BADGE_STYLE = {
  violet: 'bg-[#c8b6ff]/15 text-[#c8b6ff]',
  amber: 'bg-[#fcd34d]/15 text-[#fcd34d]',
  mint: 'bg-[#6ee7b7]/15 text-[#6ee7b7]',
} as const;

export function ProjectManagerSection() {
  const [audience, setAudience] = useState<AudienceKey>('tech');
  const current = AUDIENCES[audience];

  return (
    <section
      id="project-manager"
      className="scroll-mt-20 border-t border-white/[0.07] bg-[#08080c] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#c8b6ff] uppercase">
              Meet your Project Manager
            </p>
            <h2 className="mt-3 text-3xl leading-[1.08] font-bold tracking-[-0.03em] text-[#f6f6fa] sm:text-5xl">
              {current.headline}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Choose your role"
            className="grid grid-cols-3 sm:inline-flex max-w-full gap-1 self-start rounded-2xl border border-white/[0.09] bg-[#111119] p-1.5 lg:self-auto"
          >
            {(['non-tech', 'tech', 'dev'] as const).map((key) => {
              const active = audience === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setAudience(key)}
                  className={`min-h-11 rounded-xl px-1 sm:px-4 py-2.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8b6ff] sm:text-sm ${
                    active
                      ? 'bg-[#c8b6ff] text-[#140f24]'
                      : 'text-[#a1a1b5] hover:bg-white/5 hover:text-[#f6f6fa]'
                  }`}
                >
                  {AUDIENCES[key].label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-4 lg:col-span-6">
            {current.cards.map((card, idx) => (
              <div
                key={card.title}
                className={`rounded-[22px] border p-6 sm:p-7 ${
                  idx === 0
                    ? 'border-[#c8b6ff]/35 bg-gradient-to-br from-[#c8b6ff]/[0.1] via-[#12121a] to-[#12121a]'
                    : 'border-white/[0.085] bg-white/[0.025]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${BADGE_STYLE[card.tone]}`}
                  >
                    {card.badge}
                  </span>
                  <h3 className="text-lg font-semibold tracking-tight text-[#f6f6fa] sm:text-xl">
                    {card.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#a1a1b5] sm:text-[15px]">
                  {card.body}
                </p>
                {card.quote && (
                  <blockquote className="mt-4 rounded-xl border-l-[3px] border-[#c8b6ff] bg-black/35 px-4 py-3 text-sm italic text-[#e8e4f8]">
                    {card.quote}
                  </blockquote>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-col justify-between rounded-[26px] border border-white/[0.085] bg-[#111119] p-6 sm:p-7 lg:col-span-6">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-semibold text-[#f6f6fa]">Inside Pocket IDE</span>
              <span className="rounded-full border border-[#6ee7b7]/25 bg-[#6ee7b7]/10 px-3 py-1 text-xs font-semibold text-[#6ee7b7]">
                Live preview · Real app
              </span>
            </div>

            <div className="mt-6 flex flex-1 items-center justify-center gap-4 sm:gap-5">
              <div className="w-[52%] max-w-[232px] rounded-[1.8rem] bg-gradient-to-br from-[#2d2c3a] to-[#14141c] p-1.5 shadow-[0_28px_65px_rgba(0,0,0,0.55),0_0_0_1px_rgba(255,255,255,0.1)]">
                <img
                  src="/images/app-tasks.jpg"
                  alt="Tasks board inside Pocket IDE"
                  className="block h-auto w-full rounded-[1.45rem]"
                />
              </div>
              <div className="w-[44%] max-w-[196px] rounded-[1.8rem] bg-gradient-to-br from-[#2d2c3a] to-[#14141c] p-1.5 shadow-[0_28px_65px_rgba(0,0,0,0.55),0_0_0_1px_rgba(255,255,255,0.1)]">
                <img
                  src="/images/app-codespace.png"
                  alt="Codespace usage and auto-pause controls inside Pocket IDE"
                  className="block h-auto w-full rounded-[1.45rem]"
                />
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/[0.08] pt-4 text-xs text-[#a1a1b5]">
              <div>
                <strong className="block text-[13px] font-semibold text-[#f6f6fa]">1 task at a time</strong>
                No broken merges
              </div>
              <div>
                <strong className="block text-[13px] font-semibold text-[#f6f6fa]">Voice + markup</strong>
                Fast mobile feedback
              </div>
              <div>
                <strong className="block text-[13px] font-semibold text-[#f6f6fa]">Smart auto-pause</strong>
                Saves free hours
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
