import type { BrandId } from './brands';

export type PhoneTab = 'chat' | 'pages' | 'preview';

/** Downloads live in a public releases-only repo: the app's own repo is private. */
const RELEASES = 'https://github.com/taiwoanuoluwapi/pocket-ide-releases/releases';

/** The browser version of the app, for iPhone, iPad, and desktop browsers. */
export const WEB_APP_URL = 'https://app.getpocketide.xyz';

export const REPO_LINKS = {
  latestApk: `${RELEASES}/latest/download/pocket-ide.apk`,
  latestRelease: `${RELEASES}/latest`,
  allReleases: RELEASES,
};

export interface AiOption {
  id: 'antigravity' | 'chatgpt' | 'claude';
  name: string;
  maker: string;
  badge: string;
  signIn: string;
  planNote: string;
  bestFor: string;
  summary: string;
  exampleTask: string;
}

/** Matches src/lib/ai.ts in the app: each AI runs on the user's own codespace with their own plan. */
export const AI_OPTIONS: AiOption[] = [
  {
    id: 'antigravity',
    name: 'Google Antigravity',
    maker: 'Google',
    badge: 'Great for fast full builds',
    signIn: 'Sign in with Google',
    planNote: 'Uses your Antigravity plan',
    bestFor: 'Turning sketches, screenshots, and notes into working websites and apps fast',
    summary:
      'Start a new website or mobile app quickly, wire up pages, and iterate visually with live previews right on your phone.',
    exampleTask: 'Turn this sketch into a responsive booking site with a mobile-first layout.',
  },
  {
    id: 'chatgpt',
    name: 'OpenAI Codex',
    maker: 'OpenAI',
    badge: 'Great for deep problem-solving',
    signIn: 'Sign in with ChatGPT',
    planNote: 'Uses your ChatGPT plan',
    bestFor: 'Untangling tricky bugs, edge cases, and multi-step app logic',
    summary:
      'Hand off the harder logic or stubborn bugs in the exact same project without moving files or starting a new setup.',
    exampleTask: 'Trace why the checkout form drops a discount on refresh and fix it safely.',
  },
  {
    id: 'claude',
    name: 'Claude',
    maker: 'Anthropic',
    badge: 'Great for careful polish',
    signIn: 'Sign in with Claude',
    planNote: 'Uses Claude Pro, Max, Team or Enterprise',
    bestFor: 'Clean multi-file updates, thoughtful copy, UI polish, and thorough reviews',
    summary:
      'Tighten layouts, refine product wording, and refactor features across your website or mobile app using Claude Code.',
    exampleTask: 'Polish every onboarding screen, tighten the copy, and check mobile spacing.',
  },
];

export const AI_MIX_STEPS = [
  {
    step: '1',
    ai: 'Antigravity',
    task: 'Draft the pages & layout',
    detail: 'Go from an idea, voice note, or sketch to a working first version in minutes.',
  },
  {
    step: '2',
    ai: 'Codex',
    task: 'Solve the tricky logic',
    detail: 'Switch AIs in the same project to squash edge cases and tighten app behaviour.',
  },
  {
    step: '3',
    ai: 'Claude',
    task: 'Polish copy & finish strong',
    detail: 'Refine design consistency, wording, and multi-file details before you publish.',
  },
];

export type IntegrationCategory =
  | 'All'
  | 'Productivity'
  | 'Team & social'
  | 'Build & ship'
  | 'Data & payments';

export interface EcosystemApp {
  /** A brand in data/brands.ts, or one of the two non-brand entries. */
  id: BrandId | 'context7' | 'custom-mcp';
  name: string;
  category: Exclude<IntegrationCategory, 'All'>;
  connectionType: string;
  summary: string;
  exampleAction: string;
}

/** How each app connects. Built-in sign-ins are listed in the app; the rest are added by their MCP server address. */
const SIGN_IN = 'One-tap sign-in';
const MCP = 'Add its MCP server';

export const ECOSYSTEM_APPS: EcosystemApp[] = [
  {
    id: 'notion',
    name: 'Notion',
    category: 'Productivity',
    connectionType: SIGN_IN,
    summary: 'Turn your Notion notes, product ideas and checklists straight into working pages.',
    exampleAction: 'Take my Notion launch notes and turn them into a clean pricing page.',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    category: 'Team & social',
    connectionType: MCP,
    summary: 'Share what you shipped the moment it is live, written from what actually changed.',
    exampleAction: 'Draft a short LinkedIn post announcing today’s release, with the live link.',
  },
  {
    id: 'slack',
    name: 'Slack',
    category: 'Team & social',
    connectionType: MCP,
    summary: 'Pick up requests from your team channels and post updates when the work is done.',
    exampleAction: 'Check #product for the latest bug report, fix it, and reply in the thread.',
  },
  {
    id: 'linear',
    name: 'Linear',
    category: 'Team & social',
    connectionType: SIGN_IN,
    summary: 'Pick tasks from your team board, finish the build, and keep everyone updated.',
    exampleAction: 'Check our open onboarding task in Linear and build the updated form.',
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'Data & payments',
    connectionType: SIGN_IN,
    summary: 'Save sign-ups, bookings and app data without managing any server yourself.',
    exampleAction: 'Add a waitlist sign-up form and store entries safely in Supabase.',
  },
  {
    id: 'stripe',
    name: 'Stripe',
    category: 'Data & payments',
    connectionType: SIGN_IN,
    summary: 'Add checkout pages, pricing tiers and test payments to launch your product.',
    exampleAction: 'Create a simple checkout page and test it before going live.',
  },
  {
    id: 'neon',
    name: 'Neon',
    category: 'Data & payments',
    connectionType: SIGN_IN,
    summary: 'Store your app’s data in fast cloud Postgres, with a branch for every experiment.',
    exampleAction: 'Set up a clean database branch to test our new booking calendar.',
  },
  {
    id: 'vercel',
    name: 'Vercel',
    category: 'Build & ship',
    connectionType: SIGN_IN,
    summary: 'Put your website online with a shareable link, and check deploys and logs.',
    exampleAction: 'Publish my updated storefront and give me the live link to test on my phone.',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Build & ship',
    connectionType: 'Built in',
    summary: 'Every project lives in your own GitHub repo, so every version is backed up.',
    exampleAction: 'Save today’s changes to my project history with a clear summary.',
  },
  {
    id: 'sentry',
    name: 'Sentry',
    category: 'Build & ship',
    connectionType: SIGN_IN,
    summary: 'Spot broken buttons and errors on your live site and fix them in minutes.',
    exampleAction: 'Check why visitors saw an error on checkout and fix it right away.',
  },
  {
    id: 'figma',
    name: 'Figma',
    category: 'Build & ship',
    connectionType: MCP,
    summary: 'Build screens from your Figma frames, with the real colours, spacing and type.',
    exampleAction: 'Build the sign-up screen from my Figma file, matching the design exactly.',
  },
  {
    id: 'custom-mcp',
    name: 'Any MCP server',
    category: 'Build & ship',
    connectionType: 'Paste an address',
    summary: 'Got a tool with an MCP server? Paste its address, sign in if it asks, and it just works.',
    exampleAction: 'Use our internal analytics MCP to check last week’s sign-ups, then update the dashboard.',
  },
  {
    id: 'context7',
    name: 'Live docs helper',
    category: 'Build & ship',
    connectionType: 'Free on every plan',
    summary: 'Your AI reads the newest library docs, so the code it writes stays up to date.',
    exampleAction: 'Use the newest Expo docs when you add push notifications.',
  },
];

export interface DemoTask {
  id: string;
  label: string;
  aiLabel: string;
  modeTitle: string;
  modeSubtitle: string;
  prompt: string;
  attachment?: string;
  steps: { title: string; meta: string }[];
  createdItems: { name: string; role: string; status: string }[];
  previewTitle: string;
  previewUrl: string;
  previewStatus: string;
  previewMetrics: { label: string; value: string }[];
}

export const DEMO_TASKS: DemoTask[] = [
  {
    id: 'build-website',
    label: 'Build a site',
    aiLabel: 'Antigravity',
    modeTitle: 'Website project',
    modeSubtitle: 'Antigravity · Cloud workspace',
    prompt:
      'Turn my sketch and Notion notes into a clean booking website with a live preview link I can share.',
    attachment: 'booking-sketch.jpg',
    steps: [
      { title: 'Read your Notion launch notes', meta: 'Synced your copy & sections' },
      { title: 'Built Home, Booking & Thank-you pages', meta: 'Designed for phone & desktop' },
      { title: 'Added your sketch assets cleanly', meta: 'Ready to load fast' },
      { title: 'Opened a live preview link', meta: 'Ready to share' },
    ],
    createdItems: [
      { name: 'Welcome & Hero Page', role: 'Built with Antigravity', status: 'Ready' },
      { name: 'Booking Form', role: 'Connected to your schedule', status: 'Ready' },
      { name: 'Live Website Link', role: 'Works on phone & desktop', status: 'Live' },
    ],
    previewTitle: 'Atelier Booking',
    previewUrl: 'atelier-book.vercel.app',
    previewStatus: 'Built on your phone',
    previewMetrics: [
      { label: 'AI', value: 'Antigravity' },
      { label: 'Mobile', value: 'Ready' },
      { label: 'Status', value: 'Live' },
    ],
  },
  {
    id: 'ship-mobile-app',
    label: 'Mobile app',
    aiLabel: 'Claude',
    modeTitle: 'Mobile app project',
    modeSubtitle: 'Claude · Cloud workspace',
    prompt:
      'Add the onboarding screens from this screenshot, tighten the wording, and get a fresh app preview ready.',
    attachment: 'onboarding-note.png',
    steps: [
      { title: 'Reviewed your screenshot notes', meta: 'Matched colours & spacing' },
      { title: 'Created Welcome & Sign-up screens', meta: 'Smooth mobile navigation' },
      { title: 'Refined button labels & empty states', meta: 'Clear, friendly wording' },
      { title: 'Checked app build & saved progress', meta: 'Ready to test on phone' },
    ],
    createdItems: [
      { name: 'Onboarding Flow', role: 'Polished with Claude', status: 'Ready' },
      { name: 'Profile Setup Screen', role: 'Validated for small screens', status: 'Updated' },
      { name: 'Project History', role: 'Backed up to GitHub', status: 'Saved' },
    ],
    previewTitle: 'Habit Flow App',
    previewUrl: 'habit-flow.vercel.app',
    previewStatus: 'Mobile build ready',
    previewMetrics: [
      { label: 'AI', value: 'Claude' },
      { label: 'Screens', value: '3 New' },
      { label: 'Status', value: 'Ready' },
    ],
  },
  {
    id: 'mix-ais',
    label: 'Mix AIs',
    aiLabel: 'Antigravity + Codex + Claude',
    modeTitle: 'One project, three AIs',
    modeSubtitle: 'Switch anytime · Same files',
    prompt:
      'Have Codex fix the checkout refresh bug in the site Antigravity built, then let Claude polish the summary copy.',
    steps: [
      { title: 'Antigravity laid out the storefront', meta: 'Same project folder' },
      { title: 'Codex fixed the discount refresh bug', meta: 'Logic checked end to end' },
      { title: 'Claude polished checkout copy', meta: 'Clear & concise on phones' },
      { title: 'Preview refreshed & saved to GitHub', meta: 'Zero copy-pasting needed' },
    ],
    createdItems: [
      { name: 'Storefront Layout', role: 'Started with Antigravity', status: 'Live' },
      { name: 'Checkout Discount Fix', role: 'Fixed with Codex', status: 'Verified' },
      { name: 'Summary & Receipt Copy', role: 'Polished with Claude', status: 'Ready' },
    ],
    previewTitle: 'Studio Shop v2',
    previewUrl: 'studio-shop.vercel.app',
    previewStatus: 'Built by mixing 3 AIs',
    previewMetrics: [
      { label: 'AIs used', value: '3 in 1' },
      { label: 'Handoff', value: 'Seamless' },
      { label: 'Site', value: 'Online' },
    ],
  },
];

export interface ScenarioStory {
  id: string;
  situation: string;
  title: string;
  narrative: string;
  engine: string;
  prompt: string;
  outcome: string;
}

export const SCENARIO_STORIES: ScenarioStory[] = [
  {
    id: 'websites-anywhere',
    situation: 'Build a website from anywhere',
    title: 'Go from a rough idea to a live website using just your phone.',
    narrative:
      'Snap a photo of a sketch, record a quick voice note, or pull text from Notion. Pocket IDE builds your pages in a cloud workspace, previews them right on your phone, and puts them online.',
    engine: 'Cloud workspace · Phone or browser',
    prompt:
      'Turn my Notion notes into a clean landing page with a waitlist sign-up form and publish a live link.',
    outcome: 'Website built, sign-up form connected, live link ready to share.',
  },
  {
    id: 'mobile-apps',
    situation: 'Ship mobile apps on the move',
    title: 'Design, tweak, and update real mobile apps without a laptop.',
    narrative:
      'Circle what looks off on a screenshot and send it right back into chat. Review every change before saving it to GitHub, and trigger builds or updates right inside the app.',
    engine: 'Mobile app workflows · Any screen size',
    prompt:
      'Fix the spacing on this circled checkout button, keep the screen simple on small phones, and save it.',
    outcome: 'Screen updated, changes reviewed, project saved to your repo.',
  },
  {
    id: 'mix-strengths',
    situation: 'Mix different AIs on one project',
    title: 'Use the right AI for every part of the same project.',
    narrative:
      'Draft fast with Antigravity, hand a tricky bug to Codex, and polish the wording and structure with Claude—all inside one shared cloud workspace with your own accounts.',
    engine: 'Antigravity · Codex · Claude',
    prompt:
      'Switch to Codex to solve why the booking calendar skips Mondays, then switch to Claude to review the flow.',
    outcome: 'Bug fixed, code cleaned up, full project history kept in one place.',
  },
];

export const FAQ_ROWS = [
  {
    q: 'Can I build both websites and mobile apps from my phone?',
    a: 'Yes. Pocket IDE works with real GitHub projects in your own cloud codespace—so you can build, preview, review changes, and ship both websites and mobile apps from the Android app or the wide-screen web app at app.getpocketide.xyz.',
  },
  {
    q: 'Which AIs can I use, and can I switch between them on one project?',
    a: 'Pocket IDE currently supports Google Antigravity, OpenAI Codex, and Claude (Claude Code). You can switch between them inside the same project anytime—pick the AI that fits the task without moving files or starting over.',
  },
  {
    q: 'Do I need a laptop or coding experience?',
    a: 'No. Everything runs in the cloud—there is nothing to install on a computer. Describe what you want in plain words, send a voice note, or mark up a screenshot, and Pocket IDE handles the cloud workspace for you. It pauses automatically when quiet to save your GitHub hours.',
  },
  {
    q: 'How do connected apps like Notion, Supabase, Slack or Vercel work?',
    a: 'Inside Pocket IDE, open Integrations. Notion, Supabase, Vercel, Linear, Stripe, Sentry and Neon are one tap: you sign in on their own page. For anything else with an MCP server (Slack, LinkedIn, Figma, your own tools), paste its address and sign in if it asks. Your sign-ins stay locked on your phone and reach only your cloud workspace.',
  },
  {
    q: 'How do I get Pocket IDE on Android, iPhone, or desktop?',
    a: 'On Android, tap Download Android APK to install the latest release. On iPhone, iPad, or desktop browsers, open the web app at app.getpocketide.xyz—it gives you the same workspace with nothing to install.',
  },
  {
    q: 'Do subscriptions include Antigravity, Codex, or Claude?',
    a: 'No. Pocket IDE works with your own GitHub, Google Antigravity, OpenAI ChatGPT, and Claude accounts. Any Pocket IDE plan pays for Pocket IDE features only—it does not include, share, or resell AI subscriptions.',
  },
  {
    q: 'Is Pocket IDE free to start?',
    a: 'Yes. The free plan lets you build in the cloud from your phone or browser right away. If you ever outgrow the free limits, Premium removes them. You can stay on Free for as long as you like.',
  },
];
