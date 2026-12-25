import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Search } from 'lucide-react';
import { Card, Notice, PageShell, primaryButton } from './PageShell';
import { errorText } from '../lib/billing';
import { inviteLink, loadStats, normalizeCode, referralReady, type CodeStats } from '../lib/affiliate';

/** /affiliates and /affiliates/CODE: anyone can look up a code's numbers. Counts only, never who. */
export function AffiliatePage({ rawCode }: { rawCode?: string }) {
  const code = rawCode ? normalizeCode(rawCode) : null;
  return code ? <CodeStatsView code={code} /> : <Lookup bad={!!rawCode} />;
}

function Lookup({ bad }: { bad: boolean }) {
  const [value, setValue] = useState('');
  const [error, setError] = useState(bad ? "That isn't a referral code. Codes are 4 to 16 letters and numbers." : '');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const c = normalizeCode(value);
    if (!c) { setError("That isn't a referral code. Codes are 4 to 16 letters and numbers."); return; }
    location.assign(`/affiliates/${c}`);
  };
  return (
    <PageShell title="Referral stats" narrow>
      <Card>
        <h1 className="text-2xl font-semibold">Referral stats</h1>
        <p className="mt-2 text-sm leading-relaxed text-[#9ba0a9]">See how many people joined Pocket IDE with a referral code.</p>
        <form onSubmit={submit} className="mt-6 space-y-3">
          <label htmlFor="code" className="block text-sm font-semibold">Referral code</label>
          <input id="code" value={value} onChange={(e) => setValue(e.target.value.toUpperCase())} placeholder="e.g. GDGOAU" maxLength={16} autoCapitalize="characters" autoComplete="off"
            className="w-full rounded-xl border border-[#2f313b] bg-[#0e0f13] px-4 py-3 font-mono tracking-wider text-[#e6e7eb] placeholder:text-[#9ba0a9] focus:border-[#cdbdff] focus:outline-none" />
          {error ? <Notice tone="error">{error}</Notice> : null}
          <button type="submit" className={primaryButton}><Search className="h-4 w-4" aria-hidden />See stats</button>
        </form>
      </Card>
      <a href="/affiliates/dashboard" className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-[#cdbdff] hover:underline">Have a code? Open your referral dashboard</a>
    </PageShell>
  );
}

const NUMBERS: { key: keyof Pick<CodeStats, 'signups' | 'active' | 'trials' | 'paid'>; label: string; hint: string }[] = [
  { key: 'signups', label: 'Sign-ups', hint: 'Joined with this code' },
  { key: 'active', label: 'Active', hint: 'Used the app on 3 or more days' },
  { key: 'trials', label: 'On a trial', hint: 'Started the free Premium trial' },
  { key: 'paid', label: 'Paid', hint: 'Bought Premium at least once' },
];

function CodeStatsView({ code }: { code: string }) {
  const [stats, setStats] = useState<CodeStats | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!referralReady) { setError('Referral stats are not set up yet.'); return; }
    loadStats(code).then(setStats).catch((e) => setError(errorText(e)));
  }, [code]);

  const copy = async () => {
    await navigator.clipboard?.writeText(inviteLink(code)).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const max = Math.max(1, ...(stats?.weekly.map((w) => w.signups) ?? [1]));
  const name = stats?.displayName ?? code;

  return (
    <PageShell title={`${name} referral stats`}>
      {error ? (
        <Card>
          <h1 className="text-2xl font-semibold">No stats for {code}</h1>
          <Notice tone="error">{error}</Notice>
          <a href="/affiliates" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-[#cdbdff] hover:underline">Look up another code</a>
        </Card>
      ) : !stats ? (
        <div className="h-72 animate-pulse rounded-2xl bg-[#17181e]" aria-label="Loading" />
      ) : (
        <div className="space-y-6">
          <div>
            <p className="font-mono text-sm font-semibold tracking-wider text-[#cdbdff]">{stats.code}</p>
            <h1 className="mt-1 text-3xl font-semibold">{name}</h1>
            <p className="mt-2 text-sm text-[#9ba0a9]">People who joined Pocket IDE with this code. Live, updated every minute.</p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {NUMBERS.map((n) => (
              <div key={n.key} className="rounded-2xl border border-[#2f313b] bg-[#17181e] p-4">
                <p className="text-3xl font-semibold tabular-nums">{stats[n.key].toLocaleString()}</p>
                <p className="mt-1 text-sm font-semibold">{n.label}</p>
                <p className="mt-1 text-xs leading-snug text-[#9ba0a9]">{n.hint}</p>
              </div>
            ))}
          </div>

          <Card>
            <h2 className="text-base font-semibold">Sign-ups per week</h2>
            <p className="mt-1 text-xs text-[#9ba0a9]">{stats.signups ? 'The last 12 weeks' : 'No sign-ups yet. Each new one shows here.'}</p>
            <div className="mt-5 flex h-36 items-end gap-1.5" role="img" aria-label={`Sign-ups per week: ${stats.weekly.map((w) => w.signups).join(', ')}`}>
              {stats.weekly.map((w) => (
                <div key={w.week} className="flex flex-1 flex-col items-center gap-1">
                  <span className="text-[10px] tabular-nums text-[#9ba0a9]">{w.signups || ''}</span>
                  <div className="w-full rounded-t bg-[#cdbdff]" style={{ height: `${Math.max(2, (w.signups / max) * 100)}%`, opacity: w.signups ? 1 : 0.25 }} />
                </div>
              ))}
            </div>
            <div className="mt-2 flex justify-between text-[10px] text-[#9ba0a9]">
              <span>{new Date(stats.weekly[0]?.week ?? Date.now()).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}</span>
              <span>This week</span>
            </div>
          </Card>

          <Card>
            <h2 className="text-base font-semibold">Invite link</h2>
            <p className="mt-1 text-sm text-[#9ba0a9]">Anyone who joins through this link is counted for {stats.code}.</p>
            <p className="mt-4 break-all rounded-xl border border-[#2f313b] bg-[#0e0f13] px-4 py-3 font-mono text-sm">{inviteLink(stats.code)}</p>
            <button type="button" onClick={copy} className={`${primaryButton} mt-3`}>
              {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
              {copied ? 'Copied' : 'Copy invite link'}
            </button>
          </Card>
        </div>
      )}
    </PageShell>
  );
}
