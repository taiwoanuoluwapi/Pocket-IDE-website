/** Shared website settings. */

/** Where people reach us about payments. Set VITE_SUPPORT_EMAIL on Vercel. */
export const SUPPORT_EMAIL: string = import.meta.env.VITE_SUPPORT_EMAIL ?? '';
export const SUPPORT_URL = SUPPORT_EMAIL
  ? `mailto:${SUPPORT_EMAIL}`
  : 'https://github.com/taiwoanuoluwapi/pocket-ide-releases/issues';

export type Period = 'weekly' | 'monthly' | 'yearly';

export const PERIODS: readonly Period[] = ['weekly', 'monthly', 'yearly'];

/**
 * Prices shown before the live prices load. Weekly has no fallback: its price
 * comes from its Paystack payment page through the billing server.
 */
export const PRICE: Record<Period, { label: string | null; per: string; name: string; note?: string }> = {
  weekly: { label: null, per: 'week', name: 'Weekly' },
  monthly: { label: '₦7,000', per: 'month', name: 'Monthly' },
  yearly: { label: '₦70,000', per: 'year', name: 'Yearly', note: 'about ₦5,833 a month, save 17%' },
};

export const isPeriod = (p: unknown): p is Period => PERIODS.includes(p as Period);

export const FREE_FEATURES = [
  'Chat with Antigravity from your phone',
  'Cloud machine or your own computer',
  '1 running machine at a time',
  '1 connected app or MCP server',
  '5 skills per project',
  'Live preview links',
];

export const PREMIUM_FEATURES = [
  'Everything in Free, with no limits',
  'Unlimited connected apps and MCP servers',
  'Premium home with Projects and Artifacts',
  'Artifacts kept in your own private GitHub repo',
  'Several chats working in the background',
  'One-tap deploys with history',
  'Project templates and skill packs',
];
