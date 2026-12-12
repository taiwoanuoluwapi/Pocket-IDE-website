import { Cloud, Laptop } from 'lucide-react';
import { COMPUTE_COMPARISON, type ComputeTarget } from '../data/landingData';

interface ComputeModesProps {
  onOpenModal: (defaultMode?: ComputeTarget) => void;
}

export function ComputeModes({ onOpenModal }: ComputeModesProps) {
  return (
    <section
      id="compare"
      className="scroll-mt-20 border-t border-slate-200 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Your local computer when you have it, a cloud server when you don&apos;t
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Switch between your own machine and an on-demand cloud server without changing how
              you work in Pocket IDE.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onOpenModal('cloud')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B5FFF] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#094ED6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FFF] focus-visible:ring-offset-2"
            >
              <Cloud className="h-4 w-4" aria-hidden="true" />
              Start cloud server
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('local')}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FFF]"
            >
              <Laptop className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
              Pair local computer
            </button>
          </div>
        </div>

        <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full min-w-[600px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-[#F7F8FA] text-xs font-semibold text-slate-700">
                <th scope="col" className="w-1/3 px-6 py-4">
                  Capability
                </th>
                <th scope="col" className="w-1/3 px-6 py-4">
                  <span className="inline-flex items-center gap-2 text-slate-900">
                    <span className="h-2 w-2 rounded-full bg-[#0B5FFF]" aria-hidden="true" />
                    Cloud server
                  </span>
                </th>
                <th scope="col" className="w-1/3 px-6 py-4">
                  <span className="inline-flex items-center gap-2 text-slate-900">
                    <span className="h-2 w-2 rounded-full bg-[#0D9488]" aria-hidden="true" />
                    Local computer
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {COMPUTE_COMPARISON.map((row) => (
                <tr key={row.capability} className="align-top">
                  <th scope="row" className="px-6 py-4 font-semibold text-slate-900">
                    {row.capability}
                  </th>
                  <td className="px-6 py-4 leading-relaxed text-slate-600">{row.cloud}</td>
                  <td className="px-6 py-4 leading-relaxed text-slate-600">{row.local}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
