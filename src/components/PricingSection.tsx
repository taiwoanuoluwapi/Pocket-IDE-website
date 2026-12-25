import { useEffect, useState, type ReactNode } from 'react';
import { ArrowLeftRight, Check, Cloud, Hexagon } from 'lucide-react';
import { REPO_LINKS } from '../data/landingData';
import { billingReady, getPlans, priceLabel, type PlanPrice } from '../lib/billing';
import { FREE_FEATURES, MANAGER_FEATURES, MANAGER_PRICE, PREMIUM_FEATURES, PRICE, type Period } from '../lib/site';

export function PricingSection() {
  const [period, setPeriod] = useState<Period>('monthly');
  const [plans, setPlans] = useState<Partial<Record<Period, PlanPrice>> | null>(null);

  useEffect(() => {
    if (billingReady) getPlans().then(setPlans).catch(() => {});
  }, []);

  const price = PRICE[period];
  const label = priceLabel(plans, period, price.label) ?? '…';

  return (
    <section
      id="pricing"
      className="relative scroll-mt-20 border-t border-white/[0.07] bg-[#08080c] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgba(167,139,250,0.14),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.08em] text-[#c8b6ff] uppercase">Simple pricing</p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.03em] text-[#f6f6fa] sm:text-5xl">
            Start free. Upgrade when you ship more.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#a1a1b5] sm:text-base">
            Simple, honest pricing for solo founders and busy teams.
          </p>

          <div
            role="tablist"
            aria-label="Billing period"
            className="mt-6 inline-flex gap-1 rounded-full border border-white/[0.09] bg-[#111119] p-1"
          >
            {(
              [
                { id: 'weekly', label: 'Weekly' },
                { id: 'monthly', label: 'Monthly' },
                { id: 'yearly', label: 'Yearly · Save 17%' },
              ] as const
            ).map((opt) => {
              const active = period === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setPeriod(opt.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8b6ff] sm:text-sm ${
                    active ? 'bg-[#c8b6ff] text-[#140f24]' : 'text-[#a1a1b5] hover:text-[#f6f6fa]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          <PlanCard
            name="Free"
            price="₦0"
            per="forever"
            note="Try cloud building with your own accounts"
            features={FREE_FEATURES}
            cta={
              <a
                href={REPO_LINKS.latestApk}
                className="inline-flex h-12 w-full items-center justify-center rounded-[13px] border border-white/[0.09] bg-white/[0.04] px-5 text-sm font-semibold text-[#f6f6fa] transition-colors hover:border-[#c8b6ff]/50 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8b6ff]"
              >
                Download free
              </a>
            }
          />
          <PlanCard
            highlight
            name="Premium"
            badge="Most popular"
            price={label}
            per={price.per}
            note={price.note ?? 'Cancel renewal anytime'}
            features={PREMIUM_FEATURES}
            cta={
              <a
                href={`/premium?period=${period}`}
                className="inline-flex h-12 w-full items-center justify-center rounded-[13px] bg-[#c8b6ff] px-5 text-sm font-bold text-[#140f24] transition-colors hover:bg-[#ddd2ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8b6ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#12121b]"
              >
                Get Premium
              </a>
            }
          />
          <PlanCard
            name="Project Manager"
            badge="Preview"
            badgeTone="mint"
            price={MANAGER_PRICE.label}
            per={MANAGER_PRICE.per}
            note="Available in preview inside the app"
            features={MANAGER_FEATURES}
            cta={
              <a
                href={REPO_LINKS.latestApk}
                className="inline-flex h-12 w-full items-center justify-center rounded-[13px] border border-white/[0.09] bg-white/[0.04] px-5 text-sm font-semibold text-[#f6f6fa] transition-colors hover:border-[#6ee7b7]/45 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8b6ff]"
              >
                Join preview
              </a>
            }
          />
        </div>

        <div className="mt-7 flex flex-col justify-between gap-5 rounded-[18px] border border-white/[0.085] bg-white/[0.025] px-6 py-5 lg:flex-row lg:items-center">
          <div className="flex flex-wrap gap-x-9 gap-y-4">
            <div className="flex items-center gap-3 text-sm text-[#a1a1b5]">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#c8b6ff]/12 text-[#c8b6ff]">
                <Hexagon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>
                <strong className="block font-semibold text-[#f6f6fa]">Bring your team</strong>
                Shared repos, orgs &amp; invites
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm text-[#a1a1b5]">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#c8b6ff]/12 text-[#c8b6ff]">
                <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>
                <strong className="block font-semibold text-[#f6f6fa]">Phone + Desktop web</strong>
                Pick up on any screen
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm text-[#a1a1b5]">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#c8b6ff]/12 text-[#c8b6ff]">
                <Cloud className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>
                <strong className="block font-semibold text-[#f6f6fa]">Private GitHub storage</strong>
                Chats &amp; files stay in your account
              </span>
            </div>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-[#717187] lg:text-right">
            Subscriptions pay for Pocket IDE features only. Your GitHub, Antigravity, Codex, and Claude accounts stay yours.
          </p>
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
  badge?: string;
  badgeTone?: 'violet' | 'mint';
}) {
  return (
    <div
      className={`flex flex-col rounded-3xl border p-7 ${
        props.highlight
          ? 'border-[#c8b6ff]/45 bg-gradient-to-b from-[#c8b6ff]/[0.12] via-[#12121b] to-[#12121b] shadow-[0_24px_60px_rgba(124,92,255,0.14)]'
          : 'border-white/[0.09] bg-[#111119]'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-xl font-bold text-[#f6f6fa]">{props.name}</h3>
        {props.badge && (
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
              props.badgeTone === 'mint'
                ? 'bg-[#6ee7b7]/15 text-[#6ee7b7]'
                : 'bg-[#c8b6ff]/15 text-[#e9e2ff]'
            }`}
          >
            {props.badge}
          </span>
        )}
      </div>
      <p className="mt-3 flex items-baseline gap-1.5">
        <span className="text-4xl font-extrabold tracking-[-0.04em] text-[#f6f6fa] tabular-nums sm:text-[2.75rem]">
          {props.price}
        </span>
        <span className="text-sm text-[#a1a1b5]">/ {props.per}</span>
      </p>
      <p className="mt-1.5 min-h-[18px] text-xs text-[#717187]">{props.note ?? ''}</p>
      <ul className="mt-5 flex-1 space-y-2.5">
        {props.features.map((f) => (
          <li key={f} className="flex gap-2.5 text-sm leading-snug text-[#dcdce8]">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#6ee7b7]" aria-hidden="true" />
            {f}
          </li>
        ))}
      </ul>
      <div className="mt-7">{props.cta}</div>
    </div>
  );
}
