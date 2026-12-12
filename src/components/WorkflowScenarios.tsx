import { useState } from 'react';
import { ArrowRight, Terminal } from 'lucide-react';
import { SCENARIO_STORIES } from '../data/landingData';

export function WorkflowScenarios() {
  const [selectedId, setSelectedId] = useState(SCENARIO_STORIES[0].id);
  const current = SCENARIO_STORIES.find((s) => s.id === selectedId) ?? SCENARIO_STORIES[0];

  return (
    <section
      id="scenarios"
      className="scroll-mt-20 border-t border-slate-200 bg-[#F7F8FA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Built for days when you do not have a laptop
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Select a situation to see how Pocket IDE handles real projects from your phone.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div
            role="tablist"
            aria-label="Builder scenarios"
            className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white lg:col-span-5"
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
                  className={`flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B5FFF] ${
                    active ? 'bg-[#0B5FFF]/[0.06]' : 'hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <p
                      className={`text-base font-bold ${
                        active ? 'text-[#0B5FFF]' : 'text-slate-900'
                      }`}
                    >
                      {story.situation}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">{story.engine}</p>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 ${
                      active ? 'text-[#0B5FFF]' : 'text-slate-400'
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
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7"
          >
            <div>
              <p className="text-xs font-semibold text-[#0B5FFF]">{current.engine}</p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {current.title}
              </h3>
              <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-slate-600 sm:text-base">
                {current.narrative}
              </p>
            </div>

            <div className="mt-8 space-y-3 border-t border-slate-100 pt-6">
              <div className="rounded-xl border border-slate-200 bg-[#F7F8FA] p-4">
                <p className="text-xs font-medium text-slate-500">Sent from your phone</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-900">
                  “{current.prompt}”
                </p>
              </div>
              <p className="flex items-center gap-2 font-mono text-xs font-medium text-[#0D9488] tabular-nums">
                <Terminal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{current.outcome}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
