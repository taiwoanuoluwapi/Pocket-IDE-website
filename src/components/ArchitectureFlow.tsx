import { useState } from 'react';
import { Smartphone, Cloud, Laptop, Sparkles, GitBranch, ArrowRight } from 'lucide-react';
import type { ComputeTarget } from '../data/landingData';

interface ArchitectureFlowProps {
  onOpenModal: (defaultMode?: ComputeTarget) => void;
}

export function ArchitectureFlow({ onOpenModal }: ArchitectureFlowProps) {
  const [route, setRoute] = useState<ComputeTarget>('cloud');

  return (
    <section id="architecture" className="relative border-t border-zinc-800/80 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-medium tracking-widest text-[#FF4D1C] uppercase">
              01 // System Architecture
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#F4F3EE] sm:text-4xl">
              One pocket interface.{' '}
              <span className="font-serif-editorial text-4xl font-normal italic text-zinc-300 sm:text-5xl">
                Two compute engines.
              </span>
            </h2>
          </div>

          {/* Interactive Route Toggle */}
          <div className="inline-flex rounded-xl border border-zinc-800 bg-[#121318] p-1">
            <button
              type="button"
              onClick={() => setRoute('cloud')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 font-mono text-xs font-semibold transition ${
                route === 'cloud'
                  ? 'bg-[#FF4D1C] text-white'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Cloud className="h-3.5 w-3.5" />
              Cloud Server
            </button>
            <button
              type="button"
              onClick={() => setRoute('local')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 font-mono text-xs font-semibold transition ${
                route === 'local'
                  ? 'bg-[#10D98D] text-[#09090B]'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Laptop className="h-3.5 w-3.5" />
              Local Computer
            </button>
          </div>
        </div>

        {/* Interactive Signal Path Pipeline */}
        <div className="mt-12 rounded-2xl border border-zinc-800 bg-[#0E0F13] p-5 sm:p-8">
          <div className="grid items-stretch gap-4 lg:grid-cols-11">
            {/* Node 1: Phone */}
            <div className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-[#14161C] p-5 lg:col-span-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-zinc-500">INPUT</span>
                <Smartphone className="h-4 w-4 text-[#F4F3EE]" />
              </div>
              <div className="mt-6">
                <h3 className="text-base font-bold text-white">Your Phone</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  Write specs, attach camera-roll sketches, review clean portrait diffs, and approve
                  deploys.
                </p>
              </div>
              <div className="mt-5 border-t border-zinc-800 pt-3 font-mono text-[10px] text-zinc-500">
                iOS • Android • Mobile Web
              </div>
            </div>

            {/* Connector */}
            <div className="hidden items-center justify-center lg:flex">
              <div className="flex items-center gap-1 font-mono text-xs text-zinc-500">
                <span className="h-px w-6 bg-zinc-700" />
                <ArrowRight className="h-4 w-4 text-[#FF4D1C]" />
              </div>
            </div>

            {/* Node 2: Dual Compute Switch */}
            <div className="flex flex-col gap-3 lg:col-span-4">
              {/* Cloud Option */}
              <button
                type="button"
                onClick={() => setRoute('cloud')}
                className={`flex-1 rounded-xl border p-4 text-left transition ${
                  route === 'cloud'
                    ? 'border-[#FF4D1C] bg-[#FF4D1C]/10'
                    : 'border-zinc-800/80 bg-[#121318] opacity-55 hover:opacity-85'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Cloud
                      className={`h-4 w-4 ${route === 'cloud' ? 'text-[#FF4D1C]' : 'text-zinc-400'}`}
                    />
                    <span className="text-sm font-bold text-white">Cloud-Based Server</span>
                  </div>
                  <span className="font-mono text-[10px] text-zinc-400">NO LAPTOP</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                  Instant isolated Linux server ready in 4s. Start brand-new repos when you have no
                  computer at all.
                </p>
              </button>

              {/* Local Option */}
              <button
                type="button"
                onClick={() => setRoute('local')}
                className={`flex-1 rounded-xl border p-4 text-left transition ${
                  route === 'local'
                    ? 'border-[#10D98D] bg-[#10D98D]/10'
                    : 'border-zinc-800/80 bg-[#121318] opacity-55 hover:opacity-85'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Laptop
                      className={`h-4 w-4 ${route === 'local' ? 'text-[#10D98D]' : 'text-zinc-400'}`}
                    />
                    <span className="text-sm font-bold text-white">Your Local Computer</span>
                  </div>
                  <span className="font-mono text-[10px] text-zinc-400">E2E TUNNEL</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                  Bridge straight to your workstation’s SSD, local `.env`, Docker, and GPUs while
                  away from your desk.
                </p>
              </button>
            </div>

            {/* Connector */}
            <div className="hidden items-center justify-center lg:flex">
              <div className="flex items-center gap-1 font-mono text-xs text-zinc-500">
                <span className="h-px w-6 bg-zinc-700" />
                <ArrowRight className="h-4 w-4 text-[#10D98D]" />
              </div>
            </div>

            {/* Node 3: Antigravity + Ship */}
            <div className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-[#14161C] p-5 lg:col-span-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-zinc-500">OUTPUT</span>
                <Sparkles className="h-4 w-4 text-[#10D98D]" />
              </div>
              <div className="mt-6">
                <h3 className="text-base font-bold text-white">Antigravity &amp; Ship</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  Autonomous edits, verified builds, GitHub commits, and live preview URLs.
                </p>
              </div>
              <div className="mt-5 flex items-center gap-1.5 border-t border-zinc-800 pt-3 font-mono text-[10px] text-[#10D98D]">
                <GitBranch className="h-3 w-3" />
                <span>main → Live</span>
              </div>
            </div>
          </div>

          {/* Active Route Spec Footer */}
          <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-zinc-800/80 pt-5 sm:flex-row sm:items-center">
            <div className="font-mono text-xs text-zinc-300">
              {route === 'cloud' ? (
                <>
                  <span className="text-[#FF4D1C]">ACTIVE PATH:</span> Phone → Ephemeral or
                  Persistent Cloud Server → Antigravity → Production URL
                </>
              ) : (
                <>
                  <span className="text-[#10D98D]">ACTIVE PATH:</span> Phone → Encrypted WireGuard
                  Relay → Local Computer Repos → Antigravity → PR / Localhost Preview
                </>
              )}
            </div>
            <button
              type="button"
              onClick={() => onOpenModal(route)}
              className="shrink-0 rounded-lg border border-zinc-700 bg-[#16181F] px-4 py-2 font-mono text-xs font-semibold text-white transition hover:border-zinc-500"
            >
              {route === 'cloud' ? 'Launch Cloud Mode →' : 'Pair Local Machine →'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
