import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { BarChart3, Check, Copy, Github, Landmark, LogOut, Mail, Pause, Play, Plus, ShieldCheck } from 'lucide-react';
import { Card, Notice, PageShell, formatDate, primaryButton, secondaryButton } from './PageShell';
import { billingReady, errorText, sendSignInLink, signIn, signOut, watchUser, type User } from '../lib/billing';
import {
  claimOwnership, createCode, inviteLink, loadBanks, loadDashboard, normalizeCode, savePayout, setPaused,
  type Bank, type Dashboard, type MyCode,
} from '../lib/affiliate';

const input =
  'w-full rounded-xl border border-[#33363d] bg-[#121317] px-4 py-3 text-[#e6e7eb] placeholder:text-[#9ba0a9] focus:border-[#a8c7fa] focus:outline-none';

/**
 * /affiliates/dashboard: where code owners see their codes and numbers, make
 * their own code, claim a partner code set up for them, and save payout details.
 */
export function AffiliateDashboardPage() {
  const [user, setUser] = useState<User | null | undefined>(billingReady ? undefined : null);
  const [dash, setDash] = useState<Dashboard | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => watchUser(setUser), []);

  const refresh = useCallback(() => {
    setError(null);
    loadDashboard().then(setDash).catch((e) => setError(errorText(e)));
  }, []);
  useEffect(() => {
    if (user) refresh(); else setDash(null);
  }, [user, refresh]);

  return (
    <PageShell title="Referral dashboard">
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-3xl font-semibold">Referral dashboard</h1>
            <p className="mt-2 text-sm text-[#9ba0a9]">Your codes, who joined with them, and where your rewards are paid.</p>
          </div>
          {user ? (
            <button type="button" onClick={() => void signOut()} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-[#9ba0a9] hover:bg-[#26282e]">
              <LogOut className="h-4 w-4" aria-hidden />Sign out
            </button>
          ) : null}
        </div>

        {!billingReady ? (
          <Notice tone="error">The referral dashboard is not set up yet.</Notice>
        ) : user === undefined ? (
          <div className="h-48 animate-pulse rounded-2xl bg-[#1b1c21]" aria-label="Loading" />
        ) : !user ? (
          <SignIn />
        ) : error ? (
          <Card>
            <Notice tone="error">{error}</Notice>
            <button type="button" onClick={refresh} className={`${secondaryButton} mt-4`}>Try again</button>
          </Card>
        ) : !dash ? (
          <div className="h-64 animate-pulse rounded-2xl bg-[#1b1c21]" aria-label="Loading" />
        ) : (
          <Signed dash={dash} setDash={setDash} />
        )}
      </div>
    </PageShell>
  );
}

function SignIn() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<{ busy?: boolean; sent?: boolean; error?: string }>({});
  const send = async (e: FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) { setState({ error: 'Enter your email address.' }); return; }
    setState({ busy: true });
    try { await sendSignInLink(email.trim()); setState({ sent: true }); } catch (err) { setState({ error: errorText(err) }); }
  };
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <h2 className="text-lg font-semibold">Sign in with GitHub</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#9ba0a9]">Use the GitHub account you use in Pocket IDE. You can make your own referral code and track everyone who joins with it.</p>
        <button type="button" onClick={() => void signIn()} className={`${primaryButton} mt-6`}><Github className="h-4 w-4" aria-hidden />Sign in with GitHub</button>
      </Card>
      <Card>
        <h2 className="text-lg font-semibold">Partner sign-in</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#9ba0a9]">Got a partner code from Pocket IDE? Enter the email it was set up with and we'll send you a sign-in link.</p>
        {state.sent ? (
          <div className="mt-6"><Notice tone="success">Check {email.trim()} for a sign-in link. Open it on this device.</Notice></div>
        ) : (
          <form onSubmit={send} className="mt-6 space-y-3">
            <label htmlFor="partner-email" className="sr-only">Email</label>
            <input id="partner-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={input} />
            {state.error ? <Notice tone="error">{state.error}</Notice> : null}
            <button type="submit" disabled={state.busy} className={secondaryButton}><Mail className="h-4 w-4" aria-hidden />{state.busy ? 'Sending…' : 'Email me a sign-in link'}</button>
          </form>
        )}
      </Card>
    </div>
  );
}

function Signed({ dash, setDash }: { dash: Dashboard; setDash: (d: Dashboard) => void }) {
  const [claimError, setClaimError] = useState<string | null>(null);
  const claim = async (code: string) => {
    setClaimError(null);
    try { setDash(await claimOwnership(code)); } catch (e) { setClaimError(errorText(e)); }
  };
  const who = dash.me.login ? `@${dash.me.login}` : dash.me.email ?? 'your account';

  return (
    <>
      <p className="text-sm text-[#9ba0a9]">Signed in as <span className="font-semibold text-[#e6e7eb]">{who}</span></p>

      {dash.claimable.map((c) => (
        <Card key={c.code}>
          <p className="text-sm font-semibold text-[#a8c7fa]">A partner code is waiting for you</p>
          <h2 className="mt-1 text-xl font-semibold">{c.displayName} · <span className="font-mono">{c.code}</span></h2>
          <p className="mt-2 text-sm text-[#9ba0a9]">Pocket IDE set this code up for {who}. Claim it to see its numbers and add payout details.</p>
          <button type="button" onClick={() => void claim(c.code)} className={`${primaryButton} mt-4`}><ShieldCheck className="h-4 w-4" aria-hidden />Claim {c.code}</button>
          {claimError ? <div className="mt-3"><Notice tone="error">{claimError}</Notice></div> : null}
        </Card>
      ))}

      {dash.codes.map((c) => <CodeCard key={c.code} code={c} bankCheck={dash.bankCheck} setDash={setDash} />)}

      {dash.canCreate ? <CreateCode setDash={setDash} suggestion={dash.me.login ?? ''} /> : null}

      {!dash.codes.length && !dash.claimable.length && !dash.canCreate ? (
        <Card>
          <h2 className="text-lg font-semibold">No codes on this account yet</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#9ba0a9]">
            If Pocket IDE gave you a partner code, ask them to add {who} to it, then come back here. To make your own code, sign in with GitHub instead.
          </p>
        </Card>
      ) : null}

      <Card>
        <h2 className="text-base font-semibold">How rewards work</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#9ba0a9]">
          You earn when someone who joined with your code pays for Premium. Sign-ups alone don't earn. Rewards and withdrawals open here soon, so save your payout details now.
        </p>
      </Card>
    </>
  );
}

function CodeCard({ code, bankCheck, setDash }: { code: MyCode; bankCheck: boolean; setDash: (d: Dashboard) => void }) {
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const s = code.stats;
  const paused = code.status === 'paused';

  const copy = async () => {
    await navigator.clipboard?.writeText(inviteLink(code.code)).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  const toggle = async () => {
    setBusy(true);
    setError(null);
    try { setDash(await setPaused(code.code, !paused)); } catch (e) { setError(errorText(e)); } finally { setBusy(false); }
  };

  const numbers: [string, number][] = [['Sign-ups', s?.signups ?? 0], ['Active', s?.active ?? 0], ['On a trial', s?.trials ?? 0], ['Paid', s?.paid ?? 0]];

  return (
    <Card>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-sm font-semibold tracking-wider text-[#a8c7fa]">{code.code}</p>
          <h2 className="mt-1 text-xl font-semibold">{code.displayName}</h2>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${paused ? 'bg-[#3a3016] text-[#e8c66a]' : 'bg-[#173823] text-[#6dd58c]'}`}>
          {paused ? 'Paused' : 'Active'}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {numbers.map(([label, n]) => (
          <div key={label} className="rounded-xl border border-[#33363d] bg-[#121317] p-3">
            <p className="text-2xl font-semibold tabular-nums">{n.toLocaleString()}</p>
            <p className="mt-1 text-xs text-[#9ba0a9]">{label}</p>
          </div>
        ))}
      </div>

      <p className="mt-5 break-all rounded-xl border border-[#33363d] bg-[#121317] px-4 py-3 font-mono text-sm">{inviteLink(code.code)}</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <button type="button" onClick={copy} className={primaryButton}>
          {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}{copied ? 'Copied' : 'Copy invite link'}
        </button>
        <a href={`/affiliates/${code.code}`} className={secondaryButton}><BarChart3 className="h-4 w-4" aria-hidden />Public stats</a>
        <button type="button" onClick={toggle} disabled={busy} className={secondaryButton}>
          {paused ? <Play className="h-4 w-4" aria-hidden /> : <Pause className="h-4 w-4" aria-hidden />}{paused ? 'Resume code' : 'Pause code'}
        </button>
      </div>
      {paused ? <p className="mt-3 text-xs text-[#9ba0a9]">While paused, new people can't use this code. Everyone who already joined still counts.</p> : null}
      {error ? <div className="mt-3"><Notice tone="error">{error}</Notice></div> : null}

      <PayoutForm code={code} bankCheck={bankCheck} />
    </Card>
  );
}

function PayoutForm({ code, bankCheck }: { code: MyCode; bankCheck: boolean }) {
  const [saved, setSaved] = useState(code.payout);
  const [editing, setEditing] = useState(!code.payout);
  const [banks, setBanks] = useState<Bank[] | null>(null);
  const [bank, setBank] = useState('');
  const [number, setNumber] = useState('');
  const [state, setState] = useState<{ busy?: boolean; error?: string }>({});

  useEffect(() => {
    if (editing && !banks) loadBanks().then((r) => setBanks(r.banks)).catch((e) => setState({ error: errorText(e) }));
  }, [editing, banks]);

  const save = async (e: FormEvent) => {
    e.preventDefault();
    const picked = banks?.find((b) => b.name === bank);
    if (!picked) { setState({ error: 'Pick your bank.' }); return; }
    const digits = number.replace(/\s/g, '');
    if (!/^\d{10}$/.test(digits)) { setState({ error: 'Account numbers are 10 digits.' }); return; }
    setState({ busy: true });
    try {
      setSaved(await savePayout({ code: code.code, bankName: picked.name, bankCode: picked.code, accountNumber: digits }));
      setEditing(false);
      setState({});
    } catch (err) { setState({ error: errorText(err) }); }
  };

  return (
    <div className="mt-6 border-t border-[#33363d] pt-5">
      <h3 className="flex items-center gap-2 text-base font-semibold"><Landmark className="h-4 w-4 text-[#a8c7fa]" aria-hidden />Payout account</h3>
      {saved && !editing ? (
        <div className="mt-3 space-y-3">
          <p className="text-sm">{saved.bankName} · <span className="font-mono">{saved.account}</span>{saved.accountName ? ` · ${saved.accountName}` : ''}</p>
          {saved.verified ? (
            <Notice tone="success">Checked with the bank: the account is in the name {saved.accountName}.</Notice>
          ) : (
            <Notice>Saved. The bank check that confirms the account name turns on soon, and we'll check this account then.</Notice>
          )}
          {saved.holdUntil ? <p className="text-xs text-[#9ba0a9]">You changed this account recently, so payouts to it start after {formatDate(new Date(saved.holdUntil))}.</p> : null}
          <button type="button" onClick={() => setEditing(true)} className={secondaryButton}>Change payout account</button>
        </div>
      ) : (
        <form onSubmit={save} className="mt-3 space-y-3">
          <p className="text-sm text-[#9ba0a9]">
            {bankCheck ? "We'll check the account name with your bank before saving." : 'The bank check that confirms the account name turns on soon. You can save your account now.'}
          </p>
          <label htmlFor={`bank-${code.code}`} className="block text-sm font-semibold">Bank</label>
          <select id={`bank-${code.code}`} value={bank} onChange={(e) => setBank(e.target.value)} className={input} disabled={!banks}>
            <option value="">{banks ? 'Pick your bank' : 'Loading banks…'}</option>
            {(banks ?? []).map((b) => <option key={`${b.name}-${b.code ?? ''}`} value={b.name}>{b.name}</option>)}
          </select>
          <label htmlFor={`acct-${code.code}`} className="block text-sm font-semibold">Account number</label>
          <input id={`acct-${code.code}`} inputMode="numeric" autoComplete="off" maxLength={13} value={number}
            onChange={(e) => setNumber(e.target.value.replace(/[^\d\s]/g, ''))} placeholder="10 digits" className={`${input} font-mono tracking-wider`} />
          {state.error ? <Notice tone="error">{state.error}</Notice> : null}
          <div className="grid gap-3 sm:grid-cols-2">
            <button type="submit" disabled={state.busy} className={primaryButton}>{state.busy ? 'Saving…' : 'Save payout account'}</button>
            {saved ? <button type="button" onClick={() => { setEditing(false); setState({}); }} className={secondaryButton}>Cancel</button> : null}
          </div>
        </form>
      )}
    </div>
  );
}

function CreateCode({ setDash, suggestion }: { setDash: (d: Dashboard) => void; suggestion: string }) {
  const [value, setValue] = useState(() => normalizeCode(suggestion) ?? '');
  const [state, setState] = useState<{ busy?: boolean; error?: string }>({});
  const create = async (e: FormEvent) => {
    e.preventDefault();
    const c = normalizeCode(value);
    if (!c) { setState({ error: 'Codes are 4 to 16 letters and numbers, with no spaces.' }); return; }
    setState({ busy: true });
    try { setDash(await createCode(c)); setState({}); } catch (err) { setState({ error: errorText(err) }); }
  };
  return (
    <Card>
      <h2 className="text-lg font-semibold">Make your own referral code</h2>
      <p className="mt-2 text-sm leading-relaxed text-[#9ba0a9]">Share it with friends. Everyone who joins with it is counted for you. You get one code per account.</p>
      <form onSubmit={create} className="mt-4 space-y-3">
        <label htmlFor="new-code" className="sr-only">Your code</label>
        <input id="new-code" value={value} onChange={(e) => setValue(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))} maxLength={16}
          placeholder="e.g. TAIWO24" autoComplete="off" className={`${input} font-mono tracking-wider`} />
        {state.error ? <Notice tone="error">{state.error}</Notice> : null}
        <button type="submit" disabled={state.busy} className={primaryButton}><Plus className="h-4 w-4" aria-hidden />{state.busy ? 'Creating…' : 'Create my code'}</button>
      </form>
    </Card>
  );
}
