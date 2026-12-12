export type ComputeTarget = 'cloud' | 'local';
export type PhoneTab = 'agent' | 'diff' | 'preview';

export const REPO_LINKS = {
  repo: 'https://github.com/taiwoanuoluwapi/pocket-ide',
  latestApk: 'https://github.com/taiwoanuoluwapi/pocket-ide/releases/latest/download/pocket-ide.apk',
  build2Apk: 'https://github.com/taiwoanuoluwapi/pocket-ide/releases/download/build-2/pocket-ide.apk',
  latestRelease: 'https://github.com/taiwoanuoluwapi/pocket-ide/releases/latest',
  allReleases: 'https://github.com/taiwoanuoluwapi/pocket-ide/releases',
  connectorDir: 'https://github.com/taiwoanuoluwapi/pocket-ide/tree/main/connector',
  connectorArchive: 'https://github.com/taiwoanuoluwapi/pocket-ide/archive/refs/heads/main.zip',
  antigravityCliInstall: 'curl -fsSL https://antigravity.google/cli/install.sh | bash',
};

export const CONNECTOR_STEPS = [
  {
    title: 'Install official Antigravity CLI',
    command: 'curl -fsSL https://antigravity.google/cli/install.sh | bash && agy',
  },
  {
    title: 'Clone Pocket IDE & install Connector (v0.2.9)',
    command:
      'git clone https://github.com/taiwoanuoluwapi/pocket-ide && cd pocket-ide/connector && npm install',
  },
  {
    title: 'Verify ACP handshake & share a project folder',
    command:
      'node bin/pocket-connector.mjs doctor && node bin/pocket-connector.mjs add-folder ~/projects/my-app',
  },
  {
    title: 'Start Connector & scan QR code from your phone',
    command: 'node bin/pocket-connector.mjs start',
  },
];

export type IntegrationCategory = 'All' | 'Deploy & Cloud' | 'Docs & Collab' | 'Data & Auth' | 'Ops & Billing';

export interface EcosystemApp {
  id: string;
  name: string;
  category: Exclude<IntegrationCategory, 'All'>;
  authMode: string;
  endpoint: string;
  summary: string;
  exampleAction: string;
  badgeColor: string;
}

export const ECOSYSTEM_APPS: EcosystemApp[] = [
  {
    id: 'notion',
    name: 'Notion',
    category: 'Docs & Collab',
    authMode: 'MCP OAuth',
    endpoint: 'https://mcp.notion.com/mcp',
    summary: 'Read product specs, update sprint pages, and sync architecture notes while you build.',
    exampleAction: 'Pull the Q4 launch spec from Notion and scaffold the new pricing page.',
    badgeColor: '#e6e7eb',
  },
  {
    id: 'gmail',
    name: 'Gmail & Workspace',
    category: 'Docs & Collab',
    authMode: 'Google Sign-In / MCP',
    endpoint: 'Google OAuth & Drive API',
    summary: 'Collaborate across email threads, Drive briefs, and phone attachments in one companion.',
    exampleAction: 'Turn the client feedback notes and attached PDF brief into updated UI copy.',
    badgeColor: '#f2b8b5',
  },
  {
    id: 'vercel',
    name: 'Vercel',
    category: 'Deploy & Cloud',
    authMode: 'MCP + Auto-deploy',
    endpoint: 'https://mcp.vercel.com',
    summary: 'Inspect deployments, stream build logs, and auto-ship every commit from your phone.',
    exampleAction: 'Check why the latest preview build failed, patch it, and redeploy to production.',
    badgeColor: '#e6e7eb',
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'Data & Auth',
    authMode: 'MCP OAuth / Token',
    endpoint: 'https://mcp.supabase.com/mcp',
    summary: 'Inspect tables, run migrations, read Edge Function logs, with optional read-only guard.',
    exampleAction: 'Generate the SQL migration for team invites and verify RLS policies.',
    badgeColor: '#6dd58c',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Deploy & Cloud',
    authMode: 'Device Flow OAuth',
    endpoint: 'Repos, PRs & Actions',
    summary: 'Browse repos, create branches, open pull requests, and spin up Cloud Mode runners.',
    exampleAction: 'Commit binary assets, open a pull request, and trigger CI checks from Source Control.',
    badgeColor: '#a8c7fa',
  },
  {
    id: 'linear',
    name: 'Linear',
    category: 'Docs & Collab',
    authMode: 'MCP OAuth',
    endpoint: 'https://mcp.linear.app/mcp',
    summary: 'Pull assigned issues, comment on progress, and ship fixes linked to sprint tickets.',
    exampleAction: 'Grab issue ENG-214 from Linear, fix the validation bug, and mark it ready.',
    badgeColor: '#a8c7fa',
  },
  {
    id: 'stripe',
    name: 'Stripe',
    category: 'Ops & Billing',
    authMode: 'MCP OAuth',
    endpoint: 'https://mcp.stripe.com',
    summary: 'Inspect products, test-mode checkouts, customers, and webhook payloads safely.',
    exampleAction: 'Create a test-mode annual price ID and wire checkout session creation.',
    badgeColor: '#a8c7fa',
  },
  {
    id: 'sentry',
    name: 'Sentry',
    category: 'Ops & Billing',
    authMode: 'MCP OAuth',
    endpoint: 'https://mcp.sentry.dev/mcp',
    summary: 'Pull live stack traces and performance issues directly into your AI companion chat.',
    exampleAction: 'Inspect the latest mobile checkout TypeError in Sentry and push a hotfix.',
    badgeColor: '#f5c451',
  },
  {
    id: 'neon',
    name: 'Neon',
    category: 'Data & Auth',
    authMode: 'MCP OAuth',
    endpoint: 'https://mcp.neon.tech/mcp',
    summary: 'Manage serverless Postgres databases and isolated preview branches on the fly.',
    exampleAction: 'Spin up a Neon dev branch to test the new schema before merging.',
    badgeColor: '#6dd58c',
  },
  {
    id: 'firebase',
    name: 'Firebase',
    category: 'Data & Auth',
    authMode: 'Service Account',
    endpoint: 'Auth, Firestore & Rules',
    summary: 'Inspect Firestore collections, update security rules, and debug auth flows.',
    exampleAction: 'Audit Firestore rules for user-owned workspaces and deploy updates.',
    badgeColor: '#f5c451',
  },
  {
    id: 'context7',
    name: 'Context7',
    category: 'Docs & Collab',
    authMode: 'Built-in MCP',
    endpoint: 'https://context7.com',
    summary: 'Give Antigravity live, version-accurate docs for any library or framework.',
    exampleAction: 'Look up the latest Expo Router v5 APIs before editing navigation.',
    badgeColor: '#6dd58c',
  },
  {
    id: 'custom-mcp',
    name: 'Custom MCP Servers',
    category: 'Deploy & Cloud',
    authMode: 'PKCE OAuth / Key',
    endpoint: 'https://your-server.com/mcp',
    summary: 'Connect any internal tool, MCP client/server, or Bearer-authenticated API endpoint.',
    exampleAction: 'Connect your company MCP server so your phone companion shares team context.',
    badgeColor: '#a8c7fa',
  },
];

export interface DemoTask {
  id: string;
  label: string;
  target: ComputeTarget;
  hostLabel: string;
  hostSpec: string;
  prompt: string;
  attachment?: string;
  steps: { title: string; meta: string }[];
  diffFile: string;
  diffLines: { type: 'add' | 'del' | 'ctx'; text: string }[];
  previewTitle: string;
  previewUrl: string;
  previewStatus: string;
  previewMetrics: { label: string; value: string }[];
}

export const DEMO_TASKS: DemoTask[] = [
  {
    id: 'new-cloud-app',
    label: 'Cloud AI',
    target: 'cloud',
    hostLabel: 'github-actions-runner',
    hostSpec: 'agy acp, no laptop needed',
    prompt:
      'Pull the Notion launch spec, build the booking storefront from my sketch, and deploy to Vercel.',
    attachment: 'sketch-booking-ui.jpg',
    steps: [
      { title: 'Read Notion spec via MCP', meta: 'Synced requirements' },
      { title: 'Started cloud session in GitHub Actions', meta: 'Authenticated via agy acp --login' },
      { title: 'Copied photo to public/sketch.jpg & built UI', meta: 'npm run build passed' },
      { title: 'Pushed to main & verified Vercel preview', meta: 'HTTP 200 OK' },
    ],
    diffFile: 'src/routes/checkout.ts',
    diffLines: [
      { type: 'ctx', text: 'export async function createSession(slotId: string) {' },
      { type: 'del', text: '- return { status: "stub" };' },
      { type: 'add', text: '+ const slot = await db.slots.reserve(slotId);' },
      { type: 'add', text: '+ const url = await stripe.checkout(slot);' },
      { type: 'add', text: '+ return { url, expiresIn: 900 };' },
      { type: 'ctx', text: '}' },
    ],
    previewTitle: 'Atelier Booking',
    previewUrl: 'atelier-book.vercel.app',
    previewStatus: 'Built in Cloud Mode',
    previewMetrics: [
      { label: 'MCPs', value: 'Notion' },
      { label: 'Checks', value: 'Passed' },
      { label: 'Deploy', value: 'Vercel' },
    ],
  },
  {
    id: 'local-hotfix',
    label: 'Desktop Link',
    target: 'local',
    hostLabel: 'my-workstation',
    hostSpec: 'pocket-connector v0.2.9, E2EE',
    prompt:
      'Check the Sentry error trace, fix the auth test on my home computer, and update Supabase schema.',
    steps: [
      { title: 'Paired over NaCl encrypted relay', meta: 'wss://pocket-relay-vyl2.onrender.com' },
      { title: 'Pulled Sentry error & Supabase tables via MCP', meta: 'Read-only guard enabled' },
      { title: 'Patched token rotation lock via agy acp', meta: '42 of 42 tests passing' },
      { title: 'Committed to fix/jwt-lock branch', meta: 'Ready to push in Source Control' },
    ],
    diffFile: 'src/auth/refreshToken.ts',
    diffLines: [
      { type: 'ctx', text: 'export async function rotateToken(userId: string) {' },
      { type: 'del', text: '- const current = await store.get(userId);' },
      { type: 'add', text: '+ return await store.withLock(userId, async () => {' },
      { type: 'add', text: '+   const current = await store.get(userId);' },
      { type: 'add', text: '+   return issueFreshPair(current);' },
      { type: 'ctx', text: '  });' },
    ],
    previewTitle: 'core-api PR #114',
    previewUrl: 'localhost:8787',
    previewStatus: 'Desktop Connector active',
    previewMetrics: [
      { label: 'Crypto', value: 'NaCl' },
      { label: 'Tests', value: '42 Pass' },
      { label: 'MCPs', value: '2 Linked' },
    ],
  },
  {
    id: 'pocket-editor',
    label: 'AI Companion',
    target: 'cloud',
    hostLabel: 'pocket-ide-workspace',
    hostSpec: 'Apps + MCPs + Source Control',
    prompt:
      'Grab ticket ENG-214 from Linear, attach my feedback PDF, update the form, and preview it.',
    steps: [
      { title: 'Fetched Linear issue ENG-214 via MCP', meta: 'Linked acceptance criteria' },
      { title: 'Parsed attached feedback PDF', meta: 'Extracted action items' },
      { title: 'Updated CodeMirror files & HTML preview', meta: 'Phone & desktop views' },
      { title: 'Created PR & commented back on Linear', meta: 'Synced across tools' },
    ],
    diffFile: 'src/components/FieldGroup.tsx',
    diffLines: [
      { type: 'ctx', text: 'export function FieldGroup({ label, error, children }) {' },
      { type: 'add', text: '+ const id = useId();' },
      { type: 'add', text: '+ return (' },
      { type: 'add', text: '+   <label htmlFor={id} className="block space-y-1.5">' },
      { type: 'add', text: '+     <span className="text-xs font-medium">{label}</span>' },
      { type: 'ctx', text: '      {children}' },
    ],
    previewTitle: 'Checkout v2.4',
    previewUrl: 'checkout-v2.vercel.app',
    previewStatus: 'Companion workflow synced',
    previewMetrics: [
      { label: 'Ticket', value: 'ENG-214' },
      { label: 'Console', value: '0 Err' },
      { label: 'PR', value: 'Opened' },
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
    capability: 'Hardware required',
    cloud: 'Only your phone; runs on GitHub Actions cloud servers or your own GitHub Codespace',
    local: 'Your Windows, macOS, or Linux computer running Pocket IDE Connector',
  },
  {
    capability: 'Session persistence',
    cloud: 'Codespaces keep your disk & login across pauses (10-min idle sleep) and wake on message',
    local: 'Uses your existing official agy CLI login locally; credentials never leave disk',
  },
  {
    capability: 'MCP & app integrations',
    cloud: 'Connects your coding agent inside Antigravity to Notion, Supabase, Vercel, and custom MCPs',
    local: 'Uses your phone’s connected MCPs plus any local MCP tools on your workstation',
  },
  {
    capability: 'Live previews & sharing',
    cloud: 'Built-in HTML preview plus optional cloudflared share links from Codespaces',
    local: 'Direct access to your local disk, Docker stack, and guard.mjs folder isolation',
  },
  {
    capability: 'Unsaved work protection',
    cloud: 'Actions sessions auto-push unsaved changes to pocket/unsaved-…; Codespaces save disk',
    local: 'All edits stay directly on your computer disk ready to commit or PR',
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
    situation: 'No laptop owned',
    title: 'Turn your phone into a complete AI engineering companion.',
    narrative:
      'Pick any GitHub project in Pocket IDE and launch Cloud Mode. It boots an ephemeral runner inside your own GitHub account with the official Antigravity CLI, connects your Notion, Supabase, or Vercel MCPs, and pushes real commits.',
    engine: 'Cloud Mode + MCP Integrations',
    prompt:
      'Read the feature brief in Notion, build the API + Vite frontend, run checks, and deploy via Vercel.',
    outcome: '14 files edited, build verified, live deployment ready from your phone.',
  },
  {
    id: 'desk-away',
    situation: 'Away from your desktop',
    title: 'Drive Antigravity and local MCP tools on your home computer.',
    narrative:
      'Leave Pocket IDE Connector running next to the official agy CLI on your Windows, Mac, or Linux machine. From your phone, send tasks, inspect Sentry/Linear issues, approve edits, and keep strict folder control.',
    engine: 'Connector Mode (pocket-connector v0.2.9)',
    prompt:
      'Check the failing webhook in Sentry, fix it in my shared API folder, and prepare a commit.',
    outcome: 'NaCl encrypted relay, strict folder guard active, 42 of 42 tests green.',
  },
  {
    id: 'on-the-move',
    situation: 'Collaborating across apps',
    title: 'Move seamlessly between Gmail, Notion, Drive, databases, and code.',
    narrative:
      'Attach photos, PDFs, Office docs, or zip archives directly from your phone, connect your favorite remote MCP servers with OAuth PKCE, and collaborate with teammates without waiting to get back to a desk.',
    engine: 'AI Companion + Multi-App MCPs',
    prompt:
      'Use these attached screenshots and Gmail feedback notes to update onboarding, open a PR, and update the Linear ticket.',
    outcome: 'Assets saved, PR opened, Linear & Notion updated from one mobile chat.',
  },
];

export const FAQ_ROWS = [
  {
    q: 'How does Cloud Mode work without a laptop?',
    a: 'When you pick a GitHub repository in Pocket IDE, the app adds a workflow (after asking once) that starts a GitHub Actions machine in your own GitHub account. It installs the official Antigravity CLI (`agy acp`), pairs over an encrypted relay with your phone, and automatically saves any unsaved edits to a `pocket/unsaved-…` branch when the session ends.',
  },
  {
    q: 'Which apps and MCP servers can I connect to Pocket IDE?',
    a: 'Pocket IDE includes built-in OAuth PKCE (`S256`) and token presets for Notion, Supabase, Vercel, Linear, Sentry, Stripe, Neon, Firebase, and Context7, alongside Google/Gmail Workspace context and any custom remote or local MCP server URL (`https://…/mcp`). Keys stay in your phone’s secure Keychain/Keystore and travel end-to-end encrypted only to your own Antigravity runner.',
  },
  {
    q: 'How does Pocket IDE Connector protect my computer and Antigravity login?',
    a: 'The connector runs the official, unmodified Antigravity CLI locally via the Agent Client Protocol (ACP). `src/guard.mjs` blocks access to `~/.gemini`, Antigravity credential folders, `~/.ssh`, and anything outside the project folders you explicitly share.',
  },
  {
    q: 'How do I install Pocket IDE on my phone and desktop?',
    a: 'Download the latest Android APK directly from the GitHub Releases link above (built via EAS and signed with the project key), or build for iOS from the repository with Expo EAS. On your Windows, macOS, or Linux desktop, clone the `connector` folder and run `pocket-connector start` to scan the pairing QR code.',
  },
];
