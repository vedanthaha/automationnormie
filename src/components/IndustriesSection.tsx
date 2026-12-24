import { useState } from 'react';
import { INDUSTRIES } from '../data/siteContent';
import { ArrowRightIcon } from './Icons';
import { AnimatedContent, SplitText } from './motion/MotionPrimitives';

interface IndustriesSectionProps {
  onSelectTopic: (topic: string) => void;
}

export function IndustriesSection({ onSelectTopic }: IndustriesSectionProps) {
  const [selectedId, setSelectedId] = useState(INDUSTRIES[0].id);
  const selected = INDUSTRIES.find((item) => item.id === selectedId) ?? INDUSTRIES[0];

  return (
    <section id="industries" className="border-t border-border-subtle py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-[680px]">
          <SplitText
            as="h2"
            text="Practical workflows matched to how real businesses operate."
            triggerOnScroll
            className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.03em] text-ink"
          />
        </div>

        <AnimatedContent className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Selector rail */}
          <div
            className="flex flex-row gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0"
            role="tablist"
            aria-label="Industries"
          >
            {INDUSTRIES.map((industry) => {
              const isSelected = industry.id === selectedId;
              return (
                <button
                  key={industry.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(industry.id)}
                  className={`flex min-h-[46px] shrink-0 items-center justify-between rounded-xl border px-4 py-3 text-left text-[14.5px] font-medium transition-colors cursor-pointer lg:w-full ${
                    isSelected
                      ? 'border-ink bg-ink text-surface'
                      : 'border-border-subtle bg-surface text-ink-secondary hover:border-border-strong hover:text-ink'
                  }`}
                >
                  <span>{industry.name}</span>
                  <ArrowRightIcon
                    className={`hidden h-4 w-4 shrink-0 lg:block transition-opacity ${
                      isSelected ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Detail panel */}
          <div
            role="tabpanel"
            aria-label={selected.name}
            className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8 lg:col-span-8 lg:p-10"
          >
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-accent">
              {selected.name}
            </p>
            <h3 className="mt-2 font-display text-[clamp(1.55rem,2.6vw,2.15rem)] font-medium leading-[1.15] tracking-[-0.025em] text-ink">
              {selected.headline}
            </h3>

            <div className="mt-7 grid gap-6 border-t border-border-subtle pt-6 sm:grid-cols-2">
              <div>
                <h4 className="text-[12px] font-mono-tech uppercase tracking-[0.08em] text-ink-muted">
                  Common bottleneck
                </h4>
                <p className="mt-2 text-[15px] leading-[1.65] text-ink-secondary">
                  {selected.problem}
                </p>
              </div>
              <div>
                <h4 className="text-[12px] font-mono-tech uppercase tracking-[0.08em] text-accent">
                  Automation approach
                </h4>
                <p className="mt-2 text-[15px] leading-[1.65] text-ink">
                  {selected.solution}
                </p>
              </div>
            </div>

            <div className="mt-7 rounded-xl border border-border-subtle bg-canvas/85 p-4 sm:p-5">
              <p className="mb-3 text-[11px] font-mono-tech uppercase tracking-[0.1em] text-ink-muted">
                Illustrative workflow path
              </p>
              <div className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-ink">
                {selected.exampleFlow.map((step, idx) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="rounded-md border border-border-subtle bg-surface px-3 py-1.5">
                      {step}
                    </span>
                    {idx < selected.exampleFlow.length - 1 && (
                      <ArrowRightIcon className="h-3.5 w-3.5 text-accent shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => onSelectTopic('Custom Automation Systems')}
                className="inline-flex min-h-[44px] items-center gap-2 text-[14px] font-medium text-ink underline underline-offset-4 transition-colors hover:text-accent cursor-pointer"
              >
                <span>Discuss a workflow for {selected.name}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
