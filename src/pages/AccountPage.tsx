import { useEffect, useState } from 'react';
import { CreditCard, Github, Loader2, LogOut, RefreshCw, Sparkles, Trash2 } from 'lucide-react';
import { billingReady, errorText, removeCard, setAutoRenew, signIn, signOut, startCheckout } from '../lib/billing';
import { PRICE, SUPPORT_URL } from '../lib/site';
import { Card, Notice, PageShell, formatDate, primaryButton, secondaryButton } from './PageShell';
import { useAccount } from './useAccount';

const label = 'text-xs font-semibold tracking-wide text-[#9ba0a9] uppercase';

export function AccountPage() {
  const { user, ent, reload } = useAccount();
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [confirmRemove, setConfirmRemove] = useState(false);

  useEffect(() => {
    if (!confirmRemove) return;
    const t = setTimeout(() => setConfirmRemove(false), 5000);
    return () => clearTimeout(t);
  }, [confirmRemove]);

  async function run(name: string, fn: () => Promise<void>) {
    setError('');
    setBusy(name);
    try {
      await fn();
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(null);
    }
  }

  const renewOn = !!ent?.autoRenew;
  const ends = ent?.paidUntil ?? ent?.expiresAt;
  const status = !ent?.active
    ? ent?.premium && ent.expiresAt
      ? `Premium ended on ${formatDate(ent.expiresAt)}.`
      : 'You are on the Free plan.'
    : `Premium ${ent.plan ? PRICE[ent.plan].name.toLowerCase() : ''}. ${
        renewOn ? `Renews on ${formatDate(ends!)}.` : `Paid until ${formatDate(ends!)}.`
      }`;

  const days = ent?.daysLeft === 1 ? '1 day' : `${ent?.daysLeft ?? 0} days`;
  const notice = !ent?.active
    ? null
    : ent.paymentFailed
      ? { tone: 'error' as const, text: "Your card payment didn't go through. Renew below with any payment method to keep Premium." }
      : ent.endingSoon && !renewOn
        ? { tone: 'info' as const, text: `Premium ends in ${days}. Renew to keep your Premium features.` }
        : ent.endingSoon
          ? { tone: 'info' as const, text: `Premium renews in ${days} on your saved card.` }
          : null;

  const card = ent?.card;
  const spin = (name: string) => busy === name && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />;

  async function renew() {
    const { url } = await startCheckout({ period: ent?.plan ?? 'monthly', email: user?.email ?? undefined, renew: true });
    location.href = url;
  }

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
            <button type="button" disabled={!!busy} onClick={() => run('signin', signIn)} className={primaryButton}>
              <Github className="h-4 w-4" aria-hidden="true" />
              Continue with GitHub
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div>
              <p className={label}>Signed in as</p>
              <p className="mt-1 font-semibold">{user.displayName || user.email || 'GitHub user'}</p>
            </div>
            <div>
              <p className={label}>Plan</p>
              <p className="mt-1 text-sm leading-relaxed">{ent ? status : 'Loading…'}</p>
              {notice && (
                <div className="mt-3">
                  <Notice tone={notice.tone}>{notice.text}</Notice>
                </div>
              )}
            </div>

            {ent?.active && (
              <div>
                <p className={label}>Payment</p>
                {card ? (
                  <div className="mt-2 space-y-3">
                    <div className="flex items-center gap-3 rounded-xl border border-[#33363d] bg-[#121317] px-4 py-3">
                      <CreditCard className="h-5 w-5 shrink-0 text-[#a8c7fa]" aria-hidden="true" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold capitalize">
                          {card.brand} •••• {card.last4}
                        </p>
                        <p className="text-xs text-[#9ba0a9]">
                          Expires {card.expMonth}/{card.expYear.slice(-2)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p id="renew-label" className="text-sm font-medium">
                          Renew automatically
                        </p>
                        <p className="text-xs text-[#9ba0a9]">
                          {renewOn ? 'We charge this card when your paid time ends.' : "Off: we'll remind you to renew instead."}
                        </p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={renewOn}
                        aria-labelledby="renew-label"
                        disabled={!!busy}
                        onClick={() =>
                          run('toggle', async () => {
                            await setAutoRenew(!renewOn);
                            await reload();
                          })
                        }
                        className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8c7fa] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1b1c21] disabled:opacity-60 ${
                          renewOn ? 'bg-[#a8c7fa]' : 'bg-[#33363d]'
                        }`}
                      >
                        <span
                          className={`inline-block h-5 w-5 rounded-full transition-transform ${
                            renewOn ? 'translate-x-6 bg-[#062e6f]' : 'translate-x-1 bg-[#9ba0a9]'
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="mt-1 text-sm leading-relaxed text-[#9ba0a9]">
                    No card saved. Pay by card when you renew and Premium can renew by itself.
                  </p>
                )}
              </div>
            )}

            <div className="flex flex-col gap-2.5 border-t border-[#33363d] pt-6">
              {ent?.active ? (
                <button type="button" disabled={!!busy} onClick={() => run('renew', renew)} className={primaryButton}>
                  {spin('renew') || <RefreshCw className="h-4 w-4" aria-hidden="true" />}
                  {card ? 'Renew now or use a new card' : 'Renew now'}
                </button>
              ) : (
                <a href="/premium" className={primaryButton}>
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  {ent?.premium ? 'Renew Premium' : 'Get Premium'}
                </a>
              )}
              {ent?.active && card && (
                <button
                  type="button"
                  disabled={!!busy}
                  onClick={() =>
                    confirmRemove
                      ? run('remove', async () => {
                          await removeCard();
                          setConfirmRemove(false);
                          await reload();
                        })
                      : setConfirmRemove(true)
                  }
                  className={`${secondaryButton} ${confirmRemove ? 'border-[#f2b8b5]/60 text-[#f2b8b5]' : ''}`}
                >
                  {spin('remove') || <Trash2 className="h-4 w-4" aria-hidden="true" />}
                  {confirmRemove ? 'Tap again to remove the card' : 'Remove card'}
                </button>
              )}
              <button type="button" disabled={!!busy} onClick={() => run('signout', signOut)} className={secondaryButton}>
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Sign out
              </button>
            </div>
            {ent?.active && (
              <p className="text-xs leading-relaxed text-[#9ba0a9]">
                Renewing early adds a full {ent.plan ? PRICE[ent.plan].per : 'period'} to the time you have left. You can pay with any
                method Paystack offers; only cards can renew by themselves. Removing the card or turning renewal off keeps Premium
                until the end of the time you paid for. Payments are non-refundable.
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
