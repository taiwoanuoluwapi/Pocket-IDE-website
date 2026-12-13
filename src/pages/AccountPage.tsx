import { useState } from 'react';
import { ExternalLink, Github, Loader2, LogOut, Sparkles } from 'lucide-react';
import { billingReady, errorText, manageBilling, signIn, signOut } from '../lib/billing';
import { PRICE, SUPPORT_URL } from '../lib/site';
import { Card, Notice, PageShell, formatDate, primaryButton, secondaryButton } from './PageShell';
import { useAccount } from './useAccount';

export function AccountPage() {
  const { user, ent } = useAccount();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function run(fn: () => Promise<void>) {
    setError('');
    setBusy(true);
    try {
      await fn();
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(false);
    }
  }

  const status = !ent?.active
    ? ent?.premium && ent.expiresAt
      ? `Premium ended on ${formatDate(ent.expiresAt)}.`
      : 'You are on the Free plan.'
    : ent.cancelled
      ? `Premium is cancelled and stays on until ${formatDate(ent.expiresAt!)}.`
      : `Premium ${ent.plan ? PRICE[ent.plan].name.toLowerCase() : ''}. Renews on ${formatDate(ent.paidUntil ?? ent.expiresAt!)}.`;

  const days = ent?.daysLeft === 1 ? '1 day' : `${ent?.daysLeft ?? 0} days`;
  const notice = !ent?.active
    ? null
    : ent.paymentFailed
      ? { tone: 'error' as const, text: 'Your last renewal payment failed. Update your card in Manage subscription to keep Premium.' }
      : ent.endingSoon && ent.cancelled
        ? { tone: 'info' as const, text: `Premium ends in ${days}. Renew to keep your Premium features.` }
        : ent.endingSoon
          ? { tone: 'info' as const, text: `Premium renews in ${days}.` }
          : null;

  return (
    <PageShell title="Account" narrow>
      <h1 className="text-3xl font-extrabold tracking-tight">Your account</h1>
      <Card className="mt-8">
        {!billingReady ? (
          <Notice>Accounts open soon, together with Premium.</Notice>
        ) : user === undefined ? (
          <p className="flex items-center gap-2 text-sm text-[#9ba0a9]" role="status">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Loading…
          </p>
        ) : !user ? (
          <div className="space-y-4">
            <p className="text-sm text-[#9ba0a9]">Sign in with the GitHub account you use in Pocket IDE.</p>
            <button type="button" disabled={busy} onClick={() => run(signIn)} className={primaryButton}>
              <Github className="h-4 w-4" aria-hidden="true" />
              Continue with GitHub
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#9ba0a9] uppercase">Signed in as</p>
              <p className="mt-1 font-semibold">{user.displayName || user.email || 'GitHub user'}</p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#9ba0a9] uppercase">Plan</p>
              <p className="mt-1 text-sm leading-relaxed">{ent ? status : 'Loading…'}</p>
              {notice && (
                <div className="mt-3">
                  <Notice tone={notice.tone}>{notice.text}</Notice>
                </div>
              )}
            </div>
            <div className="flex flex-col gap-2.5 border-t border-[#33363d] pt-6">
              {ent?.active ? (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() =>
                    run(async () => {
                      const { url } = await manageBilling();
                      location.href = url;
                    })
                  }
                  className={primaryButton}
                >
                  {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <ExternalLink className="h-4 w-4" aria-hidden="true" />}
                  Manage subscription
                </button>
              ) : (
                <a href="/premium" className={primaryButton}>
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  {ent?.premium ? 'Renew Premium' : 'Get Premium'}
                </a>
              )}
              <button type="button" disabled={busy} onClick={() => run(signOut)} className={secondaryButton}>
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Sign out
              </button>
            </div>
            {ent?.active && (
              <p className="text-xs leading-relaxed text-[#9ba0a9]">
                Manage subscription opens Paystack, where you can change your card or cancel. Cancelling keeps Premium until the
                end of the time you paid for.
              </p>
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
        Need help?{' '}
        <a href={SUPPORT_URL} className="underline hover:text-[#e6e7eb]">
          Contact us
        </a>
      </p>
    </PageShell>
  );
}
