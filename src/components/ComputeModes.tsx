import { Cloud, Laptop, ArrowUpRight } from 'lucide-react';
import { COMPUTE_COMPARISON, type ComputeTarget } from '../data/landingData';

interface ComputeModesProps {
  onOpenModal: (defaultMode?: ComputeTarget) => void;
}

export function ComputeModes({ onOpenModal }: ComputeModesProps) {
  return (
    <section
      id="compare"
      className="paper-grid relative border-y border-zinc-300 bg-[#F4F3EE] py-20 text-[#09090B] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-widest text-[#FF4D1C] uppercase">
              03 // Cloud vs. Local Matrix
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#09090B] sm:text-5xl">
              Your local computer when you have it.{' '}
              <span className="font-serif-editorial text-4xl font-normal italic text-zinc-600 sm:text-5xl">
                A cloud server when you don&apos;t.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onOpenModal('cloud')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#09090B] px-5 py-3 text-xs font-bold text-[#F4F3EE] transition hover:bg-zinc-800"
            >
              <Cloud className="h-4 w-4 text-[#FF4D1C]" />
              Start Cloud Server
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('local')}
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-400 bg-white px-5 py-3 text-xs font-bold text-[#09090B] transition hover:border-[#09090B]"
            >
              <Laptop className="h-4 w-4" />
              Pair Local PC
            </button>
          </div>
        </div>

        {/* Crisp Editorial Spec Table */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-zinc-300 bg-white shadow-sm">
          {/* Desktop Header */}
          <div className="hidden grid-cols-12 border-b border-zinc-200 bg-zinc-100/80 px-6 py-4 font-mono text-[11px] font-bold tracking-wider text-zinc-600 uppercase md:grid">
            <div className="col-span-4">Dimension</div>
            <div className="col-span-4 flex items-center gap-2 text-[#09090B]">
              <span className="h-2 w-2 rounded-full bg-[#FF4D1C]" />
              Cloud-Based Server
            </div>
            <div className="col-span-4 flex items-center gap-2 text-[#09090B]">
              <span className="h-2 w-2 rounded-full bg-[#10D98D]" />
              Local Computer Bridge
            </div>
          </div>

          <div className="divide-y divide-zinc-200">
            {COMPUTE_COMPARISON.map((row) => (
              <div
                key={row.capability}
                className="grid gap-4 px-5 py-5 md:grid-cols-12 md:items-center md:px-6"
              >
                <div className="md:col-span-4">
                  <p className="text-sm font-bold text-[#09090B]">{row.capability}</p>
                </div>
                <div className="md:col-span-4">
                  <span className="mb-1 block font-mono text-[10px] font-semibold text-[#FF4D1C] uppercase md:hidden">
                    Cloud Server
                  </span>
                  <p className="text-sm leading-relaxed text-zinc-700">{row.cloud}</p>
                </div>
                <div className="md:col-span-4">
                  <span className="mb-1 block font-mono text-[10px] font-semibold text-emerald-700 uppercase md:hidden">
                    Local Computer
                  </span>
                  <p className="text-sm leading-relaxed text-zinc-700">{row.local}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
