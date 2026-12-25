import { useState } from 'react';
import { ArrowRight, KeyRound } from 'lucide-react';
import { AI_MIX_STEPS, AI_OPTIONS } from '../data/landingData';

export function MixAis() {
  const [id, setId] = useState(AI_OPTIONS[0].id);
  const ai = AI_OPTIONS.find((a) => a.id === id) ?? AI_OPTIONS[0];

  return (
    <section id="ais" className="scroll-mt-20 border-t border-[#2f313b] bg-[#0e0f13] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#e6e7eb] sm:text-4xl">Three AIs. One project. Your own plans.</h2>
          <p className="mt-3 text-base leading-relaxed text-[#9ba0a9]">
            Sign in with the AI you already use, and switch whenever another one suits the job better. Your files stay where they are.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-[#2f313b] bg-[#17181e]">
          <div role="tablist" aria-label="Choose an AI" className="grid grid-cols-3 border-b border-[#2f313b]">
            {AI_OPTIONS.map((a) => {
              const on = a.id === id;
              return (
                <button
                  key={a.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setId(a.id)}
                  className={`min-h-14 min-w-0 border-b-2 px-2 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#cdbdff] sm:text-base ${
                    on ? 'border-[#cdbdff] bg-[#2b2450]/60 text-[#cdbdff]' : 'border-transparent text-[#9ba0a9] hover:text-[#e6e7eb]'
                  }`}
                >
                  <span translate="no">{a.name.replace(/^(Google|OpenAI) /, '')}</span>
                </button>
              );
            })}
          </div>
          <div role="tabpanel" className="grid gap-8 p-5 sm:p-8 lg:grid-cols-2 lg:gap-12">
            <div className="min-w-0">
              <h3 className="text-2xl font-bold text-[#e6e7eb]">{ai.badge}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#9ba0a9] sm:text-base">{ai.summary}</p>
              <p className="mt-5 flex items-start gap-2 text-sm text-[#e6e7eb]">
                <KeyRound className="mt-0.5 h-4 w-4 shrink-0 text-[#6dd58c]" aria-hidden="true" />
                <span>
                  {ai.signIn}. {ai.planNote}.
                </span>
              </p>
            </div>
            <div className="flex min-w-0 flex-col justify-center rounded-2xl bg-[#0e0f13] p-5">
              <p className="text-sm text-[#9ba0a9]">Try asking</p>
              <p className="mt-2 text-base leading-relaxed text-[#e6e7eb] sm:text-lg">“{ai.exampleTask}”</p>
            </div>
          </div>
        </div>

        <h3 className="mt-14 text-xl font-bold text-[#e6e7eb]">One way to mix them</h3>
        <ol className="mt-5 grid gap-6 md:grid-cols-3 md:gap-8">
          {AI_MIX_STEPS.map((s, i) => (
            <li key={s.ai} className="min-w-0 border-t border-[#2f313b] pt-5">
              <p className="flex items-center gap-2 text-sm font-semibold text-[#cdbdff]" translate="no">
                {s.ai}
                {i < AI_MIX_STEPS.length - 1 && <ArrowRight className="h-3.5 w-3.5 text-[#9ba0a9]" aria-hidden="true" />}
              </p>
              <p className="mt-1.5 text-lg font-bold text-[#e6e7eb]">{s.task}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#9ba0a9]">{s.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
