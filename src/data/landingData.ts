import type { BrandId } from './brands';

export type ComputeTarget = 'cloud' | 'local';
export type PhoneTab = 'chat' | 'pages' | 'preview';

export const REPO_LINKS = {
  repo: 'https://github.com/taiwoanuoluwapi/pocket-ide',
  latestApk: 'https://github.com/taiwoanuoluwapi/pocket-ide/releases/latest/download/pocket-ide.apk',
  latestRelease: 'https://github.com/taiwoanuoluwapi/pocket-ide/releases/latest',
  allReleases: 'https://github.com/taiwoanuoluwapi/pocket-ide/releases',
  connectorDir: 'https://github.com/taiwoanuoluwapi/pocket-ide/tree/main/connector',
  connectorArchive: 'https://github.com/taiwoanuoluwapi/pocket-ide/archive/refs/heads/main.zip',
};

export const CONNECTOR_FRIENDLY_STEPS = [
  {
    title: 'Download the Desktop Connector',
    detail: 'Save the connector package on your Mac, Windows, or Linux computer.',
  },
  {
    title: 'Choose which folder to share',
    detail: 'Pick only the project folder you want Pocket IDE to work in.',
  },
  {
    title: 'Scan the QR code with your phone',
    detail: 'Your phone and computer link up privately in seconds—ready to build from anywhere.',
  },
];

export const CONNECTOR_COMMANDS = [
  {
    title: 'Install Antigravity CLI & sign in once',
    command: 'curl -fsSL https://antigravity.google/cli/install.sh | bash && agy',
  },
  {
    title: 'Download & install Connector',
    command:
      'git clone https://github.com/taiwoanuoluwapi/pocket-ide && cd pocket-ide/connector && npm install',
  },
  {
    title: 'Share a project folder & start',
    command:
      'node bin/pocket-connector.mjs add-folder ~/projects/my-app && node bin/pocket-connector.mjs start',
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
    id: 'gmail',
    name: 'Gmail',
    category: 'Productivity',
    connectionType: MCP,
    summary: 'Pull client feedback and requests out of your inbox and turn them into real changes.',
    exampleAction: 'Read the latest email from Ada about the booking page and make the changes she asked for.',
  },
  {
    id: 'notion',
    name: 'Notion',
    category: 'Productivity',
    connectionType: SIGN_IN,
    summary: 'Turn your Notion notes, product ideas and checklists straight into working pages.',
    exampleAction: 'Take my Notion launch notes and turn them into a clean pricing page.',
  },
  {
    id: 'googlecalendar',
    name: 'Google Calendar',
    category: 'Productivity',
    connectionType: MCP,
    summary: 'Plan builds around your day and let Antigravity check what is due before it starts.',
    exampleAction: 'What is on my calendar tomorrow? Ship the landing page fixes before the 2pm demo.',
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
    exampleAction: 'Create a simple Pro plan checkout page and test it before going live.',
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
    summary: 'Antigravity reads the newest library docs, so the code it writes is up to date.',
    exampleAction: 'Use the newest Expo docs when you add push notifications.',
  },
];

export interface DemoTask {
  id: string;
  label: string;
  target: ComputeTarget;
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
    id: 'new-cloud-app',
    label: 'Start an idea',
    target: 'cloud',
    modeTitle: 'Cloud workspace',
    modeSubtitle: 'No laptop needed',
    prompt:
      'Turn my napkin sketch and Notion notes into a clean booking website, and publish a link I can share.',
    attachment: 'booking-sketch.jpg',
    steps: [
      { title: 'Read your Notion launch notes', meta: 'Synced your copy & sections' },
      { title: 'Prepared your cloud workspace', meta: 'Ready in seconds' },
      { title: 'Turned your sketch into a mobile-friendly site', meta: 'Home, Booking & Thank-you pages' },
      { title: 'Published live preview link', meta: 'Ready to share' },
    ],
    createdItems: [
      { name: 'Welcome & Hero Page', role: 'Built from your sketch', status: 'Ready' },
      { name: 'Booking Form', role: 'Connected to your schedule', status: 'Ready' },
      { name: 'Live Website Link', role: 'Works on phone & desktop', status: 'Published' },
    ],
    previewTitle: 'Atelier Booking',
    previewUrl: 'atelier-book.vercel.app',
    previewStatus: 'Built from your phone',
    previewMetrics: [
      { label: 'Speed', value: 'Fast' },
      { label: 'Mobile', value: 'Ready' },
      { label: 'Status', value: 'Live' },
    ],
  },
  {
    id: 'local-hotfix',
    label: 'Use my PC',
    target: 'local',
    modeTitle: 'Home computer',
    modeSubtitle: 'Connected privately',
    prompt:
      'Check the issue from Sentry, fix the checkout button on my home computer, and save my progress.',
    steps: [
      { title: 'Connected safely to your computer at home', meta: 'Only shared folder visible' },
      { title: 'Found why the checkout button stalled', meta: 'Checked recent error report' },
      { title: 'Fixed the flow and tested every screen', meta: 'All checks passed' },
      { title: 'Saved your updated project', meta: 'Ready to share' },
    ],
    createdItems: [
      { name: 'Checkout Button Flow', role: 'Fixed & verified', status: 'Updated' },
      { name: 'Confirmation Screen', role: 'Tested on mobile view', status: 'Ready' },
      { name: 'Project Backup', role: 'Saved to your history', status: 'Synced' },
    ],
    previewTitle: 'Storefront Update',
    previewUrl: 'my-storefront.vercel.app',
    previewStatus: 'Updated via Desktop Connector',
    previewMetrics: [
      { label: 'Device', value: 'Home PC' },
      { label: 'Checks', value: 'Passed' },
      { label: 'Privacy', value: 'Private' },
    ],
  },
  {
    id: 'pocket-editor',
    label: 'AI Companion',
    target: 'cloud',
    modeTitle: 'Connected apps',
    modeSubtitle: 'Notion + Gmail + Vercel',
    prompt:
      'Use the client PDF I attached and our Gmail feedback to refresh the homepage and update our task.',
    steps: [
      { title: 'Read your attached feedback PDF', meta: 'Pulled key changes' },
      { title: 'Updated headlines, buttons, and layout', meta: 'Matched your brand blue' },
      { title: 'Checked mobile and desktop preview', meta: 'Looks crisp on both' },
      { title: 'Published update & synced task board', meta: 'Team notified' },
    ],
    createdItems: [
      { name: 'Refreshed Homepage', role: 'Updated from client brief', status: 'Ready' },
      { name: 'Client Assets Folder', role: 'Photos placed neatly', status: 'Saved' },
      { name: 'Updated Live Link', role: 'Shared with your team', status: 'Published' },
    ],
    previewTitle: 'Client Launch v2',
    previewUrl: 'client-launch.vercel.app',
    previewStatus: 'Synced across your apps',
    previewMetrics: [
      { label: 'Apps', value: '3 Linked' },
      { label: 'Preview', value: 'Verified' },
      { label: 'Site', value: 'Online' },
    ],
  },
];

export interface ComparisonRow {
  capability: string;
  cloud: string;
  local: string;
}

export const COMPUTE_COMPARISON: ComparisonRow[] = [
  {
    capability: 'What you need',
    cloud: 'Just your phone—no computer or laptop required at all',
    local: 'Your Mac, Windows, or Linux computer left at home or work',
  },
  {
    capability: 'Keeping your work going',
    cloud: 'Pick up right where you left off; your cloud workspace wakes up when you message it',
    local: 'Work directly with the projects already sitting on your computer',
  },
  {
    capability: 'Your favourite tools',
    cloud: 'Connects your AI companion to Notion, Gmail, Supabase, Vercel, and more',
    local: 'Brings your connected apps together with the tools on your desktop',
  },
  {
    capability: 'Seeing what you built',
    cloud: 'Preview your site right on your phone and share live links in one tap',
    local: 'Test your changes immediately and keep everything synced safely',
  },
  {
    capability: 'Zero lost progress',
    cloud: 'Your updates are saved automatically even if you close your phone mid-task',
    local: 'Every change stays safely inside the folder you chose to share',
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
    id: 'no-laptop-builder',
    situation: 'No laptop? Start anyway',
    title: 'Build and launch real products using just your phone.',
    narrative:
      'You don’t need a heavy laptop or complex setup to bring an idea to life. Open Pocket IDE, describe what you want in plain words, and watch your cloud workspace build, test, and publish it.',
    engine: 'Cloud workspace',
    prompt:
      'Turn my Notion notes into a clean landing page with a waitlist sign-up form and put it online.',
    outcome: 'Website built, sign-up form connected, live link ready to share.',
  },
  {
    id: 'desk-away',
    situation: 'Away from your desk',
    title: 'Never pause your work when you step away from your computer.',
    narrative:
      'Left your laptop at home or don’t want to carry it around? Pocket IDE brings your workstation to you so you can keep building, reviewing changes, and shipping updates on the go.',
    engine: 'Desktop Connector',
    prompt:
      'Check the bug my teammate mentioned, fix the sign-up page on my home computer, and save it.',
    outcome: 'Connected privately to home PC, issue fixed, update saved.',
  },
  {
    id: 'on-the-move',
    situation: 'All your apps together',
    title: 'Move smoothly between your notes, emails, files, and live site.',
    narrative:
      'Attach photos, PDFs, or voice notes straight from your phone, pull context from Notion or Gmail, and publish updates to Vercel or Supabase without switching between ten desktop windows.',
    engine: 'AI Companion + Connected Apps',
    prompt:
      'Use these attached screenshots and our Gmail feedback to refresh the page and share the preview.',
    outcome: 'Images added, page refreshed, live preview shared with the team.',
  },
];

export const FAQ_ROWS = [
  {
    q: 'Do I need coding experience or a laptop to use Pocket IDE?',
    a: 'No. Pocket IDE is built so beginners, founders, and experienced builders alike can describe what they want in plain language right from their phone—with cloud workspaces doing the heavy lifting.',
  },
  {
    q: 'How does connecting apps like Gmail, Notion, Supabase or LinkedIn work?',
    a: 'Inside Pocket IDE, open Integrations. Notion, Supabase, Vercel, Linear, Stripe, Sentry and Neon are one tap: you sign in on their own page. For anything else with an MCP server (Gmail, Slack, LinkedIn, Figma, your own tools), paste its address and sign in if it asks. Antigravity can then read your notes, check tasks, update data and publish live websites, while your sign-ins stay locked on your phone. The free plan connects one app at a time; Premium connects as many as you like.',
  },
  {
    q: 'What if I already have a computer at home and want to use it on the go?',
    a: 'Install our lightweight Desktop Connector on your Mac, Windows, or Linux computer, pick a folder you want to share, and scan the QR code from your phone. Your phone can then continue working on that project from anywhere—without exposing any private files outside that folder.',
  },
  {
    q: 'How do I get Pocket IDE on my phone?',
    a: 'Tap Download Android APK above to install the latest release on your Android phone. Updates then arrive inside the app.',
  },
  {
    q: 'Is Pocket IDE free?',
    a: 'Yes. The free plan has everything you need to build from your phone, with a few limits (one running machine, one connected app or MCP server, five skills per project). Premium is billed weekly, monthly (₦7,000) or yearly (₦70,000) and removes the limits (connect as many apps and MCP servers as you like), adds the Premium home with Projects and Artifacts, background tasks, one-tap deploys, and project templates.',
  },
  {
    q: 'Does Premium include Antigravity?',
    a: 'No. Pocket IDE works with your own Antigravity account and plan. Premium pays for Pocket IDE features only; it does not include, share or resell an Antigravity or Google subscription.',
  },
  {
    q: 'How do I cancel Premium, and are payments refundable?',
    a: 'Open your account page on this website and choose Manage subscription to update your card or cancel. Premium stays on until the end of the time you already paid for. Payments are not refunded, but you can cancel at any time so you aren\'t charged again. See the Terms for details.',
  },
];
