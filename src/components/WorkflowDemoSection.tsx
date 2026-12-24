import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { WORKFLOW_STEPS } from '../data/siteContent';
import {
  GoogleCalendarMark,
  HubSpotMark,
  N8nMark,
  SlackMark,
  WhatsAppMark,
} from './PlatformLogos';

const NODE_META = [
  { id: 0, label: 'WhatsApp Message', tag: 'Trigger', Mark: WhatsAppMark },
  { id: 1, label: 'AI Reply Agent', tag: 'Respond', Mark: N8nMark },
  { id: 2, label: 'Qualification', tag: 'Extract', Mark: N8nMark },
  { id: 3, label: 'CRM Record', tag: 'Sync', Mark: HubSpotMark },
  { id: 4, label: 'Follow-up Rule', tag: 'Branch', Mark: SlackMark },
  { id: 5, label: 'Booking & Alert', tag: 'Action', Mark: GoogleCalendarMark },
];

// Coordinates on a clean 1200 x 300 horizontal node-graph canvas (2 rows of 3, connected cleanly)
const NODE_POS: Array<{ x: number; y: number }> = [
  { x: 16, y: 26 },  // Row 1 Left
  { x: 50, y: 26 },  // Row 1 Center
  { x: 84, y: 26 },  // Row 1 Right
  { x: 84, y: 74 },  // Row 2 Right (snakes down cleanly like a real workflow!)
  { x: 50, y: 74 },  // Row 2 Center
  { x: 16, y: 74 },  // Row 2 Left (final outcome)
];

// SVG bezier paths in viewBox="0 0 1000 320" connecting each node in sequence
const WIRE_PATHS = [
  'M230 83 L430 83',                                  // 0 -> 1
  'M570 83 L770 83',                                  // 1 -> 2
  'M910 83 C975 83, 975 237, 910 237',                // 2 -> 3 (curve down right)
  'M770 237 L570 237',                                // 3 -> 4 (left)
  'M430 237 L230 237',                                // 4 -> 5 (left)
];

export function WorkflowDemoSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        if (prev >= WORKFLOW_STEPS.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1500);
    return () => window.clearInterval(timer);
  }, [playing]);

  const activeStep = WORKFLOW_STEPS[activeIndex];
  const activeMeta = NODE_META[activeIndex];

  const handleRun = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (activeIndex >= WORKFLOW_STEPS.length - 1) {
      setActiveIndex(0);
    }
    setPlaying(true);
  };

  const handleReset = () => {
    setPlaying(false);
    setActiveIndex(0);
  };

  return (
    <section
      id="workflow-demo"
      className="border-t border-border-subtle bg-stone/60 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Clean editorial top bar */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[660px]">
            <h2 className="font-display text-[clamp(1.85rem,3.3vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.025em] text-ink">
              Watch one enquiry flow through every connected node.
            </h2>
            <p className="mt-3 max-w-[540px] text-[15.5px] leading-[1.6] text-ink-secondary">
              Click any node on the canvas or press Run Flow to trace how an incoming WhatsApp
              message becomes a qualified CRM record and confirmed booking.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleRun}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-ink px-5 text-[13.5px] font-medium text-surface transition-colors hover:bg-accent cursor-pointer"
            >
              {playing ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>{activeIndex === WORKFLOW_STEPS.length - 1 ? 'Replay Flow' : 'Run Flow'}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset workflow diagram"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-border-strong bg-surface px-4 text-[13.5px] font-medium text-ink transition-colors hover:border-ink cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Full-Width Interactive Node-Graph Canvas */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-[0_22px_55px_-28px_rgba(18,18,17,0.16)]">
          {/* Canvas toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle bg-canvas px-5 py-3 text-[12px] text-ink-muted">
            <div className="flex items-center gap-2">
              <span
                className={`h-2 w-2 rounded-full ${playing ? 'bg-accent' : 'bg-ink/30'}`}
                aria-hidden="true"
              />
              <span className="font-medium text-ink">enquiry-to-booking.flow</span>
              <span className="hidden sm:inline">· Illustrative example</span>
            </div>
            <span className="tabular-nums">
              Node {activeIndex + 1} of {WORKFLOW_STEPS.length} active
            </span>
          </div>

          {/* Interactive SVG + Node Canvas (Desktop snake layout) */}
          <div
            className="relative hidden md:block"
            style={{
              height: '320px',
              backgroundImage: 'radial-gradient(#d8d4ca 1px, transparent 1px)',
              backgroundSize: '22px 22px',
              backgroundColor: '#fdfcfa',
            }}
          >
            {/* SVG Connector Wires */}
            <svg
              viewBox="0 0 1000 320"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              {WIRE_PATHS.map((d, idx) => {
                const completed = idx < activeIndex;
                const current = idx === activeIndex - 1;
                return (
                  <g key={d}>
                    <path
                      d={d}
                      fill="none"
                      stroke={completed ? '#1b4d3e' : '#d5d1c6'}
                      strokeWidth={completed ? 2.6 : 1.8}
                      strokeLinecap="round"
                    />
                    {current && (
                      <path
                        d={d}
                        fill="none"
                        stroke="#1b4d3e"
                        strokeWidth={3}
                        strokeDasharray="10 10"
                        className="svg-flow-line"
                      />
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Interactive Clickable Nodes */}
            {NODE_META.map((node, idx) => {
              const pos = NODE_POS[idx];
              const isActive = idx === activeIndex;
              const isDone = idx < activeIndex;
              const Mark = node.Mark;

              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setActiveIndex(idx);
                  }}
                  aria-pressed={isActive}
                  style={{
                    left: `${pos.x}%`,
                    top: `${pos.y}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  className={`absolute flex w-[186px] flex-col items-start rounded-xl border p-3.5 text-left transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'z-20 scale-[1.04] border-accent bg-surface ring-4 ring-accent/12 shadow-[0_14px_30px_-14px_rgba(27,77,62,0.4)]'
                      : isDone
                        ? 'z-10 border-accent/45 bg-surface shadow-[0_8px_20px_-14px_rgba(18,18,17,0.2)]'
                        : 'z-10 border-border-strong bg-surface/95 hover:border-ink'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-canvas border border-border-subtle">
                      <Mark className="h-4 w-4" />
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10.5px] font-medium ${
                        isActive
                          ? 'bg-accent text-surface'
                          : isDone
                            ? 'bg-accent-soft text-accent'
                            : 'bg-stone text-ink-muted'
                      }`}
                    >
                      {isDone ? 'Done' : node.tag}
                    </span>
                  </div>
                  <span className="mt-2.5 text-[13.5px] font-semibold leading-tight text-ink">
                    {node.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Mobile clean node selector strip */}
          <div className="grid grid-cols-2 gap-2 p-4 md:hidden" role="tablist" aria-label="Workflow nodes">
            {NODE_META.map((node, idx) => {
              const isActive = idx === activeIndex;
              const Mark = node.Mark;
              return (
                <button
                  key={node.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setPlaying(false);
                    setActiveIndex(idx);
                  }}
                  className={`flex items-center gap-2.5 rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                    isActive
                      ? 'border-accent bg-accent-soft text-ink'
                      : 'border-border-subtle bg-canvas text-ink-secondary'
                  }`}
                >
                  <Mark className="h-4 w-4 shrink-0" />
                  <span className="text-[12.5px] font-semibold leading-tight">{node.label}</span>
                </button>
              );
            })}
          </div>

          {/* Bottom Docked Node Inspector (clean, compact, real workflow payload) */}
          <div className="border-t border-border-subtle bg-canvas px-5 py-5 sm:px-7">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-2.5">
                  <activeMeta.Mark className="h-5 w-5 shrink-0" />
                  <h3 className="text-[18px] font-semibold text-ink">
                    {activeStep.title}
                  </h3>
                  <span className="rounded-md bg-accent-soft px-2 py-0.5 text-[11px] font-medium text-accent">
                    {activeMeta.tag}
                  </span>
                </div>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-ink-secondary">
                  {activeStep.description}
                </p>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2 lg:col-span-7">
                {activeStep.preview.lines.map((line) => (
                  <div
                    key={line.label}
                    className={`rounded-xl border px-3.5 py-2.5 ${
                      line.tone === 'accent'
                        ? 'border-accent-line bg-accent-soft/75'
                        : 'border-border-subtle bg-surface'
                    }`}
                  >
                    <p className="text-[11px] font-medium text-ink-muted">{line.label}</p>
                    <p
                      className={`mt-0.5 text-[13px] font-medium leading-snug ${
                        line.tone === 'accent' ? 'text-accent' : 'text-ink'
                      }`}
                    >
                      {line.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
