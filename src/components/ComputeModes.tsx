import { Cloud, Laptop } from 'lucide-react';
import { COMPUTE_COMPARISON, type ComputeTarget } from '../data/landingData';

interface ComputeModesProps {
  onOpenModal: (defaultMode?: ComputeTarget) => void;
}

export function ComputeModes({ onOpenModal }: ComputeModesProps) {
  return (
    <section
      id="compare"
      className="scroll-mt-20 border-t border-[#33363d] bg-[#121317] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#e6e7eb] sm:text-4xl">
              Cloud servers &amp; Codespaces when away, your workstation when paired
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#9ba0a9]">
              Never pause a working session—pick instant cloud servers, persistent GitHub
              Codespaces, or your own desktop computer with the same encrypted Antigravity link.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={() => onOpenModal('cloud')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#a8c7fa] px-4 py-2.5 text-xs font-semibold text-[#062e6f] transition-colors hover:bg-[#bdd6fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121317] sm:w-auto"
            >
              <Cloud className="h-4 w-4 shrink-0" aria-hidden="true" />
              Cloud Mode setup
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('local')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#33363d] bg-[#1b1c21] px-4 py-2.5 text-xs font-semibold text-[#e6e7eb] transition-colors hover:border-[#6dd58c]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6dd58c] sm:w-auto"
            >
              <Laptop className="h-4 w-4 shrink-0 text-[#6dd58c]" aria-hidden="true" />
              Desktop Connector
            </button>
          </div>
        </div>

        {/* Mobile Stacked Comparison Cards (no horizontal table scrolling on phones) */}
        <div className="mt-8 space-y-3 md:hidden">
          {COMPUTE_COMPARISON.map((row) => (
            <div
              key={row.capability}
              className="rounded-2xl border border-[#33363d] bg-[#1b1c21] p-4"
            >
              <p className="text-sm font-bold text-[#e6e7eb]">{row.capability}</p>
              <div className="mt-3 space-y-2.5 text-xs leading-relaxed">
                <div className="rounded-xl border border-[#a8c7fa]/20 bg-[#121317] p-3">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#a8c7fa]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#a8c7fa]" aria-hidden="true" />
                    Cloud Mode
                  </span>
                  <p className="mt-1 text-[#9ba0a9]">{row.cloud}</p>
                </div>
                <div className="rounded-xl border border-[#6dd58c]/20 bg-[#121317] p-3">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#6dd58c]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#6dd58c]" aria-hidden="true" />
                    Connector Mode
                  </span>
                  <p className="mt-1 text-[#9ba0a9]">{row.local}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Semantic Table */}
        <div className="mt-10 hidden overflow-x-auto rounded-2xl border border-[#33363d] bg-[#1b1c21] md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#33363d] bg-[#26282e] text-xs font-semibold text-[#e6e7eb]">
                <th scope="col" className="w-1/3 px-6 py-4">
                  Capability
                </th>
                <th scope="col" className="w-1/3 px-6 py-4">
                  <span className="inline-flex items-center gap-2 text-[#a8c7fa]">
                    <span className="h-2 w-2 rounded-full bg-[#a8c7fa]" aria-hidden="true" />
                    Cloud Mode (GitHub Actions)
                  </span>
                </th>
                <th scope="col" className="w-1/3 px-6 py-4">
                  <span className="inline-flex items-center gap-2 text-[#6dd58c]">
                    <span className="h-2 w-2 rounded-full bg-[#6dd58c]" aria-hidden="true" />
                    Connector Mode (Desktop PC)
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#33363d] text-sm">
              {COMPUTE_COMPARISON.map((row) => (
                <tr key={row.capability} className="align-top">
                  <th scope="row" className="px-6 py-4 font-semibold text-[#e6e7eb]">
                    {row.capability}
                  </th>
                  <td className="px-6 py-4 leading-relaxed text-[#9ba0a9]">{row.cloud}</td>
                  <td className="px-6 py-4 leading-relaxed text-[#9ba0a9]">{row.local}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
