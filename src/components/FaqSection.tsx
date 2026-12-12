import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ROWS } from '../data/landingData';

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <p className="font-mono text-xs font-medium tracking-widest text-[#FF4D1C] uppercase">
          05 // Specifications &amp; FAQ
        </p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#F4F3EE] sm:text-4xl">
          Common questions. Straight answers.
        </h2>

        <div className="mt-10 divide-y divide-zinc-800/90 border-y border-zinc-800/90">
          {FAQ_ROWS.map((row, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={row.q}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-zinc-500">
                      0{idx + 1}
                    </span>
                    <span className="text-base font-bold text-white sm:text-lg">{row.q}</span>
                  </div>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded border border-zinc-800 bg-[#121318] text-zinc-300">
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5 text-[#FF4D1C]" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <p className="pb-6 pl-8 text-sm leading-relaxed text-zinc-400 sm:text-base">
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
