import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  GoogleCalendarMark,
  HubSpotMark,
  SlackMark,
  WebhookMark,
  WhatsAppMark,
} from './PlatformLogos';

gsap.registerPlugin(ScrollTrigger);

const UNFINISHED_TASKS = [
  {
    source: 'WhatsApp Enquiry',
    time: '9:14 AM',
    text: 'Can we move tomorrow’s consultation to 4 PM?',
    action: 'Schedule',
    Mark: WhatsAppMark,
    align: 'sm:ml-auto sm:mr-12',
  },
  {
    source: 'Website Form',
    time: '10:02 AM',
    text: 'New property enquiry waiting for first callback.',
    action: 'Qualify',
    Mark: WebhookMark,
    align: 'sm:ml-16',
  },
  {
    source: 'CRM Record',
    time: '11:45 AM',
    text: 'Clinic lead details still sitting in a spreadsheet.',
    action: 'Sync CRM',
    Mark: HubSpotMark,
    align: 'sm:ml-auto sm:mr-20',
  },
  {
    source: 'Team Follow-up',
    time: '2:10 PM',
    text: 'Missed outbound call needs a polite WhatsApp check-in.',
    action: 'Follow up',
    Mark: SlackMark,
    align: 'sm:ml-24',
  },
  {
    source: 'Calendar Request',
    time: '4:35 PM',
    text: 'Unconfirmed slot reminder queued before tomorrow.',
    action: 'Confirm',
    Mark: GoogleCalendarMark,
    align: 'sm:ml-auto sm:mr-8',
  },
];

/**
 * Scroll storytelling sequence: tilted-laptop zoom into a dark operations
 * canvas followed by a scroll-opening V-flap transition into the next section.
 */
export function ScrollStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const laptopRef = useRef<HTMLDivElement>(null);
  const flapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const laptop = laptopRef.current;
    const flap = flapRef.current;
    if (!section || !laptop) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      // Masked line reveal for editorial story headline
      gsap.fromTo(
        '[data-story-line]',
        { yPercent: 108, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '[data-story-heading]',
            start: 'top 86%',
            once: true,
          },
        }
      );

      // Smoothly straighten and scale the tilted laptop frame on scroll
      gsap.fromTo(
        laptop,
        { rotateZ: -3, scale: 0.91, y: 24 },
        {
          rotateZ: 0,
          scale: 1,
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            end: 'top 18%',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        '[data-story-card]',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.11,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '[data-story-canvas]',
            start: 'top 74%',
            once: true,
          },
        }
      );

      // Scroll-opening V-flap wipe scrubbed with scroll position
      if (flap) {
        gsap.fromTo(
          flap,
          { scaleY: 0.12, transformOrigin: 'top center' },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-envelope-stage]',
              start: 'top 88%',
              end: 'bottom 45%',
              scrub: true,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="workflow-story"
      ref={sectionRef}
      className="editorial-rails relative overflow-x-clip bg-canvas pt-20 pb-6 sm:pt-24 lg:pt-28"
    >
      {/* Opening editorial serif statement */}
      <div className="relative z-10 mx-auto max-w-[1140px] px-5 sm:px-8">
        <h2
          data-story-heading
          className="max-w-[780px] font-display text-[clamp(2.3rem,4.6vw,3.95rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-ink"
        >
          <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
            <span data-story-line className="block">
              Every message is a <span className="italic font-semibold">piece of work</span>
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
            <span data-story-line className="block">waiting to happen.</span>
          </span>
        </h2>
      </div>

      {/* Tilted Monochrome Laptop / Dark Operations Canvas */}
      <div className="relative z-10 mx-auto mt-14 max-w-[1220px] px-4 sm:px-8">
        <div
          ref={laptopRef}
          className="relative overflow-hidden rounded-[26px] border-[8px] border-[#101010] bg-[#101010] shadow-[0_38px_90px_-28px_rgba(16,16,16,0.38)] sm:rounded-[32px] sm:border-[12px]"
        >
          <div className="flex items-center justify-center bg-[#101010] pb-2 pt-1">
            <span className="h-1.5 w-1.5 rounded-full bg-white/25" aria-hidden="true" />
          </div>

          <div
            data-story-canvas
            className="relative grid gap-10 bg-[#101010] px-6 py-12 text-surface sm:px-10 sm:py-16 lg:grid-cols-12 lg:items-center lg:px-14 lg:py-20"
          >
            <div className="lg:col-span-5">
              <h3 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] font-medium leading-[1.08] tracking-[-0.01em] text-surface">
                Your channels are full of unfinished work.
              </h3>
              <p className="mt-5 max-w-[380px] text-[15px] leading-[1.65] text-surface/65">
                Enquiries arrive across WhatsApp, phone calls, and web forms while your team is
                busy serving existing customers.
              </p>
            </div>

            <div className="space-y-3.5 lg:col-span-7">
              {UNFINISHED_TASKS.map((item) => (
                <div
                  key={item.source}
                  data-story-card
                  className={`flex max-w-[490px] items-center justify-between gap-4 rounded-2xl border border-white/10 bg-surface px-4 py-3.5 text-ink shadow-[0_18px_40px_-20px_rgba(0,0,0,0.6)] ${item.align}`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-stone text-ink">
                      <item.Mark className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-[13px] font-semibold text-ink">
                          {item.source}
                        </span>
                        <span className="shrink-0 text-[11px] text-ink-muted">{item.time}</span>
                      </div>
                      <p className="text-[12.5px] leading-[1.45] text-ink-secondary">{item.text}</p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-border-strong bg-stone px-3 py-1 text-[11px] font-semibold text-ink">
                    {item.action}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="mx-auto h-3.5 w-[94%] rounded-b-2xl bg-gradient-to-b from-[#2c2c2a] to-[#101010]"
        />
      </div>

      {/* Scroll-opening V-flap transition */}
      <div
        data-envelope-stage
        className="relative mx-auto mt-16 max-w-[1140px] px-5 sm:px-8 lg:mt-20"
      >
        <div className="relative overflow-hidden rounded-2xl border border-border-subtle bg-stone">
          {/* Dark lower envelope body */}
          <div className="relative h-[160px] bg-[#101010] sm:h-[210px]">
            {/* Crisp white V-flap opening down on scroll */}
            <div
              ref={flapRef}
              aria-hidden="true"
              className="absolute inset-0 bg-canvas"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 82%)',
              }}
            />
            <div className="absolute inset-x-0 bottom-5 z-10 text-center">
              <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-white/55">
                From manual inbox to structured workflow
              </p>
            </div>
          </div>
        </div>

        <p className="mt-14 text-center font-display text-[clamp(2rem,3.8vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.01em] text-ink">
          Automation Normie handles the repetitive middle.
        </p>
      </div>
    </section>
  );
}
