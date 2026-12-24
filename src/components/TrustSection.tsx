import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TRUST_PRINCIPLES } from '../data/siteContent';
import { AnimatedContent, SplitText } from './motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

export function TrustSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      section.querySelectorAll('[data-parallax-photo]').forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.09, yPercent: -5 },
          {
            scale: 1,
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="approach"
      ref={sectionRef}
      className="border-t border-border-subtle bg-stone/55 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Oversized editorial statement band + crisp B&W studio photograph */}
        <div className="mb-16 border-b border-border-strong pb-12 lg:mb-20">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-display text-[clamp(2.05rem,3.9vw,3.35rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-ink">
                Reliability is built through{' '}
                <span className="font-medium text-accent">
                  clear scope, real testing,
                </span>{' '}
                and knowing when a human should step in.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-border-subtle bg-stone">
                <img
                  data-parallax-photo
                  src="/images/studio-workspace.webp"
                  alt="Minimalist engineering studio workspace"
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover will-change-transform"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SplitText
              as="h2"
              text="Straightforward engineering instead of inflated promises."
              triggerOnScroll
              className="mt-3 font-display text-[clamp(2rem,3.4vw,2.85rem)] font-medium leading-[1.05] tracking-[-0.025em] text-ink"
            />
            <p className="mt-5 text-[15.5px] leading-[1.65] text-ink-secondary">
              Automation only works when your team trusts what happens when a customer sends an
              unexpected message or asks for a person. We focus on clear scope, disciplined
              testing, and honest communication.
            </p>

            {/* Monochrome architectural photography anchor */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-border-subtle bg-stone">
              <img
                data-parallax-photo
                src="/images/architecture-studio.webp"
                alt="Minimalist concrete and glass architectural atrium"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover will-change-transform"
              />
            </div>

            {/* Honest space for future verified case studies */}
            <div className="mt-5 rounded-xl border border-dashed border-border-strong bg-canvas/80 p-5">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                Case Studies & Client Work
              </p>
              <p className="mt-2 text-[14px] leading-[1.6] text-ink-secondary">
                We publish verified client projects and outcomes only with permission. Until then,
                explore the illustrative workflow demonstration above to inspect how our systems
                are structured.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {TRUST_PRINCIPLES.map((item, idx) => (
                <AnimatedContent
                  key={item.title}
                  delay={idx * 0.05}
                  className="border-t border-border-strong pt-5"
                >
                  <span className="font-mono-tech text-[11px] text-accent">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-display text-[18px] font-medium text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-ink-secondary">
                    {item.body}
                  </p>
                </AnimatedContent>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
