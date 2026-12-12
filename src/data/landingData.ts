export type EngineMode = 'antigravity' | 'local' | 'cloud';

export interface PhoneSimulation {
  id: EngineMode;
  tabLabel: string;
  badgeText: string;
  accentClass: string;
  targetName: string;
  targetSubtitle: string;
  prompt: string;
  attachment?: string;
  steps: {
    label: string;
    detail: string;
    status: 'done' | 'active';
  }[];
  terminalLines: string[];
  resultTitle: string;
  resultUrl: string;
}

export const PHONE_SIMULATIONS: Record<EngineMode, PhoneSimulation> = {
  antigravity: {
    id: 'antigravity',
    tabLabel: 'Antigravity',
    badgeText: 'Agent Active',
    accentClass: 'emerald',
    targetName: 'Antigravity Studio',
    targetSubtitle: 'Phone-native AI coding workflow',
    prompt:
      'Build a responsive SaaS waitlist page using the hero sketch I just attached, run the build, and push to main.',
    attachment: 'hero-sketch.jpg (from Camera Roll)',
    steps: [
      { label: 'Copied photo to public/hero-sketch.jpg', detail: 'Asset ready', status: 'done' },
      { label: 'Scaffolded components & Tailwind theme', detail: '6 files edited', status: 'done' },
      { label: 'Verified npm run build & mobile layout', detail: '0 errors', status: 'active' },
    ],
    terminalLines: [
      '$ antigravity run --mobile-sync',
      '✓ Parsed attachment: hero-sketch.jpg',
      '✓ Updated src/App.tsx + 4 components',
      '✓ vite build completed in 1.84s',
      '→ Pushed commit 9f2a41c to origin/main',
    ],
    resultTitle: 'Live Preview Ready',
    resultUrl: 'https://waitlist-preview.vercel.app',
  },
  local: {
    id: 'local',
    tabLabel: 'Local PC',
    badgeText: 'Tunnel Encrypted',
    accentClass: 'cyan',
    targetName: 'Taiwo-Workstation',
    targetSubtitle: 'Local computer • ~/projects/api-core',
    prompt:
      'Connect to my home computer, fix the failing Stripe webhook signature test, and open a PR.',
    steps: [
      { label: 'Paired with local daemon over WireGuard relay', detail: '18ms RTT', status: 'done' },
      { label: 'Patched webhook raw-body middleware', detail: 'server/stripe.ts', status: 'done' },
      { label: 'Ran local Vitest suite & Docker Postgres', detail: '42/42 passing', status: 'active' },
    ],
    terminalLines: [
      '$ pocket bridge --host taiwo-workstation',
      '✓ Mounted ~/projects/api-core (local SSD)',
      '$ npm test -- stripe.webhook.test.ts',
      '✓ 42 tests passed (using local .env)',
      '→ Branch fix/stripe-raw-body pushed',
    ],
    resultTitle: 'Local Dev Server Tunneled',
    resultUrl: 'https://local-3000.pocket-ide.dev',
  },
  cloud: {
    id: 'cloud',
    tabLabel: 'Cloud Server',
    badgeText: 'Instant Sandbox',
    accentClass: 'violet',
    targetName: 'cloud-pod-us-east',
    targetSubtitle: '4 vCPU • 8 GB RAM • Ubuntu 24.04',
    prompt:
      'No laptop with me—spin up a fresh cloud server, create a new Next.js + Postgres repo, and deploy.',
    steps: [
      { label: 'Provisioned isolated cloud build container', detail: 'Ready in 3.8s', status: 'done' },
      { label: 'Initialized GitHub repo & starter schema', detail: 'github.com/you/nova', status: 'done' },
      { label: 'Deployed preview build to edge network', detail: 'Live URL', status: 'active' },
    ],
    terminalLines: [
      '$ pocket cloud init nova-app --template nextjs',
      '✓ Cloud server allocated (Node 22 + Docker)',
      '✓ Created GitHub repo & initial commit',
      '$ npx vercel deploy --yes',
      '→ Live: https://nova-app.vercel.app',
    ],
    resultTitle: 'Cloud Build Shipped',
    resultUrl: 'https://nova-app.vercel.app',
  },
};

export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  tag: string;
  accent: 'emerald' | 'cyan' | 'violet';
}

export const ANTIGRAVITY_CAPABILITIES: CapabilityItem[] = [
  {
    id: 'agent-orchestration',
    title: 'Full Antigravity Agent Runs from Your Phone',
    description:
      'Write plain-English specs on the go. Antigravity plans multi-step edits, spins up subagents, refactors codebases, and reports clear step-by-step progress tuned for mobile screens.',
    tag: 'Antigravity Native',
    accent: 'emerald',
  },
  {
    id: 'camera-assets',
    title: 'Snap Sketches & Attach Photos Straight to Repo',
    description:
      'Take a photo of a whiteboard wireframe or attach screenshots from your phone gallery. Pocket IDE automatically stores them cleanly inside your project assets so your build uses them immediately.',
    tag: 'Mobile Assets',
    accent: 'cyan',
  },
  {
    id: 'real-builds',
    title: 'Real Compilers, Tests & Terminals — Zero Compromises',
    description:
      'Not a toy web playground. Run real npm, Python, Go, Docker, database migrations, and test suites without battling tiny cramped terminal keyboards.',
    tag: 'Production Builds',
    accent: 'violet',
  },
  {
    id: 'github-vercel',
    title: 'One-Tap GitHub Push & Live Cloud Deploys',
    description:
      'Review diffs cleanly on portrait screens, commit straight to GitHub, and deploy to Vercel or preview URLs so you can test your live app on your phone seconds later.',
    tag: 'Instant Ship',
    accent: 'emerald',
  },
  {
    id: 'file-explorer',
    title: 'Pocket-Sized File Access & Artifact Previews',
    description:
      'Browse generated files, inspect images, read build logs, and open markdown summaries or exported reports right inside your project directory.',
    tag: 'Workspace Sync',
    accent: 'cyan',
  },
  {
    id: 'session-continuity',
    title: 'Background Execution While Your Screen Sleeps',
    description:
      'Kick off a deep refactor or long build, lock your phone, and get notified when Antigravity finishes testing and verifying everything.',
    tag: 'Always On',
    accent: 'violet',
  },
];

export interface ScenarioItem {
  id: string;
  persona: string;
  headline: string;
  summary: string;
  mode: string;
  modeColor: 'emerald' | 'cyan' | 'violet';
  highlights: string[];
  samplePrompt: string;
  outcome: string;
}

export const WORKFLOW_SCENARIOS: ScenarioItem[] = [
  {
    id: 'no-laptop',
    persona: 'No Laptop Needed',
    headline: 'Build and launch full products owning only a phone.',
    summary:
      'Whether your laptop is out for repair or you prefer building light, Pocket IDE pairs your phone with high-speed cloud servers and Antigravity so you never miss out on real software engineering.',
    mode: 'Cloud Server + Antigravity',
    modeColor: 'violet',
    highlights: [
      'Zero hardware barrier — works from iOS or Android',
      'Pre-installed Node, Python, Git, and container runtimes',
      'Direct GitHub repo creation and live deployment links',
    ],
    samplePrompt:
      'Start a brand-new booking app with Tailwind and SQLite, seed sample data, and deploy a preview URL I can open on Safari.',
    outcome: 'Shipped 14 files, verified build, and opened live preview in 4 minutes from a phone.',
  },
  {
    id: 'local-bridge',
    persona: 'Away From Desk',
    headline: 'Tap into your local computer from anywhere in the world.',
    summary:
      'Left your MacBook or Linux desktop at home? Connect securely to your local workspaces, local environment variables, and heavy GPU or Docker setups without re-cloning anything.',
    mode: 'Local Computer Tunnel',
    modeColor: 'cyan',
    highlights: [
      'Uses your local machine’s SSD, SSH keys, and secrets',
      'Run Antigravity directly inside your local repo folders',
      'Stream localhost previews securely to your phone browser',
    ],
    samplePrompt:
      'Check out my local main branch, debug why the auth tests are failing after the latest pull, and push the fix.',
    outcome: 'Connected to home workstation, fixed auth middleware, 38/38 tests passed.',
  },
  {
    id: 'new-project-away',
    persona: 'Spontaneous Idea',
    headline: 'Start a fresh project the moment inspiration hits.',
    summary:
      'On a train, at a coffee shop, or lying on the couch without a laptop bag? Spin up a fresh cloud sandbox in seconds, snap a photo of your napkin sketch, and watch it go live.',
    mode: 'Cloud Server + Photo Input',
    modeColor: 'emerald',
    highlights: [
      'Cloud pod spins up in under 5 seconds',
      'Upload camera photos straight into public/ or assets/',
      'Keep everything synced to GitHub for later desktop work',
    ],
    samplePrompt:
      'Turn this attached sketch into an interactive landing page, commit to a new GitHub repo, and deploy it.',
    outcome: 'New GitHub repository initialized and live production site deployed before your stop.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Do I really not need a laptop to get real builds done?',
    answer:
      'Yes. Pocket IDE was built specifically so phone-only builders—or developers away from their laptop—can run real compilers, test suites, Git workflows, and Antigravity agent sessions. Choose Cloud Server mode if you have no computer at all, and everything runs on dedicated cloud compute.',
  },
  {
    question: 'How does connecting to my local computer work?',
    answer:
      'Install the lightweight Pocket IDE bridge daemon on your Mac, Windows, or Linux computer. Whenever you are away, your phone connects over an encrypted tunnel to your machine so Antigravity can edit your local repos, run local tools, and preview localhost apps safely.',
  },
  {
    question: 'What makes Pocket IDE better than using an SSH app on my phone?',
    answer:
      'Raw SSH apps force you to type Vim commands on a tiny touch keyboard. Pocket IDE gives you a mobile-first Antigravity workflow: natural-language coding, clean step checklists, tap-to-preview deployments, photo/file attachments straight into your project, and readable diffs built for portrait screens.',
  },
  {
    question: 'Can I start a brand-new project from scratch when I am away?',
    answer:
      'Absolutely. Switch to Cloud Server mode, name your project or connect your GitHub account, and Pocket IDE provisions a fresh server workspace in seconds—ready to scaffold, build, and deploy.',
  },
  {
    question: 'How does Antigravity integrate with Pocket IDE?',
    answer:
      'Antigravity runs as the core engineering brain inside your Pocket IDE workspace—whether that workspace lives on your local computer or on a cloud server. You get full agentic coding, file editing, build verification, and deployment control right from your phone.',
  },
];
