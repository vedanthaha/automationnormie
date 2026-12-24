import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STEPS } from '../data/siteContent';
import { SplitText } from './motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const line = lineRef.current;
    if (!section || !line) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 72%',
            end: 'bottom 68%',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        '[data-process-step]',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="border-t border-border-subtle bg-stone/65 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SplitText
              as="h2"
              text="A clear five-step rollout from discovery to support."
              triggerOnScroll
              className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.03em] text-ink"
            />
          </div>
          <p className="text-[15.5px] leading-[1.6] text-ink-secondary lg:col-span-5">
            Every engagement follows a structured scope so your team knows what is being connected,
            tested, and handed over before anything goes live.
          </p>
        </div>

        {/* Scroll-drawn horizontal rule on desktop */}
        <div className="relative mt-14 hidden h-px w-full bg-border-strong lg:block" aria-hidden="true">
          <div ref={lineRef} className="h-full w-full bg-accent" />
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-8 lg:grid-cols-5 lg:gap-4">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              data-process-step
              className="flex flex-col justify-between rounded-xl border border-border-subtle bg-surface p-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[12px] font-medium text-accent">
                    {step.number}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-accent/25" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-[19px] font-medium tracking-[-0.02em] text-ink">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-ink-secondary">
                  {step.summary}
                </p>
              </div>
              <p className="mt-5 border-t border-border-subtle pt-3 font-mono-tech text-[11px] text-ink-muted">
                {step.deliverable}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
