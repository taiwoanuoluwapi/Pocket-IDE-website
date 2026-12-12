export type ComputeTarget = 'cloud' | 'local';
export type PhoneTab = 'agent' | 'diff' | 'preview';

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
  previewBadge: string;
  previewMetrics: { label: string; value: string }[];
}

export const DEMO_TASKS: DemoTask[] = [
  {
    id: 'new-cloud-app',
    label: 'Start New Project',
    target: 'cloud',
    hostLabel: 'cloud-pod-iad1',
    hostSpec: '4 vCPU • 8 GB • No laptop',
    prompt:
      'Spin up a fresh booking storefront from the napkin sketch I attached, wire SQLite + Stripe, and ship a live preview.',
    attachment: 'sketch-booking-ui.jpg',
    steps: [
      { title: 'Cloud sandbox provisioned', meta: '3.4s • Ubuntu 24.04' },
      { title: 'Copied photo to public/sketch.jpg', meta: 'Asset linked' },
      { title: 'Built 9 components & API routes', meta: 'vite build • 0 errors' },
      { title: 'Deployed production preview', meta: 'HTTP 200 OK' },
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
    previewBadge: 'Cloud Build • 3.4s',
    previewMetrics: [
      { label: 'Bundle', value: '68 kB' },
      { label: 'Tests', value: '18/18' },
      { label: 'Status', value: 'Live' },
    ],
  },
  {
    id: 'local-hotfix',
    label: 'Fix Local Repo',
    target: 'local',
    hostLabel: 'macbook-studio.local',
    hostSpec: 'WireGuard Tunnel • 16ms',
    prompt:
      'Connect to my home computer, debug the failing auth refresh test in ~/dev/core-api, and push the branch.',
    steps: [
      { title: 'Encrypted tunnel to local PC', meta: '16ms RTT • ~/dev/core-api' },
      { title: 'Reproduced JWT expiry race condition', meta: 'auth.spec.ts:84' },
      { title: 'Patched token rotation lock', meta: '42/42 tests passing' },
      { title: 'Pushed fix/jwt-lock to origin', meta: 'PR #114 opened' },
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
    previewTitle: 'core-api • PR #114',
    previewUrl: 'localhost:8787 (tunneled)',
    previewBadge: 'Local PC • 42/42 Pass',
    previewMetrics: [
      { label: 'Host', value: 'Home Mac' },
      { label: 'Suite', value: '42 Pass' },
      { label: 'Tunnel', value: 'E2EE' },
    ],
  },
  {
    id: 'pocket-antigravity',
    label: 'Antigravity Refactor',
    target: 'cloud',
    hostLabel: 'antigravity-runner',
    hostSpec: 'Multi-Agent • Node 22',
    prompt:
      'Audit our mobile checkout flow, extract reusable form primitives, and verify Lighthouse mobile performance.',
    steps: [
      { title: 'Mapped 14 checkout components', meta: 'Subagent scan' },
      { title: 'Unified validation & field primitives', meta: '-310 lines dup' },
      { title: 'Verified TypeScript & production bundle', meta: '0 warnings' },
      { title: 'Ready for review on mobile', meta: 'Score 99/100' },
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
    previewBadge: 'Antigravity • 99 Score',
    previewMetrics: [
      { label: 'LOC', value: '-310' },
      { label: 'Types', value: 'Strict' },
      { label: 'Perf', value: '99/100' },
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
    cloud: 'Just your phone — zero computer needed',
    local: 'Your own Mac, Windows, or Linux computer at home/office',
  },
  {
    capability: 'Startup time',
    cloud: 'Fresh isolated container ready in ~4 seconds',
    local: 'Instant connect to your already-running machine',
  },
  {
    capability: 'Starting new projects away',
    cloud: 'Spin up new GitHub repos & stacks from scratch anytime',
    local: 'Create new folders or continue existing local repos',
  },
  {
    capability: 'Files, .env & secrets',
    cloud: 'Clean sandbox + scoped project environment variables',
    local: 'Direct access to your local SSD, Docker, GPUs & .env',
  },
  {
    capability: 'Antigravity capabilities',
    cloud: 'Full multi-file coding, builds, tests & Vercel deploys',
    local: 'Full multi-file coding, local test suites & localhost tunnel',
  },
];

export interface ScenarioStory {
  id: string;
  index: string;
  situation: string;
  title: string;
  narrative: string;
  engine: 'Cloud Server' | 'Local Computer' | 'Cloud + Photo';
  prompt: string;
  telemetry: string;
}

export const SCENARIO_STORIES: ScenarioStory[] = [
  {
    id: 'no-laptop-builder',
    index: '01',
    situation: 'No Laptop Owned',
    title: 'Ship production apps owning nothing but a phone.',
    narrative:
      'You shouldn’t be locked out of serious software engineering because you don’t have a MacBook. Pair your phone with a Pocket IDE Cloud Server and let Antigravity write, test, and deploy real repositories.',
    engine: 'Cloud Server',
    prompt:
      'Create a SaaS waitlist API with Postgres + Vite frontend, run full type checks, and push to a new GitHub repo.',
    telemetry: '14 files created • tsc clean • deployed in 3m 40s',
  },
  {
    id: 'desk-away',
    index: '02',
    situation: 'Left Laptop Behind',
    title: 'Reach into your local computer from across the city.',
    narrative:
      'A teammate pings you about a broken migration while you’re out without your bag. Open Pocket IDE, tap your paired workstation, and run Antigravity directly on your local files and Docker containers.',
    engine: 'Local Computer',
    prompt:
      'Inspect the failing checkout test on my workstation, patch the race condition, and open a PR.',
    telemetry: '16ms encrypted tunnel • 42/42 tests green • PR #114',
  },
  {
    id: 'on-the-move',
    index: '03',
    situation: 'New Project Anywhere',
    title: 'Go from napkin sketch to live URL before your train arrives.',
    narrative:
      'Inspiration rarely waits until you’re back at a desk. Snap a photo of a wireframe on your phone, launch a cloud server in four seconds, and watch Antigravity turn it into a live deployed build.',
    engine: 'Cloud + Photo',
    prompt:
      'Turn this attached layout photo into a responsive landing page and deploy a preview URL.',
    telemetry: 'photo copied to public/ • HTTP 200 live preview',
  },
];

export const FAQ_ROWS = [
  {
    q: 'Can I really get full-quality builds without owning a laptop?',
    a: 'Yes. In Cloud Server mode, your phone acts as the control surface while compilation, package installs, test runners, and Antigravity agents execute on real Linux cloud servers.',
  },
  {
    q: 'How does connecting to my local computer stay secure?',
    a: 'You run a lightweight pairing daemon once on your computer. Communication uses end-to-end encrypted peer tunneling—no public SSH ports or router forwarding required.',
  },
  {
    q: 'What makes Pocket IDE different from mobile SSH or browser sandboxes?',
    a: 'SSH forces tiny terminal typing on glass keyboards, and browser sandboxes lack real servers. Pocket IDE pairs real compute (local or cloud) with a portrait-native Antigravity interface: natural-language tasks, clean diffs, photo-to-asset uploads, and one-tap live previews.',
  },
  {
    q: 'Can I start a brand-new project when I am away from home?',
    a: 'Yes. Select Cloud Server, name your project, and Pocket IDE provisions a clean environment with Git, Node, Python, and Antigravity ready in seconds.',
  },
];
