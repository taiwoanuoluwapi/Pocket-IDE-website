import {
  Sparkles,
  Camera,
  TerminalSquare,
  GitBranch,
  FolderOpen,
  BellRing,
} from 'lucide-react';
import { ANTIGRAVITY_CAPABILITIES } from '../data/landingData';

const ICONS: Record<string, typeof Sparkles> = {
  'agent-orchestration': Sparkles,
  'camera-assets': Camera,
  'real-builds': TerminalSquare,
  'github-vercel': GitBranch,
  'file-explorer': FolderOpen,
  'session-continuity': BellRing,
};

const ACCENT_STYLES = {
  emerald: {
    iconWrap: 'border-emerald-400/30 bg-emerald-500/15 text-emerald-300',
    tag: 'text-emerald-300 bg-emerald-500/10 border-emerald-400/20',
    hover: 'hover:border-emerald-400/35',
  },
  cyan: {
    iconWrap: 'border-cyan-400/30 bg-cyan-500/15 text-cyan-300',
    tag: 'text-cyan-300 bg-cyan-500/10 border-cyan-400/20',
    hover: 'hover:border-cyan-400/35',
  },
  violet: {
    iconWrap: 'border-violet-400/30 bg-violet-500/15 text-violet-300',
    tag: 'text-violet-300 bg-violet-500/10 border-violet-400/20',
    hover: 'hover:border-violet-400/35',
  },
};

export function AntigravitySection() {
  return (
    <section id="antigravity" className="relative border-t border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs font-medium text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" />
              Powered by Antigravity
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Do more with Antigravity on your phone.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Coding on a phone shouldn&apos;t feel like typing through a keyhole. Pocket IDE
              reimagines the entire Antigravity experience around touch-first prompts, visual
              checklists, and instant deployable builds.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 font-mono text-xs text-slate-300">
            <span className="text-emerald-400">●</span> Real repos, real tests, zero toy sandboxes
          </div>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ANTIGRAVITY_CAPABILITIES.map((cap) => {
            const Icon = ICONS[cap.id] ?? Sparkles;
            const styles = ACCENT_STYLES[cap.accent];

            return (
              <article
                key={cap.id}
                className={`flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-slate-900/55 p-6 backdrop-blur-sm transition ${styles.hover}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${styles.iconWrap}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${styles.tag}`}
                    >
                      {cap.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-white">{cap.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{cap.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
