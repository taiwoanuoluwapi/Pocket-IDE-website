import { PERIODS, PRICE, type Period } from '../lib/site';

export function PeriodToggle({ value, onChange }: { value: Period; onChange: (p: Period) => void }) {
  return (
    <div role="radiogroup" aria-label="Billing period" className="inline-flex rounded-xl border border-[#2f313b] bg-[#17181e] p-1">
      {PERIODS.map((p) => {
        const on = value === p;
        return (
          <button
            key={p}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(p)}
            className={`rounded-lg px-3 py-2 sm:px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cdbdff] ${
              on ? 'bg-[#cdbdff] text-[#2a1a66]' : 'text-[#9ba0a9] hover:text-[#e6e7eb]'
            }`}
          >
            {PRICE[p].name}
            {p === 'yearly' && (
              <span className={`ml-1.5 text-xs font-bold ${on ? 'text-[#2a1a66]/80' : 'text-[#6dd58c]'}`}>−17%</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
