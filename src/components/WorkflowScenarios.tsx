import { useState } from 'react';
import { ArrowRight, Terminal } from 'lucide-react';
import { SCENARIO_STORIES } from '../data/landingData';

export function WorkflowScenarios() {
  const [selectedId, setSelectedId] = useState(SCENARIO_STORIES[0].id);
  const current = SCENARIO_STORIES.find((s) => s.id === selectedId) ?? SCENARIO_STORIES[0];

  return (
    <section id="scenarios" className="relative border-b border-zinc-800/80 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-widest text-[#FF4D1C] uppercase">
            04 // Field Scenarios
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#F4F3EE] sm:text-4xl">
            Built for builders without a laptop on hand.
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Left Interactive Index List */}
          <div className="divide-y divide-zinc-800/80 border-y border-zinc-800/80 lg:col-span-5">
            {SCENARIO_STORIES.map((story) => {
              const active = story.id === current.id;
              return (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => setSelectedId(story.id)}
                  className={`flex w-full items-center justify-between gap-4 px-3 py-5 text-left transition ${
                    active ? 'bg-[#121318]' : 'hover:bg-[#0D0E12]'
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-mono text-xs font-bold ${
                        active ? 'text-[#FF4D1C]' : 'text-zinc-600'
                      }`}
                    >
                      {story.index}
                    </span>
                    <div>
                      <p
                        className={`text-base font-bold ${
                          active ? 'text-white' : 'text-zinc-400'
                        }`}
                      >
                        {story.situation}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-zinc-500">{story.engine}</p>
                    </div>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition ${
                      active ? 'translate-x-0.5 text-[#FF4D1C]' : 'text-zinc-600'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Detailed Readout */}
          <div className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#0E0F13] p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#FF4D1C]">
                  SCENARIO {current.index} // {current.engine.toUpperCase()}
                </span>
              </div>
              <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {current.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                {current.narrative}
              </p>
            </div>

            <div className="mt-8 space-y-3 border-t border-zinc-800 pt-6">
              <div className="rounded-xl border border-zinc-800 bg-[#09090B] p-4">
                <p className="font-mono text-[10px] text-zinc-500">PROMPT FROM PHONE</p>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-200 sm:text-sm">
                  &ldquo;{current.prompt}&rdquo;
                </p>
              </div>
              <div className="flex items-center gap-2.5 font-mono text-xs text-[#10D98D]">
                <Terminal className="h-3.5 w-3.5 shrink-0" />
                <span>{current.telemetry}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
