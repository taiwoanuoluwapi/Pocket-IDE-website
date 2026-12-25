import { useEffect, useState } from 'react';
import { BarChart3, Check, Copy, Download, Github, Smartphone } from 'lucide-react';
import { Card, Notice, PageShell, primaryButton, secondaryButton } from './PageShell';
import { useAccount } from './useAccount';
import { errorText, signIn } from '../lib/billing';
import { appLink, checkCode, claimCode, normalizeCode, referralReady, rememberInvite, type CodeCheck } from '../lib/affiliate';
import { REPO_LINKS } from '../data/landingData';

const CLAIM_AFTER_SIGN_IN = 'pocketide:claim';

/** /r/CODE: an invite link. Shows who invited you, the download, and ways to keep the code. */
export function InvitePage({ rawCode }: { rawCode: string }) {
  const code = normalizeCode(rawCode);
  const { user } = useAccount();
  const [check, setCheck] = useState<CodeCheck | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [claim, setClaim] = useState<{ busy?: boolean; done?: string; error?: string }>({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!code || !referralReady) { setCheck({ valid: false }); return; }
    rememberInvite(code);
    checkCode(code).then(setCheck).catch((e) => setError(errorText(e)));
  }, [code]);

  const keep = async () => {
    if (!code) return;
    setClaim({ busy: true });
    try {
      const r = await claimCode(code);
      setClaim({ done: r.status === 'kept' ? r.code : undefined, error: r.status === 'exists' ? `Your account already has the code ${r.code}.` : undefined });
    } catch (e) {
      setClaim({ error: errorText(e) });
    }
  };

  // Back from the GitHub sign-in this page started: keep the code now.
  useEffect(() => {
    if (!user || !check?.valid || sessionStorage.getItem(CLAIM_AFTER_SIGN_IN) !== code) return;
    sessionStorage.removeItem(CLAIM_AFTER_SIGN_IN);
    void keep();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, check?.valid]);

  const signInAndKeep = async () => {
    if (!code) return;
    sessionStorage.setItem(CLAIM_AFTER_SIGN_IN, code);
    try { await signIn(); } catch (e) { setClaim({ error: errorText(e) }); }
  };

  const copy = async () => {
    if (!code) return;
    await navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const name = check?.displayName ?? code;

  return (
    <PageShell title={check?.valid ? `Invited by ${name}` : 'Invite'} narrow>
      {error ? (
        <Notice tone="error">{error}</Notice>
      ) : !check ? (
        <div className="h-64 animate-pulse rounded-2xl bg-[#17181e]" aria-label="Loading" />
      ) : !check.valid || !code ? (
        <Card>
          <h1 className="text-2xl font-semibold">We don't know that invite</h1>
          <p className="mt-2 text-sm leading-relaxed text-[#9ba0a9]">Check the link, or get Pocket IDE without a code.</p>
          <a href="/" className={`${primaryButton} mt-6`}>Go to Pocket IDE</a>
        </Card>
      ) : (
        <div className="space-y-6">
          <Card>
            <p className="text-sm font-semibold text-[#cdbdff]">You're invited</p>
            <h1 className="mt-1 text-3xl font-semibold leading-tight">{name} invited you to Pocket IDE</h1>
            <p className="mt-3 text-sm leading-relaxed text-[#9ba0a9]">Build and ship apps from your phone with Antigravity, Codex or Claude. New accounts get 30 days of Premium free, no card needed.</p>

            <div className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-[#2f313b] bg-[#0e0f13] px-4 py-3">
              <div>
                <p className="text-xs text-[#9ba0a9]">Your referral code</p>
                <p className="font-mono text-xl font-semibold tracking-wider">{code}</p>
              </div>
              <button type="button" onClick={copy} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-[#cdbdff] hover:bg-[#22232b]">
                {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            <ol className="mt-6 space-y-3 text-sm leading-relaxed">
              <li><span className="font-semibold">1. Get the Android app.</span> <span className="text-[#9ba0a9]">Install the APK from the button below.</span></li>
              <li><span className="font-semibold">2. Sign in with GitHub.</span> <span className="text-[#9ba0a9]">When the app asks for a referral code, enter {code}.</span></li>
            </ol>

            <div className="mt-6 grid gap-3">
              <a href={REPO_LINKS.latestApk} className={primaryButton}><Download className="h-4 w-4" aria-hidden />Download for Android</a>
              <a href={appLink(code)} className={secondaryButton}><Smartphone className="h-4 w-4" aria-hidden />Already have it? Open in Pocket IDE</a>
            </div>
          </Card>

          <Card>
            <h2 className="text-lg font-semibold">Skip typing the code</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#9ba0a9]">Sign in with the GitHub account you'll use in the app. We'll keep {code} for it, and it's added when you first sign in on your phone.</p>
            <div className="mt-4 space-y-3">
              {claim.done ? (
                <Notice tone="success">Saved. {claim.done} is kept for {user?.displayName ? `@${user.displayName}` : 'your GitHub account'}.</Notice>
              ) : user ? (
                <button type="button" onClick={keep} disabled={claim.busy} className={primaryButton}><Check className="h-4 w-4" aria-hidden />{claim.busy ? 'Saving…' : `Keep ${code} for my account`}</button>
              ) : (
                <button type="button" onClick={signInAndKeep} disabled={user === undefined} className={secondaryButton}><Github className="h-4 w-4" aria-hidden />Sign in with GitHub to keep it</button>
              )}
              {claim.error ? <Notice tone="error">{claim.error}</Notice> : null}
            </div>
          </Card>

          <a href={`/affiliates/${code}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#cdbdff] hover:underline">
            <BarChart3 className="h-4 w-4" aria-hidden />See how many people joined with {code}
          </a>
        </div>
      )}
    </PageShell>
  );
}
