import { BRANDS, type BrandId } from '../data/brands';

/**
 * The connected-apps illustration: Pocket IDE (running Antigravity) in the
 * middle, the apps you connect around it, with data flowing both ways.
 * Pure SVG, so it stays sharp at any size. A wide layout for tablets and up,
 * a tall one for phones (where the wide one's labels would be too small).
 */

type Card = { id: BrandId; sub: string; x: number; y: number; side: 'left' | 'right' };
type Dot = { id: BrandId; x: number; y: number; size: number; delay: number };

const WIDE = {
  w: 1000,
  h: 580,
  cx: 500,
  cy: 290,
  cards: [
    { id: 'linear', sub: 'Issues & projects', x: 50, y: 92, side: 'left' },
    { id: 'notion', sub: 'Notes & docs', x: 10, y: 253, side: 'left' },
    { id: 'linkedin', sub: 'Posts & profile', x: 50, y: 414, side: 'left' },
    { id: 'supabase', sub: 'Database & auth', x: 700, y: 92, side: 'right' },
    { id: 'slack', sub: 'Team updates', x: 740, y: 253, side: 'right' },
    { id: 'vercel', sub: 'Deploys & links', x: 700, y: 414, side: 'right' },
  ] as Card[],
  dots: [
    { id: 'googlecalendar', x: 356, y: 62, size: 40, delay: 0 },
    { id: 'figma', x: 438, y: 26, size: 34, delay: 1.2 },
    { id: 'github', x: 562, y: 26, size: 36, delay: 0.6 },
    { id: 'asana', x: 644, y: 62, size: 38, delay: 1.8 },
    { id: 'stripe', x: 356, y: 518, size: 38, delay: 0.9 },
    { id: 'googledrive', x: 438, y: 554, size: 34, delay: 2.1 },
    { id: 'canva', x: 562, y: 554, size: 36, delay: 0.3 },
    { id: 'trello', x: 644, y: 518, size: 38, delay: 1.5 },
    { id: 'hubspot', x: 350, y: 200, size: 30, delay: 2.4 },
    { id: 'airtable', x: 650, y: 200, size: 30, delay: 0.7 },
    { id: 'jira', x: 350, y: 380, size: 30, delay: 1.1 },
    { id: 'googlesheets', x: 650, y: 380, size: 30, delay: 2.7 },
  ] as Dot[],
};

const TALL = {
  w: 400,
  h: 560,
  cx: 200,
  cy: 280,
  tiles: [
    { id: 'linear', x: 62, y: 96 },
    { id: 'notion', x: 200, y: 66 },
    { id: 'supabase', x: 338, y: 96 },
    { id: 'linkedin', x: 62, y: 462 },
    { id: 'slack', x: 200, y: 492 },
    { id: 'vercel', x: 338, y: 462 },
  ] as { id: BrandId; x: number; y: number }[],
  dots: [
    { id: 'googlecalendar', x: 34, y: 228, size: 34, delay: 0 },
    { id: 'figma', x: 34, y: 318, size: 30, delay: 1.2 },
    { id: 'github', x: 366, y: 228, size: 34, delay: 0.6 },
    { id: 'stripe', x: 366, y: 318, size: 30, delay: 1.8 },
    { id: 'asana', x: 118, y: 160, size: 26, delay: 0.9 },
    { id: 'canva', x: 282, y: 160, size: 26, delay: 2.1 },
    { id: 'trello', x: 118, y: 398, size: 26, delay: 0.3 },
    { id: 'googledrive', x: 282, y: 398, size: 26, delay: 1.5 },
  ] as Dot[],
};

const CARD_W = 250;
const CARD_H = 74;

/** A brand mark on a white rounded tile, centred on (x, y). */
function Tile({ id, x, y, size, p }: { id: BrandId; x: number; y: number; size: number; p: string }) {
  const b = BRANDS[id];
  const icon = size * 0.56;
  return (
    <g transform={`translate(${x - size / 2} ${y - size / 2})`}>
      <rect width={size} height={size} rx={size * 0.28} fill="#ffffff" filter={`url(#${p}-shadow)`} />
      <g transform={`translate(${(size - icon) / 2} ${(size - icon) / 2}) scale(${icon / 24})`}>
        <path d={b.path} fill={b.hex} />
      </g>
    </g>
  );
}

/** The phone in the middle, showing the Antigravity chevron. */
function Hub({ cx, cy, p, scale = 1 }: { cx: number; cy: number; p: string; scale?: number }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <circle r="116" fill={`url(#${p}-glow)`} />
      <circle r="98" fill="none" stroke="#a8c7fa" strokeOpacity="0.85" strokeWidth="2.5" className="hub-breathe" />
      <rect x="-44" y="-78" width="88" height="156" rx="18" fill="#0e0f13" stroke="#3a3d45" strokeWidth="2" />
      <rect x="-38" y="-72" width="76" height="144" rx="13" fill="#15161b" />
      <rect x="-12" y="-68" width="24" height="6" rx="3" fill="#0e0f13" />
      <g transform="translate(-26 -30) scale(0.82)">
        <path
          d="M16.5 47.5L28 18.5C28.8 16.5 30.1 15.5 32 15.5C33.9 15.5 35.2 16.5 36 18.5L47.5 47.5C48.1 49 47 50.5 45.4 50.5C44.2 50.5 43.2 49.8 42.6 48.7L32 28.5L21.4 48.7C20.8 49.8 19.8 50.5 18.6 50.5C17 50.5 15.9 49 16.5 47.5Z"
          fill={`url(#${p}-chevron)`}
        />
      </g>
      <text y="52" textAnchor="middle" fill="#9ba0a9" fontSize="9.5" fontWeight="600" letterSpacing="0.6">ANTIGRAVITY</text>
    </g>
  );
}

function Defs({ p }: { p: string }) {
  return (
    <defs>
      <radialGradient id={`${p}-glow`}>
        <stop offset="0%" stopColor="#3b93ff" stopOpacity="0.38" />
        <stop offset="60%" stopColor="#1f3155" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#121317" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${p}-chevron`} x1="14" y1="14" x2="50" y2="50" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0B6EFD" />
        <stop offset="55%" stopColor="#3B93FF" />
        <stop offset="100%" stopColor="#A8C7FA" />
      </linearGradient>
      <linearGradient id={`${p}-card`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#24262c" />
        <stop offset="100%" stopColor="#1b1c21" />
      </linearGradient>
      <filter id={`${p}-shadow`} x="-40%" y="-40%" width="180%" height="180%">
        <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#000" floodOpacity="0.45" />
      </filter>
    </defs>
  );
}

function Rings({ cx, cy, radii }: { cx: number; cy: number; radii: number[] }) {
  return (
    <g fill="none" stroke="#a8c7fa">
      {radii.map((r, i) => (
        <circle key={r} cx={cx} cy={cy} r={r} strokeOpacity={0.16 - i * 0.03} strokeWidth="1" />
      ))}
    </g>
  );
}

/** A curved link from the hub to (x, y), with a light that travels along it. */
function Link({ d, i }: { d: string; i: number }) {
  return (
    <g>
      <path d={d} fill="none" stroke="#a8c7fa" strokeOpacity="0.35" strokeWidth="1.6" />
      <path d={d} fill="none" stroke="#cfe0ff" strokeWidth="2.4" strokeLinecap="round" pathLength={100}
        strokeDasharray="6 94" className="hub-flow" style={{ animationDelay: `${i * -0.55}s` }} />
    </g>
  );
}

function FloatingDots({ dots, p }: { dots: Dot[]; p: string }) {
  return (
    <g>
      {dots.map((d) => (
        <g key={d.id} className="hub-float" style={{ animationDelay: `${-d.delay}s` }} opacity="0.92">
          <Tile id={d.id} x={d.x} y={d.y} size={d.size} p={p} />
        </g>
      ))}
    </g>
  );
}

export function ConnectedAppsHub() {
  const W = WIDE;
  const T = TALL;
  return (
    <figure className="relative m-0">
      <svg viewBox={`0 0 ${W.w} ${W.h}`} className="hidden h-auto w-full sm:block" role="img"
        aria-label="Pocket IDE running Antigravity, connected to Linear, Notion, LinkedIn, Supabase, Slack, Vercel and more apps">
        <Defs p="hw" />
        <Rings cx={W.cx} cy={W.cy} radii={[150, 215, 285, 365, 450]} />
        {W.cards.map((c, i) => {
          const ex = c.side === 'left' ? c.x + CARD_W : c.x;
          const ey = c.y + CARD_H / 2;
          const sx = W.cx + (c.side === 'left' ? -98 : 98);
          const midX = (sx + ex) / 2;
          return <Link key={c.id} i={i} d={`M ${sx} ${W.cy} C ${midX} ${W.cy}, ${midX} ${ey}, ${ex} ${ey}`} />;
        })}
        <FloatingDots dots={W.dots} p="hw" />
        <Hub cx={W.cx} cy={W.cy} p="hw" />
        {W.cards.map((c) => (
          <g key={c.id} transform={`translate(${c.x} ${c.y})`}>
            <rect width={CARD_W} height={CARD_H} rx="16" fill="url(#hw-card)" stroke="#3a3d45" strokeWidth="1.2" />
            <Tile id={c.id} x={41} y={CARD_H / 2} size={46} p="hw" />
            <text x="78" y="33" fill="#e6e7eb" fontSize="19" fontWeight="700" fontFamily="var(--font-display)">{BRANDS[c.id].name}</text>
            <text x="78" y="55" fill="#9ba0a9" fontSize="13.5">{c.sub}</text>
            <circle cx={CARD_W - 18} cy="18" r="4.5" fill="#6dd58c" />
            <circle cx={c.side === 'left' ? CARD_W : 0} cy={CARD_H / 2} r="4" fill="#a8c7fa" />
          </g>
        ))}
      </svg>

      <svg viewBox={`0 0 ${T.w} ${T.h}`} className="h-auto w-full sm:hidden" role="img"
        aria-label="Pocket IDE running Antigravity, connected to Linear, Notion, Supabase, LinkedIn, Slack, Vercel and more apps">
        <Defs p="ht" />
        <Rings cx={T.cx} cy={T.cy} radii={[120, 175, 240]} />
        {T.tiles.map((t, i) => {
          const dy = t.y < T.cy ? -1 : 1;
          const sy = T.cy + dy * 92;
          const ey = t.y - dy * 30;
          return <Link key={t.id} i={i} d={`M ${T.cx} ${sy} C ${T.cx} ${(sy + ey) / 2}, ${t.x} ${(sy + ey) / 2}, ${t.x} ${ey}`} />;
        })}
        <FloatingDots dots={T.dots} p="ht" />
        <Hub cx={T.cx} cy={T.cy} p="ht" scale={0.86} />
        {T.tiles.map((t) => (
          <g key={t.id}>
            <Tile id={t.id} x={t.x} y={t.y} size={56} p="ht" />
            <text x={t.x} y={t.y < T.cy ? t.y - 36 : t.y + 46} textAnchor="middle" fill="#e6e7eb" fontSize="13" fontWeight="600">
              {BRANDS[t.id].name}
            </text>
          </g>
        ))}
      </svg>
    </figure>
  );
}
