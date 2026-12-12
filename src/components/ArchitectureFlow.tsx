import { useState } from 'react';
import { Smartphone, Cloud, Laptop, Sparkles, Globe, ArrowRight } from 'lucide-react';
import type { ComputeTarget } from '../data/landingData';

interface ArchitectureFlowProps {
  onOpenModal: (defaultMode?: ComputeTarget) => void;
}

export function ArchitectureFlow({ onOpenModal }: ArchitectureFlowProps) {
  const [route, setRoute] = useState<ComputeTarget>('cloud');

  return (
    <section
      id="architecture"
      className="scroll-mt-20 border-t border-[#33363d] bg-[#1b1c21] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#e6e7eb] sm:text-4xl">
              Your workstation, brought to your phone anytime
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#9ba0a9]">
              Keep building on the go without carrying a laptop. Start right away in the cloud, or
              link your home computer whenever you want.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Choose how you want to build"
            className="inline-flex self-start rounded-xl border border-[#33363d] bg-[#121317] p-1 md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={route === 'cloud'}
              onClick={() => setRoute('cloud')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa] ${
                route === 'cloud'
                  ? 'bg-[#a8c7fa] text-[#062e6f]'
                  : 'text-[#9ba0a9] hover:text-[#e6e7eb]'
              }`}
            >
              <Cloud className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              No laptop (Cloud)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={route === 'local'}
              onClick={() => setRoute('local')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6dd58c] ${
                route === 'local'
                  ? 'bg-[#6dd58c] text-[#173823]'
                  : 'text-[#9ba0a9] hover:text-[#e6e7eb]'
              }`}
            >
              <Laptop className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Use my computer
            </button>
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-[#33363d] bg-[#121317] p-4 sm:p-8">
          <div className="grid items-stretch gap-4 lg:grid-cols-11">
            <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-[#33363d] bg-[#1b1c21] p-5 lg:col-span-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#a8c7fa]">Step 1 • Your phone</span>
                <Smartphone className="h-4 w-4 text-[#a8c7fa]" aria-hidden="true" />
              </div>
              <div className="mt-5">
                <h3 className="text-base font-bold text-[#e6e7eb]">Ask in plain words</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#9ba0a9]">
                  Tell Pocket IDE what you want to create, attach a sketch or document, and tap send.
                </p>
              </div>
              <p className="mt-5 border-t border-[#33363d] pt-3 text-xs text-[#9ba0a9]">
                Works on Android &amp; iPhone
              </p>
            </div>

            <div className="hidden items-center justify-center lg:flex" aria-hidden="true">
              <ArrowRight className="h-4 w-4 text-[#9ba0a9]" />
            </div>

            <div className="flex min-w-0 flex-col gap-3 lg:col-span-4">
              <button
                type="button"
                onClick={() => setRoute('cloud')}
                className={`flex-1 rounded-2xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa] ${
                  route === 'cloud'
                    ? 'border-[#a8c7fa] bg-[#1f3155]'
                    : 'border-[#33363d] bg-[#1b1c21] opacity-75 hover:opacity-100'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-sm font-bold text-[#e6e7eb]">
                    <Cloud
                      className={`h-4 w-4 shrink-0 ${route === 'cloud' ? 'text-[#a8c7fa]' : 'text-[#9ba0a9]'}`}
                      aria-hidden="true"
                    />
                    Cloud workspace
                  </span>
                  <span className="text-xs font-medium text-[#a8c7fa]">No laptop needed</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#e6e7eb]/85">
                  Your project runs in a ready-to-go cloud space that wakes up whenever you send a
                  message—no computer required.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setRoute('local')}
                className={`flex-1 rounded-2xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6dd58c] ${
                  route === 'local'
                    ? 'border-[#6dd58c] bg-[#173823]/75'
                    : 'border-[#33363d] bg-[#1b1c21] opacity-75 hover:opacity-100'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-sm font-bold text-[#e6e7eb]">
                    <Laptop
                      className={`h-4 w-4 shrink-0 ${route === 'local' ? 'text-[#6dd58c]' : 'text-[#9ba0a9]'}`}
                      aria-hidden="true"
                    />
                    Your home or work PC
                  </span>
                  <span className="text-xs font-medium text-[#6dd58c]">Mac, Win, Linux</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#e6e7eb]/85">
                  Pair your desktop once with a QR scan so you can keep working on your own folders
                  while away from your desk.
                </p>
              </button>
            </div>

            <div className="hidden items-center justify-center lg:flex" aria-hidden="true">
              <ArrowRight className="h-4 w-4 text-[#9ba0a9]" />
            </div>

            <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-[#33363d] bg-[#1b1c21] p-5 lg:col-span-2">
              <div className="flex items-center justify-between">
                <span translate="no" className="text-xs font-semibold text-[#a8c7fa]">
                  Result
                </span>
                <Sparkles className="h-4 w-4 text-[#a8c7fa]" aria-hidden="true" />
              </div>
              <div className="mt-5">
                <h3 className="text-base font-bold text-[#e6e7eb]">Preview &amp; launch</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#9ba0a9]">
                  See your live website or app right on your phone and share the link in one tap.
                </p>
              </div>
              <p className="mt-5 flex items-center gap-1.5 border-t border-[#33363d] pt-3 text-xs font-medium text-[#6dd58c]">
                <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Ready to share
              </p>
            </div>
          </div>

          <div
            aria-live="polite"
            className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#33363d] pt-5 sm:flex-row sm:items-center"
          >
            <p className="min-w-0 break-words text-sm text-[#e6e7eb]">
              {route === 'cloud'
                ? 'Cloud mode: Start building right away from your phone—Pocket IDE handles the cloud setup and keeps your work saved automatically.'
                : 'Desktop mode: Pair your phone once with your Mac, Windows, or Linux computer so you can build on the go without carrying it.'}
            </p>
            <button
              type="button"
              onClick={() => onOpenModal(route)}
              className="w-full shrink-0 rounded-lg bg-[#a8c7fa] px-4 py-2.5 text-xs font-semibold text-[#062e6f] transition-colors hover:bg-[#bdd6fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa] sm:w-auto sm:py-2"
            >
              {route === 'cloud' ? 'See how Cloud Mode starts' : 'Get Desktop Connector'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
