import { Server, Sparkles, Rocket } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    icon: Server,
    title: 'Pick Your Engine',
    description:
      'Tap Cloud Server when you have no laptop or want to start fresh, or pick Local Computer to bridge straight into your own workstation.',
    accent: 'text-violet-300 border-violet-400/30 bg-violet-500/15',
  },
  {
    number: '02',
    icon: Sparkles,
    title: 'Prompt Antigravity',
    description:
      'Describe your feature or attach a screenshot from your phone. Antigravity edits files, installs packages, and runs tests automatically.',
    accent: 'text-emerald-300 border-emerald-400/30 bg-emerald-500/15',
  },
  {
    number: '03',
    icon: Rocket,
    title: 'Preview & Ship Live',
    description:
      'Open live preview links on your phone browser, push clean commits to GitHub, and deploy straight to production.',
    accent: 'text-cyan-300 border-cyan-400/30 bg-cyan-500/15',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative border-t border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs font-medium text-emerald-300">
            Zero Friction Setup
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            From pocket prompt to production URL in 3 steps.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative rounded-3xl border border-white/[0.08] bg-slate-900/55 p-6 backdrop-blur-sm"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${step.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-2xl font-bold text-white/15">{step.number}</span>
                </div>
                <h3 className="mt-6 font-display text-xl font-bold text-white">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
