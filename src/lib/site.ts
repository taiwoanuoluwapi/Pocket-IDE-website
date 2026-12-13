/** Shared website settings. */

/** Where people reach us about payments and refunds. Set VITE_SUPPORT_EMAIL on Vercel. */
export const SUPPORT_EMAIL: string = import.meta.env.VITE_SUPPORT_EMAIL ?? '';
export const SUPPORT_URL = SUPPORT_EMAIL
  ? `mailto:${SUPPORT_EMAIL}`
  : 'https://github.com/taiwoanuoluwapi/pocket-ide/issues';

export const PRICE = {
  monthly: { label: '$4.99', per: 'month' },
  yearly: { label: '$39.99', per: 'year', note: 'about $3.33 a month, save 33%' },
} as const;

export type Period = keyof typeof PRICE;

export const FREE_FEATURES = [
  'Chat with Antigravity from your phone',
  'Cloud machine or your own computer',
  '1 running machine at a time',
  '3 connected apps and MCP servers',
  '5 skills per project',
  'Live preview links',
];

export const PREMIUM_FEATURES = [
  'Everything in Free, with no limits',
  'Premium home with Projects and Artifacts',
  'Artifacts kept in your own private GitHub repo',
  'Several chats working in the background',
  'One-tap deploys with history',
  'Project templates and skill packs',
];
