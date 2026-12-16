import { billingReady, callFunction } from './billing';

/**
 * Referral codes: invite links (/r/CODE) and each code's public numbers
 * (/affiliates/CODE). The numbers are counts only, never who signed up.
 */

export interface CodeCheck {
  valid: boolean;
  code?: string;
  displayName?: string;
}

export interface CodeStats {
  code: string;
  displayName: string | null;
  kind: 'partner' | 'user';
  since: string;
  signups: number;
  active: number;
  trials: number;
  paid: number;
  weekly: { week: string; signups: number }[];
}

export const referralReady = billingReady;

/** Same rule as the server: capitals, 4 to 16 letters and digits. */
export function normalizeCode(v: string): string | null {
  const code = v.replace(/[\s-]/g, '').toUpperCase();
  return /^[A-Z0-9]{4,16}$/.test(code) ? code : null;
}

export const checkCode = (code: string) => callFunction<CodeCheck>('affiliate', { action: 'check', code });
export const loadStats = (code: string) => callFunction<CodeStats>('affiliate', { action: 'stats', code });
/** Keeps the code for the signed-in GitHub account; the app applies it at first sign-in. */
export const claimCode = (code: string) => callFunction<{ status: 'kept' | 'exists'; code: string }>('affiliate', { action: 'claim', code });

/** The invite link for a code, on this website. */
export const inviteLink = (code: string) => `${location.origin}/r/${code}`;
/** Opens the app on a phone that already has it. */
export const appLink = (code: string) => `pocketide://ref/${code}`;

const KEY = 'pocketide:ref';
/** The last invite this browser opened, so it's still there after the GitHub sign-in round trip. */
export const rememberInvite = (code: string) => { try { localStorage.setItem(KEY, code); } catch { /* private mode */ } };
export const rememberedInvite = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
