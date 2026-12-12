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
  previewStatus: string;
  previewMetrics: { label: string; value: string }[];
}

export const DEMO_TASKS: DemoTask[] = [
  {
    id: 'new-cloud-app',
    label: 'New cloud project',
    target: 'cloud',
    hostLabel: 'cloud-pod-iad1',
    hostSpec: '4 vCPU, 8 GB RAM',
    prompt:
      'Build a booking storefront from the sketch I attached, connect SQLite and Stripe, and deploy a preview URL.',
    attachment: 'sketch-booking-ui.jpg',
    steps: [
      { title: 'Started cloud server', meta: '3.4s on Ubuntu 24.04' },
      { title: 'Saved photo to public/sketch.jpg', meta: 'Referenced in hero' },
      { title: 'Built 9 components and API routes', meta: 'vite build passed' },
      { title: 'Published live preview', meta: 'HTTP 200 OK' },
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
    previewStatus: 'Cloud build ready in 3.4s',
    previewMetrics: [
      { label: 'Bundle', value: '68 kB' },
      { label: 'Tests', value: '18 / 18' },
      { label: 'State', value: 'Live' },
    ],
  },
  {
    id: 'local-hotfix',
    label: 'Fix local repo',
    target: 'local',
    hostLabel: 'macbook-studio.local',
    hostSpec: 'Encrypted tunnel, 16ms',
    prompt:
      'Connect to my home computer, fix the failing auth refresh test in ~/dev/core-api, and open a pull request.',
    steps: [
      { title: 'Connected to home workstation', meta: '16ms tunnel to ~/dev/core-api' },
      { title: 'Found JWT expiry race condition', meta: 'auth.spec.ts line 84' },
      { title: 'Added token rotation lock', meta: '42 of 42 tests passing' },
      { title: 'Opened pull request #114', meta: 'Branch fix/jwt-lock' },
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
    previewStatus: 'Local test suite passed',
    previewMetrics: [
      { label: 'Host', value: 'Home Mac' },
      { label: 'Suite', value: '42 Pass' },
      { label: 'Tunnel', value: 'Encrypted' },
    ],
  },
  {
    id: 'pocket-antigravity',
    label: 'Antigravity refactor',
    target: 'cloud',
    hostLabel: 'antigravity-runner',
    hostSpec: 'Node 22, multi-agent',
    prompt:
      'Audit our mobile checkout flow, extract reusable form fields, and verify mobile performance.',
    steps: [
      { title: 'Mapped 14 checkout components', meta: 'Workspace scan' },
      { title: 'Unified field labels and validation', meta: 'Removed 310 lines' },
      { title: 'Verified TypeScript and production bundle', meta: '0 errors' },
      { title: 'Published review build', meta: '99 mobile score' },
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
    previewStatus: 'Antigravity refactor verified',
    previewMetrics: [
      { label: 'Lines', value: '-310' },
      { label: 'Types', value: 'Strict' },
      { label: 'Score', value: '99 / 100' },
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
    cloud: 'Only your phone; no computer needed',
    local: 'Your Mac, Windows, or Linux computer at home or work',
  },
  {
    capability: 'Startup time',
    cloud: 'Fresh isolated server ready in about 4 seconds',
    local: 'Instant connection to your running workstation',
  },
  {
    capability: 'Starting new projects away',
    cloud: 'Create new GitHub repositories and stacks from scratch anytime',
    local: 'Start new local folders or continue existing repositories',
  },
  {
    capability: 'Files and secrets',
    cloud: 'Clean sandbox with scoped project environment variables',
    local: 'Direct access to your local disk, Docker containers, and .env files',
  },
  {
    capability: 'Antigravity support',
    cloud: 'Full multi-file edits, builds, test suites, and Vercel deploys',
    local: 'Full multi-file edits, local tests, and localhost port forwarding',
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
    title: 'Ship real web and API projects with only a phone.',
    narrative:
      'You do not need expensive hardware to write, compile, and deploy software. Pair your phone with a Pocket IDE cloud server so Antigravity can build repositories, run full test suites, and publish live URLs.',
    engine: 'Cloud server',
    prompt:
      'Create a waitlist API with Postgres and a Vite frontend, run type checks, and push to a new GitHub repository.',
    outcome: '14 files created, strict type checks passed, deployed in 3 minutes 40 seconds.',
  },
  {
    id: 'desk-away',
    situation: 'Away from your desk',
    title: 'Reach into your local computer from anywhere.',
    narrative:
      'A teammate reports a broken test while you are out without your laptop. Open Pocket IDE, select your paired workstation, and let Antigravity inspect local files, run Docker tests, and open a pull request.',
    engine: 'Local computer',
    prompt:
      'Inspect the failing checkout test on my workstation, fix the race condition, and open a pull request.',
    outcome: '16ms encrypted tunnel, 42 of 42 tests passing, pull request #114 opened.',
  },
  {
    id: 'on-the-move',
    situation: 'Starting fresh on the road',
    title: 'Turn a phone sketch into a deployed site in minutes.',
    narrative:
      'When an idea hits away from home, snap a photo of a wireframe, boot a cloud server in seconds, and let Antigravity turn your attachment into a live, shareable project.',
    engine: 'Cloud server with photo input',
    prompt:
      'Turn this attached layout photo into a responsive landing page and deploy a preview URL.',
    outcome: 'Photo copied to public/, production bundle built, live HTTP 200 preview.',
  },
];

export const FAQ_ROWS = [
  {
    q: 'Can I get real, production-grade builds without owning a laptop?',
    a: 'Yes. In Cloud Server mode, your phone acts as the control surface while package installation, compilation, test runners, and Antigravity agents execute on dedicated Linux servers.',
  },
  {
    q: 'How does connecting to my local computer stay private?',
    a: 'You run a lightweight pairing daemon once on your computer. Traffic flows over an end-to-end encrypted peer tunnel, with no open SSH ports or router configuration.',
  },
  {
    q: 'How is Pocket IDE different from a mobile SSH client?',
    a: 'Mobile SSH forces tiny terminal typing on glass keyboards. Pocket IDE gives you a portrait-friendly Antigravity workflow: plain-language prompts, readable diffs, photo attachments into your repository, and one-tap preview URLs.',
  },
  {
    q: 'Can I start a brand-new project while away from home?',
    a: 'Yes. Pick Cloud Server, name your project, and Pocket IDE provisions a clean workspace with Git, Node, Python, and Antigravity in a few seconds.',
  },
];
