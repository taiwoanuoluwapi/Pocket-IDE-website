import { useState } from 'react';
import { Smartphone, Laptop, Lightbulb, CheckCircle2, MessageSquareCode, Rocket } from 'lucide-react';
import { WORKFLOW_SCENARIOS } from '../data/landingData';

const SCENARIO_ICONS = {
  'no-laptop': Smartphone,
  'local-bridge': Laptop,
  'new-project-away': Lightbulb,
};

const MODE_BADGE_CLASS = {
  emerald: 'border-emerald-400/30 bg-emerald-500/15 text-emerald-300',
  cyan: 'border-cyan-400/30 bg-cyan-500/15 text-cyan-300',
  violet: 'border-violet-400/30 bg-violet-500/15 text-violet-300',
};

export function WorkflowScenarios() {
  const [activeId, setActiveId] = useState(WORKFLOW_SCENARIOS[0].id);
  const current = WORKFLOW_SCENARIOS.find((item) => item.id === activeId) ?? WORKFLOW_SCENARIOS[0];

  return (
    <section id="scenarios" className="relative border-t border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1 font-mono text-xs font-medium text-slate-300">
            Real-World Workflows
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Built for every moment you don&apos;t have a laptop.
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Whether you&apos;re building purely from a phone, commuting away from your desk, or
            starting a brand-new project on the road.
          </p>
        </div>

        {/* Scenario Selector Tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {WORKFLOW_SCENARIOS.map((scenario) => {
            const Icon = SCENARIO_ICONS[scenario.id as keyof typeof SCENARIO_ICONS] ?? Smartphone;
            const active = scenario.id === current.id;

            return (
              <button
                key={scenario.id}
                type="button"
                onClick={() => setActiveId(scenario.id)}
                className={`inline-flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-sm font-semibold transition ${
                  active
                    ? 'border-emerald-400/50 bg-emerald-500/15 text-white shadow-lg shadow-emerald-500/10'
                    : 'border-white/10 bg-slate-900/60 text-slate-300 hover:border-white/20 hover:text-white'
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? 'text-emerald-400' : 'text-slate-400'}`} />
                {scenario.persona}
              </button>
            );
          })}
        </div>

        {/* Active Scenario Panel */}
        <div className="mt-8 grid gap-6 rounded-3xl border border-white/[0.09] bg-slate-900/60 p-6 backdrop-blur-xl sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span
              className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs font-medium ${MODE_BADGE_CLASS[current.modeColor]}`}
            >
              {current.mode}
            </span>
            <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
              {current.headline}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {current.summary}
            </p>

            <ul className="mt-6 space-y-3">
              {current.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#060a13] p-5 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
                <MessageSquareCode className="h-4 w-4 text-emerald-400" />
                <span>Sent from Pocket IDE</span>
              </div>
              <p className="mt-3 rounded-2xl border border-white/[0.07] bg-slate-900/90 p-3.5 text-sm leading-relaxed text-slate-100">
                &ldquo;{current.samplePrompt}&rdquo;
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/10 p-4">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-emerald-300">
                <Rocket className="h-4 w-4" />
                <span>Build Result</span>
              </div>
              <p className="mt-1.5 text-sm font-medium text-white">{current.outcome}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
