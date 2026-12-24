'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type {
  MouseEvent,
  ReactNode,
  SVGProps,
} from 'react';
import {
  LazyMotion,
  animate,
  domAnimation,
  m,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import type { MotionValue } from 'motion/react';
import {
  ArrowRight,
  Cable,
  ChartNoAxesColumnIncreasing,
  FilePen,
  Layers,
  MessageSquare,
  MousePointer2,
  PhoneCall,
  Play,
  Workflow,
} from 'lucide-react';
import gsap from 'gsap';
import { cn } from '@/lib/utils';
import {
  GoogleCalendarMark,
  GoogleSheetsMark,
  HubSpotMark,
  N8nMark,
  SlackMark,
  WebhookMark,
  WhatsAppMark,
  ZohoMark,
} from '@/components/PlatformLogos';

const BLOCK_CSS = `
.an-hero-root {
  --an-page: var(--color-canvas);
  --an-ink: var(--color-ink);
  --an-grey: var(--color-ink-secondary);
  --an-line: var(--color-border-strong);
  --an-surface: var(--color-stone);
}

.an-floor,
.an-floor-lit {
  --an-floor-area: radial-gradient(ellipse 75% 80% at 72% 68%, #000 20%, transparent 100%);
  --an-floor-edges:
    linear-gradient(to left, transparent 0%, #000 22%), linear-gradient(to top, transparent 0%, #000 28%);
  -webkit-mask-image: var(--an-floor-area), var(--an-floor-edges);
  mask-image: var(--an-floor-area), var(--an-floor-edges);
  -webkit-mask-composite: source-in;
  mask-composite: intersect;
}

.an-floor {
  opacity: 0.38;
}

.an-floor-spot {
  position: absolute;
  top: 0;
  left: 0;
  opacity: 0;
  transition: opacity 400ms ease;
  will-change: transform, opacity;
  -webkit-mask-image: radial-gradient(closest-side, #000 0%, transparent 100%);
  mask-image: radial-gradient(closest-side, #000 0%, transparent 100%);
}

.an-floor-lit {
  position: absolute;
  top: 0;
  left: 0;
  will-change: transform;
}

[data-spot='on'] > .an-floor-spot {
  opacity: 0.72;
}

.an-fade-edge {
  -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 14%);
  mask-image: linear-gradient(to right, transparent 0%, #000 14%);
}

@media (max-width: 1023px) {
  .an-fade-edge {
    -webkit-mask-image: none;
    mask-image: none;
  }
}

.an-flip {
  perspective: 600px;
}

.an-flip-box {
  --d: 0.75em;
  display: inline-grid;
  transform-style: preserve-3d;
  transform: translateZ(calc(var(--d) * -1)) rotateX(0deg);
  transition: transform 520ms cubic-bezier(0.22, 1, 0.36, 1);
}

.an-flip-face {
  grid-area: 1 / 1;
  display: inline-flex;
  height: 1.5em;
  align-items: center;
  justify-content: center;
  line-height: 1.5em;
  backface-visibility: hidden;
  transform: translateZ(var(--d));
}

.an-flip-back {
  transform: rotateX(-90deg) translateZ(var(--d));
}

.an-flip:hover .an-flip-box,
.an-flip:focus-visible .an-flip-box {
  transform: translateZ(calc(var(--d) * -1)) rotateX(90deg);
}

@keyframes an-float {
  from { transform: translateY(0); }
  to { transform: translateY(-9px); }
}

.an-float {
  animation: an-float 6.5s ease-in-out infinite alternate;
}

@keyframes an-seam {
  from { opacity: 0.5; }
  to { opacity: 1; }
}

.an-seam-pulse {
  animation: an-seam 4.4s ease-in-out infinite alternate;
}

.an-stage-card {
  border: 1px solid rgba(16, 16, 16, 0.09);
  border-radius: 1.15em;
  background: #ffffff;
  box-shadow:
    0 1px 2px rgba(16, 16, 16, 0.05),
    0 14px 34px -18px rgba(16, 16, 16, 0.25);
  transition: border-color 280ms ease, box-shadow 280ms ease;
}

.an-stage-card-lit {
  border-color: #101010;
  box-shadow:
    0 1px 2px rgba(16, 16, 16, 0.08),
    0 18px 40px -18px rgba(16, 16, 16, 0.36);
}

@container (max-width: 640px) {
  .an-stage-apps {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .an-float,
  .an-seam-pulse {
    animation: none;
  }
  .an-flip-box {
    transition: none;
  }
}
`;

/* ------------------------ Shared Isometric Geometry ------------------------ */
const ISO_X = 0.866;
const ISO_Y = 0.5;
const CX = 500;
const CY = 500;
const RING_FLATTEN = 0.57;
const RING_RX = [400, 520] as const;

type SlabType = { half: number; radius: number; top: number; depth: number };
const BASE: SlabType = { half: 168, radius: 40, top: 475, depth: 34 };
const SEAM_GAP = 9;
const MID: SlabType = { half: 151, radius: 36, top: BASE.top - SEAM_GAP - 28, depth: 28 };
const CAP: SlabType = { half: 101, radius: 28, top: MID.top - 14, depth: 14 };

type Point = [number, number];
const round = (n: number) => Math.round(n * 100) / 100;
const project = (x: number, y: number, cx = CX, cy = CY): Point => [
  cx + (x - y) * ISO_X,
  cy + (x + y) * ISO_Y,
];

const footprint = (half: number, radius: number, steps = 14): Point[] => {
  const r = Math.min(radius, half);
  const c = half - r;
  const corners: [number, number, number][] = [
    [c, c, 0],
    [-c, c, 90],
    [-c, -c, 180],
    [c, -c, 270],
  ];
  const pts: Point[] = [];
  for (const [ox, oy, start] of corners) {
    for (let i = 0; i <= steps; i++) {
      const a = ((start + (90 * i) / steps) * Math.PI) / 180;
      pts.push([ox + r * Math.cos(a), oy + r * Math.sin(a)]);
    }
  }
  return pts;
};

const toPath = (pts: Point[]) =>
  `M${pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L')}Z`;

const topPath = (slab: SlabType, inset = 0, cx = CX, dy = 0) =>
  toPath(
    footprint(slab.half - inset, Math.max(slab.radius - inset, 1)).map(([x, y]) =>
      project(x, y, cx, slab.top + dy)
    )
  );

const hull = (points: Point[]): Point[] => {
  const pts = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: Point, a: Point, b: Point) =>
    (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const build = (list: Point[]) => {
    const out: Point[] = [];
    for (const p of list) {
      while (out.length >= 2 && cross(out[out.length - 2], out[out.length - 1], p) <= 0)
        out.pop();
      out.push(p);
    }
    out.pop();
    return out;
  };
  return [...build(pts), ...build([...pts].reverse())];
};

const bodyPath = (slab: SlabType, inset = 0) => {
  const outline = footprint(slab.half - inset, Math.max(slab.radius - inset, 1));
  return toPath(
    hull([
      ...outline.map(([x, y]) => project(x, y, CX, slab.top)),
      ...outline.map(([x, y]) => project(x, y, CX, slab.top + slab.depth)),
    ])
  );
};

const facePoint = (slab: SlabType, side: 'left' | 'right', u: number, v: number): Point => {
  const { half, top, depth } = slab;
  if (side === 'left') {
    const [x, y] = project(-half + 2 * half * u, half, CX, top);
    return [x, y + depth * v];
  }
  const [x, y] = project(half, half - 2 * half * u, CX, top);
  return [x, y + depth * v];
};

const FACE_MATRIX = {
  left: `${ISO_X} ${ISO_Y} 0 1`,
  right: `${ISO_X} ${-ISO_Y} 0 1`,
  top: `${ISO_X} ${ISO_Y} ${-ISO_X} ${ISO_Y}`,
};

const ringPoint = (rx: number, angleDeg: number): Point => {
  const a = (angleDeg * Math.PI) / 180;
  return [round(CX + rx * Math.cos(a)), round(CY + rx * RING_FLATTEN * Math.sin(a))];
};

const ringPath = (rx: number) => {
  const ry = rx * RING_FLATTEN;
  return `M${CX + rx} ${CY}A${rx} ${ry} 0 1 1 ${CX - rx} ${CY}A${rx} ${ry} 0 1 1 ${CX + rx} ${CY}Z`;
};

/* --------------------- Automation Normie Logo Emblem --------------------- */
function NormieSlashMark({ fill = '#101010' }: { fill?: string }) {
  return (
    <g fill="none" stroke={fill} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M-24 22L24 -22" />
      <path d="M-20 -12L-8 -12L-8 0" />
      <path d="M20 12L8 12L8 0" />
    </g>
  );
}

/* --------------------- Monochrome Ceramic Core Parts --------------------- */
const CoreDefs = ({ prefix = 'an' }: { prefix?: string }) => (
  <defs>
    <linearGradient id={`${prefix}-side`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#F4F3F0" />
      <stop offset="0.46" stopColor="#E9E8E4" />
      <stop offset="0.5" stopColor="#D7D6D1" />
      <stop offset="1" stopColor="#E2E1DC" />
    </linearGradient>
    <linearGradient id={`${prefix}-side-shade`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.45" stopColor="#101010" stopOpacity="0" />
      <stop offset="1" stopColor="#101010" stopOpacity="0.16" />
    </linearGradient>
    <linearGradient id={`${prefix}-bevel`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#FFFFFF" />
      <stop offset="1" stopColor="#E5E4E0" />
    </linearGradient>
    <linearGradient id={`${prefix}-top`} x1="0.1" y1="0" x2="0.9" y2="1">
      <stop offset="0" stopColor="#FFFFFF" />
      <stop offset="1" stopColor="#F0EFEC" />
    </linearGradient>
    <linearGradient id={`${prefix}-inlay`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#ECEBE7" />
      <stop offset="1" stopColor="#FFFFFF" />
    </linearGradient>
    <linearGradient id={`${prefix}-seam`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#4A4A48" />
      <stop offset="0.5" stopColor="#101010" />
      <stop offset="1" stopColor="#3B3B38" />
    </linearGradient>
    <linearGradient id={`${prefix}-slot`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#4C4C4A" />
      <stop offset="1" stopColor="#848480" />
    </linearGradient>
    <radialGradient id={`${prefix}-hole`} cx="0.5" cy="0.4" r="0.7">
      <stop offset="0" stopColor="#D3D2CD" />
      <stop offset="1" stopColor="#F2F1EE" />
    </radialGradient>
    <filter id={`${prefix}-blur-sm`} x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="3.5" />
    </filter>
    <filter id={`${prefix}-blur-lg`} x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="14" />
    </filter>
    <filter id={`${prefix}-blur-md`} x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="6" />
    </filter>
  </defs>
);

const FaceMark = ({
  slab,
  side,
  u,
  v,
  w,
  h,
  fill,
}: {
  slab: SlabType;
  side: 'left' | 'right';
  u: number;
  v: number;
  w: number;
  h: number;
  fill: string;
}) => {
  const [x, y] = facePoint(slab, side, u, v);
  return (
    <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) matrix(${FACE_MATRIX[side]} 0 0)`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={fill} />
    </g>
  );
};

const PanelLine = ({ slab, side, v }: { slab: SlabType; side: 'left' | 'right'; v: number }) => {
  const [x1, y1] = facePoint(slab, side, 0.14, v);
  const [x2, y2] = facePoint(slab, side, 0.86, v);
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#9E9E99" strokeWidth="0.9" opacity="0.55" />;
};

const Fastener = ({ slab, x, y }: { slab: SlabType; x: number; y: number }) => {
  const [px, py] = project(x, y, CX, slab.top);
  return (
    <g transform={`translate(${px.toFixed(2)} ${py.toFixed(2)}) matrix(${FACE_MATRIX.top} 0 0)`}>
      <circle r="6.5" fill="url(#an-hole)" stroke="#C5C4BF" strokeWidth="1" />
    </g>
  );
};

const SlabBody = ({ slab }: { slab: SlabType }) => (
  <g>
    <path d={bodyPath(slab)} fill="url(#an-side)" />
    <path d={bodyPath(slab)} fill="url(#an-side-shade)" />
    <path d={bodyPath(slab)} fill="none" stroke="#C8C7C2" strokeWidth="1" opacity="0.9" />
  </g>
);

const SlabTop = ({ slab, groove }: { slab: SlabType; groove?: number }) => (
  <g>
    <path d={topPath(slab)} fill="url(#an-bevel)" stroke="#D4D3CE" strokeWidth="1" />
    <path d={topPath(slab, 4.5)} fill="url(#an-top)" stroke="#fff" strokeWidth="1" />
    {groove !== undefined && (
      <path d={topPath(slab, groove)} fill="none" stroke="#D5D4CF" strokeWidth="1.2" />
    )}
  </g>
);

const CoreLogo = ({ x, y }: { x: number; y: number }) => {
  const plane = (lift: number) =>
    `translate(${x} ${y - lift}) matrix(${FACE_MATRIX.top} 0 0) scale(1.22)`;
  return (
    <g>
      <g transform={`${plane(0)} translate(2 2)`} opacity="0.18" filter="url(#an-blur-sm)">
        <NormieSlashMark fill="#101010" />
      </g>
      <g transform={plane(4)}>
        <NormieSlashMark fill="#101010" />
      </g>
    </g>
  );
};

/* ------------------------- Stages Data (Monochrome) ------------------------ */
const STAGES = [
  {
    title: 'WhatsApp & Channels',
    items: ['Inbound Chat', 'Calls', 'Web Forms'],
    apps: [WhatsAppMark, WebhookMark],
    icon: Cable,
    side: 'right' as const,
  },
  {
    title: 'Business Context',
    items: ['Approved FAQs', 'Services', 'Rules'],
    apps: [HubSpotMark, ZohoMark],
    icon: FilePen,
    side: 'left' as const,
  },
  {
    title: 'AI Intelligence',
    items: ['Qualify', 'Reply', 'Route & Escalate'],
    apps: [N8nMark, WhatsAppMark, HubSpotMark],
    side: 'right' as const,
    main: true,
  },
  {
    title: 'Workflow Automation',
    items: ['Triggers', 'CRM Sync', 'Follow-ups'],
    apps: [N8nMark, SlackMark],
    icon: Workflow,
    side: 'left' as const,
  },
  {
    title: 'Business Outcomes',
    items: ['Bookings', 'Handovers', 'Records'],
    apps: [GoogleCalendarMark, GoogleSheetsMark],
    icon: ChartNoAxesColumnIncreasing,
    side: 'right' as const,
  },
];

const EXPLODE = {
  spring: { stiffness: 105, damping: 25, mass: 1 },
  gap: 94,
  aiLift: 12,
  topPlateY: 230,
  stagger: 0.05,
  scales: [0.63, 0.62, 0.7, 1.07, 1.06],
};

const STAGE_CARDS = {
  left: { edge: -2, width: 31 },
  right: { edge: 0, width: 29 },
  restInset: 10,
  outward: 2,
};

const PLATE_SLABS: SlabType[] = [
  { ...BASE, top: BASE.top + 17, depth: 17 },
  { ...BASE, top: BASE.top, depth: 17 },
  MID,
  { ...CAP, top: CAP.top + 7, depth: 7 },
  { ...CAP, top: CAP.top, depth: 7 },
];
const AI_PLATE = 2;
const TARGET_TOPS = PLATE_SLABS.map(
  (_, i) =>
    EXPLODE.topPlateY +
    (PLATE_SLABS.length - 1 - i) * EXPLODE.gap -
    (i === AI_PLATE ? EXPLODE.aiLift : 0)
);
const TRAVEL = PLATE_SLABS.map((slab, i) => TARGET_TOPS[i] - slab.top);
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const plateProgress = (i: number, p: number) => {
  const delay = Math.abs(i - AI_PLATE) * EXPLODE.stagger;
  return clamp((p - delay) / (1 - delay));
};
const plateY = (i: number, p: number) => TRAVEL[i] * plateProgress(i, p);
const plateScale = (i: number, p: number) => 1 + (EXPLODE.scales[i] - 1) * plateProgress(i, p);
const tipX = (i: number, side: 'left' | 'right') => {
  const { half, radius } = PLATE_SLABS[i];
  const off = 0.866 * (2 * half - 0.586 * radius) * EXPLODE.scales[i];
  return CX + (side === 'right' ? 1 : -1) * off;
};
const cornerY = (i: number) => TARGET_TOPS[i] + PLATE_SLABS[i].depth / 2;

const Plate = ({
  index,
  progress,
  children,
}: {
  index: number;
  progress: MotionValue<number>;
  children: ReactNode;
}) => {
  const y = useTransform(progress, (v) => plateY(index, v));
  const scale = useTransform(progress, (v) => plateScale(index, v));
  const apart = useTransform(progress, (v) => plateProgress(index, v));
  const shadow = useTransform(apart, (v) => v * 0.14);
  const slab = PLATE_SLABS[index];
  const skirt = [0, 4, 0, 10, 10][index];

  return (
    <m.g style={{ y, scale }}>
      {index > 0 && (
        <m.path
          d={topPath(slab, -6, CX, slab.depth + 34)}
          fill="#101010"
          filter="url(#an-blur-lg)"
          style={{ opacity: shadow }}
        />
      )}
      {skirt > 0 && (
        <m.g style={{ opacity: apart }}>
          <SlabBody slab={{ ...slab, top: slab.top + slab.depth - 1, depth: skirt + 1 }} />
        </m.g>
      )}
      {children}
    </m.g>
  );
};

const PlateNumber = ({ slab, n, main = false }: { slab: SlabType; n: number; main?: boolean }) => {
  const k = slab.half * 0.56;
  const [x, y] = project(k, k, CX, slab.top);
  const plane = `matrix(${FACE_MATRIX.top} 0 0) rotate(-45)`;
  return (
    <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`} aria-hidden>
      <text
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={24}
        fontWeight={500}
        letterSpacing={2.5}
        transform={plane}
        fill={main ? '#101010' : '#9B9B96'}
      >
        {String(n).padStart(2, '0')}
      </text>
    </g>
  );
};

const SyntraFloorGrid = ({
  id,
  stroke = '#CBCAC5',
  strokeWidth = 0.8,
  ...props
}: SVGProps<SVGSVGElement> & { id: string; stroke?: string; strokeWidth?: number }) => (
  <svg aria-hidden width="100%" height="100%" {...props}>
    <defs>
      <pattern id={id} width="84" height="48" patternUnits="userSpaceOnUse">
        <path
          d="M0 24L42 0L84 24M0 24L42 48L84 24"
          fill="none"
          stroke={stroke}
          strokeWidth={strokeWidth}
        />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill={`url(#${id})`} />
  </svg>
);

const HeroFloor = () => {
  const ref = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const litRef = useRef<HTMLDivElement>(null);
  const SPOT = 340;

  useEffect(() => {
    const el = ref.current;
    const spot = spotRef.current;
    const lit = litRef.current;
    const section = el?.parentElement;
    if (!el || !spot || !lit || !section) return;

    const resize = new ResizeObserver(([entry]) => {
      lit.style.width = `${entry.contentRect.width}px`;
      lit.style.height = `${entry.contentRect.height}px`;
    });
    resize.observe(section);

    let frame = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = section.getBoundingClientRect();
        const x = e.clientX - box.left - SPOT / 2;
        const y = e.clientY - box.top - SPOT / 2;
        spot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        lit.style.transform = `translate3d(${-x}px, ${-y}px, 0)`;
        el.dataset.spot = 'on';
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      el.dataset.spot = 'off';
    };

    section.addEventListener('pointermove', onMove);
    section.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      section.removeEventListener('pointermove', onMove);
      section.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden data-spot="off" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <SyntraFloorGrid id="an-floor-cell" className="an-floor absolute inset-0" />
      <div ref={spotRef} style={{ width: SPOT, height: SPOT }} className="an-floor-spot">
        <div ref={litRef} className="an-floor-lit">
          <SyntraFloorGrid id="an-floor-cell-lit" stroke="#101010" strokeWidth={1} className="block size-full" />
        </div>
      </div>
    </div>
  );
};

const ORBIT_NODES = [
  { ring: 0 as const, angle: 20, size: 7 },
  { ring: 0 as const, angle: 110, size: 5.5 },
  { ring: 0 as const, angle: 200, size: 7.5 },
  { ring: 0 as const, angle: 290, size: 6 },
  { ring: 1 as const, angle: 60, size: 6 },
  { ring: 1 as const, angle: 132, size: 7.5 },
  { ring: 1 as const, angle: 204, size: 5.5 },
  { ring: 1 as const, angle: 276, size: 7 },
  { ring: 1 as const, angle: 348, size: 6.5 },
];

const subscribeVis = (cb: () => void) => {
  document.addEventListener('visibilitychange', cb);
  return () => document.removeEventListener('visibilitychange', cb);
};

const OrbitBeads = ({
  half,
  animate: run,
  paused,
}: {
  half: 'back' | 'front';
  animate: boolean;
  paused: boolean;
}) => {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    if (paused) svg.pauseAnimations();
    else svg.unpauseAnimations();
  }, [paused]);

  const clipId = `an-clip-${half}`;
  return (
    <svg ref={ref} viewBox="0 0 1000 1000" aria-hidden className="absolute inset-0 size-full overflow-visible">
      <defs>
        <clipPath id={clipId}>
          {half === 'back' ? (
            <rect x="-200" y="-200" width="1400" height={CY + 200} />
          ) : (
            <rect x="-200" y={CY} width="1400" height="700" />
          )}
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        {ORBIT_NODES.map((node, i) => {
          const rx = RING_RX[node.ring];
          const [x, y] = ringPoint(rx, node.angle);
          const dur = node.ring === 0 ? 70 : 95;
          const reverse = node.ring === 1;
          const start = node.angle / 360;
          const begin = -dur * (reverse ? 1 - start : start);
          return (
            <g key={i} transform={run ? undefined : `translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
              <circle r={node.size} fill="#101010" stroke="#fff" strokeWidth="1.5" />
              {run && (
                <animateMotion
                  dur={`${dur}s`}
                  begin={`${begin}s`}
                  repeatCount="indefinite"
                  path={ringPath(rx)}
                  {...(reverse && { keyPoints: '1;0', keyTimes: '0;1', calcMode: 'linear' })}
                />
              )}
            </g>
          );
        })}
      </g>
    </svg>
  );
};

const StageCardBody = ({ index }: { index: number }) => {
  const stage = STAGES[index];
  const main = 'main' in stage && stage.main;
  const Icon = 'icon' in stage ? stage.icon : null;
  return (
    <div className="grid grid-cols-[1.35em_minmax(0,1fr)_auto] items-center gap-x-[0.55em]">
      {Icon ? (
        <span className="col-start-1 row-span-2 flex items-center justify-center text-ink">
          <Icon className="size-[1.15em]" strokeWidth={1.7} aria-hidden />
        </span>
      ) : (
        <span className="col-start-1 row-span-2 flex items-center justify-center" aria-hidden>
          <span className="size-2 rounded-full bg-accent" />
        </span>
      )}
      <div className={cn('col-start-2 row-start-1 flex flex-wrap items-baseline justify-between gap-x-[0.5em]', main && 'col-span-2')}>
        <p className="font-sans text-[1em] font-semibold leading-[1.25] tracking-[-0.015em] text-ink md:whitespace-nowrap">
          {stage.title}
        </p>
        {main && (
          <span className="shrink-0 text-[0.68em] font-semibold tracking-[0.06em] uppercase text-accent">
            Core
          </span>
        )}
      </div>
      <div className={cn('col-start-2 row-start-2 mt-[0.2em]', main && 'col-span-2')}>
        <p className="text-[0.82em] leading-[1.4] text-ink-secondary">{stage.items.join(' · ')}</p>
      </div>
      <div className={cn('an-stage-apps col-start-3 row-span-2 row-start-1 flex items-center gap-[0.35em] self-center', main && 'hidden')}>
        {stage.apps.slice(0, 2).map((Logo, idx) => (
          <Logo key={idx} className="size-[1.2em] text-ink" />
        ))}
      </div>
    </div>
  );
};

const StageConnector = ({
  plate,
  card,
  y,
  side,
  index,
  lit,
  active,
  progress,
}: {
  plate: number;
  card: number;
  y: number;
  side: 'left' | 'right';
  index: number;
  lit: boolean;
  active: boolean;
  progress: MotionValue<number>;
}) => {
  const show = useTransform(progress, [0.55, 0.9], [0, 1]);
  const t = useMotionValue(0);
  const dir = side === 'right' ? 1 : -1;
  const plateX = plate + dir * 7;
  const nodeX = card - dir * 10;
  const beadX = useTransform(t, (k) => nodeX + (plateX - nodeX) * k);
  const beadOpacity = useTransform([t, show], ([k, s]: number[]) => s * Math.sin(Math.PI * k));

  useEffect(() => {
    if (!active) return;
    const controls = animate(t, [0, 1], {
      duration: 1.6,
      ease: 'easeInOut',
      repeat: Infinity,
      repeatDelay: 1.3,
      delay: 0.4 + index * 0.22,
    });
    return () => {
      controls.stop();
      t.set(0);
    };
  }, [active, index, t]);

  return (
    <m.svg
      aria-hidden
      viewBox="0 0 1000 1000"
      style={{ opacity: show }}
      className="pointer-events-none absolute inset-0 size-full overflow-visible"
    >
      <line x1={plateX} x2={nodeX} y1={y} y2={y} stroke={lit ? '#101010' : '#BEBEB8'} strokeWidth={lit ? 1.4 : 1} />
      <circle cx={plateX} cy={y} r="2.6" fill="#6C6C68" />
      <circle cx={nodeX} cy={y} r="3.6" fill="#101010" />
      <m.circle cx={beadX} cy={y} r="2.6" fill="#101010" style={{ opacity: beadOpacity }} />
    </m.svg>
  );
};

const StageCardItem = ({
  index,
  progress,
  open,
  lit,
  onHover,
}: {
  index: number;
  progress: MotionValue<number>;
  open: boolean;
  lit: boolean;
  onHover: (idx: number | null) => void;
}) => {
  const stage = STAGES[index];
  const dir = stage.side === 'left' ? -1 : 1;
  const opacity = useTransform(progress, [0.35, 0.9], [0, 1]);
  const x = useTransform(progress, [0, 1], [-dir * STAGE_CARDS.restInset, dir * STAGE_CARDS.outward]);
  const { edge, width } = STAGE_CARDS[stage.side];
  const left = stage.side === 'left' ? edge : 100 - edge - width;

  return (
    <li style={{ top: `${(cornerY(index) / 1000) * 100}%`, left: `${left}%`, width: `${width}%` }} className="absolute -translate-y-1/2">
      <m.div
        style={{ opacity, x }}
        onPointerEnter={(e) => e.pointerType === 'mouse' && onHover(index)}
        onPointerLeave={() => onHover(null)}
        className={cn('an-stage-card px-[0.9em] py-[0.8em]', open && 'pointer-events-auto', lit && 'an-stage-card-lit')}
      >
        <StageCardBody index={index} />
      </m.div>
    </li>
  );
};

const CoreVisual = () => {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const pointerType = useRef('mouse');
  const visualRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;
  const onScreen = useInView(visualRef, { initial: true, margin: '40px' });
  const pageVisible = useSyncExternalStore(subscribeVis, () => !document.hidden, () => true);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 55, damping: 18, mass: 0.9 });
  const sy = useSpring(py, { stiffness: 55, damping: 18, mass: 0.9 });
  const rotateY = useTransform(sx, (v) => v * 3.5);
  const target = useMotionValue(0);
  const progress = useSpring(target, reduce ? { duration: 0.01 } : EXPLODE.spring);
  const rotateX = useTransform([sy, progress], ([v, p]: number[]) => v * -3.5 + p * 4);
  const restOpacity = useTransform(progress, [0, 0.04], [1, 0]);
  const explodedOpacity = useTransform(progress, [0, 0.03], [0, 1]);
  const orbitOpacity = useTransform(progress, [0, 0.6], [1, 0.16]);
  const hintOpacity = useTransform(progress, [0, 0.25], [1, 0]);
  const beadsPaused = open || !onScreen || !pageVisible;

  useEffect(() => {
    target.set(open ? 1 : 0);
  }, [open, target]);

  return (
    <LazyMotion features={domAnimation}>
      <div>
        <div
          ref={visualRef}
          onPointerMove={(e) => {
            if (reduce || e.pointerType !== 'mouse') return;
            const b = e.currentTarget.getBoundingClientRect();
            px.set(((e.clientX - b.left) / b.width - 0.5) * 2);
            py.set(((e.clientY - b.top) / b.height - 0.5) * 2);
          }}
          onPointerLeave={() => {
            px.set(0);
            py.set(0);
            setOpen(false);
          }}
          className="@container relative -my-[4%] -ml-[8%] aspect-square w-[116%] max-w-none md:mx-auto md:my-0 md:w-full md:max-w-[700px] lg:mx-0 lg:w-[106%] lg:max-w-none"
        >
          <div className="absolute inset-0">
            {/* Back orbit */}
            <m.div style={{ opacity: orbitOpacity }} className="pointer-events-none absolute inset-0">
              <svg viewBox="0 0 1000 1000" aria-hidden className="absolute inset-0 size-full overflow-visible">
                <g fill="none" stroke="#CBCAC5" strokeWidth="1">
                  <ellipse cx={CX} cy={CY} rx={RING_RX[0]} ry={RING_RX[0] * RING_FLATTEN} opacity="0.85" />
                  <ellipse cx={CX} cy={CY} rx={RING_RX[1]} ry={RING_RX[1] * RING_FLATTEN} opacity="0.65" />
                </g>
              </svg>
              <OrbitBeads half="back" animate={!reduce} paused={beadsPaused} />
            </m.div>

            {/* Shadow */}
            <svg viewBox="0 0 1000 1000" aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible">
              <path
                d={topPath({ ...BASE, top: BASE.top + BASE.depth + 30 }, -14)}
                fill="#101010"
                opacity="0.16"
                filter="url(#an-blur-lg)"
              />
            </svg>

            {/* Tilted Ceramic Core */}
            <div className="pointer-events-none absolute inset-0 [perspective:1400px]">
              <m.div style={{ rotateX, rotateY }} className="absolute inset-0">
                <div className="an-float absolute inset-0">
                  {/* Resting stack */}
                  <m.div style={{ opacity: restOpacity }} className="absolute inset-0">
                    <svg viewBox="0 0 1000 1000" role="img" aria-label="Automation Normie layered system" className="absolute inset-0 size-full overflow-visible">
                      <CoreDefs prefix="an" />
                      <SlabBody slab={BASE} />
                      <SlabTop slab={BASE} groove={10} />
                      <PanelLine slab={BASE} side="left" v={0.3} />
                      <PanelLine slab={BASE} side="right" v={0.3} />
                      <g className="an-seam-pulse">
                        <path
                          d={bodyPath({ half: MID.half - 2, radius: MID.radius - 2, top: MID.top + MID.depth - 1, depth: SEAM_GAP + 1 })}
                          fill="url(#an-seam)"
                        />
                      </g>
                      <SlabBody slab={MID} />
                      <SlabTop slab={MID} groove={11} />
                      <PanelLine slab={MID} side="left" v={0.78} />
                      <PanelLine slab={MID} side="right" v={0.78} />
                      <FaceMark slab={MID} side="left" u={0.62} v={0.42} w={34} h={7} fill="url(#an-slot)" />
                      <FaceMark slab={MID} side="right" u={0.68} v={0.42} w={22} h={4.5} fill="url(#an-slot)" />
                      <Fastener slab={MID} x={0} y={-MID.half + 28} />
                      <Fastener slab={MID} x={-MID.half + 28} y={0} />
                      <Fastener slab={MID} x={MID.half - 28} y={0} />
                      <Fastener slab={MID} x={0} y={MID.half - 28} />
                      <SlabBody slab={CAP} />
                      <SlabTop slab={CAP} />
                      <path d={topPath(CAP, 19)} fill="url(#an-inlay)" stroke="#D4D3CE" strokeWidth="1.2" />
                      <CoreLogo x={CX} y={CAP.top} />
                    </svg>
                  </m.div>

                  {/* Exploded 5-layer stack */}
                  <m.div style={{ opacity: explodedOpacity }} className="absolute inset-0">
                    <svg viewBox="0 0 1000 1000" aria-hidden className="absolute inset-0 size-full overflow-visible">
                      <CoreDefs prefix="an-exp" />
                      <Plate index={0} progress={progress}>
                        <SlabBody slab={PLATE_SLABS[0]} />
                        <SlabTop slab={PLATE_SLABS[0]} groove={10} />
                        <PlateNumber slab={PLATE_SLABS[0]} n={1} />
                      </Plate>
                      <Plate index={1} progress={progress}>
                        <SlabBody slab={PLATE_SLABS[1]} />
                        <SlabTop slab={PLATE_SLABS[1]} groove={10} />
                        <PlateNumber slab={PLATE_SLABS[1]} n={2} />
                      </Plate>
                      <Plate index={AI_PLATE} progress={progress}>
                        <SlabBody slab={MID} />
                        <SlabTop slab={MID} groove={11} />
                        <PlateNumber slab={MID} n={3} main />
                        <Fastener slab={MID} x={0} y={-MID.half + 28} />
                        <Fastener slab={MID} x={-MID.half + 28} y={0} />
                        <Fastener slab={MID} x={MID.half - 28} y={0} />
                        <Fastener slab={MID} x={0} y={MID.half - 28} />
                      </Plate>
                      <Plate index={3} progress={progress}>
                        <SlabBody slab={PLATE_SLABS[3]} />
                        <SlabTop slab={PLATE_SLABS[3]} />
                        <PlateNumber slab={PLATE_SLABS[3]} n={4} />
                      </Plate>
                      <Plate index={4} progress={progress}>
                        <SlabBody slab={PLATE_SLABS[4]} />
                        <SlabTop slab={PLATE_SLABS[4]} />
                        <path d={topPath(CAP, 19)} fill="url(#an-inlay)" stroke="#D4D3CE" strokeWidth="1.2" />
                        <CoreLogo x={CX} y={CAP.top} />
                      </Plate>
                    </svg>
                  </m.div>

                  {/* Connectors */}
                  <div className="pointer-events-none absolute inset-0 hidden md:block">
                    {STAGES.map((stage, i) => {
                      const { edge, width } = STAGE_CARDS[stage.side];
                      const cardEdge = stage.side === 'left' ? (edge + width) * 10 : (100 - edge - width) * 10;
                      return (
                        <StageConnector
                          key={stage.title}
                          plate={tipX(i, stage.side)}
                          card={cardEdge}
                          y={cornerY(i)}
                          side={stage.side}
                          index={i}
                          lit={hovered === i}
                          active={open && !reduce}
                          progress={progress}
                        />
                      );
                    })}
                  </div>
                </div>
              </m.div>
            </div>

            {/* Front orbit */}
            <m.div style={{ opacity: orbitOpacity }} className="pointer-events-none absolute inset-0">
              <OrbitBeads half="front" animate={!reduce} paused={beadsPaused} />
            </m.div>

            {/* Stage Cards */}
            <div className="pointer-events-none absolute inset-0 [perspective:1400px]">
              <m.div style={{ rotateX, rotateY }} className="absolute inset-0">
                <div className="an-float absolute inset-0">
                  <ul
                    aria-label="How Automation Normie systems work"
                    aria-hidden={!open}
                    className="pointer-events-none absolute inset-0 m-0 hidden list-none p-0 text-[clamp(10px,1.55cqw,14px)] md:block"
                  >
                    {STAGES.map((stage, i) => (
                      <StageCardItem
                        key={stage.title}
                        index={i}
                        progress={progress}
                        open={open}
                        lit={hovered === i}
                        onHover={(idx) => {
                          setHovered(idx);
                          if (idx !== null && !reduce) setOpen(true);
                        }}
                      />
                    ))}
                  </ul>
                </div>
              </m.div>
            </div>
          </div>

          <m.p
            aria-hidden
            style={{ opacity: hintOpacity }}
            className="pointer-events-none absolute top-[84%] left-1/2 m-0 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap text-[12.5px] text-ink-muted"
          >
            <MousePointer2 className="size-3.5 text-ink" strokeWidth={1.8} />
            <span className="[@media(hover:none)]:hidden">Hover to inspect system layers</span>
            <span className="hidden [@media(hover:none)]:inline">Tap to inspect system layers</span>
          </m.p>

          <button
            type="button"
            aria-expanded={open}
            aria-label="Inspect Automation Normie architecture layers"
            onPointerDown={(e) => {
              pointerType.current = e.pointerType;
            }}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse' && !reduce) setOpen(true);
            }}
            onClick={(e: MouseEvent<HTMLButtonElement>) => {
              if (e.detail === 0 || pointerType.current !== 'mouse') setOpen((v) => !v);
            }}
            onBlur={() => setOpen(false)}
            className="absolute top-[28%] left-[20%] h-[46%] w-[60%] cursor-pointer rounded-[3rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          />
        </div>

        {/* Mobile stage grid */}
        <ul aria-label="System layers" className="mt-4 grid list-none grid-cols-1 gap-2.5 p-0 text-[13px] sm:grid-cols-2 md:hidden">
          {STAGES.map((stage, i) => (
            <li key={stage.title} className="an-stage-card px-[1em] py-[0.9em]">
              <StageCardBody index={i} />
            </li>
          ))}
        </ul>
      </div>
    </LazyMotion>
  );
};

const FlipLabel = ({ children, className }: { children: ReactNode; className?: string }) => (
  <span className="an-flip-box">
    <span className={cn('an-flip-face', className)}>{children}</span>
    <span aria-hidden className={cn('an-flip-face an-flip-back', className)}>
      {children}
    </span>
  </span>
);

export interface SyntraHeroProps {
  onNavigate: (href: string, topic?: string) => void;
}

export function SyntraHero({ onNavigate }: SyntraHeroProps) {
  const heroCopyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroCopyRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      // Masked 2-line reveal on the Newake display headline (starts high-contrast)
      gsap.fromTo(
        '[data-hero-line]',
        { yPercent: 90, opacity: 0.2 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          delay: 0.05,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );

      gsap.fromTo(
        '[data-hero-copy]',
        { y: 12 },
        {
          y: 0,
          duration: 0.55,
          stagger: 0.06,
          delay: 0.16,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }, el);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <>
      <style>{BLOCK_CSS}</style>
      <section
        id="top"
        aria-labelledby="an-hero-title"
        className="an-hero-root relative isolate overflow-x-clip bg-canvas pt-[112px] pb-14 lg:pt-[124px] lg:pb-16"
      >
        <HeroFloor />
        <div className="mx-auto grid max-w-[1320px] items-center gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] lg:gap-10 lg:px-10">
          {/* Left Copy — no eyebrow, clean 2-line display headline */}
          <div ref={heroCopyRef} className="flex flex-col justify-center">
            <h1
              id="an-hero-title"
              className="font-display text-[clamp(2.35rem,4.05vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink"
            >
              <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <span data-hero-line className="block">Your business shouldn&apos;t</span>
              </span>
              <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <span data-hero-line className="block">run on manual work.</span>
              </span>
            </h1>

            <p className="mt-6 max-w-[490px] text-[17px] leading-[1.6] text-ink-secondary">
              Connect your tools, automate customer conversations on WhatsApp and voice, and keep
              every lead moving through a single structured workflow.
            </p>

            <div data-hero-copy className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#contact', 'General Discovery Call');
                }}
                className="an-flip inline-flex h-[52px] items-center rounded-full bg-[#101010] px-7 text-[15px] font-medium text-white"
              >
                <FlipLabel className="gap-2.5">
                  Book a Discovery Call
                  <ArrowRight className="size-4" strokeWidth={1.8} aria-hidden />
                </FlipLabel>
              </a>
              <a
                href="#workflow-story"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#workflow-story');
                }}
                className="an-flip inline-flex h-[52px] items-center rounded-full border border-border-strong bg-surface px-6 text-[15px] font-medium text-ink transition-colors hover:border-ink"
              >
                <FlipLabel className="gap-2.5">
                  <span className="grid size-5 place-items-center rounded-full border border-ink">
                    <Play className="size-2.5 fill-current" strokeWidth={0} aria-hidden />
                  </span>
                  See how it works
                </FlipLabel>
              </a>
            </div>

            {/* Honest Service Pillars (zero fabricated metrics) */}
            <dl data-hero-copy className="mt-12 grid grid-cols-3 gap-4 border-t border-border-subtle pt-6 sm:flex sm:items-center sm:gap-8">
              <div className="flex items-center gap-2.5">
                <MessageSquare className="size-5 shrink-0 text-ink" strokeWidth={1.5} aria-hidden />
                <div>
                  <dd className="text-[13px] font-semibold text-ink">WhatsApp</dd>
                  <dt className="text-[11.5px] text-ink-muted">AI Agents</dt>
                </div>
              </div>
              <div className="flex items-center gap-2.5 sm:border-l sm:border-border-subtle sm:pl-8">
                <PhoneCall className="size-5 shrink-0 text-ink" strokeWidth={1.5} aria-hidden />
                <div>
                  <dd className="text-[13px] font-semibold text-ink">Voice</dd>
                  <dt className="text-[11.5px] text-ink-muted">Calling Flows</dt>
                </div>
              </div>
              <div className="flex items-center gap-2.5 sm:border-l sm:border-border-subtle sm:pl-8">
                <Layers className="size-5 shrink-0 text-ink" strokeWidth={1.5} aria-hidden />
                <div>
                  <dd className="text-[13px] font-semibold text-ink">Multi-Agent</dd>
                  <dt className="text-[11.5px] text-ink-muted">CRM Systems</dt>
                </div>
              </div>
            </dl>
          </div>

          {/* Right Interactive Exploding Isometric System Core */}
          <CoreVisual />
        </div>
      </section>
    </>
  );
}

export default SyntraHero;
