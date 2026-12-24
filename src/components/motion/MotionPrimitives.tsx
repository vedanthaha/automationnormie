import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* -------------------------------------------------------------------------- */
/* SplitText (React Bits pattern, powered by GSAP)                            */
/* -------------------------------------------------------------------------- */
interface SplitTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  delay?: number;
  stagger?: number;
  triggerOnScroll?: boolean;
}

export function SplitText({
  text,
  className = '',
  as: Tag = 'h1',
  delay = 0.08,
  stagger = 0.045,
  triggerOnScroll = false,
}: SplitTextProps) {
  const ref = useRef<HTMLElement>(null);
  const words = text.split(' ');

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll('[data-split-word]');
      gsap.set(targets, { yPercent: 105, opacity: 0 });

      gsap.to(targets, {
        yPercent: 0,
        opacity: 1,
        duration: 0.78,
        delay,
        stagger,
        ease: 'power3.out',
        clearProps: 'transform',
        ...(triggerOnScroll
          ? {
              scrollTrigger: {
                trigger: el,
                start: 'top 86%',
                once: true,
              },
            }
          : {}),
      });
    }, el);

    return () => ctx.revert();
  }, [delay, stagger, triggerOnScroll]);

  return (
    <Tag ref={ref as never} className={className} aria-label={text}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-top pb-[0.06em] -mb-[0.06em]"
          aria-hidden="true"
        >
          <span data-split-word className="inline-block">
            {word}
            {idx < words.length - 1 ? '\u00A0' : ''}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/* -------------------------------------------------------------------------- */
/* BlurText (React Bits pattern, powered by GSAP)                             */
/* -------------------------------------------------------------------------- */
interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
}

export function BlurText({ text, className = '', delay = 0.1 }: BlurTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 14, filter: 'blur(6px)' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.75,
          delay,
          ease: 'power2.out',
          clearProps: 'filter,transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay]);

  return (
    <p ref={ref} className={className}>
      {text}
    </p>
  );
}

/* -------------------------------------------------------------------------- */
/* AnimatedContent (React Bits pattern, powered by GSAP ScrollTrigger)        */
/* -------------------------------------------------------------------------- */
interface AnimatedContentProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
  direction?: 'vertical' | 'horizontal';
  duration?: number;
}

export function AnimatedContent({
  children,
  className = '',
  delay = 0,
  distance = 22,
  direction = 'vertical',
  duration = 0.7,
}: AnimatedContentProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const fromVars =
      direction === 'horizontal'
        ? { x: distance, opacity: 0.78 }
        : { y: distance, opacity: 0.78 };

    const ctx = gsap.context(() => {
      gsap.fromTo(el, fromVars, {
        x: 0,
        y: 0,
        opacity: 1,
        duration: Math.min(duration, 0.45),
        delay,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 96%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [delay, direction, distance, duration]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ScrollReveal (Progressive word highlight on scroll)                        */
/* -------------------------------------------------------------------------- */
interface ScrollRevealProps {
  text: string;
  className?: string;
}

export function ScrollReveal({ text, className = '' }: ScrollRevealProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(' ');

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const spans = el.querySelectorAll('[data-reveal-word]');
      gsap.fromTo(
        spans,
        { opacity: 0.35 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            end: 'top 52%',
            scrub: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} data-reveal-word className="inline-block" aria-hidden="true">
          {word}
          {idx < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </p>
  );
}

/* -------------------------------------------------------------------------- */
/* Magnet (Pointer-responsive button wrapper, fine pointers only)             */
/* -------------------------------------------------------------------------- */
interface MagnetProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export function Magnet({ children, className = '', strength = 0.22 }: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);

      gsap.to(el, {
        x: relX * strength,
        y: relY * strength,
        duration: 0.35,
        ease: 'power2.out',
      });
    };

    const handleLeave = () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.5)',
      });
    };

    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseleave', handleLeave);

    return () => {
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('mouseleave', handleLeave);
    };
  }, [strength]);

  return (
    <div ref={ref} className={`inline-block ${className}`}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* LogoLoop (Seamless horizontal strip with recognizable platform marks)      */
/* -------------------------------------------------------------------------- */
export interface LogoLoopItem {
  name: string;
  Mark: React.ComponentType<{ className?: string }>;
}

interface LogoLoopProps {
  items: LogoLoopItem[];
  label?: string;
  className?: string;
}

export function LogoLoop({ items, label, className = '' }: LogoLoopProps) {
  const duplicated = [...items, ...items];

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <p className="mb-5 text-center text-[13px] font-medium text-ink-muted">
          {label}
        </p>
      )}
      <div
        className="logo-loop-container relative overflow-hidden"
        style={{
          maskImage:
            'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
        }}
      >
        <div className="logo-loop-track items-center gap-10 py-2">
          {duplicated.map(({ name, Mark }, idx) => (
            <div
              key={`${name}-${idx}`}
              className="flex items-center gap-2.5 whitespace-nowrap rounded-full border border-border-subtle bg-surface px-4 py-2 text-ink text-[13.5px] font-medium tracking-[-0.01em]"
            >
              <Mark className="h-[18px] w-[18px] shrink-0" />
              <span>{name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
