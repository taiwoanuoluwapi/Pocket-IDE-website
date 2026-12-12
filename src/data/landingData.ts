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
    command: 'git clone https://github.com/taiwoanuoluwapi/pocket-ide && cd pocket-ide/connector && npm install',
  },
  {
    title: 'Verify ACP handshake & share a project folder',
    command: 'node bin/pocket-connector.mjs doctor && node bin/pocket-connector.mjs add-folder ~/projects/my-app',
  },
  {
    title: 'Start Connector & scan QR code from your phone',
    command: 'node bin/pocket-connector.mjs start',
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
    label: 'Cloud Antigravity',
    target: 'cloud',
    hostLabel: 'github-actions-runner',
    hostSpec: 'agy acp, no laptop needed',
    prompt:
      'Build a booking storefront from the sketch I attached, run the production build, and commit to main.',
    attachment: 'sketch-booking-ui.jpg',
    steps: [
      { title: 'Started cloud session in GitHub Actions', meta: 'Authenticated via agy acp --login' },
      { title: 'Copied photo to public/sketch.jpg', meta: 'Referenced in landing page' },
      { title: 'Edited 6 project files & verified build', meta: 'npm run build passed' },
      { title: 'Committed and pushed to main', meta: 'Unsaved work auto-backed up' },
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
      { label: 'Bundle', value: '68 kB' },
      { label: 'Checks', value: 'Passed' },
      { label: 'Branch', value: 'main' },
    ],
  },
  {
    id: 'local-hotfix',
    label: 'Desktop Connector',
    target: 'local',
    hostLabel: 'my-workstation',
    hostSpec: 'pocket-connector v0.2.9, E2EE',
    prompt:
      'Fix the failing auth refresh test in ~/projects/core-api and prepare a pull request branch.',
    steps: [
      { title: 'Paired over NaCl encrypted relay', meta: 'wss://pocket-relay-vyl2.onrender.com' },
      { title: 'Scoped to shared folder via guard.mjs', meta: 'Credentials stay isolated' },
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
      { label: 'Agent', value: 'agy acp' },
    ],
  },
  {
    id: 'pocket-editor',
    label: 'Source & Preview',
    target: 'cloud',
    hostLabel: 'pocket-ide-workspace',
    hostSpec: 'CodeMirror 6 + HTML Preview',
    prompt:
      'Review the modified Tailwind layout in Source Control, inspect mobile preview, and publish a pull request.',
    steps: [
      { title: 'Inspected diff in Source Control', meta: '4 modified files' },
      { title: 'Checked HTML preview & console', meta: 'Phone & desktop viewports' },
      { title: 'Edited copy in CodeMirror 6', meta: 'Syntax highlighted' },
      { title: 'Created new branch & pull request', meta: 'Pushed to GitHub' },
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
    previewStatus: 'Preview verified on phone',
    previewMetrics: [
      { label: 'Files', value: '4' },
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
    cloud: 'Only your phone; runs inside a GitHub Actions machine on your own account',
    local: 'Your Windows, macOS, or Linux computer running Pocket IDE Connector',
  },
  {
    capability: 'Antigravity sign-in',
    cloud: 'One-tap Google sign-in via official agy acp --login; deleted when session ends',
    local: 'Uses your existing official agy CLI login locally; credentials never leave disk',
  },
  {
    capability: 'Folder & file guard',
    cloud: 'Clones and edits the selected GitHub repository cleanly',
    local: 'guard.mjs restricts access strictly to folders you added (~/.gemini and ~/.ssh blocked)',
  },
  {
    capability: 'Transport & privacy',
    cloud: 'End-to-end encrypted relay (tweetnacl) over wss://pocket-relay-vyl2.onrender.com',
    local: 'End-to-end encrypted relay; relay server sees only ciphertext',
  },
  {
    capability: 'Unsaved work protection',
    cloud: 'Automatically pushes unsaved changes to a pocket/unsaved-… branch on timeout',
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
    title: 'Build and push real repositories with only your phone.',
    narrative:
      'Pick any GitHub project in Pocket IDE and launch Cloud Mode. It boots an ephemeral runner inside your own GitHub account with the official Antigravity CLI, edits your code, and lets you commit or open pull requests from your phone.',
    engine: 'Cloud Mode (GitHub Actions + agy acp)',
    prompt:
      'Build the landing page from my attached wireframe, run npm run build, and push to a new branch.',
    outcome: '14 files edited, build verified, pull request ready from mobile Source Control.',
  },
  {
    id: 'desk-away',
    situation: 'Away from your desktop',
    title: 'Drive Antigravity on your home computer from anywhere.',
    narrative:
      'Leave Pocket IDE Connector running next to the official agy CLI on your Windows, Mac, or Linux machine. From your phone, send tasks, approve file edits, and keep full control over which folders are shared.',
    engine: 'Connector Mode (pocket-connector v0.2.9)',
    prompt:
      'Run the test suite in my shared API folder, fix the webhook bug, and prepare a commit.',
    outcome: 'NaCl encrypted relay, strict folder guard active, 42 of 42 tests green.',
  },
  {
    id: 'on-the-move',
    situation: 'Attachments & multi-file builds',
    title: 'Send photos, PDFs, Office docs, or zip archives straight into your project.',
    narrative:
      'Attach multiple files at once—images, PDFs, audio, video, Word/Excel/PowerPoint files, or zips—plus browse files with CodeMirror 6 and preview HTML sites with phone and desktop views.',
    engine: 'Pocket IDE Phone App (Android & iOS)',
    prompt:
      'Use these attached screenshots and spec PDF to update the onboarding screen and preview it.',
    outcome: 'Assets saved into project, preview tested with mobile console.',
  },
];

export const FAQ_ROWS = [
  {
    q: 'How does Cloud Mode work without a laptop?',
    a: 'When you pick a GitHub repository in Pocket IDE, the app adds a workflow (after asking once) that starts a GitHub Actions machine in your own GitHub account. It installs the official Antigravity CLI (`agy acp`), pairs over an encrypted relay with your phone, and automatically saves any unsaved edits to a `pocket/unsaved-…` branch when the session ends.',
  },
  {
    q: 'How does Pocket IDE Connector protect my computer and Antigravity login?',
    a: 'The connector runs the official, unmodified Antigravity CLI locally via the Agent Client Protocol (ACP). `src/guard.mjs` blocks access to `~/.gemini`, Antigravity credential folders, `~/.ssh`, and anything outside the project folders you explicitly share.',
  },
  {
    q: 'Do I pay for another AI subscription or proxy?',
    a: 'No. Pocket IDE uses your own Antigravity plan (via the official CLI) or your GitHub Actions minutes in Cloud Mode. There is no backend model proxy and your keys stay in Keychain/Keystore on your phone.',
  },
  {
    q: 'How do I install Pocket IDE on my phone and desktop?',
    a: 'Download the latest Android APK directly from the GitHub Releases link above (built via EAS and signed with the project key), or build for iOS from the repository with Expo EAS. On your Windows, macOS, or Linux desktop, clone the `connector` folder and run `pocket-connector start` to scan the pairing QR code.',
  },
];
