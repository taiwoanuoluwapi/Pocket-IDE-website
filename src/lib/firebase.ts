import { initializeApp, type FirebaseApp } from 'firebase/app';
import {
  GithubAuthProvider,
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut as fbSignOut,
  type User,
} from 'firebase/auth';
import { doc, getDoc, getFirestore } from 'firebase/firestore';
import { getFunctions, httpsCallable } from 'firebase/functions';
import type { Period } from './site';

/**
 * The website's link to Pocket IDE accounts and billing. Signing in with
 * GitHub here gives the same account as the app, so Premium bought here
 * shows up in the app.
 */

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined,
  appId: import.meta.env.VITE_FIREBASE_APP_ID as string | undefined,
};

export const billingReady = !!(config.apiKey && config.authDomain && config.projectId && config.appId);

let app: FirebaseApp | null = null;
function fb() {
  if (!billingReady) throw new Error('Payments are not set up yet.');
  app ??= initializeApp(config);
  return app;
}

export type { User };

export function watchUser(cb: (user: User | null) => void) {
  if (!billingReady) {
    cb(null);
    return () => {};
  }
  return onAuthStateChanged(getAuth(fb()), cb);
}

export async function signIn() {
  const auth = getAuth(fb());
  const provider = new GithubAuthProvider();
  provider.addScope('user:email');
  try {
    await signInWithPopup(auth, provider);
  } catch (e) {
    const code = (e as { code?: string }).code;
    if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment') {
      await signInWithRedirect(auth, provider);
      return;
    }
    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') return;
    throw e;
  }
}

export const signOut = () => fbSignOut(getAuth(fb()));

export interface Entitlement {
  premium: boolean;
  plan?: Period;
  expiresAt?: Date;
  cancelled?: boolean;
  active: boolean;
}

export async function loadEntitlement(uid: string): Promise<Entitlement> {
  const snap = await getDoc(doc(getFirestore(fb()), 'entitlements', uid));
  const d = snap.data();
  if (!d) return { premium: false, active: false };
  const expiresAt: Date | undefined = d.expiresAt?.toDate?.();
  return {
    premium: !!d.premium,
    plan: d.plan,
    expiresAt,
    cancelled: !!d.cancelled,
    active: !!d.premium && !!expiresAt && expiresAt > new Date(),
  };
}

function call<I, O>(name: string) {
  return async (input: I) => (await httpsCallable<I, O>(getFunctions(fb()), name)(input)).data;
}

export interface PlanPrice {
  amount: number;
  currency: string;
}

export const getPlans = call<void, Record<Period, PlanPrice>>('getPlans');
export const startCheckout = call<{ period: Period; email?: string }, { url: string; reference: string }>('startCheckout');
export const confirmCheckout = call<{ reference: string }, { premium: boolean; status?: string }>('confirmCheckout');
export const manageBilling = call<void, { url: string }>('manageBilling');

/** "$4.99", "₦7,500" — Paystack amounts are in the smallest unit. */
export function formatPrice(p: PlanPrice) {
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: p.currency, maximumFractionDigits: 2 }).format(p.amount / 100);
}

/** The message from a Firebase function error, for showing to people. */
export function errorText(e: unknown) {
  const msg = (e as { message?: string })?.message;
  return msg && !/^(internal|INTERNAL)$/.test(msg) ? msg : 'Something went wrong. Please try again.';
}
