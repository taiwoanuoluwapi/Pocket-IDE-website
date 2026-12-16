import { createClient, type SupabaseClient, type User as SbUser } from '@supabase/supabase-js';
import type { Period } from './site';

/**
 * The website's link to Pocket IDE accounts and billing. Signing in with
 * GitHub here gives the same account as the app (both use the GitHub user
 * id), so Premium bought here shows up in the app.
 */

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

export const billingReady = !!(url && key);

let client: SupabaseClient | null = null;
function sb() {
  if (!billingReady) throw new Error('Payments are not set up yet.');
  client ??= createClient(url!, key!, { auth: { flowType: 'pkce', detectSessionInUrl: true, persistSession: true } });
  return client;
}

export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
}

function toUser(u: SbUser | null | undefined): User | null {
  if (!u) return null;
  const m = u.user_metadata ?? {};
  return {
    uid: u.id,
    email: u.email ?? null,
    displayName: (m.user_name || m.preferred_username || m.full_name || m.name || null) as string | null,
  };
}

export function watchUser(cb: (user: User | null) => void) {
  if (!billingReady) {
    cb(null);
    return () => {};
  }
  let last: string | null | undefined;
  const emit = (u: SbUser | null | undefined) => {
    const id = u?.id ?? null;
    if (id === last) return;
    last = id;
    cb(toUser(u));
  };
  void sb().auth.getSession().then(({ data }) => emit(data.session?.user));
  const { data } = sb().auth.onAuthStateChange((_e, session) => emit(session?.user));
  return () => data.subscription.unsubscribe();
}

export async function signIn() {
  const { error } = await sb().auth.signInWithOAuth({
    provider: 'github',
    options: { redirectTo: window.location.href.split('#')[0], scopes: 'user:email' },
  });
  if (error) throw error;
}

/** Partners without GitHub: emails a one-time sign-in link that comes back to this page. */
export async function sendSignInLink(email: string) {
  const { error } = await sb().auth.signInWithOtp({ email, options: { emailRedirectTo: window.location.href.split('#')[0], shouldCreateUser: true } });
  if (error) throw error;
}

export async function signOut() {
  await sb().auth.signOut();
}

const call = <O>(body: Record<string, unknown>) => callFunction<O>('billing', body);

/** Calls one of Pocket IDE's server functions, as the signed-in person when there is one. */
export async function callFunction<O>(fn: 'billing' | 'affiliate', body: Record<string, unknown>): Promise<O> {
  const { data } = await sb().auth.getSession();
  const headers: Record<string, string> = { 'Content-Type': 'application/json', apikey: key! };
  if (data.session) headers.Authorization = `Bearer ${data.session.access_token}`;
  const res = await fetch(`${url}/functions/v1/${fn}`, { method: 'POST', headers, body: JSON.stringify(body) });
  const out = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(out?.error || 'Something went wrong. Please try again.');
  return out as O;
}

export interface Entitlement {
  premium: boolean;
  plan?: Period;
  expiresAt?: Date;
  paidUntil?: Date;
  cancelled?: boolean;
  active: boolean;
  /** Days of paid time left. */
  daysLeft?: number;
  /** Paid time ends within the plan's reminder days. */
  endingSoon: boolean;
  /** The last renewal charge failed. */
  paymentFailed: boolean;
  /** Renews by charging the saved card. */
  autoRenew: boolean;
  /** The saved card, if any. Only these display details ever reach the browser. */
  card: SavedCard | null;
}

export interface SavedCard {
  brand: string;
  last4: string;
  expMonth: string;
  expYear: string;
}

export async function loadEntitlement(): Promise<Entitlement> {
  const d = await call<{
    premium: boolean; plan: Period | null; paidUntil: string | null; expiresAt: string | null; cancelled: boolean; active: boolean;
    daysLeft: number | null; endingSoon: boolean; paymentFailed: boolean;
    autoRenew?: boolean; card?: SavedCard | null;
  }>({ action: 'status' });
  return {
    premium: !!d.premium,
    plan: d.plan ?? undefined,
    expiresAt: d.expiresAt ? new Date(d.expiresAt) : undefined,
    paidUntil: d.paidUntil ? new Date(d.paidUntil) : undefined,
    cancelled: !!d.cancelled,
    active: !!d.active,
    daysLeft: d.daysLeft ?? undefined,
    endingSoon: !!d.endingSoon,
    paymentFailed: !!d.paymentFailed,
    autoRenew: !!d.autoRenew,
    card: d.card ?? null,
  };
}

export interface PlanPrice {
  amount: number;
  currency: string;
}

/** Live prices of the plans on sale. A plan Paystack can't find right now is missing. */
export const getPlans = () => call<Partial<Record<Period, PlanPrice>>>({ action: 'plans' });

/** The price to show: live, else the fallback, else null (not known yet). */
export function priceLabel(plans: Partial<Record<Period, PlanPrice>> | null, period: Period, fallback: string | null) {
  const p = plans?.[period];
  return p ? formatPrice(p) : fallback;
}
/** One payment for one period, by any method Paystack offers. `renew` adds time to Premium that is still on. */
export const startCheckout = (input: { period: Period; email?: string; renew?: boolean }) =>
  call<{ url: string; reference: string }>({ action: 'checkout', ...input });
export const confirmCheckout = (input: { reference: string }) =>
  call<{ premium: boolean; status?: string }>({ action: 'confirm', ...input });
export const setAutoRenew = (on: boolean) => call<{ autoRenew: boolean }>({ action: 'auto_renew', on });
export const removeCard = () => call<{ ok: boolean }>({ action: 'remove_card' });

/** "$4.99", "₦7,500" — Paystack amounts are in the smallest unit. */
export function formatPrice(p: PlanPrice) {
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: p.currency, maximumFractionDigits: 2 }).format(p.amount / 100);
}

/** The message from a billing error, for showing to people. */
export function errorText(e: unknown) {
  const msg = (e as { message?: string })?.message;
  return msg && !/^(internal|INTERNAL)$/.test(msg) ? msg : 'Something went wrong. Please try again.';
}
