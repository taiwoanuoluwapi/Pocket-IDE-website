import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ROWS } from '../data/landingData';

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-t border-[#33363d] bg-[#121317] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-[#e6e7eb] sm:text-4xl">
          Common questions
        </h2>

        <div className="mt-8 divide-y divide-[#33363d] border-y border-[#33363d]">
          {FAQ_ROWS.map((row, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={row.q}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#a8c7fa] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
                >
                  <span className="text-base font-semibold text-[#e6e7eb] sm:text-lg">{row.q}</span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#33363d] bg-[#1b1c21] text-[#e6e7eb]">
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5 text-[#a8c7fa]" aria-hidden="true" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <p className="max-w-[70ch] pb-6 text-sm leading-relaxed text-[#9ba0a9] sm:text-base">
                    {row.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
