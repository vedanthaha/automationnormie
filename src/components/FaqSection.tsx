import { useState } from 'react';
import { FAQ_ITEMS } from '../data/siteContent';
import { PlusIcon } from './Icons';
import { SplitText } from './motion/MotionPrimitives';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="border-t border-border-subtle py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SplitText
              as="h2"
              text="Clear answers before we start a conversation."
              triggerOnScroll
              className="font-display text-[clamp(1.9rem,3.1vw,2.65rem)] font-medium leading-[1.1] tracking-[-0.03em] text-ink"
            />
            <p className="mt-4 text-[15px] leading-[1.6] text-ink-secondary">
              Honest details on scope, integrations, human handover, pricing, and support.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-border-subtle border-t border-b border-border-subtle">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                const panelId = `faq-panel-${idx}`;
                const buttonId = `faq-button-${idx}`;

                return (
                  <div key={item.question}>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(idx)}
                      className="flex min-h-[64px] w-full items-center justify-between gap-6 py-5 text-left cursor-pointer group"
                    >
                      <span className="font-display text-[17.5px] font-medium text-ink transition-colors group-hover:text-accent sm:text-[18.5px]">
                        {item.question}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border-strong text-ink transition-transform duration-300 ${
                          isOpen ? 'rotate-45 border-accent text-accent' : ''
                        }`}
                      >
                        <PlusIcon className="h-4 w-4" />
                      </span>
                    </button>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="accordion-panel"
                      data-open={isOpen}
                    >
                      <div className="accordion-inner">
                        <p className="max-w-[70ch] pb-6 text-[15px] leading-[1.68] text-ink-secondary">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
