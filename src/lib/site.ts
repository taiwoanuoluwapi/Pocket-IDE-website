/** Shared website settings. */

/** Where people reach us about payments. Set VITE_SUPPORT_EMAIL on Vercel. */
export const SUPPORT_EMAIL: string = import.meta.env.VITE_SUPPORT_EMAIL ?? '';
export const SUPPORT_URL = SUPPORT_EMAIL
  ? `mailto:${SUPPORT_EMAIL}`
  : 'https://github.com/taiwoanuoluwapi/pocket-ide-releases/issues';

export type Period = 'weekly' | 'monthly' | 'yearly';

export const PERIODS: readonly Period[] = ['weekly', 'monthly', 'yearly'];

/**
 * Prices shown before the live prices load from the billing server.
 */
export const PRICE: Record<Period, { label: string | null; per: string; name: string; note?: string }> = {
  weekly: { label: '₦2,500', per: 'week', name: 'Weekly', note: 'Also ₦7,000/month or ₦70,000/year' },
  monthly: { label: '₦7,000', per: 'month', name: 'Monthly', note: 'Also ₦2,500/week or ₦70,000/year' },
  yearly: { label: '₦70,000', per: 'year', name: 'Yearly', note: 'About ₦5,833 a month · Save 17%' },
};

export const isPeriod = (p: unknown): p is Period => PERIODS.includes(p as Period);

export const FREE_FEATURES = [
  'Antigravity, Codex, or Claude on your plan',
  'Android app + wide desktop web app',
  '3 active chats · 1 connected app · 2 codespaces',
  'Project sharing, invites & organizations',
  'End-to-end encrypted chat sync',
  'Live preview links & GitHub save',
];

export const PREMIUM_FEATURES = [
  'Everything in Free, with limits lifted',
  'Unlimited chats, tools & MCP servers',
  'Dashboard & Artifacts backed up to GitHub',
  'AI voice notes & scheduled tasks',
  'One-tap website previews & deploys',
  'Steer running tasks anytime',
];

/** Preview tier inside the app; shown with planned monthly price. */
export const MANAGER_PRICE = { label: '₦12,000', per: 'month' };
export const MANAGER_FEATURES = [
  'Everything in Premium',
  'Always-open Omni chat per project',
  'Tasks board: Needs input, Working, Queued, Done',
  'Project hub & Made here gallery',
  'Safe queuing (1 coding task at a time)',
  'Linked report cards when work finishes',
];
