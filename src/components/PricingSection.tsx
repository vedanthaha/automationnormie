import { PRICING_ITEMS, WEBSITE_PRICING_NOTE } from '../data/siteContent';
import { ArrowRightIcon, CheckMarkIcon } from './Icons';
import { AnimatedContent, SplitText } from './motion/MotionPrimitives';

interface PricingSectionProps {
  onSelectTopic: (topic: string) => void;
}

export function PricingSection({ onSelectTopic }: PricingSectionProps) {
  const [whatsappAgent, voiceAgent, multiAgent, customAuto] = PRICING_ITEMS;

  return (
    <section id="pricing" className="border-t border-border-subtle py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SplitText
              as="h2"
              text="Transparent starting points tailored to your scope."
              triggerOnScroll
              className="font-display text-[clamp(2.1rem,3.6vw,3.15rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink"
            />
          </div>
          <p className="text-[15.5px] leading-[1.6] text-ink-secondary lg:col-span-5">
            Figures below are preliminary starting points. Final pricing depends on requirements,
            integrations, and workflow complexity. Negotiation is available during scoping.
          </p>
        </div>

        {/* Asymmetric editorial pricing composition (not 4 identical cards) */}
        <div className="mt-14 space-y-6">
          {/* Two focused single-agent tiers on a clean ruled horizontal split */}
          <div className="grid gap-6 md:grid-cols-2">
            {[whatsappAgent, voiceAgent].map((item, idx) => (
              <AnimatedContent key={item.id} delay={idx * 0.06}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-7 sm:p-9">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-[22px] font-medium tracking-[-0.025em] text-ink">
                        {item.name}
                      </h3>
                      <span className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                        {item.label}
                      </span>
                    </div>

                    <p className="mt-5 font-display text-[clamp(2.2rem,3.2vw,2.85rem)] font-semibold leading-none tracking-[-0.035em] text-ink">
                      {item.priceDisplay}
                    </p>
                    <p className="mt-2.5 text-[13.5px] text-ink-muted">{item.priceNote}</p>

                    <p className="mt-5 text-[15px] leading-[1.6] text-ink-secondary">
                      {item.description}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-border-subtle pt-5">
                      {item.scopePoints.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[14.5px] text-ink"
                        >
                          <CheckMarkIcon className="mt-1 h-4 w-4 shrink-0 text-accent" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectTopic(item.inquiryTopic)}
                    className="mt-8 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-ink px-5 text-[14.5px] font-medium text-ink transition-colors hover:bg-ink hover:text-surface cursor-pointer"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </button>
                </div>
              </AnimatedContent>
            ))}
          </div>

          {/* Signature full-width monochrome charcoal feature row for Multi-Agent System */}
          <AnimatedContent delay={0.08}>
            <div className="rounded-2xl bg-[#101010] p-7 text-surface sm:p-10 lg:p-12">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-accent-on-dark">
                    {multiAgent.label}
                  </span>
                  <h3 className="mt-2 font-display text-[clamp(1.75rem,2.6vw,2.3rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-surface">
                    {multiAgent.name}
                  </h3>
                  <p className="mt-4 font-display text-[clamp(2.15rem,3.3vw,2.95rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-accent-on-dark">
                    {multiAgent.priceDisplay}
                  </p>
                  <p className="mt-3 text-[13.5px] text-surface/72">{multiAgent.priceNote}</p>
                </div>

                <div className="lg:col-span-4">
                  <p className="text-[15px] leading-[1.6] text-surface/85">
                    {multiAgent.description}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {multiAgent.scopePoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-[14px] text-surface/92"
                      >
                        <CheckMarkIcon className="mt-1 h-4 w-4 shrink-0 text-accent-on-dark" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-3 lg:flex lg:justify-end">
                  <button
                    type="button"
                    onClick={() => onSelectTopic(multiAgent.inquiryTopic)}
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-surface px-6 text-[14.5px] font-medium text-ink transition-colors hover:bg-accent-on-dark cursor-pointer lg:w-auto"
                  >
                    <span>{multiAgent.ctaLabel}</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </AnimatedContent>

          {/* Clean ruled quotation rows for Custom Automation & Website Development */}
          <div className="divide-y divide-border-subtle border-t border-b border-border-subtle">
            <div className="flex flex-col justify-between gap-6 py-8 sm:flex-row sm:items-center">
              <div className="max-w-[680px]">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-accent">
                  {customAuto.label}
                </span>
                <h3 className="mt-1 font-display text-[22px] font-medium text-ink">
                  {customAuto.name}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-ink-secondary">
                  {customAuto.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectTopic(customAuto.inquiryTopic)}
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-lg border border-ink px-6 text-[14.5px] font-medium text-ink transition-colors hover:bg-ink hover:text-surface cursor-pointer"
              >
                <span>{customAuto.ctaLabel}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-col justify-between gap-6 py-8 sm:flex-row sm:items-center">
              <div className="max-w-[680px]">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-accent">
                  Custom Quotation
                </span>
                <h3 className="mt-1 font-display text-[22px] font-medium text-ink">
                  {WEBSITE_PRICING_NOTE.name}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-ink-secondary">
                  {WEBSITE_PRICING_NOTE.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectTopic(WEBSITE_PRICING_NOTE.inquiryTopic)}
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-lg bg-ink px-6 text-[14.5px] font-medium text-surface transition-colors hover:bg-accent cursor-pointer"
              >
                <span>{WEBSITE_PRICING_NOTE.ctaLabel}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <p className="mt-7 text-[13px] leading-[1.55] text-ink-muted">
          Note: Pricing depends on project requirements, third-party integrations, and complexity.
          Billing structure and any optional maintenance or support scope are confirmed in writing
          before development begins.
        </p>
      </div>
    </section>
  );
}
