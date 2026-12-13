import type { Period } from '../lib/site';

export function PeriodToggle({ value, onChange }: { value: Period; onChange: (p: Period) => void }) {
  return (
    <div role="radiogroup" aria-label="Billing period" className="inline-flex rounded-xl border border-[#33363d] bg-[#1b1c21] p-1">
      {(['monthly', 'yearly'] as const).map((p) => {
        const on = value === p;
        return (
          <button
            key={p}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(p)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa] ${
              on ? 'bg-[#a8c7fa] text-[#062e6f]' : 'text-[#9ba0a9] hover:text-[#e6e7eb]'
            }`}
          >
            {p === 'monthly' ? 'Monthly' : 'Yearly'}
            {p === 'yearly' && (
              <span className={`ml-1.5 text-xs font-bold ${on ? 'text-[#062e6f]/80' : 'text-[#6dd58c]'}`}>−33%</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
