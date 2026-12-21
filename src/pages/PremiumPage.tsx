import { useEffect, useState } from 'react';
import { Check, Github, Loader2, ShieldCheck, Sparkles } from 'lucide-react';
import { PeriodToggle } from '../components/PeriodToggle';
import {
  billingReady,
  confirmCheckout,
  errorText,
  getPlans,
  priceLabel,
  signIn,
  startCheckout,
  type PlanPrice,
} from '../lib/billing';
import { PREMIUM_FEATURES, PRICE, SUPPORT_URL, isPeriod, type Period } from '../lib/site';
import { Card, Notice, PageShell, formatDate, primaryButton, secondaryButton } from './PageShell';
import { useAccount } from './useAccount';

const params = new URLSearchParams(location.search);
const returnedRef = params.get('reference') ?? params.get('trxref');

export function PremiumPage() {
  const [period, setPeriod] = useState<Period>(() => {
    const p = params.get('period');
    return isPeriod(p) ? p : 'weekly';
  });
  const [plans, setPlans] = useState<Partial<Record<Period, PlanPrice>> | null>(null);
  const { user, ent, reload } = useAccount();
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [confirming, setConfirming] = useState(!!returnedRef);

  useEffect(() => {
    if (billingReady) getPlans().then(setPlans).catch(() => {});
  }, []);

  useEffect(() => {
    if (user?.email && !email) setEmail(user.email);
  }, [user, email]);

  // Back from Paystack: make sure the payment is counted, then show the result.
  useEffect(() => {
    if (!returnedRef || !user) return;
    confirmCheckout({ reference: returnedRef })
      .then(async (r) => {
        if (!r.premium) setError(r.status === 'abandoned' ? 'The payment was not completed.' : 'We could not confirm the payment yet. If you were charged, it will show here within a few minutes.');
        await reload();
      })
      .catch((e) => setError(errorText(e)))
      .finally(() => {
        setConfirming(false);
        history.replaceState(null, '', '/premium');
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const price = priceLabel(plans, period, PRICE[period].label);

  async function pay() {
    setError('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter the email address for your receipt.');
      return;
    }
    setBusy(true);
    try {
      const { url } = await startCheckout({ period, email: email.trim() });
      location.href = url;
    } catch (e) {
      setError(errorText(e));
      setBusy(false);
    }
  }

  async function doSignIn() {
    setError('');
    setBusy(true);
    try {
      await signIn();
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <PageShell title="Premium" narrow>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#a8c7fa]/15 px-3 py-1 text-xs font-semibold text-[#a8c7fa]">
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        Pocket IDE Premium
      </span>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">Build more from your phone.</h1>
      <p className="mt-3 text-sm leading-relaxed text-[#9ba0a9] sm:text-base">
        Premium unlocks Pocket IDE&apos;s limits and Premium features. It works with your own Antigravity account and doesn&apos;t
        include an Antigravity or Google plan.
      </p>

      <Card className="mt-8">
        {!billingReady ? (
          <Notice>Premium payments open soon. Check back in a few days.</Notice>
        ) : user === undefined || confirming ? (
          <p className="flex items-center gap-2 text-sm text-[#9ba0a9]" role="status">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            {confirming ? 'Confirming your payment…' : 'Loading…'}
          </p>
        ) : ent?.active ? (
          <div className="space-y-5">
            <Notice tone="success">
              Premium is active{ent.expiresAt ? ` until ${formatDate(ent.expiresAt)}` : ''}. Open Pocket IDE and it will show
              Premium within a minute.
            </Notice>
            <a href="/account" className={secondaryButton}>
              Manage Premium
            </a>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <p className="flex items-baseline gap-1.5">
                <span className="text-4xl font-extrabold tracking-tight tabular-nums">{price ?? '…'}</span>
                <span className="text-sm text-[#9ba0a9]">/ {PRICE[period].per}</span>
              </p>
              <PeriodToggle value={period} onChange={setPeriod} />
            </div>

            <ul className="space-y-2.5">
              {PREMIUM_FEATURES.map((f) => (
                <li key={f} className="flex gap-2.5 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#a8c7fa]" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>

            {!user ? (
              <div className="space-y-3 border-t border-[#33363d] pt-6">
                <p className="text-sm text-[#9ba0a9]">Sign in with the GitHub account you use in the app, so Premium shows up there.</p>
                <button type="button" onClick={doSignIn} disabled={busy} className={primaryButton}>
                  <Github className="h-4 w-4" aria-hidden="true" />
                  Continue with GitHub
                </button>
              </div>
            ) : (
              <div className="space-y-4 border-t border-[#33363d] pt-6">
                <p className="text-sm text-[#9ba0a9]">
                  Signed in as <span className="font-semibold text-[#e6e7eb]">{user.displayName || user.email || 'GitHub user'}</span>
                </p>
                <label className="block">
                  <span className="text-sm font-medium">Email for receipts</span>
                  <input
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#33363d] bg-[#121317] px-4 py-3 text-sm text-[#e6e7eb] placeholder:text-[#9ba0a9] focus:border-[#a8c7fa] focus:outline-none"
                    placeholder="you@example.com"
                  />
                </label>
                <button type="button" onClick={pay} disabled={busy} className={primaryButton}>
                  {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Sparkles className="h-4 w-4" aria-hidden="true" />}
                  {ent?.premium && ent.expiresAt && !ent.active ? 'Renew Premium' : 'Continue to payment'}
                </button>
                <p className="flex items-start gap-2 text-xs leading-relaxed text-[#9ba0a9]">
                  <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Pay once with card, bank transfer, USSD or any method Paystack offers; we never see your card. Pay by card and
                  Premium renews every {PRICE[period].per} by itself (turn it off any time); otherwise we remind you before it ends.
                  Payments are non-refundable; see the{' '}
                  <a href="/terms" className="underline hover:text-[#e6e7eb]">terms</a>.
                </p>
              </div>
            )}
          </div>
        )}
        {error && (
          <div className="mt-5">
            <Notice tone="error">{error}</Notice>
          </div>
        )}
      </Card>

      <p className="mt-6 text-center text-xs text-[#9ba0a9]">
        Questions about payment?{' '}
        <a href={SUPPORT_URL} className="underline hover:text-[#e6e7eb]">
          Contact us
        </a>
      </p>
    </PageShell>
  );
}
