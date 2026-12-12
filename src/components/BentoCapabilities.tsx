import { useState } from 'react';
import { Camera, Bell, Check, GitCommitHorizontal, Cpu } from 'lucide-react';

export function BentoCapabilities() {
  const [pushed, setPushed] = useState(false);

  return (
    <section
      id="antigravity"
      className="scroll-mt-20 border-t border-slate-200 bg-[#F7F8FA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Do more with Antigravity on your phone
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Instead of squeezing desktop windows onto a small screen, Pocket IDE formats every
            step—from photo attachments to final commits—around mobile reading and tapping.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {/* Card 1: Photo-to-repo pipeline */}
          <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#0B5FFF]">Photo to codebase</span>
                <Camera className="h-4 w-4 text-slate-500" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-xl font-bold text-slate-900">
                Attach a sketch from your phone and wire it straight into your app
              </h3>
              <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-slate-600">
                Snap a wireframe or pick screenshots from your camera roll. Pocket IDE places clean
                copies into <code translate="no">public/</code> so Antigravity references real files
                in your build.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-2.5 rounded-xl border border-slate-200 bg-[#F7F8FA] p-4 font-mono text-xs sm:grid-cols-3 sm:items-center">
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <p className="text-[11px] text-slate-500">Camera roll</p>
                <p translate="no" className="mt-1 truncate font-semibold text-slate-900">
                  IMG_4012.jpg
                </p>
              </div>
              <div className="text-center font-sans text-xs font-medium text-slate-500">
                Copied to project assets
              </div>
              <div className="rounded-lg border border-[#0D9488]/30 bg-[#0D9488]/10 p-3">
                <p className="text-[11px] text-[#0F766E]">Ready in build</p>
                <p translate="no" className="mt-1 truncate font-semibold text-slate-900">
                  public/hero.jpg
                </p>
              </div>
            </div>
          </article>

          {/* Card 2: Antigravity parallel tasks */}
          <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#0D9488]">Multi-step builds</span>
                <Cpu className="h-4 w-4 text-slate-500" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-xl font-bold text-slate-900">
                Delegate full features from one message
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Antigravity plans file edits, runs compilers, and verifies tests before reporting
                back.
              </p>
            </div>

            <div className="mt-6 space-y-2.5 rounded-xl border border-slate-200 bg-[#0B1120] p-4 font-mono text-[11px] text-slate-200 tabular-nums">
              {[
                { name: 'ui-components', state: '6 files updated', width: 'w-full' },
                { name: 'type-check', state: '0 errors', width: 'w-full' },
                { name: 'prod-bundle', state: 'Built in 2.4s', width: 'w-5/6' },
              ].map((row) => (
                <div key={row.name} className="space-y-1">
                  <div className="flex justify-between">
                    <span translate="no">{row.name}</span>
                    <span className="text-[#34D399]">{row.state}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
                    <div className={`h-full rounded-full bg-[#34D399] ${row.width}`} />
                  </div>
                </div>
              ))}
            </div>
          </article>

          {/* Card 3: Background runs */}
          <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#0B5FFF]">Background execution</span>
                <Bell className="h-4 w-4 text-slate-500" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-xl font-bold text-slate-900">
                Put your phone away while builds finish
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Tasks keep running on your local computer or cloud server even when your screen
                locks.
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-slate-200 bg-[#F7F8FA] p-4">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span translate="no" className="flex items-center gap-1.5 font-semibold text-slate-900">
                  <span className="h-2 w-2 rounded-full bg-[#10B981]" aria-hidden="true" />
                  Pocket IDE
                </span>
                <span>2m ago</span>
              </div>
              <p className="mt-1.5 text-sm font-semibold text-slate-900">
                Build #48 passed (42 of 42 tests)
              </p>
              <p translate="no" className="mt-0.5 font-mono text-xs text-slate-600">
                Preview live at pocket-app.vercel.app
              </p>
            </div>
          </article>

          {/* Card 4: Mobile diff + deploy */}
          <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#0D9488]">One-tap shipping</span>
                <GitCommitHorizontal className="h-4 w-4 text-slate-500" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-xl font-bold text-slate-900">
                Review changes cleanly and deploy without touching a keyboard
              </h3>
              <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-slate-600">
                Inspect concise change summaries formatted for portrait screens, push commits to
                GitHub, and verify live production URLs straight from mobile Safari or Chrome.
              </p>
            </div>

            <div className="mt-6 flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-[#F7F8FA] p-4 sm:flex-row sm:items-center">
              <div className="font-mono text-xs tabular-nums">
                <p className="font-semibold text-slate-900">
                  <span className="text-[#0D9488]">+142</span>{' '}
                  <span className="text-rose-600">-18</span> across 4 files
                </p>
                <p translate="no" className="mt-0.5 text-[11px] text-slate-500">
                  main branch, build verified
                </p>
              </div>
              <button
                type="button"
                aria-live="polite"
                onClick={() => setPushed((v) => !v)}
                className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FFF] ${
                  pushed
                    ? 'border border-[#0D9488]/30 bg-[#0D9488]/10 text-[#0F766E]'
                    : 'bg-[#0B5FFF] text-white hover:bg-[#094ED6]'
                }`}
              >
                {pushed ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Published to production
                  </>
                ) : (
                  'Publish changes'
                )}
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
