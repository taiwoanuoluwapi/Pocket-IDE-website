import { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { SCENARIO_STORIES } from '../data/landingData';

export function WorkflowScenarios() {
  const [selectedId, setSelectedId] = useState(SCENARIO_STORIES[0].id);
  const current = SCENARIO_STORIES.find((s) => s.id === selectedId) ?? SCENARIO_STORIES[0];

  return (
    <section
      id="scenarios"
      className="scroll-mt-20 border-t border-[#33363d] bg-[#1b1c21] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#e6e7eb] sm:text-4xl">
            Never pause a working session—build on the go
          </h2>
          <p className="mt-3 text-base text-[#9ba0a9]">
            Whether you are building your very first project or away from your desk, Pocket IDE
            keeps everything moving right from your phone.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div
            role="tablist"
            aria-label="Builder scenarios"
            className="min-w-0 divide-y divide-[#33363d] overflow-hidden rounded-2xl border border-[#33363d] bg-[#121317] lg:col-span-5"
          >
            {SCENARIO_STORIES.map((story) => {
              const active = story.id === current.id;
              return (
                <button
                  key={story.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(story.id)}
                  className={`flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#a8c7fa] ${
                    active ? 'bg-[#1f3155]' : 'hover:bg-[#1b1c21]'
                  }`}
                >
                  <div className="min-w-0">
                    <p
                      className={`text-base font-bold ${
                        active ? 'text-[#a8c7fa]' : 'text-[#e6e7eb]'
                      }`}
                    >
                      {story.situation}
                    </p>
                    <p className="mt-0.5 text-xs text-[#9ba0a9]">{story.engine}</p>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 ${
                      active ? 'text-[#a8c7fa]' : 'text-[#9ba0a9]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            aria-live="polite"
            className="flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#33363d] bg-[#121317] lg:col-span-7"
          >
            <div className="relative overflow-hidden border-b border-[#33363d]">
              <img
                src="/images/build-on-the-go.webp"
                alt="Founder using Pocket IDE on a smartphone at a café without a laptop"
                width={1000}
                height={750}
                loading="lazy"
                decoding="async"
                className="aspect-[16/9] w-full object-cover object-[center_28%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#121317] to-transparent"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-8">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#a8c7fa]">{current.engine}</p>
                <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#e6e7eb] sm:text-3xl">
                  {current.title}
                </h3>
                <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-[#9ba0a9] sm:text-base">
                  {current.narrative}
                </p>
              </div>

              <div className="mt-8 space-y-3 border-t border-[#33363d] pt-6">
                <div className="rounded-xl border border-[#33363d] bg-[#1b1c21] p-4">
                  <p className="text-xs font-medium text-[#9ba0a9]">Sent from your phone</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#e6e7eb]">
                    “{current.prompt}”
                  </p>
                </div>
                <p className="flex items-start gap-2 text-xs font-medium text-[#6dd58c] sm:items-center">
                  <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 sm:mt-0" aria-hidden="true" />
                  <span className="min-w-0 break-words">{current.outcome}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
