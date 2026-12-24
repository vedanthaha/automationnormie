import { useState } from 'react';
import { SERVICES } from '../data/siteContent';
import { ArrowRightIcon, CheckMarkIcon } from './Icons';
import {
  GoogleSheetsMark,
  HubSpotMark,
  N8nMark,
  SlackMark,
  WebhookMark,
} from './PlatformLogos';
import {
  TasteBookingCalendar,
  TasteChatCard,
  TasteVoiceOrbCard,
} from './ui/TasteShowcases';
import { AnimatedContent, SplitText } from './motion/MotionPrimitives';

interface ServicesSectionProps {
  onSelectTopic: (topic: string) => void;
}

export function ServicesSection({ onSelectTopic }: ServicesSectionProps) {
  const [whatsapp, voice, multiAgent, leadMgmt, customAuto, website] = SERVICES;
  const featuredServices = [whatsapp, voice, multiAgent, leadMgmt];
  const [activeIdx, setActiveIdx] = useState(0);
  const activeService = featuredServices[activeIdx];

  return (
    <section id="services" className="editorial-rails border-t border-border-subtle py-20 sm:py-24 lg:py-28">
      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Centered Editorial Heading */}
        <div className="mx-auto max-w-[740px] text-center">
          <SplitText
            as="h2"
            text="The systems that take your operations further."
            triggerOnScroll
            className="font-display text-[clamp(2.25rem,4.3vw,3.65rem)] font-medium leading-[1.04] tracking-[-0.035em] text-ink"
          />
          <p className="mx-auto mt-4 max-w-[540px] text-[16px] leading-[1.6] text-ink-secondary">
            Select a capability below to inspect how it handles enquiries, calls, qualification,
            and CRM updates inside an illustrative interface.
          </p>
        </div>

        {/* Tasteful Mineral-Forest Framed Showcase Stage */}
        <AnimatedContent className="mt-14 overflow-hidden rounded-[28px] bg-[linear-gradient(155deg,#184437_0%,#2A6653_48%,#E4ECE7_100%)] p-3.5 sm:p-6 lg:p-9">
          <div className="grid gap-8 rounded-[20px] bg-surface p-6 shadow-[0_28px_70px_-30px_rgba(15,16,15,0.28)] sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-11">
            {/* Left: Interactive Vertical Feature List with Accent Progress Bar */}
            <div
              className="flex flex-col justify-center space-y-5 lg:col-span-5"
              role="tablist"
              aria-label="Core automation services"
            >
              {featuredServices.map((service, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIdx(idx)}
                    className={`group relative w-full pl-5 text-left transition-colors cursor-pointer ${
                      isActive ? 'py-1' : 'py-1.5 opacity-80 hover:opacity-100'
                    }`}
                  >
                    {/* Vertical accent indicator rail */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-1 bottom-1 w-[3px] rounded-full transition-colors duration-300 ${
                        isActive ? 'bg-accent' : 'bg-border-subtle group-hover:bg-border-strong'
                      }`}
                    />

                    <span
                      className={`block font-display text-[24px] leading-[1.12] tracking-[-0.025em] transition-colors sm:text-[27px] ${
                        isActive ? 'font-semibold text-accent' : 'font-medium text-ink'
                      }`}
                    >
                      {service.title}
                    </span>

                    {isActive && (
                      <div className="mt-3 space-y-3">
                        <p className="text-[14.5px] leading-[1.6] text-ink-secondary">
                          {service.summary}
                        </p>
                        <ul className="space-y-1.5">
                          {service.capabilities.slice(0, 3).map((cap) => (
                            <li
                              key={cap}
                              className="flex items-start gap-2 text-[13.5px] text-ink"
                            >
                              <CheckMarkIcon className="mt-1 h-3.5 w-3.5 shrink-0 text-accent" />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </button>
                );
              })}

              <div className="pt-3 pl-5">
                <button
                  type="button"
                  onClick={() => onSelectTopic(activeService.inquiryTopic)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-ink px-5.5 text-[13.5px] font-medium text-surface transition-colors hover:bg-accent cursor-pointer"
                >
                  <span>{activeService.ctaLabel}</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Right: Live Interactive Taste Skill UI Components */}
            <div className="flex items-center lg:col-span-7" role="tabpanel" aria-label={activeService.title}>
              {activeIdx === 0 && <TasteChatCard />}

              {activeIdx === 1 && <TasteVoiceOrbCard />}

              {activeIdx === 2 && (
                <div className="w-full rounded-2xl border border-border-subtle bg-canvas p-6">
                  <div className="flex justify-center">
                    <div className="flex items-center gap-2.5 rounded-xl bg-accent px-5 py-3 text-surface">
                      <N8nMark className="h-4 w-4 shrink-0" />
                      <div className="leading-tight">
                        <p className="text-[13px] font-semibold">Supervisor / Router</p>
                        <p className="text-[10.5px] text-surface/75">Delegates to specialized agents</p>
                      </div>
                    </div>
                  </div>
                  <svg className="mx-auto my-2 h-9 w-full max-w-[440px]" viewBox="0 0 400 36" fill="none" aria-hidden="true">
                    <path d="M200 0 C200 20, 45 14, 45 36" stroke="#101010" strokeWidth="1.4" strokeOpacity="0.4" />
                    <path d="M200 0 C200 20, 148 14, 148 36" stroke="#101010" strokeWidth="1.4" strokeOpacity="0.4" />
                    <path d="M200 0 C200 20, 252 14, 252 36" stroke="#101010" strokeWidth="1.4" strokeOpacity="0.4" />
                    <path d="M200 0 C200 20, 355 14, 355 36" stroke="#101010" strokeWidth="1.4" strokeOpacity="0.4" />
                  </svg>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {[
                      { id: 'A1', name: 'Qualify' },
                      { id: 'A2', name: 'Support' },
                      { id: 'A3', name: 'Schedule' },
                      { id: 'A4', name: 'Follow-up' },
                    ].map((node) => (
                      <div key={node.id} className="rounded-xl border border-border-subtle bg-surface p-3 text-center">
                        <span className="font-mono-tech text-[10px] text-accent">{node.id}</span>
                        <p className="mt-1 text-[13px] font-semibold text-ink">{node.name}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 rounded-xl border border-dashed border-accent-line bg-accent-soft/65 p-3 text-center text-[12px] text-accent">
                    Operations Assistant syncs outcomes & escalates exceptions to your team
                  </div>
                </div>
              )}

              {activeIdx === 3 && <TasteBookingCalendar />}
            </div>
          </div>
        </AnimatedContent>

        {/* Secondary Duo: 05 Custom n8n Canvas + 06 Real Website Showcase */}
        <div className="mt-16 grid gap-8 lg:grid-cols-12">
          {/* 05 — Custom Business Automation */}
          <AnimatedContent className="lg:col-span-7">
            <div className="canvas-dot-grid flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-[#101010] p-6 text-white sm:p-8">
              <div>
                <div className="flex items-center justify-between text-[11px] font-mono-tech text-white/55">
                  <span>{customAuto.index} · {customAuto.title}</span>
                  <N8nMark className="h-4 w-4" />
                </div>
                <p className="mt-3 max-w-[520px] font-display text-[26px] font-medium leading-[1.15] text-white sm:text-[30px]">
                  Connect the tools, APIs, and CRMs you already run.
                </p>
                <div className="mt-7 grid items-center gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-white/15 bg-white/5 p-3.5">
                    <WebhookMark className="h-4 w-4" />
                    <p className="mt-2 text-[12.5px] font-semibold">Webhook Trigger</p>
                    <p className="text-[11px] text-white/55">Forms & inbound APIs</p>
                  </div>
                  <div className="rounded-xl border border-accent-on-dark/45 bg-accent-on-dark/12 p-3.5">
                    <N8nMark className="h-4 w-4" />
                    <p className="mt-2 text-[12.5px] font-semibold text-accent-on-dark">Orchestration</p>
                    <p className="text-[11px] text-white/65">Rules, mapping & routing</p>
                  </div>
                  <div className="rounded-xl border border-white/15 bg-white/5 p-3.5 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[11.5px]">
                      <HubSpotMark className="h-3.5 w-3.5" /> HubSpot / Zoho
                    </div>
                    <div className="flex items-center gap-1.5 text-[11.5px]">
                      <GoogleSheetsMark className="h-3.5 w-3.5" /> Google Sheets
                    </div>
                    <div className="flex items-center gap-1.5 text-[11.5px]">
                      <SlackMark className="h-3.5 w-3.5" /> Slack Alerts
                    </div>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onSelectTopic(customAuto.inquiryTopic)}
                className="mt-8 inline-flex min-h-[44px] w-fit items-center gap-2 border-b border-accent-on-dark pb-1 text-[14px] font-medium text-accent-on-dark hover:border-white hover:text-white cursor-pointer"
              >
                <span>{customAuto.ctaLabel}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            </div>
          </AnimatedContent>

          {/* 06 — Website Design & Development */}
          <AnimatedContent delay={0.08} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8">
              <div>
                <span className="inline-flex w-fit items-center rounded-full border border-border-subtle bg-stone/70 px-3 py-1 text-[12px] font-medium text-ink-secondary">
                  {website.title}
                </span>
                <p className="mt-3 font-display text-[26px] font-medium leading-[1.15] text-ink">
                  Websites wired straight into your enquiry flow.
                </p>

                {/* Real B&W Editorial Photography + Composed Browser Frame */}
                <div className="mt-6 overflow-hidden rounded-xl border border-border-strong bg-[#FAF8F4]">
                  <div className="flex items-center gap-1.5 border-b border-border-subtle bg-canvas px-3 py-2">
                    <span className="h-2 w-2 rounded-full bg-[#E3655B]" />
                    <span className="h-2 w-2 rounded-full bg-[#E6B84F]" />
                    <span className="h-2 w-2 rounded-full bg-[#5BB06E]" />
                    <span className="ml-2 font-mono-tech text-[9.5px] text-ink-muted">
                      studio-preview.example
                    </span>
                  </div>
                  <div className="relative overflow-hidden">
                    <img
                      src="/images/laptop-desk.webp"
                      alt="Minimalist monochrome laptop on stone desk"
                      loading="lazy"
                      className="aspect-[16/9] w-full object-cover grayscale contrast-[1.05]"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-display text-[17px] font-medium leading-tight text-ink">
                      Connected websites built for real enquiries.
                    </p>
                    <p className="mt-1 text-[11.5px] text-ink-secondary">
                      Direct WhatsApp confirmations and calendar sync built in.
                    </p>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onSelectTopic(website.inquiryTopic)}
                className="mt-8 inline-flex min-h-[44px] w-fit items-center gap-2 border-b border-ink pb-1 text-[14px] font-medium text-ink hover:border-accent hover:text-accent cursor-pointer"
              >
                <span>{website.ctaLabel}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            </div>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
