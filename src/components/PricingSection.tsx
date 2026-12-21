import { useEffect, useState, type ReactNode } from 'react';
import { Check, Download, Sparkles } from 'lucide-react';
import { REPO_LINKS } from '../data/landingData';
import { billingReady, getPlans, priceLabel, type PlanPrice } from '../lib/billing';
import { FREE_FEATURES, PREMIUM_FEATURES, PRICE, type Period } from '../lib/site';
import { PeriodToggle } from './PeriodToggle';
import { FESTIVE } from '../lib/season';

export function PricingSection() {
  const [period, setPeriod] = useState<Period>('weekly');
  const [plans, setPlans] = useState<Partial<Record<Period, PlanPrice>> | null>(null);
  useEffect(() => {
    if (billingReady) getPlans().then(setPlans).catch(() => {});
  }, []);
  const price = PRICE[period];
  const label = priceLabel(plans, period, price.label) ?? '…';

  return (
    <section id="pricing" className="scroll-mt-20 border-t border-[#33363d] bg-[#121317] py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            {FESTIVE && (
              <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#f28b82]/30 bg-[#3a1d1d] px-3 py-1 text-xs font-semibold text-[#f6aea9]">
                <span aria-hidden="true">🎁</span> Holiday season · No break from building
              </p>
            )}
            <h2 className="text-3xl font-bold tracking-tight text-[#e6e7eb] sm:text-4xl">{FESTIVE ? 'Unwrap more this Christmas. Free to start.' : <>Free to start. Premium when you&apos;re ready.</>}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9ba0a9] sm:text-base">
              Pocket IDE works with your own Antigravity account. Premium pays for Pocket IDE features; it doesn&apos;t include an
              Antigravity or Google plan.
            </p>
          </div>
          <PeriodToggle value={period} onChange={setPeriod} />
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <PlanCard
            name="Free"
            price="$0"
            per="forever"
            features={FREE_FEATURES}
            cta={
              <a
                href={REPO_LINKS.latestApk}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#33363d] bg-[#26282e] px-5 py-3 text-sm font-semibold text-[#e6e7eb] transition-colors hover:border-[#a8c7fa]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download the app
              </a>
            }
          />
          <PlanCard
            highlight
            name="Premium"
            price={label}
            per={price.per}
            note={price.note ?? 'renewal can be turned off'}
            features={PREMIUM_FEATURES}
            cta={
              <a
                href={`/premium?period=${period}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#a8c7fa] px-5 py-3 text-sm font-bold text-[#062e6f] transition-colors hover:bg-[#bdd6fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1b1c21]"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Get Premium
              </a>
            }
          />
        </div>
      </div>
    </section>
  );
}

function PlanCard(props: {
  name: string;
  price: string;
  per: string;
  note?: string;
  features: string[];
  cta: ReactNode;
  highlight?: boolean;
}) {
  return (
    <div
      className={`flex flex-col rounded-2xl border p-6 sm:p-8 ${
        props.highlight ? 'border-[#a8c7fa]/50 bg-[#1f3155]/40' : 'border-[#33363d] bg-[#1b1c21]'
      }`}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-[#e6e7eb]">{props.name}</h3>
        {props.highlight && (
          <span className="rounded-full bg-[#a8c7fa]/15 px-2.5 py-1 text-xs font-semibold text-[#a8c7fa]">Most features</span>
        )}
      </div>
      <p className="mt-4 flex items-baseline gap-1.5">
        <span className="text-4xl font-extrabold tracking-tight text-[#e6e7eb] tabular-nums">{props.price}</span>
        <span className="text-sm text-[#9ba0a9]">/ {props.per}</span>
      </p>
      <p className="mt-1 h-5 text-xs text-[#9ba0a9]">{props.note ?? ''}</p>
      <ul className="mt-6 flex-1 space-y-3">
        {props.features.map((f) => (
          <li key={f} className="flex gap-2.5 text-sm text-[#e6e7eb]">
            <Check className={`mt-0.5 h-4 w-4 shrink-0 ${props.highlight ? 'text-[#a8c7fa]' : 'text-[#6dd58c]'}`} aria-hidden="true" />
            {f}
          </li>
        ))}
      </ul>
      <div className="mt-8">{props.cta}</div>
    </div>
  );
}
