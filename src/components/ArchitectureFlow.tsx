import { useState } from 'react';
import { Smartphone, Cloud, Laptop, Sparkles, GitBranch, ArrowRight } from 'lucide-react';
import type { ComputeTarget } from '../data/landingData';

interface ArchitectureFlowProps {
  onOpenModal: (defaultMode?: ComputeTarget) => void;
}

export function ArchitectureFlow({ onOpenModal }: ArchitectureFlowProps) {
  const [route, setRoute] = useState<ComputeTarget>('cloud');

  return (
    <section
      id="architecture"
      className="scroll-mt-20 border-t border-slate-200 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              One pocket workspace, two ways to run your builds
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Choose a cloud server when you have no laptop with you, or connect to your own local
              computer whenever you want your desk setup on the road.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Compute route"
            className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={route === 'cloud'}
              onClick={() => setRoute('cloud')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FFF] ${
                route === 'cloud'
                  ? 'bg-[#0B5FFF] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Cloud className="h-3.5 w-3.5" aria-hidden="true" />
              Cloud server
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={route === 'local'}
              onClick={() => setRoute('local')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] ${
                route === 'local'
                  ? 'bg-[#0D9488] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Laptop className="h-3.5 w-3.5" aria-hidden="true" />
              Local computer
            </button>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-slate-200 bg-[#F7F8FA] p-5 sm:p-8">
          <div className="grid items-stretch gap-4 lg:grid-cols-11">
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 lg:col-span-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">Your phone</span>
                <Smartphone className="h-4 w-4 text-slate-700" aria-hidden="true" />
              </div>
              <div className="mt-5">
                <h3 className="text-base font-bold text-slate-900">Control from anywhere</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Write prompts, attach photos from your gallery, inspect diffs, and approve live
                  deployments.
                </p>
              </div>
              <p className="mt-5 border-t border-slate-100 pt-3 text-xs text-slate-500">
                iOS, Android, and mobile web
              </p>
            </div>

            <div className="hidden items-center justify-center lg:flex" aria-hidden="true">
              <ArrowRight className="h-4 w-4 text-slate-400" />
            </div>

            <div className="flex flex-col gap-3 lg:col-span-4">
              <button
                type="button"
                onClick={() => setRoute('cloud')}
                className={`flex-1 rounded-xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FFF] ${
                  route === 'cloud'
                    ? 'border-[#0B5FFF] bg-[#0B5FFF]/[0.06]'
                    : 'border-slate-200 bg-white opacity-65 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <Cloud
                      className={`h-4 w-4 ${route === 'cloud' ? 'text-[#0B5FFF]' : 'text-slate-500'}`}
                      aria-hidden="true"
                    />
                    Cloud-based server
                  </span>
                  <span className="text-xs font-medium text-slate-500">No laptop needed</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Starts an isolated Linux workspace in about 4 seconds so you can start new
                  repositories from scratch while away.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setRoute('local')}
                className={`flex-1 rounded-xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] ${
                  route === 'local'
                    ? 'border-[#0D9488] bg-[#0D9488]/[0.07]'
                    : 'border-slate-200 bg-white opacity-65 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <Laptop
                      className={`h-4 w-4 ${route === 'local' ? 'text-[#0D9488]' : 'text-slate-500'}`}
                      aria-hidden="true"
                    />
                    Your local computer
                  </span>
                  <span className="text-xs font-medium text-slate-500">Encrypted tunnel</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Reaches directly into your home or office machine to use local repositories, `.env`
                  secrets, Docker, and local tests.
                </p>
              </button>
            </div>

            <div className="hidden items-center justify-center lg:flex" aria-hidden="true">
              <ArrowRight className="h-4 w-4 text-slate-400" />
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 lg:col-span-2">
              <div className="flex items-center justify-between">
                <span translate="no" className="text-xs font-semibold text-slate-500">
                  Antigravity
                </span>
                <Sparkles className="h-4 w-4 text-[#0B5FFF]" aria-hidden="true" />
              </div>
              <div className="mt-5">
                <h3 className="text-base font-bold text-slate-900">Build and ship</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Multi-file edits, real test runs, GitHub commits, and live URLs.
                </p>
              </div>
              <p className="mt-5 flex items-center gap-1.5 border-t border-slate-100 pt-3 font-mono text-[11px] font-medium text-[#0D9488]">
                <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                Live deployment
              </p>
            </div>
          </div>

          <div
            aria-live="polite"
            className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center"
          >
            <p className="text-sm text-slate-700">
              {route === 'cloud'
                ? 'Active path: Phone sends tasks to an instant cloud server where Antigravity builds and publishes your project.'
                : 'Active path: Phone pairs over an encrypted tunnel to your own computer so Antigravity edits and tests local repositories.'}
            </p>
            <button
              type="button"
              onClick={() => onOpenModal(route)}
              className="shrink-0 rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FFF]"
            >
              {route === 'cloud' ? 'Launch cloud workspace' : 'Pair local computer'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
