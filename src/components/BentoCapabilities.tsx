import { useState } from 'react';
import { Camera, Sparkles, Check, FolderHeart, Share2 } from 'lucide-react';

export function BentoCapabilities() {
  const [saved, setSaved] = useState(false);

  return (
    <section
      id="antigravity"
      className="scroll-mt-20 border-t border-[#33363d] bg-[#121317] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#e6e7eb] sm:text-4xl">
            What you can create with Pocket IDE
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#9ba0a9]">
            Designed to feel friendly from your very first project—whether you are launching your
            first landing page or shipping updates for customers.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {/* Card 1: Sketch or file to finished page */}
          <article className="flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#33363d] bg-[#1b1c21] p-5 sm:p-6 lg:col-span-7">
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#a8c7fa]">Ideas &amp; photos to live pages</span>
                <Camera className="h-4 w-4 shrink-0 text-[#a8c7fa]" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-xl font-bold text-[#e6e7eb]">
                Turn a napkin sketch, screenshot, or PDF into a real app
              </h3>
              <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[#9ba0a9]">
                Snap a photo of a rough drawing or attach documents and spreadsheets straight from
                your phone. Pocket IDE brings your visuals and notes right into the finished build.
              </p>
            </div>

            <div className="mt-6 overflow-hidden rounded-xl border border-[#33363d] bg-[#121317]">
              <img
                src="/images/sketch-to-live-site.webp"
                alt="Illustration showing a hand-drawn page sketch turning into a live mobile website with Pocket IDE"
                width={1000}
                height={562}
                loading="lazy"
                decoding="async"
                className="aspect-video w-full object-cover"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#33363d] px-4 py-3 text-xs">
                <span className="font-medium text-[#e6e7eb]">Sketch, photo, or PDF</span>
                <span className="text-[#a8c7fa]">Built by Antigravity</span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#6dd58c]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#6dd58c]" aria-hidden="true" />
                  Live website &amp; assets
                </span>
              </div>
            </div>
          </article>

          {/* Card 2: Plain-language building */}
          <article className="flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#33363d] bg-[#1b1c21] p-5 sm:p-6 lg:col-span-5">
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#a8c7fa]">Guided step-by-step</span>
                <Sparkles className="h-4 w-4 shrink-0 text-[#a8c7fa]" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-xl font-bold text-[#e6e7eb]">
                No complicated commands required
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9ba0a9]">
                Tell your AI companion what you want in plain English. It plans the work, builds
                each page, and checks everything for you.
              </p>
            </div>

            <div className="mt-6 space-y-2.5 rounded-xl border border-[#33363d] bg-[#121317] p-4 text-xs text-[#e6e7eb]">
              {[
                { label: 'Designing your pages', state: 'Done', width: 'w-full' },
                { label: 'Checking mobile layout', state: 'Done', width: 'w-full' },
                { label: 'Preparing preview link', state: 'Ready', width: 'w-5/6' },
              ].map((row) => (
                <div key={row.label} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="min-w-0 truncate">{row.label}</span>
                    <span className="shrink-0 font-medium text-[#a8c7fa]">{row.state}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-[#26282e]">
                    <div className={`h-full rounded-full bg-[#a8c7fa] ${row.width}`} />
                  </div>
                </div>
              ))}
            </div>
          </article>

          {/* Card 3: All projects organized */}
          <article className="flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#33363d] bg-[#1b1c21] p-5 sm:p-6 lg:col-span-5">
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#6dd58c]">Your project hub</span>
                <FolderHeart className="h-4 w-4 shrink-0 text-[#6dd58c]" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-xl font-bold text-[#e6e7eb]">
                Keep every project and conversation in one place
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9ba0a9]">
                Jump between your storefront, portfolio, or client idea anytime—everything stays
                neatly organized for you.
              </p>
            </div>

            <div className="mt-6 space-y-2 rounded-xl border border-[#33363d] bg-[#121317] p-3.5 text-xs">
              {[
                { name: 'Booking Storefront', state: 'Live' },
                { name: 'Personal Portfolio', state: 'Updated today' },
                { name: 'Waitlist Launch Page', state: 'Ready' },
              ].map((project) => (
                <div
                  key={project.name}
                  className="flex items-center justify-between gap-2 rounded-lg bg-[#1b1c21] px-3 py-2"
                >
                  <span className="truncate font-medium text-[#e6e7eb]">{project.name}</span>
                  <span className="shrink-0 text-[11px] text-[#6dd58c]">{project.state}</span>
                </div>
              ))}
            </div>
          </article>

          {/* Card 4: Preview & share in one tap */}
          <article className="flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#33363d] bg-[#1b1c21] p-5 sm:p-6 lg:col-span-7">
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#a8c7fa]">Preview &amp; share</span>
                <Share2 className="h-4 w-4 shrink-0 text-[#a8c7fa]" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-xl font-bold text-[#e6e7eb]">
                Test how it looks on phone &amp; desktop, then share your live link
              </h3>
              <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[#9ba0a9]">
                See your website or app live before anyone else does, save your progress safely, and
                share a working link with customers or friends in one tap.
              </p>
            </div>

            <div className="mt-6 flex flex-col justify-between gap-3 rounded-xl border border-[#33363d] bg-[#121317] p-4 sm:flex-row sm:items-center">
              <div className="min-w-0 text-xs">
                <p className="font-semibold text-[#e6e7eb]">3 pages updated &amp; verified</p>
                <p className="mt-0.5 truncate text-[#9ba0a9]">
                  Ready for visitors on phone and desktop
                </p>
              </div>
              <button
                type="button"
                aria-live="polite"
                onClick={() => setSaved((v) => !v)}
                className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa] sm:w-auto ${
                  saved
                    ? 'border border-[#6dd58c]/40 bg-[#173823] text-[#6dd58c]'
                    : 'bg-[#a8c7fa] text-[#062e6f] hover:bg-[#bdd6fc]'
                }`}
              >
                {saved ? (
                  <>
                    <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    Saved &amp; live link copied
                  </>
                ) : (
                  'Save & share live link'
                )}
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
