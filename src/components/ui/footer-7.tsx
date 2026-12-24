import React from 'react';
import { ArrowRight } from 'lucide-react';
import { AGENCY_NAME, NAV_LINKS } from '@/data/siteContent';
import { BrandMark } from '@/components/BrandMark';

export interface Footer7Props {
  onNavigate: (href: string) => void;
  sections?: Array<{
    title: string;
    links: Array<{ name: string; href: string }>;
  }>;
  description?: string;
  copyright?: string;
  legalNote?: string;
}

const defaultSections = [
  {
    title: 'Solutions',
    links: [
      { name: 'WhatsApp AI Agents', href: '#services' },
      { name: 'AI Voice Calling', href: '#services' },
      { name: 'Multi-Agent Systems', href: '#services' },
      { name: 'Custom Automation', href: '#services' },
    ],
  },
  {
    title: 'Explore',
    links: NAV_LINKS.slice(1, 5).map((l) => ({ name: l.label, href: l.href })),
  },
  {
    title: 'Agency',
    links: [
      { name: 'Blog & Guides', href: '/blog' },
      { name: 'FAQ', href: '#faq' },
      { name: 'Book a Discovery Call', href: '#contact' },
      { name: 'Request Quotation', href: '#pricing' },
    ],
  },
];

export const Footer7 = ({
  onNavigate,
  sections = defaultSections,
  description = 'Automation Normie builds WhatsApp AI assistants, voice calling workflows, multi-agent systems, and custom digital experiences designed around real business operations.',
  copyright = `© ${new Date().getFullYear()} ${AGENCY_NAME}. All workflow previews are illustrative examples.`,
  legalNote = 'Direct contact channels can be added once supplied.',
}: Footer7Props) => {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="border-t border-border-subtle bg-canvas">
      {/* Purposeful monochrome closing CTA */}
      <div className="mx-auto max-w-[1280px] px-5 pt-16 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 rounded-2xl bg-[#101010] px-7 py-10 text-surface sm:px-10 sm:py-12 md:flex-row md:items-center">
          <div className="max-w-[580px]">
            <h2 className="font-display text-[clamp(1.85rem,3.1vw,2.6rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-surface">
              Ready to automate what slows your team down?
            </h2>
            <p className="mt-2.5 text-[15px] text-surface/70">
              Walk us through your current process and we will outline a realistic scope.
            </p>
          </div>
          <a
            href="#contact"
            onClick={(e) => handleLink(e, '#contact')}
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-surface px-6 text-[14.5px] font-medium text-ink transition-colors hover:bg-stone"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Footer7 structured multi-column layout adapted for Automation Normie */}
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:px-10">
        <div className="flex w-full flex-col justify-between gap-10 lg:flex-row lg:items-start">
          <div className="flex w-full flex-col gap-5 lg:max-w-[360px]">
            <a
              href="#top"
              onClick={(e) => handleLink(e, '#top')}
              aria-label="Automation Normie home"
              className="inline-flex w-fit items-center"
            >
              <BrandMark variant="light" />
            </a>
            <p className="text-[14px] leading-[1.65] text-ink-secondary">{description}</p>
          </div>

          <div className="grid w-full gap-8 sm:grid-cols-3 lg:w-auto lg:gap-16">
            {sections.map((section) => (
              <div key={section.title}>
                <h3 className="mb-4 text-[12px] font-semibold tracking-[0.1em] uppercase text-ink">
                  {section.title}
                </h3>
                <ul className="space-y-3 text-[14px] text-ink-secondary">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        onClick={(e) => handleLink(e, link.href)}
                        className="transition-colors hover:text-ink"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-border-subtle pt-7 text-[13px] text-ink-muted md:flex-row md:items-center">
          <p>{copyright}</p>
          <p>{legalNote}</p>
        </div>
      </div>
    </footer>
  );
};
