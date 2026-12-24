import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../data/siteContent';
import { BrandMark } from './BrandMark';
import { CloseIcon, MenuIcon } from './Icons';
import { Magnet } from './motion/MotionPrimitives';

interface HeaderProps {
  onNavigate: (href: string) => void;
}

export function Header({ onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 44);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [menuOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(href);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 pt-3 sm:px-6 transition-[padding] duration-500">
      <div
        className={`mx-auto flex items-center justify-between transition-[max-width,height,padding,border-radius,background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled || menuOpen
            ? 'max-w-[920px] h-[58px] rounded-full border border-border-subtle bg-surface px-4 sm:px-5 shadow-[0_12px_32px_-16px_rgba(15,16,15,0.16)]'
            : 'max-w-[1280px] h-[68px] rounded-none border border-transparent bg-transparent px-2 sm:px-4'
        }`}
      >
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          aria-label="Automation Normie home"
          className="flex items-center shrink-0 rounded-full py-1"
        >
          <BrandMark
            variant="light"
            className={scrolled ? 'scale-[0.86] origin-left transition-transform duration-300' : 'transition-transform duration-300'}
          />
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-[13.5px] font-medium text-ink-secondary transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <Magnet strength={0.16}>
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className={`inline-flex items-center justify-center rounded-full bg-ink font-medium text-surface transition-all hover:bg-accent ${
                scrolled ? 'h-9 px-4.5 text-[13px]' : 'h-10 px-5 text-[13.5px]'
              }`}
            >
              Book a Discovery Call
            </a>
          </Magnet>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-subtle text-ink lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <CloseIcon className="w-4 h-4" /> : <MenuIcon className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      <div
        id="mobile-nav"
        className={`mx-auto mt-2 max-w-[920px] lg:hidden overflow-hidden rounded-2xl transition-[max-height,opacity] duration-300 ${
          menuOpen
            ? 'max-h-[460px] opacity-100 border border-border-subtle bg-surface shadow-[0_20px_50px_-20px_rgba(15,16,15,0.2)]'
            : 'max-h-0 opacity-0'
        }`}
      >
        <nav aria-label="Mobile navigation" className="px-5 pb-5 pt-2">
          <ul className="flex flex-col divide-y divide-border-subtle">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="flex min-h-[48px] items-center text-[15.5px] font-medium text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="mt-4 flex min-h-[48px] w-full items-center justify-center rounded-full bg-ink px-5 text-[14.5px] font-medium text-surface"
          >
            Book a Discovery Call
          </a>
        </nav>
      </div>
    </header>
  );
}
