import { useState } from 'react';
import {
  Laptop,
  Cloud,
  Lock,
  Zap,
  HardDrive,
  Globe,
  Check,
  ArrowUpRight,
} from 'lucide-react';

interface ComputeModesProps {
  onOpenModal: (defaultMode?: 'cloud' | 'local') => void;
}

export function ComputeModes({ onOpenModal }: ComputeModesProps) {
  const [selectedFocus, setSelectedFocus] = useState<'cloud' | 'local'>('cloud');

  return (
    <section id="modes" className="relative border-t border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1 font-mono text-xs font-medium text-cyan-300">
            Dual Compute Architecture
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Your local computer when you have one.{' '}
            <span className="bg-gradient-to-r from-cyan-300 to-violet-300 bg-clip-text text-transparent">
              A cloud server when you don&apos;t.
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Pocket IDE adapts to your day. Connect back to your desk setup on the move, or spin up
            a clean cloud-based server whenever you are without a laptop.
          </p>
        </div>

        {/* Interactive Focus Switcher for Mobile Convenience */}
        <div className="mx-auto mt-8 flex max-w-md rounded-2xl border border-white/10 bg-slate-900/70 p-1.5">
          <button
            type="button"
            onClick={() => setSelectedFocus('cloud')}
            className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              selectedFocus === 'cloud'
                ? 'bg-violet-500/20 text-violet-200 ring-1 ring-violet-400/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Cloud className="h-4 w-4" />
            Cloud Server
          </button>
          <button
            type="button"
            onClick={() => setSelectedFocus('local')}
            className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              selectedFocus === 'local'
                ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Laptop className="h-4 w-4" />
            Local Computer
          </button>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Cloud Server Card */}
          <div
            onClick={() => setSelectedFocus('cloud')}
            className={`group relative cursor-pointer overflow-hidden rounded-3xl border p-6 transition sm:p-8 ${
              selectedFocus === 'cloud'
                ? 'border-violet-400/50 bg-gradient-to-b from-violet-500/12 via-slate-900/90 to-slate-950/90 shadow-2xl shadow-violet-500/10'
                : 'border-white/[0.08] bg-slate-900/50 hover:border-white/20'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-400/30 bg-violet-500/15 text-violet-300">
                <Cloud className="h-6 w-6" />
              </div>
              <span className="rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 font-mono text-xs font-medium text-violet-300">
                No Laptop Needed
              </span>
            </div>

            <h3 className="mt-6 font-display text-2xl font-bold text-white">
              Cloud-Based Dev Server
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              Don&apos;t own a laptop, or away from home when a brand-new project idea hits? Launch an
              instant cloud sandbox pre-loaded with Git, Node, Python, Docker, and Antigravity.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                'Boot a fresh cloud workspace from your phone in under 5 seconds',
                'Start new GitHub repos from scratch and deploy live previews',
                'High-speed cloud builds without draining your phone battery',
                'Keep projects persistent in the cloud until you return',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 grid grid-cols-2 gap-3 rounded-2xl border border-white/[0.07] bg-black/30 p-3.5 font-mono text-xs">
              <div className="flex items-center gap-2 text-slate-300">
                <Zap className="h-4 w-4 text-violet-400" />
                <span>4s Provision</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Globe className="h-4 w-4 text-violet-400" />
                <span>Instant HTTPS URLs</span>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenModal('cloud');
              }}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-500/20 px-4 py-3 text-sm font-semibold text-violet-200 ring-1 ring-violet-400/40 transition hover:bg-violet-500/30"
            >
              Launch a Cloud Workspace
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          {/* Local Computer Card */}
          <div
            onClick={() => setSelectedFocus('local')}
            className={`group relative cursor-pointer overflow-hidden rounded-3xl border p-6 transition sm:p-8 ${
              selectedFocus === 'local'
                ? 'border-cyan-400/50 bg-gradient-to-b from-cyan-500/12 via-slate-900/90 to-slate-950/90 shadow-2xl shadow-cyan-500/10'
                : 'border-white/[0.08] bg-slate-900/50 hover:border-white/20'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-500/15 text-cyan-300">
                <Laptop className="h-6 w-6" />
              </div>
              <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs font-medium text-cyan-300">
                Encrypted Bridge
              </span>
            </div>

            <h3 className="mt-6 font-display text-2xl font-bold text-white">
              Connect to Your Local Computer
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              Already have repos, databases, GPUs, or private `.env` secrets on your Mac, Linux, or
              Windows workstation? Control your own machine seamlessly from your phone.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                'Zero re-cloning — work directly inside your existing project folders',
                'Run Antigravity against your local files, tests, and Docker stack',
                'End-to-end encrypted peer tunnel with no open router ports needed',
                'Forward localhost dev servers straight to your phone browser',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 grid grid-cols-2 gap-3 rounded-2xl border border-white/[0.07] bg-black/30 p-3.5 font-mono text-xs">
              <div className="flex items-center gap-2 text-slate-300">
                <Lock className="h-4 w-4 text-cyan-400" />
                <span>E2E Encrypted</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <HardDrive className="h-4 w-4 text-cyan-400" />
                <span>Local SSD &amp; Env</span>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenModal('local');
              }}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-500/20 px-4 py-3 text-sm font-semibold text-cyan-200 ring-1 ring-cyan-400/40 transition hover:bg-cyan-500/30"
            >
              Pair Your Local Computer
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
