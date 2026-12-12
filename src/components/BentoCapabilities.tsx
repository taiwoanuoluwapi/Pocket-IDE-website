import { useState } from 'react';
import { Camera, Bell, Check, GitCommitHorizontal, Cpu } from 'lucide-react';

export function BentoCapabilities() {
  const [pushed, setPushed] = useState(false);

  return (
    <section id="antigravity" className="relative border-t border-zinc-800/80 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-widest text-[#FF4D1C] uppercase">
            02 // Antigravity On Mobile
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#F4F3EE] sm:text-4xl">
            Not a shrunken desktop editor.{' '}
            <span className="font-serif-editorial text-4xl font-normal italic text-zinc-300 sm:text-5xl">
              Engineered for glass.
            </span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Every workflow is built around how you actually work on a phone: voice/text prompts,
            camera attachments, background agent orchestration, and crisp one-tap shipping.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          {/* Card 1 (Wide 7 cols): Photo-to-Code Pipeline */}
          <div className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#0F1014] p-6 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-zinc-400">ASSET PIPELINE</span>
                <Camera className="h-4 w-4 text-[#FF4D1C]" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-white">
                Snap a wireframe. Ship a real site.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Attach photos or screenshots straight from your camera roll. Pocket IDE copies them
                into <code className="text-zinc-200">public/</code> with clean paths so Antigravity
                wires them directly into your build.
              </p>
            </div>

            {/* Visual Mini Pipeline */}
            <div className="mt-6 grid grid-cols-3 items-center gap-2 rounded-xl border border-zinc-800 bg-[#09090B] p-4 font-mono text-[11px]">
              <div className="rounded-lg border border-zinc-800 bg-[#14151B] p-3">
                <p className="text-[10px] text-zinc-500">1. CAMERA</p>
                <p className="mt-1 truncate font-semibold text-white">IMG_4012.jpg</p>
              </div>
              <div className="text-center text-zinc-500">
                <span className="block text-[10px] text-[#FF4D1C]">auto-copy</span>
                <span>─────→</span>
              </div>
              <div className="rounded-lg border border-[#10D98D]/30 bg-[#10D98D]/10 p-3">
                <p className="text-[10px] text-[#10D98D]">2. REPO ASSET</p>
                <p className="mt-1 truncate font-semibold text-white">public/hero.jpg</p>
              </div>
            </div>
          </div>

          {/* Card 2 (5 cols): Parallel Antigravity Subagents */}
          <div className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#0F1014] p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-zinc-400">AGENT SWARM</span>
                <Cpu className="h-4 w-4 text-[#10D98D]" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-white">
                Do more with Antigravity agents
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Delegate multi-file refactors, API scaffolding, and test runs from a single pocket
                prompt.
              </p>
            </div>

            <div className="mt-6 space-y-2 rounded-xl border border-zinc-800 bg-[#09090B] p-3.5 font-mono text-[11px]">
              {[
                { name: 'ui-architect', state: 'Done • 6 files', pct: 'w-full' },
                { name: 'type-verifier', state: '0 errors', pct: 'w-full' },
                { name: 'deploy-runner', state: 'Live 200 OK', pct: 'w-5/6' },
              ].map((agent) => (
                <div key={agent.name} className="space-y-1">
                  <div className="flex justify-between text-[10px]">
                    <span className="text-zinc-300">{agent.name}</span>
                    <span className="text-[#10D98D]">{agent.state}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-zinc-800">
                    <div className={`h-full rounded-full bg-[#10D98D] ${agent.pct}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card 3 (5 cols): Background Execution & Push Alerts */}
          <div className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#0F1014] p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-zinc-400">BACKGROUND RUNS</span>
                <Bell className="h-4 w-4 text-[#FF4D1C]" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-white">Lock your screen mid-build</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Heavy builds stay alive on your local computer or cloud server. Put your phone in
                your pocket and get pinged when tests pass.
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-zinc-700/70 bg-[#15171E] p-3.5">
              <div className="flex items-center justify-between font-mono text-[10px] text-zinc-400">
                <span className="flex items-center gap-1.5 text-white">
                  <span className="h-2 w-2 rounded-full bg-[#10D98D]" />
                  Pocket IDE
                </span>
                <span>2m ago</span>
              </div>
              <p className="mt-1.5 text-xs font-semibold text-white">
                Build #48 passed (42/42 tests)
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-zinc-400">
                Preview live at pocket-app.vercel.app
              </p>
            </div>
          </div>

          {/* Card 4 (Wide 7 cols): Portrait Diffs & One-Tap Ship */}
          <div className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#0F1014] p-6 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-zinc-400">SHIP WORKFLOW</span>
                <GitCommitHorizontal className="h-4 w-4 text-[#10D98D]" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-white">
                Clean portrait diffs. Zero-keyboard shipping.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                No horizontal scrolling through cramped code files. Inspect concise change summaries
                and deploy straight to GitHub or Vercel in one tap.
              </p>
            </div>

            <div className="mt-6 flex flex-col justify-between gap-3 rounded-xl border border-zinc-800 bg-[#09090B] p-4 sm:flex-row sm:items-center">
              <div className="font-mono text-xs">
                <p className="text-zinc-300">
                  <span className="text-[#10D98D]">+142</span>{' '}
                  <span className="text-[#FF4D1C]">-18</span> across 4 files
                </p>
                <p className="mt-0.5 text-[11px] text-zinc-500">
                  branch: main • tsc + vite build verified
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPushed((v) => !v)}
                className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 font-mono text-xs font-bold transition ${
                  pushed
                    ? 'border border-[#10D98D]/40 bg-[#10D98D]/15 text-[#10D98D]'
                    : 'bg-[#F4F3EE] text-[#09090B] hover:bg-white'
                }`}
              >
                {pushed ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Shipped to Production
                  </>
                ) : (
                  'Tap to Push & Deploy →'
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
